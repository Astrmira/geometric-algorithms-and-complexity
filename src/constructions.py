"""纯整数/有理数几何归约构造库。

包含四类核心精确构造：
1. 极简单起点纯整数归约（E_k-Vertex Cover -> {0, 1, f} 欧氏点集，f = ceil(sqrt(k+1))）；
2. Conway 等人（arXiv:2507.13296 §5.3）完整四类点 Covering Point Set（精确有理/整数化版本）；
3. 两种整数 JL 降维对比：
   - 联合投影（复现原文把解点一起投影导致的 Property 3 漏洞）；
   - 正交球面码修补投影（只投影元素与集合点到 d1 = O(k^2 log n) 维，在正交子空间放置 c 与球面码解点）；
4. 直径为 2 的棋盘图 0/1 欧氏归约（作为全图 OPT 精确校准基准）。
"""

from __future__ import annotations

from dataclasses import dataclass
from fractions import Fraction
from itertools import combinations
from math import isqrt
import random
from typing import Sequence

from src.exact_nav import IntPoint, scale_rational_points_to_int


def ceil_sqrt(n: int) -> int:
    """精确整数向上取整平方根，绝不使用浮点 math.sqrt。"""
    if n <= 0:
        return 0
    r = isqrt(n)
    return r if r * r == n else r + 1


def complete_k_uniform_hypergraph(num_vertices: int, k: int) -> list[tuple[int, ...]]:
    """生成完全 k-一致超图 K_v^{(k)} 的全部超边列表。

    理论性质：
    - 最小点覆盖数 OPT = v - k + 1（任意留 k-1 个点不选都无法构成超边）；
    - 标准 LP 分数最优值 LP* = v / k（每个顶点取 1/k）；
    - 标准 LP 整数间隙 = k * (v - k + 1) / v，随 v 增大单调趋近于 k。
    """
    if k < 1 or k > num_vertices:
        raise ValueError(f"非法参数：num_vertices={num_vertices}, k={k}")
    return [tuple(edge) for edge in combinations(range(num_vertices), k)]


@dataclass(frozen=True)
class SingleSourceHypergraphEmbedding:
    """极简单起点纯整数 E_k-Vertex Cover 欧氏嵌入结果。"""

    points: list[IntPoint]
    source_id: int
    set_ids: tuple[int, ...]
    element_ids: tuple[int, ...]
    f_param: int
    k_uniform: int


def build_minimal_hypergraph_vc_instance(
    num_vertices: int,
    hyperedges: Sequence[Sequence[int]],
    f_param: int | None = None,
) -> SingleSourceHypergraphEmbedding:
    """构造极简纯整数 {0, 1, f} 单起点欧氏点集，使 OPT_s(P) 严格等于超图最小点覆盖数。

    记 m = num_vertices（对应集合点），n = len(hyperedges)（对应元素点），
    每条超边大小均为 k（k-一致超图）。
    坐标空间维数为 m + n + 2：
    - 起点 s = e_{m+n+1}
    - 集合点 p_v = e_v + e_{m+n}               （v in [0..m-1]）
    - 元素点 p_e = f * e_{m+e} + sum_{v in e} e_v  （e in [0..n-1]）
    默认取 f = ceil_sqrt(k + 1)（满足 2 f^2 + 2 > f^2 + k + 1）。
    """
    m = num_vertices
    n = len(hyperedges)
    if n == 0:
        raise ValueError("超边列表不能为空")
    k_vals = {len(e) for e in hyperedges}
    if len(k_vals) != 1:
        raise ValueError(f"当前极简构造要求 k-一致超图，检测到多种超边大小：{k_vals}")
    k = next(iter(k_vals))
    if f_param is None:
        f_param = ceil_sqrt(k + 1)

    dim = m + n + 2
    points: list[IntPoint] = []

    # 索引 0：起点 s
    s_vec = [0] * dim
    s_vec[m + n + 1] = 1
    points.append(tuple(s_vec))

    # 索引 1..m：集合点（对应超图顶点）
    set_ids: list[int] = []
    for v in range(m):
        vec = [0] * dim
        vec[v] = 1
        vec[m + n] = 1
        set_ids.append(len(points))
        points.append(tuple(vec))

    # 索引 m+1..m+n：元素点（对应超边）
    element_ids: list[int] = []
    for ei, edge in enumerate(hyperedges):
        vec = [0] * dim
        vec[m + ei] = f_param
        for v in edge:
            vec[v] = 1
        element_ids.append(len(points))
        points.append(tuple(vec))

    return SingleSourceHypergraphEmbedding(
        points=points,
        source_id=0,
        set_ids=tuple(set_ids),
        element_ids=tuple(element_ids),
        f_param=f_param,
        k_uniform=k,
    )


