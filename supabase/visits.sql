-- 방문자 수: 사이트 주인 기기("owner-not-counted")는 숫자만 돌려주고 세지 않아요
-- Supabase → SQL Editor 에 붙여넣고 Run 하면 돼요 (여러 번 실행해도 괜찮아요)
create or replace function public.log_visit(p_client text)
returns json language plpgsql security definer set search_path = public as $$
declare d date := (now() at time zone 'Australia/Melbourne')::date; added int;
begin
  if p_client <> 'owner-not-counted' then
    insert into public.visits values (d, p_client) on conflict do nothing;
    get diagnostics added = row_count;
    if added > 0 then
      insert into public.visit_stats values (d, 1) on conflict (day) do update set n = public.visit_stats.n + 1;
      delete from public.visits where day < d - 1;
    end if;
  end if;
  return json_build_object('today', coalesce((select n from public.visit_stats where day = d), 0),
                           'total', coalesce((select sum(n) from public.visit_stats), 0));
end $$;
grant execute on function public.log_visit(text) to anon;
