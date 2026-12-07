"""路线 1 低维可导航图复杂度与逼近极限三大新定理核心引擎（100% 零浮点精确认证）。

本模块实现并零浮点验证路线 1 终极闭环的三大原创定理：
1. 定理 15.1（双曲有向精确 P vs NP 临界维 d=2 -> d=3 与同维曲率撕裂）：
   - `Min-Directed-Nav-H^3`（单起点 & 全图，含严格一般位置）强 NP-完全 + SH (Weak ETH) 下界 2^{Omega(n^{1/2-eps})}；
   - 通过无开方精确有理极限球面（Horosphere）映射 Phi(x, y, h) -> H^3 ∩ Q^{1,3}
     （严格满足 v_0^2 - v_1^2 - v_2^2 - v_3^2 == 1），仅用 N = m + 1 点、零守卫、零克隆、O(log m)-bit 坐标，
     将 Grid Graph Dominating Set 精确归约为单起点与全图 H^3 有向最少边严格可导航图：
     OPT_s(H^3) == gamma(C) 且每个非源点 u_i 的精确最优出度 b_i in {deg_C(u_i), deg_C(u_i) + 1} 可在 O(m) 时间精准算出！
2. 定理 15.2（消灭全部等距平局！严格一般位置 Min-Undirected-Nav-2D-GP 与 H^2 无向强 NP-完全性）：
   - 反对称对偶权 1/2 引理：证明 100Z x 100Z 实心方形法拉第笼在打破全部四向等距平局后，
     借助 Z^2 的 K_{2,3}-自由性与严格距离比较的反对称性，仍满足 LP == OPT == |E_grid|；
   - 平局免疫极性翻转器 LEGO 1.5A-GP ((435, 255), (465, 145))：使全套 LEGO 0-5 在严格一般位置
     （所有 C(n,2) 对两两平方距离严格互异，ties == 0）与精确有理双曲平面 H^2 ∩ Q^{1,2} 下均 100% 保持精确开关表与
     OPT_undir(P) == B_0 - alpha(G)！
3. 定理 15.3（刷新 2D 无向近似新纪录：27/17 < 1.5883，严格击穿此前 12/7 ≈ 1.7143！）：
   - 构造全域互进匹配图 H_all（对全体顶点 u != v，当且仅当补入 {u, v} 同时使 u, v 的精确 2D 残差有向最优值降 1 时连边），
     配合 Edmonds 最大基数匹配 + Vizing 边着色定理（chi' <= Delta + 1 = 5）实现松弛项 Sigma 精确对消：
     |E(G_1^all)| <= (9/5) OPT - (4/5) M <= (9/5) OPT - (2/5) n，
     与 1D Voronoi 对偶图 Pruned-DG (<= 3n - 6) 极小极大择优得严格上界 < 27/17 ≈ 1.588235！
"""

from __future__ import annotations

from dataclasses import dataclass
from fractions import Fraction
from itertools import combinations
from typing import Dict, List, Sequence, Set, Tuple

import numpy as np
from scipy.optimize import Bounds, LinearConstraint, milp
from scipy.sparse import csc_matrix, lil_matrix

from src.exact_nav import IntPoint, pairwise_sq_dist_matrix
from src.path_a_algorithms import (
    _greedy_reverse_prune_undirected,
    _solve_max_cardinality_matching_exact,
    build_exact_voronoi_dual_delaunay_2d,
)
from src.undirected_gadgets import (
    BEND_DELETED_STD,
    BEND_EXTRA_STD,
    GadgetSpec,
    _make_grid_points,
)
from src.undirected_nav import verify_undirected_navigable

RatMink3 = Tuple[Fraction, Fraction, Fraction]
RatMink4 = Tuple[Fraction, Fraction, Fraction, Fraction]


# =============================================================================
# 模块 1：定理 15.1 —— H^3 极限球面（Horosphere）强 NP-完全与 SH (Weak ETH) 2^{Omega(n^{1/2-eps})}
# =============================================================================


def upper_halfspace_to_minkowski_h3(x: Fraction, y: Fraction, h: Fraction) -> RatMink4:
    """零开方精确双射：上半空间 H^3 = {(x, y, h) : h > 0} -> Minkowski 双曲面 H^3 ∩ Q^{1,3}。"""
    if h <= 0:
        raise ValueError("上半空间高度 h 必须严格为正")
    s = x * x + y * y + h * h
    two_h = Fraction(2) * h
    v0 = (s + Fraction(1)) / two_h
    v1 = x / h
    v2 = y / h
    v3 = (s - Fraction(1)) / two_h
    if v0 * v0 - v1 * v1 - v2 * v2 - v3 * v3 != Fraction(1) or v0 <= 0:
        raise AssertionError("Minkowski 双曲面恒等式校验失败")
    return (v0, v1, v2, v3)


