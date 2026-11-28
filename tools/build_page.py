"""index.html 만들기 — 틀에 실험 데이터·대사·그림·장면 코드를 넣는다.

순서 (저장소 맨 위 폴더에서)
  1) python3 tools/experiment.py      # data/unsupervised_run.json (시드 11)
  2) python3 tools/sprites.py         # 캐릭터 팩 → data/sprites.json (../fruitfly-lab-expressions 필요)
  3) python3 tools/write_lines.py     # data/haru_lines.json · haru_exp.json · comic.json (대사 점검 포함)
  4) python3 tools/build_page.py      # index.html
"""
import json, os

run = json.load(open("data/unsupervised_run.json", encoding="utf-8"))
K, Wd, DB, G, I, PC = run["kmeans"], run["ward"], run["dbscan"], run["gmm"], run["iso"], run["pca"]
f3 = lambda v: f"{v:.3f}"
bk = str(K["best_k"])
dj = lambda o: json.dumps(o, ensure_ascii=False, separators=(",", ":"))

# 장면을 그리는 데 쓰지 않는 큰 값은 페이지에서 뺀다 (JSON 원본에는 남김)
page = {k: v for k, v in run.items()}
page["gmm"] = {k: v for k, v in G.items() if k != "bic"}

s = open("tools/page_template.html", encoding="utf-8").read()
s = s.replace("__SCENES__", open("tools/scenes.js", encoding="utf-8").read())
s = s.replace("__HARU__", open("data/sprites.json", encoding="utf-8").read())
s = s.replace("__DATA__", dj(page))

CODE = [
    ['X = rows[["x1", "x2", "x3"]]', "# 가격 열 없음"],
    ["S = (X - [40, 0, 0]) * [0.1, 1/3, 0.3]", "# 세 축 눈금 맞추기"],
    ["sil = [silhouette_score(S, KMeans(k).fit_predict(S)) for k in range(2, 9)]", f"# k = {bk} · {f3(K['sil'][bk])}"],
    ["km = KMeans(3).fit(S)", "# 중심 셋"],
    ['tree = linkage(S, "ward")', f"# {len(Wd['merges'])}번 합침"],
    [f"db = DBSCAN(eps={DB['eps']}, min_samples={DB['min_samples']}).fit(S)", f"# 회색 {DB['noise']}채"],
    ["p = GaussianMixture(3).fit(S).predict_proba(S)", f"# 애매한 집 {G['unsure']}채"],
    ["iso = IsolationForest(200, contamination=0.025).fit(S)", f"# {I['hit']} / {I['flagged']}"],
    ["xy = PCA(2).fit_transform(S)", f"# {f3(PC['two'])}"],
    ["ari = adjusted_rand_score(hood, labels)", "# 마지막에만 이름표와 비교"],
]
s = s.replace("__CODE__", dj(CODE))
s = s.replace("__CODEBY__", dj({9: [[3, 4, 5], [6, 7, 8, 9], list(range(1, 11))]}))

ALT = [
    f"좌표 방에 하숙집 400채가 (x1 면적, x2 역까지 걷는 시간, x3 연식) 회색 점으로 찍혀 있다가, 세 가지 색 무리로 물듭니다. K-means {f3(K['ari'])} → DBSCAN {f3(DB['ari'])}, 고립 숲 {I['hit']}/{I['flagged']}, PCA 축 2개 {f3(PC['two'])}.",
    f"가격 열이 빈 장부 한 줄이 점 하나가 됩니다. 예시 집 ({', '.join(str(v) for v in run['rows'][run['pick']][:3])}). 세 축의 눈금을 0~12 정도로 맞춥니다.",
    f"K-means 중심 셋. 무리 수 2~8의 실루엣 점수 중 k = {bk}이 {f3(K['sil'][bk])}로 가장 높고, 휜 골목 130채는 둘로 갈립니다.",
    "가장 가까운 둘부터 합쳐 가며 위로 자라는 와드 묶음 나무. 자르는 높이에 따라 무리가 2~6개가 되고, 셋으로 잘라도 휜 골목은 둘로 갈립니다.",
    f"집마다 반지름 {DB['eps']} 공을 씌우고, 촘촘한 집에서 이웃으로 번져 무리 {DB['k']}개를 찾습니다. 회색 {DB['noise']}채 안에 외딴 집 {DB['noise_planted']}채가 모두 있습니다.",
    f"무리마다 타원 구름을 씌운 가우시안 혼합. 가장 큰 확률이 0.9 미만인 애매한 집 {G['unsure']}채는 모두 휜 골목에 있습니다.",
    f"아무 축이나 골라 칼질해 상자를 쪼개는 고립 숲. 외딴 집은 평균 {I['cuts_out']:.1f}번, 동네 집은 {I['cuts_in']:.1f}번 만에 혼자 남습니다. 짚은 {I['flagged']}채 중 {I['hit']}채가 진짜 외딴 집입니다.",
    f"점이 가장 길게 퍼진 첫 축({f3(PC['evr'][0])})과 둘째 축({f3(PC['evr'][1])})으로 3차원을 2차원 동네 지도로 눕힙니다. 축 2개가 {f3(PC['two'])}를 남깁니다.",
    "연표: 피어슨 1901 (PCA), 와드 1963, 매퀸 1967 (K-means), 뎀프스터 외 1977 (EM), 루소 1987 (실루엣), 에스터 외 1996 (DBSCAN), 리우·팅·저우 2008 (고립 숲). 이어서 결과 표.",
    f"숨겨 둔 동네 이름표 공개: 원룸촌·휜 골목·언덕 단지·외딴 집. 이름표와 맞은 정도(ARI)는 K-means {f3(K['ari'])}, 와드 {f3(Wd['ari'])}, 가우시안 혼합 {f3(G['ari'])}, DBSCAN {f3(DB['ari'])}.",
]
s = s.replace("__ALT__", dj(ALT))

