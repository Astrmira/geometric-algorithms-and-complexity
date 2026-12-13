"""核心精确整数几何引擎与有理数 LP 证书核验器的自检测试。

运行方式：
    uv run python tests/test_exact_engine.py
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
)
from src.exact_nav import (
    build_local_cover,
    pairwise_sq_dist_matrix,
    scale_rational_points_to_int,
    verify_full_navigable_graph,
)
from src.geom_cuts import solve_with_geometric_cuts
from src.hyperbolic_embed import (
    build_pach_tardos_4d_halfspaces,
    embed_halfspace_sc_to_hyperbolic_rational,
)
from src.low_dim_search import (
    build_2d_hyperbola_int,
    build_2d_regular_polygon_int,
    build_3d_dodecahedron_int,
    build_3d_egsw28_anisotropic_int,
    build_3d_egsw_paraboloid_int,
    build_rational_moment_hyperbola_int,
)
from src.lp_cert import certify_dual_vector, certify_primal_vector, solve_and_certify_local
from src.nonlocal_cuts import solve_with_nonlocal_cuts
from src.path_a_algorithms import (
    build_3d_greedy_killer_int,
    build_exact_voronoi_dual_delaunay_2d,
    solve_single_source_lp_epsnet_approx,
    solve_undirected_2d_12_7_approx,
    solve_undirected_h2_12_7_approx,
    verify_vc_dim_equals_d_exact,
)
from src.relaxations import solve_and_certify_sa2, solve_and_certify_sdp1
from src.sos_lower_bound import (
    HomogeneousHypergraphInstance,
    build_constant_dim_hyperbolic_hvc_embedding,
    build_exact_homogeneous_sos,
    build_mds_code_fq,
    build_moment_curve_bounded_set_size_embedding,
    build_moment_curve_full_graph_embedding,
    build_moment_curve_single_source_embedding,
    build_polarization_rescaled_jl_embedding,
    verify_boolean_moment_and_localizing_matrices,
    verify_mds_code_and_deg2_identity,
    verify_moment_embedding_exact,
)
from src.undirected_gadgets import (
    build_faraday_cage,
    build_polarity_flipper,
    build_same_polarity_parity_shifter,
    build_sealed_single_hub,
    build_shielded_vertex_hub,
    build_smooth_90_bend,
    build_straight_wire,
    build_two_hub_instance,
    build_vertex_hub_2pt,
)
from src.undirected_nav import (
    build_undirected_cover_constraints,
    solve_and_certify_undirected,
    verify_undirected_navigable,
)


def test_c5_odd_cycle_exact_gap() -> None:
    """校验 5-圈 C_5 顶点覆盖嵌入：精确 OPT=3，精确有理 LP=5/2，间隙严格为 6/5。"""
    edges = [(0, 1), (1, 2), (2, 3), (3, 4), (4, 0)]
    emb = build_minimal_hypergraph_vc_instance(num_vertices=5, hyperedges=edges)
    dist2 = pairwise_sq_dist_matrix(emb.points)
    inst = build_local_cover(dist2, emb.source_id)
    cert = solve_and_certify_local(dist2, inst)
    assert cert.ilp_opt == 3, f"C_5 最小顶点覆盖应为 3，实得 {cert.ilp_opt}"
    assert cert.lp_exact, "C_5 的 LP 证书应精确锁定上下界相等"
    assert cert.lp_lower_cert == Fraction(5, 2), f"C_5 LP 最优值应为 5/2，实得 {cert.lp_lower_cert}"
    assert cert.integrality_gap_upper == Fraction(6, 5)


def test_exact_60_degree_tie_boundary() -> None:
    """校验正三角形（60 度精确平局）：s=(0,0,0), a=(1,1,0), b=(1,0,1) 两两距离平方均为 2。

    在严格不等式下，||a - b||^2 = 2 == ||s - b||^2，故边 s -> a 不能覆盖 b，
    起点的精确最小出度必须为 2（而不是 1）。
    """
    pts = [(0, 0, 0), (1, 1, 0), (1, 0, 1)]
    dist2 = pairwise_sq_dist_matrix(pts)
    assert dist2[0][1] == 2 and dist2[0][2] == 2 and dist2[1][2] == 2
    inst = build_local_cover(dist2, 0)
    cert = solve_and_certify_local(dist2, inst)
    assert cert.ilp_opt == 2, f"精确 60 度平局下出度应为 2，实得 {cert.ilp_opt}"
    assert cert.lp_lower_cert == Fraction(2, 1)

    # 稍微缩小夹角：把 a 移向 (2, 2, 1), b 移向 (2, 1, 2)（仍在等半径球面上，||a||^2=||b||^2=9，||a-b||^2=2 < 9）
    pts_acute = [(0, 0, 0), (2, 2, 1), (2, 1, 2)]
    dist2_a = pairwise_sq_dist_matrix(pts_acute)
    cert_a = solve_and_certify_local(dist2_a, build_local_cover(dist2_a, 0))
    assert cert_a.ilp_opt == 1, f"锐角(<60度)下出度应为 1，实得 {cert_a.ilp_opt}"


def test_certifier_handles_dirty_float_violations() -> None:
    """故意喂入带正越界/负噪声的浮点解，验证有理数证书核验器能严格修剪保真。"""
    edges = [(0, 1), (1, 2), (2, 0)]  # 三角形 K_3，OPT=2, LP=3/2
    emb = build_minimal_hypergraph_vc_instance(num_vertices=3, hyperedges=edges)
    dist2 = pairwise_sq_dist_matrix(emb.points)
    inst = build_local_cover(dist2, emb.source_id)

    # 故意构造越界的浮点对偶向量（全填 0.6，会令某列和 > 1）
    dirty_y = [0.6 if i % 2 == 0 else -1e-4 for i in range(inst.num_targets)]
    lb, y_cert = certify_dual_vector(inst, dirty_y)
    assert lb <= Fraction(3, 2), f"严格对偶下界不可能超过真值 3/2，实得 {lb}"
    assert all(v >= 0 for v in y_cert)

    # 故意构造不足 1 的浮点原始解
    dirty_x = [0.1 for _ in range(inst.num_candidates)]
    ub, x_cert = certify_primal_vector(inst, dirty_x)
    assert ub >= Fraction(3, 2), f"严格原始上界不可能小于真值 3/2，实得 {ub}"
    assert all(v >= 0 for v in x_cert)


def test_rational_scaling_and_full_graph_verify() -> None:
    """检验有理数无损缩放与全图可导航性校验。"""
    rat_pts = [
        (Fraction(0), Fraction(0)),
        (Fraction(1, 3), Fraction(0)),
        (Fraction(0), Fraction(1, 2)),
    ]
    int_pts, denom = scale_rational_points_to_int(rat_pts)
    assert denom == 6
    assert int_pts == [(0, 0), (2, 0), (0, 3)]
    dist2 = pairwise_sq_dist_matrix(int_pts)
    adj = []
    for s in range(len(int_pts)):
        cert = solve_and_certify_local(dist2, build_local_cover(dist2, s))
        adj.append(cert.selected_neighbors)
    ok, failures = verify_full_navigable_graph(dist2, adj)
    assert ok and not failures


def test_sa2_and_sdp1_certificates_on_k3_and_k4() -> None:
    """校验 SA_2 与 SDP_1 纯有理数下界证书在 K_3^(2) 和 K_4^(2) 上的严格正确性。"""
    # 三角形 K_3^(2)：SA_1 = 3/2，而 SA_2 应直接闭环到 OPT = 2！
    e3 = complete_k_uniform_hypergraph(3, 2)
    emb3 = build_barycentric_low_dim_embedding(3, e3)
    assert emb3.is_exact_vc_reduction
    d2_3 = pairwise_sq_dist_matrix(emb3.points)
    inst3 = build_local_cover(d2_3, emb3.source_id)
    sa1_3 = solve_and_certify_local(d2_3, inst3)
    sa2_3 = solve_and_certify_sa2(inst3, use_dominance_reduction=False)
    sdp1_3 = solve_and_certify_sdp1(inst3, use_dominance_reduction=False)
    assert sa1_3.ilp_opt == 2
    assert sa1_3.lp_lower_cert == Fraction(3, 2)
    assert sa2_3.cert_lower_bound == Fraction(2, 1), f"K_3 的 SA_2 应精确为 2，实得 {sa2_3.cert_lower_bound}"
    assert sdp1_3.cert_lower_bound <= Fraction(2, 1)
    assert float(sdp1_3.cert_lower_bound) >= 1.999

    # K_4^(2)：SA_1 = 2，SA_2 理论值 = 8/3，OPT = 3，而 SDP_1 应严格强于 SA_2！
    e4 = complete_k_uniform_hypergraph(4, 2)
    emb4 = build_barycentric_low_dim_embedding(4, e4)
    d2_4 = pairwise_sq_dist_matrix(emb4.points)
    inst4 = build_local_cover(d2_4, emb4.source_id)
    sa1_4 = solve_and_certify_local(d2_4, inst4)
    sa2_4 = solve_and_certify_sa2(inst4, use_dominance_reduction=True)
    sdp1_4 = solve_and_certify_sdp1(inst4, use_dominance_reduction=True)
    assert sa1_4.ilp_opt == 3
    assert sa1_4.lp_lower_cert <= sa2_4.cert_lower_bound <= Fraction(3, 1)
    assert sdp1_4.cert_lower_bound <= Fraction(3, 1)
    assert float(sa2_4.cert_lower_bound) >= 2.666


def test_geometric_cuts_beat_sdp1_on_k64() -> None:
    """校验几何有效割平面的严格合法性，并验证其在 K_6^(4) 上反超黑盒 SDP_1。"""
    edges = complete_k_uniform_hypergraph(6, 4)
    emb = build_minimal_hypergraph_vc_instance(6, edges)
    dist2 = pairwise_sq_dist_matrix(emb.points)
    inst = build_local_cover(dist2, emb.source_id)

    sa1 = solve_and_certify_local(dist2, inst)
    sdp1 = solve_and_certify_sdp1(inst, use_dominance_reduction=True)
    geom = solve_with_geometric_cuts(
        emb.points, dist2, inst, strategy="G1+G2+G3", max_rounds=6, max_window_size=10
    )

    assert sa1.ilp_opt == 3
    assert geom.cert_lower_bound <= Fraction(sa1.ilp_opt)
    assert float(geom.cert_lower_bound) > float(sdp1.cert_lower_bound) + 0.1, (
        f"几何割应显著反超 K_6^(4) 的黑盒 SDP1({float(sdp1.cert_lower_bound):.3f})，"
        f"实得 {float(geom.cert_lower_bound):.3f}"
    )


def test_sdp_ignition_solves_squeezed_k63() -> None:
    """校验 SDP 点火器能把纯 LP 几何割熄火的 7 维强压 K_6^(3) 直接推到精确 OPT = 3。"""
    emb = build_barycentric_low_dim_embedding(6, complete_k_uniform_hypergraph(6, 3))
    dist2 = pairwise_sq_dist_matrix(emb.points)
    inst = build_local_cover(dist2, emb.source_id)
    ignited = solve_with_geometric_cuts(
        emb.points, dist2, inst, strategy="G1+G2+G3", max_rounds=6, ignite_with_sdp=True, sdp_max_vars=36
    )
    assert ignited.cert_lower_bound == Fraction(3, 1), f"SDP点火应精确达 3，实得 {ignited.cert_lower_bound}"
    assert ignited.sdp_ignitions >= 1


def test_low_dim_symmetric_benchmarks() -> None:
    """校验 2D 正七边形（OPT=3, LP=7/3, 间隙 9/7）与 3D 正十二面体（OPT=6, LP=5, 间隙 6/5）。"""
    pts_2d = build_2d_regular_polygon_int(7, radius=10000)
    d2_2d = pairwise_sq_dist_matrix(pts_2d)
    sa1_2d = solve_and_certify_local(d2_2d, build_local_cover(d2_2d, 0))
    assert sa1_2d.ilp_opt == 3 and sa1_2d.lp_lower_cert == Fraction(7, 3)

    pts_3d = build_3d_dodecahedron_int(scale=1000)
    d2_3d = pairwise_sq_dist_matrix(pts_3d)
    sa1_3d = solve_and_certify_local(d2_3d, build_local_cover(d2_3d, 0))
    assert sa1_3d.ilp_opt == 6 and sa1_3d.lp_lower_cert == Fraction(5, 1)


def test_nonlocal_cuts_break_high_girth_boss() -> None:
    """校验全局非局部奇圈与 F2/F3 奇偶割能击穿局部割熄火的围长 >= 5 3-正则图(v=30)。"""
    edges = generate_high_girth_low_deg_hypergraph(30, k=2, target_deg=3, min_berge_girth=5, seed=503)
    emb = build_barycentric_low_dim_embedding(30, edges)
    d2 = pairwise_sq_dist_matrix(emb.points)
    inst = build_local_cover(d2, emb.source_id)
    sa1 = solve_and_certify_local(d2, inst)
    nl = solve_with_nonlocal_cuts(inst, strategy="ODD+F2", max_rounds=8)
    assert sa1.lp_lower_cert == Fraction(15, 1)
    assert nl.cert_lower_bound <= Fraction(sa1.ilp_opt)
    assert float(nl.cert_lower_bound) > 16.0, f"全局非局部割应大幅突破 15.00，实得 {float(nl.cert_lower_bound):.3f}"


def test_2d_exact_gap_theorems() -> None:
    """校验 2D 精确极限主定理：单圆周正 40 边形突破 9/7 (-> 4/3) 与极薄圆环双曲线 H_m (-> 2, 含 SDP_1)。"""
    # 1. 单圆周正 40 边形 (6*6 + 4)：OPT=4, LP=40/13, 间隙=52/40=13/10=1.300 > 9/7！
    pts_40 = build_2d_regular_polygon_int(40, radius=100000)
    d2_40 = pairwise_sq_dist_matrix(pts_40)
    sa1_40 = solve_and_certify_local(d2_40, build_local_cover(d2_40, 0))
    assert sa1_40.ilp_opt == 4 and sa1_40.lp_lower_cert == Fraction(40, 13)
    assert Fraction(sa1_40.ilp_opt) / sa1_40.lp_lower_cert == Fraction(13, 10) > Fraction(9, 7)

    # 2. 极薄圆环双曲线 H_5（半径比 < 1.004）：OPT=2, LP=6/5, SA_1 间隙=5/3, SA_2=SDP_1=10/7！
    pts_h5 = build_2d_hyperbola_int(5, a_base=Fraction(1935, 1000), step=Fraction(1, 5000))
    d2_h5 = pairwise_sq_dist_matrix(pts_h5)
    inst_h5 = build_local_cover(d2_h5, 0)
    sa1_h5 = solve_and_certify_local(d2_h5, inst_h5)
    sa2_h5 = solve_and_certify_sa2(inst_h5, use_dominance_reduction=True)
    sdp_h5 = solve_and_certify_sdp1(inst_h5, use_dominance_reduction=True)
    assert sa1_h5.ilp_opt == 2 and sa1_h5.lp_lower_cert == Fraction(6, 5)
    assert abs(float(sa2_h5.cert_lower_bound) - 10.0 / 7.0) < 1e-6
    assert abs(float(sdp_h5.cert_lower_bound) - 10.0 / 7.0) < 1e-6


def test_h2_klein_halfplane_equivalence() -> None:
    """校验二维双曲平面 H^2 双曲面精确覆盖与 Klein 盘二维开半平面覆盖的 100% 恒等性（零浮点误差）。"""
    # 由 Poincaré 盘有理点 (p, q) (p^2+q^2 < 1) 精确映射到双曲面 x0^2 - x1^2 - x2^2 = 1：
    #   x0 = (1 + p^2 + q^2) / (1 - p^2 - q^2), x1 = 2p / (1 - p^2 - q^2), x2 = 2q / (1 - p^2 - q^2)
    disk_pts = [
        (Fraction(0), Fraction(0)),
        (Fraction(1, 2), Fraction(0)),
        (Fraction(-1, 3), Fraction(1, 4)),
        (Fraction(2, 5), Fraction(3, 5)),
        (Fraction(-1, 2), Fraction(-1, 3)),
        (Fraction(1, 4), Fraction(-2, 3)),
    ]
    hyp: list[tuple[Fraction, Fraction, Fraction]] = []
    for p, q in disk_pts:
        r2 = p * p + q * q
        den = 1 - r2
        x0, x1, x2 = (1 + r2) / den, 2 * p / den, 2 * q / den
        assert x0 * x0 - x1 * x1 - x2 * x2 == 1
        hyp.append((x0, x1, x2))

    # 验证任意有序三元组 (s, u, t) 上，Minkowski 距离比较与 Klein 盘开半平面不等式 100% 一致
    for s in hyp:
        for u in hyp:
            if u == s:
                continue
            for t in hyp:
                if t == s:
                    continue
                mink_ut = u[0] * t[0] - u[1] * t[1] - u[2] * t[2]
                mink_st = s[0] * t[0] - s[1] * t[1] - s[2] * t[2]
                cov_h2 = mink_ut < mink_st

                t1, t2 = t[1] / t[0], t[2] / t[0]
                cov_klein = (u[1] - s[1]) * t1 + (u[2] - s[2]) * t2 > (u[0] - s[0])
                assert cov_h2 == cov_klein, "H^2 覆盖与 Klein 盘开半平面判定不一致！"


def test_3d_and_4d_gap_breakthroughs() -> None:
    """校验 3D EGSW 抛物面抬升击穿 2（13/6）以及 4D 有理矩双曲线击穿 2 奔向 3（15/7 与 SDP_1 闭式）。"""
    # 1. 3D EGSW X_{18} 抬升进 Z^3：OPT=3, LP=18/13, 精确间隙=13/6=2.1667 > 2！
    pts_3d = build_3d_egsw_paraboloid_int(m=2)
    d2_3d = pairwise_sq_dist_matrix(pts_3d)
    sa1_3d = solve_and_certify_local(d2_3d, build_local_cover(d2_3d, 0))
    assert sa1_3d.ilp_opt == 3 and sa1_3d.lp_lower_cert == Fraction(18, 13)
    assert Fraction(sa1_3d.ilp_opt) / sa1_3d.lp_lower_cert == Fraction(13, 6) > Fraction(2, 1)

    # 2. 4D 有理矩双曲线 H_{2, 6}：OPT=3, LP=7/5, SA_1 间隙=15/7 > 2, SA_2=SDP_1=5/3！
    pts_4d = build_rational_moment_hyperbola_int(r=2, m=6)
    d2_4d = pairwise_sq_dist_matrix(pts_4d)
    inst_4d = build_local_cover(d2_4d, 0)
    sa1_4d = solve_and_certify_local(d2_4d, inst_4d)
    sa2_4d = solve_and_certify_sa2(inst_4d, use_dominance_reduction=True)
    sdp_4d = solve_and_certify_sdp1(inst_4d, use_dominance_reduction=True)
    assert sa1_4d.ilp_opt == 3 and sa1_4d.lp_lower_cert == Fraction(7, 5)
    assert abs(float(sa2_4d.cert_lower_bound) - 5.0 / 3.0) < 1e-6
    assert abs(float(sdp_4d.cert_lower_bound) - 5.0 / 3.0) < 1e-6


def test_3d_egsw28_anisotropic_record() -> None:
    """校验 EGSW X_28 + GL_2(Q) 各向异性 3D 抛物面抬升：OPT=3, LP=4/3, 间隙=9/4=2.25, SDP_1 间隙>2.14 (0割)。"""
    pts = build_3d_egsw28_anisotropic_int()
    d2 = pairwise_sq_dist_matrix(pts)
    inst = build_local_cover(d2, 0)
    sa1 = solve_and_certify_local(d2, inst)
    sa2 = solve_and_certify_sa2(inst, use_dominance_reduction=True)
    sdp1 = solve_and_certify_sdp1(inst, use_dominance_reduction=True)
    assert sa1.ilp_opt == 3 and sa1.lp_lower_cert == Fraction(4, 3)
    assert Fraction(sa1.ilp_opt) / sa1.lp_lower_cert == Fraction(9, 4)
    assert float(sa2.cert_lower_bound) < 1.40
    assert float(sdp1.cert_lower_bound) < 1.40 and sdp1.sdp_cuts_added == 0
    assert 3.0 / float(sdp1.cert_lower_bound) > 2.14


def test_h5_rational_hyperbolic_embedding() -> None:
    """校验 Pach-Tardos 4D 半空间到双曲空间 H^5 的纯有理零畸变嵌入（全员 v0^2-||v||^2==1，零反噬）。"""
    pt = build_pach_tardos_4d_halfspaces(c=3, d_depth=2, r_thresh=2)
    emb = embed_halfspace_sc_to_hyperbolic_rational(pt["halfspaces_4d"], pt["targets_4d"])
    assert emb["dim_hyperbolic"] == 5
    assert emb["total"] == 22
    # 独立校验全部 22 个 Minkowski 双曲面点精确满足 v0^2 - ||v||^2 == 1
    for v in emb["mink_pts"]:
        assert v[0] * v[0] - sum(c * c for c in v[1:]) == Fraction(1)
    # 独立校验覆盖矩阵规模与无反噬性质
    cov = emb["cover_mat"]
    m, n = emb["m"], emb["n"]
    guard = m + n
    assert m == 9 and n == 12
    for i in range(m):
        assert cov[guard][i]
    for j in range(n):
        assert not cov[guard][m + j]
        assert sum(1 for col in range(emb["total"]) if cov[m + j][col]) == 1


def test_2d_undirected_np_hardness_gadgets_and_k2() -> None:
    """校验 2D 无向最少边严格可导航图引擎、核心 NP-完全性小装置与端到端 K_2 vs K_2_bar 归约。"""
    import numpy as np
    from scipy.optimize import Bounds, LinearConstraint, milp
    from scipy.sparse import csc_matrix

    # 1. LEGO 0: 5x5 真空密封法拉第笼 (0 残余约束, 40 必选边)
    cage = build_faraday_cage(5, 5)
    res_cage = solve_and_certify_undirected(cage)
    assert res_cage.n_mandatory_edges == 40 and res_cage.n_residual_constraints == 0
    assert res_cage.opt_edges == 40 and res_cage.lp_lower_cert == Fraction(40, 1)

    # 辅助：评估小装置端口 2^k 状态表与零漏气
    def _eval_spec(spec):
        d2 = pairwise_sq_dist_matrix(spec.points)
        all_e, _, res_rows = build_undirected_cover_constraints(d2)
        row_src = []
        by_s = set()
        max_d2 = 0
        drops = set(spec.drop_caps)
        for row in res_rows:
            es = [all_e[ei] for ei in row]
            common = set(es[0])
            for e in es[1:]:
                common &= set(e)
            sp = spec.points[next(iter(common))]
            row_src.append(sp)
            by_s.add(sp)
            if sp not in drops:
                for u, v in es:
                    if d2[u][v] > max_d2:
                        max_d2 = d2[u][v]
        assert all(p in spec.allowed_residual for p in by_s), f"{spec.name} 出现背景墙漏气！"
        vals = []
        k = len(spec.ports)
        for mask in range(1 << k):
            freed = drops | {spec.ports[i] for i in range(k) if (mask >> i) & 1}
            act = [r for r, s in zip(res_rows, row_src) if s not in freed]
            used_e = sorted({ei for r in act for ei in r})
            emap = {ei: j for j, ei in enumerate(used_e)}
            ri, ci = [], []
            for idx, r in enumerate(act):
                for ei in r:
                    ri.append(idx)
                    ci.append(emap[ei])
            A = csc_matrix((np.ones(len(ri)), (ri, ci)), shape=(len(act), len(used_e)))
            res = milp(
                c=np.ones(len(used_e)),
                integrality=np.ones(len(used_e)),
                bounds=Bounds(0, 1),
                constraints=LinearConstraint(A, np.ones(len(act)), np.inf),
                options={"mip_rel_gap": 0.0},
            )
            assert res.status == 0
            vals.append(int(round(res.fun)))
        return vals, max_d2

    # 2. 完整 Z_2 x Z_2 导线套件 + 90° 光滑弯道
    v_w, _ = _eval_spec(build_straight_wire(7))
    v_fl, _ = _eval_spec(build_polarity_flipper())
    v_ps, _ = _eval_spec(build_same_polarity_parity_shifter())
    v_b, _ = _eval_spec(build_smooth_90_bend())
    assert v_w == [7, 6, 6, 6]
    assert v_fl == [7, 7, 7, 6]
    assert v_ps == [7, 7, 7, 6]
    assert v_b == [10, 9, 9, 9]

    # 3. LEGO 4 (极简对称 2 点 3 臂枢纽 (90, ±90)) 与 LEGO 4S (常半径视线封堵版)
    hub4, _, _ = build_vertex_hub_2pt(arm_length=4)
    v_h4, _ = _eval_spec(hub4)
    assert v_h4 == [11, 11, 11, 11, 11, 11, 11, 10]

    sh1 = build_shielded_vertex_hub(ext_length=1)
    v_sh1, d2_sh1 = _eval_spec(sh1)
    assert v_sh1 == [v_sh1[0]] * 7 + [v_sh1[0] - 1]
    assert d2_sh1 <= 1400 * 1400

    # 4. 完整密封单 Hub (零 drop!) 有理 LP/ILP 认证
    cert_h = solve_and_certify_undirected(build_sealed_single_hub(arm_length=4, arm_neutral_flags=(1, 1, 1)))
    assert cert_h.ilp_proven_optimal and cert_h.lp_lower_cert <= cert_h.lp_upper_cert <= Fraction(cert_h.opt_edges)

    # 5. 端到端完整密封 Z^2 对照：K_2_bar (alpha=2) vs K_2 (alpha=1)
    def _res_opt(pts):
        d2 = pairwise_sq_dist_matrix(pts)
        all_e, mand, res_rows = build_undirected_cover_constraints(d2)
        used_e = sorted({ei for r in res_rows for ei in r})
        emap = {ei: j for j, ei in enumerate(used_e)}
        ri, ci = [], []
        for idx, r in enumerate(res_rows):
            for ei in r:
                ri.append(idx)
                ci.append(emap[ei])
        A = csc_matrix((np.ones(len(ri)), (ri, ci)), shape=(len(res_rows), len(used_e)))
        res = milp(
            c=np.ones(len(used_e)),
            integrality=np.ones(len(used_e)),
            bounds=Bounds(0, 1),
            constraints=LinearConstraint(A, np.ones(len(res_rows)), np.inf),
            options={"mip_rel_gap": 0.0},
        )
        chosen = [all_e[used_e[j]] for j in range(len(used_e)) if res.x[j] > 0.5]
        ok, _ = verify_undirected_navigable(d2, list(mand) + chosen)
        assert ok
        return int(round(res.fun))

    b0_bar = _res_opt(build_two_hub_instance(False, locks=(1, 1)))
    opt_bar = _res_opt(build_two_hub_instance(False, locks=(0, 0)))
    assert b0_bar - opt_bar == 2

    b0_k2 = _res_opt(build_two_hub_instance(True, locks=(1, 1)))
    opt_k2 = _res_opt(build_two_hub_instance(True, locks=(0, 0)))
    assert b0_k2 - opt_k2 == 1


def test_path_b_sos_and_moment_embeddings() -> None:
    """校验路径 B 核心模块：F_q MDS 2-阶恒等式、齐次 SoS 有理 LDL^T、d=2k+O(log N) 矩曲线与常维 H^{2k+1} 嵌入。"""
    # 1. F_q MDS 码对偶距离 3 与精确 2-阶恒等式
    for q in (2, 3, 5):
        res = verify_mds_code_and_deg2_identity(q)
        assert res["dual_distance"] == 3 and res["deg2_identity_verified"]

    # 2. AG(2, 4) (q=3, k=4, N=16, M=20) 齐次 F_3-MDS 度-2 SoS 精确严格间隙 21/16
    add4 = [[i ^ j for j in range(4)] for i in range(4)]
    mul4 = [[0, 0, 0, 0], [0, 1, 2, 3], [0, 2, 3, 1], [0, 3, 1, 2]]
    ag24_edges = [
        tuple(sorted(x * 4 + add4[mul4[m][x]][c] for x in range(4)))
        for m in range(4)
        for c in range(4)
    ] + [tuple(sorted(c * 4 + y for y in range(4))) for c in range(4)]
    code3 = build_mds_code_fq(3)
    inst_ag = HomogeneousHypergraphInstance(q=3, k=4, num_vertices=16, hyperedges=tuple(ag24_edges))
    pe_ag = build_exact_homogeneous_sos(inst_ag, code3, t=1, tau=1)
    cert_ag = verify_boolean_moment_and_localizing_matrices(
        pe_ag, check_full_bool_moment_deg=1, check_localizing_deg=0
    )
    assert cert_ag["bool_moment_psd"] and cert_ag["sos_objective"] == Fraction(16, 3)
    assert cert_ag["deg2_identity_exact_edges"] == 20

    # 3. 确定性纯整数矩曲线单起点与全图 4 类点嵌入 (d = 2k + O(log N))
    emb_ss = build_moment_curve_single_source_embedding(16, ag24_edges)
    verify_moment_embedding_exact(emb_ss, ag24_edges)
    assert emb_ss.d_moment == 9 and emb_ss.dim <= 35

    emb_fg = build_moment_curve_full_graph_embedding(16, ag24_edges, num_solutions=6)
    verify_moment_embedding_exact(emb_fg, ag24_edges)

    # 4. 对偶有界集合大小嵌入 (d = 2s + O(log M))
    dual_sets = [(0, 1), (1, 2), (2, 3), (3, 0), (0, 2), (1, 3)]
    dual_inc = [[u for u, S in enumerate(dual_sets) if ei in S] for ei in range(4)]
    emb_dual = build_moment_curve_bounded_set_size_embedding(len(dual_sets), dual_sets, num_elements=4)
    verify_moment_embedding_exact(emb_dual, dual_inc)

    # 5. 极化重标定 JL 小整数嵌入 (d = O(k log N))
    ok_any = False
    for sd in range(1, 30):
        _, _, _, bits_jl, ok_jl = build_polarization_rescaled_jl_embedding(
            6, complete_k_uniform_hypergraph(6, 3), target_dim=256, seed=sd
        )
        if ok_jl and bits_jl <= 16:
            ok_any = True
            break
    assert ok_any

    # 6. 常维精确有理双曲嵌入 H^9 (k=4 -> 2k+1 = 9，零 log N 因子！)
    hyp_res = build_constant_dim_hyperbolic_hvc_embedding(16, ag24_edges)
    assert hyp_res["dim_hyperbolic"] == 9
    for pt in hyp_res["mink_pts"]:
        assert pt[0] * pt[0] - sum(c * c for c in pt[1:]) == Fraction(1)


def test_path_a_algorithms() -> None:
    """校验路径 A 正面算法：R^2 & H^2 12/7-近似、VC-dim=d、3D 贪心陷阱与 SH (Weak ETH) 3-正则嵌入。"""
    from src.hyperbolic_embed import poincare_to_minkowski_rational

    # 1. R^2 12/7-近似（共圆 4x4 正方形晶格 + 两平行竖线长跳反例）
    sq4 = [(i * 100, j * 100) for i in range(4) for j in range(4)]
    dg_sq = build_exact_voronoi_dual_delaunay_2d(sq4)
    assert len(dg_sq) == 24  # 彻底免疫四点共圆退化！
    res_sq = solve_undirected_2d_12_7_approx(sq4)
    assert len(res_sq.best_edges) == 24 and res_sq.max_residual_deg_after_mand == 0

    lines2 = [(-1000, i * 10) for i in range(8)] + [(1000, i * 10) for i in range(8)]
    cert_l2 = solve_and_certify_undirected(lines2)
    res_l2 = solve_undirected_2d_12_7_approx(lines2)
    assert res_l2.num_matched_mutual == 8
    assert len(res_l2.best_edges) == cert_l2.opt_edges
    assert Fraction(len(res_l2.best_edges), cert_l2.opt_edges) < Fraction(12, 7)

    # 2. H^2 12/7-近似（零开方精确有理 Minkowski 坐标）
    h2_w = [(Fraction(0), Fraction(0))]
    for k_t in (-3, -1, 0, 1, 2, 4):
        t = Fraction(k_t, 2)
        u1 = (1 - t * t) / (1 + t * t)
        u2 = (2 * t) / (1 + t * t)
        h2_w.append((u1 * Fraction(2, 3), u2 * Fraction(2, 3)))
    mink_h2 = [poincare_to_minkowski_rational(w) for w in h2_w]
    res_h2 = solve_undirected_h2_12_7_approx(mink_h2)  # type: ignore[arg-type]
    assert res_h2.dg_edges_count <= 3 * len(mink_h2) - 6

    # 3. 精确 VC-dim == d 校验（d = 1..4）
    for d_v in (1, 2, 3, 4):
        vc = verify_vc_dim_equals_d_exact(d_v)
        assert vc["exact_vc_dim"] == d_v and vc["linear_dep_obstruction_on_d_plus_1"]

    # 4. 3D 贪心陷阱族：LP+eps-net 精确命中 OPT=2，严格击败贪心 (>= 4)
    gk3 = build_3d_greedy_killer_int(num_layers=5)
    ap_gk = solve_single_source_lp_epsnet_approx(gk3, source=0, compute_exact_opt=True, seed=7)
    assert ap_gk.ilp_opt == 2 and ap_gk.epsnet_size == 2 and ap_gk.greedy_size >= 4


def test_path_c_h4_and_3d_balls() -> None:
    """校验路径 C：纯有理 Cantor-Clifford 环面零守卫 H^4 爆裂、3D 球对偶 VC-dim=2 及原始 3D 球实现。"""
    from experiments.exp09_hyperbolic_h5_blowup import solve_certified_lp_from_rows
    from src.path_c_h4_and_3d_balls import (
        build_pach_tardos_cantor_clifford,
        generate_random_pt_lemma31_instance,
        verify_exact_vc_dim_equals_2_dual,
    )

    # 1. 对称有理 Cantor-Clifford 环面：R(3,2,2) 与 R(4,2,2) 精确 3D 球 + 零守卫 H^4 + VC-dim == 2
    for c, d_depth, r_th, exp_lp in [(3, 2, 2, Fraction(9, 2)), (4, 2, 2, Fraction(6, 1))]:
        inst = build_pach_tardos_cantor_clifford(c, d_depth, r_th, build_h4=True, verify_3d_balls=True)
        has2, no3 = verify_exact_vc_dim_equals_2_dual(inst["orig_inc"])  # type: ignore[arg-type]
        assert has2 and no3
        assert inst["min_u_norm2"] > Fraction(127, 100)  # type: ignore[operator]
        total_h4 = int(inst["total_h4"])  # type: ignore[arg-type]
        cov_h4 = inst["cover_mat_h4"]  # type: ignore[assignment]
        h4_rows = [[a for a in range(total_h4) if cov_h4[a][b]] for b in range(total_h4)]  # type: ignore[index]
        lb, ub = solve_certified_lp_from_rows(total_h4, h4_rows)
        assert lb == ub == exp_lp

    # 2. 非对称有理 Cantor-Clifford 环面：原始 3D 球实现 Pach-Tardos Lemma 3.1
    pt_inst = generate_random_pt_lemma31_instance(n=20, T=4, r_heavy=3, seed=42)
    subsets = pt_inst["subsets"]  # type: ignore[assignment]
    assert len(subsets) > 0  # type: ignore[arg-type]
    assert all(len(s) == 3 for s in subsets)  # type: ignore[union-attr]


def test_route1_low_dim_dichotomy() -> None:
    """校验路线 1 三大定理：H^3 极限球面强 NP-完全、严格一般位置 2D/H^2 无向强 NP-完全及 27/17-近似。"""
    import math
    import numpy as np
    from src.route1_low_dim_dichotomy import (
        approx_undirected_2d_27_17,
        build_polarity_flipper_gp,
        certify_h3_horosphere_reduction,
        lift_gp_2d_to_minkowski_h2_certified,
        perturb_strict_general_position_int,
        solve_sealed_undirected_fast_gp,
        verify_antisymmetric_dual_half_on_grid,
    )
    from src.undirected_gadgets import build_two_hub_instance

    # 1. 定理 15.1：H^3 极限球面归约（零开方精确有理双曲面）
    c8_pts = [(x, y) for x in range(3) for y in range(3) if (x, y) != (1, 1)]
    cert_c8 = certify_h3_horosphere_reduction("Grid C_8", c8_pts, verify_all_non_sources=True)
    assert cert_c8.gamma_grid == 3 and cert_c8.opt_source_h3 == 3
    assert cert_c8.sum_b_formula == cert_c8.sum_b_exact == 21
    assert cert_c8.opt_dir_h3_total == 24

    g4_pts = [(x, y) for x in range(4) for y in range(4)]
    cert_g4 = certify_h3_horosphere_reduction("Grid 4x4", g4_pts, verify_all_non_sources=True)
    assert cert_g4.gamma_grid == 4 and cert_g4.opt_source_h3 == 4
    assert cert_g4.sum_b_formula == cert_g4.sum_b_exact == 49
    assert cert_g4.opt_dir_h3_total == 53

    # 2. 定理 15.2：反对称对偶权 1/2 引理 + 平局免疫翻转器 + 零平局一般位置 & 精确 H^2 密封 K2_bar / K2
    e_grid, max_cov, n_g = verify_antisymmetric_dual_half_on_grid(5, 5, seed=75)
    assert n_g == 25 and e_grid == 40 and max_cov == 2
    assert len(build_polarity_flipper_gp().points) == 55

    for has_edge, exp_opt, exp_alpha, s_id in [(False, 506, 2, 400), (True, 502, 1, 402)]:
        pts_off = build_two_hub_instance(has_edge, (1, 1))
        pts_free = build_two_hub_instance(has_edge, (0, 0))
        opt_off_e, mand_off_e, _ = solve_sealed_undirected_fast_gp(pts_off)
        opt_free_e, mand_free_e, _ = solve_sealed_undirected_fast_gp(pts_free)
        gp_off = perturb_strict_general_position_int(pts_off, seed=s_id)
        gp_free = perturb_strict_general_position_int(pts_free, seed=s_id + 1)
        opt_off_gp, _, _ = solve_sealed_undirected_fast_gp(gp_off)
        opt_free_gp, _, _ = solve_sealed_undirected_fast_gp(gp_free)
        mink_free, _ = lift_gp_2d_to_minkowski_h2_certified(gp_free)
        assert len(mink_free) == len(gp_free)
        assert opt_off_gp == opt_off_e and opt_free_gp == opt_free_e == exp_opt
        assert opt_off_gp + (mand_free_e - mand_off_e) - opt_free_gp == exp_alpha

    # 3. 定理 15.3：2D 无向 27/17-近似算法（Vizing 对消界 + 严格 < 27/17）
    rng = np.random.default_rng(153)
    tri_4x4 = []
    for j in range(4):
        for i in range(4):
            x = 10000 * i + (5000 if j % 2 == 1 else 0) + (80 if i % 2 == 0 else -80)
            y = int(round(5000 * math.sqrt(3.0) * j))
            tri_4x4.append((x + int(rng.integers(-15, 16)), y + int(rng.integers(-15, 16))))
    test_sets = [
        [(100 * i, 100 * j) for i in range(4) for j in range(4)],
        tri_4x4,
        [(100 * i, 0) for i in range(8)] + [(100 * i + 25, 1000) for i in range(8)],
    ]
    for pts in test_sets:
        res = approx_undirected_2d_27_17(pts)
        opt_exact, _, _ = solve_sealed_undirected_fast_gp(pts)
        assert 5 * res.branch1_raw_count <= 9 * opt_exact - 4 * res.num_mandatory
        assert 17 * len(res.best_edges) < 27 * opt_exact


def test_path_d_beyond_sos() -> None:
    """校验路径 D 三大定理：模 p 天花板、全图 Möbius+Hybrid SoS+AIP 崩溃、Ramanujan 谱认证与非二元 MDS 超越 SoS 还原。"""
    from experiments.exp11_sos_and_moment_embedding import _build_high_girth_hypergraph
    from src.path_d_beyond_sos import (
        build_simple_kd_regular_hypergraph,
        certify_beyond_sos_planted_mds_recovery,
        certify_global_mobius_aip_and_shift_witness,
        certify_h9_dual_opt_counterexample,
        certify_hybrid_full_support_sos_aip,
        certify_mod_p_ceiling_on_hypergraph,
        certify_shadow_hoffman_exact,
        certify_unavoidable_noise_worst_case_gap,
        generate_global_fp_homology_cuts,
        verify_mds_rigidity_stability_exact,
    )

    # 1. 定理 16.1：简单 (3, 4)-正则超图上的全局 mod-2 同调割 +O(1) 天花板认证
    e_reg = build_simple_kd_regular_hypergraph(36, 3, 4, seed=101)
    cuts2 = generate_global_fp_homology_cuts(36, e_reg, p=2, max_cuts=40)
    assert len(cuts2) > 0
    c_mod = certify_mod_p_ceiling_on_hypergraph(36, e_reg, k=3, p=2, tau_check=4, global_cut_vectors=cuts2)
    assert c_mod.all_cuts_satisfied_by_uniform_x

    # 2. 定理 16.2：全图 n-阶 Möbius Z-仿射测度 (AIP_n=0) + 3-覆盖平移见证 + 全支撑 Hybrid 度-2 SoS + 欧氏/双曲推送
    mc = certify_global_mobius_aip_and_shift_witness(
        7, [(0, 1, 2), (1, 2, 3), (2, 3, 4), (3, 4, 5), (4, 5, 6), (5, 6, 0), (0, 2, 4)]
    )
    assert mc.total_mass == 1 and mc.max_abs_low_order_marginal == 0 and mc.aip_n_objective == 0
    assert mc.shift_witness_all_passed

    hg3 = _build_high_girth_hypergraph(16, 3, min_berge_girth=5, target_edges=6, seed=42)
    hc = certify_hybrid_full_support_sos_aip(16, hg3, q=2, t=1, tau=3, verify_geometric_pushforward=True)
    assert hc.num_positive_tuples_on_edge == 7 and hc.min_positive_tuple_prob > 0
    assert hc.hybrid_objective < hc.mds_objective + Fraction(1)
    assert hc.geometric_pushforward_verified and hc.h_embed_dim == 7

    # 3. 定理 16.3：精确大整数 Cholesky-Gershgorin 谱认证（突破 1/3）+ MDS 刚性稳定 + Planted F_3-MDS 盲态超越 SoS 还原
    e_39 = build_simple_kd_regular_hypergraph(90, 3, 9, seed=309)
    sc = certify_shadow_hoffman_exact(90, e_39, k=3, d=9, den_lam=1000)
    assert sc.gershgorin_min_margin > 0 and sc.certified_vc_ratio > Fraction(1, 3)
    # 校验全 1 覆盖上的精确有理 MDS 刚性稳定不等式
    _, eps_all1, rhs_all1 = verify_mds_rigidity_stability_exact(90, e_39, 3, 9, [1] * 90, sc.certified_neg_lam)
    assert eps_all1 == 0 and eps_all1 <= rhs_all1

    rc3 = certify_beyond_sos_planted_mds_recovery(q=3, n=60, density_delta=4, seed=202612)
    assert rc3.planted_ker_dim == 1 and rc3.recovered_exact_match and rc3.random_ker_dim == 0

    # 4. 命题 16.4：9 点 30 边 10-正则连通简单 3-超图反例 H_9（同图双最优解 eps_alg=0 与 3/5）
    h9 = certify_h9_dual_opt_counterexample()
    assert h9.n == 9 and h9.m == 30 and h9.degree_regular == 10 and h9.opt_vc_size == 5
    assert h9.eps_alg_c1 == Fraction(0) and h9.eps_alg_c2 == Fraction(3, 5)
    assert h9.ker_f2_dim == 1 and h9.kernel_recovers_c1

    # 5. 定理 16.6（线性升级版）：Gabber-Galil 真扩展图 + 私有度-1 顶点固定正比例不可避噪间隙族
    uc = certify_unavoidable_noise_worst_case_gap(solve_exact_residuals=True, verify_adversarial_scaling=False)
    assert uc.master_lemma_q2_q3_verified and uc.n == 153 and uc.m == 139
    assert 0 < uc.s_min_yes <= uc.d_k0_yes_exact <= uc.s_witness_yes < uc.t_master_lb_no <= uc.d_k0_no_exact


def test_noisy_parity_and_kikuchi_dichotomy() -> None:
    """校验笔记 17 的有限构型、局部奇割、Pasch 检测及指定种子的谱恢复结果。"""
    from itertools import combinations
    import numpy as np
    from src.noisy_parity_dichotomy import (
        build_debiased_diamond_kikuchi_operator,
        find_zero_cost_odd_cut,
        pasch_detection,
        certify_bounded_magic_and_syzygy_dichotomy,
        certify_spectator_gauge_and_mup_spike_exact,
        run_zero_prior_diamond_kikuchi_blind_recovery,
        sample_planted_2wise_mu_p_hypergraph,
        verify_universal_2r_additivity_and_two_state_collapse,
    )

    assert verify_universal_2r_additivity_and_two_state_collapse()

    sc = certify_spectator_gauge_and_mup_spike_exact()
    assert sc.gauge_identity_exact and sc.mup_rank1_spike_identity_exact
    assert sc.ld_t3_v4_count == 60 and sc.ld_t4_2reg_count == 75

    dc = certify_bounded_magic_and_syzygy_dichotomy()
    assert dc.mobius_3disj_l1_norm == 343 and dc.explicit_fractional_ceiling_verified
    assert (dc.block_odd_sets, dc.old_block_violations, dc.repaired_block_violations) == (1024, 16, 0)
    assert dc.mixed_sampled_odd_sets == 1200
    assert abs(dc.small_yes_syzygy_lp - 2.0) < 1e-5 and dc.small_no_syzygy_lp > 11.0

    # 三行的边界只有私有点。把该点成本改为一半，仍有违反割，但没有零代价割。
    three = [(0, 2, 4), (0, 2, 5), (4, 5, 8)]
    z = [Fraction(0)] * 8 + [Fraction(1)]
    assert find_zero_cost_odd_cut(three, z, [Fraction(0)] * 3) == [0, 1, 2]
    assert find_zero_cost_odd_cut(three, z, [Fraction(0), Fraction(1, 4), Fraction(0)]) is None
    z[-1] = Fraction(1, 2)
    assert find_zero_cost_odd_cut(three, z, [Fraction(0)] * 3) is None

    # 六点 30 个构型中恰有六个包含指定三元边，单边图可独立算出得分与决策。
    q = Fraction(1, 4)
    assert pasch_detection(6, [(2, 1, 0)], q) == (24*q**4 + 6*(1-q)*(-q)**3, False)
    assert pasch_detection(6, list(combinations(range(6), 3)), q) == (30*(1-q)**4, True)
    assert pasch_detection(7, [], q)[0] == 210*q**4

    # 在四点上枚举独立伯努利零假设的全部图，验证经验中心化引入的负协方差。
    triples = list(combinations(range(4), 3))
    null_mean = Fraction(0)
    for mask in range(1 << 4):
        edges = [edge for i, edge in enumerate(triples) if (mask >> i) & 1]
        matrix, _ = build_debiased_diamond_kikuchi_operator(4, edges)
        null_mean += q**len(edges) * (1-q)**(4-len(edges)) * Fraction(matrix[2, 3])
    assert null_mean == -q*(1-q)/4
    ordered = build_debiased_diamond_kikuchi_operator(4, [(0, 1, 2), (0, 1, 3)])
    permuted = build_debiased_diamond_kikuchi_operator(4, [(0, 1, 2), (1, 0, 3)])
    assert all(np.array_equal(a, b) for a, b in zip(ordered, permuted))

    eds_pl, c_true, _ = sample_planted_2wise_mu_p_hypergraph(120, int(round(3.5 * (120**1.5))), 0.58, seed=2027)
    r_pl, sh_pl, c_rec = run_zero_prior_diamond_kikuchi_blind_recovery(120, eds_pl)
    assert sh_pl < 1.25 and r_pl > 2.0 and c_rec == c_true


def test_pure_binary_system_anatomy() -> None:
    """校验笔记 18 三大定理：Phi_pure 的 h>=2 精确无损刚性、打乱超图线性时间盲反编译与克隆提升引理。"""
    import numpy as np
    from src.path_d_beyond_sos import build_unavoidable_noise_3lin_hypergraph
    from src.pure_binary_system import (
        blind_decompile_unlabelled_hypergraph,
        certify_pure_binary_rigidity_theorem,
        compute_blind_input_lower_bound_on_d,
        exact_source_min_unsat,
        signed_diamond_kikuchi_hastad_refuter,
        verify_clone_lifting_sos_zero_exact,
    )

    rc = certify_pure_binary_rigidity_theorem()
    assert rc.critical_k4_h == Fraction(2) and rc.critical_cases_exact_match == 25
    assert rc.subcritical_phi_pure < 2 * rc.subcritical_u_star

    rng = np.random.default_rng(2028)
    eq_adv = [(0, 1, 2, 0)] * 10 + [(0, 1, 2, 1)] * 10
    na, _, edsa, _ = build_unavoidable_noise_3lin_hypergraph(3, eq_adv, num_bad_blocks=3)
    perm = rng.permutation(na).tolist()
    shuf = [tuple(rng.permutation([perm[v] for v in e]).tolist()) for e in edsa]
    rng.shuffle(shuf)
    d_lb, u_lb, dec = compute_blind_input_lower_bound_on_d(na, shuf)  # type: ignore[arg-type]
    assert dec.num_bad_blocks == 3 and u_lb == Fraction(10)
    assert exact_source_min_unsat(dec.num_vars, dec.equations) == 10 and d_lb >= 16

    assert verify_clone_lifting_sos_zero_exact()


def test_pasch_certificates_and_zero_diamond() -> None:
    """校验笔记 19 四大定理：权重 4 分类、零钻石 PG(k-1,2) Pasch 打包与旗解码、真阶-2 Kikuchi 算子及稀疏对偶距离天花板。"""
    import math
    import numpy as np
    from src.pasch_certificates import (
        build_high_even_girth_sparse_3lin,
        build_projective_steiner_system,
        certify_pasch_packing_lower_bound_exact,
        certify_sparse_dual_distance_ceiling_exact,
        certify_unlabelled_hypergraph_pasch_bound_exact,
        classify_weight4_parity_checks_exact,
        decode_pg_steiner_flag_1flip,
        level2_cauchy_schwarz_kikuchi_spectrum,
        verify_pg_pasch_algebra_exact,
    )
    from src.path_d_beyond_sos import build_unavoidable_noise_3lin_hypergraph
    from src.pure_binary_system import signed_diamond_kikuchi_hastad_refuter

    w4 = classify_weight4_parity_checks_exact()
    assert (w4.wheel4_count, w4.paired_diamond_count, w4.pasch_count) == (90, 45, 30)

    alg4 = verify_pg_pasch_algebra_exact(4)
    assert alg4.num_pasch == 105 and alg4.exact_gram_identity_holds

    rng = np.random.default_rng(1919)
    n5, lines5 = build_projective_steiner_system(5)
    x5 = rng.integers(0, 2, size=n5).tolist()
    # 低噪精确恢复 (w = 3 <= (31 - 3) // 6 = 4)
    flip5 = set(rng.choice(len(lines5), size=3, replace=False).tolist())
    eq5_low = [(a, b, c, (x5[a] ^ x5[b] ^ x5[c]) ^ (1 if ei in flip5 else 0)) for ei, (a, b, c) in enumerate(lines5)]
    c5_low = certify_pasch_packing_lower_bound_exact(n5, eq5_low)
    _, u5_dec = decode_pg_steiner_flag_1flip(5, eq5_low)
    assert c5_low.certified_lp_bound == Fraction(3) and u5_dec == 3

    # 真阶-2 Kikuchi 在可满足零钻石实例上精确特征值 == N - 3 = 28（而 S_diam == 0）
    eq5_sat = [(a, b, c, x5[a] ^ x5[b] ^ x5[c]) for a, b, c in lines5]
    assert signed_diamond_kikuchi_hastad_refuter(n5, eq5_sat) == (0.0, 0.0)
    lam_kcs, _, _ = level2_cauchy_schwarz_kikuchi_spectrum(n5, eq5_sat)
    assert math.isclose(lam_kcs, float(n5 - 3), rel_tol=1e-11)

    # 无标签零钻石超图盲反编译 + Pasch 线性下界认证
    eq4_no = [(a, b, c, int(rng.integers(0, 2))) for _, (a, b, c) in enumerate(build_projective_steiner_system(4)[1])]
    nh4, _, ed4, _ = build_unavoidable_noise_3lin_hypergraph(15, eq4_no, num_bad_blocks=2)
    perm = rng.permutation(nh4).tolist()
    shuf4 = [tuple(rng.permutation([perm[v] for v in e]).tolist()) for e in ed4]
    rng.shuffle(shuf4)
    d_lb4, p_cert4, _ = certify_unlabelled_hypergraph_pasch_bound_exact(nh4, shuf4)  # type: ignore[arg-type]
    assert p_cert4.certified_lp_bound >= Fraction(6) and d_lb4 >= 16

    # 稀疏高偶围长对偶距离天花板
    eq_sp = build_high_even_girth_sparse_3lin(num_vars=18, num_equations=32, seed=1904)
    sp_c = certify_sparse_dual_distance_ceiling_exact(18, eq_sp)
    assert sp_c.exact_dual_distance >= 8 and sp_c.weight_le4_lp_bound == Fraction(0)
    assert sp_c.all_parity_lp_ceiling < Fraction(sp_c.exact_u_star)


def test_kikuchi_concentration_and_high_girth() -> None:
    """校验笔记 20 四大定理：经验中心化钻石谱集中、零先验两折交叉拟合 100% 恢复、无叶围长 6/8 立方对偶归约与无桥对偶障碍。"""
    import numpy as np
    from src.kikuchi_concentration_and_high_girth import (
        audit_anti_local_decompilation,
        build_cubic_dual_port_gadget,
        build_heawood_6cage,
        build_leaf_free_high_girth_maxcut_hypergraph,
        build_tutte_coxeter_8cage,
        evaluate_diamond_spectral_concentration,
        recover_planted_cover_crossfit_exact,
        sample_planted_bernoulli_3hypergraph,
        solve_d_hw_exact_milp,
        solve_exact_net_weight_milp,
        verify_schonberger_bridgeless_obstruction_exact,
    )

    rng = np.random.default_rng(2020)
    cov, qt, eds = sample_planted_bernoulli_3hypergraph(120, 0.58, 5200.0, rng)
    rep = evaluate_diamond_spectral_concentration(120, 0.58, cov, qt, eds)
    assert rep.cubic_sign_stat_correct and rep.empirical_centering_rel_err < 0.05
    assert recover_planted_cover_crossfit_exact(120, eds) == cov

    # 校验 Heawood 6-笼与 Tutte-Coxeter 8-笼对偶端口净重差 == +1 且 Berge 围长精确为 6 与 8
    gad6 = build_cubic_dual_port_gadget("Heawood-6", *build_heawood_6cage())
    gad8 = build_cubic_dual_port_gadget("TutteCoxeter-8", *build_tutte_coxeter_8cage())
    assert gad6.berge_girth == 6 and gad8.berge_girth == 8
    a0_8, _, _ = solve_exact_net_weight_milp(gad8.num_vertices, gad8.edges, {gad8.port_vertex: 0})
    a1_8, _, r1_8 = solve_exact_net_weight_milp(gad8.num_vertices, gad8.edges, {gad8.port_vertex: 1})
    assert a1_8 == gad8.num_hyperedges and a0_8 == gad8.num_hyperedges - 1 and r1_8 == 0

    # 校验 C_6 (MaxCut=6) vs 2*C_3? 取 C_6 (6点6边, 围长6, MaxCut=6) 的无叶围长-6 归约超图精确 D(H, W) 与反编译免疫
    c6_eds = [(i, (i + 1) % 6) for i in range(6)]
    nh, eh, w_base = build_leaf_free_high_girth_maxcut_hypergraph(6, c6_eds, gad6)
    aud = audit_anti_local_decompilation(nh, eh)
    assert aud.num_degree1_leaves == 0 and aud.berge_girth == 6
    assert aud.note18_blind_decompile_failed and aud.pasch_weight4_lp_bound == Fraction(0)
    d_c6, _ = solve_d_hw_exact_milp(nh, eh, w_base + 8)
    assert d_c6 == 8 - 6 == 2

    assert verify_schonberger_bridgeless_obstruction_exact()


def test_extended_cg_bounds_and_regular_ports() -> None:
    """校验笔记 21 四大结果：第 0 轮投影恒等式与局部两轮零界、纤维盒桥接定理、1.7-闭集极小奇 SCC 与 (3,3)-双正则穿孔谱。"""
    import numpy as np
    from experiments.exp20_extended_cg_and_regular_girth import (
        build_linear_l6_benchmark,
        build_strict_linear_girth3_benchmark,
    )
    from src.extended_cg_bounds import (
        analyze_punctured_33_biregular_gadgets_exact,
        audit_rank1_cg_box_via_fischetti_lodi,
        certify_asymptotic_linear_cg_parameters,
        construct_coupled_fiber_box_witness_exact,
        decompose_three_halves_in_parity4_exact,
        decompose_two_halves_in_parity4_exact,
        verify_17_closure_intersection_and_scc_step_exact,
        verify_hypergraph_19_expansion_exact,
        verify_pure_local_two_round_zero_on_linear_hypergraph,
    )
    from src.kikuchi_concentration_and_high_girth import (
        build_cubic_dual_port_gadget,
        build_heawood_6cage,
    )
    from src.pasch_certificates import build_projective_steiner_system

    # 1. 有理凸组合分解与 PG(3,2) 纯局部两轮零下界
    for b_bit in (0, 1):
        decompose_three_halves_in_parity4_exact(b_bit, Fraction(2, 7))
        decompose_two_halves_in_parity4_exact(b_bit, 1, 1, Fraction(5, 7))
    rng = np.random.default_rng(2121)
    nv4, lines4 = build_projective_steiner_system(4)
    eqs4 = [(a, b, c, (0x7B8A4A4F4 >> ei) & 1) for ei, (a, b, c) in enumerate(lines4)]
    dirs4 = [(rng.integers(-2, 3, size=nv4).tolist(), rng.integers(-2, 3, size=len(eqs4)).tolist()) for _ in range(16)]
    assert verify_pure_local_two_round_zero_on_linear_hypergraph(nv4, eqs4, dirs4) == 16 * 12

    # 2. 纤维盒桥接定理构造性见证 + Fischetti-Lodi 秩-1 CG 零违约核验
    n10, eq10, rhs10, odd10, l10, u10 = build_linear_l6_benchmark()
    for _ in range(40):
        cx = rng.integers(-3, 4, size=n10).tolist()
        cz = rng.integers(-2, 3, size=len(eq10)).tolist()
        construct_coupled_fiber_box_witness_exact(n10, eq10, rhs10, odd10, l10, 0, cx, cz)
    fl = audit_rank1_cg_box_via_fischetti_lodi(n10, eq10, rhs10, odd10, l10, u10)
    assert fl.lp_round0_val == Fraction(18, 7) and fl.round0_box_point_separated
    assert fl.round1_box_max_cg_violation <= 1e-7

    nd, eqd, rhsd, oddd, ld = build_strict_linear_girth3_benchmark()
    for r_step in (0, 1):
        for _ in range(25):
            construct_coupled_fiber_box_witness_exact(
                nd, eqd, rhsd, oddd, ld, r_step,
                rng.integers(-3, 4, size=nd).tolist(),
                rng.integers(-2, 3, size=len(eqd)).tolist(),
            )

    # 3. 1.7-闭集交封闭性与极小奇 SCC 单步下降 + 渐近扩张常数
    gad6 = build_cubic_dual_port_gadget("Heawood-6", *build_heawood_6cage())
    assert verify_hypergraph_19_expansion_exact(gad6.num_vertices, gad6.edges, s_max=3)
    inter_ok, scc_ok = verify_17_closure_intersection_and_scc_step_exact(gad6.num_vertices, gad6.edges, max_f_size=3)
    assert inter_ok == 153 and scc_ok == 48
    asym = certify_asymptotic_linear_cg_parameters(delta_density=10)
    assert asym.first_term_base_bound < 0.5 and asym.guaranteed_cg_rounds_over_m > Fraction(0)

    # 4. 穿孔广义四边形 W(2)\{e*} 与 Pappus Z_5 提升净重谱
    reps = analyze_punctured_33_biregular_gadgets_exact()
    assert reps[0].pure_parity_internal_bonus and reps[0].profile_by_port_weight == {0: (8,), 1: (7,), 2: (10,), 3: (9,)}
    assert (not reps[1].pure_parity_internal_bonus) and reps[1].profile_by_port_weight == {0: (26,), 1: (27,), 2: (30,), 3: (29,)}


def test_strict_biregular_wl_blind_hardness() -> None:
    """校验笔记 22 三大结果：广义多边形三端口零残差可分装置、立方割补恒等式、1-WL 单色树球同构盲化与精确 D(H,W)。"""
    from src.strict_biregular_hardness import (
        audit_strict_33_wl_and_decompile_immunity,
        build_separable_3port_gadget,
        build_split_cayley_gh22,
        build_strict_33_biregular_reduction,
        build_symplectic_gq22,
        construct_optimal_33_witness_exact,
        extract_gadget_zero_residual_table_exact,
        solve_d_hw_certified_milp,
        verify_cubic_cut_complement_identity_exhaustive,
        verify_gadget_zero_residual_separability_exact,
    )

    # 1. W(2) 围长-4 三端口装置 8/8 精确零残差可分认证 + K_{3,3} (195点195边) 全局黑盒 MILP 与盲化审计
    gad4 = build_separable_3port_gadget("W(2)-R3", *build_symplectic_gq22())
    prof4 = verify_gadget_zero_residual_separability_exact(gad4)
    assert gad4.berge_girth == 4 and prof4[(0, 0, 0)] == (38, 38) and prof4[(1, 1, 1)] == (41, 41)

    k33 = [(i, 3 + j) for i in range(3) for j in range(3)]
    assert verify_cubic_cut_complement_identity_exhaustive(6, k33) == 3
    nh4, eh4, wb4 = build_strict_33_biregular_reduction(6, k33, gad4)
    aud4 = audit_strict_33_wl_and_decompile_immunity(nh4, eh4)
    assert (
        aud4.num_vertices == aud4.num_hyperedges == 195
        and aud4.all_vertex_degrees_three
        and aud4.berge_girth == 4
        and aud4.wl_vertex_color_classes == 1
        and aud4.wl_hyperedge_color_classes == 1
        and aud4.peer_read_source_failed
        and aud4.all_local_balls_isomorphic_trees
        and aud4.local_ball_node_count == 22
        and aud4.moore_dual_distance_lower_bound == 6
    )
    d_k33, _ = solve_d_hw_certified_milp(nh4, eh4, wb4 + 8)
    assert d_k33 == 2

    # 2. 分裂 Cayley 广义六边形 GH(2,2) 围长-6 装置零残差可分表 + Heawood 6-笼 (1,799点1,799边) 围长-6 树球盲化核验
    gad6 = build_separable_3port_gadget("GH(2,2)-R3", *build_split_cayley_gh22())
    assert gad6.berge_girth == 6 and gad6.omega_zero_base == 166
    zt6 = extract_gadget_zero_residual_table_exact(gad6)
    heawood = [((i + d) % 7, 7 + i) for i in range(7) for d in (0, 1, 3)]
    nh6, eh6, wb6 = build_strict_33_biregular_reduction(14, heawood, gad6)
    aud6 = audit_strict_33_wl_and_decompile_immunity(nh6, eh6)
    assert (
        aud6.num_vertices == aud6.num_hyperedges == 1799
        and aud6.all_vertex_degrees_three
        and aud6.berge_girth == 6
        and aud6.wl_vertex_color_classes == 1
        and aud6.peer_read_source_failed
        and aud6.all_local_balls_isomorphic_trees
        and aud6.local_ball_node_count == 94
        and aud6.moore_dual_distance_lower_bound == 14
    )
    viol6, zw6 = construct_optimal_33_witness_exact(14, heawood, gad6, zt6, wb6 + 14)
    assert viol6 == 0 and sum(zw6) == wb6 + 14


def test_split_closure_and_disjunctive_barriers() -> None:
    """校验笔记 23 三大结果：U_L 与 Q_eq^(0) 秩-1 分裂闭包精确存活界、偏置陪集纯有理概率分解与渐近预算证书。"""
    import math
    import numpy as np
    from experiments.exp22_split_closure_bounds import build_ul_matrix
    from src.extended_cg_bounds import compute_17_closure_exact
    from src.kikuchi_concentration_and_high_girth import (
        build_cubic_dual_port_gadget,
        build_heawood_6cage,
    )
    from src.split_closure_bounds import (
        ProtectedSplitState,
        audit_rational_point_in_rank1_split_closure,
        certify_split_closure_round_bounds,
        decompose_biased_coset_split_exact,
    )

    # 1. U_4 (m=7, L=4) 在第 1 轮分裂闭包下的尖锐边界：1/3 被切掉，2/5 存活！
    au, bu = build_ul_matrix(7, 4)
    r_cut = audit_rational_point_in_rank1_split_closure(au, bu, [Fraction(1, 3)] * 7, pi_bound=8, time_lim_per_residue=1.5)
    r_ok = audit_rational_point_in_rank1_split_closure(au, bu, [Fraction(2, 5)] * 7, pi_bound=8, time_lim_per_residue=1.5)
    assert (not r_cut.point_survived) and r_ok.point_survived

    # 2. Heawood 6-笼对偶扩张超图上偏置陪集分裂保护纯 Fraction 概率凸分解（情形 A + 极小奇 SCC 情形 B）
    rng = np.random.default_rng(2323)
    gad6 = build_cubic_dual_port_gadget("Heawood-6", *build_heawood_6cage())
    nvh = gad6.num_vertices
    eqh = list(gad6.edges)
    j0 = compute_17_closure_exact(nvh, eqh, {eqh[0][0], eqh[0][1]}, max_f_size=3)
    rhsh = rng.integers(0, 2, size=len(eqh)).tolist()
    sig0 = {v: int(rng.integers(0, 2)) for v in j0}
    ej0 = {ei for ei, (a, b, c) in enumerate(eqh) if a in j0 and b in j0 and c in j0}
    oute = [ei for ei in range(len(eqh)) if ei not in ej0]
    zz0 = {oute[0]}
    zo0 = {oute[1]}
    x0 = tuple(Fraction(sig0[i]) if i in j0 else Fraction(1, 2) for i in range(nvh))
    zl0 = [
        Fraction(sig0[a] ^ sig0[b] ^ sig0[c] ^ rhsh[ei]) if ei in ej0
        else (Fraction(0) if ei in zz0 else (Fraction(1) if ei in zo0 else Fraction(7, 20)))
        for ei, (a, b, c) in enumerate(eqh)
    ]
    st = ProtectedSplitState(j0, sig0, zz0, zo0, Fraction(7, 20), x0, tuple(zl0))
    ffree = [ei for ei in oute if ei not in zz0 and ei not in zo0]

    # 测试极小奇 SCC 触发的联合分裂
    pix = rng.integers(-2, 3, size=nvh).tolist()
    outv = [v for v in range(nvh) if v not in j0]
    if sum(pix[v] & 1 for v in outv) % 2 == 0:
        pix[outv[0]] += 1
    piz = [0] * len(eqh)
    piz[ffree[0]] = 1
    vw = sum(st.x_vec[i] * pix[i] for i in range(nvh)) + sum(st.z_vec[ei] * piz[ei] for ei in range(len(eqh)))
    if vw.denominator == 1:
        piz[ffree[1]] = 1
        vw = sum(st.x_vec[i] * pix[i] for i in range(nvh)) + sum(st.z_vec[ei] * piz[ei] for ei in range(len(eqh)))
    supp = decompose_biased_coset_split_exact(nvh, eqh, rhsh, st, Fraction(1, 10), 4, 3, pix, piz, math.floor(vw))
    assert len(supp) >= 4

    sc_cert = certify_split_closure_round_bounds()
    assert sc_cert.unbounded_split_exponent == Fraction(1, 2) and sc_cert.coordinate_split_exponent == Fraction(1)


def test_primal_3d_balls_frontiers() -> None:
    """校验笔记 24 三大定理：4-边三维盒子抛物嵌入、轴平行椭圆 3D 球精确归约与 AES 失效、R(3,3,3)/R(4,3,3) 满秩 Q^3 有界球实现。"""
    import random
    from src.primal_3d_balls_frontiers import (
        build_4sided_box_3d_balls_exact,
        build_and_certify_full_rank_twisted_3d_balls,
        certify_aes_barrier_failure_on_ellipses,
        embed_axis_parallel_ellipses_as_3d_balls_exact,
    )

    # 1. 定理 24.1：4-边锚定三维正交盒子 -> Q^3 有界 3D 开球
    rng = random.Random(2401)
    u_r = list(range(1, 13))
    v_r = list(range(1, 13))
    rng.shuffle(u_r)
    rng.shuffle(v_r)
    qs = [(rng.randint(1, 12), rng.randint(1, 12), a := rng.randint(0, 11), rng.randint(a, 11)) for _ in range(60)]
    c_box = build_4sided_box_3d_balls_exact(u_r, v_r, qs)
    assert c_box.all_incidences_exact and c_box.num_queries_verified == 60

    # 2. 定理 24.2：平面轴平行开椭圆嵌入与 AES 双重失效认证
    pts2 = [(Fraction(i - 2), Fraction(j - 2)) for i in range(5) for j in range(5)]
    ells = [
        (Fraction(1, 16), Fraction(9), Fraction(0), Fraction(0), Fraction(11, 10)),
        (Fraction(9), Fraction(1, 16), Fraction(0), Fraction(0), Fraction(11, 10)),
        (Fraction(1), Fraction(2), Fraction(1, 2), Fraction(-1, 2), Fraction(23, 10)),
    ]
    c_ell = embed_axis_parallel_ellipses_as_3d_balls_exact(pts2, ells)
    assert c_ell.all_incidences_exact and len(c_ell.balls_3d) == 3

    c_aes = certify_aes_barrier_failure_on_ellipses(r_points=10)
    assert c_aes.max_inscribed_rect_hits == 1 and c_aes.four_crossings_verified

    # 3. 定理 24.3：R(3,3,r=3) 与 R(4,3,r=3) 满秩扭曲 Q^3 有界 3D 开球精确认证
    c_r333 = build_and_certify_full_rank_twisted_3d_balls(3, 3, 3, seed=1000, denom_scale=1000000)
    assert c_r333.exact_q3_verified and c_r333.num_hyperedges == 54 and c_r333.opt_hitting_set == 14

    # R(4,3,3): verify the existing rational point fixture directly rather
    # than asking a floating optimizer to rediscover a pole on every run.
    import json
    from src.primal_3d_balls_frontiers import _exact_hitting_set_milp, _extract_pt_minimal_heavy_edges

    fixtures = ROOT_DIR / "experiments" / "certificates"
    point_data = json.loads((fixtures / "r433_64_points.json").read_text())
    ball_data = json.loads((fixtures / "r433_128_balls.json").read_text())
    points = [tuple(Fraction(x, point_data["scale"]) for x in row) for row in point_data["points"]]
    _, edges = _extract_pt_minimal_heavy_edges(4, 3, 3)
    assert len(points) == len(set(points)) == 64
    assert len(edges) == len(ball_data["halfspaces"]) == 128
    # The inverse stereographic lifts span all of Q^4 (exact row reduction).
    basis = {}
    for p in points:
        norm2 = sum(x*x for x in p)
        row = [*(2*x for x in p), 1-norm2]  # harmless positive row scale 1+norm2
        for j in range(4):
            aj = row[j]
            if aj == 0:
                continue
            if j not in basis:
                basis[j] = [a/aj for a in row]
                break
            row = [a-aj*b for a,b in zip(row,basis[j])]
    assert len(basis) == 4
    scale = ball_data["coefficient_scale"]
    for edge, abc in zip(edges, ball_data["halfspaces"]):
        center = tuple(Fraction(a, 2*scale) for a in abc[:3])
        radius2 = Fraction(abc[3], scale) + sum(a*a for a in center)
        assert radius2 > 0
        members = set(edge)
        for i, p in enumerate(points):
            d2 = sum((x-y)**2 for x,y in zip(p,center))
            assert (d2 < radius2 if i in members else d2 > radius2)
    assert _exact_hitting_set_milp(len(points), edges) == 26


def test_hoshen_samotij_and_3d_barriers() -> None:
    """校验笔记 25 三大定理：有界共度数 HS 链接着色与三维正圆柱嵌入、双弧共度坍缩界 vs VDC 对数增长、左心椭圆第一象限反例。"""
    from src.hoshen_samotij_3d_barriers import (
        certify_codegree_collapse_vs_vdc_ellipses,
        certify_grid_parity_and_left_center_barriers,
        verify_link_coloring_and_3d_cylinders_exact,
    )

    hs_c = verify_link_coloring_and_3d_cylinders_exact(prime_m=7, r_unif=4, clone_layers_l=2)
    assert hs_c.cylinders_3d_exact_verified and hs_c.max_link_chromatic_number <= hs_c.link_bound_theoretical

    col_c = certify_codegree_collapse_vs_vdc_ellipses(num_points=96, r_unif=6)
    assert col_c.collapse_bound_respected
    assert col_c.moment_curve_avg_deg_l1 <= Fraction(3, 2)
    assert col_c.vdc_ellipse_avg_deg_l1 > Fraction(3, 2)

    gb_c = certify_grid_parity_and_left_center_barriers()
    assert gb_c.exact_verified and gb_c.max_hollow_strictly_convex_grid_pts == 4


def test_axis_ellipse_proxy_and_hierarchy() -> None:
    """校验笔记 26 四大定理：正面代理分解、三大曲率刚性不可能屏障、四进制窗口直接下界与三级分离阶梯。"""
    from src.axis_ellipse_proxy_and_hierarchy import (
        certify_bitangent_inscribed_template_barrier,
        certify_direct_lower_bound_and_vdc_jump,
        certify_hierarchy_and_2d_median_theorem,
        certify_pareto_and_parabolic_proxy_reduction,
        certify_pinned_ball_and_fat_ellipse_explosion,
    )

    p_cert = certify_pareto_and_parabolic_proxy_reduction(num_points=32, heavy_r=4)
    assert p_cert.all_heavy_hit_exact and p_cert.parabolic_cap_edges_realized == 18
    assert p_cert.max_inscribed_box_capture >= p_cert.required_capture_lb

    b_cert = certify_bitangent_inscribed_template_barrier(
        r_points=5,
        template_lambdas=(Fraction(1, 2), Fraction(2, 1)),
    )
    assert b_cert.farkas_certificates_exact and b_cert.num_triples_certified_infeasible == 20

    pin_cert = certify_pinned_ball_and_fat_ellipse_explosion(
        num_points=16,
        eta=Fraction(1, 100),
        local_delta=Fraction(1, 2),
    )
    assert pin_cert.all_rational_certificates_exact and pin_cert.local_four_crossings_verified
    assert pin_cert.fat_ellipse_pinned_pairs_certified == 64 and pin_cert.ball_3d_pinned_pairs_certified == 64
    assert pin_cert.disk_pinned_pairs_exact < pin_cert.fat_ellipse_pinned_pairs_certified

    j_cert = certify_direct_lower_bound_and_vdc_jump(r_window=4)
    assert j_cert.square_bulge_farkas_verified and j_cert.base4_window_exact_verified
    assert j_cert.tau_r3_full_ellipse_certified > max(j_cert.tau_r3_rect, j_cert.tau_r3_2fat, j_cert.tau_r3_disk)
    assert j_cert.tau_r4_full_ellipse_certified > max(j_cert.tau_r4_rect, j_cert.tau_r4_2fat, j_cert.tau_r4_disk)

    h_cert = certify_hierarchy_and_2d_median_theorem(seeds=2)
    assert h_cert.median_2d_trials_verified == 40 and h_cert.median_3d_counterexample_verified
    assert h_cert.r322_full_ellipse_exact == h_cert.r322_total
    assert h_cert.r333_2fat_ellipse_exact < h_cert.r333_full_ellipse_exact < h_cert.r333_ball3d_exact
    assert h_cert.r433_2fat_ellipse_exact < h_cert.r433_full_ellipse_exact < h_cert.r433_ball3d_exact


def test_fat_ellipses_and_3d_twisted_balls() -> None:
    """校验笔记 27 四大定理：c-胖椭圆 O(c^4/eps) 弱网与不可刺穿相变、双侧曲率锁死与分层强网、三维对称指数 Halton 突破与全球超图 50% 放大。"""
    from src.fat_ellipses_and_3d_twisted_balls import (
        certify_3d_symmetric_halton_ball_breakthrough,
        certify_curvature_locking_and_layered_strong_net,
        certify_fat_ellipse_weak_net_and_phase_transition,
        certify_twisted_s3_full_ball_amplification,
    )

    w_cert = certify_fat_ellipse_weak_net_and_phase_transition(fatness_c=2, num_points=36, heavy_r=6)
    assert w_cert.all_heavy_pierced_exact and w_cert.weak_net_size <= w_cert.theoretical_weak_net_cap
    assert w_cert.escaping_unbounded_aspect_ellipse_verified

    l_cert = certify_curvature_locking_and_layered_strong_net(fatness_c=2, curves_k=3, pts_per_curve=18, heavy_r=9)
    assert l_cert.locking_random_trials_verified == 50 and l_cert.layered_all_hit_exact
    assert l_cert.layered_strong_net_size <= l_cert.layered_theoretical_cap
    assert l_cert.ratio_n32 <= Fraction(3, 2) and l_cert.ratio_n64 <= Fraction(3, 2)

    b3_cert = certify_3d_symmetric_halton_ball_breakthrough()
    assert b3_cert.strictly_beats_2d_full_ellipse and b3_cert.tau_r4_3d_balls >= 16

    amp_cert = certify_twisted_s3_full_ball_amplification()
    assert amp_cert.all_balls_q3_exact and amp_cert.full_3d_ball_opt_tau >= 21


def test_cantor_halton_and_fat_duality() -> None:
    """校验笔记 28 四大定理：护城河对偶紧下界相变、局部核吸附强网与对抗反超、主宰轴三扇区轮换及大基数二元康托尔同构。"""
    from src.cantor_halton_and_fat_duality import (
        certify_dominant_axis_tri_sector_switching,
        certify_large_base_binary_cantor_isomorphism,
        certify_octal_moat_dual_lower_bound,
        certify_strong_core_adsorption_and_adversarial_beat,
    )

    d_cert = certify_octal_moat_dual_lower_bound(depth_d=3, heavy_r=2)
    assert d_cert.all_dual_incidences_exact and d_cert.dual_opt_hitting_ellipses >= d_cert.pach_tardos_theoretical_lb == 40

    s_cert = certify_strong_core_adsorption_and_adversarial_beat()
    assert s_cert.core_all_hit_exact and s_cert.disk_disconnected_arcs_on_convex_pos == 8
    assert s_cert.strictly_beats_1_5_and_vdc_rect
    assert s_cert.adv_r3_2fat_tau >= 17 and s_cert.adv_r4_2fat_tau >= 13

    t_cert = certify_dominant_axis_tri_sector_switching(num_points=30)
    assert t_cert.ball_span_rank_exact == 5 and t_cert.two_indep_ellipses_required_rank == 7
    assert t_cert.tri_axial_strictly_amplifies and t_cert.tri_axial_full_3d_ball_tau > t_cert.single_axis_max_tau

    c_cert = certify_large_base_binary_cantor_isomorphism(num_points=18, num_stages=3)
    assert c_cert.zero_loss_isomorphism_verified and c_cert.balls_3d_isomorphic_exact == c_cert.dyadic_rectangles_total


def test_last_breath_alteration_and_s3_frontiers() -> None:
    """校验笔记 29 四大定理：去 log|V| 截断版 Hoshen-Samotij、d=4 Q^3/S^3 球面突破、五点与十点球迹证书与四重非常规几何屏障。"""
    from src.last_breath_alteration_and_s3_frontiers import (
        certify_depth4_and_cross_layer_q3_balls,
        certify_kleetope_separation_and_layer_dichotomy,
        certify_log_free_hoshen_samotij_alteration,
        certify_unconventional_geometric_barriers,
    )

    alt_c = certify_log_free_hoshen_samotij_alteration(bits_m=7, r_unif=3, mc_trials=120)
    assert alt_c.conservation_law_exact_verified and alt_c.balls_3d_embedded_exact
    assert alt_c.expected_pruned_survival_lb >= Fraction(3, 4)
    assert alt_c.empirical_pruned_survival_ratio >= alt_c.expected_pruned_survival_lb

    d4_c = certify_depth4_and_cross_layer_q3_balls()
    assert d4_c.all_q3_incidences_exact and d4_c.moment_4d_2neighborly_pairs == 66
    assert d4_c.r344_s3_caps_exact == d4_c.r344_edges_total == 216
    assert d4_c.r344_opt_tau_q3_balls >= d4_c.r344_opt_tau_s3 - 1 == 40
    assert d4_c.r243_s3_caps_exact == d4_c.r243_edges_total == 80
    assert d4_c.r332_s3_caps_exact == d4_c.r332_q3_bounded_balls_exact == 99

    kl_c = certify_kleetope_separation_and_layer_dichotomy()
    assert kl_c.all_rational_certificates_exact
    assert kl_c.simplex5_q3_balls_max == kl_c.simplex5_s3_caps_exact == 5
    assert kl_c.kleetope_s3_caps_exact == kl_c.kleetope_r4_halfspaces_exact == 20
    assert 19 <= kl_c.kleetope_q3_balls_lower_bound <= 20
    assert kl_c.regular_simplex_lambda_overlap == Fraction(6, 5)
    assert kl_c.layer_k0123_s3_realized == 162 and kl_c.layer_k014_s3_realized == 108

    ub_c = certify_unconventional_geometric_barriers(su2_m=85)
    assert ub_c.paraboloid_identities_verified == 324 and ub_c.cylinder_saddle_identities_verified == 108
    assert ub_c.cylinder_wedge_flare_verified and ub_c.hopf_interior_domination_verified
    assert ub_c.hopf_fiber_identities_verified == 125 and ub_c.su2_top_slice_bound_verified


def test_volumetric_paradox_and_moat_collapse() -> None:
    """校验笔记 30 四大定理：容器 k-影空阈值屏障、S^3 体积壳层度数悖论、有界跳层护城河坍缩与 N=36,r=3 横截新纪录 11/6。"""
    from src.volumetric_paradox_and_moat_collapse import (
        certify_bounded_gap_moat_and_moment_ceiling,
        certify_container_shadow_barrier,
        certify_derangement_phase_and_3ball_record,
        certify_volumetric_degree_paradox,
    )

    cs_c = certify_container_shadow_barrier(r_unif=6, k_shadow=3, num_blocks=12)
    assert cs_c.shadow_codegrees_exact and cs_c.shadow_induced_edges_in_threshold_set == 0
    assert cs_c.alteration_strictly_better_all_regimes

    vp_c = certify_volumetric_degree_paradox()
    assert vp_c.shell_identities_verified == 108 and vp_c.eccentric_boundary_migration_verified
    assert vp_c.volumetric_more_edges_but_lower_linear_deg and vp_c.sample_q3_balls_exact_verified >= 80

    bm_c = certify_bounded_gap_moat_and_moment_ceiling()
    assert bm_c.all_bounded_gap_hit_by_moat and bm_c.full_tree_opt_tau == 43
    assert bm_c.moat_sizes_by_gap[0][2] == 32 < bm_c.full_tree_opt_tau
    assert bm_c.moment_all_heavy_balls_hit and bm_c.moment_periodic_net_size <= bm_c.moment_ceiling_cap == 12

    dr_c = certify_derangement_phase_and_3ball_record()
    assert dr_c.binary_internal_s3_realized == dr_c.binary_internal_total == 76
    assert dr_c.r433_n64_full_3ball_certified_edges == 1142
    assert dr_c.r433_n64_full_3ball_exact_tau == 39 > dr_c.r433_n64_tree_tau == 26
    assert dr_c.strictly_beats_moment_and_note27 and dr_c.record_n36_r3_exact_tau >= 22
    assert dr_c.record_n36_r3_ratio >= Fraction(11, 6)


def test_holy_grail_3d_ball_breaking_2() -> None:
    """校验笔记 31 四大定理：四面体+平面完备分片双向证书、r=3 新纪录 60/31、19 点构造 40/19 > 2.10 与 r=5 及空球坍缩分离。"""
    from src.holy_grail_3d_ball_breaking_2 import (
        certify_high_r_grail_and_empty_ball_collapse,
        certify_holy_grail_r4_integer_ladder,
        certify_small_r_barriers_and_r3_record,
        certify_tetrahedron_quadratic_absorption_and_completeness,
    )

    tc_c = certify_tetrahedron_quadratic_absorption_and_completeness()
    assert tc_c.all_16_subsets_shattered_exact and tc_c.bidirectional_iff_exact
    assert tc_c.realizable_by_shattering_count + tc_c.inseparable_radon_farkas_certified_count == tc_c.total_subsets_checked == 330

    sr_c = certify_small_r_barriers_and_r3_record()
    assert sr_c.r2_ceiling_strict_lt_2_verified and sr_c.all_delaunay_induced_connected
    assert sr_c.r3_exact_tau == 20 and sr_c.r3_tau_eps_ratio == Fraction(60, 31) > Fraction(11, 6)

    hg_c = certify_holy_grail_r4_integer_ladder()
    assert hg_c.all_alon_half_density_verified and hg_c.all_strictly_above_two
    assert hg_c.minimal_grail_n == 19 and hg_c.minimal_grail_tau == 10
    assert hg_c.minimal_grail_ratio == Fraction(40, 19) > Fraction(2)

    ec_c = certify_high_r_grail_and_empty_ball_collapse(hg_c)
    assert ec_c.r5_grail_stats.exact_tau == 13 and ec_c.r5_grail_stats.tau_eps_ratio == Fraction(65, 32) > Fraction(2)
    assert ec_c.empty_k33_free_verified_all_ladder and ec_c.non_empty_interior_phase_transition_verified
    assert ec_c.max_empty_tau_eps_across_ladder == Fraction(28, 19) < Fraction(2) < ec_c.min_full_tau_eps_across_ladder == Fraction(72, 35)


def test_six_point_layer_ball_certificates() -> None:
    """校验五层实例的结构、六点模板的每条球迹及六点分离见证。"""
    from itertools import combinations
    from src.primal_3d_balls_frontiers import _extract_pt_minimal_heavy_edges
    from src.radon_layer_certificates import six_point_balls, six_label_partitions, twenty_cap_margins

    pts, edges = _extract_pt_minimal_heavy_edges(3, 4, 3)
    assert (len(pts), len(edges), len({q[0] for q in pts})) == (135, 621, 5)
    assert all(len(e) == len({pts[i][0] for i in e}) == 3 for e in edges)
    expected = {s for k in range(4) for s in combinations(range(6), k) if not {0,1}.issubset(s)}
    assert set(six_point_balls()) == expected and len(expected) == 37
    assert len(six_label_partitions()) == 25
    assert min(twenty_cap_margins().values()) == Fraction(1675,14792)


def test_nineteen_point_integer_and_fractional_nets() -> None:
    """独立枚举所有四点球迹，检查最优点网及分数匹配。"""
    from src.holy_grail_3d_ball_breaking_2 import PTS_Z3_N19_R4
    from src.radon_layer_certificates import four_point_traces, fractional_matching_19, largest_free_sets
    edges = four_point_traces(PTS_Z3_N19_R4)
    assert len(edges) == 310 and largest_free_sets(19,edges) == (9,313)
    weights = fractional_matching_19(edges)
    assert len(weights) == 10 and sum(weights.values()) == Fraction(19,4)


def test_triple_set_search_on_five_points() -> None:
    """把三元边搜索与五点上全部 1024 个三元超图的直接穷举逐一比较。"""
    from itertools import combinations
    from src.radon_layer_certificates import independent_triple_set
    triples = list(combinations(range(5),3))
    masks = [sum(1<<u for u in e) for e in triples]
    for graph in range(1<<len(triples)):
        edges = [e for j,e in enumerate(triples) if graph & (1<<j)]
        present = [m for j,m in enumerate(masks) if graph & (1<<j)]
        alpha = max(s.bit_count() for s in range(32) if all(s&m != m for m in present))
        witness, _ = independent_triple_set(5,edges,alpha)
        assert witness is not None
        assert independent_triple_set(5,edges,alpha+1)[0] is None


def test_tightening_four_pillars() -> None:
    """核对笔记 32 的维面计数、精确球迹、整数网及分数对偶证书。"""
    from src.tightening_four_pillars import (
        certify_4d_polytope_slot_and_qary_cantor,
        certify_dyadic_fat_ellipse_log_c_weak_net,
        certify_full_chain_minimal_separation,
        certify_monotone_grail_and_r3_radon_ceiling,
    )

    from src.tightening_four_pillars import dyadic_aspect_buckets

    assert dyadic_aspect_buckets(Fraction(1)) == ((1, 1),)
    assert dyadic_aspect_buckets(Fraction(6, 5)) == ((Fraction(5, 6), Fraction(6, 5)),)
    assert dyadic_aspect_buckets(Fraction(3, 2)) == ((Fraction(2, 3), Fraction(4, 3)), (Fraction(4, 3), Fraction(3, 2)))
    fat_c = certify_dyadic_fat_ellipse_log_c_weak_net(fatness_c=16)
    assert fat_c.all_heavy_ellipses_hit_exact and fat_c.dual_moat_max_aspect_verified
    assert fat_c.dyadic_buckets_count == 8 and fat_c.compression_factor_vs_c4 > Fraction(400)

    pq_c = certify_4d_polytope_slot_and_qary_cantor()
    assert pq_c.slot_inequality_4a_plus_b_le_2f2_all_ok and pq_c.rich_facet_uniform_constant == 8
    assert pq_c.facet_budget_examples == ((20, 20), (56, 56), (176, 176), (1296, 2376))
    assert pq_c.saddle_strips_certified == pq_c.qary_strips_certified == 58
    assert pq_c.qary_2d_ellipses_and_3d_balls_exact and pq_c.qary_strips_certified >= 20

    mg_c = certify_monotone_grail_and_r3_radon_ceiling()
    assert mg_c.r3_finite_cases == ((6, 19, 3, 1), (7, 24, 3, 11), (8, 36, 3, 20), (9, 48, 4, 6))
    assert (mg_c.r5_n, mg_c.r5_balls_count, mg_c.r6_n, mg_c.r6_balls_count) == (28, 843, 25, 838)
    assert mg_c.strict_monotone_climbing_verified
    from src.holy_grail_3d_ball_breaking_2 import PTS_Z3_N31_R3
    from src.radon_layer_certificates import small_integer_ball_traces
    from src.tightening_four_pillars import _certify_exact_lp_fractional_equality

    edges31 = sorted(small_integer_ball_traces(PTS_Z3_N31_R3, 3))
    assert len(edges31) == 413
    assert _certify_exact_lp_fractional_equality(31, 3, edges31)[0] == Fraction(31, 3)
    assert mg_c.r4_ratio == Fraction(40, 19)
    assert mg_c.r5_exact_tau == 12 and mg_c.r5_exact_lp == Fraction(28, 5) and mg_c.r5_integrality_gap == Fraction(15, 7)
    assert mg_c.r6_exact_tau == 9 and mg_c.r6_exact_lp == Fraction(25, 6) and mg_c.r6_integrality_gap == Fraction(54, 25)
    assert mg_c.n7_r3_exact_tau == 4 and mg_c.n7_r3_missing_triple_radon_certified

    fc_c = certify_full_chain_minimal_separation()
    assert fc_c.b2_vs_fat_n4_fat_c == Fraction(6, 5) and fc_c.b2_vs_fat_all_16_shattered
    assert fc_c.e_axis_vs_b3_n5_b3_subsets == 31 and fc_c.e_axis_vs_b3_h5_le3_all_26_in_b3
    assert fc_c.e_axis_vc_dim_4_ray_dependency_verified and fc_c.disk_traces_on_diamond == 14


def main() -> None:
    test_c5_odd_cycle_exact_gap()
    test_exact_60_degree_tie_boundary()
    test_certifier_handles_dirty_float_violations()
    test_rational_scaling_and_full_graph_verify()
    test_sa2_and_sdp1_certificates_on_k3_and_k4()
    test_geometric_cuts_beat_sdp1_on_k64()
    test_sdp_ignition_solves_squeezed_k63()
    test_low_dim_symmetric_benchmarks()
    test_2d_exact_gap_theorems()
    test_h2_klein_halfplane_equivalence()
    test_3d_and_4d_gap_breakthroughs()
    test_3d_egsw28_anisotropic_record()
    test_h5_rational_hyperbolic_embedding()
    test_nonlocal_cuts_break_high_girth_boss()
    test_2d_undirected_np_hardness_gadgets_and_k2()
    test_path_b_sos_and_moment_embeddings()
    test_path_a_algorithms()
    test_path_c_h4_and_3d_balls()
    test_route1_low_dim_dichotomy()
    test_path_d_beyond_sos()
    test_noisy_parity_and_kikuchi_dichotomy()
    test_pure_binary_system_anatomy()
    test_pasch_certificates_and_zero_diamond()
    test_kikuchi_concentration_and_high_girth()
    test_extended_cg_bounds_and_regular_ports()
    test_strict_biregular_wl_blind_hardness()
    test_split_closure_and_disjunctive_barriers()
    test_primal_3d_balls_frontiers()
    test_hoshen_samotij_and_3d_barriers()
    test_axis_ellipse_proxy_and_hierarchy()
    test_fat_ellipses_and_3d_twisted_balls()
    test_cantor_halton_and_fat_duality()
    test_last_breath_alteration_and_s3_frontiers()
    test_volumetric_paradox_and_moat_collapse()
    test_holy_grail_3d_ball_breaking_2()
    test_six_point_layer_ball_certificates()
    test_nineteen_point_integer_and_fractional_nets()
    test_triple_set_search_on_five_points()
    test_tightening_four_pillars()
    print("全部 39 组核心单元测试（含路径 A/B/C/D、路线 1 与笔记 17–32 有理核验及数值实验）均通过！")


if __name__ == "__main__":
    main()
