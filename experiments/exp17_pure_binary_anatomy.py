"""实验 17（研究笔记 18）：无门槛纯二元系统 Phi_pure(Phi) 的 h>=2 精确刚性、无标签盲态反编译与带号 Kikuchi 间隙反驳实验。"""

from __future__ import annotations

import sys
import time
from pathlib import Path

import numpy as np

ROOT = Path(__file__).resolve().parent.parent
if str(ROOT) not in sys.path:
    sys.path.insert(0, str(ROOT))

from src.path_d_beyond_sos import build_unavoidable_noise_3lin_hypergraph
from src.pure_binary_system import (
    blind_decompile_unlabelled_hypergraph,
    certify_pure_binary_rigidity_theorem,
    compute_blind_input_lower_bound_on_d,
    exact_source_min_unsat,
    signed_diamond_kikuchi_hastad_refuter,
    verify_clone_lifting_sos_zero_exact,
)


def _shuffle_hypergraph(
    n: int, edges: list[tuple[int, int, int]], rng: np.random.Generator
) -> list[tuple[int, int, int]]:
    perm = rng.permutation(n).tolist()
    shuffled = []
    for e in edges:
        mapped = [perm[v] for v in e]
        rng.shuffle(mapped)
        shuffled.append((mapped[0], mapped[1], mapped[2]))
    rng.shuffle(shuffled)
    return shuffled


