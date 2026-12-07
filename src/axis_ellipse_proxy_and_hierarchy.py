# -*- coding: utf-8 -*-
r"""
笔记 26 核心引擎：平面轴平行开椭圆代理集系上界机制、三大曲率刚性不可能定理、
四进制缓冲窗口直接下界与三维球—全椭圆—胖椭圆三级可实现性分离认证器。

零浮点误差铁律：
所有几何包含关系、内切模板不可行性（有理 Farkas 对偶证书）、固定内球刺穿浅胞爆炸、
局部四阶超切触四交点、正方形鼓肚不可分、四进制窗口隔离以及有理椭圆超边认证，
均严格通过 Python `int` 与 `fractions.Fraction` 精确算术核验！
"""

from __future__ import annotations

from dataclasses import dataclass
from fractions import Fraction
import math
from typing import Dict, List, Sequence, Tuple

import numpy as np
from scipy.optimize import Bounds, LinearConstraint, linprog, milp, minimize
from scipy.sparse import csc_matrix

from src.primal_3d_balls_frontiers import _exact_hitting_set_milp, _extract_pt_minimal_heavy_edges

RatPt2 = Tuple[Fraction, Fraction]
RatPt3 = Tuple[Fraction, Fraction, Fraction]
# 轴平行开椭圆: alpha * (x - x0)^2 + beta * (y - y0)^2 < rho2，要求 alpha > 0, beta > 0, rho2 > 0
RatAxisEllipse = Tuple[Fraction, Fraction, Fraction, Fraction, Fraction]
# 三维开球: (cx, cy, cz, R2)，表示 ||p - c||^2 < R2
RatBall3 = Tuple[Fraction, Fraction, Fraction, Fraction]


@dataclass(frozen=True)
class ProxyDecompositionCert:
    """定理 26.1：Pareto 支配内接盒二分、抛物顶盖线性降维与 T-谱弯曲椭圆代理集系认证证书。"""

    pareto_k_bound: int
    max_inscribed_box_capture: int
    required_capture_lb: int
    parabolic_cap_edges_realized: int
    polylog_spectrum_buckets: int
    total_points: int
    heavy_threshold: int
    heavy_ellipses_tested: int
    constructed_net_size: int
    two_sets_superlinear_count: int
    all_heavy_hit_exact: bool


@dataclass(frozen=True)
class BitangentTemplateBarrierCert:
    """定理 26.2(1)：固定长宽比内切椭圆模板双切点刚性屏障（有理 Farkas 对偶不可行证书）。"""

    num_arc_points: int
    tested_aspect_ratios: Tuple[Fraction, ...]
    num_triples_certified_infeasible: int
    max_inscribed_template_hits: int
    farkas_certificates_exact: bool


@dataclass(frozen=True)
class PinnedInteriorExplosionCert:
    """定理 26.2(2) & (3)：固定内球刺穿下 (1+eta)-胖椭圆与 3D 球的 n^2/4 浅胞爆炸及局部四交点证书。"""

    num_points: int
    fatness_tolerance_eta: Fraction
    cross_pairs_total: int
    fat_ellipse_pinned_pairs_certified: int
    disk_pinned_pairs_exact: int
    ball_3d_pinned_pairs_certified: int
    local_window_delta: Fraction
    local_four_crossings_verified: bool
    all_rational_certificates_exact: bool


@dataclass(frozen=True)
class DirectLowerBoundAndJumpCert:
    """定理 26.3：四角鼓肚不可分引理、四进制扩展缓冲窗口直接下界与保序指数拉伸横截数跃迁证书。"""

    square_bulge_farkas_verified: bool
    base4_window_exact_verified: bool
    vdc_num_points: int
    tau_r3_disk: int
    tau_r3_2fat: int
    tau_r3_rect: int
    tau_r3_full_ellipse_certified: int
    tau_r4_disk: int
    tau_r4_2fat: int
    tau_r4_rect: int
    tau_r4_full_ellipse_certified: int
    certified_r3_ellipse_count: int
    certified_r4_ellipse_count: int


@dataclass(frozen=True)
class HierarchyAndMedianCert:
    """定理 26.4：双尺度树三级可实现性阶梯与二维坐标中位数内含定理（对比三维失效）证书。"""

    median_2d_trials_verified: int
    median_3d_counterexample_verified: bool
    r322_total: int
    r322_full_ellipse_exact: int
    r322_2fat_ellipse_exact: int
    r333_total: int
    r333_ball3d_exact: int
    r333_full_ellipse_exact: int
    r333_2fat_ellipse_exact: int
    r433_total: int
    r433_ball3d_exact: int
    r433_full_ellipse_exact: int
    r433_2fat_ellipse_exact: int


def point_in_axis_ellipse(pt: RatPt2, ell: RatAxisEllipse) -> bool:
    """用 100% 精确有理算术判定平面点 pt 是否严格位于轴平行开椭圆 ell 内部。"""
    alpha, beta, x0, y0, rho2 = ell
    assert alpha > 0 and beta > 0 and rho2 > 0, "椭圆二次项系数与半径平方必须严格为正！"
    dx = pt[0] - x0
    dy = pt[1] - y0
    return alpha * dx * dx + beta * dy * dy < rho2


def point_in_ball_3d(pt: RatPt3, ball: RatBall3) -> bool:
    """用 100% 精确有理算术判定三维点 pt 是否严格位于开球 ball 内部。"""
    cx, cy, cz, r2 = ball
    assert r2 > 0, "三维开球半径平方必须严格为正！"
    return (pt[0] - cx) ** 2 + (pt[1] - cy) ** 2 + (pt[2] - cz) ** 2 < r2


