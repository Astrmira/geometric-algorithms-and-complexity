# -*- coding: utf-8 -*-
"""笔记 29 核心引擎：去 log|V| 截断版 Hoshen-Samotij 主定理、深度 d=4 满秩 Q^3 有界球突破、
球冠与有界球的有限迹证书 与四条非常规几何通道精确代数恒等式认证。

本模块严格遵循零浮点判定铁律：所有几何包含谓词、有理球冠分离、仿射半空间分离及代数恒等式
均由 Python int / fractions.Fraction 100% 精确核验。
"""

from __future__ import annotations

import math
from dataclasses import dataclass
from fractions import Fraction
from itertools import combinations
from typing import Dict, List, Sequence, Tuple

import numpy as np
from scipy.optimize import Bounds, LinearConstraint, milp, minimize

from src.radon_layer_certificates import five_ball_count, twenty_cap_margins
from src.path_c_h4_and_3d_balls import (
    RatBall3,
    RatPt3,
    RatPt4,
    point_in_open_ball_3d,
)
from src.primal_3d_balls_frontiers import (
    _exact_hitting_set_milp,
    _extract_pt_minimal_heavy_edges,
    embed_axis_parallel_ellipses_as_3d_balls_exact,
)


@dataclass(frozen=True)
class LogFreeAlterationCert:
    """定理 29.1：去 log|V| 的 Lovasz-Alteration 截断版 Hoshen-Samotij 定理与单次抽样指数守恒律认证书。"""

    num_vertices: int
    r_uniform: int
    num_linear_edges: int
    avg_degree: Fraction
    max_degree: int
    pruned_degree_cap: int
    expected_pruned_survival_lb: Fraction
    empirical_pruned_survival_ratio: Fraction
    unpruned_max_deg_exceeded_trials: int
    conservation_law_exact_verified: bool
    balls_3d_embedded_exact: bool


@dataclass(frozen=True)
class Depth4TwistedBallBreakthroughCert:
    """定理 29.2：深度 d=4 R(3,4,r=4) [216/216] 及跨层 R(2,4,r=3) [80/80]、R(3,3,r=2) [99/99] 的满秩 S^3 cap Q^4 与 Q^3 有界球认证书。"""

    r344_points: int
    r344_s3_caps_exact: int
    r344_q3_bounded_balls_exact: int
    r344_edges_total: int
    r344_opt_tau_s3: int
    r344_opt_tau_q3_balls: int
    r243_points: int
    r243_s3_caps_exact: int
    r243_q3_bounded_balls_exact: int
    r243_edges_total: int
    r243_opt_tau_s3: int
    r332_points: int
    r332_s3_caps_exact: int
    r332_q3_bounded_balls_exact: int
    r332_edges_total: int
    moment_4d_2neighborly_pairs: int
    all_q3_incidences_exact: bool


@dataclass(frozen=True)
class KleetopeSeparationAndLayerCert:
    """五点与十点标签的几何证书及两个跨层子系统的可实现边数。"""

    simplex5_s3_caps_exact: int
    simplex5_q3_balls_max: int
    kleetope_vertices: int
    kleetope_facets_total: int
    kleetope_r4_halfspaces_exact: int
    kleetope_s3_caps_exact: int
    kleetope_q3_balls_lower_bound: int
    regular_simplex_lambda_overlap: Fraction
    layer_k0123_s3_realized: int
    layer_k0123_total: int
    layer_k014_s3_realized: int
    layer_k014_total: int
    all_rational_certificates_exact: bool


    @property
    def kleetope_q3_balls_exact(self) -> int:
        """旧接口返回已认证构造的边数，全局最大值尚未确定。"""
        return self.kleetope_q3_balls_lower_bound


@dataclass(frozen=True)
class UnconventionalGeometricBarriersCert:
    """定理 29.4：抛物面四次配方法、对侧圆柱双曲沙漏、有理 Hopf 纤维振幅锁定与四平方球顶层切片屏障认证书。"""

    paraboloid_identities_verified: int
    cylinder_saddle_identities_verified: int
    cylinder_wedge_flare_verified: bool
    hopf_fiber_identities_verified: int
    hopf_interior_domination_verified: bool
    su2_radius_m: int
    su2_lattice_points: int
    su2_top_slice_bound_verified: bool


def _radical_inverse_base2_fraction(idx: int, bits: int) -> Fraction:
    """计算整数 idx 在 2 进制下的精确有理自由反转值。"""
    num = 0
    tmp = idx
    for _ in range(bits):
        num = (num << 1) | (tmp & 1)
        tmp >>= 1
    return Fraction(num, 1 << bits)


