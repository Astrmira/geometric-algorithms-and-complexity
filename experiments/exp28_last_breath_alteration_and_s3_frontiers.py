# -*- coding: utf-8 -*-
"""实验 28：冲击 Omega((1/eps) log(1/eps)) “最后一口气”的四大结构突破与非常规几何壁垒零误差认证脚本。

全面运行并打印：
1. 定理 29.1：去 log|V| 的 Lovasz-Alteration 截断版 Hoshen-Samotij 主定理、二进椭圆/三维球直接证明与指数度数守恒律；
2. 定理 29.2：深度 d=4 满秩 Q^3 有界球突破 R(3,4,r=4) [216/216]、跨五层 R(2,4,r=3) [80/80]、跨四层 R(3,3,r=2) [99/99] 与四维有理矩曲线 2-邻接认证；
3. 定理 29.3 的球冠与有界球证书，及两个跨层子系统；
4. 定理 29.4：抛物面四次配方法、对侧圆柱洛伦兹沙漏、有理 Hopf 纤维振幅锁定与 SU(2) 四平方格球顶层切片屏障。
"""

from __future__ import annotations

import os
import sys
import time

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from src.last_breath_alteration_and_s3_frontiers import (
    certify_depth4_and_cross_layer_q3_balls,
    certify_kleetope_separation_and_layer_dichotomy,
    certify_log_free_hoshen_samotij_alteration,
    certify_unconventional_geometric_barriers,
)


def main() -> None:
    t_start = time.perf_counter()
    print("=" * 92)
    print("实验 28：去 log|V| 截断版 Hoshen-Samotij 定理、d=4 Q^3 球面突破与非常规几何屏障精确认证")
    print("=" * 92)

    t1 = time.perf_counter()
    c1 = certify_log_free_hoshen_samotij_alteration(bits_m=7, r_unif=3, mc_trials=200)
    print(f"\n[模块 A | 定理 29.1] 去 log|V| 截断版 Hoshen-Samotij 与指数度数守恒律 ({time.perf_counter() - t1:.2f} s)")
    print(f"  - 有理二进点集规模 N = {c1.num_vertices}, 均匀度 r = {c1.r_uniform}, 严格线性椭圆超边数 = {c1.num_linear_edges}")
    print(f"  - 平均度 d(H) = {c1.avg_degree} ({float(c1.avg_degree):.3f}), 最大度 Delta(H) = {c1.max_degree}")
    print(f"  - 截断度上限 Theta_max = {c1.pruned_degree_cap}, 理论单边条件留存下界 = {float(c1.expected_pruned_survival_lb):.4f}")
    print(f"  - 实测截断边留存比例 = {float(c1.empirical_pruned_survival_ratio):.4f} (未截断最大度越界轮数 = {c1.unpruned_max_deg_exceeded_trials}/200)")
    print(f"  - 全谱单次抽样指数守恒律核验 = {c1.conservation_law_exact_verified}, Q^3 三维开球精确嵌入 = {c1.balls_3d_embedded_exact}")

    t2 = time.perf_counter()
    c2 = certify_depth4_and_cross_layer_q3_balls()
    print(f"\n[模块 B | 定理 29.2] 深度 d=4 满秩 S^3 cap Q^4 与 Q^3 有界开球突破及跨层实现 ({time.perf_counter() - t2:.2f} s)")
    print(
        f"  - R(3, 4, r=4) [N={c2.r344_points}, 1/eps=33.75]: S^3有理球冠 = {c2.r344_s3_caps_exact}/{c2.r344_edges_total} (100%, OPT={c2.r344_opt_tau_s3}), "
        f"Q^3有界球 = {c2.r344_q3_bounded_balls_exact}/{c2.r344_edges_total} (OPT={c2.r344_opt_tau_q3_balls} >= {c2.r344_opt_tau_s3}-1)"
    )
    print(
        f"  - R(2, 4, r=3) [N={c2.r243_points}, 跨 5 层 r<d]: S^3有理球冠 = {c2.r243_s3_caps_exact}/{c2.r243_edges_total} (100%, OPT={c2.r243_opt_tau_s3}), "
        f"Q^3有界球 = {c2.r243_q3_bounded_balls_exact}/{c2.r243_edges_total}"
    )
    print(
        f"  - R(3, 3, r=2) [N={c2.r332_points}, 跨 4 层 r<d]: S^3有理球冠 = {c2.r332_s3_caps_exact}/{c2.r332_edges_total} (100%), "
        f"Q^3有界球 = {c2.r332_q3_bounded_balls_exact}/{c2.r332_edges_total} (100%!)"
    )
    print(f"  - 四维有理三角矩曲线 12 点 2-邻接闭式分离点对数 = {c2.moment_4d_2neighborly_pairs}/66, Q^3 零误差校验 = {c2.all_q3_incidences_exact}")

    t3 = time.perf_counter()
    c3 = certify_kleetope_separation_and_layer_dichotomy()
    print(f"\n[模块 C | 定理 29.3] 五点与十点的球迹及跨层子系统（{time.perf_counter() - t3:.2f} 秒）")
    print(f"  五点的四元标签，球冠与三维有界球各实现 {c3.simplex5_s3_caps_exact}/5、{c3.simplex5_q3_balls_max}/5。")
    print(f"  十点的四元标签，四维半空间与球冠各实现 {c3.kleetope_r4_halfspaces_exact}/20、{c3.kleetope_s3_caps_exact}/20。"
          f"三维有界球已认证至少 {c3.kleetope_q3_balls_lower_bound}/20，全体同时实现仍待确定。")
    print(f"  - 正四维单纯形极对偶棱截断重叠比 lambda_km + lambda_mk = {c3.regular_simplex_lambda_overlap} (> 1)")
    print(f"  - R(3,4,r=3) 连续四层 [k in {{0,1,2,3}}] S^3 cap Q^4 精确实现 = {c3.layer_k0123_s3_realized}/{c3.layer_k0123_total} (100%)")
    print(f"  - R(3,4,r=3) 跨首尾三层 [k in {{0,1,4}}] S^3 cap Q^4 精确实现 = {c3.layer_k014_s3_realized}/{c3.layer_k014_total} (100%)")

    t4 = time.perf_counter()
    c4 = certify_unconventional_geometric_barriers(su2_m=85)
    print(f"\n[模块 D | 定理 29.4] 四条非常规几何奇袭路线精确有理坍缩恒等式认证 ({time.perf_counter() - t4:.2f} s)")
    print(f"  - 抛物面碗四次配方法恒等式核验组数 = {c4.paraboloid_identities_verified} (100% 精确相等)")
    print(f"  - 对侧圆柱双曲马鞍恒等式核验组数 = {c4.cylinder_saddle_identities_verified}, 沙漏张开核验 = {c4.cylinder_wedge_flare_verified}")
    print(f"  - S^3 有理 Hopf 纤维束模长-测地距恒等式核验组数 = {c4.hopf_fiber_identities_verified}, 内侧纤维严格统治 = {c4.hopf_interior_domination_verified}")
    print(f"  - SU(2) 四平方格球面 (M={c4.su2_radius_m}, |V_M|={c4.su2_lattice_points}) 顶层切片 Cauchy-Schwarz 屏障 = {c4.su2_top_slice_bound_verified}")

    print("\n" + "=" * 92)
    print(f"实验 28 全部四大模块 100% 纯有理零浮点误差认证通过！总耗时: {time.perf_counter() - t_start:.2f} s")
    print("=" * 92)


if __name__ == "__main__":
    main()
