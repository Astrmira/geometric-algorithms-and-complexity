# -*- coding: utf-8 -*-
"""
开放问题 2a 第三轮核心突破侦察：
【迹内接 AES 矩形剥离 (Trace-Inscribed AES Rectangle Peeling) 与护卫强迫引理验证】

核心数学洞察：
Aronov-Ezra-Sharir (2010) 矩形 (ε/K)-网 N_rect (规模 O((K/ε) log log(K/ε))) 不仅击中满足
几何包含 R ⊆ E (在 R^2 中) 的重椭圆，而且 100% 自动击中满足**点集迹包含**
    ∃ R ∈ R_2 :  P ∩ R ⊆ P ∩ E   且   |P ∩ R| ≥ ⌈r / K⌉
的一切重椭圆 E ∈ E_axis（无需增加任何额外网点）！

本脚本精确测定：
1. 在前两轮的全部六大极端跨尺度构型（含此前“几何内接矩形”漏网的 `SingleHyperbolaChain`
   与 `4-BucketGuardedArcs`）上，切换为真实的 **迹内接 AES 矩形剥离** 后：
   - `SingleHyperbolaChain` 是否瞬间从 14 个桶坍缩为 0 个存活桶？
   - `4-BucketGuardedArcs` 是否瞬间剔除所有跨桶伪迹，精准坍缩回其原生的 4 个桶且单点桶重数 Λ ≤ 1？
2. 构造真正针对“迹内接矩形剥离”的最强多尺度对抗点云：
   - **重叠十字双层护卫弧 (Crossed Multi-Bucket Guarded Arcs)**：强行让不同纵横比的双层护卫弧在空间共享/交错点集；
   - **多尺度分形双层护卫泡沫 (Fractal Guarded Foam)** + **进化对抗变异搜索 (Adversarial Optimizer)**：
     检验在真实迹内接 AES 矩形剥离（及叠加 H3 抛物半空间 O(K/ε) 线性网）下，
     单点平均活跃纵横比桶重数 Λ_trace(P, ε, K) 与残余分数横截数 τ_LP_surv · ε 能否突破 O(1)！
"""

from __future__ import annotations

import math
import time
from typing import FrozenSet, List, Sequence, Set, Tuple
import numpy as np

from probe_op2a_aes_immune_foam import (
    bit_reversal_points,
    build_curved_swiss_cheese_foam,
    build_exp_stretched_vdc,
    build_multi_hyperbola_grazing_cloud,
    lp_fractional_hitting_number,
    max_inscribed_rect_count,
    sample_rich_heavy_ellipses,
)


def max_trace_inscribed_rect_count(
    pts_y_sorted: np.ndarray,
    in_mask_y: np.ndarray,
    thresh_early_stop: int = 999999,
) -> int:
    """
    100% 精确计算点集迹包含意义下的最大内接闭矩形点数：
        M_trace(E; P) = max { |P ∩ R| : R = [x1, x2] × [y1, y2], P ∩ R ⊆ P ∩ E }
    算法：
    输入 pts_y_sorted 已按 y 坐标升序排列。
    枚举所有满足 in_mask_y[a] 和 in_mask_y[b] 的 x 边界 x_lo <= x_hi，
    在竖直条带 [x_lo, x_hi] 内按 y 升序扫描：被外部点 (not in_mask_y) 阻断的 y 值均不可跨越，
    精确处理并列 y 坐标以确保闭矩形 [x_lo, x_hi] × [y_lo, y_hi] 零外部点混入！
    """
    xs = pts_y_sorted[:, 0]
    ys = pts_y_sorted[:, 1]
    in_xs = np.unique(xs[in_mask_y])
    m = len(in_xs)
    if m == 0:
        return 0

    best = 0
    # 枚举条带左边界 x_lo 与右边界 x_hi
    for i in range(m):
        x_lo = in_xs[i]
        ge_lo = xs >= x_lo - 1e-13
        for j in range(i, m):
            x_hi = in_xs[j]
            in_slab = ge_lo & (xs <= x_hi + 1e-13)
            # 若整个条带内内部点总数都不超过当前 best，直接跳过
            slab_in_total = int(np.sum(in_slab & in_mask_y))
            if slab_in_total <= best:
                continue

            # 提取条带内的 y 与内外标记
            s_y = ys[in_slab]
            s_in = in_mask_y[in_slab]
            # 若不存在外部阻断，整个条带构成合法闭矩形！
            if np.all(s_in):
                best = slab_in_total
                if best >= thresh_early_stop:
                    return best
                continue

            # 按精确 y 值分组（防止相同 y 上同时有内点和外点时被误计入闭区间 [y_lo, y_hi]）
            run = 0
            k = 0
            ns = len(s_y)
            while k < ns:
                y_cur = s_y[k]
                k_end = k + 1
                all_in_group = bool(s_in[k])
                cnt_group = 1
                while k_end < ns and abs(s_y[k_end] - y_cur) <= 1e-13:
                    if not s_in[k_end]:
                        all_in_group = False
                    cnt_group += 1
                    k_end += 1
                if all_in_group:
                    run += cnt_group
                    if run > best:
                        best = run
                        if best >= thresh_early_stop:
                            return best
                else:
                    run = 0
                k = k_end
    return best


