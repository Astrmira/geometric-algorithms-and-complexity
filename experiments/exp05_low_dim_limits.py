"""实验 05（正道二核心探测）：固定低维欧氏极限 g(d) 搜索与高间隙超图维数崩溃曲线。

三大模块（全部 100% 纯整数坐标 + 精确有理证书）：
1. 模块一（解析高对称低维几何构型巡检）：
   - 2D 正多边形（m=5, 7, 10, 11）；
   - 3D 正十二面体 20 顶点单壳、3D Fibonacci 球面点集（n=13, 17, 21, 25）；
   - 4D D_4 根系（24-cell，含平局版与微扰打破 60 度平局版）、3D/4D/5D 正轴体+超立方体双壳；
2. 模块二（精确整数定向进化极值搜索：冲击每个固定维度 d = 2, 3, 4, 5, 6 的最大 SA_1 间隙！）：
   - 在 d = 2 维中检验是否能打破正七边形的 9/7 (1.2857) 纪录！
   - 在 d = 3, 4, 5, 6 维中搜出最高 SA_1 间隙极值点集，并同步检测其 SA_2 与 SDP_1 精确残余间隙！
3. 模块三（维数压缩崩溃曲线）：
   - 将高间隙怪物（Petersen 图、K_6^(3)、K_8^(4)、围长>=4 3-超图 v=21）通过 PCA 整数网格化
     从 d = 2 -> 3 -> 4 -> 5 -> 6 -> 8 -> 12 -> 16 逐维扫描，观察间隙在哪一维诞生、在哪一维崩塌！

运行方式：
    uv run python -u experiments/exp05_low_dim_limits.py
"""

from __future__ import annotations

from fractions import Fraction
import sys
from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parent.parent
if str(ROOT_DIR) not in sys.path:
    sys.path.insert(0, str(ROOT_DIR))

from src.constructions import (
    build_barycentric_low_dim_embedding,
    build_minimal_hypergraph_vc_instance,
    complete_k_uniform_hypergraph,
    generate_high_girth_low_deg_hypergraph,
    petersen_graph,
)
from src.exact_nav import build_local_cover, pairwise_sq_dist_matrix
from src.low_dim_search import (
    build_2d_regular_polygon_int,
    build_3d_dodecahedron_int,
    build_3d_fibonacci_sphere_int,
    build_4d_d4_root_system_int,
    build_nd_cross_and_hypercube_shells,
    compress_points_pca_int,
    evolve_max_gap_in_fixed_dim,
)
from src.lp_cert import solve_and_certify_local
from src.relaxations import solve_and_certify_sa2, solve_and_certify_sdp1


def fmt_v(val: Fraction) -> str:
    if val.denominator <= 200:
        return f"{val.numerator}/{val.denominator}({float(val):.4f})"
    return f"{float(val):.4f}"


def eval_full_row(label: str, pts: list[tuple[int, ...]], source_id: int = 0, run_sdp: bool = True) -> float:
    """精确评估点集在原点处的 OPT / SA_1 / SA_2 / SDP_1 并打印报表。"""
    d2 = pairwise_sq_dist_matrix(pts)
    inst = build_local_cover(d2, source_id)
    sa1 = solve_and_certify_local(d2, inst)
    opt = sa1.ilp_opt
    gap1 = opt / float(sa1.lp_lower_cert)

    sa2_str = "—"
    sdp_str = "—"
    if run_sdp and len(pts) <= 45:
        sa2 = solve_and_certify_sa2(inst, use_dominance_reduction=True)
        sdp1 = solve_and_certify_sdp1(inst, use_dominance_reduction=True)
        sa2_str = f"{float(sa2.cert_lower_bound):.3f}(隙{opt/float(sa2.cert_lower_bound):.3f})"
        sdp_str = f"{float(sdp1.cert_lower_bound):.3f}(隙{opt/float(sdp1.cert_lower_bound):.3f})"

    print(
        f"{label:<26} d={len(pts[0]):>2} n={len(pts):>2} | OPT={opt:>2} | "
        f"SA1={fmt_v(sa1.lp_lower_cert):<15}(隙{gap1:.4f}) | "
        f"SA2={sa2_str:<13} | SDP1={sdp_str:<13}"
    )
    return gap1


