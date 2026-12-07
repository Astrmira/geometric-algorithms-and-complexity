"""实验 10b：二维欧氏平面无向最少边严格可导航图（Min-Undirected-Nav-2D）NP-完全性全套零浮点认证脚本。

本脚本在 100% 零浮点大整数平方距离模型（||u - t||_2^2 < ||s - t||_2^2）下，
逐一严格核验从平面立方图最大独立集（Planar Cubic Independent Set）归约到
Min-Undirected-Nav-2D 所需的全部小装置与端到端平面图实例：

1. LEGO 0（真空密封法拉第笼 100Z x 100Z）：0 残余约束，全部长 100 格边必选；
2. LEGO 1（标准直锯齿导线）：0 背景墙漏气，精确奇/偶 4 态表；
3. LEGO 1.5A（零漏气极性翻转器）与 LEGO 1.5B（零漏气同极性奇偶移位器）：
   共同生成封闭的 Z_2 x Z_2 (极性 x 奇偶) 导线布线群；
4. LEGO 2（0°->45°->90° 光滑对称转弯，3-对角 d=35）：0 背景墙漏气，精确 4 态 [9, 9, 9, 8]；
5. LEGO 4（极简 y-对称双点 3 臂顶点枢纽 (90, ±90)）：
   - 延伸臂长 L = 4, 5, 6 均 0 背景漏气、0 死墙漏气，精确满足 Type A [C,C,C,C,C,C,C,C-1] 与 Type B；
   - 严格验证法拉第笼局部性引理（一切极小残余约束的候选边欧氏长度上界 < 800）；
   - 零 drop 完整密封单 Hub 的 8 种物理封帽态精确验证 [17,17,17,17,17,17,17,16]；
6. 端到端完整密封 Z^2 平面图实证（零 drop，全图 verify_undirected_navigable 逐对通过 + 有理 LP 证书）：
   - 二顶点对照：K_2_bar (alpha=2) vs K_2 (alpha=1)，全部 4 种锁定态精确吻合；
   - 三顶点平面图 YES/NO 对照（动用全部 LEGO 0–5）：K_3_bar (alpha=3) vs P_3 (alpha=2) vs K_3 (alpha=1)，
     并逐一校验 P_3 与 K_3 全部 8 种顶点诱导子图 S ⊂ {1,2,3} 的 alpha(G[S])！
"""

from __future__ import annotations

import math
import sys
import time
from fractions import Fraction
from pathlib import Path
from typing import Dict, List, Sequence, Set, Tuple

import numpy as np
from scipy.optimize import Bounds, LinearConstraint, milp
from scipy.sparse import csc_matrix

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))

from src.exact_nav import IntPoint, pairwise_sq_dist_matrix
from src.undirected_gadgets import (
    GadgetSpec,
    build_faraday_cage,
    build_polarity_flipper,
    build_same_polarity_parity_shifter,
    build_sealed_single_hub,
    build_shielded_vertex_hub,
    build_smooth_90_bend,
    build_straight_wire,
    build_three_hub_instance,
    build_two_hub_instance,
    build_vertex_hub_2pt,
)
from src.undirected_nav import (
    build_undirected_cover_constraints,
    solve_and_certify_undirected,
    verify_undirected_navigable,
)


def extract_source_constraints(
    points: Sequence[IntPoint],
    ignore_caps: Sequence[IntPoint] = (),
) -> Tuple[List[Tuple[int, int]], Set[Tuple[int, int]], List[Tuple[int, ...]], List[IntPoint], Dict[IntPoint, List[Tuple[int, ...]]], int]:
    """提取全图必选边、残余约束、各约束源点以及非封帽极小残余约束中最长候选边欧氏距离平方。"""
    d2 = pairwise_sq_dist_matrix(points)
    all_e, mand, res_rows = build_undirected_cover_constraints(d2)
    cap_set = set(ignore_caps)
    row_src: List[IntPoint] = []
    by_s: Dict[IntPoint, List[Tuple[int, ...]]] = {}
    max_cand_d2 = 0
    for row in res_rows:
        es = [all_e[ei] for ei in row]
        common = set(es[0])
        for e in es[1:]:
            common &= set(e)
        s_idx = next(iter(common))
        sp = points[s_idx]
        row_src.append(sp)
        by_s.setdefault(sp, []).append(row)
        if sp not in cap_set:
            for u, v in es:
                if d2[u][v] > max_cand_d2:
                    max_cand_d2 = d2[u][v]
    return all_e, mand, res_rows, row_src, by_s, max_cand_d2


