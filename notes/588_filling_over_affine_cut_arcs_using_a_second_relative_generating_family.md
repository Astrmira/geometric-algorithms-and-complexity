# 588　沿下层仿射弦分盘，用另一族相对弧估计上层费用

2026-12-18 · [English proof](#english) · [二进秩和](584_a_dyadic_sum_of_inner_ranks_for_general_two_color_roofs.md#main) · [严格峰](334_tilted_maxima_and_removing_interior_constraints.md#main) · [盘内填充](569_linear_filling_with_no_interior_peaks_or_roof_vertices_on_a_disk.md#main)

<a id="main"></a>

## 1　不画出下层全部三角形

取 569 的紧直边曲面 $T$，下层 $b$、上层 $u$ 各给一份相合的直边三角剖分。内部投影局部单层，$b\le u$ 连续，$u$ 在内部局部凹。上下层各自在自己的三角形上仿射，边界分点统一。给定两族弧。

* $R$ 的每一条是下层剖分中一条直的正常弧，允许由多条小边组成，沿**整条弧** $b$ 仿射。各弧开部互不相交，切开后都是盘。
* $\mathcal D$ 是沿上层剖分小边走的正常弧，其类张成 $H_1(T,\partial T;\mathbb F_2)$。每条 $\delta$ 的开部只横截 $R$，按次数记 $l_\delta$。不要求 $\mathcal D$ 切后给盘。

所有可能的下层内部严格峰都已作为上层顶点，允许先减去任一仿射函数。以上层内部顶点数为 $z$，两图三角形总数加二为 $M$。

**定理 1。** 两层之间的正厚部分闭包按图册有四面体填充，费用
$$
 \boxed{\displaystyle
    O\left(M+\sum_{\delta\in\mathcal D}\log_2(2+l_\delta)
                         +z\log_2^2(2+M)\right).}                 \tag{1}
$$
填充允许公共面划分不匹配。这里没有收取 $R$ 与其余上层小边的横穿总数。实际应用另须保证所填一般竖线开区间互不重叠。

<a id="overlay"></a>

## 2　以正常弧为仅有的内部红线

上层三角网格为蓝，内部只画 $R$ 作红线。每个蓝三角形中只被一批互不交叉的直弦截分，所有面凸。沿公共边的重叠只在已有顶点处细分，重叠小边算红。各弧只在边界有端点，内部不相交。特殊点取全部上层顶点，包括边界，共有 $O(M)$ 个特殊角，因每个内部蓝顶点至多增加两条射线，边界处多出的次数按红弧端点计。其余均为普通横穿。特别是沿一条红弧，**略去下层剖分单独给出的直行点**。普通横穿数 $X=O(M^2)$，由直线投影每对至多一次。

用 332 的相对空间，加入 $z$ 个内部标记使维数增加 $z$，旧相对空间单射进入。每条 $\delta$ 从标记走到标记，途经的普通顶点至多 $l_\delta$ 个，若经过内部标记，可在那里打断。按 [332 第 5 节](332_paths_between_marks_and_the_remaining_homology_rank.md#layers)，
$$
        b_t\le z+\#\{\delta:l_\delta>2t\}.
$$
到 $t=X+1$ 时 $b_t=0$。因此 584 的二进秩和给出操作费用
$$
         O\left(M+\sum_{\delta\in\mathcal D}\log_2(2+l_\delta)
                          +z\log_2(2+M)\right).                   \tag{2}
$$
这里只调用 584 第 2、3 节对好四边形的**拆并次序**。该论证只用凸交叠面、普通点的直通和相对链，不要求沿红线切开的每个盘有凸投影，也未用下层函数。

<a id="terminal"></a>

## 3　终态只在红弧上分开

在原上层高度上执行这个次序的高度操作。详细核对没有凸底格时的依据。

1. 例外面全留原值。好四边形上的逆次序从整行到整列。行内跨红边时蓝仿射式相同。沿蓝线直通时 $u$ 在这条蓝线上仿射，因为只经过蓝小边开部的普通点。所有矩形均投影成凸四边形，$u$ 在其上凹。取四角高度的上凸壳，沿蓝色两外侧等于 $u$。整行起态为 $u$。
2. 按 [328 第 5 节](328_linear_roof_filling_on_quadrangulated_disks.md#geometry)，红拆与蓝合均只降低，正厚差集按常数费用填充。蓝合前两侧在公共边上仍等于 $u$ 且各不超过 $u$，故沿边局部凹。此时先不要求任何凸下界，只记录高度单调。
3. 终态整列至多两只仿射片，两侧是红弧，两个蓝端各为一条原小边。沿列侧的普通点无须保留。全部列数由好面曲面的周长控制，是 $O(M)$，例外面总边数也为 $O(M)$。沿每条红弧把两岸分开，得到各盘上的高度 $v$。列端若接着例外面，两侧均保持同一条蓝边上的原值。故各盘内部连续、局部凹。严格地说，跨蓝边时两侧从原凹折面下降并保留边值，法向斜率跳跃只会朝凹的方向变化。内部蓝顶点的全部邻面都是例外面，均未改动。

各盘上 $v$ 的剖分总规模为 $O(M)$，内点数至多 $z$。这是因为普通顶点全在红弧上，四角上壳的对角线只用原角，例外面可不用新点三角化。原边界仍为 $u$，每个特殊点也保留原值。开弧两侧的 $v$ 无须相等。

<a id="lower"></a>

## 4　现在才检验下层

每条红弧的两个端点在原边界上，故均保留 $u$。在任一岸，$v$ 沿这条弧的**每一列侧**仿射，其端点均为原上层值。例外面的红侧也一样。因 $b$ 沿红弧仿射，逐段比较得 $v\ge b$。无需假定同一岸上相邻两列侧的弦合在一起凹。原边界和内部指定峰的值也足够。将新增分点补入下层边界，按每盘调用 [334 定理 1](334_tilted_maxima_and_removing_interior_constraints.md#main)，得 $v\ge b$ 处处成立。确实各内部下层边在开部有局部凹性，边界边可在 $v$ 的分点处细分，边上凹的假设也满足。

因此第 3 节单调取出的全部体积都在所求区间之内。余下的 $b,v$ 在各盘上按 569 填充。统一边界只需 $O(M)$ 次，新增下层顶点都在边界。内峰和蓝内点各至多 $z$ 个，盘的第一同调为零。连同 (2) 得 (1)。$\square$

[587](587_cutting_a_surface_by_first_visits_to_transverse_tracks.md#main) 中的 $S_H,R,\mathcal D$ 正好提供两种弧的拓扑条件。还需要让下层在各条 $R$ 上真的仿射，同时只按 $H$ 的实际横穿数支付固定高度的费用。

<a id="english"></a>

## English proof

Use a compact straight surface $T$ as in Note 569, locally single-sheeted in the interior, with continuous piecewise affine heights $b\le u$ and their own straight triangulations with common boundary subdivisions. Assume $u$ locally concave in the interior. Let $R$ be proper straight arcs of the lower mesh, disjoint in their interiors, cutting to disks. Require $b$ affine on each entire arc. Let $\mathcal D$ be proper arcs along the upper mesh spanning $H_1(T,\partial T;\mathbb F_2)$, with interiors meeting $R$ only transversely, $l_\delta$ times for arc $\delta$. Include every possible strict interior maximum of $b$ after affine tilting among the upper vertices. Write $z$ for the upper interior vertex count and $M$ for two plus the total number of triangles.

**Theorem.** The closure of the positive gaps has a tetrahedral filling in the atlas of cost
$$
    O\left(M+\sum_{\delta\in\mathcal D}\log_2(2+l_\delta)
                        +z\log_2^2(2+M)\right).
$$
Common face meshes need not match. For a spatial application require the open vertical intervals to be disjoint on generic lines.

Use the upper triangulation as blue and draw only $R$ as interior red edges. Each blue triangle is cut by noncrossing chords, yielding convex faces. Split overlaps at existing vertices and color the common pieces red. Omit subdivision points coming solely from the lower mesh along a straight track. Mark all upper vertices. Each interior upper vertex adds at most two rays and extra boundary incidence is paid for by arc ends. The special corner count is $O(M)$. The remaining vertices are ordinary crossings, $X=O(M^2)$ by straightness.

Adding the $z$ interior marks embeds the old relative space in one of dimension $z$ greater. An arc $\delta$ passes through at most $l_\delta$ ordinary vertices and can be split at intervening marks. Thus Note 332 gives $b_t\le z+\#\{\delta:l_\delta>2t\}$, with $b_t=0$ by $t=X+1$. The dyadic sum of Note 584 bounds the operation cost by
$$
         O\left(M+\sum_{\delta\in\mathcal D}\log_2(2+l_\delta)
                           +z\log_2(2+M)\right).
$$
We only use the schedule in Sections 2 and 3 of that note. It uses convex overlay faces, straight continuation at ordinary crossings and relative chains, with no condition on the projection of a whole disk cut out by the red arcs.

Leave the exceptional faces unchanged. Run the height operations from whole rows to whole columns of good quadrilaterals. A row lies in a common blue affine piece, and along a straight blue side $u$ is affine since only ordinary crossings on open blue edges intervene. Each rectangle projects to a convex quadrilateral with concave $u$. Take the upper hull of its four corner heights, retaining $u$ on both blue sides. The initial height is $u$. Red splits and blue merges only lower this height and use constantly many tetrahedra per step by Section 5 of Note 328. Before a merge both sides meet at $u$ along the common edge and are bounded above by $u$, so they glue concavely. For now only record monotonicity.

The final columns have at most two affine pieces each, red sides and single small blue edges as ends. There are $O(M)$ columns by perimeter, and the total degree of exceptional faces is $O(M)$. Separate the two banks of every red arc. The final height $v$ is continuous and locally concave inside each disk. Across a remaining blue edge both sides preserve $u$ there and have decreased, which can only improve the concave slope inequality. At interior blue vertices all incident faces were exceptional. The final triangulations have size $O(M)$ and at most $z$ interior vertices. All ordinary vertices lie on the separated red arcs. No interior subdivisions of a column side are needed, and diagonals and exceptional faces use only existing vertices. All marks and the original boundary retain their heights.

On each bank of a red arc, every column side or exceptional side is affine with endpoints at $u$, so $v\ge b$ by affinity of $b$ along the arc. This comparison needs no concavity across successive sides on a bank. Add the new boundary subdivisions to the lower mesh. All boundary vertices and all remaining possible strict peaks satisfy the comparison. Theorem 1 of Note 334 gives $v\ge b$ everywhere in each disk, since on interior lower edges local concavity suffices and on boundary edges we have subdivided at all breaks. Thus the entire monotone sequence of removals stayed above $b$. Fill between $b$ and $v$ by Note 569 on each disk. Boundary synchronization costs $O(M)$ with no new interior vertices. There are at most $z$ peaks and $z$ upper interior vertices in total, and no first homology. Adding the preceding cost proves the theorem.