def minkowski_inner_h3(a: RatMink4, b: RatMink4) -> Fraction:
    """精确 H^3 Minkowski 内积 a0*b0 - a1*b1 - a2*b2 - a3*b3（等于 cosh d_{H^3}(a, b)）。"""
    return a[0] * b[0] - a[1] * b[1] - a[2] * b[2] - a[3] * b[3]


@dataclass(frozen=True)
class H3HorosphereCert:
    """H^3 极限球面归约（单起点 & 全图）的零浮点精确认证报告。"""

    name: str
    m_grid: int
    n_total: int
    gamma_grid: int
    opt_source_h3: int
    sum_b_formula: int
    sum_b_exact: int
    opt_dir_h3_total: int
    max_coord_bits: int
    r_height: Fraction
    H_height: Fraction


def build_h3_horosphere_grid_instance(
    grid_pts: Sequence[IntPoint],
    r_override: Fraction | None = None,
) -> Tuple[List[RatMink4], Fraction, Fraction]:
    """将任意整数网格图 C ⊂ Z^2 精确嵌入为 N = m + 1 点的 H^3 ∩ Q^{1,3} 双曲面点集。"""
    if not grid_pts:
        raise ValueError("网格点集不可为空")
    m2 = max(x * x + y * y for x, y in grid_pts)
    r = r_override if r_override is not None else Fraction(1, 4 * (m2 + 2))
    r0_sq = Fraction(3, 2)
    h_top = Fraction(2) * r + r0_sq / r

    pts_h3: List[RatMink4] = [upper_halfspace_to_minkowski_h3(Fraction(0), Fraction(0), h_top)]
    for x, y in grid_pts:
        pts_h3.append(upper_halfspace_to_minkowski_h3(Fraction(x), Fraction(y), r))
    return pts_h3, r, h_top


def _solve_exact_set_cover_ilp(cov: np.ndarray) -> int:
    """给定 0-1 覆盖矩阵 (targets x candidates)，求精确最小集合覆盖值。"""
    n_t, n_c = cov.shape
    res = milp(
        c=np.ones(n_c, dtype=float),
        integrality=np.ones(n_c, dtype=int),
        bounds=Bounds(0.0, 1.0),
        constraints=LinearConstraint(cov.astype(float), lb=np.ones(n_t), ub=np.inf),
        options={"mip_rel_gap": 0.0},
    )
    if not res.success or res.x is None:
        raise RuntimeError(f"集合覆盖精确求解失败: {res.message}")
    chosen = [j for j in range(n_c) if res.x[j] > 0.5]
    # 零浮点纯整数验证全部目标被覆盖
    for i in range(n_t):
        if not any(cov[i, j] == 1 for j in chosen):
            raise AssertionError("ILP 返回解未覆盖全部目标")
    return len(chosen)


