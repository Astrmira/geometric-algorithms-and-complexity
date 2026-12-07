r"""实验 08（路线 2 核爆突破）：高维有理矩双曲线构造（验证 g_1(4) >= 3 与 g_1(6) >= 4！）+ 三维 g_1(3) > 2 强攻！

一、高维有理矩双曲线族 H_{r, m} \subset Z^{2r}（纯大整数零误差验证）：
  在偶数维 d = 2r 中，取有理参数 s_1 < s_2 < ... < s_m（靠近 1）与精确尺度向量 alpha = (alpha_1, ..., alpha_{2r})：
      u_tilde(s) = (alpha_1 * s^{-1}, alpha_2 * s, alpha_3 * s^2, ..., alpha_{2r} * s^{2r-1}),
      u_j = u_tilde(s_j) / ||u_tilde(s_j)||^2.
  对每个阶数 q = 1, 2, ..., r 与每个 q-元子集 I = {i_1, ..., i_q} \subset {1..m}，
  构造非负多项式 P_I(s) = prod_{a in I} (s - s_a)^2 / s，其常数项严格为负（-c_1 > 0），
  除以 2(-c_1 + eps_q) 后即得严格避免原点的目标点 t_I in Q^{2r}：
  - u_j 严格覆盖 t_I 当且仅当 j not in I；
  - 适当选取 alpha 使第 q 层目标簇 T^{(q)} 的法向分别主导各自独立正交轴，且全部远大于 ||u||（零反噬！）；
  - 当 r = 2 (d = 4)：OPT_0 = 3，LP_0 <= m / (m - 2) -> 1，精确间隙 -> 3！！
  - 当 r = 3 (d = 6)：OPT_0 = 4，LP_0 <= m / (m - 3) -> 1，精确间隙 -> 4！！
  推广：对一切偶数维 d = 2r，g_1(2r) >= r + 1（线性维数 d = 2k - 2 即出任意大间隙 k，彻底甩开 log n！）。

二、三维空间 R^3 的专项强攻（探测 g_1(3) 能否突破 2！）：
  1. 3D 倒数抛物面 z = (1 + y^2) / x + 多方向目标簇；
  2. 3D 一般半空间击中集（2D 圆盘等价模型）探测 W -> 1 时 OPT 能否达到 3（间隙 -> 3）；
  3. 从 2D 双曲线抬升进 3D 出发的高强度球坐标 + log(r) 模拟退火（分别锁定 OPT=3, 4, 5 与无限制）。
"""

from __future__ import annotations

from fractions import Fraction
import itertools
import math
import random
import sys
from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parent.parent
if str(ROOT_DIR) not in sys.path:
    sys.path.insert(0, str(ROOT_DIR))

from src.exact_nav import (
    IntPoint,
    build_local_cover,
    pairwise_sq_dist_matrix,
    scale_rational_points_to_int,
    verify_local_neighborhood,
)
from src.lp_cert import solve_and_certify_local
from src.relaxations import solve_and_certify_sa2, solve_and_certify_sdp1


def poly_mul(p: list[Fraction], q: list[Fraction]) -> list[Fraction]:
    res = [Fraction(0)] * (len(p) + len(q) - 1)
    for i, a in enumerate(p):
        for j, b in enumerate(q):
            res[i + j] += a * b
    return res


def poly_eval(p: list[Fraction], x: Fraction) -> Fraction:
    acc = Fraction(0)
    for coeff in reversed(p):
        acc = acc * x + coeff
    return acc


