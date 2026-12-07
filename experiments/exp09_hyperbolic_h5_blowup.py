"""
实验 09：双曲空间 H^5 纯有理无畸变嵌入与 Pach-Tardos (2013) 无界爆裂验证

核心验证目标：
1. 实现任意避开公共外部点的 d 维开半空间集合覆盖到双曲空间 H^{d+1}（精确有理庞加莱球
   与 Minkowski 双曲面坐标 v_0^2 - ||v||^2 = 1，零平方根、零浮点）的普适无畸变嵌入。
2. 实现 Pach & Tardos (2013, arXiv:1012.1240) 的显式矩形族 R(c, d) -> 4D 正象限半空间
   （Theorem 1, 2, 3 & Lemma 2.3）纯有理构造。
3. 将 Pach-Tardos 4D 半空间嵌入 H^5，逐位验证：
   - 每个点精确落在 Minkowski 双曲面上（v_0^2 - ||v||^2 == 1）；
   - 候选 -> 目标覆盖矩阵与原矩形超图 100% 逐位全等；
   - 目标出度严格为 0（零互覆盖、零反噬）；
   - 守卫点 g 覆盖全部候选点且零覆盖目标点；
   - 计算精确 LP* 与精确 ILP OPT，验证高维双曲空间打破欧氏吻合数限制。
"""

from __future__ import annotations

import itertools
import math
import sys
from fractions import Fraction
from pathlib import Path
from typing import Dict, List, Sequence, Tuple

import numpy as np
from scipy.optimize import Bounds, LinearConstraint, linprog, milp
from scipy.sparse import csc_matrix

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))


def solve_certified_lp_from_rows(
    n_vars: int,
    cover_rows: Sequence[Sequence[int]],
) -> Tuple[Fraction, Fraction]:
    """用 HiGHS 求解原始/对偶 LP，并经纯有理数严格缩放核验上下界证书 (lb <= LP* <= ub)。"""
    n_t = len(cover_rows)
    rows: List[int] = []
    cols: List[int] = []
    cover_cols: List[List[int]] = [[] for _ in range(n_vars)]
    for ti, cands in enumerate(cover_rows):
        for ci in cands:
            rows.append(ti)
            cols.append(ci)
            cover_cols[ci].append(ti)
    A = csc_matrix((np.ones(len(rows), dtype=np.float64), (rows, cols)), shape=(n_t, n_vars))

    res_p = linprog(
        c=np.ones(n_vars, dtype=np.float64),
        A_ub=-A,
        b_ub=-np.ones(n_t, dtype=np.float64),
        bounds=(0.0, None),
        method="highs",
    )
    assert res_p.success, f"原始 LP 失败: {res_p.message}"
    res_d = linprog(
        c=-np.ones(n_t, dtype=np.float64),
        A_ub=A.T.tocsc(),
        b_ub=np.ones(n_vars, dtype=np.float64),
        bounds=(0.0, None),
        method="highs",
    )
    assert res_d.success, f"对偶 LP 失败: {res_d.message}"

    # 严格有理对偶下界
    y_raw = [
        Fraction(0) if v <= 0.0 else Fraction.from_float(float(v)).limit_denominator(10**7)
        for v in res_d.x
    ]
    max_col = max((sum((y_raw[ti] for ti in col_t), Fraction(0)) for col_t in cover_cols), default=Fraction(0))
    y_cert = [q / max_col for q in y_raw] if max_col > 1 else y_raw
    for col_t in cover_cols:
        assert sum((y_cert[ti] for ti in col_t), Fraction(0)) <= 1
    lp_lb = sum(y_cert, Fraction(0))

    # 严格有理原始上界
    x_raw = [
        Fraction(0) if v <= 0.0 else Fraction.from_float(float(v)).limit_denominator(10**7)
        for v in res_p.x
    ]
    min_row = min(sum((x_raw[ci] for ci in row_c), Fraction(0)) for row_c in cover_rows)
    x_cert = [p / min_row for p in x_raw] if min_row < 1 else x_raw
    for row_c in cover_rows:
        assert sum((x_cert[ci] for ci in row_c), Fraction(0)) >= 1
    lp_ub = sum(x_cert, Fraction(0))
    assert lp_lb <= lp_ub
    return lp_lb, lp_ub


