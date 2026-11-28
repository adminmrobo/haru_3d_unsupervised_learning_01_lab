"""대사 원본 → data/haru_lines.json · data/haru_exp.json · data/comic.json
화자는 표정 키로 정한다: 접두어 없음 = 조수 하루, fly_ = 초파리 연구원, jup_ = 주판봇.
숫자는 모두 data/unsupervised_run.json(시드 11)에서 온 값이다. 아래 check()가 길이·숫자 개수·금지 표현을 점검한다."""
import json, re

R = json.load(open("data/unsupervised_run.json", encoding="utf-8"))
K, W, DB, G, I, PC = R["kmeans"], R["ward"], R["dbscan"], R["gmm"], R["iso"], R["pca"]
f3 = lambda v: f"{v:.3f}"
pk = R["rows"][R["pick"]]
demo = I["demo"]
cres = sorted(K["crescent_split"].values(), reverse=True)

COMIC = {
    "t": "만화로 보는 상황", "code": [],
    "img": ["c1_wind", "c2_blank", "c3_newcol", "c4_gray"],
    "faces": [["f_haru"], ["f_fly", "f_jup"], ["f_x2", "f_haru"], ["f_haru", "f_x1", "f_x2", "f_x3"]],
    "exp": ["surprise", "fly_think", "point", "sparkle"],
    "lines": [
        "앗, 창문 바람에 하숙집 장부의 가격표가 전부 날아갔어요!",
        "정답이 없는데 뭘 배워요? 맞았는지 확인도 못 하잖아요.",
        "X2가 새 열을 들고 왔어요. 방 수 대신 '역까지 걷는 시간'이래요.",
        "정답이 없으면… 점들이 스스로 무리를 이루는지 보면 돼요!",
    ],
    "alt": "만화 4장: 창문 바람에 하숙집 장부의 가격표 쪽지들이 날아가 당황한 하루, 빈 가격 열을 보며 갸웃하는 초파리와 주판봇, 실루엣 식구 X2가 '역까지 걷는 시간' 열을 들고 온 장면, 회색 점구름 앞에서 눈이 반짝이는 하루와 바닥에 자라나는 좌표 격자.",
}

