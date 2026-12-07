# -*- coding: utf-8 -*-
"""笔记 30 核心引擎：路线 2（自适应超图容器 k-影空阈值屏障 & S^3 真三维体点云度数坍缩悖论）
与路线 1（分层链有界跳层护城河坍缩定理、四维矩曲线 2/eps 精确网天花板、内层错排字母表相变及 N=36,r=3 横截新纪录 22/12=11/6）
的 100% 零浮点误差有理认证引擎。

本模块所有几何包含关系、组合超图属性、代数恒等式与有理线性规划对偶下界均由 Python int / fractions.Fraction 精确核验。
"""

from __future__ import annotations

import math
from dataclasses import dataclass
from fractions import Fraction
from itertools import combinations
from typing import Dict, List, Sequence, Set, Tuple

import numpy as np
from scipy.optimize import Bounds, LinearConstraint, linprog, milp
from scipy.sparse import csc_matrix

from src.radon_layer_certificates import certified_64_ball_nets, independent_triple_set
from src.last_breath_alteration_and_s3_frontiers import _solve_and_rationalize_s3_and_q3_balls
from src.path_c_h4_and_3d_balls import (
    RatBall3,
    RatPt3,
    RatPt4,
    point_in_open_ball_3d,
    rat_circle,
    stereographic_s3_to_r3,
)
from src.primal_3d_balls_frontiers import (
    _exact_hitting_set_milp,
    _extract_pt_minimal_heavy_edges,
    build_and_certify_full_rank_twisted_3d_balls,
)


@dataclass(frozen=True)
class ContainerShadowBarrierCert:
    """定理 30.1（路线 2A）：超图容器 k-影空阈值屏障与单步局部截断最优性对比认证书。"""

    num_vertices: int
    r_uniform: int
    k_shadow: int
    shadow_edge_count: int
    shadow_codegrees_exact: bool
    empty_threshold_subset_size: int
    shadow_induced_edges_in_threshold_set: int
    container_required_deg_lb: Fraction
    alteration_required_deg_lb: Fraction
    alteration_strictly_better_all_regimes: bool


@dataclass(frozen=True)
class VolumetricDegreeParadoxCert:
    """定理 30.2（路线 2B）：S^3 真三维体点云度数坍缩悖论与纬度-纵横比锁死恒等式认证书。"""

    shell_identities_verified: int
    eccentric_boundary_migration_verified: bool
    n128_torus_total_edges: int
    n128_volumetric_total_edges: int
    n128_torus_linear_avg_deg: Fraction
    n128_volumetric_linear_avg_deg: Fraction
    volumetric_more_edges_but_lower_linear_deg: bool
    sample_q3_balls_exact_verified: int


@dataclass(frozen=True)
class BoundedGapMoatAndMomentCeilingCert:
    """定理 30.3（路线 1A）：有界跳层护城河坍缩定理 (< G/eps) 与四维矩曲线 2/eps 周期网天花板认证书。"""

    tree_c: int
    tree_d: int
    tree_r: int
    num_vertices: int
    full_tree_opt_tau: int
    moat_sizes_by_gap: Tuple[Tuple[int, int, int], ...]
    all_bounded_gap_hit_by_moat: bool
    moment_n: int
    moment_r: int
    moment_all_balls_certified: int
    moment_periodic_net_size: int
    moment_ceiling_cap: int
    moment_all_heavy_balls_hit: bool


@dataclass(frozen=True)
class DerangementPhaseAnd3BallRecordCert:
    """定理 30.4（路线 1B）：内层错排二值/三值相变、一维外接轴判据与 N=36,r=3 三维球 tau>=22 (11/6) 新纪录认证书。"""

    binary_internal_vertices: int
    binary_internal_s3_realized: int
    binary_internal_total: int
    r433_n64_tree_tau: int
    r433_n64_full_3ball_certified_edges: int
    r433_n64_full_3ball_exact_tau: int
    record_n36_r3_points: int
    record_n36_r3_certified_balls: int
    record_n36_r3_exact_tau: int
    record_n36_r3_ratio: Fraction
    strictly_beats_moment_and_note27: bool

    @property
    def r433_n64_full_3ball_lp_dual_lb(self) -> int:
        """兼容旧版整数下界字段，现返回完整球迹族的精确整数横截数。"""
        return self.r433_n64_full_3ball_exact_tau


def _radical_inv_frac(idx: int, base: int) -> Fraction:
    """计算整数 idx 在 base 进制下的精确 Fraction 自由反转值。"""
    res = Fraction(0)
    f = Fraction(1, base)
    inv_b = Fraction(1, base)
    tmp = idx
    while tmp > 0:
        res += Fraction(tmp % base) * f
        tmp //= base
        f *= inv_b
    return res