def has_trace_inscribed_parab_halfspace(
    pts: np.ndarray,
    ins_idx: np.ndarray,
    out_idx: np.ndarray,
    cx: float,
    cy: float,
    a: float,
    b: float,
    thresh: int,
) -> bool:
    """
    检验是否存在纯三维提升抛物半空间 H ∈ H_3(x, y, x^2) ∪ H_3(x, y, y^2)
    （其本身拥有严格线性 O(K/ε) 强网！）满足 P ∩ H ⊆ P ∩ E 且 |P ∩ H| ≥ thresh。
    """
    if len(ins_idx) < thresh:
        return False
    if len(out_idx) == 0:
        return True

    x = pts[:, 0]
    y = pts[:, 1]
    dx = x - cx
    dy = y - cy

    # 1) 四极点抛物半空间族
    for c_scale in (0.0, 0.6, 0.9, 1.0, 1.15, 1.5, 2.2):
        fn = y + c_scale * (b / (2.0 * a * a)) * (dx * dx)
        if int(np.sum(fn[ins_idx] < np.min(fn[out_idx]) - 1e-11)) >= thresh:
            return True
        fs = -y + c_scale * (b / (2.0 * a * a)) * (dx * dx)
        if int(np.sum(fs[ins_idx] < np.min(fs[out_idx]) - 1e-11)) >= thresh:
            return True
        fe = x + c_scale * (a / (2.0 * b * b)) * (dy * dy)
        if int(np.sum(fe[ins_idx] < np.min(fe[out_idx]) - 1e-11)) >= thresh:
            return True
        fw = -x + c_scale * (a / (2.0 * b * b)) * (dy * dy)
        if int(np.sum(fw[ins_idx] < np.min(fw[out_idx]) - 1e-11)) >= thresh:
            return True

    # 2) 沿内部点分位点展开局部二阶泰勒切抛物半空间 (属于 H_3(x, y, x^2) 或 H_3(x, y, y^2))
    u_ins = dx[ins_idx] / a
    v_ins = dy[ins_idx] / b
    for q in (0.2, 0.5, 0.8):
        u0 = float(np.quantile(u_ins, q))
        v0 = float(np.quantile(v_ins, q))
        if abs(u0) < 0.96:
            r0 = math.sqrt(max(1e-3, 1.0 - u0 * u0))
            for sgn in (1.0, -1.0):
                slope = -sgn * (b / a) * (u0 / r0)
                for curv_mul in (0.7, 1.0, 1.4):
                    curv = -sgn * curv_mul * (b / (a * a)) / (r0 ** 3)
                    # sgn * (y - slope * (x - cx) - 0.5 * curv * (x - cx)^2) > T
                    val = sgn * (y - slope * dx - 0.5 * curv * (dx * dx))
                    if int(np.sum(val[ins_idx] > np.max(val[out_idx]) + 1e-11)) >= thresh:
                        return True
        if abs(v0) < 0.96:
            r0 = math.sqrt(max(1e-3, 1.0 - v0 * v0))
            for sgn in (1.0, -1.0):
                slope = -sgn * (a / b) * (v0 / r0)
                for curv_mul in (0.7, 1.0, 1.4):
                    curv = -sgn * curv_mul * (a / (b * b)) / (r0 ** 3)
                    val = sgn * (x - slope * dy - 0.5 * curv * (dy * dy))
                    if int(np.sum(val[ins_idx] > np.max(val[out_idx]) + 1e-11)) >= thresh:
                        return True
    return False


