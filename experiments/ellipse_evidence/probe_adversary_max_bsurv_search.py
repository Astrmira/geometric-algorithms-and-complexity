# -*- coding: utf-8 -*-
"""
针对 T_2^* 存活族 P_surv 的半对数位反转 (Semi-Log BitRev)、多尺度级联 (Dyadic Cascade) 与
Pach-Tardos 启发式网格的极限打包过载比 B_surv(eps) 探测脚本。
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
    """在精确对数坐标 (u, v) = (ln X, ln Y) 下由两点求唯一穿过斜边的 (alpha, beta)"""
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


def evaluate_cloud(name: str, u: np.ndarray, v: np.ndarray, r: int, delta0: float = 0.25, delta1: float = 0.25, max_cands: int = 50000):
    """评估点云 (u, v) = (ln X, ln Y) 上的 B_raw 与 B_surv"""
    n = len(u)
    t0 = max(2, int(math.ceil(delta0 * r)))
    t1 = max(2, int(math.ceil(delta1 * r)))

    order = np.argsort(u)
    u = u[order]
    v = v[order]

    rng = np.random.default_rng(20261209)
    cands = []

    # 1) 斜边过两点 + 右移/上移微扰
    pairs = []
    for i in range(n):
        # 优先选取距离和尺度跨度丰富的点对
        for j in range(i + 1, n):
            if v[i] > v[j]:
                pairs.append((i, j))
    if len(pairs) > max_cands // 2:
        sel = rng.choice(len(pairs), size=max_cands // 2, replace=False)
        sampled_pairs = [pairs[k] for k in sel]
    else:
        sampled_pairs = pairs

    for i, j in sampled_pairs:
        res = solve_ab_from_two_log_points(u[i], v[i], u[j], v[j])
        if res is not None:
            a0, b0 = res
            cands.append((a0 + 1e-6, b0 + 1e-6))
            cands.append((a0 + 1e-3, b0 + 1e-3))

    # 2) 右壁紧贴某点 u_j + eps，顶壁紧贴某点 v_i + eps（专门捕获单列 Column-0 底触手三角形！）
    u_unique = np.unique(u)
    v_unique = np.unique(v)
    for _ in range(max_cands // 2):
        aj = float(rng.choice(u_unique)) + 1e-5
        bi = float(rng.choice(v_unique)) + 1e-5
        cands.append((aj, bi))

    samples = SampledTraces()

    for alpha, beta in cands:
        du = u - alpha
        dv = v - beta
        mask = (du < -1e-11) & (dv < -1e-11)
        if int(np.count_nonzero(mask)) < r:
            continue
        idx = np.nonzero(mask)[0]
        inside = idx[np.logaddexp(du[idx], dv[idx]) > 1e-11]
        k = len(inside)
        if k < r or k > 4 * r:
            # 超过 4*r 的巨型集合只会浪费重叠预算，同时我们也保留适度大小的重迹
            if k < r:
                continue
        key = inside.tobytes()
        if not samples.needs_realization(key, inside):
            continue
        samples.record(key, survives_sampled_rectangle(du[inside], dv[inside], t1))

    heavy_raw, heavy_surv = samples.trace_lists()

    heavy_raw.sort(key=len)
    heavy_surv.sort(key=len)

    def pack(traces):
        masks = []
        for tr in traces:
            ok = True
            for pm in masks:
                if int(np.count_nonzero(pm[tr])) >= t0:
                    ok = False
                    break
            if ok:
                arr = np.zeros(n, dtype=bool)
                arr[tr] = True
                masks.append(arr)
        return len(masks)

    m_raw = pack(heavy_raw)
    m_surv = pack(heavy_surv)
    eps = r / n
    print(
        f"[{name}] n={n}, r={r} (1/eps={n/r:.1f}), t0={t0}, t1={t1} | "
        f"重迹={len(heavy_raw)} -> 存活={len(heavy_surv)} | "
        f"B_raw={eps*m_raw:.3f} (m={m_raw}) -> B_surv={eps*m_surv:.3f} (m={m_surv})"
    )
    return eps * m_raw, eps * m_surv


def main():
    t0 = time.time()
    print("=== 启动 Column-0 半对数位反转与二进级联极限对抗测试 ===")

    # 1. 半对数位反转：X 线性均匀分布于 [1, 2)，Y = 2^{-D * BitRev} 跨 D 个二进层！
    print("\n--- 构型 A：Column-0 半对数位反转 X in [1, 2), Y = 2^{-D * BitRev} ---")
    for n in [128, 256, 512, 1024]:
        D = math.log2(n)
        br = bit_reversal_permutation(n)
        x = 1.0 + (np.arange(n) + 0.5) / n
        u = np.log(x)
        v = -D * math.log(2.0) * br
        evaluate_cloud("SemiLog_BitRev_D_logN", u, v, r=12)
        v_wide = -2.5 * D * math.log(2.0) * br
        evaluate_cloud("SemiLog_BitRev_D_2.5logN", u, v_wide, r=12)

    # 2. 二进级联层构型：第 s 层放 2^s 个点在 X in [1, 2)，Y = 2^{-s} (加上微小位反转抖动消除退化共线)
    print("\n--- 构型 B：二进密度级联层 M_s = 2^s, X in [1, 2), Y ≈ 2^{-s} ---")
    for D in [7, 8, 9, 10]:
        u_list = []
        v_list = []
        for s in range(1, D + 1):
            cnt = 1 << (s - 1)
            br_s = bit_reversal_permutation(cnt) if cnt >= 2 else np.array([0.5])
            xs = 1.0 + (np.arange(cnt) + 0.5) / cnt
            u_list.append(np.log(xs))
            v_list.append(-s * math.log(2.0) + 0.1 * (br_s - 0.5))
        u = np.concatenate(u_list)
        v = np.concatenate(v_list)
        evaluate_cloud(f"DyadicCascade_D{D}", u, v, r=12)

    # 3. 双向对称级联（同时铺设 X 触手与 Y 触手 + 多列平铺）
    print("\n--- 构型 C：多列耦合半对数位反转 (u in [-6, 0], v = -20 * BitRev) ---")
    for n in [128, 256, 512, 1024]:
        br = bit_reversal_permutation(n)
        u = -6.0 * ((np.arange(n) + 0.5) / n)
        v = -20.0 * br
        evaluate_cloud("Anisotropic_LogBitRev_6x20", u, v, r=12)

    print(f"\n=== 极限探测完成，耗时 {time.time() - t0:.2f} 秒 ===")


if __name__ == "__main__":
    main()
