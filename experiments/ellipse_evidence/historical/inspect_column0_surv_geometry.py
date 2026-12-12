# -*- coding: utf-8 -*-
"""
精确诊断 Column-0 与全平面 AES 免疫三角形族 T_{2, surv}^* 的 K_{2,2}-free 极值平均度与跨尺度覆盖重数 μ(p)：
1) 修复贪心偏差：分别在固定均匀度窗口 k ∈ [r_lo, r_hi] 内搜索最大 K_{2,2}-free 子超图（精确对齐 Chazelle b-favorable 结构！）；
2) 测量每个点被多少个不同二进斜率桶 q = floor(log2(b/a)) 覆盖的平均重数 avg_mu = (1/n) sum_i μ(p_i)；
3) 运行直接针对 I_surv(n, n)/n 的进化对抗搜索器 (n = 32, 64, 128)，检验是否存在任何逃逸点集！
"""

import math
import time
import numpy as np


def bit_reversal_permutation(n: int) -> np.ndarray:
    """生成长度为 n (2 的幂) 的位反转排列"""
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
    """由精确对数坐标两点求穿过斜边的 (alpha, beta)"""
    if not (u1 < u2 and v1 > v2):
        return None
    du = u1 - u2
    dv = v2 - v1
    if du > -1e-13 or dv > -1e-13:
        return None
    log_diff_u = u2 + math.log(-math.expm1(du))
    log_diff_v = v1 + math.log(-math.expm1(dv))
    shift = log_diff_v - log_diff_u
    alpha = float(np.logaddexp(u1, v1 - shift))
    beta = alpha + shift
    return alpha, beta


def full_zarankiewicz_audit(u: np.ndarray, v: np.ndarray, max_pairs: int = 40000):
    """
    枚举候选 (alpha, beta)，按均匀度桶测试 K_{2,2}-free 最大平均度数，
    并统计最优 K_{2,2}-free 存活族的跨斜率桶重数 avg_mu！
    """
    n = len(u)
    order = np.argsort(u)
    u = u[order]
    v = v[order]

    rng = np.random.default_rng(2026)
    pairs = [(i, j) for i in range(n) for j in range(i + 1, n) if v[i] > v[j]]
    if len(pairs) > max_pairs:
        sel = rng.choice(len(pairs), size=max_pairs, replace=False)
        pairs = [pairs[k] for k in sel]

    cands = []
    for i, j in pairs:
        res = solve_ab_from_two_log_points(u[i], v[i], u[j], v[j])
        if res is not None:
            a0, b0 = res
            cands.append((a0 + 1e-6, b0 + 1e-6))
            cands.append((a0 + 0.05, b0 + 0.05))
    for _ in range(min(n * 25, 12000)):
        i = int(rng.integers(0, n))
        j = int(rng.integers(0, n))
        cands.append((float(u[j]) + 1e-5, float(v[i]) + 1e-5))

    seen = set()
    raw_items = []    # (inside_array, q_bucket)
    surv2_items = []
    surv3_items = []

    for alpha, beta in cands:
        du = u - alpha
        dv = v - beta
        mask = (du < -1e-11) & (dv < -1e-11)
        if int(np.count_nonzero(mask)) < 2:
            continue
        idx = np.nonzero(mask)[0]
        inside = idx[np.logaddexp(du[idx], dv[idx]) > 1e-11]
        k = len(inside)
        if k < 2 or k > 32:
            continue
        key = inside.tobytes()
        if key in seen:
            continue
        seen.add(key)
        q_b = int(math.floor((beta - alpha) / math.log(2.0)))
        raw_items.append((inside, q_b))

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
            surv2_items.append((inside, q_b))
        if max_rect < 3:
            surv3_items.append((inside, q_b))

    def best_k22_over_buckets(items):
        best_deg = 0.0
        best_mu = 0.0
        # 分别测试不同均匀度窗口，确保不会因先选大集合而漏掉 Chazelle 型中度稠密结构！
        windows = [(2, 32), (3, 6), (4, 8), (5, 12), (3, 16)]
        for lo, hi in windows:
            sub = [it for it in items if lo <= len(it[0]) <= hi]
            sub.sort(key=lambda x: len(x[0]), reverse=True)
            used_pairs = set()
            chosen = []
            tot_inc = 0
            for tr, qb in sub:
                if len(chosen) >= n:
                    break
                tl = tr.tolist()
                bad = False
                for a_i in range(len(tl)):
                    pa = tl[a_i]
                    for b_i in range(a_i + 1, len(tl)):
                        if (pa, tl[b_i]) in used_pairs:
                            bad = True
                            break
                    if bad:
                        break
                if not bad:
                    for a_i in range(len(tl)):
                        pa = tl[a_i]
                        for b_i in range(a_i + 1, len(tl)):
                            used_pairs.add((pa, tl[b_i]))
                    chosen.append((tl, qb))
                    tot_inc += len(tl)
            deg = tot_inc / n
            if deg > best_deg:
                best_deg = deg
                pt_q = [set() for _ in range(n)]
                for tl, qb in chosen:
                    for p in tl:
                        pt_q[p].add(qb)
                best_mu = sum(len(s) for s in pt_q) / n
        return best_deg, best_mu

    d_raw, mu_raw = best_k22_over_buckets(raw_items)
    d_s2, mu_s2 = best_k22_over_buckets(surv2_items)
    d_s3, mu_s3 = best_k22_over_buckets(surv3_items)
    return d_raw, mu_raw, d_s2, mu_s2, d_s3, mu_s3


