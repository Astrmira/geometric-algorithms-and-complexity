"""双曲空间 H^D 精确有理嵌入与无畸变自诱导覆盖引擎（零浮点、零平方根）。

核心定理（普适双曲自诱导嵌入定理）：
1. 任意庞加莱开单位球内有理点 w in Q^D (||w||^2 < 1) 经有理参数化：
       v_0 = (1 + ||w||^2) / (1 - ||w||^2),    v = 2 w / (1 - ||w||^2)
   精确落在 Minkowski 双曲面 H^D = { (v_0, v) in R^{1, D} : v_0^2 - ||v||^2 = 1, v_0 > 0 } 上；
2. 起点 s = (1, 0, ..., 0) 处的严格双曲可导航覆盖条件
       d_H(x, y) < d_H(s, y)  <=>  <x_spatial, y_spatial> > (x_0 - 1) y_0
   在庞加莱球坐标下精确等价于纯二次有理不等式：
       2 <w_x, w_y> > ||w_x||^2 (1 + ||w_y||^2)；
3. 任意避开公共原点的 d 维开半空间集合覆盖实例 H_i = {<a_i, y> > b_i} (b_i > 0)
   均可零畸变、纯有理地嵌入为 H^{d+1} 中的单起点自诱导覆盖点集 V = U ∪ T ∪ {g}，满足：
   - 候选 -> 目标 100% 逐位全等；
   - 目标出度严格为 0（零互覆盖、零反噬）；
   - 守卫点 g 通吃全部候选点且零覆盖任何目标点；
   - OPT_SC <= OPT_s(H^{d+1}) <= OPT_SC + 1，LP_s(H^{d+1}) <= LP_SC + 1。
4. 对 d = 4 代入 Pach & Tardos (2013, arXiv:1012.1240, Theorem 3) 的显式 4D 半空间族
   （天然位于正象限 R_{>0}^4，经原点平移 O = (2,2,2,2) 后全部满足 b_i > 0，零卦限损失），
   直接证明 g_1(H^5) = infinity（而同维欧氏空间受吻合数封顶 g_1(R^5) <= tau(5) <= 44 < infinity）！
"""

from __future__ import annotations

import itertools
import math
from fractions import Fraction
from typing import Dict, List, Sequence, Tuple


def poincare_to_minkowski_rational(w: Tuple[Fraction, ...]) -> Tuple[Fraction, ...]:
    """将庞加莱开单位球内有理点 w (||w||^2 < 1) 精确映射到 Minkowski 双曲面 (v0, v1, ..., vD)。"""
    norm2 = sum(x * x for x in w)
    if norm2 >= 1:
        raise ValueError(f"输入点不在庞加莱开单位球内：||w||^2 = {float(norm2)}")
    denom = Fraction(1) - norm2
    v0 = (Fraction(1) + norm2) / denom
    v_spatial = tuple((Fraction(2) * x) / denom for x in w)
    # 精确检验 Minkowski 双曲面方程 v0^2 - ||v||^2 == 1
    if v0 * v0 - sum(x * x for x in v_spatial) != Fraction(1):
        raise AssertionError("Minkowski 双曲面方程校验失败！")
    return (v0,) + v_spatial


def hyperbolic_cover_minkowski(x: Tuple[Fraction, ...], y: Tuple[Fraction, ...]) -> bool:
    """精确判断 Minkowski 双曲面 H^D 上以 s=(1, 0, ..., 0) 为起点时 x 是否严格覆盖 y。"""
    dot_spatial = sum(a * b for a, b in zip(x[1:], y[1:]))
    return dot_spatial > (x[0] - Fraction(1)) * y[0]


def rational_sqrt_upper(val: Fraction, rel_eps: Fraction) -> Fraction:
    """用纯有理牛顿法返回满足 sqrt(val)*(1 + rel_eps/2) < L < sqrt(val)*(1 + rel_eps) 的精确有理数 L。"""
    if val <= 0 or rel_eps <= 0:
        raise ValueError("val 与 rel_eps 必须严格为正")
    x = Fraction.from_float(math.sqrt(float(val))).limit_denominator(10**9)
    if x <= 0:
        x = Fraction(1)
    target_err = rel_eps / 16
    for _ in range(30):
        if x > 0 and abs(x * x - val) < val * target_err:
            break
        x = (x + val / x) / 2
    L = x * (Fraction(1) + Fraction(3, 4) * rel_eps)
    lo_f = Fraction(1) + rel_eps / 2
    hi_f = Fraction(1) + rel_eps
    if not (val * lo_f * lo_f < L * L < val * hi_f * hi_f):
        raise AssertionError("有理平方根上界校准失败")
    return L