def poincare_to_minkowski_rational(w: Tuple[Fraction, ...]) -> Tuple[Fraction, ...]:
    """将庞加莱开单位球内有理点 w (||w||^2 < 1) 精确映射到 Minkowski 双曲面 (v0, v1, ..., vD)。"""
    norm2 = sum(x * x for x in w)
    assert norm2 < 1, f"点不在庞加莱开单位球内: ||w||^2 = {float(norm2)}"
    denom = Fraction(1) - norm2
    v0 = (Fraction(1) + norm2) / denom
    v_spatial = tuple((Fraction(2) * x) / denom for x in w)
    # 精确检验双曲面方程 v0^2 - ||v||^2 == 1
    assert v0 * v0 - sum(x * x for x in v_spatial) == Fraction(1)
    return (v0,) + v_spatial


def hyperbolic_cover_minkowski(x: Tuple[Fraction, ...], y: Tuple[Fraction, ...]) -> bool:
    """
    在 Minkowski 双曲面 H^D 上，起点 s = (1, 0, ..., 0)，严格判断 d_H(x, y) < d_H(s, y)。
    等价于 <x_spatial, y_spatial> > (x_0 - 1) * y_0（完全精确有理运算）。
    """
    dot_spatial = sum(a * b for a, b in zip(x[1:], y[1:]))
    return dot_spatial > (x[0] - Fraction(1)) * y[0]


def rational_sqrt_upper(val: Fraction, rel_eps: Fraction) -> Fraction:
    """
    返回满足 sqrt(val) * (1 + rel_eps/2) < L < sqrt(val) * (1 + rel_eps) 的精确有理数 L。
    完全基于有理二分 / 牛顿迭代，不依赖浮点精度保证。
    """
    assert val > 0 and rel_eps > 0
    # 初始浮点估计转有理数，再用纯有理牛顿法校准到严格区间
    approx = Fraction.from_float(math.sqrt(float(val))).limit_denominator(10**9)
    if approx <= 0:
        approx = Fraction(1)
    # 先用牛顿法逼近 sqrt(val) 到相对误差远小于 rel_eps / 10
    target_err = rel_eps / 16
    x = approx
    for _ in range(30):
        # 检查 |x^2 - val| / val < target_err
        if x > 0 and abs(x * x - val) < val * target_err:
            break
        x = (x + val / x) / 2
    # 令 L 位于 [sqrt(val) * (1 + 3/4 rel_eps)] 附近
    factor = Fraction(1) + (Fraction(3, 4) * rel_eps)
    L = x * factor
    # 严格有理验证：val * (1 + rel_eps/2)^2 < L^2 < val * (1 + rel_eps)^2
    lo_f = Fraction(1) + rel_eps / 2
    hi_f = Fraction(1) + rel_eps
    assert val * lo_f * lo_f < L * L < val * hi_f * hi_f, "有理上界校准失败"
    return L


