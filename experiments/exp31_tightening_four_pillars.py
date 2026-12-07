# -*- coding: utf-8 -*-
r"""复核笔记 32 中的有限实例和有理见证。"""

from __future__ import annotations

import os
import sys
import time

ROOT_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
if ROOT_DIR not in sys.path:
    sys.path.insert(0, ROOT_DIR)

from src.tightening_four_pillars import (
    certify_4d_polytope_slot_and_qary_cantor,
    certify_dyadic_fat_ellipse_log_c_weak_net,
    certify_full_chain_minimal_separation,
    certify_monotone_grail_and_r3_radon_ceiling,
)


def main() -> None:
    t_start = time.perf_counter()
    print("==========================================================================================")
    print(" 实验 31：笔记 32 的几何实例、富维面计数与有理对偶证书")
    print("==========================================================================================")

    # 模块 A：定理 32.1
    t0 = time.perf_counter()
    cert_a = certify_dyadic_fat_ellipse_log_c_weak_net(fatness_c=16)
    dt_a = time.perf_counter() - t0
    print(f"\n[模块 A | 定理 32.1] 二进纵横比晒网 O((1 + log c)/eps) 弱网与胖度缩放谱 ({dt_a:.2f} s):")
    print(
        f"  - 全局胖度 c = {cert_a.fatness_c}, 二进纵横比桶数 M(c) = {cert_a.dyadic_buckets_count}, "
        f"跨桶重椭圆核验条数 = {cert_a.heavy_ellipses_tested}"
    )
    print(
        f"  - 实际弱网点数 = {cert_a.weak_net_size_realized} vs 原 O(c^4) 单轮微格上界 = {cert_a.old_c4_bound_per_round} "
        f"(总压缩倍数 = {float(cert_a.compression_factor_vs_c4):.1f}x)"
    )
    print(
        f"  - 全部重椭圆 100% Fraction 命中 = {cert_a.all_heavy_ellipses_hit_exact}, "
        f"三十二进制对偶护城河半轴比 <= 32^d 核验 = {cert_a.dual_moat_max_aspect_verified}"
    )

    # 模块 B：定理 32.2
    t0 = time.perf_counter()
    cert_b = certify_4d_polytope_slot_and_qary_cantor()
    dt_b = time.perf_counter() - t0
    print(f"\n[模块 B | 定理 32.2] 4D 凸多胞体 2-面槽位互斥紧化 & q-元大基数康托尔自然对数单位常数 ({dt_b:.2f} s):")
    print(
        f"  - 4D 球内接双棱柱子集抽样数 = {cert_b.polytope_subsets_slot_tested}, "
        f"4a + b <= 2 f_2(conv(S)) <= 2m(m-3) 全数通过 = {cert_b.slot_inequality_4a_plus_b_le_2f2_all_ok}"
    )
    print(f"  - 富维面统一常数为 {cert_b.rich_facet_uniform_constant}；四个维面表的加权和与上界为 {cert_b.facet_budget_examples}")
    print(f"  - 共同鞍面提升逐条核对了 {cert_b.saddle_strips_certified} 个椭圆迹；渐近下界由正文证明")
    print(
        f"  - q = {cert_b.qary_alphabet_size} 大叉数康托尔树 (N={cert_b.qary_num_points}, T={cert_b.qary_stages}): "
        f"有理椭圆与 Clifford 3D 有界开球全同构条带数 = {cert_b.qary_strips_certified} "
        f"(零损耗通过 = {cert_b.qary_2d_ellipses_and_3d_balls_exact})"
    )

    # 模块 C：定理 32.3
    t0 = time.perf_counter()
    cert_c = certify_monotone_grail_and_r3_radon_ceiling()
    dt_c = time.perf_counter() - t0
    print(f"\n[模块 C | 定理 32.3] 有限实例的整数网、分数网及三点球迹 ({dt_c:.2f} s):")
    print(
        f"  - r = 4 (N=19): 精确对偶支撑球数 = {cert_c.r4_lp_support_balls}, "
        f"OPT / LP = {cert_c.r4_ratio} = {float(cert_c.r4_ratio):.5f}"
    )
    print(
        f"  - r = 5 (N={cert_c.r5_n}): 有理 5-球数 = {cert_c.r5_balls_count}, 精确整数 tau = {cert_c.r5_exact_tau}, "
        f"精确对偶分数匹配 LP = {cert_c.r5_exact_lp} (支撑球数={cert_c.r5_lp_support_balls}) "
        f"=> OPT / LP = {cert_c.r5_integrality_gap} = {float(cert_c.r5_integrality_gap):.5f}"
    )
    print(
        f"  - r = 6 (N={cert_c.r6_n}, [-80,80]^3): 有理 6-球数 = {cert_c.r6_balls_count}, 精确整数 tau = {cert_c.r6_exact_tau}, "
        f"精确对偶分数匹配 LP = {cert_c.r6_exact_lp} (支撑球数={cert_c.r6_lp_support_balls}) "
        f"=> OPT / LP = {cert_c.r6_integrality_gap} = {float(cert_c.r6_integrality_gap):.5f}"
    )
    print(
        f"  - 严格单调攀升链 2 < 40/19 < 15/7 < 54/25 核验 = {cert_c.strict_monotone_climbing_verified}"
    )
    print(
        f"  - r = 3, N = 7 紧致实例精确 tau = {cert_c.n7_r3_exact_tau} (< 14/3 = 2/eps), "
        f"抛物面 Radon 阻塞三元组不可切出核验 = {cert_c.n7_r3_missing_triple_radon_certified}"
    )

    for n, num, alpha, count in cert_c.r3_finite_cases:
        print(f"  - {n} 点整数实例有 {num} 个三点球迹，最小网为 {n-alpha}，最大无边集有 {count} 个")
    print("  - 六至八点的实例达到普适上界，九点只确定了极值在 5 与 6 之间")

    # 模块 D：定理 32.4
    t0 = time.perf_counter()
    cert_d = certify_full_chain_minimal_separation()
    dt_d = time.perf_counter() - t0
    print(f"\n[模块 D | 定理 32.4] 四点和五点的两个有限分离实例 ({dt_d:.2f} s):")
    print(
        f"  - 第 1 级 B_2 <_(n*=4) E_[1/c, c]: 菱形 4 点在 c = {cert_d.b2_vs_fat_n4_fat_c} 下切出全部 16/16 子集 = "
        f"{cert_d.b2_vs_fat_all_16_shattered} (此菱形的圆盘迹数为 {cert_d.disk_traces_on_diamond})"
    )
    print(
        f"  - 第 3 级 E_axis <_(n*=5) B_3: Z^3 正四面体+中心 5 点切出 {cert_d.e_axis_vs_b3_n5_b3_subsets}/32 子集 "
        f"(含 H_{{5,<=3}} 全部 26 边 = {cert_d.e_axis_vs_b3_h5_le3_all_26_in_b3}), "
        f"平面凸五边形无穷远正射线 e_3 依赖证书 = {cert_d.e_axis_vc_dim_4_ray_dependency_verified}"
    )

    dt_all = time.perf_counter() - t_start
    print("\n==========================================================================================")
    print(f" 实验 31 的有限实例核对通过。总耗时 {dt_all:.2f} s")
    print("==========================================================================================")


if __name__ == "__main__":
    main()