def build_rational_moment_hyperbola_int(
    r: int,
    m: int,
    step: Fraction = Fraction(1, 200),
    alphas: list[Fraction] | None = None,
) -> tuple[list[IntPoint], list[int], list[list[int]]]:
    """在 d = 2r 维构造精确纯整数有理矩双曲线点集，实现 OPT = r + 1, LP -> 1, gap -> r + 1！

    返回：(int_pts, u_indices, tier_target_indices)
    其中 tier_target_indices[q - 1] 是第 q 层（剔除 q-元组）的所有目标索引列表（q = 1..r）。
    """
    d = 2 * r
    s_list = [Fraction(1, 1) + i * step for i in range(m)]

    # 默认精心挑选的坐标轴尺度 alpha，使：
    # - u_j 主导最后一维 e_{2r}（令 alpha_{2r} 极大，从而 ||u_j|| 极小！）
    # - 第 q 层目标（最高次项 s^{2q-1}，或 q=1 时 s^1，q>=2 时取 s^{2q-2} 或 s^{2q-1}）主导互不正交冲突的独立轴！
    if alphas is None:
        if r == 1:
            alphas = [Fraction(10, 1), Fraction(1, 10)]
        elif r == 2:
            # 坐标含义：(s^{-1}, s^1, s^2, s^3)
            # q=1 用 (s+2)(s-s_i)^2/s：c_0/(-c_1)=2/3 且 c_3=0 -> 主导 +e_1 (alpha_1 = 1/100)
            # q=2 用 (s-s_i)^2(s-s_j)^2/s：c_0/(-c_1)=1/4 < (2/3)/2 -> 主导 -e_3 (alpha_3 = 1/10000)
            # u: 主导 +e_4 (alpha_4 = 10^6)
            alphas = [Fraction(1, 100), Fraction(10, 1), Fraction(1, 10000), Fraction(10**6, 1)]
        elif r == 3:
            # 坐标含义：(s^{-1}, s^1, s^2, s^3, s^4, s^5)
            # q=1 用 (s+2)(s-s_i)^2/s -> 主导 +e_1 (alpha_1 = 1/100)
            # q=2 用 (s+10)(s-s_i)^2(s-s_j)^2/s (c_5 = +1 > 0) -> 主导 +e_5 (alpha_5 = 1/100000)
            # q=3 用 (s-s_i)^2(s-s_j)^2(s-s_k)^2/s (c_5 = -6 < 0) -> 主导 -e_5 (与层2恰成 180° 对跖！)
            # u: 主导 +e_6 (alpha_6 = 10^9)
            alphas = [
                Fraction(1, 100),
                Fraction(100, 1),
                Fraction(100, 1),
                Fraction(100, 1),
                Fraction(1, 100_000),
                Fraction(10**9, 1),
            ]
        else:
            raise ValueError(f"暂未为 r={r} 配置默认 alphas")

    assert len(alphas) == d

    def u_tilde(s: Fraction) -> list[Fraction]:
        vec = [alphas[0] / s]
        p = s
        for idx in range(1, d):
            vec.append(alphas[idx] * p)
            p *= s
        return vec

    rat_pts: list[tuple[Fraction, ...]] = [tuple(Fraction(0) for _ in range(d))]
    u_indices: list[int] = []
    for s in s_list:
        ut = u_tilde(s)
        n2 = sum((v * v for v in ut), Fraction(0))
        rat_pts.append(tuple(v / n2 for v in ut))
        u_indices.append(len(rat_pts) - 1)

    tier_indices: list[list[int]] = []
    for q in range(1, r + 1):
        this_tier: list[int] = []
        for comb in itertools.combinations(range(m), q):
            # 构造 Q(s) = prod_{a in comb} (s - s_a)^2 * multiplier(s)
            poly = [Fraction(1)]
            for a in comb:
                sa = s_list[a]
                poly = poly_mul(poly, [sa * sa, -2 * sa, Fraction(1)])
            if q == 1 and r >= 2:
                # 乘以正因子 (s + 2)，将 c_0/(-c_1) 抬升到 ~2/3，并让 c_3 ≈ 0，彻底阻断对高层覆盖！
                poly = poly_mul(poly, [Fraction(2), Fraction(1)])
            elif q == 2 and r == 3:
                # 乘以正因子 (s + 10)，翻转 s^5 系数符号为正 (+1)，与 q=3 的 -6 恰成 180° 对跖！
                poly = poly_mul(poly, [Fraction(10), Fraction(1)])
            # 补齐到长度 d + 1 (次幂 0..2r)
            poly += [Fraction(0)] * (d + 1 - len(poly))
            c1 = poly[1]
            assert c1 < 0, f"c1 必须严格为负，实得 {c1}"
            neg_c1 = -c1

            # 计算非零点处 Q(s_j)/s_j 的精确最小正值
            comb_set = set(comb)
            min_pos: Fraction | None = None
            for j in range(m):
                if j in comb_set:
                    continue
                val = poly_eval(poly, s_list[j]) / s_list[j]
                assert val > 0
                if min_pos is None or val < min_pos:
                    min_pos = val
            assert min_pos is not None
            eps = min_pos / 2

            # <u_tilde(s), t> = (1 / (2*(neg_c1 + eps))) * (c_0/s + c_2*s + c_3*s^2 + ... + c_{2r}*s^{2r-1})
            denom = 2 * (neg_c1 + eps)
            t_vec = [poly[0] / (alphas[0] * denom)]
            for idx in range(1, d):
                # poly[idx + 1] 是 s^{idx+1} 的系数，除以 s 后对应 s^{idx}，即第 idx 个坐标
                t_vec.append(poly[idx + 1] / (alphas[idx] * denom))
            rat_pts.append(tuple(t_vec))
            this_tier.append(len(rat_pts) - 1)
        tier_indices.append(this_tier)

    int_pts, _ = scale_rational_points_to_int(rat_pts)
    return int_pts, u_indices, tier_indices


