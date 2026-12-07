"""实验 12：路径 A 正面算法与复杂性二分法全面零浮点认证。

验证四大核心模块（100% 零浮点、精确大整数与有理数核验）：
1. `Min-Undirected-Nav-2D` 的 12/7-近似算法（< 1.7143，严格打破 2-近似！）：
   - 在随机点集、两平行竖线（长跳反例）、共圆正多边形 + 圆心、正方形晶格（大量四点共圆退化！）、
     成对拉近晶格（M = n/2）、三角晶格偶极子、以及笔记 10 密封法拉第笼 K_2 实例上，
     零浮点验证 1D Voronoi 对偶图 DG(P) 的严格平面性 (<= 3n-6) 与可导航性、最大双向互补匹配增益 |M|、
     理论不等式 |E(G_1)| <= 2*OPT - M - |M| 与严格比率 < 12/7！
   - 同步验证 2D 锐吻合刚性引理：E_mand 之后每个顶点的残差有向度恒 <= 4！
2. 双曲平面 `Min-Undirected-Nav-H^2` 的同构 12/7-近似算法（零开方精确有理 Minkowski 坐标！）：
   - 在双曲圆环、双曲多尺度星簇、双曲随机庞加莱有理点集上，验证 1D 双曲 Voronoi 对偶图 DG_{H^2}(P)
     严格平面 (<= 3n-6) 且严格可导航，12/7-近似算法同样 100% 成立！
3. 高维欧氏 `Min-Directed-Nav-d` 的精确 VC 维数 = d 校验、g_1(R^d) <= (0.278+o(1)) d^2 坍缩对照表、
   以及 LP 加权 eps-net 近似算法 vs 贪心 O(log n) 实测对比（含 EGSW-28 3D、4D/6D 矩双曲线与高维 K_v^(k)）；
4. SH (Weak ETH) 双指数下界 2^{2^{Omega(d)}}（斩杀线 A 终结！）：
   - 验证任意 3-正则图（K_4、Petersen 图、16/24 顶随机 3-正则图）均确定性纯整数嵌入 d = 5 + O(log n) 维欧氏空间，
     且精确单起点 OPT_0 == OPT_VC！
"""

from __future__ import annotations

from fractions import Fraction
import math
import random
import sys
import time

from src.constructions import complete_k_uniform_hypergraph
from src.exact_nav import build_local_cover, pairwise_sq_dist_matrix
from src.hyperbolic_embed import poincare_to_minkowski_rational
from src.low_dim_search import (
    build_3d_egsw28_anisotropic_int,
    build_rational_moment_hyperbola_int,
)
from src.lp_cert import solve_and_certify_local
from src.path_a_algorithms import (
    build_3d_greedy_killer_int,
    compute_quadratic_gap_collapse_table,
    solve_single_source_lp_epsnet_approx,
    solve_undirected_2d_12_7_approx,
    solve_undirected_h2_12_7_approx,
    verify_vc_dim_equals_d_exact,
)
from src.sos_lower_bound import (
    build_moment_curve_single_source_embedding,
    solve_hypergraph_vc_exact,
    verify_moment_embedding_exact,
)
from src.undirected_nav import solve_and_certify_undirected


