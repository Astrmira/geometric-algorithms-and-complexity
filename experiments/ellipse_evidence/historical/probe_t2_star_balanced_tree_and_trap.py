# -*- coding: utf-8 -*-
"""
针对 T_2^* (Column-0 指数尖角) 的终极闭环探针：
1) 直接构造刚刚推演出的最强理论候选对手：「底池 P_pool + 多尺度超拉伸上簇 C_1..C_M」，
   检验在 AES 剥离 (ω_rect < t1) 与 (r', t0)-打包下，打包规模 m0 能否突破 O(n0 / r') 或 n0；
2) 在平衡中位数二分树 T_X (深度 ceil(log2 n0)) 上解剖每颗存活尖角 T_j 在各祖先左板条 P_{u_l, L} 上的点数分布，
   以及被前驱分割线内接矩形 R_{ξ_{u_{l-1}}}(T_j) 捕获后的残余跨层活跃板条数！
"""

from __future__ import annotations

import math
import numpy as np


def max_inscribed_rect_column0(xs: np.ndarray, ys: np.ndarray, a: float, s: float, idx_in: np.ndarray) -> int:
    """
    由定理 36.6 一维区间刺穿双射精确计算 Column-0 尖角 T(a, b=a*s) 的最大内接矩形点数 ω_rect：
    每个点 p_i ∈ idx_in 对应一维开区间 (a - y_i / s, x_i)。
    """
    if len(idx_in) == 0:
        return 0
    lefts = a - ys[idx_in] / s
    rights = xs[idx_in]
    events = []
    for lv, rv in zip(lefts, rights):
        if rv > lv + 1e-14:
            events.append((float(lv), 1))
            events.append((float(rv), -1))
    events.sort(key=lambda it: (it[0], it[1]))
    cur = 0
    best = 0
    for _, d in events:
        cur += d
        if cur > best:
            best = cur
    return best


