"""实验 07d：正面拷问“g_1(2) 到底是不是精确等于 2？”

两大精准探测：
1. 【一般 2D 开半平面击中集（非自诱导）】检验是否存在任意非凸多层 2D 点集 U 与权重 x，
   能使 OPT / LP > 2（尤其检验能否在 W < 3/2 时出现 OPT >= 3，或在 W < 2 时出现 OPT >= 4）！
2. 【2D 自诱导半空间覆盖】从我们已经发现的“双曲线 xy=1 (gap -> 2)”出发，
   尝试把多个双曲线分支、多层嵌套、星形簇组合，或从双曲线出发做定向退火，
   检验 2D 自诱导覆盖在 OPT = 3, 4, 5, 6 时能否打破 2！
"""

from __future__ import annotations

from fractions import Fraction
import math
import random
import sys
from pathlib import Path

import numpy as np
from scipy.optimize import Bounds, LinearConstraint, linprog, milp
from scipy.sparse import csc_matrix

ROOT_DIR = Path(__file__).resolve().parent.parent
if str(ROOT_DIR) not in sys.path:
    sys.path.insert(0, str(ROOT_DIR))

from src.exact_nav import IntPoint, build_local_cover, pairwise_sq_dist_matrix
from src.lp_cert import solve_and_certify_local


def test_general_2d_halfplane_hitting_set() -> None:
    """对任意 2D 点集（含大量内点、同心多层、嵌套三角形等）构造其全部极大半平面，求精确 LP 与 OPT！

    原理：在有限点集 U 上，所有开半平面切出的不同非空子集（半平面范围）共有 O(|U|^2) 个，
    只需对每一对点 (p, q) 取左右微扰的开半平面即可完整枚举所有极小（最难击中）的半平面族？
    更精确：给定任意半平面族 H_sub，其最大 OPT / LP 一定在某种极小半平面族上取到！
    我们先测试对所有“包含 >= k 个点”的开半平面（即均匀权重 k-net 问题）以及任意随机半平面子族的 OPT/LP！
    """
    print("=" * 100)
    print("【探针 1】一般 2D 开半平面击中集（含任意非凸内点）：检验 OPT / LP 能否突破 2！")
    print("=" * 100)
    rng = random.Random(20261205)
    best_gap = 0.0
    best_info = ""

    for trial in range(400):
        n = rng.randint(6, 14)
        mode = trial % 4
        if mode == 0:
            # 均匀随机正方形内点（高度非凸）
            pts = [(rng.uniform(-100, 100), rng.uniform(-100, 100)) for _ in range(n)]
        elif mode == 1:
            # 双层/三层同心三角形或五边形（经典 Pach-Woeginger 非凸多层结构！）
            k_ring = rng.choice((3, 4, 5))
            pts = []
            for layer in range(3):
                rad = 1.0 + layer * rng.uniform(0.3, 3.0)
                rot = layer * rng.uniform(0.0, 2.0 * math.pi / k_ring)
                for j in range(k_ring):
                    th = 2.0 * math.pi * j / k_ring + rot
                    pts.append((rad * math.cos(th), rad * math.sin(th)))
            n = len(pts)
        elif mode == 2:
            # 抛物线 + 内部散点
            pts = [(i - n / 2.0, (i - n / 2.0) ** 2 + rng.uniform(0.0, 2.0)) for i in range(n)]
        else:
            # 3 簇紧缩弧（检验我们刚才想到的三簇三角形）
            pts = []
            for c in range(3):
                ang0 = 2.0 * math.pi * c / 3.0
                for j in range(4):
                    th = ang0 + (j - 1.5) * 0.03
                    rad = 10.0 + (j - 1.5) ** 2 * 0.1
                    pts.append((rad * math.cos(th), rad * math.sin(th)))
            n = len(pts)

        # 生成全部由点对定义的开半平面范围（含所有 4 种微扰组合：{p,q} 均含、均不含、含 p 不含 q、含 q 不含 p）
        # 并且过滤出所有大小 >= thresh 的半平面集合，或随机子族，检查 LP vs OPT
        all_sets: set[frozenset[int]] = set()
        for i in range(n):
            xi, yi = pts[i]
            for j in range(i + 1, n):
                xj, yj = pts[j]
                dx, dy = xj - xi, yj - yi
                if abs(dx) < 1e-12 and abs(dy) < 1e-12:
                    continue
                pos = []
                neg = []
                for k in range(n):
                    if k == i or k == j:
                        continue
                    cross = dx * (pts[k][1] - yi) - dy * (pts[k][0] - xi)
                    if cross > 1e-10:
                        pos.append(k)
                    elif cross < -1e-10:
                        neg.append(k)
                for side in (pos, neg):
                    s0 = frozenset(side)
                    if s0:
                        all_sets.add(s0)
                    all_sets.add(s0 | {i})
                    all_sets.add(s0 | {j})
                    all_sets.add(s0 | {i, j})

        # 测试每个半平面大小下限 thresh（等价于均匀权重 eps = thresh / n）
        for thresh in range(2, n):
            fam = [s for s in all_sets if len(s) >= thresh]
            if not fam:
                continue
            # 只保留极小集合（被超集支配的无需加入）
            fam.sort(key=len)
            minimal: list[frozenset[int]] = []
            for s in fam:
                if not any(m <= s for m in minimal):
                    minimal.append(s)
            if len(minimal) > 80:
                continue
            rows, cols = [], []
            for ri, s in enumerate(minimal):
                for ci in s:
                    rows.append(ri)
                    cols.append(ci)
            A = csc_matrix((np.ones(len(rows)), (rows, cols)), shape=(len(minimal), n))
            c = np.ones(n)
            r_lp = linprog(c, A_ub=-A, b_ub=-np.ones(len(minimal)), bounds=(0, None), method="highs")
            if not r_lp.success or r_lp.fun <= 1e-9:
                continue
            r_ilp = milp(
                c,
                integrality=np.ones(n, dtype=np.int8),
                bounds=Bounds(0, 1),
                constraints=LinearConstraint(A, lb=np.ones(len(minimal)), ub=np.inf),
            )
            if not r_ilp.success:
                continue
            opt = int(round(r_ilp.fun))
            lp = float(r_lp.fun)
            gap = opt / lp
            if gap > best_gap + 1e-9:
                best_gap = gap
                best_info = f"mode={mode}, n={n}, thresh={thresh}, |minH|={len(minimal)}, OPT={opt}, LP={lp:.6f}"
                if gap > 2.0 + 1e-6:
                    print(f"  ★★★ 警报！一般 2D 半平面突破 2：{gap:.6f} | {best_info}")

    print(f"  -> 400 轮多类型 2D 一般半平面击中集全枚举最高间隙 = {best_gap:.6f} | {best_info}")