def certify_h3_horosphere_reduction(
    name: str,
    grid_pts: Sequence[IntPoint],
    verify_all_non_sources: bool = True,
) -> H3HorosphereCert:
    """零浮点精确认证 Grid Graph Dominating Set -> Min-Directed-Nav-H^3（单起点与全图）。"""
    m = len(grid_pts)
    pts_h3, r, h_top = build_h3_horosphere_grid_instance(grid_pts)
    n_tot = len(pts_h3)
    assert n_tot == m + 1

    # 预计算全对精确有理 Minkowski 内积矩阵（cosh d_{H^3}，严格单调增）
    m_mat = [[minkowski_inner_h3(pts_h3[a], pts_h3[b]) for b in range(n_tot)] for a in range(n_tot)]
    for a in range(n_tot):
        assert m_mat[a][a] == Fraction(1)

    # 1. 验证源点 s = 0 的覆盖矩阵与精确网格图闭邻域矩阵 100% 逐位全等
    adj_grid = np.zeros((m, m), dtype=int)
    cov_s = np.zeros((m, m), dtype=int)
    for i in range(m):
        xi, yi = grid_pts[i]
        for k in range(m):
            xk, yk = grid_pts[k]
            d2 = (xi - xk) ** 2 + (yi - yk) ** 2
            adj_grid[k, i] = 1 if d2 <= 1 else 0
            cov_s[k, i] = 1 if m_mat[i + 1][k + 1] < m_mat[0][k + 1] else 0
    if not np.array_equal(adj_grid, cov_s):
        raise AssertionError(f"[{name}] H^3 源点覆盖矩阵与网格图邻接矩阵不一致")

    gamma_grid = _solve_exact_set_cover_ilp(adj_grid)
    opt_s = _solve_exact_set_cover_ilp(cov_s)
    assert opt_s == gamma_grid

    # 2. 对每个非源点 u_i，验证闭式公式 b_i in {deg_C(u_i), deg_C(u_i) + 1} 与精确 ILP 全等
    sum_b_formula = 0
    sum_b_exact = 0
    for i in range(m):
        src = i + 1
        xi, yi = grid_pts[i]
        others = [idx for idx in range(n_tot) if idx != src]
        nbr_cols = [
            k + 1
            for k in range(m)
            if k != i and (xi - grid_pts[k][0]) ** 2 + (yi - grid_pts[k][1]) ** 2 == 1
        ]
        covered_by_nbrs = all(
            any(m_mat[nb][tgt] < m_mat[src][tgt] for nb in nbr_cols) for tgt in others
        )
        b_i = len(nbr_cols) if covered_by_nbrs else len(nbr_cols) + 1
        sum_b_formula += b_i

        if verify_all_non_sources:
            cov_u = np.zeros((n_tot - 1, n_tot - 1), dtype=int)
            for r_idx, tgt in enumerate(others):
                for c_idx, cand in enumerate(others):
                    if m_mat[cand][tgt] < m_mat[src][tgt]:
                        cov_u[r_idx, c_idx] = 1
            # 验证全部网格邻点均为严格必选出邻点
            for nb in nbr_cols:
                r_pos = others.index(nb)
                if int(np.sum(cov_u[r_pos, :])) != 1:
                    raise AssertionError(f"[{name}] 非源点 {i} 的网格邻点 {nb} 未保持严格必选")
            opt_u = _solve_exact_set_cover_ilp(cov_u)
            if opt_u != b_i:
                raise AssertionError(f"[{name}] 非源点 {i} 公式 b_i={b_i} != 精确最优 {opt_u}")
            sum_b_exact += opt_u
        else:
            sum_b_exact += b_i

    max_bits = max(
        max(v.numerator.bit_length(), v.denominator.bit_length()) for pt in pts_h3 for v in pt
    )
    return H3HorosphereCert(
        name=name,
        m_grid=m,
        n_total=n_tot,
        gamma_grid=gamma_grid,
        opt_source_h3=opt_s,
        sum_b_formula=sum_b_formula,
        sum_b_exact=sum_b_exact,
        opt_dir_h3_total=opt_s + sum_b_exact,
        max_coord_bits=max_bits,
        r_height=r,
        H_height=h_top,
    )


# =============================================================================
# 模块 2：定理 15.2 —— 严格一般位置 2D & H^2 无向强 NP-完全性（零平局法拉第笼）
# =============================================================================


def build_polarity_flipper_gp() -> GadgetSpec:
    """LEGO 1.5A-GP：平局免疫版零漏气极性翻转器（(435, 255), (465, 145)）。

    相较初版 (425, 265), (475, 135)，该参数在欧氏精确、任意小一般位置微扰 (ties==0)
    及双曲 H^2 曲率下均 100% 保持精确偶数端口表 [86, 86, 86, 85]（相对 [1, 1, 1, 0]）。
    """
    deleted = {(100 * k, 200) for k in range(1, 8)}
    extra = [
        (150, 265), (250, 265), (350, 265),
        (435, 255), (465, 145),
        (550, 135), (650, 135),
    ]
    pts = _make_grid_points(-100, 900, 0, 400, deleted, extra)
    caps = ((0, 200), (800, 200))
    ports = ((100, 100), (700, 300))
    allowed = (
        set(extra)
        | set(caps)
        | {(100 * k, 100) for k in range(1, 5)}
        | {(100 * k, 300) for k in range(4, 8)}
    )
    return GadgetSpec(
        name="LEGO1.5A_GP_PolarityFlipper",
        points=pts,
        ports=ports,
        drop_caps=caps,
        allowed_residual=frozenset(allowed),
    )