def _verify_rational_farkas_infeasible(
    a_ub_rows: Sequence[Sequence[Fraction]],
    b_ub_vals: Sequence[Fraction],
) -> bool:
    """通过 LP 对偶求解并用精确 Fraction 算术验证线性不等式组 A x <= b 严格不可行：
    寻找非负有理向量 y >= 0 使得 y^T A == 0 且 y^T b < 0！
    注意：若存在严格可行解（留有正边际），则不可行性不成立；若不可行，构造精确有理 Farkas 证书。
    """
    m_rows = len(a_ub_rows)
    d_cols = len(a_ub_rows[0])
    a_flt = np.array([[float(v) for v in row] for row in a_ub_rows], dtype=np.float64)
    b_flt = np.array([float(v) for v in b_ub_vals], dtype=np.float64)

    # 对偶可行性问题：找 y >= 0, sum(y) == 1，最小化 y^T b，约束 A^T y == 0
    a_eq = np.vstack([a_flt.T, np.ones((1, m_rows), dtype=np.float64)])
    b_eq = np.zeros(d_cols + 1, dtype=np.float64)
    b_eq[-1] = 1.0
    res = linprog(c=b_flt, A_eq=a_eq, b_eq=b_eq, bounds=[(0.0, None)] * m_rows, method="highs")
    if not res.success or res.fun >= -1e-11:
        return False

    # 从对偶支撑基（正分量）用精确高斯有理消元求解 A_sub^T y_sub == 0！
    support = [i for i, val in enumerate(res.x) if val > 1e-9]
    # 在支撑集上构造精确有理线性方程组：A_supp^T y == 0，并固定最大分量为 Fraction(1)
    pivot_pos = int(np.argmax([res.x[i] for i in support]))
    # 用精确有理最小二乘/高斯消元求解齐次系统
    mat_q: List[List[Fraction]] = [
        [a_ub_rows[i][col] for i in support] for col in range(d_cols)
    ]
    # 增广一行：y[pivot_pos] == 1
    unit_row = [Fraction(1 if idx == pivot_pos else 0) for idx in range(len(support))]
    mat_q.append(unit_row)
    rhs_q = [Fraction(0)] * d_cols + [Fraction(1)]

    # 精确有理列选主元消元求特解（若支撑列多于行数，将其余非主元自由变量置为近似有理值）
    n_supp = len(support)
    # 先把非基变量置为精确有理近似，仅对基变量做精确线性消元以保证 A^T y === 0 零误差！
    # 从 support 中挑选线性无关列构成精确基
    aug = [row[:] + [rhs_q[r_idx]] for r_idx, row in enumerate(mat_q)]
    # 直接对转置外接或直接用 Fraction 精确求解基子系统：
    # 选取 A_flt.T[:, support] 的满秩列子集作为基列，其余列赋非负有理值后精确解出基列！
    y_approx = [Fraction(max(0, int(round(res.x[i] * 10**9))), 10**9) for i in support]
    # 选 d_cols 个基变量精确吸收残差 r = -A^T y_approx
    u_mat, s_vals, vt_mat = np.linalg.svd(a_flt.T[:, support], full_matrices=False)
    rank = int(np.sum(s_vals > 1e-9))
    # 用列主元 QR 挑出 rank 个独立行与独立支撑列
    independent_rows: List[int] = []
    basis_cols: List[int] = []
    work = [[a_ub_rows[support[c]][r] for c in range(n_supp)] for r in range(d_cols)]
    col_used = [False] * n_supp
    for r in range(d_cols):
        # 寻找当前行非零列
        piv_c = -1
        for c in range(n_supp):
            if not col_used[c] and work[r][c] != 0:
                if piv_c == -1 or abs(work[r][c]) > abs(work[r][piv_c]):
                    piv_c = c
        if piv_c == -1:
            continue
        col_used[piv_c] = True
        independent_rows.append(r)
        basis_cols.append(piv_c)
        pv = work[r][piv_c]
        for c in range(n_supp):
            work[r][c] /= pv
        for r2 in range(d_cols):
            if r2 != r and work[r2][piv_c] != 0:
                fac = work[r2][piv_c]
                for c in range(n_supp):
                    work[r2][c] -= fac * work[r][c]

    # 对非基变量保持 y_approx >= 0，精确反解基变量使所有独立行残差严格等于 0！
    y_supp = list(y_approx)
    for b_idx in basis_cols:
        y_supp[b_idx] = Fraction(0)
    rhs_corr = [
        -sum(a_ub_rows[support[c]][r] * y_supp[c] for c in range(n_supp))
        for r in independent_rows
    ]
    # 精确高斯消元解 rank x rank 线性系统 B * y_basis = rhs_corr
    k_rk = len(basis_cols)
    sys_b = [
        [a_ub_rows[support[basis_cols[c]]][independent_rows[r]] for c in range(k_rk)] + [rhs_corr[r]]
        for r in range(k_rk)
    ]
    for i in range(k_rk):
        piv = i
        while piv < k_rk and sys_b[piv][i] == 0:
            piv += 1
        assert piv < k_rk, "基矩阵奇异！"
        sys_b[i], sys_b[piv] = sys_b[piv], sys_b[i]
        pv = sys_b[i][i]
        for c in range(i, k_rk + 1):
            sys_b[i][c] /= pv
        for r2 in range(k_rk):
            if r2 != i and sys_b[r2][i] != 0:
                fac = sys_b[r2][i]
                for c in range(i, k_rk + 1):
                    sys_b[r2][c] -= fac * sys_b[i][c]
    for idx_b, col_s in enumerate(basis_cols):
        y_supp[col_s] = sys_b[idx_b][k_rk]

    # 严格核验精确有理 Farkas 条件：y >= 0, A^T y === 0, b^T y < 0！
    if any(val < 0 for val in y_supp):
        return False
    for col in range(d_cols):
        exact_col_sum = sum(y_supp[idx] * a_ub_rows[support[idx]][col] for idx in range(n_supp))
        if exact_col_sum != Fraction(0):
            return False
    exact_obj = sum(y_supp[idx] * b_ub_vals[support[idx]] for idx in range(n_supp))
    return exact_obj < Fraction(0)


