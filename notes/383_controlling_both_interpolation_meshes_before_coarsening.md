# 383　先在原凸格内分片，再选择两张插值面的三角剖分

2026-12-17 · [English proof](#english) · [原底格](335_simultaneous_interpolation_in_actual_vertical_gaps.md#main) · [独立抬高](340_independent_cuts_on_the_two_endpoint_surfaces.md#main) · [双向删点](382_two_sided_coarsening_with_a_bound_on_the_remaining_overlay.md#main)

<a id="main"></a>

## 1　两张插值面的内部对角线可以很贵

用 [339 §3](339_exact_spatial_cuttings_with_few_intersecting_pairs.md#assembly) 的边界腔室和完整的上下图册。三维一般位置，$n$ 张三角形，$I$ 个相交对，$m$ 个有公共点的三元组。写
$$
     N=1+n^2+m,\qquad H=1+n+I+m_\partial ,
$$
其中 $m_\partial$ 为出现在边界腔室闭包内的真三重交点数。$X$ 计 [190](190_extrema_and_the_projected_size_of_sliced_cells.md#result) 的同侧换面。令 $A=2+X/N$。保留完整原格 $D_C$，不截轮廓。335 给出
$$
                       l_C\le b_C\le a_C\le u_C .
$$
同一格的 $a_C,b_C$ 先用同一份红剖分。若直接把这些内部对角线与真屋面相交，不能用 $X$ 作为总次数上界。

**定理 1。** 可以同时选出两张连续插值面 $v,w$，分别在上、下图册上满足
$$
                  l_C\le w_C\le b_C\le a_C\le v_C\le u_C .
$$
每格内 $v_C$ 凹，$w_C$ 凸。中间体积 $[w_C,v_C]$ 合计只需 $O(N)$ 只四面体。剩下的两对高度 $(v,u)$ 与 $(-w,-l)$ 各自满足 [382](382_two_sided_coarsening_with_a_bound_on_the_remaining_overlay.md#main) 的条件，参数可取
$$
  \boxed{M=O(N),\quad P=O(H),\quad
         s=O(n+N/A^2),\quad Y=O(NA^6).}                       \tag{1}
$$
第一同调秩仍用原图册的值。以下切口只是为了选插值，代入 382 时**全部接回**。

<a id="split"></a>

## 2　只在单个原多边形内做平面分隔

先说上端。用真屋面的最大仿射片细分各 $D_C$，沿边保留原同步点和真换面点，各凸片补成三角形，不画 $a_C$ 的内部对角线。按 [342 式 (3)](342_localizing_the_pair_term_to_inverse_ackermann_scales.md#proof)，这些三角形数合计 $F=O(N+X)=O(NA)$。允许在直边上有分点。每份剖分都在自己的一只平面凸多边形里。

令 $q=\lceil A^6\rceil$。在每份剖分的三角形对偶图上使用 [336 §2](336_separator_hierarchies_below_a_concave_roof.md#mesh) 的平面分隔，直到各组只有至多 $q$ 只三角形。保留分组之间的小边为切口，合计
$$
                      D=O(F/\sqrt q)=O(N/A^2).                 \tag{2}
$$
只须在大于 $q$ 的图上操作。确实，分隔顶点单独成组，在大小 $t$ 的图上割边 $O(\sqrt t)$，各其余部分至多为 $2t/3$，把费用均摊给三角形后逐层求和即可。原格的边不算这些新切口。每一批切口都在原单格内，沿它上端仿射。

下端独立执行同一步骤。这里不对已粘好的曲面用分隔定理，两批切口也不在投影中共同细分。

<a id="lift"></a>

## 3　抬高之后的顶点、峰和真实横穿

按 340 在上端切口的端点取 $u$，原格边同步新分点。以 $a_C$ 为初值，对原格直边上的点满足弦不等式且总和最小，再在每格内取上凸壳。因切口两端已达 $u$，整条切口都达 $u$。用 [340 §3](340_independent_cuts_on_the_two_endpoint_surfaces.md#hull) 的剖分，红图只用旧格顶点、原分点和新切口端点，保留所有切口边，总大小 $O(N+D)$。得到 $v_C$。同理得到 $w_C$。由 340，每格的中间体积为凸体，合计线性计费。

原外边界在真屋面上逐小边仿射，且 335 的插值已在该处等高，故新高度仍与真屋面相等。按 [337](337_the_intrinsic_surface_of_actual_triangle_intersections.md#glue) 和 339，边界只用 $O(H)$ 条真正的仿射直段。全部真拐角和高度折点本来就是原红顶点，保留额外分点不改变这一预算。

**接回后计峰。** 在上端，旧点值不变时由 $v\ge a$ 将峰转回 $a$。旧点值若升高且并非指定端点，由 [340 §2](340_independent_cuts_on_the_two_endpoint_surfaces.md#raise) 的最小化，它在一对相反射线上取等高插值，不能成为峰。这里先把新切口端点的所有副本恢复成原图册的一点。即使每个端点都出现新峰，也只增加 $2D$ 个。原 $a$ 有 $O(n)$ 个峰，得 (1) 的 $s$ 项。下端同理。

**新对角线。** 现在每只红开三角形都在一个组内。其开内部不能碰到切口或原格边，组间的共顶点也不能让开集穿过。具体说，在红开三角形内走一条一般路径，避开有限个旧顶点，经过的旧三角形前后同组。每组至多 $q$ 只旧三角形，故新红边与真屋面的普通横穿合计 $O((N+D)q)$。可以逐只红三角形计，在开边上的普通横穿取同侧邻近点为证。红边与真折线共线的部分只按端点计。

<a id="blue"></a>

## 4　再取一份小蓝图

上一节的真屋面剖分可有 $F$ 只三角形，不能直接把它们全算进 $M$。撤去其无功能的内部对角线，用**新红三角形**作底格，与最大仿射片交叠。非普通角次数为 $O(N+D+H)$。确实，除红图顶点、真屋面的固有顶点和两边重合的端点外，两条开边相遇必为普通横穿或沿边继续。重合的端点仍是一方的顶点。顶点处两图各自的入射次数相加即可，真屋面的固有次数由 337 的切开图计。红三角形内各仿射片凸。

于是用 [308 引理 2](308_charging_roof_complexity_once_in_a_two_color_atlas.md#mesh)，得到一份保留全部新红顶点、表示真屋面的蓝剖分。大小 $O(N)$，与原来这份新红图的边对闭蓝三角形的正长接触段数为 $O(N+(N+D)q)$。该文在长条上添的点允许成为蓝图的冗余点。上述接触数加上蓝三角形数控制 382 的开三角形对数，因为每只蓝三角形内部走过的红三角形可通过横过其内的红小边连通。因此 $Y=O(N A^6)$。

切口在本步之后只是红剖分中的边，曲面拓扑没有改变。$\square$

<a id="english"></a>

## English proof

Use the full endpoint surfaces of the boundary chambers in [339](339_exact_spatial_cuttings_with_few_intersecting_pairs.md#assembly). Write $N=1+n^2+m$, $H=1+n+I+m_\partial$, with $I$ the intersecting pair count, $m$ the intersecting triple count and $m_\partial$ the number of triple points incident with boundary chambers. Let $X$ count the same-side switches of 190 and put $A=2+X/N$. Start with the ordered interpolation $l_C\le b_C\le a_C\le u_C$ of [335](335_simultaneous_interpolation_in_actual_vertical_gaps.md#main).

**Theorem.** One can choose continuous endpoint interpolants
$$
               l_C\le w_C\le b_C\le a_C\le v_C\le u_C ,
$$
with $w_C$ convex and $v_C$ concave per cell. The middle volumes $[w_C,v_C]$ cost $O(N)$ tetrahedra altogether. Each pair $(v,u)$ and $(-w,-l)$ admits the meshes of [382](382_two_sided_coarsening_with_a_bound_on_the_remaining_overlay.md#main) with
$$
       M=O(N),\qquad P=O(H),\qquad
       s=O(n+N/A^2),\qquad Y=O(NA^6).
$$
The first Betti numbers are those of the original surfaces.

**Local partitions.** Work first on the upper side. Triangulate the true affine patches in each original polygon, retaining synchronized boundary marks and switches. Omit all internal diagonals of the old interpolant. By equation (3) of 342 the total size is $F=O(N+X)=O(NA)$. Each individual dual graph is planar. As in Section 2 of 336, partition it into groups of at most $q=\lceil A^6\rceil$ triangles by isolating planar separators in pieces of size $t>q$. Each such step cuts $O(\sqrt t)$ edges and the remaining pieces have size at most $2t/3$. Charging $O(1/\sqrt t)$ per triangle gives a total of $D=O(F/\sqrt q)=O(N/A^2)$ new cut edges. Each has affine upper height. Repeat independently on the lower side.

**Heights.** Apply [340](340_independent_cuts_on_the_two_endpoint_surfaces.md#main), putting cut endpoints at the true upper height, synchronizing cell edges, minimizing subject to chord inequalities on straight sides, and taking the upper hull in each polygon. The new graph $v$ coincides with $u$ along every chosen cut. It admits a triangulation honoring the cuts on $O(N+D)$ triangles, using only original vertices, subdivisions and cut endpoints. The corresponding lower construction gives $w$, and the per-cell middle volumes are convex with linear total complexity. The two sets of cuts never require a common refinement.

The original boundary function already agrees with the true roof on boundary edges and is unchanged there. By 337 and 339 it has $O(H)$ true straight pieces with affine heights, whose endpoints are retained. Regard all cut endpoints now as vertices of the original surface. A peak at an unchanged old height was a peak of $a$ since $v\ge a$. Any raised old point other than a prescribed endpoint is tight in some straight chord inequality by minimality, precluding a peak. There are at most $2D$ prescribed endpoints and $O(n)$ original peaks. This also applies on the other side with heights reversed.

**New diagonals.** Each new open red triangle belongs to a single group of the original partition. A generic path within it avoids the finitely many old vertices and cannot cross a group cut or a polygon side. Thus each triangle sees at most $q$ old triangles, giving $O((N+D)q)$ ordinary crossings against the true roof. For crossings on an open side use witnesses just inside the incident triangle. Collinear overlaps are counted only at endpoints.

Erase auxiliary blue diagonals and intersect the maximal affine patches with these new red triangles. Special corners number $O(N+D+H)$ since they come from vertices of one of the two graphs, with the incidence counts added at shared vertices. Endpoints of collinear overlaps are also vertices of one graph. Intrinsic blue incidences are counted as in 337. The patches inside red triangles are convex.

By Lemma 2 of [308](308_charging_roof_complexity_once_in_a_two_color_atlas.md#mesh) a compatible triangulation of the true roof retaining all new red vertices has $O(N)$ triangles with $O(N+(N+D)q)$ positive-length contacts of red edges against closed blue triangles. This plus the blue size bounds the number of meeting open pairs. Indeed the red triangles meeting the interior of each blue triangle are connected by crossings of red edges there. Consequently $Y=O(NA^6)$. All selected cuts are now simply mesh edges on the unchanged surface. $\square$
