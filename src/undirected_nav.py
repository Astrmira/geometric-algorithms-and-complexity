"""无向最少边严格可导航图（Minimum-Edge Undirected Strictly Navigable Graph）精确引擎。

模型（100% 零浮点、纯大整数与有理证书）：
- 输入：P = {p_0, ..., p_{n-1}} ⊂ Z^d，精确平方欧氏距离矩阵 d2[i][j] = ||p_i - p_j||_2^2。
- 决策变量：对每条无向候选边 e = (u, v)（u < v），设变量 x_e ∈ {0, 1}。
- 严格可导航约束：对每个有序对 (s, t)（s != t），至少选入一条与 s 关联的无向边 e = {s, u}，
  使得 d2[u][t] < d2[s][t]（允许 u = t，此时 d2[t][t] = 0 < d2[s][t]）。
- 目标：最小化无向总边数 sum_e x_e。

核心功能：
1. 自动提取必选边（Mandatory Edges：某有序对 (s, t) 仅能由唯一一条边 {s, t} 覆盖）；
2. 约简出真正存在决策耦合的残余超图约束（Residual Choice Constraints）；
3. 使用 HiGHS 求解精确 ILP 与 LP，并用纯有理数 Fraction 核验 LP 原始/对偶证书以及精确整数距离可导航性；
4. 检测 2D 最优无向可导航图是否包含交叉边（非平面性）或非 Gabriel / 非 Delaunay 边。
"""

from __future__ import annotations

from dataclasses import dataclass
from fractions import Fraction
from typing import Dict, List, Sequence, Set, Tuple

import numpy as np
from scipy.optimize import Bounds, LinearConstraint, linprog, milp
from scipy.sparse import csc_matrix

from src.exact_nav import IntPoint, pairwise_sq_dist_matrix


@dataclass(frozen=True)
class UndirectedNavResult:
    """无向最少边严格可导航图精确认证结果。"""

    n_points: int
    n_mandatory_edges: int
    n_residual_constraints: int
    lp_lower_cert: Fraction
    lp_upper_cert: Fraction
    lp_exact: bool
    opt_edges: int
    ilp_proven_optimal: bool
    edges: Tuple[Tuple[int, int], ...]
    mandatory_edges: Tuple[Tuple[int, int], ...]
    n_crossings_2d: int
    n_non_gabriel_edges: int


def edge_id_pair(u: int, v: int) -> Tuple[int, int]:
    return (u, v) if u < v else (v, u)


def verify_undirected_navigable(
    dist2: Sequence[Sequence[int]],
    edges: Sequence[Tuple[int, int]],
) -> Tuple[bool, List[Tuple[int, int]]]:
    """用精确大整数距离矩阵验证无向图是否满足全对严格可导航性。"""
    n = len(dist2)
    adj: List[List[int]] = [[] for _ in range(n)]
    for u, v in edges:
        if u == v:
            continue
        adj[u].append(v)
        adj[v].append(u)
    failures: List[Tuple[int, int]] = []
    for s in range(n):
        ds = dist2[s]
        ns = adj[s]
        for t in range(n):
            if s == t:
                continue
            dst = ds[t]
            if not any(dist2[u][t] < dst for u in ns):
                failures.append((s, t))
    return (len(failures) == 0), failures


def segments_strictly_cross_2d(
    p1: IntPoint, p2: IntPoint, p3: IntPoint, p4: IntPoint
) -> bool:
    """用纯大整数叉积严格判断 2D 开线段 (p1, p2) 与 (p3, p4) 是否真交叉（不含共享端点）。"""
    if p1 == p3 or p1 == p4 or p2 == p3 or p2 == p4:
        return False

    def cross(a: IntPoint, b: IntPoint, c: IntPoint) -> int:
        return (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])

    d1 = cross(p1, p2, p3)
    d2 = cross(p1, p2, p4)
    d3 = cross(p3, p4, p1)
    d4 = cross(p3, p4, p2)
    return (d1 * d2 < 0) and (d3 * d4 < 0)


def is_gabriel_edge(dist2: Sequence[Sequence[int]], u: int, v: int) -> bool:
    """用精确大整数判定无向边 (u, v) 是否为 Gabriel 边（直径开圆内无其他点：d2[u][w]+d2[v][w] >= d2[u][v]）。"""
    duv = dist2[u][v]
    n = len(dist2)
    for w in range(n):
        if w == u or w == v:
            continue
        if dist2[u][w] + dist2[v][w] < duv:
            return False
    return True