@dataclass(frozen=True)
class CoveringPointSetEmbedding:
    """完整四类点 Covering Point Set 的精确整数嵌入结果。"""

    points: list[IntPoint]
    element_ids: tuple[int, ...]
    set_ids: tuple[int, ...]
    solution_ids: tuple[int, ...]
    centroid_id: int
    incidences: tuple[set[int], ...]
    dim: int
    scale_factor: int
    description: str


def build_conway_covering_point_set(
    num_sets: int,
    incidences: Sequence[set[int]],
    num_solutions: int,
    f_param: int | None = None,
    use_improved_f: bool = False,
) -> CoveringPointSetEmbedding:
    """构造 Conway 等人（2507.13296 §5.3）完整四类点覆盖点集的精确整数版。

    说明：
    - 原文解点使用 1/2 * e_c + sqrt(0.65) * e_sol，其中 ||l||^2 = 0.25 + 0.65 = 0.90；
    - 为保证 100% 精确整数坐标（零无理数），用有理数 4/5 替代 sqrt(0.65)，
      则 ||l||^2 = 0.25 + 0.64 = 0.89，两解点间距平方 = 1.28 > 0.89，且 0.89 < 1.00，
      全部 4 条 Covering Point Set 性质及间隙结构与原文完全等价！
    - 乘以公共分母 10 后成为纯整数坐标。
    - use_improved_f=False 时使用原文 f = k；True 时使用我们改进的 f = ceil_sqrt(k + 2)。
    """
    m = num_sets
    n = len(incidences)
    max_freq = max(len(s) for s in incidences)
    if f_param is None:
        f_param = ceil_sqrt(max_freq + 2) if use_improved_f else max_freq

    # 坐标总维数：m (集合) + n (元素) + 1 (公共集合轴) + 1 (中心轴 c) + num_solutions (解点私有轴)
    dim = m + n + 2 + num_solutions
    c_axis = m + n + 1
    set_common_axis = m + n

    rat_points: list[list[Fraction]] = []

    # 1. 元素点
    element_ids: list[int] = []
    for ei, inc in enumerate(incidences):
        vec = [Fraction(0)] * dim
        vec[m + ei] = Fraction(f_param)
        for j in inc:
            vec[j] = Fraction(1)
        element_ids.append(len(rat_points))
        rat_points.append(vec)

    # 2. 集合点
    set_ids: list[int] = []
    for j in range(m):
        vec = [Fraction(0)] * dim
        vec[j] = Fraction(1)
        vec[set_common_axis] = Fraction(1)
        set_ids.append(len(rat_points))
        rat_points.append(vec)

    # 3. 中心点 c
    c_vec = [Fraction(0)] * dim
    c_vec[c_axis] = Fraction(1)
    centroid_id = len(rat_points)
    rat_points.append(c_vec)

    # 4. 解点 P_SC
    solution_ids: list[int] = []
    for r in range(num_solutions):
        vec = [Fraction(0)] * dim
        vec[c_axis] = Fraction(1, 2)
        vec[m + n + 2 + r] = Fraction(4, 5)
        solution_ids.append(len(rat_points))
        rat_points.append(vec)

    int_points, scale = scale_rational_points_to_int(rat_points)
    tag = f"改进系数 f={f_param}" if use_improved_f else f"原文系数 f={f_param}"
    return CoveringPointSetEmbedding(
        points=int_points,
        element_ids=tuple(element_ids),
        set_ids=tuple(set_ids),
        solution_ids=tuple(solution_ids),
        centroid_id=centroid_id,
        incidences=tuple(set(s) for s in incidences),
        dim=dim,
        scale_factor=scale,
        description=f"精确整数版 Conway 覆盖点集（{tag}，m={m}, n={n}, |P_SC|={num_solutions}）",
    )