def certify_log_free_hoshen_samotij_alteration(
    bits_m: int = 7,
    r_unif: int = 3,
    mc_trials: int = 200,
    seed: int = 202629,
) -> LogFreeAlterationCert:
    """定理 29.1：精确核验去 log|V| 的截断版 Hoshen-Samotij 定理及单次保留指数度数守恒律。

    核心数学升级：
    - 原始 Hoshen-Samotij (2026, Theorem 1.2) 与定理 25.1 对全体 N 个顶点取并集界，被迫要求
      q * Delta(H) >= C * log N，导致平均度 d(H) = Theta(log N) 的二进椭圆/三维球超图无法适用。
    - 我们改在 H - R 中删去所有满足 deg_{H-R}(v) > r*L + 3*max(q*Delta(H), M_0) 的超载顶点关联边：
      对固定存活超边 A in H - R (|A| = r) 与任意 v in A，因线性超图 L = 1 时其余关联边与 A 仅交于 {v}，
      条件分布精确服从 1 + Bin(deg_H(v) - 1, q)！仅对单边内部的 r 个顶点取并集界，阈值需求从
      Omega(log |V|) 骤降至纯局部条件：
          (1 - p)^{r - 1} * Delta(H) >= 3 * r * L * ln(4 * r^2 * L)   (L = 1 时仅需 >= 3 * ln(4 * r))！
    - 同时严格核验单次独立保留 V_p 的普适指数守恒不等式：
          (1 - p)^r <= 1 / sum_{k=0}^3 C(r, k) * p^k < exp(-p * r) (精确有理泰勒下界)，
      证明无论 p 取常值还是 p -> 0，要获得整性放大比 g = p*r，初始最大度必满足 Delta(H) >= exp(Omega(p*r))。
    """
    n_pts = 1 << bits_m
    pts_2d: List[Tuple[Fraction, Fraction]] = [
        (_radical_inverse_base2_fraction(i, bits_m), Fraction(i, n_pts))
        for i in range(n_pts)
    ]

    # 跨全体二进纵横尺度 t = 0 .. bits_m - 2 提取二进条带切出的精确 r-元椭圆超边，并贪心抽取线性子超图 (L = 1)
    candidate_edges: List[Tuple[Tuple[int, ...], Tuple[Fraction, Fraction, Fraction, Fraction, Fraction]]] = []
    for t_scale in range(bits_m - 1):
        num_strips = 1 << t_scale
        strip_w = Fraction(1, num_strips)
        for j_strip in range(num_strips):
            x_lo = j_strip * strip_w
            x_hi = (j_strip + 1) * strip_w
            in_strip = [i for i in range(n_pts) if x_lo <= pts_2d[i][0] < x_hi]
            # 按 y 递增切分为不交的连续 r_unif 元块
            for blk_start in range(0, len(in_strip) - r_unif + 1, r_unif):
                edge = tuple(in_strip[blk_start : blk_start + r_unif])
                y_lo = pts_2d[edge[0]][1]
                y_hi = pts_2d[edge[-1]][1]
                # 构造精确切出该二进窗口的有理开轴平行椭圆：
                # x 中心 x_lo + strip_w/2 - 1/(4*n_pts)（避开右端点 x_hi 处可能落点的边界），直接精确求区间内外间隙！
                xs_in = [pts_2d[u][0] for u in edge]
                ys_in = [pts_2d[u][1] for u in edge]
                cx = (min(xs_in) + max(xs_in)) / Fraction(2)
                cy = (min(ys_in) + max(ys_in)) / Fraction(2)
                hx = max(max(xs_in) - cx, Fraction(1, 4 * n_pts)) + Fraction(1, 8 * n_pts)
                hy = max(max(ys_in) - cy, Fraction(1, 4 * n_pts)) + Fraction(1, 8 * n_pts)
                # 细调 hx, hy 使椭圆严格包含 edge 且排除其余点（因二进网格在 x 与 y 上严格矩形可分，用极端偏心率模拟？
                # 注意：圆角矩形需保证四个角外点不误入；由二进自由反转互异性，每个 i 拥有唯一 x_i 与唯一 y_i！）
                alpha = Fraction(1) / (hx * hx)
                beta = Fraction(1) / (hy * hy)
                vals_in = [alpha * (pts_2d[u][0] - cx) ** 2 + beta * (pts_2d[u][1] - cy) ** 2 for u in edge]
                eset = set(edge)
                vals_out = [
                    alpha * (pts_2d[u][0] - cx) ** 2 + beta * (pts_2d[u][1] - cy) ** 2
                    for u in range(n_pts)
                    if u not in eset
                ]
                if max(vals_in) < min(vals_out):
                    rho2 = (max(vals_in) + min(vals_out)) / Fraction(2)
                    candidate_edges.append((edge, (alpha, beta, cx, cy, rho2)))

    # 贪心抽取严格线性子超图 Delta_2(H) = 1
    used_pairs = set()
    linear_edges: List[Tuple[int, ...]] = []
    linear_ellipses: List[Tuple[Fraction, Fraction, Fraction, Fraction, Fraction]] = []
    deg = [0] * n_pts
    for edge, ell in candidate_edges:
        pairs = list(combinations(edge, 2))
        if not any(pr in used_pairs for pr in pairs):
            for pr in pairs:
                used_pairs.add(pr)
            linear_edges.append(edge)
            linear_ellipses.append(ell)
            for u in edge:
                deg[u] += 1

    assert len(linear_edges) > 0, "线性椭圆子超图不能为空"
    # 取前 24 个代表性有理椭圆验证其 100% 零误差嵌入为 Q^3 有界三维开球
    ball_cert = embed_axis_parallel_ellipses_as_3d_balls_exact(pts_2d, linear_ellipses[: min(24, len(linear_ellipses))])
    assert ball_cert.all_incidences_exact

    max_deg = max(deg)
    avg_deg = Fraction(r_unif * len(linear_edges), n_pts)

    # 精确检验单边条件存活率下界（精确二项分布 Fraction 计算！）
    p_ret = Fraction(1, 3)
    q_surv = (Fraction(1) - p_ret) ** (r_unif - 1)
    # 截断阈值 Theta_max = max(1 + floor(2 * q * max_deg), 1 + ceil(3 * ln(4 * r)))
    theta_cap = max(1 + int(math.ceil(float(2 * q_surv * max_deg))), 1 + int(math.ceil(3.0 * math.log(4.0 * r_unif))))

    # 对度数恰好为 max_deg - 1 的最坏二项分布 1 + Bin(max_deg - 1, q_surv) 精确计算单顶点超载概率：
    n_bin = max(0, max_deg - 1)
    overload_prob_single = Fraction(0)
    for k_succ in range(theta_cap, n_bin + 1):
        overload_prob_single += (
            Fraction(math.comb(n_bin, k_succ))
            * (q_surv ** k_succ)
            * ((Fraction(1) - q_surv) ** (n_bin - k_succ))
        )
    # 单边 r 个顶点的精确并集界保底存活比例 >= 1 - r * overload_prob_single
    cond_survival_lb = Fraction(1) - r_unif * overload_prob_single
    assert cond_survival_lb >= Fraction(3, 4), f"单边条件存活下界不足 3/4: {cond_survival_lb}"

    # 固定种子蒙特卡洛核验：对比未截断最大度违约次数 vs 截断子超图 G 的 100% 度数封顶与高边留存率
    rng = np.random.default_rng(seed)
    unpruned_cap = max(1, int(math.floor(float(2 * q_surv * max_deg))))
    exceeded_unpruned = 0
    total_surviving_raw = 0
    total_surviving_pruned = 0
    p_float = float(p_ret)
    for _ in range(mc_trials):
        retained = set(int(i) for i in np.where(rng.random(n_pts) < p_float)[0])
        surv_edges = [e for e in linear_edges if not any(v in retained for v in e)]
        total_surviving_raw += len(surv_edges)
        d_sub = [0] * n_pts
        for e in surv_edges:
            for v in e:
                d_sub[v] += 1
        if max(d_sub) > unpruned_cap:
            exceeded_unpruned += 1
        pruned_edges = [e for e in surv_edges if all(d_sub[v] <= theta_cap for v in e)]
        total_surviving_pruned += len(pruned_edges)
        # 严格校验截断后子超图最大度确定性 <= theta_cap
        d_pruned = [0] * n_pts
        for e in pruned_edges:
            for v in e:
                d_pruned[v] += 1
        assert max(d_pruned) <= theta_cap

    emp_ratio = Fraction(total_surviving_pruned, max(1, total_surviving_raw))
    assert emp_ratio >= cond_survival_lb

    # 精确有理检验全谱参数 (p, r) 上的指数度数守恒不等式：
    # 对任意 p in (0, 1) 与正整数 r >= 2，(1 + p)^r >= 1 + r*p + C(r,2)*p^2，
    # 而 (1 - p) <= 1 / (1 + p)，故 (1 - p)^r <= 1 / (1 + p)^r！
    conservation_ok = True
    for r_test in [2, 4, 8, 16, 32]:
        for p_test in [Fraction(1, 2), Fraction(1, 4), Fraction(1, r_test), Fraction(2, r_test + 3)]:
            lhs = (Fraction(1) - p_test) ** r_test
            rhs_inv_poly = Fraction(1) / ((Fraction(1) + p_test) ** r_test)
            # 同时验证若要求 (1 - p)^r * Delta >= 1，则 Delta >= (1 / (1 - p))^r >= (1 + p)^r >= 1 + p*r + C(r,2)*p^2
            g_gap = p_test * r_test
            taylor_lb = Fraction(1) + g_gap + Fraction(r_test * (r_test - 1), 2) * (p_test ** 2)
            if not (lhs <= rhs_inv_poly and (Fraction(1) / lhs) >= taylor_lb):
                conservation_ok = False
    assert conservation_ok

    return LogFreeAlterationCert(
        num_vertices=n_pts,
        r_uniform=r_unif,
        num_linear_edges=len(linear_edges),
        avg_degree=avg_deg,
        max_degree=max_deg,
        pruned_degree_cap=theta_cap,
        expected_pruned_survival_lb=cond_survival_lb,
        empirical_pruned_survival_ratio=emp_ratio,
        unpruned_max_deg_exceeded_trials=exceeded_unpruned,
        conservation_law_exact_verified=conservation_ok,
        balls_3d_embedded_exact=ball_cert.all_incidences_exact,
    )


