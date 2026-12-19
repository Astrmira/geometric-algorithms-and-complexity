# 908　最优装填中只须保留一类相交，两端都不能任意换路

2026-12-19 · [English proof](#english) · [相交](901_intersecting_directed_lenses_and_minimal_witnesses_in_a_monotone_drawing.md#main) · [删边](904_a_six_factor_packing_bound_for_deleting_arcs_to_unique_directed_paths.md#main) · [层流取整](906_integer_rounding_for_laminar_lenses_by_the_two_sides_of_an_edge.md#main) · [配对流](907_rerouting_the_exact_wall_load_through_paired_intervals.md#main)

<a id="main"></a>

## 1　开部相交的区间必须碰到公共投影的一端

给 901 的单调平面画法。使用 904 的有限非负边容量，每只透镜单位收益相同。对两只透镜 $A,B$，令 $J$ 为它们横向开区间的交，$K$ 为两只开内部之交的横向投影。总有 $K\subseteq J$。

**定理 1。** 任给一份装填，可保持总份数不变、每道边的用量不增，做到如下性质。若正份数的 $A,B$ 有公共内点且互不包含，则 $K$ 是一个开区间，恰与 $J$ 共用一个端点。原份数全为整数时可保持整数。

**证明。** 固定原总份数，将每条边的原用量作为新容量。先将所有透镜的面积按份数加总取最小，再在并列最优者中将面积平方按份数加总取最大。透镜只有有限多只，实数可行域紧，整数可行域有限。以下每次以 $A,B$ 份数中较小者为一批，同时各去掉一批，补两只各一批。

若 $K$ 有两支以上，取其中两支，由 901 得到各自交盘。两盘在水平方向分离，边界不共边，所用的边都在原来的两条边界上。两只面积都严格小于每个原盘的面积，矛盾。故写 $K=(a,b)$，$J=(c,d)$。

若 $a=c,b=d$，在公共区间内两竖截段处处有正长公共部分。取交盘与并盘。并盘在公共部分取较高的上路和较低的下路，在其余位置沿原盘。由连续性，较晚起点和较早终点都在另一盘内或边上，故不会出现竖直跳跃。两盘都由整边组成，边界合计未增加任何边的用量。面积和不变。并盘严格大于两个原盘，交盘严格小于两个原盘，故平方和严格增加，矛盾。

若 $c<a<b<d$，对每个横坐标将活跃的上、下路高度**带重数**排序。有四个高度时按相邻的第一、第二配对，第三、第四配对。有两个高度时直接配对。在 $c,d$ 附近原来的两个截段内部不交，所以进出公共区间只需保留原来配对。相等高度出现并列时沿重合边按重数使用。

这些配对的严格间隙各沿横向取极大连续开区间。在区间内两界沿原边向右，换路只能在共点或共段。间隙在左右端消失，故得到透镜。在 $c,d$ 如遇并列，可在两段都退化到同一点时直接断开。只在原边内部延续的段照常接续。每个横坐标上使用的各高度重数不超过原值，故各边使用次数也不增。在 $(c,a)$ 取普通横坐标，两段都有正长，至少有两只所得透镜。它们的面积总和至多为
$$
             |A|+|B|-2\,|\operatorname{int} A\cap\operatorname{int} B| .
$$
事实上每根普通竖线上，两个原截段中恰好只被覆盖一次的部分，恰为排序后两个间隙，忽略端点。因此取任意两只就使所计面积严格减少。矛盾。余下的情形正是所述的单端相交。$\square$

<a id="gap"></a>

## 2　六个顶点上不能把最优值完全层流化

取
$$
  a=(0,0),\quad c=(1,4),\quad v=(2,2),\quad
       w=(3,2),\quad d=(4,1/2),\quad b=(5,0).
$$
每条边画成直线，容量都是一。用路的顶点串表示边集。只放下列两盘的边界
$$
               A=(avwb,ab),\qquad B=(cwd,cvd).
$$
两盘只有 $v,w$ 两个公共边界点，$d$ 在 $A$ 内部。逐个从有两条出边的点 $a,c,v,w$ 出发，另有且仅有
$$
                  C=(vwd,vd),\qquad D=(cw,cvw).
$$
其中 $C$ 是交盘，$D$ 在 $B$ 内且与 $A$ 的开部不交。$K=(2,4)$，$J=(1,4)$。

$A,B$ 可各装一份。边 $vw,vd$ 击中所有透镜，所以不加层流要求的分数与整数最优值都是二。层流族不能同时用 $A,B$。不用 $B$ 时其余三盘都用 $vw$。不用 $A$ 时，$B,C,D$ 两两共边，但无三盘共边，所以任意两只的份数和至多一，三只各装半份可行。因此
$$
         P=2,\qquad P_{\rm lam}=3/2,\qquad
                      P_{\rm lam}^{\rm int}=1 .
$$
重复使用该图的不交拷贝可按比例放大差额。904 的常数倍比较仍成立。

<a id="english"></a>

## English proof

Use equal unit rewards and finite nonnegative edge capacities as in 904. Write $J$ for the intersection of the two open horizontal projections and $K$ for the projection of the intersection of the two interiors.

**Proposition.** Preserve total weight without increasing any edge load. One can arrange that any two positive lenses with overlapping interiors and neither containing the other have $K$ an open interval sharing exactly one endpoint with $J$. Integer packings can stay integer.

Fix the total weight, impose the old loads as upper bounds and minimize the weighted sum of areas. Among ties maximize the weighted sum of squared areas. Both extrema exist by compactness or finiteness. In each exchange replace equal amounts on the two old lenses by that amount on each of two new lenses, using the smaller old weight.

For a crossing pair $A,B$, two components of $K$ would give two intersection lenses by 901, with no shared edge and each smaller than either original. This reduces the objective. Thus write $K=(a,b)$ and $J=(c,d)$.

If $K=J$, take the intersection and the union. In the common interval the sections overlap throughout. The later start and earlier end lie in the other closed disk by continuity. Thus the outer envelope has no vertical jump and both boundaries are made of whole edges with no increase in multiplicity. Total area stays fixed, and the sum of squares increases strictly.

If $c<a<b<d$, sort the active heights with multiplicity on each vertical line. Pair consecutive ranks, first with second and third with fourth. When there are only two heights pair them. This agrees with the original pairs just inside either end of $J$, since the two intervals have disjoint interiors there. Continue each positive gap until it vanishes, allowing a split at a coincidence. Each maximal positive gap traces a lens. Its boundaries switch only at vertices or along coincident edges, counting copies. No edge load increases. There are at least two lenses since both gaps have positive length at a regular abscissa in $(c,a)$. The total area of all the new lenses is the area of the symmetric difference, by the ordering on each vertical line. Keeping any two decreases total area strictly. This proves the proposition.

For the obstruction take the six points and the straight unit-capacity edges listed in §2. Following the two outgoing choices at each possible start gives exactly the four lenses $A,B,C,D$ listed there. Only $A,B$ cross, with $J=(1,4)$ and $K=(2,4)$. Both can be taken in full and the two edges $vw,vd$ hit every lens, so the unrestricted integer and fractional optima are two. Without $B$ the others share $vw$. Without $A$, the three remaining lenses are laminar and pairwise share edges, with no edge common to all three. Their optimum is $3/2$ by adding the pair inequalities and taking halves, or one with integrality. Thus even a single such crossing can force a loss in laminarization.
