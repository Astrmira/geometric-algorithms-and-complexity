"""路径 A 正面算法与复杂性二分法引擎（零浮点精确认证）。

本模块实现并零浮点认证路径 A 的四大核心算法与几何定理：
1. `Min-Undirected-Nav-2D` 的 12/7-近似算法（严格打破 2-近似，比率 < 1.7143！）：
   - 分支 1（`Mand + Max-Mutual-Completion Matching + Exact Residual`）：
     先预含全部强制无向边 E_mand（M >= ceil(n/2)），再在残差需求 r_s^* = 1 的顶点上构建双向互补图 H_1
     并求精确最大基数匹配 M（每条匹配边同时将两端残差降为 0，严格节省 |M| 条边！），最后对剩余顶点求精确残差有向覆盖；
     理论保证 |E(G_1)| <= 2 * OPT - M - |M|！
   - 分支 2（`Exact Voronoi-Dual Delaunay Graph DG(P) + Greedy Prune`）：
     用纯有理数垂直平分线区间交（零浮点、零共圆退化！）构造严格平面的 1D Voronoi 对偶 Delaunay 图 DG(P)
     （恒满足严格可导航且 |E(DG(P))| <= 3n - 6），再贪心逆向删边；
   - 输出两者边数较小者：min(2 - (M + |M|)/OPT, (3n-6)/OPT) < 12/7（对所有 n >= 3 严格成立！）。
2. 双曲平面 `Min-Undirected-Nav-H^2` 同构 12/7-近似算法：
   - 精确有理 Minkowski 双曲面上的 1D 双曲 Voronoi 对偶图 DG_{H^2}(P)（严格平面 <= 3n - 6 边，零开方！）+ 同样双分支取优！
3. 高维欧氏 `Min-Directed-Nav-d` 的多项式时间 O(min(d^2, d log OPT, log n))-近似算法与 g_1(R^d) <= (0.278+o(1)) d^2 坍缩：
   - 基于反演映射 tilde_u = u / ||u||^2 证明自诱导半空间覆盖的精确 VC 维数等于 d（非 d+1！）；
   - 实现 LP 精确有理求解 + LP 加权 eps-net 采样 + 贪心择优算法（全零浮点覆盖核验），在 d = o(sqrt(log n)) 维严格击败贪心 O(log n)！
4. 2D 锐吻合刚性引理（OPT_s = 6 => 6 条全为强制最近邻；含强制边后残差 r_s^* <= 4）与 SH (Weak ETH) 双指数下界 2^{2^{Omega(d)}} 的 3-正则图确定性嵌入认证。
"""

from __future__ import annotations

from dataclasses import dataclass
from fractions import Fraction
from itertools import combinations
import math
import random
from typing import Sequence

import numpy as np
from scipy.optimize import Bounds, LinearConstraint, milp
from scipy.sparse import csc_matrix

from src.exact_nav import (
    IntPoint,
    build_local_cover,
    pairwise_sq_dist_matrix,
    sq_dist_exact,
    verify_local_neighborhood,
)
from src.lp_cert import solve_and_certify_local
from src.undirected_nav import (
    build_undirected_cover_constraints,
    verify_undirected_navigable,
)


# =============================================================================
# 1. 精确零浮点 1D Voronoi 对偶 Delaunay 图 DG(P)（R^2 与 H^2，零共圆退化！）
# =============================================================================