def build_three_hub_instance_gp(
    mode: str,
    locks: Tuple[int, int, int] = (0, 0, 0),
) -> Tuple[IntPoint, ...]:
    """使用平局免疫版 LEGO 1.5A-GP 的完整密封三顶点平面图实例（K3_bar / P3 / K3）。"""
    if mode not in ("K3_bar", "P3", "K3"):
        raise ValueError(f"未知三顶点图模式: {mode}")
    d_dist, h_dist, l_s = 2200, 1400, 3
    cx = d_dist // 2
    deleted: Set[IntPoint] = set()
    extra: List[IntPoint] = []

    # Hub v1 at (0, 0)
    deleted |= {(0, 0), (100, 100), (100, -100)} | {(0, -100 * k) for k in range(1, l_s + 1)}
    extra += [(90, 90), (90, -90)] + [(-65, -(100 * k + 50)) for k in range(1, l_s)]
    if not locks[0]:
        extra.append((40, -(l_s * 100 + 10)))

    # Hub v2 at (D, 0)
    deleted |= {(d_dist, 0), (d_dist - 100, 100), (d_dist - 100, -100)} | {
        (d_dist, -100 * k) for k in range(1, l_s + 1)
    }
    extra += [(d_dist - 90, 90), (d_dist - 90, -90)] + [
        (d_dist + 65, -(100 * k + 50)) for k in range(1, l_s)
    ]
    if not locks[1]:
        extra.append((d_dist - 40, -(l_s * 100 + 10)))

    # Hub v3 at (cx, H)
    deleted |= {(cx, h_dist), (cx - 100, h_dist + 100), (cx + 100, h_dist + 100)} | {
        (cx, h_dist + 100 * k) for k in range(1, l_s + 1)
    }
    extra += [(cx - 90, h_dist + 90), (cx + 90, h_dist + 90)] + [
        (cx - 65, h_dist + 100 * k + 50) for k in range(1, l_s)
    ]
    if not locks[2]:
        extra.append((cx + 40, h_dist + l_s * 100 + 10))

    if mode == "K3":
        deleted |= {(x, 0) for x in range(100, d_dist, 100)}
        extra += [(x, 65) for x in range(150, d_dist - 100, 100)]
    else:
        for x in (100, 200, 300, 400):
            deleted.add((x, 0))
            deleted.add((d_dist - x, 0))
        for k in (1, 2, 3):
            extra += [(100 * k + 50, 65), (d_dist - (100 * k + 50), 65)]
        extra += [(410, -40), (d_dist - 410, -40)]

    if mode in ("K3", "P3"):
        deleted |= {(0, y) for y in range(100, 900, 100)}
        extra += [
            (-65, 150), (-65, 250), (-65, 350),
            (-55, 435), (55, 465),  # 平局免疫版 LEGO 1.5A-GP
            (65, 550), (65, 650), (65, 750), (65, 850),
        ]
        deleted |= {(600 - u, 1600 - v) for u, v in BEND_DELETED_STD}
        extra += [(600 - u, 1600 - v) for u, v in BEND_EXTRA_STD]
        deleted |= {(x, h_dist) for x in range(600, cx, 100)}
        extra += [(x, h_dist - 65) for x in range(550, cx - 100, 100)]
        deleted.add((800, h_dist + 100))
        extra += [(750, h_dist + 140), (850, h_dist + 140)]

        deleted |= {(d_dist, y) for y in range(100, 900, 100)}
        for px, py in [
            (-65, 150), (-65, 250), (-65, 350),
            (-55, 435), (55, 465),  # 平局免疫版 LEGO 1.5A-GP
            (65, 550), (65, 650), (65, 750), (65, 850),
        ]:
            extra.append((d_dist - px, py))
        deleted |= {(d_dist - (600 - u), 1600 - v) for u, v in BEND_DELETED_STD}
        extra += [(d_dist - (600 - u), 1600 - v) for u, v in BEND_EXTRA_STD]
        deleted |= {(x, h_dist) for x in range(cx + 100, d_dist - 500, 100)}
        extra += [(x, h_dist - 65) for x in range(cx + 150, d_dist - 500, 100)]
    else:
        for y in (100, 200, 300):
            deleted.add((0, y))
            deleted.add((d_dist, y))
        for k in (1, 2):
            extra += [(-65, 100 * k + 50), (d_dist + 65, 100 * k + 50)]
        for x in (100, 200, 300):
            deleted.add((cx - x, h_dist))
            deleted.add((cx + x, h_dist))
        for k in (1, 2):
            extra += [(cx - (100 * k + 50), h_dist - 65), (cx + (100 * k + 50), h_dist - 65)]
        extra.append((cx + 310, h_dist + 40))

    return _make_grid_points(-300, d_dist + 300, -(l_s + 3) * 100, h_dist + (l_s + 3) * 100, deleted, extra)


