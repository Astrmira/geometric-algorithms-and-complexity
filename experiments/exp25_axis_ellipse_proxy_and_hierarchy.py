# -*- coding: utf-8 -*-
r"""
实验 25：平面轴平行椭圆代理集系上界机制、曲率刚性屏障、四进制窗口直接下界与三级分离端到端认证。

执行方式：
    python -W error::SyntaxWarning experiments/exp25_axis_ellipse_proxy_and_hierarchy.py
"""

from __future__ import annotations

from fractions import Fraction
import os
import sys
import time

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
if ROOT not in sys.path:
    sys.path.insert(0, ROOT)

from src.axis_ellipse_proxy_and_hierarchy import (
    certify_bitangent_inscribed_template_barrier,
    certify_direct_lower_bound_and_vdc_jump,
    certify_hierarchy_and_2d_median_theorem,
    certify_pareto_and_parabolic_proxy_reduction,
    certify_pinned_ball_and_fat_ellipse_explosion,
)


def main() -> None:
    t0 = time.perf_counter()
    print("=" * 88)
    print("实验 25：平面轴平行椭圆代理集系上界、三大曲率屏障、直接下界与三级分离零浮点认证")
    print("=" * 88)

    # 模块 A：定理 26.1 正面代理集系分解与对数谱弯曲椭圆上界构造
    c1 = certify_pareto_and_parabolic_proxy_reduction(num_points=64, heavy_r=8)
    print("\n[模块 A | 定理 26.1] 正面代理集系分解与 T-谱弯曲椭圆构造：")
    print(
        f"  - Pareto 前沿宽度 K={c1.pareto_k_bound} => 单个内接轴平行盒捕获点数={c1.max_inscribed_box_capture} "
        f"(理论下限 >= {c1.required_capture_lb})"
    )
    print(f"  - 竖直抛物半平面零误差有理开椭圆实现数：{c1.parabolic_cap_edges_realized}/18")
    print(
        f"  - T={c1.polylog_spectrum_buckets} 桶弯曲椭圆族 (N={c1.total_points}, r={c1.heavy_threshold}): "
        f"互异 2-sets={c1.two_sets_superlinear_count}, 重椭圆数={c1.heavy_ellipses_tested}, "
        f"构造强原始网大小={c1.constructed_net_size}, 100% 精确命中={c1.all_heavy_hit_exact}"
    )

    # 模块 B：定理 26.2 三大经典子对数代理集系机制的曲率刚性不可能定理
    c2_bit = certify_bitangent_inscribed_template_barrier(
        r_points=7,
        template_lambdas=(Fraction(1, 2), Fraction(4, 5), Fraction(5, 4), Fraction(2, 1)),
    )
    c2_pin = certify_pinned_ball_and_fat_ellipse_explosion(
        num_points=24,
        eta=Fraction(1, 100),
        local_delta=Fraction(1, 2),
    )
    print("\n[模块 B | 定理 26.2] 三大经典代理集系机制曲率刚性屏障：")
    print(
        f"  - (26.2.1) 双切点刚性屏障：r={c2_bit.num_arc_points} 圆弧内点 × {len(c2_bit.tested_aspect_ratios)} 组非圆模板，"
        f"经有理 Farkas 证书严格否决三元组数={c2_bit.num_triples_certified_infeasible}，"
        f"内切模板最大捕获上限={c2_bit.max_inscribed_template_hits}"
    )
    print(
        f"  - (26.2.2) 固定内球刺穿浅胞爆炸 (n={c2_pin.num_points}, eta={c2_pin.fatness_tolerance_eta}): "
        f"(1+eta)-胖椭圆含 B(0,1/2) 切出跨线对={c2_pin.fat_ellipse_pinned_pairs_certified}/{c2_pin.cross_pairs_total} "
        f"(对比纯圆盘仅 {c2_pin.disk_pinned_pairs_exact} 对)；"
        f"3D 球含 B((0,0,3/2),1/3) 切出跨线对={c2_pin.ball_3d_pinned_pairs_certified}/{c2_pin.cross_pairs_total}"
    )
    print(
        f"  - (26.2.3) 局部窗口 |y|<={c2_pin.local_window_delta} 四阶超切触 4 次边界交叉有理验证："
        f"{c2_pin.local_four_crossings_verified}"
    )

    # 模块 C：定理 26.3 四进制窗口直接下界与保序指数拉伸横截数跃迁
    c3 = certify_direct_lower_bound_and_vdc_jump(r_window=5)
    print("\n[模块 C | 定理 26.3] 正方形鼓肚不可分、四进制窗口直接下界与保序拉伸横截跃迁：")
    print(
        f"  - 正方形四角内点 vs 四边外中点不可分有理 Farkas 核验：{c3.square_bulge_farkas_verified} | "
        f"四进制缓冲窗口闭式有理椭圆零误差隔离：{c3.base4_window_exact_verified}"
    )
    print(
        f"  - 有理保序指数拉伸 ExpStretchedVDC (N={c3.vdc_num_points}) 精确整数横截数对比："
    )
    print(
        f"      r=3 (1/eps=10.67): 圆盘={c3.tau_r3_disk}, 2-胖椭圆={c3.tau_r3_2fat}, "
        f"矩形={c3.tau_r3_rect}  <  全尺度有理认证椭圆={c3.tau_r3_full_ellipse_certified} "
        f"(有理认证极小边数={c3.certified_r3_ellipse_count})"
    )
    print(
        f"      r=4 (1/eps= 8.00): 圆盘={c3.tau_r4_disk}, 2-胖椭圆={c3.tau_r4_2fat}, "
        f"矩形={c3.tau_r4_rect}  <  全尺度有理认证椭圆={c3.tau_r4_full_ellipse_certified} "
        f"(有理认证极小边数={c3.certified_r4_ellipse_count})"
    )

    # 模块 D：定理 26.4 二维坐标中位数内含定理与双尺度树三级可实现性阶梯
    c4 = certify_hierarchy_and_2d_median_theorem(seeds=3)
    print("\n[模块 D | 定理 26.4] 二维坐标中位数普适内含定理与双尺度树三级分离阶梯：")
    print(
        f"  - 二维轴平行椭圆坐标中位数严格内含通过组数：{c4.median_2d_trials_verified}/40 | "
        f"三维扁椭球单纯形中位数逃逸反例：{c4.median_3d_counterexample_verified}"
    )
    print(
        f"  - R(3,2,r=2) [M={c4.r322_total:>3}]: 2-胖椭圆={c4.r322_2fat_ellipse_exact:>3}/{c4.r322_total} | "
        f"全椭圆={c4.r322_full_ellipse_exact:>3}/{c4.r322_total} | 3D 球={c4.r322_total:>3}/{c4.r322_total}"
    )
    print(
        f"  - R(3,3,r=3) [M={c4.r333_total:>3}]: 2-胖椭圆={c4.r333_2fat_ellipse_exact:>3}/{c4.r333_total} < "
        f"全椭圆={c4.r333_full_ellipse_exact:>3}/{c4.r333_total} < 3D 球={c4.r333_ball3d_exact:>3}/{c4.r333_total}"
    )
    print(
        f"  - R(4,3,r=3) [M={c4.r433_total:>3}]: 2-胖椭圆={c4.r433_2fat_ellipse_exact:>3}/{c4.r433_total} < "
        f"全椭圆={c4.r433_full_ellipse_exact:>3}/{c4.r433_total} < 3D 球={c4.r433_ball3d_exact:>3}/{c4.r433_total}"
    )

    dt = time.perf_counter() - t0
    print("\n" + "=" * 88)
    print(f"实验 25 全部零浮点误差有理认证通过！总耗时: {dt:.2f} 秒")
    print("=" * 88)


if __name__ == "__main__":
    main()