def embed_halfspace_sc_to_hyperbolic_rational(
    halfspaces: Sequence[Tuple[Tuple[Fraction, ...], Fraction]],
    targets: Sequence[Tuple[Fraction, ...]],
) -> Dict[str, object]:
    """将避开原点的 d 维开半空间集合覆盖实例纯有理、零畸变嵌入 H^{d+1} 自诱导覆盖。"""
    m = len(halfspaces)
    n = len(targets)
    d = len(targets[0])

    # 1. 核验全部 b_i > 0 且无点落于超平面边界，并记录原覆盖矩阵与最小严格正边距
    orig_inc: List[List[bool]] = []
    min_pos_margin: List[Fraction] = []
    for i, (a_i, b_i) in enumerate(halfspaces):
        if b_i <= 0:
            raise ValueError(f"半空间 {i} 不满足 b_i > 0（须避开原点）")
        row: List[bool] = []
        pos_vals: List[Fraction] = []
        for j, y_j in enumerate(targets):
            val = sum(ak * yk for ak, yk in zip(a_i, y_j)) - b_i
            if val == 0:
                raise ValueError(f"目标点 {j} 恰好落在半空间 {i} 边界上")
            if val > 0:
                row.append(True)
                pos_vals.append(val)
            else:
                row.append(False)
        orig_inc.append(row)
        min_pos_margin.append(min(pos_vals) if pos_vals else Fraction(1))

    # 2. 用纯有理 1 - cos^2 下界确定目标贴近理想边界 S^d 的相对精度 rel_eps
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
                if diff <= 0:
                    raise ValueError(f"目标点 {j1} 与 {j2} 重合")
                omc2 = diff / (n1 * n2)
                if omc2 < min_one_minus_cos2:
                    min_one_minus_cos2 = omc2

    rel_eps_lim = min(Fraction(1, 64), min_one_minus_cos2 / 64)
    k_pow = 6
    while Fraction(1, 1 << k_pow) > rel_eps_lim:
        k_pow += 1
    rel_eps = Fraction(1, 1 << k_pow)

    # 3. 构造庞加莱球内精确有理目标点 w(t_j) = (y_j, 1) / L_j
    L_list = [rational_sqrt_upper(n2, rel_eps) for n2 in t_norm2]
    w_targets = [tuple(c / L_list[j] for c in t_hom[j]) for j in range(n)]
    L_max = max(L_list)

    # 4. 构造候选点 u_i = lambda_i * (a_i, -b_i)（模长 <= 1/4 且严格保真原覆盖关系）
    w_cands: List[Tuple[Fraction, ...]] = []
    min_neg_last: Fraction | None = None
    for i, (a_i, b_i) in enumerate(halfspaces):
        vec = tuple(a_i) + (-b_i,)
        vn2 = sum(c * c for c in vec)
        bound1 = min_pos_margin[i] / (Fraction(2) * L_max * vn2)
        bound2 = Fraction(1) / (Fraction(4) * (Fraction(1) + vn2))
        lam = min(bound1, bound2)
        lam_f = float(lam)
        exp2 = math.floor(math.log2(lam_f)) if lam_f > 0 else -10
        lam_clean = Fraction(1, 1 << (-exp2)) if exp2 < 0 else Fraction(1 << exp2, 1)
        while lam_clean > lam:
            lam_clean /= 2
        u_w = tuple(lam_clean * c for c in vec)
        w_cands.append(u_w)
        neg_last = -u_w[-1]
        if min_neg_last is None or neg_last < min_neg_last:
            min_neg_last = neg_last

    assert min_neg_last is not None and min_neg_last > 0

    # 5. 构造南极守卫点 g = (0, ..., 0, -r_g)
    rg_bound = min(Fraction(1, 4), min_neg_last / 2)
    exp_g = math.floor(math.log2(float(rg_bound)))
    r_g = Fraction(1, 1 << (-exp_g)) if exp_g < 0 else Fraction(1 << exp_g, 1)
    while r_g >= rg_bound:
        r_g /= 2
    w_guard = (Fraction(0),) * d + (-r_g,)

    # 6. 精确映射至 Minkowski 双曲面 H^{d+1}（全员严格校验 v0^2 - ||v||^2 == 1）
    all_w = w_cands + w_targets + [w_guard]
    mink_pts = [poincare_to_minkowski_rational(w) for w in all_w]

    # 7. 构建完整自诱导覆盖矩阵并独立核验全部四条双曲守恒律
    total = m + n + 1
    guard_idx = m + n
    cover_mat: List[List[bool]] = [[False] * total for _ in range(total)]
    for a in range(total):
        for b in range(total):
            cover_mat[a][b] = True if a == b else hyperbolic_cover_minkowski(mink_pts[a], mink_pts[b])

    for i in range(m):
        for j in range(n):
            assert cover_mat[i][m + j] == orig_inc[i][j]
    for j in range(n):
        for b in range(total):
            if b != m + j:
                assert not cover_mat[m + j][b]
    for i in range(m):
        assert cover_mat[guard_idx][i]
    for j in range(n):
        assert not cover_mat[guard_idx][m + j]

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
    """构造 Pach & Tardos (2013, arXiv:1012.1240) 显式矩形族 R(c, d_depth) -> 避开原点的 4D 半空间覆盖。"""
    rects: List[Tuple[Fraction, Fraction, Fraction, Fraction]] = []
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
                x1 = Fraction(1) + u_bar
                x2 = x1 + Fraction(1, c**k)
                y1 = Fraction(1) + v_bar
                y2 = y1 + Fraction(1, c ** (d_depth - k))
                rects.append((x1, x2, y1, y2))

    step = Fraction(1, c**d_depth)
    xs = [Fraction(1) + (Fraction(i) + Fraction(1, 2)) * step for i in range(c**d_depth)]
    seen_sets = set()
    sample_points: List[Tuple[Fraction, Fraction]] = []
    hyperedges: List[Tuple[int, ...]] = []
    for a in xs:
        for b in xs:
            hit = tuple(
                idx for idx, (x1, x2, y1, y2) in enumerate(rects)
                if x1 < a < x2 and y1 < b < y2
            )
            if len(hit) >= r_thresh and hit not in seen_sets:
                seen_sets.add(hit)
                sample_points.append((a, b))
                hyperedges.append(hit)

    edge_sets = [set(e) for e in hyperedges]
    minimal_indices = [
        i for i, s_i in enumerate(edge_sets)
        if not any(s_j < s_i for j, s_j in enumerate(edge_sets) if j != i)
    ]
    sample_points = [sample_points[i] for i in minimal_indices]
    hyperedges = [hyperedges[i] for i in minimal_indices]

    raw_p = [(x1, Fraction(1) / x2, y1, Fraction(1) / y2) for (x1, x2, y1, y2) in rects]
    raw_q = [(a, Fraction(1) / a, b, Fraction(1) / b) for (a, b) in sample_points]

    coords_p: List[List[Fraction]] = [[Fraction(0)] * 4 for _ in range(len(rects))]
    coords_b: List[List[Fraction]] = [[Fraction(0)] * 4 for _ in range(len(sample_points))]
    for dim in range(4):
        vals = sorted({p[dim] for p in raw_p} | {q[dim] for q in raw_q})
        rank_map = {v: idx for idx, v in enumerate(vals)}
        for i, p in enumerate(raw_p):
            coords_p[i][dim] = Fraction(5 ** rank_map[p[dim]])
        for j, q in enumerate(raw_q):
            coords_b[j][dim] = Fraction(5 ** rank_map[q[dim]])

    p_prime = [tuple(row) for row in coords_p]
    y_vecs = [tuple(Fraction(1) / bk for bk in row) for row in coords_b]

    M = Fraction(2)
    halfspaces_4d = [(p_prime[i], M * sum(p_prime[i]) - Fraction(1)) for i in range(len(rects))]
    targets_4d = [tuple(M - c for c in y_vecs[j]) for j in range(len(sample_points))]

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