PARTS = [
    ("인트로: 가격표가 사라졌어요", [], [
        ("happy", "안녕하세요, 조수 하루예요. 오늘 장부엔 가격표가 하나도 없어요."),
        ("fly_think", "정답 색이 없으니 점이 전부 회색이네요. 이걸로 뭘 해요?"),
        ("point", "점들이 스스로 무리를 이루는지 찾아요. 이게 비지도학습이에요."),
        ("jup_proud", "딸깍! 끝까지 보면 회색 점들이 세 가지 색으로 물들어요."),
    ]),
    ("가격표 없는 점", [1, 2], [
        ("jup_point", "장부 한 줄은 여전히 집 한 채예요. 다만 가격 열이 비었어요."),
        ("point", "X2가 새 열을 가져왔어요. 방 수 대신 역까지 걷는 시간이에요."),
        ("neutral", f"면적, 걷는 시간, 연식. 이 집은 ({pk[0]}, {pk[1]}, {pk[2]}) 점이에요."),
        ("think", "단위가 제각각이라 세 축의 눈금을 비슷하게 맞췄어요. 거리를 재야 하거든요."),
    ]),
    ("몇 무리가 맞나 (K-means)", [3, 4], [
        ("jup_proud", "제 차례! 중심을 놓고 가까운 집끼리 묶는 K-means예요. 딸깍!"),
        ("fly_think", "그런데 무리가 몇 개인지는 누가 정해요? 정답도 없는데요."),
        ("point", "무리 수를 바꿔 가며 실루엣 점수를 재요. 제 무리와 가깝고 옆 무리와 멀수록 커요."),
        ("cheer", f"무리 셋일 때 {f3(K['sil'][str(K['best_k'])])}으로 가장 높아요. 셋으로 나눠 볼게요."),
        ("fly_surprise", "어? 휜 골목이 반으로 갈려서 절반이 언덕 단지에 붙었어요."),
        ("jup_sweat", "땀 픽셀… 중심 하나로 둥글게 묶으니 휜 무리는 못 따라가요."),
    ]),
    ("묶음 나무 (계층적 군집)", [5], [
        ("think", "이번엔 중심 없이, 가장 가까운 두 무리부터 하나씩 합쳐 볼게요."),
        ("point", "X2, 위쪽 축을 또 빌려줄래요? 합친 높이로 나무를 세울게요."),
        ("neutral", "가지를 어느 높이에서 자르느냐에 따라 무리 수가 정해져요."),
        ("fly_think", "셋이 되게 잘라도 휜 골목은 또 둘로 갈리네요."),
    ]),
    ("촘촘함으로 묶기 (DBSCAN)", [6], [
        ("point", "이번엔 모양 대신 촘촘함을 봐요. 집마다 작은 공을 씌워요."),
        ("neutral", f"공 반지름은 {DB['eps']}, 공 안에 자기까지 {DB['min_samples']}채가 있으면 촘촘한 집이에요."),
        ("cheer", "촘촘한 집끼리 이어 가니 휜 골목도 끊기지 않고 한 무리가 돼요!"),
        ("fly_surprise", f"어디에도 안 이어진 {DB['noise']}채는 회색이에요. 외딴 집 {DB['noise_planted']}채가 다 들어 있어요."),
    ]),
    ("확률 구름 (가우시안 혼합)", [7], [
        ("jup_neutral", "이번엔 무리마다 타원 구름을 씌울게요. 가우시안 혼합이에요."),
        ("point", "집마다 구름 셋에 속할 확률이 나와요. 셋을 더하면 1이에요."),
        ("think", f"가장 큰 확률도 0.9가 안 되는 애매한 집이 {G['unsure']}채예요. 모두 휜 골목에 있어요."),
        ("fly_think", "구름도 둥근 모양이라, 휜 골목은 결국 둘로 갈리네요."),
    ]),
    ("홀로 남는 집 (고립 숲)", [8], [
        ("fly_proud", "외딴 집은 제가 찾을래요. 아무 데나 칼질해서 상자를 쪼개요."),
        ("point", f"외딴 집은 칼질 {len(demo['odd_cuts'])}번 만에 혼자 남았어요. 동네 집은 {len(demo['home_cuts'])}번 걸렸어요."),
        ("cheer", f"빨리 혼자 남는 {I['flagged']}채를 짚었더니 {I['hit']}채가 진짜 외딴 집이에요."),
        ("fly_think", "나머지 둘은 동네 끝자락 집이에요. 외딴 집과 가장자리는 헷갈려요."),
    ]),
    ("동네 지도 (PCA)", [9], [
        ("jup_point", "마지막은 지도예요. 3차원 점을 2차원 종이에 눕혀 볼게요."),
        ("point", "점이 가장 길게 퍼진 방향을 첫 축, 그다음 방향을 둘째 축으로 세워요."),
        ("cheer", f"축 두 개만 남겨도 퍼진 정도의 {f3(PC['two'])}가 남아요. 무리 색도 그대로예요."),
        ("think", "묶기와 줄이기, 비지도학습의 두 갈래가 한 지도에서 만났어요."),
    ]),
    ("연표 · 코드 · 결과", [], [
        ("jup_point", "와드의 묶음 나무는 1963년, K-means는 1967년 매퀸이에요."),
        ("fly_point", "DBSCAN은 1996년, 고립 숲은 2008년에 나왔어요."),
        ("point", "다섯 장면의 결과를 한 표에 모았어요. 줄마다 해당 코드가 켜져요."),
    ]),
    ("정리와 대가", [10], [
        ("cheer", "이제 숨겨 둔 동네 이름표를 열어요. 원룸촌, 휜 골목, 언덕 단지예요."),
        ("point", "맞은 정도가 1이면 이름표와 똑같이 묶은 것, 0이면 아무렇게나예요."),
        ("fly_surprise", f"둥글게 묶은 K-means는 {f3(K['ari'])}, 촘촘함으로 묶은 DBSCAN은 {f3(DB['ari'])}이에요."),
        ("think", "대가도 있어요. 눈금 맞추기, 무리 모양 고르기, 이름 붙이기는 사람 몫이에요."),
        ("wink", "다음 실험에서 또 만나요. X1, X2, X3도 고마워요!"),
    ]),
]

BANNED = ["사다리", "관통", "칸", "완벽", "무조건", "수포자", "통포자"]   # 지침서 5.3 금지 표현 (낱말을 그대로 적지 않으려고 유니코드로)
def check():
    n, bad, who = 0, [], {"haru": 0, "fly": 0, "jup": 0}
    allines = [(e, s) for _, _, ls in PARTS for e, s in ls] + list(zip(COMIC["exp"], COMIC["lines"]))
    for ex, s in allines:
        n += 1; who["fly" if ex.startswith("fly_") else "jup" if ex.startswith("jup_") else "haru"] += 1
        t = re.sub(r"[xX][123]", "", s)
        nums = re.findall(r"\d[\d,]*\.?\d*", t)
        if len(s) > 66: bad.append(("길이", len(s), s))
        if len(nums) > 2 and not re.search(r"\(\d+, \d+, \d+\)", s): bad.append(("숫자", nums, s))
        for w in BANNED:
            if w in s: bad.append(("금지", w, s))
    return n, bad, who

n, bad, who = check()
print("대사", n, "개(만화 포함) · 화자", who, "· 점검", bad or "통과")
json.dump([{"t": t, "code": c, "lines": [[s, s] for _, s in ls]} for t, c, ls in PARTS],
          open("data/haru_lines.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
json.dump([[e for e, _ in ls] for _, _, ls in PARTS], open("data/haru_exp.json", "w"))
json.dump(COMIC, open("data/comic.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