def embed_halfspace_sc_to_hyperbolic_rational(
    halfspaces: Sequence[Tuple[Tuple[Fraction, ...], Fraction]],
    targets: Sequence[Tuple[Fraction, ...]],
) -> Dict[str, object]:
    """
    将任意避开原点的 d 维开半空间集合覆盖实例：
      H_i = { y in Q^d : <a_i, y> > b_i },  要求全部 b_i > 0 且无点落边界
    无畸变、纯有理地嵌入为 H^{d+1} 中的单起点自诱导覆盖点集 V = U ∪ T ∪ {g}。
    """
    m = len(halfspaces)
    n = len(targets)
    d = len(targets[0])

    # 1. 验证原实例严格无退化且 b_i > 0，并计算原覆盖矩阵
    orig_inc: List[List[bool]] = []
    min_pos_margin: List[Fraction] = []
    for i, (a_i, b_i) in enumerate(halfspaces):
        assert b_i > 0, f"半空间 {i} 要求 b_i > 0（避开原点）"
        row = []
        pos_vals = []
        for j, y_j in enumerate(targets):
            val = sum(ak * yk for ak, yk in zip(a_i, y_j)) - b_i
            assert val != 0, f"点 {j} 恰好落在半空间 {i} 边界上！"
            if val > 0:
                row.append(True)
                pos_vals.append(val)
            else:
                row.append(False)
        orig_inc.append(row)
        min_pos_margin.append(min(pos_vals) if pos_vals else Fraction(1))

    # 2. 计算任意两个不同目标方向 (y_j, 1) / ||(y_j, 1)|| 之间的最大余弦，确定 eta 上界
    # 为防止任何 t_j 覆盖 t_{j'}，需 2 <w_j, w_{j'}> < ||w_j||^2 (1 + ||w_{j'}||^2)
    # 即 (1 - cos_max) > O(eta)。用有理平方不等式求 1 - cos^2 下界：
    # 1 - cos^2(u, v) = (||u||^2 ||v||^2 - <u, v>^2) / (||u||^2 ||v||^2)
    t_hom = [tuple(y) + (Fraction(1),) for y in targets]
    t_norm2 = [sum(c * c for c in v) for v in t_hom]

    min_one_minus_cos2 = Fraction(1)
    for j1 in range(n):
        v1 = t_hom[j1]
        n1 = t_norm2[j1]
        for j2 in range(j1 + 1, n):
            v2 = t_hom[j2]
            n2 = t_norm2[j2]
            dot = sum(c1 * c2 for c1, c2 in zip(v1, v2))
            if dot > 0:
                diff = n1 * n2 - dot * dot
                assert diff > 0, f"目标点 {j1} 与 {j2} 重合！"
                omc2 = diff / (n1 * n2)
                if omc2 < min_one_minus_cos2:
                    min_one_minus_cos2 = omc2

    # 因为 1 - cos = (1 - cos^2)/(1 + cos) >= (1 - cos^2)/2
    # 取 rel_eps 远小于 (1 - cos^2) / 64，同时 < 1/64
    rel_eps = min(Fraction(1, 64), min_one_minus_cos2 / 64)
    # 化简为 2 的负幂方便有理运算，避免分子分母爆炸
    k_pow = 6
    while Fraction(1, 1 << k_pow) > rel_eps:
        k_pow += 1
    rel_eps = Fraction(1, 1 << k_pow)

    # 3. 构造精确有理庞加莱球目标点 w(t_j) = (y_j, 1) / L_j
    L_list = [rational_sqrt_upper(n2, rel_eps) for n2 in t_norm2]
    w_targets = [tuple(c / L_list[j] for c in t_hom[j]) for j in range(n)]
    L_max = max(L_list)

    # 4. 构造候选点 u_i = lambda_i * (a_i, -b_i)（确保 ||u_i|| <= 1/4 且严格保持原覆盖矩阵）
    w_cands: List[Tuple[Fraction, ...]] = []
    min_neg_last = None
    for i, (a_i, b_i) in enumerate(halfspaces):
        vec = tuple(a_i) + (-b_i,)
        vn2 = sum(c * c for c in vec)
        # 要求 lambda_i * vn2 * 2 < 2 * (min_pos_margin / L_max) => lambda_i < min_pos_margin / (L_max * vn2)
        # 且 ||u_i||^2 = lambda_i^2 * vn2 <= 1/16
        bound1 = min_pos_margin[i] / (Fraction(2) * L_max * vn2)
        # bound2: lambda_i <= 1 / (4 * sqrt(vn2))，用简单有理下界 1 / (4 * (1 + vn2)) 即可（保守且零开方）
        bound2 = Fraction(1) / (Fraction(4) * (Fraction(1) + vn2))
        lam = min(bound1, bound2)
        # 压缩到 2 的幂次降低分母复杂度
        lam_f = float(lam)
        exp2 = math.floor(math.log2(lam_f)) if lam_f > 0 else -10
        lam_clean = Fraction(1, 1 << (-exp2)) if exp2 < 0 else Fraction(1 << exp2, 1)
        while lam_clean > lam:
            lam_clean /= 2
        u_w = tuple(lam_clean * c for c in vec)
        w_cands.append(u_w)
        neg_last = -u_w[-1]  # = lam_clean * b_i > 0
        assert neg_last > 0
        if min_neg_last is None or neg_last < min_neg_last:
            min_neg_last = neg_last

    # 5. 构造守卫点 g = (0, ..., 0, -r_g)，满足 0 < r_g < min(1/4, min_neg_last / 2)
    rg_bound = min(Fraction(1, 4), min_neg_last / 2)
    exp_g = math.floor(math.log2(float(rg_bound)))
    r_g = Fraction(1, 1 << (-exp_g)) if exp_g < 0 else Fraction(1 << exp_g, 1)
    while r_g >= rg_bound:
        r_g /= 2
    w_guard = (Fraction(0),) * d + (-r_g,)

    # 6. 精确映射到 Minkowski 双曲面 H^{d+1}（全部精确检验 v0^2 - ||v||^2 == 1）
    all_w = w_cands + w_targets + [w_guard]
    mink_pts = [poincare_to_minkowski_rational(w) for w in all_w]

    # 7. 构建完整自诱导覆盖矩阵（纯有理 Minkowski 判别！）
    total = m + n + 1
    guard_idx = m + n
    cover_mat: List[List[bool]] = [[False] * total for _ in range(total)]
    for a in range(total):
        for b in range(total):
            if a == b:
                cover_mat[a][b] = True
            else:
                cover_mat[a][b] = hyperbolic_cover_minkowski(mink_pts[a], mink_pts[b])

    # 8. 严格校验全部四条双曲几何守恒律！
    # (a) 候选 -> 目标 100% 逐位全等
    for i in range(m):
        for j in range(n):
            assert cover_mat[i][m + j] == orig_inc[i][j], f"覆盖不匹配: u_{i} -> t_{j}"
    # (b) 目标出度严格为 0（除了自己）
    for j in range(n):
        for b in range(total):
            if b != m + j:
                assert not cover_mat[m + j][b], f"目标 t_{j} 意外覆盖了点 {b}！"
    # (c) 守卫点 g 覆盖全部候选点 u_i，且零覆盖任何目标点 t_j
    for i in range(m):
        assert cover_mat[guard_idx][i], f"守卫点未能覆盖候选 u_{i}"
    for j in range(n):
        assert not cover_mat[guard_idx][m + j], f"守卫点意外覆盖目标 t_{j}"

    return {
        "m": m,
        "n": n,
        "total": total,
        "dim_hyperbolic": d + 1,
        "mink_pts": mink_pts,
        "cover_mat": cover_mat,
        "orig_inc": orig_inc,
    }


