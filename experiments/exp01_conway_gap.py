"""实验 01：Conway 欧氏归约解剖、漏洞复现与修补、以及精确有理 LP 整数间隙基准。

运行方式：
    uv run python experiments/exp01_conway_gap.py
"""

from __future__ import annotations

from fractions import Fraction
import sys
from pathlib import Path

# 确保可以直接从仓库根目录导入 src 包
ROOT_DIR = Path(__file__).resolve().parent.parent
if str(ROOT_DIR) not in sys.path:
    sys.path.insert(0, str(ROOT_DIR))

from src.constructions import (
    build_conway_covering_point_set,
    build_minimal_hypergraph_vc_instance,
    build_orthogonal_repaired_low_dim_embedding,
    build_rook_graph_diameter2_instance,
    complete_k_uniform_hypergraph,
    project_naive_joint_jl,
)
from src.exact_nav import (
    build_local_cover,
    check_covering_point_set_properties,
    pairwise_sq_dist_matrix,
    verify_full_navigable_graph,
)
from src.lp_cert import exact_2packing_lower_bound, solve_and_certify_local


def fmt_frac(val: Fraction) -> str:
    """将精确有理数格式化为“分数 (小数近似)”的清晰展示。"""
    return f"{val.numerator}/{val.denominator} ({float(val):.4f})"


def run_exp1_rook_calibration() -> None:
    """实验 1：棋盘直径 2 图校准——核验全图精确最优边数与 2-packing vs LP 证书对比。"""
    print("=" * 78)
    print("【实验 1】直径 2 棋盘图 0/1 欧氏归约校准（精确大整数 + 有理对偶证书）")
    print("=" * 78)
    for q in (3, 4):
        pts, s_id, n_v, m_e = build_rook_graph_diameter2_instance(q)
        dist2 = pairwise_sq_dist_matrix(pts)

        # 逐点精确求解全图最少有向边数
        adj: list[tuple[int, ...]] = []
        total_opt = 0
        total_lp_lb = Fraction(0)
        s_cert = None
        s_pack2 = 0
        for u in range(len(pts)):
            inst = build_local_cover(dist2, u)
            cert = solve_and_certify_local(dist2, inst)
            adj.append(cert.selected_neighbors)
            total_opt += cert.ilp_opt
            total_lp_lb += cert.lp_lower_cert
            if u == s_id:
                s_cert = cert
                s_pack2 = exact_2packing_lower_bound(inst)

        ok, failures = verify_full_navigable_graph(dist2, adj)
        expected_opt = 2 * m_e + n_v + q
        expected_lp_s = Fraction(q * q, 2 * q - 1)
        assert ok and len(failures) == 0, f"全图可导航校验失败：{failures[:5]}"
        assert total_opt == expected_opt, f"全图最优值不符：{total_opt} vs {expected_opt}"
        assert s_cert is not None and s_cert.lp_exact and s_cert.lp_lower_cert == expected_lp_s

        print(f"- {q}x{q} 棋盘（点数={len(pts)}，维数={len(pts[0])}）：")
        print(f"  全图精确核验通过={ok} | 全图 OPT={total_opt}（理论公式 2m+n+q={expected_opt}）")
        print(
            f"  特殊起点 s：2-packing下界={s_pack2} | 精确有理 LP 证书={fmt_frac(s_cert.lp_lower_cert)} "
            f"| 精确 OPT_s={s_cert.ilp_opt} | 单点整数间隙={fmt_frac(s_cert.integrality_gap_upper)}"
        )