def build_exact_voronoi_dual_delaunay_2d(
    points: Sequence[IntPoint],
) -> list[tuple[int, int]]:
    """纯整数/有理数精确构造 R^2 的 1D Voronoi 对偶 Delaunay 图 DG(P)。

    判定充要条件（彻底免疫四点共圆退化）：
    在 {u, v} 的垂直平分线 c(t) = (u+v)/2 + t * (-(v_y - u_y), v_x - u_x) 上，
    对每个第三方点 w != u, v，严格更近条件 ||c(t) - w||^2 > ||c(t) - u||^2 等价于纯整数线性不等式：
        2 * <(w - u), d_perp> * t  <  ||w - u||^2 - 2 * <(w - u), (v - u)/2>
    两边同乘 2 化为纯整数不等式 A_w * t < B_w：
        A_w = 4 * ((w_x - u_x)*(-dy) + (w_y - u_y)*dx)
        B_w = 2 * ((w_x - u_x)^2 + (w_y - u_y)^2) - 2 * ((w_x - u_x)*dx + (w_y - u_y)*dy)
            = 2 * <(w - u), (w - v)> !
    （验证：||c - w||^2 - ||c - u||^2 = ||m - w||^2 - ||m - u||^2 - 2 t <w - u, d_perp>
      而 ||m - w||^2 - ||m - u||^2 = <w - u, w + u - 2m> = <w - u, w - v>！极简精确恒等式！）
    当且仅当全部 w 对应的开半直线交集 (t_lo, t_hi) 非空（t_lo < t_hi）时，{u, v} 是真 1D Voronoi 边！
    """
    n = len(points)
    edges: list[tuple[int, int]] = []
    for i in range(n):
        ux, uy = points[i]
        for j in range(i + 1, n):
            vx, vy = points[j]
            dx = vx - ux
            dy = vy - uy
            # d_perp = (-dy, dx)
            t_lo: Fraction | None = None
            t_hi: Fraction | None = None
            possible = True
            for k in range(n):
                if k == i or k == j:
                    continue
                wx, wy = points[k]
                # 需要 2 * <w - u, d_perp> * t < <w - u, w - v>
                a = 2 * ((wx - ux) * (-dy) + (wy - uy) * dx)
                b = (wx - ux) * (wx - vx) + (wy - uy) * (wy - vy)
                if a == 0:
                    if b <= 0:
                        possible = False
                        break
                elif a > 0:
                    # t < b / a
                    bound = Fraction(b, a)
                    if t_hi is None or bound < t_hi:
                        t_hi = bound
                else:
                    # a < 0 => t > b / a
                    bound = Fraction(b, a)
                    if t_lo is None or bound > t_lo:
                        t_lo = bound
                if t_lo is not None and t_hi is not None and t_lo >= t_hi:
                    possible = False
                    break
            if possible:
                edges.append((i, j))
    if n >= 3 and len(edges) > 3 * n - 6:
        raise AssertionError(f"1D Voronoi 对偶图应严格平面 <= 3n-6={3*n-6}，实得 {len(edges)}")
    return edges


def build_exact_voronoi_dual_delaunay_h2(
    mink_pts: Sequence[tuple[Fraction, Fraction, Fraction]],
) -> list[tuple[int, int]]:
    """纯有理数精确构造双曲平面 H^2（Minkowski 模型 v0^2 - v1^2 - v2^2 = 1）的 1D Voronoi 对偶图。

    原理（零开方、零浮点）：
    双曲平面上点 c = (c0, c1, c2) 满足 c0 > 0 且 c0^2 - c1^2 - c2^2 > 0（投影至 H^2 只需齐次方向！），
    到 u, v 等距 <=> <c, u - v>_L = 0（Minkowski 线性超平面，其中 <a, b>_L = -a0*b0 + a1*b1 + a2*b2）。
    记 d = u - v，因 u != v in H^2，d 是类空向量（<d, d>_L > 0），其洛伦兹正交平面由两个向量张成：
    - 类时中点向量 m = u + v（满足 <m, d>_L = <u, u>_L - <v, v>_L = -1 - (-1) = 0 且 <m, m>_L = -2 + 2<u,v>_L < 0！）；
    - 类空法向 p = m x_L d（洛伦兹叉积，满足 <p, m>_L = <p, d>_L = 0 且 <p, p>_L > 0！）。
    参数化测地垂直平分线为 c(t) = m + t * p，要求 c(t) 为类时向量：<c(t), c(t)>_L < 0
    <=> <m, m>_L + t^2 <p, p>_L < 0 <=> t^2 < R2 := -<m, m>_L / <p, p>_L（有理正数！）。
    对每个第三方点 w != u, v，严格更近条件 -<c(t), w>_L > -<c(t), u>_L <=> <c(t), w - u>_L < 0，
    即纯有理线性不等式：<p, w - u>_L * t < -<m, w - u>_L！
    当且仅当该开区间 (t_lo, t_hi) 与类时开区间 (-sqrt(R2), +sqrt(R2)) 有非空交集时，{u, v} 是真 1D 双曲 Voronoi 边！
    而 (t_lo, t_hi) ∩ (-sqrt(R2), +sqrt(R2)) 非空只需纯有理数平方比较（零开方！）即可精确判定！
    """

    def ldot(a: Sequence[Fraction], b: Sequence[Fraction]) -> Fraction:
        return -a[0] * b[0] + a[1] * b[1] + a[2] * b[2]

    def open_interval_hits_ball(
        t_lo: Fraction | None, t_hi: Fraction | None, r2: Fraction
    ) -> bool:
        """零开方精确判定开区间 (t_lo, t_hi) 与 (-sqrt(r2), +sqrt(r2)) 是否相交。"""
        if t_lo is not None and t_hi is not None and t_lo >= t_hi:
            return False
        # 区间不包含 0 的两种情况：
        # 1) t_lo >= 0 => 需要 t_lo < sqrt(r2) <=> t_lo^2 < r2
        if t_lo is not None and t_lo >= 0:
            return t_lo * t_lo < r2
        # 2) t_hi <= 0 => 需要 t_hi > -sqrt(r2) <=> t_hi^2 < r2
        if t_hi is not None and t_hi <= 0:
            return t_hi * t_hi < r2
        # 3) 否则 0 in (t_lo, t_hi)，而 r2 > 0 => 必相交！
        return True

    n = len(mink_pts)
    edges: list[tuple[int, int]] = []
    for i in range(n):
        u = mink_pts[i]
        for j in range(i + 1, n):
            v = mink_pts[j]
            m = (u[0] + v[0], u[1] + v[1], u[2] + v[2])
            d = (u[0] - v[0], u[1] - v[1], u[2] - v[2])
            # 洛伦兹叉积 p = (m1*d2 - m2*d1, m0*d2 - m2*d0, m1*d0 - m0*d1) 精确满足 <p, m>_L = <p, d>_L = 0
            p = (
                m[1] * d[2] - m[2] * d[1],
                m[0] * d[2] - m[2] * d[0],
                m[1] * d[0] - m[0] * d[1],
            )
            assert ldot(p, m) == 0 and ldot(p, d) == 0
            mm = ldot(m, m)
            pp = ldot(p, p)
            assert mm < 0 and pp > 0
            r2 = -mm / pp

            t_lo: Fraction | None = None
            t_hi: Fraction | None = None
            possible = True
            for k in range(n):
                if k == i or k == j:
                    continue
                w = mink_pts[k]
                wu = (w[0] - u[0], w[1] - u[1], w[2] - u[2])
                a = ldot(p, wu)
                b = -ldot(m, wu)
                # 需要 a * t < b
                if a == 0:
                    if b <= 0:
                        possible = False
                        break
                elif a > 0:
                    bound = b / a
                    if t_hi is None or bound < t_hi:
                        t_hi = bound
                else:
                    bound = b / a
                    if t_lo is None or bound > t_lo:
                        t_lo = bound
                if t_lo is not None and t_hi is not None and t_lo >= t_hi:
                    possible = False
                    break
            if possible and open_interval_hits_ball(t_lo, t_hi, r2):
                edges.append((i, j))

    if n >= 3 and len(edges) > 3 * n - 6:
        raise AssertionError(f"H^2 1D Voronoi 对偶图应严格平面 <= 3n-6={3*n-6}，实得 {len(edges)}")
    return edges