def build_4bucket_disjoint_guarded_arcs(n: int = 64, gap: float = 6e-4) -> np.ndarray:
    """构造 4 个分离的双层护卫椭圆弧簇 (原生纵横比 γ ∈ {2^-3, 2^-1, 2^1, 2^3})。"""
    pts_list: List[Tuple[float, float]] = []
    for s_idx, gamma in enumerate((0.125, 0.5, 2.0, 8.0)):
        m_c = n // 8
        ths = np.linspace(0.18 * math.pi, 0.35 * math.pi, m_c)
        ths_g = 0.5 * (ths[:-1] + ths[1:])
        ox = 3.5 * s_idx
        oy = 2.0 * s_idx
        for th in ths:
            pts_list.append((ox + math.cos(th), oy + gamma * math.sin(th)))
        for th in ths_g:
            pts_list.append((ox + (1.0 + gap) * math.cos(th), oy + (1.0 + gap) * gamma * math.sin(th)))
        pts_list.append((ox + (1.0 + gap) * math.cos(0.36 * math.pi), oy + (1.0 + gap) * gamma * math.sin(0.36 * math.pi)))
    return np.array(pts_list[:n], dtype=np.float64)


def build_overlapping_crossed_guarded_arcs(num_buckets: int = 6, m_inner: int = 10, gap: float = 5e-4) -> np.ndarray:
    """
    【终极对抗测试构型 A：同心交汇多纵横比双层护卫弧束】
    让 num_buckets 条不同纵横比 γ_k = 2^(k - num_buckets/2) 的双层护卫椭圆弧
    全部穿过同一个公共切点 (0, 0) 并具有相同的一阶斜率 -1，试图在公共焦点附近同时激活多个纵横比桶！
    在 (0, 0) 处令椭圆 E_k 的北东弧满足 y'(0) = -1：
    取 θ_0 使得 γ_k cot(θ_0) = 1 => tan(θ_0) = γ_k，平移中心使 (cos θ_0, γ_k sin θ_0) 落在 (0, 0)！
    """
    pts_list: List[Tuple[float, float]] = []
    for k in range(num_buckets):
        gamma = 2.0 ** (k - (num_buckets - 1) / 2.0)
        th0 = math.atan(gamma)
        # 在 θ0 两侧展开小角度窗口
        dth = 0.16
        ths = np.linspace(th0 - dth, th0 + dth, m_inner)
        ths_g = 0.5 * (ths[:-1] + ths[1:])
        cx = -math.cos(th0)
        cy = -gamma * math.sin(th0)
        for th in ths:
            pts_list.append((cx + math.cos(th), cy + gamma * math.sin(th)))
        for th in ths_g:
            pts_list.append((cx + (1.0 + gap) * math.cos(th), cy + (1.0 + gap) * gamma * math.sin(th)))
    return np.array(pts_list, dtype=np.float64)


