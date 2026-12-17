# 333　三维精确切割，额外费用只看逐层保留下来的独立回路

2026-12-17 · [English proof](#english) · [第 7 问](151_handbook47_cuttings_and_exact_subdivisions.md#sources) · [三元组的加法项](309_exact_spatial_subdivisions_with_an_additive_triple_term.md#exact) · [短路径的秩](332_paths_between_marks_and_the_remaining_homology_rank.md#layers)

<a id="main"></a>

## 1　可直接从切片计算的量

三维中给 $n\ge1$ 张闭三角形，$m$ 个有真实公共点的三元组。$\tau_0$ 为开内部完全避开输入的四面体分割的最小规模，要求内点两两不交并覆盖全空间，沿用手册的无界单形约定。置
$$
                 R=1+n^2,\qquad N=R+m.
$$
先在一般位置和固定大四面体内工作。用 [309 §2–4](309_exact_spatial_subdivisions_with_an_additive_triple_term.md#caps) 的原边次序、墙及投影凸多边形 $P_C$，记 [190](190_extrema_and_the_projected_size_of_sliced_cells.md#result) 的同侧换面总数为 $X$。设
$$
                 L=\left\lceil\log_2(2+X/R)\right\rceil.
$$

分别对 $u_C$ 和 $-l_C$ 建立图册，各有两种选择。

- 直接取投影底格与最大仿射面的交叠，按 [309 §4](309_exact_spatial_subdivisions_with_an_additive_triple_term.md#finish) 配对。
- 先执行 [308 §2–3](308_charging_roof_complexity_once_in_a_two_color_atlas.md#mesh) 的屋面三角化及 [307](307_removing_unmarked_vertices_from_a_locally_concave_roof.md#main) 的删点，保留底格的指定角和分点。对所得新高度重画最大仿射面后取交叠。

在选定的两份交叠上，按 [330](330_opening_exceptional_faces_without_paying_for_every_hole.md#main) 指定特殊顶点，删去它们及其入射边和面。得到 $K_1$。每次再删去四角不齐的顶点得到 $K_2,K_3,\ldots$。用 $B_t$ 记上下两份 $K_{t+1}$ 的第一同调维数之和，用模二系数。空复形记零。可按 $c-V+E-F$ 逐层计算。

**定理 1。** 任意上述选择均有
$$
             \boxed{\tau_0=O\left(N+\sum_{0\le t<L/2} B_t\right)} . \tag{1}
$$
两份都先删点时 $B_0=O(R)$。可把 $L$ 换成 $\lceil\log_2(2+\alpha(n+2))\rceil$，改变绝对常数即可。因此对两份都先删点的选择，(1) 至少给出 309 的 $O(N+R(1+\log(2+\alpha(n+2))))$。在回路很快消失时可去掉这项损失，即使 $X/R$ 无界。

**后续。** [339](339_exact_spatial_cuttings_with_few_intersecting_pairs.md#main) 用两端同时插值与真实曲面的拓扑，给出只看相交对数的另一条充分条件。那里没有假设这里的 $B_t$ 已经很小。

**后续。** [352](352_fractional_slice_bounds_and_recurrent_topological_obstructions.md#exact) 只留在局部度数及删段后同时满足限制的实际换面，仍能沿用这里的秩和。

<a id="proof"></a>

## 2　证明

对直接使用的图册，特殊角及底格边数为 $O(N)$，普通横穿 $Y=O(X)$。对先删点的图册，已付 $O(N)$，特殊角及底格边数为 $O(R)$，且
$$
                 Y\le C(N+X)(1+N/R)^c                          \tag{2}
$$
由 308 式 (3) 及其后的角计数得到。两种图册在未配对边上都允许高度折点。第一种的初始回路数 $h=O(N)$，第二种 $h=O(R)$，由 [332 §4](332_paths_between_marks_and_the_remaining_homology_rank.md#short) 得到。

对每种选择都只使用长度至多 $L$ 的独立路径，记剩余秩为 $d$。按 332 的贪心和 330，总费用至多常数倍的
$$
           N+\sum_{j=0}^{L-1} h_j -Ld+d\log_2(2+Y/d),          \tag{3}
$$
这里 $h_j$ 是一份图册的剩余秩，$d=h_L$。零项取连续极限。直接图册上，末项至多
$$
       dL+O\big(d+d\log(1+R/d)\big)=dL+O(N).
$$
先删点时，用 (2) 再多出 $O(d\log(1+N/R))=O(N)$，因为 $d=O(R)$。由 [332 式 (6)](332_paths_between_marks_and_the_remaining_homology_rank.md#layers)，(3) 由 (1) 支付。若改用反 Ackermann 函数给定的截断位置，用 $X=O(R(1+\alpha(n+2)))$ 做同一比较即可。

先降低各格的上界为 $v_C$，再以 $-v_C$ 作凸下界处理 $-l_C$。第二次的图册配对依据原下界，改变另一端不影响其几何参数。每个 $P_C$ 上剩下的部分是凸体，可按两端仿射片数和投影边数取锥。各层的开内部不交，跨墙取出的体积不会进入真实输入，理由见 [309 §4](309_exact_spatial_subdivisions_with_an_additive_triple_term.md#finish)。外部及一般位置极限按 [151 §3](151_handbook47_cuttings_and_exact_subdivisions.md#general)。对退化输入，(1) 可使用趋于该输入且不增加相交三元组的扰动序列上该费用的下极限。$\square$

<a id="inverse"></a>

## 3　什么样的反例才可能超过二次量

**推论 2。** 只要一份选择满足下列任一项，三维精确端就达到 $O(N)$。

1. 在所需范围内 $B_t\le C N/(1+t)^{1+\delta}$，其中 $\delta>0$ 固定。
2. 每份图册各有一批标记间的路径，经过的额外点按并集合计 $O(N)$。其在 [332](332_paths_between_marks_and_the_remaining_homology_rank.md#paths) 的原始商空间中张成的总余维为 $O(N/L)$。

第一条由求和。第二条先沿路径加标记，用 332 式 (4) 后的剩余秩代入 330。由 (3) 最后一项的同一估计，总数 $O(N)$。

**反向。** 假设一族一般位置输入沿某序列有 $\tau_0/N\to\infty$。则 $m=o(R(1+\log(2+\alpha(n+2))))$，且对每一种次序、方向及两种图册的每种选择，都必须有
$$
         \max_{0\le t<L/2}
         \frac{(1+t)\log^2(2+t)\, B_t}{N}\longrightarrow\infty .
$$
第一项由 309，第二项由 (1) 及 $\sum_{t\ge0}1/((1+t)\log^2(2+t))<\infty$。使比值发散的层数本身也趋于无穷，因为 $B_t\le B_0=O(N)$。可先在原交叠中额外标出任意 $O(N)$ 个普通横穿，再按直接图册作同一检验。对于先删点的版本，额外标记取 $O(R)$ 个即可沿用 (2) 的估计。

(1) 给的是构造上界。即使某个切片选择的 $\sum B_t$ 很大，也不能据此推出分割下界。本文未证明所有真实输入都存在满足推论 2 的选择，也没有把新的分割直接用于任意抽样率或更高维。

<a id="english"></a>

## English proof

Let $\tau_0$ be the minimum size of a subdivision of space into interior-disjoint tetrahedra with zero open-interior conflicts for $n$ triangles, using the usual unbounded simplices. Write $m$ for the number of intersecting triples, $R=1+n^2$ and $N=R+m$. In general position choose the walls, order and projected polygons $P_C$ of [309](309_exact_spatial_subdivisions_with_an_additive_triple_term.md#caps). With $X$ same-side switches as in [190](190_extrema_and_the_projected_size_of_sliced_cells.md#result), put
$$
                      L=\lceil\log_2(2+X/R)\rceil .
$$

For each of $u_C$ and $-l_C$ choose either the original overlay with maximal affine faces and the identifications of 309 §4, or the overlay redrawn after triangulation and vertex removal as in [308 §§2–3](308_charging_roof_complexity_once_in_a_two_color_atlas.md#mesh). For each chosen map delete special vertices and incident edges and faces to obtain $K_1$, then delete vertices with incomplete stars successively as in [330](330_opening_exceptional_faces_without_paying_for_every_hole.md#main). Let $B_t$ be the sum of the two first Betti numbers of $K_{t+1}$ over $\mathbb F_2$. Each is just $c-V+E-F$.

**Bound.** For any such choices,
$$
                \boxed{\tau_0=O\left(N+\sum_{0\le t<L/2} B_t\right)} .
$$
With both roofs simplified first, $B_0=O(R)$. One may replace $L$ by $\lceil\log_2(2+\alpha(n+2))\rceil$ with an absolute adjustment in the bound. Thus one recovers 309 in the worst case and can remove its loss for fast decay, even with unbounded $X/R$.

**Proof.** The original map costs $O(N)$ in special corners and base edges, with $Y=O(X)$ ordinary crossings. The simplified one has already spent $O(N)$, has $O(R)$ special corners and base edges, and satisfies $Y\le C(N+X)(1+N/R)^c$ by 308. Initial ranks are respectively $O(N)$ and $O(R)$.

Use the independent paths in [332 §4](332_paths_between_marks_and_the_remaining_homology_rank.md#short) up to the chosen $L$. Write $h_j$ for the remaining quotient dimensions of one map and $d=h_L$. The cost is at most a constant times
$$
              N+\sum_{j=0}^{L-1} h_j-Ld+d\log_2(2+Y/d).
$$
For the original map the last term is at most $dL+O(d+d\log(1+R/d))=dL+O(N)$, taking zero by continuity. After simplification the additional $O(d\log(1+N/R))$ is $O(N)$ since $d=O(R)$. Use [332 §5](332_paths_between_marks_and_the_remaining_homology_rank.md#layers) for the sum. The alternative cutoff follows from $X=O(R(1+\alpha(n+2)))$ by the same comparison.

Lower the upper roofs to $v_C$ first, then use the convex floors $-v_C$ when processing $-l_C$. The latter identifications depend only on the original lower side. Cone in the convex residual cells, paying for the final facets and projected edges. Spatial disjointness and avoidance of the true inputs follow as in [309 §4](309_exact_spatial_subdivisions_with_an_additive_triple_term.md#finish). Use [151 §3](151_handbook47_cuttings_and_exact_subdivisions.md#general) for the exterior and limits. For degenerate inputs one can use the lower limit of the cost along general-position perturbations that do not increase the triple count.

**Consequences.** Either of two conditions suffices for $O(N)$ at the exact endpoint. The first is $B_t\le CN/(1+t)^{1+\delta}$ for fixed $\delta>0$ over the required range. The second is a family of paths between marks in each atlas using altogether $O(N)$ extra vertices in their union, with total codimension $O(N/L)$ in the original quotients of 332. For the latter, mark the union, use the path inequality of 332 and apply 330 with the remaining ranks. The same logarithm comparison gives $O(N)$.

Conversely, on any general-position sequence with $\tau_0/N\to\infty$, necessarily $m=o(R(1+\log(2+\alpha(n+2))))$ by 309. For every choice of order, direction and maps,
$$
             \max_{0\le t<L/2}\frac{(1+t)\log^2(2+t)\,B_t}{N}
                           \longrightarrow\infty .
$$
Indeed the reciprocal weights are summable, and $B_t\le B_0=O(N)$ forces the maximizing depths to diverge. The test still applies after additionally marking any $O(N)$ ordinary crossings on a direct map or $O(R)$ on a simplified map.

This is a construction bound. Large rank sums for particular choices do not imply lower bounds for unrestricted subdivisions. Neither sufficient condition is established here for all true inputs. Other sampling rates and higher dimensions are separate questions. $\square$