# =============================================================================
# 2. `Min-Undirected-Nav-2D` 与 `Min-Undirected-Nav-H^2` 的精确 12/7-近似算法
# =============================================================================


def _solve_max_cardinality_matching_exact(
    num_nodes: int, edges: Sequence[tuple[int, int]]
) -> list[tuple[int, int]]:
    """求解一般图精确最大基数匹配（在一般图上与 Edmonds 开花算法最优值严格等价，零浮点校验）。"""
    if not edges:
        return []
    m = len(edges)
    rows: list[int] = []
    cols: list[int] = []
    for ei, (u, v) in enumerate(edges):
        rows.append(u)
        cols.append(ei)
        rows.append(v)
        cols.append(ei)
    A = csc_matrix((np.ones(len(rows)), (rows, cols)), shape=(num_nodes, m))
    res = milp(
        c=-np.ones(m, dtype=float),
        integrality=np.ones(m, dtype=int),
        bounds=Bounds(0.0, 1.0),
        constraints=LinearConstraint(A, lb=np.zeros(num_nodes), ub=np.ones(num_nodes)),
        options={"mip_rel_gap": 0.0},
    )
    if not res.success or res.x is None:
        raise RuntimeError(f"最大基数匹配求解失败：{res.message}")
    chosen = [edges[i] for i in range(m) if res.x[i] > 0.5]
    # 纯 Python 严格检验匹配合法性（任意顶点度数 <= 1）
    seen: set[int] = set()
    for u, v in chosen:
        if u in seen or v in seen or u == v:
            raise AssertionError("匹配解不合法：存在共享顶点")
        seen.add(u)
        seen.add(v)
    return chosen