def run_exp2_conway_bug_and_repair() -> None:
    """实验 2：复现 Conway 等人联合 JL 投影的 Property 3 漏洞，并验证正交球面码修补构造。"""
    print("\n" + "=" * 78)
    print("【实验 2】Conway 等人（2507.13296 §5.3）JL 漏洞复现 vs 正交球面码纯整数修补")
    print("=" * 78)
    # 选用 3-一致完全超图 K_5^{(3)}：5 个集合，C(5,3)=10 个元素，每个元素频次严格为 3
    v, k = 5, 3
    edges = complete_k_uniform_hypergraph(v, k)
    incidences = [set(e) for e in edges]
    num_sols = 12

    # 2A. 未投影前的精确整数版 Conway 覆盖点集（原文 f=k 与改进 f=ceil(sqrt(k+2)) 对比）
    for improved in (False, True):
        emb = build_conway_covering_point_set(
            num_sets=v,
            incidences=incidences,
            num_solutions=num_sols,
            use_improved_f=improved,
        )
        dist2 = pairwise_sq_dist_matrix(emb.points)
        viols = check_covering_point_set_properties(
            dist2,
            emb.element_ids,
            emb.set_ids,
            emb.solution_ids,
            emb.centroid_id,
            emb.incidences,
        )
        total_v = sum(len(x) for x in viols.values())
        # 验证第一个解点的精确 OPT_s 是否严格等于 OPT_VC + 1 = (v - k + 1) + 1 = 4
        s0 = emb.solution_ids[0]
        cert0 = solve_and_certify_local(dist2, build_local_cover(dist2, s0))
        print(f"- [投影前] {emb.description}：")
        print(
            f"  原始维数={emb.dim} | 四条性质总违例数={total_v} | "
            f"解点 OPT_s={cert0.ilp_opt}（理论 OPT_VC+1={v - k + 2}）| "
            f"解点精确 LP={fmt_frac(cert0.lp_lower_cert)}"
        )
        assert total_v == 0, f"投影前应零违例，却出现：{viols}"
        assert cert0.ilp_opt == (v - k + 2)

    # 2B. 复现原文联合 JL 投影（把解点与元素/集合一起投到低维），检查 Property 3
    base_orig = build_conway_covering_point_set(
        num_sets=v,
        incidences=incidences,
        num_solutions=num_sols,
        use_improved_f=False,
    )
    print("\n- [复现原文漏洞] 对包含解点在内的全部点做联合 JL 整数投影（即使给极高维数 d=2500）：")
    naive_proj = project_naive_joint_jl(base_orig, target_dim=2500, seed=7)
    dist2_naive = pairwise_sq_dist_matrix(naive_proj.points)
    viols_naive = check_covering_point_set_properties(
        dist2_naive,
        naive_proj.element_ids,
        naive_proj.set_ids,
        naive_proj.solution_ids,
        naive_proj.centroid_id,
        naive_proj.incidences,
    )
    s0_naive = naive_proj.solution_ids[0]
    cert_naive = solve_and_certify_local(dist2_naive, build_local_cover(dist2_naive, s0_naive))
    print(
        f"  d={naive_proj.dim} | Prop1违例={len(viols_naive['prop1_centroid_nearest'])} "
        f"| Prop2违例={len(viols_naive['prop2_sets_closer_than_sol'])} "
        f"| Prop3违例(记录上限5)={len(viols_naive['prop3_elem_exact_cover'])} "
        f"| Prop4违例={len(viols_naive['prop4_sol_closer_than_other'])}"
    )
    if viols_naive["prop3_elem_exact_cover"]:
        print(f"  典型 Prop3 违例样本：{viols_naive['prop3_elem_exact_cover'][0]}")
    print(
        f"  结果破坏：解点真实最小邻域从理论值 {v - k + 2} 坍塌为 {cert_naive.ilp_opt}（选到了其他解点偷渡覆盖！）"
    )

    # 2C. 验证我们的正交球面码修补 + f = ceil(sqrt(k+2)) 改进构造！
    print("\n- [验证正交修补构造] 仅投影元素与集合点到 R^{d1} + 正交中心轴 + 正交球面码 R^{d2}：")
    # 扫描一个较小的完全平方维数，搜索零违例精确整数投影
    found_repaired = None
    for d1_try in (400, 900, 1600):
        for seed in range(1, 30):
            cand = build_orthogonal_repaired_low_dim_embedding(
                num_sets=v,
                incidences=incidences,
                num_solutions=num_sols,
                d1=d1_try,
                d2=64,
                seed=seed,
            )
            dist2_rep = pairwise_sq_dist_matrix(cand.points)
            viols_rep = check_covering_point_set_properties(
                dist2_rep,
                cand.element_ids,
                cand.set_ids,
                cand.solution_ids,
                cand.centroid_id,
                cand.incidences,
            )
            if sum(len(x) for x in viols_rep.values()) == 0:
                found_repaired = (cand, dist2_rep)
                break
        if found_repaired is not None:
            break

    assert found_repaired is not None, "未找到零违例正交修补投影，请调大 d1"
    rep_emb, rep_dist2 = found_repaired
    s0_rep = rep_emb.solution_ids[0]
    cert_rep = solve_and_certify_local(rep_dist2, build_local_cover(rep_dist2, s0_rep))
    print(f"  成功找到 100% 零违例纯整数低维实例：{rep_emb.description}")
    print(
        f"  四条性质违例总数=0 | 解点精确 OPT_s={cert_rep.ilp_opt}（严格恢复理论值 {v - k + 2}！）"
        f"| 解点精确有理 LP={fmt_frac(cert_rep.lp_lower_cert)} "
        f"| 整数间隙={fmt_frac(cert_rep.integrality_gap_upper)}"
    )
    assert cert_rep.ilp_opt == v - k + 2


