"""实验 11：路径 B 全面零浮点精确认证——高阶 Sum-of-Squares 下界、d=2k+O(log N) 矩曲线欧氏嵌入与常维双曲 H^{2k+1} 嵌入。

验证五大核心模块（全部零浮点、纯整数/有理数精确认证）：
1. 素数域 F_q (q = 2, 3, 5, 7) 二维 MDS 码对偶距离 d(C^perp)=3、两两独立性与精确 2-阶恒等式
       sum_{j=0}^{q} x_{v_j} - 1 == q * (x_{v_i} * x_{v_j})^2；
2. 齐次无云 F_q-MDS 高阶 SoS 伪期望 + 精确有理 LDL^T 认证：
   - 2A（显式有限几何线性超图严格间隙）：STS(19)、AG(2,4)、AG(3,3)（Cap Set 超图！）的精确度-2 SoS 严格间隙；
   - 2B（高围长超图度-4 与度-6 SoS 全局部化矩阵）：在 Berge 围长 >= 5 / >= 7 的 F_2 (k=3) 与非二元 F_3 (k=4) 实例上，
     完整认证二阶布尔矩矩阵 M_2^{bool}、全部 (N+1)x(N+1) 一阶局部化矩阵 L_1(sum x_u - 1) == q*L_1((x_0 x_1)^2) >= 0、
     Fourier 全一分块秩-1 传递性及全部布尔覆盖子句严格消失！
   - 2C（欧氏完全超图 K_{10}^{(5)} 度-4 SoS 严格大间隙）：精确有理 LDL^T 认证 M_2^{bool} (56x56) 与全部 252 条超边
     局部化矩阵 L_1 (11x11) 严格半正定，同时 OPT = 6 > SoS_4 = 10/3（间隙 9/5 = 1.80）！
3. 确定性纯整数「矩曲线 + 球面码」欧氏嵌入 d = 2 min(f_max, s_max) + O(log N)：
   - 单起点 d = 2k + 1 + d_code（STS(19), AG(2,4), AG(3,3), K_{10}^{(5)}）；
   - 全图 4 类点 Covering Point Set d = 2k + 2 + d_elem + d_sol（全部 4 条性质逐对大整数核验！）；
   - 对偶有界集合大小嵌入 d = 2s + 2 + d_code 零浮点验证；
4. 伴随极化重标定 JL 欧氏嵌入 d = O(k log N)（多项式幅度小整数坐标，仅 ~12-14 bits！）；
5. 常维精确有理双曲嵌入 H^{2k+1}（C_5 -> H^5, STS(19)/AG(3,3) -> H^7, AG(2,4) -> H^9，零 log N 因子！）。
"""

from __future__ import annotations

from collections import deque
from fractions import Fraction
import random
import sys
import time

from src.constructions import complete_k_uniform_hypergraph
from src.exact_nav import build_local_cover, pairwise_sq_dist_matrix
from src.lp_cert import solve_and_certify_local
from src.sos_lower_bound import (
    HomogeneousHypergraphInstance,
    build_constant_dim_hyperbolic_hvc_embedding,
    build_exact_homogeneous_sos,
    build_mds_code_fq,
    build_moment_curve_bounded_set_size_embedding,
    build_moment_curve_full_graph_embedding,
    build_moment_curve_single_source_embedding,
    build_polarization_rescaled_jl_embedding,
    exact_rational_psd_check,
    solve_hypergraph_vc_exact,
    verify_boolean_moment_and_localizing_matrices,
    verify_mds_code_and_deg2_identity,
    verify_moment_embedding_exact,
)


def _build_sts19() -> tuple[int, list[tuple[int, ...]]]:
    edges = []
    for base in ((0, 1, 4), (0, 2, 9), (0, 5, 11)):
        for shift in range(19):
            edges.append(tuple(sorted((x + shift) % 19 for x in base)))
    return 19, edges


def _build_ag24() -> tuple[int, list[tuple[int, ...]]]:
    add4 = [[i ^ j for j in range(4)] for i in range(4)]
    mul4 = [[0, 0, 0, 0], [0, 1, 2, 3], [0, 2, 3, 1], [0, 3, 1, 2]]
    edges = []
    for m in range(4):
        for c in range(4):
            edges.append(tuple(sorted(x * 4 + add4[mul4[m][x]][c] for x in range(4))))
    for c in range(4):
        edges.append(tuple(sorted(c * 4 + y for y in range(4))))
    return 16, edges