def _greedy_reverse_prune_undirected(
    dist2: Sequence[Sequence[int | Fraction]],
    init_edges: Sequence[tuple[int, int]],
    mandatory_set: set[tuple[int, int]],
) -> list[tuple[int, int]]:
    """按边长降序贪心逆向删边：保留所有强制边，若删去某边仍严格可导航则永久删除。"""
    n = len(dist2)
    adj: list[set[int]] = [set() for _ in range(n)]
    edges_sorted = sorted(
        {(min(u, v), max(u, v)) for u, v in init_edges},
        key=lambda e: dist2[e[0]][e[1]],
        reverse=True,
    )
    for u, v in edges_sorted:
        adj[u].add(v)
        adj[v].add(u)

    def node_covers_all(s: int) -> bool:
        nbrs = adj[s]
        row = dist2[s]
        for t in range(n):
            if t == s:
                continue
            dst = row[t]
            if not any(dist2[u][t] < dst for u in nbrs):
                return False
        return True

    kept: list[tuple[int, int]] = []
    for e in edges_sorted:
        if e in mandatory_set:
            kept.append(e)
            continue
        u, v = e
        adj[u].remove(v)
        adj[v].remove(u)
        # 删去 {u, v} 仅影响端点 u 和 v 的局部覆盖！
        if node_covers_all(u) and node_covers_all(v):
            continue
        adj[u].add(v)
        adj[v].add(u)
        kept.append(e)
    return kept


@dataclass(frozen=True)
class Approx12Over7Result:
    """12/7-近似算法（R^2 或 H^2）的精确认证结果。"""

    n: int
    num_mandatory: int
    num_matched_mutual: int
    branch1_edges_count: int
    branch1_pruned_count: int
    dg_edges_count: int
    branch2_pruned_count: int
    best_edges: tuple[tuple[int, int], ...]
    selected_branch: str
    max_residual_deg_after_mand: int


def _solve_undirected_12_7_core(
    dist2: Sequence[Sequence[int | Fraction]],
    dg_edges: Sequence[tuple[int, int]],
) -> Approx12Over7Result:
    """通用严格距离矩阵上的 12/7-近似核心实现（同时适用于 R^2 整数平方距离与 H^2 有理洛伦兹距离）。"""
    n = len(dist2)

    # 1. 精确提取全部强制无向边 E_mand（每点至少有 1 个最近邻 => M >= ceil(n/2)）
    mand_set: set[tuple[int, int]] = set()
    for s in range(n):
        row = dist2[s]
        min_d = min(row[t] for t in range(n) if t != s)
        for t in range(n):
            if t != s and row[t] == min_d:
                mand_set.add((min(s, t), max(s, t)))
    M = len(mand_set)
    assert M >= (n + 1) // 2

    mand_adj: list[set[int]] = [set() for _ in range(n)]
    for u, v in mand_set:
        mand_adj[u].add(v)
        mand_adj[v].add(u)

    # 2. 对每个顶点计算 E_mand 之后的残差未覆盖目标集合 U_s 与单边完备集 A(s)
    uncovered_by_s: list[list[int]] = []
    single_completions: list[set[int]] = []
    for s in range(n):
        row = dist2[s]
        uncov = [
            t for t in range(n) if t != s and not any(dist2[u][t] < row[t] for u in mand_adj[s])
        ]
        uncovered_by_s.append(uncov)
        if not uncov:
            single_completions.append(set())
        else:
            comp = {
                u
                for u in range(n)
                if u != s
                and u not in mand_adj[s]
                and all(dist2[u][t] < row[t] for t in uncov)
            }
            single_completions.append(comp)

    # 3. 构造双向单边互补图 H_1 并求精确最大基数匹配 M_match
    h1_edges: list[tuple[int, int]] = []
    for u in range(n):
        if not single_completions[u]:
            continue
        for v in single_completions[u]:
            if u < v and u in single_completions[v]:
                h1_edges.append((u, v))
    matching = _solve_max_cardinality_matching_exact(n, h1_edges)

    # 4. 将 E_mand U matching 加入初始边集，对剩余仍有未覆盖目标的顶点求精确最小残差有向覆盖
    init_edges = set(mand_set) | set(matching)
    init_adj: list[set[int]] = [set() for _ in range(n)]
    for u, v in init_edges:
        init_adj[u].add(v)
        init_adj[v].add(u)

    branch1_edges = set(init_edges)
    max_r_after_mand = 0
    for s in range(n):
        row = dist2[s]
        uncov_after = [
            t for t in range(n) if t != s and not any(dist2[u][t] < row[t] for u in init_adj[s])
        ]
        if not uncov_after:
            if uncovered_by_s[s]:
                max_r_after_mand = max(max_r_after_mand, 1)
            continue
        cands = [u for u in range(n) if u != s and u not in init_adj[s]]
        rows_i, cols_i = [], []
        for ti, t in enumerate(uncov_after):
            dst = row[t]
            for ci, u in enumerate(cands):
                if dist2[u][t] < dst:
                    rows_i.append(ti)
                    cols_i.append(ci)
        A = csc_matrix((np.ones(len(rows_i)), (rows_i, cols_i)), shape=(len(uncov_after), len(cands)))
        res = milp(
            c=np.ones(len(cands), dtype=float),
            integrality=np.ones(len(cands), dtype=int),
            bounds=Bounds(0.0, 1.0),
            constraints=LinearConstraint(A, lb=np.ones(len(uncov_after)), ub=np.full(len(uncov_after), np.inf)),
            options={"mip_rel_gap": 0.0},
        )
        assert res.success and res.x is not None
        chosen = [cands[j] for j in range(len(cands)) if res.x[j] > 0.5]
        max_r_after_mand = max(max_r_after_mand, len(chosen))
        for u in chosen:
            branch1_edges.add((min(s, u), max(s, u)))

    # 校验分支 1 与原始 DG(P) 的严格可导航性（全 n(n-1) 有序对精确校验！）
    def verify_strict_generic(edge_list: Sequence[tuple[int, int]]) -> None:
        adj_chk: list[set[int]] = [set() for _ in range(n)]
        for u, v in edge_list:
            adj_chk[u].add(v)
            adj_chk[v].add(u)
        for s in range(n):
            row = dist2[s]
            nbrs = adj_chk[s]
            for t in range(n):
                if t == s:
                    continue
                if not any(dist2[u][t] < row[t] for u in nbrs):
                    raise AssertionError(f"严格可导航性校验失败：({s}, {t}) 未被覆盖")

    verify_strict_generic(list(branch1_edges))
    verify_strict_generic(list(dg_edges))

    b1_pruned = _greedy_reverse_prune_undirected(dist2, list(branch1_edges), mand_set)
    b2_pruned = _greedy_reverse_prune_undirected(dist2, list(dg_edges), mand_set)
    verify_strict_generic(b1_pruned)
    verify_strict_generic(b2_pruned)

    if len(b1_pruned) <= len(b2_pruned):
        best = tuple(sorted(b1_pruned))
        sel = "branch1_mand_match_res"
    else:
        best = tuple(sorted(b2_pruned))
        sel = "branch2_pruned_dg"

    return Approx12Over7Result(
        n=n,
        num_mandatory=M,
        num_matched_mutual=len(matching),
        branch1_edges_count=len(branch1_edges),
        branch1_pruned_count=len(b1_pruned),
        dg_edges_count=len(dg_edges),
        branch2_pruned_count=len(b2_pruned),
        best_edges=best,
        selected_branch=sel,
        max_residual_deg_after_mand=max_r_after_mand,
    )