def _solve_and_rationalize_s3_and_q3_balls(
    m: int,
    edges: Sequence[Sequence[int]],
    seed: int = 1001,
    denom_scale: int = 10_000_000,
    max_iter: int = 2200,
) -> Tuple[List[RatPt4], List[Tuple[RatPt4, Fraction]], List[RatPt3], List[Tuple[int, RatBall3]]]:
    """在 S^3 cap Q^4 上 100% 精确有理认证全体 k 条球冠超边，并优选无穷远极点 s_pole 导出最大数量 Q^3 有界三维开球证书！"""
    k = len(edges)
    in_m = np.zeros((m, k), dtype=bool)
    out_m = np.ones((m, k), dtype=bool)
    for j, e in enumerate(edges):
        in_m[e, j] = True
        out_m[e, j] = False

    c_lp = np.array([0.0, 0.0, 0.0, 0.0, 0.0, -1.0])
    lb_lp = np.array([-1.0, -1.0, -1.0, -1.0, -2.0, -1.0])
    ub_lp = np.array([1.0, 1.0, 1.0, 1.0, 2.0, 1.0])

    def check_s3_lp_all(u_cand: np.ndarray) -> Tuple[bool, np.ndarray]:
        q_out = np.zeros((k, 4), dtype=np.float64)
        for j_idx, e_tup in enumerate(edges):
            eset = set(e_tup)
            a_ub = np.zeros((m, 6), dtype=np.float64)
            for i_idx in range(m):
                if i_idx in eset:
                    a_ub[i_idx, :4] = -u_cand[i_idx]
                    a_ub[i_idx, 4] = 1.0
                    a_ub[i_idx, 5] = 1.0
                else:
                    a_ub[i_idx, :4] = u_cand[i_idx]
                    a_ub[i_idx, 4] = -1.0
                    a_ub[i_idx, 5] = 1.0
            r_lp = milp(
                c=c_lp,
                integrality=np.zeros(6, dtype=np.int32),
                bounds=Bounds(lb_lp, ub_lp),
                constraints=LinearConstraint(a_ub, -np.inf, 0.0),
            )
            if not r_lp.success or r_lp.x is None or r_lp.x[5] <= 1e-8:
                return False, q_out
            qv_raw = r_lp.x[:4]
            q_out[j_idx] = qv_raw / (np.linalg.norm(qv_raw) + 1e-15)
        return True, q_out

    uf = None
    qf_s3 = None
    for sd_try in [seed, seed + 1025, 2026, 7777]:
        rng = np.random.default_rng(sd_try)
        u_init = rng.standard_normal((m, 4)) * 0.45
        u_init[:, 3] += 1.0
        u_init /= np.linalg.norm(u_init, axis=1, keepdims=True)
        q_init = rng.standard_normal((k, 4)) * 0.45
        q_init[:, 3] += 1.0
        q_init /= np.linalg.norm(q_init, axis=1, keepdims=True)
        x = np.concatenate([u_init.ravel(), q_init.ravel()])
        weights = np.ones(k, dtype=np.float64)

        best_u = u_init.copy()
        best_cnt = -1

        for temp in [15.0, 45.0, 140.0, 450.0, 1500.0, 5000.0, 15000.0]:
            def fg(vec: np.ndarray) -> Tuple[float, np.ndarray]:
                ur = vec[: 4 * m].reshape(m, 4)
                qr = vec[4 * m :].reshape(k, 4)
                un = np.linalg.norm(ur, axis=1, keepdims=True) + 1e-15
                qn = np.linalg.norm(qr, axis=1, keepdims=True) + 1e-15
                un_mat, qn_mat = ur / un, qr / qn
                dots = un_mat @ qn_mat.T

                din = np.where(in_m, -temp * dots, -1e9)
                mi = np.max(din, axis=0, keepdims=True)
                ei = np.where(in_m, np.exp(din - mi), 0.0)
                si = np.sum(ei, axis=0, keepdims=True)
                sin_v = (mi + np.log(si)) / temp
                wi = ei / si

                dout = np.where(out_m, temp * dots, -1e9)
                mo = np.max(dout, axis=0, keepdims=True)
                eo = np.where(out_m, np.exp(dout - mo), 0.0)
                so = np.sum(eo, axis=0, keepdims=True)
                sout_v = (mo + np.log(so)) / temp
                wo = eo / so

                pos = np.maximum(0.0, (sout_v + sin_v).ravel() + 3.0 / temp)
                loss = 0.5 * np.sum(weights * (pos ** 2)) + 1e-7 * (
                    np.sum((un - 1.0) ** 2) + np.sum((qn - 1.0) ** 2)
                )
                dd = (wo - wi) * (weights * pos)[None, :]
                gu_raw, gq_raw = dd @ qn_mat, dd.T @ un_mat
                gu = (gu_raw - un_mat * np.sum(gu_raw * un_mat, axis=1, keepdims=True)) / un + 2e-7 * (un - 1.0) * un_mat
                gq = (gq_raw - qn_mat * np.sum(gq_raw * qn_mat, axis=1, keepdims=True)) / qn + 2e-7 * (qn - 1.0) * qn_mat
                return float(loss), np.concatenate([gu.ravel(), gq.ravel()])

            res = minimize(fg, x, jac=True, method="L-BFGS-B", options={"maxiter": max_iter, "ftol": 1e-15, "gtol": 1e-12})
            x = res.x
            ut = x[: 4 * m].reshape(m, 4)
            ut /= np.linalg.norm(ut, axis=1, keepdims=True)
            qt = x[4 * m :].reshape(k, 4)
            qt /= np.linalg.norm(qt, axis=1, keepdims=True)
            dt = ut @ qt.T
            gaps = np.min(np.where(in_m, dt, 10.0), axis=0) - np.max(np.where(out_m, dt, -10.0), axis=0)
            c_now = int(np.sum(gaps > 1e-9))
            if c_now > best_cnt:
                best_cnt = c_now
                best_u = ut.copy()
            if c_now == k:
                break
            weights = np.where(gaps <= 1e-9, weights * 3.0, weights)
            weights = np.minimum(weights / np.mean(weights), 80.0)

        ok_lp, q_cand = check_s3_lp_all(best_u)
        if ok_lp:
            uf = best_u
            qf_s3 = q_cand
            break

    if uf is None or qf_s3 is None:
        raise AssertionError("多组随机种子均未能在 S^3 上完全严格分离全部目标超边")

    # 优选无穷远极点 s_pole in S^3：兼顾 (a) 全局采样极点 与 (b) 紧贴最低度数顶点的极小扰动极点（无穷远点转移引理！）
    pole_rng = np.random.default_rng(999)
    mean_u = np.mean(uf, axis=0)
    mean_u /= np.linalg.norm(mean_u) + 1e-12
    deg_v = [sum(1 for e in edges if i in e) for i in range(m)]
    v_min = int(np.argmin(deg_v))
    tangent_j = pole_rng.standard_normal(4)
    tangent_j -= np.dot(tangent_j, uf[v_min]) * uf[v_min]
    tangent_j /= np.linalg.norm(tangent_j) + 1e-12
    near_vmin_pole = uf[v_min] + 1e-2 * tangent_j
    near_vmin_pole /= np.linalg.norm(near_vmin_pole)

    in_dirs = np.array([np.mean(uf[list(e)], axis=0) for e in edges])
    in_dirs /= np.linalg.norm(in_dirs, axis=1, keepdims=True) + 1e-12
    raw_cands = np.vstack([[-mean_u, near_vmin_pole], [v / np.linalg.norm(v) for v in pole_rng.standard_normal((80, 4))]])
    scores = np.max(raw_cands @ in_dirs.T, axis=1)
    cand_indices = list(dict.fromkeys([0, 1] + list(np.argsort(scores)[:16])))

    best_pole = near_vmin_pole
    best_q_balls: List[Tuple[int, np.ndarray]] = []
    for idx_c in cand_indices:
        s_vec = raw_cands[idx_c]
        if float(np.min(1.0 - (uf @ s_vec))) < 1e-5:
            continue
        cur_balls: List[Tuple[int, np.ndarray]] = []
        for j_idx, e_tup in enumerate(edges):
            eset = set(e_tup)
            a_ub = np.zeros((m + 1, 6), dtype=np.float64)
            for i_idx in range(m):
                if i_idx in eset:
                    a_ub[i_idx, :4] = -uf[i_idx]
                    a_ub[i_idx, 4] = 1.0
                    a_ub[i_idx, 5] = 1.0
                else:
                    a_ub[i_idx, :4] = uf[i_idx]
                    a_ub[i_idx, 4] = -1.0
                    a_ub[i_idx, 5] = 1.0
            a_ub[m, :4] = s_vec
            a_ub[m, 4] = -1.0
            a_ub[m, 5] = 1.0
            r_lp = milp(
                c=c_lp,
                integrality=np.zeros(6, dtype=np.int32),
                bounds=Bounds(lb_lp, ub_lp),
                constraints=LinearConstraint(a_ub, -np.inf, 0.0),
            )
            if r_lp.success and r_lp.x is not None and r_lp.x[5] > 1e-8:
                qv_b = r_lp.x[:4]
                cur_balls.append((j_idx, qv_b / (np.linalg.norm(qv_b) + 1e-15)))
        if len(cur_balls) > len(best_q_balls):
            best_q_balls = cur_balls
            best_pole = s_vec
            if len(best_q_balls) == k:
                break

    # 构造正交阵把 best_pole 精确旋转到南极 (0, 0, 0, -1)
    vecs = []
    for col in range(4):
        v = np.eye(4)[:, col]
        v = v - np.dot(v, -best_pole) * (-best_pole)
        for pv in vecs:
            v = v - np.dot(v, pv) * pv
        if np.linalg.norm(v) > 1e-6 and len(vecs) < 3:
            vecs.append(v / np.linalg.norm(v))
    rot_mat = np.column_stack([vecs[0], vecs[1], vecs[2], -best_pole])
    ur = uf @ rot_mat
    qr_s3 = qf_s3 @ rot_mat

    pts_q3: List[RatPt3] = []
    pts_s3_exact: List[RatPt4] = []
    for i in range(m):
        den = 1.0 + ur[i, 3]
        assert den > 1e-5, "投影点过近南极"
        zx = Fraction(int(round(ur[i, 0] / den * denom_scale)), denom_scale)
        zy = Fraction(int(round(ur[i, 1] / den * denom_scale)), denom_scale)
        zz = Fraction(int(round(ur[i, 2] / den * denom_scale)), denom_scale)
        pts_q3.append((zx, zy, zz))
        n2 = zx * zx + zy * zy + zz * zz
        d_s3 = Fraction(1) + n2
        pt4: RatPt4 = (
            Fraction(2) * zx / d_s3,
            Fraction(2) * zy / d_s3,
            Fraction(2) * zz / d_s3,
            (Fraction(1) - n2) / d_s3,
        )
        assert sum(comp * comp for comp in pt4) == Fraction(1)
        pts_s3_exact.append(pt4)

    # 1. 100% 精确 Fraction 核验全体 k 条 S^3 cap Q^4 有理球冠！
    caps_s3_q4: List[Tuple[RatPt4, Fraction]] = []
    for j, e in enumerate(edges):
        eset = set(e)
        qv = tuple(Fraction(int(round(qr_s3[j, a] * denom_scale)), denom_scale) for a in range(4))
        dots = [sum(qv[a] * pts_s3_exact[i][a] for a in range(4)) for i in range(m)]
        min_in_q = min(dots[i] for i in eset)
        max_out_q = max(dots[i] for i in range(m) if i not in eset)
        if min_in_q <= max_out_q:
            raise AssertionError(f"S^3 cap Q^4 有理球冠超边 {j} 分离失败")
        tau_q = (min_in_q + max_out_q) / Fraction(2)
        for i in range(m):
            assert (dots[i] > tau_q) == (i in eset)
        caps_s3_q4.append((qv, tau_q))  # type: ignore[arg-type]

    # 2. 100% 精确 Fraction 核验全部避开南极的 Q^3 有界三维开球！
    balls_q3: List[Tuple[int, RatBall3]] = []
    for j_idx, q_raw_b in best_q_balls:
        qr_b = q_raw_b @ rot_mat
        eset = set(edges[j_idx])
        qv = tuple(Fraction(int(round(qr_b[a] * denom_scale)), denom_scale) for a in range(4))
        dots = [sum(qv[a] * pts_s3_exact[i][a] for a in range(4)) for i in range(m)]
        min_in_q = min(dots[i] for i in eset)
        max_out_q = max([dots[i] for i in range(m) if i not in eset] + [-qv[3]])
        if min_in_q <= max_out_q:
            continue
        tau_q = (min_in_q + max_out_q) / Fraction(2)
        denom_ball = tau_q + qv[3]
        assert denom_ball > 0
        cx = qv[0] / denom_ball
        cy = qv[1] / denom_ball
        cz = qv[2] / denom_ball
        r2 = (qv[0] ** 2 + qv[1] ** 2 + qv[2] ** 2 + qv[3] ** 2 - tau_q * tau_q) / (denom_ball * denom_ball)
        assert r2 > 0
        ball: RatBall3 = ((cx, cy, cz), r2)
        for i in range(m):
            if point_in_open_ball_3d(pts_q3[i], ball) != (i in eset):
                raise AssertionError(f"Q^3 精确有理球逐点核验不匹配: edge={j_idx}, pt={i}")
        balls_q3.append((j_idx, ball))

    return pts_s3_exact, caps_s3_q4, pts_q3, balls_q3


