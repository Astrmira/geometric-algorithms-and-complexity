"""实验 06（全局非局部重炮首战）：用全局奇圈 + F_2/F_3 奇偶近偶覆盖割，正面轰炸 exp04 全部熄火 Boss！

三大阵地（全部 100% 精确大整数坐标 + 52 比特纯整数定点数弱对偶严格认证）：
- 阵地一（复仇战 k=2）：exp04 考场 2 全部围长 >= 5 正则图（含 v=30, 36, 48），对标 Hoffman 谱界与局部几何割；
- 阵地二（主战场 k=3, 4）：exp04 考场 3 全部熄火的 Berge 围长 >= 4 低度 3/4-一致超图，消融对比 F2 vs F3；
- 阵地三（超大规模与欠定边界）：拉高至 v = 48, 54, 60，探明 F_2/F_3 全局割的下一道深壁（m < v 欠定相变！）。

运行方式：
    uv run python -u experiments/exp06_nonlocal_weapons.py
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
    generate_high_girth_low_deg_hypergraph,
)
from src.exact_nav import build_local_cover, pairwise_sq_dist_matrix
from src.lp_cert import solve_and_certify_local
from src.nonlocal_cuts import (
    compute_graph_hoffman_lower_bound,
    solve_with_nonlocal_cuts,
)


def fmt_v(val: Fraction) -> str:
    if val.denominator <= 200:
        return f"{val.numerator}/{val.denominator}({float(val):.3f})"
    return f"{float(val):.4f}"


def eval_nonlocal_case(
    label: str,
    v: int,
    edges: list[tuple[int, ...]],
    k: int,
    strategy: str = "ODD+F2+F3",
    max_rounds: int = 12,
    show_ablation: bool = False,
    prev_local_note: str = "",
) -> None:
    """在单个高围长低度欧氏超图实例上评估全局非局部重炮并做严格断言校验。"""
    if not edges:
        print(f"{label:<26} -> 未生成有效超边")
        return

    emb = build_barycentric_low_dim_embedding(v, edges)
    assert emb.is_exact_vc_reduction
    d2 = pairwise_sq_dist_matrix(emb.points)
    inst = build_local_cover(d2, emb.source_id)

    sa1 = solve_and_certify_local(d2, inst)
    opt = sa1.ilp_opt

    res = solve_with_nonlocal_cuts(
        inst,
        strategy=strategy,
        max_rounds=max_rounds,
        max_cuts_per_round=35,
    )
    assert res.cert_lower_bound <= Fraction(opt), (
        f"非局部割证书 {res.cert_lower_bound} 不可能超过 OPT={opt}！"
    )

    gap_sa1 = opt / float(sa1.lp_lower_cert)
    gap_nl = opt / float(res.cert_lower_bound)
    gain_pct = (
        (float(res.cert_lower_bound) - float(sa1.lp_lower_cert)) / (opt - float(sa1.lp_lower_cert)) * 100.0
        if opt > float(sa1.lp_lower_cert) + 1e-6
        else 100.0
    )

    extra_spec = ""
    if k == 2:
        hoff = compute_graph_hoffman_lower_bound(v, [(e[0], e[1]) for e in edges])
        extra_spec = f" | Hoffman谱={hoff:.2f}"

    print(
        f"{label:<25} m={len(edges):>2} | OPT={opt:>2} | SA1={float(sa1.lp_lower_cert):>5.2f}(隙{gap_sa1:.3f})"
        f"{extra_spec} | 非局部={fmt_v(res.cert_lower_bound):<13}"
        f"(隙{gap_nl:.3f}, 填隙{gain_pct:>5.1f}%, 轮{res.rounds_run:>2}, "
        f"ODD={res.cuts_odd_cycle}/F2={res.cuts_f2_parity}/F3={res.cuts_f3_parity}, 最长链={res.max_cut_len})"
        f"{prev_local_note}"
    )

    if show_ablation:
        subs = ("ODD", "F2", "F3") if k == 2 else ("F2", "F3")
        for s in subs:
            sr = solve_with_nonlocal_cuts(inst, strategy=s, max_rounds=max_rounds, max_cuts_per_round=35)
            assert sr.cert_lower_bound <= Fraction(opt)
            sgain = (
                (float(sr.cert_lower_bound) - float(sa1.lp_lower_cert)) / (opt - float(sa1.lp_lower_cert)) * 100.0
                if opt > float(sa1.lp_lower_cert) + 1e-6
                else 100.0
            )
            print(
                f"   └─ 消融 [{s:<3}]：证书={fmt_v(sr.cert_lower_bound):<13} "
                f"(隙{opt/float(sr.cert_lower_bound):.3f}, 填隙{sgain:>5.1f}%, "
                f"轮{sr.rounds_run:>2}, 割={sr.cuts_odd_cycle + sr.cuts_f2_parity + sr.cuts_f3_parity:>3}, "
                f"最长链={sr.max_cut_len}, 样本链长={sr.sample_cut_lengths[:4]})"
            )


def main() -> None:
    print("=" * 134)
    print("【阵地一】复仇战（k=2）：正面轰炸 exp04 考场 2 全部熄火的围长 >= 5 正则图 Boss（+ 加码 v=48！）")
    print("=" * 134)
    for v, deg, seed, ablate, note in (
        (24, 3, 502, False, " [原局部=12.0]"),
        (30, 3, 503, True, " [原局部=15.0/0%]"),
        (36, 3, 504, True, " [原局部=18.0/0%]"),
        (24, 4, 511, False, " [原局部=12.0/0%]"),
        (30, 4, 512, True, " [原局部=15.0/0%]"),
        (48, 3, 505, False, " [加码新Boss]"),
    ):
        edges = generate_high_girth_low_deg_hypergraph(v, k=2, target_deg=deg, min_berge_girth=5, seed=seed)
        eval_nonlocal_case(
            f"g>=5 {deg}-正则图(v={v})",
            v,
            edges,
            k=2,
            strategy="ODD+F2+F3",
            max_rounds=12,
            show_ablation=ablate,
            prev_local_note=note,
        )

    print("\n" + "=" * 134)
    print("【阵地二】终极主战场（k=3, 4）：正面轰炸 exp04 考场 3 全部熄火的 Berge 围长 >= 4 低度超图 Boss！")
    print("=" * 134)
    print("- 子阵地 2A：Berge 围长 >= 4 极低度 3-一致超图（全部原样复现 exp04 熄火实例）：")
    for v, deg, seed, ablate, note in (
        (30, 4, 611, True, " [原局部=9.83/2.8%]"),
        (33, 3, 603, True, " [原局部=10.86/0%]"),
        (36, 4, 612, True, " [原局部=12.0/0%]"),
        (42, 4, 613, True, " [原局部=14.0/0%]"),
    ):
        edges = generate_high_girth_low_deg_hypergraph(v, k=3, target_deg=deg, min_berge_girth=4, seed=seed)
        eval_nonlocal_case(
            f"g>=4 3-超图(v={v},d={deg})",
            v,
            edges,
            k=3,
            strategy="F2+F3",
            max_rounds=12,
            show_ablation=ablate,
            prev_local_note=note,
        )

    print("\n- 子阵地 2B：Berge 围长 >= 3/4 极低度 4-一致超图（全部原样复现 exp04 熄火实例）：")
    for v, deg, girth, seed, ablate, note in (
        (32, 3, 4, 701, True, " [原局部=7.25/0%, 欠定m<v]"),
        (32, 4, 3, 712, True, " [原局部=7.94/0%, m≈v]"),
        (36, 5, 3, 713, True, " [原局部=9.00/0%, 过定m>v]"),
    ):
        edges = generate_high_girth_low_deg_hypergraph(v, k=4, target_deg=deg, min_berge_girth=girth, seed=seed)
        eval_nonlocal_case(
            f"g>={girth} 4-超图(v={v},d={deg})",
            v,
            edges,
            k=4,
            strategy="F2+F3",
            max_rounds=12,
            show_ablation=ablate,
            prev_local_note=note,
        )

    print("\n" + "=" * 134)
    print("【阵地三】超大规模拉扯与相变探测：v = 48, 54, 60 高围长 3-与 4-一致超图（过定 m>v vs 欠定 m<v）")
    print("=" * 134)
    for k, v, deg, girth, seed in (
        (3, 48, 4, 4, 801),
        (3, 54, 4, 4, 802),
        (3, 48, 5, 4, 803),
        (4, 48, 5, 3, 811),
        (4, 52, 6, 3, 812),
    ):
        edges = generate_high_girth_low_deg_hypergraph(v, k=k, target_deg=deg, min_berge_girth=girth, seed=seed)
        eval_nonlocal_case(
            f"大g>={girth} {k}-超图(v={v},d={deg})",
            v,
            edges,
            k=k,
            strategy="F2+F3",
            max_rounds=10,
            show_ablation=False,
        )

    print("\n全局非局部重炮三大阵地轰炸测试圆满完成！")


if __name__ == "__main__":
    main()