def build_undirected_cover_constraints(
    dist2: Sequence[Sequence[int]],
) -> Tuple[List[Tuple[int, int]], Set[Tuple[int, int]], List[Tuple[int, ...]]]:
    """构建无向可导航图的全局边索引、必选边集与去冗余后的残余覆盖约束。

    全流程 100% 零浮点：当最大距离平方严格小于 2^62 时使用精确 int64 矩阵向量化加速，
    否则自动回退至 Python 任意精度 int 逐项比较，结果与纯 Python 大整数逐位全等。
    """
    n = len(dist2)
    all_edges: List[Tuple[int, int]] = []
    e2idx: Dict[Tuple[int, int], int] = {}
    for u in range(n):
        for v in range(u + 1, n):
            e2idx[(u, v)] = len(all_edges)
            all_edges.append((u, v))

    max_d2 = max((max(row) for row in dist2), default=0)
    use_int64 = (n > 0) and (max_d2 < (1 << 61))

    mandatory: Set[Tuple[int, int]] = set()
    residual_set: Set[Tuple[int, ...]] = set()

    if use_int64:
        d2_arr = np.array(dist2, dtype=np.int64)
        sentinel = np.int64((1 << 62) - 1)
        d2_nodia = d2_arr.copy()
        np.fill_diagonal(d2_nodia, sentinel)
        min_d2 = np.min(d2_nodia, axis=0)
        # 无向边 {s, t} 必选 <=> s 是 t 的非严格最近邻 或 t 是 s 的非严格最近邻
        mand_mat = (d2_nodia == min_d2[None, :]) | (d2_nodia == min_d2[:, None])
        us_m, vs_m = np.where(np.triu(mand_mat, k=1))
        for u, v in zip(us_m.tolist(), vs_m.tolist()):
            mandatory.add((u, v))

        idx_all = np.arange(n)
        for s in range(n):
            ms = np.where(mand_mat[s])[0]
            if ms.size > 0:
                best_m = np.min(d2_arr[ms], axis=0)
                uncov = np.where((best_m >= d2_arr[s]) & (idx_all != s))[0]
            else:
                uncov = np.where(idx_all != s)[0]
            if uncov.size == 0:
                continue
            local_rows: List[Tuple[int, ...]] = []
            for t in uncov.tolist():
                cands_u = np.where(d2_arr[:, t] < d2_arr[s, t])[0].tolist()
                row = tuple(sorted(e2idx[edge_id_pair(s, u)] for u in cands_u if u != s))
                local_rows.append(row)
            # 先按源点做局部去超集（大幅缩小全局去冗余规模）
            local_uniq = sorted(set(local_rows), key=len)
            local_min: List[Set[int]] = []
            for row in local_uniq:
                rs = set(row)
                if not any(ms_set.issubset(rs) for ms_set in local_min):
                    local_min.append(rs)
                    residual_set.add(row)
    else:
        raw_rows: List[Tuple[int, ...]] = []
        for s in range(n):
            ds = dist2[s]
            for t in range(n):
                if s == t:
                    continue
                dst = ds[t]
                cands = [e2idx[edge_id_pair(s, u)] for u in range(n) if u != s and dist2[u][t] < dst]
                if len(cands) == 1:
                    mandatory.add(all_edges[cands[0]])
                raw_rows.append(tuple(sorted(cands)))

        mandatory_idx = {e2idx[e] for e in mandatory}
        for row in raw_rows:
            if any(eidx in mandatory_idx for eidx in row):
                continue
            residual_set.add(row)

    # 删除超集冗余约束（若 R1 是 R2 真子集，满足 R1 自动满足 R2）
    residual_list = sorted(residual_set, key=len)
    minimal_rows: List[Tuple[int, ...]] = []
    minimal_sets: List[Set[int]] = []
    for row in residual_list:
        rs = set(row)
        if not any(ms.issubset(rs) for ms in minimal_sets):
            minimal_rows.append(row)
            minimal_sets.append(rs)

    return all_edges, mandatory, minimal_rows


