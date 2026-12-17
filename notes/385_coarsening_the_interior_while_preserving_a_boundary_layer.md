# 385　删去深处的点，靠边界的三角形只填一次

2026-12-17 · [English proof](#english) · [调整下层高度](381_removing_lower_vertices_without_creating_tilted_maxima.md#main) · [两图删点](382_two_sided_coarsening_with_a_bound_on_the_remaining_overlay.md#main) · [浅层分片](386_cutting_a_surface_with_few_vertices_far_from_the_boundary.md#main)

<a id="main"></a>

## 1　把距离和真正发生重剖的区域分开

采用 382 的曲面、两张相合三角剖分、原边界等高和内部保护集 $Z$。蓝图给局部凹上界 $u$，红图给下界 $b$。$Z$ 含全部红峰，$s=|Z|$，$\beta=\dim H_1(S;\mathbb F_2)$。两图都保留 $Z$ 和原边界的 $P$ 个指定端点。在指定端点之间，边界投影直，高度仿射，途中有半平面邻域。一次只处理一种颜色，以下距离、三角形和顶点都在正在处理的这张图上计算。把 $Z$ 和指定端点合称固定点。其余 $k$ 个自由点包括可省的直行边界分点。固定只指保留顶点。

取实数 $D\ge1+s+\beta$。设 $k>D$，令
$$
                    d=\lceil\log_2(2+k/D)\rceil.
$$
**定理 1。** 可以用 382 的操作缩小这张图，保持两图的原有条件，填满本次取走的体积。费用为 $O(P+k)$。结束时至多 $D$ 个顶点到固定点集的图距离大于 $d$。若另一颜色始终不动，两图中开三角形相遇对数至多乘
$$
                          2^{O(d^2)}.                          \tag{1}
$$
图距离沿三角剖分的边计。终态距离在新图上算。

<a id="layer"></a>

## 2　一层点和它的两侧

从全部固定点作多源广度优先搜索，记**初始**距离为 $a(v)$。每个分支都有指定边界端点。在 $1\le h\le d$ 选一层，使 $a=h$ 的点数 $j\le k/d$。距离至多 $h$ 的点暂时全部保留。只删初始距离大于 $h$ 的点，称为深点，当前还有 $w$ 个。

只要 $w>D$，就能选 $c w$ 个互不共三角形的深点，星度各为 $O(k/w)$，其中 $c>0$ 是绝对常数。这里及下文，星度数入射三角形。证明同时给出每轮要付的费用。

- 所有含有 $a<h$ 顶点的原三角形在整个过程中保持原投影和原邻接顶点。起初没有深点和这样的顶点共三角形。每次删星只在星内用外圈邻点重剖，故归纳一直如此。即使删去半星中心，略过的也是深点。所有初始距离不超过 $h$ 的点沿最短路回到固定点的边仍在，因为路径上每条边至少有一端距离小于 $h$。
- 其余三角形的三个顶点全在第 $h$ 层及当前深点中。它们合计 $O(j+w+\beta)$ 只。事实上这些顶点都有整圈或半圈邻域，投影直边的起点、终点和起始扇区决定唯一延拓，故诱导图简单。封住边界后用欧拉不等式，边数为 $O(j+w+\beta)$。每条边最多接触两只三角形。对仅由深点诱导的图也有 $O(w+\beta)=O(w)$ 条边。
- 至少四分之三的深点在深点图中度数有绝对常数上界。另至少四分之三的深点星度为 $O((j+w+\beta)/w)=O(k/w)$。在交集中贪心选取独立集就得到所需比例。

对蓝图用 [307 的星内上凸壳](307_removing_unmarked_vertices_from_a_locally_concave_roof.md#star)，对红图用 [381 §4](381_removing_lower_vertices_without_creating_tilted_maxima.md#star)。蓝图接回后仍局部凹，保留全部指定高度，按 [334 定理 1](334_tilted_maxima_and_removing_interior_constraints.md#main) 支配原下层。红图允许邻点高度改变，接回后仍无 $Z$ 外的新峰。两种操作都只删除所选中心。

<a id="cost"></a>

## 3　没有重剖的三角形延后填

轮数 $t=O(d)$，且各轮开始时的 $w$ 之和为 $O(k)$。对不含 $a<h$ 顶点的部分，每轮按 381、382 的星形域和单三角形计费。全部星的旧三角形互不重叠，重剖也只用同一批外圈点。总费用
$$
                 O\left(\sum w+t(j+\beta)\right)=O(k),
$$
因为 $j\le k/d$，且 $\beta d\le Dd=O(k)$。

含有 $a<h$ 顶点的各三角形始终不变形。红图即使调高了某些邻点，这些三角形上的高度在每轮也都是仿射的，而且单调不降。只在该三角形上取初始和最终两张仿射图，中间区域是由常数个半空间围成的凸体，一次填满即可。蓝图同理，方向相反。共用投影边上不要求两侧三角化一致。所有开体积按原投影三角形的内部和每轮的高度区间分开，所以推迟填充不会造成内部交叠。由欧拉计数原图有 $O(P+k+s+\beta)=O(P+k)$ 只三角形，得到所称总费用。

每轮改动区域中的新三角形数逐星至多 $O(k/D)$，未动三角形仍用一只。用 [382 §4](382_two_sided_coarsening_with_a_bound_on_the_remaining_overlay.md#trace) 的开集见证逐轮计相遇对，得到 (1)。最后至多 $D$ 个深点，其余点保留了 §2 的短路。$\square$

此处只要求深处剩的点少。第 $h$ 层外侧可以留下很多点，下一步利用它们有短路回到边界或 $Z$。

<a id="english"></a>

## English proof

Use the two triangulations of [382](382_two_sided_coarsening_with_a_bound_on_the_remaining_overlay.md#main). The boundary values agree. Keep the $P$ ends of the prescribed straight affine boundary sections and the $s$ interior vertices of $Z$ in both triangulations. The latter contain all tilted strict local maxima of the lower function. Interior points and redundant boundary points have full and half plane charts, respectively. Write $\beta=\dim H_1(S;\mathbb F_2)$. Hold one triangulation fixed. In the other, call the $k$ vertices outside the prescribed set free.

**Theorem.** For $k>D\ge 1+s+\beta$ set $d=\lceil\log_2(2+k/D)\rceil$. We can coarsen the chosen triangulation toward the other one, preserving the same hypotheses, at a filling cost of $O(P+k)$ tetrahedra. At most $D$ vertices of the resulting graph are farther than $d$ edges from the prescribed set. The number of pairs of open triangles meeting in the surface increases by a factor of at most $2^{O(d^2)}$.

**Proof.** Run breadth first search from the prescribed set and keep the initial distance $a$ as a label. Among levels $1,\ldots,d$ choose $h$ of size $j\le k/d$. Delete only vertices of label greater than $h$, called deep. As long as the current number $w$ of deep vertices exceeds $D$, delete an independent set of at least $cw$ of them for an absolute $c>0$.

Here are the invariants and the choice of the set. Initially no deep vertex is adjacent to one of label less than $h$. Retriangulating a star uses only its ring of neighbors. Hence all triangles incident to a vertex of label less than $h$ retain their three vertices and their projection throughout. Every vertex at distance at most $h$ keeps a path of length at most $h$ to the prescribed set. Each edge of that path has an end at distance less than $h$.

All other triangles use only level $h$ and the current deep vertices. These vertices are free. The graph they induce is simple since the straight projection and the initial direction in a full or half plane chart determine the edge. Capping boundary components and using Euler's inequality gives $O(j+w+\beta)$ edges and thus at most that order of triangles. On the deep vertices alone the edge count is $O(w+\beta)=O(w)$. By averaging, at least half the deep vertices simultaneously have bounded degree in the deep graph and are incident to $O((j+w+\beta)/w)=O(k/w)$ triangles. Greedy selection gives the claimed independent set.

For the upper triangulation use [307](307_removing_unmarked_vertices_from_a_locally_concave_roof.md#star) and the maximum principle of [334](334_tilted_maxima_and_removing_interior_constraints.md#main). For the lower triangulation use [381](381_removing_lower_vertices_without_creating_tilted_maxima.md#star), allowing changes to retained heights while preventing new tilted maxima outside $Z$. The number of rounds is $t=O(d)$, and the sum of the values of $w$ is $O(k)$. In the region with all labels at least $h$ use the linear star fillings and single triangle fillings of 381–382. They cost
$$
             O\left(\sum w+t(j+\beta)\right)=O(k)
$$
since $j\le k/d$ and $\beta d\le Dd=O(k)$.

On each remaining triangle only the heights can change. They move monotonically, and both the initial and final functions there are affine. Fill the convex region between these two graphs in one operation. There is no requirement for matching side subdivisions. This incurs $O(P+k+s+\beta)=O(P+k)$ additional cost even if some boundary fans change height in every round. The open volumes are disjoint by the projected domains and the order in height. Finally each star creates $O(k/D)$ triangles. Every new open intersection with the fixed triangulation has a witness in an old triangle of the same star, as in 382 §4. Multiplying over the rounds proves the bound on the number of pairs. The retained paths prove the distance claim. $\square$
