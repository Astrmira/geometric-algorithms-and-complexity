# 471　两侧逐星删点，重复费用只剩固定边上的扇心序列

2026-12-18 · [English proof](#english) · [上层删点](307_removing_unmarked_vertices_from_a_locally_concave_roof.md#star) · [下层删点](381_removing_lower_vertices_without_creating_tilted_maxima.md#star) · [两图相遇](382_two_sided_coarsening_with_a_bound_on_the_remaining_overlay.md#trace) · [共同底链](470_many_changes_of_apex_over_the_same_polygonal_chain.md#main)

<a id="main"></a>

## 1　每次删星可以直接从旧星心取锥

采用 382 的曲面、上界 $u$ 和下界 $b$。蓝图向下，红图向上。红图的保护集 $Z$ 包含全部允许仿射倾斜的内部严格极大点，蓝图也保留 $Z$。固定点指 $Z$ 和原边界指定端点，其余点称自由点。对红图在第一轮前沿它自己的全部三角形边切开，应用 [381 定理 1](381_removing_lower_vertices_without_creating_tilted_maxima.md#main)。投影剖分不动，保护点高度全部升到上界，接回不产生保护集外的峰，体积在每只旧三角形上一次填满。此后每种颜色的固定点高度不变。

在一个待删星上令旧中心为空间点 $o$，投影为 $p$。旧邻点在投影中围成一只以 $p$ 为核点的星形多边形，半星时 $p$ 在一条直边上。作 382 的一轮重剖。蓝图用邻点上凸壳，红图用 381 的同时选高，红图的若干外围邻点也可能升高。记星上的新高度为 $g$。

**引理 1。** 可以取以下内点不交的填充，略去退化四面体。

* 新星域剖分的每只空间三角形和 $o$ 取锥。
* 红图上，若星的外围边有端点升高，还将该边上旧、新两线段间的竖直带三角化，和 $o$ 取锥。

半星的原直边上值不变，旧心和新三角形可以有共面。未动的投影三角形仍在旧、新两个仿射面之间直接填充。

<a id="rays"></a>

## 2　沿一条射线检查顺序

从 $p$ 发出一条一般射线，到达星外围时参数为一，令 $g(t)$ 为沿途新高度。红图上 $g$ 沿整条射线凹，$g(0)\ge z(o)$。于是
$$
                       \frac{g(t)-z(o)}t,\qquad 0<t\le1
$$
不增。给定 $0<q<1$，新三角形取锥在 $q$ 处扫出的高度为
$$
                    z(o)+q\,\frac{g(t)-z(o)}t,\qquad q\le t\le1 .
$$
它从 $g(q)$ 降到由旧心和新外围值插出的高度。余下到旧图的部分恰由竖直带补上。相邻三角形的扫出区间只接端点，常值区间只有零厚度。

蓝图上，$g$ 为旧邻点的上凸壳在星内的限制。任一有开部的新三角形的仿射面 $f$ 支撑所有旧邻点，且
$$
                                f(p)\le z(o).
$$
否则在这只新三角形的一个一般内点，用包含它的旧径向三角形作插值，得到的旧高度严格低于 $f$，与新图不高于旧图矛盾。故在新三角形的射线区间内上面的商为不减函数。连续接起各段，$q$ 处从 $g(q)$ 升到旧图高度。另一种方向亦不重叠。所有一般射线给出满维部分，取闭包完成证明。$\square$

<a id="records"></a>

## 3　哪些四面体可能被多次计算

采用 [382 第 2–4 节](382_two_sided_coarsening_with_a_bound_on_the_remaining_overlay.md#select) 的独立星轮次，参数 $\lambda\ge2$。每一颜色做到自由点数 $k\le\max\{\beta,M/\lambda\}$ 即停，$\beta$ 为曲面的第一同调秩，$M$ 为两份初始剖分的三角形总数加二。取每条**两端固定的边的一侧**，定向使相邻三角形投影在左。只在相邻第三点是自由点时跟踪它，把这点称为扇心。一个边侧的记录有两种。

1. 删除旧扇心，新三角形沿同一边侧使用另一自由点。记旧、新扇心 $A,A'$ 和有向底边 $B B'$。引理 1 正好给 $[A,A',B,B']$。
2. 原三角形的投影不动，扇心只升高。也记为 $[A,A',B,B']$，两扇心投影相同。

可保留零体积记录。没变高度也没换扇心时略去。直到第三点固定或该颜色停机，一侧的记录首尾相接。对蓝图可倒读并反转每一步，使两种记录都由低到高。

**定理 2。** 两侧所有轮次除上述记录外，合计只有 $O(M)$ 只四面体。每个边侧的记录数至多 $O(\log(2+\lambda))$，出现过的不同边侧合计 $O(M)$。相邻记录不必来自连续两个轮次。

**证明。** 一条固定边一旦出现便不再消失。重剖只动星的内部辐条，自由半星中心删去时，合并的边至少有一端原为自由点。三个顶点都固定的三角形也一直不变。由最终剖分规模，曾出现的固定边和全固定三角形各有 $O(M)$ 个。每轮至多为一个边侧产生一项。

每轮开始时，至少两个自由顶点的三角形只有 $O(k+\beta)=O(k)$ 只，因为自由点诱导图简单，边数满足 382 的曲面欧拉估计。轮末同样至多 $O(k)$ 只，这里用轮初的 $k>\beta$。未重剖三角形的非记录费用及引理 1 的竖直带均受此界控制。确实，一条升高的外围边至少有一个自由端点，旧星心也自由。新三角形取锥时，若有至少两个自由点则同样计费，若全固定则只在初次出现时计费。若恰有两个固定点，且其固定底边是新造的，按底边首次出现计费，每边至多两侧。余下的恰是第 1 类记录，因为旧固定边不可能是以本轮星心为端点的辐条。每色轮初的 $k$ 几何递减，故总数为 $O(M)$。$\square$

<a id="scope"></a>

## 4　记录仍有几何限制

在每一步记录中，新、旧扇心都严格位于投影底边左侧。比较两图在该边附近的高度次序，就得到 470 的条件 1。取任意一组记录，只要它们是一排相接底边上的同一列扇心变动，且首尾扇形分别支撑整排底边，就可应用 470。记录的开体积不交来自实际填充，无须为子组保留和其他组相同的边界网格。

这一归并仅限于每个待填开体积在实际空间中不重复的应用。若只给抽象图册，在不同层次的投影中还需保证用一块整体替换前后，能识别所填空间的位置。应用到 [383](383_controlling_both_interpolation_meshes_before_coarsening.md#main) 的真实间隙时开体积不重叠。

<a id="english"></a>

## English proof

Use [382](382_two_sided_coarsening_with_a_bound_on_the_remaining_overlay.md#main). Fix the designated boundary vertices and the protected set $Z$, which includes all tilted peaks of the red lower graph. On red, before starting its rounds, cut along every edge and apply [381](381_removing_lower_vertices_without_creating_tilted_maxima.md#main). This keeps the projected triangulation, raises $Z$ to the upper graph, and introduces no peak outside $Z$. Fill between affine functions on each old triangle. All fixed heights now stay fixed for that color. Blue decreases by the upper hull replacement, red increases by the simultaneous choice in 381.

**Cone lemma.** In a deleted star with old spatial center $o$ projecting to $p$, cone every new lifted triangle to $o$. On red, also triangulate and cone to $o$ the vertical strips between old and new perimeter edges whenever an endpoint rises. Discard degeneracies. This fills the change with disjoint interiors. A half-star has unchanged height on its straight boundary. Treat untouched projected triangles by filling directly between affine graphs.

Indeed, parametrize a generic ray from $p$ out to the perimeter by $0\le t\le1$. For the new height $g$ on red, concavity along the ray and $g(0)\ge z(o)$ give that $(g(t)-z(o))/t$ is nonincreasing. At parameter $0<q<1$ the cones sweep
$$
                   z(o)+q\,\frac{g(t)-z(o)}t,\qquad q\le t\le1 .
$$
They go from $g(q)$ to the interpolation between $o$ and the new perimeter. The vertical strips give exactly the rest down to the old graph. For blue the new graph is the upper hull of the old neighbors restricted to the star. Each new triangle plane $f$ supports all neighbors from above and satisfies $f(p)\le z(o)$. Otherwise the old radial interpolation at a generic interior point of that triangle would be strictly below the new one. Thus the quotient is nondecreasing on every affine piece and by continuity on the whole ray. The sweep goes from $g(q)$ to the old graph. Flat intervals carry zero thickness. Taking closures proves the lemma.

Use the independent star rounds of 382 with $\lambda\ge2$, stopping each color once the number of free vertices $k$ is at most $\max\{\beta,M/\lambda\}$. Here $\beta$ is the first Betti number and $M$ the sum of initial triangle counts plus two. Orient each side of an edge with two fixed endpoints $B,B'$ so the incident triangle lies to its left. Follow its free third vertex, the apex. Record $[A,A',B,B']$ whenever deletion replaces a free apex $A$ by a free apex $A'$, or whenever an unchanged projected triangle raises its free apex from $A$ to $A'$. These are precisely the corresponding cones or wedges. Zero volumes may be recorded. Successive records on a side concatenate until the apex becomes fixed or that color stops. Reverse the sequence and the steps for blue so both lists ascend.

**Counting lemma.** Outside these records all rounds together use $O(M)$ tetrahedra. There are $O(M)$ different sides, with $O(\log(2+\lambda))$ records each.

A fixed edge persists since deletion removes spokes at a free center, and merging boundary edges at a free center removes no fixed edge. Every all-fixed triangle persists as well. The final triangulation thus bounds their total number. In a round starting with $k>\beta$, triangles with at least two free vertices cost $O(k)$ both before and after the round, by the simple induced graph bound in 382. This also pays for the vertical strips, since a rising perimeter edge has a free endpoint in addition to the old free center. Untouched projected triangles either cost this amount, are all fixed, or give a record. Among cones to new triangles, all-fixed ones are charged once, and ones with exactly two fixed vertices on a newly created fixed edge are charged to its creation, at most twice per edge. Every other cone with two fixed vertices is a record on the old perimeter. The starting counts $k$ decrease geometrically and each side gives at most one record per round.

In each ascending record both apices project strictly to the left of the base edge. Order near that edge gives the first condition of [470](470_many_changes_of_apex_over_the_same_polygonal_chain.md#english). A common sequence over consecutive base edges with supporting end fans can therefore be replaced by that result whenever the open volumes are disjoint in actual space, as in the real gaps of [383](383_controlling_both_interpolation_meshes_before_coarsening.md#main). A purely abstract atlas with coinciding spatial volumes would need separate control of the sheets.