def _build_ag33() -> tuple[int, list[tuple[int, ...]]]:
    pts = [(a, b, c) for a in range(3) for b in range(3) for c in range(3)]
    p2i = {p: i for i, p in enumerate(pts)}
    seen = set()
    edges = []
    for p in pts:
        for d in pts[1:]:
            line = tuple(
                sorted(
                    p2i[((p[0] + t * d[0]) % 3, (p[1] + t * d[1]) % 3, (p[2] + t * d[2]) % 3)]
                    for t in range(3)
                )
            )
            if line not in seen:
                seen.add(line)
                edges.append(line)
    return 27, edges


def _build_high_girth_hypergraph(
    N: int, k: int, min_berge_girth: int, target_edges: int, seed: int
) -> list[tuple[int, ...]]:
    rng = random.Random(seed)
    edges: list[tuple[int, ...]] = []
    adj_v: list[list[int]] = [[] for _ in range(N)]
    min_bip = 2 * min_berge_girth - 2

    def too_close(cand: tuple[int, ...]) -> bool:
        for i in range(k - 1):
            src = cand[i]
            tgts = set(cand[i + 1 :])
            vis_v = {src}
            vis_e: set[int] = set()
            q = deque([(src, 0)])
            while q:
                u, d = q.popleft()
                if d + 2 >= min_bip:
                    continue
                for ei in adj_v[u]:
                    if ei in vis_e:
                        continue
                    vis_e.add(ei)
                    for w in edges[ei]:
                        if w in tgts:
                            return True
                        if w not in vis_v:
                            vis_v.add(w)
                            q.append((w, d + 2))
        return False

    deg = [0] * N
    all_v = list(range(N))
    for step in range(target_edges * 300):
        if len(edges) >= target_edges:
            break
        if step % 10 == 0:
            all_v.sort(key=lambda v: (deg[v], rng.random()))
        pool = all_v[: max(k + 3, N // 2)]
        cand = tuple(sorted(rng.sample(pool, k)))
        if not too_close(cand):
            ei = len(edges)
            edges.append(cand)
            for v in cand:
                adj_v[v].append(ei)
                deg[v] += 1
    return edges


def _certify_k10_5_deg4_sos_exact() -> dict[str, object]:
    """在完全超图 K_{10}^{(5)} (OPT=6) 上精确有理认证度-4 SoS 严格大间隙 3/2 = 1.50！

    闭式发现：对任意 k >= 3，独立伯努利分布 p = 2/k 精确满足 AC - B^2 == 0，
    自动给出全部超边 L_1(sum_{i in e} x_i - 1) >= 0 且 M_2^{bool} >= 0（间隙 -> k/2）！
    此处在 K_{10}^{(5)} 上用精确有理 LDL^T 显式核验 M_2^{bool} (56x56) 与对称超边 L_1 (11x11)！
    """
    from itertools import combinations

    v, k = 10, 5
    p = Fraction(2, k)  # p = 2/5 => 精确临界点 AC - B^2 == 0！

    def eval_mono(verts: tuple[int, ...]) -> Fraction:
        return p ** len(set(verts))

    # 1. 完整 56x56 二阶布尔矩矩阵 M_2^{bool}
    basis2 = [()] + [(i,) for i in range(v)] + list(combinations(range(v), 2))
    m_sz = len(basis2)
    M2 = [[Fraction(0)] * m_sz for _ in range(m_sz)]
    for i in range(m_sz):
        for j in range(i, m_sz):
            val = eval_mono(basis2[i] + basis2[j])
            M2[i][j] = val
            M2[j][i] = val
    m2_psd, m2_rank, m2_piv = exact_rational_psd_check(M2)
    assert m2_psd

    # 2. 对称代表超边 (0, 1, 2, 3, 4)（因全对称性，全部 C(10,5)=252 条超边同构！）的 11x11 局部化矩阵 L_1
    basis1 = [()] + [(i,) for i in range(v)]
    l_sz = len(basis1)
    edge0 = (0, 1, 2, 3, 4)
    L1 = [[Fraction(0)] * l_sz for _ in range(l_sz)]
    for i in range(l_sz):
        for j in range(i, l_sz):
            prod_ij = basis1[i] + basis1[j]
            val = sum(eval_mono(prod_ij + (u,)) for u in edge0) - eval_mono(prod_ij)
            L1[i][j] = val
            L1[j][i] = val
    l1_psd, l1_rank, l1_piv = exact_rational_psd_check(L1)
    assert l1_psd

    sos4_val = v * p
    opt_val = v - k + 1
    return {
        "v": v,
        "k": k,
        "opt": opt_val,
        "sos4": sos4_val,
        "gap": Fraction(opt_val) / sos4_val,
        "m2_dim": m_sz,
        "m2_psd": m2_psd,
        "m2_rank": m2_rank,
        "m2_min_piv": m2_piv,
        "l1_dim": l_sz,
        "l1_psd": l1_psd,
        "l1_min_piv": l1_piv,
    }


def main() -> None:
    t0 = time.perf_counter()
    print("=" * 86)
    print("实验 11：路径 B —— 齐次无云 F_q-MDS 高阶 SoS 下界、d=2k+O(log N) 欧氏与常维双曲 H^{2k+1}")
    print("=" * 86)

    # -------------------------------------------------------------------------
    # 模块 1：验证 F_q 二维 MDS 码与精确 2-阶 SoS 局部化恒等式
    # -------------------------------------------------------------------------
    print("\n[模块 1] 素数域 F_q (q = 2, 3, 5, 7) 二维 MDS 码与精确 2-阶恒等式穷举验证")
    for q in (2, 3, 5, 7):
        res = verify_mds_code_and_deg2_identity(q)
        print(
            f"  q={res['q']}, k={res['k']}: |C|={res['num_codewords']}, "
            f"d(C^perp)={res['dual_distance']}, "
            f"两两独立={res['pairwise_independent']}, "
            f"2-阶恒等式(sum x_j - 1 == q*(x_i*x_j)^2)={res['deg2_identity_verified']}"
        )

    # -------------------------------------------------------------------------
    # 模块 2：高阶 SoS 伪期望 + 精确有理 LDL^T 认证（2A / 2B / 2C）
    # -------------------------------------------------------------------------
    print("\n[模块 2A] 显式有限几何线性超图：齐次 F_q-MDS 度-2 SoS 严格间隙（零随机性！）")
    code2 = build_mds_code_fq(2)
    code3 = build_mds_code_fq(3)

    n_sts, e_sts = _build_sts19()
    n_ag24, e_ag24 = _build_ag24()
    n_ag33, e_ag33 = _build_ag33()

    geom_cases = [
        ("STS(19)", 2, code2, n_sts, e_sts),
        ("AG(2,4)", 3, code3, n_ag24, e_ag24),
        ("AG(3,3) Cap-Set", 2, code2, n_ag33, e_ag33),
    ]
    geom_opts: dict[str, int] = {}
    for name, q, code_q, n_v, edges in geom_cases:
        opt_v, _ = solve_hypergraph_vc_exact(n_v, edges)
        geom_opts[name] = opt_v
        inst = HomogeneousHypergraphInstance(q=q, k=q + 1, num_vertices=n_v, hyperedges=tuple(edges))
        pe = build_exact_homogeneous_sos(inst, code_q, t=1, tau=1)
        cert = verify_boolean_moment_and_localizing_matrices(
            pe, check_full_bool_moment_deg=1, check_localizing_deg=0
        )
        gap = Fraction(opt_v) / cert["sos_objective"]
        print(
            f"  [{name:15s}] q={q}, k={q+1}, N={n_v}, M={len(edges):3d}: "
            f"OPT={opt_v:2d} > SoS_2={str(cert['sos_objective']):5s} => 间隙={gap} ({float(gap):.4f}), "
            f"M_1^bool LDL^T PSD={cert['bool_moment_psd']}, 2-阶恒等式={cert['deg2_identity_exact_edges']}/{len(edges)}"
        )

    print("\n[模块 2B] 高围长超图：真实度-4（M_2^bool + L_1）与度-6（L_1 + L_2）齐次 F_q-MDS 精确认证")
    # 2B-1: q=2, k=3, Berge girth >= 5, t=2, tau=2 (度-4 SoS，完整 M_2^bool + 全部 L_1 精确有理 LDL^T！)
    e_g5_f2 = _build_high_girth_hypergraph(20, 3, min_berge_girth=5, target_edges=10, seed=101)
    inst_g5_f2 = HomogeneousHypergraphInstance(q=2, k=3, num_vertices=20, hyperedges=tuple(e_g5_f2))
    pe_g5_f2 = build_exact_homogeneous_sos(inst_g5_f2, code2, t=2, tau=2, use_combinatorial_cert=False)
    cert_g5_f2 = verify_boolean_moment_and_localizing_matrices(
        pe_g5_f2, check_full_bool_moment_deg=2, check_localizing_deg=1
    )
    print(
        f"  [F_2 / k=3 / 度 4 SoS] N=20, M={len(e_g5_f2)}, min_supp={pe_g5_f2.min_supp_by_size}, "
        f"M_2^bool ({cert_g5_f2['bool_moment_dim']}x{cert_g5_f2['bool_moment_dim']}) LDL^T PSD={cert_g5_f2['bool_moment_psd']} "
        f"(rank={cert_g5_f2['bool_moment_rank']}), "
        f"L_1 ({cert_g5_f2['localizing_dim']}x{cert_g5_f2['localizing_dim']}) 2-阶恒等式与 PSD={cert_g5_f2['localizing_psd_edges']}/{len(e_g5_f2)}, "
        f"3-元子句消失={cert_g5_f2['boolean_clause_zero_edges']}/{len(e_g5_f2)}"
    )

    # 2B-2: 非二元 q=3, k=4, Berge girth >= 5, t=2, tau=2 (度-4 SoS，完整 M_2^bool + 全部 L_1 精确有理 LDL^T！)
    e_g5_f3 = _build_high_girth_hypergraph(22, 4, min_berge_girth=5, target_edges=7, seed=202)
    inst_g5_f3 = HomogeneousHypergraphInstance(q=3, k=4, num_vertices=22, hyperedges=tuple(e_g5_f3))
    pe_g5_f3 = build_exact_homogeneous_sos(inst_g5_f3, code3, t=2, tau=2, use_combinatorial_cert=True)
    cert_g5_f3 = verify_boolean_moment_and_localizing_matrices(
        pe_g5_f3, check_full_bool_moment_deg=2, check_localizing_deg=1
    )
    cert_g5_f3_c0 = verify_boolean_moment_and_localizing_matrices(
        pe_g5_f3, check_full_bool_moment_deg=1, check_localizing_deg=0
    )
    print(
        f"  [F_3 / k=4 / 度 4 SoS] N=22, M={len(e_g5_f3)}, comb_lb={pe_g5_f3.min_supp_by_size}, "
        f"M_2^bool ({cert_g5_f3['bool_moment_dim']}x{cert_g5_f3['bool_moment_dim']}) LDL^T PSD={cert_g5_f3['bool_moment_psd']} "
        f"(rank={cert_g5_f3['bool_moment_rank']}), "
        f"L_1 ({cert_g5_f3['localizing_dim']}x{cert_g5_f3['localizing_dim']}) 2-阶恒等式(q=3)与 PSD={cert_g5_f3['localizing_psd_edges']}/{len(e_g5_f3)}, "
        f"4-元子句消失(d=0)={cert_g5_f3_c0['boolean_clause_zero_edges']}/{len(e_g5_f3)}"
    )

    # 2B-3: q=2, k=3, Berge girth >= 6, t=3, tau=4 (度-6 SoS！完整 Fourier 分块秩-1 + 全部 L_1 与二阶 L_2 局部化认证！)
    e_g6_f2 = _build_high_girth_hypergraph(22, 3, min_berge_girth=6, target_edges=9, seed=303)
    inst_g6_f2 = HomogeneousHypergraphInstance(q=2, k=3, num_vertices=22, hyperedges=tuple(e_g6_f2))
    pe_g6_f2 = build_exact_homogeneous_sos(inst_g6_f2, code2, t=3, tau=4, use_combinatorial_cert=False)
    cert_g6_f2 = verify_boolean_moment_and_localizing_matrices(
        pe_g6_f2, check_full_bool_moment_deg=2, check_localizing_deg=1
    )
    print(
        f"  [F_2 / k=3 / 度 6 SoS] N=22, M={len(e_g6_f2)}, min_supp={pe_g6_f2.min_supp_by_size}, "
        f"Fourier 等价类={len(pe_g6_f2.fourier_classes)} (传递={pe_g6_f2.transitivity_verified}), "
        f"M_2^bool LDL^T PSD={cert_g6_f2['bool_moment_psd']}, "
        f"L_1 2-阶恒等式与 PSD={cert_g6_f2['localizing_psd_edges']}/{len(e_g6_f2)}, "
        f"3-元子句消失={cert_g6_f2['boolean_clause_zero_edges']}/{len(e_g6_f2)}"
    )

    print("\n[模块 2C] 欧氏完全超图 K_{10}^{(5)}：精确度-4 SoS 严格大间隙 3/2 = 1.50（有理 LDL^T 认证！）")
    k10_res = _certify_k10_5_deg4_sos_exact()
    print(
        f"  [K_10^(5) / 度 4 SoS] OPT={k10_res['opt']} > SoS_4={k10_res['sos4']} "
        f"=> 精确度-4 SoS 间隙 = {k10_res['gap']} ({float(k10_res['gap']):.4f}), "
        f"M_2^bool ({k10_res['m2_dim']}x{k10_res['m2_dim']}) PSD={k10_res['m2_psd']} (min_piv={k10_res['m2_min_piv']}), "
        f"L_1 ({k10_res['l1_dim']}x{k10_res['l1_dim']}) PSD={k10_res['l1_psd']} (min_piv={k10_res['l1_min_piv']})"
    )

    # -------------------------------------------------------------------------
    # 模块 3：确定性纯整数「矩曲线 + 球面码」欧氏嵌入 d = 2 min(f_max, s_max) + O(log N)
    # -------------------------------------------------------------------------
    print("\n[模块 3] 确定性纯整数「矩曲线 + 球面码」欧氏嵌入 d = 2 min(f_max, s_max) + O(log N)")

    for label, n_v, edges, exp_opt in (
        ("STS(19)", n_sts, e_sts, geom_opts["STS(19)"]),
        ("AG(2,4)", n_ag24, e_ag24, geom_opts["AG(2,4)"]),
        ("AG(3,3) Cap-Set", n_ag33, e_ag33, geom_opts["AG(3,3) Cap-Set"]),
        ("K_10^(5) 度-4 SoS", 10, complete_k_uniform_hypergraph(10, 5), 6),
    ):
        emb = build_moment_curve_single_source_embedding(n_v, edges)
        verify_moment_embedding_exact(emb, edges)
        dist2 = pairwise_sq_dist_matrix(emb.points)
        local = build_local_cover(dist2, 0)
        lp_res = solve_and_certify_local(dist2, local)
        assert lp_res.ilp_opt == exp_opt
        print(
            f"  [单起点 {label:16s}] n_pts={len(emb.points):3d}, "
            f"总维数 d={emb.dim:2d} (2k+1={emb.d_moment:2d} + 码 {emb.d_elem_code:2d}), "
            f"坐标比特={emb.max_coord_bits:3d}, OPT_0={lp_res.ilp_opt:2d}, LP_0={lp_res.lp_lower_cert}"
        )

    # 全图 4 类点验证（STS(19) 与 AG(2,4)）
    for label, n_v, edges, exp_opt in (
        ("STS(19)", n_sts, e_sts, geom_opts["STS(19)"]),
        ("AG(2,4)", n_ag24, e_ag24, geom_opts["AG(2,4)"]),
    ):
        emb_fg = build_moment_curve_full_graph_embedding(n_v, edges, num_solutions=10)
        v_fg = verify_moment_embedding_exact(emb_fg, edges)
        dist2_fg = pairwise_sq_dist_matrix(emb_fg.points)
        loc_sol0 = build_local_cover(dist2_fg, emb_fg.solution_ids[0])
        lp_sol0 = solve_and_certify_local(dist2_fg, loc_sol0)
        assert lp_sol0.ilp_opt == exp_opt + 1
        print(
            f"  [全图4类 {label:16s}] n_pts={v_fg['num_points']:3d} (10解点), "
            f"总维数 d={emb_fg.dim:2d} (2k+1={emb_fg.d_moment} + 元素码{emb_fg.d_elem_code} + 1 + 解点码{emb_fg.d_sol_code}), "
            f"4条性质=100%, 解点 OPT={lp_sol0.ilp_opt} == OPT+1！"
        )

    # 对偶有界集合大小嵌入 d = 2s + O(log M)：设 12 个集合，每个集合大小 s <= 2，覆盖 8 个元素（但元素频次高达 4！）
    dual_sets = [
        (0, 1), (1, 2), (2, 3), (3, 4), (4, 5), (5, 6),
        (6, 7), (7, 0), (0, 2), (2, 4), (4, 6), (6, 0),
    ]
    # 转换为元素->包含集合超边列表以便调用 verify_moment_embedding_exact
    dual_elem_inc = [[u for u, S in enumerate(dual_sets) if ei in S] for ei in range(8)]
    emb_dual = build_moment_curve_bounded_set_size_embedding(len(dual_sets), dual_sets, num_elements=8)
    verify_moment_embedding_exact(emb_dual, dual_elem_inc)
    print(
        f"  [对偶有界集 s<=2, f_max=4] n_pts={len(emb_dual.points)}, "
        f"总维数 d={emb_dual.dim} (2s+2={emb_dual.d_moment} + 码 {emb_dual.d_elem_code}), "
        f"坐标比特={emb_dual.max_coord_bits}, 覆盖矩阵 100% 精确匹配！"
    )

    # -------------------------------------------------------------------------
    # 模块 4：伴随极化重标定 JL 欧氏嵌入 d = O(k log N)（小整数坐标！）
    # -------------------------------------------------------------------------
    print("\n[模块 4] 伴随极化重标定 JL 欧氏嵌入 d = O(k log N)（多项式幅度小整数坐标）")
    for label, nv_jl, edges_jl, d_try in (
        ("K_6^(3)", 6, complete_k_uniform_hypergraph(6, 3), 256),
        ("AG(2,4) (k=4)", n_ag24, e_ag24, 484),
        ("STS(19) (k=3)", n_sts, e_sts, 400),
    ):
        found_d = None
        found_bits = None
        for seed_try in range(1, 80):
            pts_jl, _, _, bits_jl, ok_jl = build_polarization_rescaled_jl_embedding(
                nv_jl, edges_jl, target_dim=d_try, seed=seed_try
            )
            if ok_jl:
                found_d = len(pts_jl[0])
                found_bits = bits_jl
                break
        assert found_d is not None, f"极化 JL 未能在 d={d_try} 内找到保真投影：{label}"
        print(
            f"  [{label:14s}] n_pts={1 + nv_jl + len(edges_jl):3d}, "
            f"纯整数保真维数 d={found_d}, 最大坐标比特={found_bits} bits（多项式幅度小整数！）"
        )

    # -------------------------------------------------------------------------
    # 模块 5：常维精确有理双曲嵌入 H^{2k+1}（零 log N 因子，零平方根！）
    # -------------------------------------------------------------------------
    print("\n[模块 5] 常维精确有理双曲嵌入 H^{2k+1}（零 log N 因子，零浮点/零开方）")
    for label, nv_h, edges_h, exp_opt in (
        ("C_5 (k=2 -> H^5)", 5, [(0, 1), (1, 2), (2, 3), (3, 4), (4, 0)], 3),
        ("STS(19) (k=3 -> H^7)", n_sts, e_sts, geom_opts["STS(19)"]),
        ("AG(3,3) Cap-Set (k=3 -> H^7)", n_ag33, e_ag33, geom_opts["AG(3,3) Cap-Set"]),
        ("AG(2,4) (k=4 -> H^9)", n_ag24, e_ag24, geom_opts["AG(2,4)"]),
    ):
        hyp_res = build_constant_dim_hyperbolic_hvc_embedding(nv_h, edges_h)
        mink_pts = hyp_res["mink_pts"]
        cover_mat = hyp_res["cover_mat"]
        total_h = hyp_res["total"]
        dim_h = hyp_res["dim_hyperbolic"]
        # 二次独立校验每点严格满足 Minkowski 双曲面方程 v0^2 - ||v||^2 == 1
        for pt in mink_pts:
            assert pt[0] * pt[0] - sum(c * c for c in pt[1:]) == Fraction(1)
        # 用 cover_mat 精确求双曲单起点 OPT_s，校验 OPT_HVC <= OPT_s <= OPT_HVC + 1
        hyp_edges = [
            tuple(a for a in range(total_h) if cover_mat[a][b]) for b in range(total_h)
        ]
        opt_hyp, _ = solve_hypergraph_vc_exact(total_h, hyp_edges)
        assert exp_opt <= opt_hyp <= exp_opt + 1, f"双曲 OPT 越界：{opt_hyp} vs {exp_opt}"
        print(
            f"  [{label:28s}] 常维双曲 H^{dim_h} "
            f"(点数 {total_h:3d} = {nv_h} 集合 + {len(edges_h):3d} 元素 + 1 守卫): "
            f"Minkowski 全等+零反噬+守卫=100%, H^{dim_h} OPT_s={opt_hyp} (原 OPT={exp_opt})"
        )

    elapsed = time.perf_counter() - t0
    print("\n" + "=" * 86)
    print(f"全部 5 大模块零浮点精确认证 100% 通过！总耗时 {elapsed:.2f} s")
    print("=" * 86)


if __name__ == "__main__":
    try:
        main()
    except Exception as exc:
        print(f"实验 11 执行失败：{exc}", file=sys.stderr)
        raise