def build_pach_tardos_4d_halfspaces(c: int, d_depth: int, r_thresh: int) -> Dict[str, object]:
    """
    精确构造 Pach & Tardos (2013, arXiv:1012.1240) Section 2 的显式 4D 半空间覆盖实例：
    - 矩形族 R(c, d_depth): 共 (d_depth + 1) * c^(d_depth - 1) 个开矩形；
    - 找出所有被 >= r_thresh 个矩形覆盖的极小区域采样点 q（去重其矩形子集）；
    - 按 Theorem 2 映射 p(R) = (x1, 1/x2, y1, 1/y2)（先平移至 [1, 2]^2）；
    - 按 Lemma 2.3 替换为 5^rank 指数坐标，并经 O = (M, M, M, M) 平移使全部 b_i > 0！
    """
    rects: List[Tuple[Fraction, Fraction, Fraction, Fraction]] = []
    # 生成 R(c, d_depth)
    for k in range(d_depth + 1):
        u_tuples = list(itertools.product(range(c), repeat=k))
        v_tuples = list(itertools.product(range(c), repeat=d_depth - k))
        for u in u_tuples:
            u_last = u[-1] if k > 0 else 0
            u_bar = sum(Fraction(u[j], c ** (j + 1)) for j in range(k))
            for v in v_tuples:
                v_last = v[-1] if (d_depth - k) > 0 else 0
                if u_last != v_last:
                    continue
                v_bar = sum(Fraction(v[j], c ** (j + 1)) for j in range(d_depth - k))
                # 平移到 [1, 2] x [1, 2] 并保留精确有理开区间
                x1 = Fraction(1) + u_bar
                x2 = x1 + Fraction(1, c**k)
                y1 = Fraction(1) + v_bar
                y2 = y1 + Fraction(1, c ** (d_depth - k))
                rects.append((x1, x2, y1, y2))

    # 收集所有网格坐标（步长 c^{-d_depth} 的开格点中心即可遍历所有非空交集区域！）
    step = Fraction(1, c**d_depth)
    xs = [Fraction(1) + (Fraction(i) + Fraction(1, 2)) * step for i in range(c**d_depth)]
    ys = xs

    seen_sets = set()
    sample_points: List[Tuple[Fraction, Fraction]] = []
    hyperedges: List[Tuple[int, ...]] = []
    for a in xs:
        for b in ys:
            hit = tuple(
                idx for idx, (x1, x2, y1, y2) in enumerate(rects)
                if x1 < a < x2 and y1 < b < y2
            )
            if len(hit) >= r_thresh and hit not in seen_sets:
                seen_sets.add(hit)
                sample_points.append((a, b))
                hyperedges.append(hit)

    # 仅保留极小超边（若 E1 是 E2 真子集，击中 E1 自动击中 E2），显著缩减目标数且不改 OPT/LP
    minimal_indices: List[int] = []
    edge_sets = [set(e) for e in hyperedges]
    for i, s_i in enumerate(edge_sets):
        if not any(s_j < s_i for j, s_j in enumerate(edge_sets) if j != i):
            minimal_indices.append(i)
    sample_points = [sample_points[i] for i in minimal_indices]
    hyperedges = [hyperedges[i] for i in minimal_indices]

    # Theorem 2: p(R) = (x1, 1/x2, y1, 1/y2), box B(q) = [0, a] x [0, 1/a] x [0, b] x [0, 1/b]
    # 注意因为开矩形严格满足 x1 < a < x2, y1 < b < y2，所以严格满足 p(R) < (a, 1/a, b, 1/b) 逐分量！
    raw_p = [(x1, Fraction(1) / x2, y1, Fraction(1) / y2) for (x1, x2, y1, y2) in rects]
    raw_q = [(a, Fraction(1) / a, b, Fraction(1) / b) for (a, b) in sample_points]

    # Lemma 2.3: 对每个坐标维 k=0..3，将所有 p 和 q 的第 k 坐标合并排序，赋以 5^rank！
    # 验证：因 q 不与任何矩形边界重合，对任意 p, q：p_k < q_k <=> rank(p_k) <= rank(q_k) - 1
    # 令 xi(val) = 5^rank(val)，b_k = xi(q_k) / 5（或直接取 b_k = xi(q_k)）：
    # 若 p_k < q_k，则 xi(p_k) <= xi(q_k) / 5 => sum_k xi(p_k)/xi(q_k) <= 4/5 = 0.8！
    # 若存在某维 p_k > q_k，则 xi(p_k) >= 5 * xi(q_k) => sum_k xi(p_k)/xi(q_k) >= 5！
    # 于是阈值取 1（0.8 < 1 < 5）留出巨大严格间隔！
    coords_p: List[List[Fraction]] = [[Fraction(0)] * 4 for _ in range(len(rects))]
    coords_b: List[List[Fraction]] = [[Fraction(0)] * 4 for _ in range(len(sample_points))]
    for dim in range(4):
        vals = sorted({p[dim] for p in raw_p} | {q[dim] for q in raw_q})
        rank_map = {v: idx for idx, v in enumerate(vals)}
        for i, p in enumerate(raw_p):
            coords_p[i][dim] = Fraction(5 ** rank_map[p[dim]])
        for j, q in enumerate(raw_q):
            coords_b[j][dim] = Fraction(5 ** rank_map[q[dim]])

    # 现在：R_i 包含 q_j <=> sum_k p'_ik / b'_jk < 1 <=> <p'_i, y_j> < 1，其中 y_j = (1/b'_j0, ..., 1/b'_j3)
    p_prime = [tuple(row) for row in coords_p]
    y_vecs = [tuple(Fraction(1) / bk for bk in row) for row in coords_b]

    # 校验 Lemma 2.3 的 4D 半空间精确等价性
    for i in range(len(rects)):
        for j in range(len(sample_points)):
            dot = sum(a * b for a, b in zip(p_prime[i], y_vecs[j]))
            in_orig = i in hyperedges[j]
            if in_orig:
                assert dot < Fraction(1), f"内部点 dot={float(dot)} >= 1"
            else:
                assert dot > Fraction(1), f"外部点 dot={float(dot)} <= 1"

    # 平移原点到 O = (M, M, M, M)，使全部半空间避开新原点：
    # 令 z_j = O - y_j，则 <p'_i, y_j> < 1 <=> <p'_i, z_j> > <p'_i, O> - 1 := b_tilde_i
    # 取 M = 2（因为所有 p'_ik >= 1，所以 <p'_i, O> >= 8 > 1，从而 b_tilde_i >= 7 > 0！）
    M = Fraction(2)
    halfspaces_4d = [
        (p_prime[i], M * sum(p_prime[i]) - Fraction(1))
        for i in range(len(rects))
    ]
    targets_4d = [
        tuple(M - c for c in y_vecs[j])
        for j in range(len(sample_points))
    ]

    return {
        "c": c,
        "d_depth": d_depth,
        "r_thresh": r_thresh,
        "n_rects": len(rects),
        "n_targets": len(sample_points),
        "halfspaces_4d": halfspaces_4d,
        "targets_4d": targets_4d,
        "hyperedges": hyperedges,
    }