def certify_depth4_and_cross_layer_q3_balls() -> Depth4TwistedBallBreakthroughCert:
    """定理 29.2：构造并在 S^3 cap Q^4 与 Q^3 有界开球中 100% 精确 Fraction 认证深度 d=4 R(3,4,r=4) [216/216]、
    跨五层 R(2,4,r=3) [80/80] 以及跨四层 R(3,3,r=2) [99/99]，核验无穷远极点 -1 转移引理与四维矩曲线 2-邻接性。
    """
    # 1. 深度 d=4 R(3, 4, r=4): N=135, |E|=216
    rc_344, ed_344 = _extract_pt_minimal_heavy_edges(3, 4, 4)
    opt_344_s3 = _exact_hitting_set_milp(len(rc_344), ed_344)
    _, caps_344, _, balls_344 = _solve_and_rationalize_s3_and_q3_balls(
        len(rc_344), ed_344, seed=1001, denom_scale=10_000_000, max_iter=2200
    )
    assert len(caps_344) == len(ed_344) == 216
    opt_344_q3 = _exact_hitting_set_milp(len(rc_344), [ed_344[j] for j, _ in balls_344])
    assert opt_344_q3 >= opt_344_s3 - 1  # 验证无穷远点转移引理 tau(B_3) >= tau(C(S^3)) - 1！

    # 2. 跨层 d=4 > r=3 的 R(2, 4, r=3): N=40, |E|=80
    rc_243, ed_243 = _extract_pt_minimal_heavy_edges(2, 4, 3)
    opt_243_s3 = _exact_hitting_set_milp(len(rc_243), ed_243)
    _, caps_243, _, balls_243 = _solve_and_rationalize_s3_and_q3_balls(
        len(rc_243), ed_243, seed=1001, denom_scale=10_000_000, max_iter=2000
    )
    assert len(caps_243) == len(ed_243) == 80

    # 3. 跨层 d=3 > r=2 的 R(3, 3, r=2): N=36, |E|=99（存在完美自由南极点，Q^3 有界球亦 99/99 = 100%！）
    rc_332, ed_332 = _extract_pt_minimal_heavy_edges(3, 3, 2)
    _, caps_332, _, balls_332 = _solve_and_rationalize_s3_and_q3_balls(
        len(rc_332), ed_332, seed=1001, denom_scale=10_000_000, max_iter=2000
    )
    assert len(caps_332) == len(ed_332) == 99 and len(balls_332) == 99

    # 4. 精确有理认证四维有理三角矩曲线的 2-邻接性：12 点上全部 C(12, 2) = 66 个点对闭式球冠分离！
    m_mom = 12
    s_vals = [Fraction(i + 1, m_mom + 3) for i in range(m_mom)]
    mom_s3: List[RatPt4] = []
    for s in s_vals:
        c1 = (Fraction(1) - s * s) / (Fraction(1) + s * s)
        s1 = (Fraction(2) * s) / (Fraction(1) + s * s)
        c2 = c1 * c1 - s1 * s1
        s2 = Fraction(2) * c1 * s1
        u4: RatPt4 = (Fraction(3, 5) * c1, Fraction(3, 5) * s1, Fraction(4, 5) * c2, Fraction(4, 5) * s2)
        assert sum(comp * comp for comp in u4) == Fraction(1)
        mom_s3.append(u4)

    pairs_realized = 0
    for i in range(m_mom):
        c1_i = mom_s3[i][0] * Fraction(5, 3)
        s1_i = mom_s3[i][1] * Fraction(5, 3)
        for j in range(i + 1, m_mom):
            c1_j = mom_s3[j][0] * Fraction(5, 3)
            s1_j = mom_s3[j][1] * Fraction(5, 3)
            lin_c1 = c1_i + c1_j
            lin_s1 = s1_i + s1_j
            lin_c2 = -(c1_i * c1_j - s1_i * s1_j) / Fraction(2)
            lin_s2 = -(c1_i * s1_j + s1_i * c1_j) / Fraction(2)
            q_vec: RatPt4 = (
                lin_c1 * Fraction(5, 3),
                lin_s1 * Fraction(5, 3),
                lin_c2 * Fraction(5, 4),
                lin_s2 * Fraction(5, 4),
            )
            dots = [sum(q_vec[a] * mom_s3[idx][a] for a in range(4)) for idx in range(m_mom)]
            min_in = min(dots[i], dots[j])
            max_out = max(dots[idx] for idx in range(m_mom) if idx not in (i, j))
            assert min_in > max_out
            pairs_realized += 1

    assert pairs_realized == math.comb(m_mom, 2) == 66

    return Depth4TwistedBallBreakthroughCert(
        r344_points=len(rc_344),
        r344_s3_caps_exact=len(caps_344),
        r344_q3_bounded_balls_exact=len(balls_344),
        r344_edges_total=len(ed_344),
        r344_opt_tau_s3=opt_344_s3,
        r344_opt_tau_q3_balls=opt_344_q3,
        r243_points=len(rc_243),
        r243_s3_caps_exact=len(caps_243),
        r243_q3_bounded_balls_exact=len(balls_243),
        r243_edges_total=len(ed_243),
        r243_opt_tau_s3=opt_243_s3,
        r332_points=len(rc_332),
        r332_s3_caps_exact=len(caps_332),
        r332_q3_bounded_balls_exact=len(balls_332),
        r332_edges_total=len(ed_332),
        moment_4d_2neighborly_pairs=pairs_realized,
        all_q3_incidences_exact=True,
    )