def test_pool_plus_multiscale_clusters() -> None:
    """直接测试底池 P_pool + 多尺度跨百八度拉伸簇构型上的 AES 存活重尖角打包数。"""
    print("=== [测试 1] 底池 P_pool + 跨尺度超拉伸上簇 C_1..C_M 对抗实验 ===")
    rng = np.random.default_rng(20261209)
    for n0 in (64, 128, 256):
        r_req = 8
        t1_cap = 2   # 允许内接矩形至多 2 个点 (即 < 3)
        t0_ov = 2    # 两两交集 <= 2

        # 一半点放入底池 log2(y) ∈ [-200, -150]，一半点分成 M 个跨尺度拉伸簇
        n_pool = n0 // 2
        n_up = n0 - n_pool
        xs_pool = 1.5 + 0.4 * ((np.arange(n_pool) + 0.5) / n_pool)
        # 位反转打乱 y 以尽量规避矩形
        bits = int(round(math.log2(n_pool)))
        br = np.array([int(bin(i)[2:].zfill(bits)[::-1], 2) / n_pool for i in range(n_pool)])
        log2_y_pool = -200.0 + 40.0 * br

        # 上部点跨 [-120, 0] 极度稀疏拉伸
        bits_u = int(round(math.log2(n_up)))
        br_u = np.array([int(bin(i)[2:].zfill(bits_u)[::-1], 2) / n_up for i in range(n_up)])
        xs_up = 1.05 + 0.85 * ((np.arange(n_up) + 0.5) / n_up)
        log2_y_up = -120.0 + 118.0 * br_u

        xs = np.concatenate([xs_pool, xs_up])
        log2_ys = np.concatenate([log2_y_pool, log2_y_up])
        # 用对数空间精确测试 Column-0 尖角避免 2^{-200} 浮点下溢：
        # x < a,  log2(y) <= log2(a*s) - 2,  log2(y) > log2(s) + log2(a - x)！
        cands = []
        for i in range(n0):
            for j in range(i + 1, n0):
                # 过两点 (x_i, y_i), (x_j, y_j) 确定斜边: y_i / (a - x_i) = y_j / (a - x_j) = s
                if abs(xs[i] - xs[j]) < 1e-12 or abs(log2_ys[i] - log2_ys[j]) < 1e-9:
                    continue
                if (xs[j] - xs[i]) * (log2_ys[j] - log2_ys[i]) >= 0:
                    continue
                # 设 x_i < x_j 且 log2_y_i > log2_y_j:
                i_lo, i_hi = (i, j) if xs[i] < xs[j] else (j, i)
                d_log = log2_ys[i_hi] - log2_ys[i_lo]  # < 0
                if d_log < -50:
                    a0 = float(xs[i_hi]) + float(xs[i_hi] - xs[i_lo]) * (2.0 ** float(d_log))
                else:
                    ratio = 2.0 ** float(d_log)  # y_hi / y_lo < 1
                    a0 = float(xs[i_hi] - ratio * xs[i_lo]) / (1.0 - ratio)
                if a0 <= float(xs[i_hi]) or a0 > 2.5:
                    continue
                log2_s0 = float(log2_ys[i_lo]) - math.log2(a0 - float(xs[i_lo]))
                for da in (1e-7, 1e-4, 2e-3):
                    for ds in (-0.02, 0.02):
                        cands.append((a0 + da, log2_s0 + ds))

        for _ in range(6000):
            i = int(rng.integers(0, n0))
            da = 10.0 ** float(rng.uniform(-8.0, -0.3))
            a0 = float(xs[i]) + da
            if a0 <= 2.5:
                log2_s0 = float(log2_ys[i]) - math.log2(da) + float(rng.uniform(-1.5, 0.5))
                cands.append((a0, log2_s0))

        surv_traces = set()
        raw_traces = set()
        for a_v, l2_s in cands:
            mask_x = xs < a_v - 1e-14
            if int(np.count_nonzero(mask_x)) < r_req:
                continue
            idx_x = np.flatnonzero(mask_x)
            l2_top = math.log2(a_v) + l2_s - 2.0
            l2_req = l2_s + np.log2(a_v - xs[idx_x])
            ok = (log2_ys[idx_x] <= l2_top) & (log2_ys[idx_x] > l2_req + 1e-11)
            ins = idx_x[ok]
            if r_req <= len(ins) <= 2 * r_req:
                fz = frozenset(int(u) for u in ins)
                raw_traces.add(fz)
                # 对数形式精确算一维区间最大团: x0 ∈ (a - y_i/s, x_i) <=> log2(a - x_i) < log2(a - x0) < log2(y_i) - l2_s
                r_intv = log2_ys[ins] - l2_s
                l_intv = np.log2(a_v - xs[ins])
                ev = []
                for lv, rv in zip(l_intv, r_intv):
                    if rv > lv + 1e-11:
                        ev.append((float(lv), 1))
                        ev.append((float(rv), -1))
                ev.sort(key=lambda it: (it[0], it[1]))
                cur, w_best = 0, 0
                for _, d in ev:
                    cur += d
                    if cur > w_best:
                        w_best = cur
                if w_best <= t1_cap:
                    surv_traces.add(fz)

        # 求极大 (r_req, t0_ov)-打包
        packed = []
        for tr in sorted(surv_traces, key=len):
            if all(len(tr & p0) <= t0_ov for p0 in packed):
                packed.append(tr)
        print(
            f"  n0={n0:3d} (r={r_req}): raw重迹={len(raw_traces):5d} | AES存活迹={len(surv_traces):4d} | "
            f"极大打包 m0={len(packed):3d} (过载比 m0*r/n0 = {len(packed)*r_req/n0:.3f})"
        )