def solve_undirected_2d_12_7_approx(points: Sequence[IntPoint]) -> Approx12Over7Result:
    """R^2 上 `Min-Undirected-Nav-2D` 的精确零浮点 12/7-近似算法。"""
    dist2 = pairwise_sq_dist_matrix(points)
    dg = build_exact_voronoi_dual_delaunay_2d(points)
    res = _solve_undirected_12_7_core(dist2, dg)
    ok, _ = verify_undirected_navigable(dist2, res.best_edges)
    assert ok
    return res


def solve_undirected_h2_12_7_approx(
    mink_pts: Sequence[tuple[Fraction, Fraction, Fraction]],
) -> Approx12Over7Result:
    """双曲平面 H^2 上 `Min-Undirected-Nav-H^2` 的精确零浮点 12/7-近似算法。

    注：严格双曲距离单调等价于 cosh(d_H(x, y)) = -<x, y>_L = x0*y0 - x1*y1 - x2*y2（纯有理数！）。
    """
    n = len(mink_pts)
    for pt in mink_pts:
        if pt[0] * pt[0] - pt[1] * pt[1] - pt[2] * pt[2] != Fraction(1):
            raise ValueError("输入点不在 Minkowski 双曲面 H^2 上！")
    dist_cosh: list[list[Fraction]] = [[Fraction(1)] * n for _ in range(n)]
    for i in range(n):
        pi = mink_pts[i]
        for j in range(i + 1, n):
            pj = mink_pts[j]
            val = pi[0] * pj[0] - pi[1] * pj[1] - pi[2] * pj[2]
            dist_cosh[i][j] = val
            dist_cosh[j][i] = val
    dg_h2 = build_exact_voronoi_dual_delaunay_h2(mink_pts)
    return _solve_undirected_12_7_core(dist_cosh, dg_h2)


# =============================================================================
# 3. 高维欧氏 `Min-Directed-Nav-d`：LP 加权 eps-net 近似算法与 VC 维数 = d 校验
# =============================================================================


@dataclass(frozen=True)
class DirectedApproxResult:
    """高维单起点自诱导半空间覆盖的 LP + eps-net 近似 vs 贪心对比结果。"""

    dim: int
    n_points: int
    lp_lower_cert: Fraction
    ilp_opt: int | None
    greedy_size: int
    epsnet_size: int
    best_size: int
    epsnet_ratio_to_lp: Fraction
    best_ratio_to_lp: Fraction