def _rademacher_project_int(
    points: Sequence[IntPoint],
    target_dim: int,
    seed: int,
) -> list[IntPoint]:
    """纯整数 Rademacher 随机投影（矩阵元素全为 +1 / -1）。

    注意：统一省略 1/sqrt(target_dim) 因子不改变任何平方欧氏距离的严格大小次序！
    """
    rng = random.Random(seed)
    src_dim = len(points[0])
    # 生成 target_dim x src_dim 的 +/-1 投影矩阵
    proj = [[1 if rng.getrandbits(1) else -1 for _ in range(src_dim)] for _ in range(target_dim)]
    projected: list[IntPoint] = []
    for pt in points:
        # 仅累加非零坐标以加速稀疏高维向量投影
        nz = [(idx, val) for idx, val in enumerate(pt) if val != 0]
        out = tuple(sum(row[idx] * val for idx, val in nz) for row in proj)
        projected.append(out)
    return projected


def project_naive_joint_jl(
    base: CoveringPointSetEmbedding,
    target_dim: int,
    seed: int = 42,
) -> CoveringPointSetEmbedding:
    """按原文思路将全部四类点（含所有解点）一起送入纯整数 JL 投影。

    预期现象：因为不同解点投影后到同一元素点的距离失真方向不同，
    会破坏 Covering Point Set 的 Property (3)（解点互相覆盖元素点）。
    """
    proj_pts = _rademacher_project_int(base.points, target_dim=target_dim, seed=seed)
    return CoveringPointSetEmbedding(
        points=proj_pts,
        element_ids=base.element_ids,
        set_ids=base.set_ids,
        solution_ids=base.solution_ids,
        centroid_id=base.centroid_id,
        incidences=base.incidences,
        dim=target_dim,
        scale_factor=base.scale_factor,
        description=f"原文联合 JL 整数投影（目标维数 d={target_dim}, seed={seed}）",
    )