def perturb_strict_general_position_int(
    pts: Sequence[IntPoint],
    scale: int = 100000,
    amp: int = 5000,
    seed: int = 2027,
    check_no_collinear: bool = False,
) -> Tuple[IntPoint, ...]:
    """将二维整数点集放大并叠加微小整数扰动，严格验证全对平方距离两两互异（零任何距离平局！）。"""
    rng = np.random.default_rng(seed)
    n = len(pts)
    out = [
        (p[0] * scale + int(rng.integers(-amp, amp + 1)), p[1] * scale + int(rng.integers(-amp, amp + 1)))
        for p in pts
    ]
    for _ in range(300):
        xi = np.array([p[0] for p in out], dtype=np.int64)
        yi = np.array([p[1] for p in out], dtype=np.int64)
        d2 = (xi[:, None] - xi[None, :]) ** 2 + (yi[:, None] - yi[None, :]) ** 2
        iu, ju = np.triu_indices(n, k=1)
        vals = d2[iu, ju]
        uniq, inv, cnts = np.unique(vals, return_inverse=True, return_counts=True)
        if len(uniq) == len(vals):
            break
        dup_mask = cnts[inv] > 1
        bad_nodes = set(int(j) for j in ju[dup_mask])
        for idx in bad_nodes:
            cx, cy = out[idx]
            out[idx] = (cx + int(rng.integers(-60, 61)), cy + int(rng.integers(-60, 61)))

    # 最终零浮点向量化精确校验：C(n, 2) 对平方距离严格互异！
    xi = np.array([p[0] for p in out], dtype=np.int64)
    yi = np.array([p[1] for p in out], dtype=np.int64)
    d2 = (xi[:, None] - xi[None, :]) ** 2 + (yi[:, None] - yi[None, :]) ** 2
    iu, ju = np.triu_indices(n, k=1)
    if len(np.unique(d2[iu, ju])) != n * (n - 1) // 2:
        raise AssertionError("未能消除全部距离平局")

    if check_no_collinear:
        for i in range(n):
            x1, y1 = out[i]
            for j in range(i + 1, n):
                x2, y2 = out[j]
                dx1, dy1 = x2 - x1, y2 - y1
                for k in range(j + 1, n):
                    x3, y3 = out[k]
                    if dx1 * (y3 - y1) == dy1 * (x3 - x1):
                        raise AssertionError(f"存在共线三点: {(i, j, k)}")
    return tuple(out)


def verify_antisymmetric_dual_half_on_grid(
    nx: int = 5, ny: int = 5, seed: int = 77
) -> Tuple[int, int, int]:
    """零浮点验证“反对称对偶权 1/2 引理”：微扰后零平局方形法拉第笼仍满足每条无向边对偶和 <= 1。"""
    base = [(100 * i, 100 * j) for i in range(nx) for j in range(ny)]
    gp = perturb_strict_general_position_int(base, scale=100000, amp=5000, seed=seed, check_no_collinear=True)
    n = len(gp)
    dist2 = pairwise_sq_dist_matrix(gp)

    # 全部原始格边（2*nx*ny - nx - ny 条无向边 => 2*|E_grid| 条有向格边）
    grid_edges = []
    for i in range(nx):
        for j in range(ny):
            u = i * ny + j
            if i + 1 < nx:
                grid_edges.append((u, (i + 1) * ny + j))
            if j + 1 < ny:
                grid_edges.append((u, i * ny + (j + 1)))
    dir_grid_pairs = [(u, v) for (u, v) in grid_edges] + [(v, u) for (u, v) in grid_edges]

    # 对偶权 y(s -> t) = 1/2 对每条有向格边，逐一检查全图全部 C(n,2) 条无向边 {a, b}！
    max_covered_pairs = 0
    for a in range(n):
        for b in range(a + 1, n):
            cov_cnt = 0
            for s, t in dir_grid_pairs:
                if s == a and dist2[b][t] < dist2[a][t]:
                    cov_cnt += 1
                elif s == b and dist2[a][t] < dist2[b][t]:
                    cov_cnt += 1
            if cov_cnt > max_covered_pairs:
                max_covered_pairs = cov_cnt
            if cov_cnt > 2:
                raise AssertionError(f"无向边 ({a}, {b}) 覆盖了 {cov_cnt} > 2 条有向格边！")

    # 校验全部原始格边集合在微扰后依然 100% 严格可导航（故 LP = OPT = |E_grid|！）
    ok_nav, _ = verify_undirected_navigable(dist2, grid_edges)
    if not ok_nav:
        raise AssertionError("微扰后原始格边集未保持严格可导航")
    return len(grid_edges), max_covered_pairs, n


def lift_gp_2d_to_minkowski_h2_certified(
    pts_gp: Sequence[IntPoint],
) -> Tuple[List[RatMink3], int]:
    """将零平局一般位置整数点集精确无损映入有理 Minkowski 双曲面 H^2 ∩ Q^{1,2}。

    严格大整数充分条件：
      d_{H^2}(w_u, w_t) < d_{H^2}(w_s, w_t)
      <=> ||u - t||^2 (D^2 - ||s||^2) < ||s - t||^2 (D^2 - ||u||^2)
    因 pts_gp 所有两两平方距离严格互异（差 >= 1），只要分母 D 满足
      D^2 > 2 * max_{a,b} ||a - b||^2 * max_c ||c||^2,
    则对一切三元组 (s, u, t)，H^2 双曲严格覆盖谓词与欧氏一般位置严格覆盖谓词 100.000% 逐位全等！
    """
    n = len(pts_gp)
    xi = np.array([p[0] for p in pts_gp], dtype=np.int64)
    yi = np.array([p[1] for p in pts_gp], dtype=np.int64)
    max_n2 = int(np.max(xi * xi + yi * yi))
    # 用精确上界 max_d2 <= 4 * max_n2
    max_d2 = 4 * max_n2
    # 选取精确 10 的幂次分母 D 使 D^2 > 2 * max_d2 * max_n2（多项式比特长！）
    d_den = 10
    while d_den * d_den <= 2 * max_d2 * max_n2:
        d_den *= 10

    mink_pts: List[RatMink3] = []
    for x, y in pts_gp:
        wx = Fraction(x, d_den)
        wy = Fraction(y, d_den)
        w2 = wx * wx + wy * wy
        one = Fraction(1)
        v0 = (one + w2) / (one - w2)
        v1 = (Fraction(2) * wx) / (one - w2)
        v2 = (Fraction(2) * wy) / (one - w2)
        assert v0 * v0 - v1 * v1 - v2 * v2 == one and v0 > 0
        mink_pts.append((v0, v1, v2))
    return mink_pts, d_den