def run_exp3_self_halfspace_integrality_gap() -> None:
    """实验 3：测绘欧氏自诱导半空间覆盖的标准 LP 精确整数间隙（斩杀线 B 基准）。"""
    print("\n" + "=" * 78)
    print("【实验 3】欧氏自诱导半空间覆盖的精确 LP 整数间隙（完全 k-一致超图 K_v^{(k)}）")
    print("=" * 78)
    print(
        f"{'实例':<12} {'f':>3} {'点数':>5} {'维数':>5} {'理论OPT':>8} "
        f"{'精确OPT_s':>9} {'精确LP_s(有理证书)':>22} {'精确间隙 OPT/LP':>20} {'LP精确锁定':>10}"
    )
    print("-" * 102)

    configs = [
        (4, 2),
        (6, 2),
        (8, 2),
        (5, 3),
        (7, 3),
        (6, 4),
        (8, 4),
        (7, 5),
        (8, 5),
    ]
    for v, k in configs:
        edges = complete_k_uniform_hypergraph(v, k)
        emb = build_minimal_hypergraph_vc_instance(v, edges)
        dist2 = pairwise_sq_dist_matrix(emb.points)
        inst = build_local_cover(dist2, emb.source_id)
        cert = solve_and_certify_local(dist2, inst)

        theory_opt = v - k + 1
        assert cert.ilp_opt == theory_opt, f"K_{v}^({k}) 单点最优值偏差：{cert.ilp_opt} vs {theory_opt}"
        # 注意：除了全部元素点外，候选集合点也会被彼此覆盖；当 OPT_VC >= 1 时，
        # 集合点可作为分数变量被选中，且所有元素点的覆盖约束要求 sum_{v in e} x_v >= 1，
        # 验证精确 LP 是否严格等于 v/k（或因“至少选1个集合点来覆盖集合点自身”出现微妙差异！）
        gap_str = fmt_frac(cert.integrality_gap_upper) if cert.lp_exact else (
            f"[{float(cert.integrality_gap_lower):.4f}, {float(cert.integrality_gap_upper):.4f}]"
        )
        print(
            f"K_{v}^({k}){'':<6} {emb.f_param:>3} {len(emb.points):>5} {len(emb.points[0]):>5} "
            f"{theory_opt:>8} {cert.ilp_opt:>9} {fmt_frac(cert.lp_lower_cert):>22} "
            f"{gap_str:>20} {str(cert.lp_exact):>10}"
        )


def run_exp4_full_graph_vs_local_gap() -> None:
    """实验 4：检查完整覆盖点集的全图总边数 OPT / LP 随解点数量 R 的收敛规律。"""
    print("\n" + "=" * 78)
    print("【实验 4】全图平均度整数间隙（全图总 OPT / 总 LP）如何随解点数 |P_SC| 逼近单点间隙")
    print("=" * 78)
    v, k = 6, 4
    edges = complete_k_uniform_hypergraph(v, k)
    incidences = [set(e) for e in edges]
    print(f"基准超图：K_{v}^({k})（集合数={v}, 元素数={len(edges)}, 理论单点 OPT_VC={v - k + 1}, 理论 LP_VC={v}/{k}={v/k:.4f}）")
    for num_sols in (1, 5, 20, 60):
        emb = build_conway_covering_point_set(
            num_sets=v,
            incidences=incidences,
            num_solutions=num_sols,
            use_improved_f=True,
        )
        dist2 = pairwise_sq_dist_matrix(emb.points)

        sum_opt = 0
        sum_lp_lb = Fraction(0)
        sum_lp_ub = Fraction(0)
        non_sol_opt = 0
        non_sol_lp = Fraction(0)
        sol_set = set(emb.solution_ids)

        for u in range(len(emb.points)):
            cert = solve_and_certify_local(dist2, build_local_cover(dist2, u))
            sum_opt += cert.ilp_opt
            sum_lp_lb += cert.lp_lower_cert
            sum_lp_ub += cert.lp_upper_cert
            if u not in sol_set:
                non_sol_opt += cert.ilp_opt
                non_sol_lp += cert.lp_lower_cert

        full_gap = Fraction(sum_opt, 1) / sum_lp_lb
        non_sol_gap = Fraction(non_sol_opt, 1) / non_sol_lp
        print(
            f"- |P_SC|={num_sols:>2}（总点数={len(emb.points):>2}）| "
            f"非解点总 OPT={non_sol_opt}, LP={float(non_sol_lp):.3f}（间隙={float(non_sol_gap):.4f}）| "
            f"全图 OPT={sum_opt}, 精确LP下界={float(sum_lp_lb):.3f} | "
            f"全图间隙={float(full_gap):.4f}"
        )


def main() -> None:
    run_exp1_rook_calibration()
    run_exp2_conway_bug_and_repair()
    run_exp3_self_halfspace_integrality_gap()
    run_exp4_full_graph_vs_local_gap()
    print("\n全部 4 组纯整数 + 精确有理数证书验证实验均圆满完成！")


if __name__ == "__main__":
    main()