def build_orthogonal_repaired_low_dim_embedding(
    num_sets: int,
    incidences: Sequence[set[int]],
    num_solutions: int,
    d1: int,
    d2: int,
    f_param: int | None = None,
    seed: int = 42,
) -> CoveringPointSetEmbedding:
    """我们的正交球面码修补构造（纯整数低维欧氏嵌入，彻底消除 Property 3 解点漏洞！）。

    核心思想（详见 notes/01_conway_theorem9_anatomy.md 洞察 B）：
    1. 仅将元素点与集合点（存在于 m + n + 1 维中）用纯整数 Rademacher 矩阵投影到 R^{d1}；
       若除以 sqrt(d1)，则与原几何的平方距离比例为 1/d1。
       为保持全程纯整数，我们反过来把所有投影后的坐标不除 sqrt(d1)，
       而是在正交轴（中心轴 c 与解点球面码轴 R^{d2}）上精确乘以相应整数比例因子！
    2. 设 d1 维投影后的元素/集合点坐标记为 y_p in Z^{d1}（其真实缩放平方范数为 ||y_p||^2 / d1）。
       为了完全消除分母与平方根：
       - 选择正交子空间 R^{1} x R^{d2}，在 R^{d2} 中生成 num_solutions 个等范数 Rademacher 向量
         u_r in {+1, -1}^{d2}，满足 ||u_r||^2 = d2 严格恒相等！
       - 为让正交轴长度匹配缩放后的投影空间，令：
         * 在 R^{d1} 中，元素/集合点坐标乘以整数 A_proj（使有效系数为 A_proj^2 * d1）；
         * 在中心轴 c 上，c 取整数 C_val，解点取 C_val / 2；
         * 在球面码轴 R^{d2} 上，解点取整数 B_sol * u_r。
       - 只需满足精确有理比例关系：
         * c 的有效平方范数 = C_val^2 = 1 * (A_proj^2 * d1)
         * 解点在 c 轴贡献 = (C_val / 2)^2 = 0.25 * (A_proj^2 * d1)
         * 解点在球面码轴贡献 = B_sol^2 * d2 = 0.64 * (A_proj^2 * d1)
       - 只要选 d1 = s1^2, d2 = s2^2（两个完全平方数！），或利用 4 维平方和展开，
         这里选取完全平方数 d1 = s1^2, d2 = s2^2（对任意目标维数向上取最近完全平方数，
         渐近阶完全不变！）即可让全部坐标 100% 精确为整数！
         令 A_proj = 10 * s2，则：
         * 基准单位平方 = A_proj^2 * d1 = 100 * s1^2 * s2^2
         * C_val = 10 * s1 * s2  （=> C_val^2 = 100 * s1^2 * s2^2，且 C_val/2 = 5 * s1 * s2 为整数！）
         * B_sol = 8 * s1        （=> B_sol^2 * d2 = 64 * s1^2 * s2^2 = 0.64 * 基准单位平方！）
       - 检验所有精确平方距离（除以基准单位平方 100*s1^2*s2^2 后）：
         * 任意解点 l_r 到任意元素点 p_i：||y_{p_i}||^2 / d1 + 0.25 + 0.64 = ||y_{p_i}||^2 / d1 + 0.89，
           对所有 r 严格完全相等，零失真！
         * 中心 c 到元素点 p_i：||y_{p_i}||^2 / d1 + 1.00，无条件严格大于 0.89！
         * 解点 l_r 到 c：0.25 + 0.64 = 0.89！
         * 两不同解点 l_r, l_{r'}：0.64 * ||u_r - u_{r'}||^2 / d2 = 1.28 * (1 - <u_r, u_{r'}> / d2)！
    """
    m = num_sets
    n = len(incidences)
    max_freq = max(len(s) for s in incidences)
    if f_param is None:
        f_param = ceil_sqrt(max_freq + 2)

    # 向上取最近的完全平方数以确保 100% 精确整数缩放（零开方）
    s1 = ceil_sqrt(d1)
    s2 = ceil_sqrt(d2)
    d1_sq = s1 * s1
    d2_sq = s2 * s2

    # 1. 先构造仅含元素点与集合点的原始子空间（维数 m + n + 1）
    base_dim = m + n + 1
    base_pts: list[IntPoint] = []
    element_ids: list[int] = []
    for ei, inc in enumerate(incidences):
        vec = [0] * base_dim
        vec[m + ei] = f_param
        for j in inc:
            vec[j] = 1
        element_ids.append(len(base_pts))
        base_pts.append(tuple(vec))

    set_ids: list[int] = []
    for j in range(m):
        vec = [0] * base_dim
        vec[j] = 1
        vec[m + n] = 1
        set_ids.append(len(base_pts))
        base_pts.append(tuple(vec))

    # 2. 对元素点与集合点执行纯整数 Rademacher 投影到 R^{d1_sq}
    proj_base = _rademacher_project_int(base_pts, target_dim=d1_sq, seed=seed)

    # 3. 精确整数缩放因子
    a_proj = 10 * s2
    c_val = 10 * s1 * s2
    c_half = 5 * s1 * s2
    b_sol = 8 * s1

    total_dim = d1_sq + 1 + d2_sq
    zero_d1 = (0,) * d1_sq
    zero_d2 = (0,) * d2_sq

    full_points: list[IntPoint] = []
    # 放置投影后的元素点与集合点
    for y in proj_base:
        scaled_y = tuple(v * a_proj for v in y)
        full_points.append(scaled_y + (0,) + zero_d2)

    # 放置正交中心点 c
    centroid_id = len(full_points)
    full_points.append(zero_d1 + (c_val,) + zero_d2)

    # 在正交子空间 R^{d2_sq} 中生成近似正交的等范数 Rademacher 球面码解点
    # 要求任意两不同码字内积满足 <u_r, u_r'> / d2_sq <= 0.2（从而距离平方 >= 1.28 * 0.8 = 1.024 > 0.89）
    rng = random.Random(seed + 10007)
    codewords: list[tuple[int, ...]] = []
    max_inner = (d2_sq * 2) // 10  # |<u, v>| <= 0.2 * d2_sq
    attempts = 0
    while len(codewords) < num_solutions:
        attempts += 1
        if attempts > num_solutions * 500 + 10000:
            raise RuntimeError(
                f"在 d2={d2_sq} 中未能采出 {num_solutions} 个满足近正交条件的球面码，请增大 d2"
            )
        cand = tuple(1 if rng.getrandbits(1) else -1 for _ in range(d2_sq))
        # 同时约束上下界，保证解点间距落在 [1.024, 1.536]（严格大于 0.89 且小于集合点到解点的 ~2.89）
        if all(abs(sum(a * b for a, b in zip(cand, prev))) <= max_inner for prev in codewords):
            codewords.append(cand)

    solution_ids: list[int] = []
    for u in codewords:
        sol_tail = tuple(b_sol * val for val in u)
        solution_ids.append(len(full_points))
        full_points.append(zero_d1 + (c_half,) + sol_tail)

    return CoveringPointSetEmbedding(
        points=full_points,
        element_ids=tuple(element_ids),
        set_ids=tuple(set_ids),
        solution_ids=tuple(solution_ids),
        centroid_id=centroid_id,
        incidences=tuple(set(s) for s in incidences),
        dim=total_dim,
        scale_factor=10 * s1 * s2,
        description=(
            f"正交球面码修补纯整数低维构造（f={f_param}, d1={d1_sq}, d2={d2_sq}, "
            f"总维数 d={total_dim}, seed={seed}）"
        ),
    )


