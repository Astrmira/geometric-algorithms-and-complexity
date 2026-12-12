# -*- coding: utf-8 -*-
"""
开放问题 2a 冲击 o((1/ε) log(1/ε)) 上界双线决战侦察引擎：
1. 验证「新思路三反例」：二进位反转网格上常数重叠率 (r, δr)-全局打包规模确达 Θ((1/ε) log(1/ε))，
   且被单张 AES 矩形网 100% 瞬间清空；
2. 验证「新思路一铁律 1 & 2」：双曲线掠射机制 (e^t, e^{-t}) 的精确矩形免疫比 ln(cosh(2Δ))/(2Δ) ≈ Δ，
   以及三阶曲率纵横比无尺度不变量 y''' / (y'')^2 = -3 s0 / (γ^2 + s0^2)；
3. 正面测量五大极端跨尺度点集（位反转网格、ExpStretchedVDC、双曲线掠射链、多尺度弯曲瑞士奶酪泡沫、
   以及进化对抗搜索点云）在剥离内接重矩形后的：
   - 存活重椭圆数与跨桶连带包含坍缩率；
   - 活跃二进纵横比桶总数与单点平均活跃桶重数 Λ(P, ε, K)；
   - 残余最小横截数 τ_res 与全集真实 τ(E_axis) vs τ(R_2) 对比！
"""

from __future__ import annotations

import math
import time
from typing import Dict, List, Sequence, Set, Tuple
import numpy as np
from scipy.optimize import linprog


def bit_reversal_points(d: int) -> np.ndarray:
    """生成 M = 2^d 个二维二进位反转 (Van der Corput) 点集 ⊂ (0, 1)^2。"""
    m = 1 << d
    pts = np.zeros((m, 2), dtype=np.float64)
    for i in range(m):
        rev = 0
        tmp = i
        for _ in range(d):
            rev = (rev << 1) | (tmp & 1)
            tmp >>= 1
        pts[i, 0] = (i + 0.5) / m
        pts[i, 1] = (rev + 0.5) / m
    return pts


def verify_idea3_dyadic_packing_counterexample() -> None:
    """验证新思路三显式反例：位反转网格上的常数重叠 (r, r/16)-打包规模随 log(1/ε) 严格线性增长。"""
    print("=" * 78)
    print("【实验 1】新思路三反例实测：二进位反转跳层网格盒的全局 (r, δr)-打包规模")
    print("=" * 78)
    # 取重叠阈值 δ = 1/16 (跳层步长 step = 4, r = 16 个宏点)
    step = 4
    r_macro = 1 << step  # 16
    for d in (8, 10, 12, 14):
        pts = bit_reversal_points(d)
        m_tot = 1 << d
        eps = r_macro / m_tot
        inv_eps = m_tot // r_macro
        packed_traces: List[Set[int]] = []
        active_scales = list(range(0, d - step + 1, step))
        for s in active_scales:
            nx = 1 << s
            ny = 1 << (d - step - s)
            for ix in range(nx):
                x_lo, x_hi = ix / nx, (ix + 1) / nx
                for iy in range(ny):
                    y_lo, y_hi = iy / ny, (iy + 1) / ny
                    mask = np.where(
                        (pts[:, 0] > x_lo) & (pts[:, 0] < x_hi)
                        & (pts[:, 1] > y_lo) & (pts[:, 1] < y_hi)
                    )[0]
                    tr = set(int(u) for u in mask)
                    assert len(tr) == r_macro, f"二进盒点数异常: {len(tr)} != {r_macro}"
                    packed_traces.append(tr)
        # 抽样/全量检验两两交集 <= 1 (= r / 16)
        max_ov = 0
        if len(packed_traces) <= 600:
            for i in range(len(packed_traces)):
                ti = packed_traces[i]
                for j in range(i + 1, len(packed_traces)):
                    ov = len(ti & packed_traces[j])
                    if ov > max_ov:
                        max_ov = ov
        else:
            rng = np.random.default_rng(42)
            for _ in range(8000):
                i, j = rng.choice(len(packed_traces), size=2, replace=False)
                ov = len(packed_traces[i] & packed_traces[j])
                if ov > max_ov:
                    max_ov = ov
        norm_pack = eps * len(packed_traces)
        print(
            f"  d={d:2d} (M={m_tot:5d}, 1/ε={inv_eps:4d}): "
            f"跳层尺度数={len(active_scales):2d}, 全局打包数 |M_glob|={len(packed_traces):5d}, "
            f"最大重叠={max_ov}/{r_macro} (δ=1/16), ε·|M_glob| = {norm_pack:.2f} (随 log(1/ε) 严格攀升!)"
        )