def evaluate_trace_peeling(
    name: str,
    pts: np.ndarray,
    r_min: int,
    thresh: int,
    rng: np.random.Generator,
    num_trials: int = 4500,
    verbose: bool = True,
) -> Tuple[int, int, float, float, int, int, float, float]:
    """
    完整对比三级剥离漏斗：
    Level 0: 原始全部 r-重椭圆迹
    Level 1: 仅剥离 R^2 几何内接矩形 (R ⊆ E, |P ∩ R| >= thresh)
    Level 2: 剥离真实【点集迹内接 AES 矩形】(P ∩ R ⊆ P ∩ E, |P ∩ R| >= thresh) —— 零额外网点！
    Level 3: 迹内接 AES 矩形 + H_3 三维提升抛物半空间 (O(K/ε) 线性强网) 联合剥离！
    """
    n = len(pts)
    eps = r_min / n
    ellipses = sample_rich_heavy_ellipses(pts, r_min=r_min, rng=rng, num_trials=num_trials)

    # 预按 y 升序重排点集用于极速精确迹内接矩形检测
    y_order = np.argsort(pts[:, 1], kind="mergesort")
    pts_y = pts[y_order]
    inv_y_order = np.empty(n, dtype=np.int32)
    inv_y_order[y_order] = np.arange(n, dtype=np.int32)

    all_buckets = {int(math.floor(lg)) for _, lg, _ in ellipses}
    geom_rect_surv: List[Tuple[FrozenSet[int], int]] = []
    trace_rect_surv: List[Tuple[FrozenSet[int], int, Tuple[float, float, float, float]]] = []
    trace_joint_surv: List[Tuple[FrozenSet[int], int]] = []

    all_idx = np.arange(n, dtype=np.int32)

    for tr, lg, params in ellipses:
        cx, cy, a, b = params
        b_id = int(math.floor(lg))
        ins_idx = np.array(sorted(tr), dtype=np.int32)

        # Level 1: 几何内接矩形
        mr_geom = max_inscribed_rect_count(pts, ins_idx, cx, cy, a, b)
        if mr_geom >= thresh:
            continue
        geom_rect_surv.append((tr, b_id))

        # Level 2: 真实点集迹内接矩形 (P ∩ R ⊆ P ∩ E)
        in_mask_y = np.zeros(n, dtype=bool)
        in_mask_y[inv_y_order[ins_idx]] = True
        mr_trace = max_trace_inscribed_rect_count(pts_y, in_mask_y, thresh_early_stop=thresh)
        if mr_trace >= thresh:
            continue
        trace_rect_surv.append((tr, b_id, params))

        # Level 3: 叠加 H_3 抛物半空间迹包含检测
        out_mask = np.ones(n, dtype=bool)
        out_mask[ins_idx] = False
        out_idx = all_idx[out_mask]
        if has_trace_inscribed_parab_halfspace(pts, ins_idx, out_idx, cx, cy, a, b, thresh=thresh):
            continue
        trace_joint_surv.append((tr, b_id))

    def summarize_minimal(surv_list: Sequence[Tuple[FrozenSet[int], int]]) -> Tuple[List[Tuple[FrozenSet[int], int]], int, float, float, int]:
        s_sorted = sorted(surv_list, key=lambda x: len(x[0]))
        mins: List[Tuple[FrozenSet[int], int]] = []
        for tr, b_id in s_sorted:
            if any(t0.issubset(tr) for t0, _ in mins):
                continue
            mins.append((tr, b_id))
        bs = {b_id for _, b_id in mins}
        pt_b: List[Set[int]] = [set() for _ in range(n)]
        for tr, b_id in mins:
            for u in tr:
                pt_b[u].add(b_id)
        lam = sum(len(s) for s in pt_b) / n
        max_pt_b = max((len(s) for s in pt_b), default=0)
        tau_e = lp_fractional_hitting_number(n, [tr for tr, _ in mins]) * eps
        return mins, len(bs), lam, tau_e, max_pt_b

    min_geom, nb_geom, lam_geom, tau_geom, _ = summarize_minimal(geom_rect_surv)
    min_tr, nb_tr, lam_tr, tau_tr, maxb_tr = summarize_minimal([(t, b) for t, b, _ in trace_rect_surv])
    min_jt, nb_jt, lam_jt, tau_jt, maxb_jt = summarize_minimal(trace_joint_surv)

    if verbose:
        bs_tr_sorted = sorted({b for _, b in min_tr})
        bs_jt_sorted = sorted({b for _, b in min_jt})
        print(f"\n=== 三级剥离漏斗对决: {name} (N={n}, r={r_min}, ε={eps:.4f}, 免疫阈值 < {thresh}) ===")
        print(f"  [L0 原始重椭圆]     采样迹={len(ellipses):5d} | 覆盖桶={len(all_buckets):2d}")
        print(
            f"  [L1 几何内接矩形]   极小存活={len(min_geom):4d} | 活跃桶={nb_geom:2d} | "
            f"Λ_geom={lam_geom:.4f} | 残余 τ_LP·ε={tau_geom:.4f}"
        )
        print(
            f"  [L2 迹内接AES矩形]  极小存活={len(min_tr):4d} | 活跃桶={nb_tr:2d} {bs_tr_sorted} | "
            f"Λ_trace={lam_tr:.4f} (单点最大={maxb_tr}) | 残余 τ_LP·ε={tau_tr:.4f}"
        )
        print(
            f"  [L3 迹矩形+H3抛物]  极小存活={len(min_jt):4d} | 活跃桶={nb_jt:2d} {bs_jt_sorted} | "
            f"Λ_joint={lam_jt:.4f} (单点最大={maxb_jt}) | 残余 τ_LP·ε={tau_jt:.4f}"
        )
        for tr, b_id in min_tr[:4]:
            print(f"      L2 存活示例: bucket={b_id:3d}, |tr|={len(tr):2d}, idx={sorted(tr)}")

    return len(min_tr), nb_tr, lam_tr, tau_tr, len(min_jt), nb_jt, lam_jt, tau_jt