def build_rook_graph_diameter2_instance(q: int) -> tuple[list[IntPoint], int, int, int]:
    """构造 q x q 棋盘图（直径为 2）的 0/1 欧氏精确归约点集。

    返回 (points, source_id, num_vertices, num_edges)：
    - n = q^2 个顶点，m = q^2 * (q - 1) 条边；
    - 全图理论最优有向边数 OPT_nav = 2m + n + q；
    - 特殊点 s（索引 n）的单起点最优出度 = q，LP 分数下界 = q^2 / (2q - 1)，2-packing 下界 = 1。
    """
    n = q * q
    edges: list[tuple[int, int]] = []
    adj_deg = [0] * n
    for r1 in range(q):
        for c1 in range(q):
            u = r1 * q + c1
            for r2 in range(q):
                for c2 in range(q):
                    v = r2 * q + c2
                    if u < v and (r1 == r2 or c1 == c2):
                        edges.append((u, v))
                        adj_deg[u] += 1
                        adj_deg[v] += 1

    m = len(edges)
    # 维数分配：m 条边维 + 每个原顶点补 (n - deg(u)) 个私有维 + 特殊点 s 的 n 个私有维
    priv_offsets: list[int] = []
    cur = m
    for u in range(n):
        priv_offsets.append(cur)
        cur += n - adj_deg[u]
    s_offset = cur
    dim = cur + n

    pts_mut = [[0] * dim for _ in range(n + 1)]
    for ei, (u, v) in enumerate(edges):
        pts_mut[u][ei] = 1
        pts_mut[v][ei] = 1
    for u in range(n):
        start = priv_offsets[u]
        for k in range(n - adj_deg[u]):
            pts_mut[u][start + k] = 1
    for k in range(n):
        pts_mut[n][s_offset + k] = 1

    points = [tuple(row) for row in pts_mut]
    return points, n, n, m


def petersen_graph() -> tuple[int, list[tuple[int, int]]]:
    """生成经典 Petersen 图（10 顶点、15 条边，无三角形，最小点覆盖=6，LP=5）。"""
    outer = [(i, (i + 1) % 5) for i in range(5)]
    inner = [(5 + i, 5 + (i + 2) % 5) for i in range(5)]
    spokes = [(i, 5 + i) for i in range(5)]
    return 10, outer + inner + spokes


def random_low_overlap_k_hypergraph(
    num_vertices: int,
    target_edges: int,
    k: int,
    seed: int = 42,
) -> list[tuple[int, ...]]:
    """生成低交集 k-一致超图：任意两条不同超边至多共享 floor(k / 2) 个顶点。

    几何意义：此类超图不需要为每条超边分配私有维度，可直接通过重心嵌入
    100% 无损放入仅 d = num_vertices + 1 维纯整数欧氏空间！
    """
    rng = random.Random(seed)
    max_overlap = k // 2
    edges: list[tuple[int, ...]] = []
    edge_sets: list[frozenset[int]] = []
    attempts = 0
    max_attempts = target_edges * 200 + 5000
    while len(edges) < target_edges and attempts < max_attempts:
        attempts += 1
        cand = tuple(sorted(rng.sample(range(num_vertices), k)))
        cand_set = frozenset(cand)
        if all(len(cand_set & prev) <= max_overlap for prev in edge_sets):
            edges.append(cand)
            edge_sets.append(cand_set)
    return edges