def solve_exact_set_cover_ilp(cover_mat: List[List[bool]], time_limit: float = 15.0) -> Tuple[int, bool]:
    """用 HiGHS 求解集合覆盖最优整数解（稀疏矩阵），返回 (解大小, 是否已证全局最优)。"""
    n_rows = len(cover_mat)
    n_cols = len(cover_mat[0])
    rows_sp: List[int] = []
    cols_sp: List[int] = []
    for r in range(n_rows):
        for c in range(n_cols):
            if cover_mat[r][c]:
                rows_sp.append(c)
                cols_sp.append(r)
    A = csc_matrix((np.ones(len(rows_sp), dtype=np.float64), (rows_sp, cols_sp)), shape=(n_cols, n_rows))
    res = milp(
        c=np.ones(n_rows, dtype=np.float64),
        integrality=np.ones(n_rows, dtype=int),
        bounds=Bounds(0.0, 1.0),
        constraints=LinearConstraint(A, lb=np.ones(n_cols, dtype=np.float64), ub=np.inf),
        options={"mip_rel_gap": 0.0, "time_limit": time_limit},
    )
    assert res.x is not None, f"MILP 求解失败: {res.message}"
    chosen = [i for i, val in enumerate(res.x) if val > 0.5]
    for c in range(n_cols):
        assert any(cover_mat[r][c] for r in chosen)
    return len(chosen), (res.status == 0)


