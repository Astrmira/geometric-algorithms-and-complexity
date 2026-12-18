# 568　沿最靠外的蓝边截断边界扇形

2026-12-18 · [English proof](#english) · [下一步填充](569_linear_filling_with_no_interior_peaks_or_roof_vertices_on_a_disk.md#main) · [星的局部投影](307_removing_unmarked_vertices_from_a_locally_concave_roof.md#star) · [直链](563_exposing_interior_vertices_on_straight_cuts_with_a_chord_above_the_floor.md#main)

<a id="main"></a>

## 1　要留下的是短边界

设 $S$ 为 334 的紧直边曲面，每个分支有边界，内点投影有一圈平面邻域。给红蓝两份直边三角剖分，边界分点一致。各有 $T,U$ 只三角形。红图有 $k$ 个内部顶点，记 $\beta=\beta_1(S)$。本篇假设红图中**没有开部在内部而两端在边界的边**。这项假设会在 569 中由一次整体降面得到。

称有一条边界边的红三角形为外三角形。先排除单只三角形组成的分支。每只外三角形的对顶点必在内部，且只有一条边在边界。把围绕同一个内部点 $A$ 的连续外三角形分成扇形，每扇的角小于 $\pi$。写一扇为
$$
             AB_0B_1,\ldots,AB_{h-1}B_h,\qquad h\ge 1.
$$
两侧为 $AB_0,AB_h$，外链 $B_0\cdots B_h$ 在曲面边界。由一圈星的投影，每扇在投影中是简单盘。

**引理 1。** 能分成 $O(k+\beta)$ 扇。在每扇取下一块含整条外链的闭盘，称为外片，有且只有以下两种操作。

* 整扇取下。
* 取一条开部在扇内的蓝边子段 $CD$，$C,D$ 分别在两侧的相对内部。沿它取下外片，剩下三角形 $ACD$，称为尖部。

选法保证下列性质，规模都按各扇合计。

1. 外片用到的两段侧边与蓝边的普通横穿合计 $O(T+U)$。将蓝图分别限制到全部外片和余部，可以用合计 $O(T+U)$ 只三角形。限制红图也有此界。无须把两图做公共细分。
2. 余部每个内部红、蓝顶点各是相应的原内点。余部和所有外片的第一同调秩之和至多 $\beta$。
3. 余部的边界能分成 $O(k+\beta)$ 段。每段要么沿一条红边，要么沿某一条蓝边的截段 $CD$。允许暂时略去段内另一种颜色的分点。除各尖部的底 $CD$ 外，余部红图只需 $O(k+\beta)$ 个顶点，条件是把每个尖部看作一整片，先不计其中通向底的辐条。每个尖部两腰上只须保留常数个切分点。

<a id="count"></a>

## 2　有多少扇形

写 $p$ 为边界边数，$c$ 为分支数。欧拉公式给 $T=p+2k+2\beta-2c$。恰有 $p$ 只外三角形，故其他三角形至多 $2k+2\beta$ 只。按中心分连续段时，每个断口邻接一只其他三角形，整圈无断口时只按中心计一次。每个连续段按总角贪心拆成严格小于 $\pi$ 的极大前缀，再处理余项。任意相邻两块总角至少 $\pi$，整圈仅有 $2\pi$。因此扇数为 $O(k+\beta)$。

<a id="bar"></a>

## 3　只有通往另一侧的蓝边可能重复收费

在一扇内考虑所有如上所述的 $CD$。它必须是**一条蓝三角剖分边**的一部分，允许平坦的辅助蓝边。取最靠近外链的一条。若没有，整扇取下。

这些截段各自把 $A$ 和外链分开。因扇角小于 $\pi$，靠 $A$ 一侧恰为三角形 $ACD$。各截段互不横穿，按两侧上离 $A$ 从近到远的次序嵌套。允许共端。最靠外的一条同时在两侧取得最远位置。选中段的开部没有蓝顶点。

考察位于外片侧边开部的普通横穿，从该处沿蓝边向外片内走。

* 若在开部遇蓝端点，按该端点的这次边入射计。走到扇的外链也一定是蓝端点，因为外链就在曲面边界。
* 不能横穿 $CD$，也不能从同一条直侧边再出去。若到达对侧的相对内部而途中没有端点，就得到一条更靠外的截段。这里即使到达 $C$ 或 $D$，也或者已遇蓝端点，或者与选中蓝边在其内点相交，后者只可能沿同一条直线，无法从另一处普通横穿进入。
* 到扇角点时，$B_0,B_h$ 在边界，到 $A$ 则必须与出发侧共线，不是普通横穿。

所以每次这样的横穿可以反向追到一个有方向的蓝端点入射，其向外走的第一处出界就是这次横穿。不同扇的开部不交，每个入射只需常数次。蓝端点在侧边上时也按扇区计。沿侧边重合时只在蓝端点或截口端点分段，那里没有普通横穿。位于截口端点的相遇另按每扇常数次及实际蓝入射数计。故第一项的横穿数成立。

限制蓝图时只沿这些侧段和每扇至多一条已有蓝边子段切开。若端点在高次顶点处，围绕该顶点切开的角数只按原入射次数与新射线数之和计。限制红图时每条 $CD$ 只在本扇内穿过至多 $h$ 只红三角形。故两种限制各自的边界及边段总量都为 $O(T+U)$，在原三角形内补三角化也只需同阶。

<a id="rest"></a>

## 4　余部的记账

所有切线组成的图的每一分支都沿某条侧段通原边界。按扇区开缝，可以从边界沿树逐边切开，再切其余边。每次都有一端已在边界，故第一同调总秩不增，见 [330 第 3 节](330_opening_exceptional_faces_without_paying_for_every_hole.md#slit)。只在这些切线和原边界上增加顶点，故没有新内点。这里限制蓝图时补的三角化也不必添加内点。

余部由全部非外三角形和至多每扇一个尖部组成。每条侧边至多是两扇的侧边，两侧切到不同位置时保留两个切点即可。按这些端点分开，非外三角形和尖部所占的边段与角次数合计 $O(k+\beta)$。尖部的其他红分点只在 $CD$ 内部，辐条从 $A$ 通向这些分点。特别地，余部侧边上可能有许多**蓝色**分点，底边上可能有许多**红色**分点。两种分点在 [569 第 3 节](569_linear_filling_with_no_interior_peaks_or_roof_vertices_on_a_disk.md#tip) 用不同操作去掉。$\square$

本引理没有把每只扇的全部红蓝横穿算成线性。一只扇中可以有大量互相平行的蓝截段。只需给最靠外截段之外的两侧付费。

<a id="check"></a>

[整数与有理数核验](../experiments/verify_boundary_fan_trimming.py)在 9,952 份盘与分扇选择中检查 47,960 只扇和 131,759 次不重复的有向入射收费，含 4,123 对相邻扇在共边上截点不同的情形。另对 729 条起伏外链核对被缺口截开的 5,427 段。有限核验只测几何计数，不替代曲面和高度证明。

<a id="english"></a>

## English proof

Let $S$ be a compact straight triangulated surface with boundary on every component, with a locally one-sheeted projection at every interior point as in Note 334. The red and blue triangulations have the same boundary subdivision and respectively $T,U$ triangles. Write $k$ for the number of interior red vertices and $\beta=\beta_1(S)$. Suppose no interior red edge joins two boundary vertices. Omit components consisting of one triangle.

**Fan lemma.** The red triangles incident to boundary edges can be grouped into $O(k+\beta)$ consecutive fans around interior vertices, each of angle less than $\pi$. From each fan with centre $A$ and boundary chain $B_0,\ldots,B_h$, remove either the whole fan or the outer part cut off by a subsegment $CD$ of a single blue edge joining the relative interiors of the two sides $AB_0,AB_h$ through the open fan. Call the removed closed disks caps and the remaining triangles $ACD$ tips. There is a choice with the following properties.

* Restricting either triangulation separately to all caps and the remainder costs $O(T+U)$ triangles without new interior vertices. The sum of the first Betti numbers does not increase.
* The remainder consists of $O(k+\beta)$ non-boundary triangles and tips. Their sides require only $O(k+\beta)$ pieces in total, ignoring extra blue subdivisions along red sides and extra red subdivisions along blue bases $CD$. The latter red subdivisions in a tip are joined by spokes to $A$. Each tip needs only constantly many cut points along its two legs.

**Proof.** If there are $p$ boundary edges and $c$ components, Euler's formula gives $T=p+2k+2\beta-2c$. Each boundary edge has an interior vertex opposite it, so exactly $p$ triangles have a boundary edge. Group these triangles into runs about their centres. Each break uses a corner of a non-boundary triangle, and a full circle counts once at its centre. Split each run greedily into maximal prefixes of angle strictly below $\pi$. Consecutive blocks have combined angle at least $\pi$, so only constantly many are needed per run. Each fan projects injectively by the one-turn star property.

In each fan take the outermost eligible blue segment, removing the whole fan if none exists. Each eligible segment has open part inside the fan, cuts off a triangle at $A$, and has no blue vertex in its open part. These triangles are nested since the segments cannot cross. Ties at one end cause no problem.

Follow a blue edge from a proper crossing on the open part of an outer side of a cap into that cap. It must terminate there or on its boundary. Indeed, exit through the other side without an endpoint would produce a farther eligible segment. There is no proper crossing of the chosen blue segment and no second crossing of the same straight side. Reaching the outer chain requires a blue endpoint since it is on the surface boundary. Reaching $A$ would entail collinearity. At the end of a chosen segment, a different blue edge can meet it only at a blue vertex. Thus we can charge to a directed blue incidence, whose first exit on reversing the path recovers the crossing. Open caps are disjoint. Overlaps on a side need only endpoints. Contacts at cut endpoints are counted by the number of cuts and the degrees there, with the sectors at a common point taken in cyclic order. This bounds the total number of subdivisions needed for blue by $O(T+U)$. For red, each chosen segment cuts at most the $h$ triangles of its own fan. Triangulate the restrictions without interior Steiner points.

Every component of the cutting graph meets the original boundary along a side. Slit in rooted tree order, then slit the remaining edges. Each slit has at least one endpoint already exposed, so total first Betti number cannot increase by Note 330. All new vertices are on the cuts. Each radial side belongs to at most two fans, hence at most two cut positions have to be respected even if the neighbouring fans stop at different heights. What remains is precisely the claimed collection of triangles and tips, with boundary counted by sectors. This argument does not bound the number of crossings of the two full triangulations. $\square$
