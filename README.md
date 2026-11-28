# 조수 하루의 3차원 실험실 · EP.09 — 가격표가 사라진 하숙집

> EP.07 하숙집 장부에서 가격표(정답 y)가 날아갔어요. 회색 점 400개만 남은 3차원 좌표 방에서, 초파리·주판봇과 함께 **비지도학습 다섯 장면**(묶기와 줄이기)을 봅니다. [EP.07 지도학습](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/)의 거울편이에요.

- 페이지: `index.html` (GitHub Pages, 한 파일) → https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/
- 진행: 조수 하루 · 초파리 연구원(의심 담당) · 주판봇(확신 담당), 미공개 식구 X1·X2·X3(실루엣)는 세 축의 주인
- 질문: **정답 없이, 점들이 스스로 무리를 찾을 수 있을까?**

## 핵심 숫자

| 핵심 숫자 | 화면 값 | 재현 코드 원래 값 |
|---|---|---|
| 숨은 동네와 맞은 정도(ARI) K-means → DBSCAN | **0.649 → 0.996** | 0.649 → 0.996 |
| 고립 숲이 짚은 집 중 진짜 외딴 집 | **8 / 10** | 8 / 10 |
| PCA 축 2개가 남긴 몫 | **0.932** | 0.932 (첫 축 0.745 · 둘째 축 0.187) |

그 밖의 값: 실루엣 점수(k = 2~8) 2 0.582 · 3 0.620 · 4 0.592 · 5 0.588 · 6 0.579 · 7 0.500 · 8 0.424 → 가장 높은 k = 3 · K-means k=3에서 휜 골목 130채가 67 + 63채로 갈림 · 와드 나무 399번 합침, 셋으로 자른 ARI 0.644 · DBSCAN(반지름 1.1, 자기 포함 4채) 무리 3개, 회색 11채 중 외딴 집 10채 · 가우시안 혼합 3 ARI 0.649, 가장 큰 확률 0.9 미만 9채(모두 휜 골목) · 고립 숲 200그루 평균 칼질 외딴 집 5.678 · 동네 집 7.798

## 데이터

**랩타운 하숙집 · 예시 데이터** 400채. 실제 동네가 아니라 `tools/experiment.py`가 시드 11로 만든 값입니다. 가격 열은 없습니다.

| 열 | 뜻 | 범위 | 화면·모델 좌표 |
|---|---|---|---|
| x1 | 면적 (m²) | 40 ~ 160 | (x1 − 40) / 10 → 0 ~ 12 |
| x2 | 역까지 걷는 시간 (분) — EP.07의 방 수 대신 X2가 가져온 새 열 | 0 ~ 30 | x2 / 3 → 0 ~ 10 |
| x3 | 연식 (지은 지 몇 년) | 0 ~ 40 | x3 × 0.3 → 0 ~ 12 |
| (숨은 이름표) | 역 앞 원룸촌 140 · 강변 휜 골목 130 · 언덕 위 단지 120 · 외딴 집 10 | | 모델에 주지 않고 마지막 비교에만 씀 |

세 축의 단위가 달라서 모든 모델은 '눈금을 맞춘 좌표'로 거리를 잽니다. 휜 골목은 초승달처럼 휜 띠라서, 둥근 무리를 가정하는 모델(K-means·와드·가우시안 혼합)은 반으로 자릅니다.

## 파트 (0번 만화 + 10개, 대사 42개)