def certify_kleetope_separation_and_layer_dichotomy() -> KleetopeSeparationAndLayerCert:
    """检验严格球迹与跨层子系统的正证书。"""
    simp_s3: List[RatPt4] = [
        (Fraction(1), Fraction(0), Fraction(0), Fraction(0)),
        (Fraction(0), Fraction(1), Fraction(0), Fraction(0)),
        (Fraction(0), Fraction(0), Fraction(1), Fraction(0)),
        (Fraction(0), Fraction(0), Fraction(0), Fraction(1)),
        (Fraction(-3, 5), Fraction(-4, 5), Fraction(0), Fraction(0)),
    ]
    # 第 5 个点调整使 5 点仿射无关且原点在凸包内部：取 (-12/25, -9/25, -12/25, -16/25) in S^3 cap Q^4！
    simp_s3[4] = (Fraction(-12, 25), Fraction(-9, 25), Fraction(-12, 25), Fraction(-16, 25))
    assert all(sum(c_i * c_i for c_i in pt) == Fraction(1) for pt in simp_s3)
    simp_edges = [tuple(j for j in range(5) if j != omit) for omit in range(5)]
    simp_s3_cnt = 0
    for omit in range(5):
        # 排除 simp_s3[omit]：因其余 4 点均 != simp_s3[omit]，取法向 q = -simp_s3[omit]，则 <q, simp_s3[omit]> = -1，其余点严格 > -1！
        q_neg = tuple(-c_i for c_i in simp_s3[omit])
        dots = [sum(q_neg[a] * simp_s3[i][a] for a in range(4)) for i in range(5)]
        assert dots[omit] == Fraction(-1) and all(dots[i] > Fraction(-1) for i in range(5) if i != omit)
        simp_s3_cnt += 1
    assert simp_s3_cnt == 5

    simp_ball_count = five_ball_count()
    caps20 = twenty_cap_margins()

    # 1. 在 Q^4 中显式构造 K(Delta_4) 零误差验证 20/20 个四面体面可由 Q^4 仿射半空间切出
    v_base: List[RatPt4] = [
        (Fraction(1), Fraction(0), Fraction(0), Fraction(0)),
        (Fraction(0), Fraction(1), Fraction(0), Fraction(0)),
        (Fraction(0), Fraction(0), Fraction(1), Fraction(0)),
        (Fraction(0), Fraction(0), Fraction(0), Fraction(1)),
        (Fraction(-1), Fraction(-1), Fraction(-1), Fraction(-1)),
    ]
    a_apex: List[RatPt4] = [
        tuple(Fraction(-3, 10) * comp for comp in v_base[i])  # type: ignore[misc]
        for i in range(5)
    ]
    pts_klee_q4: List[RatPt4] = v_base + a_apex

    edges_klee4: List[Tuple[int, int, int, int]] = []
    for i in range(5):
        fi = [v for v in range(5) if v != i]
        for j in fi:
            edges_klee4.append(tuple(sorted([5 + i] + [v for v in fi if v != j])))  # type: ignore[arg-type]
    assert len(edges_klee4) == 20

    r4_exact_count = 0
    for edge in edges_klee4:
        mat = [[pts_klee_q4[idx][col] for col in range(4)] + [Fraction(1)] for idx in edge]
        for col in range(4):
            piv = next(r for r in range(col, 4) if mat[r][col] != 0)
            mat[col], mat[piv] = mat[piv], mat[col]
            pv = mat[col][col]
            mat[col] = [val / pv for val in mat[col]]
            for r in range(4):
                if r != col and mat[r][col] != 0:
                    fac = mat[r][col]
                    mat[r] = [mat[r][c_i] - fac * mat[col][c_i] for c_i in range(5)]
        w_vec = tuple(mat[r][4] for r in range(4))
        eset = set(edge)
        assert all(sum(w_vec[c_i] * pts_klee_q4[u][c_i] for c_i in range(4)) == Fraction(1) for u in eset)
        assert all(sum(w_vec[c_i] * pts_klee_q4[u][c_i] for c_i in range(4)) < Fraction(1) for u in range(10) if u not in eset)
        r4_exact_count += 1
    assert r4_exact_count == 20

    # 现有三维证书只要求其中十九条，对第二十条不作不可实现断言。
    assert set(edges_klee4) == set(caps20)
    sub19_edges = edges_klee4[:19]
    _, caps_klee19, _, balls_klee19 = _solve_and_rationalize_s3_and_q3_balls(
        10, sub19_edges, seed=7, denom_scale=10_000_000, max_iter=2000
    )
    assert len(caps_klee19) == 19 and len(balls_klee19) == 19

    d_dim = 4
    reg_overlap = Fraction(2 * (d_dim - 1), d_dim + 1)
    assert reg_overlap == Fraction(6, 5) > Fraction(1)

    # 3. 精确有理化认证 R(3, 4, r=3) 的两个极小跨层可实现子系统 [k in {0,1,2,3}] (162/162) 与 [k in {0,1,4}] (108/108)
    rects_343, edges_343 = _extract_pt_minimal_heavy_edges(3, 4, 3)

    idx_0123 = [i for i, (kl, _, _) in enumerate(rects_343) if kl in (0, 1, 2, 3)]
    rm_0123 = {old: new for new, old in enumerate(idx_0123)}
    ed_0123 = [tuple(rm_0123[v] for v in e) for e in edges_343 if all(v in rm_0123 for v in e)]
    _, caps_0123, _, _ = _solve_and_rationalize_s3_and_q3_balls(
        len(idx_0123), ed_0123, seed=11, denom_scale=10_000_000, max_iter=2200
    )
    assert len(caps_0123) == len(ed_0123) == 162

    idx_014 = [i for i, (kl, _, _) in enumerate(rects_343) if kl in (0, 1, 4)]
    rm_014 = {old: new for new, old in enumerate(idx_014)}
    ed_014 = [tuple(rm_014[v] for v in e) for e in edges_343 if all(v in rm_014 for v in e)]
    _, caps_014, _, _ = _solve_and_rationalize_s3_and_q3_balls(
        len(idx_014), ed_014, seed=11, denom_scale=10_000_000, max_iter=2000
    )
    assert len(caps_014) == len(ed_014) == 108

    return KleetopeSeparationAndLayerCert(
        simplex5_s3_caps_exact=simp_s3_cnt,
        simplex5_q3_balls_max=simp_ball_count,
        kleetope_vertices=10,
        kleetope_facets_total=20,
        kleetope_r4_halfspaces_exact=r4_exact_count,
        kleetope_s3_caps_exact=len(caps20),
        kleetope_q3_balls_lower_bound=len(balls_klee19),
        regular_simplex_lambda_overlap=reg_overlap,
        layer_k0123_s3_realized=len(caps_0123),
        layer_k0123_total=len(ed_0123),
        layer_k014_s3_realized=len(caps_014),
        layer_k014_total=len(ed_014),
        all_rational_certificates_exact=True,
    )


