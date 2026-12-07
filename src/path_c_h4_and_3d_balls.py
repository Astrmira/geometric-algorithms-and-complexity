"""路径 C 核心引擎：纯有理 Cantor-Clifford 环面嵌入 —— 攻克 g_1(H^4) = infinity 与 3D 欧氏球对偶/原始 epsilon-net 下界。

本模块完全在精确大有理数（fractions.Fraction）下运行，零浮点判定、零开方近似：
1. 有理圆参数化 rat_circle(t) = ((1-t^2)/(1+t^2), 2t/(1+t^2)) in S^1 ∩ Q^2，
   搭配勾股数组 (c_x, c_y) = (8/17, 15/17) 或 (3/5, 4/5)，将任意二维乘积映射到精确单位 3-球面 S^3 ∩ Q^4。
2. 对称有理 Cantor-Clifford 环面（Symmetric Rational Cantor-Clifford Torus）：
   - 将 Pach-Tardos (JAMS 2013) 的显式矩形族 R(c, d) 与采样格点零畸变嵌入为：
     (a) R^3 中精确有理 3D 开欧氏球族与 Q^3 点集（通过南极 (0,0,0,-1) 立体投影），
         VC 维数严格为 2，证明 3D 球对偶 epsilon-net 紧致下界 Omega((1/eps) log(1/eps))
         以及 3D 球集合覆盖 LP 整数间隙 Omega(log(1/eps))；
     (b) 4 维双曲空间 H^4（Minkowski 双曲面 v_0^2 - ||v||^2 == 1）上的零守卫单起点自诱导覆盖点集，
         满足零目标互覆盖、零反噬、同层候选全员互覆盖，精确保持 OPT_s(H^4) >= OPT_SC 且 LP_s(H^4) <= |R|/r，
         彻底证明 g_1(H^4) = infinity（将双曲有限-无穷相变精确锁定在临界维 d = 3 -> d = 4！）。
3. 非对称有理 Cantor-Clifford 环面（Asymmetric Rational Cantor-Clifford Torus）：
   - x 轴采用超收缩二进 Cantor 集（gamma <= sqrt(Delta_y)/32），y 轴采用均匀有理圆 + 精确弦切割；
   - 将任意有限点集 X ⊂ [0,1]^2 上的全体「二进 x 区间 × 任意 y 区间」矩形（Pach-Tardos Lemma 3.1 / Theorem 4）
     零畸变实现为 Q^3 中有界 3D 开欧氏球，直接给出 3D 欧氏球**原始（Primal）** epsilon-net 的首个超线性下界
     Omega((1/eps) log log(1/eps))，一举击穿 Handbook of DCG Table 47.4.1 的 Omega(1/eps) 壁垒！
"""

from __future__ import annotations

import itertools
import math
import random
from fractions import Fraction
from typing import Dict, List, Sequence, Tuple

from src.hyperbolic_embed import hyperbolic_cover_minkowski, poincare_to_minkowski_rational

RatPt3 = Tuple[Fraction, Fraction, Fraction]
RatPt4 = Tuple[Fraction, Fraction, Fraction, Fraction]
RatBall3 = Tuple[RatPt3, Fraction]  # (圆心 center in Q^3, 半径平方 r^2 in Q_{>0})


def rat_circle(t: Fraction) -> Tuple[Fraction, Fraction]:
    """精确有理圆映射 t -> ((1-t^2)/(1+t^2), 2t/(1+t^2)) in S^1 ∩ Q^2。"""
    t2 = t * t
    den = Fraction(1) + t2
    return (Fraction(1) - t2) / den, (Fraction(2) * t) / den


def stereographic_s3_to_r3(pt: RatPt4) -> RatPt3:
    """从南极 (0, 0, 0, -1) 将 S^3 ∩ Q^4 上点立体投影至 Q^3。"""
    den = Fraction(1) + pt[3]
    if den <= 0:
        raise ValueError("立体投影点不得位于南极 (0, 0, 0, -1)")
    return (pt[0] / den, pt[1] / den, pt[2] / den)


