# -*- coding: utf-8 -*-
"""
大尺度精确对数空间与多尺度触手点集上的 AES 内接矩形剥离存活打包侦察脚本
目标：检验当尺度跨度 L >> r * ln(2) 且 r 较大（使得单条指数触手每层仅含 1 个点、从而逃过 AES 内接矩形剥离）时，
存活族 P_surv 的 (r, delta_0 * r)-打包过载比 B_surv(eps) 是否仍保持 O(1) 或随 1/eps 增长。
"""

from sampled_traces import SampledTraces, survives_sampled_rectangle
import math
import time
import numpy as np


def bit_reversal_permutation(n: int) -> np.ndarray:
    """生成长度为 n (2 的幂) 的位反转排列，取值于 (0, 1)"""
    bits = int(round(math.log2(n)))
    arr = np.zeros(n, dtype=np.float64)
    for i in range(n):
        rev = 0
        val = i
        for _ in range(bits):
            rev = (rev << 1) | (val & 1)
            val >>= 1
        arr[i] = (rev + 0.5) / n
    return arr


def solve_ab_from_two_log_points(u1: float, v1: float, u2: float, v2: float):
    """
    在精确对数坐标 (u, v) = (ln X, ln Y) 下，给定满足 u1 < u2 且 v1 > v2 的两点，
    求解唯一穿过这两点的直角三角形斜边参数 (alpha, beta) = (ln a, ln b)，
    满足 exp(u1 - alpha) + exp(v1 - beta) = 1 且 exp(u2 - alpha) + exp(v2 - beta) = 1。
    推导：
      令 A = exp(-alpha), B = exp(-beta)，则：
      A * exp(u1) + B * exp(v1) = 1
      A * exp(u2) + B * exp(v2) = 1
      相减得 A * (exp(u2) - exp(u1)) = B * (exp(v1) - exp(v2))
      为避免大跨度 L 下的上下溢，全程使用对数差 log1mexp 计算！
    """
    if not (u1 < u2 and v1 > v2):
        return None
    # ln(exp(u2) - exp(u1)) = u2 + ln(1 - exp(u1 - u2))
    du = u1 - u2  # < 0
    dv = v2 - v1  # < 0
    if du > -1e-15 or dv > -1e-15:
        return None
    log_diff_u = u2 + math.log(-math.expm1(du))
    log_diff_v = v1 + math.log(-math.expm1(dv))
    # ln(A / B) = beta - alpha = log_diff_v - log_diff_u
    # 又 1 = exp(u1 - alpha) + exp(v1 - beta)
    # 令 alpha = log_diff_u - log_diff_v + beta? 不，beta - alpha = log_diff_v - log_diff_u
    # 所以 v1 - beta = v1 - alpha - (log_diff_v - log_diff_u)
    # 1 = exp(-alpha) * [ exp(u1) + exp(v1 - log_diff_v + log_diff_u) ]
    # 因此 alpha = logaddexp(u1, v1 - log_diff_v + log_diff_u)
    shift = log_diff_v - log_diff_u
    alpha = np.logaddexp(u1, v1 - shift)
    beta = alpha + shift
    return float(alpha), float(beta)