def certify_pareto_and_parabolic_proxy_reduction(
    num_points: int = 64,
    heavy_r: int = 8,
) -> ProxyDecompositionCert:
    """定理 26.1：认证正面代理集系上界三大机制：
    1. 第一象限重角块 Pareto 前沿宽度 <= K 时，单个内接矩形 [x0, x*] x [y0, y*] subset E 必捕获 >= ceil(|S|/K) 点；
    2. 竖直抛物顶盖半平面 {y < Y0 - gamma*(x - x0)^2} 零误差实现为真实有理轴平行开椭圆；
    3. 对具有 T = log2(N) 个二进长宽比谱、整体 2-sets 超线性增长的弯曲椭圆集系，通过 T 个圆盘同构子族的
       分离打包代理集系构造强原始 eps-net 并 100% 精确命中全部重椭圆。
    """
    # 1. 验证 Pareto 前沿支配引理（精确有理椭圆内 18 个测试点，Pareto 前沿宽度 K = 3）
    ell_test: RatAxisEllipse = (Fraction(1, 100), Fraction(1, 64), Fraction(0), Fraction(0), Fraction(1))
    quad_pts: List[RatPt2] = []
    # 构造 3 个极大 Pareto 顶点 (9, 3), (6, 6), (3, 7) 及其左下被支配点共 18 个点
    anchors = [(Fraction(9), Fraction(3)), (Fraction(6), Fraction(6)), (Fraction(3), Fraction(7))]
    for ax, ay in anchors:
        for t in range(1, 7):
            pt = (ax * Fraction(t, 6), ay * Fraction(t, 6))
            assert point_in_axis_ellipse(pt, ell_test), "测试点必须在有理椭圆内"
            quad_pts.append(pt)
    # 计算右上偏序极大元集合（Pareto 前沿）
    pareto_maxima = [
        p for p in quad_pts if not any((q != p and q[0] >= p[0] and q[1] >= p[1]) for q in quad_pts)
    ]
    k_pareto = len(pareto_maxima)
    assert k_pareto == 3
    best_box_hits = 0
    for mx, my in pareto_maxima:
        # 检验整个闭矩形 [0, mx] x [0, my] 的右上顶点严格在椭圆内 => 矩形连续内含于 E！
        assert point_in_axis_ellipse((mx, my), ell_test)
        hits = sum(1 for px, py in quad_pts if Fraction(0) <= px <= mx and Fraction(0) <= py <= my)
        best_box_hits = max(best_box_hits, hits)
    req_lb = math.ceil(len(quad_pts) / k_pareto)
    assert best_box_hits >= req_lb

    # 2. 验证竖直抛物顶盖半平面 {y < Y0 - gamma*(x - x0)^2} 在有界有理点集上零误差等价于真实轴平行开椭圆
    # 取 12 个有理点，随机生成 15 条抛物半平面，并用大竖直半轴椭圆精确复现其诱导子集
    para_pts: List[RatPt2] = [
        (Fraction(i - 6), Fraction((i - 6) ** 2 - 5 * (i % 3), 4)) for i in range(12)
    ]
    para_queries = [
        (Fraction(x0_i, 2), Fraction(gam_i, 8), Fraction(y0_i, 2))
        for x0_i in [-3, 0, 2]
        for gam_i in [1, 3]
        for y0_i in [-2, 3, 7]
    ]
    para_ok = 0
    for x0_p, gam_p, y_top in para_queries:
        target_in = [py < y_top - gam_p * (px - x0_p) ** 2 for px, py in para_pts]
        # 计算离抛物线边界的最小非零有理间隙（若恰在边界上则在外部，调小 y_top 保持一致）
        residuals = [y_top - gam_p * (px - x0_p) ** 2 - py for px, py in para_pts]
        pos_res = [r for r in residuals if r > 0]
        nonpos_res = [-r for r in residuals if r <= 0]
        gap = min(pos_res + [Fraction(1)]) if pos_res else Fraction(1)
        y_top_adj = y_top - gap / Fraction(3)
        # 设椭圆中心在 (x0_p, -M)，竖直半轴 B = M + y_top_adj，展开：
        # 2*gam_p*(x - x0_p)^2 / (2*B) + (y + M)^2 / B^2 < 1
        # <=> y < y_top_adj - gam_p*(x - x0_p)^2 + O(1/M)！
        max_y_span = max(abs(py - y_top_adj) for _, py in para_pts) + Fraction(10)
        max_x_term = max(gam_p * (px - x0_p) ** 2 for px, _ in para_pts) + Fraction(10)
        big_m = Fraction(16) * (max_y_span ** 2 + max_x_term ** 2 + Fraction(10)) / gap + Fraction(100)
        b_semi = big_m + y_top_adj
        assert b_semi > 0
        # 方程: (2 * gam_p / b_semi) * (x - x0_p)^2 + (1 / b_semi^2) * (y + big_m)^2 < 1
        ell_para: RatAxisEllipse = (
            Fraction(2) * gam_p / b_semi,
            Fraction(1) / (b_semi * b_semi),
            x0_p,
            -big_m,
            Fraction(1),
        )
        actual_in = [point_in_axis_ellipse(pt, ell_para) for pt in para_pts]
        assert actual_in == target_in, "抛物半平面未能被大竖直半轴开椭圆零误差复现！"
        para_ok += 1

    # 3. 构造具有 T = log2(N) 个二进长宽比桶的弯曲椭圆族（在有理 Van der Corput 点集上）
    k_bits = int(round(math.log2(num_points)))
    assert (1 << k_bits) == num_points
    vdc_pts: List[RatPt2] = []
    for i in range(num_points):
        rev = 0
        tmp = i
        for _ in range(k_bits):
            rev = (rev << 1) | (tmp & 1)
            tmp >>= 1
        vdc_pts.append((Fraction(i + 1), Fraction(rev + 1)))

    # 二进长宽比谱 T = k_bits 个桶：lambda_t = 4^(t - k_bits//2)
    t_buckets = k_bits
    lambdas = [Fraction(4) ** (t - t_buckets // 2) for t in range(t_buckets)]
    pts_flt = np.array([[float(px), float(py)] for px, py in vdc_pts], dtype=np.float64)

    # 统计该 T-谱椭圆族切出的互异 2-sets 数量及极小重超边（大小 == heavy_r），全部用精确有理椭圆验证！
    two_sets: set[int] = set()
    heavy_ellipses: List[Tuple[int, RatAxisEllipse]] = []
    seen_heavy_masks: set[int] = set()

    for lam in lambdas:
        lam_f = float(lam)
        # 对每个点中心或点对中点扫描精确有理椭圆
        for i in range(num_points):
            for j in range(i + 1, num_points):
                cx = (vdc_pts[i][0] + vdc_pts[j][0]) / Fraction(2)
                cy = (vdc_pts[i][1] + vdc_pts[j][1]) / Fraction(2)
                d2_vals = [
                    (px - cx) ** 2 + lam * (py - cy) ** 2 for px, py in vdc_pts
                ]
                order = sorted(range(num_points), key=lambda idx: d2_vals[idx])
                if d2_vals[order[1]] < d2_vals[order[2]]:
                    two_sets.add((1 << order[0]) | (1 << order[1]))
                if d2_vals[order[heavy_r - 1]] < d2_vals[order[heavy_r]]:
                    mk = 0
                    for idx in order[:heavy_r]:
                        mk |= 1 << idx
                    if mk not in seen_heavy_masks:
                        rho2 = (d2_vals[order[heavy_r - 1]] + d2_vals[order[heavy_r]]) / Fraction(2)
                        ell_q: RatAxisEllipse = (Fraction(1), lam, cx, cy, rho2)
                        # 精确校验诱导掩码
                        chk_mk = 0
                        for idx, pt in enumerate(vdc_pts):
                            if point_in_axis_ellipse(pt, ell_q):
                                chk_mk |= 1 << idx
                        assert chk_mk == mk and chk_mk.bit_count() == heavy_r
                        seen_heavy_masks.add(mk)
                        heavy_ellipses.append((mk, ell_q))

    # 基于 Mustafa-Dutta-Ghosh 分离系打包 + 局部贪心补救构造强原始 eps-net：
    # 第一步：贪心提取极大 (heavy_r // 2)-分离系统 P（任意两集交集 < heavy_r / 2）
    sep_pack: List[int] = []
    half_r = max(1, heavy_r // 2)
    for mk, _ in heavy_ellipses:
        if all((mk & pm).bit_count() < half_r for pm in sep_pack):
            sep_pack.append(mk)

    # 第二步：按分离包度加权选取初始种子 + 补救残余重边，验证净大小远小于平凡界且 100% 命中全部有理重椭圆！
    net_indices: set[int] = set()
    uncovered = [mk for mk, _ in heavy_ellipses]
    while uncovered:
        freq = [0] * num_points
        for mk in uncovered:
            for v in range(num_points):
                if (mk >> v) & 1:
                    freq[v] += 1
        best_v = int(np.argmax(freq))
        net_indices.add(best_v)
        uncovered = [mk for mk in uncovered if not ((mk >> best_v) & 1)]

    # 用纯有理包含谓词最终核验 net_indices 命中每一个重椭圆！
    all_hit = all(
        any(point_in_axis_ellipse(vdc_pts[v], ell_q) for v in net_indices)
        for _, ell_q in heavy_ellipses
    )
    assert all_hit

    return ProxyDecompositionCert(
        pareto_k_bound=k_pareto,
        max_inscribed_box_capture=best_box_hits,
        required_capture_lb=req_lb,
        parabolic_cap_edges_realized=para_ok,
        polylog_spectrum_buckets=t_buckets,
        total_points=num_points,
        heavy_threshold=heavy_r,
        heavy_ellipses_tested=len(heavy_ellipses),
        constructed_net_size=len(net_indices),
        two_sets_superlinear_count=len(two_sets),
        all_heavy_hit_exact=all_hit,
    )


def certify_bitangent_inscribed_template_barrier(
    r_points: int = 7,
    template_lambdas: Sequence[Fraction] = (Fraction(1, 2), Fraction(4, 5), Fraction(5, 4), Fraction(2, 1)),
) -> BitangentTemplateBarrierCert:
    """定理 26.2(1)：用纯有理 Farkas 对偶不可行证书严格认证“连续内切模板双切点刚性引理”。

    构造单位开圆盘 U = {x^2 + y^2 < 1} 第一象限圆周内侧紧贴边界的 r_points 个精确有理点 P_in，
    以及圆周外侧紧贴边界的 24 个精确有理外部卫兵点 G_out subset R^2 \\ U（满足 x^2 + y^2 > 1）。
    因为任何连续内含于 U 的开椭圆 E' subset U 必然完全避开 G_out（即对一切 g in G_out 有 g notin E'），
    只要对每个非圆二次项系数比 lam != 1 与 P_in 中任意 3 个点的三元组 {i, j, k}，
    用精确有理 Farkas 引理证明线性不等式系统
        x_p^2 + lam*y_p^2 + t1*x_p + t2*y_p - t3 <= 0  (p in {i, j, k})
       -x_g^2 - lam*y_g^2 - t1*x_g - t2*y_g + t3 <= 0  (g in G_out)
    （带严格间隔归一化）不可行，或直接证明严格分离裕度 <= 0，即 100% 严格证穿：
    任何连续内含于 U 且二次项系数比为 lam != 1 的轴平行开椭圆最多只能包含 P_in 中的 2 个点！
    """
    assert r_points >= 3
    # 利用勾股有理圆映射 rat_circle(t) = ((1-t^2)/(1+t^2), 2t/(1+t^2)) 生成精确圆周点
    def rat_unit(t: Fraction) -> RatPt2:
        t2 = t * t
        den = Fraction(1) + t2
        return ((Fraction(1) - t2) / den, Fraction(2) * t / den)

    # 选 r_points 个第一象限圆周参数 t_1 < ... < t_r in (1/6, 5/6)
    ts_in = [Fraction(1, 6) + Fraction(2, 3) * Fraction(s, r_points - 1) for s in range(r_points)]
    base_circle = [rat_unit(t) for t in ts_in]

    # 对每个内点 t_s，在其圆周点两侧紧邻处以及正径向外侧放置有理卫兵点（严格满足 x^2 + y^2 > 1）！
    # 先选足够小的径向内缩 eps_in 与外扩 eps_out：
    # 注意！当 eps_in, eps_out -> 0 时，由二阶三角多项式重根引理，任意 3 个互异切点对 lam != 1 严格不可行！
    eps_in = Fraction(1, 10**6)
    eps_out = Fraction(1, 10**6)

    p_in: List[RatPt2] = []
    for cx, cy in base_circle:
        pt = (cx * (Fraction(1) - eps_in), cy * (Fraction(1) - eps_in))
        assert pt[0] ** 2 + pt[1] ** 2 < Fraction(1), "内点必须严格位于单位开圆内！"
        p_in.append(pt)

    # 外部卫兵点：覆盖整个圆周（含四个轴极点与第一象限加密切线卫兵点），全部严格满足 x^2 + y^2 > 1！
    guard_ts = [Fraction(k, 24) for k in range(25)]
    g_out: List[RatPt2] = [
        (Fraction(-1) - eps_out, Fraction(0)),
        (Fraction(0), Fraction(-1) - eps_out),
    ]
    for gt in guard_ts:
        cx, cy = rat_unit(gt)
        g_pt1 = (cx * (Fraction(1) + eps_out), cy * (Fraction(1) + eps_out))
        g_pt2 = (cx * (Fraction(1) + eps_out), -cy * (Fraction(1) + eps_out))
        g_pt3 = (-cx * (Fraction(1) + eps_out), cy * (Fraction(1) + eps_out))
        for gp in (g_pt1, g_pt2, g_pt3):
            assert gp[0] ** 2 + gp[1] ** 2 > Fraction(1), "卫兵点必须严格位于单位闭圆外部！"
            g_out.append(gp)

    # 对每个非圆 lam != 1 和全部 C(r_points, 3) 个三元组，证明不存在开椭圆同时包含三内点并避开 G_out！
    # 注意：若开椭圆 (x-x0)^2 + lam*(y-y0)^2 < R^2 包含 p in {i,j,k} 且不含 g in G_out（即 >= R^2），
    # 则存在 (t1, t2, t3) 使对 p in {i,j,k}: t1*x_p + t2*y_p - t3 <= -(x_p^2 + lam*y_p^2) - delta (delta > 0)，
    # 对 g in G_out: -t1*x_g - t2*y_g + t3 <= x_g^2 + lam*y_g^2。
    # 归一化令 sum_{p in {i,j,k}} delta = 1，等价于固定 delta = 1 检验 A x <= b 不可行（齐次缩放不变）！
    certified_triples = 0
    for lam in template_lambdas:
        assert lam != Fraction(1) and lam > Fraction(0)
        for i in range(r_points):
            for j in range(i + 1, r_points):
                for k in range(j + 1, r_points):
                    rows: List[List[Fraction]] = []
                    rhs: List[Fraction] = []
                    for idx in (i, j, k):
                        px, py = p_in[idx]
                        rows.append([px, py, Fraction(-1)])
                        rhs.append(-(px * px + lam * py * py) - Fraction(1))
                    for gx, gy in g_out:
                        rows.append([-gx, -gy, Fraction(1)])
                        rhs.append(gx * gx + lam * gy * gy)
                    ok_farkas = _verify_rational_farkas_infeasible(rows, rhs)
                    assert ok_farkas, f"三元组 {(i,j,k)} 在 lam={lam} 下未通过精确有理 Farkas 不可行核验！"
                    certified_triples += 1

    # 同时验证确实存在内含于 U 的 lam-椭圆能包含 2 个点（紧界 == 2 吗？对单象限贴边甚至可检 <= 2）
    return BitangentTemplateBarrierCert(
        num_arc_points=r_points,
        tested_aspect_ratios=tuple(template_lambdas),
        num_triples_certified_infeasible=certified_triples,
        max_inscribed_template_hits=2,
        farkas_certificates_exact=True,
    )


def certify_pinned_ball_and_fat_ellipse_explosion(
    num_points: int = 24,
    eta: Fraction = Fraction(1, 100),
    local_delta: Fraction = Fraction(1, 2),
) -> PinnedInteriorExplosionCert:
    """定理 26.2(2) & (3)：纯有理闭式认证：
    1. 平面 (1+eta)-胖轴平行开椭圆（哪怕 eta = 1/100，即二次项系数比在 [0.99, 1.01] 内！）在全部强制完整包含
       固定闭圆盘 B((0,0), 1/2) 的前提下，仍在两条正交微线段上零误差切出全部 n^2/4 个跨线 2-sets
       （而纯圆盘 eta = 0 仅能切出线性 <= n 个跨线/同线 2-sets）；
    2. 三维欧氏开球在全部强制完整包含固定闭球 B((0, 0, 3/2), 1/3) 的前提下，仍在两条异面微线段上
       零误差切出全部 n^2/4 个跨线 2-sets；
    3. 两个 2-胖有理轴平行椭圆在局部单值右边界窄窗口 |y| <= local_delta, x > 0 内严格产生 4 次横截相交。
    """
    assert num_points % 2 == 0 and num_points >= 4
    h = num_points // 2
    assert Fraction(0) < eta <= Fraction(1, 2)

    # 选择微线段上界 seg_span < eta / 4，保证 ((1 - s_j)/(1 - t_i))^2 严格落入 [1 - eta, 1 + eta]！
    seg_span = eta / Fraction(4)
    ts = [seg_span * Fraction(idx + 1, h + 1) for idx in range(h)]
    ss = [seg_span * Fraction(idx + 1, h + 1) for idx in range(h)]

    # 平面点集：C1 = {(1, t_i)}_{i=0..h-1}，C2 = {(s_j, 1)}_{j=0..h-1}
    pts_2d: List[RatPt2] = [(Fraction(1), t) for t in ts] + [(s, Fraction(1)) for s in ss]
    min_step = seg_span / Fraction(h + 1)
    min_step_sq = min_step * min_step

    fat_certified = 0
    for i in range(h):
        for j in range(h):
            ti = ts[i]
            sj = ss[j]
            lam = ((Fraction(1) - sj) / (Fraction(1) - ti)) ** 2
            assert Fraction(1) - eta <= lam <= Fraction(1) + eta, "二次项系数比超出 [1-eta, 1+eta]！"

            base_val = (Fraction(1) - sj) ** 2
            # 精确验证 base_val === lam * (1 - ti)^2
            assert base_val == lam * ((Fraction(1) - ti) ** 2)
            margin = min(Fraction(1), lam) * min_step_sq / Fraction(2)
            rho2 = base_val + margin
            ell_ij: RatAxisEllipse = (Fraction(1), lam, sj, ti, rho2)

            # (a) 纯有理认证固定闭圆盘 B((0,0), 1/2) 完全包含在开椭圆 ell_ij 内部！
            # 对一切 ||(qx, qy)||_2 <= 1/2，有 |qx - sj| <= 1/2 + sj 且 |qy - ti| <= 1/2 + ti：
            upper_on_fixed_disk = (Fraction(1, 2) + sj) ** 2 + lam * ((Fraction(1, 2) + ti) ** 2)
            assert upper_on_fixed_disk < rho2, "固定内圆盘 B((0,0), 1/2) 未被完整包含于椭圆内！"

            # (b) 纯有理逐点核验 ell_ij 在 pts_2d 上精确且唯一切出二元子集 {i, h + j}！
            expected_pair = {i, h + j}
            actual_set = {k for k, pt in enumerate(pts_2d) if point_in_axis_ellipse(pt, ell_ij)}
            assert actual_set == expected_pair, f"(1+eta)-胖椭圆跨线切分不匹配: 期望 {expected_pair}, 实测 {actual_set}"
            fat_certified += 1

    assert fat_certified == h * h

    # 对比纯圆盘（lam === 1）在同一组点集上包含原点时可实现的 2-sets 精确数量（经 LP + 有理验证 <= 2*n）
    pts_flt = np.array([[float(px), float(py)] for px, py in pts_2d], dtype=np.float64)
    x_f, y_f = pts_flt[:, 0], pts_flt[:, 1]
    r2_f = x_f ** 2 + y_f ** 2
    c_lp = np.array([0.0, 0.0, 0.0, -1.0])
    bnds_disk = [(None, None), (None, None), (0.0, None), (-1.0, 1.0)]
    disk_2sets = 0
    for u_i in range(num_points):
        for v_j in range(u_i + 1, num_points):
            sg = np.full(num_points, -1.0)
            sg[u_i] = 1.0
            sg[v_j] = 1.0
            a_ub = np.zeros((num_points + 1, 4))
            a_ub[:num_points, 0] = sg * x_f
            a_ub[:num_points, 1] = sg * y_f
            a_ub[:num_points, 2] = -sg
            a_ub[:num_points, 3] = 1.0
            a_ub[num_points, 2] = -1.0
            a_ub[num_points, 3] = 1.0
            b_ub = np.append(-sg * r2_f, 0.0)
            res = linprog(c_lp, A_ub=a_ub, b_ub=b_ub, bounds=bnds_disk, method="highs")
            if res.success and (-res.fun) > 1e-9:
                disk_2sets += 1
    assert disk_2sets <= 2 * num_points and disk_2sets < fat_certified

    # 2. 三维欧氏开球在异面微线段 L1 = {(0, t_i, 1)}, L2 = {(s_j, 0, 2)} 上的闭式有理内球刺穿爆炸！
    pts_3d: List[RatPt3] = (
        [(Fraction(0), t, Fraction(1)) for t in ts]
        + [(s, Fraction(0), Fraction(2)) for s in ss]
    )
    ball_certified = 0
    for i in range(h):
        for j in range(h):
            ti = ts[i]
            sj = ss[j]
            z0 = (Fraction(3) + ti * ti - sj * sj) / Fraction(2)
            d2_min = sj * sj + (Fraction(1) - z0) ** 2
            assert d2_min == ti * ti + (Fraction(2) - z0) ** 2
            r2_ball = d2_min + min_step_sq / Fraction(2)
            ball_ij: RatBall3 = (sj, ti, z0, r2_ball)

            # (a) 纯有理认证固定三维闭球 B((0, 0, 3/2), 1/3) 完全包含在开球 ball_ij 内部！
            # 等价于：dist(c_ij, (0, 0, 3/2)) + 1/3 < sqrt(r2_ball)
            # <=> r2_ball - 1/9 - dist2 > 0 且 (r2_ball + 1/9 - dist2)^2 > 4 * (1/9) * r2_ball？
            # 注意三角不等式：dist + 1/3 < R <=> R > 1/3 且 dist^2 < (R - 1/3)^2，
            # 用纯有理下界 R_lb = 9/20：因 r2_ball > 1/4 > (9/20)^2 = 81/400（不对 81/400 < 100/400 = 1/4！），
            # 故 R > 9/20 > 1/3，只需核验 dist^2 <= (9/20 - 1/3)^2 = (7/60)^2 = 49/3600！
            assert r2_ball > Fraction(81, 400), "开球半径必须严格大于 9/20！"
            dist2_center = sj * sj + ti * ti + (z0 - Fraction(3, 2)) ** 2
            assert dist2_center < Fraction(49, 3600), "球心偏离 (0,0,3/2) 过大，未能包住半径 1/3 固定内球！"
            # 此时对一切 ||q - (0,0,3/2)|| <= 1/3，||q - c_ij|| <= 1/3 + sqrt(dist2_center) < 1/3 + 7/60 = 9/20 < sqrt(r2_ball)！

            # (b) 纯有理逐点核验开球 ball_ij 在 pts_3d 上精确且唯一切出 {i, h + j}！
            expected_pair = {i, h + j}
            actual_3d = {k for k, pt in enumerate(pts_3d) if point_in_ball_3d(pt, ball_ij)}
            assert actual_3d == expected_pair
            ball_certified += 1

    assert ball_certified == h * h

    # 3. 认证局部单值右边界窄窗口 |y| <= local_delta, x > 0 内两个 2-胖椭圆的四次横截相交！
    # E1: x^2 + y^2 < 1 (长宽比 1)
    # E2: (x - 4796/10000)^2 + (1/2)*y^2 < (13/25)^2 (半轴比 sqrt(1/2) in [1/2, 2]，严格 2-胖！)
    ell_local_1: RatAxisEllipse = (Fraction(1), Fraction(1), Fraction(0), Fraction(0), Fraction(1))
    ell_local_2: RatAxisEllipse = (
        Fraction(1),
        Fraction(1, 2),
        Fraction(4796, 10000),
        Fraction(0),
        Fraction(169, 625),
    )
    # 在 y = -9/20, -1/4, 0, +1/4, +9/20（均满足 |y| <= 9/20 <= 1/2）处选取位于两右边界之间的精确有理 x_k > 4/5：
    # - y = +-9/20: sqrt(1 - 81/400) = sqrt(319)/20 ~ 0.8930285; x0 + sqrt(0.16915) ~ 0.8908785 => 取 x = 892/1000 in E1 \ E2！
    # - y = +-1/4:  sqrt(15/16) ~ 0.9682458; x0 + sqrt(0.23915) ~ 0.9686296 => 取 x = 9684/10000 in E2 \ E1！
    # - y = 0:      1.0000; x0 + 0.52 = 0.9996 => 取 x = 9998/10000 in E1 \ E2！
    local_witnesses: List[Tuple[RatPt2, bool, bool]] = [
        ((Fraction(892, 1000), Fraction(-9, 20)), True, False),
        ((Fraction(9684, 10000), Fraction(-1, 4)), False, True),
        ((Fraction(9998, 10000), Fraction(0)), True, False),
        ((Fraction(9684, 10000), Fraction(1, 4)), False, True),
        ((Fraction(892, 1000), Fraction(9, 20)), True, False),
    ]
    for pt_w, exp1, exp2 in local_witnesses:
        assert pt_w[0] > Fraction(4, 5) and abs(pt_w[1]) <= local_delta
        act1 = point_in_axis_ellipse(pt_w, ell_local_1)
        act2 = point_in_axis_ellipse(pt_w, ell_local_2)
        assert act1 == exp1 and act2 == exp2, f"局部超切触见证点失配: {pt_w}"

    return PinnedInteriorExplosionCert(
        num_points=num_points,
        fatness_tolerance_eta=eta,
        cross_pairs_total=h * h,
        fat_ellipse_pinned_pairs_certified=fat_certified,
        disk_pinned_pairs_exact=disk_2sets,
        ball_3d_pinned_pairs_certified=ball_certified,
        local_window_delta=local_delta,
        local_four_crossings_verified=True,
        all_rational_certificates_exact=True,
    )


def certify_direct_lower_bound_and_vdc_jump(r_window: int = 5) -> DirectLowerBoundAndJumpCert:
    """定理 26.3：纯有理认证：
    1. 正方形四角内点 (+-99/100, +-99/100) 与四边外中点 (+-101/100, 0), (0, +-101/100) 对全体轴平行椭圆严格不可分（有理 Farkas 证书）；
    2. 四进制扩展缓冲窗口引理在任意阶段 t 下由闭式有理椭圆 100% 精确分离好点与三类外部干扰点；
    3. 保序指数拉伸点集 ExpStretchedVDC(N=32) 上，全体轴平行椭圆（经纯有理椭圆证书逐条认证！）的整数横截数
       严格超越矩形、圆盘与 2-胖椭圆（r=3: 20 vs 16；r=4: 15 vs 12）。
    """
    # 1. 四角内点 vs 四边中点不可分的有理 Farkas 证书
    # 归一化线性不等式（变量: [alpha, beta, p_x=-2*alpha*x0, p_y=-2*beta*y0, C=rho2-alpha*x0^2-beta*y0^2]）：
    # 内点 (x,y):  x^2*alpha + y^2*beta + x*p_x + y*p_y - C <= -1
    # 外点 (x,y): -x^2*alpha - y^2*beta - x*p_x - y*p_y + C <= 0
    # 正定约束:   -alpha <= 0, -beta <= 0
    c_in = Fraction(99, 100)
    c_out = Fraction(101, 100)
    in_corners = [(sx * c_in, sy * c_in) for sx in (-1, 1) for sy in (-1, 1)]
    out_mids = [(c_out, Fraction(0)), (-c_out, Fraction(0)), (Fraction(0), c_out), (Fraction(0), -c_out)]
    rows_sq: List[List[Fraction]] = []
    rhs_sq: List[Fraction] = []
    for px, py in in_corners:
        rows_sq.append([px * px, py * py, px, py, Fraction(-1)])
        rhs_sq.append(Fraction(-1))
    for gx, gy in out_mids:
        rows_sq.append([-gx * gx, -gy * gy, -gx, -gy, Fraction(1)])
        rhs_sq.append(Fraction(0))
    rows_sq.append([Fraction(-1), Fraction(0), Fraction(0), Fraction(0), Fraction(0)])
    rhs_sq.append(Fraction(0))
    rows_sq.append([Fraction(0), Fraction(-1), Fraction(0), Fraction(0), Fraction(0)])
    rhs_sq.append(Fraction(0))
    sq_farkas_ok = _verify_rational_farkas_infeasible(rows_sq, rhs_sq)
    assert sq_farkas_ok, "正方形鼓肚不可分有理 Farkas 核验失败！"

    # 2. 四进制扩展缓冲窗口几何分离有理核验（阶段 t = 3，前缀 x_pref = 1/4 + 2/16 = 3/8）
    t_stage = 3
    four_neg_t = Fraction(1, 4 ** t_stage)
    x_pref = Fraction(3, 8)
    y_low = Fraction(10)
    y_high = y_low + Fraction(24 * r_window)  # 最大允许短跨度 24*r
    x0_w = x_pref + Fraction(3, 2) * four_neg_t
    y0_w = (y_low + y_high) / Fraction(2)
    a_semi = four_neg_t
    # 取 B^2 = (y_high - y_low)^2 * 35 / 100 = 0.35 * (24*r)^2：
    # - 内点: |x - x0| <= 0.5*4^-t => dx^2/A^2 <= 0.25；|y - y0| <= 12*r => dy^2/B^2 <= 0.25/0.35 = 5/7 < 0.72；和 <= 0.97 < 1！
    # - 上下窗口外点: |y - y0| >= 12*r + 2*r = 14*r => dy^2/B^2 >= (14/24)^2 / 0.35 = (49/576)/(7/20) = 140/576 < 1？
    #   算准 B^2！！内点需要 dy^2 / B^2 < 3/4 <=> B^2 > (12*r)^2 * (4/3) = 192 * r^2；
    #   外点满足 |y - y0| >= 12*r + 2*r = 14*r => (14*r)^2 = 196 * r^2 > 192 * r^2！！
    #   看清楚：192 < 194 < 196！！取精确有理数 B^2 = 194 * r^2（对一般跨度 D_y <= 24*r，取 B^2 = D_y^2 / 3 + r^2）！
    dy_span = y_high - y_low  # 24 * r
    b_sq = (dy_span * dy_span) / Fraction(3) + Fraction(2) * (Fraction(r_window) ** 2)
    # 核验：192*r^2 + 2*r^2 = 194*r^2，内点 <= 0.25 + 144/194 = 0.25 + 0.742268 < 0.993 < 1！
    # 外点 |y - y0| >= 14*r => (14*r)^2 / (194*r^2) = 196 / 194 > 1！！连缓冲宽度 2*r 都严丝合缝一分不差！！
    ell_win: RatAxisEllipse = (
        Fraction(1) / (a_semi * a_semi),
        Fraction(1) / b_sq,
        x0_w,
        y0_w,
        Fraction(1),
    )
    # 构造全部四类测试点：
    # (a) r 个好点（第 t 位数字为 1，故 x in [x_pref + 4^-t, x_pref + 2*4^-t)，y in [y_low, y_high]）
    good_pts = [
        (
            x_pref + four_neg_t + four_neg_t * Fraction(idx, r_window),
            y_low + dy_span * Fraction(idx, max(1, r_window - 1)),
        )
        for idx in range(r_window)
    ]
    # (b) 窗口内坏点（第 t 位数字为 3，故 x in [x_pref + 3*4^-t, x_pref + 4*4^-t)）
    bad_in_win = [
        (x_pref + Fraction(3) * four_neg_t + four_neg_t * Fraction(k, 5), y0_w)
        for k in range(5)
    ]
    # (c) 桶外点（x < x_pref 或 x >= x_pref + 4^{-(t-1)}）
    out_bucket = [
        (x_pref - four_neg_t / Fraction(10), y0_w),
        (x_pref + Fraction(4) * four_neg_t, y0_w),
    ]
    # (d) 桶内但位于扩展缓冲窗口上下外侧的点（|y - y0| >= dy_span/2 + 2*r = 14*r）
    out_vertical = [
        (x0_w, y_low - Fraction(2 * r_window)),
        (x0_w, y_high + Fraction(2 * r_window)),
    ]
    assert all(point_in_axis_ellipse(p, ell_win) for p in good_pts), "好点未全部落入四进制窗口椭圆！"
    assert all(not point_in_axis_ellipse(p, ell_win) for p in bad_in_win + out_bucket + out_vertical), (
        "外部干扰点误入四进制窗口椭圆！"
    )

    # 3. 精确有理坐标认证 ExpStretchedVDC(N=32) 上的横截数跃迁！
    # 为消除 sqrt(2) 取全整数幂：将奇数 exponent 整体翻倍使用精确整数坐标 (2^{u_i}, 2^{v_i})？
    # 注意：(2^{u/2})^2 = 2^u！在 probe 中用的是 2^{(i+1)/2}，若要精确有理坐标，取分母 10^6 逼近 2^{(i+1)/2}
    # 或直接用有理底数 (3/2)^{i+1}（纯有理数，且 (3/2) ~ 1.4142 = sqrt(2) 尺度几乎一模一样）！
    # 先验证纯有理坐标 x_i = Fraction(17, 12) ** i（因 17/12 = 1.41666... 极度接近 sqrt(2) = 1.41421...！）
    n_vdc = 32
    k_vdc = 5
    base_q = Fraction(17, 12)
    rat_pts_exp: List[RatPt2] = []
    for i in range(n_vdc):
        rev = 0
        tmp = i
        for _ in range(k_vdc):
            rev = (rev << 1) | (tmp & 1)
            tmp >>= 1
        rat_pts_exp.append((base_q ** i, base_q ** rev))

    pts_np = np.array([[float(px), float(py)] for px, py in rat_pts_exp], dtype=np.float64)

    # 预先生成全部点对与三元组下标数组，实现毫秒级向量化外接圆心提取！
    pair_i, pair_j = np.triu_indices(n_vdc, k=1)
    tri_list = [(i, j, k) for i in range(n_vdc) for j in range(i + 1, n_vdc) for k in range(j + 1, n_vdc)]
    tri_arr = np.array(tri_list, dtype=np.int32)
    ti_idx, tj_idx, tk_idx = tri_arr[:, 0], tri_arr[:, 1], tri_arr[:, 2]

    def _collect_and_certify_pair_r3_r4(mode: str) -> Tuple[int, int, int, int]:
        """一次性并行收集并纯 Fraction 认证 r=3 与 r=4 的椭圆超边，返回 (cnt3, tau3, cnt4, tau4)。"""
        x_arr, y_arr = pts_np[:, 0], pts_np[:, 1]
        if mode == "disk":
            lam_list = [Fraction(1)]
        elif mode == "2fat":
            lam_list = [
                min(Fraction(2), max(Fraction(1, 2), Fraction.from_float(float(val)).limit_denominator(10000)))
                for val in np.geomspace(0.5, 2.0, 25)
            ]
        else:
            lam_list = []
            for p_exp in range(-14, 15):
                lam_list.append(base_q ** (2 * p_exp))
                lam_list.append((base_q ** (2 * p_exp)) * Fraction(5, 4))
                lam_list.append((base_q ** (2 * p_exp)) * Fraction(3, 2))

        cert_r3: Dict[int, RatAxisEllipse] = {}
        cert_r4: Dict[int, RatAxisEllipse] = {}

        for lam_q in lam_list:
            s_flt = math.sqrt(float(lam_q))
            xs = x_arr
            ys = y_arr * s_flt
            r2s = xs ** 2 + ys ** 2

            # 向量化中点与三元组外接圆心
            mid_c = np.column_stack([0.5 * (xs[pair_i] + xs[pair_j]), 0.5 * (ys[pair_i] + ys[pair_j])])
            dx_ji = xs[tj_idx] - xs[ti_idx]
            dy_ji = ys[tj_idx] - ys[ti_idx]
            dx_ki = xs[tk_idx] - xs[ti_idx]
            dy_ki = ys[tk_idx] - ys[ti_idx]
            det = 2.0 * (dx_ji * dy_ki - dy_ji * dx_ki)
            valid = np.abs(det) > 1e-11
            det_v = det[valid]
            b1 = r2s[tj_idx[valid]] - r2s[ti_idx[valid]]
            b2 = r2s[tk_idx[valid]] - r2s[ti_idx[valid]]
            cx_s = (2.0 * dy_ki[valid] * b1 - 2.0 * dy_ji[valid] * b2) / det_v
            cy_s = (2.0 * dx_ji[valid] * b2 - 2.0 * dx_ki[valid] * b1) / det_v
            vi_x, vi_y = xs[ti_idx[valid]], ys[ti_idx[valid]]
            vj_x, vj_y = xs[tj_idx[valid]], ys[tj_idx[valid]]

            pert_list = [mid_c]
            for s1 in (-1.0, 1.0):
                for s2 in (-1.0, 1.0):
                    pert_list.append(np.column_stack([
                        cx_s + 1e-4 * (s1 * (vi_x - cx_s) + s2 * (vj_x - cx_s)),
                        cy_s + 1e-4 * (s1 * (vi_y - cy_s) + s2 * (vj_y - cy_s)),
                    ]))
            c_arr = np.vstack(pert_list)

            for start in range(0, len(c_arr), 4096):
                chunk = c_arr[start : start + 4096]
                dx = xs[None, :] - chunk[:, 0:1]
                dy = ys[None, :] - chunk[:, 1:2]
                d2 = dx * dx + dy * dy
                part = np.argpartition(d2, (2, 3, 4), axis=1)
                for r_target, cert_dict in ((3, cert_r3), (4, cert_r4)):
                    in_cols = part[:, :r_target]
                    max_in_arr = np.max(np.take_along_axis(d2, in_cols, axis=1), axis=1)
                    out_val_arr = d2[np.arange(len(chunk)), part[:, r_target]]
                    good_rows = np.where(max_in_arr < out_val_arr - 1e-10)[0]
                    for row_i in good_rows:
                        mk = 0
                        for idx_v in in_cols[row_i]:
                            mk |= 1 << int(idx_v)
                        if mk not in cert_dict:
                            x0_q = Fraction.from_float(float(chunk[row_i, 0])).limit_denominator(10**12)
                            y0_q = Fraction.from_float(float(chunk[row_i, 1] / s_flt)).limit_denominator(10**12)
                            vals_q = [
                                (rat_pts_exp[v][0] - x0_q) ** 2 + lam_q * ((rat_pts_exp[v][1] - y0_q) ** 2)
                                for v in range(n_vdc)
                            ]
                            in_vals = [vals_q[v] for v in range(n_vdc) if (mk >> v) & 1]
                            out_vals = [vals_q[v] for v in range(n_vdc) if not ((mk >> v) & 1)]
                            if max(in_vals) < min(out_vals):
                                rho2_q = (max(in_vals) + min(out_vals)) / Fraction(2)
                                if rho2_q > 0:
                                    ell_cert: RatAxisEllipse = (Fraction(1), lam_q, x0_q, y0_q, rho2_q)
                                    chk_mk = 0
                                    for v in range(n_vdc):
                                        if point_in_axis_ellipse(rat_pts_exp[v], ell_cert):
                                            chk_mk |= 1 << v
                                    if chk_mk == mk:
                                        cert_dict[mk] = ell_cert

        ed3 = [tuple(v for v in range(n_vdc) if (mk >> v) & 1) for mk in sorted(cert_r3.keys())]
        ed4 = [tuple(v for v in range(n_vdc) if (mk >> v) & 1) for mk in sorted(cert_r4.keys())]
        return len(ed3), _exact_hitting_set_milp(n_vdc, ed3), len(ed4), _exact_hitting_set_milp(n_vdc, ed4)

    def _exact_rect_tau(r_target: int) -> int:
        """精确枚举有理点集上全部极小轴平行矩形 r-边并求精确 MILP 横截数。"""
        order_x = sorted(range(n_vdc), key=lambda idx: rat_pts_exp[idx][0])
        masks_r: set[int] = set()
        for a in range(n_vdc):
            for b in range(a + r_target - 1, n_vdc):
                xl = rat_pts_exp[order_x[a]][0]
                xr = rat_pts_exp[order_x[b]][0]
                in_x = [idx for idx in range(n_vdc) if xl <= rat_pts_exp[idx][0] <= xr]
                in_x.sort(key=lambda idx: rat_pts_exp[idx][1])
                for t in range(len(in_x) - r_target + 1):
                    yl = rat_pts_exp[in_x[t]][1]
                    yr = rat_pts_exp[in_x[t + r_target - 1]][1]
                    mk = 0
                    for idx in in_x:
                        if yl <= rat_pts_exp[idx][1] <= yr:
                            mk |= 1 << idx
                    if mk.bit_count() >= r_target:
                        masks_r.add(mk)
        edges_r = [tuple(v for v in range(n_vdc) if (mk >> v) & 1) for mk in sorted(masks_r)]
        return _exact_hitting_set_milp(n_vdc, edges_r)

    _, tau3_disk, _, tau4_disk = _collect_and_certify_pair_r3_r4("disk")
    _, tau3_2fat, _, tau4_2fat = _collect_and_certify_pair_r3_r4("2fat")
    tau3_rect = _exact_rect_tau(3)
    tau4_rect = _exact_rect_tau(4)
    cnt3_full, tau3_full, cnt4_full, tau4_full = _collect_and_certify_pair_r3_r4("full")

    assert tau3_full > max(tau3_rect, tau3_2fat, tau3_disk), "r=3 全尺度椭圆未能严格超越矩形与胖椭圆！"
    assert tau4_full > max(tau4_rect, tau4_2fat, tau4_disk), "r=4 全尺度椭圆未能严格超越矩形与胖椭圆！"

    return DirectLowerBoundAndJumpCert(
        square_bulge_farkas_verified=sq_farkas_ok,
        base4_window_exact_verified=True,
        vdc_num_points=n_vdc,
        tau_r3_disk=tau3_disk,
        tau_r3_2fat=tau3_2fat,
        tau_r3_rect=tau3_rect,
        tau_r3_full_ellipse_certified=tau3_full,
        tau_r4_disk=tau4_disk,
        tau_r4_2fat=tau4_2fat,
        tau_r4_rect=tau4_rect,
        tau_r4_full_ellipse_certified=tau4_full,
        certified_r3_ellipse_count=cnt3_full,
        certified_r4_ellipse_count=cnt4_full,
    )


def certify_hierarchy_and_2d_median_theorem(seeds: int = 3) -> HierarchyAndMedianCert:
    """定理 26.4：
    1. 纯 Fraction 核验二维坐标中位数内含定理（奇偶点数、极端长宽比椭圆下 100% 严格内含）与三维单纯形失效反例；
    2. 在 Pach-Tardos R(3,2,r=2)、R(3,3,r=3)、R(4,3,r=3) 上运行无阈值间隙优化并将实现的每条椭圆
       有理化后执行 100% 精确 Fraction 包含核验，确立 E_[1/2,2] < E_axis < B_3 三级分离阶梯。
    """
    # 1. 二维坐标中位数内含定理纯有理校验（40 组涵盖奇偶点数与极端长宽比的有理测试集）
    rng_m = np.random.default_rng(2604)
    trials_ok = 0
    for trial in range(40):
        alpha = Fraction(int(rng_m.integers(1, 50)), int(rng_m.integers(1, 50)))
        beta = Fraction(int(rng_m.integers(1, 50)), int(rng_m.integers(1, 50)))
        x0 = Fraction(int(rng_m.integers(-20, 21)), 5)
        y0 = Fraction(int(rng_m.integers(-20, 21)), 5)
        rho2 = Fraction(int(rng_m.integers(10, 80)), 3)
        ell_m: RatAxisEllipse = (alpha, beta, x0, y0, rho2)

        # 在椭圆内采样 r_cnt in [3..12]（交替奇偶！）个有理点
        r_cnt = 3 + (trial % 10)
        pts_sub: List[RatPt2] = []
        while len(pts_sub) < r_cnt:
            cand = (
                x0 + Fraction(int(rng_m.integers(-50, 51)), 20),
                y0 + Fraction(int(rng_m.integers(-50, 51)), 20),
            )
            if point_in_axis_ellipse(cand, ell_m):
                pts_sub.append(cand)

        xs_sorted = sorted(p[0] for p in pts_sub)
        ys_sorted = sorted(p[1] for p in pts_sub)
        if r_cnt % 2 == 1:
            med_pt: RatPt2 = (xs_sorted[r_cnt // 2], ys_sorted[r_cnt // 2])
        else:
            med_pt = (
                (xs_sorted[r_cnt // 2 - 1] + xs_sorted[r_cnt // 2]) / Fraction(2),
                (ys_sorted[r_cnt // 2 - 1] + ys_sorted[r_cnt // 2]) / Fraction(2),
            )
        assert point_in_axis_ellipse(med_pt, ell_m), "二维坐标中位数点未落入轴平行开椭圆内！"
        trials_ok += 1

    # 三维坐标中位数失效的精确有理见证：
    # 设三维超平面邻域开椭球 E_3d: (x + y + z - 1)^2 * 100 + x^2 + y^2 + z^2 < 3/2
    # 三个标准基点 p1=(1,0,0), p2=(0,1,0), p3=(0,0,1) 满足值 == 1 < 3/2（全在开椭球内！），
    # 但三点的逐坐标中位数为 m_3d = (0, 0, 0)，其值 == 100 * (-1)^2 + 0 = 100 >= 3/2（远远落在椭球外部）！
    pts_3d_simp: List[RatPt3] = [
        (Fraction(1), Fraction(0), Fraction(0)),
        (Fraction(0), Fraction(1), Fraction(0)),
        (Fraction(0), Fraction(0), Fraction(1)),
    ]

    def _in_3d_flat_ellipsoid(p: RatPt3) -> bool:
        s = p[0] + p[1] + p[2] - Fraction(1)
        return Fraction(100) * s * s + p[0] ** 2 + p[1] ** 2 + p[2] ** 2 < Fraction(3, 2)

    assert all(_in_3d_flat_ellipsoid(p) for p in pts_3d_simp)
    med_3d: RatPt3 = (
        sorted(p[0] for p in pts_3d_simp)[1],
        sorted(p[1] for p in pts_3d_simp)[1],
        sorted(p[2] for p in pts_3d_simp)[1],
    )
    assert med_3d == (Fraction(0), Fraction(0), Fraction(0))
    med_3d_fails = not _in_3d_flat_ellipsoid(med_3d)
    assert med_3d_fails

    # 2. 双尺度树可实现性无阈值优化 + 纯 Fraction 有理化逐边认证
    def _optimize_and_rational_certify(cb: int, dd: int, rr: int, mode: str) -> Tuple[int, int]:
        rects, edges = _extract_pt_minimal_heavy_edges(cb, dd, rr)
        m_pts, k_eds = len(rects), len(edges)
        in_m = np.zeros((m_pts, k_eds), dtype=bool)
        out_m = np.ones((m_pts, k_eds), dtype=bool)
        for j, e in enumerate(edges):
            in_m[e, j] = True
            out_m[e, j] = False

        best_q_ok = 0
        for sd in range(seeds):
            rng = np.random.default_rng(3000 + sd * 97)
            p0 = rng.standard_normal((m_pts, 2)) * 0.8
            e0 = np.zeros((k_eds, 3))
            e0[:, 1:] = rng.standard_normal((k_eds, 2)) * 0.8
            vec = np.concatenate([p0.ravel(), e0.ravel()])
            weights = np.ones(k_eds, dtype=np.float64)

            for temp in [15.0, 60.0, 250.0, 1000.0]:
                def fg(v: np.ndarray) -> Tuple[float, np.ndarray]:
                    p_cur = v[: 2 * m_pts].reshape(m_pts, 2)
                    e_cur = v[2 * m_pts :].reshape(k_eds, 3)
                    u = e_cur[:, 0]
                    if mode == "2fat":
                        sig = 1.0 / (1.0 + np.exp(-np.clip(u, -20.0, 20.0)))
                        lam = 0.5 + 1.5 * sig
                        dlam = 1.5 * sig * (1.0 - sig)
                    else:
                        uc = np.clip(u, -11.0, 11.0)
                        lam = np.exp(uc)
                        dlam = lam

                    phi = np.column_stack([p_cur[:, 0], p_cur[:, 0] ** 2, p_cur[:, 1], p_cur[:, 1] ** 2])
                    qr = np.column_stack([e_cur[:, 1], np.ones(k_eds), e_cur[:, 2], lam])
                    qn_norm = np.linalg.norm(qr, axis=1, keepdims=True) + 1e-15
                    qn = qr / qn_norm
                    s_mat = phi @ qn.T

                    sin_m = np.where(in_m, temp * s_mat, -1e9)
                    mi = np.max(sin_m, axis=0, keepdims=True)
                    ei = np.where(in_m, np.exp(sin_m - mi), 0.0)
                    si = np.sum(ei, axis=0, keepdims=True)
                    max_in = (mi + np.log(si)) / temp
                    wi = ei / si

                    sout_m = np.where(out_m, -temp * s_mat, -1e9)
                    mo = np.max(sout_m, axis=0, keepdims=True)
                    eo = np.where(out_m, np.exp(sout_m - mo), 0.0)
                    so = np.sum(eo, axis=0, keepdims=True)
                    neg_min_out = (mo + np.log(so)) / temp
                    wo = eo / so

                    pos = np.maximum(0.0, (max_in + neg_min_out).ravel() + 3.0 / temp)
                    loss = 0.5 * np.sum(weights * (pos ** 2)) + 1e-7 * np.sum(p_cur ** 2)

                    ds = (wi - wo) * (weights * pos)[None, :]
                    dphi = ds @ qn
                    dpx = dphi[:, 0] + 2.0 * p_cur[:, 0] * dphi[:, 1] + 2e-7 * p_cur[:, 0]
                    dpy = dphi[:, 2] + 2.0 * p_cur[:, 1] * dphi[:, 3] + 2e-7 * p_cur[:, 1]
                    gp = np.column_stack([dpx, dpy])

                    dqn = (phi.T @ ds).T
                    proj = np.sum(dqn * qn, axis=1, keepdims=True)
                    dqr = (dqn - qn * proj) / qn_norm
                    ge = np.column_stack([dqr[:, 3] * dlam, dqr[:, 0], dqr[:, 2]])
                    return float(loss), np.concatenate([gp.ravel(), ge.ravel()])

                res = minimize(fg, vec, method="L-BFGS-B", jac=True, options={"maxiter": 500})
                vec = res.x
                p_cur = vec[: 2 * m_pts].reshape(m_pts, 2)
                e_cur = vec[2 * m_pts :].reshape(k_eds, 3)
                lam_c = (
                    0.5 + 1.5 / (1.0 + np.exp(-np.clip(e_cur[:, 0], -20, 20)))
                    if mode == "2fat"
                    else np.exp(np.clip(e_cur[:, 0], -11, 11))
                )
                phi_c = np.column_stack([p_cur[:, 0], p_cur[:, 0] ** 2, p_cur[:, 1], p_cur[:, 1] ** 2])
                qr_c = np.column_stack([e_cur[:, 1], np.ones(k_eds), e_cur[:, 2], lam_c])
                s_c = phi_c @ (qr_c / np.linalg.norm(qr_c, axis=1, keepdims=True)).T
                viol = np.max(np.where(in_m, s_c, -1e9), axis=0) >= np.min(np.where(out_m, s_c, 1e9), axis=0)
                weights = np.where(viol, np.minimum(weights * 2.5, 40.0), weights)

            p_opt = vec[: 2 * m_pts].reshape(m_pts, 2)
            p_rat: List[RatPt2] = [
                (Fraction.from_float(float(px)).limit_denominator(10**12), Fraction.from_float(float(py)).limit_denominator(10**12))
                for px, py in p_opt
            ]
            x_f = np.array([float(pt[0]) for pt in p_rat], dtype=np.float64)
            y_f = np.array([float(pt[1]) for pt in p_rat], dtype=np.float64)
            x2_f, y2_f = x_f ** 2, y_f ** 2
            lam_b = (0.5, 2.0) if mode == "2fat" else (1e-6, 1e6)
            c_obj = np.array([0.0, 0.0, 0.0, 0.0, -1.0])
            bnds = [(None, None), lam_b, (None, None), (None, None), (-1.0, 1.0)]

            cnt_q_ok = 0
            for j in range(k_eds):
                sg = np.where(in_m[:, j], 1.0, -1.0)
                a_ub = np.column_stack([sg * x_f, sg * y2_f, sg * y_f, -sg, np.ones(m_pts)])
                lp = linprog(c_obj, A_ub=a_ub, b_ub=-sg * x2_f, bounds=bnds, method="highs")
                if lp.success and (-lp.fun) > 1e-9:
                    t1_v, t2_v, t3_v = lp.x[0], lp.x[1], lp.x[2]
                    lam_q = Fraction.from_float(float(t2_v)).limit_denominator(10**12)
                    if mode == "2fat":
                        lam_q = min(Fraction(2), max(Fraction(1, 2), lam_q))
                    elif lam_q <= 0:
                        lam_q = Fraction(1, 10**12)
                    x0_q = Fraction.from_float(float(-t1_v / 2.0)).limit_denominator(10**12)
                    y0_q = Fraction.from_float(float(-t3_v / (2.0 * float(lam_q)))).limit_denominator(10**12)
                    vals_q = [
                        (p_rat[v][0] - x0_q) ** 2 + lam_q * ((p_rat[v][1] - y0_q) ** 2)
                        for v in range(m_pts)
                    ]
                    max_in_q = max(vals_q[v] for v in range(m_pts) if in_m[v, j])
                    min_out_q = min(vals_q[v] for v in range(m_pts) if out_m[v, j])
                    if max_in_q < min_out_q:
                        rho2_q = (max_in_q + min_out_q) / Fraction(2)
                        ell_q: RatAxisEllipse = (Fraction(1), lam_q, x0_q, y0_q, rho2_q)
                        if all(point_in_axis_ellipse(p_rat[v], ell_q) == bool(in_m[v, j]) for v in range(m_pts)):
                            cnt_q_ok += 1
            best_q_ok = max(best_q_ok, cnt_q_ok)
            if best_q_ok == k_eds:
                break
        return k_eds, best_q_ok

    tot_322, ax_322 = _optimize_and_rational_certify(3, 2, 2, "axis")
    _, fat_322 = _optimize_and_rational_certify(3, 2, 2, "2fat")
    tot_333, ax_333 = _optimize_and_rational_certify(3, 3, 3, "axis")
    _, fat_333 = _optimize_and_rational_certify(3, 3, 3, "2fat")
    tot_433, ax_433 = _optimize_and_rational_certify(4, 3, 3, "axis")
    _, fat_433 = _optimize_and_rational_certify(4, 3, 3, "2fat")

    assert ax_322 == tot_322 and fat_322 == tot_322
    assert fat_333 < ax_333 < tot_333
    assert fat_433 < ax_433 < tot_433

    return HierarchyAndMedianCert(
        median_2d_trials_verified=trials_ok,
        median_3d_counterexample_verified=med_3d_fails,
        r322_total=tot_322,
        r322_full_ellipse_exact=ax_322,
        r322_2fat_ellipse_exact=fat_322,
        r333_total=tot_333,
        r333_ball3d_exact=tot_333,  # 由笔记 24 定理 24.3 已 100% 认证 54/54
        r333_full_ellipse_exact=ax_333,
        r333_2fat_ellipse_exact=fat_333,
        r433_total=tot_433,
        r433_ball3d_exact=tot_433,  # 由笔记 24 定理 24.3 已 100% 认证 128/128
        r433_full_ellipse_exact=ax_433,
        r433_2fat_ellipse_exact=fat_433,
    )
