# -*- coding: utf-8 -*-
"""
关键判别实验：测量 2-AES 免疫（即内部不含任何 2 点内接 AES 矩形，等价于任意两点坐标交 p ∧ q ∉ Δ）
的补直角三角形族 T_2^* 在 K_{2,2}-free 约束下的最大平均度数 I_surv(n, n) / n 随 n = 16 -> 512 的变化！
对比：
  1) 未剥离原始族 T_2^* 的 K_{2,2}-free 最大平均度数（已知以 Θ(log n / log log n) 增长）；
  2) 2-AES 免疫存活族 T_{2, surv}^* (t1 = 2) 与 3-AES 免疫存活族 (t1 = 3) 的 K_{2,2}-free 最大平均度数！
若 I_surv(n, n) / n 保持有界常数 O(1)，则揭示存活族满足线性 Zarankiewicz 界 I_surv(n, m) = O((t0 + t1)(n + m))！
"""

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
    """精确对数坐标下由两点求斜边参数 (alpha, beta)"""
    if not (u1 < u2 and v1 > v2):
        return None
    du = u1 - u2
    dv = v2 - v1
    if du > -1e-14 or dv > -1e-14:
        return None
    log_diff_u = u2 + math.log(-math.expm1(du))
    log_diff_v = v1 + math.log(-math.expm1(dv))
    shift = log_diff_v - log_diff_u
    alpha = float(np.logaddexp(u1, v1 - shift))
    beta = alpha + shift
    return alpha, beta


def max_k22_free_avg_deg(u: np.ndarray, v: np.ndarray, max_pairs: int = 60000):
    """
    在给定 n 点对数点云 (u, v) 上枚举候选三角形，按集合大小从大到小贪心构造
    含 <= n 个范围的 K_{2,2}-free 子族（任意两范围交集 <= 1），分别汇报：
      - 原始族 T_2^* 的 I(n, <=n) / n
      - t1 = 2 (无 2 点内接矩形) 存活族的 I_surv2(n, <=n) / n
      - t1 = 3 (无 3 点内接矩形) 存活族的 I_surv3(n, <=n) / n
    """
    n = len(u)
    order = np.argsort(u)
    u = u[order]
    v = v[order]

    rng = np.random.default_rng(12345)
    pairs = []
    for i in range(n):
        for j in range(i + 1, n):
            if v[i] > v[j]:
                pairs.append((i, j))

    if len(pairs) > max_pairs:
        sel = rng.choice(len(pairs), size=max_pairs, replace=False)
        use_pairs = [pairs[k] for k in sel]
    else:
        use_pairs = pairs

    cands = []
    for i, j in use_pairs:
        res = solve_ab_from_two_log_points(u[i], v[i], u[j], v[j])
        if res is not None:
            a0, b0 = res
            cands.append((a0 + 1e-6, b0 + 1e-6))
            cands.append((a0 + 0.02, b0 + 0.02))

    # 补充四角对齐候选
    for _ in range(min(n * 20, 15000)):
        i = int(rng.integers(0, n))
        j = int(rng.integers(0, n))
        cands.append((float(u[j]) + 1e-5, float(v[i]) + 1e-5))

    seen = set()
    raw_traces = []
    surv2_traces = []
    surv3_traces = []

    for alpha, beta in cands:
        du = u - alpha
        dv = v - beta
        mask = (du < -1e-11) & (dv < -1e-11)
        cnt_box = int(np.count_nonzero(mask))
        if cnt_box < 2:
            continue
        idx = np.nonzero(mask)[0]
        inside = idx[np.logaddexp(du[idx], dv[idx]) > 1e-11]
        k = len(inside)
        if k < 2:
            continue
        key = inside.tobytes()
        if key in seen:
            continue
        seen.add(key)
        raw_traces.append(inside)

        # 计算最大内接 AES 矩形大小 max_rect
        du_in = du[inside]
        dv_in = dv[inside]
        max_rect = 1
        for p_idx in range(k - 1):
            if k - p_idx <= max_rect:
                break
            v_req = math.log(-math.expm1(du_in[p_idx]))
            c = int(np.count_nonzero(dv_in[p_idx:] > v_req + 1e-11))
            if c > max_rect:
                max_rect = c
                if max_rect >= 3:
                    break
        if max_rect < 2:
            surv2_traces.append(inside)
        if max_rect < 3:
            surv3_traces.append(inside)

    def greedy_k22_free(traces):
        # 按大小降序贪心选取至多 n 个两两交集 <= 1 的范围，最大化总关联数
        traces_sorted = sorted(traces, key=len, reverse=True)
        used_pairs = set()
        chosen_cnt = 0
        total_inc = 0
        for tr in traces_sorted:
            if chosen_cnt >= n:
                break
            # 若某条范围过大 (> 30)，检查点对开销仍极小；K_{2,2}-free 等价于无公共点对！
            if len(tr) > 64:
                continue
            conflict = False
            tr_list = tr.tolist()
            for a_i in range(len(tr_list)):
                pa = tr_list[a_i]
                for b_i in range(a_i + 1, len(tr_list)):
                    if (pa, tr_list[b_i]) in used_pairs:
                        conflict = True
                        break
                if conflict:
                    break
            if not conflict:
                for a_i in range(len(tr_list)):
                    pa = tr_list[a_i]
                    for b_i in range(a_i + 1, len(tr_list)):
                        used_pairs.add((pa, tr_list[b_i]))
                chosen_cnt += 1
                total_inc += len(tr_list)
        return total_inc / n, chosen_cnt

    deg_raw, m_raw = greedy_k22_free(raw_traces)
    deg_s2, m_s2 = greedy_k22_free(surv2_traces)
    deg_s3, m_s3 = greedy_k22_free(surv3_traces)
    return deg_raw, deg_s2, deg_s3, len(raw_traces), len(surv2_traces), len(surv3_traces)


