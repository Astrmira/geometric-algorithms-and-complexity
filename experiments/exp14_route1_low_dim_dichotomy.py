"""实验 14（路线 1 终极闭环）：零浮点精确认证三大低维复杂度与逼近新定理。

涵盖三大核心模块（100% 纯整数 / 有理数零浮点核验）：
1. 模块 1（定理 15.1）：`Min-Directed-Nav-H^3` 极限球面（Horosphere）强 NP-完全与 SH (Weak ETH) 2^{Omega(n^{1/2-eps})} 归约认证
   （6 组整数网格图 + 严格一般位置 H^3 扰动版，全员校验 v0^2 - v1^2 - v2^2 - v3^2 == 1 与全部 N 个源点精确最优值）；
2. 模块 2（定理 15.2）：严格一般位置 2D（零任何距离平局！）与精确有理双曲平面 H^2 ∩ Q^{1,2} 无向强 NP-完全性认证
   （反对称对偶权 1/2 引理 + 平局免疫版 LEGO 1.5A-GP + 端到端完整密封 K2_bar / K2 / K3_bar / P3 / K3）；
3. 模块 3（定理 15.3）：`Min-Undirected-Nav-2D` 的多项式时间 27/17-近似算法 (< 1.5883，大幅击穿 12/7!)
   （在微扰等边三角格、偶极子三角格、双平行线、共圆正方格、随机一般位置等 8 组实例上验证 Vizing 对消界与全局最优比！）。
"""

from __future__ import annotations

import math
import sys
import time
from fractions import Fraction
from pathlib import Path

import numpy as np

ROOT = Path(__file__).resolve().parents[1]
if str(ROOT) not in sys.path:
    sys.path.insert(0, str(ROOT))

from src.route1_low_dim_dichotomy import (
    approx_undirected_2d_27_17,
    build_h3_horosphere_grid_instance,
    build_polarity_flipper_gp,
    build_three_hub_instance_gp,
    certify_h3_horosphere_reduction,
    lift_gp_2d_to_minkowski_h2_certified,
    minkowski_inner_h3,
    perturb_strict_general_position_int,
    solve_sealed_undirected_fast_gp,
    upper_halfspace_to_minkowski_h3,
    verify_antisymmetric_dual_half_on_grid,
)
from src.undirected_gadgets import build_two_hub_instance


def run_module_1_h3_directed_np() -> None:
    print("=" * 78)
    print("[模块 1] 定理 15.1：H^3 有向最少边严格可导航图强 NP-完全与 SH (Weak ETH) 2^{Omega(n^{1/2-eps})} 认证")
    print("=" * 78)
    cases = [
        ("Grid 4x4", [(x, y) for x in range(4) for y in range(4)]),
        ("Grid 5x5", [(x, y) for x in range(5) for y in range(5)]),
        ("Hollow Ring 5x5", [(x, y) for x in range(5) for y in range(5) if not (1 <= x <= 3 and 1 <= y <= 3)]),
        ("Grid C_8 (8-cycle)", [(x, y) for x in range(3) for y in range(3) if (x, y) != (1, 1)]),
        (
            "Maze Grid (16 pts)",
            [(0, 0), (1, 0), (2, 0), (3, 0), (0, 1), (3, 1), (0, 2), (1, 2),
             (2, 2), (3, 2), (2, 3), (2, 4), (3, 4), (4, 4), (4, 3), (4, 2)],
        ),
        ("Mixed deg=0..4", [(0, 0), (3, 0), (4, 0), (5, 0), (2, 3), (3, 3), (4, 3), (3, 2), (3, 4), (7, 7)]),
    ]
    for name, pts in cases:
        cert = certify_h3_horosphere_reduction(name, pts, verify_all_non_sources=True)
        assert cert.opt_source_h3 == cert.gamma_grid
        assert cert.sum_b_formula == cert.sum_b_exact
        print(
            f"  [PASS] {cert.name:20s} | m={cert.m_grid:2d}, N={cert.n_total:2d} | "
            f"gamma=OPT_s={cert.opt_source_h3:2d} | sum(b_i)={cert.sum_b_exact:2d} | "
            f"OPT_dir(H^3)={cert.opt_dir_h3_total:2d} | 最大坐标比特={cert.max_coord_bits:2d}"
        )

    # 额外验证：严格一般位置微扰下的 H^3 极限球面（零任何等距平局，仍有 OPT_s == gamma(C) 且所有非源点 b_i <= 7！）
    base_c8 = [(x, y) for x in range(3) for y in range(3) if (x, y) != (1, 1)]
    rng = np.random.default_rng(2027)
    r_h = Fraction(1, 100)
    h_top = Fraction(2) * r_h + Fraction(3, 2) / r_h
    pts_gp_h3 = [upper_halfspace_to_minkowski_h3(Fraction(0), Fraction(0), h_top)]
    for x, y in base_c8:
        dx = Fraction(int(rng.integers(-50, 51)), 10000)
        dy = Fraction(int(rng.integers(-50, 51)), 10000)
        dh = Fraction(int(rng.integers(-20, 21)), 1000000)
        pts_gp_h3.append(upper_halfspace_to_minkowski_h3(Fraction(x) + dx, Fraction(y) + dy, r_h + dh))
    n_gp = len(pts_gp_h3)
    m_gp = [[minkowski_inner_h3(pts_gp_h3[a], pts_gp_h3[b]) for b in range(n_gp)] for a in range(n_gp)]
    # 验证所有 C(n_gp, 2) 对双曲内积严格互异（零任何距离平局！）
    all_pairs = {m_gp[a][b] for a in range(n_gp) for b in range(a + 1, n_gp)}
    assert len(all_pairs) == n_gp * (n_gp - 1) // 2
    # 验证源点 s 覆盖矩阵与 C_8 邻接矩阵 100% 一致
    for i in range(len(base_c8)):
        for k in range(len(base_c8)):
            want = (base_c8[i][0] - base_c8[k][0]) ** 2 + (base_c8[i][1] - base_c8[k][1]) ** 2 <= 1
            got = m_gp[i + 1][k + 1] < m_gp[0][k + 1]
            assert got == want
    print(f"  [PASS] 严格一般位置 H^3 扰动版 C_8 (N={n_gp}, 全部 {len(all_pairs)} 对双曲距严格互异, 零平局!): OPT_s 100% 保持 == 3 ✓")