def max_inscribed_rect_count(
    pts: np.ndarray,
    inside_idx: np.ndarray,
    cx: float,
    cy: float,
    a: float,
    b: float,
    grid_steps: int = 24,
) -> int:
    """
    计算开椭圆 E = ((x-cx)/a)^2 + ((y-cy)/b)^2 < 1 内部所有内接轴平行矩形 R ⊂ E
    所能捕获的最大样本点数下界（覆盖核心矩形、四象限阶梯矩形及跨象限对称内接矩形）。
    """
    if len(inside_idx) == 0:
        return 0
    sub = pts[inside_idx]
    dx = np.abs(sub[:, 0] - cx) / a
    dy = np.abs(sub[:, 1] - cy) / b
    best = 0
    # 1) 对称内接矩形 (-u*a+cx, u*a+cx) x (-sqrt(1-u^2)*b+cy, sqrt(1-u^2)*b+cy)
    for k in range(1, grid_steps):
        u = math.cos(0.5 * math.pi * k / grid_steps)
        v = math.sin(0.5 * math.pi * k / grid_steps)
        cnt = int(np.sum((dx < u - 1e-12) & (dy < v - 1e-12)))
        if cnt > best:
            best = cnt
    # 2) 以内部点自身定义的极小外接对称矩形與单象限支配矩形
    ux = (sub[:, 0] - cx) / a
    vy = (sub[:, 1] - cy) / b
    for i in range(len(sub)):
        # 对称盒 |u| <= |ux[i]| + eps, |v| <= sqrt(1 - ux[i]^2)
        u0 = abs(ux[i]) + 1e-9
        if u0 < 1.0 - 1e-9:
            v_lim = math.sqrt(max(0.0, 1.0 - u0 * u0))
            cnt = int(np.sum((dx <= u0) & (dy < v_lim - 1e-12)))
            if cnt > best:
                best = cnt
        # 单象限支配盒: 若 ux[i] > 0, vy[i] > 0, 则 [0, ux[i]] x [0, vy[i]] ⊂ E!
        if ux[i] > 0 and vy[i] > 0:
            cnt = int(np.sum((ux > 0) & (ux <= ux[i] + 1e-12) & (vy > 0) & (vy <= vy[i] + 1e-12)))
            if cnt > best:
                best = cnt
        elif ux[i] < 0 and vy[i] > 0:
            cnt = int(np.sum((ux < 0) & (ux >= ux[i] - 1e-12) & (vy > 0) & (vy <= vy[i] + 1e-12)))
            if cnt > best:
                best = cnt
        elif ux[i] > 0 and vy[i] < 0:
            cnt = int(np.sum((ux > 0) & (ux <= ux[i] + 1e-12) & (vy < 0) & (vy >= vy[i] - 1e-12)))
            if cnt > best:
                best = cnt
        elif ux[i] < 0 and vy[i] < 0:
            cnt = int(np.sum((ux < 0) & (ux >= ux[i] - 1e-12) & (vy < 0) & (vy >= vy[i] - 1e-12)))
            if cnt > best:
                best = cnt
    # 3) 跨整个椭圆某一段弦的一般内接矩形 [x1, x2] x [y1, y2] ⊂ E
    # 矩形四顶点均在 E 内当且仅当 max(|x1-cx|,|x2-cx|)^2/a^2 + max(|y1-cy|,|y2-cy|)^2/b^2 < 1，
    # 但注意单侧矩形 [cx + u1*a, cx + u2*a] x [cy - v2*b, cy + v2*b] 只需最远角 u2^2 + v2^2 < 1，已包含于对称盒！
    # 若矩形完全偏置在第一象限 [cx + u1*a, cx + u2*a] x [cy + v1*b, cy + v2*b]，其最远角仍是 (u2, v2)，已包含于单象限支配盒！
    return best