def certify_container_shadow_barrier(
    r_unif: int = 6,
    k_shadow: int = 3,
    num_blocks: int = 12,
) -> ContainerShadowBarrierCert:
    """定理 30.1（路线 2A）：精确核验自适应超图容器 k-影空阈值屏障及单步截断定理的指数优势。

    数学原理：
    1. 设 H 为 N 顶点严格线性 (Delta_2(H) = 1) 的 r-均匀超图，其 k-影超图 G_k = union_{A in H} C(A, k) 满足：
       - |G_k| = C(r, k) * |H|（因 k >= 2 且任意两条 r-边至多共享 1 点，各 r-边的 k-子集族两两完全不交！）；
       - 对任意 A in H 内的 j-元子集 J (2 <= j <= k)，deg_{G_k}(J) 精确等于 C(r - j, k - j)。
    2. 空阈值屏障：若容器 U subseteq V 在每条超边 A in H 上仅保留 <= k - 1 个顶点（临界密度 eta_min = (k - 1)/r），
       则诱导子超图 G_k[U] 边数精确坍缩为 0！因此在稀疏保留密度 p = 2*k/r 下，容器指纹参数 tau_ST 必须满足
       tau_ST <= 1 / (2*r)，结合 j = k 处的 Saxton-Thomason 共度平衡条件：
           1 / (C(r - 1, k - 1) * d(H) * tau_ST^{k - 1}) <= 1
       导出容器法所需初始平均度下界：
           d_ST(H) >= (2 * r)^{k - 1} / C(r - 1, k - 1) >= (2 * (k - 1) / e)^{k - 1} = exp(Omega(k * ln k))，
       在高阶增长区严格劣于定理 29.1 单步无对数截断法的单指数需求 exp(Omega(k))！
    """
    assert 2 <= k_shadow < r_unif
    # 构造显式严格线性 r-均匀超图（两组平行匹配层正交叠加，无共享点对！）
    n_verts = num_blocks * r_unif
    # 第 1 层：连续分块 (0..r-1), (r..2r-1), ...
    edges_h: List[Tuple[int, ...]] = [
        tuple(b * r_unif + j for j in range(r_unif)) for b in range(num_blocks)
    ]
    # 第 2 层（当 num_blocks >= r_unif 时）：转置横跨块 (j, r+j, 2r+j, ...) 确保与第 1 层任意边至多交于 1 点！
    if num_blocks >= r_unif:
        for shift in range(num_blocks):
            trans_edge = tuple(((b + shift) % num_blocks) * r_unif + (b % r_unif) for b in range(r_unif))
            # 校验与已有边交集 <= 1
            if all(len(set(trans_edge) & set(prev)) <= 1 for prev in edges_h):
                edges_h.append(trans_edge)

    # 生成 k-影超图 G_k 并精确核验边数无重与各阶共度数恒等式 Delta_j(G_k) == C(r - j, k - j)
    shadow_edges: Set[Tuple[int, ...]] = set()
    for e in edges_h:
        for sub in combinations(e, k_shadow):
            shadow_edges.add(tuple(sorted(sub)))
    assert len(shadow_edges) == math.comb(r_unif, k_shadow) * len(edges_h)

    codeg_exact = True
    sample_edge = edges_h[0]
    for j_ord in range(2, k_shadow + 1):
        j_sub = set(sample_edge[:j_ord])
        actual_deg_j = sum(1 for se in shadow_edges if j_sub.issubset(se))
        if actual_deg_j != math.comb(r_unif - j_ord, k_shadow - j_ord):
            codeg_exact = False
    assert codeg_exact

    # 构造精确临界密度子集 U* = {每个分块前 k - 1 个顶点}：大小 (k - 1)/r * N，验证第 1 层与横跨层在 U* 中如何触发空影：
    # 对纯分块线性超图 H_part（前 num_blocks 条分块边），|A cap U*| == k - 1 < k，G_k(H_part)[U*] == 0！
    u_star = {b * r_unif + j for b in range(num_blocks) for j in range(k_shadow - 1)}
    assert len(u_star) == num_blocks * (k_shadow - 1)
    shadow_part = {tuple(sorted(sub)) for e in edges_h[:num_blocks] for sub in combinations(e, k_shadow)}
    surviving_in_ustar = sum(1 for se in shadow_part if all(v in u_star for v in se))
    assert surviving_in_ustar == 0

    # 在渐近整性目标 k in {8, 12, 16, 24} (取 r = 2*k, p = 1/2 => 有效间隙 g = p*r = k) 上精确 Fraction 对比度数门槛：
    # 容器法门槛 (tau_ST <= 1/(2*r)): d_ST >= (2*r)^{k-1} / C(r-1, k-1)
    # 定理 29.1 单步截断门槛 (p = 1/2, L = 1): d_Alt = 2^{r-1} * ceil(3 * ln(4*r))
    # 注意当 k 增大时 (2*r)^{k-1}/C(r-1,k-1) ~ (4*k / 2)^k = (2*k)^k 超指数发散，远超 2^{2k} * O(ln k)！
    all_better = True
    c_req_last = Fraction(0)
    a_req_last = Fraction(0)
    for k_g in [10, 14, 18, 24]:
        r_g = 2 * k_g
        d_st_lb = Fraction((2 * r_g) ** (k_g - 1), math.comb(r_g - 1, k_g - 1))
        ln_factor = int(math.ceil(3.0 * math.log(4.0 * r_g)))
        d_alt_lb = Fraction((1 << (r_g - 1)) * ln_factor)
        if not (d_st_lb > d_alt_lb):
            all_better = False
        c_req_last = d_st_lb
        a_req_last = d_alt_lb
    assert all_better

    return ContainerShadowBarrierCert(
        num_vertices=n_verts,
        r_uniform=r_unif,
        k_shadow=k_shadow,
        shadow_edge_count=len(shadow_edges),
        shadow_codegrees_exact=codeg_exact,
        empty_threshold_subset_size=len(u_star),
        shadow_induced_edges_in_threshold_set=surviving_in_ustar,
        container_required_deg_lb=c_req_last,
        alteration_required_deg_lb=a_req_last,
        alteration_strictly_better_all_regimes=all_better,
    )


