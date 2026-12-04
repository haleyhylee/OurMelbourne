# OurMelbourne

**A travel guide for Melbourne lovers, on a hand-drawn map 🗺️**

멜버른을 좋아하는 사람들을 위한, 손그림 지도 여행 가이드

Site: https://haleyhylee.github.io/OurMelbourne/

## About

Hi everyone, nice to meet you! I'm Haley, the one who made this site.
I came to Melbourne on a working holiday and wanted to make some great memories while getting to know the city in a more fun way. So I built this!

Every place on OurMelbourne has its own little drawing. Flip through the sticker pages, tap one to jump to it on the map, stamp the places you've been, and plan your own course around the city. Found somewhere great that's missing? Add it, and leave a review or a photo for the next visitor.

## Screens

| | |
|---|---|
| ![Sticker page with hand-drawn places](docs/01-stickers-v2.png) | ![Place details with a visited stamp, in Korean](docs/02-place-visited-v2.png) |
| Every place drawn as a sticker<br>장소마다 직접 그린 스티커 | Place details and a "Visited" stamp (Korean)<br>장소 정보와 '다녀왔어요' 도장 (한국어) |
| ![Place details on a phone](docs/03-phone-place-v2.png) | ![Shops category on a phone, in Korean](docs/04-phone-shops-v2.png) |
| On a phone: tips, tags, reviews<br>폰 화면: 팁, 태그, 후기 | Browsing by category (Korean)<br>카테고리별로 보기 (한국어) |
| ![My Course panel with travel times](docs/05-my-course-v2.png) | ![Photo gallery view, in Korean](docs/06-photo-gallery-v2.png) |
| My Course, with travel time between stops<br>내 여정: 장소 사이 이동 시간까지 | Photos from visitors (Korean)<br>방문자들이 올린 사진 (한국어) |
| ![Guestbook](docs/07-guestbook-v2.png) | |
| Guestbook<br>방명록 | |

## What you can do

- **Hand-drawn sticker map:** every place has its own drawing. Tap a sticker to jump to it on the map.
- **Categories and tags:** Eats, Cafes, Study, Sights and Shops. A place can sit in more than one, like a cafe that's also good for study. Search by tag, such as #GoodForStudy or #OpenLate.
- **Place details:** address, opening hours, a local tip, directions in Google Maps and a share link.
- **Visited stamps:** mark a place as visited and a red postmark is stamped on its drawing.
- **Save and sort:** save places with ♥, and sort by popular, newest or oldest, or show only the places you've visited.
- **My Course:** line up places into a route, with tram or walking time between stops. Set your home and share the course as a link.
- **Reviews and photos:** leave a review with a photo, which shows the date the photo was taken. Delete your own with a 4-digit PIN.
- **Add a place:** anyone can add a spot in and around Melbourne.
- **Guestbook:** leave ideas for the site, or just say hi 💬
- **English and Korean:** switch languages at any time. Korean reviews are translated automatically on the English page.
- **Phone and desktop:** made for both.

---

# 한국어

## 소개

안녕하세요! 이 사이트를 만든 Haley예요.
멜버른에 워킹홀리데이를 와서, 좋은 추억을 남기고 멜버른을 더 재밌게 알아가고 싶어서 만들었어요.

OurMelbourne의 장소들은 하나하나 직접 그린 그림으로 되어 있어요. 스티커 페이지를 넘기다가 마음에 드는 곳을 누르면 지도에서 바로 찾아가고, 다녀온 곳에는 도장을 찍고, 나만의 여정을 짜 볼 수 있어요. 좋은 곳인데 아직 없다면 직접 추가하고, 다음 사람을 위해 후기와 사진도 남겨 주세요.

## 할 수 있는 것

- **손그림 스티커 지도:** 장소마다 직접 그린 그림이 있어요. 스티커를 누르면 지도에서 그 장소로 바로 가요.
- **카테고리와 태그:** 맛집, 카페, 공부, 명소, 쇼핑. 카공하기 좋은 카페처럼 한 장소가 여러 카테고리에 들어갈 수 있어요. #카공 #늦게까지 같은 태그로 찾아볼 수도 있어요.
- **장소 정보:** 주소, 영업시간, 현지 팁, 구글 지도 길찾기, 공유 링크.
- **다녀왔어요 도장:** 다녀온 곳을 체크하면 그림 위에 빨간 우체국 도장이 찍혀요.
- **저장과 정렬:** ♥로 저장하고, 인기순·최신순·오래된순으로 보거나 다녀온 곳만 모아 볼 수 있어요.
- **내 여정:** 가고 싶은 곳을 순서대로 담으면 장소 사이 트램·도보 이동 시간까지 알려 줘요. 집 위치를 정하고, 여정을 링크로 공유할 수 있어요.
- **후기와 사진:** 사진과 함께 후기를 남기면 사진을 찍은 날짜가 표시돼요. 숫자 4자리 비밀번호로 내 글을 지울 수 있어요.
- **장소 추가:** 멜버른과 근교 장소라면 누구나 추가할 수 있어요.
- **방명록:** 사이트에 바라는 점, 빠진 장소 추천, 인사 모두 좋아요 💬
- **영어·한국어:** 언제든 언어를 바꿀 수 있어요. 영어 화면에서는 한국어 후기가 자동으로 번역돼요.
- **폰과 PC:** 둘 다 편하게 쓸 수 있게 만들었어요.

---

- Single HTML file (`index.html`). The map uses MapLibre with OpenStreetMap data; reviews, photos and saves are stored in Supabase.