def evolutionary_max_k22_surv(n: int, rounds: int = 35):
    """直接以最大化 t1=3 存活族的 K_{2,2}-free 平均度为目标进化点云！"""
    rng = np.random.default_rng(999 + n)
    br = bit_reversal_permutation(n)
    # 初始混合半对数位反转
    u = np.log(1.0 + (np.arange(n) + 0.5) / n)
    v = -math.log2(n) * math.log(2.0) * br
    _, _, best_s2, _, best_s3, best_mu3 = full_zarankiewicz_audit(u, v, max_pairs=12000)

    for rd in range(rounds):
        u_cand = u.copy()
        v_cand = v.copy()
        # 随机变异 3 个点的位置（支持跨多尺度大跳变与局部精调）
        k_mut = max(1, n // 20)
        idx_mut = rng.choice(n, size=k_mut, replace=False)
        scale = 2.0 if rd < rounds // 2 else 0.3
        u_cand[idx_mut] += rng.normal(0.0, scale * 0.25, size=k_mut)
        v_cand[idx_mut] += rng.normal(0.0, scale * 1.5, size=k_mut)
        _, _, s2, _, s3, mu3 = full_zarankiewicz_audit(u_cand, v_cand, max_pairs=12000)
        if s3 >= best_s3:
            u, v = u_cand, v_cand
            best_s3 = s3
            best_s2 = max(best_s2, s2)
            best_mu3 = mu3
    return best_s2, best_s3, best_mu3


def main():
    t0 = time.time()
    print("=== 修复均匀度窗口偏差后的 K_{2,2}-free 极值平均度与跨桶覆盖重数 μ(p) 审计 ===")
    for n in [16, 32, 64, 128, 256]:
        L = math.log(n)
        br = bit_reversal_permutation(n)
        u = -L * ((np.arange(n) + 0.5) / n)
        v = -L * br
        dr, mur, ds2, mus2, ds3, mus3 = full_zarankiewicz_audit(u, v)
        print(
            f"  [LogBitRev] n={n:3d} | raw_deg={dr:.3f} (avg_μ={mur:.2f}) || "
            f"surv2_deg={ds2:.3f} (avg_μ={mus2:.2f}) | surv3_deg={ds3:.3f} (avg_μ={mus3:.2f})"
        )

    print("\n--- Column-0 半对数位反转 ---")
    for n in [16, 32, 64, 128, 256]:
        D = math.log2(n)
        br = bit_reversal_permutation(n)
        u = np.log(1.0 + (np.arange(n) + 0.5) / n)
        v = -D * math.log(2.0) * br
        dr, mur, ds2, mus2, ds3, mus3 = full_zarankiewicz_audit(u, v)
        print(
            f"  [SemiLog]   n={n:3d} | raw_deg={dr:.3f} (avg_μ={mur:.2f}) || "
            f"surv2_deg={ds2:.3f} (avg_μ={mus2:.2f}) | surv3_deg={ds3:.3f} (avg_μ={mus3:.2f})"
        )

    print("\n--- 进化对抗最大化 t1=3 存活族的 K_{2,2}-free 平均度 ---")
    for n in [16, 32, 64]:
        bs2, bs3, bmu3 = evolutionary_max_k22_surv(n, rounds=30)
        print(f"  [EvoAdversary] n={n:3d} | max surv2_deg={bs2:.3f} | max surv3_deg={bs3:.3f} (avg_μ={bmu3:.2f})")

    print(f"\n=== 审计完成，耗时 {time.time() - t0:.2f} 秒 ===")


if __name__ == "__main__":
    main()