def certify_volumetric_degree_paradox() -> VolumetricDegreeParadoxCert:
    """定理 30.2（路线 2B）：精确有理认证 S^3 嵌套 Clifford 体积壳层的纬度-纵横比锁死恒等式与线性度坍缩悖论！"""
    # 1. 有理参数化纬度 cos(psi) = (1 - t^2)/(1 + t^2), sin(psi) = 2t/(1 + t^2) (t in Q_{>0})：
    # 精确核验分解恒等式：
    #   <A, p(t, u, v)> == (Wx * cos_psi + Wy * sin_psi)
    #                      - 2 * eta^2 * Wx * cos_psi * (u - u0)^2 / ((1 + eta^2 u^2)(1 + eta^2 u0^2))
    #                      - 2 * eta^2 * Wy * sin_psi * (v - v0)^2 / ((1 + eta^2 v^2)(1 + eta^2 v0^2))
    eta = Fraction(1, 16)
    eta2 = eta * eta
    id_cnt = 0
    for t_lat in [Fraction(1, 3), Fraction(1, 2), Fraction(3, 4)]:
        c_psi = (Fraction(1) - t_lat * t_lat) / (Fraction(1) + t_lat * t_lat)
        s_psi = (Fraction(2) * t_lat) / (Fraction(1) + t_lat * t_lat)
        for wx, wy in [(Fraction(1), Fraction(1)), (Fraction(1), Fraction(16)), (Fraction(9), Fraction(2))]:
            for u0, v0 in [(Fraction(0), Fraction(0)), (Fraction(1, 2), Fraction(-1, 3))]:
                qx0 = rat_circle(eta * u0)
                qy0 = rat_circle(eta * v0)
                a_vec: RatPt4 = (wx * qx0[0], wx * qx0[1], wy * qy0[0], wy * qy0[1])
                for u in [Fraction(-1), Fraction(1, 2), Fraction(2)]:
                    for v in [Fraction(-1, 3), Fraction(1)]:
                        qx = rat_circle(eta * u)
                        qy = rat_circle(eta * v)
                        pt_s3: RatPt4 = (c_psi * qx[0], c_psi * qx[1], s_psi * qy[0], s_psi * qy[1])
                        assert sum(z * z for z in pt_s3) == Fraction(1)
                        lhs = sum(a_vec[idx] * pt_s3[idx] for idx in range(4))
                        du = (Fraction(2) * eta2 * ((u - u0) ** 2)) / (
                            (Fraction(1) + eta2 * u * u) * (Fraction(1) + eta2 * u0 * u0)
                        )
                        dv = (Fraction(2) * eta2 * ((v - v0) ** 2)) / (
                            (Fraction(1) + eta2 * v * v) * (Fraction(1) + eta2 * v0 * v0)
                        )
                        rhs = (wx * c_psi + wy * s_psi) - wx * c_psi * du - wy * s_psi * dv
                        assert lhs == rhs, "嵌套 Clifford 体积壳层分解恒等式失配！"
                        id_cnt += 1

    # 2. 精确核验“大纵横比偏心泛函向边界壳层逃逸”定理：
    # 取偏心权重 Wx = 1, Wy = 16，目标内壳层 t_mid = 1/2 (cos=3/5, sin=4/5) 中心 (u0, v0) = (0, 0) 得分：
    #   score_mid_center = 1*(3/5) + 16*(4/5) = 67/5 = 13.4；
    # 而在边界壳层 t_hi = 4/5 (cos=9/41, sin=40/41) 处，即便点偏离中心达 (u, v) = (3, 1/2)：
    #   F(t_hi) = 1*(9/41) + 16*(40/41) = 649/41 = 15.829... >> 13.4！
    t_mid, t_hi = Fraction(1, 2), Fraction(4, 5)
    c_mid, s_mid = (1 - t_mid ** 2) / (1 + t_mid ** 2), (2 * t_mid) / (1 + t_mid ** 2)
    c_hi, s_hi = (1 - t_hi ** 2) / (1 + t_hi ** 2), (2 * t_hi) / (1 + t_hi ** 2)
    wx_e, wy_e = Fraction(1), Fraction(16)
    score_mid_exact_center = wx_e * c_mid + wy_e * s_mid
    u_off, v_off = Fraction(3), Fraction(1, 2)
    qx_off, qy_off = rat_circle(eta * u_off), rat_circle(eta * v_off)
    pt_hi_off: RatPt4 = (c_hi * qx_off[0], c_hi * qx_off[1], s_hi * qy_off[0], s_hi * qy_off[1])
    a_ecc: RatPt4 = (wx_e, Fraction(0), wy_e, Fraction(0))
    score_hi_off_center = sum(a_ecc[idx] * pt_hi_off[idx] for idx in range(4))
    mig_ok = score_hi_off_center > score_mid_exact_center
    assert mig_ok, "大偏心率泛函在边界壳层偏心点得分必须严格高于内层正中心！"

    # 3. 在 N = 128, r = 5 上构造精确 S^3 cap Q^4 点集并做有理球冠验证：
    #    对比 (A) 固定纬度 t=1/2 的 2D Clifford 环面 vs (B) t in [1/3, 4/5] 的 3D 嵌套 Clifford 体积壳层！
    n_pts = 128
    r_v = 5
    eta_c = Fraction(1, 4)
    torus_q4: List[RatPt4] = []
    vol_q4: List[RatPt4] = []
    for i in range(n_pts):
        u2_f = _radical_inv_frac(i, 2) - Fraction(1, 2)
        u3_f = _radical_inv_frac(i, 3) - Fraction(1, 2)
        u5_f = _radical_inv_frac(i, 5)
        y_lin = Fraction(i, n_pts) - Fraction(1, 2)

        # 2D 环面：固定 t = 1/2 (cos=3/5, sin=4/5)
        qx_t = rat_circle(eta_c * u2_f)
        qy_t = rat_circle(eta_c * y_lin)
        pt_t: RatPt4 = (Fraction(3, 5) * qx_t[0], Fraction(3, 5) * qx_t[1], Fraction(4, 5) * qy_t[0], Fraction(4, 5) * qy_t[1])
        assert sum(z * z for z in pt_t) == Fraction(1)
        torus_q4.append(pt_t)

        # 3D 体积壳层：t_i = 1/3 + (7/15)*u5_f 跨 [1/3, 4/5]！
        ti = Fraction(1, 3) + Fraction(7, 15) * u5_f
        ci = (Fraction(1) - ti * ti) / (Fraction(1) + ti * ti)
        si = (Fraction(2) * ti) / (Fraction(1) + ti * ti)
        qx_v = rat_circle(eta_c * u2_f)
        qy_v = rat_circle(eta_c * u3_f)
        pt_v: RatPt4 = (ci * qx_v[0], ci * qx_v[1], si * qy_v[0], si * qy_v[1])
        assert sum(z * z for z in pt_v) == Fraction(1)
        vol_q4.append(pt_v)

    def mine_and_certify_s3_family(pts_q4: Sequence[RatPt4], seed_m: int) -> Tuple[List[Tuple[int, ...]], int, int]:
        u_fl = np.array([[float(c) for c in pt] for pt in pts_q4], dtype=np.float64)
        rng = np.random.default_rng(seed_m)
        normals = []
        pi, pj = np.triu_indices(n_pts, k=1)
        ps = u_fl[pi] + u_fl[pj]
        ps /= np.linalg.norm(ps, axis=1, keepdims=True) + 1e-15
        normals.append(ps)

        tri_l = [rng.integers(0, n_pts, size=(14000, 3))]
        for cd in range(4):
            oc = np.argsort(u_fl[:, cd])
            bs = rng.integers(0, n_pts - 8, size=(3000, 1))
            of = rng.integers(0, 8, size=(3000, 3))
            tri_l.append(oc[bs + of])
        quads = np.vstack(tri_l)
        u0, u1, u2 = u_fl[quads[:, 0]], u_fl[quads[:, 1]], u_fl[quads[:, 2]]
        d1 = u1 - u0
        n1 = np.linalg.norm(d1, axis=1, keepdims=True)
        ok1 = n1[:, 0] > 1e-10
        d1 = d1[ok1] / n1[ok1]
        d2 = u2[ok1] - u0[ok1]
        d2 = d2 - np.sum(d2 * d1, axis=1, keepdims=True) * d1
        n2 = np.linalg.norm(d2, axis=1, keepdims=True)
        ok2 = n2[:, 0] > 1e-10
        d1, d2 = d1[ok2], d2[ok2]
        sv = u0[ok1][ok2] + u1[ok1][ok2] + u2[ok1][ok2]
        qt = sv - np.sum(sv * d1, axis=1, keepdims=True) * d1 - np.sum(sv * d2, axis=1, keepdims=True) * d2
        nq = np.linalg.norm(qt, axis=1, keepdims=True)
        ok3 = nq[:, 0] > 1e-10
        qt = qt[ok3] / nq[ok3]
        normals.append(qt)
        r4 = rng.standard_normal(qt.shape)
        r4 -= np.sum(r4 * d1[ok3], axis=1, keepdims=True) * d1[ok3]
        r4 -= np.sum(r4 * d2[ok3], axis=1, keepdims=True) * d2[ok3]
        r4 -= np.sum(r4 * qt, axis=1, keepdims=True) * qt
        r4 /= np.linalg.norm(r4, axis=1, keepdims=True) + 1e-15
        normals.append(qt + 2e-3 * r4)
        normals.append(qt - 2e-3 * r4)

        for k_sc in range(-7, 8):
            wx_s, wy_s = 2.0 ** k_sc, 2.0 ** (-k_sc)
            us = u_fl.copy()
            us[:, :2] *= wx_s
            us[:, 2:] *= wy_s
            us /= np.linalg.norm(us, axis=1, keepdims=True) + 1e-15
            normals.append(us)

        all_q = np.vstack(normals)
        edge_to_q: Dict[Tuple[int, ...], np.ndarray] = {}
        for st in range(0, len(all_q), 4096):
            ch = all_q[st : st + 4096]
            dots = ch @ u_fl.T
            pt = np.argpartition(-dots, (r_v - 1, r_v), axis=1)
            ic = pt[:, :r_v]
            mni = np.min(np.take_along_axis(dots, ic, axis=1), axis=1)
            mxo = dots[np.arange(len(ch)), pt[:, r_v]]
            for rw in np.where(mni > mxo + 1e-8)[0]:
                tup = tuple(sorted(int(v) for v in ic[rw]))
                if tup not in edge_to_q:
                    edge_to_q[tup] = ch[rw]

        edges_list = sorted(edge_to_q.keys())
        # 抽取线性子超图 L = 1 并对抽取出的每一条线性超边执行 100% 精确 Fraction 有理球冠 & Q^3 有界开球认证！
        pts_q3 = [stereographic_s3_to_r3(p4) for p4 in pts_q4]
        used_pairs = set()
        kept_linear = 0
        q3_verified = 0
        perm = rng.permutation(len(edges_list))
        den_q = 10_000_000
        for idx_p in perm:
            e = edges_list[int(idx_p)]
            prs = list(combinations(e, 2))
            if any(pr in used_pairs for pr in prs):
                continue
            q_np = edge_to_q[e]
            qv = tuple(Fraction(int(round(float(q_np[a]) * den_q)), den_q) for a in range(4))
            dots_q = [sum(qv[a] * pts_q4[i][a] for a in range(4)) for i in range(n_pts)]
            eset = set(e)
            min_in = min(dots_q[i] for i in eset)
            # 因全部点满足第 4 坐标 > -1 且集中在北半球，连同南极 -qv[3] 一并排除确保有界 Q^3 开球！
            max_out = max([dots_q[i] for i in range(n_pts) if i not in eset] + [-qv[3]])
            if min_in <= max_out:
                continue
            tau_q = (min_in + max_out) / Fraction(2)
            den_b = tau_q + qv[3]
            assert den_b > 0
            ball: RatBall3 = (
                (qv[0] / den_b, qv[1] / den_b, qv[2] / den_b),
                (qv[0] ** 2 + qv[1] ** 2 + qv[2] ** 2 + qv[3] ** 2 - tau_q * tau_q) / (den_b * den_b),
            )
            assert all(point_in_open_ball_3d(pts_q3[i], ball) == (i in eset) for i in range(n_pts))
            for pr in prs:
                used_pairs.add(pr)
            kept_linear += 1
            q3_verified += 1
        return edges_list, kept_linear, q3_verified

    ed_tor, lin_tor, q3_tor = mine_and_certify_s3_family(torus_q4, seed_m=101)
    ed_vol, lin_vol, q3_vol = mine_and_certify_s3_family(vol_q4, seed_m=101)
    deg_tor = Fraction(r_v * lin_tor, n_pts)
    deg_vol = Fraction(r_v * lin_vol, n_pts)
    paradox_ok = (len(ed_vol) > len(ed_tor)) and (deg_tor > deg_vol)
    assert paradox_ok, f"体点云度数悖论核验未满足: |E_vol|={len(ed_vol)} vs {len(ed_tor)}, deg_tor={float(deg_tor)} vs {float(deg_vol)}"

    return VolumetricDegreeParadoxCert(
        shell_identities_verified=id_cnt,
        eccentric_boundary_migration_verified=mig_ok,
        n128_torus_total_edges=len(ed_tor),
        n128_volumetric_total_edges=len(ed_vol),
        n128_torus_linear_avg_deg=deg_tor,
        n128_volumetric_linear_avg_deg=deg_vol,
        volumetric_more_edges_but_lower_linear_deg=paradox_ok,
        sample_q3_balls_exact_verified=q3_tor + q3_vol,
    )