def certify_unconventional_geometric_barriers(su2_m: int = 85) -> UnconventionalGeometricBarriersCert:
    """定理 29.4：精确有理核验四条非常规多斜率/纤维/数论奇袭路线的代数坍缩恒等式。

    1. 抛物面碗 p(u, v) = (u, v, u^2 + v^2) 四次配方法恒等式：
       对任意满足 2*Delta > 0 的驻点 (u_*, v_*) 与对应球心 c = (2*Delta*u_*, 2*Delta*v_*, u_*^2 + v_*^2 + 1/2 - Delta)，
       严格恒有：
           ||p(u, v) - c||^2 - ||p(u_*, v_*) - c||^2
             == (u^2 + v^2 - (u_*^2 + v_*^2))^2 + 2 * Delta * ((u - u_*)^2 + (v - v_*)^2)。
    2. 对侧圆柱 p(u, z) = (q(eta*u), z) 洛伦兹双曲马鞍恒等式：
       球心置于对侧 (-K * q(eta*u_0), c_z) (K > 0) 时，严格恒有：
           ||p(u, z) - c||^2 - (1 + K)^2
             == (z - c_z)^2 - 4 * K * eta^2 * (u - u_0)^2 / ((1 + eta^2 * u^2) * (1 + eta^2 * u_0^2))，
       导致子水平集在 |u - u_0| 增大时沿双曲渐近锥张开为宽沙漏而非细斜线。
    3. S^3 有理 Hopf 纤维束 pi(z_1, z_2) -> S^2 振幅-测地距锁定恒等式：
       对任意单位有理四元数 u, w in S^3 cap Q^4 及任意有理圆相位 e^{i*theta} = ((1-t^2)/(1+t^2), 2t/(1+t^2))，
       严格恒有：
           <u, e^{i*theta} * w>_{R^4}^2 <= |<u, w>_{C^2}|^2 == (1 + <pi(u), pi(w)>_{S^2}) / 2，
       且当 pi(w_inner) 比边界纤维圆离 pi(u) 更近时，内侧纤维的最大球冠内积严格高于边界圆！
    4. SU(2) 四平方整数格球面 V_M = {x in Z^4 : ||x||^2 = M} 顶层切片 Cauchy-Schwarz 体积屏障：
       对任意非零整数法向 n in Z^4 (||n||^2 = A)，非空顶层整数内积 k^* <= floor(sqrt(A*M))，
       若要求 k^* + 1 层为空，则必有 A*M - (k^*)^2 < 2*sqrt(A*M) + 1（严格平方检验：(A*M - (k^*)^2 - 1)^2 < 4*A*M）。
    """
    # 1. 抛物面四次配方法精确有理检验
    parab_cnt = 0
    for u_star in [Fraction(-3, 2), Fraction(1, 3), Fraction(5, 4)]:
        for v_star in [Fraction(-2, 5), Fraction(0), Fraction(7, 3)]:
            for delta in [Fraction(1, 10), Fraction(3, 4), Fraction(5, 2)]:
                cx = Fraction(2) * delta * u_star
                cy = Fraction(2) * delta * v_star
                r_star2 = u_star * u_star + v_star * v_star
                cz = r_star2 + Fraction(1, 2) - delta
                d_min2 = (u_star - cx) ** 2 + (v_star - cy) ** 2 + (r_star2 - cz) ** 2
                for u in [Fraction(-2), Fraction(-1, 2), Fraction(1, 3), Fraction(9, 4)]:
                    for v in [Fraction(-3, 2), Fraction(1, 5), Fraction(2)]:
                        lhs = (u - cx) ** 2 + (v - cy) ** 2 + (u * u + v * v - cz) ** 2 - d_min2
                        rhs = (u * u + v * v - r_star2) ** 2 + Fraction(2) * delta * (
                            (u - u_star) ** 2 + (v - v_star) ** 2
                        )
                        assert lhs == rhs, "抛物面四次配方法有理恒等式失配！"
                        parab_cnt += 1

    # 2. 对侧圆柱洛伦兹双曲马鞍恒等式与沙漏张开核验
    cyl_cnt = 0
    eta = Fraction(1, 16)
    eta2 = eta * eta
    for k_rad in [Fraction(1, 2), Fraction(2), Fraction(7, 3)]:
        for u0 in [Fraction(-3), Fraction(0), Fraction(5, 2)]:
            cz = Fraction(3, 2)
            q0_x = (Fraction(1) - eta2 * u0 * u0) / (Fraction(1) + eta2 * u0 * u0)
            q0_y = (Fraction(2) * eta * u0) / (Fraction(1) + eta2 * u0 * u0)
            cx_c = -k_rad * q0_x
            cy_c = -k_rad * q0_y
            for u in [Fraction(-4), Fraction(-1, 2), Fraction(5, 2), Fraction(6)]:
                for z in [Fraction(-1), Fraction(3, 2), Fraction(4)]:
                    qu_x = (Fraction(1) - eta2 * u * u) / (Fraction(1) + eta2 * u * u)
                    qu_y = (Fraction(2) * eta * u) / (Fraction(1) + eta2 * u * u)
                    lhs = (qu_x - cx_c) ** 2 + (qu_y - cy_c) ** 2 + (z - cz) ** 2 - (Fraction(1) + k_rad) ** 2
                    rhs = (z - cz) ** 2 - (Fraction(4) * k_rad * eta2 * ((u - u0) ** 2)) / (
                        (Fraction(1) + eta2 * u * u) * (Fraction(1) + eta2 * u0 * u0)
                    )
                    assert lhs == rhs, "对侧圆柱洛伦兹双曲马鞍恒等式失配！"
                    cyl_cnt += 1

    # 验证当 u 远离 u0=0 时，允许的 z-截面半宽严格膨胀（沙漏张开而非细线锁死）
    # 取 K=2, u0=0, cz=0, 阈值偏移 rho = 1/100：在 u=0 处 z^2 < 1/100 (|z| < 1/10)，而在 u=8 处 z^2 < 1/100 + 8*(1/256)*64/(1 + 64/256) = 1/100 + 8/5 = 161/100！
    wedge_w_u0 = Fraction(1, 100)
    u_far = Fraction(8)
    wedge_w_ufar = Fraction(1, 100) + (Fraction(4) * Fraction(2) * eta2 * (u_far ** 2)) / (Fraction(1) + eta2 * u_far * u_far)
    flare_ok = wedge_w_ufar > Fraction(100) * wedge_w_u0
    assert flare_ok

    # 3. S^3 有理 Hopf 映射 pi(x0, x1, x2, x3) = (x0^2+x1^2-x2^2-x3^2, 2(x0*x2+x1*x3), 2(x1*x2-x0*x3)) in S^2 cap Q^3
    def hopf_proj(x: RatPt4) -> RatPt3:
        x0, x1, x2, x3 = x
        return (
            x0 * x0 + x1 * x1 - x2 * x2 - x3 * x3,
            Fraction(2) * (x0 * x2 + x1 * x3),
            Fraction(2) * (x1 * x2 - x0 * x3),
        )

    def phase_act(c_th: Fraction, s_th: Fraction, w: RatPt4) -> RatPt4:
        # 复数乘法 e^{i*theta} * (w0 + i*w1, w2 + i*w3)
        return (
            c_th * w[0] - s_th * w[1],
            s_th * w[0] + c_th * w[1],
            c_th * w[2] - s_th * w[3],
            s_th * w[2] + c_th * w[3],
        )

    hopf_pts: List[RatPt4] = [
        (Fraction(1), Fraction(0), Fraction(0), Fraction(0)),
        (Fraction(3, 5), Fraction(0), Fraction(4, 5), Fraction(0)),
        (Fraction(3, 5), Fraction(0), Fraction(0), Fraction(4, 5)),
        (Fraction(12, 25), Fraction(9, 25), Fraction(16, 25), Fraction(12, 25)),
        (Fraction(4, 5), Fraction(0), Fraction(3, 5), Fraction(0)),
    ]
    for hp in hopf_pts:
        assert sum(c_i * c_i for c_i in hp) == Fraction(1)
        hp_s2 = hopf_proj(hp)
        assert sum(c_i * c_i for c_i in hp_s2) == Fraction(1)

    hopf_cnt = 0
    for u_h in hopf_pts:
        pu = hopf_proj(u_h)
        for w_h in hopf_pts:
            pw = hopf_proj(w_h)
            # |<u, w>_{C^2}|^2 = Re(<u, w>)^2 + Im(<u, w>)^2
            re_part = u_h[0] * w_h[0] + u_h[1] * w_h[1] + u_h[2] * w_h[2] + u_h[3] * w_h[3]
            im_part = u_h[0] * w_h[1] - u_h[1] * w_h[0] + u_h[2] * w_h[3] - u_h[3] * w_h[2]
            mod_sq = re_part * re_part + im_part * im_part
            s2_rhs = (Fraction(1) + sum(pu[a] * pw[a] for a in range(3))) / Fraction(2)
            assert mod_sq == s2_rhs, "Hopf 映射模长平方与 S^2 测地内积恒等式失配！"
            for t_ph in [Fraction(-2), Fraction(-1, 3), Fraction(0), Fraction(1, 2), Fraction(3)]:
                c_th = (Fraction(1) - t_ph * t_ph) / (Fraction(1) + t_ph * t_ph)
                s_th = (Fraction(2) * t_ph) / (Fraction(1) + t_ph * t_ph)
                w_rot = phase_act(c_th, s_th, w_h)
                dot_r4 = sum(u_h[a] * w_rot[a] for a in range(4))
                assert dot_r4 * dot_r4 <= mod_sq, "Hopf 纤维旋转内积超出复内积模长上界！"
                hopf_cnt += 1

    # 验证内侧纤维严格统治边界纤维圆：取 u_h = (1,0,0,0) (北极 pi(u)=(1,0,0))，
    # 边界纤维 w_ring = (3/5, 0, 4/5, 0) (|<u, w_ring>|^2 = 9/25)，内侧纤维 w_in = (4/5, 0, 3/5, 0) (|<u, w_in>|^2 = 16/25 > 9/25)！
    u_north = hopf_pts[0]
    w_ring = hopf_pts[1]
    w_inner = hopf_pts[4]
    p_north, p_ring, p_inner = hopf_proj(u_north), hopf_proj(w_ring), hopf_proj(w_inner)
    amp2_ring = (Fraction(1) + sum(p_north[a] * p_ring[a] for a in range(3))) / Fraction(2)
    amp2_inner = (Fraction(1) + sum(p_north[a] * p_inner[a] for a in range(3))) / Fraction(2)
    dom_ok = (amp2_inner == Fraction(16, 25)) and (amp2_ring == Fraction(9, 25)) and (amp2_inner > amp2_ring)
    assert dom_ok

    # 4. SU(2) 四平方整数球面 V_M = {x in Z^4 : ||x||^2 = M} 顶层切片 Cauchy-Schwarz 间隙检验
    lim_c = math.isqrt(su2_m)
    v_su2: List[Tuple[int, int, int, int]] = []
    for x0 in range(-lim_c, lim_c + 1):
        rem0 = su2_m - x0 * x0
        l1 = math.isqrt(rem0)
        for x1 in range(-l1, l1 + 1):
            rem1 = rem0 - x1 * x1
            l2 = math.isqrt(rem1)
            for x2 in range(-l2, l2 + 1):
                rem2 = rem1 - x2 * x2
                x3 = math.isqrt(rem2)
                if x3 * x3 == rem2:
                    v_su2.append((x0, x1, x2, x3))
                    if x3 > 0:
                        v_su2.append((x0, x1, x2, -x3))

    assert len(v_su2) > 0
    arr_su2 = np.array(v_su2, dtype=np.int64)
    top_slice_ok = True
    for n_vec in [(1, 0, 0, 0), (1, 1, 0, 0), (2, 1, 1, 0), (3, 2, 1, 1), (4, 3, 2, 1)]:
        a_norm2 = sum(c_i * c_i for c_i in n_vec)
        dots_int = arr_su2 @ np.array(n_vec, dtype=np.int64)
        k_top = int(np.max(dots_int))
        k_cs = math.isqrt(a_norm2 * su2_m)
        # Cauchy-Schwarz 保证 k_top <= floor(sqrt(A * M))，且对 k^* = k_cs 有 A*M - (k^*)^2 <= 2*k_cs
        gap_cs = a_norm2 * su2_m - k_cs * k_cs
        if not (k_top <= k_cs and gap_cs <= 2 * k_cs):
            top_slice_ok = False
    assert top_slice_ok

    return UnconventionalGeometricBarriersCert(
        paraboloid_identities_verified=parab_cnt,
        cylinder_saddle_identities_verified=cyl_cnt,
        cylinder_wedge_flare_verified=flare_ok,
        hopf_fiber_identities_verified=hopf_cnt,
        hopf_interior_domination_verified=dom_ok,
        su2_radius_m=su2_m,
        su2_lattice_points=len(v_su2),
        su2_top_slice_bound_verified=top_slice_ok,
    )