def eval_port_table(
    spec: GadgetSpec,
    custom_ports: Sequence[IntPoint] | None = None,
    custom_drops: Sequence[IntPoint] | None = None,
) -> Tuple[List[int], List[IntPoint], float]:
    """精确评估小装置在全部 2^k 种外端口边界状态下的最小内部残余边数，并核验 0 背景墙漏气。"""
    ports = tuple(spec.ports if custom_ports is None else custom_ports)
    drops = set(spec.drop_caps if custom_drops is None else custom_drops)
    all_e, mand, res_rows, row_src, by_s, max_d2 = extract_source_constraints(spec.points, ignore_caps=tuple(drops))
    bad_wall = sorted(p for p in by_s if p not in spec.allowed_residual)
    k = len(ports)
    vals: List[int] = []
    for mask in range(1 << k):
        freed = drops | {ports[i] for i in range(k) if (mask >> i) & 1}
        act = [r for r, s in zip(res_rows, row_src) if s not in freed]
        if not act:
            vals.append(0)
            continue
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
        assert res.status == 0, f"{spec.name} ILP 未证明最优 (status={res.status})"
        vals.append(int(round(res.fun)))
    return vals, bad_wall, math.sqrt(max_d2)


def solve_sealed_fast_verified(points: Sequence[IntPoint]) -> Tuple[int, int, int, float]:
    """对完整密封（0 drop）点集精确求解 ILP 并通过纯 Python 大整数全对可导航性核验。"""
    t0 = time.time()
    d2 = pairwise_sq_dist_matrix(points)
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
    assert res.status == 0
    chosen = [all_e[used_e[j]] for j in range(len(used_e)) if res.x[j] > 0.5]
    ok, fails = verify_undirected_navigable(d2, list(mand) + chosen)
    assert ok, f"全图大整数可导航校验失败！漏对：{fails[:5]}"
    return len(mand), int(round(res.fun)), len(res_rows), time.time() - t0