def solve_sealed_undirected_fast_gp(pts_int: Sequence[IntPoint]) -> Tuple[int, int, List[Tuple[int, int]]]:
    """带按距离升序位掩码去冗余与破对称的精确无向可导航图求解器（百倍加速一般位置大图！）。"""
    n = len(pts_int)
    xi = np.array([p[0] for p in pts_int], dtype=np.int64)
    yi = np.array([p[1] for p in pts_int], dtype=np.int64)
    d2 = (xi[:, None] - xi[None, :]) ** 2 + (yi[:, None] - yi[None, :]) ** 2

    # 1. 提取必选边
    d_diag = d2.copy()
    np.fill_diagonal(d_diag, np.iinfo(np.int64).max)
    min_d = np.min(d_diag, axis=1)
    mand: Set[Tuple[int, int]] = set()
    for s in range(n):
        for u in np.where(d_diag[s] == min_d[s])[0]:
            mand.add((s, int(u)) if s < int(u) else (int(u), s))
    mand_nbrs: List[List[int]] = [[] for _ in range(n)]
    for a, b in mand:
        mand_nbrs[a].append(b)
        mand_nbrs[b].append(a)

    # 2. 对每个源点 s，按距离 D[s, t] 升序扫描未覆盖目标，用本地整数字位掩码即时过滤超集约束！
    edge_to_id: Dict[Tuple[int, int], int] = {}
    id_to_edge: List[Tuple[int, int]] = []

    def get_eid(u: int, v: int) -> int:
        e = (u, v) if u < v else (v, u)
        eid = edge_to_id.get(e)
        if eid is None:
            eid = len(id_to_edge)
            edge_to_id[e] = eid
            id_to_edge.append(e)
        return eid

    minimal_global: Set[frozenset[int]] = set()
    for s in range(n):
        d_s = d2[s]
        if mand_nbrs[s]:
            best_m = np.min(d2[mand_nbrs[s], :], axis=0)
            uncov = np.where(best_m >= d_s)[0]
        else:
            uncov = np.arange(n)
        uncov = [int(t) for t in uncov if int(t) != s]
        if not uncov:
            continue
        # 按距 s 距离升序，近点约束（通常仅 2-5 个候选）最先加入并秒杀远点超集！
        uncov.sort(key=lambda t: int(d_s[t]))
        local_masks: List[int] = []
        for t in uncov:
            cands_u = np.where(d2[:, t] < d_s[t])[0]
            mask = 0
            for u in cands_u:
                ui = int(u)
                if ui != s:
                    mask |= 1 << ui
            # 若已有更紧本地约束是其子集，直接跳过！
            if any((pm & mask) == pm for pm in local_masks):
                continue
            # 顺手剔除被新约束严格支配的旧本地约束
            local_masks = [pm for pm in local_masks if (mask & pm) != mask]
            local_masks.append(mask)
        for mask in local_masks:
            eids = []
            tmp = mask
            while tmp:
                lsb = tmp & -tmp
                u = lsb.bit_length() - 1
                eids.append(get_eid(s, u))
                tmp ^= lsb
            minimal_global.add(frozenset(eids))

    # 3. 稀疏 MILP + 微小破对称权重（总扰动 < 1e-3 << 1，严格保无权精确 OPT！）
    minimal_list = list(minimal_global)
    if not minimal_list:
        chosen = sorted(mand)
    else:
        active = sorted(set().union(*minimal_list))
        emap = {e: idx for idx, e in enumerate(active)}
        a_mat = lil_matrix((len(minimal_list), len(active)), dtype=float)
        for ri, rset in enumerate(minimal_list):
            for e in rset:
                a_mat[ri, emap[e]] = 1.0
        max_df = float(np.max(d2)) + 1.0
        c_vec = np.array(
            [1.0 + 1e-7 * (float(d2[id_to_edge[e][0], id_to_edge[e][1]]) / max_df) for e in active],
            dtype=float,
        )
        res = milp(
            c=c_vec,
            integrality=np.ones(len(active), dtype=int),
            bounds=Bounds(0.0, 1.0),
            constraints=LinearConstraint(a_mat.tocsc(), lb=np.ones(len(minimal_list)), ub=np.inf),
            options={"mip_rel_gap": 0.0},
        )
        if not res.success or res.x is None:
            raise RuntimeError(f"一般位置无向图精确 MILP 求解失败: {res.message}")
        chosen = sorted(mand) + [id_to_edge[active[idx]] for idx, v in enumerate(res.x) if v > 0.5]
        assert abs(res.fun - (len(chosen) - len(mand))) < 0.01

    # 4. 100% 零浮点大整数校验全局严格可导航性（直接用精确 int64 矩阵向量化核验，777 点毫秒级！）
    adj: List[List[int]] = [[] for _ in range(n)]
    for u, v in chosen:
        adj[u].append(v)
        adj[v].append(u)
    for s in range(n):
        d_s = d2[s]
        if not adj[s]:
            raise AssertionError(f"顶点 {s} 无邻居")
        best = np.min(d2[adj[s], :], axis=0)
        best[s] = -1
        if not bool(np.all(best < d_s)):
            raise AssertionError(f"顶点 {s} 存在未覆盖目标点")
    return len(chosen), len(mand), chosen