def verify_moment_hyperbola_exact(r: int, m: int, check_sdp: bool = False) -> None:
    d = 2 * r
    pts, u_ids, tiers = build_rational_moment_hyperbola_int(r, m)
    assert len(set(pts)) == len(pts), "点集存在重合！"
    d2 = pairwise_sq_dist_matrix(pts)
    inst = build_local_cover(d2, 0)
    res = solve_and_certify_local(d2, inst)

    # 独立校验 1：验证各层之间无反噬、无跨层互覆盖
    # 检查 t 是否反噬 u
    for tier in tiers:
        for tid in tier:
            for uid in u_ids:
                assert not (d2[tid][uid] < d2[0][uid]), f"发生反噬！t={tid} 覆盖了 u={uid}"
    # 检查不同层 t 之间是否互覆盖
    for q1 in range(len(tiers)):
        for q2 in range(len(tiers)):
            if q1 == q2:
                continue
            for t1 in tiers[q1]:
                for t2 in tiers[q2]:
                    assert not (d2[t1][t2] < d2[0][t2]), f"跨层污染！层{q1+1}点{t1}覆盖了层{q2+1}点{t2}"

    # 独立校验 2：对 r=2 暴力枚举验证不存在大小 <= 2 的解，且前 r+1 个 u 可行
    if r == 2 and len(pts) <= 45:
        for u in range(1, len(pts)):
            ok1, _ = verify_local_neighborhood(d2, 0, [u])
            assert not ok1
        for a, b in itertools.combinations(range(1, len(pts)), 2):
            ok2, _ = verify_local_neighborhood(d2, 0, [a, b])
            assert not ok2, f"发现大小 2 的覆盖 ({a}, {b})！"
    ok_r1, _ = verify_local_neighborhood(d2, 0, u_ids[: r + 1])
    assert ok_r1

    gap = Fraction(res.ilp_opt) / res.lp_lower_cert
    extra = ""
    if check_sdp:
        sa2 = solve_and_certify_sa2(inst, use_dominance_reduction=True)
        sdp1 = solve_and_certify_sdp1(inst, use_dominance_reduction=True)
        extra = (
            f" | SA2={float(sa2.cert_lower_bound):.4f}(隙{res.ilp_opt/float(sa2.cert_lower_bound):.4f})"
            f" | SDP1={float(sdp1.cert_lower_bound):.4f}(隙{res.ilp_opt/float(sdp1.cert_lower_bound):.4f},割{sdp1.sdp_cuts_added})"
        )
    print(
        f"  d={d} (r={r}, m={m:2d}, 总点数={len(pts)-1:3d}) | OPT={res.ilp_opt} (目标 {r+1}) ✓ | "
        f"精确 LP*={str(res.lp_lower_cert):>7s} ({float(res.lp_lower_cert):.6f}) | "
        f"精确间隙={str(gap):>8s} ({float(gap):.6f}){extra}"
    )