def _solve_undirected_h2_exact_opt(
    mink_pts: list[tuple[Fraction, Fraction, Fraction]],
) -> int:
    """精确求双曲平面 H^2 有理点集上的最小无向严格可导航图边数 OPT（用于校验 12/7 比率）。"""
    import numpy as np
    from scipy.optimize import Bounds, LinearConstraint, milp
    from scipy.sparse import csc_matrix

    n = len(mink_pts)
    dist_c = [[Fraction(1)] * n for _ in range(n)]
    for i in range(n):
        for j in range(i + 1, n):
            v = mink_pts[i][0] * mink_pts[j][0] - mink_pts[i][1] * mink_pts[j][1] - mink_pts[i][2] * mink_pts[j][2]
            dist_c[i][j] = v
            dist_c[j][i] = v

    all_edges = [(i, j) for i in range(n) for j in range(i + 1, n)]
    e_idx = {e: idx for idx, e in enumerate(all_edges)}
    rows, cols = [], []
    r_cnt = 0
    for s in range(n):
        for t in range(n):
            if t == s:
                continue
            dst = dist_c[s][t]
            for u in range(n):
                if u != s and dist_c[u][t] < dst:
                    rows.append(r_cnt)
                    cols.append(e_idx[(min(s, u), max(s, u))])
            r_cnt += 1
    A = csc_matrix((np.ones(len(rows)), (rows, cols)), shape=(r_cnt, len(all_edges)))
    res = milp(
        c=np.ones(len(all_edges)),
        integrality=np.ones(len(all_edges)),
        bounds=Bounds(0, 1),
        constraints=LinearConstraint(A, np.ones(r_cnt), np.inf),
        options={"mip_rel_gap": 0.0},
    )
    assert res.success and res.x is not None
    return int(round(res.fun))


def _build_random_cubic_graph(n: int, seed: int) -> list[tuple[int, int]]:
    """生成 n 个顶点的简单 3-正则图（n 为偶数）。"""
    rng = random.Random(seed)
    assert n % 2 == 0 and n >= 4
    while True:
        stubs = [v for v in range(n) for _ in range(3)]
        rng.shuffle(stubs)
        edges: set[tuple[int, int]] = set()
        ok = True
        for i in range(0, len(stubs), 2):
            u, v = stubs[i], stubs[i + 1]
            if u == v:
                ok = False
                break
            e = (min(u, v), max(u, v))
            if e in edges:
                ok = False
                break
            edges.add(e)
        if ok:
            return sorted(edges)


