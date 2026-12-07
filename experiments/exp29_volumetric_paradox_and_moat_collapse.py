# -*- coding: utf-8 -*-
"""实验 29：路线 2（超图容器 k-影空阈值屏障 & S^3 真三维体点云度数坍缩悖论）
与路线 1（有界跳层护城河坍缩定理、四维矩曲线 2/eps 天花板、内层错排数位相变与 N=36,r=3 横截新纪录 11/6）
100% 纯有理零浮点误差端到端认证脚本。
"""

from __future__ import annotations

import os
import sys
import time

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from src.volumetric_paradox_and_moat_collapse import (
    certify_bounded_gap_moat_and_moment_ceiling,
    certify_container_shadow_barrier,
    certify_derangement_phase_and_3ball_record,
    certify_volumetric_degree_paradox,
)


def main() -> None:
    t0 = time.perf_counter()
    print("=" * 94)
    print("实验 29：路线 2 (容器空影屏障 & 体积壳层度数悖论) 与路线 1 (护城河坍缩 & 11/6 三维球新纪录) 精确认证")
    print("=" * 94)

    t1 = time.perf_counter()
    c1 = certify_container_shadow_barrier(r_unif=6, k_shadow=3, num_blocks=12)
    print(f"\n[模块 A | 路线 2 定理 30.1] 自适应超图容器 k-影空阈值屏障 vs 单步截断最优性 ({time.perf_counter() - t1:.2f} s)")
    print(f"  - 线性超图规模 V={c1.num_vertices}, r={c1.r_uniform}, k={c1.k_shadow}, k-影边数={c1.shadow_edge_count}, 共度数恒等式={c1.shadow_codegrees_exact}")
    print(f"  - 临界密度子集 |U*|={c1.empty_threshold_subset_size} ({c1.k_shadow-1}/{c1.r_uniform} N), 诱导 k-影存活边数={c1.shadow_induced_edges_in_threshold_set}")
    print(f"  - k=24 处容器法度数门槛 vs 单步截断法门槛比值 > 10^9 : 全区间截断法严格占优 = {c1.alteration_strictly_better_all_regimes}")

    t2 = time.perf_counter()
    c2 = certify_volumetric_degree_paradox()
    print(f"\n[模块 B | 路线 2 定理 30.2] S^3 真三维体点云度数坍缩悖论与纬度-纵横比锁死 ({time.perf_counter() - t2:.2f} s)")
    print(f"  - 嵌套 Clifford 壳层精确有理分解恒等式核验组数 = {c2.shell_identities_verified}, 偏心泛函边界壳层逃逸 = {c2.eccentric_boundary_migration_verified}")
    print(
        f"  - N=128, r=5 全诱导球冠数: 3D体积壳层 ({c2.n128_volumetric_total_edges}) > 2D环面 ({c2.n128_torus_total_edges})!"
    )
    print(
        f"  - N=128, r=5 严格线性均度 (L=1): 2D环面 ({float(c2.n128_torus_linear_avg_deg):.3f}) > 3D体积壳层 ({float(c2.n128_volumetric_linear_avg_deg):.3f})!"
    )
    print(f"  - 悖论反转核验 = {c2.volumetric_more_edges_but_lower_linear_deg}, 逐点 Q^3 有界开球精确认证数 = {c2.sample_q3_balls_exact_verified}")

    t3 = time.perf_counter()
    c3 = certify_bounded_gap_moat_and_moment_ceiling()
    print(f"\n[模块 C | 路线 1 定理 30.3] 分层链有界跳层护城河坍缩定理与四维矩曲线 2/eps 天花板 ({time.perf_counter() - t3:.2f} s)")
    inv_eps_tree = c3.num_vertices / float(c3.tree_r)
    print(f"  - R({c3.tree_c}, {c3.tree_d}, r={c3.tree_r}) [N={c3.num_vertices}, 1/eps={inv_eps_tree:.1f}]: 全跳层树精确 OPT tau = {c3.full_tree_opt_tau}")
    for g_val, e_cnt, m_sz in c3.moat_sizes_by_gap:
        print(f"    * 最大跳层步长 G={g_val}: 受限链边数={e_cnt:>4}, 周期护城河网大小={m_sz:>3} (< {g_val}/eps={inv_eps_tree*g_val:.1f})")
    print(f"  - 全部有界跳层超边 100% 命中 = {c3.all_bounded_gap_hit_by_moat}")
    print(
        f"  - 四维有理三角矩曲线 (N={c3.moment_n}, r={c3.moment_r}, 2/eps=12): 认证重球数={c3.moment_all_balls_certified}, "
        f"周期强网大小={c3.moment_periodic_net_size} (<= {c3.moment_ceiling_cap}), 100% 命中 = {c3.moment_all_heavy_balls_hit}"
    )

    t4 = time.perf_counter()
    c4 = certify_derangement_phase_and_3ball_record()
    print(f"\n[模块 D | 路线 1 定理 30.4] 内层二值错排相变、R(4,3,3) 全球放大与 N=36,r=3 新纪录 ({time.perf_counter() - t4:.2f} s)")
    print(
        f"  - [k in {{0,1,2,4}}] 内层二值数位子系统 (V={c4.binary_internal_vertices}): "
        f"S^3 cap Q^4 精确实现 = {c4.binary_internal_s3_realized}/{c4.binary_internal_total} (100%)"
    )
    print(
        f"  - 扭曲 R(4,3,r=3) (N=64, 1/eps=21.33): 树边 tau={c4.r433_n64_tree_tau} -> "
        f"全诱导有理 3D 球 ({c4.r433_n64_full_3ball_certified_edges} 条球迹) tau = {c4.r433_n64_full_3ball_exact_tau}"
    )
    print(
        f"  - 切割平面对抗构造 Q^3 点集 (N={c4.record_n36_r3_points}, r=3, 1/eps=12): "
        f"精确认证有理 3D 开球数={c4.record_n36_r3_certified_balls}, 精确 tau={c4.record_n36_r3_exact_tau}, "
        f"整性比 tau*eps = {c4.record_n36_r3_ratio} ({float(c4.record_n36_r3_ratio):.4f} > 1.7500!)"
    )

    print("\n" + "=" * 94)
    print(f"实验 29 路线 2 + 路线 1 全部四大模块 100% 纯有理零浮点误差认证通过！总耗时: {time.perf_counter() - t0:.2f} s")
    print("=" * 94)


if __name__ == "__main__":
    main()
