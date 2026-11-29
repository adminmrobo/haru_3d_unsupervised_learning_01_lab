**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# 조수 하루의 3차원 실험실 · EP.09 — 가격표가 사라진 하숙집

> EP.07 하숙집 장부에서 가격표(정답 y)가 날아갔어요. 회색 점 400개만 남은 3차원 좌표 방에서, 초파리·주판봇과 함께 **비지도학습 다섯 장면**(묶기와 줄이기)을 봅니다. [EP.07 지도학습](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/)의 거울편이에요.

- 페이지: `index.html` (GitHub Pages, 한 파일) → https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/
- 진행: 조수 하루 · 초파리 연구원(의심 담당) · 주판봇(확신 담당), 미공개 식구 X1·X2·X3(실루엣)는 세 축의 주인
- 질문: **정답 없이, 점들이 스스로 무리를 찾을 수 있을까?**

## 언어

이 시리즈는 한국어 원본과 외국어판 6개로 볼 수 있다.

- 고르는 방법: 화면 최상단 메뉴의 🌐 언어 선택 상자나 오른쪽 아래 🌐 배너에서 고른다. 고른 언어는 브라우저에 기억된다.
- 자동 전환: 한국어 페이지에 처음 들어오면, 브라우저 언어가 지원 언어일 때 그 언어판으로 옮겨 간다. 번역판 주소로 들어오면 그대로 연다.
- 주소 끝에 `?lang=en`처럼 붙이면 그 언어로 바로 연다.
- 언어판 파일은 `이름.언어코드.html` 꼴이다.

<!-- i18n:langtable -->
| 언어 | 파일 이름 | 바로 보기 |
|---|---|---|
| 한국어 | `index.html` | [바로 보기](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.html) |
| English | `index.en.html` | [바로 보기](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [바로 보기](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [바로 보기](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [바로 보기](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [바로 보기](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [바로 보기](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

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

---

<a id="en"></a>

# Assistant Haru's 3D Lab · EP.09 — The Boarding House With No Price Tags

> The price tags (the label y) have vanished from the EP.07 boarding-house ledger. In a 3D coordinate room with only 400 gray dots left, you'll watch **five unsupervised learning scenes** (grouping and shrinking) with the Fruit Fly Researcher and AbaBot. It's the mirror edition of [EP.07 Supervised Learning](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/).

- Page: `index.html` (GitHub Pages, a single file) → https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.en.html
- Cast: Assistant Haru · Fruit Fly Researcher (doubt) · AbaBot (confidence). Unreleased family members X1, X2, X3 (silhouettes) are the owners of the three axes.
- Question: **Without answers, can points find groups on their own?**

## Language

This series is available in the original Korean and six translated editions.

- How to choose: pick from the 🌐 language selector at the top menu or the 🌐 banner at the bottom right. Your choice is remembered by the browser.
- Auto-switch: on your first visit to the Korean page, if your browser language is supported, it moves you to that language edition. Opening a translated address keeps that language.
- Add `?lang=en` (and similar) to the end of the address to open that language directly.
- Language edition files are named `name.langcode.html`.

<!-- i18n:langtable -->
| Language | File name | Open |
|---|---|---|
| 한국어 | `index.html` | [Open](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.html) |
| English | `index.en.html` | [Open](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [Open](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Open](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Open](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [Open](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Open](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Key numbers

| Key numbers | On-screen value | Original value in reproduction code |
|---|---|---|
| Match with hidden neighborhoods (ARI) K-means → DBSCAN | **0.649 → 0.996** | 0.649 → 0.996 |
| Truly isolated houses among those Isolation Forest pointed at | **8 / 10** | 8 / 10 |
| What the two PCA axes keep | **0.932** | 0.932 (first axis 0.745 · second axis 0.187) |

Other values: silhouette score (k = 2–8) 2 0.582 · 3 0.620 · 4 0.592 · 5 0.588 · 6 0.579 · 7 0.500 · 8 0.424 → highest at k = 3 · K-means at k=3 splits the 130 curved-alley houses into 67 + 63 · Ward tree merged 399 times, cut into three ARI 0.644 · DBSCAN (radius 1.1, 4 houses including itself) 3 groups, 10 isolated houses among 11 gray · Gaussian mixture 3 ARI 0.649, 9 houses with top probability below 0.9 (all in the curved alley) · Isolation Forest 200 trees average cuts: isolated 5.678 · neighborhood 7.798

## Data

**Labtown Boarding Houses · sample data**, 400 houses. Not a real town; these values were generated by `tools/experiment.py` with seed 11. There is no price column.

| Column | Meaning | Scope | Screen / model coordinates |
|---|---|---|---|
| x1 | Area (m²) | 40 ~ 160 | (x1 − 40) / 10 → 0 ~ 12 |
| x2 | Walking time to the station (min) — the new column X2 brought instead of room count, in EP.07 | 0 ~ 30 | x2 / 3 → 0 ~ 10 |
| x3 | Age (years since built) | 0 ~ 40 | x3 × 0.3 → 0 ~ 12 |
| (hidden name tag) | Studio town 140 · Curved alley by the river 130 · Hillside complex 120 · Isolated houses 10 | | Not given to the model; used only in the final comparison |

The three axes have different units, so every model measures distance on 'scale-matched coordinates'. The curved alley is a band bent like a crescent moon, so models that assume round groups (K-means, Ward, Gaussian mixture) cut it in half.

## Parts (comic panel 0 + 10 parts, 42 lines)

| # | Part | Scene |
|---|---|---|
| 0 | Situation in comic form | Four comic panels → a coordinate grid grows on the last panel |
| 1 | Intro: the price tags are gone | **3D** 400 gray dots → colored into three groups, the result first |
| 2 | Dots without price tags | Ledger with empty price column + **3D** example house, scale matching |
| 3 | How many groups? (K-means) | **3D** three centers + silhouette curve, curved alley splits |
| 4 | Hierarchical clustering (agglomerative) | **3D** X2 lends the upper axis, the tree grows from the floor, cut height → number of groups |
| 5 | Grouping by density (DBSCAN) | **3D** radius balls → spread to neighbors, gray isolated houses |
| 6 | Probability clouds (Gaussian mixture) | **3D** three elliptical clouds, colors mixed by probability, ambiguous houses |
| 7 | Lonely houses (Isolation Forest) | **3D** cut boxes (isolated vs neighborhood houses), the 10 pointed at |
| 8 | Neighborhood map (PCA) | **3D** first and second axes → laid flat + 2D neighborhood map |
| 9 | Timeline · code · results | Seven timeline entries → results table, code lines highlighted |
| 10 | Summary and trade-offs | **3D** reveal the hidden name tags + match (ARI) bar chart |

Ending event: pixel confetti, six result cards, X1, X2, and X3 pop up in turn to say hello.

## Folder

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

To rebuild: `python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

If the comic art is missing, a cover image is shown instead. Put Genspark art in `images/comic/` and rerun `build_page.py`, and it will be used automatically.

## Sources

- Original idea: the unsupervised learning topics from a classic machine learning infographic card (credited to MindFrame Labs) were rebuilt as a counterpart to EP.07's supervised learning. The original art, numbers, and logos are not used.
- K. Pearson, "On Lines and Planes of Closest Fit to Systems of Points in Space", *Philosophical Magazine*, 1901 (PCA)
- J. H. Ward, "Hierarchical Grouping to Optimize an Objective Function", *JASA*, 1963
- J. MacQueen, "Some Methods for Classification and Analysis of Multivariate Observations", *5th Berkeley Symposium*, 1967 (K-means)
- A. P. Dempster, N. M. Laird, D. B. Rubin, "Maximum Likelihood from Incomplete Data via the EM Algorithm", *JRSS B*, 1977
- P. J. Rousseeuw, "Silhouettes: a Graphical Aid to the Interpretation and Validation of Cluster Analysis", *J. Comput. Appl. Math.*, 1987
- M. Ester, H.-P. Kriegel, J. Sander, X. Xu, "A Density-Based Algorithm for Discovering Clusters in Large Spatial Databases with Noise", *KDD*, 1996
- F. T. Liu, K. M. Ting, Z.-H. Zhou, "Isolation Forest", *ICDM*, 2008
- Art: character pack [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="zh"></a>

# 《小哈鲁的三维实验室》EP.09——没有价格标签的寄宿屋

> EP.07寄宿屋账本上的价格标签（标准答案 y）不见了。在只剩灰色点400个的三维坐标房间里，与果蝇研究员、算盘宝一起观看**无监督学习五个场景**（归并与缩减）。这是 [EP.07 监督学习](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/) 的镜像篇。

- 页面：`index.html`（GitHub Pages，单文件）→ https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.zh.html
- 出演：助手小哈鲁 · 果蝇研究员（负责怀疑）· 算盘宝（负责确信），未公开的家人 X1·X2·X3（剪影）是三根轴的主人
- 问题：**没有答案，点们能自己找到群组吗？**

## 语言

本系列有韩语原版和六种外语版本可以阅读。

- 选择方法：在页面最上方菜单的 🌐 语言选择框，或右下角的 🌐 横幅中选择。所选语言会保存在浏览器中。
- 自动切换：首次进入韩语页面时，若浏览器语言是支持的语言，会转到该语言版本。若直接以译本地址进入，则原样打开。
- 在地址末尾加上 `?lang=en` 这样的参数，即可直接以该语言打开。
- 语言版文件为 `名称.语言代码.html` 的格式。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 核心数字

| 核心数字 | 画面数值 | 复现代码原始值 |
|---|---|---|
| 与隐藏社区的吻合度（ARI）K-means → DBSCAN | **0.649 → 0.996** | 0.649 → 0.996 |
| 孤立森林选出的房子中真正孤立的房子 | **8 / 10** | 8 / 10 |
| PCA 两根轴保留的部分 | **0.932** | 0.932（第一轴 0.745 · 第二轴 0.187） |

其他数值：轮廓系数（k = 2~8）2 0.582 · 3 0.620 · 4 0.592 · 5 0.588 · 6 0.579 · 7 0.500 · 8 0.424 → 最高的 k = 3 · K-means k=3 时弯曲小巷130间被分为67 + 63间 · Ward 树合并399次，剪成三组 ARI 0.644 · DBSCAN（半径 1.1，含自己4间以上）3个群组，灰色11间中含10间孤立的房子 · 高斯混合 3 ARI 0.649，最大概率低于0.9的暧昧的房子9间（全部在弯曲小巷）· 孤立森林200棵树平均切割 孤立房子 5.678 · 社区房子 7.798

## 数据

**Labtown寄宿屋 · 示例数据**400间。并非真实社区，而是 `tools/experiment.py` 以种子11生成的值。没有价格列。

| 列 | 含义 | 范围 | 画面·模型坐标 |
|---|---|---|---|
| x1 | 面积（m²） | 40 ~ 160 | (x1 − 40) / 10 → 0 ~ 12 |
| x2 | 走到车站的时间（分钟）—— EP.07的房间数被X2带来的新列所取代 | 0 ~ 30 | x2 / 3 → 0 ~ 10 |
| x3 | 房龄（建成多少年） | 0 ~ 40 | x3 × 0.3 → 0 ~ 12 |
| （隐藏名牌） | 车站前单间公寓区140 · 江边弯曲小巷130 · 山坡小区120 · 孤立房子10 | | 不提供给模型，仅在最后比较时使用 |

三根轴的单位各不相同，所以所有模型都以“调整过刻度的坐标”来计算距离。弯曲小巷是像新月一样弯曲的带状，因此假设群组为圆形的模型（K-means·Ward·高斯混合）会将其一分为二。

## 部分（第0部分漫画 + 10个，台词42句）

| # | 部分 | 场景 |
|---|---|---|
| 0 | 漫画所示情况 | 四格漫画 → 最后一格里坐标网格生长出来 |
| 1 | 开场：价格标签不见了 | **3D** 灰色点400个 → 染成三群，先看结果 |
| 2 | 没有价格的点 | 价格列空着的账本 + **3D** 示例房子，刻度调整 |
| 3 | 群组数是否合适（K-means） | **3D** 三个中心 + 轮廓系数曲线，弯曲小巷被分开 |
| 4 | 归并成树（层次聚类） | **3D** X2借出上方的轴，地板上长出树，剪断高度 → 群组数 |
| 5 | 按紧密程度归并（DBSCAN） | **3D** 半径球 → 向邻居扩散，灰色的孤立房子 |
| 6 | 概率云（高斯混合） | **3D** 三朵椭圆云，按概率混合的颜色，暧昧的房子 |
| 7 | 独自留下的房子（孤立森林） | **3D** 切割箱子（孤立房子 vs 社区房子），选出的10间 |
| 8 | 社区地图（PCA） | **3D** 第一轴·第二轴 → 压平成平面 + 二维社区地图 |
| 9 | 年表 · 代码 · 结果 | 七个年表 → 结果表，代码行高亮 |
| 10 | 总结与代价 | **3D** 公开隐藏名牌 + 吻合度（ARI）柱状图 |

结尾特效：像素彩纸，结果卡6张，X1·X2·X3依次跳出来打招呼。

## 文件夹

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

重新生成：`python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

没有漫画插图时会显示封面代替。将 Genspark 图片放入 `images/comic/` 后重新运行 `build_page.py` 即会自动使用。

## 出处

- 原创构思：以经典机器学习信息图卡（MindFrame Labs 标注）的无监督学习主题，重新构成 EP.07 监督学习的对应篇。未使用原图的图样、数字或标志。
- K. Pearson, "On Lines and Planes of Closest Fit to Systems of Points in Space", *Philosophical Magazine*, 1901 (PCA)
- J. H. Ward, "Hierarchical Grouping to Optimize an Objective Function", *JASA*, 1963
- J. MacQueen, "Some Methods for Classification and Analysis of Multivariate Observations", *5th Berkeley Symposium*, 1967 (K-means)
- A. P. Dempster, N. M. Laird, D. B. Rubin, "Maximum Likelihood from Incomplete Data via the EM Algorithm", *JRSS B*, 1977
- P. J. Rousseeuw, "Silhouettes: a Graphical Aid to the Interpretation and Validation of Cluster Analysis", *J. Comput. Appl. Math.*, 1987
- M. Ester, H.-P. Kriegel, J. Sander, X. Xu, "A Density-Based Algorithm for Discovering Clusters in Large Spatial Databases with Noise", *KDD*, 1996
- F. T. Liu, K. M. Ting, Z.-H. Zhou, "Isolation Forest", *ICDM*, 2008
- 插图：角色包 [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="ja"></a>

# 助手ハルの3次元実験室 · EP.09 — 値札が消えた下宿

> EP.07の下宿台帳から値札(正解 y)が飛んでしまいました。灰色の点400個だけが残った3次元の座標の部屋で、蛍研究員・アバボットと一緒に**教師なし学習の5つの場面**(まとめると減らす)を見ていきます。[EP.07 教師あり学習](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/)の鏡version です。

- ページ：`index.html` (GitHub Pages、1ファイル) → https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ja.html
- 進行：助手ハル · ショウジョウバエ研究員(疑う担当) · アバボット(確信担当)、未公開の仲間 X1・X2・X3(シルエット)は3つの軸の持ち主
- 問い：**正解がなくても、点たちはひとりでに群れを見つけられるか？**

## 言語

このシリーズは韓国語の原本と、外国語版6つで見られます。

- 選び方：画面上部のメニューの 🌐 言語選択ボックス、または右下の 🌐 バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切り替え：韓国語のページに初めて入ったとき、ブラウザの言語が対応言語ならその言語版へ移ります。翻訳版のアドレスから入った場合はそのまま開きます。
- アドレスの末尾に `?lang=en` のように付けると、その言語ですぐ開きます。
- 言語版のファイルは `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | すぐ見る |
|---|---|---|
| 한국어 | `index.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.html) |
| English | `index.en.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 主要な数字

| 主要な数字 | 画面の値 | 再現コードの元の値 |
|---|---|---|
| 隠れた町との一致度(ARI) K-means → DBSCAN | **0.649 → 0.996** | 0.649 → 0.996 |
| 孤立の森が選んだ家のうち本当の離れの家 | **8 / 10** | 8 / 10 |
| PCA軸2本が残した分 | **0.932** | 0.932 (第1軸 0.745 · 第2軸 0.187) |

その他の値：シルエットスコア(k = 2〜8) 2 0.582 · 3 0.620 · 4 0.592 · 5 0.588 · 6 0.579 · 7 0.500 · 8 0.424 → 最も高いのは k = 3 · K-means k=3では曲がった路地130軒が67 + 63軒に分かれる · ワードの木は399回合流、3つに切ったARI 0.644 · DBSCAN(半径1.1、自分を含む4軒)群れ3つ、灰色11軒のうち離れの家10軒 · ガウス混合3 ARI 0.649、いちばん大きい確率0.9未満が9軒(すべて曲がった路地) · 孤立の森200本の平均切り分け 離れの家 5.678 · 町の家 7.798

## データ

**ラウンドタウンの下宿・サンプルデータ** 400軒。実在の町ではなく、`tools/experiment.py` がシード11で作った値です。値段の列はありません。

| 列 | 意味 | 範囲 | 画面・モデルの座標 |
|---|---|---|---|
| x1 | 面積 (m²) | 40 ~ 160 | (x1 − 40) / 10 → 0 ~ 12 |
| x2 | 駅までの歩く時間 (分) — EP.07の部屋数の代わりに、X2が持ってきた新しい列 | 0 ~ 30 | x2 / 3 → 0 ~ 10 |
| x3 | 築年数 (建ってから何年) | 0 ~ 40 | x3 × 0.3 → 0 ~ 12 |
| (隠れた名札) | 駅前のワンルーム街 140 · 川沿いの曲がった路地 130 · 丘の上の団地 120 · 離れの家 10 | | モデルには渡さず、最後の比較にだけ使用 |

3つの軸は単位が違うので、どのモデルも「目盛りをそろえた座標」で距離を測ります。曲がった路地は三日月のように曲がった帯なので、丸い群れを仮定するモデル(K-means・ワード・ガウス混合)は半分に切ってしまいます。

## パート (0番のまんが + 10個、せりふ42個)

| # | パート | 場面 |
|---|---|---|
| 0 | まんがで見る状況 | まんが4枚 → 最後の1枚で座標の格子が伸びる |
| 1 | 導入：値札が消えました | **3D** 灰色の点400個 → 3つの群れに染まる、結果が先に見える |
| 2 | 値札のない点 | 値段の列が空の台帳 + **3D** の例の家、目盛りをそろえる |
| 3 | 群れはいくつが正しいか (K-means) | **3D** 中心3つ + シルエットの曲線、曲がった路地が割れる |
| 4 | 樹形図 (階層的クラスタリング) | **3D** X2が上の軸を貸し、床から木が伸びる、切る高さ → 群れの数 |
| 5 | 密度でまとめる (DBSCAN) | **3D** 半径の球 → 隣へ広がる、灰色の離れの家 |
| 6 | 確率の雲 (ガウス混合) | **3D** 楕円の雲3つ、確率で混ざった色、あいまいな家 |
| 7 | ひとりぼっちの家 (孤立の森) | **3D** 切り分けの箱(離れの家 vs 町の家)、選んだ10軒 |
| 8 | 町の地図 (PCA) | **3D** 第1軸・第2軸 → 平面に寝かせる + 2Dの町の地図 |
| 9 | 年表 · コード · 結果 | 年表7つ → 結果の表、コード行をハイライト |
| 10 | まとめと代償 | **3D** 隠れた名札の公開 + 一致度(ARI)の棒グラフ |

エンディング：ピクセルの紙吹雪、結果カード6枚、X1・X2・X3が順に飛び跳ねてあいさつ。

## フォルダ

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

作り直し：`python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

まんがの絵がない場合は表紙が代わりに表示されます。Genspark の絵を `images/comic/` に入れて `build_page.py` を再実行すると自動で使われます。

## 出典

- 原案：古典機械学習のインフォグラフィックカード(MindFrame Labs表記)の教師なし学習のテーマを、EP.07の教師あり学習と対になるように組み直しました。原図の絵・数字・ロゴは使っていません。
- K. Pearson, "On Lines and Planes of Closest Fit to Systems of Points in Space", *Philosophical Magazine*, 1901 (PCA)
- J. H. Ward, "Hierarchical Grouping to Optimize an Objective Function", *JASA*, 1963
- J. MacQueen, "Some Methods for Classification and Analysis of Multivariate Observations", *5th Berkeley Symposium*, 1967 (K-means)
- A. P. Dempster, N. M. Laird, D. B. Rubin, "Maximum Likelihood from Incomplete Data via the EM Algorithm", *JRSS B*, 1977
- P. J. Rousseeuw, "Silhouettes: a Graphical Aid to the Interpretation and Validation of Cluster Analysis", *J. Comput. Appl. Math.*, 1987
- M. Ester, H.-P. Kriegel, J. Sander, X. Xu, "A Density-Based Algorithm for Discovering Clusters in Large Spatial Databases with Noise", *KDD*, 1996
- F. T. Liu, K. M. Ting, Z.-H. Zhou, "Isolation Forest", *ICDM*, 2008
- 絵：キャラクターパック [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="uz"></a>

# Yordamchi Haru 3 oʻlchamli laboratoriyasi · EP.09 — Narxlar yozilmagan uy

> EP.07 uy daftaridan narxlar (javob y) yoʻqoldi. Faqat kulrang 400 nuqta qolgan 3 oʻlchamli koordinata xonasida, Meva pashshasi tadqiqotchisi va AbaBot bilan **nazoratsiz oʻrganish beshta sahnasi**ni (guruhlash va soddalashtirish) koʻramiz. [EP.07 nazoratli oʻrganish](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/) ning teskari tomoni.

- Sahifa: `index.html` (GitHub Pages, bitta fayl) → https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.uz.html
- Ishtirokchilar: Yordamchi Haru · Meva pashshasi tadqiqotchisi (shubha) · AbaBot (ishonch), oshkor etilmagan oila aʼzolari X1·X2·X3 (siluet) — uchta oʻqning egalari
- Savol: **Javobsiz, nuqtalar oʻzi guruh topa oladimi?**

## Til

Bu seriya koreyscha asl nusxasi va 6 ta tarjima bilan koʻriladi.

- Tanlash: sahifaning yuqori menyusidagi 🌐 til tanlash katagi yoki oʻng pastdagi 🌐 bannerdan tanlanadi. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik oʻtish: koreyscha sahifaga birinchi kirganda, brauzer tili qoʻllab-quvvatlanadigan boʻlsa, oʻsha tildagi sahifaga oʻtiladi. Tarjima manziliga kirilsa, oʻsha holicha ochiladi.
- Manzil oxiriga `?lang=en` kabi qoʻshilsa, oʻsha tilda darhol ochiladi.
- Tildagi fayl nomi `nom.tilkodi.html` shaklida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Bevosita koʻrish |
|---|---|---|
| 한국어 | `index.html` | [Bevosita koʻrish](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.html) |
| English | `index.en.html` | [Bevosita koʻrish](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [Bevosita koʻrish](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Bevosita koʻrish](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Bevosita koʻrish](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [Bevosita koʻrish](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Bevosita koʻrish](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Asosiy raqamlar

| Asosiy raqamlar | Ekrandagi qiymat | Takror kod asl qiymati |
|---|---|---|
| Yashirin mahalla bilan moslik (ARI) K-means → DBSCAN | **0.649 → 0.996** | 0.649 → 0.996 |
| Izolyatsiya oʻrmoni belgilagan uylardan haqiqiy chekka uy | **8 / 10** | 8 / 10 |
| PCA ikki oʻqning ulushi | **0.932** | 0.932 (birinchi oʻq 0.745 · ikkinchi oʻq 0.187) |

Boshqa qiymatlar: siluet balli (k = 2~8) 2 0.582 · 3 0.620 · 4 0.592 · 5 0.588 · 6 0.579 · 7 0.500 · 8 0.424 → eng yuqori k = 3 · K-means k=3 da egri koʻchadagi 130 ta uy 67 + 63 ga boʻlinadi · Ward daraxti 399-marta birlashtirdi, uchga kesilganda ARI 0.644 · DBSCAN (radius 1.1, oʻzi bilan 4 ta uy) 3 guruh, 11 kulrang uy ichida 10 ta chekka uy · Gauss aralashmasi 3 ARI 0.649, eng katta ehtimoli 0.9 dan kam 9 ta uy (hammasi egri koʻcha) · Izolyatsiya oʻrmoni 200 daraxt oʻrtacha kesish: chekka uy 5.678 · mahalla uyi 7.798

## Maʼlumot

**Labtown uy-joylari · namunaviy maʼlumot** 400 ta uy. Haqiqiy mahalla emas, `tools/experiment.py` ning urugʻ 11 bilan yaratgan qiymatlari. Narx ustuni yoʻq.

| Ustun | Maʼnosi | Qamrov | Ekran va model koordinatalari |
|---|---|---|---|
| x1 | Maydon (m²) | 40 ~ 160 | (x1 − 40) / 10 → 0 ~ 12 |
| x2 | Stansiyagacha yurish vaqti (daqiqa) — EP.07 dagi xona soni oʻrniga X2 olib kelgan yangi ustun | 0 ~ 30 | x2 / 3 → 0 ~ 10 |
| x3 | Yoshi (necha yil oldin qurilgan) | 0 ~ 40 | x3 × 0.3 → 0 ~ 12 |
| (yashirin belgi) | Stansiya oldi yotoqxonalar 140 · daryo boʻyidagi egri koʻcha 130 · tepalikdagi majmua 120 · chekka uy 10 | | Modelga berilmagan, faqat oxirgi solishtirishda ishlatilgan |

Uchta oʻqning birliklari turlicha, shuning uchun barcha modellar masofani «shkalasi tenglashtirilgan koordinata» boʻyicha oʻlchaydi. Egri koʻcha yarim oyga oʻxshash egilgan tasma boʻlgani uchun doiraviy guruhni taxmin qiluvchi modellar (K-means, Ward, Gauss aralashmasi) uni ikkiga boʻladi.

## Qismlar (0-kadr komiks + 10 ta qism, 42 replika)

| # | Qism | Sahna |
|---|---|---|
| 0 | Komiksda vaziyat | Komiks 4 kadr → oxirgi kadrda koordinata panjarasi oʻsadi |
| 1 | Kirish: narxlar yoʻqoldi | **3D** 400 ta kulrang nuqta → uch guruhga boʻyaladi, natija avval |
| 2 | Narxsiz nuqta | Narx ustuni boʻsh daftar + **3D** namuna uy, shkalani tenglashtirish |
| 3 | Necha guruh toʻgʻri (K-means) | **3D** uch markaz + siluet egri chizigʻi, egri koʻcha boʻlinadi |
| 4 | Daraxt boʻyicha guruhlash (ierarxik klasterlash) | **3D** X2 yuqori oʻqni beradi, panjarada daraxt oʻsadi, kesish balandligi → guruh soni |
| 5 | Zichlik boʻyicha guruhlash (DBSCAN) | **3D** radiusli sharlar → qoʻshnilarga tarqalish, kulrang chekka uylar |
| 6 | Ehtimollik buluti (Gauss aralashmasi) | **3D** uchta ellips bulut, ehtimollik aralashgan rang, noaniq uylar |
| 7 | Yolgʻiz qolgan uy (Izolyatsiya oʻrmoni) | **3D** kesish quti (chekka va mahalla uylari), belgilangan 10 uy |
| 8 | Mahalla xaritasi (PCA) | **3D** birinchi va ikkinchi oʻq → tekislikka yotqizish + 2D mahalla xaritasi |
| 9 | Yil jadvali · kod · natijalar | 7 ta yil jadvali → natijalar jadvali, kod qatorlari ajratib koʻrsatiladi |
| 10 | Xulosa va narx | **3D** yashirin belgilarni ochish + moslik (ARI) ustunlari |

Oxirgi voqea: piksel qogʻoz parchalari, 6 ta natija kartasi, X1·X2·X3 navbatma-navbat sakrab salomlashadi.

## Papka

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

Qayta yaratish: `python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

Komiks rasmi boʻlmasa, muqova oʻrnida koʻrinadi. Genspark rasmini `images/comic/` ga joylab `build_page.py` ni qayta ishga tushirsangiz, avtomatik ishlatiladi.

## Manba

- Asl gʻoya: klassik mashinaviy oʻrganish infografika kartasining (MindFrame Labs belgisi) nazoratsiz oʻrganish mavzusi EP.07 nazoratli oʻrganishning juftligi sifatida qayta tuzildi. Asl rasm, raqam va logotip ishlatilmadi.
- K. Pearson, "On Lines and Planes of Closest Fit to Systems of Points in Space", *Philosophical Magazine*, 1901 (PCA)
- J. H. Ward, "Hierarchical Grouping to Optimize an Objective Function", *JASA*, 1963
- J. MacQueen, "Some Methods for Classification and Analysis of Multivariate Observations", *5th Berkeley Symposium*, 1967 (K-means)
- A. P. Dempster, N. M. Laird, D. B. Rubin, "Maximum Likelihood from Incomplete Data via the EM Algorithm", *JRSS B*, 1977
- P. J. Rousseeuw, "Silhouettes: a Graphical Aid to the Interpretation and Validation of Cluster Analysis", *J. Comput. Appl. Math.*, 1987
- M. Ester, H.-P. Kriegel, J. Sander, X. Xu, "A Density-Based Algorithm for Discovering Clusters in Large Spatial Databases with Noise", *KDD*, 1996
- F. T. Liu, K. M. Ting, Z.-H. Zhou, "Isolation Forest", *ICDM*, 2008
- Rasmlar: personaj toʻplami [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="ru"></a>

# Трёхмерная лаборатория помощницы Ха-Ру · EP.09 — Дом без ценников

> В журнале пансиона из EP.07 пропали ценники (ответы y). В трёхмерной координатной комнате остались только 400 серых точек. Вместе с дрозофилой и АбаБотом смотрим **пять сцен обучения без учителя** (группировка и сжатие). Это зеркальная часть [EP.07 обучение с учителем](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/).

- Страница: `index.html` (GitHub Pages, один файл) → https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ru.html
- Участники: помощница Ха-Ру · исследователь-дрозофила (отвечает за сомнения) · АбаБот (отвечает за уверенность); невышедшие пока X1·X2·X3 (силуэты) — хозяева трёх осей
- Вопрос: **Могут ли точки без ответов сами найти группы?**

## Язык

Эту серию можно смотреть на корейском (оригинал) и ещё на шести языках.

- Как выбрать: в верхнем меню выберите язык в поле 🌐 или нажмите баннер 🌐 в правом нижнем углу. Выбор сохраняется в браузере.
- Автопереход: при первом входе на корейскую страницу, если язык браузера поддерживается, открывается версия на этом языке. Если вы открыли ссылку на языковую версию, она откроется как есть.
- Добавьте к адресу `?lang=en` (или другой код), чтобы сразу открыть нужный язык.
- Файлы языковых версий имеют вид `имя.код-языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Ключевые числа

| Ключевые числа | Значение на экране | Исходное значение в коде воспроизведения |
|---|---|---|
| Совпадение со скрытыми районами (ARI) K-means → DBSCAN | **0.649 → 0.996** | 0.649 → 0.996 |
| Среди комнат, отмеченных изолирующим лесом, настоящие отдельные дома | **8 / 10** | 8 / 10 |
| Вклад двух осей PCA | **0.932** | 0.932 (первая ось 0.745 · вторая ось 0.187) |

Прочие значения: балл силуэта (k = 2–8) 2 0.582 · 3 0.620 · 4 0.592 · 5 0.588 · 6 0.579 · 7 0.500 · 8 0.424 → наибольший k = 3 · K-means при k=3 делит изогнутый переулок 130 комнат на 67 + 63 · дерево Варда 399 слияний, при обрезке на трёх ARI 0.644 · DBSCAN (радиус 1.1, 4 комнаты включая себя) 3 группы, среди 11 серых 10 отдельных домов · гауссова смесь 3 ARI 0.649, наибольшая вероятность меньше 0.9 у 9 комнат (все в изогнутом переулке) · изолирующий лес 200 деревьев, среднее число разрезов отдельных домов 5.678 · жилых домов 7.798

## данные

**Пример данных пансиона LabTown** — 400 комнат. Это не реальный район: значения созданы `tools/experiment.py` с seed 11. Столбца цены нет.

| Столбец | Смысл | Объём | Координаты на экране и в модели |
|---|---|---|---|
| x1 | Площадь (м²) | 40 ~ 160 | (x1 − 40) / 10 → 0 ~ 12 |
| x2 | Время пешком до станции (мин) — новый столбец от X2 вместо числа комнат из EP.07 | 0 ~ 30 | x2 / 3 → 0 ~ 10 |
| x3 | Возраст здания (лет) | 0 ~ 40 | x3 × 0.3 → 0 ~ 12 |
| (скрытый ярлык) | Комнаты у станции 140 · изогнутый переулок у реки 130 · жилой комплекс на холме 120 · отдельные дома 10 | | Не подаётся модели, используется только в последнем сравнении |

У трёх осей разные единицы, поэтому все модели измеряют расстояния по «выровненным координатам». Изогнутый переулок похож на изогнутую полосу, поэтому модели, предполагающие круглые группы (K-means, дерево Варда, гауссова смесь), делят его пополам.

## Части (комикс часть 0 + 10 частей, 42 реплики)

| # | Часть | Сцена |
|---|---|---|
| 0 | Ситуация в комиксе | Четыре кадра комикса → в последнем кадре вырастает координатная сетка |
| 1 | Вступление: ценники пропали | **3D** 400 серых точек → окрашиваются в три группы, сначала результат |
| 2 | Точка без ценника | Журнал с пустым столбцом цены + **3D** пример комнаты, выравнивание шкал |
| 3 | Сколько групп? (K-means) | **3D** три центра + кривая силуэта, изогнутый переулок делится |
| 4 | Дерево группировки (иерархическая кластеризация) | **3D** X2 одалживает верхнюю ось, дерево растёт от пола, высота обрезки → число групп |
| 5 | Группировка по плотности (DBSCAN) | **3D** шарики радиуса → соседи присоединяются, серые отдельные дома |
| 6 | Облака вероятности (гауссова смесь) | **3D** три эллиптических облака, цвета смешаны по вероятности, неоднозначные комнаты |
| 7 | Одиночки в изоляции (изолирующий лес) | **3D** коробки разрезов (отдельные дома и жилые дома), 10 отмеченных комнат |
| 8 | Карта района (PCA) | **3D** первая и вторая оси → разворачивание на плоскость + двумерная карта района |
| 9 | Хронология · код · результаты | 7 дат → таблица результатов, подсвечивание строк кода |
| 10 | Итоги и цена | **3D** раскрытие скрытых ярлыков районов + столбцы совпадения (ARI) |

Финальное событие: пиксельное конфетти, 6 карточек результатов, X1·X2·X3 по очереди подпрыгивают и здороваются.

## Папка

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

Пересборка: `python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

Если картинок комикса нет, вместо них показывается обложка. Положите рисунки Genspark в `images/comic/`, и после повторного запуска `build_page.py` они подключатся автоматически.

## Источник

- Исходная идея: тема обучения без учителя из классической инфографики машинного обучения (обозначение MindFrame Labs) переработана как пара к обучению с учителем из EP.07. Оригинальные рисунки, цифры и логотипы не использованы.
- K. Pearson, "On Lines and Planes of Closest Fit to Systems of Points in Space", *Philosophical Magazine*, 1901 (PCA)
- J. H. Ward, "Hierarchical Grouping to Optimize an Objective Function", *JASA*, 1963
- J. MacQueen, "Some Methods for Classification and Analysis of Multivariate Observations", *5th Berkeley Symposium*, 1967 (K-means)
- A. P. Dempster, N. M. Laird, D. B. Rubin, "Maximum Likelihood from Incomplete Data via the EM Algorithm", *JRSS B*, 1977
- P. J. Rousseeuw, "Silhouettes: a Graphical Aid to the Interpretation and Validation of Cluster Analysis", *J. Comput. Appl. Math.*, 1987
- M. Ester, H.-P. Kriegel, J. Sander, X. Xu, "A Density-Based Algorithm for Discovering Clusters in Large Spatial Databases with Noise", *KDD*, 1996
- F. T. Liu, K. M. Ting, Z.-H. Zhou, "Isolation Forest", *ICDM*, 2008
- Картинки: набор персонажей [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="vi"></a>

# Phòng thí nghiệm 3D của trợ lý Haru · Tập 09 — Ngôi nhà trọ mất bảng giá

> Trong bảng ghi chép nhà trọ Tập 07, bảng giá (nhãn y) đã biến mất. Trong phòng tọa độ 3 chiều chỉ còn 400 chấm xám, cùng Ruồi giấm và AbaBot, ta xem **năm cảnh học không giám sát** (gom nhóm và rút gọn). Đây là bản đối xứng của [học có giám sát Tập 07](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/).

- Trang: `index.html` (GitHub Pages, một tệp) → https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.vi.html
- Nhân vật: trợ lý Haru · Nhà nghiên cứu Ruồi giấm (phụ trách nghi ngờ) · AbaBot (phụ trách tự tin), các thành viên chưa công khai X1·X2·X3 (silhouette) là chủ của ba trục
- Câu hỏi: **Không có đáp án, các điểm có tự tìm ra được nhóm không?**

## Ngôn ngữ

Loạt bài này có bản gốc tiếng Hàn và 6 bản ngoại ngữ.

- Cách chọn: chọn trong hộp 🌐 ngôn ngữ ở menu trên cùng hoặc banner 🌐 phía dưới bên phải. Ngôn ngữ đã chọn được ghi nhớ trên trình duyệt.
- Tự chuyển: lần đầu vào trang tiếng Hàn, nếu ngôn ngữ trình duyệt được hỗ trợ thì chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở đúng bản đó.
- Thêm `?lang=en` vào cuối địa chỉ để mở ngay bằng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mãngônngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Con số chính

| Con số chính | Giá trị trên màn hình | Giá trị gốc trong mã tái lập |
|---|---|---|
| Độ trùng với khu phố ẩn (ARI) K-means → DBSCAN | **0.649 → 0.996** | 0.649 → 0.996 |
| Trong các căn Isolation Forest chọn, số căn hẻm hút thật | **8 / 10** | 8 / 10 |
| Phần giữ lại của PCA hai trục | **0.932** | 0.932 (trục đầu 0.745 · trục hai 0.187) |

Các giá trị khác: điểm silhouette (k = 2~8) 2 0.582 · 3 0.620 · 4 0.592 · 5 0.588 · 6 0.579 · 7 0.500 · 8 0.424 → cao nhất k = 3 · K-means với k=3 chia con hẻm cong 130 căn thành 67 + 63 · cây Ward gộp 399 lần, cắt ba nhóm ARI 0.644 · DBSCAN (bán kính 1.1, 4 căn kể cả mình) ba nhóm, 11 căn xám có 10 căn hẻm hút · hỗn hợp Gauss 3 ARI 0.649, 9 căn có xác suất lớn nhất dưới 0.9 (đều ở con hẻm cong) · Isolation Forest 200 cây số nhát cắt trung bình hẻm hút 5.678 · căn khu phố 7.798

## Dữ liệu

**Nhà trọ Labtown · dữ liệu minh họa** 400 căn. Không phải khu phố thật mà là giá trị do `tools/experiment.py` tạo với seed 11. Không có cột giá.

| Cột | Ý nghĩa | Phạm vi | Tọa độ hiển thị·mô hình |
|---|---|---|---|
| x1 | Diện tích (m²) | 40 ~ 160 | (x1 − 40) / 10 → 0 ~ 12 |
| x2 | Thời gian đi bộ tới ga (phút) — cột mới X2 mang đến thay cho số phòng ở Tập 07 | 0 ~ 30 | x2 / 3 → 0 ~ 10 |
| x3 | Năm xây (đã xây được bao nhiêu năm) | 0 ~ 40 | x3 × 0.3 → 0 ~ 12 |
| (nhãn ẩn) | Nhà trọ trước ga 140 · con hẻm cong ven sông 130 · khu nhà trên đồi 120 · hẻm hút 10 | | Không đưa cho mô hình, chỉ dùng ở phần so sánh cuối |

Ba trục có đơn vị khác nhau nên mọi mô hình đo khoảng cách trên 'tọa độ đã căn thang'. Con hẻm cong là dải uốn như trăng khuyết, nên các mô hình giả định nhóm tròn (K-means · Ward · hỗn hợp Gauss) sẽ cắt đôi nó.

## Phần (truyện tranh số 0 + 10 mục, 42 câu thoại)

| # | Phần | Cảnh |
|---|---|---|
| 0 | Tình huống theo truyện tranh | Truyện tranh 4 khung → khung cuối lưới tọa độ mọc lên |
| 1 | Mở đầu: bảng giá đã biến mất | **3D** 400 điểm xám → nhuộm thành ba nhóm, xem kết quả trước |
| 2 | Điểm không có bảng giá | Sổ có cột giá trống + căn ví dụ **3D**, căn thang đo |
| 3 | Bao nhiêu nhóm là đúng (K-means) | **3D** ba tâm + đường silhouette, con hẻm cong bị chia |
| 4 | Cây gộp nhóm (phân cấp) | **3D** X2 mượn trục trên, cây mọc từ đáy, độ cao cắt → số nhóm |
| 5 | Gom theo độ chặt (DBSCAN) | **3D** cầu bán kính → lan sang láng giềng, căn hẻm hút xám |
| 6 | Mây xác suất (hỗn hợp Gauss) | **3D** ba đám mây elip, màu trộn theo xác suất, căn mơ hồ |
| 7 | Điểm lẻ loi (Isolation Forest) | **3D** hộp cắt (hẻm hút vs khu phố), 10 căn được chọn |
| 8 | Bản đồ khu phố (PCA) | **3D** trục đầu·trục hai → trải phẳng + bản đồ khu phố 2D |
| 9 | Dòng thời gian · Mã · Kết quả | 7 mốc thời gian → bảng kết quả, nhấn mạnh dòng mã |
| 10 | Tổng kết và cái giá phải trả | **3D** mở tên khu phố ẩn + thanh độ trùng (ARI) |

Sự kiện kết thúc: giấy màu pixel, 6 thẻ kết quả, X1·X2·X3 lần lượt nhảy lên chào.

## Thư mục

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

Dựng lại: `python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

Khi chưa có hình truyện tranh, ảnh bìa sẽ hiển thị thay. Đặt hình Genspark vào `images/comic/` rồi chạy lại `build_page.py` là tự động dùng.

## Nguồn

- Ý tưởng gốc: lấy chủ đề học không giám sát từ thẻ infographic machine learning cổ điển (ký hiệu MindFrame Labs) và dựng lại như cặp đôi với học có giám sát Tập 07. Không dùng hình, số hay logo gốc.
- K. Pearson, "On Lines and Planes of Closest Fit to Systems of Points in Space", *Philosophical Magazine*, 1901 (PCA)
- J. H. Ward, "Hierarchical Grouping to Optimize an Objective Function", *JASA*, 1963
- J. MacQueen, "Some Methods for Classification and Analysis of Multivariate Observations", *5th Berkeley Symposium*, 1967 (K-means)
- A. P. Dempster, N. M. Laird, D. B. Rubin, "Maximum Likelihood from Incomplete Data via the EM Algorithm", *JRSS B*, 1977
- P. J. Rousseeuw, "Silhouettes: a Graphical Aid to the Interpretation and Validation of Cluster Analysis", *J. Comput. Appl. Math.*, 1987
- M. Ester, H.-P. Kriegel, J. Sander, X. Xu, "A Density-Based Algorithm for Discovering Clusters in Large Spatial Databases with Noise", *KDD*, 1996
- F. T. Liu, K. M. Ting, Z.-H. Zhou, "Isolation Forest", *ICDM*, 2008
- Hình: bộ nhân vật [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="en"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# Assistant Haru's 3D Lab · EP.09 — The Boarding House With No Price Tags

> The price tags (the label y) have vanished from the EP.07 boarding-house ledger. In a 3D coordinate room with only 400 gray dots left, you'll watch **five unsupervised learning scenes** (grouping and shrinking) with the Fruit Fly Researcher and AbaBot. It's the mirror edition of [EP.07 Supervised Learning](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/).

- Page: `index.html` (GitHub Pages, a single file) → https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.en.html
- Cast: Assistant Haru · Fruit Fly Researcher (doubt) · AbaBot (confidence). Unreleased family members X1, X2, X3 (silhouettes) are the owners of the three axes.
- Question: **Without answers, can points find groups on their own?**

## Language

This series is available in the original Korean and six translated editions.

- How to choose: pick from the 🌐 language selector at the top menu or the 🌐 banner at the bottom right. Your choice is remembered by the browser.
- Auto-switch: on your first visit to the Korean page, if your browser language is supported, it moves you to that language edition. Opening a translated address keeps that language.
- Add `?lang=en` (and similar) to the end of the address to open that language directly.
- Language edition files are named `name.langcode.html`.

<!-- i18n:langtable -->
| Language | File name | Open |
|---|---|---|
| 한국어 | `index.html` | [Open](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.html) |
| English | `index.en.html` | [Open](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [Open](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Open](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Open](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [Open](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Open](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Key numbers

| Key numbers | On-screen value | Original value in reproduction code |
|---|---|---|
| Match with hidden neighborhoods (ARI) K-means → DBSCAN | **0.649 → 0.996** | 0.649 → 0.996 |
| Truly isolated houses among those Isolation Forest pointed at | **8 / 10** | 8 / 10 |
| What the two PCA axes keep | **0.932** | 0.932 (first axis 0.745 · second axis 0.187) |

Other values: silhouette score (k = 2–8) 2 0.582 · 3 0.620 · 4 0.592 · 5 0.588 · 6 0.579 · 7 0.500 · 8 0.424 → highest at k = 3 · K-means at k=3 splits the 130 curved-alley houses into 67 + 63 · Ward tree merged 399 times, cut into three ARI 0.644 · DBSCAN (radius 1.1, 4 houses including itself) 3 groups, 10 isolated houses among 11 gray · Gaussian mixture 3 ARI 0.649, 9 houses with top probability below 0.9 (all in the curved alley) · Isolation Forest 200 trees average cuts: isolated 5.678 · neighborhood 7.798

## Data

**Labtown Boarding Houses · sample data**, 400 houses. Not a real town; these values were generated by `tools/experiment.py` with seed 11. There is no price column.

| Column | Meaning | Scope | Screen / model coordinates |
|---|---|---|---|
| x1 | Area (m²) | 40 ~ 160 | (x1 − 40) / 10 → 0 ~ 12 |
| x2 | Walking time to the station (min) — the new column X2 brought instead of room count, in EP.07 | 0 ~ 30 | x2 / 3 → 0 ~ 10 |
| x3 | Age (years since built) | 0 ~ 40 | x3 × 0.3 → 0 ~ 12 |
| (hidden name tag) | Studio town 140 · Curved alley by the river 130 · Hillside complex 120 · Isolated houses 10 | | Not given to the model; used only in the final comparison |

The three axes have different units, so every model measures distance on 'scale-matched coordinates'. The curved alley is a band bent like a crescent moon, so models that assume round groups (K-means, Ward, Gaussian mixture) cut it in half.

## Parts (comic panel 0 + 10 parts, 42 lines)

| # | Part | Scene |
|---|---|---|
| 0 | Situation in comic form | Four comic panels → a coordinate grid grows on the last panel |
| 1 | Intro: the price tags are gone | **3D** 400 gray dots → colored into three groups, the result first |
| 2 | Dots without price tags | Ledger with empty price column + **3D** example house, scale matching |
| 3 | How many groups? (K-means) | **3D** three centers + silhouette curve, curved alley splits |
| 4 | Hierarchical clustering (agglomerative) | **3D** X2 lends the upper axis, the tree grows from the floor, cut height → number of groups |
| 5 | Grouping by density (DBSCAN) | **3D** radius balls → spread to neighbors, gray isolated houses |
| 6 | Probability clouds (Gaussian mixture) | **3D** three elliptical clouds, colors mixed by probability, ambiguous houses |
| 7 | Lonely houses (Isolation Forest) | **3D** cut boxes (isolated vs neighborhood houses), the 10 pointed at |
| 8 | Neighborhood map (PCA) | **3D** first and second axes → laid flat + 2D neighborhood map |
| 9 | Timeline · code · results | Seven timeline entries → results table, code lines highlighted |
| 10 | Summary and trade-offs | **3D** reveal the hidden name tags + match (ARI) bar chart |

Ending event: pixel confetti, six result cards, X1, X2, and X3 pop up in turn to say hello.

## Folder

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

To rebuild: `python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

If the comic art is missing, a cover image is shown instead. Put Genspark art in `images/comic/` and rerun `build_page.py`, and it will be used automatically.

## Sources

- Original idea: the unsupervised learning topics from a classic machine learning infographic card (credited to MindFrame Labs) were rebuilt as a counterpart to EP.07's supervised learning. The original art, numbers, and logos are not used.
- K. Pearson, "On Lines and Planes of Closest Fit to Systems of Points in Space", *Philosophical Magazine*, 1901 (PCA)
- J. H. Ward, "Hierarchical Grouping to Optimize an Objective Function", *JASA*, 1963
- J. MacQueen, "Some Methods for Classification and Analysis of Multivariate Observations", *5th Berkeley Symposium*, 1967 (K-means)
- A. P. Dempster, N. M. Laird, D. B. Rubin, "Maximum Likelihood from Incomplete Data via the EM Algorithm", *JRSS B*, 1977
- P. J. Rousseeuw, "Silhouettes: a Graphical Aid to the Interpretation and Validation of Cluster Analysis", *J. Comput. Appl. Math.*, 1987
- M. Ester, H.-P. Kriegel, J. Sander, X. Xu, "A Density-Based Algorithm for Discovering Clusters in Large Spatial Databases with Noise", *KDD*, 1996
- F. T. Liu, K. M. Ting, Z.-H. Zhou, "Isolation Forest", *ICDM*, 2008
- Art: character pack [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="en"></a>

# Assistant Haru's 3D Lab · EP.09 — The Boarding House With No Price Tags

> The price tags (the label y) have vanished from the EP.07 boarding-house ledger. In a 3D coordinate room with only 400 gray dots left, you'll watch **five unsupervised learning scenes** (grouping and shrinking) with the Fruit Fly Researcher and AbaBot. It's the mirror edition of [EP.07 Supervised Learning](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/).

- Page: `index.html` (GitHub Pages, a single file) → https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.en.html
- Cast: Assistant Haru · Fruit Fly Researcher (doubt) · AbaBot (confidence). Unreleased family members X1, X2, X3 (silhouettes) are the owners of the three axes.
- Question: **Without answers, can points find groups on their own?**

## Language

This series is available in the original Korean and six translated editions.

- How to choose: pick from the 🌐 language selector at the top menu or the 🌐 banner at the bottom right. Your choice is remembered by the browser.
- Auto-switch: on your first visit to the Korean page, if your browser language is supported, it moves you to that language edition. Opening a translated address keeps that language.
- Add `?lang=en` (and similar) to the end of the address to open that language directly.
- Language edition files are named `name.langcode.html`.

<!-- i18n:langtable -->
| Language | File name | Open |
|---|---|---|
| 한국어 | `index.html` | [Open](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.html) |
| English | `index.en.html` | [Open](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [Open](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Open](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Open](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [Open](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Open](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Key numbers

| Key numbers | On-screen value | Original value in reproduction code |
|---|---|---|
| Match with hidden neighborhoods (ARI) K-means → DBSCAN | **0.649 → 0.996** | 0.649 → 0.996 |
| Truly isolated houses among those Isolation Forest pointed at | **8 / 10** | 8 / 10 |
| What the two PCA axes keep | **0.932** | 0.932 (first axis 0.745 · second axis 0.187) |

Other values: silhouette score (k = 2–8) 2 0.582 · 3 0.620 · 4 0.592 · 5 0.588 · 6 0.579 · 7 0.500 · 8 0.424 → highest at k = 3 · K-means at k=3 splits the 130 curved-alley houses into 67 + 63 · Ward tree merged 399 times, cut into three ARI 0.644 · DBSCAN (radius 1.1, 4 houses including itself) 3 groups, 10 isolated houses among 11 gray · Gaussian mixture 3 ARI 0.649, 9 houses with top probability below 0.9 (all in the curved alley) · Isolation Forest 200 trees average cuts: isolated 5.678 · neighborhood 7.798

## Data

**Labtown Boarding Houses · sample data**, 400 houses. Not a real town; these values were generated by `tools/experiment.py` with seed 11. There is no price column.

| Column | Meaning | Scope | Screen / model coordinates |
|---|---|---|---|
| x1 | Area (m²) | 40 ~ 160 | (x1 − 40) / 10 → 0 ~ 12 |
| x2 | Walking time to the station (min) — the new column X2 brought instead of room count, in EP.07 | 0 ~ 30 | x2 / 3 → 0 ~ 10 |
| x3 | Age (years since built) | 0 ~ 40 | x3 × 0.3 → 0 ~ 12 |
| (hidden name tag) | Studio town 140 · Curved alley by the river 130 · Hillside complex 120 · Isolated houses 10 | | Not given to the model; used only in the final comparison |

The three axes have different units, so every model measures distance on 'scale-matched coordinates'. The curved alley is a band bent like a crescent moon, so models that assume round groups (K-means, Ward, Gaussian mixture) cut it in half.

## Parts (comic panel 0 + 10 parts, 42 lines)

| # | Part | Scene |
|---|---|---|
| 0 | Situation in comic form | Four comic panels → a coordinate grid grows on the last panel |
| 1 | Intro: the price tags are gone | **3D** 400 gray dots → colored into three groups, the result first |
| 2 | Dots without price tags | Ledger with empty price column + **3D** example house, scale matching |
| 3 | How many groups? (K-means) | **3D** three centers + silhouette curve, curved alley splits |
| 4 | Hierarchical clustering (agglomerative) | **3D** X2 lends the upper axis, the tree grows from the floor, cut height → number of groups |
| 5 | Grouping by density (DBSCAN) | **3D** radius balls → spread to neighbors, gray isolated houses |
| 6 | Probability clouds (Gaussian mixture) | **3D** three elliptical clouds, colors mixed by probability, ambiguous houses |
| 7 | Lonely houses (Isolation Forest) | **3D** cut boxes (isolated vs neighborhood houses), the 10 pointed at |
| 8 | Neighborhood map (PCA) | **3D** first and second axes → laid flat + 2D neighborhood map |
| 9 | Timeline · code · results | Seven timeline entries → results table, code lines highlighted |
| 10 | Summary and trade-offs | **3D** reveal the hidden name tags + match (ARI) bar chart |

Ending event: pixel confetti, six result cards, X1, X2, and X3 pop up in turn to say hello.

## Folder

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

To rebuild: `python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

If the comic art is missing, a cover image is shown instead. Put Genspark art in `images/comic/` and rerun `build_page.py`, and it will be used automatically.

## Sources

- Original idea: the unsupervised learning topics from a classic machine learning infographic card (credited to MindFrame Labs) were rebuilt as a counterpart to EP.07's supervised learning. The original art, numbers, and logos are not used.
- K. Pearson, "On Lines and Planes of Closest Fit to Systems of Points in Space", *Philosophical Magazine*, 1901 (PCA)
- J. H. Ward, "Hierarchical Grouping to Optimize an Objective Function", *JASA*, 1963
- J. MacQueen, "Some Methods for Classification and Analysis of Multivariate Observations", *5th Berkeley Symposium*, 1967 (K-means)
- A. P. Dempster, N. M. Laird, D. B. Rubin, "Maximum Likelihood from Incomplete Data via the EM Algorithm", *JRSS B*, 1977
- P. J. Rousseeuw, "Silhouettes: a Graphical Aid to the Interpretation and Validation of Cluster Analysis", *J. Comput. Appl. Math.*, 1987
- M. Ester, H.-P. Kriegel, J. Sander, X. Xu, "A Density-Based Algorithm for Discovering Clusters in Large Spatial Databases with Noise", *KDD*, 1996
- F. T. Liu, K. M. Ting, Z.-H. Zhou, "Isolation Forest", *ICDM*, 2008
- Art: character pack [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="zh"></a>

# 《小哈鲁的三维实验室》EP.09——没有价格标签的寄宿屋

> EP.07寄宿屋账本上的价格标签（标准答案 y）不见了。在只剩灰色点400个的三维坐标房间里，与果蝇研究员、算盘宝一起观看**无监督学习五个场景**（归并与缩减）。这是 [EP.07 监督学习](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/) 的镜像篇。

- 页面：`index.html`（GitHub Pages，单文件）→ https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.zh.html
- 出演：助手小哈鲁 · 果蝇研究员（负责怀疑）· 算盘宝（负责确信），未公开的家人 X1·X2·X3（剪影）是三根轴的主人
- 问题：**没有答案，点们能自己找到群组吗？**

## 语言

本系列有韩语原版和六种外语版本可以阅读。

- 选择方法：在页面最上方菜单的 🌐 语言选择框，或右下角的 🌐 横幅中选择。所选语言会保存在浏览器中。
- 自动切换：首次进入韩语页面时，若浏览器语言是支持的语言，会转到该语言版本。若直接以译本地址进入，则原样打开。
- 在地址末尾加上 `?lang=en` 这样的参数，即可直接以该语言打开。
- 语言版文件为 `名称.语言代码.html` 的格式。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 核心数字

| 核心数字 | 画面数值 | 复现代码原始值 |
|---|---|---|
| 与隐藏社区的吻合度（ARI）K-means → DBSCAN | **0.649 → 0.996** | 0.649 → 0.996 |
| 孤立森林选出的房子中真正孤立的房子 | **8 / 10** | 8 / 10 |
| PCA 两根轴保留的部分 | **0.932** | 0.932（第一轴 0.745 · 第二轴 0.187） |

其他数值：轮廓系数（k = 2~8）2 0.582 · 3 0.620 · 4 0.592 · 5 0.588 · 6 0.579 · 7 0.500 · 8 0.424 → 最高的 k = 3 · K-means k=3 时弯曲小巷130间被分为67 + 63间 · Ward 树合并399次，剪成三组 ARI 0.644 · DBSCAN（半径 1.1，含自己4间以上）3个群组，灰色11间中含10间孤立的房子 · 高斯混合 3 ARI 0.649，最大概率低于0.9的暧昧的房子9间（全部在弯曲小巷）· 孤立森林200棵树平均切割 孤立房子 5.678 · 社区房子 7.798

## 数据

**Labtown寄宿屋 · 示例数据**400间。并非真实社区，而是 `tools/experiment.py` 以种子11生成的值。没有价格列。

| 列 | 含义 | 范围 | 画面·模型坐标 |
|---|---|---|---|
| x1 | 面积（m²） | 40 ~ 160 | (x1 − 40) / 10 → 0 ~ 12 |
| x2 | 走到车站的时间（分钟）—— EP.07的房间数被X2带来的新列所取代 | 0 ~ 30 | x2 / 3 → 0 ~ 10 |
| x3 | 房龄（建成多少年） | 0 ~ 40 | x3 × 0.3 → 0 ~ 12 |
| （隐藏名牌） | 车站前单间公寓区140 · 江边弯曲小巷130 · 山坡小区120 · 孤立房子10 | | 不提供给模型，仅在最后比较时使用 |

三根轴的单位各不相同，所以所有模型都以“调整过刻度的坐标”来计算距离。弯曲小巷是像新月一样弯曲的带状，因此假设群组为圆形的模型（K-means·Ward·高斯混合）会将其一分为二。

## 部分（第0部分漫画 + 10个，台词42句）

| # | 部分 | 场景 |
|---|---|---|
| 0 | 漫画所示情况 | 四格漫画 → 最后一格里坐标网格生长出来 |
| 1 | 开场：价格标签不见了 | **3D** 灰色点400个 → 染成三群，先看结果 |
| 2 | 没有价格的点 | 价格列空着的账本 + **3D** 示例房子，刻度调整 |
| 3 | 群组数是否合适（K-means） | **3D** 三个中心 + 轮廓系数曲线，弯曲小巷被分开 |
| 4 | 归并成树（层次聚类） | **3D** X2借出上方的轴，地板上长出树，剪断高度 → 群组数 |
| 5 | 按紧密程度归并（DBSCAN） | **3D** 半径球 → 向邻居扩散，灰色的孤立房子 |
| 6 | 概率云（高斯混合） | **3D** 三朵椭圆云，按概率混合的颜色，暧昧的房子 |
| 7 | 独自留下的房子（孤立森林） | **3D** 切割箱子（孤立房子 vs 社区房子），选出的10间 |
| 8 | 社区地图（PCA） | **3D** 第一轴·第二轴 → 压平成平面 + 二维社区地图 |
| 9 | 年表 · 代码 · 结果 | 七个年表 → 结果表，代码行高亮 |
| 10 | 总结与代价 | **3D** 公开隐藏名牌 + 吻合度（ARI）柱状图 |

结尾特效：像素彩纸，结果卡6张，X1·X2·X3依次跳出来打招呼。

## 文件夹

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

重新生成：`python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

没有漫画插图时会显示封面代替。将 Genspark 图片放入 `images/comic/` 后重新运行 `build_page.py` 即会自动使用。

## 出处

- 原创构思：以经典机器学习信息图卡（MindFrame Labs 标注）的无监督学习主题，重新构成 EP.07 监督学习的对应篇。未使用原图的图样、数字或标志。
- K. Pearson, "On Lines and Planes of Closest Fit to Systems of Points in Space", *Philosophical Magazine*, 1901 (PCA)
- J. H. Ward, "Hierarchical Grouping to Optimize an Objective Function", *JASA*, 1963
- J. MacQueen, "Some Methods for Classification and Analysis of Multivariate Observations", *5th Berkeley Symposium*, 1967 (K-means)
- A. P. Dempster, N. M. Laird, D. B. Rubin, "Maximum Likelihood from Incomplete Data via the EM Algorithm", *JRSS B*, 1977
- P. J. Rousseeuw, "Silhouettes: a Graphical Aid to the Interpretation and Validation of Cluster Analysis", *J. Comput. Appl. Math.*, 1987
- M. Ester, H.-P. Kriegel, J. Sander, X. Xu, "A Density-Based Algorithm for Discovering Clusters in Large Spatial Databases with Noise", *KDD*, 1996
- F. T. Liu, K. M. Ting, Z.-H. Zhou, "Isolation Forest", *ICDM*, 2008
- 插图：角色包 [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="ja"></a>

# 助手ハルの3次元実験室 · EP.09 — 値札が消えた下宿

> EP.07の下宿台帳から値札(正解 y)が飛んでしまいました。灰色の点400個だけが残った3次元の座標の部屋で、蛍研究員・アバボットと一緒に**教師なし学習の5つの場面**(まとめると減らす)を見ていきます。[EP.07 教師あり学習](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/)の鏡version です。

- ページ：`index.html` (GitHub Pages、1ファイル) → https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ja.html
- 進行：助手ハル · ショウジョウバエ研究員(疑う担当) · アバボット(確信担当)、未公開の仲間 X1・X2・X3(シルエット)は3つの軸の持ち主
- 問い：**正解がなくても、点たちはひとりでに群れを見つけられるか？**

## 言語

このシリーズは韓国語の原本と、外国語版6つで見られます。

- 選び方：画面上部のメニューの 🌐 言語選択ボックス、または右下の 🌐 バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切り替え：韓国語のページに初めて入ったとき、ブラウザの言語が対応言語ならその言語版へ移ります。翻訳版のアドレスから入った場合はそのまま開きます。
- アドレスの末尾に `?lang=en` のように付けると、その言語ですぐ開きます。
- 言語版のファイルは `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | すぐ見る |
|---|---|---|
| 한국어 | `index.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.html) |
| English | `index.en.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 主要な数字

| 主要な数字 | 画面の値 | 再現コードの元の値 |
|---|---|---|
| 隠れた町との一致度(ARI) K-means → DBSCAN | **0.649 → 0.996** | 0.649 → 0.996 |
| 孤立の森が選んだ家のうち本当の離れの家 | **8 / 10** | 8 / 10 |
| PCA軸2本が残した分 | **0.932** | 0.932 (第1軸 0.745 · 第2軸 0.187) |

その他の値：シルエットスコア(k = 2〜8) 2 0.582 · 3 0.620 · 4 0.592 · 5 0.588 · 6 0.579 · 7 0.500 · 8 0.424 → 最も高いのは k = 3 · K-means k=3では曲がった路地130軒が67 + 63軒に分かれる · ワードの木は399回合流、3つに切ったARI 0.644 · DBSCAN(半径1.1、自分を含む4軒)群れ3つ、灰色11軒のうち離れの家10軒 · ガウス混合3 ARI 0.649、いちばん大きい確率0.9未満が9軒(すべて曲がった路地) · 孤立の森200本の平均切り分け 離れの家 5.678 · 町の家 7.798

## データ

**ラウンドタウンの下宿・サンプルデータ** 400軒。実在の町ではなく、`tools/experiment.py` がシード11で作った値です。値段の列はありません。

| 列 | 意味 | 範囲 | 画面・モデルの座標 |
|---|---|---|---|
| x1 | 面積 (m²) | 40 ~ 160 | (x1 − 40) / 10 → 0 ~ 12 |
| x2 | 駅までの歩く時間 (分) — EP.07の部屋数の代わりに、X2が持ってきた新しい列 | 0 ~ 30 | x2 / 3 → 0 ~ 10 |
| x3 | 築年数 (建ってから何年) | 0 ~ 40 | x3 × 0.3 → 0 ~ 12 |
| (隠れた名札) | 駅前のワンルーム街 140 · 川沿いの曲がった路地 130 · 丘の上の団地 120 · 離れの家 10 | | モデルには渡さず、最後の比較にだけ使用 |

3つの軸は単位が違うので、どのモデルも「目盛りをそろえた座標」で距離を測ります。曲がった路地は三日月のように曲がった帯なので、丸い群れを仮定するモデル(K-means・ワード・ガウス混合)は半分に切ってしまいます。

## パート (0番のまんが + 10個、せりふ42個)

| # | パート | 場面 |
|---|---|---|
| 0 | まんがで見る状況 | まんが4枚 → 最後の1枚で座標の格子が伸びる |
| 1 | 導入：値札が消えました | **3D** 灰色の点400個 → 3つの群れに染まる、結果が先に見える |
| 2 | 値札のない点 | 値段の列が空の台帳 + **3D** の例の家、目盛りをそろえる |
| 3 | 群れはいくつが正しいか (K-means) | **3D** 中心3つ + シルエットの曲線、曲がった路地が割れる |
| 4 | 樹形図 (階層的クラスタリング) | **3D** X2が上の軸を貸し、床から木が伸びる、切る高さ → 群れの数 |
| 5 | 密度でまとめる (DBSCAN) | **3D** 半径の球 → 隣へ広がる、灰色の離れの家 |
| 6 | 確率の雲 (ガウス混合) | **3D** 楕円の雲3つ、確率で混ざった色、あいまいな家 |
| 7 | ひとりぼっちの家 (孤立の森) | **3D** 切り分けの箱(離れの家 vs 町の家)、選んだ10軒 |
| 8 | 町の地図 (PCA) | **3D** 第1軸・第2軸 → 平面に寝かせる + 2Dの町の地図 |
| 9 | 年表 · コード · 結果 | 年表7つ → 結果の表、コード行をハイライト |
| 10 | まとめと代償 | **3D** 隠れた名札の公開 + 一致度(ARI)の棒グラフ |

エンディング：ピクセルの紙吹雪、結果カード6枚、X1・X2・X3が順に飛び跳ねてあいさつ。

## フォルダ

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

作り直し：`python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

まんがの絵がない場合は表紙が代わりに表示されます。Genspark の絵を `images/comic/` に入れて `build_page.py` を再実行すると自動で使われます。

## 出典

- 原案：古典機械学習のインフォグラフィックカード(MindFrame Labs表記)の教師なし学習のテーマを、EP.07の教師あり学習と対になるように組み直しました。原図の絵・数字・ロゴは使っていません。
- K. Pearson, "On Lines and Planes of Closest Fit to Systems of Points in Space", *Philosophical Magazine*, 1901 (PCA)
- J. H. Ward, "Hierarchical Grouping to Optimize an Objective Function", *JASA*, 1963
- J. MacQueen, "Some Methods for Classification and Analysis of Multivariate Observations", *5th Berkeley Symposium*, 1967 (K-means)
- A. P. Dempster, N. M. Laird, D. B. Rubin, "Maximum Likelihood from Incomplete Data via the EM Algorithm", *JRSS B*, 1977
- P. J. Rousseeuw, "Silhouettes: a Graphical Aid to the Interpretation and Validation of Cluster Analysis", *J. Comput. Appl. Math.*, 1987
- M. Ester, H.-P. Kriegel, J. Sander, X. Xu, "A Density-Based Algorithm for Discovering Clusters in Large Spatial Databases with Noise", *KDD*, 1996
- F. T. Liu, K. M. Ting, Z.-H. Zhou, "Isolation Forest", *ICDM*, 2008
- 絵：キャラクターパック [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="uz"></a>

# Yordamchi Haru 3 oʻlchamli laboratoriyasi · EP.09 — Narxlar yozilmagan uy

> EP.07 uy daftaridan narxlar (javob y) yoʻqoldi. Faqat kulrang 400 nuqta qolgan 3 oʻlchamli koordinata xonasida, Meva pashshasi tadqiqotchisi va AbaBot bilan **nazoratsiz oʻrganish beshta sahnasi**ni (guruhlash va soddalashtirish) koʻramiz. [EP.07 nazoratli oʻrganish](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/) ning teskari tomoni.

- Sahifa: `index.html` (GitHub Pages, bitta fayl) → https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.uz.html
- Ishtirokchilar: Yordamchi Haru · Meva pashshasi tadqiqotchisi (shubha) · AbaBot (ishonch), oshkor etilmagan oila aʼzolari X1·X2·X3 (siluet) — uchta oʻqning egalari
- Savol: **Javobsiz, nuqtalar oʻzi guruh topa oladimi?**

## Til

Bu seriya koreyscha asl nusxasi va 6 ta tarjima bilan koʻriladi.

- Tanlash: sahifaning yuqori menyusidagi 🌐 til tanlash katagi yoki oʻng pastdagi 🌐 bannerdan tanlanadi. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik oʻtish: koreyscha sahifaga birinchi kirganda, brauzer tili qoʻllab-quvvatlanadigan boʻlsa, oʻsha tildagi sahifaga oʻtiladi. Tarjima manziliga kirilsa, oʻsha holicha ochiladi.
- Manzil oxiriga `?lang=en` kabi qoʻshilsa, oʻsha tilda darhol ochiladi.
- Tildagi fayl nomi `nom.tilkodi.html` shaklida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Bevosita koʻrish |
|---|---|---|
| 한국어 | `index.html` | [Bevosita koʻrish](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.html) |
| English | `index.en.html` | [Bevosita koʻrish](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [Bevosita koʻrish](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Bevosita koʻrish](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Bevosita koʻrish](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [Bevosita koʻrish](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Bevosita koʻrish](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Asosiy raqamlar

| Asosiy raqamlar | Ekrandagi qiymat | Takror kod asl qiymati |
|---|---|---|
| Yashirin mahalla bilan moslik (ARI) K-means → DBSCAN | **0.649 → 0.996** | 0.649 → 0.996 |
| Izolyatsiya oʻrmoni belgilagan uylardan haqiqiy chekka uy | **8 / 10** | 8 / 10 |
| PCA ikki oʻqning ulushi | **0.932** | 0.932 (birinchi oʻq 0.745 · ikkinchi oʻq 0.187) |

Boshqa qiymatlar: siluet balli (k = 2~8) 2 0.582 · 3 0.620 · 4 0.592 · 5 0.588 · 6 0.579 · 7 0.500 · 8 0.424 → eng yuqori k = 3 · K-means k=3 da egri koʻchadagi 130 ta uy 67 + 63 ga boʻlinadi · Ward daraxti 399-marta birlashtirdi, uchga kesilganda ARI 0.644 · DBSCAN (radius 1.1, oʻzi bilan 4 ta uy) 3 guruh, 11 kulrang uy ichida 10 ta chekka uy · Gauss aralashmasi 3 ARI 0.649, eng katta ehtimoli 0.9 dan kam 9 ta uy (hammasi egri koʻcha) · Izolyatsiya oʻrmoni 200 daraxt oʻrtacha kesish: chekka uy 5.678 · mahalla uyi 7.798

## Maʼlumot

**Labtown uy-joylari · namunaviy maʼlumot** 400 ta uy. Haqiqiy mahalla emas, `tools/experiment.py` ning urugʻ 11 bilan yaratgan qiymatlari. Narx ustuni yoʻq.

| Ustun | Maʼnosi | Qamrov | Ekran va model koordinatalari |
|---|---|---|---|
| x1 | Maydon (m²) | 40 ~ 160 | (x1 − 40) / 10 → 0 ~ 12 |
| x2 | Stansiyagacha yurish vaqti (daqiqa) — EP.07 dagi xona soni oʻrniga X2 olib kelgan yangi ustun | 0 ~ 30 | x2 / 3 → 0 ~ 10 |
| x3 | Yoshi (necha yil oldin qurilgan) | 0 ~ 40 | x3 × 0.3 → 0 ~ 12 |
| (yashirin belgi) | Stansiya oldi yotoqxonalar 140 · daryo boʻyidagi egri koʻcha 130 · tepalikdagi majmua 120 · chekka uy 10 | | Modelga berilmagan, faqat oxirgi solishtirishda ishlatilgan |

Uchta oʻqning birliklari turlicha, shuning uchun barcha modellar masofani «shkalasi tenglashtirilgan koordinata» boʻyicha oʻlchaydi. Egri koʻcha yarim oyga oʻxshash egilgan tasma boʻlgani uchun doiraviy guruhni taxmin qiluvchi modellar (K-means, Ward, Gauss aralashmasi) uni ikkiga boʻladi.

## Qismlar (0-kadr komiks + 10 ta qism, 42 replika)

| # | Qism | Sahna |
|---|---|---|
| 0 | Komiksda vaziyat | Komiks 4 kadr → oxirgi kadrda koordinata panjarasi oʻsadi |
| 1 | Kirish: narxlar yoʻqoldi | **3D** 400 ta kulrang nuqta → uch guruhga boʻyaladi, natija avval |
| 2 | Narxsiz nuqta | Narx ustuni boʻsh daftar + **3D** namuna uy, shkalani tenglashtirish |
| 3 | Necha guruh toʻgʻri (K-means) | **3D** uch markaz + siluet egri chizigʻi, egri koʻcha boʻlinadi |
| 4 | Daraxt boʻyicha guruhlash (ierarxik klasterlash) | **3D** X2 yuqori oʻqni beradi, panjarada daraxt oʻsadi, kesish balandligi → guruh soni |
| 5 | Zichlik boʻyicha guruhlash (DBSCAN) | **3D** radiusli sharlar → qoʻshnilarga tarqalish, kulrang chekka uylar |
| 6 | Ehtimollik buluti (Gauss aralashmasi) | **3D** uchta ellips bulut, ehtimollik aralashgan rang, noaniq uylar |
| 7 | Yolgʻiz qolgan uy (Izolyatsiya oʻrmoni) | **3D** kesish quti (chekka va mahalla uylari), belgilangan 10 uy |
| 8 | Mahalla xaritasi (PCA) | **3D** birinchi va ikkinchi oʻq → tekislikka yotqizish + 2D mahalla xaritasi |
| 9 | Yil jadvali · kod · natijalar | 7 ta yil jadvali → natijalar jadvali, kod qatorlari ajratib koʻrsatiladi |
| 10 | Xulosa va narx | **3D** yashirin belgilarni ochish + moslik (ARI) ustunlari |

Oxirgi voqea: piksel qogʻoz parchalari, 6 ta natija kartasi, X1·X2·X3 navbatma-navbat sakrab salomlashadi.

## Papka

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

Qayta yaratish: `python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

Komiks rasmi boʻlmasa, muqova oʻrnida koʻrinadi. Genspark rasmini `images/comic/` ga joylab `build_page.py` ni qayta ishga tushirsangiz, avtomatik ishlatiladi.

## Manba

- Asl gʻoya: klassik mashinaviy oʻrganish infografika kartasining (MindFrame Labs belgisi) nazoratsiz oʻrganish mavzusi EP.07 nazoratli oʻrganishning juftligi sifatida qayta tuzildi. Asl rasm, raqam va logotip ishlatilmadi.
- K. Pearson, "On Lines and Planes of Closest Fit to Systems of Points in Space", *Philosophical Magazine*, 1901 (PCA)
- J. H. Ward, "Hierarchical Grouping to Optimize an Objective Function", *JASA*, 1963
- J. MacQueen, "Some Methods for Classification and Analysis of Multivariate Observations", *5th Berkeley Symposium*, 1967 (K-means)
- A. P. Dempster, N. M. Laird, D. B. Rubin, "Maximum Likelihood from Incomplete Data via the EM Algorithm", *JRSS B*, 1977
- P. J. Rousseeuw, "Silhouettes: a Graphical Aid to the Interpretation and Validation of Cluster Analysis", *J. Comput. Appl. Math.*, 1987
- M. Ester, H.-P. Kriegel, J. Sander, X. Xu, "A Density-Based Algorithm for Discovering Clusters in Large Spatial Databases with Noise", *KDD*, 1996
- F. T. Liu, K. M. Ting, Z.-H. Zhou, "Isolation Forest", *ICDM*, 2008
- Rasmlar: personaj toʻplami [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="ru"></a>

# Трёхмерная лаборатория помощницы Ха-Ру · EP.09 — Дом без ценников

> В журнале пансиона из EP.07 пропали ценники (ответы y). В трёхмерной координатной комнате остались только 400 серых точек. Вместе с дрозофилой и АбаБотом смотрим **пять сцен обучения без учителя** (группировка и сжатие). Это зеркальная часть [EP.07 обучение с учителем](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/).

- Страница: `index.html` (GitHub Pages, один файл) → https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ru.html
- Участники: помощница Ха-Ру · исследователь-дрозофила (отвечает за сомнения) · АбаБот (отвечает за уверенность); невышедшие пока X1·X2·X3 (силуэты) — хозяева трёх осей
- Вопрос: **Могут ли точки без ответов сами найти группы?**

## Язык

Эту серию можно смотреть на корейском (оригинал) и ещё на шести языках.

- Как выбрать: в верхнем меню выберите язык в поле 🌐 или нажмите баннер 🌐 в правом нижнем углу. Выбор сохраняется в браузере.
- Автопереход: при первом входе на корейскую страницу, если язык браузера поддерживается, открывается версия на этом языке. Если вы открыли ссылку на языковую версию, она откроется как есть.
- Добавьте к адресу `?lang=en` (или другой код), чтобы сразу открыть нужный язык.
- Файлы языковых версий имеют вид `имя.код-языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Ключевые числа

| Ключевые числа | Значение на экране | Исходное значение в коде воспроизведения |
|---|---|---|
| Совпадение со скрытыми районами (ARI) K-means → DBSCAN | **0.649 → 0.996** | 0.649 → 0.996 |
| Среди комнат, отмеченных изолирующим лесом, настоящие отдельные дома | **8 / 10** | 8 / 10 |
| Вклад двух осей PCA | **0.932** | 0.932 (первая ось 0.745 · вторая ось 0.187) |

Прочие значения: балл силуэта (k = 2–8) 2 0.582 · 3 0.620 · 4 0.592 · 5 0.588 · 6 0.579 · 7 0.500 · 8 0.424 → наибольший k = 3 · K-means при k=3 делит изогнутый переулок 130 комнат на 67 + 63 · дерево Варда 399 слияний, при обрезке на трёх ARI 0.644 · DBSCAN (радиус 1.1, 4 комнаты включая себя) 3 группы, среди 11 серых 10 отдельных домов · гауссова смесь 3 ARI 0.649, наибольшая вероятность меньше 0.9 у 9 комнат (все в изогнутом переулке) · изолирующий лес 200 деревьев, среднее число разрезов отдельных домов 5.678 · жилых домов 7.798

## данные

**Пример данных пансиона LabTown** — 400 комнат. Это не реальный район: значения созданы `tools/experiment.py` с seed 11. Столбца цены нет.

| Столбец | Смысл | Объём | Координаты на экране и в модели |
|---|---|---|---|
| x1 | Площадь (м²) | 40 ~ 160 | (x1 − 40) / 10 → 0 ~ 12 |
| x2 | Время пешком до станции (мин) — новый столбец от X2 вместо числа комнат из EP.07 | 0 ~ 30 | x2 / 3 → 0 ~ 10 |
| x3 | Возраст здания (лет) | 0 ~ 40 | x3 × 0.3 → 0 ~ 12 |
| (скрытый ярлык) | Комнаты у станции 140 · изогнутый переулок у реки 130 · жилой комплекс на холме 120 · отдельные дома 10 | | Не подаётся модели, используется только в последнем сравнении |

У трёх осей разные единицы, поэтому все модели измеряют расстояния по «выровненным координатам». Изогнутый переулок похож на изогнутую полосу, поэтому модели, предполагающие круглые группы (K-means, дерево Варда, гауссова смесь), делят его пополам.

## Части (комикс часть 0 + 10 частей, 42 реплики)

| # | Часть | Сцена |
|---|---|---|
| 0 | Ситуация в комиксе | Четыре кадра комикса → в последнем кадре вырастает координатная сетка |
| 1 | Вступление: ценники пропали | **3D** 400 серых точек → окрашиваются в три группы, сначала результат |
| 2 | Точка без ценника | Журнал с пустым столбцом цены + **3D** пример комнаты, выравнивание шкал |
| 3 | Сколько групп? (K-means) | **3D** три центра + кривая силуэта, изогнутый переулок делится |
| 4 | Дерево группировки (иерархическая кластеризация) | **3D** X2 одалживает верхнюю ось, дерево растёт от пола, высота обрезки → число групп |
| 5 | Группировка по плотности (DBSCAN) | **3D** шарики радиуса → соседи присоединяются, серые отдельные дома |
| 6 | Облака вероятности (гауссова смесь) | **3D** три эллиптических облака, цвета смешаны по вероятности, неоднозначные комнаты |
| 7 | Одиночки в изоляции (изолирующий лес) | **3D** коробки разрезов (отдельные дома и жилые дома), 10 отмеченных комнат |
| 8 | Карта района (PCA) | **3D** первая и вторая оси → разворачивание на плоскость + двумерная карта района |
| 9 | Хронология · код · результаты | 7 дат → таблица результатов, подсвечивание строк кода |
| 10 | Итоги и цена | **3D** раскрытие скрытых ярлыков районов + столбцы совпадения (ARI) |

Финальное событие: пиксельное конфетти, 6 карточек результатов, X1·X2·X3 по очереди подпрыгивают и здороваются.

## Папка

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

Пересборка: `python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

Если картинок комикса нет, вместо них показывается обложка. Положите рисунки Genspark в `images/comic/`, и после повторного запуска `build_page.py` они подключатся автоматически.

## Источник

- Исходная идея: тема обучения без учителя из классической инфографики машинного обучения (обозначение MindFrame Labs) переработана как пара к обучению с учителем из EP.07. Оригинальные рисунки, цифры и логотипы не использованы.
- K. Pearson, "On Lines and Planes of Closest Fit to Systems of Points in Space", *Philosophical Magazine*, 1901 (PCA)
- J. H. Ward, "Hierarchical Grouping to Optimize an Objective Function", *JASA*, 1963
- J. MacQueen, "Some Methods for Classification and Analysis of Multivariate Observations", *5th Berkeley Symposium*, 1967 (K-means)
- A. P. Dempster, N. M. Laird, D. B. Rubin, "Maximum Likelihood from Incomplete Data via the EM Algorithm", *JRSS B*, 1977
- P. J. Rousseeuw, "Silhouettes: a Graphical Aid to the Interpretation and Validation of Cluster Analysis", *J. Comput. Appl. Math.*, 1987
- M. Ester, H.-P. Kriegel, J. Sander, X. Xu, "A Density-Based Algorithm for Discovering Clusters in Large Spatial Databases with Noise", *KDD*, 1996
- F. T. Liu, K. M. Ting, Z.-H. Zhou, "Isolation Forest", *ICDM*, 2008
- Картинки: набор персонажей [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="vi"></a>

# Phòng thí nghiệm 3D của trợ lý Haru · Tập 09 — Ngôi nhà trọ mất bảng giá

> Trong bảng ghi chép nhà trọ Tập 07, bảng giá (nhãn y) đã biến mất. Trong phòng tọa độ 3 chiều chỉ còn 400 chấm xám, cùng Ruồi giấm và AbaBot, ta xem **năm cảnh học không giám sát** (gom nhóm và rút gọn). Đây là bản đối xứng của [học có giám sát Tập 07](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/).

- Trang: `index.html` (GitHub Pages, một tệp) → https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.vi.html
- Nhân vật: trợ lý Haru · Nhà nghiên cứu Ruồi giấm (phụ trách nghi ngờ) · AbaBot (phụ trách tự tin), các thành viên chưa công khai X1·X2·X3 (silhouette) là chủ của ba trục
- Câu hỏi: **Không có đáp án, các điểm có tự tìm ra được nhóm không?**

## Ngôn ngữ

Loạt bài này có bản gốc tiếng Hàn và 6 bản ngoại ngữ.

- Cách chọn: chọn trong hộp 🌐 ngôn ngữ ở menu trên cùng hoặc banner 🌐 phía dưới bên phải. Ngôn ngữ đã chọn được ghi nhớ trên trình duyệt.
- Tự chuyển: lần đầu vào trang tiếng Hàn, nếu ngôn ngữ trình duyệt được hỗ trợ thì chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở đúng bản đó.
- Thêm `?lang=en` vào cuối địa chỉ để mở ngay bằng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mãngônngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Con số chính

| Con số chính | Giá trị trên màn hình | Giá trị gốc trong mã tái lập |
|---|---|---|
| Độ trùng với khu phố ẩn (ARI) K-means → DBSCAN | **0.649 → 0.996** | 0.649 → 0.996 |
| Trong các căn Isolation Forest chọn, số căn hẻm hút thật | **8 / 10** | 8 / 10 |
| Phần giữ lại của PCA hai trục | **0.932** | 0.932 (trục đầu 0.745 · trục hai 0.187) |

Các giá trị khác: điểm silhouette (k = 2~8) 2 0.582 · 3 0.620 · 4 0.592 · 5 0.588 · 6 0.579 · 7 0.500 · 8 0.424 → cao nhất k = 3 · K-means với k=3 chia con hẻm cong 130 căn thành 67 + 63 · cây Ward gộp 399 lần, cắt ba nhóm ARI 0.644 · DBSCAN (bán kính 1.1, 4 căn kể cả mình) ba nhóm, 11 căn xám có 10 căn hẻm hút · hỗn hợp Gauss 3 ARI 0.649, 9 căn có xác suất lớn nhất dưới 0.9 (đều ở con hẻm cong) · Isolation Forest 200 cây số nhát cắt trung bình hẻm hút 5.678 · căn khu phố 7.798

## Dữ liệu

**Nhà trọ Labtown · dữ liệu minh họa** 400 căn. Không phải khu phố thật mà là giá trị do `tools/experiment.py` tạo với seed 11. Không có cột giá.

| Cột | Ý nghĩa | Phạm vi | Tọa độ hiển thị·mô hình |
|---|---|---|---|
| x1 | Diện tích (m²) | 40 ~ 160 | (x1 − 40) / 10 → 0 ~ 12 |
| x2 | Thời gian đi bộ tới ga (phút) — cột mới X2 mang đến thay cho số phòng ở Tập 07 | 0 ~ 30 | x2 / 3 → 0 ~ 10 |
| x3 | Năm xây (đã xây được bao nhiêu năm) | 0 ~ 40 | x3 × 0.3 → 0 ~ 12 |
| (nhãn ẩn) | Nhà trọ trước ga 140 · con hẻm cong ven sông 130 · khu nhà trên đồi 120 · hẻm hút 10 | | Không đưa cho mô hình, chỉ dùng ở phần so sánh cuối |

Ba trục có đơn vị khác nhau nên mọi mô hình đo khoảng cách trên 'tọa độ đã căn thang'. Con hẻm cong là dải uốn như trăng khuyết, nên các mô hình giả định nhóm tròn (K-means · Ward · hỗn hợp Gauss) sẽ cắt đôi nó.

## Phần (truyện tranh số 0 + 10 mục, 42 câu thoại)

| # | Phần | Cảnh |
|---|---|---|
| 0 | Tình huống theo truyện tranh | Truyện tranh 4 khung → khung cuối lưới tọa độ mọc lên |
| 1 | Mở đầu: bảng giá đã biến mất | **3D** 400 điểm xám → nhuộm thành ba nhóm, xem kết quả trước |
| 2 | Điểm không có bảng giá | Sổ có cột giá trống + căn ví dụ **3D**, căn thang đo |
| 3 | Bao nhiêu nhóm là đúng (K-means) | **3D** ba tâm + đường silhouette, con hẻm cong bị chia |
| 4 | Cây gộp nhóm (phân cấp) | **3D** X2 mượn trục trên, cây mọc từ đáy, độ cao cắt → số nhóm |
| 5 | Gom theo độ chặt (DBSCAN) | **3D** cầu bán kính → lan sang láng giềng, căn hẻm hút xám |
| 6 | Mây xác suất (hỗn hợp Gauss) | **3D** ba đám mây elip, màu trộn theo xác suất, căn mơ hồ |
| 7 | Điểm lẻ loi (Isolation Forest) | **3D** hộp cắt (hẻm hút vs khu phố), 10 căn được chọn |
| 8 | Bản đồ khu phố (PCA) | **3D** trục đầu·trục hai → trải phẳng + bản đồ khu phố 2D |
| 9 | Dòng thời gian · Mã · Kết quả | 7 mốc thời gian → bảng kết quả, nhấn mạnh dòng mã |
| 10 | Tổng kết và cái giá phải trả | **3D** mở tên khu phố ẩn + thanh độ trùng (ARI) |

Sự kiện kết thúc: giấy màu pixel, 6 thẻ kết quả, X1·X2·X3 lần lượt nhảy lên chào.

## Thư mục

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

Dựng lại: `python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

Khi chưa có hình truyện tranh, ảnh bìa sẽ hiển thị thay. Đặt hình Genspark vào `images/comic/` rồi chạy lại `build_page.py` là tự động dùng.

## Nguồn

- Ý tưởng gốc: lấy chủ đề học không giám sát từ thẻ infographic machine learning cổ điển (ký hiệu MindFrame Labs) và dựng lại như cặp đôi với học có giám sát Tập 07. Không dùng hình, số hay logo gốc.
- K. Pearson, "On Lines and Planes of Closest Fit to Systems of Points in Space", *Philosophical Magazine*, 1901 (PCA)
- J. H. Ward, "Hierarchical Grouping to Optimize an Objective Function", *JASA*, 1963
- J. MacQueen, "Some Methods for Classification and Analysis of Multivariate Observations", *5th Berkeley Symposium*, 1967 (K-means)
- A. P. Dempster, N. M. Laird, D. B. Rubin, "Maximum Likelihood from Incomplete Data via the EM Algorithm", *JRSS B*, 1977
- P. J. Rousseeuw, "Silhouettes: a Graphical Aid to the Interpretation and Validation of Cluster Analysis", *J. Comput. Appl. Math.*, 1987
- M. Ester, H.-P. Kriegel, J. Sander, X. Xu, "A Density-Based Algorithm for Discovering Clusters in Large Spatial Databases with Noise", *KDD*, 1996
- F. T. Liu, K. M. Ting, Z.-H. Zhou, "Isolation Forest", *ICDM*, 2008
- Hình: bộ nhân vật [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="zh"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# 《小哈鲁的三维实验室》EP.09——没有价格标签的寄宿屋

> EP.07寄宿屋账本上的价格标签（标准答案 y）不见了。在只剩灰色点400个的三维坐标房间里，与果蝇研究员、算盘宝一起观看**无监督学习五个场景**（归并与缩减）。这是 [EP.07 监督学习](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/) 的镜像篇。

- 页面：`index.html`（GitHub Pages，单文件）→ https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.zh.html
- 出演：助手小哈鲁 · 果蝇研究员（负责怀疑）· 算盘宝（负责确信），未公开的家人 X1·X2·X3（剪影）是三根轴的主人
- 问题：**没有答案，点们能自己找到群组吗？**

## 语言

本系列有韩语原版和六种外语版本可以阅读。

- 选择方法：在页面最上方菜单的 🌐 语言选择框，或右下角的 🌐 横幅中选择。所选语言会保存在浏览器中。
- 自动切换：首次进入韩语页面时，若浏览器语言是支持的语言，会转到该语言版本。若直接以译本地址进入，则原样打开。
- 在地址末尾加上 `?lang=en` 这样的参数，即可直接以该语言打开。
- 语言版文件为 `名称.语言代码.html` 的格式。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 核心数字

| 核心数字 | 画面数值 | 复现代码原始值 |
|---|---|---|
| 与隐藏社区的吻合度（ARI）K-means → DBSCAN | **0.649 → 0.996** | 0.649 → 0.996 |
| 孤立森林选出的房子中真正孤立的房子 | **8 / 10** | 8 / 10 |
| PCA 两根轴保留的部分 | **0.932** | 0.932（第一轴 0.745 · 第二轴 0.187） |

其他数值：轮廓系数（k = 2~8）2 0.582 · 3 0.620 · 4 0.592 · 5 0.588 · 6 0.579 · 7 0.500 · 8 0.424 → 最高的 k = 3 · K-means k=3 时弯曲小巷130间被分为67 + 63间 · Ward 树合并399次，剪成三组 ARI 0.644 · DBSCAN（半径 1.1，含自己4间以上）3个群组，灰色11间中含10间孤立的房子 · 高斯混合 3 ARI 0.649，最大概率低于0.9的暧昧的房子9间（全部在弯曲小巷）· 孤立森林200棵树平均切割 孤立房子 5.678 · 社区房子 7.798

## 数据

**Labtown寄宿屋 · 示例数据**400间。并非真实社区，而是 `tools/experiment.py` 以种子11生成的值。没有价格列。

| 列 | 含义 | 范围 | 画面·模型坐标 |
|---|---|---|---|
| x1 | 面积（m²） | 40 ~ 160 | (x1 − 40) / 10 → 0 ~ 12 |
| x2 | 走到车站的时间（分钟）—— EP.07的房间数被X2带来的新列所取代 | 0 ~ 30 | x2 / 3 → 0 ~ 10 |
| x3 | 房龄（建成多少年） | 0 ~ 40 | x3 × 0.3 → 0 ~ 12 |
| （隐藏名牌） | 车站前单间公寓区140 · 江边弯曲小巷130 · 山坡小区120 · 孤立房子10 | | 不提供给模型，仅在最后比较时使用 |

三根轴的单位各不相同，所以所有模型都以“调整过刻度的坐标”来计算距离。弯曲小巷是像新月一样弯曲的带状，因此假设群组为圆形的模型（K-means·Ward·高斯混合）会将其一分为二。

## 部分（第0部分漫画 + 10个，台词42句）

| # | 部分 | 场景 |
|---|---|---|
| 0 | 漫画所示情况 | 四格漫画 → 最后一格里坐标网格生长出来 |
| 1 | 开场：价格标签不见了 | **3D** 灰色点400个 → 染成三群，先看结果 |
| 2 | 没有价格的点 | 价格列空着的账本 + **3D** 示例房子，刻度调整 |
| 3 | 群组数是否合适（K-means） | **3D** 三个中心 + 轮廓系数曲线，弯曲小巷被分开 |
| 4 | 归并成树（层次聚类） | **3D** X2借出上方的轴，地板上长出树，剪断高度 → 群组数 |
| 5 | 按紧密程度归并（DBSCAN） | **3D** 半径球 → 向邻居扩散，灰色的孤立房子 |
| 6 | 概率云（高斯混合） | **3D** 三朵椭圆云，按概率混合的颜色，暧昧的房子 |
| 7 | 独自留下的房子（孤立森林） | **3D** 切割箱子（孤立房子 vs 社区房子），选出的10间 |
| 8 | 社区地图（PCA） | **3D** 第一轴·第二轴 → 压平成平面 + 二维社区地图 |
| 9 | 年表 · 代码 · 结果 | 七个年表 → 结果表，代码行高亮 |
| 10 | 总结与代价 | **3D** 公开隐藏名牌 + 吻合度（ARI）柱状图 |

结尾特效：像素彩纸，结果卡6张，X1·X2·X3依次跳出来打招呼。

## 文件夹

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

重新生成：`python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

没有漫画插图时会显示封面代替。将 Genspark 图片放入 `images/comic/` 后重新运行 `build_page.py` 即会自动使用。

## 出处

- 原创构思：以经典机器学习信息图卡（MindFrame Labs 标注）的无监督学习主题，重新构成 EP.07 监督学习的对应篇。未使用原图的图样、数字或标志。
- K. Pearson, "On Lines and Planes of Closest Fit to Systems of Points in Space", *Philosophical Magazine*, 1901 (PCA)
- J. H. Ward, "Hierarchical Grouping to Optimize an Objective Function", *JASA*, 1963
- J. MacQueen, "Some Methods for Classification and Analysis of Multivariate Observations", *5th Berkeley Symposium*, 1967 (K-means)
- A. P. Dempster, N. M. Laird, D. B. Rubin, "Maximum Likelihood from Incomplete Data via the EM Algorithm", *JRSS B*, 1977
- P. J. Rousseeuw, "Silhouettes: a Graphical Aid to the Interpretation and Validation of Cluster Analysis", *J. Comput. Appl. Math.*, 1987
- M. Ester, H.-P. Kriegel, J. Sander, X. Xu, "A Density-Based Algorithm for Discovering Clusters in Large Spatial Databases with Noise", *KDD*, 1996
- F. T. Liu, K. M. Ting, Z.-H. Zhou, "Isolation Forest", *ICDM*, 2008
- 插图：角色包 [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="en"></a>

# Assistant Haru's 3D Lab · EP.09 — The Boarding House With No Price Tags

> The price tags (the label y) have vanished from the EP.07 boarding-house ledger. In a 3D coordinate room with only 400 gray dots left, you'll watch **five unsupervised learning scenes** (grouping and shrinking) with the Fruit Fly Researcher and AbaBot. It's the mirror edition of [EP.07 Supervised Learning](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/).

- Page: `index.html` (GitHub Pages, a single file) → https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.en.html
- Cast: Assistant Haru · Fruit Fly Researcher (doubt) · AbaBot (confidence). Unreleased family members X1, X2, X3 (silhouettes) are the owners of the three axes.
- Question: **Without answers, can points find groups on their own?**

## Language

This series is available in the original Korean and six translated editions.

- How to choose: pick from the 🌐 language selector at the top menu or the 🌐 banner at the bottom right. Your choice is remembered by the browser.
- Auto-switch: on your first visit to the Korean page, if your browser language is supported, it moves you to that language edition. Opening a translated address keeps that language.
- Add `?lang=en` (and similar) to the end of the address to open that language directly.
- Language edition files are named `name.langcode.html`.

<!-- i18n:langtable -->
| Language | File name | Open |
|---|---|---|
| 한국어 | `index.html` | [Open](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.html) |
| English | `index.en.html` | [Open](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [Open](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Open](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Open](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [Open](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Open](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Key numbers

| Key numbers | On-screen value | Original value in reproduction code |
|---|---|---|
| Match with hidden neighborhoods (ARI) K-means → DBSCAN | **0.649 → 0.996** | 0.649 → 0.996 |
| Truly isolated houses among those Isolation Forest pointed at | **8 / 10** | 8 / 10 |
| What the two PCA axes keep | **0.932** | 0.932 (first axis 0.745 · second axis 0.187) |

Other values: silhouette score (k = 2–8) 2 0.582 · 3 0.620 · 4 0.592 · 5 0.588 · 6 0.579 · 7 0.500 · 8 0.424 → highest at k = 3 · K-means at k=3 splits the 130 curved-alley houses into 67 + 63 · Ward tree merged 399 times, cut into three ARI 0.644 · DBSCAN (radius 1.1, 4 houses including itself) 3 groups, 10 isolated houses among 11 gray · Gaussian mixture 3 ARI 0.649, 9 houses with top probability below 0.9 (all in the curved alley) · Isolation Forest 200 trees average cuts: isolated 5.678 · neighborhood 7.798

## Data

**Labtown Boarding Houses · sample data**, 400 houses. Not a real town; these values were generated by `tools/experiment.py` with seed 11. There is no price column.

| Column | Meaning | Scope | Screen / model coordinates |
|---|---|---|---|
| x1 | Area (m²) | 40 ~ 160 | (x1 − 40) / 10 → 0 ~ 12 |
| x2 | Walking time to the station (min) — the new column X2 brought instead of room count, in EP.07 | 0 ~ 30 | x2 / 3 → 0 ~ 10 |
| x3 | Age (years since built) | 0 ~ 40 | x3 × 0.3 → 0 ~ 12 |
| (hidden name tag) | Studio town 140 · Curved alley by the river 130 · Hillside complex 120 · Isolated houses 10 | | Not given to the model; used only in the final comparison |

The three axes have different units, so every model measures distance on 'scale-matched coordinates'. The curved alley is a band bent like a crescent moon, so models that assume round groups (K-means, Ward, Gaussian mixture) cut it in half.

## Parts (comic panel 0 + 10 parts, 42 lines)

| # | Part | Scene |
|---|---|---|
| 0 | Situation in comic form | Four comic panels → a coordinate grid grows on the last panel |
| 1 | Intro: the price tags are gone | **3D** 400 gray dots → colored into three groups, the result first |
| 2 | Dots without price tags | Ledger with empty price column + **3D** example house, scale matching |
| 3 | How many groups? (K-means) | **3D** three centers + silhouette curve, curved alley splits |
| 4 | Hierarchical clustering (agglomerative) | **3D** X2 lends the upper axis, the tree grows from the floor, cut height → number of groups |
| 5 | Grouping by density (DBSCAN) | **3D** radius balls → spread to neighbors, gray isolated houses |
| 6 | Probability clouds (Gaussian mixture) | **3D** three elliptical clouds, colors mixed by probability, ambiguous houses |
| 7 | Lonely houses (Isolation Forest) | **3D** cut boxes (isolated vs neighborhood houses), the 10 pointed at |
| 8 | Neighborhood map (PCA) | **3D** first and second axes → laid flat + 2D neighborhood map |
| 9 | Timeline · code · results | Seven timeline entries → results table, code lines highlighted |
| 10 | Summary and trade-offs | **3D** reveal the hidden name tags + match (ARI) bar chart |

Ending event: pixel confetti, six result cards, X1, X2, and X3 pop up in turn to say hello.

## Folder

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

To rebuild: `python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

If the comic art is missing, a cover image is shown instead. Put Genspark art in `images/comic/` and rerun `build_page.py`, and it will be used automatically.

## Sources

- Original idea: the unsupervised learning topics from a classic machine learning infographic card (credited to MindFrame Labs) were rebuilt as a counterpart to EP.07's supervised learning. The original art, numbers, and logos are not used.
- K. Pearson, "On Lines and Planes of Closest Fit to Systems of Points in Space", *Philosophical Magazine*, 1901 (PCA)
- J. H. Ward, "Hierarchical Grouping to Optimize an Objective Function", *JASA*, 1963
- J. MacQueen, "Some Methods for Classification and Analysis of Multivariate Observations", *5th Berkeley Symposium*, 1967 (K-means)
- A. P. Dempster, N. M. Laird, D. B. Rubin, "Maximum Likelihood from Incomplete Data via the EM Algorithm", *JRSS B*, 1977
- P. J. Rousseeuw, "Silhouettes: a Graphical Aid to the Interpretation and Validation of Cluster Analysis", *J. Comput. Appl. Math.*, 1987
- M. Ester, H.-P. Kriegel, J. Sander, X. Xu, "A Density-Based Algorithm for Discovering Clusters in Large Spatial Databases with Noise", *KDD*, 1996
- F. T. Liu, K. M. Ting, Z.-H. Zhou, "Isolation Forest", *ICDM*, 2008
- Art: character pack [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="zh"></a>

# 《小哈鲁的三维实验室》EP.09——没有价格标签的寄宿屋

> EP.07寄宿屋账本上的价格标签（标准答案 y）不见了。在只剩灰色点400个的三维坐标房间里，与果蝇研究员、算盘宝一起观看**无监督学习五个场景**（归并与缩减）。这是 [EP.07 监督学习](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/) 的镜像篇。

- 页面：`index.html`（GitHub Pages，单文件）→ https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.zh.html
- 出演：助手小哈鲁 · 果蝇研究员（负责怀疑）· 算盘宝（负责确信），未公开的家人 X1·X2·X3（剪影）是三根轴的主人
- 问题：**没有答案，点们能自己找到群组吗？**

## 语言

本系列有韩语原版和六种外语版本可以阅读。

- 选择方法：在页面最上方菜单的 🌐 语言选择框，或右下角的 🌐 横幅中选择。所选语言会保存在浏览器中。
- 自动切换：首次进入韩语页面时，若浏览器语言是支持的语言，会转到该语言版本。若直接以译本地址进入，则原样打开。
- 在地址末尾加上 `?lang=en` 这样的参数，即可直接以该语言打开。
- 语言版文件为 `名称.语言代码.html` 的格式。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 核心数字

| 核心数字 | 画面数值 | 复现代码原始值 |
|---|---|---|
| 与隐藏社区的吻合度（ARI）K-means → DBSCAN | **0.649 → 0.996** | 0.649 → 0.996 |
| 孤立森林选出的房子中真正孤立的房子 | **8 / 10** | 8 / 10 |
| PCA 两根轴保留的部分 | **0.932** | 0.932（第一轴 0.745 · 第二轴 0.187） |

其他数值：轮廓系数（k = 2~8）2 0.582 · 3 0.620 · 4 0.592 · 5 0.588 · 6 0.579 · 7 0.500 · 8 0.424 → 最高的 k = 3 · K-means k=3 时弯曲小巷130间被分为67 + 63间 · Ward 树合并399次，剪成三组 ARI 0.644 · DBSCAN（半径 1.1，含自己4间以上）3个群组，灰色11间中含10间孤立的房子 · 高斯混合 3 ARI 0.649，最大概率低于0.9的暧昧的房子9间（全部在弯曲小巷）· 孤立森林200棵树平均切割 孤立房子 5.678 · 社区房子 7.798

## 数据

**Labtown寄宿屋 · 示例数据**400间。并非真实社区，而是 `tools/experiment.py` 以种子11生成的值。没有价格列。

| 列 | 含义 | 范围 | 画面·模型坐标 |
|---|---|---|---|
| x1 | 面积（m²） | 40 ~ 160 | (x1 − 40) / 10 → 0 ~ 12 |
| x2 | 走到车站的时间（分钟）—— EP.07的房间数被X2带来的新列所取代 | 0 ~ 30 | x2 / 3 → 0 ~ 10 |
| x3 | 房龄（建成多少年） | 0 ~ 40 | x3 × 0.3 → 0 ~ 12 |
| （隐藏名牌） | 车站前单间公寓区140 · 江边弯曲小巷130 · 山坡小区120 · 孤立房子10 | | 不提供给模型，仅在最后比较时使用 |

三根轴的单位各不相同，所以所有模型都以“调整过刻度的坐标”来计算距离。弯曲小巷是像新月一样弯曲的带状，因此假设群组为圆形的模型（K-means·Ward·高斯混合）会将其一分为二。

## 部分（第0部分漫画 + 10个，台词42句）

| # | 部分 | 场景 |
|---|---|---|
| 0 | 漫画所示情况 | 四格漫画 → 最后一格里坐标网格生长出来 |
| 1 | 开场：价格标签不见了 | **3D** 灰色点400个 → 染成三群，先看结果 |
| 2 | 没有价格的点 | 价格列空着的账本 + **3D** 示例房子，刻度调整 |
| 3 | 群组数是否合适（K-means） | **3D** 三个中心 + 轮廓系数曲线，弯曲小巷被分开 |
| 4 | 归并成树（层次聚类） | **3D** X2借出上方的轴，地板上长出树，剪断高度 → 群组数 |
| 5 | 按紧密程度归并（DBSCAN） | **3D** 半径球 → 向邻居扩散，灰色的孤立房子 |
| 6 | 概率云（高斯混合） | **3D** 三朵椭圆云，按概率混合的颜色，暧昧的房子 |
| 7 | 独自留下的房子（孤立森林） | **3D** 切割箱子（孤立房子 vs 社区房子），选出的10间 |
| 8 | 社区地图（PCA） | **3D** 第一轴·第二轴 → 压平成平面 + 二维社区地图 |
| 9 | 年表 · 代码 · 结果 | 七个年表 → 结果表，代码行高亮 |
| 10 | 总结与代价 | **3D** 公开隐藏名牌 + 吻合度（ARI）柱状图 |

结尾特效：像素彩纸，结果卡6张，X1·X2·X3依次跳出来打招呼。

## 文件夹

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

重新生成：`python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

没有漫画插图时会显示封面代替。将 Genspark 图片放入 `images/comic/` 后重新运行 `build_page.py` 即会自动使用。

## 出处

- 原创构思：以经典机器学习信息图卡（MindFrame Labs 标注）的无监督学习主题，重新构成 EP.07 监督学习的对应篇。未使用原图的图样、数字或标志。
- K. Pearson, "On Lines and Planes of Closest Fit to Systems of Points in Space", *Philosophical Magazine*, 1901 (PCA)
- J. H. Ward, "Hierarchical Grouping to Optimize an Objective Function", *JASA*, 1963
- J. MacQueen, "Some Methods for Classification and Analysis of Multivariate Observations", *5th Berkeley Symposium*, 1967 (K-means)
- A. P. Dempster, N. M. Laird, D. B. Rubin, "Maximum Likelihood from Incomplete Data via the EM Algorithm", *JRSS B*, 1977
- P. J. Rousseeuw, "Silhouettes: a Graphical Aid to the Interpretation and Validation of Cluster Analysis", *J. Comput. Appl. Math.*, 1987
- M. Ester, H.-P. Kriegel, J. Sander, X. Xu, "A Density-Based Algorithm for Discovering Clusters in Large Spatial Databases with Noise", *KDD*, 1996
- F. T. Liu, K. M. Ting, Z.-H. Zhou, "Isolation Forest", *ICDM*, 2008
- 插图：角色包 [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="ja"></a>

# 助手ハルの3次元実験室 · EP.09 — 値札が消えた下宿

> EP.07の下宿台帳から値札(正解 y)が飛んでしまいました。灰色の点400個だけが残った3次元の座標の部屋で、蛍研究員・アバボットと一緒に**教師なし学習の5つの場面**(まとめると減らす)を見ていきます。[EP.07 教師あり学習](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/)の鏡version です。

- ページ：`index.html` (GitHub Pages、1ファイル) → https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ja.html
- 進行：助手ハル · ショウジョウバエ研究員(疑う担当) · アバボット(確信担当)、未公開の仲間 X1・X2・X3(シルエット)は3つの軸の持ち主
- 問い：**正解がなくても、点たちはひとりでに群れを見つけられるか？**

## 言語

このシリーズは韓国語の原本と、外国語版6つで見られます。

- 選び方：画面上部のメニューの 🌐 言語選択ボックス、または右下の 🌐 バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切り替え：韓国語のページに初めて入ったとき、ブラウザの言語が対応言語ならその言語版へ移ります。翻訳版のアドレスから入った場合はそのまま開きます。
- アドレスの末尾に `?lang=en` のように付けると、その言語ですぐ開きます。
- 言語版のファイルは `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | すぐ見る |
|---|---|---|
| 한국어 | `index.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.html) |
| English | `index.en.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 主要な数字

| 主要な数字 | 画面の値 | 再現コードの元の値 |
|---|---|---|
| 隠れた町との一致度(ARI) K-means → DBSCAN | **0.649 → 0.996** | 0.649 → 0.996 |
| 孤立の森が選んだ家のうち本当の離れの家 | **8 / 10** | 8 / 10 |
| PCA軸2本が残した分 | **0.932** | 0.932 (第1軸 0.745 · 第2軸 0.187) |

その他の値：シルエットスコア(k = 2〜8) 2 0.582 · 3 0.620 · 4 0.592 · 5 0.588 · 6 0.579 · 7 0.500 · 8 0.424 → 最も高いのは k = 3 · K-means k=3では曲がった路地130軒が67 + 63軒に分かれる · ワードの木は399回合流、3つに切ったARI 0.644 · DBSCAN(半径1.1、自分を含む4軒)群れ3つ、灰色11軒のうち離れの家10軒 · ガウス混合3 ARI 0.649、いちばん大きい確率0.9未満が9軒(すべて曲がった路地) · 孤立の森200本の平均切り分け 離れの家 5.678 · 町の家 7.798

## データ

**ラウンドタウンの下宿・サンプルデータ** 400軒。実在の町ではなく、`tools/experiment.py` がシード11で作った値です。値段の列はありません。

| 列 | 意味 | 範囲 | 画面・モデルの座標 |
|---|---|---|---|
| x1 | 面積 (m²) | 40 ~ 160 | (x1 − 40) / 10 → 0 ~ 12 |
| x2 | 駅までの歩く時間 (分) — EP.07の部屋数の代わりに、X2が持ってきた新しい列 | 0 ~ 30 | x2 / 3 → 0 ~ 10 |
| x3 | 築年数 (建ってから何年) | 0 ~ 40 | x3 × 0.3 → 0 ~ 12 |
| (隠れた名札) | 駅前のワンルーム街 140 · 川沿いの曲がった路地 130 · 丘の上の団地 120 · 離れの家 10 | | モデルには渡さず、最後の比較にだけ使用 |

3つの軸は単位が違うので、どのモデルも「目盛りをそろえた座標」で距離を測ります。曲がった路地は三日月のように曲がった帯なので、丸い群れを仮定するモデル(K-means・ワード・ガウス混合)は半分に切ってしまいます。

## パート (0番のまんが + 10個、せりふ42個)

| # | パート | 場面 |
|---|---|---|
| 0 | まんがで見る状況 | まんが4枚 → 最後の1枚で座標の格子が伸びる |
| 1 | 導入：値札が消えました | **3D** 灰色の点400個 → 3つの群れに染まる、結果が先に見える |
| 2 | 値札のない点 | 値段の列が空の台帳 + **3D** の例の家、目盛りをそろえる |
| 3 | 群れはいくつが正しいか (K-means) | **3D** 中心3つ + シルエットの曲線、曲がった路地が割れる |
| 4 | 樹形図 (階層的クラスタリング) | **3D** X2が上の軸を貸し、床から木が伸びる、切る高さ → 群れの数 |
| 5 | 密度でまとめる (DBSCAN) | **3D** 半径の球 → 隣へ広がる、灰色の離れの家 |
| 6 | 確率の雲 (ガウス混合) | **3D** 楕円の雲3つ、確率で混ざった色、あいまいな家 |
| 7 | ひとりぼっちの家 (孤立の森) | **3D** 切り分けの箱(離れの家 vs 町の家)、選んだ10軒 |
| 8 | 町の地図 (PCA) | **3D** 第1軸・第2軸 → 平面に寝かせる + 2Dの町の地図 |
| 9 | 年表 · コード · 結果 | 年表7つ → 結果の表、コード行をハイライト |
| 10 | まとめと代償 | **3D** 隠れた名札の公開 + 一致度(ARI)の棒グラフ |

エンディング：ピクセルの紙吹雪、結果カード6枚、X1・X2・X3が順に飛び跳ねてあいさつ。

## フォルダ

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

作り直し：`python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

まんがの絵がない場合は表紙が代わりに表示されます。Genspark の絵を `images/comic/` に入れて `build_page.py` を再実行すると自動で使われます。

## 出典

- 原案：古典機械学習のインフォグラフィックカード(MindFrame Labs表記)の教師なし学習のテーマを、EP.07の教師あり学習と対になるように組み直しました。原図の絵・数字・ロゴは使っていません。
- K. Pearson, "On Lines and Planes of Closest Fit to Systems of Points in Space", *Philosophical Magazine*, 1901 (PCA)
- J. H. Ward, "Hierarchical Grouping to Optimize an Objective Function", *JASA*, 1963
- J. MacQueen, "Some Methods for Classification and Analysis of Multivariate Observations", *5th Berkeley Symposium*, 1967 (K-means)
- A. P. Dempster, N. M. Laird, D. B. Rubin, "Maximum Likelihood from Incomplete Data via the EM Algorithm", *JRSS B*, 1977
- P. J. Rousseeuw, "Silhouettes: a Graphical Aid to the Interpretation and Validation of Cluster Analysis", *J. Comput. Appl. Math.*, 1987
- M. Ester, H.-P. Kriegel, J. Sander, X. Xu, "A Density-Based Algorithm for Discovering Clusters in Large Spatial Databases with Noise", *KDD*, 1996
- F. T. Liu, K. M. Ting, Z.-H. Zhou, "Isolation Forest", *ICDM*, 2008
- 絵：キャラクターパック [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="uz"></a>

# Yordamchi Haru 3 oʻlchamli laboratoriyasi · EP.09 — Narxlar yozilmagan uy

> EP.07 uy daftaridan narxlar (javob y) yoʻqoldi. Faqat kulrang 400 nuqta qolgan 3 oʻlchamli koordinata xonasida, Meva pashshasi tadqiqotchisi va AbaBot bilan **nazoratsiz oʻrganish beshta sahnasi**ni (guruhlash va soddalashtirish) koʻramiz. [EP.07 nazoratli oʻrganish](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/) ning teskari tomoni.

- Sahifa: `index.html` (GitHub Pages, bitta fayl) → https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.uz.html
- Ishtirokchilar: Yordamchi Haru · Meva pashshasi tadqiqotchisi (shubha) · AbaBot (ishonch), oshkor etilmagan oila aʼzolari X1·X2·X3 (siluet) — uchta oʻqning egalari
- Savol: **Javobsiz, nuqtalar oʻzi guruh topa oladimi?**

## Til

Bu seriya koreyscha asl nusxasi va 6 ta tarjima bilan koʻriladi.

- Tanlash: sahifaning yuqori menyusidagi 🌐 til tanlash katagi yoki oʻng pastdagi 🌐 bannerdan tanlanadi. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik oʻtish: koreyscha sahifaga birinchi kirganda, brauzer tili qoʻllab-quvvatlanadigan boʻlsa, oʻsha tildagi sahifaga oʻtiladi. Tarjima manziliga kirilsa, oʻsha holicha ochiladi.
- Manzil oxiriga `?lang=en` kabi qoʻshilsa, oʻsha tilda darhol ochiladi.
- Tildagi fayl nomi `nom.tilkodi.html` shaklida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Bevosita koʻrish |
|---|---|---|
| 한국어 | `index.html` | [Bevosita koʻrish](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.html) |
| English | `index.en.html` | [Bevosita koʻrish](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [Bevosita koʻrish](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Bevosita koʻrish](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Bevosita koʻrish](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [Bevosita koʻrish](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Bevosita koʻrish](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Asosiy raqamlar

| Asosiy raqamlar | Ekrandagi qiymat | Takror kod asl qiymati |
|---|---|---|
| Yashirin mahalla bilan moslik (ARI) K-means → DBSCAN | **0.649 → 0.996** | 0.649 → 0.996 |
| Izolyatsiya oʻrmoni belgilagan uylardan haqiqiy chekka uy | **8 / 10** | 8 / 10 |
| PCA ikki oʻqning ulushi | **0.932** | 0.932 (birinchi oʻq 0.745 · ikkinchi oʻq 0.187) |

Boshqa qiymatlar: siluet balli (k = 2~8) 2 0.582 · 3 0.620 · 4 0.592 · 5 0.588 · 6 0.579 · 7 0.500 · 8 0.424 → eng yuqori k = 3 · K-means k=3 da egri koʻchadagi 130 ta uy 67 + 63 ga boʻlinadi · Ward daraxti 399-marta birlashtirdi, uchga kesilganda ARI 0.644 · DBSCAN (radius 1.1, oʻzi bilan 4 ta uy) 3 guruh, 11 kulrang uy ichida 10 ta chekka uy · Gauss aralashmasi 3 ARI 0.649, eng katta ehtimoli 0.9 dan kam 9 ta uy (hammasi egri koʻcha) · Izolyatsiya oʻrmoni 200 daraxt oʻrtacha kesish: chekka uy 5.678 · mahalla uyi 7.798

## Maʼlumot

**Labtown uy-joylari · namunaviy maʼlumot** 400 ta uy. Haqiqiy mahalla emas, `tools/experiment.py` ning urugʻ 11 bilan yaratgan qiymatlari. Narx ustuni yoʻq.

| Ustun | Maʼnosi | Qamrov | Ekran va model koordinatalari |
|---|---|---|---|
| x1 | Maydon (m²) | 40 ~ 160 | (x1 − 40) / 10 → 0 ~ 12 |
| x2 | Stansiyagacha yurish vaqti (daqiqa) — EP.07 dagi xona soni oʻrniga X2 olib kelgan yangi ustun | 0 ~ 30 | x2 / 3 → 0 ~ 10 |
| x3 | Yoshi (necha yil oldin qurilgan) | 0 ~ 40 | x3 × 0.3 → 0 ~ 12 |
| (yashirin belgi) | Stansiya oldi yotoqxonalar 140 · daryo boʻyidagi egri koʻcha 130 · tepalikdagi majmua 120 · chekka uy 10 | | Modelga berilmagan, faqat oxirgi solishtirishda ishlatilgan |

Uchta oʻqning birliklari turlicha, shuning uchun barcha modellar masofani «shkalasi tenglashtirilgan koordinata» boʻyicha oʻlchaydi. Egri koʻcha yarim oyga oʻxshash egilgan tasma boʻlgani uchun doiraviy guruhni taxmin qiluvchi modellar (K-means, Ward, Gauss aralashmasi) uni ikkiga boʻladi.

## Qismlar (0-kadr komiks + 10 ta qism, 42 replika)

| # | Qism | Sahna |
|---|---|---|
| 0 | Komiksda vaziyat | Komiks 4 kadr → oxirgi kadrda koordinata panjarasi oʻsadi |
| 1 | Kirish: narxlar yoʻqoldi | **3D** 400 ta kulrang nuqta → uch guruhga boʻyaladi, natija avval |
| 2 | Narxsiz nuqta | Narx ustuni boʻsh daftar + **3D** namuna uy, shkalani tenglashtirish |
| 3 | Necha guruh toʻgʻri (K-means) | **3D** uch markaz + siluet egri chizigʻi, egri koʻcha boʻlinadi |
| 4 | Daraxt boʻyicha guruhlash (ierarxik klasterlash) | **3D** X2 yuqori oʻqni beradi, panjarada daraxt oʻsadi, kesish balandligi → guruh soni |
| 5 | Zichlik boʻyicha guruhlash (DBSCAN) | **3D** radiusli sharlar → qoʻshnilarga tarqalish, kulrang chekka uylar |
| 6 | Ehtimollik buluti (Gauss aralashmasi) | **3D** uchta ellips bulut, ehtimollik aralashgan rang, noaniq uylar |
| 7 | Yolgʻiz qolgan uy (Izolyatsiya oʻrmoni) | **3D** kesish quti (chekka va mahalla uylari), belgilangan 10 uy |
| 8 | Mahalla xaritasi (PCA) | **3D** birinchi va ikkinchi oʻq → tekislikka yotqizish + 2D mahalla xaritasi |
| 9 | Yil jadvali · kod · natijalar | 7 ta yil jadvali → natijalar jadvali, kod qatorlari ajratib koʻrsatiladi |
| 10 | Xulosa va narx | **3D** yashirin belgilarni ochish + moslik (ARI) ustunlari |

Oxirgi voqea: piksel qogʻoz parchalari, 6 ta natija kartasi, X1·X2·X3 navbatma-navbat sakrab salomlashadi.

## Papka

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

Qayta yaratish: `python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

Komiks rasmi boʻlmasa, muqova oʻrnida koʻrinadi. Genspark rasmini `images/comic/` ga joylab `build_page.py` ni qayta ishga tushirsangiz, avtomatik ishlatiladi.

## Manba

- Asl gʻoya: klassik mashinaviy oʻrganish infografika kartasining (MindFrame Labs belgisi) nazoratsiz oʻrganish mavzusi EP.07 nazoratli oʻrganishning juftligi sifatida qayta tuzildi. Asl rasm, raqam va logotip ishlatilmadi.
- K. Pearson, "On Lines and Planes of Closest Fit to Systems of Points in Space", *Philosophical Magazine*, 1901 (PCA)
- J. H. Ward, "Hierarchical Grouping to Optimize an Objective Function", *JASA*, 1963
- J. MacQueen, "Some Methods for Classification and Analysis of Multivariate Observations", *5th Berkeley Symposium*, 1967 (K-means)
- A. P. Dempster, N. M. Laird, D. B. Rubin, "Maximum Likelihood from Incomplete Data via the EM Algorithm", *JRSS B*, 1977
- P. J. Rousseeuw, "Silhouettes: a Graphical Aid to the Interpretation and Validation of Cluster Analysis", *J. Comput. Appl. Math.*, 1987
- M. Ester, H.-P. Kriegel, J. Sander, X. Xu, "A Density-Based Algorithm for Discovering Clusters in Large Spatial Databases with Noise", *KDD*, 1996
- F. T. Liu, K. M. Ting, Z.-H. Zhou, "Isolation Forest", *ICDM*, 2008
- Rasmlar: personaj toʻplami [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="ru"></a>

# Трёхмерная лаборатория помощницы Ха-Ру · EP.09 — Дом без ценников

> В журнале пансиона из EP.07 пропали ценники (ответы y). В трёхмерной координатной комнате остались только 400 серых точек. Вместе с дрозофилой и АбаБотом смотрим **пять сцен обучения без учителя** (группировка и сжатие). Это зеркальная часть [EP.07 обучение с учителем](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/).

- Страница: `index.html` (GitHub Pages, один файл) → https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ru.html
- Участники: помощница Ха-Ру · исследователь-дрозофила (отвечает за сомнения) · АбаБот (отвечает за уверенность); невышедшие пока X1·X2·X3 (силуэты) — хозяева трёх осей
- Вопрос: **Могут ли точки без ответов сами найти группы?**

## Язык

Эту серию можно смотреть на корейском (оригинал) и ещё на шести языках.

- Как выбрать: в верхнем меню выберите язык в поле 🌐 или нажмите баннер 🌐 в правом нижнем углу. Выбор сохраняется в браузере.
- Автопереход: при первом входе на корейскую страницу, если язык браузера поддерживается, открывается версия на этом языке. Если вы открыли ссылку на языковую версию, она откроется как есть.
- Добавьте к адресу `?lang=en` (или другой код), чтобы сразу открыть нужный язык.
- Файлы языковых версий имеют вид `имя.код-языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Ключевые числа

| Ключевые числа | Значение на экране | Исходное значение в коде воспроизведения |
|---|---|---|
| Совпадение со скрытыми районами (ARI) K-means → DBSCAN | **0.649 → 0.996** | 0.649 → 0.996 |
| Среди комнат, отмеченных изолирующим лесом, настоящие отдельные дома | **8 / 10** | 8 / 10 |
| Вклад двух осей PCA | **0.932** | 0.932 (первая ось 0.745 · вторая ось 0.187) |

Прочие значения: балл силуэта (k = 2–8) 2 0.582 · 3 0.620 · 4 0.592 · 5 0.588 · 6 0.579 · 7 0.500 · 8 0.424 → наибольший k = 3 · K-means при k=3 делит изогнутый переулок 130 комнат на 67 + 63 · дерево Варда 399 слияний, при обрезке на трёх ARI 0.644 · DBSCAN (радиус 1.1, 4 комнаты включая себя) 3 группы, среди 11 серых 10 отдельных домов · гауссова смесь 3 ARI 0.649, наибольшая вероятность меньше 0.9 у 9 комнат (все в изогнутом переулке) · изолирующий лес 200 деревьев, среднее число разрезов отдельных домов 5.678 · жилых домов 7.798

## данные

**Пример данных пансиона LabTown** — 400 комнат. Это не реальный район: значения созданы `tools/experiment.py` с seed 11. Столбца цены нет.

| Столбец | Смысл | Объём | Координаты на экране и в модели |
|---|---|---|---|
| x1 | Площадь (м²) | 40 ~ 160 | (x1 − 40) / 10 → 0 ~ 12 |
| x2 | Время пешком до станции (мин) — новый столбец от X2 вместо числа комнат из EP.07 | 0 ~ 30 | x2 / 3 → 0 ~ 10 |
| x3 | Возраст здания (лет) | 0 ~ 40 | x3 × 0.3 → 0 ~ 12 |
| (скрытый ярлык) | Комнаты у станции 140 · изогнутый переулок у реки 130 · жилой комплекс на холме 120 · отдельные дома 10 | | Не подаётся модели, используется только в последнем сравнении |

У трёх осей разные единицы, поэтому все модели измеряют расстояния по «выровненным координатам». Изогнутый переулок похож на изогнутую полосу, поэтому модели, предполагающие круглые группы (K-means, дерево Варда, гауссова смесь), делят его пополам.

## Части (комикс часть 0 + 10 частей, 42 реплики)

| # | Часть | Сцена |
|---|---|---|
| 0 | Ситуация в комиксе | Четыре кадра комикса → в последнем кадре вырастает координатная сетка |
| 1 | Вступление: ценники пропали | **3D** 400 серых точек → окрашиваются в три группы, сначала результат |
| 2 | Точка без ценника | Журнал с пустым столбцом цены + **3D** пример комнаты, выравнивание шкал |
| 3 | Сколько групп? (K-means) | **3D** три центра + кривая силуэта, изогнутый переулок делится |
| 4 | Дерево группировки (иерархическая кластеризация) | **3D** X2 одалживает верхнюю ось, дерево растёт от пола, высота обрезки → число групп |
| 5 | Группировка по плотности (DBSCAN) | **3D** шарики радиуса → соседи присоединяются, серые отдельные дома |
| 6 | Облака вероятности (гауссова смесь) | **3D** три эллиптических облака, цвета смешаны по вероятности, неоднозначные комнаты |
| 7 | Одиночки в изоляции (изолирующий лес) | **3D** коробки разрезов (отдельные дома и жилые дома), 10 отмеченных комнат |
| 8 | Карта района (PCA) | **3D** первая и вторая оси → разворачивание на плоскость + двумерная карта района |
| 9 | Хронология · код · результаты | 7 дат → таблица результатов, подсвечивание строк кода |
| 10 | Итоги и цена | **3D** раскрытие скрытых ярлыков районов + столбцы совпадения (ARI) |

Финальное событие: пиксельное конфетти, 6 карточек результатов, X1·X2·X3 по очереди подпрыгивают и здороваются.

## Папка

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

Пересборка: `python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

Если картинок комикса нет, вместо них показывается обложка. Положите рисунки Genspark в `images/comic/`, и после повторного запуска `build_page.py` они подключатся автоматически.

## Источник

- Исходная идея: тема обучения без учителя из классической инфографики машинного обучения (обозначение MindFrame Labs) переработана как пара к обучению с учителем из EP.07. Оригинальные рисунки, цифры и логотипы не использованы.
- K. Pearson, "On Lines and Planes of Closest Fit to Systems of Points in Space", *Philosophical Magazine*, 1901 (PCA)
- J. H. Ward, "Hierarchical Grouping to Optimize an Objective Function", *JASA*, 1963
- J. MacQueen, "Some Methods for Classification and Analysis of Multivariate Observations", *5th Berkeley Symposium*, 1967 (K-means)
- A. P. Dempster, N. M. Laird, D. B. Rubin, "Maximum Likelihood from Incomplete Data via the EM Algorithm", *JRSS B*, 1977
- P. J. Rousseeuw, "Silhouettes: a Graphical Aid to the Interpretation and Validation of Cluster Analysis", *J. Comput. Appl. Math.*, 1987
- M. Ester, H.-P. Kriegel, J. Sander, X. Xu, "A Density-Based Algorithm for Discovering Clusters in Large Spatial Databases with Noise", *KDD*, 1996
- F. T. Liu, K. M. Ting, Z.-H. Zhou, "Isolation Forest", *ICDM*, 2008
- Картинки: набор персонажей [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="vi"></a>

# Phòng thí nghiệm 3D của trợ lý Haru · Tập 09 — Ngôi nhà trọ mất bảng giá

> Trong bảng ghi chép nhà trọ Tập 07, bảng giá (nhãn y) đã biến mất. Trong phòng tọa độ 3 chiều chỉ còn 400 chấm xám, cùng Ruồi giấm và AbaBot, ta xem **năm cảnh học không giám sát** (gom nhóm và rút gọn). Đây là bản đối xứng của [học có giám sát Tập 07](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/).

- Trang: `index.html` (GitHub Pages, một tệp) → https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.vi.html
- Nhân vật: trợ lý Haru · Nhà nghiên cứu Ruồi giấm (phụ trách nghi ngờ) · AbaBot (phụ trách tự tin), các thành viên chưa công khai X1·X2·X3 (silhouette) là chủ của ba trục
- Câu hỏi: **Không có đáp án, các điểm có tự tìm ra được nhóm không?**

## Ngôn ngữ

Loạt bài này có bản gốc tiếng Hàn và 6 bản ngoại ngữ.

- Cách chọn: chọn trong hộp 🌐 ngôn ngữ ở menu trên cùng hoặc banner 🌐 phía dưới bên phải. Ngôn ngữ đã chọn được ghi nhớ trên trình duyệt.
- Tự chuyển: lần đầu vào trang tiếng Hàn, nếu ngôn ngữ trình duyệt được hỗ trợ thì chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở đúng bản đó.
- Thêm `?lang=en` vào cuối địa chỉ để mở ngay bằng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mãngônngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Con số chính

| Con số chính | Giá trị trên màn hình | Giá trị gốc trong mã tái lập |
|---|---|---|
| Độ trùng với khu phố ẩn (ARI) K-means → DBSCAN | **0.649 → 0.996** | 0.649 → 0.996 |
| Trong các căn Isolation Forest chọn, số căn hẻm hút thật | **8 / 10** | 8 / 10 |
| Phần giữ lại của PCA hai trục | **0.932** | 0.932 (trục đầu 0.745 · trục hai 0.187) |

Các giá trị khác: điểm silhouette (k = 2~8) 2 0.582 · 3 0.620 · 4 0.592 · 5 0.588 · 6 0.579 · 7 0.500 · 8 0.424 → cao nhất k = 3 · K-means với k=3 chia con hẻm cong 130 căn thành 67 + 63 · cây Ward gộp 399 lần, cắt ba nhóm ARI 0.644 · DBSCAN (bán kính 1.1, 4 căn kể cả mình) ba nhóm, 11 căn xám có 10 căn hẻm hút · hỗn hợp Gauss 3 ARI 0.649, 9 căn có xác suất lớn nhất dưới 0.9 (đều ở con hẻm cong) · Isolation Forest 200 cây số nhát cắt trung bình hẻm hút 5.678 · căn khu phố 7.798

## Dữ liệu

**Nhà trọ Labtown · dữ liệu minh họa** 400 căn. Không phải khu phố thật mà là giá trị do `tools/experiment.py` tạo với seed 11. Không có cột giá.

| Cột | Ý nghĩa | Phạm vi | Tọa độ hiển thị·mô hình |
|---|---|---|---|
| x1 | Diện tích (m²) | 40 ~ 160 | (x1 − 40) / 10 → 0 ~ 12 |
| x2 | Thời gian đi bộ tới ga (phút) — cột mới X2 mang đến thay cho số phòng ở Tập 07 | 0 ~ 30 | x2 / 3 → 0 ~ 10 |
| x3 | Năm xây (đã xây được bao nhiêu năm) | 0 ~ 40 | x3 × 0.3 → 0 ~ 12 |
| (nhãn ẩn) | Nhà trọ trước ga 140 · con hẻm cong ven sông 130 · khu nhà trên đồi 120 · hẻm hút 10 | | Không đưa cho mô hình, chỉ dùng ở phần so sánh cuối |

Ba trục có đơn vị khác nhau nên mọi mô hình đo khoảng cách trên 'tọa độ đã căn thang'. Con hẻm cong là dải uốn như trăng khuyết, nên các mô hình giả định nhóm tròn (K-means · Ward · hỗn hợp Gauss) sẽ cắt đôi nó.

## Phần (truyện tranh số 0 + 10 mục, 42 câu thoại)

| # | Phần | Cảnh |
|---|---|---|
| 0 | Tình huống theo truyện tranh | Truyện tranh 4 khung → khung cuối lưới tọa độ mọc lên |
| 1 | Mở đầu: bảng giá đã biến mất | **3D** 400 điểm xám → nhuộm thành ba nhóm, xem kết quả trước |
| 2 | Điểm không có bảng giá | Sổ có cột giá trống + căn ví dụ **3D**, căn thang đo |
| 3 | Bao nhiêu nhóm là đúng (K-means) | **3D** ba tâm + đường silhouette, con hẻm cong bị chia |
| 4 | Cây gộp nhóm (phân cấp) | **3D** X2 mượn trục trên, cây mọc từ đáy, độ cao cắt → số nhóm |
| 5 | Gom theo độ chặt (DBSCAN) | **3D** cầu bán kính → lan sang láng giềng, căn hẻm hút xám |
| 6 | Mây xác suất (hỗn hợp Gauss) | **3D** ba đám mây elip, màu trộn theo xác suất, căn mơ hồ |
| 7 | Điểm lẻ loi (Isolation Forest) | **3D** hộp cắt (hẻm hút vs khu phố), 10 căn được chọn |
| 8 | Bản đồ khu phố (PCA) | **3D** trục đầu·trục hai → trải phẳng + bản đồ khu phố 2D |
| 9 | Dòng thời gian · Mã · Kết quả | 7 mốc thời gian → bảng kết quả, nhấn mạnh dòng mã |
| 10 | Tổng kết và cái giá phải trả | **3D** mở tên khu phố ẩn + thanh độ trùng (ARI) |

Sự kiện kết thúc: giấy màu pixel, 6 thẻ kết quả, X1·X2·X3 lần lượt nhảy lên chào.

## Thư mục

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

Dựng lại: `python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

Khi chưa có hình truyện tranh, ảnh bìa sẽ hiển thị thay. Đặt hình Genspark vào `images/comic/` rồi chạy lại `build_page.py` là tự động dùng.

## Nguồn

- Ý tưởng gốc: lấy chủ đề học không giám sát từ thẻ infographic machine learning cổ điển (ký hiệu MindFrame Labs) và dựng lại như cặp đôi với học có giám sát Tập 07. Không dùng hình, số hay logo gốc.
- K. Pearson, "On Lines and Planes of Closest Fit to Systems of Points in Space", *Philosophical Magazine*, 1901 (PCA)
- J. H. Ward, "Hierarchical Grouping to Optimize an Objective Function", *JASA*, 1963
- J. MacQueen, "Some Methods for Classification and Analysis of Multivariate Observations", *5th Berkeley Symposium*, 1967 (K-means)
- A. P. Dempster, N. M. Laird, D. B. Rubin, "Maximum Likelihood from Incomplete Data via the EM Algorithm", *JRSS B*, 1977
- P. J. Rousseeuw, "Silhouettes: a Graphical Aid to the Interpretation and Validation of Cluster Analysis", *J. Comput. Appl. Math.*, 1987
- M. Ester, H.-P. Kriegel, J. Sander, X. Xu, "A Density-Based Algorithm for Discovering Clusters in Large Spatial Databases with Noise", *KDD*, 1996
- F. T. Liu, K. M. Ting, Z.-H. Zhou, "Isolation Forest", *ICDM*, 2008
- Hình: bộ nhân vật [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="ja"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# 助手ハルの3次元実験室 · EP.09 — 値札が消えた下宿

> EP.07の下宿台帳から値札(正解 y)が飛んでしまいました。灰色の点400個だけが残った3次元の座標の部屋で、蛍研究員・アバボットと一緒に**教師なし学習の5つの場面**(まとめると減らす)を見ていきます。[EP.07 教師あり学習](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/)の鏡version です。

- ページ：`index.html` (GitHub Pages、1ファイル) → https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ja.html
- 進行：助手ハル · ショウジョウバエ研究員(疑う担当) · アバボット(確信担当)、未公開の仲間 X1・X2・X3(シルエット)は3つの軸の持ち主
- 問い：**正解がなくても、点たちはひとりでに群れを見つけられるか？**

## 言語

このシリーズは韓国語の原本と、外国語版6つで見られます。

- 選び方：画面上部のメニューの 🌐 言語選択ボックス、または右下の 🌐 バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切り替え：韓国語のページに初めて入ったとき、ブラウザの言語が対応言語ならその言語版へ移ります。翻訳版のアドレスから入った場合はそのまま開きます。
- アドレスの末尾に `?lang=en` のように付けると、その言語ですぐ開きます。
- 言語版のファイルは `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | すぐ見る |
|---|---|---|
| 한국어 | `index.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.html) |
| English | `index.en.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 主要な数字

| 主要な数字 | 画面の値 | 再現コードの元の値 |
|---|---|---|
| 隠れた町との一致度(ARI) K-means → DBSCAN | **0.649 → 0.996** | 0.649 → 0.996 |
| 孤立の森が選んだ家のうち本当の離れの家 | **8 / 10** | 8 / 10 |
| PCA軸2本が残した分 | **0.932** | 0.932 (第1軸 0.745 · 第2軸 0.187) |

その他の値：シルエットスコア(k = 2〜8) 2 0.582 · 3 0.620 · 4 0.592 · 5 0.588 · 6 0.579 · 7 0.500 · 8 0.424 → 最も高いのは k = 3 · K-means k=3では曲がった路地130軒が67 + 63軒に分かれる · ワードの木は399回合流、3つに切ったARI 0.644 · DBSCAN(半径1.1、自分を含む4軒)群れ3つ、灰色11軒のうち離れの家10軒 · ガウス混合3 ARI 0.649、いちばん大きい確率0.9未満が9軒(すべて曲がった路地) · 孤立の森200本の平均切り分け 離れの家 5.678 · 町の家 7.798

## データ

**ラウンドタウンの下宿・サンプルデータ** 400軒。実在の町ではなく、`tools/experiment.py` がシード11で作った値です。値段の列はありません。

| 列 | 意味 | 範囲 | 画面・モデルの座標 |
|---|---|---|---|
| x1 | 面積 (m²) | 40 ~ 160 | (x1 − 40) / 10 → 0 ~ 12 |
| x2 | 駅までの歩く時間 (分) — EP.07の部屋数の代わりに、X2が持ってきた新しい列 | 0 ~ 30 | x2 / 3 → 0 ~ 10 |
| x3 | 築年数 (建ってから何年) | 0 ~ 40 | x3 × 0.3 → 0 ~ 12 |
| (隠れた名札) | 駅前のワンルーム街 140 · 川沿いの曲がった路地 130 · 丘の上の団地 120 · 離れの家 10 | | モデルには渡さず、最後の比較にだけ使用 |

3つの軸は単位が違うので、どのモデルも「目盛りをそろえた座標」で距離を測ります。曲がった路地は三日月のように曲がった帯なので、丸い群れを仮定するモデル(K-means・ワード・ガウス混合)は半分に切ってしまいます。

## パート (0番のまんが + 10個、せりふ42個)

| # | パート | 場面 |
|---|---|---|
| 0 | まんがで見る状況 | まんが4枚 → 最後の1枚で座標の格子が伸びる |
| 1 | 導入：値札が消えました | **3D** 灰色の点400個 → 3つの群れに染まる、結果が先に見える |
| 2 | 値札のない点 | 値段の列が空の台帳 + **3D** の例の家、目盛りをそろえる |
| 3 | 群れはいくつが正しいか (K-means) | **3D** 中心3つ + シルエットの曲線、曲がった路地が割れる |
| 4 | 樹形図 (階層的クラスタリング) | **3D** X2が上の軸を貸し、床から木が伸びる、切る高さ → 群れの数 |
| 5 | 密度でまとめる (DBSCAN) | **3D** 半径の球 → 隣へ広がる、灰色の離れの家 |
| 6 | 確率の雲 (ガウス混合) | **3D** 楕円の雲3つ、確率で混ざった色、あいまいな家 |
| 7 | ひとりぼっちの家 (孤立の森) | **3D** 切り分けの箱(離れの家 vs 町の家)、選んだ10軒 |
| 8 | 町の地図 (PCA) | **3D** 第1軸・第2軸 → 平面に寝かせる + 2Dの町の地図 |
| 9 | 年表 · コード · 結果 | 年表7つ → 結果の表、コード行をハイライト |
| 10 | まとめと代償 | **3D** 隠れた名札の公開 + 一致度(ARI)の棒グラフ |

エンディング：ピクセルの紙吹雪、結果カード6枚、X1・X2・X3が順に飛び跳ねてあいさつ。

## フォルダ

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

作り直し：`python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

まんがの絵がない場合は表紙が代わりに表示されます。Genspark の絵を `images/comic/` に入れて `build_page.py` を再実行すると自動で使われます。

## 出典

- 原案：古典機械学習のインフォグラフィックカード(MindFrame Labs表記)の教師なし学習のテーマを、EP.07の教師あり学習と対になるように組み直しました。原図の絵・数字・ロゴは使っていません。
- K. Pearson, "On Lines and Planes of Closest Fit to Systems of Points in Space", *Philosophical Magazine*, 1901 (PCA)
- J. H. Ward, "Hierarchical Grouping to Optimize an Objective Function", *JASA*, 1963
- J. MacQueen, "Some Methods for Classification and Analysis of Multivariate Observations", *5th Berkeley Symposium*, 1967 (K-means)
- A. P. Dempster, N. M. Laird, D. B. Rubin, "Maximum Likelihood from Incomplete Data via the EM Algorithm", *JRSS B*, 1977
- P. J. Rousseeuw, "Silhouettes: a Graphical Aid to the Interpretation and Validation of Cluster Analysis", *J. Comput. Appl. Math.*, 1987
- M. Ester, H.-P. Kriegel, J. Sander, X. Xu, "A Density-Based Algorithm for Discovering Clusters in Large Spatial Databases with Noise", *KDD*, 1996
- F. T. Liu, K. M. Ting, Z.-H. Zhou, "Isolation Forest", *ICDM*, 2008
- 絵：キャラクターパック [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="en"></a>

# Assistant Haru's 3D Lab · EP.09 — The Boarding House With No Price Tags

> The price tags (the label y) have vanished from the EP.07 boarding-house ledger. In a 3D coordinate room with only 400 gray dots left, you'll watch **five unsupervised learning scenes** (grouping and shrinking) with the Fruit Fly Researcher and AbaBot. It's the mirror edition of [EP.07 Supervised Learning](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/).

- Page: `index.html` (GitHub Pages, a single file) → https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.en.html
- Cast: Assistant Haru · Fruit Fly Researcher (doubt) · AbaBot (confidence). Unreleased family members X1, X2, X3 (silhouettes) are the owners of the three axes.
- Question: **Without answers, can points find groups on their own?**

## Language

This series is available in the original Korean and six translated editions.

- How to choose: pick from the 🌐 language selector at the top menu or the 🌐 banner at the bottom right. Your choice is remembered by the browser.
- Auto-switch: on your first visit to the Korean page, if your browser language is supported, it moves you to that language edition. Opening a translated address keeps that language.
- Add `?lang=en` (and similar) to the end of the address to open that language directly.
- Language edition files are named `name.langcode.html`.

<!-- i18n:langtable -->
| Language | File name | Open |
|---|---|---|
| 한국어 | `index.html` | [Open](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.html) |
| English | `index.en.html` | [Open](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [Open](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Open](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Open](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [Open](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Open](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Key numbers

| Key numbers | On-screen value | Original value in reproduction code |
|---|---|---|
| Match with hidden neighborhoods (ARI) K-means → DBSCAN | **0.649 → 0.996** | 0.649 → 0.996 |
| Truly isolated houses among those Isolation Forest pointed at | **8 / 10** | 8 / 10 |
| What the two PCA axes keep | **0.932** | 0.932 (first axis 0.745 · second axis 0.187) |

Other values: silhouette score (k = 2–8) 2 0.582 · 3 0.620 · 4 0.592 · 5 0.588 · 6 0.579 · 7 0.500 · 8 0.424 → highest at k = 3 · K-means at k=3 splits the 130 curved-alley houses into 67 + 63 · Ward tree merged 399 times, cut into three ARI 0.644 · DBSCAN (radius 1.1, 4 houses including itself) 3 groups, 10 isolated houses among 11 gray · Gaussian mixture 3 ARI 0.649, 9 houses with top probability below 0.9 (all in the curved alley) · Isolation Forest 200 trees average cuts: isolated 5.678 · neighborhood 7.798

## Data

**Labtown Boarding Houses · sample data**, 400 houses. Not a real town; these values were generated by `tools/experiment.py` with seed 11. There is no price column.

| Column | Meaning | Scope | Screen / model coordinates |
|---|---|---|---|
| x1 | Area (m²) | 40 ~ 160 | (x1 − 40) / 10 → 0 ~ 12 |
| x2 | Walking time to the station (min) — the new column X2 brought instead of room count, in EP.07 | 0 ~ 30 | x2 / 3 → 0 ~ 10 |
| x3 | Age (years since built) | 0 ~ 40 | x3 × 0.3 → 0 ~ 12 |
| (hidden name tag) | Studio town 140 · Curved alley by the river 130 · Hillside complex 120 · Isolated houses 10 | | Not given to the model; used only in the final comparison |

The three axes have different units, so every model measures distance on 'scale-matched coordinates'. The curved alley is a band bent like a crescent moon, so models that assume round groups (K-means, Ward, Gaussian mixture) cut it in half.

## Parts (comic panel 0 + 10 parts, 42 lines)

| # | Part | Scene |
|---|---|---|
| 0 | Situation in comic form | Four comic panels → a coordinate grid grows on the last panel |
| 1 | Intro: the price tags are gone | **3D** 400 gray dots → colored into three groups, the result first |
| 2 | Dots without price tags | Ledger with empty price column + **3D** example house, scale matching |
| 3 | How many groups? (K-means) | **3D** three centers + silhouette curve, curved alley splits |
| 4 | Hierarchical clustering (agglomerative) | **3D** X2 lends the upper axis, the tree grows from the floor, cut height → number of groups |
| 5 | Grouping by density (DBSCAN) | **3D** radius balls → spread to neighbors, gray isolated houses |
| 6 | Probability clouds (Gaussian mixture) | **3D** three elliptical clouds, colors mixed by probability, ambiguous houses |
| 7 | Lonely houses (Isolation Forest) | **3D** cut boxes (isolated vs neighborhood houses), the 10 pointed at |
| 8 | Neighborhood map (PCA) | **3D** first and second axes → laid flat + 2D neighborhood map |
| 9 | Timeline · code · results | Seven timeline entries → results table, code lines highlighted |
| 10 | Summary and trade-offs | **3D** reveal the hidden name tags + match (ARI) bar chart |

Ending event: pixel confetti, six result cards, X1, X2, and X3 pop up in turn to say hello.

## Folder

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

To rebuild: `python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

If the comic art is missing, a cover image is shown instead. Put Genspark art in `images/comic/` and rerun `build_page.py`, and it will be used automatically.

## Sources

- Original idea: the unsupervised learning topics from a classic machine learning infographic card (credited to MindFrame Labs) were rebuilt as a counterpart to EP.07's supervised learning. The original art, numbers, and logos are not used.
- K. Pearson, "On Lines and Planes of Closest Fit to Systems of Points in Space", *Philosophical Magazine*, 1901 (PCA)
- J. H. Ward, "Hierarchical Grouping to Optimize an Objective Function", *JASA*, 1963
- J. MacQueen, "Some Methods for Classification and Analysis of Multivariate Observations", *5th Berkeley Symposium*, 1967 (K-means)
- A. P. Dempster, N. M. Laird, D. B. Rubin, "Maximum Likelihood from Incomplete Data via the EM Algorithm", *JRSS B*, 1977
- P. J. Rousseeuw, "Silhouettes: a Graphical Aid to the Interpretation and Validation of Cluster Analysis", *J. Comput. Appl. Math.*, 1987
- M. Ester, H.-P. Kriegel, J. Sander, X. Xu, "A Density-Based Algorithm for Discovering Clusters in Large Spatial Databases with Noise", *KDD*, 1996
- F. T. Liu, K. M. Ting, Z.-H. Zhou, "Isolation Forest", *ICDM*, 2008
- Art: character pack [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="zh"></a>

# 《小哈鲁的三维实验室》EP.09——没有价格标签的寄宿屋

> EP.07寄宿屋账本上的价格标签（标准答案 y）不见了。在只剩灰色点400个的三维坐标房间里，与果蝇研究员、算盘宝一起观看**无监督学习五个场景**（归并与缩减）。这是 [EP.07 监督学习](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/) 的镜像篇。

- 页面：`index.html`（GitHub Pages，单文件）→ https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.zh.html
- 出演：助手小哈鲁 · 果蝇研究员（负责怀疑）· 算盘宝（负责确信），未公开的家人 X1·X2·X3（剪影）是三根轴的主人
- 问题：**没有答案，点们能自己找到群组吗？**

## 语言

本系列有韩语原版和六种外语版本可以阅读。

- 选择方法：在页面最上方菜单的 🌐 语言选择框，或右下角的 🌐 横幅中选择。所选语言会保存在浏览器中。
- 自动切换：首次进入韩语页面时，若浏览器语言是支持的语言，会转到该语言版本。若直接以译本地址进入，则原样打开。
- 在地址末尾加上 `?lang=en` 这样的参数，即可直接以该语言打开。
- 语言版文件为 `名称.语言代码.html` 的格式。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 核心数字

| 核心数字 | 画面数值 | 复现代码原始值 |
|---|---|---|
| 与隐藏社区的吻合度（ARI）K-means → DBSCAN | **0.649 → 0.996** | 0.649 → 0.996 |
| 孤立森林选出的房子中真正孤立的房子 | **8 / 10** | 8 / 10 |
| PCA 两根轴保留的部分 | **0.932** | 0.932（第一轴 0.745 · 第二轴 0.187） |

其他数值：轮廓系数（k = 2~8）2 0.582 · 3 0.620 · 4 0.592 · 5 0.588 · 6 0.579 · 7 0.500 · 8 0.424 → 最高的 k = 3 · K-means k=3 时弯曲小巷130间被分为67 + 63间 · Ward 树合并399次，剪成三组 ARI 0.644 · DBSCAN（半径 1.1，含自己4间以上）3个群组，灰色11间中含10间孤立的房子 · 高斯混合 3 ARI 0.649，最大概率低于0.9的暧昧的房子9间（全部在弯曲小巷）· 孤立森林200棵树平均切割 孤立房子 5.678 · 社区房子 7.798

## 数据

**Labtown寄宿屋 · 示例数据**400间。并非真实社区，而是 `tools/experiment.py` 以种子11生成的值。没有价格列。

| 列 | 含义 | 范围 | 画面·模型坐标 |
|---|---|---|---|
| x1 | 面积（m²） | 40 ~ 160 | (x1 − 40) / 10 → 0 ~ 12 |
| x2 | 走到车站的时间（分钟）—— EP.07的房间数被X2带来的新列所取代 | 0 ~ 30 | x2 / 3 → 0 ~ 10 |
| x3 | 房龄（建成多少年） | 0 ~ 40 | x3 × 0.3 → 0 ~ 12 |
| （隐藏名牌） | 车站前单间公寓区140 · 江边弯曲小巷130 · 山坡小区120 · 孤立房子10 | | 不提供给模型，仅在最后比较时使用 |

三根轴的单位各不相同，所以所有模型都以“调整过刻度的坐标”来计算距离。弯曲小巷是像新月一样弯曲的带状，因此假设群组为圆形的模型（K-means·Ward·高斯混合）会将其一分为二。

## 部分（第0部分漫画 + 10个，台词42句）

| # | 部分 | 场景 |
|---|---|---|
| 0 | 漫画所示情况 | 四格漫画 → 最后一格里坐标网格生长出来 |
| 1 | 开场：价格标签不见了 | **3D** 灰色点400个 → 染成三群，先看结果 |
| 2 | 没有价格的点 | 价格列空着的账本 + **3D** 示例房子，刻度调整 |
| 3 | 群组数是否合适（K-means） | **3D** 三个中心 + 轮廓系数曲线，弯曲小巷被分开 |
| 4 | 归并成树（层次聚类） | **3D** X2借出上方的轴，地板上长出树，剪断高度 → 群组数 |
| 5 | 按紧密程度归并（DBSCAN） | **3D** 半径球 → 向邻居扩散，灰色的孤立房子 |
| 6 | 概率云（高斯混合） | **3D** 三朵椭圆云，按概率混合的颜色，暧昧的房子 |
| 7 | 独自留下的房子（孤立森林） | **3D** 切割箱子（孤立房子 vs 社区房子），选出的10间 |
| 8 | 社区地图（PCA） | **3D** 第一轴·第二轴 → 压平成平面 + 二维社区地图 |
| 9 | 年表 · 代码 · 结果 | 七个年表 → 结果表，代码行高亮 |
| 10 | 总结与代价 | **3D** 公开隐藏名牌 + 吻合度（ARI）柱状图 |

结尾特效：像素彩纸，结果卡6张，X1·X2·X3依次跳出来打招呼。

## 文件夹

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

重新生成：`python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

没有漫画插图时会显示封面代替。将 Genspark 图片放入 `images/comic/` 后重新运行 `build_page.py` 即会自动使用。

## 出处

- 原创构思：以经典机器学习信息图卡（MindFrame Labs 标注）的无监督学习主题，重新构成 EP.07 监督学习的对应篇。未使用原图的图样、数字或标志。
- K. Pearson, "On Lines and Planes of Closest Fit to Systems of Points in Space", *Philosophical Magazine*, 1901 (PCA)
- J. H. Ward, "Hierarchical Grouping to Optimize an Objective Function", *JASA*, 1963
- J. MacQueen, "Some Methods for Classification and Analysis of Multivariate Observations", *5th Berkeley Symposium*, 1967 (K-means)
- A. P. Dempster, N. M. Laird, D. B. Rubin, "Maximum Likelihood from Incomplete Data via the EM Algorithm", *JRSS B*, 1977
- P. J. Rousseeuw, "Silhouettes: a Graphical Aid to the Interpretation and Validation of Cluster Analysis", *J. Comput. Appl. Math.*, 1987
- M. Ester, H.-P. Kriegel, J. Sander, X. Xu, "A Density-Based Algorithm for Discovering Clusters in Large Spatial Databases with Noise", *KDD*, 1996
- F. T. Liu, K. M. Ting, Z.-H. Zhou, "Isolation Forest", *ICDM*, 2008
- 插图：角色包 [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="ja"></a>

# 助手ハルの3次元実験室 · EP.09 — 値札が消えた下宿

> EP.07の下宿台帳から値札(正解 y)が飛んでしまいました。灰色の点400個だけが残った3次元の座標の部屋で、蛍研究員・アバボットと一緒に**教師なし学習の5つの場面**(まとめると減らす)を見ていきます。[EP.07 教師あり学習](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/)の鏡version です。

- ページ：`index.html` (GitHub Pages、1ファイル) → https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ja.html
- 進行：助手ハル · ショウジョウバエ研究員(疑う担当) · アバボット(確信担当)、未公開の仲間 X1・X2・X3(シルエット)は3つの軸の持ち主
- 問い：**正解がなくても、点たちはひとりでに群れを見つけられるか？**

## 言語

このシリーズは韓国語の原本と、外国語版6つで見られます。

- 選び方：画面上部のメニューの 🌐 言語選択ボックス、または右下の 🌐 バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切り替え：韓国語のページに初めて入ったとき、ブラウザの言語が対応言語ならその言語版へ移ります。翻訳版のアドレスから入った場合はそのまま開きます。
- アドレスの末尾に `?lang=en` のように付けると、その言語ですぐ開きます。
- 言語版のファイルは `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | すぐ見る |
|---|---|---|
| 한국어 | `index.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.html) |
| English | `index.en.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 主要な数字

| 主要な数字 | 画面の値 | 再現コードの元の値 |
|---|---|---|
| 隠れた町との一致度(ARI) K-means → DBSCAN | **0.649 → 0.996** | 0.649 → 0.996 |
| 孤立の森が選んだ家のうち本当の離れの家 | **8 / 10** | 8 / 10 |
| PCA軸2本が残した分 | **0.932** | 0.932 (第1軸 0.745 · 第2軸 0.187) |

その他の値：シルエットスコア(k = 2〜8) 2 0.582 · 3 0.620 · 4 0.592 · 5 0.588 · 6 0.579 · 7 0.500 · 8 0.424 → 最も高いのは k = 3 · K-means k=3では曲がった路地130軒が67 + 63軒に分かれる · ワードの木は399回合流、3つに切ったARI 0.644 · DBSCAN(半径1.1、自分を含む4軒)群れ3つ、灰色11軒のうち離れの家10軒 · ガウス混合3 ARI 0.649、いちばん大きい確率0.9未満が9軒(すべて曲がった路地) · 孤立の森200本の平均切り分け 離れの家 5.678 · 町の家 7.798

## データ

**ラウンドタウンの下宿・サンプルデータ** 400軒。実在の町ではなく、`tools/experiment.py` がシード11で作った値です。値段の列はありません。

| 列 | 意味 | 範囲 | 画面・モデルの座標 |
|---|---|---|---|
| x1 | 面積 (m²) | 40 ~ 160 | (x1 − 40) / 10 → 0 ~ 12 |
| x2 | 駅までの歩く時間 (分) — EP.07の部屋数の代わりに、X2が持ってきた新しい列 | 0 ~ 30 | x2 / 3 → 0 ~ 10 |
| x3 | 築年数 (建ってから何年) | 0 ~ 40 | x3 × 0.3 → 0 ~ 12 |
| (隠れた名札) | 駅前のワンルーム街 140 · 川沿いの曲がった路地 130 · 丘の上の団地 120 · 離れの家 10 | | モデルには渡さず、最後の比較にだけ使用 |

3つの軸は単位が違うので、どのモデルも「目盛りをそろえた座標」で距離を測ります。曲がった路地は三日月のように曲がった帯なので、丸い群れを仮定するモデル(K-means・ワード・ガウス混合)は半分に切ってしまいます。

## パート (0番のまんが + 10個、せりふ42個)

| # | パート | 場面 |
|---|---|---|
| 0 | まんがで見る状況 | まんが4枚 → 最後の1枚で座標の格子が伸びる |
| 1 | 導入：値札が消えました | **3D** 灰色の点400個 → 3つの群れに染まる、結果が先に見える |
| 2 | 値札のない点 | 値段の列が空の台帳 + **3D** の例の家、目盛りをそろえる |
| 3 | 群れはいくつが正しいか (K-means) | **3D** 中心3つ + シルエットの曲線、曲がった路地が割れる |
| 4 | 樹形図 (階層的クラスタリング) | **3D** X2が上の軸を貸し、床から木が伸びる、切る高さ → 群れの数 |
| 5 | 密度でまとめる (DBSCAN) | **3D** 半径の球 → 隣へ広がる、灰色の離れの家 |
| 6 | 確率の雲 (ガウス混合) | **3D** 楕円の雲3つ、確率で混ざった色、あいまいな家 |
| 7 | ひとりぼっちの家 (孤立の森) | **3D** 切り分けの箱(離れの家 vs 町の家)、選んだ10軒 |
| 8 | 町の地図 (PCA) | **3D** 第1軸・第2軸 → 平面に寝かせる + 2Dの町の地図 |
| 9 | 年表 · コード · 結果 | 年表7つ → 結果の表、コード行をハイライト |
| 10 | まとめと代償 | **3D** 隠れた名札の公開 + 一致度(ARI)の棒グラフ |

エンディング：ピクセルの紙吹雪、結果カード6枚、X1・X2・X3が順に飛び跳ねてあいさつ。

## フォルダ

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

作り直し：`python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

まんがの絵がない場合は表紙が代わりに表示されます。Genspark の絵を `images/comic/` に入れて `build_page.py` を再実行すると自動で使われます。

## 出典

- 原案：古典機械学習のインフォグラフィックカード(MindFrame Labs表記)の教師なし学習のテーマを、EP.07の教師あり学習と対になるように組み直しました。原図の絵・数字・ロゴは使っていません。
- K. Pearson, "On Lines and Planes of Closest Fit to Systems of Points in Space", *Philosophical Magazine*, 1901 (PCA)
- J. H. Ward, "Hierarchical Grouping to Optimize an Objective Function", *JASA*, 1963
- J. MacQueen, "Some Methods for Classification and Analysis of Multivariate Observations", *5th Berkeley Symposium*, 1967 (K-means)
- A. P. Dempster, N. M. Laird, D. B. Rubin, "Maximum Likelihood from Incomplete Data via the EM Algorithm", *JRSS B*, 1977
- P. J. Rousseeuw, "Silhouettes: a Graphical Aid to the Interpretation and Validation of Cluster Analysis", *J. Comput. Appl. Math.*, 1987
- M. Ester, H.-P. Kriegel, J. Sander, X. Xu, "A Density-Based Algorithm for Discovering Clusters in Large Spatial Databases with Noise", *KDD*, 1996
- F. T. Liu, K. M. Ting, Z.-H. Zhou, "Isolation Forest", *ICDM*, 2008
- 絵：キャラクターパック [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="uz"></a>

# Yordamchi Haru 3 oʻlchamli laboratoriyasi · EP.09 — Narxlar yozilmagan uy

> EP.07 uy daftaridan narxlar (javob y) yoʻqoldi. Faqat kulrang 400 nuqta qolgan 3 oʻlchamli koordinata xonasida, Meva pashshasi tadqiqotchisi va AbaBot bilan **nazoratsiz oʻrganish beshta sahnasi**ni (guruhlash va soddalashtirish) koʻramiz. [EP.07 nazoratli oʻrganish](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/) ning teskari tomoni.

- Sahifa: `index.html` (GitHub Pages, bitta fayl) → https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.uz.html
- Ishtirokchilar: Yordamchi Haru · Meva pashshasi tadqiqotchisi (shubha) · AbaBot (ishonch), oshkor etilmagan oila aʼzolari X1·X2·X3 (siluet) — uchta oʻqning egalari
- Savol: **Javobsiz, nuqtalar oʻzi guruh topa oladimi?**

## Til

Bu seriya koreyscha asl nusxasi va 6 ta tarjima bilan koʻriladi.

- Tanlash: sahifaning yuqori menyusidagi 🌐 til tanlash katagi yoki oʻng pastdagi 🌐 bannerdan tanlanadi. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik oʻtish: koreyscha sahifaga birinchi kirganda, brauzer tili qoʻllab-quvvatlanadigan boʻlsa, oʻsha tildagi sahifaga oʻtiladi. Tarjima manziliga kirilsa, oʻsha holicha ochiladi.
- Manzil oxiriga `?lang=en` kabi qoʻshilsa, oʻsha tilda darhol ochiladi.
- Tildagi fayl nomi `nom.tilkodi.html` shaklida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Bevosita koʻrish |
|---|---|---|
| 한국어 | `index.html` | [Bevosita koʻrish](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.html) |
| English | `index.en.html` | [Bevosita koʻrish](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [Bevosita koʻrish](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Bevosita koʻrish](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Bevosita koʻrish](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [Bevosita koʻrish](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Bevosita koʻrish](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Asosiy raqamlar

| Asosiy raqamlar | Ekrandagi qiymat | Takror kod asl qiymati |
|---|---|---|
| Yashirin mahalla bilan moslik (ARI) K-means → DBSCAN | **0.649 → 0.996** | 0.649 → 0.996 |
| Izolyatsiya oʻrmoni belgilagan uylardan haqiqiy chekka uy | **8 / 10** | 8 / 10 |
| PCA ikki oʻqning ulushi | **0.932** | 0.932 (birinchi oʻq 0.745 · ikkinchi oʻq 0.187) |

Boshqa qiymatlar: siluet balli (k = 2~8) 2 0.582 · 3 0.620 · 4 0.592 · 5 0.588 · 6 0.579 · 7 0.500 · 8 0.424 → eng yuqori k = 3 · K-means k=3 da egri koʻchadagi 130 ta uy 67 + 63 ga boʻlinadi · Ward daraxti 399-marta birlashtirdi, uchga kesilganda ARI 0.644 · DBSCAN (radius 1.1, oʻzi bilan 4 ta uy) 3 guruh, 11 kulrang uy ichida 10 ta chekka uy · Gauss aralashmasi 3 ARI 0.649, eng katta ehtimoli 0.9 dan kam 9 ta uy (hammasi egri koʻcha) · Izolyatsiya oʻrmoni 200 daraxt oʻrtacha kesish: chekka uy 5.678 · mahalla uyi 7.798

## Maʼlumot

**Labtown uy-joylari · namunaviy maʼlumot** 400 ta uy. Haqiqiy mahalla emas, `tools/experiment.py` ning urugʻ 11 bilan yaratgan qiymatlari. Narx ustuni yoʻq.

| Ustun | Maʼnosi | Qamrov | Ekran va model koordinatalari |
|---|---|---|---|
| x1 | Maydon (m²) | 40 ~ 160 | (x1 − 40) / 10 → 0 ~ 12 |
| x2 | Stansiyagacha yurish vaqti (daqiqa) — EP.07 dagi xona soni oʻrniga X2 olib kelgan yangi ustun | 0 ~ 30 | x2 / 3 → 0 ~ 10 |
| x3 | Yoshi (necha yil oldin qurilgan) | 0 ~ 40 | x3 × 0.3 → 0 ~ 12 |
| (yashirin belgi) | Stansiya oldi yotoqxonalar 140 · daryo boʻyidagi egri koʻcha 130 · tepalikdagi majmua 120 · chekka uy 10 | | Modelga berilmagan, faqat oxirgi solishtirishda ishlatilgan |

Uchta oʻqning birliklari turlicha, shuning uchun barcha modellar masofani «shkalasi tenglashtirilgan koordinata» boʻyicha oʻlchaydi. Egri koʻcha yarim oyga oʻxshash egilgan tasma boʻlgani uchun doiraviy guruhni taxmin qiluvchi modellar (K-means, Ward, Gauss aralashmasi) uni ikkiga boʻladi.

## Qismlar (0-kadr komiks + 10 ta qism, 42 replika)

| # | Qism | Sahna |
|---|---|---|
| 0 | Komiksda vaziyat | Komiks 4 kadr → oxirgi kadrda koordinata panjarasi oʻsadi |
| 1 | Kirish: narxlar yoʻqoldi | **3D** 400 ta kulrang nuqta → uch guruhga boʻyaladi, natija avval |
| 2 | Narxsiz nuqta | Narx ustuni boʻsh daftar + **3D** namuna uy, shkalani tenglashtirish |
| 3 | Necha guruh toʻgʻri (K-means) | **3D** uch markaz + siluet egri chizigʻi, egri koʻcha boʻlinadi |
| 4 | Daraxt boʻyicha guruhlash (ierarxik klasterlash) | **3D** X2 yuqori oʻqni beradi, panjarada daraxt oʻsadi, kesish balandligi → guruh soni |
| 5 | Zichlik boʻyicha guruhlash (DBSCAN) | **3D** radiusli sharlar → qoʻshnilarga tarqalish, kulrang chekka uylar |
| 6 | Ehtimollik buluti (Gauss aralashmasi) | **3D** uchta ellips bulut, ehtimollik aralashgan rang, noaniq uylar |
| 7 | Yolgʻiz qolgan uy (Izolyatsiya oʻrmoni) | **3D** kesish quti (chekka va mahalla uylari), belgilangan 10 uy |
| 8 | Mahalla xaritasi (PCA) | **3D** birinchi va ikkinchi oʻq → tekislikka yotqizish + 2D mahalla xaritasi |
| 9 | Yil jadvali · kod · natijalar | 7 ta yil jadvali → natijalar jadvali, kod qatorlari ajratib koʻrsatiladi |
| 10 | Xulosa va narx | **3D** yashirin belgilarni ochish + moslik (ARI) ustunlari |

Oxirgi voqea: piksel qogʻoz parchalari, 6 ta natija kartasi, X1·X2·X3 navbatma-navbat sakrab salomlashadi.

## Papka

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

Qayta yaratish: `python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

Komiks rasmi boʻlmasa, muqova oʻrnida koʻrinadi. Genspark rasmini `images/comic/` ga joylab `build_page.py` ni qayta ishga tushirsangiz, avtomatik ishlatiladi.

## Manba

- Asl gʻoya: klassik mashinaviy oʻrganish infografika kartasining (MindFrame Labs belgisi) nazoratsiz oʻrganish mavzusi EP.07 nazoratli oʻrganishning juftligi sifatida qayta tuzildi. Asl rasm, raqam va logotip ishlatilmadi.
- K. Pearson, "On Lines and Planes of Closest Fit to Systems of Points in Space", *Philosophical Magazine*, 1901 (PCA)
- J. H. Ward, "Hierarchical Grouping to Optimize an Objective Function", *JASA*, 1963
- J. MacQueen, "Some Methods for Classification and Analysis of Multivariate Observations", *5th Berkeley Symposium*, 1967 (K-means)
- A. P. Dempster, N. M. Laird, D. B. Rubin, "Maximum Likelihood from Incomplete Data via the EM Algorithm", *JRSS B*, 1977
- P. J. Rousseeuw, "Silhouettes: a Graphical Aid to the Interpretation and Validation of Cluster Analysis", *J. Comput. Appl. Math.*, 1987
- M. Ester, H.-P. Kriegel, J. Sander, X. Xu, "A Density-Based Algorithm for Discovering Clusters in Large Spatial Databases with Noise", *KDD*, 1996
- F. T. Liu, K. M. Ting, Z.-H. Zhou, "Isolation Forest", *ICDM*, 2008
- Rasmlar: personaj toʻplami [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="ru"></a>

# Трёхмерная лаборатория помощницы Ха-Ру · EP.09 — Дом без ценников

> В журнале пансиона из EP.07 пропали ценники (ответы y). В трёхмерной координатной комнате остались только 400 серых точек. Вместе с дрозофилой и АбаБотом смотрим **пять сцен обучения без учителя** (группировка и сжатие). Это зеркальная часть [EP.07 обучение с учителем](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/).

- Страница: `index.html` (GitHub Pages, один файл) → https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ru.html
- Участники: помощница Ха-Ру · исследователь-дрозофила (отвечает за сомнения) · АбаБот (отвечает за уверенность); невышедшие пока X1·X2·X3 (силуэты) — хозяева трёх осей
- Вопрос: **Могут ли точки без ответов сами найти группы?**

## Язык

Эту серию можно смотреть на корейском (оригинал) и ещё на шести языках.

- Как выбрать: в верхнем меню выберите язык в поле 🌐 или нажмите баннер 🌐 в правом нижнем углу. Выбор сохраняется в браузере.
- Автопереход: при первом входе на корейскую страницу, если язык браузера поддерживается, открывается версия на этом языке. Если вы открыли ссылку на языковую версию, она откроется как есть.
- Добавьте к адресу `?lang=en` (или другой код), чтобы сразу открыть нужный язык.
- Файлы языковых версий имеют вид `имя.код-языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Ключевые числа

| Ключевые числа | Значение на экране | Исходное значение в коде воспроизведения |
|---|---|---|
| Совпадение со скрытыми районами (ARI) K-means → DBSCAN | **0.649 → 0.996** | 0.649 → 0.996 |
| Среди комнат, отмеченных изолирующим лесом, настоящие отдельные дома | **8 / 10** | 8 / 10 |
| Вклад двух осей PCA | **0.932** | 0.932 (первая ось 0.745 · вторая ось 0.187) |

Прочие значения: балл силуэта (k = 2–8) 2 0.582 · 3 0.620 · 4 0.592 · 5 0.588 · 6 0.579 · 7 0.500 · 8 0.424 → наибольший k = 3 · K-means при k=3 делит изогнутый переулок 130 комнат на 67 + 63 · дерево Варда 399 слияний, при обрезке на трёх ARI 0.644 · DBSCAN (радиус 1.1, 4 комнаты включая себя) 3 группы, среди 11 серых 10 отдельных домов · гауссова смесь 3 ARI 0.649, наибольшая вероятность меньше 0.9 у 9 комнат (все в изогнутом переулке) · изолирующий лес 200 деревьев, среднее число разрезов отдельных домов 5.678 · жилых домов 7.798

## данные

**Пример данных пансиона LabTown** — 400 комнат. Это не реальный район: значения созданы `tools/experiment.py` с seed 11. Столбца цены нет.

| Столбец | Смысл | Объём | Координаты на экране и в модели |
|---|---|---|---|
| x1 | Площадь (м²) | 40 ~ 160 | (x1 − 40) / 10 → 0 ~ 12 |
| x2 | Время пешком до станции (мин) — новый столбец от X2 вместо числа комнат из EP.07 | 0 ~ 30 | x2 / 3 → 0 ~ 10 |
| x3 | Возраст здания (лет) | 0 ~ 40 | x3 × 0.3 → 0 ~ 12 |
| (скрытый ярлык) | Комнаты у станции 140 · изогнутый переулок у реки 130 · жилой комплекс на холме 120 · отдельные дома 10 | | Не подаётся модели, используется только в последнем сравнении |

У трёх осей разные единицы, поэтому все модели измеряют расстояния по «выровненным координатам». Изогнутый переулок похож на изогнутую полосу, поэтому модели, предполагающие круглые группы (K-means, дерево Варда, гауссова смесь), делят его пополам.

## Части (комикс часть 0 + 10 частей, 42 реплики)

| # | Часть | Сцена |
|---|---|---|
| 0 | Ситуация в комиксе | Четыре кадра комикса → в последнем кадре вырастает координатная сетка |
| 1 | Вступление: ценники пропали | **3D** 400 серых точек → окрашиваются в три группы, сначала результат |
| 2 | Точка без ценника | Журнал с пустым столбцом цены + **3D** пример комнаты, выравнивание шкал |
| 3 | Сколько групп? (K-means) | **3D** три центра + кривая силуэта, изогнутый переулок делится |
| 4 | Дерево группировки (иерархическая кластеризация) | **3D** X2 одалживает верхнюю ось, дерево растёт от пола, высота обрезки → число групп |
| 5 | Группировка по плотности (DBSCAN) | **3D** шарики радиуса → соседи присоединяются, серые отдельные дома |
| 6 | Облака вероятности (гауссова смесь) | **3D** три эллиптических облака, цвета смешаны по вероятности, неоднозначные комнаты |
| 7 | Одиночки в изоляции (изолирующий лес) | **3D** коробки разрезов (отдельные дома и жилые дома), 10 отмеченных комнат |
| 8 | Карта района (PCA) | **3D** первая и вторая оси → разворачивание на плоскость + двумерная карта района |
| 9 | Хронология · код · результаты | 7 дат → таблица результатов, подсвечивание строк кода |
| 10 | Итоги и цена | **3D** раскрытие скрытых ярлыков районов + столбцы совпадения (ARI) |

Финальное событие: пиксельное конфетти, 6 карточек результатов, X1·X2·X3 по очереди подпрыгивают и здороваются.

## Папка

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

Пересборка: `python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

Если картинок комикса нет, вместо них показывается обложка. Положите рисунки Genspark в `images/comic/`, и после повторного запуска `build_page.py` они подключатся автоматически.

## Источник

- Исходная идея: тема обучения без учителя из классической инфографики машинного обучения (обозначение MindFrame Labs) переработана как пара к обучению с учителем из EP.07. Оригинальные рисунки, цифры и логотипы не использованы.
- K. Pearson, "On Lines and Planes of Closest Fit to Systems of Points in Space", *Philosophical Magazine*, 1901 (PCA)
- J. H. Ward, "Hierarchical Grouping to Optimize an Objective Function", *JASA*, 1963
- J. MacQueen, "Some Methods for Classification and Analysis of Multivariate Observations", *5th Berkeley Symposium*, 1967 (K-means)
- A. P. Dempster, N. M. Laird, D. B. Rubin, "Maximum Likelihood from Incomplete Data via the EM Algorithm", *JRSS B*, 1977
- P. J. Rousseeuw, "Silhouettes: a Graphical Aid to the Interpretation and Validation of Cluster Analysis", *J. Comput. Appl. Math.*, 1987
- M. Ester, H.-P. Kriegel, J. Sander, X. Xu, "A Density-Based Algorithm for Discovering Clusters in Large Spatial Databases with Noise", *KDD*, 1996
- F. T. Liu, K. M. Ting, Z.-H. Zhou, "Isolation Forest", *ICDM*, 2008
- Картинки: набор персонажей [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="vi"></a>

# Phòng thí nghiệm 3D của trợ lý Haru · Tập 09 — Ngôi nhà trọ mất bảng giá

> Trong bảng ghi chép nhà trọ Tập 07, bảng giá (nhãn y) đã biến mất. Trong phòng tọa độ 3 chiều chỉ còn 400 chấm xám, cùng Ruồi giấm và AbaBot, ta xem **năm cảnh học không giám sát** (gom nhóm và rút gọn). Đây là bản đối xứng của [học có giám sát Tập 07](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/).

- Trang: `index.html` (GitHub Pages, một tệp) → https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.vi.html
- Nhân vật: trợ lý Haru · Nhà nghiên cứu Ruồi giấm (phụ trách nghi ngờ) · AbaBot (phụ trách tự tin), các thành viên chưa công khai X1·X2·X3 (silhouette) là chủ của ba trục
- Câu hỏi: **Không có đáp án, các điểm có tự tìm ra được nhóm không?**

## Ngôn ngữ

Loạt bài này có bản gốc tiếng Hàn và 6 bản ngoại ngữ.

- Cách chọn: chọn trong hộp 🌐 ngôn ngữ ở menu trên cùng hoặc banner 🌐 phía dưới bên phải. Ngôn ngữ đã chọn được ghi nhớ trên trình duyệt.
- Tự chuyển: lần đầu vào trang tiếng Hàn, nếu ngôn ngữ trình duyệt được hỗ trợ thì chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở đúng bản đó.
- Thêm `?lang=en` vào cuối địa chỉ để mở ngay bằng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mãngônngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Con số chính

| Con số chính | Giá trị trên màn hình | Giá trị gốc trong mã tái lập |
|---|---|---|
| Độ trùng với khu phố ẩn (ARI) K-means → DBSCAN | **0.649 → 0.996** | 0.649 → 0.996 |
| Trong các căn Isolation Forest chọn, số căn hẻm hút thật | **8 / 10** | 8 / 10 |
| Phần giữ lại của PCA hai trục | **0.932** | 0.932 (trục đầu 0.745 · trục hai 0.187) |

Các giá trị khác: điểm silhouette (k = 2~8) 2 0.582 · 3 0.620 · 4 0.592 · 5 0.588 · 6 0.579 · 7 0.500 · 8 0.424 → cao nhất k = 3 · K-means với k=3 chia con hẻm cong 130 căn thành 67 + 63 · cây Ward gộp 399 lần, cắt ba nhóm ARI 0.644 · DBSCAN (bán kính 1.1, 4 căn kể cả mình) ba nhóm, 11 căn xám có 10 căn hẻm hút · hỗn hợp Gauss 3 ARI 0.649, 9 căn có xác suất lớn nhất dưới 0.9 (đều ở con hẻm cong) · Isolation Forest 200 cây số nhát cắt trung bình hẻm hút 5.678 · căn khu phố 7.798

## Dữ liệu

**Nhà trọ Labtown · dữ liệu minh họa** 400 căn. Không phải khu phố thật mà là giá trị do `tools/experiment.py` tạo với seed 11. Không có cột giá.

| Cột | Ý nghĩa | Phạm vi | Tọa độ hiển thị·mô hình |
|---|---|---|---|
| x1 | Diện tích (m²) | 40 ~ 160 | (x1 − 40) / 10 → 0 ~ 12 |
| x2 | Thời gian đi bộ tới ga (phút) — cột mới X2 mang đến thay cho số phòng ở Tập 07 | 0 ~ 30 | x2 / 3 → 0 ~ 10 |
| x3 | Năm xây (đã xây được bao nhiêu năm) | 0 ~ 40 | x3 × 0.3 → 0 ~ 12 |
| (nhãn ẩn) | Nhà trọ trước ga 140 · con hẻm cong ven sông 130 · khu nhà trên đồi 120 · hẻm hút 10 | | Không đưa cho mô hình, chỉ dùng ở phần so sánh cuối |

Ba trục có đơn vị khác nhau nên mọi mô hình đo khoảng cách trên 'tọa độ đã căn thang'. Con hẻm cong là dải uốn như trăng khuyết, nên các mô hình giả định nhóm tròn (K-means · Ward · hỗn hợp Gauss) sẽ cắt đôi nó.

## Phần (truyện tranh số 0 + 10 mục, 42 câu thoại)

| # | Phần | Cảnh |
|---|---|---|
| 0 | Tình huống theo truyện tranh | Truyện tranh 4 khung → khung cuối lưới tọa độ mọc lên |
| 1 | Mở đầu: bảng giá đã biến mất | **3D** 400 điểm xám → nhuộm thành ba nhóm, xem kết quả trước |
| 2 | Điểm không có bảng giá | Sổ có cột giá trống + căn ví dụ **3D**, căn thang đo |
| 3 | Bao nhiêu nhóm là đúng (K-means) | **3D** ba tâm + đường silhouette, con hẻm cong bị chia |
| 4 | Cây gộp nhóm (phân cấp) | **3D** X2 mượn trục trên, cây mọc từ đáy, độ cao cắt → số nhóm |
| 5 | Gom theo độ chặt (DBSCAN) | **3D** cầu bán kính → lan sang láng giềng, căn hẻm hút xám |
| 6 | Mây xác suất (hỗn hợp Gauss) | **3D** ba đám mây elip, màu trộn theo xác suất, căn mơ hồ |
| 7 | Điểm lẻ loi (Isolation Forest) | **3D** hộp cắt (hẻm hút vs khu phố), 10 căn được chọn |
| 8 | Bản đồ khu phố (PCA) | **3D** trục đầu·trục hai → trải phẳng + bản đồ khu phố 2D |
| 9 | Dòng thời gian · Mã · Kết quả | 7 mốc thời gian → bảng kết quả, nhấn mạnh dòng mã |
| 10 | Tổng kết và cái giá phải trả | **3D** mở tên khu phố ẩn + thanh độ trùng (ARI) |

Sự kiện kết thúc: giấy màu pixel, 6 thẻ kết quả, X1·X2·X3 lần lượt nhảy lên chào.

## Thư mục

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

Dựng lại: `python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

Khi chưa có hình truyện tranh, ảnh bìa sẽ hiển thị thay. Đặt hình Genspark vào `images/comic/` rồi chạy lại `build_page.py` là tự động dùng.

## Nguồn

- Ý tưởng gốc: lấy chủ đề học không giám sát từ thẻ infographic machine learning cổ điển (ký hiệu MindFrame Labs) và dựng lại như cặp đôi với học có giám sát Tập 07. Không dùng hình, số hay logo gốc.
- K. Pearson, "On Lines and Planes of Closest Fit to Systems of Points in Space", *Philosophical Magazine*, 1901 (PCA)
- J. H. Ward, "Hierarchical Grouping to Optimize an Objective Function", *JASA*, 1963
- J. MacQueen, "Some Methods for Classification and Analysis of Multivariate Observations", *5th Berkeley Symposium*, 1967 (K-means)
- A. P. Dempster, N. M. Laird, D. B. Rubin, "Maximum Likelihood from Incomplete Data via the EM Algorithm", *JRSS B*, 1977
- P. J. Rousseeuw, "Silhouettes: a Graphical Aid to the Interpretation and Validation of Cluster Analysis", *J. Comput. Appl. Math.*, 1987
- M. Ester, H.-P. Kriegel, J. Sander, X. Xu, "A Density-Based Algorithm for Discovering Clusters in Large Spatial Databases with Noise", *KDD*, 1996
- F. T. Liu, K. M. Ting, Z.-H. Zhou, "Isolation Forest", *ICDM*, 2008
- Hình: bộ nhân vật [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="uz"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# Yordamchi Haru 3 oʻlchamli laboratoriyasi · EP.09 — Narxlar yozilmagan uy

> EP.07 uy daftaridan narxlar (javob y) yoʻqoldi. Faqat kulrang 400 nuqta qolgan 3 oʻlchamli koordinata xonasida, Meva pashshasi tadqiqotchisi va AbaBot bilan **nazoratsiz oʻrganish beshta sahnasi**ni (guruhlash va soddalashtirish) koʻramiz. [EP.07 nazoratli oʻrganish](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/) ning teskari tomoni.

- Sahifa: `index.html` (GitHub Pages, bitta fayl) → https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.uz.html
- Ishtirokchilar: Yordamchi Haru · Meva pashshasi tadqiqotchisi (shubha) · AbaBot (ishonch), oshkor etilmagan oila aʼzolari X1·X2·X3 (siluet) — uchta oʻqning egalari
- Savol: **Javobsiz, nuqtalar oʻzi guruh topa oladimi?**

## Til

Bu seriya koreyscha asl nusxasi va 6 ta tarjima bilan koʻriladi.

- Tanlash: sahifaning yuqori menyusidagi 🌐 til tanlash katagi yoki oʻng pastdagi 🌐 bannerdan tanlanadi. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik oʻtish: koreyscha sahifaga birinchi kirganda, brauzer tili qoʻllab-quvvatlanadigan boʻlsa, oʻsha tildagi sahifaga oʻtiladi. Tarjima manziliga kirilsa, oʻsha holicha ochiladi.
- Manzil oxiriga `?lang=en` kabi qoʻshilsa, oʻsha tilda darhol ochiladi.
- Tildagi fayl nomi `nom.tilkodi.html` shaklida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Bevosita koʻrish |
|---|---|---|
| 한국어 | `index.html` | [Bevosita koʻrish](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.html) |
| English | `index.en.html` | [Bevosita koʻrish](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [Bevosita koʻrish](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Bevosita koʻrish](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Bevosita koʻrish](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [Bevosita koʻrish](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Bevosita koʻrish](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Asosiy raqamlar

| Asosiy raqamlar | Ekrandagi qiymat | Takror kod asl qiymati |
|---|---|---|
| Yashirin mahalla bilan moslik (ARI) K-means → DBSCAN | **0.649 → 0.996** | 0.649 → 0.996 |
| Izolyatsiya oʻrmoni belgilagan uylardan haqiqiy chekka uy | **8 / 10** | 8 / 10 |
| PCA ikki oʻqning ulushi | **0.932** | 0.932 (birinchi oʻq 0.745 · ikkinchi oʻq 0.187) |

Boshqa qiymatlar: siluet balli (k = 2~8) 2 0.582 · 3 0.620 · 4 0.592 · 5 0.588 · 6 0.579 · 7 0.500 · 8 0.424 → eng yuqori k = 3 · K-means k=3 da egri koʻchadagi 130 ta uy 67 + 63 ga boʻlinadi · Ward daraxti 399-marta birlashtirdi, uchga kesilganda ARI 0.644 · DBSCAN (radius 1.1, oʻzi bilan 4 ta uy) 3 guruh, 11 kulrang uy ichida 10 ta chekka uy · Gauss aralashmasi 3 ARI 0.649, eng katta ehtimoli 0.9 dan kam 9 ta uy (hammasi egri koʻcha) · Izolyatsiya oʻrmoni 200 daraxt oʻrtacha kesish: chekka uy 5.678 · mahalla uyi 7.798

## Maʼlumot

**Labtown uy-joylari · namunaviy maʼlumot** 400 ta uy. Haqiqiy mahalla emas, `tools/experiment.py` ning urugʻ 11 bilan yaratgan qiymatlari. Narx ustuni yoʻq.

| Ustun | Maʼnosi | Qamrov | Ekran va model koordinatalari |
|---|---|---|---|
| x1 | Maydon (m²) | 40 ~ 160 | (x1 − 40) / 10 → 0 ~ 12 |
| x2 | Stansiyagacha yurish vaqti (daqiqa) — EP.07 dagi xona soni oʻrniga X2 olib kelgan yangi ustun | 0 ~ 30 | x2 / 3 → 0 ~ 10 |
| x3 | Yoshi (necha yil oldin qurilgan) | 0 ~ 40 | x3 × 0.3 → 0 ~ 12 |
| (yashirin belgi) | Stansiya oldi yotoqxonalar 140 · daryo boʻyidagi egri koʻcha 130 · tepalikdagi majmua 120 · chekka uy 10 | | Modelga berilmagan, faqat oxirgi solishtirishda ishlatilgan |

Uchta oʻqning birliklari turlicha, shuning uchun barcha modellar masofani «shkalasi tenglashtirilgan koordinata» boʻyicha oʻlchaydi. Egri koʻcha yarim oyga oʻxshash egilgan tasma boʻlgani uchun doiraviy guruhni taxmin qiluvchi modellar (K-means, Ward, Gauss aralashmasi) uni ikkiga boʻladi.

## Qismlar (0-kadr komiks + 10 ta qism, 42 replika)

| # | Qism | Sahna |
|---|---|---|
| 0 | Komiksda vaziyat | Komiks 4 kadr → oxirgi kadrda koordinata panjarasi oʻsadi |
| 1 | Kirish: narxlar yoʻqoldi | **3D** 400 ta kulrang nuqta → uch guruhga boʻyaladi, natija avval |
| 2 | Narxsiz nuqta | Narx ustuni boʻsh daftar + **3D** namuna uy, shkalani tenglashtirish |
| 3 | Necha guruh toʻgʻri (K-means) | **3D** uch markaz + siluet egri chizigʻi, egri koʻcha boʻlinadi |
| 4 | Daraxt boʻyicha guruhlash (ierarxik klasterlash) | **3D** X2 yuqori oʻqni beradi, panjarada daraxt oʻsadi, kesish balandligi → guruh soni |
| 5 | Zichlik boʻyicha guruhlash (DBSCAN) | **3D** radiusli sharlar → qoʻshnilarga tarqalish, kulrang chekka uylar |
| 6 | Ehtimollik buluti (Gauss aralashmasi) | **3D** uchta ellips bulut, ehtimollik aralashgan rang, noaniq uylar |
| 7 | Yolgʻiz qolgan uy (Izolyatsiya oʻrmoni) | **3D** kesish quti (chekka va mahalla uylari), belgilangan 10 uy |
| 8 | Mahalla xaritasi (PCA) | **3D** birinchi va ikkinchi oʻq → tekislikka yotqizish + 2D mahalla xaritasi |
| 9 | Yil jadvali · kod · natijalar | 7 ta yil jadvali → natijalar jadvali, kod qatorlari ajratib koʻrsatiladi |
| 10 | Xulosa va narx | **3D** yashirin belgilarni ochish + moslik (ARI) ustunlari |

Oxirgi voqea: piksel qogʻoz parchalari, 6 ta natija kartasi, X1·X2·X3 navbatma-navbat sakrab salomlashadi.

## Papka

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

Qayta yaratish: `python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

Komiks rasmi boʻlmasa, muqova oʻrnida koʻrinadi. Genspark rasmini `images/comic/` ga joylab `build_page.py` ni qayta ishga tushirsangiz, avtomatik ishlatiladi.

## Manba

- Asl gʻoya: klassik mashinaviy oʻrganish infografika kartasining (MindFrame Labs belgisi) nazoratsiz oʻrganish mavzusi EP.07 nazoratli oʻrganishning juftligi sifatida qayta tuzildi. Asl rasm, raqam va logotip ishlatilmadi.
- K. Pearson, "On Lines and Planes of Closest Fit to Systems of Points in Space", *Philosophical Magazine*, 1901 (PCA)
- J. H. Ward, "Hierarchical Grouping to Optimize an Objective Function", *JASA*, 1963
- J. MacQueen, "Some Methods for Classification and Analysis of Multivariate Observations", *5th Berkeley Symposium*, 1967 (K-means)
- A. P. Dempster, N. M. Laird, D. B. Rubin, "Maximum Likelihood from Incomplete Data via the EM Algorithm", *JRSS B*, 1977
- P. J. Rousseeuw, "Silhouettes: a Graphical Aid to the Interpretation and Validation of Cluster Analysis", *J. Comput. Appl. Math.*, 1987
- M. Ester, H.-P. Kriegel, J. Sander, X. Xu, "A Density-Based Algorithm for Discovering Clusters in Large Spatial Databases with Noise", *KDD*, 1996
- F. T. Liu, K. M. Ting, Z.-H. Zhou, "Isolation Forest", *ICDM*, 2008
- Rasmlar: personaj toʻplami [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="en"></a>

# Assistant Haru's 3D Lab · EP.09 — The Boarding House With No Price Tags

> The price tags (the label y) have vanished from the EP.07 boarding-house ledger. In a 3D coordinate room with only 400 gray dots left, you'll watch **five unsupervised learning scenes** (grouping and shrinking) with the Fruit Fly Researcher and AbaBot. It's the mirror edition of [EP.07 Supervised Learning](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/).

- Page: `index.html` (GitHub Pages, a single file) → https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.en.html
- Cast: Assistant Haru · Fruit Fly Researcher (doubt) · AbaBot (confidence). Unreleased family members X1, X2, X3 (silhouettes) are the owners of the three axes.
- Question: **Without answers, can points find groups on their own?**

## Language

This series is available in the original Korean and six translated editions.

- How to choose: pick from the 🌐 language selector at the top menu or the 🌐 banner at the bottom right. Your choice is remembered by the browser.
- Auto-switch: on your first visit to the Korean page, if your browser language is supported, it moves you to that language edition. Opening a translated address keeps that language.
- Add `?lang=en` (and similar) to the end of the address to open that language directly.
- Language edition files are named `name.langcode.html`.

<!-- i18n:langtable -->
| Language | File name | Open |
|---|---|---|
| 한국어 | `index.html` | [Open](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.html) |
| English | `index.en.html` | [Open](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [Open](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Open](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Open](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [Open](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Open](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Key numbers

| Key numbers | On-screen value | Original value in reproduction code |
|---|---|---|
| Match with hidden neighborhoods (ARI) K-means → DBSCAN | **0.649 → 0.996** | 0.649 → 0.996 |
| Truly isolated houses among those Isolation Forest pointed at | **8 / 10** | 8 / 10 |
| What the two PCA axes keep | **0.932** | 0.932 (first axis 0.745 · second axis 0.187) |

Other values: silhouette score (k = 2–8) 2 0.582 · 3 0.620 · 4 0.592 · 5 0.588 · 6 0.579 · 7 0.500 · 8 0.424 → highest at k = 3 · K-means at k=3 splits the 130 curved-alley houses into 67 + 63 · Ward tree merged 399 times, cut into three ARI 0.644 · DBSCAN (radius 1.1, 4 houses including itself) 3 groups, 10 isolated houses among 11 gray · Gaussian mixture 3 ARI 0.649, 9 houses with top probability below 0.9 (all in the curved alley) · Isolation Forest 200 trees average cuts: isolated 5.678 · neighborhood 7.798

## Data

**Labtown Boarding Houses · sample data**, 400 houses. Not a real town; these values were generated by `tools/experiment.py` with seed 11. There is no price column.

| Column | Meaning | Scope | Screen / model coordinates |
|---|---|---|---|
| x1 | Area (m²) | 40 ~ 160 | (x1 − 40) / 10 → 0 ~ 12 |
| x2 | Walking time to the station (min) — the new column X2 brought instead of room count, in EP.07 | 0 ~ 30 | x2 / 3 → 0 ~ 10 |
| x3 | Age (years since built) | 0 ~ 40 | x3 × 0.3 → 0 ~ 12 |
| (hidden name tag) | Studio town 140 · Curved alley by the river 130 · Hillside complex 120 · Isolated houses 10 | | Not given to the model; used only in the final comparison |

The three axes have different units, so every model measures distance on 'scale-matched coordinates'. The curved alley is a band bent like a crescent moon, so models that assume round groups (K-means, Ward, Gaussian mixture) cut it in half.

## Parts (comic panel 0 + 10 parts, 42 lines)

| # | Part | Scene |
|---|---|---|
| 0 | Situation in comic form | Four comic panels → a coordinate grid grows on the last panel |
| 1 | Intro: the price tags are gone | **3D** 400 gray dots → colored into three groups, the result first |
| 2 | Dots without price tags | Ledger with empty price column + **3D** example house, scale matching |
| 3 | How many groups? (K-means) | **3D** three centers + silhouette curve, curved alley splits |
| 4 | Hierarchical clustering (agglomerative) | **3D** X2 lends the upper axis, the tree grows from the floor, cut height → number of groups |
| 5 | Grouping by density (DBSCAN) | **3D** radius balls → spread to neighbors, gray isolated houses |
| 6 | Probability clouds (Gaussian mixture) | **3D** three elliptical clouds, colors mixed by probability, ambiguous houses |
| 7 | Lonely houses (Isolation Forest) | **3D** cut boxes (isolated vs neighborhood houses), the 10 pointed at |
| 8 | Neighborhood map (PCA) | **3D** first and second axes → laid flat + 2D neighborhood map |
| 9 | Timeline · code · results | Seven timeline entries → results table, code lines highlighted |
| 10 | Summary and trade-offs | **3D** reveal the hidden name tags + match (ARI) bar chart |

Ending event: pixel confetti, six result cards, X1, X2, and X3 pop up in turn to say hello.

## Folder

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

To rebuild: `python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

If the comic art is missing, a cover image is shown instead. Put Genspark art in `images/comic/` and rerun `build_page.py`, and it will be used automatically.

## Sources

- Original idea: the unsupervised learning topics from a classic machine learning infographic card (credited to MindFrame Labs) were rebuilt as a counterpart to EP.07's supervised learning. The original art, numbers, and logos are not used.
- K. Pearson, "On Lines and Planes of Closest Fit to Systems of Points in Space", *Philosophical Magazine*, 1901 (PCA)
- J. H. Ward, "Hierarchical Grouping to Optimize an Objective Function", *JASA*, 1963
- J. MacQueen, "Some Methods for Classification and Analysis of Multivariate Observations", *5th Berkeley Symposium*, 1967 (K-means)
- A. P. Dempster, N. M. Laird, D. B. Rubin, "Maximum Likelihood from Incomplete Data via the EM Algorithm", *JRSS B*, 1977
- P. J. Rousseeuw, "Silhouettes: a Graphical Aid to the Interpretation and Validation of Cluster Analysis", *J. Comput. Appl. Math.*, 1987
- M. Ester, H.-P. Kriegel, J. Sander, X. Xu, "A Density-Based Algorithm for Discovering Clusters in Large Spatial Databases with Noise", *KDD*, 1996
- F. T. Liu, K. M. Ting, Z.-H. Zhou, "Isolation Forest", *ICDM*, 2008
- Art: character pack [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="zh"></a>

# 《小哈鲁的三维实验室》EP.09——没有价格标签的寄宿屋

> EP.07寄宿屋账本上的价格标签（标准答案 y）不见了。在只剩灰色点400个的三维坐标房间里，与果蝇研究员、算盘宝一起观看**无监督学习五个场景**（归并与缩减）。这是 [EP.07 监督学习](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/) 的镜像篇。

- 页面：`index.html`（GitHub Pages，单文件）→ https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.zh.html
- 出演：助手小哈鲁 · 果蝇研究员（负责怀疑）· 算盘宝（负责确信），未公开的家人 X1·X2·X3（剪影）是三根轴的主人
- 问题：**没有答案，点们能自己找到群组吗？**

## 语言

本系列有韩语原版和六种外语版本可以阅读。

- 选择方法：在页面最上方菜单的 🌐 语言选择框，或右下角的 🌐 横幅中选择。所选语言会保存在浏览器中。
- 自动切换：首次进入韩语页面时，若浏览器语言是支持的语言，会转到该语言版本。若直接以译本地址进入，则原样打开。
- 在地址末尾加上 `?lang=en` 这样的参数，即可直接以该语言打开。
- 语言版文件为 `名称.语言代码.html` 的格式。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 核心数字

| 核心数字 | 画面数值 | 复现代码原始值 |
|---|---|---|
| 与隐藏社区的吻合度（ARI）K-means → DBSCAN | **0.649 → 0.996** | 0.649 → 0.996 |
| 孤立森林选出的房子中真正孤立的房子 | **8 / 10** | 8 / 10 |
| PCA 两根轴保留的部分 | **0.932** | 0.932（第一轴 0.745 · 第二轴 0.187） |

其他数值：轮廓系数（k = 2~8）2 0.582 · 3 0.620 · 4 0.592 · 5 0.588 · 6 0.579 · 7 0.500 · 8 0.424 → 最高的 k = 3 · K-means k=3 时弯曲小巷130间被分为67 + 63间 · Ward 树合并399次，剪成三组 ARI 0.644 · DBSCAN（半径 1.1，含自己4间以上）3个群组，灰色11间中含10间孤立的房子 · 高斯混合 3 ARI 0.649，最大概率低于0.9的暧昧的房子9间（全部在弯曲小巷）· 孤立森林200棵树平均切割 孤立房子 5.678 · 社区房子 7.798

## 数据

**Labtown寄宿屋 · 示例数据**400间。并非真实社区，而是 `tools/experiment.py` 以种子11生成的值。没有价格列。

| 列 | 含义 | 范围 | 画面·模型坐标 |
|---|---|---|---|
| x1 | 面积（m²） | 40 ~ 160 | (x1 − 40) / 10 → 0 ~ 12 |
| x2 | 走到车站的时间（分钟）—— EP.07的房间数被X2带来的新列所取代 | 0 ~ 30 | x2 / 3 → 0 ~ 10 |
| x3 | 房龄（建成多少年） | 0 ~ 40 | x3 × 0.3 → 0 ~ 12 |
| （隐藏名牌） | 车站前单间公寓区140 · 江边弯曲小巷130 · 山坡小区120 · 孤立房子10 | | 不提供给模型，仅在最后比较时使用 |

三根轴的单位各不相同，所以所有模型都以“调整过刻度的坐标”来计算距离。弯曲小巷是像新月一样弯曲的带状，因此假设群组为圆形的模型（K-means·Ward·高斯混合）会将其一分为二。

## 部分（第0部分漫画 + 10个，台词42句）

| # | 部分 | 场景 |
|---|---|---|
| 0 | 漫画所示情况 | 四格漫画 → 最后一格里坐标网格生长出来 |
| 1 | 开场：价格标签不见了 | **3D** 灰色点400个 → 染成三群，先看结果 |
| 2 | 没有价格的点 | 价格列空着的账本 + **3D** 示例房子，刻度调整 |
| 3 | 群组数是否合适（K-means） | **3D** 三个中心 + 轮廓系数曲线，弯曲小巷被分开 |
| 4 | 归并成树（层次聚类） | **3D** X2借出上方的轴，地板上长出树，剪断高度 → 群组数 |
| 5 | 按紧密程度归并（DBSCAN） | **3D** 半径球 → 向邻居扩散，灰色的孤立房子 |
| 6 | 概率云（高斯混合） | **3D** 三朵椭圆云，按概率混合的颜色，暧昧的房子 |
| 7 | 独自留下的房子（孤立森林） | **3D** 切割箱子（孤立房子 vs 社区房子），选出的10间 |
| 8 | 社区地图（PCA） | **3D** 第一轴·第二轴 → 压平成平面 + 二维社区地图 |
| 9 | 年表 · 代码 · 结果 | 七个年表 → 结果表，代码行高亮 |
| 10 | 总结与代价 | **3D** 公开隐藏名牌 + 吻合度（ARI）柱状图 |

结尾特效：像素彩纸，结果卡6张，X1·X2·X3依次跳出来打招呼。

## 文件夹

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

重新生成：`python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

没有漫画插图时会显示封面代替。将 Genspark 图片放入 `images/comic/` 后重新运行 `build_page.py` 即会自动使用。

## 出处

- 原创构思：以经典机器学习信息图卡（MindFrame Labs 标注）的无监督学习主题，重新构成 EP.07 监督学习的对应篇。未使用原图的图样、数字或标志。
- K. Pearson, "On Lines and Planes of Closest Fit to Systems of Points in Space", *Philosophical Magazine*, 1901 (PCA)
- J. H. Ward, "Hierarchical Grouping to Optimize an Objective Function", *JASA*, 1963
- J. MacQueen, "Some Methods for Classification and Analysis of Multivariate Observations", *5th Berkeley Symposium*, 1967 (K-means)
- A. P. Dempster, N. M. Laird, D. B. Rubin, "Maximum Likelihood from Incomplete Data via the EM Algorithm", *JRSS B*, 1977
- P. J. Rousseeuw, "Silhouettes: a Graphical Aid to the Interpretation and Validation of Cluster Analysis", *J. Comput. Appl. Math.*, 1987
- M. Ester, H.-P. Kriegel, J. Sander, X. Xu, "A Density-Based Algorithm for Discovering Clusters in Large Spatial Databases with Noise", *KDD*, 1996
- F. T. Liu, K. M. Ting, Z.-H. Zhou, "Isolation Forest", *ICDM*, 2008
- 插图：角色包 [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="ja"></a>

# 助手ハルの3次元実験室 · EP.09 — 値札が消えた下宿

> EP.07の下宿台帳から値札(正解 y)が飛んでしまいました。灰色の点400個だけが残った3次元の座標の部屋で、蛍研究員・アバボットと一緒に**教師なし学習の5つの場面**(まとめると減らす)を見ていきます。[EP.07 教師あり学習](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/)の鏡version です。

- ページ：`index.html` (GitHub Pages、1ファイル) → https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ja.html
- 進行：助手ハル · ショウジョウバエ研究員(疑う担当) · アバボット(確信担当)、未公開の仲間 X1・X2・X3(シルエット)は3つの軸の持ち主
- 問い：**正解がなくても、点たちはひとりでに群れを見つけられるか？**

## 言語

このシリーズは韓国語の原本と、外国語版6つで見られます。

- 選び方：画面上部のメニューの 🌐 言語選択ボックス、または右下の 🌐 バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切り替え：韓国語のページに初めて入ったとき、ブラウザの言語が対応言語ならその言語版へ移ります。翻訳版のアドレスから入った場合はそのまま開きます。
- アドレスの末尾に `?lang=en` のように付けると、その言語ですぐ開きます。
- 言語版のファイルは `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | すぐ見る |
|---|---|---|
| 한국어 | `index.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.html) |
| English | `index.en.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 主要な数字

| 主要な数字 | 画面の値 | 再現コードの元の値 |
|---|---|---|
| 隠れた町との一致度(ARI) K-means → DBSCAN | **0.649 → 0.996** | 0.649 → 0.996 |
| 孤立の森が選んだ家のうち本当の離れの家 | **8 / 10** | 8 / 10 |
| PCA軸2本が残した分 | **0.932** | 0.932 (第1軸 0.745 · 第2軸 0.187) |

その他の値：シルエットスコア(k = 2〜8) 2 0.582 · 3 0.620 · 4 0.592 · 5 0.588 · 6 0.579 · 7 0.500 · 8 0.424 → 最も高いのは k = 3 · K-means k=3では曲がった路地130軒が67 + 63軒に分かれる · ワードの木は399回合流、3つに切ったARI 0.644 · DBSCAN(半径1.1、自分を含む4軒)群れ3つ、灰色11軒のうち離れの家10軒 · ガウス混合3 ARI 0.649、いちばん大きい確率0.9未満が9軒(すべて曲がった路地) · 孤立の森200本の平均切り分け 離れの家 5.678 · 町の家 7.798

## データ

**ラウンドタウンの下宿・サンプルデータ** 400軒。実在の町ではなく、`tools/experiment.py` がシード11で作った値です。値段の列はありません。

| 列 | 意味 | 範囲 | 画面・モデルの座標 |
|---|---|---|---|
| x1 | 面積 (m²) | 40 ~ 160 | (x1 − 40) / 10 → 0 ~ 12 |
| x2 | 駅までの歩く時間 (分) — EP.07の部屋数の代わりに、X2が持ってきた新しい列 | 0 ~ 30 | x2 / 3 → 0 ~ 10 |
| x3 | 築年数 (建ってから何年) | 0 ~ 40 | x3 × 0.3 → 0 ~ 12 |
| (隠れた名札) | 駅前のワンルーム街 140 · 川沿いの曲がった路地 130 · 丘の上の団地 120 · 離れの家 10 | | モデルには渡さず、最後の比較にだけ使用 |

3つの軸は単位が違うので、どのモデルも「目盛りをそろえた座標」で距離を測ります。曲がった路地は三日月のように曲がった帯なので、丸い群れを仮定するモデル(K-means・ワード・ガウス混合)は半分に切ってしまいます。

## パート (0番のまんが + 10個、せりふ42個)

| # | パート | 場面 |
|---|---|---|
| 0 | まんがで見る状況 | まんが4枚 → 最後の1枚で座標の格子が伸びる |
| 1 | 導入：値札が消えました | **3D** 灰色の点400個 → 3つの群れに染まる、結果が先に見える |
| 2 | 値札のない点 | 値段の列が空の台帳 + **3D** の例の家、目盛りをそろえる |
| 3 | 群れはいくつが正しいか (K-means) | **3D** 中心3つ + シルエットの曲線、曲がった路地が割れる |
| 4 | 樹形図 (階層的クラスタリング) | **3D** X2が上の軸を貸し、床から木が伸びる、切る高さ → 群れの数 |
| 5 | 密度でまとめる (DBSCAN) | **3D** 半径の球 → 隣へ広がる、灰色の離れの家 |
| 6 | 確率の雲 (ガウス混合) | **3D** 楕円の雲3つ、確率で混ざった色、あいまいな家 |
| 7 | ひとりぼっちの家 (孤立の森) | **3D** 切り分けの箱(離れの家 vs 町の家)、選んだ10軒 |
| 8 | 町の地図 (PCA) | **3D** 第1軸・第2軸 → 平面に寝かせる + 2Dの町の地図 |
| 9 | 年表 · コード · 結果 | 年表7つ → 結果の表、コード行をハイライト |
| 10 | まとめと代償 | **3D** 隠れた名札の公開 + 一致度(ARI)の棒グラフ |

エンディング：ピクセルの紙吹雪、結果カード6枚、X1・X2・X3が順に飛び跳ねてあいさつ。

## フォルダ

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

作り直し：`python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

まんがの絵がない場合は表紙が代わりに表示されます。Genspark の絵を `images/comic/` に入れて `build_page.py` を再実行すると自動で使われます。

## 出典

- 原案：古典機械学習のインフォグラフィックカード(MindFrame Labs表記)の教師なし学習のテーマを、EP.07の教師あり学習と対になるように組み直しました。原図の絵・数字・ロゴは使っていません。
- K. Pearson, "On Lines and Planes of Closest Fit to Systems of Points in Space", *Philosophical Magazine*, 1901 (PCA)
- J. H. Ward, "Hierarchical Grouping to Optimize an Objective Function", *JASA*, 1963
- J. MacQueen, "Some Methods for Classification and Analysis of Multivariate Observations", *5th Berkeley Symposium*, 1967 (K-means)
- A. P. Dempster, N. M. Laird, D. B. Rubin, "Maximum Likelihood from Incomplete Data via the EM Algorithm", *JRSS B*, 1977
- P. J. Rousseeuw, "Silhouettes: a Graphical Aid to the Interpretation and Validation of Cluster Analysis", *J. Comput. Appl. Math.*, 1987
- M. Ester, H.-P. Kriegel, J. Sander, X. Xu, "A Density-Based Algorithm for Discovering Clusters in Large Spatial Databases with Noise", *KDD*, 1996
- F. T. Liu, K. M. Ting, Z.-H. Zhou, "Isolation Forest", *ICDM*, 2008
- 絵：キャラクターパック [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="uz"></a>

# Yordamchi Haru 3 oʻlchamli laboratoriyasi · EP.09 — Narxlar yozilmagan uy

> EP.07 uy daftaridan narxlar (javob y) yoʻqoldi. Faqat kulrang 400 nuqta qolgan 3 oʻlchamli koordinata xonasida, Meva pashshasi tadqiqotchisi va AbaBot bilan **nazoratsiz oʻrganish beshta sahnasi**ni (guruhlash va soddalashtirish) koʻramiz. [EP.07 nazoratli oʻrganish](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/) ning teskari tomoni.

- Sahifa: `index.html` (GitHub Pages, bitta fayl) → https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.uz.html
- Ishtirokchilar: Yordamchi Haru · Meva pashshasi tadqiqotchisi (shubha) · AbaBot (ishonch), oshkor etilmagan oila aʼzolari X1·X2·X3 (siluet) — uchta oʻqning egalari
- Savol: **Javobsiz, nuqtalar oʻzi guruh topa oladimi?**

## Til

Bu seriya koreyscha asl nusxasi va 6 ta tarjima bilan koʻriladi.

- Tanlash: sahifaning yuqori menyusidagi 🌐 til tanlash katagi yoki oʻng pastdagi 🌐 bannerdan tanlanadi. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik oʻtish: koreyscha sahifaga birinchi kirganda, brauzer tili qoʻllab-quvvatlanadigan boʻlsa, oʻsha tildagi sahifaga oʻtiladi. Tarjima manziliga kirilsa, oʻsha holicha ochiladi.
- Manzil oxiriga `?lang=en` kabi qoʻshilsa, oʻsha tilda darhol ochiladi.
- Tildagi fayl nomi `nom.tilkodi.html` shaklida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Bevosita koʻrish |
|---|---|---|
| 한국어 | `index.html` | [Bevosita koʻrish](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.html) |
| English | `index.en.html` | [Bevosita koʻrish](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [Bevosita koʻrish](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Bevosita koʻrish](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Bevosita koʻrish](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [Bevosita koʻrish](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Bevosita koʻrish](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Asosiy raqamlar

| Asosiy raqamlar | Ekrandagi qiymat | Takror kod asl qiymati |
|---|---|---|
| Yashirin mahalla bilan moslik (ARI) K-means → DBSCAN | **0.649 → 0.996** | 0.649 → 0.996 |
| Izolyatsiya oʻrmoni belgilagan uylardan haqiqiy chekka uy | **8 / 10** | 8 / 10 |
| PCA ikki oʻqning ulushi | **0.932** | 0.932 (birinchi oʻq 0.745 · ikkinchi oʻq 0.187) |

Boshqa qiymatlar: siluet balli (k = 2~8) 2 0.582 · 3 0.620 · 4 0.592 · 5 0.588 · 6 0.579 · 7 0.500 · 8 0.424 → eng yuqori k = 3 · K-means k=3 da egri koʻchadagi 130 ta uy 67 + 63 ga boʻlinadi · Ward daraxti 399-marta birlashtirdi, uchga kesilganda ARI 0.644 · DBSCAN (radius 1.1, oʻzi bilan 4 ta uy) 3 guruh, 11 kulrang uy ichida 10 ta chekka uy · Gauss aralashmasi 3 ARI 0.649, eng katta ehtimoli 0.9 dan kam 9 ta uy (hammasi egri koʻcha) · Izolyatsiya oʻrmoni 200 daraxt oʻrtacha kesish: chekka uy 5.678 · mahalla uyi 7.798

## Maʼlumot

**Labtown uy-joylari · namunaviy maʼlumot** 400 ta uy. Haqiqiy mahalla emas, `tools/experiment.py` ning urugʻ 11 bilan yaratgan qiymatlari. Narx ustuni yoʻq.

| Ustun | Maʼnosi | Qamrov | Ekran va model koordinatalari |
|---|---|---|---|
| x1 | Maydon (m²) | 40 ~ 160 | (x1 − 40) / 10 → 0 ~ 12 |
| x2 | Stansiyagacha yurish vaqti (daqiqa) — EP.07 dagi xona soni oʻrniga X2 olib kelgan yangi ustun | 0 ~ 30 | x2 / 3 → 0 ~ 10 |
| x3 | Yoshi (necha yil oldin qurilgan) | 0 ~ 40 | x3 × 0.3 → 0 ~ 12 |
| (yashirin belgi) | Stansiya oldi yotoqxonalar 140 · daryo boʻyidagi egri koʻcha 130 · tepalikdagi majmua 120 · chekka uy 10 | | Modelga berilmagan, faqat oxirgi solishtirishda ishlatilgan |

Uchta oʻqning birliklari turlicha, shuning uchun barcha modellar masofani «shkalasi tenglashtirilgan koordinata» boʻyicha oʻlchaydi. Egri koʻcha yarim oyga oʻxshash egilgan tasma boʻlgani uchun doiraviy guruhni taxmin qiluvchi modellar (K-means, Ward, Gauss aralashmasi) uni ikkiga boʻladi.

## Qismlar (0-kadr komiks + 10 ta qism, 42 replika)

| # | Qism | Sahna |
|---|---|---|
| 0 | Komiksda vaziyat | Komiks 4 kadr → oxirgi kadrda koordinata panjarasi oʻsadi |
| 1 | Kirish: narxlar yoʻqoldi | **3D** 400 ta kulrang nuqta → uch guruhga boʻyaladi, natija avval |
| 2 | Narxsiz nuqta | Narx ustuni boʻsh daftar + **3D** namuna uy, shkalani tenglashtirish |
| 3 | Necha guruh toʻgʻri (K-means) | **3D** uch markaz + siluet egri chizigʻi, egri koʻcha boʻlinadi |
| 4 | Daraxt boʻyicha guruhlash (ierarxik klasterlash) | **3D** X2 yuqori oʻqni beradi, panjarada daraxt oʻsadi, kesish balandligi → guruh soni |
| 5 | Zichlik boʻyicha guruhlash (DBSCAN) | **3D** radiusli sharlar → qoʻshnilarga tarqalish, kulrang chekka uylar |
| 6 | Ehtimollik buluti (Gauss aralashmasi) | **3D** uchta ellips bulut, ehtimollik aralashgan rang, noaniq uylar |
| 7 | Yolgʻiz qolgan uy (Izolyatsiya oʻrmoni) | **3D** kesish quti (chekka va mahalla uylari), belgilangan 10 uy |
| 8 | Mahalla xaritasi (PCA) | **3D** birinchi va ikkinchi oʻq → tekislikka yotqizish + 2D mahalla xaritasi |
| 9 | Yil jadvali · kod · natijalar | 7 ta yil jadvali → natijalar jadvali, kod qatorlari ajratib koʻrsatiladi |
| 10 | Xulosa va narx | **3D** yashirin belgilarni ochish + moslik (ARI) ustunlari |

Oxirgi voqea: piksel qogʻoz parchalari, 6 ta natija kartasi, X1·X2·X3 navbatma-navbat sakrab salomlashadi.

## Papka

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

Qayta yaratish: `python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

Komiks rasmi boʻlmasa, muqova oʻrnida koʻrinadi. Genspark rasmini `images/comic/` ga joylab `build_page.py` ni qayta ishga tushirsangiz, avtomatik ishlatiladi.

## Manba

- Asl gʻoya: klassik mashinaviy oʻrganish infografika kartasining (MindFrame Labs belgisi) nazoratsiz oʻrganish mavzusi EP.07 nazoratli oʻrganishning juftligi sifatida qayta tuzildi. Asl rasm, raqam va logotip ishlatilmadi.
- K. Pearson, "On Lines and Planes of Closest Fit to Systems of Points in Space", *Philosophical Magazine*, 1901 (PCA)
- J. H. Ward, "Hierarchical Grouping to Optimize an Objective Function", *JASA*, 1963
- J. MacQueen, "Some Methods for Classification and Analysis of Multivariate Observations", *5th Berkeley Symposium*, 1967 (K-means)
- A. P. Dempster, N. M. Laird, D. B. Rubin, "Maximum Likelihood from Incomplete Data via the EM Algorithm", *JRSS B*, 1977
- P. J. Rousseeuw, "Silhouettes: a Graphical Aid to the Interpretation and Validation of Cluster Analysis", *J. Comput. Appl. Math.*, 1987
- M. Ester, H.-P. Kriegel, J. Sander, X. Xu, "A Density-Based Algorithm for Discovering Clusters in Large Spatial Databases with Noise", *KDD*, 1996
- F. T. Liu, K. M. Ting, Z.-H. Zhou, "Isolation Forest", *ICDM*, 2008
- Rasmlar: personaj toʻplami [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="ru"></a>

# Трёхмерная лаборатория помощницы Ха-Ру · EP.09 — Дом без ценников

> В журнале пансиона из EP.07 пропали ценники (ответы y). В трёхмерной координатной комнате остались только 400 серых точек. Вместе с дрозофилой и АбаБотом смотрим **пять сцен обучения без учителя** (группировка и сжатие). Это зеркальная часть [EP.07 обучение с учителем](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/).

- Страница: `index.html` (GitHub Pages, один файл) → https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ru.html
- Участники: помощница Ха-Ру · исследователь-дрозофила (отвечает за сомнения) · АбаБот (отвечает за уверенность); невышедшие пока X1·X2·X3 (силуэты) — хозяева трёх осей
- Вопрос: **Могут ли точки без ответов сами найти группы?**

## Язык

Эту серию можно смотреть на корейском (оригинал) и ещё на шести языках.

- Как выбрать: в верхнем меню выберите язык в поле 🌐 или нажмите баннер 🌐 в правом нижнем углу. Выбор сохраняется в браузере.
- Автопереход: при первом входе на корейскую страницу, если язык браузера поддерживается, открывается версия на этом языке. Если вы открыли ссылку на языковую версию, она откроется как есть.
- Добавьте к адресу `?lang=en` (или другой код), чтобы сразу открыть нужный язык.
- Файлы языковых версий имеют вид `имя.код-языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Ключевые числа

| Ключевые числа | Значение на экране | Исходное значение в коде воспроизведения |
|---|---|---|
| Совпадение со скрытыми районами (ARI) K-means → DBSCAN | **0.649 → 0.996** | 0.649 → 0.996 |
| Среди комнат, отмеченных изолирующим лесом, настоящие отдельные дома | **8 / 10** | 8 / 10 |
| Вклад двух осей PCA | **0.932** | 0.932 (первая ось 0.745 · вторая ось 0.187) |

Прочие значения: балл силуэта (k = 2–8) 2 0.582 · 3 0.620 · 4 0.592 · 5 0.588 · 6 0.579 · 7 0.500 · 8 0.424 → наибольший k = 3 · K-means при k=3 делит изогнутый переулок 130 комнат на 67 + 63 · дерево Варда 399 слияний, при обрезке на трёх ARI 0.644 · DBSCAN (радиус 1.1, 4 комнаты включая себя) 3 группы, среди 11 серых 10 отдельных домов · гауссова смесь 3 ARI 0.649, наибольшая вероятность меньше 0.9 у 9 комнат (все в изогнутом переулке) · изолирующий лес 200 деревьев, среднее число разрезов отдельных домов 5.678 · жилых домов 7.798

## данные

**Пример данных пансиона LabTown** — 400 комнат. Это не реальный район: значения созданы `tools/experiment.py` с seed 11. Столбца цены нет.

| Столбец | Смысл | Объём | Координаты на экране и в модели |
|---|---|---|---|
| x1 | Площадь (м²) | 40 ~ 160 | (x1 − 40) / 10 → 0 ~ 12 |
| x2 | Время пешком до станции (мин) — новый столбец от X2 вместо числа комнат из EP.07 | 0 ~ 30 | x2 / 3 → 0 ~ 10 |
| x3 | Возраст здания (лет) | 0 ~ 40 | x3 × 0.3 → 0 ~ 12 |
| (скрытый ярлык) | Комнаты у станции 140 · изогнутый переулок у реки 130 · жилой комплекс на холме 120 · отдельные дома 10 | | Не подаётся модели, используется только в последнем сравнении |

У трёх осей разные единицы, поэтому все модели измеряют расстояния по «выровненным координатам». Изогнутый переулок похож на изогнутую полосу, поэтому модели, предполагающие круглые группы (K-means, дерево Варда, гауссова смесь), делят его пополам.

## Части (комикс часть 0 + 10 частей, 42 реплики)

| # | Часть | Сцена |
|---|---|---|
| 0 | Ситуация в комиксе | Четыре кадра комикса → в последнем кадре вырастает координатная сетка |
| 1 | Вступление: ценники пропали | **3D** 400 серых точек → окрашиваются в три группы, сначала результат |
| 2 | Точка без ценника | Журнал с пустым столбцом цены + **3D** пример комнаты, выравнивание шкал |
| 3 | Сколько групп? (K-means) | **3D** три центра + кривая силуэта, изогнутый переулок делится |
| 4 | Дерево группировки (иерархическая кластеризация) | **3D** X2 одалживает верхнюю ось, дерево растёт от пола, высота обрезки → число групп |
| 5 | Группировка по плотности (DBSCAN) | **3D** шарики радиуса → соседи присоединяются, серые отдельные дома |
| 6 | Облака вероятности (гауссова смесь) | **3D** три эллиптических облака, цвета смешаны по вероятности, неоднозначные комнаты |
| 7 | Одиночки в изоляции (изолирующий лес) | **3D** коробки разрезов (отдельные дома и жилые дома), 10 отмеченных комнат |
| 8 | Карта района (PCA) | **3D** первая и вторая оси → разворачивание на плоскость + двумерная карта района |
| 9 | Хронология · код · результаты | 7 дат → таблица результатов, подсвечивание строк кода |
| 10 | Итоги и цена | **3D** раскрытие скрытых ярлыков районов + столбцы совпадения (ARI) |

Финальное событие: пиксельное конфетти, 6 карточек результатов, X1·X2·X3 по очереди подпрыгивают и здороваются.

## Папка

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

Пересборка: `python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

Если картинок комикса нет, вместо них показывается обложка. Положите рисунки Genspark в `images/comic/`, и после повторного запуска `build_page.py` они подключатся автоматически.

## Источник

- Исходная идея: тема обучения без учителя из классической инфографики машинного обучения (обозначение MindFrame Labs) переработана как пара к обучению с учителем из EP.07. Оригинальные рисунки, цифры и логотипы не использованы.
- K. Pearson, "On Lines and Planes of Closest Fit to Systems of Points in Space", *Philosophical Magazine*, 1901 (PCA)
- J. H. Ward, "Hierarchical Grouping to Optimize an Objective Function", *JASA*, 1963
- J. MacQueen, "Some Methods for Classification and Analysis of Multivariate Observations", *5th Berkeley Symposium*, 1967 (K-means)
- A. P. Dempster, N. M. Laird, D. B. Rubin, "Maximum Likelihood from Incomplete Data via the EM Algorithm", *JRSS B*, 1977
- P. J. Rousseeuw, "Silhouettes: a Graphical Aid to the Interpretation and Validation of Cluster Analysis", *J. Comput. Appl. Math.*, 1987
- M. Ester, H.-P. Kriegel, J. Sander, X. Xu, "A Density-Based Algorithm for Discovering Clusters in Large Spatial Databases with Noise", *KDD*, 1996
- F. T. Liu, K. M. Ting, Z.-H. Zhou, "Isolation Forest", *ICDM*, 2008
- Картинки: набор персонажей [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="vi"></a>

# Phòng thí nghiệm 3D của trợ lý Haru · Tập 09 — Ngôi nhà trọ mất bảng giá

> Trong bảng ghi chép nhà trọ Tập 07, bảng giá (nhãn y) đã biến mất. Trong phòng tọa độ 3 chiều chỉ còn 400 chấm xám, cùng Ruồi giấm và AbaBot, ta xem **năm cảnh học không giám sát** (gom nhóm và rút gọn). Đây là bản đối xứng của [học có giám sát Tập 07](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/).

- Trang: `index.html` (GitHub Pages, một tệp) → https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.vi.html
- Nhân vật: trợ lý Haru · Nhà nghiên cứu Ruồi giấm (phụ trách nghi ngờ) · AbaBot (phụ trách tự tin), các thành viên chưa công khai X1·X2·X3 (silhouette) là chủ của ba trục
- Câu hỏi: **Không có đáp án, các điểm có tự tìm ra được nhóm không?**

## Ngôn ngữ

Loạt bài này có bản gốc tiếng Hàn và 6 bản ngoại ngữ.

- Cách chọn: chọn trong hộp 🌐 ngôn ngữ ở menu trên cùng hoặc banner 🌐 phía dưới bên phải. Ngôn ngữ đã chọn được ghi nhớ trên trình duyệt.
- Tự chuyển: lần đầu vào trang tiếng Hàn, nếu ngôn ngữ trình duyệt được hỗ trợ thì chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở đúng bản đó.
- Thêm `?lang=en` vào cuối địa chỉ để mở ngay bằng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mãngônngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Con số chính

| Con số chính | Giá trị trên màn hình | Giá trị gốc trong mã tái lập |
|---|---|---|
| Độ trùng với khu phố ẩn (ARI) K-means → DBSCAN | **0.649 → 0.996** | 0.649 → 0.996 |
| Trong các căn Isolation Forest chọn, số căn hẻm hút thật | **8 / 10** | 8 / 10 |
| Phần giữ lại của PCA hai trục | **0.932** | 0.932 (trục đầu 0.745 · trục hai 0.187) |

Các giá trị khác: điểm silhouette (k = 2~8) 2 0.582 · 3 0.620 · 4 0.592 · 5 0.588 · 6 0.579 · 7 0.500 · 8 0.424 → cao nhất k = 3 · K-means với k=3 chia con hẻm cong 130 căn thành 67 + 63 · cây Ward gộp 399 lần, cắt ba nhóm ARI 0.644 · DBSCAN (bán kính 1.1, 4 căn kể cả mình) ba nhóm, 11 căn xám có 10 căn hẻm hút · hỗn hợp Gauss 3 ARI 0.649, 9 căn có xác suất lớn nhất dưới 0.9 (đều ở con hẻm cong) · Isolation Forest 200 cây số nhát cắt trung bình hẻm hút 5.678 · căn khu phố 7.798

## Dữ liệu

**Nhà trọ Labtown · dữ liệu minh họa** 400 căn. Không phải khu phố thật mà là giá trị do `tools/experiment.py` tạo với seed 11. Không có cột giá.

| Cột | Ý nghĩa | Phạm vi | Tọa độ hiển thị·mô hình |
|---|---|---|---|
| x1 | Diện tích (m²) | 40 ~ 160 | (x1 − 40) / 10 → 0 ~ 12 |
| x2 | Thời gian đi bộ tới ga (phút) — cột mới X2 mang đến thay cho số phòng ở Tập 07 | 0 ~ 30 | x2 / 3 → 0 ~ 10 |
| x3 | Năm xây (đã xây được bao nhiêu năm) | 0 ~ 40 | x3 × 0.3 → 0 ~ 12 |
| (nhãn ẩn) | Nhà trọ trước ga 140 · con hẻm cong ven sông 130 · khu nhà trên đồi 120 · hẻm hút 10 | | Không đưa cho mô hình, chỉ dùng ở phần so sánh cuối |

Ba trục có đơn vị khác nhau nên mọi mô hình đo khoảng cách trên 'tọa độ đã căn thang'. Con hẻm cong là dải uốn như trăng khuyết, nên các mô hình giả định nhóm tròn (K-means · Ward · hỗn hợp Gauss) sẽ cắt đôi nó.

## Phần (truyện tranh số 0 + 10 mục, 42 câu thoại)

| # | Phần | Cảnh |
|---|---|---|
| 0 | Tình huống theo truyện tranh | Truyện tranh 4 khung → khung cuối lưới tọa độ mọc lên |
| 1 | Mở đầu: bảng giá đã biến mất | **3D** 400 điểm xám → nhuộm thành ba nhóm, xem kết quả trước |
| 2 | Điểm không có bảng giá | Sổ có cột giá trống + căn ví dụ **3D**, căn thang đo |
| 3 | Bao nhiêu nhóm là đúng (K-means) | **3D** ba tâm + đường silhouette, con hẻm cong bị chia |
| 4 | Cây gộp nhóm (phân cấp) | **3D** X2 mượn trục trên, cây mọc từ đáy, độ cao cắt → số nhóm |
| 5 | Gom theo độ chặt (DBSCAN) | **3D** cầu bán kính → lan sang láng giềng, căn hẻm hút xám |
| 6 | Mây xác suất (hỗn hợp Gauss) | **3D** ba đám mây elip, màu trộn theo xác suất, căn mơ hồ |
| 7 | Điểm lẻ loi (Isolation Forest) | **3D** hộp cắt (hẻm hút vs khu phố), 10 căn được chọn |
| 8 | Bản đồ khu phố (PCA) | **3D** trục đầu·trục hai → trải phẳng + bản đồ khu phố 2D |
| 9 | Dòng thời gian · Mã · Kết quả | 7 mốc thời gian → bảng kết quả, nhấn mạnh dòng mã |
| 10 | Tổng kết và cái giá phải trả | **3D** mở tên khu phố ẩn + thanh độ trùng (ARI) |

Sự kiện kết thúc: giấy màu pixel, 6 thẻ kết quả, X1·X2·X3 lần lượt nhảy lên chào.

## Thư mục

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

Dựng lại: `python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

Khi chưa có hình truyện tranh, ảnh bìa sẽ hiển thị thay. Đặt hình Genspark vào `images/comic/` rồi chạy lại `build_page.py` là tự động dùng.

## Nguồn

- Ý tưởng gốc: lấy chủ đề học không giám sát từ thẻ infographic machine learning cổ điển (ký hiệu MindFrame Labs) và dựng lại như cặp đôi với học có giám sát Tập 07. Không dùng hình, số hay logo gốc.
- K. Pearson, "On Lines and Planes of Closest Fit to Systems of Points in Space", *Philosophical Magazine*, 1901 (PCA)
- J. H. Ward, "Hierarchical Grouping to Optimize an Objective Function", *JASA*, 1963
- J. MacQueen, "Some Methods for Classification and Analysis of Multivariate Observations", *5th Berkeley Symposium*, 1967 (K-means)
- A. P. Dempster, N. M. Laird, D. B. Rubin, "Maximum Likelihood from Incomplete Data via the EM Algorithm", *JRSS B*, 1977
- P. J. Rousseeuw, "Silhouettes: a Graphical Aid to the Interpretation and Validation of Cluster Analysis", *J. Comput. Appl. Math.*, 1987
- M. Ester, H.-P. Kriegel, J. Sander, X. Xu, "A Density-Based Algorithm for Discovering Clusters in Large Spatial Databases with Noise", *KDD*, 1996
- F. T. Liu, K. M. Ting, Z.-H. Zhou, "Isolation Forest", *ICDM*, 2008
- Hình: bộ nhân vật [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="ru"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# Трёхмерная лаборатория помощницы Ха-Ру · EP.09 — Дом без ценников

> В журнале пансиона из EP.07 пропали ценники (ответы y). В трёхмерной координатной комнате остались только 400 серых точек. Вместе с дрозофилой и АбаБотом смотрим **пять сцен обучения без учителя** (группировка и сжатие). Это зеркальная часть [EP.07 обучение с учителем](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/).

- Страница: `index.html` (GitHub Pages, один файл) → https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ru.html
- Участники: помощница Ха-Ру · исследователь-дрозофила (отвечает за сомнения) · АбаБот (отвечает за уверенность); невышедшие пока X1·X2·X3 (силуэты) — хозяева трёх осей
- Вопрос: **Могут ли точки без ответов сами найти группы?**

## Язык

Эту серию можно смотреть на корейском (оригинал) и ещё на шести языках.

- Как выбрать: в верхнем меню выберите язык в поле 🌐 или нажмите баннер 🌐 в правом нижнем углу. Выбор сохраняется в браузере.
- Автопереход: при первом входе на корейскую страницу, если язык браузера поддерживается, открывается версия на этом языке. Если вы открыли ссылку на языковую версию, она откроется как есть.
- Добавьте к адресу `?lang=en` (или другой код), чтобы сразу открыть нужный язык.
- Файлы языковых версий имеют вид `имя.код-языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Ключевые числа

| Ключевые числа | Значение на экране | Исходное значение в коде воспроизведения |
|---|---|---|
| Совпадение со скрытыми районами (ARI) K-means → DBSCAN | **0.649 → 0.996** | 0.649 → 0.996 |
| Среди комнат, отмеченных изолирующим лесом, настоящие отдельные дома | **8 / 10** | 8 / 10 |
| Вклад двух осей PCA | **0.932** | 0.932 (первая ось 0.745 · вторая ось 0.187) |

Прочие значения: балл силуэта (k = 2–8) 2 0.582 · 3 0.620 · 4 0.592 · 5 0.588 · 6 0.579 · 7 0.500 · 8 0.424 → наибольший k = 3 · K-means при k=3 делит изогнутый переулок 130 комнат на 67 + 63 · дерево Варда 399 слияний, при обрезке на трёх ARI 0.644 · DBSCAN (радиус 1.1, 4 комнаты включая себя) 3 группы, среди 11 серых 10 отдельных домов · гауссова смесь 3 ARI 0.649, наибольшая вероятность меньше 0.9 у 9 комнат (все в изогнутом переулке) · изолирующий лес 200 деревьев, среднее число разрезов отдельных домов 5.678 · жилых домов 7.798

## данные

**Пример данных пансиона LabTown** — 400 комнат. Это не реальный район: значения созданы `tools/experiment.py` с seed 11. Столбца цены нет.

| Столбец | Смысл | Объём | Координаты на экране и в модели |
|---|---|---|---|
| x1 | Площадь (м²) | 40 ~ 160 | (x1 − 40) / 10 → 0 ~ 12 |
| x2 | Время пешком до станции (мин) — новый столбец от X2 вместо числа комнат из EP.07 | 0 ~ 30 | x2 / 3 → 0 ~ 10 |
| x3 | Возраст здания (лет) | 0 ~ 40 | x3 × 0.3 → 0 ~ 12 |
| (скрытый ярлык) | Комнаты у станции 140 · изогнутый переулок у реки 130 · жилой комплекс на холме 120 · отдельные дома 10 | | Не подаётся модели, используется только в последнем сравнении |

У трёх осей разные единицы, поэтому все модели измеряют расстояния по «выровненным координатам». Изогнутый переулок похож на изогнутую полосу, поэтому модели, предполагающие круглые группы (K-means, дерево Варда, гауссова смесь), делят его пополам.

## Части (комикс часть 0 + 10 частей, 42 реплики)

| # | Часть | Сцена |
|---|---|---|
| 0 | Ситуация в комиксе | Четыре кадра комикса → в последнем кадре вырастает координатная сетка |
| 1 | Вступление: ценники пропали | **3D** 400 серых точек → окрашиваются в три группы, сначала результат |
| 2 | Точка без ценника | Журнал с пустым столбцом цены + **3D** пример комнаты, выравнивание шкал |
| 3 | Сколько групп? (K-means) | **3D** три центра + кривая силуэта, изогнутый переулок делится |
| 4 | Дерево группировки (иерархическая кластеризация) | **3D** X2 одалживает верхнюю ось, дерево растёт от пола, высота обрезки → число групп |
| 5 | Группировка по плотности (DBSCAN) | **3D** шарики радиуса → соседи присоединяются, серые отдельные дома |
| 6 | Облака вероятности (гауссова смесь) | **3D** три эллиптических облака, цвета смешаны по вероятности, неоднозначные комнаты |
| 7 | Одиночки в изоляции (изолирующий лес) | **3D** коробки разрезов (отдельные дома и жилые дома), 10 отмеченных комнат |
| 8 | Карта района (PCA) | **3D** первая и вторая оси → разворачивание на плоскость + двумерная карта района |
| 9 | Хронология · код · результаты | 7 дат → таблица результатов, подсвечивание строк кода |
| 10 | Итоги и цена | **3D** раскрытие скрытых ярлыков районов + столбцы совпадения (ARI) |

Финальное событие: пиксельное конфетти, 6 карточек результатов, X1·X2·X3 по очереди подпрыгивают и здороваются.

## Папка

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

Пересборка: `python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

Если картинок комикса нет, вместо них показывается обложка. Положите рисунки Genspark в `images/comic/`, и после повторного запуска `build_page.py` они подключатся автоматически.

## Источник

- Исходная идея: тема обучения без учителя из классической инфографики машинного обучения (обозначение MindFrame Labs) переработана как пара к обучению с учителем из EP.07. Оригинальные рисунки, цифры и логотипы не использованы.
- K. Pearson, "On Lines and Planes of Closest Fit to Systems of Points in Space", *Philosophical Magazine*, 1901 (PCA)
- J. H. Ward, "Hierarchical Grouping to Optimize an Objective Function", *JASA*, 1963
- J. MacQueen, "Some Methods for Classification and Analysis of Multivariate Observations", *5th Berkeley Symposium*, 1967 (K-means)
- A. P. Dempster, N. M. Laird, D. B. Rubin, "Maximum Likelihood from Incomplete Data via the EM Algorithm", *JRSS B*, 1977
- P. J. Rousseeuw, "Silhouettes: a Graphical Aid to the Interpretation and Validation of Cluster Analysis", *J. Comput. Appl. Math.*, 1987
- M. Ester, H.-P. Kriegel, J. Sander, X. Xu, "A Density-Based Algorithm for Discovering Clusters in Large Spatial Databases with Noise", *KDD*, 1996
- F. T. Liu, K. M. Ting, Z.-H. Zhou, "Isolation Forest", *ICDM*, 2008
- Картинки: набор персонажей [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="en"></a>

# Assistant Haru's 3D Lab · EP.09 — The Boarding House With No Price Tags

> The price tags (the label y) have vanished from the EP.07 boarding-house ledger. In a 3D coordinate room with only 400 gray dots left, you'll watch **five unsupervised learning scenes** (grouping and shrinking) with the Fruit Fly Researcher and AbaBot. It's the mirror edition of [EP.07 Supervised Learning](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/).

- Page: `index.html` (GitHub Pages, a single file) → https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.en.html
- Cast: Assistant Haru · Fruit Fly Researcher (doubt) · AbaBot (confidence). Unreleased family members X1, X2, X3 (silhouettes) are the owners of the three axes.
- Question: **Without answers, can points find groups on their own?**

## Language

This series is available in the original Korean and six translated editions.

- How to choose: pick from the 🌐 language selector at the top menu or the 🌐 banner at the bottom right. Your choice is remembered by the browser.
- Auto-switch: on your first visit to the Korean page, if your browser language is supported, it moves you to that language edition. Opening a translated address keeps that language.
- Add `?lang=en` (and similar) to the end of the address to open that language directly.
- Language edition files are named `name.langcode.html`.

<!-- i18n:langtable -->
| Language | File name | Open |
|---|---|---|
| 한국어 | `index.html` | [Open](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.html) |
| English | `index.en.html` | [Open](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [Open](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Open](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Open](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [Open](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Open](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Key numbers

| Key numbers | On-screen value | Original value in reproduction code |
|---|---|---|
| Match with hidden neighborhoods (ARI) K-means → DBSCAN | **0.649 → 0.996** | 0.649 → 0.996 |
| Truly isolated houses among those Isolation Forest pointed at | **8 / 10** | 8 / 10 |
| What the two PCA axes keep | **0.932** | 0.932 (first axis 0.745 · second axis 0.187) |

Other values: silhouette score (k = 2–8) 2 0.582 · 3 0.620 · 4 0.592 · 5 0.588 · 6 0.579 · 7 0.500 · 8 0.424 → highest at k = 3 · K-means at k=3 splits the 130 curved-alley houses into 67 + 63 · Ward tree merged 399 times, cut into three ARI 0.644 · DBSCAN (radius 1.1, 4 houses including itself) 3 groups, 10 isolated houses among 11 gray · Gaussian mixture 3 ARI 0.649, 9 houses with top probability below 0.9 (all in the curved alley) · Isolation Forest 200 trees average cuts: isolated 5.678 · neighborhood 7.798

## Data

**Labtown Boarding Houses · sample data**, 400 houses. Not a real town; these values were generated by `tools/experiment.py` with seed 11. There is no price column.

| Column | Meaning | Scope | Screen / model coordinates |
|---|---|---|---|
| x1 | Area (m²) | 40 ~ 160 | (x1 − 40) / 10 → 0 ~ 12 |
| x2 | Walking time to the station (min) — the new column X2 brought instead of room count, in EP.07 | 0 ~ 30 | x2 / 3 → 0 ~ 10 |
| x3 | Age (years since built) | 0 ~ 40 | x3 × 0.3 → 0 ~ 12 |
| (hidden name tag) | Studio town 140 · Curved alley by the river 130 · Hillside complex 120 · Isolated houses 10 | | Not given to the model; used only in the final comparison |

The three axes have different units, so every model measures distance on 'scale-matched coordinates'. The curved alley is a band bent like a crescent moon, so models that assume round groups (K-means, Ward, Gaussian mixture) cut it in half.

## Parts (comic panel 0 + 10 parts, 42 lines)

| # | Part | Scene |
|---|---|---|
| 0 | Situation in comic form | Four comic panels → a coordinate grid grows on the last panel |
| 1 | Intro: the price tags are gone | **3D** 400 gray dots → colored into three groups, the result first |
| 2 | Dots without price tags | Ledger with empty price column + **3D** example house, scale matching |
| 3 | How many groups? (K-means) | **3D** three centers + silhouette curve, curved alley splits |
| 4 | Hierarchical clustering (agglomerative) | **3D** X2 lends the upper axis, the tree grows from the floor, cut height → number of groups |
| 5 | Grouping by density (DBSCAN) | **3D** radius balls → spread to neighbors, gray isolated houses |
| 6 | Probability clouds (Gaussian mixture) | **3D** three elliptical clouds, colors mixed by probability, ambiguous houses |
| 7 | Lonely houses (Isolation Forest) | **3D** cut boxes (isolated vs neighborhood houses), the 10 pointed at |
| 8 | Neighborhood map (PCA) | **3D** first and second axes → laid flat + 2D neighborhood map |
| 9 | Timeline · code · results | Seven timeline entries → results table, code lines highlighted |
| 10 | Summary and trade-offs | **3D** reveal the hidden name tags + match (ARI) bar chart |

Ending event: pixel confetti, six result cards, X1, X2, and X3 pop up in turn to say hello.

## Folder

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

To rebuild: `python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

If the comic art is missing, a cover image is shown instead. Put Genspark art in `images/comic/` and rerun `build_page.py`, and it will be used automatically.

## Sources

- Original idea: the unsupervised learning topics from a classic machine learning infographic card (credited to MindFrame Labs) were rebuilt as a counterpart to EP.07's supervised learning. The original art, numbers, and logos are not used.
- K. Pearson, "On Lines and Planes of Closest Fit to Systems of Points in Space", *Philosophical Magazine*, 1901 (PCA)
- J. H. Ward, "Hierarchical Grouping to Optimize an Objective Function", *JASA*, 1963
- J. MacQueen, "Some Methods for Classification and Analysis of Multivariate Observations", *5th Berkeley Symposium*, 1967 (K-means)
- A. P. Dempster, N. M. Laird, D. B. Rubin, "Maximum Likelihood from Incomplete Data via the EM Algorithm", *JRSS B*, 1977
- P. J. Rousseeuw, "Silhouettes: a Graphical Aid to the Interpretation and Validation of Cluster Analysis", *J. Comput. Appl. Math.*, 1987
- M. Ester, H.-P. Kriegel, J. Sander, X. Xu, "A Density-Based Algorithm for Discovering Clusters in Large Spatial Databases with Noise", *KDD*, 1996
- F. T. Liu, K. M. Ting, Z.-H. Zhou, "Isolation Forest", *ICDM*, 2008
- Art: character pack [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="zh"></a>

# 《小哈鲁的三维实验室》EP.09——没有价格标签的寄宿屋

> EP.07寄宿屋账本上的价格标签（标准答案 y）不见了。在只剩灰色点400个的三维坐标房间里，与果蝇研究员、算盘宝一起观看**无监督学习五个场景**（归并与缩减）。这是 [EP.07 监督学习](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/) 的镜像篇。

- 页面：`index.html`（GitHub Pages，单文件）→ https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.zh.html
- 出演：助手小哈鲁 · 果蝇研究员（负责怀疑）· 算盘宝（负责确信），未公开的家人 X1·X2·X3（剪影）是三根轴的主人
- 问题：**没有答案，点们能自己找到群组吗？**

## 语言

本系列有韩语原版和六种外语版本可以阅读。

- 选择方法：在页面最上方菜单的 🌐 语言选择框，或右下角的 🌐 横幅中选择。所选语言会保存在浏览器中。
- 自动切换：首次进入韩语页面时，若浏览器语言是支持的语言，会转到该语言版本。若直接以译本地址进入，则原样打开。
- 在地址末尾加上 `?lang=en` 这样的参数，即可直接以该语言打开。
- 语言版文件为 `名称.语言代码.html` 的格式。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 核心数字

| 核心数字 | 画面数值 | 复现代码原始值 |
|---|---|---|
| 与隐藏社区的吻合度（ARI）K-means → DBSCAN | **0.649 → 0.996** | 0.649 → 0.996 |
| 孤立森林选出的房子中真正孤立的房子 | **8 / 10** | 8 / 10 |
| PCA 两根轴保留的部分 | **0.932** | 0.932（第一轴 0.745 · 第二轴 0.187） |

其他数值：轮廓系数（k = 2~8）2 0.582 · 3 0.620 · 4 0.592 · 5 0.588 · 6 0.579 · 7 0.500 · 8 0.424 → 最高的 k = 3 · K-means k=3 时弯曲小巷130间被分为67 + 63间 · Ward 树合并399次，剪成三组 ARI 0.644 · DBSCAN（半径 1.1，含自己4间以上）3个群组，灰色11间中含10间孤立的房子 · 高斯混合 3 ARI 0.649，最大概率低于0.9的暧昧的房子9间（全部在弯曲小巷）· 孤立森林200棵树平均切割 孤立房子 5.678 · 社区房子 7.798

## 数据

**Labtown寄宿屋 · 示例数据**400间。并非真实社区，而是 `tools/experiment.py` 以种子11生成的值。没有价格列。

| 列 | 含义 | 范围 | 画面·模型坐标 |
|---|---|---|---|
| x1 | 面积（m²） | 40 ~ 160 | (x1 − 40) / 10 → 0 ~ 12 |
| x2 | 走到车站的时间（分钟）—— EP.07的房间数被X2带来的新列所取代 | 0 ~ 30 | x2 / 3 → 0 ~ 10 |
| x3 | 房龄（建成多少年） | 0 ~ 40 | x3 × 0.3 → 0 ~ 12 |
| （隐藏名牌） | 车站前单间公寓区140 · 江边弯曲小巷130 · 山坡小区120 · 孤立房子10 | | 不提供给模型，仅在最后比较时使用 |

三根轴的单位各不相同，所以所有模型都以“调整过刻度的坐标”来计算距离。弯曲小巷是像新月一样弯曲的带状，因此假设群组为圆形的模型（K-means·Ward·高斯混合）会将其一分为二。

## 部分（第0部分漫画 + 10个，台词42句）

| # | 部分 | 场景 |
|---|---|---|
| 0 | 漫画所示情况 | 四格漫画 → 最后一格里坐标网格生长出来 |
| 1 | 开场：价格标签不见了 | **3D** 灰色点400个 → 染成三群，先看结果 |
| 2 | 没有价格的点 | 价格列空着的账本 + **3D** 示例房子，刻度调整 |
| 3 | 群组数是否合适（K-means） | **3D** 三个中心 + 轮廓系数曲线，弯曲小巷被分开 |
| 4 | 归并成树（层次聚类） | **3D** X2借出上方的轴，地板上长出树，剪断高度 → 群组数 |
| 5 | 按紧密程度归并（DBSCAN） | **3D** 半径球 → 向邻居扩散，灰色的孤立房子 |
| 6 | 概率云（高斯混合） | **3D** 三朵椭圆云，按概率混合的颜色，暧昧的房子 |
| 7 | 独自留下的房子（孤立森林） | **3D** 切割箱子（孤立房子 vs 社区房子），选出的10间 |
| 8 | 社区地图（PCA） | **3D** 第一轴·第二轴 → 压平成平面 + 二维社区地图 |
| 9 | 年表 · 代码 · 结果 | 七个年表 → 结果表，代码行高亮 |
| 10 | 总结与代价 | **3D** 公开隐藏名牌 + 吻合度（ARI）柱状图 |

结尾特效：像素彩纸，结果卡6张，X1·X2·X3依次跳出来打招呼。

## 文件夹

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

重新生成：`python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

没有漫画插图时会显示封面代替。将 Genspark 图片放入 `images/comic/` 后重新运行 `build_page.py` 即会自动使用。

## 出处

- 原创构思：以经典机器学习信息图卡（MindFrame Labs 标注）的无监督学习主题，重新构成 EP.07 监督学习的对应篇。未使用原图的图样、数字或标志。
- K. Pearson, "On Lines and Planes of Closest Fit to Systems of Points in Space", *Philosophical Magazine*, 1901 (PCA)
- J. H. Ward, "Hierarchical Grouping to Optimize an Objective Function", *JASA*, 1963
- J. MacQueen, "Some Methods for Classification and Analysis of Multivariate Observations", *5th Berkeley Symposium*, 1967 (K-means)
- A. P. Dempster, N. M. Laird, D. B. Rubin, "Maximum Likelihood from Incomplete Data via the EM Algorithm", *JRSS B*, 1977
- P. J. Rousseeuw, "Silhouettes: a Graphical Aid to the Interpretation and Validation of Cluster Analysis", *J. Comput. Appl. Math.*, 1987
- M. Ester, H.-P. Kriegel, J. Sander, X. Xu, "A Density-Based Algorithm for Discovering Clusters in Large Spatial Databases with Noise", *KDD*, 1996
- F. T. Liu, K. M. Ting, Z.-H. Zhou, "Isolation Forest", *ICDM*, 2008
- 插图：角色包 [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="ja"></a>

# 助手ハルの3次元実験室 · EP.09 — 値札が消えた下宿

> EP.07の下宿台帳から値札(正解 y)が飛んでしまいました。灰色の点400個だけが残った3次元の座標の部屋で、蛍研究員・アバボットと一緒に**教師なし学習の5つの場面**(まとめると減らす)を見ていきます。[EP.07 教師あり学習](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/)の鏡version です。

- ページ：`index.html` (GitHub Pages、1ファイル) → https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ja.html
- 進行：助手ハル · ショウジョウバエ研究員(疑う担当) · アバボット(確信担当)、未公開の仲間 X1・X2・X3(シルエット)は3つの軸の持ち主
- 問い：**正解がなくても、点たちはひとりでに群れを見つけられるか？**

## 言語

このシリーズは韓国語の原本と、外国語版6つで見られます。

- 選び方：画面上部のメニューの 🌐 言語選択ボックス、または右下の 🌐 バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切り替え：韓国語のページに初めて入ったとき、ブラウザの言語が対応言語ならその言語版へ移ります。翻訳版のアドレスから入った場合はそのまま開きます。
- アドレスの末尾に `?lang=en` のように付けると、その言語ですぐ開きます。
- 言語版のファイルは `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | すぐ見る |
|---|---|---|
| 한국어 | `index.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.html) |
| English | `index.en.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 主要な数字

| 主要な数字 | 画面の値 | 再現コードの元の値 |
|---|---|---|
| 隠れた町との一致度(ARI) K-means → DBSCAN | **0.649 → 0.996** | 0.649 → 0.996 |
| 孤立の森が選んだ家のうち本当の離れの家 | **8 / 10** | 8 / 10 |
| PCA軸2本が残した分 | **0.932** | 0.932 (第1軸 0.745 · 第2軸 0.187) |

その他の値：シルエットスコア(k = 2〜8) 2 0.582 · 3 0.620 · 4 0.592 · 5 0.588 · 6 0.579 · 7 0.500 · 8 0.424 → 最も高いのは k = 3 · K-means k=3では曲がった路地130軒が67 + 63軒に分かれる · ワードの木は399回合流、3つに切ったARI 0.644 · DBSCAN(半径1.1、自分を含む4軒)群れ3つ、灰色11軒のうち離れの家10軒 · ガウス混合3 ARI 0.649、いちばん大きい確率0.9未満が9軒(すべて曲がった路地) · 孤立の森200本の平均切り分け 離れの家 5.678 · 町の家 7.798

## データ

**ラウンドタウンの下宿・サンプルデータ** 400軒。実在の町ではなく、`tools/experiment.py` がシード11で作った値です。値段の列はありません。

| 列 | 意味 | 範囲 | 画面・モデルの座標 |
|---|---|---|---|
| x1 | 面積 (m²) | 40 ~ 160 | (x1 − 40) / 10 → 0 ~ 12 |
| x2 | 駅までの歩く時間 (分) — EP.07の部屋数の代わりに、X2が持ってきた新しい列 | 0 ~ 30 | x2 / 3 → 0 ~ 10 |
| x3 | 築年数 (建ってから何年) | 0 ~ 40 | x3 × 0.3 → 0 ~ 12 |
| (隠れた名札) | 駅前のワンルーム街 140 · 川沿いの曲がった路地 130 · 丘の上の団地 120 · 離れの家 10 | | モデルには渡さず、最後の比較にだけ使用 |

3つの軸は単位が違うので、どのモデルも「目盛りをそろえた座標」で距離を測ります。曲がった路地は三日月のように曲がった帯なので、丸い群れを仮定するモデル(K-means・ワード・ガウス混合)は半分に切ってしまいます。

## パート (0番のまんが + 10個、せりふ42個)

| # | パート | 場面 |
|---|---|---|
| 0 | まんがで見る状況 | まんが4枚 → 最後の1枚で座標の格子が伸びる |
| 1 | 導入：値札が消えました | **3D** 灰色の点400個 → 3つの群れに染まる、結果が先に見える |
| 2 | 値札のない点 | 値段の列が空の台帳 + **3D** の例の家、目盛りをそろえる |
| 3 | 群れはいくつが正しいか (K-means) | **3D** 中心3つ + シルエットの曲線、曲がった路地が割れる |
| 4 | 樹形図 (階層的クラスタリング) | **3D** X2が上の軸を貸し、床から木が伸びる、切る高さ → 群れの数 |
| 5 | 密度でまとめる (DBSCAN) | **3D** 半径の球 → 隣へ広がる、灰色の離れの家 |
| 6 | 確率の雲 (ガウス混合) | **3D** 楕円の雲3つ、確率で混ざった色、あいまいな家 |
| 7 | ひとりぼっちの家 (孤立の森) | **3D** 切り分けの箱(離れの家 vs 町の家)、選んだ10軒 |
| 8 | 町の地図 (PCA) | **3D** 第1軸・第2軸 → 平面に寝かせる + 2Dの町の地図 |
| 9 | 年表 · コード · 結果 | 年表7つ → 結果の表、コード行をハイライト |
| 10 | まとめと代償 | **3D** 隠れた名札の公開 + 一致度(ARI)の棒グラフ |

エンディング：ピクセルの紙吹雪、結果カード6枚、X1・X2・X3が順に飛び跳ねてあいさつ。

## フォルダ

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

作り直し：`python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

まんがの絵がない場合は表紙が代わりに表示されます。Genspark の絵を `images/comic/` に入れて `build_page.py` を再実行すると自動で使われます。

## 出典

- 原案：古典機械学習のインフォグラフィックカード(MindFrame Labs表記)の教師なし学習のテーマを、EP.07の教師あり学習と対になるように組み直しました。原図の絵・数字・ロゴは使っていません。
- K. Pearson, "On Lines and Planes of Closest Fit to Systems of Points in Space", *Philosophical Magazine*, 1901 (PCA)
- J. H. Ward, "Hierarchical Grouping to Optimize an Objective Function", *JASA*, 1963
- J. MacQueen, "Some Methods for Classification and Analysis of Multivariate Observations", *5th Berkeley Symposium*, 1967 (K-means)
- A. P. Dempster, N. M. Laird, D. B. Rubin, "Maximum Likelihood from Incomplete Data via the EM Algorithm", *JRSS B*, 1977
- P. J. Rousseeuw, "Silhouettes: a Graphical Aid to the Interpretation and Validation of Cluster Analysis", *J. Comput. Appl. Math.*, 1987
- M. Ester, H.-P. Kriegel, J. Sander, X. Xu, "A Density-Based Algorithm for Discovering Clusters in Large Spatial Databases with Noise", *KDD*, 1996
- F. T. Liu, K. M. Ting, Z.-H. Zhou, "Isolation Forest", *ICDM*, 2008
- 絵：キャラクターパック [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="uz"></a>

# Yordamchi Haru 3 oʻlchamli laboratoriyasi · EP.09 — Narxlar yozilmagan uy

> EP.07 uy daftaridan narxlar (javob y) yoʻqoldi. Faqat kulrang 400 nuqta qolgan 3 oʻlchamli koordinata xonasida, Meva pashshasi tadqiqotchisi va AbaBot bilan **nazoratsiz oʻrganish beshta sahnasi**ni (guruhlash va soddalashtirish) koʻramiz. [EP.07 nazoratli oʻrganish](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/) ning teskari tomoni.

- Sahifa: `index.html` (GitHub Pages, bitta fayl) → https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.uz.html
- Ishtirokchilar: Yordamchi Haru · Meva pashshasi tadqiqotchisi (shubha) · AbaBot (ishonch), oshkor etilmagan oila aʼzolari X1·X2·X3 (siluet) — uchta oʻqning egalari
- Savol: **Javobsiz, nuqtalar oʻzi guruh topa oladimi?**

## Til

Bu seriya koreyscha asl nusxasi va 6 ta tarjima bilan koʻriladi.

- Tanlash: sahifaning yuqori menyusidagi 🌐 til tanlash katagi yoki oʻng pastdagi 🌐 bannerdan tanlanadi. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik oʻtish: koreyscha sahifaga birinchi kirganda, brauzer tili qoʻllab-quvvatlanadigan boʻlsa, oʻsha tildagi sahifaga oʻtiladi. Tarjima manziliga kirilsa, oʻsha holicha ochiladi.
- Manzil oxiriga `?lang=en` kabi qoʻshilsa, oʻsha tilda darhol ochiladi.
- Tildagi fayl nomi `nom.tilkodi.html` shaklida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Bevosita koʻrish |
|---|---|---|
| 한국어 | `index.html` | [Bevosita koʻrish](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.html) |
| English | `index.en.html` | [Bevosita koʻrish](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [Bevosita koʻrish](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Bevosita koʻrish](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Bevosita koʻrish](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [Bevosita koʻrish](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Bevosita koʻrish](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Asosiy raqamlar

| Asosiy raqamlar | Ekrandagi qiymat | Takror kod asl qiymati |
|---|---|---|
| Yashirin mahalla bilan moslik (ARI) K-means → DBSCAN | **0.649 → 0.996** | 0.649 → 0.996 |
| Izolyatsiya oʻrmoni belgilagan uylardan haqiqiy chekka uy | **8 / 10** | 8 / 10 |
| PCA ikki oʻqning ulushi | **0.932** | 0.932 (birinchi oʻq 0.745 · ikkinchi oʻq 0.187) |

Boshqa qiymatlar: siluet balli (k = 2~8) 2 0.582 · 3 0.620 · 4 0.592 · 5 0.588 · 6 0.579 · 7 0.500 · 8 0.424 → eng yuqori k = 3 · K-means k=3 da egri koʻchadagi 130 ta uy 67 + 63 ga boʻlinadi · Ward daraxti 399-marta birlashtirdi, uchga kesilganda ARI 0.644 · DBSCAN (radius 1.1, oʻzi bilan 4 ta uy) 3 guruh, 11 kulrang uy ichida 10 ta chekka uy · Gauss aralashmasi 3 ARI 0.649, eng katta ehtimoli 0.9 dan kam 9 ta uy (hammasi egri koʻcha) · Izolyatsiya oʻrmoni 200 daraxt oʻrtacha kesish: chekka uy 5.678 · mahalla uyi 7.798

## Maʼlumot

**Labtown uy-joylari · namunaviy maʼlumot** 400 ta uy. Haqiqiy mahalla emas, `tools/experiment.py` ning urugʻ 11 bilan yaratgan qiymatlari. Narx ustuni yoʻq.

| Ustun | Maʼnosi | Qamrov | Ekran va model koordinatalari |
|---|---|---|---|
| x1 | Maydon (m²) | 40 ~ 160 | (x1 − 40) / 10 → 0 ~ 12 |
| x2 | Stansiyagacha yurish vaqti (daqiqa) — EP.07 dagi xona soni oʻrniga X2 olib kelgan yangi ustun | 0 ~ 30 | x2 / 3 → 0 ~ 10 |
| x3 | Yoshi (necha yil oldin qurilgan) | 0 ~ 40 | x3 × 0.3 → 0 ~ 12 |
| (yashirin belgi) | Stansiya oldi yotoqxonalar 140 · daryo boʻyidagi egri koʻcha 130 · tepalikdagi majmua 120 · chekka uy 10 | | Modelga berilmagan, faqat oxirgi solishtirishda ishlatilgan |

Uchta oʻqning birliklari turlicha, shuning uchun barcha modellar masofani «shkalasi tenglashtirilgan koordinata» boʻyicha oʻlchaydi. Egri koʻcha yarim oyga oʻxshash egilgan tasma boʻlgani uchun doiraviy guruhni taxmin qiluvchi modellar (K-means, Ward, Gauss aralashmasi) uni ikkiga boʻladi.

## Qismlar (0-kadr komiks + 10 ta qism, 42 replika)

| # | Qism | Sahna |
|---|---|---|
| 0 | Komiksda vaziyat | Komiks 4 kadr → oxirgi kadrda koordinata panjarasi oʻsadi |
| 1 | Kirish: narxlar yoʻqoldi | **3D** 400 ta kulrang nuqta → uch guruhga boʻyaladi, natija avval |
| 2 | Narxsiz nuqta | Narx ustuni boʻsh daftar + **3D** namuna uy, shkalani tenglashtirish |
| 3 | Necha guruh toʻgʻri (K-means) | **3D** uch markaz + siluet egri chizigʻi, egri koʻcha boʻlinadi |
| 4 | Daraxt boʻyicha guruhlash (ierarxik klasterlash) | **3D** X2 yuqori oʻqni beradi, panjarada daraxt oʻsadi, kesish balandligi → guruh soni |
| 5 | Zichlik boʻyicha guruhlash (DBSCAN) | **3D** radiusli sharlar → qoʻshnilarga tarqalish, kulrang chekka uylar |
| 6 | Ehtimollik buluti (Gauss aralashmasi) | **3D** uchta ellips bulut, ehtimollik aralashgan rang, noaniq uylar |
| 7 | Yolgʻiz qolgan uy (Izolyatsiya oʻrmoni) | **3D** kesish quti (chekka va mahalla uylari), belgilangan 10 uy |
| 8 | Mahalla xaritasi (PCA) | **3D** birinchi va ikkinchi oʻq → tekislikka yotqizish + 2D mahalla xaritasi |
| 9 | Yil jadvali · kod · natijalar | 7 ta yil jadvali → natijalar jadvali, kod qatorlari ajratib koʻrsatiladi |
| 10 | Xulosa va narx | **3D** yashirin belgilarni ochish + moslik (ARI) ustunlari |

Oxirgi voqea: piksel qogʻoz parchalari, 6 ta natija kartasi, X1·X2·X3 navbatma-navbat sakrab salomlashadi.

## Papka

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

Qayta yaratish: `python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

Komiks rasmi boʻlmasa, muqova oʻrnida koʻrinadi. Genspark rasmini `images/comic/` ga joylab `build_page.py` ni qayta ishga tushirsangiz, avtomatik ishlatiladi.

## Manba

- Asl gʻoya: klassik mashinaviy oʻrganish infografika kartasining (MindFrame Labs belgisi) nazoratsiz oʻrganish mavzusi EP.07 nazoratli oʻrganishning juftligi sifatida qayta tuzildi. Asl rasm, raqam va logotip ishlatilmadi.
- K. Pearson, "On Lines and Planes of Closest Fit to Systems of Points in Space", *Philosophical Magazine*, 1901 (PCA)
- J. H. Ward, "Hierarchical Grouping to Optimize an Objective Function", *JASA*, 1963
- J. MacQueen, "Some Methods for Classification and Analysis of Multivariate Observations", *5th Berkeley Symposium*, 1967 (K-means)
- A. P. Dempster, N. M. Laird, D. B. Rubin, "Maximum Likelihood from Incomplete Data via the EM Algorithm", *JRSS B*, 1977
- P. J. Rousseeuw, "Silhouettes: a Graphical Aid to the Interpretation and Validation of Cluster Analysis", *J. Comput. Appl. Math.*, 1987
- M. Ester, H.-P. Kriegel, J. Sander, X. Xu, "A Density-Based Algorithm for Discovering Clusters in Large Spatial Databases with Noise", *KDD*, 1996
- F. T. Liu, K. M. Ting, Z.-H. Zhou, "Isolation Forest", *ICDM*, 2008
- Rasmlar: personaj toʻplami [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="ru"></a>

# Трёхмерная лаборатория помощницы Ха-Ру · EP.09 — Дом без ценников

> В журнале пансиона из EP.07 пропали ценники (ответы y). В трёхмерной координатной комнате остались только 400 серых точек. Вместе с дрозофилой и АбаБотом смотрим **пять сцен обучения без учителя** (группировка и сжатие). Это зеркальная часть [EP.07 обучение с учителем](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/).

- Страница: `index.html` (GitHub Pages, один файл) → https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ru.html
- Участники: помощница Ха-Ру · исследователь-дрозофила (отвечает за сомнения) · АбаБот (отвечает за уверенность); невышедшие пока X1·X2·X3 (силуэты) — хозяева трёх осей
- Вопрос: **Могут ли точки без ответов сами найти группы?**

## Язык

Эту серию можно смотреть на корейском (оригинал) и ещё на шести языках.

- Как выбрать: в верхнем меню выберите язык в поле 🌐 или нажмите баннер 🌐 в правом нижнем углу. Выбор сохраняется в браузере.
- Автопереход: при первом входе на корейскую страницу, если язык браузера поддерживается, открывается версия на этом языке. Если вы открыли ссылку на языковую версию, она откроется как есть.
- Добавьте к адресу `?lang=en` (или другой код), чтобы сразу открыть нужный язык.
- Файлы языковых версий имеют вид `имя.код-языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Ключевые числа

| Ключевые числа | Значение на экране | Исходное значение в коде воспроизведения |
|---|---|---|
| Совпадение со скрытыми районами (ARI) K-means → DBSCAN | **0.649 → 0.996** | 0.649 → 0.996 |
| Среди комнат, отмеченных изолирующим лесом, настоящие отдельные дома | **8 / 10** | 8 / 10 |
| Вклад двух осей PCA | **0.932** | 0.932 (первая ось 0.745 · вторая ось 0.187) |

Прочие значения: балл силуэта (k = 2–8) 2 0.582 · 3 0.620 · 4 0.592 · 5 0.588 · 6 0.579 · 7 0.500 · 8 0.424 → наибольший k = 3 · K-means при k=3 делит изогнутый переулок 130 комнат на 67 + 63 · дерево Варда 399 слияний, при обрезке на трёх ARI 0.644 · DBSCAN (радиус 1.1, 4 комнаты включая себя) 3 группы, среди 11 серых 10 отдельных домов · гауссова смесь 3 ARI 0.649, наибольшая вероятность меньше 0.9 у 9 комнат (все в изогнутом переулке) · изолирующий лес 200 деревьев, среднее число разрезов отдельных домов 5.678 · жилых домов 7.798

## данные

**Пример данных пансиона LabTown** — 400 комнат. Это не реальный район: значения созданы `tools/experiment.py` с seed 11. Столбца цены нет.

| Столбец | Смысл | Объём | Координаты на экране и в модели |
|---|---|---|---|
| x1 | Площадь (м²) | 40 ~ 160 | (x1 − 40) / 10 → 0 ~ 12 |
| x2 | Время пешком до станции (мин) — новый столбец от X2 вместо числа комнат из EP.07 | 0 ~ 30 | x2 / 3 → 0 ~ 10 |
| x3 | Возраст здания (лет) | 0 ~ 40 | x3 × 0.3 → 0 ~ 12 |
| (скрытый ярлык) | Комнаты у станции 140 · изогнутый переулок у реки 130 · жилой комплекс на холме 120 · отдельные дома 10 | | Не подаётся модели, используется только в последнем сравнении |

У трёх осей разные единицы, поэтому все модели измеряют расстояния по «выровненным координатам». Изогнутый переулок похож на изогнутую полосу, поэтому модели, предполагающие круглые группы (K-means, дерево Варда, гауссова смесь), делят его пополам.

## Части (комикс часть 0 + 10 частей, 42 реплики)

| # | Часть | Сцена |
|---|---|---|
| 0 | Ситуация в комиксе | Четыре кадра комикса → в последнем кадре вырастает координатная сетка |
| 1 | Вступление: ценники пропали | **3D** 400 серых точек → окрашиваются в три группы, сначала результат |
| 2 | Точка без ценника | Журнал с пустым столбцом цены + **3D** пример комнаты, выравнивание шкал |
| 3 | Сколько групп? (K-means) | **3D** три центра + кривая силуэта, изогнутый переулок делится |
| 4 | Дерево группировки (иерархическая кластеризация) | **3D** X2 одалживает верхнюю ось, дерево растёт от пола, высота обрезки → число групп |
| 5 | Группировка по плотности (DBSCAN) | **3D** шарики радиуса → соседи присоединяются, серые отдельные дома |
| 6 | Облака вероятности (гауссова смесь) | **3D** три эллиптических облака, цвета смешаны по вероятности, неоднозначные комнаты |
| 7 | Одиночки в изоляции (изолирующий лес) | **3D** коробки разрезов (отдельные дома и жилые дома), 10 отмеченных комнат |
| 8 | Карта района (PCA) | **3D** первая и вторая оси → разворачивание на плоскость + двумерная карта района |
| 9 | Хронология · код · результаты | 7 дат → таблица результатов, подсвечивание строк кода |
| 10 | Итоги и цена | **3D** раскрытие скрытых ярлыков районов + столбцы совпадения (ARI) |

Финальное событие: пиксельное конфетти, 6 карточек результатов, X1·X2·X3 по очереди подпрыгивают и здороваются.

## Папка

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

Пересборка: `python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

Если картинок комикса нет, вместо них показывается обложка. Положите рисунки Genspark в `images/comic/`, и после повторного запуска `build_page.py` они подключатся автоматически.

## Источник

- Исходная идея: тема обучения без учителя из классической инфографики машинного обучения (обозначение MindFrame Labs) переработана как пара к обучению с учителем из EP.07. Оригинальные рисунки, цифры и логотипы не использованы.
- K. Pearson, "On Lines and Planes of Closest Fit to Systems of Points in Space", *Philosophical Magazine*, 1901 (PCA)
- J. H. Ward, "Hierarchical Grouping to Optimize an Objective Function", *JASA*, 1963
- J. MacQueen, "Some Methods for Classification and Analysis of Multivariate Observations", *5th Berkeley Symposium*, 1967 (K-means)
- A. P. Dempster, N. M. Laird, D. B. Rubin, "Maximum Likelihood from Incomplete Data via the EM Algorithm", *JRSS B*, 1977
- P. J. Rousseeuw, "Silhouettes: a Graphical Aid to the Interpretation and Validation of Cluster Analysis", *J. Comput. Appl. Math.*, 1987
- M. Ester, H.-P. Kriegel, J. Sander, X. Xu, "A Density-Based Algorithm for Discovering Clusters in Large Spatial Databases with Noise", *KDD*, 1996
- F. T. Liu, K. M. Ting, Z.-H. Zhou, "Isolation Forest", *ICDM*, 2008
- Картинки: набор персонажей [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="vi"></a>

# Phòng thí nghiệm 3D của trợ lý Haru · Tập 09 — Ngôi nhà trọ mất bảng giá

> Trong bảng ghi chép nhà trọ Tập 07, bảng giá (nhãn y) đã biến mất. Trong phòng tọa độ 3 chiều chỉ còn 400 chấm xám, cùng Ruồi giấm và AbaBot, ta xem **năm cảnh học không giám sát** (gom nhóm và rút gọn). Đây là bản đối xứng của [học có giám sát Tập 07](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/).

- Trang: `index.html` (GitHub Pages, một tệp) → https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.vi.html
- Nhân vật: trợ lý Haru · Nhà nghiên cứu Ruồi giấm (phụ trách nghi ngờ) · AbaBot (phụ trách tự tin), các thành viên chưa công khai X1·X2·X3 (silhouette) là chủ của ba trục
- Câu hỏi: **Không có đáp án, các điểm có tự tìm ra được nhóm không?**

## Ngôn ngữ

Loạt bài này có bản gốc tiếng Hàn và 6 bản ngoại ngữ.

- Cách chọn: chọn trong hộp 🌐 ngôn ngữ ở menu trên cùng hoặc banner 🌐 phía dưới bên phải. Ngôn ngữ đã chọn được ghi nhớ trên trình duyệt.
- Tự chuyển: lần đầu vào trang tiếng Hàn, nếu ngôn ngữ trình duyệt được hỗ trợ thì chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở đúng bản đó.
- Thêm `?lang=en` vào cuối địa chỉ để mở ngay bằng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mãngônngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Con số chính

| Con số chính | Giá trị trên màn hình | Giá trị gốc trong mã tái lập |
|---|---|---|
| Độ trùng với khu phố ẩn (ARI) K-means → DBSCAN | **0.649 → 0.996** | 0.649 → 0.996 |
| Trong các căn Isolation Forest chọn, số căn hẻm hút thật | **8 / 10** | 8 / 10 |
| Phần giữ lại của PCA hai trục | **0.932** | 0.932 (trục đầu 0.745 · trục hai 0.187) |

Các giá trị khác: điểm silhouette (k = 2~8) 2 0.582 · 3 0.620 · 4 0.592 · 5 0.588 · 6 0.579 · 7 0.500 · 8 0.424 → cao nhất k = 3 · K-means với k=3 chia con hẻm cong 130 căn thành 67 + 63 · cây Ward gộp 399 lần, cắt ba nhóm ARI 0.644 · DBSCAN (bán kính 1.1, 4 căn kể cả mình) ba nhóm, 11 căn xám có 10 căn hẻm hút · hỗn hợp Gauss 3 ARI 0.649, 9 căn có xác suất lớn nhất dưới 0.9 (đều ở con hẻm cong) · Isolation Forest 200 cây số nhát cắt trung bình hẻm hút 5.678 · căn khu phố 7.798

## Dữ liệu

**Nhà trọ Labtown · dữ liệu minh họa** 400 căn. Không phải khu phố thật mà là giá trị do `tools/experiment.py` tạo với seed 11. Không có cột giá.

| Cột | Ý nghĩa | Phạm vi | Tọa độ hiển thị·mô hình |
|---|---|---|---|
| x1 | Diện tích (m²) | 40 ~ 160 | (x1 − 40) / 10 → 0 ~ 12 |
| x2 | Thời gian đi bộ tới ga (phút) — cột mới X2 mang đến thay cho số phòng ở Tập 07 | 0 ~ 30 | x2 / 3 → 0 ~ 10 |
| x3 | Năm xây (đã xây được bao nhiêu năm) | 0 ~ 40 | x3 × 0.3 → 0 ~ 12 |
| (nhãn ẩn) | Nhà trọ trước ga 140 · con hẻm cong ven sông 130 · khu nhà trên đồi 120 · hẻm hút 10 | | Không đưa cho mô hình, chỉ dùng ở phần so sánh cuối |

Ba trục có đơn vị khác nhau nên mọi mô hình đo khoảng cách trên 'tọa độ đã căn thang'. Con hẻm cong là dải uốn như trăng khuyết, nên các mô hình giả định nhóm tròn (K-means · Ward · hỗn hợp Gauss) sẽ cắt đôi nó.

## Phần (truyện tranh số 0 + 10 mục, 42 câu thoại)

| # | Phần | Cảnh |
|---|---|---|
| 0 | Tình huống theo truyện tranh | Truyện tranh 4 khung → khung cuối lưới tọa độ mọc lên |
| 1 | Mở đầu: bảng giá đã biến mất | **3D** 400 điểm xám → nhuộm thành ba nhóm, xem kết quả trước |
| 2 | Điểm không có bảng giá | Sổ có cột giá trống + căn ví dụ **3D**, căn thang đo |
| 3 | Bao nhiêu nhóm là đúng (K-means) | **3D** ba tâm + đường silhouette, con hẻm cong bị chia |
| 4 | Cây gộp nhóm (phân cấp) | **3D** X2 mượn trục trên, cây mọc từ đáy, độ cao cắt → số nhóm |
| 5 | Gom theo độ chặt (DBSCAN) | **3D** cầu bán kính → lan sang láng giềng, căn hẻm hút xám |
| 6 | Mây xác suất (hỗn hợp Gauss) | **3D** ba đám mây elip, màu trộn theo xác suất, căn mơ hồ |
| 7 | Điểm lẻ loi (Isolation Forest) | **3D** hộp cắt (hẻm hút vs khu phố), 10 căn được chọn |
| 8 | Bản đồ khu phố (PCA) | **3D** trục đầu·trục hai → trải phẳng + bản đồ khu phố 2D |
| 9 | Dòng thời gian · Mã · Kết quả | 7 mốc thời gian → bảng kết quả, nhấn mạnh dòng mã |
| 10 | Tổng kết và cái giá phải trả | **3D** mở tên khu phố ẩn + thanh độ trùng (ARI) |

Sự kiện kết thúc: giấy màu pixel, 6 thẻ kết quả, X1·X2·X3 lần lượt nhảy lên chào.

## Thư mục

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

Dựng lại: `python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

Khi chưa có hình truyện tranh, ảnh bìa sẽ hiển thị thay. Đặt hình Genspark vào `images/comic/` rồi chạy lại `build_page.py` là tự động dùng.

## Nguồn

- Ý tưởng gốc: lấy chủ đề học không giám sát từ thẻ infographic machine learning cổ điển (ký hiệu MindFrame Labs) và dựng lại như cặp đôi với học có giám sát Tập 07. Không dùng hình, số hay logo gốc.
- K. Pearson, "On Lines and Planes of Closest Fit to Systems of Points in Space", *Philosophical Magazine*, 1901 (PCA)
- J. H. Ward, "Hierarchical Grouping to Optimize an Objective Function", *JASA*, 1963
- J. MacQueen, "Some Methods for Classification and Analysis of Multivariate Observations", *5th Berkeley Symposium*, 1967 (K-means)
- A. P. Dempster, N. M. Laird, D. B. Rubin, "Maximum Likelihood from Incomplete Data via the EM Algorithm", *JRSS B*, 1977
- P. J. Rousseeuw, "Silhouettes: a Graphical Aid to the Interpretation and Validation of Cluster Analysis", *J. Comput. Appl. Math.*, 1987
- M. Ester, H.-P. Kriegel, J. Sander, X. Xu, "A Density-Based Algorithm for Discovering Clusters in Large Spatial Databases with Noise", *KDD*, 1996
- F. T. Liu, K. M. Ting, Z.-H. Zhou, "Isolation Forest", *ICDM*, 2008
- Hình: bộ nhân vật [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="vi"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# Phòng thí nghiệm 3D của trợ lý Haru · Tập 09 — Ngôi nhà trọ mất bảng giá

> Trong bảng ghi chép nhà trọ Tập 07, bảng giá (nhãn y) đã biến mất. Trong phòng tọa độ 3 chiều chỉ còn 400 chấm xám, cùng Ruồi giấm và AbaBot, ta xem **năm cảnh học không giám sát** (gom nhóm và rút gọn). Đây là bản đối xứng của [học có giám sát Tập 07](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/).

- Trang: `index.html` (GitHub Pages, một tệp) → https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.vi.html
- Nhân vật: trợ lý Haru · Nhà nghiên cứu Ruồi giấm (phụ trách nghi ngờ) · AbaBot (phụ trách tự tin), các thành viên chưa công khai X1·X2·X3 (silhouette) là chủ của ba trục
- Câu hỏi: **Không có đáp án, các điểm có tự tìm ra được nhóm không?**

## Ngôn ngữ

Loạt bài này có bản gốc tiếng Hàn và 6 bản ngoại ngữ.

- Cách chọn: chọn trong hộp 🌐 ngôn ngữ ở menu trên cùng hoặc banner 🌐 phía dưới bên phải. Ngôn ngữ đã chọn được ghi nhớ trên trình duyệt.
- Tự chuyển: lần đầu vào trang tiếng Hàn, nếu ngôn ngữ trình duyệt được hỗ trợ thì chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở đúng bản đó.
- Thêm `?lang=en` vào cuối địa chỉ để mở ngay bằng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mãngônngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Con số chính

| Con số chính | Giá trị trên màn hình | Giá trị gốc trong mã tái lập |
|---|---|---|
| Độ trùng với khu phố ẩn (ARI) K-means → DBSCAN | **0.649 → 0.996** | 0.649 → 0.996 |
| Trong các căn Isolation Forest chọn, số căn hẻm hút thật | **8 / 10** | 8 / 10 |
| Phần giữ lại của PCA hai trục | **0.932** | 0.932 (trục đầu 0.745 · trục hai 0.187) |

Các giá trị khác: điểm silhouette (k = 2~8) 2 0.582 · 3 0.620 · 4 0.592 · 5 0.588 · 6 0.579 · 7 0.500 · 8 0.424 → cao nhất k = 3 · K-means với k=3 chia con hẻm cong 130 căn thành 67 + 63 · cây Ward gộp 399 lần, cắt ba nhóm ARI 0.644 · DBSCAN (bán kính 1.1, 4 căn kể cả mình) ba nhóm, 11 căn xám có 10 căn hẻm hút · hỗn hợp Gauss 3 ARI 0.649, 9 căn có xác suất lớn nhất dưới 0.9 (đều ở con hẻm cong) · Isolation Forest 200 cây số nhát cắt trung bình hẻm hút 5.678 · căn khu phố 7.798

## Dữ liệu

**Nhà trọ Labtown · dữ liệu minh họa** 400 căn. Không phải khu phố thật mà là giá trị do `tools/experiment.py` tạo với seed 11. Không có cột giá.

| Cột | Ý nghĩa | Phạm vi | Tọa độ hiển thị·mô hình |
|---|---|---|---|
| x1 | Diện tích (m²) | 40 ~ 160 | (x1 − 40) / 10 → 0 ~ 12 |
| x2 | Thời gian đi bộ tới ga (phút) — cột mới X2 mang đến thay cho số phòng ở Tập 07 | 0 ~ 30 | x2 / 3 → 0 ~ 10 |
| x3 | Năm xây (đã xây được bao nhiêu năm) | 0 ~ 40 | x3 × 0.3 → 0 ~ 12 |
| (nhãn ẩn) | Nhà trọ trước ga 140 · con hẻm cong ven sông 130 · khu nhà trên đồi 120 · hẻm hút 10 | | Không đưa cho mô hình, chỉ dùng ở phần so sánh cuối |

Ba trục có đơn vị khác nhau nên mọi mô hình đo khoảng cách trên 'tọa độ đã căn thang'. Con hẻm cong là dải uốn như trăng khuyết, nên các mô hình giả định nhóm tròn (K-means · Ward · hỗn hợp Gauss) sẽ cắt đôi nó.

## Phần (truyện tranh số 0 + 10 mục, 42 câu thoại)

| # | Phần | Cảnh |
|---|---|---|
| 0 | Tình huống theo truyện tranh | Truyện tranh 4 khung → khung cuối lưới tọa độ mọc lên |
| 1 | Mở đầu: bảng giá đã biến mất | **3D** 400 điểm xám → nhuộm thành ba nhóm, xem kết quả trước |
| 2 | Điểm không có bảng giá | Sổ có cột giá trống + căn ví dụ **3D**, căn thang đo |
| 3 | Bao nhiêu nhóm là đúng (K-means) | **3D** ba tâm + đường silhouette, con hẻm cong bị chia |
| 4 | Cây gộp nhóm (phân cấp) | **3D** X2 mượn trục trên, cây mọc từ đáy, độ cao cắt → số nhóm |
| 5 | Gom theo độ chặt (DBSCAN) | **3D** cầu bán kính → lan sang láng giềng, căn hẻm hút xám |
| 6 | Mây xác suất (hỗn hợp Gauss) | **3D** ba đám mây elip, màu trộn theo xác suất, căn mơ hồ |
| 7 | Điểm lẻ loi (Isolation Forest) | **3D** hộp cắt (hẻm hút vs khu phố), 10 căn được chọn |
| 8 | Bản đồ khu phố (PCA) | **3D** trục đầu·trục hai → trải phẳng + bản đồ khu phố 2D |
| 9 | Dòng thời gian · Mã · Kết quả | 7 mốc thời gian → bảng kết quả, nhấn mạnh dòng mã |
| 10 | Tổng kết và cái giá phải trả | **3D** mở tên khu phố ẩn + thanh độ trùng (ARI) |

Sự kiện kết thúc: giấy màu pixel, 6 thẻ kết quả, X1·X2·X3 lần lượt nhảy lên chào.

## Thư mục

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

Dựng lại: `python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

Khi chưa có hình truyện tranh, ảnh bìa sẽ hiển thị thay. Đặt hình Genspark vào `images/comic/` rồi chạy lại `build_page.py` là tự động dùng.

## Nguồn

- Ý tưởng gốc: lấy chủ đề học không giám sát từ thẻ infographic machine learning cổ điển (ký hiệu MindFrame Labs) và dựng lại như cặp đôi với học có giám sát Tập 07. Không dùng hình, số hay logo gốc.
- K. Pearson, "On Lines and Planes of Closest Fit to Systems of Points in Space", *Philosophical Magazine*, 1901 (PCA)
- J. H. Ward, "Hierarchical Grouping to Optimize an Objective Function", *JASA*, 1963
- J. MacQueen, "Some Methods for Classification and Analysis of Multivariate Observations", *5th Berkeley Symposium*, 1967 (K-means)
- A. P. Dempster, N. M. Laird, D. B. Rubin, "Maximum Likelihood from Incomplete Data via the EM Algorithm", *JRSS B*, 1977
- P. J. Rousseeuw, "Silhouettes: a Graphical Aid to the Interpretation and Validation of Cluster Analysis", *J. Comput. Appl. Math.*, 1987
- M. Ester, H.-P. Kriegel, J. Sander, X. Xu, "A Density-Based Algorithm for Discovering Clusters in Large Spatial Databases with Noise", *KDD*, 1996
- F. T. Liu, K. M. Ting, Z.-H. Zhou, "Isolation Forest", *ICDM*, 2008
- Hình: bộ nhân vật [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="en"></a>

# Assistant Haru's 3D Lab · EP.09 — The Boarding House With No Price Tags

> The price tags (the label y) have vanished from the EP.07 boarding-house ledger. In a 3D coordinate room with only 400 gray dots left, you'll watch **five unsupervised learning scenes** (grouping and shrinking) with the Fruit Fly Researcher and AbaBot. It's the mirror edition of [EP.07 Supervised Learning](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/).

- Page: `index.html` (GitHub Pages, a single file) → https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.en.html
- Cast: Assistant Haru · Fruit Fly Researcher (doubt) · AbaBot (confidence). Unreleased family members X1, X2, X3 (silhouettes) are the owners of the three axes.
- Question: **Without answers, can points find groups on their own?**

## Language

This series is available in the original Korean and six translated editions.

- How to choose: pick from the 🌐 language selector at the top menu or the 🌐 banner at the bottom right. Your choice is remembered by the browser.
- Auto-switch: on your first visit to the Korean page, if your browser language is supported, it moves you to that language edition. Opening a translated address keeps that language.
- Add `?lang=en` (and similar) to the end of the address to open that language directly.
- Language edition files are named `name.langcode.html`.

<!-- i18n:langtable -->
| Language | File name | Open |
|---|---|---|
| 한국어 | `index.html` | [Open](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.html) |
| English | `index.en.html` | [Open](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [Open](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Open](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Open](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [Open](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Open](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Key numbers

| Key numbers | On-screen value | Original value in reproduction code |
|---|---|---|
| Match with hidden neighborhoods (ARI) K-means → DBSCAN | **0.649 → 0.996** | 0.649 → 0.996 |
| Truly isolated houses among those Isolation Forest pointed at | **8 / 10** | 8 / 10 |
| What the two PCA axes keep | **0.932** | 0.932 (first axis 0.745 · second axis 0.187) |

Other values: silhouette score (k = 2–8) 2 0.582 · 3 0.620 · 4 0.592 · 5 0.588 · 6 0.579 · 7 0.500 · 8 0.424 → highest at k = 3 · K-means at k=3 splits the 130 curved-alley houses into 67 + 63 · Ward tree merged 399 times, cut into three ARI 0.644 · DBSCAN (radius 1.1, 4 houses including itself) 3 groups, 10 isolated houses among 11 gray · Gaussian mixture 3 ARI 0.649, 9 houses with top probability below 0.9 (all in the curved alley) · Isolation Forest 200 trees average cuts: isolated 5.678 · neighborhood 7.798

## Data

**Labtown Boarding Houses · sample data**, 400 houses. Not a real town; these values were generated by `tools/experiment.py` with seed 11. There is no price column.

| Column | Meaning | Scope | Screen / model coordinates |
|---|---|---|---|
| x1 | Area (m²) | 40 ~ 160 | (x1 − 40) / 10 → 0 ~ 12 |
| x2 | Walking time to the station (min) — the new column X2 brought instead of room count, in EP.07 | 0 ~ 30 | x2 / 3 → 0 ~ 10 |
| x3 | Age (years since built) | 0 ~ 40 | x3 × 0.3 → 0 ~ 12 |
| (hidden name tag) | Studio town 140 · Curved alley by the river 130 · Hillside complex 120 · Isolated houses 10 | | Not given to the model; used only in the final comparison |

The three axes have different units, so every model measures distance on 'scale-matched coordinates'. The curved alley is a band bent like a crescent moon, so models that assume round groups (K-means, Ward, Gaussian mixture) cut it in half.

## Parts (comic panel 0 + 10 parts, 42 lines)

| # | Part | Scene |
|---|---|---|
| 0 | Situation in comic form | Four comic panels → a coordinate grid grows on the last panel |
| 1 | Intro: the price tags are gone | **3D** 400 gray dots → colored into three groups, the result first |
| 2 | Dots without price tags | Ledger with empty price column + **3D** example house, scale matching |
| 3 | How many groups? (K-means) | **3D** three centers + silhouette curve, curved alley splits |
| 4 | Hierarchical clustering (agglomerative) | **3D** X2 lends the upper axis, the tree grows from the floor, cut height → number of groups |
| 5 | Grouping by density (DBSCAN) | **3D** radius balls → spread to neighbors, gray isolated houses |
| 6 | Probability clouds (Gaussian mixture) | **3D** three elliptical clouds, colors mixed by probability, ambiguous houses |
| 7 | Lonely houses (Isolation Forest) | **3D** cut boxes (isolated vs neighborhood houses), the 10 pointed at |
| 8 | Neighborhood map (PCA) | **3D** first and second axes → laid flat + 2D neighborhood map |
| 9 | Timeline · code · results | Seven timeline entries → results table, code lines highlighted |
| 10 | Summary and trade-offs | **3D** reveal the hidden name tags + match (ARI) bar chart |

Ending event: pixel confetti, six result cards, X1, X2, and X3 pop up in turn to say hello.

## Folder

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

To rebuild: `python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

If the comic art is missing, a cover image is shown instead. Put Genspark art in `images/comic/` and rerun `build_page.py`, and it will be used automatically.

## Sources

- Original idea: the unsupervised learning topics from a classic machine learning infographic card (credited to MindFrame Labs) were rebuilt as a counterpart to EP.07's supervised learning. The original art, numbers, and logos are not used.
- K. Pearson, "On Lines and Planes of Closest Fit to Systems of Points in Space", *Philosophical Magazine*, 1901 (PCA)
- J. H. Ward, "Hierarchical Grouping to Optimize an Objective Function", *JASA*, 1963
- J. MacQueen, "Some Methods for Classification and Analysis of Multivariate Observations", *5th Berkeley Symposium*, 1967 (K-means)
- A. P. Dempster, N. M. Laird, D. B. Rubin, "Maximum Likelihood from Incomplete Data via the EM Algorithm", *JRSS B*, 1977
- P. J. Rousseeuw, "Silhouettes: a Graphical Aid to the Interpretation and Validation of Cluster Analysis", *J. Comput. Appl. Math.*, 1987
- M. Ester, H.-P. Kriegel, J. Sander, X. Xu, "A Density-Based Algorithm for Discovering Clusters in Large Spatial Databases with Noise", *KDD*, 1996
- F. T. Liu, K. M. Ting, Z.-H. Zhou, "Isolation Forest", *ICDM*, 2008
- Art: character pack [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="zh"></a>

# 《小哈鲁的三维实验室》EP.09——没有价格标签的寄宿屋

> EP.07寄宿屋账本上的价格标签（标准答案 y）不见了。在只剩灰色点400个的三维坐标房间里，与果蝇研究员、算盘宝一起观看**无监督学习五个场景**（归并与缩减）。这是 [EP.07 监督学习](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/) 的镜像篇。

- 页面：`index.html`（GitHub Pages，单文件）→ https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.zh.html
- 出演：助手小哈鲁 · 果蝇研究员（负责怀疑）· 算盘宝（负责确信），未公开的家人 X1·X2·X3（剪影）是三根轴的主人
- 问题：**没有答案，点们能自己找到群组吗？**

## 语言

本系列有韩语原版和六种外语版本可以阅读。

- 选择方法：在页面最上方菜单的 🌐 语言选择框，或右下角的 🌐 横幅中选择。所选语言会保存在浏览器中。
- 自动切换：首次进入韩语页面时，若浏览器语言是支持的语言，会转到该语言版本。若直接以译本地址进入，则原样打开。
- 在地址末尾加上 `?lang=en` 这样的参数，即可直接以该语言打开。
- 语言版文件为 `名称.语言代码.html` 的格式。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 核心数字

| 核心数字 | 画面数值 | 复现代码原始值 |
|---|---|---|
| 与隐藏社区的吻合度（ARI）K-means → DBSCAN | **0.649 → 0.996** | 0.649 → 0.996 |
| 孤立森林选出的房子中真正孤立的房子 | **8 / 10** | 8 / 10 |
| PCA 两根轴保留的部分 | **0.932** | 0.932（第一轴 0.745 · 第二轴 0.187） |

其他数值：轮廓系数（k = 2~8）2 0.582 · 3 0.620 · 4 0.592 · 5 0.588 · 6 0.579 · 7 0.500 · 8 0.424 → 最高的 k = 3 · K-means k=3 时弯曲小巷130间被分为67 + 63间 · Ward 树合并399次，剪成三组 ARI 0.644 · DBSCAN（半径 1.1，含自己4间以上）3个群组，灰色11间中含10间孤立的房子 · 高斯混合 3 ARI 0.649，最大概率低于0.9的暧昧的房子9间（全部在弯曲小巷）· 孤立森林200棵树平均切割 孤立房子 5.678 · 社区房子 7.798

## 数据

**Labtown寄宿屋 · 示例数据**400间。并非真实社区，而是 `tools/experiment.py` 以种子11生成的值。没有价格列。

| 列 | 含义 | 范围 | 画面·模型坐标 |
|---|---|---|---|
| x1 | 面积（m²） | 40 ~ 160 | (x1 − 40) / 10 → 0 ~ 12 |
| x2 | 走到车站的时间（分钟）—— EP.07的房间数被X2带来的新列所取代 | 0 ~ 30 | x2 / 3 → 0 ~ 10 |
| x3 | 房龄（建成多少年） | 0 ~ 40 | x3 × 0.3 → 0 ~ 12 |
| （隐藏名牌） | 车站前单间公寓区140 · 江边弯曲小巷130 · 山坡小区120 · 孤立房子10 | | 不提供给模型，仅在最后比较时使用 |

三根轴的单位各不相同，所以所有模型都以“调整过刻度的坐标”来计算距离。弯曲小巷是像新月一样弯曲的带状，因此假设群组为圆形的模型（K-means·Ward·高斯混合）会将其一分为二。

## 部分（第0部分漫画 + 10个，台词42句）

| # | 部分 | 场景 |
|---|---|---|
| 0 | 漫画所示情况 | 四格漫画 → 最后一格里坐标网格生长出来 |
| 1 | 开场：价格标签不见了 | **3D** 灰色点400个 → 染成三群，先看结果 |
| 2 | 没有价格的点 | 价格列空着的账本 + **3D** 示例房子，刻度调整 |
| 3 | 群组数是否合适（K-means） | **3D** 三个中心 + 轮廓系数曲线，弯曲小巷被分开 |
| 4 | 归并成树（层次聚类） | **3D** X2借出上方的轴，地板上长出树，剪断高度 → 群组数 |
| 5 | 按紧密程度归并（DBSCAN） | **3D** 半径球 → 向邻居扩散，灰色的孤立房子 |
| 6 | 概率云（高斯混合） | **3D** 三朵椭圆云，按概率混合的颜色，暧昧的房子 |
| 7 | 独自留下的房子（孤立森林） | **3D** 切割箱子（孤立房子 vs 社区房子），选出的10间 |
| 8 | 社区地图（PCA） | **3D** 第一轴·第二轴 → 压平成平面 + 二维社区地图 |
| 9 | 年表 · 代码 · 结果 | 七个年表 → 结果表，代码行高亮 |
| 10 | 总结与代价 | **3D** 公开隐藏名牌 + 吻合度（ARI）柱状图 |

结尾特效：像素彩纸，结果卡6张，X1·X2·X3依次跳出来打招呼。

## 文件夹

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

重新生成：`python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

没有漫画插图时会显示封面代替。将 Genspark 图片放入 `images/comic/` 后重新运行 `build_page.py` 即会自动使用。

## 出处

- 原创构思：以经典机器学习信息图卡（MindFrame Labs 标注）的无监督学习主题，重新构成 EP.07 监督学习的对应篇。未使用原图的图样、数字或标志。
- K. Pearson, "On Lines and Planes of Closest Fit to Systems of Points in Space", *Philosophical Magazine*, 1901 (PCA)
- J. H. Ward, "Hierarchical Grouping to Optimize an Objective Function", *JASA*, 1963
- J. MacQueen, "Some Methods for Classification and Analysis of Multivariate Observations", *5th Berkeley Symposium*, 1967 (K-means)
- A. P. Dempster, N. M. Laird, D. B. Rubin, "Maximum Likelihood from Incomplete Data via the EM Algorithm", *JRSS B*, 1977
- P. J. Rousseeuw, "Silhouettes: a Graphical Aid to the Interpretation and Validation of Cluster Analysis", *J. Comput. Appl. Math.*, 1987
- M. Ester, H.-P. Kriegel, J. Sander, X. Xu, "A Density-Based Algorithm for Discovering Clusters in Large Spatial Databases with Noise", *KDD*, 1996
- F. T. Liu, K. M. Ting, Z.-H. Zhou, "Isolation Forest", *ICDM*, 2008
- 插图：角色包 [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="ja"></a>

# 助手ハルの3次元実験室 · EP.09 — 値札が消えた下宿

> EP.07の下宿台帳から値札(正解 y)が飛んでしまいました。灰色の点400個だけが残った3次元の座標の部屋で、蛍研究員・アバボットと一緒に**教師なし学習の5つの場面**(まとめると減らす)を見ていきます。[EP.07 教師あり学習](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/)の鏡version です。

- ページ：`index.html` (GitHub Pages、1ファイル) → https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ja.html
- 進行：助手ハル · ショウジョウバエ研究員(疑う担当) · アバボット(確信担当)、未公開の仲間 X1・X2・X3(シルエット)は3つの軸の持ち主
- 問い：**正解がなくても、点たちはひとりでに群れを見つけられるか？**

## 言語

このシリーズは韓国語の原本と、外国語版6つで見られます。

- 選び方：画面上部のメニューの 🌐 言語選択ボックス、または右下の 🌐 バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切り替え：韓国語のページに初めて入ったとき、ブラウザの言語が対応言語ならその言語版へ移ります。翻訳版のアドレスから入った場合はそのまま開きます。
- アドレスの末尾に `?lang=en` のように付けると、その言語ですぐ開きます。
- 言語版のファイルは `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | すぐ見る |
|---|---|---|
| 한국어 | `index.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.html) |
| English | `index.en.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 主要な数字

| 主要な数字 | 画面の値 | 再現コードの元の値 |
|---|---|---|
| 隠れた町との一致度(ARI) K-means → DBSCAN | **0.649 → 0.996** | 0.649 → 0.996 |
| 孤立の森が選んだ家のうち本当の離れの家 | **8 / 10** | 8 / 10 |
| PCA軸2本が残した分 | **0.932** | 0.932 (第1軸 0.745 · 第2軸 0.187) |

その他の値：シルエットスコア(k = 2〜8) 2 0.582 · 3 0.620 · 4 0.592 · 5 0.588 · 6 0.579 · 7 0.500 · 8 0.424 → 最も高いのは k = 3 · K-means k=3では曲がった路地130軒が67 + 63軒に分かれる · ワードの木は399回合流、3つに切ったARI 0.644 · DBSCAN(半径1.1、自分を含む4軒)群れ3つ、灰色11軒のうち離れの家10軒 · ガウス混合3 ARI 0.649、いちばん大きい確率0.9未満が9軒(すべて曲がった路地) · 孤立の森200本の平均切り分け 離れの家 5.678 · 町の家 7.798

## データ

**ラウンドタウンの下宿・サンプルデータ** 400軒。実在の町ではなく、`tools/experiment.py` がシード11で作った値です。値段の列はありません。

| 列 | 意味 | 範囲 | 画面・モデルの座標 |
|---|---|---|---|
| x1 | 面積 (m²) | 40 ~ 160 | (x1 − 40) / 10 → 0 ~ 12 |
| x2 | 駅までの歩く時間 (分) — EP.07の部屋数の代わりに、X2が持ってきた新しい列 | 0 ~ 30 | x2 / 3 → 0 ~ 10 |
| x3 | 築年数 (建ってから何年) | 0 ~ 40 | x3 × 0.3 → 0 ~ 12 |
| (隠れた名札) | 駅前のワンルーム街 140 · 川沿いの曲がった路地 130 · 丘の上の団地 120 · 離れの家 10 | | モデルには渡さず、最後の比較にだけ使用 |

3つの軸は単位が違うので、どのモデルも「目盛りをそろえた座標」で距離を測ります。曲がった路地は三日月のように曲がった帯なので、丸い群れを仮定するモデル(K-means・ワード・ガウス混合)は半分に切ってしまいます。

## パート (0番のまんが + 10個、せりふ42個)

| # | パート | 場面 |
|---|---|---|
| 0 | まんがで見る状況 | まんが4枚 → 最後の1枚で座標の格子が伸びる |
| 1 | 導入：値札が消えました | **3D** 灰色の点400個 → 3つの群れに染まる、結果が先に見える |
| 2 | 値札のない点 | 値段の列が空の台帳 + **3D** の例の家、目盛りをそろえる |
| 3 | 群れはいくつが正しいか (K-means) | **3D** 中心3つ + シルエットの曲線、曲がった路地が割れる |
| 4 | 樹形図 (階層的クラスタリング) | **3D** X2が上の軸を貸し、床から木が伸びる、切る高さ → 群れの数 |
| 5 | 密度でまとめる (DBSCAN) | **3D** 半径の球 → 隣へ広がる、灰色の離れの家 |
| 6 | 確率の雲 (ガウス混合) | **3D** 楕円の雲3つ、確率で混ざった色、あいまいな家 |
| 7 | ひとりぼっちの家 (孤立の森) | **3D** 切り分けの箱(離れの家 vs 町の家)、選んだ10軒 |
| 8 | 町の地図 (PCA) | **3D** 第1軸・第2軸 → 平面に寝かせる + 2Dの町の地図 |
| 9 | 年表 · コード · 結果 | 年表7つ → 結果の表、コード行をハイライト |
| 10 | まとめと代償 | **3D** 隠れた名札の公開 + 一致度(ARI)の棒グラフ |

エンディング：ピクセルの紙吹雪、結果カード6枚、X1・X2・X3が順に飛び跳ねてあいさつ。

## フォルダ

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

作り直し：`python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

まんがの絵がない場合は表紙が代わりに表示されます。Genspark の絵を `images/comic/` に入れて `build_page.py` を再実行すると自動で使われます。

## 出典

- 原案：古典機械学習のインフォグラフィックカード(MindFrame Labs表記)の教師なし学習のテーマを、EP.07の教師あり学習と対になるように組み直しました。原図の絵・数字・ロゴは使っていません。
- K. Pearson, "On Lines and Planes of Closest Fit to Systems of Points in Space", *Philosophical Magazine*, 1901 (PCA)
- J. H. Ward, "Hierarchical Grouping to Optimize an Objective Function", *JASA*, 1963
- J. MacQueen, "Some Methods for Classification and Analysis of Multivariate Observations", *5th Berkeley Symposium*, 1967 (K-means)
- A. P. Dempster, N. M. Laird, D. B. Rubin, "Maximum Likelihood from Incomplete Data via the EM Algorithm", *JRSS B*, 1977
- P. J. Rousseeuw, "Silhouettes: a Graphical Aid to the Interpretation and Validation of Cluster Analysis", *J. Comput. Appl. Math.*, 1987
- M. Ester, H.-P. Kriegel, J. Sander, X. Xu, "A Density-Based Algorithm for Discovering Clusters in Large Spatial Databases with Noise", *KDD*, 1996
- F. T. Liu, K. M. Ting, Z.-H. Zhou, "Isolation Forest", *ICDM*, 2008
- 絵：キャラクターパック [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="uz"></a>

# Yordamchi Haru 3 oʻlchamli laboratoriyasi · EP.09 — Narxlar yozilmagan uy

> EP.07 uy daftaridan narxlar (javob y) yoʻqoldi. Faqat kulrang 400 nuqta qolgan 3 oʻlchamli koordinata xonasida, Meva pashshasi tadqiqotchisi va AbaBot bilan **nazoratsiz oʻrganish beshta sahnasi**ni (guruhlash va soddalashtirish) koʻramiz. [EP.07 nazoratli oʻrganish](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/) ning teskari tomoni.

- Sahifa: `index.html` (GitHub Pages, bitta fayl) → https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.uz.html
- Ishtirokchilar: Yordamchi Haru · Meva pashshasi tadqiqotchisi (shubha) · AbaBot (ishonch), oshkor etilmagan oila aʼzolari X1·X2·X3 (siluet) — uchta oʻqning egalari
- Savol: **Javobsiz, nuqtalar oʻzi guruh topa oladimi?**

## Til

Bu seriya koreyscha asl nusxasi va 6 ta tarjima bilan koʻriladi.

- Tanlash: sahifaning yuqori menyusidagi 🌐 til tanlash katagi yoki oʻng pastdagi 🌐 bannerdan tanlanadi. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik oʻtish: koreyscha sahifaga birinchi kirganda, brauzer tili qoʻllab-quvvatlanadigan boʻlsa, oʻsha tildagi sahifaga oʻtiladi. Tarjima manziliga kirilsa, oʻsha holicha ochiladi.
- Manzil oxiriga `?lang=en` kabi qoʻshilsa, oʻsha tilda darhol ochiladi.
- Tildagi fayl nomi `nom.tilkodi.html` shaklida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Bevosita koʻrish |
|---|---|---|
| 한국어 | `index.html` | [Bevosita koʻrish](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.html) |
| English | `index.en.html` | [Bevosita koʻrish](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [Bevosita koʻrish](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Bevosita koʻrish](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Bevosita koʻrish](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [Bevosita koʻrish](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Bevosita koʻrish](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Asosiy raqamlar

| Asosiy raqamlar | Ekrandagi qiymat | Takror kod asl qiymati |
|---|---|---|
| Yashirin mahalla bilan moslik (ARI) K-means → DBSCAN | **0.649 → 0.996** | 0.649 → 0.996 |
| Izolyatsiya oʻrmoni belgilagan uylardan haqiqiy chekka uy | **8 / 10** | 8 / 10 |
| PCA ikki oʻqning ulushi | **0.932** | 0.932 (birinchi oʻq 0.745 · ikkinchi oʻq 0.187) |

Boshqa qiymatlar: siluet balli (k = 2~8) 2 0.582 · 3 0.620 · 4 0.592 · 5 0.588 · 6 0.579 · 7 0.500 · 8 0.424 → eng yuqori k = 3 · K-means k=3 da egri koʻchadagi 130 ta uy 67 + 63 ga boʻlinadi · Ward daraxti 399-marta birlashtirdi, uchga kesilganda ARI 0.644 · DBSCAN (radius 1.1, oʻzi bilan 4 ta uy) 3 guruh, 11 kulrang uy ichida 10 ta chekka uy · Gauss aralashmasi 3 ARI 0.649, eng katta ehtimoli 0.9 dan kam 9 ta uy (hammasi egri koʻcha) · Izolyatsiya oʻrmoni 200 daraxt oʻrtacha kesish: chekka uy 5.678 · mahalla uyi 7.798

## Maʼlumot

**Labtown uy-joylari · namunaviy maʼlumot** 400 ta uy. Haqiqiy mahalla emas, `tools/experiment.py` ning urugʻ 11 bilan yaratgan qiymatlari. Narx ustuni yoʻq.

| Ustun | Maʼnosi | Qamrov | Ekran va model koordinatalari |
|---|---|---|---|
| x1 | Maydon (m²) | 40 ~ 160 | (x1 − 40) / 10 → 0 ~ 12 |
| x2 | Stansiyagacha yurish vaqti (daqiqa) — EP.07 dagi xona soni oʻrniga X2 olib kelgan yangi ustun | 0 ~ 30 | x2 / 3 → 0 ~ 10 |
| x3 | Yoshi (necha yil oldin qurilgan) | 0 ~ 40 | x3 × 0.3 → 0 ~ 12 |
| (yashirin belgi) | Stansiya oldi yotoqxonalar 140 · daryo boʻyidagi egri koʻcha 130 · tepalikdagi majmua 120 · chekka uy 10 | | Modelga berilmagan, faqat oxirgi solishtirishda ishlatilgan |

Uchta oʻqning birliklari turlicha, shuning uchun barcha modellar masofani «shkalasi tenglashtirilgan koordinata» boʻyicha oʻlchaydi. Egri koʻcha yarim oyga oʻxshash egilgan tasma boʻlgani uchun doiraviy guruhni taxmin qiluvchi modellar (K-means, Ward, Gauss aralashmasi) uni ikkiga boʻladi.

## Qismlar (0-kadr komiks + 10 ta qism, 42 replika)

| # | Qism | Sahna |
|---|---|---|
| 0 | Komiksda vaziyat | Komiks 4 kadr → oxirgi kadrda koordinata panjarasi oʻsadi |
| 1 | Kirish: narxlar yoʻqoldi | **3D** 400 ta kulrang nuqta → uch guruhga boʻyaladi, natija avval |
| 2 | Narxsiz nuqta | Narx ustuni boʻsh daftar + **3D** namuna uy, shkalani tenglashtirish |
| 3 | Necha guruh toʻgʻri (K-means) | **3D** uch markaz + siluet egri chizigʻi, egri koʻcha boʻlinadi |
| 4 | Daraxt boʻyicha guruhlash (ierarxik klasterlash) | **3D** X2 yuqori oʻqni beradi, panjarada daraxt oʻsadi, kesish balandligi → guruh soni |
| 5 | Zichlik boʻyicha guruhlash (DBSCAN) | **3D** radiusli sharlar → qoʻshnilarga tarqalish, kulrang chekka uylar |
| 6 | Ehtimollik buluti (Gauss aralashmasi) | **3D** uchta ellips bulut, ehtimollik aralashgan rang, noaniq uylar |
| 7 | Yolgʻiz qolgan uy (Izolyatsiya oʻrmoni) | **3D** kesish quti (chekka va mahalla uylari), belgilangan 10 uy |
| 8 | Mahalla xaritasi (PCA) | **3D** birinchi va ikkinchi oʻq → tekislikka yotqizish + 2D mahalla xaritasi |
| 9 | Yil jadvali · kod · natijalar | 7 ta yil jadvali → natijalar jadvali, kod qatorlari ajratib koʻrsatiladi |
| 10 | Xulosa va narx | **3D** yashirin belgilarni ochish + moslik (ARI) ustunlari |

Oxirgi voqea: piksel qogʻoz parchalari, 6 ta natija kartasi, X1·X2·X3 navbatma-navbat sakrab salomlashadi.

## Papka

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

Qayta yaratish: `python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

Komiks rasmi boʻlmasa, muqova oʻrnida koʻrinadi. Genspark rasmini `images/comic/` ga joylab `build_page.py` ni qayta ishga tushirsangiz, avtomatik ishlatiladi.

## Manba

- Asl gʻoya: klassik mashinaviy oʻrganish infografika kartasining (MindFrame Labs belgisi) nazoratsiz oʻrganish mavzusi EP.07 nazoratli oʻrganishning juftligi sifatida qayta tuzildi. Asl rasm, raqam va logotip ishlatilmadi.
- K. Pearson, "On Lines and Planes of Closest Fit to Systems of Points in Space", *Philosophical Magazine*, 1901 (PCA)
- J. H. Ward, "Hierarchical Grouping to Optimize an Objective Function", *JASA*, 1963
- J. MacQueen, "Some Methods for Classification and Analysis of Multivariate Observations", *5th Berkeley Symposium*, 1967 (K-means)
- A. P. Dempster, N. M. Laird, D. B. Rubin, "Maximum Likelihood from Incomplete Data via the EM Algorithm", *JRSS B*, 1977
- P. J. Rousseeuw, "Silhouettes: a Graphical Aid to the Interpretation and Validation of Cluster Analysis", *J. Comput. Appl. Math.*, 1987
- M. Ester, H.-P. Kriegel, J. Sander, X. Xu, "A Density-Based Algorithm for Discovering Clusters in Large Spatial Databases with Noise", *KDD*, 1996
- F. T. Liu, K. M. Ting, Z.-H. Zhou, "Isolation Forest", *ICDM*, 2008
- Rasmlar: personaj toʻplami [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="ru"></a>

# Трёхмерная лаборатория помощницы Ха-Ру · EP.09 — Дом без ценников

> В журнале пансиона из EP.07 пропали ценники (ответы y). В трёхмерной координатной комнате остались только 400 серых точек. Вместе с дрозофилой и АбаБотом смотрим **пять сцен обучения без учителя** (группировка и сжатие). Это зеркальная часть [EP.07 обучение с учителем](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/).

- Страница: `index.html` (GitHub Pages, один файл) → https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ru.html
- Участники: помощница Ха-Ру · исследователь-дрозофила (отвечает за сомнения) · АбаБот (отвечает за уверенность); невышедшие пока X1·X2·X3 (силуэты) — хозяева трёх осей
- Вопрос: **Могут ли точки без ответов сами найти группы?**

## Язык

Эту серию можно смотреть на корейском (оригинал) и ещё на шести языках.

- Как выбрать: в верхнем меню выберите язык в поле 🌐 или нажмите баннер 🌐 в правом нижнем углу. Выбор сохраняется в браузере.
- Автопереход: при первом входе на корейскую страницу, если язык браузера поддерживается, открывается версия на этом языке. Если вы открыли ссылку на языковую версию, она откроется как есть.
- Добавьте к адресу `?lang=en` (или другой код), чтобы сразу открыть нужный язык.
- Файлы языковых версий имеют вид `имя.код-языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Ключевые числа

| Ключевые числа | Значение на экране | Исходное значение в коде воспроизведения |
|---|---|---|
| Совпадение со скрытыми районами (ARI) K-means → DBSCAN | **0.649 → 0.996** | 0.649 → 0.996 |
| Среди комнат, отмеченных изолирующим лесом, настоящие отдельные дома | **8 / 10** | 8 / 10 |
| Вклад двух осей PCA | **0.932** | 0.932 (первая ось 0.745 · вторая ось 0.187) |

Прочие значения: балл силуэта (k = 2–8) 2 0.582 · 3 0.620 · 4 0.592 · 5 0.588 · 6 0.579 · 7 0.500 · 8 0.424 → наибольший k = 3 · K-means при k=3 делит изогнутый переулок 130 комнат на 67 + 63 · дерево Варда 399 слияний, при обрезке на трёх ARI 0.644 · DBSCAN (радиус 1.1, 4 комнаты включая себя) 3 группы, среди 11 серых 10 отдельных домов · гауссова смесь 3 ARI 0.649, наибольшая вероятность меньше 0.9 у 9 комнат (все в изогнутом переулке) · изолирующий лес 200 деревьев, среднее число разрезов отдельных домов 5.678 · жилых домов 7.798

## данные

**Пример данных пансиона LabTown** — 400 комнат. Это не реальный район: значения созданы `tools/experiment.py` с seed 11. Столбца цены нет.

| Столбец | Смысл | Объём | Координаты на экране и в модели |
|---|---|---|---|
| x1 | Площадь (м²) | 40 ~ 160 | (x1 − 40) / 10 → 0 ~ 12 |
| x2 | Время пешком до станции (мин) — новый столбец от X2 вместо числа комнат из EP.07 | 0 ~ 30 | x2 / 3 → 0 ~ 10 |
| x3 | Возраст здания (лет) | 0 ~ 40 | x3 × 0.3 → 0 ~ 12 |
| (скрытый ярлык) | Комнаты у станции 140 · изогнутый переулок у реки 130 · жилой комплекс на холме 120 · отдельные дома 10 | | Не подаётся модели, используется только в последнем сравнении |

У трёх осей разные единицы, поэтому все модели измеряют расстояния по «выровненным координатам». Изогнутый переулок похож на изогнутую полосу, поэтому модели, предполагающие круглые группы (K-means, дерево Варда, гауссова смесь), делят его пополам.

## Части (комикс часть 0 + 10 частей, 42 реплики)

| # | Часть | Сцена |
|---|---|---|
| 0 | Ситуация в комиксе | Четыре кадра комикса → в последнем кадре вырастает координатная сетка |
| 1 | Вступление: ценники пропали | **3D** 400 серых точек → окрашиваются в три группы, сначала результат |
| 2 | Точка без ценника | Журнал с пустым столбцом цены + **3D** пример комнаты, выравнивание шкал |
| 3 | Сколько групп? (K-means) | **3D** три центра + кривая силуэта, изогнутый переулок делится |
| 4 | Дерево группировки (иерархическая кластеризация) | **3D** X2 одалживает верхнюю ось, дерево растёт от пола, высота обрезки → число групп |
| 5 | Группировка по плотности (DBSCAN) | **3D** шарики радиуса → соседи присоединяются, серые отдельные дома |
| 6 | Облака вероятности (гауссова смесь) | **3D** три эллиптических облака, цвета смешаны по вероятности, неоднозначные комнаты |
| 7 | Одиночки в изоляции (изолирующий лес) | **3D** коробки разрезов (отдельные дома и жилые дома), 10 отмеченных комнат |
| 8 | Карта района (PCA) | **3D** первая и вторая оси → разворачивание на плоскость + двумерная карта района |
| 9 | Хронология · код · результаты | 7 дат → таблица результатов, подсвечивание строк кода |
| 10 | Итоги и цена | **3D** раскрытие скрытых ярлыков районов + столбцы совпадения (ARI) |

Финальное событие: пиксельное конфетти, 6 карточек результатов, X1·X2·X3 по очереди подпрыгивают и здороваются.

## Папка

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

Пересборка: `python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

Если картинок комикса нет, вместо них показывается обложка. Положите рисунки Genspark в `images/comic/`, и после повторного запуска `build_page.py` они подключатся автоматически.

## Источник

- Исходная идея: тема обучения без учителя из классической инфографики машинного обучения (обозначение MindFrame Labs) переработана как пара к обучению с учителем из EP.07. Оригинальные рисунки, цифры и логотипы не использованы.
- K. Pearson, "On Lines and Planes of Closest Fit to Systems of Points in Space", *Philosophical Magazine*, 1901 (PCA)
- J. H. Ward, "Hierarchical Grouping to Optimize an Objective Function", *JASA*, 1963
- J. MacQueen, "Some Methods for Classification and Analysis of Multivariate Observations", *5th Berkeley Symposium*, 1967 (K-means)
- A. P. Dempster, N. M. Laird, D. B. Rubin, "Maximum Likelihood from Incomplete Data via the EM Algorithm", *JRSS B*, 1977
- P. J. Rousseeuw, "Silhouettes: a Graphical Aid to the Interpretation and Validation of Cluster Analysis", *J. Comput. Appl. Math.*, 1987
- M. Ester, H.-P. Kriegel, J. Sander, X. Xu, "A Density-Based Algorithm for Discovering Clusters in Large Spatial Databases with Noise", *KDD*, 1996
- F. T. Liu, K. M. Ting, Z.-H. Zhou, "Isolation Forest", *ICDM*, 2008
- Картинки: набор персонажей [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="vi"></a>

# Phòng thí nghiệm 3D của trợ lý Haru · Tập 09 — Ngôi nhà trọ mất bảng giá

> Trong bảng ghi chép nhà trọ Tập 07, bảng giá (nhãn y) đã biến mất. Trong phòng tọa độ 3 chiều chỉ còn 400 chấm xám, cùng Ruồi giấm và AbaBot, ta xem **năm cảnh học không giám sát** (gom nhóm và rút gọn). Đây là bản đối xứng của [học có giám sát Tập 07](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/).

- Trang: `index.html` (GitHub Pages, một tệp) → https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.vi.html
- Nhân vật: trợ lý Haru · Nhà nghiên cứu Ruồi giấm (phụ trách nghi ngờ) · AbaBot (phụ trách tự tin), các thành viên chưa công khai X1·X2·X3 (silhouette) là chủ của ba trục
- Câu hỏi: **Không có đáp án, các điểm có tự tìm ra được nhóm không?**

## Ngôn ngữ

Loạt bài này có bản gốc tiếng Hàn và 6 bản ngoại ngữ.

- Cách chọn: chọn trong hộp 🌐 ngôn ngữ ở menu trên cùng hoặc banner 🌐 phía dưới bên phải. Ngôn ngữ đã chọn được ghi nhớ trên trình duyệt.
- Tự chuyển: lần đầu vào trang tiếng Hàn, nếu ngôn ngữ trình duyệt được hỗ trợ thì chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở đúng bản đó.
- Thêm `?lang=en` vào cuối địa chỉ để mở ngay bằng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mãngônngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Con số chính

| Con số chính | Giá trị trên màn hình | Giá trị gốc trong mã tái lập |
|---|---|---|
| Độ trùng với khu phố ẩn (ARI) K-means → DBSCAN | **0.649 → 0.996** | 0.649 → 0.996 |
| Trong các căn Isolation Forest chọn, số căn hẻm hút thật | **8 / 10** | 8 / 10 |
| Phần giữ lại của PCA hai trục | **0.932** | 0.932 (trục đầu 0.745 · trục hai 0.187) |

Các giá trị khác: điểm silhouette (k = 2~8) 2 0.582 · 3 0.620 · 4 0.592 · 5 0.588 · 6 0.579 · 7 0.500 · 8 0.424 → cao nhất k = 3 · K-means với k=3 chia con hẻm cong 130 căn thành 67 + 63 · cây Ward gộp 399 lần, cắt ba nhóm ARI 0.644 · DBSCAN (bán kính 1.1, 4 căn kể cả mình) ba nhóm, 11 căn xám có 10 căn hẻm hút · hỗn hợp Gauss 3 ARI 0.649, 9 căn có xác suất lớn nhất dưới 0.9 (đều ở con hẻm cong) · Isolation Forest 200 cây số nhát cắt trung bình hẻm hút 5.678 · căn khu phố 7.798

## Dữ liệu

**Nhà trọ Labtown · dữ liệu minh họa** 400 căn. Không phải khu phố thật mà là giá trị do `tools/experiment.py` tạo với seed 11. Không có cột giá.

| Cột | Ý nghĩa | Phạm vi | Tọa độ hiển thị·mô hình |
|---|---|---|---|
| x1 | Diện tích (m²) | 40 ~ 160 | (x1 − 40) / 10 → 0 ~ 12 |
| x2 | Thời gian đi bộ tới ga (phút) — cột mới X2 mang đến thay cho số phòng ở Tập 07 | 0 ~ 30 | x2 / 3 → 0 ~ 10 |
| x3 | Năm xây (đã xây được bao nhiêu năm) | 0 ~ 40 | x3 × 0.3 → 0 ~ 12 |
| (nhãn ẩn) | Nhà trọ trước ga 140 · con hẻm cong ven sông 130 · khu nhà trên đồi 120 · hẻm hút 10 | | Không đưa cho mô hình, chỉ dùng ở phần so sánh cuối |

Ba trục có đơn vị khác nhau nên mọi mô hình đo khoảng cách trên 'tọa độ đã căn thang'. Con hẻm cong là dải uốn như trăng khuyết, nên các mô hình giả định nhóm tròn (K-means · Ward · hỗn hợp Gauss) sẽ cắt đôi nó.

## Phần (truyện tranh số 0 + 10 mục, 42 câu thoại)

| # | Phần | Cảnh |
|---|---|---|
| 0 | Tình huống theo truyện tranh | Truyện tranh 4 khung → khung cuối lưới tọa độ mọc lên |
| 1 | Mở đầu: bảng giá đã biến mất | **3D** 400 điểm xám → nhuộm thành ba nhóm, xem kết quả trước |
| 2 | Điểm không có bảng giá | Sổ có cột giá trống + căn ví dụ **3D**, căn thang đo |
| 3 | Bao nhiêu nhóm là đúng (K-means) | **3D** ba tâm + đường silhouette, con hẻm cong bị chia |
| 4 | Cây gộp nhóm (phân cấp) | **3D** X2 mượn trục trên, cây mọc từ đáy, độ cao cắt → số nhóm |
| 5 | Gom theo độ chặt (DBSCAN) | **3D** cầu bán kính → lan sang láng giềng, căn hẻm hút xám |
| 6 | Mây xác suất (hỗn hợp Gauss) | **3D** ba đám mây elip, màu trộn theo xác suất, căn mơ hồ |
| 7 | Điểm lẻ loi (Isolation Forest) | **3D** hộp cắt (hẻm hút vs khu phố), 10 căn được chọn |
| 8 | Bản đồ khu phố (PCA) | **3D** trục đầu·trục hai → trải phẳng + bản đồ khu phố 2D |
| 9 | Dòng thời gian · Mã · Kết quả | 7 mốc thời gian → bảng kết quả, nhấn mạnh dòng mã |
| 10 | Tổng kết và cái giá phải trả | **3D** mở tên khu phố ẩn + thanh độ trùng (ARI) |

Sự kiện kết thúc: giấy màu pixel, 6 thẻ kết quả, X1·X2·X3 lần lượt nhảy lên chào.

## Thư mục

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

Dựng lại: `python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

Khi chưa có hình truyện tranh, ảnh bìa sẽ hiển thị thay. Đặt hình Genspark vào `images/comic/` rồi chạy lại `build_page.py` là tự động dùng.

## Nguồn

- Ý tưởng gốc: lấy chủ đề học không giám sát từ thẻ infographic machine learning cổ điển (ký hiệu MindFrame Labs) và dựng lại như cặp đôi với học có giám sát Tập 07. Không dùng hình, số hay logo gốc.
- K. Pearson, "On Lines and Planes of Closest Fit to Systems of Points in Space", *Philosophical Magazine*, 1901 (PCA)
- J. H. Ward, "Hierarchical Grouping to Optimize an Objective Function", *JASA*, 1963
- J. MacQueen, "Some Methods for Classification and Analysis of Multivariate Observations", *5th Berkeley Symposium*, 1967 (K-means)
- A. P. Dempster, N. M. Laird, D. B. Rubin, "Maximum Likelihood from Incomplete Data via the EM Algorithm", *JRSS B*, 1977
- P. J. Rousseeuw, "Silhouettes: a Graphical Aid to the Interpretation and Validation of Cluster Analysis", *J. Comput. Appl. Math.*, 1987
- M. Ester, H.-P. Kriegel, J. Sander, X. Xu, "A Density-Based Algorithm for Discovering Clusters in Large Spatial Databases with Noise", *KDD*, 1996
- F. T. Liu, K. M. Ting, Z.-H. Zhou, "Isolation Forest", *ICDM*, 2008
- Hình: bộ nhân vật [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0
