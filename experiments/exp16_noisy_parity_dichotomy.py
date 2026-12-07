"""实验 16（研究笔记 17）：有限构型与奇割核验、Pasch 统计量及谱恢复实验。"""

from __future__ import annotations

import sys
import time
from fractions import Fraction
from itertools import combinations
from pathlib import Path

import numpy as np

ROOT = Path(__file__).resolve().parent.parent
if str(ROOT) not in sys.path:
    sys.path.insert(0, str(ROOT))

from src.noisy_parity_dichotomy import (
    certify_bounded_magic_and_syzygy_dichotomy,
    certify_spectator_gauge_and_mup_spike_exact,
    pasch_detection,
    run_zero_prior_diamond_kikuchi_blind_recovery,
    sample_planted_2wise_mu_p_hypergraph,
)


def _sample_random_simple(n: int, m: int, seed: int) -> list[tuple[int, int, int]]:
    rng = np.random.default_rng(seed)
    seen: set[tuple[int, int, int]] = set()
    out: list[tuple[int, int, int]] = []
    while len(out) < m:
        u, v, w = int(rng.integers(0, n)), int(rng.integers(0, n)), int(rng.integers(0, n))
        if u == v or u == w or v == w:
            continue
        t = tuple(sorted((u, v, w)))
        if t not in seen:
            seen.add(t)  # type: ignore[arg-type]
            out.append(t)  # type: ignore[arg-type]
    return out


def main() -> None:
    t0 = time.perf_counter()
    print("=" * 88)
    print("[模块 1] 定理 17.1 & 17.3(1)：旁观自旋规范相似恒等式、mu_p 秩-1 三阶尖峰与 Low-Degree 零浮点认证")
    print("=" * 88)
    sc = certify_spectator_gauge_and_mup_spike_exact()
    assert sc.gauge_identity_exact and sc.mup_rank1_spike_identity_exact
    print(
        f"  [通过] 旁观自旋规范恒等式 D_sigma B_NB(sigma) D_sigma^-1 == EdgeSigned ({sc.gauge_num_arcs} 弧) 零误差成立 ✓\n"
        f"  [通过] mu_p 三阶自旋矩 1-6d+12d^2 >= 1/4 及 L(e|sigma)-1 == ((1-p)/p)^(3/2) hat_sigma^3 零浮点成立 ✓\n"
        f"  [通过] n=6 全 |F|<=4 子超图正交投影：{sc.ld_deg1_vanish_count} 个含度-1 子超图恒 == 0；\n"
        f"         {sc.ld_t3_v4_count} 个 (t=3,v=4) == {sc.ld_t3_v4_exact_val}；"
        f"{sc.ld_t4_2reg_count} 个 2-正则 4-边偶超图 == {sc.ld_t4_2reg_exact_val} ✓"
    )

    # 全三元边图和空图上，30 个 Pasch 乘积可直接用闭式核对。
    q = Fraction(1, 4)
    for edges, expected in [(list(combinations(range(6), 3)), 30 * (1-q)**4), ([], 30 * q**4)]:
        score, _ = pasch_detection(6, edges, q)
        assert score == expected
    print("  [通过] 已知基准概率的 Pasch 统计量在六点全图和空图上均与闭式相符。")

    print("\n" + "=" * 88)
    print("[模块 2] 定理 17.2：局部奇割穷举、混合实例抽样与启发式加割 LP")
    print("=" * 88)
    dc = certify_bounded_magic_and_syzygy_dichotomy()
    assert dc.explicit_fractional_ceiling_verified
    print(
        f"  [通过] 定理 16.2 Möbius 测度在 3 条不交 3-边 (n=9) 上的精确魔术度 ||c||_1 = {dc.mobius_3disj_l1_norm} = 7^3 ✓\n"
        f"  [通过] 短环数值对照 (n=153, m=139): 裸XOR-LP ({dc.small_yes_base_lp:.2f} / {dc.small_no_base_lp:.2f}) "
        f"-> Stab-Syzygy-LP ({dc.small_yes_syzygy_lp:.2f} / {dc.small_no_syzygy_lp:.2f}, 真值 2 / 12) ✓\n"
        f"  [数值] 21 个原变量、28 个方程及两个坏块，加割后目标 {dc.high_girth_yes_syzygy_lp:.2f} / {dc.high_girth_no_syzygy_lp:.2f}\n"
        f"  [穷举] 单坏块 {dc.block_odd_sets} 个奇行集，旧点违反 {dc.old_block_violations} 个，修补点违反 {dc.repaired_block_violations} 个。\n"
        f"  [抽样] 含两个坏块的混合实例通过全部单行割、局部凸包及 {dc.mixed_sampled_odd_sets} 个抽样奇行集。"
    )

    print("\n" + "=" * 88)
    print("[模块 3] 固定边数模型中钻石谱算法的有限样本恢复结果")
    print("=" * 88)
    n = 140
    # 记录线性密度下一个指定种子的恢复结果
    eds_lin_pl, c_lin, eps_lin = sample_planted_2wise_mu_p_hypergraph(n, 4 * n, 0.55, seed=1730)
    eds_lin_rd = _sample_random_simple(n, 4 * n, seed=1731)
    r_lin_pl, sh_lin_pl, c_lin_rec = run_zero_prior_diamond_kikuchi_blind_recovery(n, eds_lin_pl)
    r_lin_rd, _, _ = run_zero_prior_diamond_kikuchi_blind_recovery(n, eds_lin_rd)
    acc_lin = sum(1 for a, b in zip(c_lin_rec, c_lin) if a == b) / n
    print(
        f"  [线性密度 m=4n={4*n:5d}, p=0.55, 实测缺陷={float(eps_lin)*100:5.2f}%] "
        f"2-阴影谱比={sh_lin_pl:.2f} | H_diam谱比: 种植图={r_lin_pl:.2f}，随机图={r_lin_rd:.2f} | "
        f"逐点正确率={acc_lin*100:5.1f}%"
    )

    # 在四组指定参数上直接比较返回的覆盖与真实标签。
    for p_val, mult in ((0.52, 2.5), (0.58, 3.5), (0.65, 6.0), (0.75, 18.0)):
        n_cur = 150 if p_val == 0.75 else n
        m_cur = int(round(mult * (n_cur ** 1.5)))
        eds_pl, c_true, eps_r = sample_planted_2wise_mu_p_hypergraph(n_cur, m_cur, p_val, seed=1750 + int(p_val * 100))
        eds_rd = _sample_random_simple(n_cur, m_cur, seed=1850 + int(p_val * 100))
        r_pl, sh_pl, c_rec = run_zero_prior_diamond_kikuchi_blind_recovery(n_cur, eds_pl)
        r_rd, _, c_rd = run_zero_prior_diamond_kikuchi_blind_recovery(n_cur, eds_rd)
        hits = sum(a == b for a, b in zip(c_rec, c_true))
        print(
            f"  [样本 | p={p_val:.2f}, 缺陷={float(eps_r)*100:5.2f}%, m={m_cur:5d}] "
            f"2-阴影={sh_pl:.2f} | H_diam谱比: 种植图={r_pl:5.2f}，随机图={r_rd:.2f} | "
            f"真实覆盖大小={sum(c_true)}，返回覆盖大小={sum(c_rec)}（随机图 {sum(c_rd)}），逐点正确 {hits}/{n_cur}，整图恢复={'成功' if hits == n_cur else '失败'}"
        )

    print(f"\n笔记 17 有理核验、数值 LP 与固定种子恢复实验已完成。总耗时 {time.perf_counter() - t0:.2f} s")


if __name__ == "__main__":
    main()