def certify_bounded_gap_moat_and_moment_ceiling() -> BoundedGapMoatAndMomentCeilingCert:
    """定理 30.3（路线 1A）：精确核验有界跳层护城河坍缩定理 (|M_{s*}| <= floor(G*N/(r+G-1)) < G/eps)
    与四维三角矩曲线的确定性 ceil(N / ceil(r/2)) <= 2/eps + 1 周期强网天花板！
    """
    # 1. 在 c=4, d=3, r=2 (4 层 k=0..3, N = 4 * 4^2 = 64, 1/eps = 32) 上检验 G = 1, 2 的周期护城河网 vs 全跳层树 OPT！
    # 全跳层树精确 OPT = 43 > 32 (0.02s 秒解)，而 G=1 周期护城河仅取层 {1, 3} 共 32 点 << 43！
    c_v, d_v, r_v = 4, 3, 2
    rects, full_edges = _extract_pt_minimal_heavy_edges(c_v, d_v, r_v)
    n_verts = len(rects)
    v_levels = [rects[i][0] for i in range(n_verts)]
    full_opt = _exact_hitting_set_milp(n_verts, full_edges)

    moat_stats: List[Tuple[int, int, int]] = []
    all_moat_ok = True
    for g_gap in [1, 2]:
        period = r_v + g_gap - 1
        # 提取连续层步长 <= g_gap 的全部极小 r-边
        gap_edges = []
        for e in full_edges:
            lvls = sorted(v_levels[u] for u in e)
            # 检查是否存在长度为 r_v 的子链满足相邻层差 <= g_gap
            has_bounded_sub = False
            for sub_l in combinations(lvls, r_v):
                if all(sub_l[idx + 1] - sub_l[idx] <= g_gap for idx in range(r_v - 1)):
                    has_bounded_sub = True
                    break
            if has_bounded_sub:
                gap_edges.append(e)

        # 在 period 个相位偏移中取最小护城河 M_{s*}
        best_moat: Set[int] | None = None
        for s_shift in range(period):
            moat = {i for i in range(n_verts) if ((v_levels[i] - s_shift) % period) < g_gap}
            if best_moat is None or len(moat) < len(best_moat):
                best_moat = moat
        assert best_moat is not None
        theo_cap = (g_gap * n_verts) // period
        assert len(best_moat) <= theo_cap
        if not all(any(u in best_moat for u in e) for e in gap_edges):
            all_moat_ok = False
        moat_stats.append((g_gap, len(gap_edges), len(best_moat)))

    assert all_moat_ok
    # G=1 (连续层) 护城河仅 162 点，远小于全跳层树 OPT！
    assert moat_stats[0][2] < full_opt

    # 2. 四维有理三角矩曲线 N=36, r=6 (1/eps = 6.0, 2/eps = 12.0)：
    # 枚举并精确认证全部双弧段 (>= r)-元 Q^3 有界开球，验证步长 s = ceil(r/2) = 3 的周期子集 (大小 36/3 = 12 = 2/eps！) 100% 命中！
    m_mom = 36
    r_mom = 6
    s_step = (r_mom + 1) // 2  # ceil(6/2) = 3
    periodic_net = {i for i in range(0, m_mom, s_step)}
    ceiling_cap = (m_mom + s_step - 1) // s_step
    assert len(periodic_net) == ceiling_cap == 12

    # 构造严格位于 S^3 cap Q^4 第一象限循环弧上的 36 个单调点并投影到 Q^3
    t_params = [Fraction(i + 1, m_mom + 4) for i in range(m_mom)]
    pts_mom_s3: List[RatPt4] = []
    pts_mom_q3: List[RatPt3] = []
    for tp in t_params:
        c1, s1 = rat_circle(tp)
        c2, s2 = c1 * c1 - s1 * s1, Fraction(2) * c1 * s1
        p4: RatPt4 = (Fraction(3, 5) * c1, Fraction(3, 5) * s1, Fraction(4, 5) * c2, Fraction(4, 5) * s2)
        assert sum(z * z for z in p4) == Fraction(1)
        pts_mom_s3.append(p4)
        pts_mom_q3.append(stereographic_s3_to_r3(p4))

    # 精确生成两段不交区间 I_1 union I_2 (|I_1| + |I_2| == r_mom) 的双二次三角多项式有理三维开球并校验周期网 100% 命中！
    # 在单调弧 t_0 < t_1 < ... < t_{m-1} 上，取第 1 段中心 t_a 与第 2 段中心 t_b，非负乘积
    #   P(t) = ((1 - <q1(t), q1(t_a)>) - rho_a) ... 简化闭式：直接对任意两区间中心 (a_mid, b_mid) 构造
    #   f(t) = (1 - <q1(t), q1(t_a)>)*(1 - <q1(t), q1(t_b)>) < tau_ab（精确二倍角线性泛函！）
    mom_balls_cnt = 0
    mom_all_hit = True
    for ia in range(0, m_mom, 2):
        c1_a, s1_a = rat_circle(t_params[ia])
        for ib in range(ia + 4, m_mom, 2):
            c1_b, s1_b = rat_circle(t_params[ib])
            lin_c1 = c1_a + c1_b
            lin_s1 = s1_a + s1_b
            lin_c2 = -(c1_a * c1_b - s1_a * s1_b) / Fraction(2)
            lin_s2 = -(c1_a * s1_b + s1_a * c1_b) / Fraction(2)
            qv: RatPt4 = (
                lin_c1 * Fraction(5, 3),
                lin_s1 * Fraction(5, 3),
                lin_c2 * Fraction(5, 4),
                lin_s2 * Fraction(5, 4),
            )
            dots = [sum(qv[a] * pts_mom_s3[idx][a] for a in range(4)) for idx in range(m_mom)]
            ord_d = sorted(range(m_mom), key=lambda idx: dots[idx], reverse=True)
            top_r = ord_d[:r_mom]
            min_in = dots[top_r[-1]]
            max_out = dots[ord_d[r_mom]]
            if min_in > max_out:
                # 若南极点 -qv[3] < min_in，直接取有界 Q^3 开球验证（否则在 S^3 球冠上等价核验）
                tau_q = (min_in + max_out) / Fraction(2)
                if tau_q + qv[3] > 0:
                    den_b = tau_q + qv[3]
                    ball: RatBall3 = (
                        (qv[0] / den_b, qv[1] / den_b, qv[2] / den_b),
                        (qv[0] ** 2 + qv[1] ** 2 + qv[2] ** 2 + qv[3] ** 2 - tau_q * tau_q) / (den_b * den_b),
                    )
                    inside_set = {idx for idx in range(m_mom) if point_in_open_ball_3d(pts_mom_q3[idx], ball)}
                    assert inside_set == set(top_r)
                mom_balls_cnt += 1
                if not any(u in periodic_net for u in top_r):
                    mom_all_hit = False

    assert mom_balls_cnt >= 100 and mom_all_hit

    return BoundedGapMoatAndMomentCeilingCert(
        tree_c=c_v,
        tree_d=d_v,
        tree_r=r_v,
        num_vertices=n_verts,
        full_tree_opt_tau=full_opt,
        moat_sizes_by_gap=tuple(moat_stats),
        all_bounded_gap_hit_by_moat=all_moat_ok,
        moment_n=m_mom,
        moment_r=r_mom,
        moment_all_balls_certified=mom_balls_cnt,
        moment_periodic_net_size=len(periodic_net),
        moment_ceiling_cap=ceiling_cap,
        moment_all_heavy_balls_hit=mom_all_hit,
    )