def test_self_induced_multi_hyperbola() -> None:
    """测试能否用多条双曲线、高对称环绕双曲线、或极端多尺度嵌套在 2D 自诱导覆盖里突破 2！"""
    print("\n" + "=" * 100)
    print("【探针 2】2D 自诱导覆盖：多双曲线拼接 + 环绕双曲线 + 定向进化能否突破 2？")
    print("=" * 100)

    def make_arc_points(m: int, a0: float, step: float, rot_rad: float, scale: float) -> list[IntPoint]:
        a_list = [a0 + i * step for i in range(m)]
        min_ex = min(
            (a_list[j] - a_list[i]) ** 2 / (a_list[i] * a_list[j])
            for i in range(m)
            for j in range(m)
            if i != j
        )
        eps = min_ex / 2.0
        cr, sr = math.cos(rot_rad), math.sin(rot_rad)
        pts: list[IntPoint] = []
        for a in a_list:
            den = a * a + 1.0 / (a * a)
            ux, uy = a / den, (1.0 / a) / den
            rx, ry = scale * (ux * cr - uy * sr), scale * (ux * sr + uy * cr)
            pts.append((int(round(rx)), int(round(ry))))
        sc_t = 4.0 + 2.0 * eps
        for a in a_list:
            tx, ty = (1.0 / a) / sc_t, a / sc_t
            rx, ry = scale * (tx * cr - ty * sr), scale * (tx * sr + ty * cr)
            pts.append((int(round(rx)), int(round(ry))))
        return pts

    # 1. 尝试在圆周上放 k = 2, 3, 4, 5, 6 份双曲线分支（同尺度与多尺度！）
    for k_copies in (2, 3, 4, 5, 6):
        for mult in (1.0, 2.0, 10.0, 100.0):
            for a0 in (4.0, 8.0, 15.0):
                raw: list[IntPoint] = []
                for c in range(k_copies):
                    ang = 2.0 * math.pi * c / k_copies
                    sc = 100000.0 * (mult ** (c % 2))
                    raw.extend(make_arc_points(5, a0, 0.05, ang, sc))
                pts = [(0, 0)]
                seen = {(0, 0)}
                for p in raw:
                    if p != (0, 0) and p not in seen:
                        seen.add(p)
                        pts.append(p)
                d2 = pairwise_sq_dist_matrix(pts)
                inst = build_local_cover(d2, 0)
                res = solve_and_certify_local(d2, inst)
                gap = res.ilp_opt / float(res.lp_lower_cert)
                if gap > 1.75:
                    print(
                        f"  k={k_copies}, mult={mult:5.1f}, a0={a0:4.1f} | n={len(pts)-1:2d} | "
                        f"OPT={res.ilp_opt} | LP={res.lp_lower_cert} ({float(res.lp_lower_cert):.5f}) | "
                        f"gap={gap:.6f}"
                    )

    # 2. 尝试“反双曲线 + 中心集群”：把 3 份/4 份不同角度双曲线与正多边形嵌套
    # 以及专门在双曲线附近搜索能否把 OPT 从 2 推到 3 而保持 LP < 1.5！
    base_raw = make_arc_points(6, 10.0, 0.05, 0.0, 1_000_000.0)
    rng = random.Random(2026120599)
    best_opt3 = (0.0, "")
    for trial in range(400):
        extra = []
        n_add = rng.randint(1, 6)
        for _ in range(n_add):
            th = rng.uniform(0.0, 2.0 * math.pi)
            r = 1000.0 * (10.0 ** rng.uniform(0.0, 6.0))
            extra.append((int(round(r * math.cos(th))), int(round(r * math.sin(th)))))
        pts = [(0, 0)]
        seen = {(0, 0)}
        for p in base_raw + extra:
            if p != (0, 0) and p not in seen:
                seen.add(p)
                pts.append(p)
        d2 = pairwise_sq_dist_matrix(pts)
        inst = build_local_cover(d2, 0)
        res = solve_and_certify_local(d2, inst)
        gap = res.ilp_opt / float(res.lp_lower_cert)
        if res.ilp_opt >= 3 and gap > best_opt3[0]:
            best_opt3 = (gap, f"OPT={res.ilp_opt}, LP={res.lp_lower_cert} ({float(res.lp_lower_cert):.5f}), n={len(pts)-1}")
    print(f"  -> 双曲线加点扰动（OPT >= 3）最高间隙 = {best_opt3[0]:.6f} | {best_opt3[1]}")


if __name__ == "__main__":
    test_general_2d_halfplane_hitting_set()
    test_self_induced_multi_hyperbola()
