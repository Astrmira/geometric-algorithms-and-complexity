"""实验 19（研究笔记 20）：零先验去偏钻石 Kikuchi 渐近谱集中与两折交叉拟合 100% 整图精确恢复实验，以及无度-1叶、Berge 围长 6/8 反局部反编译难例验证。"""

from __future__ import annotations

import math
import sys
import time
from fractions import Fraction
from pathlib import Path

import numpy as np

ROOT = Path(__file__).resolve().parent.parent
if str(ROOT) not in sys.path:
    sys.path.insert(0, str(ROOT))

from src.kikuchi_concentration_and_high_girth import (
    audit_anti_local_decompilation,
    build_cubic_dual_port_gadget,
    build_heawood_6cage,
    build_k33_bipartite_cage,
    build_leaf_free_high_girth_maxcut_hypergraph,
    build_tutte_coxeter_8cage,
    evaluate_diamond_spectral_concentration,
    poljak_odd_subdivide_graph,
    recover_planted_cover_crossfit_exact,
    sample_planted_bernoulli_3hypergraph,
    solve_d_hw_exact_milp,
    solve_exact_net_weight_milp,
    verify_schonberger_bridgeless_obstruction_exact,
)


def _shuffle_hypergraph(
    n: int, edges: list[tuple[int, int, int]], rng: np.random.Generator
) -> list[tuple[int, int, int]]:
    """彻底打乱全部顶点编号、边序与边内顶点顺序，构造无标签简单 3-一致超图。"""
    perm = rng.permutation(n).tolist()
    out = []
    for e in edges:
        vs = [perm[v] for v in e]
        rng.shuffle(vs)
        out.append((vs[0], vs[1], vs[2]))
    rng.shuffle(out)
    return out