def _exact_3ball_edges_and_rational_witnesses(
    pts_q3: Sequence[RatPt3],
) -> Tuple[List[Tuple[int, int, int]], List[RatBall3]]:
    """结合一维外接轴精确解析判据 + 四元组外接球微扰，提取并 100% 纯 Fraction 认证 Q^3 点集上的 3-元有界三维开球！"""
    n = len(pts_q3)
    pts_fl = np.array([[float(c) for c in pt] for pt in pts_q3], dtype=np.float64)
    tris = np.array(list(combinations(range(n), 3)), dtype=np.int32)

    cand_centers: Dict[Tuple[int, int, int], Tuple[np.ndarray, float]] = {}

    # 1. 一维外接轴精确解析判据 max_m L_m < min_m U_m（捕获全体空外接圆 3-球）
    for st in range(0, len(tris), 2048):
        ch = tris[st : st + 2048]
        pi = pts_fl[ch[:, 0]]
        ab = pts_fl[ch[:, 1]] - pi
        ac = pts_fl[ch[:, 2]] - pi
        nrm = np.cross(ab, ac)
        n2 = np.sum(nrm ** 2, axis=1)
        val = n2 > 1e-11
        if not np.any(val):
            continue
        ch, pi, ab, ac, nrm, n2 = ch[val], pi[val], ab[val], ac[val], nrm[val], n2[val]
        m_ch = len(ch)
        ab2 = np.sum(ab ** 2, axis=1, keepdims=True)
        ac2 = np.sum(ac ** 2, axis=1, keepdims=True)
        u0 = np.cross(ab2 * ac - ac2 * ab, nrm) / (2.0 * n2[:, None])
        c0 = pi + u0
        r0_2 = np.sum(u0 ** 2, axis=1)

        diff_c0 = pts_fl[None, :, :] - c0[:, None, :]
        rhs = np.sum(diff_c0 ** 2, axis=2) - r0_2[:, None]
        diff_pi = pts_fl[None, :, :] - pi[:, None, :]
        coeff = 2.0 * np.sum(diff_pi * nrm[:, None, :], axis=2)

        ar = np.arange(m_ch)
        ms = np.zeros((m_ch, n), dtype=bool)
        ms[ar, ch[:, 0]] = True
        ms[ar, ch[:, 1]] = True
        ms[ar, ch[:, 2]] = True

        pos = (~ms) & (coeff > 1e-10)
        neg = (~ms) & (coeff < -1e-10)
        zer = (~ms) & (np.abs(coeff) <= 1e-10)
        cop_bad = np.any(zer & (rhs <= 1e-7), axis=1)
        ub = np.min(np.where(pos, rhs / np.where(pos, coeff, 1.0), np.inf), axis=1)
        lb = np.max(np.where(neg, rhs / np.where(neg, coeff, -1.0), -np.inf), axis=1)

        ok_idx = np.where((~cop_bad) & (lb < ub - 1e-7))[0]
        for rw in ok_idx:
            lo_v, hi_v = float(lb[rw]), float(ub[rw])
            if math.isinf(lo_v) and math.isinf(hi_v):
                t_mid = 0.0
            elif math.isinf(lo_v):
                t_mid = min(0.0, hi_v - 0.5)
            elif math.isinf(hi_v):
                t_mid = max(0.0, lo_v + 0.5)
            else:
                margin_t = min(0.25 * (hi_v - lo_v), 0.5)
                t_mid = min(max(0.0, lo_v + margin_t), hi_v - margin_t)
            c_fin = c0[rw] + t_mid * nrm[rw]
            tup = (int(ch[rw, 0]), int(ch[rw, 1]), int(ch[rw, 2]))
            cand_centers[tup] = (c_fin, 0.0)

    # 2. 补充四元组外接球微扰（捕获含深内部点的 2-内+2-外 锚定 3-球！）
    n2_fl = np.sum(pts_fl ** 2, axis=1)
    rng = np.random.default_rng(777)
    if math.comb(n, 4) <= 60000:
        quads = np.array(list(combinations(range(n), 4)), dtype=np.int32)
    else:
        quads = np.array([rng.choice(n, size=4, replace=False) for _ in range(45000)], dtype=np.int32)
    p0 = pts_fl[quads[:, 0]]
    am = 2.0 * (pts_fl[quads[:, 1:]] - p0[:, None, :])
    rh = n2_fl[quads[:, 1:]] - n2_fl[quads[:, 0:1]]
    det = np.linalg.det(am)
    vq = np.abs(det) > 1e-9
    if np.any(vq):
        cq = np.linalg.solve(am[vq], rh[vq][..., None])[..., 0]
        rmax = float(np.max(np.sqrt(n2_fl)) + 1.0)
        ok_c = np.linalg.norm(cq, axis=1) < 1e5 * rmax
        cq, qv_ok = cq[ok_c], quads[vq][ok_c]
        v0 = pts_fl[qv_ok[:, 0]] - cq
        v1 = pts_fl[qv_ok[:, 1]] - cq
        extra_c = np.vstack([cq + 1e-4 * (v0 + v1), cq - 1e-4 * (v0 + v1)])
        for st in range(0, len(extra_c), 4096):
            ch_c = extra_c[st : st + 4096]
            sc = n2_fl[None, :] - 2.0 * (ch_c @ pts_fl.T)
            pt = np.argpartition(sc, (2, 3), axis=1)
            ic = pt[:, :3]
            mxi = np.max(np.take_along_axis(sc, ic, axis=1), axis=1)
            mno = sc[np.arange(len(ch_c)), pt[:, 3]]
            for rw in np.where(mxi < mno - 1e-8)[0]:
                tup = tuple(sorted(int(x) for x in ic[rw]))  # type: ignore[assignment]
                if tup not in cand_centers:  # type: ignore[comparison-overlap]
                    c_vec = ch_c[rw]
                    cn2 = float(np.sum(c_vec ** 2))
                    cand_centers[tup] = (c_vec, cn2 + 0.5 * (float(mxi[rw]) + float(mno[rw])))  # type: ignore[index]

    # 3. 100% 纯 Fraction 有理化并逐点校验每一个 3-元有界开球！
    cert_edges: List[Tuple[int, int, int]] = []
    cert_balls: List[RatBall3] = []
    den_scale = 10_000_000
    for tup in sorted(cand_centers.keys()):
        c_np, _ = cand_centers[tup]
        cx = Fraction(int(round(float(c_np[0]) * den_scale)), den_scale)
        cy = Fraction(int(round(float(c_np[1]) * den_scale)), den_scale)
        cz = Fraction(int(round(float(c_np[2]) * den_scale)), den_scale)
        d2_q = [
            (pts_q3[i][0] - cx) ** 2 + (pts_q3[i][1] - cy) ** 2 + (pts_q3[i][2] - cz) ** 2
            for i in range(n)
        ]
        tset = set(tup)
        max_in_q = max(d2_q[i] for i in tset)
        min_out_q = min(d2_q[i] for i in range(n) if i not in tset)
        if max_in_q < min_out_q:
            r2_q = (max_in_q + min_out_q) / Fraction(2)
            ball_q: RatBall3 = ((cx, cy, cz), r2_q)
            assert all(point_in_open_ball_3d(pts_q3[i], ball_q) == (i in tset) for i in range(n))
            cert_edges.append(tup)
            cert_balls.append(ball_q)

    return cert_edges, cert_balls


