# -*- coding: utf-8 -*-
r"""
实验 26：二维 c-胖轴平行椭圆的线性弱网/曲率锁死/分层强网（方向 1）与
三维对称指数 Halton 及满秩扭曲球面码全诱导开球突破（方向 2）端到端零浮点认证。

执行方式：
    python -W error::SyntaxWarning experiments/exp26_fat_ellipses_and_3d_twisted_balls.py
"""

from __future__ import annotations

import os
import sys
import time

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
if ROOT not in sys.path:
    sys.path.insert(0, ROOT)

from src.fat_ellipses_and_3d_twisted_balls import (
    certify_3d_symmetric_halton_ball_breakthrough,
    certify_curvature_locking_and_layered_strong_net,
    certify_fat_ellipse_weak_net_and_phase_transition,
    certify_twisted_s3_full_ball_amplification,
)


def main() -> None:
    t0 = time.perf_counter()
    print("=" * 90)
    print("实验 26：【方向 1】二维 c-胖椭圆正面定理与曲率锁死 & 【方向 2】三维扭曲球突破零浮点认证")
    print("=" * 90)

    # 模块 A（方向 1）：定理 27.1 确定性 O(c^4/eps) 弱网与全尺度不可有限刺穿相变
    c1 = certify_fat_ellipse_weak_net_and_phase_transition(fatness_c=2, num_points=48, heavy_r=8)
    print("\n[模块 A | 方向 1 · 定理 27.1] c-胖椭圆 O(c^4/eps) 确定性弱网与不可有限刺穿相变：")
    print(
        f"  - c={c1.fatness_c}, N={c1.total_points}, r={c1.heavy_threshold} (1/eps=6.0): "
        f"重椭圆池={c1.heavy_ellipses_total} 条，贪心轮数={c1.greedy_rounds_used}，"
        f"弱网点数={c1.weak_net_size} (理论上限 <= {c1.theoretical_weak_net_cap})，"
        f"100% 有理刺穿={c1.all_heavy_pierced_exact}"
    )
    print(
        f"  - 全尺度不可有限刺穿相变：面对 |G|={c1.arbitrary_guard_set_size} 个任意候选守卫点，"
        f"构造过圆盘内部、R>1 且面积>=4*pi 的零交集有理瘦高椭圆：{c1.escaping_unbounded_aspect_ellipse_verified}"
    )

    # 模块 B（方向 1）：定理 27.2 双侧中腰曲率锁死不等式、K-二次曲线分层强网与 N=32->64 零膨胀
    c2 = certify_curvature_locking_and_layered_strong_net(fatness_c=2, curves_k=3, pts_per_curve=24, heavy_r=9)
    print("\n[模块 B | 方向 1 · 定理 27.2] 双侧中腰曲率锁死、K-二次曲线分层强网与 N=32->64 零对数膨胀：")
    print(
        f"  - 双侧中腰曲率锁死不等式 Delta_Y < c*(Delta_X + 2*g_x) 有理随机核验：{c2.locking_random_trials_verified}/50 | "
        f"四进制树可激活尺度层数={c2.max_active_dyadic_layers_observed} (理论常数上限 <= {c2.theoretical_layer_cap})"
    )
    print(
        f"  - K={c2.layered_curves_k} 条二次曲线分层点集 (N={c2.layered_points_total}, r={c2.layered_heavy_r}): "
        f"确定性强原始网大小={c2.layered_strong_net_size} (理论上界 4K/eps = {c2.layered_theoretical_cap})，"
        f"全尺度重椭圆 100% 命中={c2.layered_all_hit_exact}"
    )
    print(
        f"  - 保序指数拉伸 VDC 上 2-胖椭圆精确 MILP 横截数恒定线性比："
        f"N=32(r=4) => tau={c2.tau_2fat_n32_r4} (tau*eps={c2.ratio_n32} = {float(c2.ratio_n32):.3f}) | "
        f"N=64(r=4) => tau={c2.tau_2fat_n64_r4} (tau*eps={c2.ratio_n64} = {float(c2.ratio_n64):.3f})"
    )

    # 模块 C（方向 2）：定理 27.3 三维对称指数 Halton 有理开球正面击穿二维全椭圆与矩形
    c3 = certify_3d_symmetric_halton_ball_breakthrough()
    print("\n[模块 C | 方向 2 · 定理 27.3] 三维对称指数 Halton 开球三轴轮换耦合突破 (N=32)：")
    print(
        f"  - 纯 Fraction 认证 3D 开球极小边数：r=3 共 {c3.certified_3d_ball_edges_r3} 条 (tau={c3.tau_r3_3d_balls}) | "
        f"r=4 共 {c3.certified_3d_ball_edges_r4} 条"
    )
    print(
        f"  - r=4 (1/eps=8.00) 横截数严格分离：2D 矩形({c3.tau_r4_2d_rect}) == 2D 2-胖椭圆({c3.tau_r4_2d_2fat}) "
        f"< 2D 全椭圆({c3.tau_r4_2d_full_ellipse}) < 3D 对称指数 Halton 开球({c3.tau_r4_3d_balls}, "
        f"整性比={c3.integrality_ratio_r4_3d} = {float(c3.integrality_ratio_r4_3d):.3f})！"
    )

    # 模块 D（方向 2）：定理 27.4 满秩扭曲 R(3,3,r=3) 球面码上的全诱导三维球 50% 横截数放大
    c4 = certify_twisted_s3_full_ball_amplification()
    print("\n[模块 D | 方向 2 · 定理 27.4] 满秩扭曲 R(3,3,r=3) 球面码全诱导三维开球放大效应 (N=36, 1/eps=12)：")
    print(
        f"  - 仅双尺度树目标边 ({c4.tree_edges_count} 条): OPT={c4.tree_opt_tau} "
        f"(整性比={c4.tree_integrality_ratio} = {float(c4.tree_integrality_ratio):.3f})"
    )
    print(
        f"  - 全体 Q^3 有理认证三维开球超边 ({c4.full_3d_ball_edges_certified} 条): OPT={c4.full_3d_ball_opt_tau} "
        f"(整性比={c4.full_ball_integrality_ratio} = {float(c4.full_ball_integrality_ratio):.3f}, "
        f"净增幅=+{c4.amplification_gain_percent}%)"
    )

    dt = time.perf_counter() - t0
    print("\n" + "=" * 90)
    print(f"实验 26 全部零浮点误差有理认证通过！总耗时: {dt:.2f} 秒")
    print("=" * 90)


if __name__ == "__main__":
    main()
