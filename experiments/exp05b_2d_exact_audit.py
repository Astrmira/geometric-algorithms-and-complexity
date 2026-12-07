"""实验 05b（专项精查）：全方位冲击二维欧氏平面 R^2 的 9/7 (1.2857) 整数间隙壁垒！

测试 4 类极具针对性的 2D 非单圆纯整数构型：
1. 双同心圆周（等角/交错角/任意相对转角 + 全范围半径比 r2/r1）；
2. 对数螺旋构型（r_j = r_0 * alpha^j, theta_j = j * dtheta，专攻非对称有向覆盖！）；
3. 任意不等距单圆周优化（验证单圆周上是否真的被 9/7 严格锁死！）；
4. 顺带检验模块三中低维压缩后的 K_6^(3)(d=8) 与 K_8^(4)(d=12) 的精确 SA_2 / SDP_1 间隙。

运行方式：
    uv run python -u experiments/exp05b_2d_exact_audit.py
"""

from __future__ import annotations

from fractions import Fraction
import math
import random
import sys
from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parent.parent
if str(ROOT_DIR) not in sys.path:
    sys.path.insert(0, str(ROOT_DIR))

from src.constructions import (
    build_minimal_hypergraph_vc_instance,
    complete_k_uniform_hypergraph,
)
from src.exact_nav import IntPoint, build_local_cover, pairwise_sq_dist_matrix
from src.low_dim_search import compress_points_pca_int
from src.lp_cert import solve_and_certify_local
from src.relaxations import solve_and_certify_sa2, solve_and_certify_sdp1


def eval_2d_fast(pts: list[IntPoint]) -> tuple[float, int, Fraction]:
    d2 = pairwise_sq_dist_matrix(pts)
    inst = build_local_cover(d2, 0)
    sa1 = solve_and_certify_local(d2, inst)
    return sa1.ilp_opt / float(sa1.lp_lower_cert), sa1.ilp_opt, sa1.lp_lower_cert


def scan_2d_double_circles() -> tuple[float, str, list[IntPoint]]:
    """系统扫描 2D 双同心圆周（含不同点数、半径比、相对转角）。"""
    best = (0.0, "", [])
    r1 = 1000
    for m1 in (3, 4, 5, 6, 7, 8, 9):
        for m2 in (3, 4, 5, 6, 7, 8, 9):
            for r2 in (1050, 1150, 1300, 1500, 1800, 2300, 3500):
                for shift_frac in (0.0, 0.25, 0.5):
                    pts: list[IntPoint] = [(0, 0)]
                    seen = {(0, 0)}
                    for i in range(m1):
                        th = 2.0 * math.pi * i / m1
                        p = (int(round(r1 * math.cos(th))), int(round(r1 * math.sin(th))))
                        if p not in seen:
                            seen.add(p)
                            pts.append(p)
                    for j in range(m2):
                        th = 2.0 * math.pi * (j + shift_frac) / m2
                        p = (int(round(r2 * math.cos(th))), int(round(r2 * math.sin(th))))
                        if p not in seen:
                            seen.add(p)
                            pts.append(p)
                    g, opt, lb = eval_2d_fast(pts)
                    if g > best[0] + 1e-9:
                        best = (
                            g,
                            f"双圆(m1={m1},m2={m2},r2={r2},shift={shift_frac}) OPT={opt}, LP={lb}",
                            pts,
                        )
    return best


def scan_2d_spirals_and_irregular() -> tuple[float, str, list[IntPoint]]:
    """系统扫描 2D 对数螺旋 + 多层不等距环 + 精细小半径差随机簇。"""
    best = (0.0, "", [])
    # 1. 对数螺旋扫描
    for n_pts in (5, 6, 7, 8, 9, 10, 11, 13, 15):
        for deg_step in (35, 42, 48, 51.4, 55, 58, 62, 68, 72, 78, 84):
            for ratio in (1.03, 1.08, 1.15, 1.25, 1.4):
                pts: list[IntPoint] = [(0, 0)]
                seen = {(0, 0)}
                r = 500.0
                for j in range(n_pts):
                    th = math.radians(j * deg_step)
                    p = (int(round(r * math.cos(th))), int(round(r * math.sin(th))))
                    if p != (0, 0) and p not in seen:
                        seen.add(p)
                        pts.append(p)
                    r *= ratio
                if len(pts) < 5:
                    continue
                g, opt, lb = eval_2d_fast(pts)
                if g > best[0] + 1e-9:
                    best = (
                        g,
                        f"对数螺旋(n={n_pts},step={deg_step}°,ratio={ratio}) OPT={opt}, LP={lb}",
                        pts,
                    )

    # 2. 不等距单圆周与微扰圆环（专门测试 7~15 点的极值圆弧覆盖）
    rng = random.Random(20261205)
    for trial in range(600):
        n_pts = rng.choice((6, 7, 8, 9, 10, 11, 12, 13, 15))
        mode = trial % 3
        pts = [(0, 0)]
        seen = {(0, 0)}
        for _ in range(n_pts):
            th = rng.uniform(0.0, 2.0 * math.pi)
            if mode == 0:
                r = 10000.0  # 严格单圆周不等距
            elif mode == 1:
                r = rng.uniform(800.0, 1200.0)  # 窄环带
            else:
                r = rng.choice((600.0, 900.0, 1400.0, 2200.0))  # 4 层同心圆随机散点
            p = (int(round(r * math.cos(th))), int(round(r * math.sin(th))))
            if p != (0, 0) and p not in seen:
                seen.add(p)
                pts.append(p)
        g, opt, lb = eval_2d_fast(pts)
        if g > best[0] + 1e-9:
            best = (g, f"随机多环(mode={mode},n={n_pts},t={trial}) OPT={opt}, LP={lb}", pts)

    return best