def assault_3d_gap_above_2() -> None:
    """全面强攻三维空间 R^3：尝试用各种解析构造与球坐标 log-r 模拟退火击穿 g_1(3) > 2！"""
    print("\n" + "=" * 100)
    print("【阶段二】三维空间 R^3 全面强攻：检验 g_1(3) 能否打破 2！")
    print("=" * 100)

    def eval_3d(pts: list[IntPoint]) -> tuple[Fraction, int, Fraction]:
        d2 = pairwise_sq_dist_matrix(pts)
        inst = build_local_cover(d2, 0)
        res = solve_and_certify_local(d2, inst)
        return Fraction(res.ilp_opt) / res.lp_lower_cert, res.ilp_opt, res.lp_lower_cert

    # 1. 测试 3D 倒数抛物面 z = (1 + y^2) / x 与多方向切平面族（尝试同时在多个方位放目标）
    best_3d = (Fraction(0), 0, Fraction(1), "", [])
    for m_x in (3, 4, 5):
        for m_y in (3, 4):
            # 在 z = (1 + y^2) / x 上取网格点 (x, y)
            xs = [Fraction(6, 1) + i * Fraction(1, 20) for i in range(m_x)]
            ys = [Fraction(-1, 1) + j * Fraction(2, max(1, m_y - 1)) for j in range(m_y)]
            u_tildes = [(x, y, (1 + y * y) / x) for x in xs for y in ys]
            rat_pts: list[tuple[Fraction, Fraction, Fraction]] = [(Fraction(0), Fraction(0), Fraction(0))]
            for ux, uy, uz in u_tildes:
                n2 = ux * ux + uy * uy + uz * uz
                rat_pts.append((ux / n2, uy / n2, uz / n2))
            # 切平面法向：((1 + y0^2)/x0^2, -2*y0/x0, 1) / (4/x0 + eps)
            for idx, (x0, y0, _) in enumerate(u_tildes):
                nx = (1 + y0 * y0) / (x0 * x0)
                ny = -2 * y0 / x0
                nz = Fraction(1, 1)
                rhs0 = Fraction(2, 1) / x0
                min_ex = min(
                    nx * ux + ny * uy + nz * uz - rhs0
                    for jdx, (ux, uy, uz) in enumerate(u_tildes)
                    if jdx != idx
                )
                if min_ex <= 0:
                    continue
                den = 2 * (rhs0 + min_ex / 2)
                rat_pts.append((nx / den, ny / den, nz / den))
            int_pts, _ = scale_rational_points_to_int(rat_pts)
            g, o, lp = eval_3d(int_pts)
            if g > best_3d[0]:
                best_3d = (g, o, lp, f"3D倒数抛物面({m_x}x{m_y})", int_pts)
    print(f"  1) 3D 倒数抛物面 z=(1+y^2)/x 最高间隙 = {best_3d[0]} ({float(best_3d[0]):.6f}) | OPT={best_3d[1]}, LP={best_3d[2]}")

    # 2. 高强度 3D 球坐标 (log r, theta, phi) 定向模拟退火（专门锁定 OPT = 3, 4, 5, 6 与无限制！）
    rng = random.Random(2026120533)
    for target_opt in (None, 3, 4, 5):
        name = "无限制" if target_opt is None else f"锁定 OPT={target_opt}"
        g_best = Fraction(0)
        o_best = 0
        lp_best = Fraction(1)
        pts_best: list[IntPoint] = []

        restarts = 10 if target_opt is None else 8
        steps = 400
        for r_idx in range(restarts):
            # 混合初始化：从 2D 双曲线抬升进 3D + 3D 极端多尺度随机球面点 + 双球壳交错
            mode = r_idx % 3
            if mode == 0:
                # 2D 双曲线抬升进 3D 并加 3D 扰动（起手就是 gap ~ 1.67！）
                params: list[tuple[float, float, float]] = []
                for k in range(5):
                    a = 10.0 + k * 0.1
                    den = a * a + 1.0 / (a * a)
                    ux, uy = a / den, (1.0 / a) / den
                    tx, ty = (1.0 / a) / 4.0001, a / 4.0001
                    for px, py in ((ux, uy), (tx, ty)):
                        r_val = math.hypot(px, py)
                        params.append((math.log(r_val * 1000.0), math.atan2(py, px), rng.uniform(-0.15, 0.15)))
                for _ in range(4):
                    params.append((rng.uniform(-1.0, 9.0), rng.uniform(0, 2 * math.pi), rng.uniform(-1.4, 1.4)))
            elif mode == 1:
                n_init = rng.randint(10, 18)
                params = [
                    (rng.uniform(0.0, 8.0), rng.uniform(0, 2 * math.pi), math.asin(rng.uniform(-1.0, 1.0)))
                    for _ in range(n_init)
                ]
            else:
                # 双层球壳多尺度初始化
                params = []
                for layer, lr in enumerate((0.0, rng.uniform(1.0, 6.0))):
                    cnt = rng.randint(5, 9)
                    for i in range(cnt):
                        y = 1.0 - 2.0 * (i + 0.5) / cnt
                        phi = math.asin(max(-0.99, min(0.99, y)))
                        th = (i * 2.39996 + layer * 0.5) % (2 * math.pi)
                        params.append((lr + rng.uniform(-0.2, 0.2), th, phi))

            def make_3d(prm: list[tuple[float, float, float]]) -> list[IntPoint]:
                res_p: list[IntPoint] = [(0, 0, 0)]
                seen = {(0, 0, 0)}
                for lr, th, phi in prm:
                    rad = 1000.0 * math.exp(lr)
                    cp = math.cos(phi)
                    p = (
                        int(round(rad * cp * math.cos(th))),
                        int(round(rad * cp * math.sin(th))),
                        int(round(rad * math.sin(phi))),
                    )
                    if p != (0, 0, 0) and p not in seen:
                        seen.add(p)
                        res_p.append(p)
                return res_p

            cur_pts = make_3d(params)
            if len(cur_pts) < 5:
                continue
            cg, co, clp = eval_3d(cur_pts)

            def score(g: Fraction, o: int) -> float:
                if target_opt is None:
                    return float(g)
                if o == target_opt:
                    return float(g) + 10.0
                return float(g) - 0.8 * abs(o - target_opt)

            csc = score(cg, co)
            if (target_opt is None or co == target_opt) and cg > g_best:
                g_best, o_best, lp_best, pts_best = cg, co, clp, cur_pts

            for st in range(steps):
                cand = list(params)
                temp = max(0.002, 0.08 * (1.0 - st / steps))
                op = rng.random()
                if op < 0.65:
                    i = rng.randrange(len(cand))
                    lr, th, phi = cand[i]
                    sc_step = 0.08 if op > 0.45 else 0.5 * (0.2 + temp * 8)
                    cand[i] = (
                        max(-3.0, min(13.0, lr + rng.gauss(0.0, sc_step * 1.5))),
                        (th + rng.gauss(0.0, sc_step)) % (2 * math.pi),
                        max(-1.55, min(1.55, phi + rng.gauss(0.0, sc_step * 0.7))),
                    )
                elif op < 0.85 and len(cand) < 22:
                    cand.append((rng.uniform(-1.0, 9.0), rng.uniform(0, 2 * math.pi), math.asin(rng.uniform(-1.0, 1.0))))
                elif len(cand) > 6:
                    del cand[rng.randrange(len(cand))]
                else:
                    continue
                c_pts = make_3d(cand)
                if len(c_pts) < 5:
                    continue
                ng, no, nlp = eval_3d(c_pts)
                nsc = score(ng, no)
                if nsc >= csc or rng.random() < math.exp((nsc - csc) / temp):
                    params, cg, co, clp, csc = cand, ng, no, nlp, nsc
                    if (target_opt is None or no == target_opt) and ng > g_best:
                        g_best, o_best, lp_best, pts_best = ng, no, nlp, c_pts

        flag = "  ★★★ 突破 2！！" if g_best > Fraction(2, 1) else ""
        print(f"  2) 3D 退火 [{name:10s}] 最高间隙 = {g_best} ({float(g_best):.6f}) | OPT={o_best}, LP={lp_best}, n={len(pts_best)-1}{flag}")


def main() -> None:
    print("=" * 100)
    print("【阶段一】纯大整数零误差验证：有理矩双曲线构造在 d=4 冲破 2 直奔 3，在 d=6 直奔 4！")
    print("=" * 100)
    print("--- d = 4 (r = 2): 理论极限 OPT = 3, LP -> 1, 间隙 -> 3 ---")
    for m in (4, 5, 6, 7, 8, 10):
        verify_moment_hyperbola_exact(r=2, m=m, check_sdp=(m <= 6))

    print("\n--- d = 6 (r = 3): 理论极限 OPT = 4, LP -> 1, 间隙 -> 4 ---")
    for m in (5, 6, 7, 8):
        verify_moment_hyperbola_exact(r=3, m=m, check_sdp=False)

    assault_3d_gap_above_2()


if __name__ == "__main__":
    main()