def part1_symmetric_low_dim_gallery() -> None:
    """模块一：解析高对称低维纯整数构型巡检。"""
    print("=" * 116)
    print("【模块一】固定低维（d = 2, 3, 4, 5）高对称纯整数几何构型精确间隙巡检")
    print("=" * 116)

    # 2D 正多边形单圆周基准
    for m in (5, 7, 10, 11, 13):
        eval_full_row(f"2D正{m}边形单圆周", build_2d_regular_polygon_int(m))

    # 3D 球面多面体与 Fibonacci 球
    eval_full_row("3D正十二面体(20顶点单壳)", build_3d_dodecahedron_int())
    for n_fib in (13, 17, 21, 27):
        eval_full_row(f"3D-Fibonacci球({n_fib}点)", build_3d_fibonacci_sphere_int(n_fib))

    # 4D D_4 根系（24-cell：标准 60 度平局 vs 微扰打破平局！）
    eval_full_row("4D-D4根系(标准60度平局)", build_4d_d4_root_system_int(radial_shrink_subset=0))
    for k_sub in (6, 12, 18):
        eval_full_row(
            f"4D-D4根系(微缩{k_sub}点破平局)",
            build_4d_d4_root_system_int(radial_shrink_subset=k_sub, shrink_delta=30, seed=100 + k_sub),
        )

    # 3D / 4D / 5D 正轴体 + 超立方体双壳（测试不同内外壳半径比）
    for dim in (3, 4, 5):
        best_r = 135
        best_g = 0.0
        for r_cube in (110, 135, 165, 210, 280):
            pts = build_nd_cross_and_hypercube_shells(dim, r_cross=100, r_cube=r_cube)
            d2 = pairwise_sq_dist_matrix(pts)
            sa1 = solve_and_certify_local(d2, build_local_cover(d2, 0))
            g = sa1.ilp_opt / float(sa1.lp_lower_cert)
            if g > best_g:
                best_g = g
                best_r = r_cube
        eval_full_row(
            f"{dim}D正轴体+超立方体(r={best_r})",
            build_nd_cross_and_hypercube_shells(dim, r_cross=100, r_cube=best_r),
            run_sdp=(dim <= 4),
        )


def part2_evolutionary_gap_frontier() -> None:
    """模块二：精确整数定向进化极值搜索——冲击 d = 2, 3, 4, 5, 6 的最大 SA_1 间隙！"""
    print("\n" + "=" * 116)
    print("【模块二】定向精确整数进化搜索：冲击固定低维 d = 2, 3, 4, 5, 6 的最大 SA_1 / SA_2 / SDP_1 间隙")
    print("=" * 116)

    dim_configs = [
        # (dim, n_cands, restarts, steps_per_restart)
        (2, 11, 8, 450),
        (3, 15, 7, 400),
        (4, 18, 6, 350),
        (5, 20, 5, 300),
        (6, 22, 5, 280),
    ]

    for dim, n_cands, restarts, steps in dim_configs:
        global_best = None
        for r_idx in range(restarts):
            # 首轮从已知强对称种子出发（如 d=2 从正七边形，d=3 从正十二面体，d=4 从微扰 D4），其余轮全随机冷启动！
            init_pts = None
            if r_idx == 0:
                if dim == 2:
                    init_pts = build_2d_regular_polygon_int(7, radius=1000)
                elif dim == 3:
                    init_pts = build_3d_dodecahedron_int(scale=500)
                elif dim == 4:
                    init_pts = build_4d_d4_root_system_int(scale=1000, radial_shrink_subset=12, shrink_delta=30, seed=112)
            rec = evolve_max_gap_in_fixed_dim(
                dim=dim,
                n_candidates=n_cands,
                steps=steps,
                seed=dim * 10000 + r_idx * 137 + 19,
                init_points=init_pts,
                radius_scale=1000,
            )
            if global_best is None or rec.gap_sa1 > global_best.gap_sa1 + 1e-9:
                global_best = rec

        assert global_best is not None
        eval_full_row(f"★d={dim}进化极值冠军", global_best.points, 0, run_sdp=True)
        # 对 d=2, 3 若发现突破性记录，额外打印前 10 个核心非原点坐标与覆盖结构摘要！
        if dim <= 3:
            d2 = pairwise_sq_dist_matrix(global_best.points)
            inst = build_local_cover(d2, 0)
            row_lens = sorted(len(r) for r in inst.cover_rows)
            col_lens = sorted(len(c) for c in inst.cover_cols)
            print(
                f"   └─ d={dim}冠军解剖：点数={len(global_best.points)}，"
                f"行宽范围=[{row_lens[0]},{row_lens[-1]}]，列覆盖数范围=[{col_lens[0]},{col_lens[-1]}]"
            )
            if dim == 2:
                # 输出全部 2D 冠军点坐标与极角/半径，便于手算解析复现！
                import math

                ang_r = [
                    (
                        round(math.degrees(math.atan2(p[1], p[0])) % 360.0, 2),
                        round(math.hypot(p[0], p[1]), 1),
                        p,
                    )
                    for p in global_best.points[1:]
                ]
                ang_r.sort()
                sample_str = ", ".join(f"{p}(θ={a}°,r={r})" for a, r, p in ang_r)
                print(f"   └─ 2D冠军极坐标：{sample_str}")


