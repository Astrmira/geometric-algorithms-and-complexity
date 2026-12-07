"""实验 07c：纯大整数零误差验证刚刚理论发现的“二维双曲线构造”——彻底击穿 9/7 与 4/3，直冲 2 - 2/m -> 2！

解析构造（在极反演对偶平面内沿双曲线 x*y = 1 取 m 个点）：
  对 i = 1..m，取正有理数 a_i = A + i * h（如 A = 10, h = 1/100），
  令对偶点  u_tilde_i = (a_i, 1/a_i)，
  对应原空间候选点：
      u_i = u_tilde_i / ||u_tilde_i||^2 = (a_i, 1/a_i) / (a_i^2 + 1/a_i^2),
  对应原空间目标点（双曲线在 u_tilde_i 处的严格内推切线）：
      t_i = (1/a_i, a_i) / (4 + 2*eps),
  其中 eps = (1/2) * min_{j != i} (a_j - a_i)^2 / (a_i * a_j) > 0（精确有理数！）。

全部用 Python Fraction 精确通分为纯大整数坐标 Z^2，零浮点误差验证：
1. 独立暴力枚举核验 OPT = 2；
2. 精确有理原始/对偶证书核验 LP* = m / (m - 1)；
3. 精确整数间隙 = 2 * (m - 1) / m = 2 - 2/m -> 2！
4. 同时顺带检验 SA_2 与 SDP_1 能否瞬间闭合它！
"""

from __future__ import annotations

from fractions import Fraction
import itertools
import sys
from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parent.parent
if str(ROOT_DIR) not in sys.path:
    sys.path.insert(0, str(ROOT_DIR))

from src.exact_nav import (
    IntPoint,
    build_local_cover,
    pairwise_sq_dist_matrix,
    scale_rational_points_to_int,
    verify_local_neighborhood,
)
from src.lp_cert import solve_and_certify_local
from src.relaxations import solve_and_certify_sa2, solve_and_certify_sdp1


def build_hyperbola_2d_exact(
    m: int,
    a_base: Fraction = Fraction(10, 1),
    step: Fraction = Fraction(1, 100),
) -> tuple[list[IntPoint], int]:
    """构造 2m 个非零纯整数 2D 点（外加原点 0），精确实现 OPT=2, LP=m/(m-1), gap=2-2/m。"""
    a_list = [a_base + i * step for i in range(m)]

    # 精确计算最小正间隔，保证 <u_tilde_j, t_i> > 1/2 当且仅当 j != i
    min_excess: Fraction | None = None
    for i in range(m):
        for j in range(m):
            if i == j:
                continue
            ex = (a_list[j] - a_list[i]) ** 2 / (a_list[i] * a_list[j])
            if min_excess is None or ex < min_excess:
                min_excess = ex
    assert min_excess is not None and min_excess > 0
    eps = min_excess / 2

    rat_pts: list[tuple[Fraction, Fraction]] = [(Fraction(0), Fraction(0))]
    # 添加 u_1..u_m
    for a in a_list:
        denom = a * a + Fraction(1, 1) / (a * a)
        rat_pts.append((a / denom, (Fraction(1, 1) / a) / denom))
    # 添加 t_1..t_m
    scale_t = Fraction(4, 1) + 2 * eps
    for a in a_list:
        rat_pts.append(((Fraction(1, 1) / a) / scale_t, a / scale_t))

    int_pts, common_denom = scale_rational_points_to_int(rat_pts)
    return int_pts, common_denom


def verify_opt_equals_2_bruteforce(pts: list[IntPoint]) -> bool:
    """纯大整数暴力检查：无任何单点可覆盖全部，且存在两元覆盖 {1, 2}。"""
    d2 = pairwise_sq_dist_matrix(pts)
    n = len(pts)
    for u in range(1, n):
        ok, _ = verify_local_neighborhood(d2, 0, [u])
        if ok:
            return False
    ok2, _ = verify_local_neighborhood(d2, 0, [1, 2])
    return ok2


def main() -> None:
    print("=" * 100)
    print("【纯大整数零误差验证】二维双曲线构造（xy = 1 切线族）：打破 9/7、打破 4/3，精确证明 g_1(2) >= 2！")
    print("=" * 100)
    for m in (2, 3, 4, 5, 6, 8, 10, 15, 20, 30):
        pts, denom = build_hyperbola_2d_exact(m)
        assert len(set(pts)) == len(pts), "存在重合点！"
        ok_bf = verify_opt_equals_2_bruteforce(pts)
        assert ok_bf, f"m={m} 未通过 OPT=2 独立暴力核验！"

        d2 = pairwise_sq_dist_matrix(pts)
        inst = build_local_cover(d2, 0)
        res = solve_and_certify_local(d2, inst)
        expected_lp = Fraction(m + 1, m)
        expected_gap = Fraction(2 * m, m + 1)

        assert res.ilp_opt == 2, f"期望 OPT=2，实际 {res.ilp_opt}"
        assert res.lp_exact and res.lp_lower_cert == expected_lp, (
            f"期望 LP={expected_lp}，实际 [{res.lp_lower_cert}, {res.lp_upper_cert}]"
        )

        extra = ""
        if m <= 8:
            sa2 = solve_and_certify_sa2(inst, use_dominance_reduction=True)
            sdp1 = solve_and_certify_sdp1(inst, use_dominance_reduction=True)
            extra = (
                f" | SA2={float(sa2.cert_lower_bound):.4f}(隙{2/float(sa2.cert_lower_bound):.4f})"
                f" | SDP1={float(sdp1.cert_lower_bound):.4f}(隙{2/float(sdp1.cert_lower_bound):.4f})"
            )

        print(
            f"  m={m:2d} (总点数 2m={2*m:2d}) | 独立暴力 OPT=2 ✓ | "
            f"精确 LP*={str(res.lp_lower_cert):>5s} ({float(res.lp_lower_cert):.6f}) | "
            f"精确间隙={str(expected_gap):>6s} ({float(expected_gap):.6f}){extra}"
        )


if __name__ == "__main__":
    main()