def adversarial_trace_rect_evolution(n: int = 64, r_min: int = 8, thresh: int = 3, steps: int = 28) -> None:
    """
    针对真实【迹内接 AES 矩形剥离】的主动进化对抗点云搜索：
    检验对抗优化器能否在 N=64 点集上进化出 Λ_trace >> 1 的多桶重叠泡沫！
    """
    print("\n" + "=" * 80)
    print(f"【实验 B】针对真实迹内接 AES 矩形剥离的进化对抗点云搜索 (N={n}, r={r_min}, 阈值 < {thresh})")
    print("=" * 80)
    rng = np.random.default_rng(20261210)
    # 初始种子：4 桶交汇双层护卫弧 (n=64: 4 个桶 × (9 内点 + 7 外护卫) = 64)
    pts_list: List[Tuple[float, float]] = []
    for k, gamma in enumerate((0.125, 0.5, 2.0, 8.0)):
        th0 = math.atan(gamma)
        ths = np.linspace(th0 - 0.18, th0 + 0.18, 9)
        ths_g = 0.5 * (ths[:-1] + ths[1:])[:7]
        cx = -math.cos(th0) + 0.15 * k
        cy = -gamma * math.sin(th0) + 0.15 * k
        for th in ths:
            pts_list.append((cx + math.cos(th), cy + gamma * math.sin(th)))
        for th in ths_g:
            pts_list.append((cx + 1.0008 * math.cos(th), cy + 1.0008 * gamma * math.sin(th)))
    best_pts = np.array(pts_list[:n], dtype=np.float64)

    res0 = evaluate_trace_peeling(
        "进化初始种子 (交错偏心 4-桶双层护卫弧)", best_pts, r_min, thresh, rng, num_trials=3000, verbose=True
    )
    best_cnt, best_nb, best_lam, best_tau = res0[0], res0[1], res0[2], res0[3]
    best_score = best_lam + 0.6 * best_tau + 0.08 * best_nb

    for it in range(1, steps + 1):
        cand = best_pts.copy()
        mode = it % 3
        if mode == 0:
            # 跨桶收拢融合
            c4 = cand.reshape(4, n // 4, 2)
            ctr = c4.mean(axis=1, keepdims=True)
            gctr = cand.mean(axis=0, keepdims=True)
            alpha = float(rng.uniform(-0.15, 0.30))
            cand = (c4 - alpha * (ctr - gctr)).reshape(n, 2)
        elif mode == 1:
            idx_m = rng.choice(n, size=max(2, n // 10), replace=False)
            sc = 10.0 ** float(rng.uniform(-4.0, -1.3))
            cand[idx_m] += rng.normal(0.0, sc, size=(len(idx_m), 2))
        else:
            b_i = int(rng.integers(0, 4))
            sl = slice(b_i * (n // 4), (b_i + 1) * (n // 4))
            cl = cand[sl].mean(axis=0, keepdims=True)
            fx, fy = float(rng.uniform(0.75, 1.35)), float(rng.uniform(0.75, 1.35))
            cand[sl] = cl + (cand[sl] - cl) * np.array([[fx, fy]])

        r_c = evaluate_trace_peeling("cand", cand, r_min, thresh, rng, num_trials=2200, verbose=False)
        cnt, nb, lam, tau_e = r_c[0], r_c[1], r_c[2], r_c[3]
        sc = lam + 0.6 * tau_e + 0.08 * nb
        if sc > best_score + 1e-6:
            best_score = sc
            best_pts = cand
            best_cnt, best_nb, best_lam, best_tau = cnt, nb, lam, tau_e
            print(
                f"  [Iter {it:2d} 进化提升] L2存活迹={best_cnt:3d}, 活跃桶={best_nb:2d}, "
                f"Λ_trace={best_lam:.4f}, 残余 τ_LP·ε={best_tau:.4f}"
            )

    evaluate_trace_peeling(
        "进化终局最优对抗点云 (5500 次高密采样复核)", best_pts, r_min, thresh, rng, num_trials=5500, verbose=True
    )


def main() -> None:
    t0 = time.time()
    rng = np.random.default_rng(20261211)
    print("=" * 80)
    print("【实验 A】七大跨尺度极端点集在「真实迹内接 AES 矩形剥离」下的三级漏斗全量对决")
    print("=" * 80)

    # 1. BitReversalGrid
    pts_br = bit_reversal_points(7)
    evaluate_trace_peeling("1. BitReversalGrid (d=7)", pts_br, r_min=16, thresh=4, rng=rng, num_trials=3500)

    # 2. ExpStretchedVDC
    pts_exp = build_exp_stretched_vdc(96)
    evaluate_trace_peeling("2. ExpStretchedVDC (N=96)", pts_exp, r_min=12, thresh=3, rng=rng, num_trials=3500)

    # 3. SingleHyperbolaChain (此前几何内接矩形漏掉 14 个桶的头号嫌犯!)
    t_chain = np.linspace(-2.5, 2.5, 96)
    pts_hyp1 = np.column_stack([np.exp(t_chain), np.exp(-t_chain)])
    evaluate_trace_peeling("3. SingleHyperbolaChain (N=96)", pts_hyp1, r_min=12, thresh=3, rng=rng, num_trials=4500)

    # 4. MultiScaleInterlacedHyperbolas+Guards
    pts_hyp_m = build_multi_hyperbola_grazing_cloud(96)
    evaluate_trace_peeling("4. MultiScaleInterlacedHyperbolas+Guards", pts_hyp_m, r_min=10, thresh=3, rng=rng, num_trials=4500)

    # 5. CurvedSwissCheeseFoam (3-Octave)
    pts_foam = build_curved_swiss_cheese_foam(num_octaves=3, m_per_arc=6)
    evaluate_trace_peeling("5. CurvedSwissCheeseFoam (3-Octave, N=125)", pts_foam, r_min=12, thresh=3, rng=rng, num_trials=4500)

    # 6. 4-BucketDisjointGuardedArcs (此前几何内接矩形产生 11 个跨桶伪迹的二号嫌犯!)
    pts_4b = build_4bucket_disjoint_guarded_arcs(64)
    evaluate_trace_peeling("6. 4-BucketDisjointGuardedArcs (N=64)", pts_4b, r_min=8, thresh=3, rng=rng, num_trials=4500)

    # 7. OverlappingCrossedGuardedArcs (6 个不同纵横比双层护卫弧共切点同斜率交汇!)
    pts_cross = build_overlapping_crossed_guarded_arcs(num_buckets=6, m_inner=10, gap=5e-4)
    evaluate_trace_peeling("7. OverlappingCrossedGuardedArcs (6-Bucket, N=114)", pts_cross, r_min=9, thresh=3, rng=rng, num_trials=5000)

    # 实验 B：主动进化对抗搜索
    adversarial_trace_rect_evolution(n=64, r_min=8, thresh=3, steps=24)

    print(f"\n第三轮迹内接 AES 矩形剥离侦察完成，总耗时 {time.time() - t0:.2f}s。")


if __name__ == "__main__":
    main()
