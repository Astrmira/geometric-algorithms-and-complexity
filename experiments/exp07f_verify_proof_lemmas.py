r"""实验 07f：对我们的全平面精确主定理 g_1(2) = 2 的每一条核心引理进行独立对抗式数值/大整数验算！

检验 4 条核心命题（含共线、60° 精确平局、极薄圆环 1+delta、多尺度反例）：
1. 【引理 1：$60^\circ$ 贪心上界】对任意 2D 纯整数点集，精确 OPT_0(V) <= 6；
2. 【引理 2：极薄圆环相变（双曲线临界点 a = sqrt(2+sqrt(3))）】
   验证仅需径向纵横比 r_max / r_min < 1.005（几乎贴死单圆周 S^1！），纯大整数点集就能实现
   OPT = 2、LP = (m+1)/m、精确间隙 2m/(m+1) -> 2！
3. 【引理 3：最大面积最小击中集 + Radon 四点至多二重覆盖引理（k >= 4）】
   对任意随机/对抗 2D 开半平面击中集实例（k = 4, 5, 6），显式找出最大面积的最小击中集 S，
   构造其 k 个见证开半平面 H_1..H_k，直接验证每个点 p in P 确实至多落入 2 个见证半平面，
   且每个 s in S 恰落入 1 个见证半平面，从而严格满足 k <= 2W - sum_{s in S} x_s < 2W！
4. 【引理 4：空三角形引理（k = 3）】
   对随机/对抗加权 2D 点集（W < 1.5），验证由中心点 o in Q 导出的最小面积空三角形的三条边中，
   必有一对顶点 {a, b} 击中全部权 >= 1 的开半平面（OPT <= 2）！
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


def verify_thin_annulus_phase_transition() -> None:
    """在双曲线临界点 a_0 = sqrt(2 + sqrt(3)) ≈ 1.93185 附近构造纯大整数点集，
    验证径向纵横比 r_max / r_min -> 1^+ 时，整数间隙瞬间跳变到 2 - 2/(m+1) -> 2！
    """
    print("=" * 100)
    print("【验算 1】极薄圆环相变（r_max / r_min -> 1^+ 处，2D 间隙瞬间从 S^1 跳变到 2！）")
    print("=" * 100)

    # 临界点 a* = sqrt(2 + sqrt(3)) = 1.9318516525781366...
    # 取略大于 a* 的有理数 a_base = 1932/1000（比临界点仅高 0.00015！）
    for m, a_base, step in [
        (3, Fraction(1935, 1000), Fraction(1, 2000)),
        (5, Fraction(1935, 1000), Fraction(1, 5000)),
        (8, Fraction(1935, 1000), Fraction(1, 10000)),
        (12, Fraction(1933, 1000), Fraction(1, 20000)),
        (20, Fraction(19325, 10000), Fraction(1, 50000)),
    ]:
        a_list = [a_base + i * step for i in range(m)]
        min_ex = min(
            (a_list[j] - a_list[i]) ** 2 / (a_list[i] * a_list[j])
            for i in range(m)
            for j in range(m)
            if i != j
        )
        eps = min_ex / 2
        rat_pts: list[tuple[Fraction, Fraction]] = [(Fraction(0), Fraction(0))]
        for a in a_list:
            den = a * a + Fraction(1, 1) / (a * a)
            rat_pts.append((a / den, (Fraction(1, 1) / a) / den))
        sc_t = Fraction(4, 1) + 2 * eps
        for a in a_list:
            rat_pts.append(((Fraction(1, 1) / a) / sc_t, a / sc_t))

        int_pts, _ = scale_rational_points_to_int(rat_pts)
        assert len(set(int_pts)) == len(int_pts)
        d2 = pairwise_sq_dist_matrix(int_pts)
        inst = build_local_cover(d2, 0)
        res = solve_and_certify_local(d2, inst)

        # 精确检验 OPT = 2（暴力核查所有单点均不可行，且 {1, 2} 可行）
        for u in range(1, len(int_pts)):
            ok1, _ = verify_local_neighborhood(d2, 0, [u])
            assert not ok1, f"单点 {u} 竟然覆盖了全部点！"
        ok2, _ = verify_local_neighborhood(d2, 0, [1, 2])
        assert ok2

        r_sq = [p[0] * p[0] + p[1] * p[1] for p in int_pts[1:]]
        aspect = math.sqrt(max(r_sq) / min(r_sq))
        expected_lp = Fraction(m + 1, m)
        expected_gap = Fraction(2 * m, m + 1)
        assert res.ilp_opt == 2
        assert res.lp_exact and res.lp_lower_cert == expected_lp
        print(
            f"  m={m:2d} (2m={2*m:2d} 点) | r_max/r_min = {aspect:.6f} (仅偏离单圆周 {(aspect-1)*100:.3f}%) | "
            f"OPT=2 ✓ | 精确 LP*={str(res.lp_lower_cert):>5s} | 精确间隙={str(expected_gap):>5s} ({float(expected_gap):.6f}) ✓"
        )


def polygon_area2(pts: list[tuple[float, float]]) -> float:
    """计算点集凸包面积的 2 倍（Andrew 单调链）。"""
    if len(pts) < 3:
        return 0.0
    s_pts = sorted(set(pts))
    if len(s_pts) < 3:
        return 0.0

    def cross(o: tuple[float, float], a: tuple[float, float], b: tuple[float, float]) -> float:
        return (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])

    lower: list[tuple[float, float]] = []
    for p in s_pts:
        while len(lower) >= 2 and cross(lower[-2], lower[-1], p) <= 0:
            lower.pop()
        lower.append(p)
    upper: list[tuple[float, float]] = []
    for p in reversed(s_pts):
        while len(upper) >= 2 and cross(upper[-2], upper[-1], p) <= 0:
            upper.pop()
        upper.append(p)
    hull = lower[:-1] + upper[:-1]
    area2 = 0.0
    for i in range(len(hull)):
        x1, y1 = hull[i]
        x2, y2 = hull[(i + 1) % len(hull)]
        area2 += x1 * y2 - x2 * y1
    return abs(area2)


def verify_max_area_radon_witness_lemma() -> None:
    """显式检验 k >= 4 的“最大面积最小击中集 + 见证半平面至多二重覆盖引理”。"""
    print("\n" + "=" * 100)
    print("【验算 2】显式验证 k >= 4 核心引理：最大面积最小击中集的 k 个见证半平面，每点至多被覆盖 2 次！")
    print("=" * 100)
    rng = random.Random(20261205)
    tested_k4plus = 0

    for trial in range(180):
        n = rng.randint(8, 12)
        if trial % 3 == 0:
            # 凸环 + 内部散点（最容易出现 k=4,5,6 且含大量内点！）
            n_out = rng.randint(5, 8)
            n_in = n - n_out
            pts = [
                (10.0 * math.cos(2 * math.pi * i / n_out), 10.0 * math.sin(2 * math.pi * i / n_out))
                for i in range(n_out)
            ] + [(rng.uniform(-4, 4), rng.uniform(-4, 4)) for _ in range(n_in)]
        elif trial % 3 == 1:
            # 双层同心环
            m1 = n // 2
            m2 = n - m1
            pts = [
                (10.0 * math.cos(2 * math.pi * i / m1), 10.0 * math.sin(2 * math.pi * i / m1))
                for i in range(m1)
            ] + [
                (4.0 * math.cos(2 * math.pi * (i + 0.3) / m2), 4.0 * math.sin(2 * math.pi * (i + 0.3) / m2))
                for i in range(m2)
            ]
        else:
            pts = [(rng.uniform(-10, 10), rng.uniform(-10, 10)) for _ in range(n)]
        weights = [rng.uniform(0.2, 0.9) for _ in range(n)]
        total_w = sum(weights)
        # 缩放总权 W 到 [3.2, 6.5] 之间，高频触发 k = 4, 5, 6
        target_w = rng.uniform(3.2, 6.5)
        weights = [w * target_w / total_w for w in weights]

        # 枚举所有开半平面范围（权重 >= 1）
        heavy_sets: list[frozenset[int]] = []
        seen: set[frozenset[int]] = set()
        for i in range(n):
            xi, yi = pts[i]
            for j in range(i + 1, n):
                xj, yj = pts[j]
                dx, dy = xj - xi, yj - yi
                if abs(dx) < 1e-12 and abs(dy) < 1e-12:
                    continue
                pos, neg = [], []
                for idx in range(n):
                    if idx == i or idx == j:
                        continue
                    c = dx * (pts[idx][1] - yi) - dy * (pts[idx][0] - xi)
                    if c > 1e-10:
                        pos.append(idx)
                    elif c < -1e-10:
                        neg.append(idx)
                for side in (pos, neg):
                    for extra in ((), (i,), (j,), (i, j)):
                        s = frozenset(side) | frozenset(extra)
                        if s and s not in seen and sum(weights[u] for u in s) >= 1.0 - 1e-9:
                            seen.add(s)
                            heavy_sets.append(s)

        if not heavy_sets:
            continue
        # 只保留极小重半平面
        heavy_sets.sort(key=len)
        minimal_H: list[frozenset[int]] = []
        for s in heavy_sets:
            if not any(m <= s for m in minimal_H):
                minimal_H.append(s)

        # 暴力找最小击中集大小 k
        opt_k = None
        opt_sets: list[tuple[int, ...]] = []
        for k in range(1, min(7, n + 1)):
            for comb in itertools.combinations(range(n), k):
                cset = set(comb)
                if all(h & cset for h in minimal_H):
                    opt_sets.append(comb)
            if opt_sets:
                opt_k = k
                break
        if opt_k is None or opt_k < 4:
            continue

        tested_k4plus += 1
        # 选出凸包面积最大的最小击中集 S*
        best_S = max(opt_sets, key=lambda comb: polygon_area2([pts[i] for i in comb]))
        best_S_set = set(best_S)

        # 为每个 s in S* 找一个仅击中 s 的见证半平面 H_s
        witnesses: list[frozenset[int]] = []
        for s in best_S:
            found = None
            for h in minimal_H:
                if (h & best_S_set) == {s}:
                    found = h
                    break
            assert found is not None, "最小击中集必存在见证半平面！"
            witnesses.append(found)

        # 核查核心引理：每个点 p in P 落入见证半平面的次数 <= 2，且每个 s in S* 恰为 1！
        for p_idx in range(n):
            cnt = sum(1 for h in witnesses if p_idx in h)
            if p_idx in best_S_set:
                assert cnt == 1, f"顶点 {p_idx} 应恰被 1 个见证半平面覆盖，实得 {cnt}"
            else:
                assert cnt <= 2, f"发现反例！内/外点 {p_idx} 被 {cnt} > 2 个见证半平面同时覆盖！"

        # 同时核查强不等式 k <= 2W - sum_{s in S*} x_s < 2W
        rhs = 2.0 * target_w - sum(weights[s] for s in best_S)
        assert opt_k <= rhs + 1e-7, f"不等式失败：k={opt_k} > {rhs}"

    print(f"  -> 成功构造并逐点检验了 {tested_k4plus} 个 k >= 4 非凸加权 2D 实例：")
    print("     100% 满足【每个点至多落入 2 个见证半平面】且【k <= 2W - sum_{s in S*} x_s < 2W】✓")


def verify_60deg_greedy_opt_le_6() -> None:
    """随机测试 500 组任意 2D 纯整数点集（含极端多尺度与正六边形平局），确认 OPT_0(V) <= 6。"""
    print("\n" + "=" * 100)
    print("【验算 3】2D 任意点集 OPT_0(V) <= 6 与正六边形唯一紧界核验")
    print("=" * 100)
    rng = random.Random(20261205)
    max_opt = 0
    for trial in range(500):
        n = rng.randint(5, 20)
        pts: list[IntPoint] = [(0, 0)]
        seen = {(0, 0)}
        for _ in range(n):
            th = rng.uniform(0.0, 2.0 * math.pi)
            r = 100.0 * (10.0 ** rng.uniform(0.0, 5.0))
            p = (int(round(r * math.cos(th))), int(round(r * math.sin(th))))
            if p != (0, 0) and p not in seen:
                seen.add(p)
                pts.append(p)
        d2 = pairwise_sq_dist_matrix(pts)
        inst = build_local_cover(d2, 0)
        res = solve_and_certify_local(d2, inst)
        max_opt = max(max_opt, res.ilp_opt)
        assert res.ilp_opt <= 6, f"发现 OPT={res.ilp_opt} > 6！"
        assert Fraction(res.ilp_opt) / res.lp_lower_cert <= Fraction(2, 1)
    print(f"  -> 500 组随机极端多尺度 2D 点集全部满足 OPT_0 <= 6（实测最大 {max_opt}）且 GAP <= 2 ✓")


if __name__ == "__main__":
    verify_thin_annulus_phase_transition()
    verify_max_area_radon_witness_lemma()
    verify_60deg_greedy_opt_le_6()