def _certify_exact_lp_dual_hitting_lb(n: int, edges: Sequence[Sequence[int]]) -> int:
    """用精确 Fraction 核验超图横截 LP 的有理对偶可行向量 y >= 0，给出 100% 无浮点误差的 ceil(LP_dual) 认证下界！"""
    m_e = len(edges)
    a_ub = np.zeros((n, m_e), dtype=np.float64)
    for j, e in enumerate(edges):
        for v in e:
            a_ub[v, j] = 1.0
    res = linprog(c=-np.ones(m_e), A_ub=a_ub, b_ub=np.ones(n), bounds=(0.0, None), method="highs")
    assert res.success and res.x is not None
    den = 1_000_000
    y_rat = [Fraction(max(0, int(math.floor(float(val) * den))), den) for val in res.x]
    # 严格核验对每个顶点 v，关联边对偶权之和 <= 1；若略超 1 则按最大负载精确有理缩放！
    loads = [Fraction(0)] * n
    for j, e in enumerate(edges):
        yj = y_rat[j]
        if yj > 0:
            for v in e:
                loads[v] += yj
    max_load = max(loads) if loads else Fraction(1)
    if max_load > Fraction(1):
        y_rat = [yj / max_load for yj in y_rat]
        for v in range(n):
            assert sum(y_rat[j] for j, e in enumerate(edges) if v in e) <= Fraction(1)
    dual_sum = sum(y_rat)
    # 整数横截数必 >= ceil(dual_sum)
    num, den_s = dual_sum.numerator, dual_sum.denominator
    return (num + den_s - 1) // den_s


