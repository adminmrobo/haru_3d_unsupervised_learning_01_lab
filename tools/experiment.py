"""EP.08 가격표가 사라진 하숙집 — 비지도학습 다섯 장면 재현 (시드 11)

랩타운 하숙집 400채 (예시 데이터). 가격표(정답 y)는 없다.
  x1 = 면적(m²), x2 = 역까지 걷는 시간(분), x3 = 지은 지 몇 년(연식)
  숨은 이름표: 동네 셋(역 앞 원룸촌 · 강변 초승달 골목 · 언덕 위 새 단지) + 외딴 집 10채
  숨은 이름표는 모델에게 주지 않고, 마지막에 맞춰 보는 데만 쓴다.

화면 좌표(0~12 눈금): s1 = (x1 − 40) / 10, s2 = x2 / 3, s3 = x3 × 0.3
세 축의 단위가 달라서, 모든 모델은 이 '눈금을 맞춘 좌표'로 거리를 잰다.

실행 (저장소 맨 위 폴더에서):  python3 tools/experiment.py  → data/unsupervised_run.json
"""
import json
import numpy as np
from sklearn.cluster import KMeans, DBSCAN, AgglomerativeClustering
from sklearn.mixture import GaussianMixture
from sklearn.ensemble import IsolationForest
from sklearn.decomposition import PCA
from sklearn.metrics import silhouette_score, adjusted_rand_score
from scipy.cluster.hierarchy import linkage, fcluster

SEED = 11
rng = np.random.default_rng(SEED)
r3 = lambda v: float(round(float(v), 3))

# ---------- 1. 데이터: 동네 셋 + 외딴 집 ----------
NA, NB, NC, NO = 140, 120, 130, 10
A = rng.normal([2.5, 1.5, 3.0], [.7, .525, .7], (NA, 3))                       # 역 앞 원룸촌: 작고 가깝고 새 집
B = rng.normal([9.5, 7.0, 3.5], [.7, .525, .7], (NB, 3))                       # 언덕 위 새 단지: 넓고 멀고 비교적 새 집
th = rng.uniform(.05 * np.pi, 1.05 * np.pi, NC)                                # 강변 초승달 골목: 휜 띠, 오래된 집이 많음
C = np.c_[6.0 + 4.0 * np.cos(th), 4.5 + 1.0 * np.sin(th), 9.0 - 4.0 * np.sin(th)] + rng.normal(0, .25, (NC, 3))
O = []
P0 = np.r_[A, B, C]
while len(O) < NO:                                                             # 외딴 집: 어느 동네와도 멀리
    q = rng.uniform([0, 0, 0], [12, 10, 12])
    if np.min(np.linalg.norm(P0 - q, axis=1)) > 2.4 and all(np.linalg.norm(q - o) > 2 for o in O):
        O.append(q)
S = np.r_[A, C, B, np.array(O)]
S = np.clip(S, [0, 0, 0], [12, 10, 12])
hood = np.r_[np.zeros(NA), np.ones(NC), 2 * np.ones(NB), -np.ones(NO)].astype(int)   # 0 원룸촌, 1 초승달, 2 언덕, -1 외딴 집
perm = rng.permutation(len(S)); S, hood = S[perm], hood[perm]
N = len(S)
x1 = np.round(40 + S[:, 0] * 10); x2 = np.round(S[:, 1] * 3); x3 = np.round(S[:, 2] / .3)
S = np.c_[(x1 - 40) / 10, x2 / 3, x3 * .3]                                     # 반올림한 장부 값으로 다시
mask = hood >= 0
ari = lambda lab: r3(adjusted_rand_score(hood[mask], lab[mask]))              # 동네 셋만으로 맞춰 봄
ari_all = lambda lab: r3(adjusted_rand_score(hood, lab))