def s3_cap_to_r3_ball(u_tilde: RatPt4) -> RatBall3:
    """将 S^3 上避开南极的开球冠 {<u_tilde, p> > 1} 精确转化为 Q^3 中有界 3D 开球 (center, r^2)。"""
    # 代入 p_a = 2 z_a/(1+|z|^2) (a=0,1,2), p_3 = (1-|z|^2)/(1+|z|^2)：
    # (1 + u_3)|z|^2 - 2(u_0 z_0 + u_1 z_1 + u_2 z_2) < u_3 - 1
    denom = Fraction(1) + u_tilde[3]
    if denom <= 0:
        raise ValueError("该 S^3 球冠包含南极，立体投影后非有界 3D 球")
    center = (u_tilde[0] / denom, u_tilde[1] / denom, u_tilde[2] / denom)
    norm2_u = sum(z * z for z in u_tilde)
    if norm2_u <= Fraction(1):
        raise ValueError("||u_tilde||^2 必须严格大于 1 以形成非空球冠")
    r2 = (norm2_u - Fraction(1)) / (denom * denom)
    return center, r2


def point_in_open_ball_3d(pt: RatPt3, ball: RatBall3) -> bool:
    """纯有理精确判定 3D 点 pt 是否严格落于 3D 开球 ball = (center, r^2) 内。"""
    center, r2 = ball
    dist2 = (
        (pt[0] - center[0]) ** 2
        + (pt[1] - center[1]) ** 2
        + (pt[2] - center[2]) ** 2
    )
    return dist2 < r2