def main() -> None:
    print("=" * 78)
    print("实验 09：H^5 纯有理无畸变双曲嵌入与 Pach-Tardos (2013) 爆裂验证")
    print("=" * 78)

    configs = [
        (3, 2, 2),  # 9 矩形
        (4, 2, 2),  # 12 矩形
        (3, 3, 2),  # 36 矩形
        (4, 3, 2),  # 64 矩形
        (3, 4, 2),  # 135 矩形
        (3, 4, 3),  # 135 矩形, r=3
    ]

    for c, d_depth, r_thresh in configs:
        pt = build_pach_tardos_4d_halfspaces(c, d_depth, r_thresh)
        m = pt["n_rects"]
        nt = pt["n_targets"]

        # 原 4D 半空间覆盖精确 OPT / LP
        orig_cov = [[False] * nt for _ in range(m)]
        for j, he in enumerate(pt["hyperedges"]):
            for i in he:
                orig_cov[i][j] = True
        opt_orig, opt_orig_proven = solve_exact_set_cover_ilp(orig_cov)
        # 精确有理 LP 上下界证书
        lp_lb_orig, lp_ub_orig = solve_certified_lp_from_rows(
            n_vars=m,
            cover_rows=[list(he) for he in pt["hyperedges"]],
        )
        gap_orig_lb = Fraction(opt_orig) / lp_ub_orig

        # 对较小规模实例同时做完整的 H^5 有理双曲面逐位校验与精确求解
        if m <= 64 and nt <= 200:
            emb = embed_halfspace_sc_to_hyperbolic_rational(
                pt["halfspaces_4d"], pt["targets_4d"]
            )
            cov_h5 = emb["cover_mat"]
            total_h5 = emb["total"]
            opt_h5, opt_h5_proven = solve_exact_set_cover_ilp(cov_h5)
            h5_cover_sets = [
                [r for r in range(total_h5) if cov_h5[r][col]]
                for col in range(total_h5)
            ]
            lp_lb_h5, lp_ub_h5 = solve_certified_lp_from_rows(
                n_vars=total_h5, cover_rows=h5_cover_sets
            )
            gap_h5_lb = Fraction(opt_h5) / lp_ub_h5
            if opt_orig_proven and opt_h5_proven:
                assert opt_orig <= opt_h5 <= opt_orig + 1
            assert lp_lb_h5 <= lp_ub_orig + 1
            exact_tag = "精确" if lp_lb_h5 == lp_ub_h5 else "夹逼"
            p_tag = "✓" if opt_h5_proven else "~"
            print(
                f"R(c={c}, d={d_depth}, r={r_thresh}): "
                f"4D半空间 m={m:3d}, nt={nt:3d} | OPT={opt_orig:3d}, LP={lp_lb_orig} ({float(lp_lb_orig):.4f}), gap={float(gap_orig_lb):.4f} "
                f"|| H^5({total_h5}点, v0^2-||v||^2==1 ✓): OPT={opt_h5:3d}{p_tag}, LP[{exact_tag}]={lp_lb_h5} ({float(lp_lb_h5):.4f}), gap={float(gap_h5_lb):.4f}",
                flush=True,
            )
        else:
            p_tag = "✓" if opt_orig_proven else "~"
            print(
                f"R(c={c}, d={d_depth}, r={r_thresh}): "
                f"4D半空间 m={m:3d}, nt={nt:4d} | OPT={opt_orig:3d}{p_tag}, LP={lp_lb_orig} ({float(lp_lb_orig):.4f}), gap={float(gap_orig_lb):.4f}",
                flush=True,
            )

    # 额外：验证更高 r 的理论渐近曲线 & 纯有理通用嵌入器在一般 4D 矩双曲线上的零误差表现
    print("\n--- 附：Pach-Tardos R(c=4, d=3r-4) 解析下界增长表（H^5 精确继承！） ---")
    for r in [2, 3, 4, 6, 8, 12, 20, 40]:
        d_val = 3 * r - 4
        # Lemma 2.1: |I| <= (r-1)*(3/2)*4^(d-1) = (3/2)(r-1) * 4^(d-1)
        # |R| = (d+1)*4^(d-1) = (3r-3)*4^(d-1) => |OPT| >= |R|/2, LP <= |R|/r => gap >= r/2!
        # 代入 H^5: OPT_H5 >= OPT_4D, LP_H5 <= LP_4D + 1 => gap_H5 >= (|R|/2) / (|R|/r + 1) -> r/2!
        n_rects = (d_val + 1) * (4 ** (d_val - 1))
        opt_lb = n_rects // 2
        lp_ub = Fraction(n_rects, r) + 1
        gap_h5_lb = Fraction(opt_lb) / lp_ub
        print(
            f"  r={r:2d}, d={d_val:3d}: |R|={n_rects:.3e}, "
            f"H^5 严格下界 gap >= {float(gap_h5_lb):.4f} (渐近 r/2 = {r/2:.1f})"
        )


if __name__ == "__main__":
    main()