# ---------- 2. K-means: 몇 무리가 맞나 ----------
ks = list(range(2, 9))
inertia, sil = {}, {}
for k in ks:
    km = KMeans(k, n_init=10, random_state=SEED).fit(S)
    inertia[str(k)] = r3(km.inertia_); sil[str(k)] = r3(silhouette_score(S, km.labels_))
best_k = int(max(ks, key=lambda k: sil[str(k)]))
km3 = KMeans(3, n_init=10, random_state=SEED).fit(S)
km_lab = km3.labels_
# 초승달 골목이 몇 무리로 쪼개졌나
crescent_split = {str(int(v)): int(np.sum((hood == 1) & (km_lab == v))) for v in np.unique(km_lab)}

# ---------- 3. 계층적 군집 (Ward): 묶음 나무 ----------
Z = linkage(S, "ward")
heights = Z[:, 2]
cut = {}
for k in (2, 3, 4, 5, 6):
    cut[str(k)] = r3((heights[-k] + heights[-k + 1]) / 2) if k > 1 else None
ward3 = fcluster(Z, 3, "maxclust") - 1
jumps = [r3(h) for h in heights[-8:]]                                          # 마지막 여덟 번 합칠 때의 높이

# ---------- 4. DBSCAN: 촘촘한 곳끼리 ----------
EPS, MINS = 1.1, 4
db = DBSCAN(eps=EPS, min_samples=MINS).fit(S)
db_lab = db.labels_
db_k = int(len(set(db_lab)) - (1 if -1 in db_lab else 0))
db_noise = int(np.sum(db_lab == -1))
db_noise_planted = int(np.sum((db_lab == -1) & (hood == -1)))
core = np.zeros(N, int); core[db.core_sample_indices_] = 1

# ---------- 5. 가우시안 혼합: 확률 구름 ----------
bic = {}
for k in range(1, 7):
    bic[str(k)] = r3(GaussianMixture(k, covariance_type="full", n_init=3, random_state=SEED).fit(S).bic(S))
gm = GaussianMixture(3, covariance_type="full", n_init=5, random_state=SEED).fit(S)
gm_p = gm.predict_proba(S); gm_lab = gm_p.argmax(1)
unsure = int(np.sum(gm_p.max(1) < .9))
ell = []
for m, cv in zip(gm.means_, gm.covariances_):
    val, vec = np.linalg.eigh(cv)
    ell.append({"mean": [r3(v) for v in m], "axes": [[r3(v) for v in vec[:, i] * 2 * np.sqrt(val[i])] for i in range(3)]})   # 2 표준편차 타원체
bic_best = int(min(bic, key=lambda k: bic[k]))

# ---------- 6. 고립 숲: 홀로 남는 집 ----------
iso = IsolationForest(n_estimators=200, contamination=NO / N, random_state=SEED).fit(S)
iso_score = -iso.score_samples(S)                                              # 클수록 이상함
iso_flag = iso.predict(S) == -1
iso_hit = int(np.sum(iso_flag & (hood == -1)))
# 평균 칼질 횟수(경로 길이): 외딴 집 vs 동네 집
def path_len(tree, X):
    t = tree.tree_; out = []
    for x in X:
        n, d = 0, 0
        while t.children_left[n] != -1:
            n = t.children_left[n] if x[t.feature[n]] <= t.threshold[n] else t.children_right[n]; d += 1
        out.append(d)
    return np.array(out)
plen = np.mean([path_len(e, S[:, f]) for e, f in zip(iso.estimators_, iso.estimators_features_)], 0)
cuts_out, cuts_in = r3(plen[hood == -1].mean()), r3(plen[hood >= 0].mean())
# 한 그루로 외딴 집 하나와 동네 집 하나를 차례로 쪼개는 모습 (상자 기록)
def cut_boxes(tree, feats, x):
    t = tree.tree_; n = 0; lo, hi = [0., 0., 0.], [12., 10., 12.]; out = []
    while t.children_left[n] != -1:
        f = int(feats[t.feature[n]]); thv = float(t.threshold[n])
        if x[f] <= thv: hi[f] = thv; n = t.children_left[n]
        else: lo[f] = thv; n = t.children_right[n]
        out.append([f, r3(thv), [r3(v) for v in lo], [r3(v) for v in hi]])
    return out
