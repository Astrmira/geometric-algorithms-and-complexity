"""实验 21（对应笔记 22）：严格 (3,3)-双正则、1-WL 完全盲化、高 Berge 围长难例归约全套零误差核验实验。

运行四大实证模块：
1. 模块 A（定理 22.1）：在辛广义四边形 W(2)（围长 4）与分裂 Cayley 广义六边形 GH(2,2)（围长 6）上执行分裂手术与核粘接，
   对 R_3^(g=4)（63点62边）与 R_3^(g=6)（255点254边）的全部 8 种端口输入逐一做零间隙 MILP 认证，
   确认全局最优净重 === 零残差最大权重 === (8s - 2) + s1 + s2 + s3；
2. 模块 B（引理 22.2）：在 K_{3,3}、立方体 Q_3、莫比乌斯梯 M_8、Petersen 图与 Heawood 6-笼上穷举全部 2^|V| 个子集，
   验证立方图零配重割补恒等式 |S| + Cut_G(S) === |V| + 2*(|bar_S| - |E(bar_S)|)；
3. 模块 C（围长-4 双生难例全局黑盒 MILP 实证）：对打乱全部顶点与超边编号后的 H(Q_3) 与 H(M_8)（同为 N=M=260, g=4），
   运行四重盲化审计（全点度===3、1-WL 单色停止、同行 read_source 失效、半径-3 树球同构）与全局黑盒 MILP，
   精确分离 D = 0 与 D = 2；
4. 模块 D（围长-6 双生难例 3,084 点盲化与精确认证）：对打乱编号后的 H(Nauru) 与 H(McGee)（同为 N=M=3,084, g=6），
   验证全部 3,084 个顶点的半径-5 邻域球均为 94 节点正则树、Moore 偶围长下界 d^perp >= 14、1-WL 完全同色，
   并用定理下界与显式 3,084 位二元见证精确分离 D = 0 与 D = 4！
"""

from __future__ import annotations

from pathlib import Path
import sys
import time
import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

from src.strict_biregular_hardness import (
    audit_strict_33_wl_and_decompile_immunity,
    build_separable_3port_gadget,
    build_split_cayley_gh22,
    build_strict_33_biregular_reduction,
    build_symplectic_gq22,
    construct_optimal_33_witness_exact,
    extract_gadget_zero_residual_table_exact,
    solve_cubic_alpha_exact_milp,
    solve_d_hw_certified_milp,
    verify_cubic_cut_complement_identity_exhaustive,
    verify_gadget_zero_residual_separability_exact,
)


def build_generalized_petersen(n: int, k: int) -> list[tuple[int, int]]:
    """构造广义 Petersen 图 GP(n, k)（2n 个顶点，3n 条边，严格 3-正则）。"""
    eds = []
    for i in range(n):
        eds.append((i, (i + 1) % n))
        eds.append((i, n + i))
        eds.append((n + i, n + ((i + k) % n)))
    return [tuple(sorted(e)) for e in eds]  # type: ignore[misc]


def build_lcf_cubic(v: int, shifts: list[int], reps: int) -> list[tuple[int, int]]:
    """按 LCF 记号构造 v 顶点哈密顿立方图（如 McGee 7-笼 LCF [-12, 7, -7]^8）。"""
    full_s = shifts * reps
    assert len(full_s) == v
    eds = {(i, (i + 1) % v) if i < (i + 1) % v else ((i + 1) % v, i) for i in range(v)}
    for i, s in enumerate(full_s):
        j = (i + s) % v
        eds.add((i, j) if i < j else (j, i))
    return sorted(eds)


def shuffle_hypergraph(
    num_vertices: int, edges: list[tuple[int, int, int]], rng: np.random.Generator
) -> list[tuple[int, int, int]]:
    """对全部顶点编号与超边顺序做均匀随机置换，检验盲分析与黑盒求解对编号完全不变。"""
    perm = rng.permutation(num_vertices).tolist()
    mapped = [tuple(rng.permutation([perm[a], perm[b], perm[c]]).tolist()) for a, b, c in edges]
    rng.shuffle(mapped)  # type: ignore[arg-type]
    return mapped  # type: ignore[return-value]