def analyze_log_point_cloud(name: str, u: np.ndarray, v: np.ndarray, r: int, delta0: float, delta1: float, max_cands: int = 40000):
    """
    在精确对数坐标下枚举候选三角形 (alpha, beta) + K_0，
    统计：
      1) 原始 r-重三角形的贪心 (r, t0)-打包大小 m_raw 与 B_raw = (r / n) * m_raw；
      2) 剥离掉含有 >= t1 个点的内接 AES 矩形的三角形后，存活族的贪心打包大小 m_surv 与 B_surv！
    利用坐标交定理 (Coordinate-Meet Theorem)：
      子集 S 落在某个内接 AES 矩形中 <==> S 在偏序 (u, v) 下的某个反链滑窗 / 区间满足...
      更直接精确计算：对 V 内的点按 u 严格递增排序 u_(1) < u_(2) < ... < u_(k)，
      内接矩形 R_{x_0}(V) 对应选择左边界 u_0 >= u_(i) - eps，即左边界取在某个点 u_(i) 左侧一点点：
      此时 x_0 = exp(u_0)，底边界对数为 beta + ln(1 - exp(u_0 - alpha))。
      为覆盖尽可能多的点，只需枚举 x_0 紧贴每个内部点 u_(i) 左侧（u_0 = u_(i) - 1e-9），
      对应底边界阈值 v_thresh(i) = beta + ln(1 - exp(u_(i) - alpha))（注意 u_(i) < alpha），
      统计满足 idx >= i 且 v_(idx) >= v_thresh(i)（严格大于极限即为 >= 紧贴左侧阈值，因单调连续，
      精确充要条件是：子集最小 u 为 u_(i) 且最小 v 为 v_(j) 时 exp(u_(i)-alpha) + exp(v_(j)-beta) > 1！）。
    """
    n = len(u)
    t0 = max(2, int(math.ceil(delta0 * r)))
    t1 = max(2, int(math.ceil(delta1 * r)))

    # 先按 u 递增排序所有点，便于极速计算最大内接 AES 矩形权重！
    order = np.argsort(u)
    u = u[order]
    v = v[order]

    # 生成候选 (alpha, beta)：通过点对斜边微扰 + 顶右角微扰
    cands = []
    # 1) 顶右角点对 (u_i + eps, v_j + eps)
    rng = np.random.default_rng(42)
    idx_pairs = []
    for i in range(n):
        for j in range(i + 1, n):
            if v[i] > v[j]:
                idx_pairs.append((i, j))
    if len(idx_pairs) > max_cands // 2:
        chosen = rng.choice(len(idx_pairs), size=max_cands // 2, replace=False)
        sampled_pairs = [idx_pairs[k] for k in chosen]
    else:
        sampled_pairs = idx_pairs

    for i, j in sampled_pairs:
        res = solve_ab_from_two_log_points(u[i], v[i], u[j], v[j])
        if res is not None:
            a0, b0 = res
            # 向右上微移一点使两点均进入开三角形内部
            cands.append((a0 + 1e-6, b0 + 1e-6))
            cands.append((a0 + 0.05, b0 + 0.05))

    # 2) 直接以某两个点的 (u_j + eps, v_i + eps) 作为右上角 (alpha, beta)（捕获接近直角的浅三角）
    all_ij = [(i, j) for i in range(n) for j in range(n) if u[i] <= u[j] and v[j] <= v[i]]
    if len(all_ij) > max_cands // 2:
        chosen2 = rng.choice(len(all_ij), size=max_cands // 2, replace=False)
        sampled_ij = [all_ij[k] for k in chosen2]
    else:
        sampled_ij = all_ij
    for i, j in sampled_ij:
        cands.append((u[j] + 1e-5, v[i] + 1e-5))

    # 对采样实现逐个判定；同迹只在已有存活见证后跳过
    samples = SampledTraces()

    for alpha, beta in cands:
        # 点在三角形内 <==> u < alpha, v < beta, 且 logaddexp(u - alpha, v - beta) > 0
        du = u - alpha
        dv = v - beta
        mask = (du < -1e-11) & (dv < -1e-11)
        if np.count_nonzero(mask) < r:
            continue
        idx = np.nonzero(mask)[0]
        scores = np.logaddexp(du[idx], dv[idx])
        inside = idx[scores > 1e-11]
        k = len(inside)
        if k < r:
            continue
        # 只保留权重在 [r, 3*r] 附近的紧致重迹或全部重迹（同时记录精确位掩码/集合）
        key = inside.tobytes()
        if not samples.needs_realization(key, inside):
            continue
        samples.record(key, survives_sampled_rectangle(du[inside], dv[inside], t1))

    heavy_raw, heavy_surv = samples.trace_lists()

    # 按集合大小从小到大排序，优先装入紧致的 r-重迹以最大化贪心打包数！
    heavy_raw.sort(key=len)
    heavy_surv.sort(key=len)

    def greedy_pack(traces_list):
        packed = []
        # 用布尔数组加速交集计算
        packed_masks = []
        for tr in traces_list:
            ok = True
            for pm in packed_masks:
                if int(np.count_nonzero(pm[tr])) >= t0:
                    ok = False
                    break
            if ok:
                m_arr = np.zeros(n, dtype=bool)
                m_arr[tr] = True
                packed_masks.append(m_arr)
                packed.append(tr)
        return len(packed)

    m_raw = greedy_pack(heavy_raw)
    m_surv = greedy_pack(heavy_surv)
    eps = r / n
    b_raw = eps * m_raw
    b_surv = eps * m_surv

    print(
        f"[{name}] n={n}, r={r} (1/eps={n/r:.1f}), t0={t0}, t1={t1} | "
        f"重迹={len(heavy_raw)} -> 存活={len(heavy_surv)} ({(100.0*len(heavy_surv)/max(1,len(heavy_raw))):.1f}%) | "
        f"m_raw={m_raw} (B_raw={b_raw:.3f}) -> m_surv={m_surv} (B_surv={b_surv:.3f})"
    )
    return b_raw, b_surv, len(heavy_raw), len(heavy_surv)


def main():
    t_start = time.time()
    print("=== 启动大尺度精确对数空间与多尺度触手 AES 剥离存活打包侦察 ===")

    # 族 1：超大跨度 L = 2 * r * ln(2) 的对数空间 Bit-Reversal 网格
    print("\n--- 测试族 1：超大跨度 L = 1.5 * r * ln(2) 对数空间 BitRev 网格 ---")
    for n in [128, 256, 512, 1024]:
        r = 16
        L = 1.5 * r * math.log(2.0)  # 约 24 层二进尺度！
        br = bit_reversal_permutation(n)
        idx = np.arange(n, dtype=np.float64) + 0.5
        u = -L * (idx / n)
        v = -L * br
        analyze_log_point_cloud(f"LogBitRev_L{L:.1f}", u, v, r=r, delta0=0.25, delta1=0.25)

    # 族 2：专门针对 K_0 凹边界设计的反链带 + 位反转扰动（在原坐标 X + Y ≈ 1 的对数空间映射）
    # 注意在对数空间中，X + Y = 1 是一条光滑凹曲线 exp(u) + exp(v) = 1；我们在该曲线附近加不同厚度的多尺度位反转层！
    print("\n--- 测试族 2：多尺度凹边界带 exp(u) + exp(v) ≈ 1 + 位反转厚度层 ---")
    for n in [128, 256, 512, 1024]:
        r = 16
        br = bit_reversal_permutation(n)
        # 让 x 在 [2^-20, 1 - 2^-20] 跨 40 个二进尺度分布！
        t_param = -18.0 + 36.0 * ((np.arange(n) + 0.5) / n)
        # sigmoid 映射到 (0, 1)，在两端均拥有 26 个二进尺度的指数触手！
        x_prob = 1.0 / (1.0 + np.exp(-t_param))
        # 加入位反转径向缩放 rho in [0.7, 1.3]
        rho = np.exp(0.4 * (br - 0.5))
        u = np.log(rho) - np.log1p(np.exp(-t_param))
        v = np.log(rho) - t_param - np.log1p(np.exp(-t_param))
        analyze_log_point_cloud("MultiScale_SigmoidBand", u, v, r=r, delta0=0.25, delta1=0.25)

    # 族 3：对角剪切对数空间 Bit-Reversal (u + v 反链主轴 + u - v 多尺度展开)
    print("\n--- 测试族 3：对角剪切对数空间 BitRev (反链主轴 + 多尺度跨度) ---")
    for width in [0.5, 2.0, 8.0]:
        for n in [128, 256, 512, 1024]:
            r = 16
            br = bit_reversal_permutation(n)
            s = 30.0 * ((np.arange(n) + 0.5) / n - 0.5)  # 反链方向大跨度 30
            w = width * (br - 0.5)  # 链方向受控厚度，专门压制内接矩形点数 < t1！
            u = s + w
            v = -s + w
            analyze_log_point_cloud(f"ShearedLogBitRev_w{width}", u, v, r=r, delta0=0.25, delta1=0.25)

    print(f"\n=== 侦察完成，总耗时 {time.time() - t_start:.2f} 秒 ===")


if __name__ == "__main__":
    main()