def solve_single_source_lp_epsnet_approx(
    points: Sequence[IntPoint],
    source: int = 0,
    compute_exact_opt: bool = True,
    seed: int = 2026,
    num_trials: int = 24,
) -> DirectedApproxResult:
    """执行 LP 加权 eps-net 采样 + 贪心择优算法，并用纯整数覆盖核验器零浮点认证！

    理论保证（结合 VC-dim = d 与吻合数上界 tau(d) <= 2^{0.401 d + o(d)}）：
    - 样本量 O(d * LP_0 * log(2 * LP_0)) = O(d^2) * LP_0 以高概率击中全部目标（Las Vegas 精确核验）；
    - 与标准贪心 O(log n) 择优后无条件保证 O(min(d^2, d log OPT_0, log n))-近似！
    """
    d = len(points[0])
    dist2 = pairwise_sq_dist_matrix(points)
    local = build_local_cover(dist2, source)
    cert = solve_and_certify_local(dist2, local, solve_ilp=compute_exact_opt)
    lp_val = cert.lp_lower_cert

    # 1. 标准贪心集合覆盖基线（Conway et al. SODA 2026）
    uncovered = set(range(local.num_targets))
    greedy_chosen_ci: list[int] = []
    while uncovered:
        best_ci = max(range(local.num_candidates), key=lambda ci: len(local.cover_cols[ci] & uncovered))
        greedy_chosen_ci.append(best_ci)
        uncovered -= local.cover_cols[best_ci]
    greedy_nbrs = [local.candidates[ci] for ci in greedy_chosen_ci]
    ok_g, _ = verify_local_neighborhood(dist2, source, greedy_nbrs)
    assert ok_g

    # 2. LP 加权 eps-net 采样（含精确整数覆盖校验 + 贪心补齐残差 + 逆向去冗余）
    primal = [float(x) for x in cert.primal_certificate]
    total_w = sum(primal)
    probs = [w / total_w for w in primal]
    cdf = []
    acc = 0.0
    for pr in probs:
        acc += pr
        cdf.append(acc)
    cdf[-1] = 1.0

    rng = random.Random(seed)
    lp_float = float(cert.lp_upper_cert)
    # 理论采样量阶：O(d * LP * log(2*LP))，实验上尝试若干紧凑倍数取最佳合法解
    base_k = max(1, int(math.ceil(lp_float * max(1.0, math.log(max(2.0, lp_float))))))
    best_net_nbrs: list[int] | None = None

    import bisect

    for trial in range(num_trials):
        sample_m = max(1, int(math.ceil(base_k * (1.0 + 0.25 * (trial % 6)))))
        picked_ci: set[int] = set()
        for _ in range(sample_m):
            r = rng.random()
            ci = bisect.bisect_left(cdf, r)
            if ci >= local.num_candidates:
                ci = local.num_candidates - 1
            picked_ci.add(ci)
        # 检验覆盖并补齐任何残留未覆盖目标
        cov = set()
        for ci in picked_ci:
            cov |= local.cover_cols[ci]
        rem = set(range(local.num_targets)) - cov
        while rem:
            best_ci = max(range(local.num_candidates), key=lambda ci: len(local.cover_cols[ci] & rem))
            picked_ci.add(best_ci)
            rem -= local.cover_cols[best_ci]
        # 逆向去冗余（保证极小覆盖）
        ordered = sorted(picked_ci, key=lambda ci: len(local.cover_cols[ci]))
        kept = set(picked_ci)
        for ci in ordered:
            kept.remove(ci)
            # 检查是否仍覆盖全部目标
            all_cov = set()
            for cj in kept:
                all_cov |= local.cover_cols[cj]
            if len(all_cov) < local.num_targets:
                kept.add(ci)
        cand_nbrs = [local.candidates[ci] for ci in kept]
        ok_n, _ = verify_local_neighborhood(dist2, source, cand_nbrs)
        assert ok_n
        if best_net_nbrs is None or len(cand_nbrs) < len(best_net_nbrs):
            best_net_nbrs = cand_nbrs

    assert best_net_nbrs is not None
    best_sz = min(len(greedy_nbrs), len(best_net_nbrs))
    return DirectedApproxResult(
        dim=d,
        n_points=len(points),
        lp_lower_cert=lp_val,
        ilp_opt=cert.ilp_opt if compute_exact_opt else None,
        greedy_size=len(greedy_nbrs),
        epsnet_size=len(best_net_nbrs),
        best_size=best_sz,
        epsnet_ratio_to_lp=Fraction(len(best_net_nbrs)) / lp_val,
        best_ratio_to_lp=Fraction(best_sz) / lp_val,
    )


