"""实验 10：2D 无向最少边严格可导航图结构探针（必选边、残余约束、分数 LP 间隙、平面性与交叉边探测）"""

from __future__ import annotations

import math
import random
import sys
from fractions import Fraction
from pathlib import Path
from typing import List, Tuple

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))

from src.exact_nav import IntPoint
from src.undirected_nav import build_undirected_cover_constraints, solve_and_certify_undirected
from src.exact_nav import pairwise_sq_dist_matrix


def gen_random_2d(n: int, box: int, seed: int) -> List[IntPoint]:
    rng = random.Random(seed)
    pts = set()
    while len(pts) < n:
        pts.add((rng.randint(-box, box), rng.randint(-box, box)))
    return sorted(pts)


def gen_grid_perturbed(w: int, h: int, step: int, jitter: int, seed: int) -> List[IntPoint]:
    rng = random.Random(seed)
    pts = []
    for i in range(w):
        for j in range(h):
            pts.append((i * step + rng.randint(-jitter, jitter), j * step + rng.randint(-jitter, jitter)))
    return pts


def gen_concentric_2d(counts: List[int], radii: List[int]) -> List[IntPoint]:
    pts = set()
    for cnt, rad in zip(counts, radii):
        for k in range(cnt):
            ang = 2.0 * math.pi * k / cnt + 0.13 * rad
            pts.add((int(round(rad * math.cos(ang))), int(round(rad * math.sin(ang)))))
    return sorted(pts)


def main() -> None:
    print("=" * 90)
    print("实验 10：2D 无向最少边严格可导航图全维度结构探针")
    print("=" * 90)

    # 1. 随机点集扫描（检验 LP 分数解、间隙、交叉边、非 Gabriel 边）
    frac_hits = 0
    cross_hits = 0
    non_gab_hits = 0
    max_gap = Fraction(1)
    best_inst = None

    for trial in range(80):
        n = 12 + (trial % 20)
        pts = gen_random_2d(n, box=500, seed=1000 + trial)
        res = solve_and_certify_undirected(pts)
        gap = Fraction(res.opt_edges) / res.lp_upper_cert
        if res.lp_lower_cert < res.opt_edges:
            frac_hits += 1
        if res.n_crossings_2d > 0:
            cross_hits += 1
        if res.n_non_gabriel_edges > 0:
            non_gab_hits += 1
        if gap > max_gap:
            max_gap = gap
            best_inst = (trial, n, res, pts)

    print(
        f"[随机 2D 点集 80 组 (n=12..31)] "
        f"LP 非整数实例={frac_hits}/80, 含真交叉边最优解={cross_hits}/80, "
        f"含非 Gabriel 边={non_gab_hits}/80, 最大间隙={max_gap} ({float(max_gap):.6f})"
    )
    if best_inst is not None:
        tr, n, r, _ = best_inst
        print(
            f"  最大间隙样本 trial={tr} (n={n}): 必选边={r.n_mandatory_edges}, 残余约束={r.n_residual_constraints}, "
            f"OPT={r.opt_edges}, LP={r.lp_lower_cert} ({float(r.lp_lower_cert):.4f}), "
            f"交叉={r.n_crossings_2d}, 非Gabriel={r.n_non_gabriel_edges}"
        )

    # 2. 微扰规则网格（检验 2D 网格/梯子上的自由度与长程耦合！）
    print("\n--- 2. 微扰规则网格探测 ---")
    for (w, h, jit) in [(4, 4, 0), (4, 4, 15), (5, 5, 15), (6, 4, 20), (3, 7, 15)]:
        pts = gen_grid_perturbed(w, h, step=100, jitter=jit, seed=42)
        res = solve_and_certify_undirected(pts)
        print(
            f"  Grid {w}x{h} (jit={jit:2d}, n={len(pts):2d}): 必选={res.n_mandatory_edges:2d}, "
            f"残余约束={res.n_residual_constraints:3d}, OPT={res.opt_edges:2d}, "
            f"LP={res.lp_lower_cert} ({float(res.lp_lower_cert):.4f}), 交叉={res.n_crossings_2d}, 非Gab={res.n_non_gabriel_edges}"
        )

    # 3. 阶梯 / 多环 / 双曲线对耦合构型探测（寻找最大残余自由度与分数 LP 间隙！）
    print("\n--- 3. 高对称多环与多壳构型探测 ---")
    rings = [
        ("双环 7+7 (100,130)", gen_concentric_2d([7, 7], [1000, 1300])),
        ("双环 9+9 (100,125)", gen_concentric_2d([9, 9], [1000, 1250])),
        ("三环 6+12+12", gen_concentric_2d([6, 12, 12], [600, 1000, 1350])),
        ("单环+中心 7+1", [(0, 0)] + gen_concentric_2d([7], [1000])),
        ("双环+中心 5+10+1", [(0, 0)] + gen_concentric_2d([5, 10], [700, 1150])),
        ("双层梯子 2x8", [(i * 100, 0) for i in range(8)] + [(i * 100, 130) for i in range(8)]),
        ("错位梯子 2x8", [(i * 100, 0) for i in range(8)] + [(i * 100 + 50, 95) for i in range(8)]),
    ]
    for name, pts in rings:
        res = solve_and_certify_undirected(pts)
        gap = Fraction(res.opt_edges) / res.lp_upper_cert
        print(
            f"  {name:20s} (n={len(pts):2d}): 必选={res.n_mandatory_edges:2d}, "
            f"残余约束={res.n_residual_constraints:3d}, OPT={res.opt_edges:2d}, "
            f"LP={res.lp_lower_cert} ({float(res.lp_lower_cert):.4f}), 隙={float(gap):.4f}, "
            f"交叉={res.n_crossings_2d}, 非Gab={res.n_non_gabriel_edges}"
        )

    # 4. 专门寻找：最小点数且 LP 严格非整数的 2D 无向实例（揭示最小组合不可分核！）
    print("\n--- 4. 寻找最小点数 LP 严格分数（OPT > LP）的 2D 无向实例 ---")
    for n in range(5, 16):
        found = False
        for s in range(200):
            pts = gen_random_2d(n, box=300, seed=5000 + n * 1000 + s)
            res = solve_and_certify_undirected(pts)
            if res.lp_lower_cert < res.opt_edges:
                d2 = pairwise_sq_dist_matrix(pts)
                all_e, mand, res_rows = build_undirected_cover_constraints(d2)
                print(
                    f"  ★ 找到最小分数实例 n={n} (seed={s}): 必选={res.n_mandatory_edges}, "
                    f"残余约束={len(res_rows)} (长度分布={sorted(len(r) for r in res_rows)}), "
                    f"OPT={res.opt_edges}, LP={res.lp_lower_cert} ({float(res.lp_lower_cert):.4f}), "
                    f"交叉={res.n_crossings_2d}"
                )
                print(f"    点坐标: {pts}")
                found = True
                break
        if found:
            break


if __name__ == "__main__":
    main()