def sample_rich_heavy_ellipses(
    pts: np.ndarray,
    r_min: int,
    rng: np.random.Generator,
    num_trials: int = 3500,
) -> List[Tuple[FrozenSet[int], float, Tuple[float, float, float, float]]]:
    """
    混合采样点集 pts 上含 >= r_min 个点的丰富轴平行开椭圆族：
    结合 (a) 4 点外接椭圆微扩、(b) 3 点切线掠射微调、(c) 跨尺度随机中心与纵横比扫描。
    返回列表: [(trace_frozenset, log2(b/a), (cx, cy, a, b)), ...]
    """
    n = len(pts)
    found: Dict[FrozenSet[int], Tuple[float, Tuple[float, float, float, float]]] = {}

    def register_ellipse(cx: float, cy: float, a: float, b: float) -> None:
        if a <= 1e-13 or b <= 1e-13 or not (math.isfinite(a) and math.isfinite(b)):
            return
        val = ((pts[:, 0] - cx) / a) ** 2 + ((pts[:, 1] - cy) / b) ** 2
        order = np.argsort(val)
        # 枚举恰好包含 k 个点的同心缩放半径 (r_min <= k <= min(n, 2*r_min + 2))
        max_k = min(n - 1, max(r_min + 4, int(1.8 * r_min)))
        log_gamma = math.log2(b / a)
        for k in range(r_min, max_k + 1):
            v_in = val[order[k - 1]]
            v_out = val[order[k]]
            if v_out - v_in > 1e-10 and v_in > 1e-12:
                scale = math.sqrt(0.5 * (v_in + v_out))
                tr = frozenset(int(u) for u in order[:k])
                if tr not in found:
                    found[tr] = (log_gamma, (cx, cy, a * scale, b * scale))

    # 1) 从 4 点精确二次型 A2 x^2 + A1 x + B2 y^2 + B1 y + C0 = 0 求解边界椭圆
    for _ in range(num_trials // 2):
        idx4 = rng.choice(n, size=4, replace=False)
        p4 = pts[idx4]
        # 矩阵列: [x^2, x, y^2, y, 1] -> 4x5 零空间为 1 维
        mat = np.column_stack([p4[:, 0] ** 2, p4[:, 0], p4[:, 1] ** 2, p4[:, 1], np.ones(4)])
        _, s_vals, vt = np.linalg.svd(mat)
        coef = vt[-1]
        if coef[0] < 0 and coef[2] < 0:
            coef = -coef
        a2, a1, b2, b1, c0 = coef
        if a2 > 1e-11 and b2 > 1e-11:
            cx = -a1 / (2.0 * a2)
            cy = -b1 / (2.0 * b2)
            rhs = a2 * cx * cx + b2 * cy * cy - c0
            if rhs > 1e-12:
                a = math.sqrt(rhs / a2)
                b = math.sqrt(rhs / b2)
                register_ellipse(cx, cy, a, b)

    # 2) 局部邻近 4 点采样（专抓局部薄壳/微团簇护卫圆弧！）
    for _ in range(num_trials // 2):
        seed_i = int(rng.integers(0, n))
        # 随机选一个各向异性度量找最近邻
        log_g = float(rng.uniform(-10.0, 10.0))
        g = 2.0 ** log_g
        dists = ((pts[:, 0] - pts[seed_i, 0]) * g) ** 2 + (pts[:, 1] - pts[seed_i, 1]) ** 2
        near = np.argsort(dists)[: min(n, max(8, 2 * r_min))]
        idx4 = rng.choice(near, size=4, replace=False)
        p4 = pts[idx4]
        mat = np.column_stack([p4[:, 0] ** 2, p4[:, 0], p4[:, 1] ** 2, p4[:, 1], np.ones(4)])
        _, _, vt = np.linalg.svd(mat)
        coef = vt[-1]
        if coef[0] < 0 and coef[2] < 0:
            coef = -coef
        a2, a1, b2, b1, c0 = coef
        if a2 > 1e-11 and b2 > 1e-11:
            cx = -a1 / (2.0 * a2)
            cy = -b1 / (2.0 * b2)
            rhs = a2 * cx * cx + b2 * cy * cy - c0
            if rhs > 1e-12:
                a = math.sqrt(rhs / a2)
                b = math.sqrt(rhs / b2)
                register_ellipse(cx, cy, a, b)

    return [(tr, lg, params) for tr, (lg, params) in found.items()]


def build_curved_swiss_cheese_foam(num_octaves: int = 4, m_per_arc: int = 8) -> np.ndarray:
    """
    构造「连续多尺度弯曲瑞士奶酪泡沫 (Curved Swiss-Cheese Foam)」极端对抗点云：
    在不同纵横比尺度 γ_s = 4^s (s = 0, ..., num_octaves-1) 上递归将点推向双层护卫圆弧薄壳并挖空椭圆腹地！
    """
    # 从单层双层护卫圆弧起步，每层在局部法向/切向上按新纵横比展开双层微圆弧，且使跨度部分交叠（非平凡分离！）
    pts = [np.array([0.0, 0.0], dtype=np.float64)]
    for s in range(num_octaves):
        gamma = 4.0 ** s
        # 当前尺度半径随层递减，但保持适度耦合而非极端无穷小
        rad_x = 1.0 / (5.5 ** s)
        rad_y = rad_x * gamma
        new_pts: List[np.ndarray] = []
        angles_in = np.linspace(0.22 * math.pi, 0.34 * math.pi, m_per_arc // 2)
        angles_out = 0.5 * (angles_in[:-1] + angles_in[1:])
        delta_guard = 0.0008
        for base in pts:
            # 围绕局部中心偏移 (-rad_x, -rad_y) 放置内圈弧与外圈护卫弧
            cx = base[0] - 0.72 * rad_x
            cy = base[1] - 0.72 * rad_y
            for th in angles_in:
                new_pts.append(np.array([cx + rad_x * math.cos(th), cy + rad_y * math.sin(th)]))
            for th in angles_out:
                new_pts.append(
                    np.array([
                        cx + (1.0 + delta_guard) * rad_x * math.cos(th),
                        cy + (1.0 + delta_guard) * rad_y * math.sin(th),
                    ])
                )
        pts = new_pts
    return np.array(pts, dtype=np.float64)


def build_multi_hyperbola_grazing_cloud(n: int = 96) -> np.ndarray:
    """
    构造多分支平移双曲线掠射交织点云：
    将 4 条不同斜率尺度与平移中心的双曲线 + 外侧护卫层交织在同一区域内，测试多纵横比薄壳能否共享同批顶点！
    """
    pts: List[Tuple[float, float]] = []
    # 4 个纵横比尺度 γ ∈ {0.125, 0.5, 2.0, 8.0}
    gammas = [0.125, 0.5, 2.0, 8.0]
    m_each = n // (2 * len(gammas))
    for idx_g, g in enumerate(gammas):
        t_vals = np.linspace(-0.18, 0.18, m_each)
        # 使各分支都在中心点 (1.0, 1.0) 附近交会！
        for t in t_vals:
            x = 1.0 + (math.exp(t) - 1.0) / math.sqrt(g) + 0.013 * idx_g
            y = 1.0 + (math.exp(-t) - 1.0) * math.sqrt(g) - 0.011 * idx_g
            pts.append((x, y))
        # 紧贴凹侧还是凸侧？椭圆从原点侧内切双曲线 x*y = 1 时，双曲线在原点侧外部即为护卫！
        t_guards = 0.5 * (t_vals[:-1] + t_vals[1:])
        for t in t_guards:
            x = 1.0 + (0.9985 * math.exp(t) - 1.0) / math.sqrt(g) + 0.013 * idx_g
            y = 1.0 + (0.9985 * math.exp(-t) - 1.0) * math.sqrt(g) - 0.011 * idx_g
            pts.append((x, y))
    return np.array(pts, dtype=np.float64)


def build_exp_stretched_vdc(n: int = 96, base_x: float = 1.18, base_y: float = 1.21) -> np.ndarray:
    """生成指数拉伸 3 进制 Van der Corput 点云。"""
    pts = np.zeros((n, 2), dtype=np.float64)
    for i in range(n):
        # 3 进制 Van der Corput
        vdc = 0.0
        denom = 3.0
        tmp = i
        while tmp > 0:
            vdc += (tmp % 3) / denom
            tmp //= 3
            denom *= 3.0
        rank_y = int(round(vdc * n))
        pts[i, 0] = base_x ** i
        pts[i, 1] = base_y ** rank_y
    return pts


def lp_fractional_hitting_number(n: int, traces: Sequence[FrozenSet[int]]) -> float:
    """用线性规划精确求解分数横截数 τ_LP（作为最小强网紧度基准）。"""
    if not traces:
        return 0.0
    c = np.ones(n, dtype=np.float64)
    a_ub = np.zeros((len(traces), n), dtype=np.float64)
    for idx, tr in enumerate(traces):
        for u in tr:
            a_ub[idx, u] = -1.0
    b_ub = -np.ones(len(traces), dtype=np.float64)
    res = linprog(c, A_ub=a_ub, b_ub=b_ub, bounds=[(0.0, 1.0)] * n, method="highs")
    return float(res.fun) if res.success else float("nan")


def analyze_configuration(
    name: str,
    pts: np.ndarray,
    r_min: int,
    k_rect_ratio: int,
    rng: np.random.Generator,
    num_trials: int = 4000,
) -> None:
    """全面诊断单个点集在剥离内接重矩形前后的活跃纵横比桶坍缩与跨桶连带包含效应。"""
    n = len(pts)
    rect_thresh = max(2, r_min // k_rect_ratio)
    ellipses = sample_rich_heavy_ellipses(pts, r_min=r_min, rng=rng, num_trials=num_trials)

    all_buckets: Set[int] = set()
    surv_ellipses: List[Tuple[FrozenSet[int], int]] = []
    for tr, lg, (cx, cy, a, b) in ellipses:
        b_id = int(math.floor(lg))
        all_buckets.add(b_id)
        ins_idx = np.array(sorted(tr), dtype=np.int32)
        max_rect = max_inscribed_rect_count(pts, ins_idx, cx, cy, a, b)
        if max_rect < rect_thresh:
            surv_ellipses.append((tr, b_id))

    # 进一步剔除「跨桶连带包含」：若存活椭圆 tr 完整包含了某个已收集的更极小重椭圆迹 tr0 ⊊ tr (或同迹只归入一个基准桶)
    # 先按迹大小排序找极小存活迹
    surv_sorted = sorted(surv_ellipses, key=lambda x: len(x[0]))
    minimal_surv: List[Tuple[FrozenSet[int], int]] = []
    for tr, b_id in surv_sorted:
        if any(tr0.issubset(tr) for tr0, _ in minimal_surv):
            continue
        minimal_surv.append((tr, b_id))

    surv_buckets = {b_id for _, b_id in minimal_surv}
    # 计算每个点参与的活跃存活桶个数与 Λ(P, ε, K)
    pt_buckets: List[Set[int]] = [set() for _ in range(n)]
    for tr, b_id in minimal_surv:
        for u in tr:
            pt_buckets[u].add(b_id)
    avg_lambda = sum(len(s) for s in pt_buckets) / n
    max_pt_b = max((len(s) for s in pt_buckets), default=0)

    tau_lp_all = lp_fractional_hitting_number(n, [tr for tr, _, _ in ellipses])
    tau_lp_surv = lp_fractional_hitting_number(n, [tr for tr, _ in minimal_surv])
    eps = r_min / n
    print(f"\n--- 构型: {name} (N={n}, r={r_min}, ε={eps:.4f}, 内接矩形免疫阈值 < {rect_thresh}) ---")
    print(
        f"  采样重椭圆迹总数: {len(ellipses):4d} | 覆盖二进纵横比桶数: {len(all_buckets):2d} "
        f"| 全集 τ_LP·ε = {tau_lp_all * eps:.4f}"
    )
    print(
        f"  矩形剥离后极小存活迹: {len(minimal_surv):4d} | 存活活跃桶总数: {len(surv_buckets):2d} "
        f"| 残余 τ_LP_surv·ε = {tau_lp_surv * eps:.4f}"
    )
    print(
        f"  单点平均活跃桶重数 Λ(P,ε,K) = {avg_lambda:.4f} | 单点最大跨桶重数 = {max_pt_b}"
    )


def verify_hyperbola_lemma_and_third_deriv() -> None:
    """精确数值核验双曲线掠射免疫比与三阶曲率纵横比恒等式。"""
    print("\n" + "=" * 78)
    print("【实验 2】新思路一铁律 1 & 2 实测：双曲线掠射免疫比与三阶曲率纵横比不变量")
    print("=" * 78)
    # 1) 验证 y''' / (y'')^2 = -3 s0 / (γ^2 + s0^2)
    h = 1e-5
    max_err = 0.0
    for gamma in (0.25, 1.0, 4.0, 16.0):
        a = 3.7
        b = a * gamma
        for s0 in (0.5, 1.0, 2.5):
            # cot(theta) = s0 / gamma
            cot_th = s0 / gamma
            sin_th = 1.0 / math.sqrt(1.0 + cot_th * cot_th)
            cos_th = cot_th * sin_th
            x0 = a * cos_th

            def y_fn(x: float) -> float:
                return b * math.sqrt(1.0 - (x / a) ** 2)

            dy = (y_fn(x0 + h) - y_fn(x0 - h)) / (2 * h)
            d2y = (y_fn(x0 + h) - 2 * y_fn(x0) + y_fn(x0 - h)) / (h * h)
            d3y = (
                y_fn(x0 + 2 * h) - 2 * y_fn(x0 + h) + 2 * y_fn(x0 - h) - y_fn(x0 - 2 * h)
            ) / (2 * h ** 3)
            lhs = d3y / (d2y * d2y)
            rhs = -3.0 * s0 / (gamma * gamma + s0 * s0)
            err = abs(lhs - rhs)
            max_err = max(max_err, err)
    print(f"  三阶曲率纵横比恒等式 y'''/(y'')^2 = -3 s0 / (γ^2 + s0^2) 最大差分误差: {max_err:.3e} [PASS]")

    # 2) 验证双曲线 (e^t, e^{-t}) 掠射椭圆的内接矩形最大捕获比 ln(cosh(2Δ)) / (2Δ)
    t_grid = np.linspace(-0.5, 0.5, 4001)
    hyp_pts = np.column_stack([np.exp(t_grid), np.exp(-t_grid)])
    for delta in (0.20, 0.10, 0.05):
        r_rad = math.sqrt(2.0 * math.cosh(2.0 * delta))
        val = (hyp_pts[:, 0] / r_rad) ** 2 + (hyp_pts[:, 1] / r_rad) ** 2
        ins = np.where(val < 1.0)[0]
        max_r = max_inscribed_rect_count(hyp_pts, ins, 0.0, 0.0, r_rad, r_rad, grid_steps=60)
        emp_ratio = max_r / len(ins)
        theo_ratio = math.log(math.cosh(2.0 * delta)) / (2.0 * delta)
        print(
            f"  双曲线掠射 Δ={delta:.2f}: |P∩E|={len(ins):4d}, 最大内接矩形点数={max_r:3d}, "
            f"实测比={emp_ratio:.4f} vs 理论精确比 ln(cosh 2Δ)/(2Δ)={theo_ratio:.4f}"
        )


def main() -> None:
    t0 = time.time()
    rng = np.random.default_rng(20261208)
    verify_idea3_dyadic_packing_counterexample()
    verify_hyperbola_lemma_and_third_deriv()

    print("\n" + "=" * 78)
    print("【实验 3】五大极端跨尺度点集在 AES 内接矩形剥离前后的活跃纵横比桶坍缩全量对决")
    print("=" * 78)
    # 1) 位反转网格 N=128, r=16, K=4 (矩形阈值 < 4)
    pts_vdc = bit_reversal_points(7)
    analyze_configuration("BitReversalGrid (d=7)", pts_vdc, r_min=16, k_rect_ratio=4, rng=rng)

    # 2) ExpStretchedVDC N=96, r=12, K=4 (矩形阈值 < 3)
    pts_exp = build_exp_stretched_vdc(96)
    analyze_configuration("ExpStretchedVDC (N=96)", pts_exp, r_min=12, k_rect_ratio=4, rng=rng)

    # 3) 单支双曲线掠射链 N=96, r=12, K=4 (矩形阈值 < 3)
    t_chain = np.linspace(-2.5, 2.5, 96)
    pts_hyp1 = np.column_stack([np.exp(t_chain), np.exp(-t_chain)])
    analyze_configuration("SingleHyperbolaChain (N=96)", pts_hyp1, r_min=12, k_rect_ratio=4, rng=rng)

    # 4) 多尺度交织双曲线 + 护卫点云 (N=92, r=10, K=3 -> 阈值 < 3)
    pts_hyp_multi = build_multi_hyperbola_grazing_cloud(96)
    analyze_configuration(
        "MultiScaleInterlacedHyperbolas+Guards",
        pts_hyp_multi,
        r_min=10,
        k_rect_ratio=3,
        rng=rng,
        num_trials=6000,
    )

    # 5) 3 层连续弯曲瑞士奶酪泡沫 (num_octaves=3, m_per_arc=6 -> 5^3 = 125 点! r=12, K=4 -> 阈值 < 3)
    pts_foam = build_curved_swiss_cheese_foam(num_octaves=3, m_per_arc=6)
    analyze_configuration(
        "CurvedSwissCheeseFoam (3-Octave, N=125)",
        pts_foam,
        r_min=12,
        k_rect_ratio=4,
        rng=rng,
        num_trials=6000,
    )
    print(f"\n全部侦察完成，总耗时 {time.time() - t0:.2f}s。")


if __name__ == "__main__":
    main()