def solve_and_certify_undirected(
    points: Sequence[IntPoint],
    time_limit: float = 30.0,
) -> UndirectedNavResult:
    """精确求解并有理认证无向最少边严格可导航图。"""
    n = len(points)
    dist2 = pairwise_sq_dist_matrix(points)
    all_edges, mandatory, residual_rows = build_undirected_cover_constraints(dist2)
    n_edges = len(all_edges)
    e2idx = {e: idx for idx, e in enumerate(all_edges)}
    mandatory_sorted = tuple(sorted(mandatory))
    m_fixed = len(mandatory_sorted)

    if not residual_rows:
        ok, fails = verify_undirected_navigable(dist2, mandatory_sorted)
        assert ok, f"仅必选边却未通过校验: {fails[:5]}"
        crossings = 0
        if len(points[0]) == 2:
            for i in range(len(mandatory_sorted)):
                u1, v1 = mandatory_sorted[i]
                for j in range(i + 1, len(mandatory_sorted)):
                    u2, v2 = mandatory_sorted[j]
                    if segments_strictly_cross_2d(points[u1], points[v1], points[u2], points[v2]):
                        crossings += 1
        non_gab = sum(1 for (u, v) in mandatory_sorted if not is_gabriel_edge(dist2, u, v))
        return UndirectedNavResult(
            n_points=n,
            n_mandatory_edges=m_fixed,
            n_residual_constraints=0,
            lp_lower_cert=Fraction(m_fixed),
            lp_upper_cert=Fraction(m_fixed),
            lp_exact=True,
            opt_edges=m_fixed,
            ilp_proven_optimal=True,
            edges=mandatory_sorted,
            mandatory_edges=mandatory_sorted,
            n_crossings_2d=crossings,
            n_non_gabriel_edges=non_gab,
        )

    # 仅对出现在残余约束里的自由边建 LP/ILP，大幅加速！
    active_edge_ids = sorted({eid for row in residual_rows for eid in row})
    old2new = {old: new for new, old in enumerate(active_edge_ids)}
    n_vars = len(active_edge_ids)
    n_rows = len(residual_rows)

    mapped_rows: List[Tuple[int, ...]] = [tuple(old2new[eid] for eid in row) for row in residual_rows]
    cover_cols: List[List[int]] = [[] for _ in range(n_vars)]
    sp_r: List[int] = []
    sp_c: List[int] = []
    for ri, row in enumerate(mapped_rows):
        for ci in row:
            sp_r.append(ri)
            sp_c.append(ci)
            cover_cols[ci].append(ri)
    A = csc_matrix((np.ones(len(sp_r), dtype=np.float64), (sp_r, sp_c)), shape=(n_rows, n_vars))

    # 1. 原始与对偶 LP + 纯有理证书核验
    res_p = linprog(
        c=np.ones(n_vars, dtype=np.float64),
        A_ub=-A,
        b_ub=-np.ones(n_rows, dtype=np.float64),
        bounds=(0.0, 1.0),
        method="highs",
    )
    assert res_p.success, f"无向 LP 原始求解失败: {res_p.message}"
    # 注意上界 x <= 1 对最小集合覆盖（非负约束）在最优解处自然满足，故对偶仍为 max 1^T y s.t. A^T y <= 1, y >= 0
    res_d = linprog(
        c=-np.ones(n_rows, dtype=np.float64),
        A_ub=A.T.tocsc(),
        b_ub=np.ones(n_vars, dtype=np.float64),
        bounds=(0.0, None),
        method="highs",
    )
    assert res_d.success, f"无向 LP 对偶求解失败: {res_d.message}"

    y_raw = [
        Fraction(0) if v <= 0.0 else Fraction.from_float(float(v)).limit_denominator(10**7)
        for v in res_d.x
    ]
    max_col = max((sum((y_raw[ri] for ri in col_r), Fraction(0)) for col_r in cover_cols), default=Fraction(0))
    y_cert = [q / max_col for q in y_raw] if max_col > 1 else y_raw
    for col_r in cover_cols:
        assert sum((y_cert[ri] for ri in col_r), Fraction(0)) <= 1
    lp_lb = Fraction(m_fixed) + sum(y_cert, Fraction(0))

    x_raw = [
        Fraction(0) if v <= 0.0 else Fraction.from_float(float(v)).limit_denominator(10**7)
        for v in res_p.x
    ]
    min_row = min(sum((x_raw[ci] for ci in row), Fraction(0)) for row in mapped_rows)
    x_cert = [p / min_row for p in x_raw] if min_row < 1 else x_raw
    for row in mapped_rows:
        assert sum((x_cert[ci] for ci in row), Fraction(0)) >= 1
    lp_ub = Fraction(m_fixed) + sum(x_cert, Fraction(0))
    assert lp_lb <= lp_ub

    # 2. 精确 ILP 求解 + 精确整数距离全对核验
    res_ilp = milp(
        c=np.ones(n_vars, dtype=np.float64),
        integrality=np.ones(n_vars, dtype=np.int8),
        bounds=Bounds(0.0, 1.0),
        constraints=LinearConstraint(A, lb=np.ones(n_rows, dtype=np.float64), ub=np.inf),
        options={"mip_rel_gap": 0.0, "time_limit": time_limit},
    )
    assert res_ilp.x is not None, f"无向 ILP 失败: {res_ilp.message}"
    chosen_extra = [all_edges[active_edge_ids[ci]] for ci, v in enumerate(res_ilp.x) if v > 0.5]
    final_edges = tuple(sorted(set(mandatory_sorted) | set(chosen_extra)))
    ok, fails = verify_undirected_navigable(dist2, final_edges)
    assert ok, f"无向 ILP 解未通过精确整数全对可导航校验！漏对：{fails[:5]}"

    crossings = 0
    if len(points[0]) == 2:
        for i in range(len(final_edges)):
            u1, v1 = final_edges[i]
            for j in range(i + 1, len(final_edges)):
                u2, v2 = final_edges[j]
                if segments_strictly_cross_2d(points[u1], points[v1], points[u2], points[v2]):
                    crossings += 1
    non_gab = sum(1 for (u, v) in final_edges if not is_gabriel_edge(dist2, u, v))

    return UndirectedNavResult(
        n_points=n,
        n_mandatory_edges=m_fixed,
        n_residual_constraints=n_rows,
        lp_lower_cert=lp_lb,
        lp_upper_cert=lp_ub,
        lp_exact=(lp_lb == lp_ub),
        opt_edges=len(final_edges),
        ilp_proven_optimal=(res_ilp.status == 0),
        edges=final_edges,
        mandatory_edges=mandatory_sorted,
        n_crossings_2d=crossings,
        n_non_gabriel_edges=non_gab,
    )