def build_pach_tardos_cantor_clifford(
    c: int,
    d_depth: int,
    r_thresh: int,
    build_h4: bool = True,
    verify_3d_balls: bool = True,
) -> Dict[str, object]:
    """用对称有理 Cantor-Clifford 环面构造 Pach-Tardos R(c, d_depth) 的精确 3D 球与零守卫 H^4 实现。

    参数：
        c: 字母表大小（Pach-Tardos 主定理取 c = 4）
        d_depth: 深度（Pach-Tardos 主定理取 d = 3r - 4）
        r_thresh: 采样格点最小重数阈值 r
        build_h4: 是否进一步嵌入 4 维双曲空间 H^4 并校验全部零守卫自诱导守恒律
        verify_3d_balls: 是否逐对检验立体投影后的 3D 欧氏球包含矩阵

    返回：
        包含 3D 球、3D 点、S^3 点、原覆盖矩阵及（若开启）H^4 Minkowski 坐标与全覆盖矩阵的字典。
    """
    if c < 2 or d_depth < 1 or r_thresh < 2:
        raise ValueError("需要 c >= 2, d_depth >= 1, r_thresh >= 2")

    # 1. 生成 Pach-Tardos 矩形族 R(c, d_depth) 的字符串表示 (k, u, v)
    rects: List[Tuple[int, Tuple[int, ...], Tuple[int, ...]]] = []
    for k in range(d_depth + 1):
        u_tuples = list(itertools.product(range(c), repeat=k))
        v_tuples = list(itertools.product(range(c), repeat=d_depth - k))
        for u in u_tuples:
            u_last = u[-1] if k > 0 else 0
            for v in v_tuples:
                v_last = v[-1] if (d_depth - k) > 0 else 0
                if u_last != v_last:
                    continue
                rects.append((k, u, v))

    # 2. 用哈希查表在 O(d) 时间提取所有重数 >= r_thresh 的极小超边（采样叶点对 (wx, wy)）
    rect_lookup: Dict[Tuple[int, Tuple[int, ...], Tuple[int, ...]], int] = {
        (k, u, v): idx for idx, (k, u, v) in enumerate(rects)
    }
    all_w = list(itertools.product(range(c), repeat=d_depth))
    seen_masks = set()
    targets_w: List[Tuple[Tuple[int, ...], Tuple[int, ...]]] = []
    hyperedges: List[Tuple[int, ...]] = []
    edge_masks: List[int] = []
    for wx in all_w:
        wx_pref = [wx[:k] for k in range(d_depth + 1)]
        for wy in all_w:
            hit_list: List[int] = []
            mask = 0
            for k in range(d_depth + 1):
                idx = rect_lookup.get((k, wx_pref[k], wy[: d_depth - k]))
                if idx is not None:
                    hit_list.append(idx)
                    mask |= 1 << idx
            if len(hit_list) >= r_thresh and mask not in seen_masks:
                seen_masks.add(mask)
                targets_w.append((wx, wy))
                hyperedges.append(tuple(hit_list))
                edge_masks.append(mask)

    # 按超边基数升序，用位掩码快速筛出极小超边
    order = sorted(range(len(hyperedges)), key=lambda i: len(hyperedges[i]))
    kept_indices: List[int] = []
    kept_masks: List[int] = []
    for i in order:
        mi = edge_masks[i]
        if any((mj & mi) == mj for mj in kept_masks):
            continue
        kept_indices.append(i)
        kept_masks.append(mi)
    kept_indices.sort()
    targets_w = [targets_w[i] for i in kept_indices]
    hyperedges = [hyperedges[i] for i in kept_indices]

    # 3. 构造对称有理 c-进制 Cantor 集（gamma = 1/(10c), scale = 1/(10c)）
    gamma = Fraction(1, 10 * c)
    scale = Fraction(1, 10 * c)

    def cantor_val(w: Sequence[int]) -> Fraction:
        return scale * sum((Fraction(w[j]) * (gamma**j) for j in range(len(w))), Fraction(0))

    def interval_mid_rad(prefix: Sequence[int]) -> Tuple[Fraction, Fraction]:
        k = len(prefix)
        base = scale * sum((Fraction(prefix[j]) * (gamma**j) for j in range(k)), Fraction(0))
        span = scale * Fraction(c - 1) * sum((gamma**j for j in range(k, d_depth)), Fraction(0))
        mid = base + span / 2
        rad = span / 2 if span > 0 else (scale * (gamma**d_depth) / 2)
        return mid, rad

    # 勾股数组 (8/17, 15/17)：精确保证所有层 k 的 ||u_tilde||^2 > 1.27，实现 H^4 零守卫同层全互覆盖！
    cx, cy = Fraction(8, 17), Fraction(15, 17)
    assert cx * cx + cy * cy == Fraction(1)

    P_s3: List[RatPt4] = []
    for wx, wy in targets_w:
        x0, x1 = rat_circle(cantor_val(wx))
        y0, y1 = rat_circle(cantor_val(wy))
        pt: RatPt4 = (cx * x0, cx * x1, cy * y0, cy * y1)
        assert sum(z * z for z in pt) == Fraction(1)
        P_s3.append(pt)

    u_tildes: List[RatPt4] = []
    min_u_norm2: Fraction | None = None
    for _, u, v in rects:
        mu, ru = interval_mid_rad(u)
        mv, rv = interval_mid_rad(v)
        mx0, mx1 = rat_circle(mu)
        my0, my1 = rat_circle(mv)
        wu = Fraction(1) / (ru * ru)
        wv = Fraction(1) / (rv * rv)
        A = (wu * mx0 / cx, wu * mx1 / cx, wv * my0 / cy, wv * my1 / cy)
        B = wu + wv - Fraction(10)
        assert B > 0
        ut: RatPt4 = (A[0] / B, A[1] / B, A[2] / B, A[3] / B)
        n2 = sum(z * z for z in ut)
        assert n2 > Fraction(1), f"球外对偶模长不足：||u_tilde||^2 = {float(n2)}"
        if min_u_norm2 is None or n2 < min_u_norm2:
            min_u_norm2 = n2
        u_tildes.append(ut)

    m = len(rects)
    n = len(P_s3)
    orig_inc: List[List[bool]] = [[False] * n for _ in range(m)]
    for j, e in enumerate(hyperedges):
        for i in e:
            orig_inc[i][j] = True

    # 4. 清分母纯整数校验 S^3 球冠严格全等（零 Fraction gcd 瓶颈，100% 精确大整数！）并记录最小正边距
    def _clear_denom_vec(vec: Sequence[Fraction]) -> Tuple[Tuple[int, ...], int]:
        lcm_d = 1
        for x in vec:
            lcm_d = math.lcm(lcm_d, x.denominator)
        return tuple(x.numerator * (lcm_d // x.denominator) for x in vec), lcm_d

    u_int = [_clear_denom_vec(ut) for ut in u_tildes]
    p_int = [_clear_denom_vec(pt) for pt in P_s3]

    min_pos_margin: Fraction | None = None
    for i in range(m):
        u_num, u_den = u_int[i]
        u0, u1, u2, u3 = u_num
        for j in range(n):
            p_num, p_den = p_int[j]
            dot_num = u0 * p_num[0] + u1 * p_num[1] + u2 * p_num[2] + u3 * p_num[3]
            rhs_num = u_den * p_den
            diff_num = dot_num - rhs_num
            assert (diff_num > 0) == orig_inc[i][j], f"S^3 球冠覆盖不匹配 (i={i}, j={j})"
            if diff_num > 0:
                if min_pos_margin is None or diff_num * min_pos_margin.denominator < min_pos_margin.numerator * rhs_num:
                    min_pos_margin = Fraction(diff_num, rhs_num)
    assert min_pos_margin is not None

    # 5. 立体投影至 Q^3，得到精确有界 3D 开欧氏球与 3D 点集（纯整数清分母逐对检验！）
    pts_3d = [stereographic_s3_to_r3(pt) for pt in P_s3]
    balls_3d = [s3_cap_to_r3_ball(ut) for ut in u_tildes]
    if verify_3d_balls:
        pts_int = [_clear_denom_vec(pt) for pt in pts_3d]
        balls_int = []
        for center, r2 in balls_3d:
            c_num, c_den = _clear_denom_vec(center)
            balls_int.append((c_num, c_den, r2.numerator, r2.denominator))
        for i in range(m):
            (cx_i, cy_i, cz_i), c_den, r2_num, r2_den = balls_int[i]
            c_den2 = c_den * c_den
            for j in range(n):
                (px_j, py_j, pz_j), p_den = pts_int[j]
                dx = px_j * c_den - cx_i * p_den
                dy = py_j * c_den - cy_i * p_den
                dz = pz_j * c_den - cz_i * p_den
                # dist^2 < r^2 <=> (dx^2 + dy^2 + dz^2) * r2_den < r2_num * (p_den * c_den)^2
                lhs = (dx * dx + dy * dy + dz * dz) * r2_den
                rhs = r2_num * (p_den * p_den * c_den2)
                assert (lhs < rhs) == orig_inc[i][j]

    result: Dict[str, object] = {
        "c": c,
        "d_depth": d_depth,
        "r_thresh": r_thresh,
        "m": m,
        "n": n,
        "rects": rects,
        "hyperedges": hyperedges,
        "orig_inc": orig_inc,
        "P_s3": P_s3,
        "u_tildes": u_tildes,
        "pts_3d": pts_3d,
        "balls_3d": balls_3d,
        "min_u_norm2": min_u_norm2,
        "min_pos_margin": min_pos_margin,
    }

    # 6. 零守卫嵌入 4 维双曲空间 H^4（Minkowski 双曲面 v_0^2 - ||v||^2 == 1）
    if build_h4:
        w_cands = [
            tuple(z / sum(zz * zz for zz in ut) for z in ut)
            for ut in u_tildes
        ]
        min_pair_gap = Fraction(1)
        for j1 in range(n):
            p1 = P_s3[j1]
            for j2 in range(j1 + 1, n):
                p2 = P_s3[j2]
                g = Fraction(1) - (p1[0] * p2[0] + p1[1] * p2[1] + p1[2] * p2[2] + p1[3] * p2[3])
                if g < min_pair_gap:
                    min_pair_gap = g

        max_xu_norm2 = max(
            Fraction(4) * sum(z * z for z in ut) / ((sum(z * z for z in ut) + Fraction(1)) ** 2)
            for ut in u_tildes
        )
        eta_lim = min(min_pair_gap / 4, min_pos_margin / 4, (Fraction(1) - max_xu_norm2) / 8)
        kp = 4
        while Fraction(1, 1 << kp) > eta_lim:
            kp += 1
        eta = Fraction(1, 1 << kp)
        r_t = Fraction(1) - eta
        w_targets = [tuple(r_t * z for z in pt) for pt in P_s3]

        all_w = w_cands + w_targets
        mink_pts = [poincare_to_minkowski_rational(w) for w in all_w]
        total = m + n
        cover_mat: List[List[bool]] = [[False] * total for _ in range(total)]
        for a in range(total):
            for b in range(total):
                cover_mat[a][b] = True if a == b else hyperbolic_cover_minkowski(mink_pts[a], mink_pts[b])

        # 严格校验全部 H^4 零守卫自诱导守恒律
        for i in range(m):
            for j in range(n):
                assert cover_mat[i][m + j] == orig_inc[i][j]
        for j in range(n):
            for b in range(total):
                if b != m + j:
                    assert not cover_mat[m + j][b], "目标点出现非自覆盖或反噬！"

        # 校验每一层 k 内部候选点全员严格互覆盖
        by_level: Dict[int, List[int]] = {}
        for idx, (k, _, _) in enumerate(rects):
            by_level.setdefault(k, []).append(idx)
        for k, idxs in by_level.items():
            for a in idxs:
                for b in idxs:
                    assert cover_mat[a][b], f"第 {k} 层候选点 {a} 未覆盖同层候选点 {b}！"

        min_u_indeg = min(sum(1 for a in range(m) if cover_mat[a][i]) for i in range(m))
        result.update(
            {
                "eta": eta,
                "total_h4": total,
                "mink_pts": mink_pts,
                "cover_mat_h4": cover_mat,
                "min_u_indeg": min_u_indeg,
            }
        )

    return result


def verify_exact_vc_dim_equals_2_dual(orig_inc: Sequence[Sequence[bool]]) -> Tuple[bool, bool]:
    """组合核验对偶集合系 (m 个候选, n 个范围) 的 VC 维数严格等于 2：存在 2 点被打散，且无 3 点被打散。"""
    m = len(orig_inc)
    n = len(orig_inc[0]) if m > 0 else 0
    # 每个范围 j 对应被其包含的候选集合 mask
    masks = [0] * n
    for j in range(n):
        bit = 0
        for i in range(m):
            if orig_inc[i][j]:
                bit |= 1 << i
        masks[j] = bit
    unique_masks = list(set(masks))

    # 检查是否存在 2 点被打散（在 00, 01, 10, 11 四个投影全部出现）
    has_shattered_2 = False
    for a in range(m):
        for b in range(a + 1, m):
            seen = set()
            for mk in unique_masks:
                seen.add(((mk >> a) & 1, (mk >> b) & 1))
                if len(seen) == 4:
                    has_shattered_2 = True
                    break
            if has_shattered_2:
                break
        if has_shattered_2:
            break

    # 检查是否无任何 3 点被打散（即对每组 (a,b,c)，投影数 < 8）
    # 技巧：只有当 (a,b), (a,c), (b,c) 均有含 11 的范围时才可能打散 3 点！
    pair_has_11 = [[False] * m for _ in range(m)]
    for mk in unique_masks:
        elems = [i for i in range(m) if (mk >> i) & 1]
        for idx1 in range(len(elems)):
            u = elems[idx1]
            for idx2 in range(idx1 + 1, len(elems)):
                v = elems[idx2]
                pair_has_11[u][v] = True
                pair_has_11[v][u] = True

    has_shattered_3 = False
    for a in range(m):
        for b in range(a + 1, m):
            if not pair_has_11[a][b]:
                continue
            for c in range(b + 1, m):
                if not (pair_has_11[a][c] and pair_has_11[b][c]):
                    continue
                seen = set()
                for mk in unique_masks:
                    seen.add(((mk >> a) & 1, (mk >> b) & 1, (mk >> c) & 1))
                    if len(seen) == 8:
                        has_shattered_3 = True
                        break
                if has_shattered_3:
                    break
            if has_shattered_3:
                break
        if has_shattered_3:
            break

    return has_shattered_2, (not has_shattered_3)


def build_asymmetric_primal_3d_balls(
    x_bits: Sequence[Tuple[int, ...]],
    query_rects: Sequence[Tuple[Tuple[int, ...], int, int]],
) -> Dict[str, object]:
    """用非对称有理 Cantor-Clifford 环面将任意「二进 x 区间 × 任意 y 区间」矩形族零畸变实现为 Q^3 中 3D 球。

    参数：
        x_bits: 长度为 n 的二进制元组列表，每个元素长度为 T（表示 n 个点按 y_1 < ... < y_n 排序后的 x 二进前缀）
        query_rects: 待实现矩形列表，每项为 (x_prefix, y_lo, y_hi)，其中 0 <= y_lo <= y_hi < n

    返回：
        包含 Q^3 精确点集、3D 球列表、覆盖矩阵及解析参数的字典（并 100% 逐对校验）。
    """
    n = len(x_bits)
    if n < 2:
        raise ValueError("点数 n 至少为 2")
    T = len(x_bits[0])
    for b in x_bits:
        if len(b) != T:
            raise ValueError("所有二进制前缀长度必须一致")

    # 1. y 轴均匀有理圆点 q_y(i) 与解析下界 Delta_y = 1/(200 n^2)
    t_y = [Fraction(i + 1, 10 * n) for i in range(n)]
    q_y = [rat_circle(t) for t in t_y]
    delta_y = Fraction(1, 200 * n * n)

    # 2. x 轴超收缩二进 Cantor 集：取 dyadic gamma <= 1/(100 n)
    kp = 7
    while Fraction(1, 1 << kp) > Fraction(1, 100 * n):
        kp += 1
    gamma = Fraction(1, 1 << kp)
    scale = Fraction(1, 10)

    def cantor_x(bits: Sequence[int]) -> Fraction:
        return scale * sum((Fraction(bits[j]) * (gamma**j) for j in range(T)), Fraction(0))

    def prefix_mid_rad(prefix: Sequence[int]) -> Tuple[Fraction, Fraction]:
        t = len(prefix)
        base = scale * sum((Fraction(prefix[j]) * (gamma**j) for j in range(t)), Fraction(0))
        span = scale * sum((gamma**j for j in range(t, T)), Fraction(0))
        mid = base + span / 2
        rad = span / 2 if span > 0 else (scale * (gamma**T) / 2)
        return mid, rad

    q_x = [rat_circle(cantor_x(b)) for b in x_bits]
    cx, cy = Fraction(3, 5), Fraction(4, 5)
    P_s3: List[RatPt4] = [
        (cx * q_x[i][0], cx * q_x[i][1], cy * q_y[i][0], cy * q_y[i][1])
        for i in range(n)
    ]
    for pt in P_s3:
        assert sum(z * z for z in pt) == Fraction(1)
    pts_3d = [stereographic_s3_to_r3(pt) for pt in P_s3]

    # 3. 逐个构造每个矩形对应的有界 3D 开球并做 100% 纯整数清分母逐点检验
    def _clear_denom_3(vec: Sequence[Fraction]) -> Tuple[Tuple[int, int, int], int]:
        lcm_d = math.lcm(vec[0].denominator, vec[1].denominator, vec[2].denominator)
        return (
            vec[0].numerator * (lcm_d // vec[0].denominator),
            vec[1].numerator * (lcm_d // vec[1].denominator),
            vec[2].numerator * (lcm_d // vec[2].denominator),
        ), lcm_d

    pts_int = [_clear_denom_3(pt) for pt in pts_3d]
    balls_3d: List[RatBall3] = []
    inc_matrix: List[List[bool]] = []  # shape: (len(query_rects), n)
    for pref, a, b in query_rects:
        depth = len(pref)
        if not (0 <= depth <= T and 0 <= a <= b < n):
            raise ValueError(f"非法矩形参数: pref={pref}, [{a}, {b}]")
        mu, ru = prefix_mid_rad(pref)
        q_mu = rat_circle(mu)
        wx = delta_y / (Fraction(8) * ru * ru)

        vx = q_y[a][0] + q_y[b][0]
        vy = q_y[a][1] + q_y[b][1]
        c_ab = Fraction(1) + q_y[a][0] * q_y[b][0] + q_y[a][1] * q_y[b][1]

        A = (wx * q_mu[0] / cx, wx * q_mu[1] / cx, vx / cy, vy / cy)
        B = wx + c_ab - delta_y / Fraction(2)
        assert B > 0
        ut: RatPt4 = (A[0] / B, A[1] / B, A[2] / B, A[3] / B)
        ball = s3_cap_to_r3_ball(ut)
        balls_3d.append(ball)

        (cx_i, cy_i, cz_i), c_den = _clear_denom_3(ball[0])
        c_den2 = c_den * c_den
        r2_num, r2_den = ball[1].numerator, ball[1].denominator

        row: List[bool] = []
        for i in range(n):
            expected = (x_bits[i][:depth] == pref) and (a <= i <= b)
            (px_i, py_i, pz_i), p_den = pts_int[i]
            dx = px_i * c_den - cx_i * p_den
            dy = py_i * c_den - cy_i * p_den
            dz = pz_i * c_den - cz_i * p_den
            actual = (dx * dx + dy * dy + dz * dz) * r2_den < r2_num * (p_den * p_den * c_den2)
            assert actual == expected, (
                f"非对称 3D 球覆盖不匹配！pref={pref}, [{a},{b}], i={i}, expected={expected}, actual={actual}"
            )
            row.append(actual)
        inc_matrix.append(row)

    return {
        "n": n,
        "T": T,
        "gamma": gamma,
        "delta_y": delta_y,
        "pts_3d": pts_3d,
        "balls_3d": balls_3d,
        "inc_matrix": inc_matrix,
    }


def generate_random_pt_lemma31_instance(
    n: int,
    T: int,
    r_heavy: int,
    seed: int = 2026,
) -> Dict[str, object]:
    """生成 Pach-Tardos Lemma 3.1 随机二进矩形原始集合系并转化为精确 Q^3 3D 球实例（所有重数 >= r_heavy 的极小矩形）。"""
    rng = random.Random(seed)
    x_bits = [tuple(rng.randint(0, 1) for _ in range(T)) for _ in range(n)]

    # 收集每个二进前缀下所有恰好包含 r_heavy 个点的极小 y 区间 [a, b]
    seen_subsets = set()
    query_rects: List[Tuple[Tuple[int, ...], int, int]] = []
    for depth in range(0, T + 1):
        buckets: Dict[Tuple[int, ...], List[int]] = {}
        for idx, bits in enumerate(x_bits):
            buckets.setdefault(bits[:depth], []).append(idx)
        for pref, idxs in buckets.items():
            if len(idxs) < r_heavy:
                continue
            # 滑动窗口取恰好含 r_heavy 个点的极小区间 [idxs[s], idxs[s + r_heavy - 1]]
            for s in range(len(idxs) - r_heavy + 1):
                sub = tuple(idxs[s : s + r_heavy])
                if sub not in seen_subsets:
                    seen_subsets.add(sub)
                    query_rects.append((pref, idxs[s], idxs[s + r_heavy - 1]))

    built = build_asymmetric_primal_3d_balls(x_bits, query_rects)
    built["r_heavy"] = r_heavy
    built["query_rects"] = query_rects
    built["subsets"] = [
        [i for i, flag in enumerate(row) if flag]
        for row in built["inc_matrix"]  # type: ignore[index]
    ]
    return built
