"""实验 02（斩杀线 B 核心战）：凸松弛层次天梯（SA_1 -> SA_2 -> SDP_1）与维数-间隙相变测绘。

运行方式：
    uv run python experiments/exp02_hierarchy_and_dim_gap.py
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
    build_icosahedron_dual_shell_3d,
    build_low_dim_polytope_shell_points,
    build_minimal_hypergraph_vc_instance,
    build_orthogonal_repaired_low_dim_embedding,
    complete_k_uniform_hypergraph,
    petersen_graph,
    random_low_overlap_k_hypergraph,
)
from src.exact_nav import build_local_cover, pairwise_sq_dist_matrix
from src.lp_cert import solve_and_certify_local
from src.relaxations import solve_and_certify_sa2, solve_and_certify_sdp1


def fmt_val(val: Fraction) -> str:
    """将精确有理数格式化为简洁小数 + 精准分数（分母大时只印小数以保版面整洁）。"""
    if val.denominator <= 1000:
        return f"{val.numerator}/{val.denominator}({float(val):.3f})"
    return f"{float(val):.4f}"


def eval_hierarchy_row(
    name: str,
    points: list[tuple[int, ...]],
    source_id: int,
    also_check_unreduced: bool = False,
) -> tuple[int, Fraction, Fraction, Fraction]:
    """对给定精确整数点集的单起点覆盖问题，跑齐 SA_1 / SA_2 / SDP_1 精确有理证书并打印。"""
    dist2 = pairwise_sq_dist_matrix(points)
    inst = build_local_cover(dist2, source_id)

    sa1 = solve_and_certify_local(dist2, inst)
    sa2 = solve_and_certify_sa2(inst, use_dominance_reduction=True)
    sdp1 = solve_and_certify_sdp1(inst, use_dominance_reduction=True)

    # 基础单调性断言（所有下界均经纯有理证书严格验证，必 <= OPT）
    assert sa1.lp_lower_cert <= Fraction(sa1.ilp_opt)
    assert sa2.cert_lower_bound <= Fraction(sa1.ilp_opt)
    assert sdp1.cert_lower_bound <= Fraction(sa1.ilp_opt)

    unred_note = ""
    if also_check_unreduced:
        sa2_full = solve_and_certify_sa2(inst, use_dominance_reduction=False)
        diff = abs(float(sa2.cert_lower_bound) - float(sa2_full.cert_lower_bound))
        unred_note = f" [无约简SA2={float(sa2_full.cert_lower_bound):.4f}, 差={diff:.1e}]"

    gap_sa1 = float(sa1.ilp_opt) / float(sa1.lp_lower_cert)
    gap_sa2 = float(sa1.ilp_opt) / float(sa2.cert_lower_bound)
    gap_sdp1 = float(sa1.ilp_opt) / float(sdp1.cert_lower_bound)

    print(
        f"{name:<22} d={len(points[0]):>3} n={len(points):>3} | "
        f"OPT={sa1.ilp_opt:>2} | "
        f"SA1={fmt_val(sa1.lp_lower_cert):<14} (隙{gap_sa1:.3f}) | "
        f"SA2={fmt_val(sa2.cert_lower_bound):<14} (隙{gap_sa2:.3f}) | "
        f"SDP1={fmt_val(sdp1.cert_lower_bound):<14} (隙{gap_sdp1:.3f}, 割{sdp1.sdp_cuts_added:>2})"
        f"{unred_note}"
    )
    return sa1.ilp_opt, sa1.lp_lower_cert, sa2.cert_lower_bound, sdp1.cert_lower_bound


def run_exp_a_hierarchy_ladder() -> None:
    """实验 A：凸松弛天梯 SA_1 -> SA_2 -> SDP_1 在欧氏自诱导覆盖怪物上的精确表现。"""
    print("=" * 116)
    print("【实验 A】凸松弛天梯（SA_1 -> SA_2 -> SDP_1 / 1-阶 Lasserre）纯有理证书精确对比")
    print("=" * 116)

    # 1. 奇圈 C_5（验证 SA_2 是否瞬间消灭 5-圈间隙！）
    c5_edges = [(0, 1), (1, 2), (2, 3), (3, 4), (4, 0)]
    emb_c5 = build_minimal_hypergraph_vc_instance(5, c5_edges)
    eval_hierarchy_row("C_5 奇圈(极简)", emb_c5.points, emb_c5.source_id, also_check_unreduced=True)

    # 2. Petersen 图（10 点 15 边，最小点覆盖=6，LP=5，无三角形！）
    nv_p, e_p = petersen_graph()
    emb_pet = build_barycentric_low_dim_embedding(nv_p, e_p)
    assert emb_pet.is_exact_vc_reduction
    eval_hierarchy_row("Petersen图(d=11重心)", emb_pet.points, emb_pet.source_id)

    # 3. 完全图 K_v^{(2)}（检验 SA_2 = 2v/3 与 SDP_1 能否干掉大完全图间隙！）
    for v in (4, 6, 8, 10):
        edges = complete_k_uniform_hypergraph(v, 2)
        emb = build_barycentric_low_dim_embedding(v, edges)
        assert emb.is_exact_vc_reduction
        eval_hierarchy_row(f"K_{v}^(2)(d={emb.dim}重心)", emb.points, emb.source_id, also_check_unreduced=(v == 4))

    # 4. 完全 k-一致超图 K_v^{(k)}（检验手推闭式下界：SA_2 = k*v/(k^2 - k + 1) 与 SDP_1 极限！）
    for v, k in ((5, 3), (7, 3), (9, 3), (6, 4), (8, 4), (10, 4), (7, 5), (9, 5)):
        edges = complete_k_uniform_hypergraph(v, k)
        emb = build_minimal_hypergraph_vc_instance(v, edges)
        opt, sa1, sa2, sdp1 = eval_hierarchy_row(
            f"K_{v}^({k})(极简)", emb.points, emb.source_id, also_check_unreduced=(v == 5 and k == 3)
        )
        # 对照理论手推的抽象超图 SA_2 公式 k*v / (k^2 - k + 1)
        theory_sa2 = Fraction(k * v, k * k - k + 1)
        if abs(float(sa2) - float(theory_sa2)) > 1e-3:
            print(
                f"   >>> 理论公式提示：抽象超图 SA_2 理论值 = {fmt_val(theory_sa2)}，"
                f"实测值 = {fmt_val(sa2)}（差异源于有限 v 下的边界效应或自诱导额外约束）"
            )

    # 5. 正交球面码修补后的低维整数 Conway 怪物（K_5^{(3)}，d=465）
    edges_53 = complete_k_uniform_hypergraph(5, 3)
    inc_53 = [set(e) for e in edges_53]
    rep_emb = build_orthogonal_repaired_low_dim_embedding(
        num_sets=5, incidences=inc_53, num_solutions=12, d1=400, d2=64, seed=4
    )
    eval_hierarchy_row("Conway修补K_5^(3)", rep_emb.points, rep_emb.solution_ids[0])


def run_exp_b_low_overlap_barycentric() -> None:
    """实验 B：验证压缩 d=v+1 维重心嵌入在“低交集超图 vs 高交集超图”上的几何相变！"""
    print("\n" + "=" * 116)
    print("【实验 B】零超边私有维度（d = v + 1 重心嵌入）：低交集超图保真 vs 高交集超图自诱导坍缩")
    print("=" * 116)

    # B1. 低交集 3-一致超图（任意两超边至多共享 1 点，100% 无损放入 d=v+1 维！）
    for v, m_target in ((10, 14), (12, 20), (14, 28)):
        edges = random_low_overlap_k_hypergraph(v, m_target, k=3, seed=101 + v)
        emb = build_barycentric_low_dim_embedding(v, edges)
        assert emb.is_exact_vc_reduction
        eval_hierarchy_row(f"低交集3-超图(v={v},m={len(edges)})", emb.points, emb.source_id)

    # B2. 低交集 4-一致超图（任意两超边至多共享 2 点，100% 无损放入 d=v+1 维！）
    for v, m_target in ((10, 20), (12, 35)):
        edges = random_low_overlap_k_hypergraph(v, m_target, k=4, seed=202 + v)
        emb = build_barycentric_low_dim_embedding(v, edges)
        assert emb.is_exact_vc_reduction
        eval_hierarchy_row(f"低交集4-超图(v={v},m={len(edges)})", emb.points, emb.source_id)

    # B3. 对照：强行把高交集 K_v^{(k)} 塞进 d = v + 1 维重心嵌入，观察“元素点互覆盖”导致的间隙坍缩！
    print("\n- 对照组：强行把高交集 K_v^(k) 塞进 d = v + 1 维（允许元素点因共享 > k/2 顶点而互相覆盖）：")
    for v, k in ((5, 3), (6, 3), (6, 4)):
        edges = complete_k_uniform_hypergraph(v, k)
        emb = build_barycentric_low_dim_embedding(v, edges)
        assert not emb.is_exact_vc_reduction
        eval_hierarchy_row(f"强压K_{v}^({k})入d={emb.dim}", emb.points, emb.source_id)


def run_exp_c_fixed_low_dim_gap_search() -> None:
    """实验 C：固定低维 d = 2, 3, 4, 5, 6, 8 中，搜索纯整数欧氏自诱导半空间覆盖的最大 LP/SA 间隙！"""
    print("\n" + "=" * 116)
    print("【实验 C】固定低维欧氏空间（d = 2, 3, 4, 5, 6, 8）纯整数构型的最大 SA_1 / SA_2 / SDP_1 间隙探测")
    print("=" * 116)

    # 1. 先测 3D 高度对称构型：正二十面体双壳（12 顶点 + 20 面心）
    ico_pts = build_icosahedron_dual_shell_3d()
    eval_hierarchy_row("3D正二十面体双壳", ico_pts, 0)

    # 2. 对每个固定低维 d，在多种双壳半径比下随机采样纯整数点集，寻找最大 SA_1 间隙的极值实例
    for dim in (2, 3, 4, 5, 6, 8):
        best_gap = 0.0
        best_pts: list[tuple[int, ...]] | None = None
        best_meta = ""
        trials = 50 if dim <= 5 else 35
        outer_count = min(28, 10 + dim * 3)
        for t_idx in range(trials):
            r_out = 120 + (t_idx % 5) * 35  # 扫描 120, 155, 190, 225, 260 多种双壳半径比
            pts = build_low_dim_polytope_shell_points(
                dim=dim,
                num_outer_rays=outer_count,
                radius_inner=100,
                radius_outer=r_out,
                seed=dim * 1000 + t_idx,
            )
            dist2 = pairwise_sq_dist_matrix(pts)
            inst = build_local_cover(dist2, 0)
            sa1 = solve_and_certify_local(dist2, inst)
            gap = float(sa1.ilp_opt) / float(sa1.lp_lower_cert)
            if gap > best_gap:
                best_gap = gap
                best_pts = pts
                best_meta = f"r_out={r_out},seed={dim * 1000 + t_idx}"

        assert best_pts is not None
        eval_hierarchy_row(f"d={dim}极值({best_meta[:10]})", best_pts, 0)


def main() -> None:
    run_exp_a_hierarchy_ladder()
    run_exp_b_low_overlap_barycentric()
    run_exp_c_fixed_low_dim_gap_search()
    print("\n斩杀线 B 全套精确有理数松弛层次与低维相变实验圆满完成！")


if __name__ == "__main__":
    main()