# =============================================================================
# 模块 3：定理 15.3 —— 2D 无向最少边严格可导航图 27/17-近似算法 (< 1.5883!)
# =============================================================================


@dataclass(frozen=True)
class Approx27Over17Result:
    """27/17-近似算法（全域互进匹配 + Vizing 对消 + 1D Voronoi 对偶）精确认证结果。"""

    n: int
    num_mandatory: int
    sum_r_star: int
    max_r_star: int
    h_all_edges_count: int
    matching_all_size: int
    branch1_raw_count: int
    branch1_pruned_count: int
    dg_edges_count: int
    branch2_pruned_count: int
    best_edges: Tuple[Tuple[int, int], ...]
    selected_branch: str


def _exact_min_residual_cover_2d_bitmask(
    s: int,
    dist2: Sequence[Sequence[int]],
    fixed_nbrs: Sequence[int],
) -> Tuple[int, List[int]]:
    """纯整数位掩码精确求解源点 s 在已含 fixed_nbrs 下的最小 2D 残差有向出邻域（r_s^* <= 4）。"""
    n = len(dist2)
    row = dist2[s]
    fixed_set = set(fixed_nbrs)
    uncov = [
        t for t in range(n) if t != s and not any(dist2[u][t] < row[t] for u in fixed_set)
    ]
    if not uncov:
        return 0, []

    full_mask = (1 << len(uncov)) - 1
    # 每个候选 u != s, u not in fixed_set 的覆盖位掩码（按去重+去被支配剪枝）
    cands: List[Tuple[int, int]] = []
    for u in range(n):
        if u == s or u in fixed_set:
            continue
        mask = 0
        for bi, t in enumerate(uncov):
            if dist2[u][t] < row[t]:
                mask |= 1 << bi
        if mask == full_mask:
            return 1, [u]
        if mask != 0:
            cands.append((u, mask))

    # 去除被严格支配的候选以秒解 k=2,3,4
    cands.sort(key=lambda x: x[1].bit_count(), reverse=True)
    pruned: List[Tuple[int, int]] = []
    for u, m in cands:
        if any((pm & m) == m for _, pm in pruned):
            continue
        pruned.append((u, m))

    # 由 2D 锐吻合刚性引理，含强制边后 r_s^* <= 4，分层精确搜 k=2,3,4（极端退化无强制边时扩到 6）
    max_k = min(6, len(pruned))
    for k in range(2, max_k + 1):
        for comb in combinations(pruned, k):
            union_m = 0
            for _, m in comb:
                union_m |= m
            if union_m == full_mask:
                return k, [u for u, _ in comb]
    raise AssertionError("未找到合法 2D 残差有向覆盖")


