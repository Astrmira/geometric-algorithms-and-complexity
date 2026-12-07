"""精确大整数几何引擎：零浮点误差的欧氏可导航覆盖判定与校验器。

核心铁律：
1. 所有输入坐标均为 Python 任意精度整数（int），或由精确有理数通分后的整数。
2. 距离比较一律基于精确平方欧氏距离：
       ||t - u||^2 < ||t - s||^2
   彻底避免开根号与任何浮点舍入噪声。
"""

from __future__ import annotations

from dataclasses import dataclass
from fractions import Fraction
from typing import Sequence


IntPoint = tuple[int, ...]


def scale_rational_points_to_int(
    points: Sequence[Sequence[int | Fraction]],
) -> tuple[list[IntPoint], int]:
    """将有理坐标点集无损缩放为纯整数坐标点集。

    由于欧氏距离的严格大小次序在正标量放缩下完全不变，
    将所有坐标乘以公共最小公倍数即可在纯整数域上零误差计算。
    """
    from math import lcm

    denom = 1
    for pt in points:
        for x in pt:
            if isinstance(x, Fraction):
                denom = lcm(denom, x.denominator)
    int_points: list[IntPoint] = []
    for pt in points:
        scaled = []
        for x in pt:
            if isinstance(x, Fraction):
                scaled.append(x.numerator * (denom // x.denominator))
            else:
                scaled.append(int(x) * denom)
        int_points.append(tuple(scaled))
    return int_points, denom


def sq_dist_exact(p: IntPoint, q: IntPoint) -> int:
    """精确计算两个整数向量之间的平方欧氏距离。"""
    if len(p) != len(q):
        raise ValueError(f"向量维度不一致：{len(p)} vs {len(q)}")
    total = 0
    for a, b in zip(p, q):
        diff = a - b
        total += diff * diff
    return total


def pairwise_sq_dist_matrix(points: Sequence[IntPoint]) -> list[list[int]]:
    """构建 n x n 的精确整数平方欧氏距离矩阵。"""
    n = len(points)
    dist = [[0] * n for _ in range(n)]
    for i in range(n):
        pi = points[i]
        for j in range(i + 1, n):
            d2 = sq_dist_exact(pi, points[j])
            dist[i][j] = d2
            dist[j][i] = d2
    return dist


@dataclass(frozen=True)
class LocalCoverInstance:
    """单起点 s 的自诱导半空间覆盖实例（0/1 精确覆盖矩阵）。

    属性说明：
    - source: 起点索引 s
    - candidates: 候选出邻居索引列表（默认 P \\ {s}）
    - targets: 待覆盖目标索引列表（默认 P \\ {s}）
    - cover_rows: 列表长度为 len(targets)，cover_rows[ti] 是所有能严格覆盖 targets[ti] 的候选索引位置（0..len(candidates)-1）
    - cover_cols: 列表长度为 len(candidates)，cover_cols[ci] 是候选 candidates[ci] 能严格覆盖的目标位置集合
    """

    source: int
    candidates: tuple[int, ...]
    targets: tuple[int, ...]
    cover_rows: tuple[tuple[int, ...], ...]
    cover_cols: tuple[frozenset[int], ...]

    @property
    def num_candidates(self) -> int:
        return len(self.candidates)

    @property
    def num_targets(self) -> int:
        return len(self.targets)


def build_local_cover(
    dist2: Sequence[Sequence[int]],
    source: int,
) -> LocalCoverInstance:
    """基于精确平方距离矩阵，构造单起点 source 的自诱导半空间覆盖实例。

    规则：候选邻居 u 严格覆盖目标 t 当且仅当 dist2[u][t] < dist2[source][t]。
    注意：当 u == t 时，dist2[t][t] = 0；只要点集互异（dist2[source][t] > 0），u = t 必然覆盖 t。
    """
    n = len(dist2)
    others = tuple(i for i in range(n) if i != source)
    m = len(others)
    cover_rows_list: list[list[int]] = [[] for _ in range(m)]
    cover_cols_list: list[set[int]] = [set() for _ in range(m)]

    for ti, t in enumerate(others):
        d_st = dist2[source][t]
        for ci, u in enumerate(others):
            if dist2[u][t] < d_st:
                cover_rows_list[ti].append(ci)
                cover_cols_list[ci].add(ti)

    return LocalCoverInstance(
        source=source,
        candidates=others,
        targets=others,
        cover_rows=tuple(tuple(r) for r in cover_rows_list),
        cover_cols=tuple(frozenset(c) for c in cover_cols_list),
    )


def verify_local_neighborhood(
    dist2: Sequence[Sequence[int]],
    source: int,
    out_neighbors: Sequence[int],
) -> tuple[bool, list[int]]:
    """精确校验给定出邻居集合 out_neighbors 是否为起点 source 的合法严格可导航邻域。

    返回 (是否合法, 未被覆盖的目标点索引列表)。
    """
    n = len(dist2)
    nbrs = set(out_neighbors)
    nbrs.discard(source)
    uncovered: list[int] = []
    for t in range(n):
        if t == source:
            continue
        d_st = dist2[source][t]
        ok = any(dist2[u][t] < d_st for u in nbrs)
        if not ok:
            uncovered.append(t)
    return (len(uncovered) == 0), uncovered


def verify_full_navigable_graph(
    dist2: Sequence[Sequence[int]],
    adj: Sequence[Sequence[int]],
) -> tuple[bool, list[tuple[int, int]]]:
    """精确校验有向图邻接表 adj 是否对全图所有有序点对严格可导航。

    返回 (是否合法, 失败的 (s, t) 点对列表)。
    """
    n = len(dist2)
    if len(adj) != n:
        raise ValueError(f"邻接表长度 {len(adj)} 与点数 {n} 不一致")
    failures: list[tuple[int, int]] = []
    for s in range(n):
        ok, uncovered = verify_local_neighborhood(dist2, s, adj[s])
        if not ok:
            for t in uncovered:
                failures.append((s, t))
    return (len(failures) == 0), failures


def check_covering_point_set_properties(
    dist2: Sequence[Sequence[int]],
    element_ids: Sequence[int],
    set_ids: Sequence[int],
    solution_ids: Sequence[int],
    centroid_id: int,
    incidences: Sequence[set[int]],
) -> dict[str, list[str]]:
    """逐条精确检查点集是否满足 Conway 等人（2507.13296 §5.1）的 4 条覆盖点集性质。

    参数说明：
    - element_ids: 元素点索引列表，对应元素 0..n_elem-1
    - set_ids: 集合点索引列表，对应集合 0..n_set-1
    - solution_ids: 解点索引列表 P_SC
    - centroid_id: 中心点 c 的索引
    - incidences: 长度为 len(element_ids)，incidences[i] 为包含元素 i 的集合下标（0..len(set_ids)-1）
    """
    n_total = len(dist2)
    all_ids = set(range(n_total))
    elem_set = set(element_ids)
    set_set = set(set_ids)
    sol_set = set(solution_ids)
    non_sol_non_c = elem_set | set_set

    violations: dict[str, list[str]] = {
        "prop1_centroid_nearest": [],
        "prop2_sets_closer_than_sol": [],
        "prop3_elem_exact_cover": [],
        "prop4_sol_closer_than_other": [],
    }

    # 性质 1：c 是每个解点的唯一最近邻
    for p in solution_ids:
        d_pc = dist2[p][centroid_id]
        for q in all_ids:
            if q == p or q == centroid_id:
                continue
            if not (d_pc < dist2[p][q]):
                violations["prop1_centroid_nearest"].append(
                    f"解点 {p} 到 c 的距离平方 {d_pc} 未严格小于到点 {q} 的 {dist2[p][q]}"
                )
                if len(violations["prop1_centroid_nearest"]) >= 5:
                    break
        if len(violations["prop1_centroid_nearest"]) >= 5:
            break

    # 性质 2：任意两集合点间距离严格小于集合点到解点的距离
    for si in set_ids:
        for sj in set_ids:
            d_ij = dist2[si][sj]
            for p in solution_ids:
                if not (d_ij < dist2[si][p]):
                    violations["prop2_sets_closer_than_sol"].append(
                        f"集合点 {si},{sj} 距离平方 {d_ij} 未严格小于到解点 {p} 的 {dist2[si][p]}"
                    )
                    break
            if len(violations["prop2_sets_closer_than_sol"]) >= 5:
                break
        if len(violations["prop2_sets_closer_than_sol"]) >= 5:
            break

    # 性质 3：从解点出发严格靠近元素点 p_i，当且仅当目标为 p_i 本身或包含 i 的集合点
    set_idx_to_id = {j: sid for j, sid in enumerate(set_ids)}
    for ei, pid in enumerate(element_ids):
        allowed = {pid} | {set_idx_to_id[j] for j in incidences[ei]}
        for p in solution_ids:
            d_pe = dist2[p][pid]
            for q in all_ids:
                strictly_closer = dist2[q][pid] < d_pe
                should_cover = q in allowed
                if strictly_closer != should_cover:
                    role = (
                        "其他解点"
                        if q in sol_set
                        else ("中心点 c" if q == centroid_id else ("集合点" if q in set_set else "元素点"))
                    )
                    violations["prop3_elem_exact_cover"].append(
                        f"元素 {ei}(点 {pid})，从解点 {p} 出发：点 {q}({role}) "
                        f"d2(q,e)={dist2[q][pid]} vs d2(p,e)={d_pe}，"
                        f"期望覆盖={should_cover}，实际覆盖={strictly_closer}"
                    )
                    if len(violations["prop3_elem_exact_cover"]) >= 5:
                        break
            if len(violations["prop3_elem_exact_cover"]) >= 5:
                break
        if len(violations["prop3_elem_exact_cover"]) >= 5:
            break

    # 性质 4：任意两解点间距离严格小于解点到元素点或集合点的距离
    for p in solution_ids:
        for p2 in solution_ids:
            d_pp2 = dist2[p][p2]
            for q in non_sol_non_c:
                if not (d_pp2 < dist2[p][q]):
                    violations["prop4_sol_closer_than_other"].append(
                        f"解点 {p},{p2} 距离平方 {d_pp2} 未严格小于到点 {q} 的 {dist2[p][q]}"
                    )
                    break
            if len(violations["prop4_sol_closer_than_other"]) >= 5:
                break
        if len(violations["prop4_sol_closer_than_other"]) >= 5:
            break

    return violations