def main():
    t0 = time.time()
    print("=== 关键判别实验：AES 剥离前后 T_2^* 的 K_{2,2}-free 最大平均度数 I(n, n)/n 渐近对比 ===")

    print("\n--- 1. 对数空间经典位反转网格 L = ln(n) (未剥离时复现 Θ(log n / log log n) 爬升！) ---")
    for n in [16, 32, 64, 128, 256, 512]:
        L = math.log(n)
        br = bit_reversal_permutation(n)
        u = -L * ((np.arange(n) + 0.5) / n)
        v = -L * br
        dr, ds2, ds3, cr, cs2, cs3 = max_k22_free_avg_deg(u, v)
        print(
            f"  [LogBitRev L=ln(n)] n={n:3d} | 迹数 raw={cr:5d}, t1<2={cs2:4d}, t1<3={cs3:5d} | "
            f"K22平均度: raw={dr:.3f}  ||  surv(t1=2)={ds2:.3f}  |  surv(t1=3)={ds3:.3f}"
        )

    print("\n--- 2. Column-0 半对数位反转网格 X in [1, 2), Y = 2^{-log2(n) * BitRev} ---")
    for n in [16, 32, 64, 128, 256, 512]:
        D = math.log2(n)
        br = bit_reversal_permutation(n)
        u = np.log(1.0 + (np.arange(n) + 0.5) / n)
        v = -D * math.log(2.0) * br
        dr, ds2, ds3, cr, cs2, cs3 = max_k22_free_avg_deg(u, v)
        print(
            f"  [SemiLog_BitRev]   n={n:3d} | 迹数 raw={cr:5d}, t1<2={cs2:4d}, t1<3={cs3:5d} | "
            f"K22平均度: raw={dr:.3f}  ||  surv(t1=2)={ds2:.3f}  |  surv(t1=3)={ds3:.3f}"
        )

    print("\n--- 3. 多尺度凹边界带 exp(u) + exp(v) ≈ 1 + 位反转厚度 ---")
    for n in [16, 32, 64, 128, 256, 512]:
        br = bit_reversal_permutation(n)
        t_param = -12.0 + 24.0 * ((np.arange(n) + 0.5) / n)
        rho = np.exp(0.35 * (br - 0.5))
        u = np.log(rho) - np.log1p(np.exp(-t_param))
        v = np.log(rho) - t_param - np.log1p(np.exp(-t_param))
        dr, ds2, ds3, cr, cs2, cs3 = max_k22_free_avg_deg(u, v)
        print(
            f"  [SigmoidBand]      n={n:3d} | 迹数 raw={cr:5d}, t1<2={cs2:4d}, t1<3={cs3:5d} | "
            f"K22平均度: raw={dr:.3f}  ||  surv(t1=2)={ds2:.3f}  |  surv(t1=3)={ds3:.3f}"
        )

    print(f"\n=== 实验结束，总耗时 {time.time() - t0:.2f} 秒 ===")


if __name__ == "__main__":
    main()