NOTE = (f"하루·초파리·주판봇·X1~X3 그림: 캐릭터 팩 <a href=\"https://adminmrobo.github.io/fruitfly-lab-expressions/\">fruitfly-lab-expressions</a>(X1~X3는 아직 공개 전이라 실루엣). "
        f"모든 숫자는 <code>tools/experiment.py</code>(시드 11)를 실행한 결과입니다(숨은 동네와 맞은 정도 K-means {f3(K['ari'])} → DBSCAN {f3(DB['ari'])} · 고립 숲 {I['hit']}/{I['flagged']} · PCA 축 2개 {f3(PC['two'])}). "
        "하숙집 400채는 <b>랩타운 하숙집 · 예시 데이터</b>로, 실제 동네가 아닙니다. 동네 이름표는 모델에 주지 않고 마지막 비교에만 썼습니다. 무리 색은 비교하기 쉽게 동네 색에 맞춰 칠했습니다.")
s = s.replace("__NOTE__", NOTE)
FOOT = ("원작 아이디어: 고전 머신러닝 인포그래픽 카드(MindFrame Labs 표기)의 비지도학습 주제를 EP.07 지도학습의 짝으로 다시 구성했습니다. 원본 그림·숫자·로고는 쓰지 않았고, 하숙집 예시 데이터를 새로 만들어 다시 계산했습니다.\n"
        "  · 연표: Pearson 1901 (PCA) · Ward 1963 (계층 군집) · MacQueen 1967 (K-means) · Dempster, Laird &amp; Rubin 1977 (EM) · Rousseeuw 1987 (실루엣) · Ester, Kriegel, Sander &amp; Xu 1996 (DBSCAN) · Liu, Ting &amp; Zhou 2008 (Isolation Forest)")
s = s.replace("__FOOT__", FOOT)

lines = json.load(open("data/haru_lines.json", encoding="utf-8"))
comic = json.load(open("data/comic.json", encoding="utf-8"))            # 0번 파트: 만화로 보는 상황
lines = [{"t": comic["t"], "code": [], "lines": [[x, x] for x in comic["lines"]]}] + lines
exp = [comic["exp"]] + json.load(open("data/haru_exp.json", encoding="utf-8"))
comic["img"] = [x if os.path.exists(f"images/comic/{x}.webp") else None for x in comic["img"]]   # 아직 없는 그림은 표지로 대신
head = (f"const COMIC={json.dumps({k: comic[k] for k in ('img', 'faces', 'alt')}, ensure_ascii=False)},"
        f"COMIC_BASE='images/comic/',COVER_SRC='images/cover.webp';\n")
s = s.replace("__COMIC__", head + open("tools/comic.js", encoding="utf-8").read())
s = s.replace("__EXP__", json.dumps(exp))

cards = [
    {"name": "몇 무리가 맞나", "val": f"k={bk} · {f3(K['sil'][bk])}", "note": "K-means · 실루엣 점수", "col": "plain"},
    {"name": "묶음 나무", "val": f"{len(Wd['merges'])}번", "note": "와드 · 가까운 둘부터 합침", "col": "sum"},
    {"name": "촘촘함으로", "val": f3(DB["ari"]), "note": f"DBSCAN · 회색 {DB['noise']}채", "col": "sum"},
    {"name": "확률 구름", "val": f"{G['unsure']}채", "note": "가우시안 혼합 · 애매한 집", "col": "drop"},
    {"name": "홀로 남는 집", "val": f"{I['hit']} / {I['flagged']}", "note": "고립 숲 · 진짜 외딴 집", "col": "cyan"},
    {"name": "동네 지도", "val": f3(PC["two"]), "note": "PCA · 축 2개가 남긴 몫", "col": "vio"},
]
lab = "https://adminmrobo.github.io/ahn_boat_lab_town/haru3d.html"
end = {"title": "EP.09 CLEAR!", "sub": "가격표 없이 · 묶기와 줄이기 · 장면 다섯을 모두 봤어요", "cards": cards,
       "line": "완주! 정답 없이도 점들이 무리를 찾았어요. 이름을 붙이는 건 사람 몫이에요. X1, X2, X3도 고마워요!",
       "links": [["↺ 처음부터", ""], ["EP.07 지도학습 ↗", "https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/"], ["2층 실험실 ↗", lab]],
       "alt": f"EP.09 클리어: K-means 실루엣 k={bk} {f3(K['sil'][bk])}, 묶음 나무 {len(Wd['merges'])}번 합침, DBSCAN {f3(DB['ari'])}, 애매한 집 {G['unsure']}채, 고립 숲 {I['hit']}/{I['flagged']}, PCA {f3(PC['two'])}. X1·X2·X3가 차례로 인사합니다."}
s = s.replace("__END__", f"const END={json.dumps(end, ensure_ascii=False)};\n" + open("tools/end.js", encoding="utf-8").read())
s = s.replace("__SCRIPT__", dj(lines))
assert "__" not in "".join(x for x in ("__SCENES__", "__DATA__", "__ALT__") if x in s), "빈 자리 남음"
open("index.html", "w", encoding="utf-8").write(s)
print("index.html", len(s.encode()), "bytes")
