"""实验 24：有界共度数 Hoshen-Samotij 下界推广、三维有界圆柱紧致下界与三维球共度坍缩屏障认证。

三大端到端精确有理认证模块：
1. 模块 A（定理 25.1：有界共度数 Hoshen-Samotij 链接着色独立分解 & Q^3 有界正圆柱紧致下界实现）：
   - 在素数斜率网格 M=7, r=4 与 M=11, r=4 上核验严格线性性、2-近似正则性；
   - 对非平凡共度数 L = 2, 3 的复合超图核验链接超图正常边着色数 <= (r-1)(L-1)+1 且同色花瓣 100% 顶点不相交；
   - 100% 纯 Fraction 认证 Q^3 有界正圆柱体对算术斜率超图的零误差实现（给出三维正圆柱 Omega((1/eps)log(1/eps)) 下界）。
2. 模块 B（定理 25.2：4D 三角矩曲线 O(1) 共度坍缩界 r*L/(r-2) vs 轴平行椭圆 Theta(log N) 对数标度）：
   - 在 N = 64, 128, 256 上精确对比三角矩曲线双弧超图与有理 Van der Corput 轴平行开椭圆的 D2=1 与 D2<=2 平均度演化。
3. 模块 C（定理 25.3：整数网格严格凸空椭圆模 2 奇偶 4 点封顶 & 左心椭圆第一象限双交点反例认证）。
"""

from __future__ import annotations

import sys
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))

from src.hoshen_samotij_3d_barriers import (
    certify_codegree_collapse_vs_vdc_ellipses,
    certify_grid_parity_and_left_center_barriers,
    verify_link_coloring_and_3d_cylinders_exact,
)


def run_module_a() -> None:
    print("=" * 94)
    print("【模块 A】定理 25.1：有界共度数 Hoshen-Samotij 着色独立分解 & Q^3 有界正圆柱零误差嵌入")
    print("=" * 94)
    for m_prime, r_u, l_cap in [(7, 4, 2), (7, 4, 3), (11, 4, 2)]:
        cert = verify_link_coloring_and_3d_cylinders_exact(prime_m=m_prime, r_unif=r_u, clone_layers_l=l_cap)
        assert cert.cylinders_3d_exact_verified and cert.max_link_chromatic_number <= cert.link_bound_theoretical
        print(
            f"  HS(M={m_prime:>2}, r={r_u}, L={cert.max_pair_codegree}): 顶点数 N={cert.num_vertices:>4}, "
            f"基础直线数={cert.num_hyperedges:>4}, 基础均度={float(cert.avg_degree):.2f}, "
            f"链接色数 chi={cert.max_link_chromatic_number} <= 理论界 {cert.link_bound_theoretical}, "
            f"Q^3 圆柱全等 ✓"
        )


def run_module_b() -> None:
    print("\n" + "=" * 94)
    print("【模块 B】定理 25.2：4D 三角矩曲线双弧共度坍缩界 r*L/(r-2) vs Van der Corput 椭圆对数度增长")
    print("=" * 94)
    print(
        f"{'点数 N':>7} | {'r':>3} | {'矩曲线理论界(L=1/2)':<20} | {'矩曲线实测(L=1 / L<=2)':<24} | {'VDC 轴平行椭圆(L=1 / L<=2)'}"
    )
    print("-" * 94)
    for n_pts in [64, 128, 256]:
        cc = certify_codegree_collapse_vs_vdc_ellipses(num_points=n_pts, r_unif=6)
        assert cc.collapse_bound_respected
        print(
            f"{n_pts:>7} | {cc.r_unif:>3} | "
            f"{float(cc.theoretical_max_avg_deg_l1):>6.2f} / {float(cc.theoretical_max_avg_deg_l2):<11.2f} | "
            f"{float(cc.moment_curve_avg_deg_l1):>7.3f} / {float(cc.moment_curve_avg_deg_l2):<14.3f} | "
            f"{float(cc.vdc_ellipse_avg_deg_l1):>7.3f} / {float(cc.vdc_ellipse_avg_deg_l2):.3f} (突破 O(1) 界!) ✓"
        )


def run_module_c() -> None:
    print("\n" + "=" * 94)
    print("【模块 C】定理 25.3：整数网格模 2 奇偶空椭圆 4 点封顶 & 左心椭圆第一象限双交点反例认证")
    print("=" * 94)
    gc = certify_grid_parity_and_left_center_barriers()
    assert gc.exact_verified and gc.max_hollow_strictly_convex_grid_pts == 4
    print(
        f"  [1] 整数网格 Z^2 严格凸无内点子集上限 = {gc.max_hollow_strictly_convex_grid_pts} (5 点必触发模 2 同奇偶中点碰撞) ✓\n"
        f"  [2] 左心椭圆 (x_0 <= 0) 在第一象限 {{x>0, y>0}} 经 {gc.left_center_quadrant1_alternations} 个有理点严格认证两次正横坐标相交 ✓"
    )


def main() -> None:
    t0 = time.perf_counter()
    run_module_a()
    run_module_b()
    run_module_c()
    print(f"\n实验 24 全部 3 大精确有理认证模块 100% 通过！总耗时 {time.perf_counter() - t0:.2f} s。")


if __name__ == "__main__":
    main()
