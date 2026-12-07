"""实验 03（正道一核心擂台）：显式欧氏几何割（G1/G2/G3）正面挑战黑盒 SA_1 / SA_2 / SDP_1。

测试四大战场（全部 100% 精确大整数坐标 + 52 比特纯有理数严格下界认证）：
1. 战场一（打穿黑盒 SDP_1 败北的完全超图怪物）：K_v^{(k)} 欧氏嵌入与正交修补低维 Conway 怪物；
2. 战场二（低维与强压几何残留间隙清扫）：实验 02 中连 SA_2 / SDP_1 都未闭合的固定低维极值实例（d=3..7）；
3. 战场三（最严苛压力测试：无小团的稀疏低交集 k-超图，d = v + 1 重心嵌入）；
4. 战场四（消融诊断）：拆开 G1（纯球窗）、G2（反演谱半空间）、G3（紧行几何聚合）看谁在真正发力！

运行方式：
    uv run python -u experiments/exp03_geometric_cuts.py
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
    build_orthogonal_repaired_low_dim_embedding,
    complete_k_uniform_hypergraph,
    random_low_overlap_k_hypergraph,
)
from src.exact_nav import build_local_cover, pairwise_sq_dist_matrix
from src.geom_cuts import solve_with_geometric_cuts
from src.lp_cert import solve_and_certify_local
from src.relaxations import solve_and_certify_sa2, solve_and_certify_sdp1


def fmt_v(val: Fraction) -> str:
    """简洁格式化精确有理下界证书。"""
    if val.denominator <= 200:
        return f"{val.numerator}/{val.denominator}({float(val):.3f})"
    return f"{float(val):.4f}"


def run_arena_case(
    label: str,
    points: list[tuple[int, ...]],
    source_id: int,
    max_rounds: int = 8,
    max_window_size: int = 16,
    show_ablation: bool = False,
) -> None:
    """在单个欧氏精确整数实例上，对比黑盒 SA_1 / SA_2 / SDP_1 与显式几何割平面！"""
    dist2 = pairwise_sq_dist_matrix(points)
    inst = build_local_cover(dist2, source_id)

    sa1 = solve_and_certify_local(dist2, inst)
    sa2 = solve_and_certify_sa2(inst, use_dominance_reduction=True)
    sdp1 = solve_and_certify_sdp1(inst, use_dominance_reduction=True)

    geom_all = solve_with_geometric_cuts(
        points,
        dist2,
        inst,
        strategy="G1+G2+G3",
        max_rounds=max_rounds,
        max_window_size=max_window_size,
    )

    # 绝对合法性铁律断言：任何严格证书均不得超过真实整数 OPT！
    opt = sa1.ilp_opt
    assert sa1.lp_lower_cert <= Fraction(opt)
    assert sa2.cert_lower_bound <= Fraction(opt)
    assert sdp1.cert_lower_bound <= Fraction(opt)
    assert geom_all.cert_lower_bound <= Fraction(opt), (
        f"几何割证书 {geom_all.cert_lower_bound} 超过 OPT={opt}！"
    )

    gap_sdp = opt / float(sdp1.cert_lower_bound)
    gap_geom = opt / float(geom_all.cert_lower_bound)
    beat = "★反超SDP1" if float(geom_all.cert_lower_bound) > float(sdp1.cert_lower_bound) + 1e-4 else (
        "持平" if abs(float(geom_all.cert_lower_bound) - float(sdp1.cert_lower_bound)) <= 1e-4 else "低于SDP1"
    )

    print(
        f"{label:<22} d={len(points[0]):>3} n={len(points):>3} | "
        f"OPT={opt:>2} | SA1={float(sa1.lp_lower_cert):.3f} | "
        f"SDP1={float(sdp1.cert_lower_bound):.3f}(隙{gap_sdp:.3f}) | "
        f"几何割={fmt_v(geom_all.cert_lower_bound):<12}(隙{gap_geom:.3f}, "
        f"轮{geom_all.rounds_run}, 割{geom_all.cuts_added:>3}, maxRHS={geom_all.max_cut_rhs}) | {beat}"
    )

    if show_ablation:
        for sub_strat in ("G1", "G2", "G3"):
            sub_res = solve_with_geometric_cuts(
                points,
                dist2,
                inst,
                strategy=sub_strat,
                max_rounds=max_rounds,
                max_window_size=max_window_size,
            )
            assert sub_res.cert_lower_bound <= Fraction(opt)
            sub_gap = opt / float(sub_res.cert_lower_bound)
            print(
                f"   └─ 消融 [{sub_strat:<2}]：证书={fmt_v(sub_res.cert_lower_bound):<12} "
                f"(隙{sub_gap:.3f}, 轮{sub_res.rounds_run}, 割{sub_res.cuts_added:>3}, "
                f"代表割(|W|,rhs)={sub_res.cut_examples[:4]})"
            )


def main() -> None:
    print("=" * 124)
    print("【战场一】正面硬刚黑盒 SDP_1 惨败的完全超图怪物 K_v^(k) 与 JL 压缩低维 Conway 怪物")
    print("=" * 124)
    for v, k, ablate in (
        (5, 3, True),
        (7, 3, False),
        (6, 4, True),
        (8, 4, False),
        (7, 5, False),
        (9, 5, False),
    ):
        edges = complete_k_uniform_hypergraph(v, k)
        emb = build_minimal_hypergraph_vc_instance(v, edges)
        run_arena_case(
            f"K_{v}^({k})(极简整数)",
            emb.points,
            emb.source_id,
            max_rounds=8,
            max_window_size=max(12, v + 2),
            show_ablation=ablate,
        )

    # 低维正交修补 JL 压缩后的 Conway 怪物（K_5^(3), d=465）
    edges_53 = complete_k_uniform_hypergraph(5, 3)
    inc_53 = [set(e) for e in edges_53]
    rep_emb = build_orthogonal_repaired_low_dim_embedding(
        num_sets=5, incidences=inc_53, num_solutions=12, d1=400, d2=64, seed=4
    )
    run_arena_case(
        "Conway修补JL-K_5^(3)",
        rep_emb.points,
        rep_emb.solution_ids[0],
        max_rounds=8,
        max_window_size=14,
        show_ablation=True,
    )

    print("\n" + "=" * 124)
    print("【战场二】低维（d=3..7）残留间隙清扫——检验几何割能否把低维欧氏间隙彻底斩到 1.000")
    print("=" * 124)
    # 实验 02 中未完全闭合的低维极值构型（复现完全相同 seed 与半径！）
    for dim, r_out, seed in ((3, 120, 3000), (4, 120, 4000), (5, 120, 5000), (6, 190, 6002)):
        # 重新找出实验 02 里该维度的真实最佳 seed，确保精确对标
        best_gap = 0.0
        best_pts = None
        outer_count = min(28, 10 + dim * 3)
        trials = 50 if dim <= 5 else 35
        for t_idx in range(trials):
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
        run_arena_case(
            f"d={dim}低维极值双壳",
            best_pts,
            0,
            max_rounds=8,
            max_window_size=16,
            show_ablation=(dim in (3, 4)),
        )

    # 强压 K_6^(3) 入 d=7 维（实验 02 中 SDP1 间隙高达 1.397 的低维顽固实例！）
    emb_sq = build_barycentric_low_dim_embedding(6, complete_k_uniform_hypergraph(6, 3))
    run_arena_case(
        "强压K_6^(3)入d=7",
        emb_sq.points,
        emb_sq.source_id,
        max_rounds=8,
        max_window_size=16,
        show_ablation=True,
    )

    print("\n" + "=" * 124)
    print("【战场三】最严苛压力测试：无小团的稀疏低交集 k-超图（d = v + 1 纯整数重心嵌入！）")
    print("=" * 124)
    for k, v, m_target, seed, ablate in (
        (3, 12, 20, 113, True),
        (3, 14, 25, 115, False),
        (4, 10, 20, 212, False),
        (4, 12, 35, 214, True),
        (4, 15, 50, 217, True),
    ):
        edges = random_low_overlap_k_hypergraph(v, m_target, k=k, seed=seed)
        emb = build_barycentric_low_dim_embedding(v, edges)
        assert emb.is_exact_vc_reduction
        run_arena_case(
            f"稀疏{k}-超图(v={v},m={len(edges)})",
            emb.points,
            emb.source_id,
            max_rounds=10,
            max_window_size=max(12, v),
            show_ablation=ablate,
        )

    print("\n" + "=" * 124)
    print("【战场四】极限压力测试：更大规模（v=18, 22）无小团稀疏 3-与 4-一致超图，探明几何割的真实天花板！")
    print("=" * 124)
    for k, v, m_target, seed in (
        (3, 18, 36, 301),
        (3, 22, 48, 302),
        (4, 18, 70, 401),
        (4, 22, 95, 402),
    ):
        edges = random_low_overlap_k_hypergraph(v, m_target, k=k, seed=seed)
        emb = build_barycentric_low_dim_embedding(v, edges)
        assert emb.is_exact_vc_reduction
        # 较大规模下直接对标 SA_1 / SA_2 与几何割（同时报告精确 OPT！）
        dist2 = pairwise_sq_dist_matrix(emb.points)
        inst = build_local_cover(dist2, emb.source_id)
        sa1 = solve_and_certify_local(dist2, inst)
        sa2 = solve_and_certify_sa2(inst, use_dominance_reduction=True)
        geom = solve_with_geometric_cuts(
            emb.points,
            dist2,
            inst,
            strategy="G1+G2+G3",
            max_rounds=10,
            max_window_size=v,
        )
        opt = sa1.ilp_opt
        assert geom.cert_lower_bound <= Fraction(opt)
        print(
            f"大稀疏{k}-超图(v={v},m={len(edges):>2}) d={len(emb.points[0]):>2} n={len(emb.points):>3} | "
            f"OPT={opt:>2} | SA1={float(sa1.lp_lower_cert):.3f}(隙{opt/float(sa1.lp_lower_cert):.3f}) | "
            f"SA2={float(sa2.cert_lower_bound):.3f}(隙{opt/float(sa2.cert_lower_bound):.3f}) | "
            f"几何割={fmt_v(geom.cert_lower_bound):<12}(隙{opt/float(geom.cert_lower_bound):.3f}, "
            f"轮{geom.rounds_run}, 割{geom.cuts_added:>3}, maxRHS={geom.max_cut_rhs})"
        )

    print("\n正道一全部 4 组几何有效割平面与黑盒 SDP_1 擂台实验圆满完成！")


if __name__ == "__main__":
    main()