def main() -> None:
    t0 = time.perf_counter()
    rng = np.random.default_rng(20261222)
    print("=" * 86)
    print("实验 21：全图严格 (3,3)-双正则、1-WL 完全盲化、高 Berge 围长难例归约核验")
    print("=" * 86)

    # -------------------------------------------------------------------------
    # 模块 A：定理 22.1 —— W(2) (g=4) 与 GH(2,2) (g=6) 三端口装置 8/8 零残差可分认证
    # -------------------------------------------------------------------------
    print("\n[模块 A] 定理 22.1：广义多边形分裂手术与三端口可分装置 8/8 零残差 MILP 认证")
    gad4 = build_separable_3port_gadget("W(2)-R3^(g=4)", *build_symplectic_gq22())
    prof4 = verify_gadget_zero_residual_separability_exact(gad4)
    print(
        f"  1. {gad4.name}: 点数={gad4.num_vertices}, 超边数={gad4.num_hyperedges}, "
        f"Berge围长={gad4.berge_girth}, 8/8 端口全部零残差命中 {gad4.omega_zero_base} + s1 + s2 + s3 "
        f"(000->{prof4[(0,0,0)][0]}, 111->{prof4[(1,1,1)][0]})！"
    )

    gad6 = build_separable_3port_gadget("GH(2,2)-R3^(g=6)", *build_split_cayley_gh22())
    prof6 = verify_gadget_zero_residual_separability_exact(gad6)
    print(
        f"  2. {gad6.name}: 点数={gad6.num_vertices}, 超边数={gad6.num_hyperedges}, "
        f"Berge围长={gad6.berge_girth}, 8/8 端口全部零残差命中 {gad6.omega_zero_base} + s1 + s2 + s3 "
        f"(000->{prof6[(0,0,0)][0]}, 111->{prof6[(1,1,1)][0]})！"
    )
    assert gad4.berge_girth == 4 and gad6.berge_girth == 6

    # -------------------------------------------------------------------------
    # 模块 B：引理 22.2 —— 立方图零配重割补恒等式全子集穷举核验
    # -------------------------------------------------------------------------
    print("\n[模块 B] 引理 22.2：立方图零配重割补恒等式 2^|V| 全子集精确核验")
    k33 = [(i, 3 + j) for i in range(3) for j in range(3)]
    q3_cube = build_generalized_petersen(4, 1)
    mobius_8 = [(i, (i + 1) % 8) for i in range(8)] + [(i, i + 4) for i in range(4)]
    petersen = build_generalized_petersen(5, 2)
    heawood = [((i + d) % 7, 7 + i) for i in range(7) for d in (0, 1, 3)]

    for name_g, vg, eg, exp_a in [
        ("K_{3,3}", 6, k33, 3),
        ("立方体 Q_3", 8, q3_cube, 4),
        ("莫比乌斯梯 M_8", 8, mobius_8, 3),
        ("Petersen GP(5,2)", 10, petersen, 4),
        ("Heawood 6-笼", 14, heawood, 7),
    ]:
        al = verify_cubic_cut_complement_identity_exhaustive(vg, eg)
        assert al == exp_a
        print(f"  - {name_g} (|V|={vg}, 穷举 {1 << vg} 子集): 恒等式 100% 成立，精确 alpha(G) = {al}。")

    # -------------------------------------------------------------------------
    # 模块 C：围长-4 双生超图对（Q_3 vs M_8，N=M=260）打乱编号后四重盲化审计 + 全局黑盒 MILP
    # -------------------------------------------------------------------------
    print("\n[模块 C] 围长-4 双生难例对 (Q_3 vs M_8, N=M=260)：随机洗牌盲化审计 + 全局黑盒 MILP 认证")
    for label, vg, eg, exp_alpha, exp_d in [
        ("三维立方体 Q_3 (8点12边, g=4)", 8, q3_cube, 4, 0),
        ("莫比乌斯梯 M_8 (8点12边, g=4)", 8, mobius_8, 3, 2),
    ]:
        nh, eh, w_base = build_strict_33_biregular_reduction(vg, eg, gad4)
        shuf_eh = shuffle_hypergraph(nh, eh, rng)
        aud = audit_strict_33_wl_and_decompile_immunity(nh, shuf_eh)
        assert (
            aud.num_vertices == aud.num_hyperedges == 260
            and aud.all_vertex_degrees_three
            and aud.all_hyperedge_sizes_three
            and aud.berge_girth == 4
            and aud.wl_vertex_color_classes == 1
            and aud.wl_hyperedge_color_classes == 1
            and aud.peer_read_source_failed
            and aud.all_local_balls_isomorphic_trees
            and aud.local_ball_node_count == 22
            and aud.moore_dual_distance_lower_bound == 6
        )
        w_test = w_base + 8  # 168
        d_milp, _ = solve_d_hw_certified_milp(nh, shuf_eh, w_test)
        assert d_milp == exp_d == max(0, w_test - w_base - 2 * exp_alpha)
        print(
            f"  - {label} -> 洗牌后 N=M={nh}, 全点度===3, 1-WL色数=(1,1), read_source失效=True, "
            f"半径-3树球={aud.local_ball_node_count}节点, d^perp>={aud.moore_dual_distance_lower_bound}, "
            f"W={w_test} 时全局黑盒 MILP 认证 D(H,W) = {d_milp}！"
        )

    # -------------------------------------------------------------------------
    # 模块 D：围长-6 双生超图对（Nauru GP(12,5) vs McGee 7-笼，N=M=3,084）盲化审计 + 显式见证认证
    # -------------------------------------------------------------------------
    print("\n[模块 D] 围长-6 双生难例对 (Nauru vs McGee, N=M=3,084)：半径-5 正则树盲化与精确上下界闭合")
    nauru = build_generalized_petersen(12, 5)
    mcgee = build_lcf_cubic(24, [-12, 7, -7], 8)
    ztable6 = extract_gadget_zero_residual_table_exact(gad6)

    for label, eg, exp_alpha, exp_d in [
        ("二部 Nauru 图 GP(12,5) (24点36边, g=6)", nauru, 12, 0),
        ("非二部 McGee 7-笼 (24点36边, g=7>=6)", mcgee, 10, 4),
    ]:
        al_g = solve_cubic_alpha_exact_milp(24, eg)
        assert al_g == exp_alpha
        nh, eh, w_base = build_strict_33_biregular_reduction(24, eg, gad6)
        shuf_eh = shuffle_hypergraph(nh, eh, rng)
        aud = audit_strict_33_wl_and_decompile_immunity(nh, shuf_eh)
        assert (
            aud.num_vertices == aud.num_hyperedges == 3084
            and aud.all_vertex_degrees_three
            and aud.all_hyperedge_sizes_three
            and aud.berge_girth == 6
            and aud.wl_vertex_color_classes == 1
            and aud.wl_hyperedge_color_classes == 1
            and aud.peer_read_source_failed
            and aud.all_local_balls_isomorphic_trees
            and aud.local_ball_node_count == 94
            and aud.moore_dual_distance_lower_bound == 14
        )
        w_test = w_base + 24  # 2040
        # 下界由模块 A 已精确认证的 R_3^(g=6) 净重谱 + 定理 22.2 给出；上界由 3,084 位显式二元见证精确匹配！
        thm_lb = max(0, w_test - w_base - 2 * al_g)
        wit_viol, z_wit = construct_optimal_33_witness_exact(24, eg, gad6, ztable6, w_test)
        assert thm_lb == wit_viol == exp_d and sum(z_wit) >= w_test
        print(
            f"  - {label} -> 洗牌后 N=M={nh}, 全点度===3, 1-WL色数=(1,1), read_source失效=True, "
            f"半径-5树球={aud.local_ball_node_count}节点, d^perp>={aud.moore_dual_distance_lower_bound}, "
            f"W={w_test} 时精确上下界闭合 D(H,W) === {wit_viol}！"
        )

    elapsed = time.perf_counter() - t0
    print("\n" + "=" * 86)
    print(f"实验 21 全部四大模块零误差核验通过！总耗时 {elapsed:.2f} 秒。")
    print("=" * 86)


if __name__ == "__main__":
    main()
