"""实验 04（正道一终极试金石总测）：SDP点火 + 高围长极低度超图曲线 + 真·随机JL旋转消融。

四大考场（绝不留情面，直面 NP-hard 真实硬壁，全部 100% 精确大整数 + 52 比特有理证书）：
- 考场 1：验证“几何割 + SDP 点火器”能否全歼上一轮战场二的所有反例（强压 K_6^(3) 与 d=3,4,5 双壳）；
- 考场 2：围长 >= 5 的极低度正则图（k=2，度 3/4，局部完全是树！v=18..36）；
- 考场 3：最毒 Boss——Berge 围长 >= 4 的极低度近正则 3-与 4-一致超图规模扩展曲线（v=21..44）；
- 考场 4：真·随机 JL 低维无轴对齐投影消融——彻底摧毁坐标轴对齐后，纯几何 G1/G2 还能否存活？

运行方式：
    uv run python -u experiments/exp04_stress_crucible.py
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
    build_low_dim_polytope_shell_points,
    build_minimal_hypergraph_vc_instance,
    complete_k_uniform_hypergraph,
    generate_high_girth_low_deg_hypergraph,
    project_single_source_exact_jl,
    random_low_overlap_k_hypergraph,
)
from src.exact_nav import build_local_cover, pairwise_sq_dist_matrix
from src.geom_cuts import solve_with_geometric_cuts
from src.lp_cert import solve_and_certify_local
from src.relaxations import solve_and_certify_sa2


def fmt_v(val: Fraction) -> str:
    if val.denominator <= 200:
        return f"{val.numerator}/{val.denominator}({float(val):.3f})"
    return f"{float(val):.4f}"


def exam1_sdp_ignition_sweep() -> None:
    """考场 1：检验 SDP 点火器能否秒杀上一轮战场二全部反例。"""
    print("=" * 124)
    print("【考场 1】SDP 点火器验证——复测战场二全部遗留反例（强压 K_6^(3) 与 d=3, 4, 5 极值双壳）")
    print("=" * 124)

    cases: list[tuple[str, list[tuple[int, ...]], int]] = []
    emb_sq = build_barycentric_low_dim_embedding(6, complete_k_uniform_hypergraph(6, 3))
    cases.append(("强压K_6^(3)入d=7", emb_sq.points, emb_sq.source_id))

    for dim in (3, 4, 5):
        best_gap = 0.0
        best_pts = None
        outer_count = min(28, 10 + dim * 3)
        for t_idx in range(50):
            r_try = 120 + (t_idx % 5) * 35
            pts = build_low_dim_polytope_shell_points(
                dim=dim,
                num_outer_rays=outer_count,
                radius_inner=100,
                radius_outer=r_try,
                seed=dim * 1000 + t_idx,
            )
            d2 = pairwise_sq_dist_matrix(pts)
            sa1 = solve_and_certify_local(d2, build_local_cover(d2, 0))
            g = sa1.ilp_opt / float(sa1.lp_lower_cert)
            if g > best_gap:
                best_gap = g
                best_pts = pts
        assert best_pts is not None
        cases.append((f"d={dim}低维极值双壳", best_pts, 0))

    for label, pts, src in cases:
        d2 = pairwise_sq_dist_matrix(pts)
        inst = build_local_cover(d2, src)
        sa1 = solve_and_certify_local(d2, inst)
        opt = sa1.ilp_opt

        plain = solve_with_geometric_cuts(pts, d2, inst, strategy="G1+G2+G3", max_rounds=8, ignite_with_sdp=False)
        ignited = solve_with_geometric_cuts(
            pts, d2, inst, strategy="G1+G2+G3", max_rounds=8, ignite_with_sdp=True, sdp_max_vars=40
        )
        assert plain.cert_lower_bound <= Fraction(opt)
        assert ignited.cert_lower_bound <= Fraction(opt)
        print(
            f"{label:<20} d={len(pts[0]):>2} n={len(pts):>2} | OPT={opt:>2} | SA1={float(sa1.lp_lower_cert):.3f} | "
            f"纯几何割={fmt_v(plain.cert_lower_bound):<12}(隙{opt/float(plain.cert_lower_bound):.3f}) | "
            f"几何+SDP点火={fmt_v(ignited.cert_lower_bound):<12}(隙{opt/float(ignited.cert_lower_bound):.3f}, "
            f"点火{ignited.sdp_ignitions}次)"
        )


def _eval_high_girth_case(
    label: str,
    num_vertices: int,
    edges: list[tuple[int, ...]],
    k: int,
    max_rounds: int = 10,
    run_sa2: bool = True,
    show_ablation: bool = False,
) -> None:
    """统一评估高围长低度超图在重心欧氏嵌入下的精确 OPT / SA1 / SA2 / 几何割表现。"""
    if not edges:
        print(f"{label:<28} -> 未生成有效超边，跳过")
        return
    # 统计实际顶点度数分布
    degs = [0] * num_vertices
    for e in edges:
        for u in e:
            degs[u] += 1
    avg_d = sum(degs) / num_vertices
    min_d, max_d = min(degs), max(degs)

    emb = build_barycentric_low_dim_embedding(num_vertices, edges)
    assert emb.is_exact_vc_reduction, f"{label} 违反零互覆盖条件！max_ov={emb.max_edge_overlap}"
    d2 = pairwise_sq_dist_matrix(emb.points)
    inst = build_local_cover(d2, emb.source_id)

    sa1 = solve_and_certify_local(d2, inst)
    opt = sa1.ilp_opt
    sa2_str = "跳过"
    if run_sa2:
        sa2 = solve_and_certify_sa2(inst, use_dominance_reduction=True)
        sa2_str = f"{float(sa2.cert_lower_bound):.3f}(隙{opt/float(sa2.cert_lower_bound):.3f})"

    geom = solve_with_geometric_cuts(
        emb.points,
        d2,
        inst,
        strategy="G1+G2+G3",
        max_rounds=max_rounds,
        max_window_size=min(24, num_vertices),
    )
    assert geom.cert_lower_bound <= Fraction(opt)

    gap_sa1 = opt / float(sa1.lp_lower_cert)
    gap_geom = opt / float(geom.cert_lower_bound)
    gain_pct = (
        (float(geom.cert_lower_bound) - float(sa1.lp_lower_cert)) / (opt - float(sa1.lp_lower_cert)) * 100.0
        if opt > float(sa1.lp_lower_cert) + 1e-6
        else 100.0
    )

    print(
        f"{label:<26} m={len(edges):>2} 度[{min_d},{max_d}](均{avg_d:.1f}) | "
        f"OPT={opt:>2} | SA1={float(sa1.lp_lower_cert):>5.2f}(隙{gap_sa1:.3f}) | "
        f"SA2={sa2_str:<13} | 几何割={fmt_v(geom.cert_lower_bound):<12}"
        f"(隙{gap_geom:.3f}, 填隙{gain_pct:>5.1f}%, 轮{geom.rounds_run:>2}, 割{geom.cuts_added:>3})"
    )

    if show_ablation:
        for s in ("G1", "G2", "G3"):
            r = solve_with_geometric_cuts(
                emb.points,
                d2,
                inst,
                strategy=s,
                max_rounds=max_rounds,
                max_window_size=min(24, num_vertices),
            )
            assert r.cert_lower_bound <= Fraction(opt)
            print(
                f"   └─ 消融 [{s:<2}]：证书={fmt_v(r.cert_lower_bound):<12} "
                f"(隙{opt/float(r.cert_lower_bound):.3f}, 轮{r.rounds_run:>2}, 割{r.cuts_added:>3})"
            )


def exam2_high_girth_regular_graphs() -> None:
    """考场 2：围长 >= 5 的极低度正则图（k=2，无 3-圈且无 4-圈，局部完全为树！）。"""
    print("\n" + "=" * 124)
    print("【考场 2】试金石 A1：围长 >= 5（无 3-圈且无 4-圈！）极低度近正则图规模扩展（k=2）")
    print("=" * 124)
    configs = [
        (18, 3, 5, 501, False),
        (24, 3, 5, 502, True),
        (30, 3, 5, 503, False),
        (36, 3, 5, 504, False),
        (24, 4, 5, 511, False),
        (30, 4, 5, 512, True),
    ]
    for v, deg, girth, seed, ablate in configs:
        edges = generate_high_girth_low_deg_hypergraph(v, k=2, target_deg=deg, min_berge_girth=girth, seed=seed)
        _eval_high_girth_case(
            f"围长>={girth} {deg}-正则图(v={v})",
            v,
            edges,
            k=2,
            max_rounds=10,
            run_sa2=(v <= 30),
            show_ablation=ablate,
        )


def exam3_high_girth_low_deg_hypergraphs() -> None:
    """考场 3：最毒 Boss——Berge 围长 >= 4 的极低度近正则 3-与 4-一致超图规模扩展曲线！"""
    print("\n" + "=" * 124)
    print("【考场 3】试金石 A2：最毒 Boss——Berge 围长 >= 4（无 2-圈且无 3-圈！）极低度 3/4-一致超图规模曲线")
    print("=" * 124)

    # 3A. 围长 >= 4 的 3-一致超图（局部完全无短圈，且顶点度仅 3~4！）
    print("- 子组 3A：Berge 围长 >= 4 的极低度 3-一致超图（k=3）：")
    for v, deg, seed, ablate in (
        (21, 3, 601, False),
        (27, 3, 602, True),
        (33, 3, 603, False),
        (30, 4, 611, True),
        (36, 4, 612, False),
        (42, 4, 613, False),
    ):
        edges = generate_high_girth_low_deg_hypergraph(v, k=3, target_deg=deg, min_berge_girth=4, seed=seed)
        _eval_high_girth_case(
            f"g>=4 3-超图(v={v},d={deg})",
            v,
            edges,
            k=3,
            max_rounds=10,
            run_sa2=(v <= 30),
            show_ablation=ablate,
        )

    # 3B. 围长 >= 4 的 4-一致超图（k=4，需要更大 v 才能避开所有 3-圈！）
    print("\n- 子组 3B：Berge 围长 >= 4（及线性围长 >= 3）极低度 4-一致超图（k=4）：")
    for v, deg, girth, seed, ablate in (
        (32, 3, 4, 701, True),
        (40, 3, 4, 702, False),
        (24, 4, 3, 711, True),
        (32, 4, 3, 712, False),
        (36, 5, 3, 713, False),
    ):
        edges = generate_high_girth_low_deg_hypergraph(v, k=4, target_deg=deg, min_berge_girth=girth, seed=seed)
        _eval_high_girth_case(
            f"g>={girth} 4-超图(v={v},d={deg})",
            v,
            edges,
            k=4,
            max_rounds=10,
            run_sa2=(v <= 24),
            show_ablation=ablate,
        )


def exam4_true_random_jl_ablation() -> None:
    """考场 4（试金石 B）：真·随机 JL 低维无轴对齐投影——彻底检验纯坐标 G1/G2 vs 组合结构 G3！"""
    print("\n" + "=" * 124)
    print("【考场 4】试金石 B：真·随机 Rademacher JL 压缩（100% 逐比特保覆盖矩阵，彻底打散坐标轴对齐！）")
    print("=" * 124)

    raw_instances: list[tuple[str, list[tuple[int, ...]], int, list[int]]] = []

    # 1. K_7^(3)（原 44 维 -> 尝试随机压至低维）
    emb_k73 = build_minimal_hypergraph_vc_instance(7, complete_k_uniform_hypergraph(7, 3))
    raw_instances.append(("K_7^(3)(原44维)", emb_k73.points, emb_k73.source_id, [36, 48, 64, 96, 144, 225]))

    # 2. 稀疏 3-超图(v=14, m=25)（原 15 维重心 -> 随机旋转投影至无轴对齐低维！）
    e_s3 = random_low_overlap_k_hypergraph(14, 25, k=3, seed=115)
    emb_s3 = build_barycentric_low_dim_embedding(14, e_s3)
    raw_instances.append(("稀疏3-超图v=14(原15维)", emb_s3.points, emb_s3.source_id, [16, 24, 36, 64, 100, 160]))

    # 3. 稀疏 4-超图(v=15, m=50)（原 16 维重心 -> 随机旋转投影！）
    e_s4 = random_low_overlap_k_hypergraph(15, 50, k=4, seed=217)
    emb_s4 = build_barycentric_low_dim_embedding(15, e_s4)
    raw_instances.append(("稀疏4-超图v=15(原16维)", emb_s4.points, emb_s4.source_id, [24, 36, 64, 100, 160, 256]))

    # 4. 围长>=4 3-超图(v=21, deg=3)（原 22 维重心 -> 随机旋转投影！）
    e_g4 = generate_high_girth_low_deg_hypergraph(21, k=3, target_deg=3, min_berge_girth=4, seed=601)
    emb_g4 = build_barycentric_low_dim_embedding(21, e_g4)
    raw_instances.append(("g>=4 3-超图v=21(原22维)", emb_g4.points, emb_g4.source_id, [24, 36, 64, 100, 160, 256]))

    for label, orig_pts, src, dim_grid in raw_instances:
        proj_result = None
        chosen_d = -1
        for d_try in dim_grid:
            res = project_single_source_exact_jl(orig_pts, src, target_dim=d_try, max_tries=50, seed_start=8000)
            if res is not None:
                proj_result = res
                chosen_d = d_try
                break

        if proj_result is None:
            print(f"{label:<26} -> 在候选维数 {dim_grid} 中未采出 100% 逐比特保矩阵投影")
            continue

        proj_pts, used_seed = proj_result
        d2_orig = pairwise_sq_dist_matrix(orig_pts)
        d2_proj = pairwise_sq_dist_matrix(proj_pts)
        inst_orig = build_local_cover(d2_orig, src)
        inst_proj = build_local_cover(d2_proj, src)
        assert inst_orig.cover_rows == inst_proj.cover_rows, "覆盖矩阵必须 100% 逐比特严格一致！"

        sa1 = solve_and_certify_local(d2_proj, inst_proj)
        opt = sa1.ilp_opt
        max_w = min(22, len(orig_pts))

        print(
            f"\n▶ {label}  ==随机JL(seed={used_seed})==>  无轴对齐纯整数 d={chosen_d} 维 "
            f"| 精确 OPT={opt}, SA1={float(sa1.lp_lower_cert):.3f}"
        )
        for strat in ("G1", "G2", "G3", "G1+G2+G3"):
            r_orig = solve_with_geometric_cuts(orig_pts, d2_orig, inst_orig, strategy=strat, max_rounds=10, max_window_size=max_w)
            r_proj = solve_with_geometric_cuts(proj_pts, d2_proj, inst_proj, strategy=strat, max_rounds=10, max_window_size=max_w)
            assert r_orig.cert_lower_bound <= Fraction(opt)
            assert r_proj.cert_lower_bound <= Fraction(opt)
            print(
                f"   [{strat:<8}] 投影前={fmt_v(r_orig.cert_lower_bound):<12}(隙{opt/float(r_orig.cert_lower_bound):.3f}, 轮{r_orig.rounds_run:>2}, 割{r_orig.cuts_added:>3}) "
                f"| 随机JL后={fmt_v(r_proj.cert_lower_bound):<12}(隙{opt/float(r_proj.cert_lower_bound):.3f}, 轮{r_proj.rounds_run:>2}, 割{r_proj.cuts_added:>3})"
            )


def main() -> None:
    exam1_sdp_ignition_sweep()
    exam2_high_girth_regular_graphs()
    exam3_high_girth_low_deg_hypergraphs()
    exam4_true_random_jl_ablation()
    print("\n终极试金石四大考场（SDP点火 + 高围长低度规模曲线 + 随机JL消融）全部测透完成！")


if __name__ == "__main__":
    main()