def audit_low_dim_compressed_monsters() -> None:
    """核验模块三中压到 d=8 与 d=12 维的 K_6^(3) 与 K_8^(4) 的精确 SA_2 / SDP_1 残余间隙。"""
    print("\n" + "=" * 100)
    print("【附查】低维压缩后苏醒怪物（d=8 K_6^(3) 与 d=12 K_8^(4)）的精确 SA_1 / SA_2 / SDP_1 核验")
    print("=" * 100)
    emb_k63 = build_minimal_hypergraph_vc_instance(6, complete_k_uniform_hypergraph(6, 3))
    pts_d8 = compress_points_pca_int(emb_k63.points, emb_k63.source_id, target_dim=8)
    d2_8 = pairwise_sq_dist_matrix(pts_d8)
    inst_8 = build_local_cover(d2_8, 0)
    sa1_8 = solve_and_certify_local(d2_8, inst_8)
    sa2_8 = solve_and_certify_sa2(inst_8, use_dominance_reduction=True)
    sdp_8 = solve_and_certify_sdp1(inst_8, use_dominance_reduction=True)
    print(
        f"PCA-K_6^(3) 压入 d=8 (n={len(pts_d8)}) | OPT={sa1_8.ilp_opt} | "
        f"SA1={sa1_8.lp_lower_cert}({sa1_8.ilp_opt/float(sa1_8.lp_lower_cert):.4f}) | "
        f"SA2={float(sa2_8.cert_lower_bound):.4f}({sa1_8.ilp_opt/float(sa2_8.cert_lower_bound):.4f}) | "
        f"SDP1={float(sdp_8.cert_lower_bound):.4f}({sa1_8.ilp_opt/float(sdp_8.cert_lower_bound):.4f}, 割{sdp_8.sdp_cuts_added})"
    )

    emb_k84 = build_minimal_hypergraph_vc_instance(8, complete_k_uniform_hypergraph(8, 4))
    pts_d12 = compress_points_pca_int(emb_k84.points, emb_k84.source_id, target_dim=12)
    d2_12 = pairwise_sq_dist_matrix(pts_d12)
    inst_12 = build_local_cover(d2_12, 0)
    sa1_12 = solve_and_certify_local(d2_12, inst_12)
    print(
        f"PCA-K_8^(4) 压入 d=12(n={len(pts_d12)}) | OPT={sa1_12.ilp_opt} | "
        f"SA1={sa1_12.lp_lower_cert}({sa1_12.ilp_opt/float(sa1_12.lp_lower_cert):.4f})"
    )


def main() -> None:
    print("=" * 100)
    print("【2D 专项冲击】全方位测试双同心圆、对数螺旋与不等距多环能否打破 9/7 (1.2857) 壁垒！")
    print("=" * 100)
    b1 = scan_2d_double_circles()
    print(f"- 双同心圆周最高纪录：间隙={b1[0]:.6f} | {b1[1]}")
    b2 = scan_2d_spirals_and_irregular()
    print(f"- 螺旋与多环最高纪录：间隙={b2[0]:.6f} | {b2[1]}")

    # 若发现任何超越 9/7 的 2D 构型，立刻做精确 SA_2 / SDP_1 与坐标解剖！
    best_all = b1 if b1[0] >= b2[0] else b2
    if best_all[0] > 9.0 / 7.0 + 1e-6:
        pts = best_all[2]
        d2 = pairwise_sq_dist_matrix(pts)
        inst = build_local_cover(d2, 0)
        sa2 = solve_and_certify_sa2(inst, use_dominance_reduction=True)
        sdp1 = solve_and_certify_sdp1(inst, use_dominance_reduction=True)
        print(f"  ★★★ 突破 9/7 壁垒！！新 2D 冠军 SA_2={float(sa2.cert_lower_bound):.4f}, SDP_1={float(sdp1.cert_lower_bound):.4f}")
        print(f"  ★★★ 新 2D 冠军坐标（共 {len(pts)} 点）：{pts[1:]}")
    else:
        print("  >>> 9/7 (1.285714) 在全部双圆周、对数螺旋与 600 次多环冲击下依然纹丝不动！")

    audit_low_dim_compressed_monsters()


if __name__ == "__main__":
    main()
