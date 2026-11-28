# EP.09 Genspark 이미지 프롬프트 — 가격표가 사라진 하숙집 (비지도학습)

모든 그림 공통: 16비트 RPG 픽셀아트, 16:9, **그림 안에 글자·숫자·로고 없음**(말은 페이지 말풍선으로).
저장 이름: 표지 `images/cover.webp`(960×540) · 만화 `images/comic/c1_wind.webp` ~ `c4_gray.webp` · 홈 썸네일 `thumbs/haru_lab/ep09.webp`(960 폭, 홈 저장소). 만화를 넣은 뒤 `python3 tools/build_page.py`만 다시 돌리면 페이지가 그림을 씁니다.

## 공통 꼬리 (매 프롬프트 끝에 붙임)

```
16-bit SNES-era RPG pixel art, crisp hard pixel edges, limited palette, clean dark outlines, soft dithering, no anti-aliasing blur, no text, no letters, no numbers, no logos, no watermark. 16:9.
Characters (keep exactly):
- HARU: young woman lab assistant, long straight pink hair with navy-blue streaks, two hair buns on top, one ahoge strand, big blue eyes, lavender hoodie under a white lab coat.
- FRUIT FLY RESEARCHER: anthropomorphic fruit fly, big red compound eyes, blue-and-gold helmet, two pink and blue curly antenna cables, translucent wings, black body in a white lab coat.
- JUPANBOT: boxy beige retro robot, CRT monitor head with a green screen showing a simple pixel face, short thin antenna with a small dark-brown tip, gray segmented arms, tank treads, holding a wooden abacus.
- X1, X2, X3 (mystery newcomers, pure black silhouettes, only white curved smiling eyes and pink blush visible):
  X1 = girl with a long ponytail and a pink ribbon bow; X2 = person with a beret and teal round glasses; X3 = small hooded cloak with cat ears and two gold pom-pom drawstrings.
```

## 1. 표지 (images/cover.webp, 960×540)

```
Wide cover illustration inside a bright white 3D coordinate lab room: a cream floor with a light-gray grid seen from a high three-quarter angle. Three thick axes rise from one floor corner: a red-orange axis to the right, a green axis straight up, a blue axis to the left, with the black silhouettes X1, X2, X3 standing at the axis tips. Floating between the axes is a 3D scatter of small square pixel dots: on the left side the dots are plain gray, and toward the right they gather into three colored groups — a round red-orange clump near the floor, a curved crescent-shaped band of golden dots, and a round blue clump up high — while a few lonely gray dots float far away from all groups. Small paper price tags flutter away out of an open window in the background. In the foreground left, HARU points at the dots with sparkling eyes; right, JUPANBOT proudly flicks its abacus and the FRUIT FLY RESEARCHER squints at a lonely gray dot with a skeptical hand on its chin. Cheerful, clean, educational mood.
```
(+ 공통 꼬리)

## 2. 만화 1장 — 가격표가 날아감 (images/comic/c1_wind.webp)

```
Comic panel. Inside the bright white second-floor lab, a gust of wind blows through an open window. HARU holds an open ledger book with both hands while dozens of small paper price tags fly out of it and swirl toward the window. HARU looks shocked with wide eyes and her pink-and-navy hair blown sideways. Papers and tags fluttering, motion lines.
```
(+ 공통 꼬리)

## 3. 만화 2장 — 빈 가격 열 (images/comic/c2_blank.webp)

```
Comic panel. Close-up of a lab table with the open ledger book: the last column of the table is completely empty (blank boxes, no writing). The FRUIT FLY RESEARCHER leans over the book with a doubtful frown and one hand raised in a questioning gesture; JUPANBOT stands beside it with a puzzled screen face, its wooden abacus held still, a single sweat drop pixel.
```
(+ 공통 꼬리)

## 4. 만화 3장 — X2가 새 열을 가져옴 (images/comic/c3_newcol.webp)

```
Comic panel. The black silhouette X2 (beret, teal round glasses) walks in proudly carrying a long paper strip like a new column, with a tiny pixel icon of a walking person and a small train station drawn on it (icons only, no letters). HARU turns toward X2 with a delighted pointing gesture. Behind them, the ledger lies open on the table.
```
(+ 공통 꼬리)

## 5. 만화 4장 — 회색 점구름과 좌표 격자 (images/comic/c4_gray.webp)

```
Comic panel. HARU stands in the center with sparkling excited eyes, arms spread wide. In front of her, hundreds of small plain gray square pixel dots float in the air in loose clumps, one clump curving like a crescent moon. Under the dots, a light-gray coordinate grid grows across the white floor, and three thick axes in red-orange, green and blue begin to rise from one corner. The silhouettes X1, X2, X3 peek in from the edges.
```
(+ 공통 꼬리)

## 6. 홈 썸네일 (thumbs/haru_lab/ep09.webp, 960 폭)

```
Square-ish thumbnail composition, 16:9. Big and simple: on a white grid floor, a gray pixel dot cloud on the left morphs into three bold colored clumps on the right (red-orange round clump, golden crescent band, blue round clump). HARU's upper body in the lower left corner, pointing and smiling. A single paper price tag flies away in the top right corner. Strong contrast, readable at small size.
```
(+ 공통 꼬리)