@dataclass(frozen=True)
class BarycentricEmbedding:
    """仅 d = v + 1 维的压缩纯整数重心嵌入结果。"""

    points: list[IntPoint]
    source_id: int
    set_ids: tuple[int, ...]
    element_ids: tuple[int, ...]
    dim: int
    k_uniform: int
    max_edge_overlap: int
    is_exact_vc_reduction: bool  # 当 max_edge_overlap <= k // 2 时 100% 精确无元素互覆盖


def build_barycentric_low_dim_embedding(
    num_vertices: int,
    hyperedges: Sequence[Sequence[int]],
) -> BarycentricEmbedding:
    """构造仅 d = v + 1 维的纯整数重心欧氏嵌入（零超边私有维度！）。

    坐标（维度 v + 1，起点 s = 0）：
    - 集合点（顶点 j in 0..v-1）：p_j = 2 * e_j + 3 * e_v      (||p_j||^2 = 13)
    - 元素点（超边 e）：          p_e = 4 * sum_{j in e} e_j    (||p_e||^2 = 16 * k)

    精确平方距离检验（s = 0 时，u 覆盖 t <=> 2 <u, t> > ||u||^2）：
    1. 集合点互覆盖：2 <p_j, p_{j'}> = 18 > 13（任意集合点覆盖所有集合点）；
    2. 集合点覆盖元素点：2 <p_j, p_e> = 16 > 13（若 j in e），否则 0 < 13；
    3. 元素点覆盖集合点：2 <p_e, p_j> <= 16 <= 16k = ||p_e||^2（永不覆盖，当 k >= 1）；
    4. 元素点互覆盖：2 <p_{e'}, p_e> = 32 |e' ∩ e| > 16 k <=> |e' ∩ e| > k / 2！
       因此只要任意两不同超边交集 <= floor(k / 2)，即 100% 严格等价于原超图点覆盖！
    """
    v = num_vertices
    if not hyperedges:
        raise ValueError("超边列表不能为空")
    k_vals = {len(e) for e in hyperedges}
    if len(k_vals) != 1:
        raise ValueError(f"要求 k-一致超图，实得超边大小：{k_vals}")
    k = next(iter(k_vals))

    # 统计最大两两超边交集，判断是否零元素互覆盖
    edge_sets = [frozenset(e) for e in hyperedges]
    max_ov = 0
    for i in range(len(edge_sets)):
        for j in range(i + 1, len(edge_sets)):
            ov = len(edge_sets[i] & edge_sets[j])
            if ov > max_ov:
                max_ov = ov

    dim = v + 1
    points: list[IntPoint] = [(0,) * dim]  # 索引 0：原点 s

    set_ids: list[int] = []
    for j in range(v):
        vec = [0] * dim
        vec[j] = 2
        vec[v] = 3
        set_ids.append(len(points))
        points.append(tuple(vec))

    element_ids: list[int] = []
    for edge in hyperedges:
        vec = [0] * dim
        for j in edge:
            vec[j] = 4
        element_ids.append(len(points))
        points.append(tuple(vec))

    return BarycentricEmbedding(
        points=points,
        source_id=0,
        set_ids=tuple(set_ids),
        element_ids=tuple(element_ids),
        dim=dim,
        k_uniform=k,
        max_edge_overlap=max_ov,
        is_exact_vc_reduction=(max_ov <= k // 2),
    )


def build_low_dim_polytope_shell_points(
    dim: int,
    num_outer_rays: int,
    radius_inner: int = 100,
    radius_outer: int = 160,
    seed: int = 42,
) -> list[IntPoint]:
    """在固定低维 Z^d 中构造纯整数双壳点集（起点 s=0 + 内壳候选 + 外壳目标）。

    用于探测固定低维 d = 2, 3, 4, 5, 6, 8 下欧氏自诱导半空间覆盖所能达到的最大 LP/SA 整数间隙。
    """
    rng = random.Random(seed)
    pts: list[IntPoint] = [(0,) * dim]
    seen: set[IntPoint] = {(0,) * dim}

    def sample_int_on_approx_shell(target_r: int) -> IntPoint:
        while True:
            raw = [rng.gauss(0.0, 1.0) for _ in range(dim)]
            norm = sum(x * x for x in raw) ** 0.5
            if norm < 1e-9:
                continue
            cand = tuple(int(round(x / norm * target_r)) for x in raw)
            if any(c != 0 for c in cand) and cand not in seen:
                seen.add(cand)
                return cand

    # 先放一批较近的内壳点（作为高效半空间候选），再放外壳点（作为待覆盖目标）
    num_inner = min(18, max(dim * 2, 8))
    for _ in range(num_inner):
        pts.append(sample_int_on_approx_shell(radius_inner))
    for _ in range(num_outer_rays):
        pts.append(sample_int_on_approx_shell(radius_outer))
    return pts


def build_icosahedron_dual_shell_3d() -> list[IntPoint]:
    """构造 3D 正二十面体（顶点 + 20 个面心）的有理/纯整数双壳几何构型。

    用斐波那契有理逼近 phi ≈ 89/55（纯整数！）构造近似正二十面体的 12 个顶点作为内壳，
    20 个三角面心放大后作为外壳，用于检验 3D 高度对称几何体的自诱导半空间覆盖间隙。
    """
    # 12 个正二十面体顶点（用 55 与 89 替代 1 与黄金比 phi）
    a, b = 55, 89
    verts: list[IntPoint] = []
    for s1 in (-1, 1):
        for s2 in (-1, 1):
            verts.append((0, s1 * a, s2 * b))
            verts.append((s1 * a, s2 * b, 0))
            verts.append((s2 * b, 0, s1 * a))

    # 精确找出所有最短边长（用于识别 20 个正三角形面）
    d2_min = min(
        sum((p[k] - q[k]) ** 2 for k in range(3))
        for i, p in enumerate(verts)
        for j, q in enumerate(verts)
        if i < j
    )
    # 允许有理逼近导致的极小边长浮动（55/89 逼近误差 < 0.05%）
    thresh = int(d2_min * 1.05)
    adj = [set() for _ in range(len(verts))]
    for i in range(len(verts)):
        for j in range(i + 1, len(verts)):
            d2 = sum((verts[i][k] - verts[j][k]) ** 2 for k in range(3))
            if d2 <= thresh:
                adj[i].add(j)
                adj[j].add(i)

    faces: list[IntPoint] = []
    for i in range(len(verts)):
        for j in adj[i]:
            if j <= i:
                continue
            for k in adj[i] & adj[j]:
                if k <= j:
                    continue
                # 面心取 3 顶点之和（约放大 2.4 倍，恰好成为被这 3 个顶点优先覆盖的外壳点！）
                fc = tuple(verts[i][c] + verts[j][c] + verts[k][c] for c in range(3))
                faces.append(fc)

    return [(0, 0, 0)] + verts + faces


def generate_high_girth_low_deg_hypergraph(
    num_vertices: int,
    k: int,
    target_deg: int,
    min_berge_girth: int = 4,
    seed: int = 42,
) -> list[tuple[int, ...]]:
    """生成严格满足最小 Berge 围长（默认 >= 4：无 2-圈且无 3-圈！）的极低度近正则 k-一致超图。

    数学构造：
    - 维持每个顶点度数不超过 target_deg，优先从当前度数最低的顶点中抽样组成候选 k-超边；
    - 线性约束（无 2-圈，即围长 >= 3）：任意两超边至多共享 1 个顶点（且任意两顶点至多共现于 1 条超边）；
    - 无 3-圈约束（围长 >= 4）：任意新超边不能包含在已有超边共现图（Primal Graph）中距离 <= 2 的任意一对顶点！
      （因为若 u, v 已有公共邻居 w，则新边含 {u, v} 立即与两条旧边构成 3-圈！）
    - 特别说明：当 min_berge_girth == 4 时，任意两条超边交集 <= 1 <= floor(k / 2)，
      因此该高围长超图可直接 100% 无损放入 d = v + 1 维纯整数重心嵌入中！
    """
    rng = random.Random(seed)
    degrees = [0] * num_vertices
    # 共现邻接表：primal_adj[u] 记录与 u 共现于某条已有超边的全部顶点
    primal_adj: list[set[int]] = [set() for _ in range(num_vertices)]
    edges: list[tuple[int, ...]] = []
    target_edges = (num_vertices * target_deg) // k

    def violates_girth(cand: Sequence[int]) -> bool:
        for i in range(len(cand)):
            u = cand[i]
            for j in range(i + 1, len(cand)):
                v = cand[j]
                # 禁止 2-圈（围长 >= 3）：u, v 不能已经共现
                if v in primal_adj[u]:
                    return True
                # 禁止 3-圈（围长 >= 4）：u, v 不能共享共现邻居（否则形成长度 3 的 Berge 圈）
                if min_berge_girth >= 4 and (primal_adj[u] & primal_adj[v]):
                    return True
                # 禁止 4-圈（围长 >= 5）：u 的邻居与 v 的邻居不能直接相连
                if min_berge_girth >= 5:
                    for nu in primal_adj[u]:
                        if primal_adj[nu] & primal_adj[v]:
                            return True
        return False

    attempts = 0
    max_attempts = target_edges * 600 + 20000
    while len(edges) < target_edges and attempts < max_attempts:
        attempts += 1
        avail = [v for v in range(num_vertices) if degrees[v] < target_deg]
        if len(avail) < k:
            break
        # 按当前度数升序分桶并带随机扰动，尽量构造精确正则的极端对称实例！
        min_d = min(degrees[v] for v in avail)
        low_pool = [v for v in avail if degrees[v] <= min_d + 1]
        if len(low_pool) >= k:
            cand = sorted(rng.sample(low_pool, k))
        else:
            cand = sorted(rng.sample(avail, k))
        if violates_girth(cand):
            continue
        edges.append(tuple(cand))
        for v in cand:
            degrees[v] += 1
        for i in range(k):
            for j in range(i + 1, k):
                primal_adj[cand[i]].add(cand[j])
                primal_adj[cand[j]].add(cand[i])

    return edges


def project_single_source_exact_jl(
    points: Sequence[IntPoint],
    source_id: int,
    target_dim: int,
    max_tries: int = 80,
    seed_start: int = 1000,
) -> tuple[list[IntPoint], int] | None:
    """对单起点纯整数欧氏点集执行随机 Rademacher 整数投影，并逐比特严格验证覆盖矩阵 100% 不变！

    目的（试金石 B）：
    彻底打散原坐标轴与正交基对齐，在完全无轴对齐的随机旋转低维纯整数空间 Z^{target_dim} 中，
    严格测试纯几何分离器 G1（球窗）与 G2（反演谱半空间）是否仍保有穿透力，还是会被随机旋转致盲！
    """
    from src.exact_nav import build_local_cover, pairwise_sq_dist_matrix

    # 平移使 source_id 位于原点，确保投影后起点仍在原点，并保持所有 (p - s) 的精确长度分布
    src = points[source_id]
    shifted: list[IntPoint] = [
        tuple(p[j] - src[j] for j in range(len(src))) for p in points
    ]
    orig_dist2 = pairwise_sq_dist_matrix(shifted)
    orig_rows = build_local_cover(orig_dist2, source_id).cover_rows

    for trial in range(max_tries):
        seed = seed_start + trial
        proj_pts = _rademacher_project_int(shifted, target_dim=target_dim, seed=seed)
        proj_dist2 = pairwise_sq_dist_matrix(proj_pts)
        # 必须保证无点碰撞（互异）且单起点覆盖矩阵 100% 逐比特一致！
        if any(proj_dist2[source_id][i] == 0 for i in range(len(proj_pts)) if i != source_id):
            continue
        proj_rows = build_local_cover(proj_dist2, source_id).cover_rows
        if proj_rows == orig_rows:
            return proj_pts, seed
    return None