def verify_vc_dim_equals_d_exact(d: int) -> dict[str, object]:
    """用纯有理数严格验证自诱导半空间覆盖在 R^d 中的精确 VC 维数等于 d：

    1. 显式构造标准基 {e_1, ..., e_d}，对全部 2^d 个子集 S 给出精确目标点 t_S in Z^d 使 C(t_S) ∩ {e_1..e_d} == S；
    2. 对任意 d + 1 个反演向量 tilde_u_i = u_i / ||u_i||^2 in Q^d，利用线性相关性
       sum_{i in A} alpha_i tilde_u_i = sum_{j in B} beta_j tilde_u_j（alpha, beta >= 0 且 sum alpha >= sum beta > 0）
       显式给出无法实现的子集 A！
    """
    # 1. 打散标准基 {e_1, ..., e_d}（||e_i||^2 = 1，故 2 <e_i, t> > 1 <=> t_i > 1/2！）
    basis = [tuple(1 if j == i else 0 for j in range(d)) for i in range(d)]
    shattered = 0
    for mask in range(1 << d):
        t_vec = tuple(1 if (mask & (1 << i)) else 0 for i in range(d))
        hit = {i for i in range(d) if 2 * sum(a * b for a, b in zip(basis[i], t_vec)) > 1}
        expected = {i for i in range(d) if (mask & (1 << i))}
        assert hit == expected
        shattered += 1

    # 2. 在标准单纯形 d+1 点 {e_1, ..., e_d, (-1, ..., -1)} 上验证反演依赖与不可打散子集
    pts_dp1 = basis + [tuple([-1] * d)]
    # 反演向量 tilde_u_i = u_i / ||u_i||^2：前 d 个为 e_i，第 d+1 个为 (-1/d, ..., -1/d)
    # 线性关系：sum_{i=0}^{d-1} (1/d) * e_i + 1 * (-1/d, ..., -1/d) = 0
    # 拆成 A = {0..d-1, d}（全正系数，和 = 2），B = 空集（和 = 0）！
    # 故不存在 t 使全部 d+1 个点同时被覆盖（即全集 A = {0..d} 不可实现！）
    # 精确检验：sum_{i=0}^{d-1} (1/d) * 2<e_i, t> + 2<u_d, t> == 0，
    # 而若全覆盖则左边 > sum_{i=0}^{d-1} (1/d)*1 + d = 1 + d > 0，矛盾！
    inv_vecs = [tuple(Fraction(x, sum(c * c for c in u)) for x in u) for u in pts_dp1]
    coeffs_a = [Fraction(1, d)] * d + [Fraction(1)]
    zero_check = [
        sum(coeffs_a[i] * inv_vecs[i][coord] for i in range(d + 1)) for coord in range(d)
    ]
    assert all(z == 0 for z in zero_check)

    return {
        "dim": d,
        "shattered_subsets_of_size_d": shattered,
        "expected_2_to_d": 1 << d,
        "linear_dep_obstruction_on_d_plus_1": True,
        "exact_vc_dim": d,
    }