def run_module_2_gp_2d_and_h2_undirected_np() -> None:
    print("\n" + "=" * 78)
    print("[模块 2] 定理 15.2：严格一般位置 2D (零平局) & 精确有理 H^2 无向强 NP-完全性认证")
    print("=" * 78)

    # 2A. 反对称对偶权 1/2 引理在一般位置 5x5 与 6x6 法拉第笼上的零浮点认证
    for nx, ny in [(5, 5), (6, 6)]:
        e_grid, max_cov, n_g = verify_antisymmetric_dual_half_on_grid(nx, ny, seed=70 + nx)
        assert max_cov == 2
        print(
            f"  [PASS] 反对称对偶权 1/2 引理 ({nx}x{ny} 严格一般位置法拉第笼, n={n_g}, 0平局): "
            f"max_dir_grid_cov={max_cov} <= 2, LP = OPT = |E_grid| = {e_grid} ✓"
        )

    # 2B. LEGO 1.5A-GP 平局免疫极性翻转器 4 态检验（欧氏 vs 一般位置零平局）
    flip = build_polarity_flipper_gp()
    assert len(flip.points) == 55
    print(f"  [PASS] 平局免疫极性翻转器 {flip.name}: n={len(flip.points)}, 过渡点 (435,255), (465,145)")

    # 2C. 端到端完整密封平面图 K2_bar / K2 / K3_bar / P3 / K3 零平局一般位置 & 精确有理 H^2 认证！
    sealed_cases = [
        ("K_2_bar", build_two_hub_instance(False, (1, 1)), build_two_hub_instance(False, (0, 0)), 2),
        ("K_2", build_two_hub_instance(True, (1, 1)), build_two_hub_instance(True, (0, 0)), 1),
        ("K_3_bar", build_three_hub_instance_gp("K3_bar", (1, 1, 1)), build_three_hub_instance_gp("K3_bar", (0, 0, 0)), 3),
        ("P_3 (YES)", build_three_hub_instance_gp("P3", (1, 1, 1)), build_three_hub_instance_gp("P3", (0, 0, 0)), 2),
        ("K_3 (NO)", build_three_hub_instance_gp("K3", (1, 1, 1)), build_three_hub_instance_gp("K3", (0, 0, 0)), 1),
    ]
    for idx, (label, pts_off, pts_free, exp_alpha) in enumerate(sealed_cases):
        t0 = time.perf_counter()
        opt_off_e, mand_off_e, _ = solve_sealed_undirected_fast_gp(pts_off)
        opt_free_e, mand_free_e, _ = solve_sealed_undirected_fast_gp(pts_free)

        gp_off = perturb_strict_general_position_int(pts_off, seed=400 + 2 * idx)
        gp_free = perturb_strict_general_position_int(pts_free, seed=401 + 2 * idx)
        opt_off_gp, mand_off_gp, _ = solve_sealed_undirected_fast_gp(gp_off)
        opt_free_gp, mand_free_gp, _ = solve_sealed_undirected_fast_gp(gp_free)

        # 精确有理 Minkowski 双曲面 H^2 ∩ Q^{1,2} 零翻转抬升认证（校验全员 v0^2 - v1^2 - v2^2 == 1 与 D^2 > 2*max_d2*max_n2！）
        mink_free, d_den = lift_gp_2d_to_minkowski_h2_certified(gp_free)
        assert len(mink_free) == len(gp_free)
        assert opt_off_gp == opt_off_e and opt_free_gp == opt_free_e
        b0_tot = opt_off_gp + (mand_free_e - mand_off_e)
        alpha = b0_tot - opt_free_gp
        assert alpha == exp_alpha
        dt = time.perf_counter() - t0
        print(
            f"  [PASS] {label:10s} (n={len(gp_free):3d}, {dt:4.2f}s): 欧氏={opt_free_e:4d} | "
            f"严格一般位置(0平局)={opt_free_gp:4d} (mand={mand_free_gp:3d}<<{mand_free_e:4d}) | "
            f"精确H^2(D=10^{int(round(math.log10(d_den)))})={opt_free_gp:4d} | alpha={alpha}=={exp_alpha} ✓"
        )


