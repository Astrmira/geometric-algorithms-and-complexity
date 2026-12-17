# 337　真实三角形拼成的曲面，三重交不增加凹角预算

2026-12-17 · [English proof](#english) · [上端与下端](191_gluing_caps_after_shortening_vertical_walls.md#sides) · [双侧插值](335_simultaneous_interpolation_in_actual_vertical_gaps.md#main) · [切割应用](339_exact_spatial_cuttings_with_few_intersecting_pairs.md#main)

<a id="main"></a>

## 1　不必看辅助墙的次序

考虑 [166 §1](166_three_stage_cutting_with_ordered_vertical_gaps.md#result) 的一般位置。$n$ 张三角形在外框四面体内部，$I$ 个无序对相交，$m$ 个无序三元组相交。记 $S^+$ 为 [335](335_simultaneous_interpolation_in_actual_vertical_gaps.md#main) 用完整 $D_C$ 得到的上图册，按端点附近相连的扇区分开顶点。$S^-$ 为下图册。以下均指**没有截短轮廓**的图册。

**定理 1。** 两张曲面各自去掉外框所给的圆盘后，任取其一记为 $S$。用 $c$ 记连通分支数。则
$$
 \boxed{\quad\chi(S)=n-I+m,\qquad
          \beta_1(S)=c-n+I-m\le 2I.\quad}                      \tag{1}
$$
边界按平面投影的直线和高度的仿射式合并，最多剩 $O(n+I+m)$ 段。原高度有总规模 $O(n+I+m)$ 的相合三角剖分。外框各加一张常复杂度圆盘，第一同调不变。特别地，(1) 没有把每个三重交都当成一个可能的新孔。

<a id="glue"></a>

## 2　直接从真面做出同一张曲面

只说上端。在每只真三角形上，沿与其他真三角形的实交段切开。段与段相交也分开扇区。对一条 $T_i\cap T_j$，在相邻事件之间有四个面侧。把 $T_i$ 在 $T_j$ **下方**的一侧与 $T_j$ 在 $T_i$ **下方**的一侧粘合。另两侧各自留作边界。三角形原边未配对。端点按上述粘合在链环中得到的一圈或一段分别记录。忽略额外的直行分点。

这给出的正是 $S^+$ 中属于真输入的部分。真面内部的一般点下方有且只有一个紧邻的开间隙。在同一真面内跨过辅助墙时，只要此处没有另一真面，191 的共上端配对把该间隙接回去。另一原边只在更低处终止也不改变此事。在真交段一般点附近，两面下方的同一格取两仿射式的最小值，另两个混合格在交段处厚度消失，故恰为上述配对。原边一般点上，使用这张三角形作为上端的面到此为止。以上说明了全部开面和开边。任一顶点的链环都由这些相邻扇区的接法唯一确定。额外的墙端或墙的横穿只细分原扇区。外框的上方各面自行拼成投影上的一张圆盘。下端把上下交换即可。

每条真交段有两个端点，每个三重交在三张面内各产生一次横穿。故切开前各三角形上的平面直线图合计规模 $O(n+I+m)$。可在每个投影三角形内将这些线段补成三角剖分，保留全部已有顶点，不要穿越已有约束段。具体可先将每张图补到极大不交直线图，包含外边的各段。这样的图三角化凸包，直行点按相邻小边保留。然后按所述规则切开再粘合，两岸沿同一批事件点细分。包括在面内终止的裂缝，每条边的两岸都按各自的扇区使用。由平面图边数界得到定理中的两项规模界。

<a id="turn"></a>

## 3　逐点计算转角

角度一律在平面投影中度量。设边界角为 $\theta$，带符号转角为 $\pi-\theta$，允许同一扇区走过多于一整圈。内点的总角为 $2\pi$，可由 335 的水平小截面或下列拼法直接看出。把每只三角形的三角和相加并使用欧拉公式，有
$$
                 2\pi\chi(S)=\sum_{\partial S}(\pi-\theta).    \tag{2}
$$

- 原三角形顶点合计贡献 $2\pi n$。普通直行点不贡献。
- 交段的每个端点有一张完整真面和一张到边为止的真面。前者在裂缝尖端占 $2\pi$，后者分为角度 $t$ 和 $\pi-t$ 的两片，$0<t<\pi$。把其中一片接在裂缝一岸，记该片角度为 $t$。所得两处边界角是 $2\pi+t$ 和 $\pi-t$，转角和为 $-\pi$。仅前者有负转角，绝对值小于 $2\pi$。
- 三面内点相交时，把高度减去交点高度，用三张支撑平面作局部模型。三面下方的锥给出一圈内点。三面上方的锥没有上端面。其余六个锥各有至少一张上面、至少一张下面，其投影由每个下界小于每个上界的两条齐次线性不等式给出。两条界线不平行，故每个是角度小于 $\pi$ 的凸扇区。每个扇区上方的一或两只面片按 §2 接成一段链环。这六个边界角之和为三只原圆盘的角度和减去内点的一圈，即 $4\pi$。转角和为 $6\pi-4\pi=2\pi$。

代入 (2)，得 $\chi(S)=n-I+m$。每一非空分支都碰边界，因为一般平面线性函数在内点不能取最大。故 $\beta_1=c-\chi$。

<a id="negative"></a>

## 4　分支多时也只按负转角付费

对每个连通分支，取平面中任意单位方向的线性函数。除有限个方向外，其最大值在某个凸边界角处达到。给定顶点能成为这样的支撑点的方向集，长度不超过 $(\pi-\theta)_+$。即使整张曲面投影重叠，这些方向集也必须覆盖几乎整个方向圆。因此每个分支的正转角和至少为 $2\pi$。由 (2)
$$
       2\pi\beta_1(S)=2\pi c-2\pi\chi(S)
             \le\sum_{\partial S}(\theta-\pi)_+\le 4\pi I .
$$
最后只用了 $2I$ 个交段端点的估计。$\square$

**局限。** 高度图在一张真面上经过很多辅助墙时，内在角度不变，红剖分的小边数却可能很大。不能用 (1) 直接代换 [333](333_a_topological_obstruction_for_exact_spatial_cuttings.md#main) 中剥离后的第一同调。删除许多内部顶点可以在一只圆盘上造出很多孔。

[有限核验](../experiments/verify_actual_triangle_surfaces.py)从 216 组有理输入独立计算 1,677 对相交、571 个三重交。以支撑直线切开面片并按两侧高度重接，所得 432 张曲面共 314 张有回路，第一同调维数合计 1,870，亏格合计 272。每张分别核对 (1)。

<a id="english"></a>

## English proof

**Theorem.** Let $n$ actual triangles in general position inside a tetrahedron have $I$ intersecting pairs and $m$ intersecting triples. Take either atlas of [335](335_simultaneous_interpolation_in_actual_vertical_gaps.md#main) on the full footprints $D_C$, before trimming. Separate sectors according to their links and omit the disk of the outer frame. For the resulting surface $S$ with $c$ components,
$$
           \chi(S)=n-I+m,\qquad \beta_1(S)=c-n+I-m\le 2I .
$$
Both the boundary after suppressing straight subdivisions with affine height and a conforming triangulation supporting the original height have size $O(n+I+m)$.

**Intrinsic description.** For the upper atlas cut every triangle along all actual intersection segments. At a transverse pair glue the side of $T_i$ below $T_j$ to the side of $T_j$ below $T_i$. Leave the other two sides and the original triangle edges unpaired. Use a separate vertex for each interval or circle of sectors in the link. Indeed, immediately below a generic point of a face there is a unique gap. The matching of [191](191_gluing_caps_after_shortening_vertical_walls.md#sides) restores that gap across any auxiliary wall, even if an edge ends farther below. At a generic pair the gap below both sheets uses their minimum while the two mixed gaps terminate in zero thickness. At an original edge the given face ceases to be a ceiling. This accounts for the open faces and edges and hence all sector links. The frame contributes one additional disk. Reverse height for the lower atlas.

On the individual triangles the plane straight-line graphs have combined size $O(n+I+m)$, counting two ends per pair and three crossings per triple. Extend each graph to a triangulation before cutting the slits, using only its vertices, for instance by completing to a maximal noncrossing straight-line graph. Keep consecutive collinear subdivisions. Cut and then glue as prescribed. Subdivisions along a common segment match. This proves the size bounds.

**Angles.** Use projected angles, allowing a boundary sector to exceed a full turn. Each interior vertex has angle $2\pi$. Summing triangle angles and using Euler's identity gives
$$
                  2\pi\chi(S)=\sum_{\partial S}(\pi-\theta).
$$
Original corners contribute $2\pi n$ in total. At an intersection endpoint the full sheet has a slit tip of angle $2\pi$. The terminating sheet splits into angles $t,\pi-t$, where $0<t<\pi$ and the first one attaches to one bank of the slit. The boundary angles become $2\pi+t,\pi-t$, with combined turn $-\pi$ and negative turn of magnitude less than $2\pi$.

At an interior triple the cone below all three planes gives one full interior turn. The cone above all three contributes no ceiling. Each mixed cone projects to the intersection of two homogeneous halfplanes with independent boundaries, obtained by comparing each lower support with each upper support. The one or two upper patches of this cone join in a single convex sector of angle less than $\pi$. These six boundary sectors use total angle $6\pi-2\pi=4\pi$, giving turn $2\pi$. Thus $\chi=n-I+m$. Every component has boundary by maximizing a generic linear function of the projection, so $\beta_1=c-\chi$.

For each component almost every direction achieves its maximum at a convex boundary corner. The set of outward supporting directions of a given corner has length at most $(\pi-\theta)_+$. These sets cover almost the entire direction circle even with self-overlap in projection. Positive turn therefore totals at least $2\pi c$. It follows that
$$
           2\pi\beta_1\le\sum_{\partial S}(\theta-\pi)_+\le 4\pi I ,
$$
since only the $2I$ segment ends contribute. $\square$

This counts the intrinsic surface. Deleting marked vertices as in [333](333_a_topological_obstruction_for_exact_spatial_cuttings.md#main) can create new holes even in a disk.