def part3_dimension_collapse_curves() -> None:
    """模块三：高间隙怪物压入低维的崩溃相变曲线（d = 2, 3, 4, 5, 6, 8, 12, 16）。"""
    print("\n" + "=" * 116)
    print("【模块三】高间隙超图经 PCA 纯整数压缩入低维的“维数—间隙崩溃相变曲线”")
    print("=" * 116)

    monsters: list[tuple[str, list[tuple[int, ...]], int, list[int]]] = []

    nv_p, e_p = petersen_graph()
    emb_p = build_barycentric_low_dim_embedding(nv_p, e_p)
    monsters.append(("Petersen图(原d=11,隙1.20)", emb_p.points, emb_p.source_id, [2, 3, 4, 5, 6, 8, 10, 11]))

    emb_k63 = build_minimal_hypergraph_vc_instance(6, complete_k_uniform_hypergraph(6, 3))
    monsters.append(("K_6^(3)(原d=28,隙2.00)", emb_k63.points, emb_k63.source_id, [2, 3, 4, 5, 6, 8, 12, 18, 28]))

    emb_k84 = build_minimal_hypergraph_vc_instance(8, complete_k_uniform_hypergraph(8, 4))
    monsters.append(("K_8^(4)(原d=80,隙2.50)", emb_k84.points, emb_k84.source_id, [2, 3, 4, 6, 8, 12, 18, 28, 45, 80]))

    e_g4 = generate_high_girth_low_deg_hypergraph(21, k=3, target_deg=3, min_berge_girth=4, seed=601)
    emb_g4 = build_barycentric_low_dim_embedding(21, e_g4)
    monsters.append(("g>=4 3-超图v=21(原d=22)", emb_g4.points, emb_g4.source_id, [2, 3, 4, 5, 6, 8, 12, 16, 22]))

    for name, orig_pts, src, dims in monsters:
        print(f"\n▶ {name}（点数={len(orig_pts)}）：")
        parts: list[str] = []
        for d in dims:
            pts_d = orig_pts if d == len(orig_pts[0]) else compress_points_pca_int(orig_pts, src, target_dim=d)
            d2 = pairwise_sq_dist_matrix(pts_d)
            inst = build_local_cover(d2, src)
            sa1 = solve_and_certify_local(d2, inst)
            gap1 = sa1.ilp_opt / float(sa1.lp_lower_cert)
            parts.append(f"d={d:>2}: OPT={sa1.ilp_opt:>2}, LP={float(sa1.lp_lower_cert):>4.2f}, 隙={gap1:.3f}")
        for idx in range(0, len(parts), 3):
            print("   " + "  |  ".join(parts[idx : idx + 3]))


def main() -> None:
    part1_symmetric_low_dim_gallery()
    part2_evolutionary_gap_frontier()
    part3_dimension_collapse_curves()
    print("\n正道二全部低维极限构型、进化极值搜索与维数崩溃相变实验圆满完成！")


if __name__ == "__main__":
    main()