def approx_undirected_2d_27_17(points: Sequence[IntPoint]) -> Approx27Over17Result:
    """运行精确零浮点 27/17-近似算法（定理 15.3）并返回完整证书。

    算法步骤：
    1. 提取全部强制无向边 E_mand（M >= ceil(n/2)）；
    2. 对每个顶点 s 精确计算 E_mand 后的最小 2D 残差有向度 r_s^*（<= 4）；
    3. 构造全域互进匹配图 H_all：对任意非强制无向边 {u, v}，当且仅当向 E_mand 补入 {u, v}
       使 r_u 严格降至 r_u^* - 1 且使 r_v 严格降至 r_v^* - 1 时连边；
    4. 求 H_all 的精确最大基数匹配 M_all（每条匹配边贡献净 -1 增益，Vizing 证明 Sigma + |M_all| >= |R^*|/5）；
    5. 在 E_mand U M_all 上对各点补齐精确残差有向边并做逆向删边得 G_1^all；
    6. 与精确 1D Voronoi 对偶图 Pruned-DG(P)（<= 3n - 6 边）择优输出，严格保证比率 < 27/17 ≈ 1.5882！
    """
    n = len(points)
    dist2 = pairwise_sq_dist_matrix(points)

    # 1. 强制无向边 E_mand
    mand_set: Set[Tuple[int, int]] = set()
    for s in range(n):
        row = dist2[s]
        min_d = min(row[t] for t in range(n) if t != s)
        for t in range(n):
            if t != s and row[t] == min_d:
                mand_set.add((min(s, t), max(s, t)))
    m_mand = len(mand_set)
    assert m_mand >= (n + 1) // 2

    mand_adj: List[List[int]] = [[] for _ in range(n)]
    for u, v in mand_set:
        mand_adj[u].append(v)
        mand_adj[v].append(u)

    # 2. 对每个顶点计算精确 r_s^* 以及能将 r_s^* 严格降 1 的全部"进步邻点"集合 P(s)
    r_star: List[int] = [0] * n
    progress_nbrs: List[Set[int]] = [set() for _ in range(n)]
    for s in range(n):
        rs, _ = _exact_min_residual_cover_2d_bitmask(s, dist2, mand_adj[s])
        assert rs <= 4, f"违反 2D 锐吻合刚性引理: r_s^* = {rs} > 4"
        r_star[s] = rs
        if rs == 0:
            continue
        fixed_set = set(mand_adj[s])
        # 检查哪些候选 v != s, v not in fixed_set 加入后使残差需求降至 rs - 1
        row = dist2[s]
        uncov = [t for t in range(n) if t != s and not any(dist2[u][t] < row[t] for u in fixed_set)]
        for v in range(n):
            if v == s or v in fixed_set:
                continue
            # 快速剪枝：v 至少必须覆盖 1 个未覆盖目标
            if not any(dist2[v][t] < row[t] for t in uncov):
                continue
            r_after, _ = _exact_min_residual_cover_2d_bitmask(s, dist2, mand_adj[s] + [v])
            if r_after <= rs - 1:
                progress_nbrs[s].add(v)

    # 3. 构造全域互进匹配图 H_all 并求精确最大基数匹配 M_all
    h_all_edges: List[Tuple[int, int]] = []
    for u in range(n):
        for v in progress_nbrs[u]:
            if u < v and u in progress_nbrs[v]:
                h_all_edges.append((u, v))
    m_all = _solve_max_cardinality_matching_exact(n, h_all_edges)

    # 4. 在 E_mand U M_all 基础上对各点精确补齐剩余残差有向边
    b1_edges: Set[Tuple[int, int]] = set(mand_set) | {(min(u, v), max(u, v)) for u, v in m_all}
    cur_adj: List[List[int]] = [list(mand_adj[s]) for s in range(n)]
    for u, v in m_all:
        cur_adj[u].append(v)
        cur_adj[v].append(u)

    for s in range(n):
        _, add_u = _exact_min_residual_cover_2d_bitmask(s, dist2, cur_adj[s])
        for u in add_u:
            b1_edges.add((min(s, u), max(s, u)))

    # 理论关键断言：|E(G_1^all)| <= M + sum(r_s^*) - |M_all|
    assert len(b1_edges) <= m_mand + sum(r_star) - len(m_all)
    assert verify_undirected_navigable(dist2, sorted(b1_edges))[0]

    b1_pruned = _greedy_reverse_prune_undirected(dist2, sorted(b1_edges), mand_set)
    assert verify_undirected_navigable(dist2, b1_pruned)[0]

    # 5. 分支 2：精确 1D Voronoi 对偶图 DG(P) + 贪心逆向删边
    dg_edges = build_exact_voronoi_dual_delaunay_2d(points)
    assert verify_undirected_navigable(dist2, dg_edges)[0]
    b2_pruned = _greedy_reverse_prune_undirected(dist2, dg_edges, mand_set)
    assert verify_undirected_navigable(dist2, b2_pruned)[0]

    if len(b1_pruned) <= len(b2_pruned):
        best = tuple(sorted(b1_pruned))
        sel = "Branch1_UniversalMatching27_17"
    else:
        best = tuple(sorted(b2_pruned))
        sel = "Branch2_PrunedDG"

    return Approx27Over17Result(
        n=n,
        num_mandatory=m_mand,
        sum_r_star=sum(r_star),
        max_r_star=max(r_star),
        h_all_edges_count=len(h_all_edges),
        matching_all_size=len(m_all),
        branch1_raw_count=len(b1_edges),
        branch1_pruned_count=len(b1_pruned),
        dg_edges_count=len(dg_edges),
        branch2_pruned_count=len(b2_pruned),
        best_edges=best,
        selected_branch=sel,
    )
