-- OurMelbourne: "정보가 틀렸어요" 신고, 오류 기록, 관리자 페이지
-- Supabase 대시보드 → SQL Editor 에 통째로 붙여넣고 Run 하세요. 여러 번 실행해도 괜찮아요.
-- 맨 아래 줄의 '여기에-관리자-비밀번호' 를 원하는 비밀번호로 바꾸고 실행하세요.

create extension if not exists pgcrypto with schema extensions;

-- 1) 정보가 틀렸어요 (방문자 신고)
create table if not exists public.place_reports (
  id bigint generated always as identity primary key,
  place_id int not null,
  kind text not null check (kind in ('closed', 'moved', 'hours', 'info')),
  note text check (note is null or length(note) <= 300),
  client_id text not null check (length(client_id) between 8 and 64),
  resolved boolean not null default false,
  created_at timestamptz not null default now()
);
alter table public.place_reports enable row level security;
revoke all on public.place_reports from anon, authenticated;

create or replace function public.report_place(p_place int, p_kind text, p_note text, p_client text)
returns void language plpgsql security definer set search_path = public as $$
begin
  if length(p_client) not between 8 and 64 then raise exception 'bad client'; end if;
  -- 한 사람이 1시간에 10번까지만
  if (select count(*) from place_reports where client_id = p_client and created_at > now() - interval '1 hour') >= 10 then
    raise exception 'slow down';
  end if;
  insert into place_reports(place_id, kind, note, client_id)
  values (p_place, p_kind, nullif(left(btrim(coalesce(p_note, '')), 300), ''), p_client);
end $$;
grant execute on function public.report_place(int, text, text, text) to anon, authenticated;

-- 2) 오류 기록 (사이트에서 난 오류를 모아요)
create table if not exists public.error_logs (
  id bigint generated always as identity primary key,
  msg text not null,
  src text,
  page text,
  ua text,
  created_at timestamptz not null default now()
);
alter table public.error_logs enable row level security;
revoke all on public.error_logs from anon, authenticated;

create or replace function public.log_error(p_msg text, p_src text, p_page text, p_ua text)
returns void language plpgsql security definer set search_path = public as $$
begin
  -- 폭주 막기: 1분에 30개까지
  if (select count(*) from error_logs where created_at > now() - interval '1 minute') >= 30 then return; end if;
  insert into error_logs(msg, src, page, ua)
  values (left(coalesce(p_msg, '?'), 500), left(p_src, 200), left(p_page, 200), left(p_ua, 200));
  delete from error_logs where created_at < now() - interval '60 days';
end $$;
grant execute on function public.log_error(text, text, text, text) to anon, authenticated;

-- 3) 관리자 비밀번호 (해시로만 저장돼요)
create table if not exists public.admin_secret (pw_hash text not null);
alter table public.admin_secret enable row level security;
revoke all on public.admin_secret from anon, authenticated;

create or replace function public.is_admin(p_key text)
returns boolean language sql security definer set search_path = public, extensions as $$
  select exists (select 1 from admin_secret where pw_hash = crypt(coalesce(p_key, ''), pw_hash));
$$;
grant execute on function public.is_admin(text) to anon, authenticated;

-- 관리자 화면에 보여줄 것들을 한 번에
create or replace function public.admin_overview(p_key text)
returns json language plpgsql security definer set search_path = public as $$
begin
  if not is_admin(p_key) then raise exception 'not admin'; end if;
  return json_build_object(
    'reported', (select coalesce(json_agg(x order by x.n desc, x.created_at desc), '[]') from (
      select c.id, c.place_id, c.author, c.body, c.photo_url, c.hidden, c.created_at, count(r.*) as n
      from comments c join reports r on r.comment_id = c.id
      group by c.id) x),
    'place_reports', (select coalesce(json_agg(p order by p.created_at desc), '[]') from (
      select id, place_id, kind, note, created_at from place_reports where not resolved) p),
    'errors', (select coalesce(json_agg(e), '[]') from (
      select msg, src, count(*) as n, max(created_at) as last from error_logs
      where created_at > now() - interval '14 days'
      group by msg, src order by count(*) desc limit 50) e)
  );
end $$;
grant execute on function public.admin_overview(text) to anon, authenticated;

-- 관리자 처리: 후기 복구/삭제, 신고 처리 완료, 추가된 장소 삭제, 오류 기록 비우기
create or replace function public.admin_action(p_key text, p_action text, p_id bigint)
returns void language plpgsql security definer set search_path = public as $$
begin
  if not is_admin(p_key) then raise exception 'not admin'; end if;
  if p_action = 'restore_comment' then
    update comments set hidden = false where id = p_id;
    delete from reports where comment_id = p_id;
  elsif p_action = 'delete_comment' then
    delete from comments where id = p_id;
  elsif p_action = 'resolve_report' then
    update place_reports set resolved = true where id = p_id;
  elsif p_action = 'delete_place' then
    delete from places where id = p_id;
  elsif p_action = 'clear_errors' then
    delete from error_logs;
  else
    raise exception 'unknown action';
  end if;
end $$;
grant execute on function public.admin_action(text, text, bigint) to anon, authenticated;

-- ▼ 관리자 비밀번호 정하기 (바꾸고 싶으면 이 두 줄만 다시 실행)
delete from public.admin_secret;
insert into public.admin_secret select extensions.crypt('여기에-관리자-비밀번호', extensions.gen_salt('bf'));