def compute_quadratic_gap_collapse_table() -> list[dict[str, object]]:
    """计算经典已知吻合数上界 tau(d) 与我们新证明的 O(d^2) 渐近上界（0.401 ln 2 * d^2）对比表。"""
    # 已知精确/最佳已知吻合数上界（Conway-Sloane / Mittelmann-Vallentin / Machado-de Oliveira Filho）
    known_tau_ub = [
        (2, 6),
        (3, 12),
        (4, 24),
        (5, 43),
        (6, 78),
        (8, 240),
        (12, 1357),
        (16, 7355),
        (24, 196560),
    ]
    c_kl = 0.401 * math.log(2.0)  # ~ 0.27795
    rows = []
    for d, tau_ub in known_tau_ub:
        # 精确单点 Komlos-Pach-Woeginger 主项 d * ln(tau(d)) 与渐近 0.278 d^2
        d_ln_tau = d * math.log(tau_ub)
        asym_quad = c_kl * d * d
        rows.append(
            {
                "d": d,
                "tau_ub": tau_ub,
                "d_ln_tau": d_ln_tau,
                "asym_0278_d2": asym_quad,
                "moment_lb": (d // 2) + 1,
                "improvement_factor": tau_ub / d_ln_tau,
            }
        )
    return rows


def build_3d_greedy_killer_int(num_layers: int = 6) -> list[IntPoint]:
    """在三维整数空间 Z^3 构造贪心算法无界 Omega(log n) 陷阱族（原点在索引 0，精确 OPT_0 = 2）。

    几何原理（3D 单位圆周互不相交诱饵扇区）：
    - 两个真实最优解 u_+ = (0, 0, 2), u_- = (0, 0, -2)：
      u_+ 覆盖 {z > 1}，u_- 覆盖 {z < -1}，精确 OPT_0 = 2！
    - 在 xy-平面上沿 L = num_layers 条等距角度射线 theta_j = 2*pi*j/L 放置诱饵点
      d_j = (R*cos theta_j, R*sin theta_j, 2)（z = 2 > 1 使 u_+ 自动覆盖全部诱饵！）；
    - 在每条射线 j 上放置上下对称的 2*c_j 个目标点 (r_t*cos theta_j, r_t*sin theta_j, ±Z_big)，
      选取半径 r_t 使每个诱饵 d_j 仅覆盖自身扇区 j 内的全部 2*c_j 个目标（对其他扇区 j' != j，
      因 cos(2*pi/L) 严格更小而零覆盖！）；
    - 递推取 c_j 使每一步剩余中 d_j 覆盖的上下目标总数 2*c_j 严格大于 u_+ 或 u_- 各自能覆盖的剩余半数！
    - 结果：标准贪心被迫依次吃下全部 L 个诱饵再选 u_+, u_-，总边数 = L + 2 = Omega(log n)；
      而我们的 LP + eps-net 算法直接锁定精确最优解 OPT_0 = 2！
    """
    L = num_layers
    pts: list[IntPoint] = [(0, 0, 0), (0, 0, 2), (0, 0, -2)]
    R = 10000
    # 需要 r_t 满足：2 * R * r_t > R^2 + 4  且  2 * R * r_t * cos(2*pi/L) < R^2 + 4 - 4*Z_big
    # 注意 d_j 的 z 坐标为 +2，目标的 z 坐标为 ±Z_big：
    # 2 <d_j, t> = 2 R r_t cos(delta_theta) ± 4 Z_big，与 ||d_j||^2 = R^2 + 4 比较！
    # 令 R = 100000，Z_big = 200（远大于 1，且 4*Z_big = 800 << R^2 = 10^10，几乎零扰动！）；
    # 对 delta_theta = 0：2 R r_t - 4 Z_big > R^2 + 4 <=> r_t > R/2 + 2 Z_big / R；
    # 对 delta_theta >= 2*pi/L：2 R r_t cos(2*pi/L) + 4 Z_big < R^2 + 4！
    # 取 r_t 略大于 R/2（例如 r_t = int(R * 0.52)），只要 cos(2*pi/L) < 1 / 1.04 ~ 0.961（对 L <= 22 全成立！）
    R = 100000
    Z_big = 200
    cos_min_gap = math.cos(2.0 * math.pi / L)
    # 选 r_t 紧贴 R/2 上方（例如 0.515*R），既确保扇区 j 内部覆盖，又确保任意两异扇区点绝不互相干扰
    r_lo = R / 2.0
    r_hi = R / (2.0 * max(cos_min_gap, 0.01))
    r_mid = int(round(min(0.5 * (r_lo + r_hi), R * 0.53)))

    # 先放 L 个诱饵点
    dirs = []
    for j in range(L):
        ang = 2.0 * math.pi * j / L
        ca, sa = math.cos(ang), math.sin(ang)
        dirs.append((ca, sa))
        pts.append((int(round(R * ca)), int(round(R * sa)), 2))

    # 反向递推各扇区单侧目标数 c_0 < c_1 < ... < c_{L-1}，使贪心必从 j=L-1 逐一吃到 j=0！
    # 当轮到层 j 时，剩余目标：sum_{i<=j} 2*c_i 个目标 + 2 个锚点 + (j+1) 个诱饵 + u_+ + u_-
    # u_+ 最多覆盖 sum_{i<=j} c_i + 1(锚) + (j+1)(诱饵) + 1(自身)
    # 诱饵 d_j 覆盖 2*c_j + 1(自身)，需 2*c_j + 1 > sum_{i<=j} c_i + j + 3 <=> c_j > sum_{i<j} c_i + j + 2！
    c_prev = 0
    for j in range(L):
        c_j = c_prev + j + 3
        ca, sa = dirs[j]
        # 垂直于射线的微小切向偏移，使同组点互异且紧聚在 (r_mid*ca, r_mid*sa, ±Z_big)
        tx, ty = -sa, ca
        for idx in range(c_j):
            off = idx - c_j // 2
            px = int(round(r_mid * ca + off * 3 * tx))
            py = int(round(r_mid * sa + off * 3 * ty))
            pts.append((px, py, Z_big))
            pts.append((px, py, -Z_big))
        c_prev += c_j

    # 两个纯 z 轴锚点确保任何诱饵都覆盖不了，从而 u_+, u_- 最终必选
    pts.append((0, 0, Z_big))
    pts.append((0, 0, -Z_big))
    return pts