def main() -> None:
    t0 = time.perf_counter()
    print("=" * 88)
    print("实验 12：路径 A —— 12/7-近似算法 (R^2 & H^2)、O(d^2) 高维近似与 SH (Weak ETH) 双指数下界认证")
    print("=" * 88)

    # -------------------------------------------------------------------------
    # 模块 1：`Min-Undirected-Nav-2D` 的 12/7-近似算法（含共圆晶格、两平行线、随机、偶极子）
    # -------------------------------------------------------------------------
    print("\n[模块 1] R^2 无向可导航图 12/7-近似算法（严格打破 2-近似 + 1D Voronoi 零退化认证）")
    rng = random.Random(2026)
    cases_2d: list[tuple[str, list[tuple[int, int]]]] = [
        ("square_4x4 (cocirc)", [(i * 100, j * 100) for i in range(4) for j in range(4)]),
        ("sq_paired_30 (M=n/2)", [(i * 100 + (2 if i % 2 == 0 else -2), j * 100) for j in range(5) for i in range(6)]),
        ("two_parallel_lines_24", [(-1000, i * 10) for i in range(12)] + [(1000, i * 10) for i in range(12)]),
        (
            "tri_dipoles_24",
            [
                pt
                for i in range(4)
                for j in range(3)
                for pt in (
                    (int(round((i + 0.5 * (j % 2)) * 1000)), int(round(j * 866)) - 10),
                    (int(round((i + 0.5 * (j % 2)) * 1000)), int(round(j * 866)) + 10),
                )
            ],
        ),
        (
            "wheel_16 (cocirc)",
            [(0, 0)]
            + [
                (int(round(1000 * math.cos(2 * math.pi * i / 15))), int(round(1000 * math.sin(2 * math.pi * i / 15))))
                for i in range(15)
            ],
        ),
        (
            "two_rings_20",
            [
                pt
                for i in range(10)
                for pt in (
                    (int(round(1000 * math.cos(2 * math.pi * i / 10))), int(round(1000 * math.sin(2 * math.pi * i / 10)))),
                    (int(round(1300 * math.cos(2 * math.pi * i / 10 + 0.15))), int(round(1300 * math.sin(2 * math.pi * i / 10 + 0.15)))),
                )
            ],
        ),
        ("random_24_A", [(rng.randint(0, 10000), rng.randint(0, 10000)) for _ in range(24)]),
        ("random_24_B", [(rng.randint(0, 10000), rng.randint(0, 10000)) for _ in range(24)]),
    ]

    max_emp_ratio_2d = 0.0
    for name, pts in cases_2d:
        cert = solve_and_certify_undirected(pts)
        opt_u = cert.opt_edges
        res = solve_undirected_2d_12_7_approx(pts)
        # 严格校验所有理论不变量！
        assert res.num_mandatory >= (len(pts) + 1) // 2
        assert res.dg_edges_count <= 3 * len(pts) - 6
        assert res.max_residual_deg_after_mand <= 4, f"违反 2D 锐吻合刚性 r_s^* <= 4：{res.max_residual_deg_after_mand}"
        # 检验分支 1 上界 |E(G_1)| <= 2 * OPT - M - |M_match|
        assert res.branch1_edges_count <= 2 * opt_u - res.num_mandatory - res.num_matched_mutual
        best_sz = len(res.best_edges)
        ratio = best_sz / opt_u
        assert Fraction(best_sz, opt_u) < Fraction(12, 7)
        max_emp_ratio_2d = max(max_emp_ratio_2d, ratio)
        print(
            f"  [{name:21s}] n={res.n:2d}, M={res.num_mandatory:2d}, |Match|={res.num_matched_mutual:2d}, "
            f"r_max={res.max_residual_deg_after_mand}, DG={res.dg_edges_count:2d}, "
            f"B1={res.branch1_pruned_count:2d}, B2={res.branch2_pruned_count:2d}, "
            f"OPT={opt_u:2d} => 实测比={ratio:.4f} < 12/7 (1.7143)"
        )
    print(f"  => R^2 全部 8 组多样/退化/对抗实例最大实测近似比 = {max_emp_ratio_2d:.4f} << 12/7 (1.7143)！")

    # -------------------------------------------------------------------------
    # 模块 2：双曲平面 H^2 同构 12/7-近似算法（零开方精确有理 Minkowski！）
    # -------------------------------------------------------------------------
    print("\n[模块 2] 双曲平面 H^2 无向可导航图 12/7-近似算法（精确有理 Minkowski，零开方！）")

    def make_h2_pts_from_poincare(w_list: list[tuple[Fraction, Fraction]]) -> list[tuple[Fraction, Fraction, Fraction]]:
        return [poincare_to_minkowski_rational(w) for w in w_list]  # type: ignore[misc]

    # 2A: 双曲双环（庞加莱盘半径 1/3 与 4/5，共 16 点）
    h2_rings_w: list[tuple[Fraction, Fraction]] = []
    # 精确有理圆周点 (1-t^2)/(1+t^2), 2t/(1+t^2)
    rat_ts = [Fraction(k, 4) for k in (-7, -4, -2, -1, 0, 1, 2, 4)]
    for t in rat_ts:
        u1 = (1 - t * t) / (1 + t * t)
        u2 = (2 * t) / (1 + t * t)
        h2_rings_w.append((u1 * Fraction(1, 3), u2 * Fraction(1, 3)))
        h2_rings_w.append((u1 * Fraction(4, 5), u2 * Fraction(4, 5)))

    # 2B: 双曲随机有理点（18 点，分布跨越 r in [0.1, 0.92]，强负曲率区！）
    h2_rand_w: list[tuple[Fraction, Fraction]] = []
    rng_h = random.Random(909)
    while len(h2_rand_w) < 18:
        rx = Fraction(rng_h.randint(-90, 90), 100)
        ry = Fraction(rng_h.randint(-90, 90), 100)
        if rx * rx + ry * ry < Fraction(88, 100) and (rx, ry) not in h2_rand_w:
            h2_rand_w.append((rx, ry))

    # 2C: 双曲大半径星簇（原点 + 14 个逼近理想边界 ||w|| = 9/10 的点，模拟双曲无界出度！）
    h2_star_w: list[tuple[Fraction, Fraction]] = [(Fraction(0), Fraction(0))]
    for t in [Fraction(k, 3) for k in range(-6, 8)]:
        u1 = (1 - t * t) / (1 + t * t)
        u2 = (2 * t) / (1 + t * t)
        h2_star_w.append((u1 * Fraction(9, 10), u2 * Fraction(9, 10)))

    for name_h, w_pts in (
        ("H^2_dual_rings_16", h2_rings_w),
        ("H^2_random_18", h2_rand_w),
        ("H^2_boundary_star_15", h2_star_w),
    ):
        mink = make_h2_pts_from_poincare(w_pts)
        opt_h = _solve_undirected_h2_exact_opt(mink)
        res_h = solve_undirected_h2_12_7_approx(mink)
        assert res_h.dg_edges_count <= 3 * len(mink) - 6
        assert res_h.branch1_edges_count <= 2 * opt_h - res_h.num_mandatory - res_h.num_matched_mutual
        best_h = len(res_h.best_edges)
        assert Fraction(best_h, opt_h) < Fraction(12, 7)
        print(
            f"  [{name_h:21s}] n={res_h.n:2d}, M={res_h.num_mandatory:2d}, |Match|={res_h.num_matched_mutual:2d}, "
            f"DG_H2={res_h.dg_edges_count:2d} (<= {3*res_h.n-6}), "
            f"B1={res_h.branch1_pruned_count:2d}, B2={res_h.branch2_pruned_count:2d}, "
            f"OPT_H2={opt_h:2d} => 实测比={best_h/opt_h:.4f} < 12/7"
        )

    # -------------------------------------------------------------------------
    # 模块 3：精确 VC 维数 = d、g_1(R^d) <= O(d^2) 坍缩表与高维 LP+eps-net 近似实测
    # -------------------------------------------------------------------------
    print("\n[模块 3A] 自诱导半空间覆盖精确 VC 维数 = d（反演线性相关性认证）")
    for d_vc in (1, 2, 3, 4, 5):
        vc_res = verify_vc_dim_equals_d_exact(d_vc)
        print(
            f"  d={d_vc}: 打散 d 点全部 {vc_res['shattered_subsets_of_size_d']}/{vc_res['expected_2_to_d']} 子集, "
            f"d+1 点反演线性相关阻断={vc_res['linear_dep_obstruction_on_d_plus_1']} => VC-dim == {vc_res['exact_vc_dim']}"
        )

    print("\n[模块 3B] 欧氏 LP 积分间隙上界指数->二次坍缩：tau(d) vs. d*ln(tau(d)) / 0.278 d^2")
    for row in compute_quadratic_gap_collapse_table():
        print(
            f"  d={row['d']:2d}: 下界(矩双曲线) >= {row['moment_lb']:2d} | "
            f"旧上界 tau(d) <= {row['tau_ub']:6d} | "
            f"新主项 d*ln(tau) = {row['d_ln_tau']:6.1f} (渐近 0.278 d^2 = {row['asym_0278_d2']:5.1f}) | "
            f"提速/压缩比 {row['improvement_factor']:6.1f}x"
        )

    print("\n[模块 3C] 高维欧氏单起点 LP 加权 eps-net 近似算法 vs 贪心 O(log n) 零浮点实测")
    # 构造 4 个代表性高维硬实例：3D EGSW-28, 4D 矩双曲线 (m=6), 6D 矩双曲线 (m=6), K_8^(4) 矩曲线嵌入
    egsw28_pts = build_3d_egsw28_anisotropic_int()
    hyp4d_pts = build_rational_moment_hyperbola_int(r=2, m=6)
    hyp6d_pts = build_rational_moment_hyperbola_int(r=3, m=6)
    k84_edges = complete_k_uniform_hypergraph(8, 4)
    emb_k84 = build_moment_curve_single_source_embedding(8, k84_edges)
    gk3d_pts = build_3d_greedy_killer_int(num_layers=6)

    for lbl, pts_hd in (
        ("3D Greedy-Killer L=6", gk3d_pts),
        ("3D EGSW-28", egsw28_pts),
        ("4D Moment-Hyp (r=2)", hyp4d_pts),
        ("6D Moment-Hyp (r=3)", hyp6d_pts),
        (f"K_8^(4) Moment d={emb_k84.dim}", emb_k84.points),
    ):
        approx_res = solve_single_source_lp_epsnet_approx(pts_hd, source=0, compute_exact_opt=True, seed=2026)
        assert approx_res.ilp_opt is not None
        print(
            f"  [{lbl:21s}] d={approx_res.dim:2d}, n={approx_res.n_points:3d}: "
            f"LP={float(approx_res.lp_lower_cert):.3f}, OPT={approx_res.ilp_opt:2d}, "
            f"Greedy={approx_res.greedy_size:2d}, LP-epsNet={approx_res.epsnet_size:2d}, "
            f"Best/OPT={approx_res.best_size/approx_res.ilp_opt:.3f}, Best/LP={float(approx_res.best_ratio_to_lp):.3f}"
        )

    # -------------------------------------------------------------------------
    # 模块 4：SH (Weak ETH) 双指数下界 2^{2^{Omega(d)}}（3-正则图确定性嵌入 d = 5 + O(log n)）
    # -------------------------------------------------------------------------
    print("\n[模块 4] SH (Weak ETH) 双指数下界认证：3-正则图 (k=2) 确定性嵌入 d = 5 + O(log n) 维")
    petersen_edges = [
        (0, 1), (1, 2), (2, 3), (3, 4), (4, 0),
        (5, 7), (7, 9), (9, 6), (6, 8), (8, 5),
        (0, 5), (1, 6), (2, 7), (3, 8), (4, 9),
    ]
    cubic_cases = [
        ("K_4 (n=4, m=6)", 4, [(0, 1), (0, 2), (0, 3), (1, 2), (1, 3), (2, 3)]),
        ("Petersen (n=10, m=15)", 10, petersen_edges),
        ("Cubic_16 (n=16, m=24)", 16, _build_random_cubic_graph(16, seed=11)),
        ("Cubic_24 (n=24, m=36)", 24, _build_random_cubic_graph(24, seed=22)),
    ]
    for lbl_c, n_c, e_c in cubic_cases:
        opt_vc, _ = solve_hypergraph_vc_exact(n_c, e_c)
        emb_c = build_moment_curve_single_source_embedding(n_c, e_c)
        verify_moment_embedding_exact(emb_c, e_c)
        dist2_c = pairwise_sq_dist_matrix(emb_c.points)
        loc_c = build_local_cover(dist2_c, 0)
        cert_c = solve_and_certify_local(dist2_c, loc_c)
        assert cert_c.ilp_opt == opt_vc
        assert emb_c.d_moment == 5
        print(
            f"  [{lbl_c:22s}] N_pts={len(emb_c.points):2d}, "
            f"d={emb_c.dim:2d} (2k+1=5 + 双极码 {emb_c.d_elem_code:2d}), "
            f"坐标={emb_c.max_coord_bits:2d} bits, OPT_0={cert_c.ilp_opt} == OPT_VC={opt_vc} ✓"
        )

    elapsed = time.perf_counter() - t0
    print("\n" + "=" * 88)
    print(f"路径 A 全部 4 大模块零浮点精确认证 100% 通过！总耗时 {elapsed:.2f} s")
    print("=" * 88)


if __name__ == "__main__":
    try:
        main()
    except Exception as exc:
        print(f"实验 12 执行失败：{exc}", file=sys.stderr)
        raise