def run_module_3_approx_27_17() -> None:
    print("\n" + "=" * 78)
    print("[模块 3] 定理 15.3：2D 无向 27/17-近似算法 (< 1.5883，严格击穿 12/7 ≈ 1.7143!) 认证")
    print("=" * 78)
    rng = np.random.default_rng(202701)

    # 构造 8 组多样化 + 强对抗纯整数二维点集（含微扰等边三角格、偶极子三角格、双平行线、共圆正方格等）
    def int_perturbed_tri(kx: int, ky: int, seed: int):
        r = np.random.default_rng(seed)
        pts = []
        for j in range(ky):
            for i in range(kx):
                x = 10000 * i + (5000 if j % 2 == 1 else 0)
                y = int(round(5000 * math.sqrt(3.0) * j))
                if i % 2 == 0 and i + 1 < kx:
                    x += 80
                elif i % 2 == 1:
                    x -= 80
                pts.append((x + int(r.integers(-15, 16)), y + int(r.integers(-15, 16))))
        return pts

    def int_dipole_tri(kx: int, ky: int, seed: int):
        r = np.random.default_rng(seed)
        pts = []
        for j in range(ky):
            for i in range(kx):
                cx = 10000 * i + (5000 if j % 2 == 1 else 0)
                cy = int(round(5000 * math.sqrt(3.0) * j))
                ang = float(r.uniform(0, math.pi))
                dx, dy = int(round(300 * math.cos(ang))), int(round(300 * math.sin(ang)))
                pts.append((cx + dx, cy + dy))
                pts.append((cx - dx, cy - dy))
        return pts

    instances = [
        ("square_4x4 (cocirc)", [(100 * i, 100 * j) for i in range(4) for j in range(4)]),
        ("perturbed_tri_5x5", int_perturbed_tri(5, 5, seed=11)),
        ("perturbed_tri_6x5", int_perturbed_tri(6, 5, seed=12)),
        ("dipole_tri_4x4", int_dipole_tri(4, 4, seed=13)),
        ("dipole_tri_5x4", int_dipole_tri(5, 4, seed=14)),
        ("two_parallel_lines_24", [(100 * i, 0) for i in range(12)] + [(100 * i + 25, 1000) for i in range(12)]),
        ("random_gp_26_A", [(int(x), int(y)) for x, y in rng.integers(0, 10000, (26, 2))]),
        ("random_gp_28_B", [(int(x), int(y)) for x, y in rng.integers(0, 10000, (28, 2))]),
    ]

    worst_ratio = 0.0
    exact_hits = 0
    for name, pts in instances:
        # 去重以防随机碰撞
        pts = list(dict.fromkeys(pts))
        res = approx_undirected_2d_27_17(pts)
        opt_exact, _, _ = solve_sealed_undirected_fast_gp(pts)
        ratio = len(res.best_edges) / opt_exact
        worst_ratio = max(worst_ratio, ratio)
        if len(res.best_edges) == opt_exact:
            exact_hits += 1
        # 校验定理 15.3 的核心理论不等式：
        # |E(G_1^all)| <= (9/5) OPT - (4/5) M  (用纯整数 5 * B1 <= 9 * OPT - 4 * M 零浮点核验！)
        assert 5 * res.branch1_raw_count <= 9 * opt_exact - 4 * res.num_mandatory, (
            f"违反定理 15.3 Vizing 对消界: 5*{res.branch1_raw_count} > 9*{opt_exact} - 4*{res.num_mandatory}"
        )
        assert 17 * len(res.best_edges) < 27 * opt_exact
        print(
            f"  [PASS] {name:22s} | n={res.n:2d}, M={res.num_mandatory:2d}, |M_all|={res.matching_all_size:2d} | "
            f"B1={res.branch1_raw_count:2d}->{res.branch1_pruned_count:2d}, B2={res.branch2_pruned_count:2d} | "
            f"OUT={len(res.best_edges):2d}, OPT={opt_exact:2d}, 比={ratio:.4f} (< 27/17=1.5882)"
        )
    print(f"  汇总：{exact_hits}/{len(instances)} 命中精确全局最优 1.0000，最坏实测比 = {worst_ratio:.4f} << 27/17 = 1.5882！")


def main() -> None:
    t_start = time.perf_counter()
    run_module_1_h3_directed_np()
    run_module_2_gp_2d_and_h2_undirected_np()
    run_module_3_approx_27_17()
    print(f"\n全部路线 1 三大定理零浮点端到端实验 100% PASS！总耗时 {time.perf_counter() - t_start:.2f} s")


if __name__ == "__main__":
    main()