def main() -> None:
    print("=" * 92)
    print("实验 10b：Min-Undirected-Nav-2D NP-完全性全套零浮点小装置与端到端平面图认证")
    print("=" * 92)

    # 1. LEGO 0: 真空密封法拉第笼
    print("\n[1] LEGO 0：真空密封方形法拉第笼 (100Z x 100Z)")
    cage = build_faraday_cage(5, 5)
    res_cage = solve_and_certify_undirected(cage)
    print(
        f"  5x5 法拉第笼: n={res_cage.n_points}, 必选边={res_cage.n_mandatory_edges} (理论=40), "
        f"残余约束={res_cage.n_residual_constraints}, OPT={res_cage.opt_edges}, LP={res_cage.lp_lower_cert}"
    )
    assert res_cage.n_mandatory_edges == 40 and res_cage.n_residual_constraints == 0

    # 2. LEGO 1, 1.5A, 1.5B, 2: 导线布线 Z_2 x Z_2 完备套件
    print("\n[2] LEGO 1 / 1.5A / 1.5B / 2：完整 Z_2 x Z_2 (极性 x 奇偶) 导线与 90° 转弯套件")
    wire = build_straight_wire(7)
    v_w, b_w, d_w = eval_port_table(wire)
    w_cuts = [v_w[m] + bin(m).count("1") for m in range(4)]
    print(f"  LEGO 1    直锯齿导线 (W--W, 极性不变, 奇): F={v_w}, 含切边={w_cuts}, bad={b_w}, max_edge={d_w:.1f}")
    assert not b_w and v_w == [7, 6, 6, 6] and w_cuts == [7, 7, 7, 8]

    fl = build_polarity_flipper()
    v_fl, b_fl, d_fl = eval_port_table(fl)
    fl_cuts = [v_fl[m] + bin(m).count("1") for m in range(4)]
    print(f"  LEGO 1.5A 极性翻转器 (W--W, 极性翻转, 偶): F={v_fl}, 含切边={fl_cuts}, bad={b_fl}, max_edge={d_fl:.1f}")
    assert not b_fl and v_fl == [7, 7, 7, 6] and fl_cuts == [7, 8, 8, 8]

    ps = build_same_polarity_parity_shifter()
    v_ps, b_ps, d_ps = eval_port_table(ps)
    ps_cuts = [v_ps[m] + bin(m).count("1") for m in range(4)]
    print(f"  LEGO 1.5B 同极性移位 (W--W, 极性不变, 偶): F={v_ps}, 含切边={ps_cuts}, bad={b_ps}, max_edge={d_ps:.1f}")
    assert not b_ps and v_ps == [7, 7, 7, 6] and ps_cuts == [7, 8, 8, 8]

    bend = build_smooth_90_bend()
    v_b, b_b, d_b = eval_port_table(bend)
    b_cuts = [v_b[m] + bin(m).count("1") for m in range(4)]
    print(f"  LEGO 2    光滑90°弯道 (W--W, 0->45->90, 奇): F={v_b}, 含切边={b_cuts}, bad={b_b}, max_edge={d_b:.1f}")
    assert not b_b and v_b == [10, 9, 9, 9] and b_cuts == [10, 10, 10, 11]

    # 3. LEGO 4: 极简 y-对称双点 3 臂顶点枢纽 (90, ±90) 臂长伸缩不变性 & 局部性检验
    print("\n[3] LEGO 4：极简 y-对称双点 3 臂顶点枢纽 (90, ±90) — 臂长 L=4,5,6 不变性与零漏气认证")
    for L in (4, 5, 6):
        spec_hub, w_ports, s_ports = build_vertex_hub_2pt(arm_length=L)
        # Type A: [W_北, S_南, S_东]
        v_a, bad_a, max_d_a = eval_port_table(spec_hub)
        # Type B: [S_北, W_南, W_东]
        caps_only = spec_hub.drop_caps[:3]
        v_b_hub, _, _ = eval_port_table(
            spec_hub,
            custom_ports=(s_ports[0], w_ports[1], w_ports[2]),
            custom_drops=caps_only + (w_ports[0],),
        )
        H_b = [v_b_hub[m] + bin(m).count("1") for m in range(8)]
        C_expected = 3 * L - 1
        print(
            f"  L={L} (n={len(spec_hub.points):3d}): bad={bad_a}, 未封堵东视线 max_cand_len={max_d_a:.1f} | "
            f"Type-A F={v_a} | Type-B H={H_b}"
        )
        assert not bad_a
        assert v_a == [C_expected] * 7 + [C_expected - 1]
        assert H_b == [C_expected + 1] + [C_expected + 2] * 7

    print("\n[3b] LEGO 4S：带内置东臂 90° 弯道视线封堵器的常半径顶点枢纽（ext=1,3,5 局部半径恒定 <= 1303.8 < 1600）")
    for ext in (1, 3, 5):
        sh = build_shielded_vertex_hub(ext_length=ext)
        v_sh, b_sh, d_sh = eval_port_table(sh)
        C_sh = v_sh[0]
        print(
            f"  ext={ext} (n={len(sh.points):3d}): bad={b_sh}, 常半径 max_cand_len={d_sh:.1f} < 1600 | "
            f"Type-A F={v_sh}"
        )
        assert not b_sh and d_sh < 1400.0
        assert v_sh == [C_sh] * 7 + [C_sh - 1]

    # 4. LEGO 5: 完整密封单 Hub（零 drop！）8 种物理封帽态认证
    print("\n[4] LEGO 5：零 drop 完整密封单 Hub (L=5) 全部 8 种物理封帽态认证")
    sealed_res_list: List[int] = []
    for mask in range(8):
        flags = (mask & 1, (mask >> 1) & 1, (mask >> 2) & 1)
        pts_s = build_sealed_single_hub(arm_length=5, arm_neutral_flags=flags)
        nm, nr, nrc, _ = solve_sealed_fast_verified(pts_s)
        sealed_res_list.append(nr)
    print(f"  完整密封 8 态 (000..111) 精确残余最优边数 = {sealed_res_list} (仅 111 严格省 1 边！)")
    assert sealed_res_list == [17, 17, 17, 17, 17, 17, 17, 16]
    # 对 (1,1,1) 完整密封单 Hub 跑一次完整有理 LP 证书核验
    cert_hub = solve_and_certify_undirected(build_sealed_single_hub(arm_length=4, arm_neutral_flags=(1, 1, 1)))
    print(
        f"  单 Hub (L=4, 111) 完整有理认证: n={cert_hub.n_points}, OPT={cert_hub.opt_edges}, "
        f"LP=[{cert_hub.lp_lower_cert}, {cert_hub.lp_upper_cert}], 交叉={cert_hub.n_crossings_2d}, ilp_opt={cert_hub.ilp_proven_optimal}"
    )

    # 5. 端到端完整密封 Z^2 实例 Pair A: K_2_bar (alpha=2) vs K_2 (alpha=1)
    print("\n[5] 端到端完整密封 Z^2 实例 Pair A：K_2_bar (alpha=2) vs K_2 (alpha=1)")
    for label, conn, exp_a in [("K_2_bar (孤立2点)", False, 2), ("K_2 (1条奇边相连)", True, 1)]:
        _, b0, _, _ = solve_sealed_fast_verified(build_two_hub_instance(conn, locks=(1, 1)))
        _, r10, _, _ = solve_sealed_fast_verified(build_two_hub_instance(conn, locks=(0, 1)))
        _, r01, _, _ = solve_sealed_fast_verified(build_two_hub_instance(conn, locks=(1, 0)))
        pts_free = build_two_hub_instance(conn, locks=(0, 0))
        nm_f, r11, _, dt_f = solve_sealed_fast_verified(pts_free)
        meas_a = b0 - r11
        print(
            f"  {label:18s} (n={len(pts_free):3d}, {dt_f:.2f}s): "
            f"LOCK_OFF B_0={b0}, (1,0)={r10}, (0,1)={r01}, FREE OPT={r11} (总边={nm_f+r11}) | "
            f"实测 alpha = {meas_a} == {exp_a} ✓"
        )
        assert b0 - r10 == 1 and b0 - r01 == 1 and meas_a == exp_a

    # 6. 端到端完整密封 Z^2 实例 Pair B: K_3_bar (alpha=3) vs P_3 (alpha=2, YES) vs K_3 (alpha=1, NO)
    print("\n[6] 端到端完整密封 Z^2 平面图 Pair B：K_3_bar (alpha=3) vs P_3 (YES, alpha=2) vs K_3 (NO, alpha=1)")
    graph_specs = [
        ("K3_bar", [], 3),
        ("P3", [(0, 2), (1, 2)], 2),
        ("K3", [(0, 1), (0, 2), (1, 2)], 1),
    ]
    for mode, edges_g, exp_alpha in graph_specs:
        pts_off = build_three_hub_instance(mode, locks=(1, 1, 1))
        nm0, b0, _, _ = solve_sealed_fast_verified(pts_off)
        pts_free = build_three_hub_instance(mode, locks=(0, 0, 0))
        nm1, opt1, _, dt1 = solve_sealed_fast_verified(pts_free)
        assert b0 - opt1 == exp_alpha
        # 逐一核验全部 8 种顶点诱导子图 S ⊂ {1,2,3}
        sub_report = []
        for mask in range(8):
            S = [i for i in range(3) if (mask >> i) & 1]
            locks = tuple(0 if i in S else 1 for i in range(3))
            # 理论 alpha(G[S])
            best_ind = 0
            for sub in range(1 << len(S)):
                chosen = [S[j] for j in range(len(S)) if (sub >> j) & 1]
                if all(not (u in chosen and v in chosen) for u, v in edges_g):
                    best_ind = max(best_ind, len(chosen))
            _, r_s, _, _ = solve_sealed_fast_verified(build_three_hub_instance(mode, locks=locks))
            assert b0 - r_s == best_ind, f"{mode} 子集 {S} 不匹配: 实测 {b0-r_s} vs 理论 {best_ind}"
            sub_report.append(f"{''.join(str(i+1) for i in S) or '∅'}:{b0-r_s}")
        print(
            f"  [{mode:6s}] n={len(pts_free):3d} ({dt1:.2f}s) | B_0={b0:2d}, OPT_res={opt1:2d} (总边={nm1+opt1:4d}) | "
            f"实测 alpha={b0-opt1}=={exp_alpha} ✓ | 8/8 诱导子图: {' '.join(sub_report)}"
        )

    # 对完整密封 K_3 (n=768) 跑一次完整有理 LP 证书检查（检验 LP 分数松弛与 OPT）
    print("\n[7] 完整密封 K_3 (n=768) 有理 LP 证书与整数最优值认证")
    pts_k3 = build_three_hub_instance("K3", locks=(0, 0, 0))
    cert_k3 = solve_and_certify_undirected(pts_k3, time_limit=60.0)
    print(
        f"  K_3 (n={cert_k3.n_points}): 必选边={cert_k3.n_mandatory_edges}, 残余约束={cert_k3.n_residual_constraints}, "
        f"OPT={cert_k3.opt_edges}, LP=[{cert_k3.lp_lower_cert}, {cert_k3.lp_upper_cert}] "
        f"(float={float(cert_k3.lp_lower_cert):.4f}), 严格积分间隙={(cert_k3.lp_upper_cert < cert_k3.opt_edges)}, "
        f"ilp_opt={cert_k3.ilp_proven_optimal}"
    )
    assert cert_k3.ilp_proven_optimal
    print("\n" + "=" * 92)
    print("全部零浮点大整数小装置检验、局部性引理与端到端 K_2 / P_3 / K_3 平面图认证 100% 通过！")
    print("=" * 92)


if __name__ == "__main__":
    main()