def main() -> None:
    t0 = time.perf_counter()
    rng = np.random.default_rng(20262020)

    print("=" * 96)
    print("[模块 1] 定理 20.1：经验中心化钻石算子 H(q_hat) 的误差衰减、谱集中率与三次统计量 T_3 定号核验")
    print("=" * 96)
    # 在 p = 0.58 下沿超阈值尺度 m_bar = 1.6 * n^{3/2} * ln(n) 考察 n = 80, 110, 140, 170 的渐近收敛趋势
    tot_errs = []
    for n_cur in (80, 110, 140, 170):
        m_target = 1.6 * (n_cur ** 1.5) * math.log(n_cur)
        cov, q_true, eds = sample_planted_bernoulli_3hypergraph(n_cur, 0.58, m_target, rng)
        rep = evaluate_diamond_spectral_concentration(n_cur, 0.58, cov, q_true, eds)
        assert rep.cubic_sign_stat_correct
        assert rep.empirical_centering_rel_err < 0.05
        tot_errs.append(rep.total_noise_rel_err)
        print(
            f"  [PASS] n={n_cur:3d}, m={rep.m_observed:5d} | lambda_sig={rep.lambda_sig_theory:6.2f} | "
            f"经验中心化相对误差 ||H(q_hat)-H(q)||/lam_sig = {rep.empirical_centering_rel_err:.5f} | "
            f"总谱噪声比 ||H-M_sig||/lam_sig = {rep.total_noise_rel_err:.4f} | "
            f"||v_hat-t||_2 = {rep.eigvec_l2_sin_theta:.4f} | T_3定号正确={rep.cubic_sign_stat_correct} ✓"
        )
    assert tot_errs[-1] < tot_errs[0]

    print("\n" + "=" * 96)
    print("[模块 2] 定理 20.2：零先验 K 折交叉拟合 + 见证分离极小覆盖精化的 100% 整图精确恢复检验")
    print("=" * 96)
    # 横跨 p in {0.52, 0.58, 0.65, 0.75}，每组独立运行 8 个新随机种子验证 100% 逐顶点精确恢复！
    configs = [
        (140, 0.52, 5800.0),
        (140, 0.58, 6500.0),
        (140, 0.65, 11000.0),
        (150, 0.75, 44000.0),
    ]
    for n_c, p_c, m_c in configs:
        exact_hits = 0
        trials = 8
        for _ in range(trials):
            cov_true, _, eds_c = sample_planted_bernoulli_3hypergraph(n_c, p_c, m_c, rng)
            cov_rec = recover_planted_cover_crossfit_exact(n_c, eds_c)
            if cov_rec == cov_true:
                exact_hits += 1
        assert exact_hits == trials, f"p={p_c} 精确整图恢复率 {exact_hits}/{trials} 未达 100%！"
        print(
            f"  [PASS] p={p_c:.2f}, n={n_c:3d}, 期望边数={int(m_c):5d}: "
            f"零先验 8 折交叉拟合算法实现 {exact_hits}/{trials} (100%) 整图逐顶点零误差恢复 ✓"
        )

    print("\n" + "=" * 96)
    print("[模块 3] 定理 20.3：无度-1叶、Berge 围长 4 / 6 / 8 立方对偶端口装置与打乱无标签反编译免疫验证")
    print("=" * 96)
    cage_specs = [
        ("K_{3,3} 对偶 4-笼端口", *build_k33_bipartite_cage(), 4),
        ("Heawood 对偶 6-笼端口", *build_heawood_6cage(), 6),
        ("Tutte-Coxeter 辛对偶 8-笼端口", *build_tutte_coxeter_8cage(), 8),
    ]
    gadgets = {}
    for g_title, vb, be, exp_g in cage_specs:
        gad = build_cubic_dual_port_gadget(g_title, vb, be)
        a0, _, _ = solve_exact_net_weight_milp(gad.num_vertices, gad.edges, {gad.port_vertex: 0})
        a1, _, r1 = solve_exact_net_weight_milp(gad.num_vertices, gad.edges, {gad.port_vertex: 1})
        assert gad.berge_girth == exp_g
        assert a1 == gad.num_hyperedges and a0 == gad.num_hyperedges - 1 and r1 == 0
        gadgets[exp_g] = gad
        print(
            f"  [PASS] {g_title:28s} | n_Q={gad.num_vertices:2d}, m_Q={gad.num_hyperedges:2d} | "
            f"精确 Berge 围长 = {gad.berge_girth} | "
            f"tilde_omega(0) = {a0} === m_Q-1, tilde_omega(1) = {a1} === m_Q (净重差 +1) ✓"
        )

    # 3B. 验证两组高围长源图配合 Heawood 6-笼对偶端口 (g=6) 组装的无标签无叶超图 (精确 Berge 围长 == 6)：
    #     (i) 三棱柱立方图 Prism (6点9边, MaxCut=7) 经 Poljak L=3 奇路细分 -> v=24, m=27, g(G_3)=9, MaxCut=25 (N=3,399)；
    #     (ii) 七元奇圈 C_7 (7点7边, g=7, MaxCut=6) 经 L=1 原图嵌入 -> v=7, m=7, MaxCut=6 (N=952) vs 六元偶圈 C_6 (MaxCut=6, N=816)！
    prism_edges = [(0, 1), (1, 2), (2, 0), (3, 4), (4, 5), (5, 3), (0, 3), (1, 4), (2, 5)]
    c7_edges = [(i, (i + 1) % 7) for i in range(7)]
    gad6 = gadgets[6]

    test_instances = [
        ("三棱柱立方图 Prism (L=3 细分)", *poljak_odd_subdivide_graph(6, prism_edges, odd_len=3)[:2], 7 + 18, 28),
        ("高围长奇圈 C_7 (g=7, L=1)", 7, c7_edges, 6, 8),
    ]
    for src_name, v_sub, eds_sub, mc_sub, delta_w in test_instances:
        nh, eh, w_base = build_leaf_free_high_girth_maxcut_hypergraph(v_sub, eds_sub, gad6)
        shuf_eh = _shuffle_hypergraph(nh, eh, rng)

        audit = audit_anti_local_decompilation(nh, shuf_eh)
        assert audit.num_degree1_leaves == 0
        assert audit.min_degree == 2 and audit.max_degree <= 4
        assert audit.berge_girth == 6
        assert audit.note18_blind_decompile_failed
        assert audit.parity_weight_deg9_padding_detected == 0
        assert audit.s_diam_spectrum == (0.0, 0.0)
        assert audit.pasch_weight4_lp_bound == Fraction(0)

        w_target = w_base + delta_w
        d_exact, _ = solve_d_hw_exact_milp(nh, shuf_eh, w_target)
        assert d_exact == delta_w - mc_sub
        print(
            f"  [PASS] 打乱无标签高围长归约 [{src_name:28s}, MaxCut={mc_sub}]:\n"
            f"         规模 N={nh:,}, M={len(shuf_eh):,}, 度范围=[{audit.min_degree},{audit.max_degree}], "
            f"度-1叶数={audit.num_degree1_leaves}, 精确 Berge 围长={audit.berge_girth} (>=6！)\n"
            f"         反编译审计: Note18盲反编译失败={audit.note18_blind_decompile_failed}, "
            f"度>=9填充块={audit.parity_weight_deg9_padding_detected}, S_diam={audit.s_diam_spectrum}, Pasch-LP={audit.pasch_weight4_lp_bound}\n"
            f"         精确 MILP 核验: D(H, {w_target}) = {d_exact} === 理论闭式 ({delta_w} - MaxCut = {delta_w - mc_sub}) ✓"
        )

    print("\n" + "=" * 96)
    print("[模块 4] 命题 20.4：Schönberger (1934) 无桥立方图对偶零净重差障碍穷举验证")
    print("=" * 96)
    assert verify_schonberger_bridgeless_obstruction_exact()
    print(
        "  [PASS] 穷举无桥立方图 K_{3,3} (9 端口) 与 Heawood 6-笼 (21 端口) 的对偶超图:\n"
        "         全部 30 个候选端口恒满足 tilde_omega(0) === tilde_omega(1) === m_Q (净重差恒为 0)，\n"
        "         严格印证任何产生 +1 净重差的单端口立方对偶装置必依赖 Tutte 奇偶桥 ✓"
    )

    print(f"\n全部笔记 20 四大模块（方向 A 渐近谱集中与精确恢复 + 方向 B 无叶高围长难例与对偶障碍）100% PASS！总耗时 {time.perf_counter() - t0:.2f} s")


if __name__ == "__main__":
    main()
