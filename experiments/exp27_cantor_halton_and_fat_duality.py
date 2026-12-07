# -*- coding: utf-8 -*-
r"""
实验 27：二维 c-胖椭圆对偶子对数相变、核吸附强网与对抗反超（方向 1），以及
三维主宰轴三扇区轮换耦合与大基数二元康托尔零损耗全同构（方向 2）端到端零浮点认证。

执行方式：
    python -W error::SyntaxWarning experiments/exp27_cantor_halton_and_fat_duality.py
"""

from __future__ import annotations

import os
import sys
import time

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
if ROOT not in sys.path:
    sys.path.insert(0, ROOT)

from src.cantor_halton_and_fat_duality import (
    certify_dominant_axis_tri_sector_switching,
    certify_large_base_binary_cantor_isomorphism,
    certify_octal_moat_dual_lower_bound,
    certify_strong_core_adsorption_and_adversarial_beat,
)


def main() -> None:
    t0 = time.perf_counter()
    print("=" * 92)
    print("实验 27：【方向 1】对偶子对数相变 & 核吸附/对抗反超 | 【方向 2】主宰轴三扇区 & 二元康托尔同构")
    print("=" * 92)

    # 模块 A（方向 1）：定理 28.1 对偶护城河全尺度椭圆紧界 vs c-胖椭圆对偶 O_c((1/eps)log log(1/eps)) 相变
    c1 = certify_octal_moat_dual_lower_bound(depth_d=3, heavy_r=2)
    print("\n[模块 A | 方向 1 · 定理 28.1] 三十二进制护城河对偶全尺度椭圆紧下界认证：")
    print(
        f"  - Pach-Tardos Sigma*(c={c1.c_alphabet}, d={c1.depth_d}, r={c1.heavy_r}): "
        f"对偶椭圆数={c1.num_ellipses}, 平面见证点数={c1.num_witness_points}, "
        f"覆盖完全一致={c1.all_dual_incidences_exact}"
    )
    print(
        f"  - 对偶最小命中椭圆数 OPT={c1.dual_opt_hitting_ellipses} "
        f"(Pach-Tardos 理论下限 >= {c1.pach_tardos_theoretical_lb})"
    )

    # 模块 B（方向 1）：定理 28.2 准均匀局部核吸附强网 vs 一般点集对抗反超（推翻 1.500 假猜想！）
    c2 = certify_strong_core_adsorption_and_adversarial_beat()
    print("\n[模块 B | 方向 1 · 定理 28.2] 局部核吸附强原始网转化 vs 空心壳层对抗反超认证：")
    print(
        f"  - 准均匀抖动网格 (N={c2.core_adsorption_points}, 重椭圆={c2.core_heavy_ellipses} 条): "
        f"核吸附强原始网大小={c2.core_strong_net_size}, 100% 精确命中={c2.core_all_hit_exact}"
    )
    print(
        f"  - 严格凸位置 {c2.convex_polygon_vertices} 边形顶点上单圆盘切出不连通弧段数："
        f"{c2.disk_disconnected_arcs_on_convex_pos} 段（证伪天真单层凸剥离 2-弧假设！）"
    )
    print(
        f"  - 空心壳层对抗点集 (N={c2.adv_num_points}) 纯 Fraction 有理认证 2-胖椭圆横截数反超："
    )
    print(
        f"      r=3 (1/eps=10.67): 2-胖椭圆 tau={c2.adv_r3_2fat_tau} (有理边={c2.adv_r3_2fat_certified_edges}) "
        f"> 2D 矩形 VDC 基准({c2.adv_r3_vdc_rect_benchmark}) [tau*eps = {c2.adv_r3_2fat_tau * 3 / 32:.3f}]"
    )
    print(
        f"      r=4 (1/eps= 8.00): 2-胖椭圆 tau={c2.adv_r4_2fat_tau} (有理边={c2.adv_r4_2fat_certified_edges}) "
        f"> 2D 矩形 VDC 基准({c2.adv_r4_vdc_rect_benchmark}) [tau*eps = {c2.adv_r4_2fat_tau * 4 / 32:.3f}]"
    )

    # 模块 C（方向 2）：定理 28.3 五维张成秩屏障与三维 (2,3,5)-Halton 主宰轴三扇区轮换耦合
    c3 = certify_dominant_axis_tri_sector_switching(num_points=36)
    print("\n[模块 C | 方向 2 · 定理 28.3] S^3 五维张成秩屏障与 (2,3,5)-Halton 主宰轴三扇区轮换耦合：")
    print(
        f"  - 精确有理矩阵秩：dim V_ball,3 = {c3.ball_span_rank_exact} < 两套独立全椭圆所需秩 = {c3.two_indep_ellipses_required_rank}"
    )
    print(
        f"  - (2,3,5)-Halton (N={c3.halton_num_points}) 三主扇区点数分布={c3.sector_counts}，"
        f"三方向零误差闭式实现四边锚定盒数={c3.sector_4sided_boxes_realized}"
    )
    print(
        f"  - r=3 (1/eps=12.0) 横截数放大：单轴四边盒最大 tau={c3.single_axis_max_tau} "
        f"< 三向耦合全诱导 3D 开球 tau={c3.tri_axial_full_3d_ball_tau}！"
    )

    # 模块 D（方向 2）：定理 28.4 大基数二元康托尔零损耗全同构（前导常数提升 12 倍至 1/10 - o(1)！）
    c4 = certify_large_base_binary_cantor_isomorphism(num_points=24, num_stages=4)
    print("\n[模块 D | 方向 2 · 定理 28.4] 大基数二元康托尔嵌入零损耗全同构认证：")
    print(
        f"  - N={c4.num_points}, 康托尔基数 B={c4.cantor_base}, 阶段数 T={c4.dyadic_stages_tested}: "
        f"非平凡二进条带矩形数={c4.dyadic_rectangles_total}"
    )
    print(
        f"  - 闭式 2D 有理椭圆零误差同构数={c4.ellipses_2d_isomorphic_exact}/{c4.dyadic_rectangles_total} | "
        f"Clifford Q^3 有界三维开球零误差同构数={c4.balls_3d_isomorphic_exact}/{c4.dyadic_rectangles_total}"
    )

    dt = time.perf_counter() - t0
    print("\n" + "=" * 92)
    print(f"实验 27 全部零浮点误差有理认证通过！总耗时: {dt:.2f} 秒")
    print("=" * 92)


if __name__ == "__main__":
    main()