oi = int(np.where(hood == -1)[0][np.argmax(iso_score[hood == -1])])
ii = int(np.argmin(np.linalg.norm(S - S[hood == 0].mean(0), axis=1)))
e0, f0 = iso.estimators_[0], iso.estimators_features_[0]
demo = {"odd": oi, "odd_cuts": cut_boxes(e0, f0, S[oi]), "home": ii, "home_cuts": cut_boxes(e0, f0, S[ii])}

# ---------- 7. PCA: 동네 지도 (3 → 2) ----------
pca = PCA(3).fit(S)
P2 = pca.transform(S)[:, :2]
evr = [r3(v) for v in pca.explained_variance_ratio_]

pick = int(np.where(hood == 1)[0][np.argmin(np.linalg.norm(S[hood == 1] - [6.0, 5.5, 5.0], axis=1))])   # 2장면 예시 집: 휜 골목 꼭대기쯤
run = {
    "seed": SEED, "n": N, "n_out": NO, "pick": pick,
    "rows": [[int(a), int(b), int(c), int(h)] for a, b, c, h in zip(x1, x2, x3, hood)],
    "kmeans": {"inertia": inertia, "sil": sil, "best_k": best_k, "lab": [int(v) for v in km_lab],
               "centers": [[r3(v) for v in m] for m in km3.cluster_centers_], "ari": ari(km_lab), "crescent_split": crescent_split},
    "ward": {"merges": [[int(a), int(b), r3(h)] for a, b, h, _ in Z], "cut": cut, "jumps": jumps, "lab": [int(v) for v in ward3], "ari": ari(ward3)},
    "dbscan": {"eps": EPS, "min_samples": MINS, "k": db_k, "noise": db_noise, "noise_planted": db_noise_planted,
               "lab": [int(v) for v in db_lab], "core": [int(v) for v in core], "ari": ari(db_lab), "ari_all": ari_all(db_lab)},
    "gmm": {"bic": bic, "bic_best": bic_best, "lab": [int(v) for v in gm_lab], "pmax": [r3(v) for v in gm_p.max(1)], "p": [[r3(v) for v in row] for row in gm_p],
            "unsure": unsure, "ell": ell, "ari": ari(gm_lab)},
    "iso": {"score": [r3(v) for v in iso_score], "flag": [int(v) for v in iso_flag], "hit": iso_hit, "flagged": int(iso_flag.sum()),
            "cuts_out": cuts_out, "cuts_in": cuts_in, "demo": demo},
    "pca": {"evr": evr, "two": r3(sum(evr[:2])), "xy": [[r3(a), r3(b)] for a, b in P2],
            "comp": [[r3(v) for v in row] for row in pca.components_], "mean": [r3(v) for v in pca.mean_]},
    "hood_n": {"원룸촌": NA, "초승달": NC, "언덕": NB, "외딴": NO},
}
json.dump(run, open("data/unsupervised_run.json", "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
print("kmeans sil", sil, "best", best_k, "ari3", run["kmeans"]["ari"], "crescent", crescent_split)
print("inertia", inertia)
print("ward ari", run["ward"]["ari"], "jumps", jumps)
print("dbscan k", db_k, "noise", db_noise, "planted in noise", db_noise_planted, "ari", run["dbscan"]["ari"], run["dbscan"]["ari_all"])
print("gmm bic", bic, "best", bic_best, "ari", run["gmm"]["ari"], "unsure", unsure)
print("iso hit", iso_hit, "/", NO, "flagged", int(iso_flag.sum()), "cuts", cuts_out, cuts_in, "demo len", len(demo["odd_cuts"]), len(demo["home_cuts"]))
print("pca evr", evr, "two", run["pca"]["two"])