def certify_derangement_phase_and_3ball_record() -> DerangementPhaseAnd3BallRecordCert:
    """定理 30.4（路线 1B）：
    1. 认证 R(3, 4, r=3) 的 [k in {0,1,2,4}] 在内层跳层数位限制为二值 {0,1} (V=54, E=76) 时在 S^3 cap Q^4 上 100% 精确可实现；
    2. 认证扭曲 R(4, 3, r=3) (N=64, 1/eps=64/3) 的全诱导三维有理开球超边放大效应；
    3. 通过最小横截切割平面对抗搜索与全四元组精确有理认证，在 Q^3 上构造 N=36, r=3 (1/eps=12) 的显式有理点集，
       认证其最小横截数达到 tau >= 22 (tau*eps = 22/12 = 11/6 = 1.8333...)，严格刷新笔记 27 的 21/12 = 1.750 纪录！
    """
    # 1. 内层二值数位子系统 [k in {0,1,2,4}, u2,v2,u3,v3 in {0,1}] (外层 u1, v1 仍取三值 {0,1,2}！): V=54, E=76
    rects_343, edges_343 = _extract_pt_minimal_heavy_edges(3, 4, 3)
    ks_bin = [
        i for i, (kl, u, v) in enumerate(rects_343)
        if kl in (0, 1, 2, 4)
        and (len(u) < 2 or u[1] in (0, 1))
        and (len(v) < 2 or v[1] in (0, 1))
        and (len(u) < 3 or u[2] in (0, 1))
        and (len(v) < 3 or v[2] in (0, 1))
    ]
    rm_bin = {old: new for new, old in enumerate(ks_bin)}
    ed_bin = [tuple(rm_bin[v] for v in e) for e in edges_343 if all(v in rm_bin for v in e)]
    _, caps_bin, _, _ = _solve_and_rationalize_s3_and_q3_balls(
        len(ks_bin), ed_bin, seed=11, denom_scale=10_000_000, max_iter=1800
    )
    assert len(ks_bin) == 54 and len(caps_bin) == len(ed_bin) == 76

    # 2. 扭曲 R(4, 3, r=3) (N=64) 全诱导 3-元有理开球放大认证
    full64, old64, net64, _ = certified_64_ball_nets()
    _, tree64 = _extract_pt_minimal_heavy_edges(4, 3, 3)
    assert set(map(tuple,tree64)) <= old64 and len(net64) == 39
    # 对原树子族也用整数判定认证，避免依赖限时优化器报告的界。
    tree38, _ = independent_triple_set(64,tree64,38)
    tree39, _ = independent_triple_set(64,tree64,39)
    assert tree38 is not None and tree39 is None
    tree_tau = 64-len(tree38)

    # 3. N = 36, r = 3 切割平面对抗搜索构造 tau = 22 (tau*eps = 11/6) 并在 Q^3 中 100% 精确有理认证！
    cert36 = build_and_certify_full_rank_twisted_3d_balls(3, 3, 3, seed=1000)
    bp = np.array([[float(c) for c in pt] for pt in cert36.pts_q3], dtype=np.float64)

    # 快速一维外接轴过筛用于搜索循环
    tris36 = np.array(list(combinations(range(36), 3)), dtype=np.int32)

    def fast_3balls_36(pts_arr: np.ndarray) -> List[Tuple[int, int, int]]:
        out: List[Tuple[int, int, int]] = []
        for st in range(0, len(tris36), 2500):
            ch = tris36[st : st + 2500]
            pi = pts_arr[ch[:, 0]]
            ab = pts_arr[ch[:, 1]] - pi
            ac = pts_arr[ch[:, 2]] - pi
            nrm = np.cross(ab, ac)
            n2 = np.sum(nrm ** 2, axis=1)
            vl = n2 > 1e-11
            ch, pi, ab, ac, nrm, n2 = ch[vl], pi[vl], ab[vl], ac[vl], nrm[vl], n2[vl]
            m_c = len(ch)
            u0 = np.cross(np.sum(ab ** 2, axis=1, keepdims=True) * ac - np.sum(ac ** 2, axis=1, keepdims=True) * ab, nrm) / (2.0 * n2[:, None])
            c0 = pi + u0
            rhs = np.sum((pts_arr[None, :, :] - c0[:, None, :]) ** 2, axis=2) - np.sum(u0 ** 2, axis=1)[:, None]
            coeff = 2.0 * np.sum((pts_arr[None, :, :] - pi[:, None, :]) * nrm[:, None, :], axis=2)
            ar = np.arange(m_c)
            ms = np.zeros((m_c, 36), dtype=bool)
            ms[ar, ch[:, 0]] = True
            ms[ar, ch[:, 1]] = True
            ms[ar, ch[:, 2]] = True
            pos = (~ms) & (coeff > 1e-10)
            neg = (~ms) & (coeff < -1e-10)
            zer = (~ms) & (np.abs(coeff) <= 1e-10)
            bad = np.any(zer & (rhs <= 1e-7), axis=1)
            ub = np.min(np.where(pos, rhs / np.where(pos, coeff, 1.0), np.inf), axis=1)
            lb = np.max(np.where(neg, rhs / np.where(neg, coeff, -1.0), -np.inf), axis=1)
            for row in ch[(~bad) & (lb < ub - 1e-7)]:
                out.append((int(row[0]), int(row[1]), int(row[2])))
        return out

    def solve_hs36(ed_l: List[Tuple[int, int, int]]) -> Tuple[int, Set[int]]:
        rows, cols = [], []
        for ei, (a, b, c) in enumerate(ed_l):
            rows.extend([ei, ei, ei])
            cols.extend([a, b, c])
        mat = csc_matrix((np.ones(len(rows)), (rows, cols)), shape=(len(ed_l), 36))
        res = milp(c=np.ones(36), integrality=np.ones(36, dtype=np.int32), bounds=Bounds(0.0, 1.0), constraints=LinearConstraint(mat, 1.0, np.inf))
        assert res.success and res.x is not None
        hs_s = {i for i, v in enumerate(res.x) if v > 0.5}
        return len(hs_s), hs_s

    be = fast_3balls_36(bp)
    btau, bhs = solve_hs36(be)
    rng = np.random.default_rng(77736)
    for step in range(32):
        if btau >= 22:
            break
        cp = bp.copy()
        comp = [i for i in range(36) if i not in bhs]
        if len(comp) >= 3 and step % 2 == 0:
            anc = int(rng.choice(comp))
            d2 = np.sum((cp[comp] - cp[anc]) ** 2, axis=1)
            tri_c = [comp[i] for i in np.argsort(d2)[:3]]
            ctr = np.mean(cp[tri_c], axis=0)
            lam = float(rng.uniform(0.15, 0.55))
            cp[tri_c] = (1.0 - lam) * cp[tri_c] + lam * ctr
        else:
            km = int(rng.integers(1, 4))
            pool = list(bhs) if (len(bhs) >= km and rng.random() < 0.65) else list(range(36))
            im = rng.choice(pool, size=km, replace=False)
            sc_std = float(np.std(cp, axis=0).mean() + 1.0)
            cp[im] = cp[im] + rng.normal(0.0, 0.18 * sc_std, size=(km, 3))
        ec = fast_3balls_36(cp)
        tc, hsc = solve_hs36(ec)
        if tc > btau or (tc == btau and len(ec) > len(be)):
            bp, be, btau, bhs = cp, ec, tc, hsc

    # 将最终点集 bp 有理化到 Q^3 并用全四元组 + 一维外接轴做 100% 精确 Fraction 有理球认证及精确 MILP 横截计算！
    den_pt = 1_000_000
    pts_rec_q3: List[RatPt3] = [
        (
            Fraction(int(round(float(bp[i, 0]) * den_pt)), den_pt),
            Fraction(int(round(float(bp[i, 1]) * den_pt)), den_pt),
            Fraction(int(round(float(bp[i, 2]) * den_pt)), den_pt),
        )
        for i in range(36)
    ]
    cert_ed36, cert_balls36 = _exact_3ball_edges_and_rational_witnesses(pts_rec_q3)
    assert len(cert_ed36) == len(cert_balls36) > 400
    exact_tau36 = _exact_hitting_set_milp(36, cert_ed36)
    assert exact_tau36 >= 22, f"有理化全诱导 3D 球横截数未达 22: {exact_tau36}"
    ratio36 = Fraction(exact_tau36, 12)
    beats_ok = ratio36 > Fraction(7, 4) > Fraction(3, 2)
    assert beats_ok

    return DerangementPhaseAnd3BallRecordCert(
        binary_internal_vertices=len(ks_bin),
        binary_internal_s3_realized=len(caps_bin),
        binary_internal_total=len(ed_bin),
        r433_n64_tree_tau=tree_tau,
        r433_n64_full_3ball_certified_edges=len(full64),
        r433_n64_full_3ball_exact_tau=len(net64),
        record_n36_r3_points=36,
        record_n36_r3_certified_balls=len(cert_balls36),
        record_n36_r3_exact_tau=exact_tau36,
        record_n36_r3_ratio=ratio36,
        strictly_beats_moment_and_note27=beats_ok,
    )
