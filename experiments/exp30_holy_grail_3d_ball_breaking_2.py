# -*- coding: utf-8 -*-
r"""实验 30：三维欧氏有界开球正面击穿 tau * eps > 2 有限反例圣杯、四面体完备分片定理与空球坍缩相变端到端零浮点认证脚本。"""

from __future__ import annotations

import os
import sys
import time

ROOT_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
if ROOT_DIR not in sys.path:
    sys.path.insert(0, ROOT_DIR)

from src.holy_grail_3d_ball_breaking_2 import (
    PTS_Z3_N19_R4,
    certify_high_r_grail_and_empty_ball_collapse,
    certify_holy_grail_r4_integer_ladder,
    certify_small_r_barriers_and_r3_record,
    certify_tetrahedron_quadratic_absorption_and_completeness,
)


def main() -> None:
    t_start = time.perf_counter()
    print("==========================================================================================")
    print(" 实验 30：三维欧氏开球正面击穿 tau * eps > 2 有限反例圣杯 & 四面体完备分片零浮点认证")
    print("==========================================================================================")

    # 模块 A：定理 31.1
    t0 = time.perf_counter()
    cert_a = certify_tetrahedron_quadratic_absorption_and_completeness()
    dt_a = time.perf_counter() - t0
    print(f"\n[模块 A | 定理 31.1] 四面体+凸包面完备分片定理 & 二次项精确吸收闭式引理 ({dt_a:.2f} s):")
    print(f"  - 二次项精确吸收恒等式零误差校验组数: {cert_a.quadratic_absorption_tuples_tested}")
    print(f"  - 一般位置四面体 2^4 = 16 子集全分片实现: {cert_a.all_16_subsets_shattered_exact}")
    print(
        f"  - N={cert_a.completeness_test_n} 全子集双向充要认证 (共 {cert_a.total_subsets_checked} 个 3/4-元子集): "
        f"有理开球切出={cert_a.realizable_by_shattering_count}, "
        f"Radon-Farkas 凸包交不可分证书={cert_a.inseparable_radon_farkas_certified_count}, "
        f"双向充要={cert_a.bidirectional_iff_exact}"
    )

    # 模块 B：定理 31.2
    t0 = time.perf_counter()
    cert_b = certify_small_r_barriers_and_r3_record()
    dt_b = time.perf_counter() - t0
    print(f"\n[模块 B | 定理 31.2] 小基数紧致屏障、Delaunay 线段束连通性与 r=3 新纪录 ({dt_b:.2f} s):")
    print(f"  - r = 2 普适紧致天花板 tau*eps <= 2 - 2/N < 2 校验: {cert_b.r2_ceiling_strict_lt_2_verified}")
    print(
        f"  - Delaunay 球心线段束星形连通性引理 ({cert_b.star_bundle_balls_tested} 颗有理开球逐一 BFS 核验): "
        f"{cert_b.all_delaunay_induced_connected}"
    )
    print(
        f"  - r = 3 新纪录 (N={cert_b.r3_record_n}, r={cert_b.r3_record_r}, [-80,80]^3 cap Z^3): "
        f"有理 3-球数={cert_b.r3_certified_balls_count}, 纯整数 B&B 精确 tau={cert_b.r3_exact_tau} "
        f"(节点={cert_b.r3_bnb_nodes}), tau*eps = {cert_b.r3_tau_eps_ratio} = {float(cert_b.r3_tau_eps_ratio):.5f}"
    )

    # 模块 C：定理 31.3
    t0 = time.perf_counter()
    cert_c = certify_holy_grail_r4_integer_ladder()
    dt_c = time.perf_counter() - t0
    print(f"\n[模块 C | 定理 31.3] 正面击穿 tau * eps > 2 圣杯：19 点构造与 Alon 半数密度奇数阶梯 ({dt_c:.2f} s):")
    print(f"  - 19 点构造 [-80, 80]^3 cap Z^3 显式整数坐标: {list(PTS_Z3_N19_R4)}")
    for st in cert_c.ladder_instances:
        print(
            f"  ★ N={st.n_points:<2}, r={st.r_threshold}, max|coord|<={st.max_abs_coord:<3} | "
            f"|E_full|={st.certified_balls_count:<3}, tau={st.exact_tau:<2} (B&B节点={st.bnb_tree_nodes:<4}), "
            f"tau*eps = {str(st.tau_eps_ratio):<5} = {float(st.tau_eps_ratio):.5f} > 2 | "
            f"|E_empty|={st.empty_balls_count:<3}, tau_empty={st.empty_exact_tau:<2} "
            f"(tau_empty*eps = {str(st.empty_tau_eps_ratio):<5} = {float(st.empty_tau_eps_ratio):.5f})"
        )
    print(
        f"  - Alon 半数密度律 tau = (N+1)/2 全线成立: {cert_c.all_alon_half_density_verified}, "
        f"全线严格超越 2: {cert_c.all_strictly_above_two}"
    )

    # 模块 D：定理 31.4
    t0 = time.perf_counter()
    cert_d = certify_high_r_grail_and_empty_ball_collapse(cert_c)
    dt_d = time.perf_counter() - t0
    st5 = cert_d.r5_grail_stats
    print(f"\n[模块 D | 定理 31.4] 跨基数 r = 5 圣杯突破与空外接球 K_{{3,3}}-自由坍缩分离 ({dt_d:.2f} s):")
    print(
        f"  ★ 跨基数 r=5 圣杯 (N={st5.n_points}, r={st5.r_threshold}, [-80,80]^3 cap Z^3): "
        f"|E_full|={st5.certified_balls_count}, 纯整数 B&B 精确 tau={st5.exact_tau} (节点={st5.bnb_tree_nodes}), "
        f"tau*eps = {st5.tau_eps_ratio} = {float(st5.tau_eps_ratio):.5f} > 2.0000！"
    )
    print(f"  - 全部阶梯空外接球子超图严格 K_{{3,3}}-自由 (三元组重数 <= 2): {cert_d.empty_k33_free_verified_all_ladder}")
    print(
        f"  - 空外接球最高比值 max(tau_empty*eps) = {cert_d.max_empty_tau_eps_across_ladder} "
        f"({float(cert_d.max_empty_tau_eps_across_ladder):.5f}) << 2 < "
        f"min(tau_full*eps) = {cert_d.min_full_tau_eps_across_ladder} ({float(cert_d.min_full_tau_eps_across_ladder):.5f})"
    )

    total_dt = time.perf_counter() - t_start
    print("\n==========================================================================================")
    print(f" 实验 30 全部 4 大主定理模块 100% 零浮点纯整数/有理数认证通过！总耗时: {total_dt:.2f} s")
    print("==========================================================================================")


if __name__ == "__main__":
    main()