| # | 파트 | 장면 |
|---|---|---|
| 0 | 만화로 보는 상황 | 만화 4장 → 마지막 장에서 좌표 격자가 자라남 |
| 1 | 인트로: 가격표가 사라졌어요 | **3D** 회색 점 400개 → 무리 셋으로 물듦, 결과 먼저 |
| 2 | 가격표 없는 점 | 가격 열이 빈 장부 + **3D** 예시 집, 눈금 맞추기 |
| 3 | 몇 무리가 맞나 (K-means) | **3D** 중심 셋 + 실루엣 곡선, 휜 골목이 갈림 |
| 4 | 묶음 나무 (계층적 군집) | **3D** X2가 위쪽 축을 빌려주고 바닥에서 나무가 자람, 자르는 높이 → 무리 수 |
| 5 | 촘촘함으로 묶기 (DBSCAN) | **3D** 반지름 공 → 이웃으로 번짐, 회색 외딴 집 |
| 6 | 확률 구름 (가우시안 혼합) | **3D** 타원 구름 셋, 확률로 섞인 색, 애매한 집 |
| 7 | 홀로 남는 집 (고립 숲) | **3D** 칼질 상자(외딴 집 vs 동네 집), 짚은 10채 |
| 8 | 동네 지도 (PCA) | **3D** 첫 축·둘째 축 → 평면으로 눕힘 + 2D 동네 지도 |
| 9 | 연표 · 코드 · 결과 | 연표 7개 → 결과 표, 코드 줄 강조 |
| 10 | 정리와 대가 | **3D** 숨은 이름표 공개 + 맞은 정도(ARI) 막대 |

끝 이벤트: 픽셀 색종이, 결과 카드 6장, X1·X2·X3가 차례로 튀어 올라 인사.

## 폴더

```
index.html                   완성 페이지
data/unsupervised_run.json   실험 기록 (시드 11, 두 번 실행해 같은 파일)
data/haru_lines.json         대사 · data/haru_exp.json 표정 키 · data/comic.json 만화 4장
data/sprites.json            캐릭터 팩 얼굴 (WebP data URI)
images/cover.webp · thumb_ep09.webp   표지 · 홈 썸네일 (Genspark 16비트 픽셀아트, 960×540)
images/comic/                만화 4장 (c1_wind · c2_blank · c3_newcol · c4_gray .webp, 960×540, Genspark)
tools/experiment.py          실험 재현
tools/sprites.py             캐릭터 팩 → sprites.json (../fruitfly-lab-expressions 필요)
tools/write_lines.py         대사 원본 + 점검(길이 · 숫자 둘 이하 · 금지 표현)
tools/scenes.js · comic.js · end.js · page_template.html · build_page.py · cover.py(그림이 없을 때 쓰던 임시 표지)
docs/genspark_prompts.md     표지 · 만화 4장 · 썸네일 이미지 프롬프트 (16비트 RPG 픽셀아트)
```

다시 만들기: `python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

만화 그림이 없으면 표지가 대신 보입니다. Genspark 그림을 `images/comic/`에 넣고 `build_page.py`를 다시 실행하면 자동으로 씁니다.

## 출처

- 원작 아이디어: 고전 머신러닝 인포그래픽 카드(MindFrame Labs 표기)의 비지도학습 주제를 EP.07 지도학습의 짝으로 다시 구성. 원본 그림·숫자·로고는 쓰지 않았습니다.
- K. Pearson, "On Lines and Planes of Closest Fit to Systems of Points in Space", *Philosophical Magazine*, 1901 (PCA)
- J. H. Ward, "Hierarchical Grouping to Optimize an Objective Function", *JASA*, 1963
- J. MacQueen, "Some Methods for Classification and Analysis of Multivariate Observations", *5th Berkeley Symposium*, 1967 (K-means)
- A. P. Dempster, N. M. Laird, D. B. Rubin, "Maximum Likelihood from Incomplete Data via the EM Algorithm", *JRSS B*, 1977
- P. J. Rousseeuw, "Silhouettes: a Graphical Aid to the Interpretation and Validation of Cluster Analysis", *J. Comput. Appl. Math.*, 1987
- M. Ester, H.-P. Kriegel, J. Sander, X. Xu, "A Density-Based Algorithm for Discovering Clusters in Large Spatial Databases with Noise", *KDD*, 1996
- F. T. Liu, K. M. Ting, Z.-H. Zhou, "Isolation Forest", *ICDM*, 2008
- 그림: 캐릭터 팩 [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0
