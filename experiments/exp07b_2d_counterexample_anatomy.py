"""实验 07b：解剖刚刚在 R^2 发现的 4/3 > 9/7 反例，剪枝提取最小核心构型并检查 SA_2 / SDP_1！

我们将用 100% 独立暴力枚举验证（不依赖任何黑盒求解器）确认 OPT=2、LP=3/2，
并将 10 点构型剪枝到最小极值核，打印其极坐标 (r, theta) 与完整 0/1 覆盖矩阵，
彻底看清二维极端多尺度是如何绕过“自诱导反噬死锁”的！
"""

from __future__ import annotations

from fractions import Fraction
import itertools
import math
import sys
from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parent.parent
if str(ROOT_DIR) not in sys.path:
    sys.path.insert(0, str(ROOT_DIR))

from src.exact_nav import IntPoint, build_local_cover, pairwise_sq_dist_matrix, verify_local_neighborhood
from src.lp_cert import solve_and_certify_local
from src.relaxations import solve_and_certify_sa2, solve_and_certify_sdp1


RAW_COUNTEREXAMPLE: list[IntPoint] = [
    (-6140, 23801),
    (75956, 125105),
    (-1096397024, -494136246),
    (-258418, -64449),
    (-1151007, -737404),
    (-7492, 4852),
    (-11868880, 13738795),
    (-32, 8911),
    (437192, 8691713),
    (-10773, 13666),
]


def brute_force_opt(pts: list[IntPoint]) -> tuple[int, tuple[int, ...]]:
    """纯大整数暴力枚举检验精确 OPT（零求解器依赖）。"""
    d2 = pairwise_sq_dist_matrix(pts)
    n = len(pts)
    others = list(range(1, n))
    for k in range(1, min(7, len(others) + 1)):
        for comb in itertools.combinations(others, k):
            ok, _ = verify_local_neighborhood(d2, 0, comb)
            if ok:
                return k, comb
    raise RuntimeError("未找到覆盖解")


def prune_to_minimal(pts_no_origin: list[IntPoint], target_gap: Fraction) -> list[IntPoint]:
    """寻找严格保持 gap >= target_gap 的最小子集。"""
    n = len(pts_no_origin)
    for sz in range(3, n + 1):
        for comb in itertools.combinations(pts_no_origin, sz):
            pts = [(0, 0), *comb]
            d2 = pairwise_sq_dist_matrix(pts)
            inst = build_local_cover(d2, 0)
            res = solve_and_certify_local(d2, inst)
            if Fraction(res.ilp_opt) / res.lp_upper_cert >= target_gap:
                return list(comb)
    return list(pts_no_origin)


def inspect_core(core_no_origin: list[IntPoint], title: str) -> None:
    # 按半径从小到大排序，方便肉眼看清尺度层级！
    core_sorted = sorted(core_no_origin, key=lambda p: p[0] * p[0] + p[1] * p[1])
    pts = [(0, 0), *core_sorted]
    d2 = pairwise_sq_dist_matrix(pts)
    inst = build_local_cover(d2, 0)
    res = solve_and_certify_local(d2, inst)
    bf_opt, bf_sol = brute_force_opt(pts)
    assert bf_opt == res.ilp_opt, f"暴力 OPT={bf_opt} 与 ILP={res.ilp_opt} 不一致！"
    assert res.lp_exact, f"LP 未精确锁定：{res.lp_lower_cert} vs {res.lp_upper_cert}"

    sa2 = solve_and_certify_sa2(inst, use_dominance_reduction=False)
    sdp1 = solve_and_certify_sdp1(inst, use_dominance_reduction=False)

    print("=" * 100)
    print(f"【{title}】点数 m = {len(core_sorted)}（不含原点）")
    print("=" * 100)
    print(f"- 独立暴力枚举精确 OPT = {bf_opt}，最优解索引 = {bf_sol}")
    print(f"- 精确有理 LP* = {res.lp_lower_cert} ({float(res.lp_lower_cert):.6f}) [lower==upper: {res.lp_exact}]")
    print(f"- 精确 SA_1 间隙 = {Fraction(bf_opt) / res.lp_lower_cert} ({bf_opt / float(res.lp_lower_cert):.6f})")
    print(f"- 精确 SA_2 = {float(sa2.cert_lower_bound):.6f} (间隙 {bf_opt / float(sa2.cert_lower_bound):.6f})")
    print(f"- 精确 SDP_1 = {float(sdp1.cert_lower_bound):.6f} (间隙 {bf_opt / float(sdp1.cert_lower_bound):.6f}, 割数={sdp1.sdp_cuts_added})")

    print("\n按半径递增排列的各点极坐标、原始 LP 权重 x_u、对偶 LP 权重 y_t：")
    print(f"{'ID':>3} | {'坐标 (x, y)':>28} | {'半径 r':>14} | {'角度(deg)':>9} | {'x_u (primal)':>12} | {'y_t (dual)':>10}")
    print("-" * 92)
    for idx, p in enumerate(core_sorted):
        r = math.hypot(p[0], p[1])
        deg = math.degrees(math.atan2(p[1], p[0])) % 360.0
        print(
            f"{idx+1:3d} | {str(p):>28} | {r:14.2f} | {deg:9.3f} | "
            f"{str(res.primal_certificate[idx]):>12} | {str(res.dual_certificate[idx]):>10}"
        )

    print("\n精确 0/1 覆盖矩阵（行 = 目标 t，列 = 候选 u，1 表示 u 严格覆盖 t）：")
    header = "t\\u | " + " ".join(f"{j+1:2d}" for j in range(len(core_sorted)))
    print(header)
    print("-" * len(header))
    for ti in range(len(core_sorted)):
        row_set = set(inst.cover_rows[ti])
        row_str = " ".join(" 1" if ci in row_set else " ." for ci in range(len(core_sorted)))
        print(f"{ti+1:3d} | {row_str}")


def main() -> None:
    inspect_core(RAW_COUNTEREXAMPLE, "原始 10 点反例（完整核验）")
    minimal = prune_to_minimal(RAW_COUNTEREXAMPLE, Fraction(4, 3))
    print(f"\n>>> 剪枝完成！最小保持 4/3 间隙的纯整数核心仅需 {len(minimal)} 个点！")
    inspect_core(minimal, f"最小 {len(minimal)} 点 2D 4/3 核心构型")


if __name__ == "__main__":
    main()