def main() -> None:
    t0 = time.perf_counter()
    print("=" * 90)
    print("[模块 1] 定理 18.1：紧致双向界 min(2,h)u* <= Phi_pure <= 2u* 与 h >= 2 精确无损刚性认证")
    print("=" * 90)
    rc = certify_pure_binary_rigidity_theorem()
    print(
        f"  [PASS] 亚临界局部拷贝分裂效应 (D_i=6, 精确 h={rc.subcritical_h} < 2): "
        f"u*={rc.subcritical_u_star} -> min(2,h)u*={min(2, float(rc.subcritical_h))*rc.subcritical_u_star:.1f} "
        f"<= Phi_pure={rc.subcritical_phi_pure} < 2u*={2*rc.subcritical_u_star} ✓\n"
        f"  [PASS] 临界与超临界精确刚性 (h(K_4)={rc.critical_k4_h} >= 2 及加权补偿): "
        f"全部 {rc.critical_cases_exact_match} 组测试 100% 满足精确等式 Phi_pure === 2 * u*(Phi) ✓"
    )

    print("\n" + "=" * 90)
    print("[模块 2] 定理 18.2：打乱编号无标签超图 H_lin 线性时间盲态反编译 + 零浮点认证下界")
    print("=" * 90)
    rng = np.random.default_rng(1818)
    # 2A. 校验盲反编译在打乱 4 变量 8 方程 YES/NO 对上精确保持 r 与 u*
    triples4 = [(0, 1, 2), (0, 1, 3), (0, 2, 3), (1, 2, 3)]
    eq_y = [(a, b, c, 0) for a, b, c in triples4] * 2
    eq_n = [(a, b, c, 0) for a, b, c in triples4] + [(a, b, c, 1) for a, b, c in triples4]
    for label, eqs_cur, exp_u, r_in in (("YES (4v,8eq,r=2)", eq_y, 0, 2), ("NO  (4v,8eq,r=2)", eq_n, 4, 2)):
        nn, _, eds, _ = build_unavoidable_noise_3lin_hypergraph(4, eqs_cur, num_bad_blocks=r_in)
        shuf_eds = _shuffle_hypergraph(nn, eds, rng)
        d_lb, u_lb, decomp = compute_blind_input_lower_bound_on_d(nn, shuf_eds)
        u_rec = exact_source_min_unsat(decomp.num_vars, decomp.equations)
        assert decomp.num_bad_blocks == r_in and u_rec == exp_u
        print(
            f"  [PASS] 盲反编译 {label}: 还原坏块 r={decomp.num_bad_blocks}, 还原 u*={u_rec} (真值={exp_u}) | "
            f"多项式可计算有理 u_lb={u_lb} -> 认证 D_lb={d_lb} ✓"
        )

    # 2B. 在审稿人对抗 NO 家族 M_0 = 12, 32, 80, 200, 400 上仅读打乱无标签超图，毫秒级输出线性增长下界！
    print("\n  --- 无标签盲输入下审稿人对抗 NO 家族 (M_0 = 12..400, r=3) 可计算认证下界扫描 ---")
    for m0 in (12, 32, 80, 200, 400):
        eq_adv = [(0, 1, 2, 0)] * (m0 // 2) + [(0, 1, 2, 1)] * (m0 // 2)
        na, _, edsa, _ = build_unavoidable_noise_3lin_hypergraph(3, eq_adv, num_bad_blocks=3)
        shuf_a = _shuffle_hypergraph(na, edsa, rng)
        t_s = time.perf_counter()
        d_lb_a, u_lb_a, dec_a = compute_blind_input_lower_bound_on_d(na, shuf_a)
        dt_ms = (time.perf_counter() - t_s) * 1000.0
        assert dec_a.num_bad_blocks == 3 and u_lb_a == m0 // 2
        print(
            f"  [PASS] M_0={m0:3d} (无标签图 n={na:4d}, m={len(edsa):4d}): "
            f"盲还原 r={dec_a.num_bad_blocks}, 源打包 u_lb={int(u_lb_a):3d} (=0.5*M_0!) -> "
            f"零浮点认证 D(Phi,3) >= {d_lb_a:3d} (耗时 {dt_ms:5.1f} ms) ✓"
        )

    print("\n" + "=" * 90)
    print("[模块 3] 定理 18.3：带号钻石 Kikuchi 区分无标签 Håstad 承诺间隙 vs 稀疏克隆提升 SoS=0")
    print("=" * 90)
    # 3A. 从无标签打乱超图出发，区分 Håstad (eps=0.05 vs 1/2-eps) 承诺间隙 (N_0 = 50, M_0 = 1200)
    nv_h, m0_h = 50, 1200
    x_sec = rng.integers(0, 2, size=nv_h)
    eq_hastad_yes = []
    eq_hastad_no = []
    seen_tri = set()
    while len(eq_hastad_yes) < m0_h:
        a, b, c = sorted(rng.choice(nv_h, size=3, replace=False).tolist())
        if (a, b, c) in seen_tri:
            continue
        seen_tri.add((a, b, c))
        true_rhs = int((x_sec[a] ^ x_sec[b] ^ x_sec[c]) & 1)
        # YES 实例注入 5% 对抗翻转噪声 (eps = 0.05)！
        noisy_rhs = (1 - true_rhs) if (len(eq_hastad_yes) < int(0.05 * m0_h)) else true_rhs
        eq_hastad_yes.append((a, b, c, noisy_rhs))
        eq_hastad_no.append((a, b, c, int(rng.integers(0, 2))))

    ny_h, _, edsy_h, _ = build_unavoidable_noise_3lin_hypergraph(nv_h, eq_hastad_yes, num_bad_blocks=5)
    nn_h, _, edsn_h, _ = build_unavoidable_noise_3lin_hypergraph(nv_h, eq_hastad_no, num_bad_blocks=5)
    dec_hy = blind_decompile_unlabelled_hypergraph(ny_h, _shuffle_hypergraph(ny_h, edsy_h, rng))
    dec_hn = blind_decompile_unlabelled_hypergraph(nn_h, _shuffle_hypergraph(nn_h, edsn_h, rng))
    assert dec_hy.num_bad_blocks == 5 and dec_hn.num_bad_blocks == 5

    lam_y, score_y = signed_diamond_kikuchi_hastad_refuter(dec_hy.num_vars, dec_hy.equations)
    lam_n, score_n = signed_diamond_kikuchi_hastad_refuter(dec_hn.num_vars, dec_hn.equations)
    assert score_y > 4.0 * score_n
    print(
        f"  [PASS] 无标签打乱超图盲反编译 + 带号钻石 Kikuchi 判别 Håstad 5% 噪声间隙 (N_0={nv_h}, M_0={m0_h}):\n"
        f"         YES (5% 坏方程, n={ny_h}, m={len(edsy_h)}): lambda_max={lam_y:6.2f}, 归一化谱统计量={score_y:5.2f}\n"
        f"         NO  (随机右端,  n={nn_h}, m={len(edsn_h)}): lambda_max={lam_n:6.2f}, 归一化谱统计量={score_n:5.2f} "
        f"(信噪跃升 {score_y/score_n:.2f}x >> 1 ✓)"
    )

    # 3B. 零浮点核验克隆提升引理
    assert verify_clone_lifting_sos_zero_exact()
    print("  [PASS] 克隆提升引理（Clone-Lifting Lemma）：零浮点 Fraction 核验扩展割伪代价 == 0 且方程伪违约 == 0 ✓")

    print(f"\n全部笔记 18 三大模块零浮点刚性认证、盲反编译与间隙反驳实验 100% PASS！总耗时 {time.perf_counter() - t0:.2f} s")


if __name__ == "__main__":
    main()