def analyze_balanced_tx_slab_activity() -> None:
    """在多种真实产生大量 AES 存活重尖角的点集上，测试平衡二分树 T_X 的跨层非 AES 活跃板条数！"""
    print("\n=== [测试 2] 平衡中位数二分树 T_X 上存活尖角的跨层非 AES 活跃层数分布 ===")
    n0 = 256
    bits = 8
    br = np.array([int(bin(i)[2:].zfill(bits)[::-1], 2) / n0 for i in range(n0)])

    configs = [
        # 1) 对数位反转: X = exp(-12 * u), Y = exp(-12 * br) => 右偏聚拢毛毛虫!
        ("LogBitRev(L=12)", np.exp(-12.0 * ((np.arange(n0) + 0.5) / n0))[::-1], -17.3 * br[::-1]),
        # 2) S 型反链带: 专门制造大量 ω_rect <= 2 的东南阶梯重迹!
        (
            "AntichainBand",
            np.sort(1.0 + 0.9 * ((np.arange(n0) + 0.5) / n0)),
            -12.0 * ((np.arange(n0) + 0.5) / n0) + 0.8 * (br - 0.5),
        ),
        # 3) 右向几何毛毛虫: X_k = 2 - 2^{-k/16}, log2(Y_k) = -k/16 + 位反转扰动
        (
            "RightCaterpillar",
            np.array([2.0 - 2.0 ** (-k / 16.0) for k in range(1, n0 + 1)]),
            np.array([-k / 16.0 + 1.2 * (br[k - 1] - 0.5) for k in range(1, n0 + 1)]),
        ),
    ]

    for name, xs_raw, log2_ys_raw in configs:
        ord_x = np.argsort(xs_raw)
        xs = xs_raw[ord_x]
        log2_ys = log2_ys_raw[ord_x]

        def get_right_path_slabs(a_val: float):
            lo, hi = 0, n0
            prev_left_bound = -1.0
            slabs = []
            while hi - lo > 1:
                mid = (lo + hi) // 2
                cut_x = 0.5 * (xs[mid - 1] + xs[mid])
                if a_val > cut_x:
                    slabs.append((lo, mid, prev_left_bound, cut_x))
                    prev_left_bound = cut_x
                    lo = mid
                else:
                    hi = mid
            return slabs

        # 用两点斜边精确枚举真实重迹
        cands = []
        for i in range(0, n0, 2):
            for off in (4, 7, 10, 14, 19, 25, 33):
                j = i + off
                if j >= n0 or log2_ys[j] >= log2_ys[i] - 1e-6:
                    continue
                d_log = log2_ys[j] - log2_ys[i]
                ratio = 2.0 ** float(d_log) if d_log > -50 else 0.0
                a0 = float(xs[j] - ratio * xs[i]) / (1.0 - ratio) if ratio < 1.0 else -1.0
                if a0 > float(xs[j]):
                    l2_s0 = float(log2_ys[i]) - math.log2(a0 - float(xs[i]))
                    cands.append((a0 + 1e-6, l2_s0 - 0.02))
                    cands.append((a0 + 1e-4, l2_s0 + 0.02))

        max_active_slabs = 0
        max_nonaes_pts_total = 0
        max_raw_slabs = 0
        surv_cnt = 0
        for a_v, l2_s in cands:
            idx_x = np.flatnonzero(xs < a_v - 1e-13)
            if len(idx_x) < 10:
                continue
            l2_top = math.log2(max(1e-30, a_v)) + l2_s - 0.01  # 一般 T_2^* 顶墙 b = a * s
            l2_req = l2_s + np.log2(a_v - xs[idx_x])
            ins = idx_x[(log2_ys[idx_x] < l2_top) & (log2_ys[idx_x] > l2_req + 1e-11)]
            if not (10 <= len(ins) <= 24):
                continue
            r_intv = log2_ys[ins] - l2_s
            l_intv = np.log2(a_v - xs[ins])
            ev = []
            for lv, rv in zip(l_intv, r_intv):
                if rv > lv + 1e-11:
                    ev.append((float(lv), 1))
                    ev.append((float(rv), -1))
            ev.sort(key=lambda it: (it[0], it[1]))
            cur, wb = 0, 0
            for _, d in ev:
                cur += d
                wb = max(wb, cur)
            if wb > 2:
                continue
            surv_cnt += 1
            ins_set = set(int(u) for u in ins)
            slabs = get_right_path_slabs(a_v)
            act_s = 0
            raw_s = 0
            nonaes_tot = 0
            for lo, mid, prev_cut, _ in slabs:
                pts_here = [u for u in range(lo, mid) if u in ins_set]
                if not pts_here:
                    continue
                raw_s += 1
                if prev_cut <= 0.0:
                    rem = pts_here
                else:
                    l2_thresh = l2_s + math.log2(a_v - prev_cut)
                    rem = [u for u in pts_here if log2_ys[u] <= l2_thresh + 1e-11]
                if rem:
                    act_s += 1
                    nonaes_tot += len(rem)
            max_raw_slabs = max(max_raw_slabs, raw_s)
            max_active_slabs = max(max_active_slabs, act_s)
            max_nonaes_pts_total = max(max_nonaes_pts_total, nonaes_tot)

        print(
            f"  [{name:16s}] 存活重迹={surv_cnt:4d} | 最大跨越板条层数={max_raw_slabs}/8 | "
            f"前驱AES扣除后最大活跃板条层数={max_active_slabs}/8 | 最大非AES点数={max_nonaes_pts_total}"
        )


if __name__ == "__main__":
    test_pool_plus_multiscale_clusters()
    analyze_balanced_tx_slab_activity()
