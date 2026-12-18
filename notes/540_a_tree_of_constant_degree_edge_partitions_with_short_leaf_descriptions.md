# 540　逐室分割，检验看整棵树，叶室只看一条路径

2026-12-18 · [English proof](#english) · [原边分割](516_direct_switches_outside_a_sparse_list_at_all_sampling_rates.md#list) · [切片上的检验](524_inner_zone_bounds_for_lateral_switches_and_a_two_degree_cutting_criterion.md#mark) · [凸室中的回路](539_convex_rooms_charge_the_logarithm_only_to_active_boundary_chambers.md#main)

<a id="main"></a>

## 1　两种次数出现在同一棵树中

对 $n$ 张一般位置三角形，固定原边顺序和观察方向。给整数 $k\ge1$。有绝对常数 $c>1$，以及两两不交的有限个开半代数集 $C$，称为叶室。允许叶室不连通。每室有一张活跃标签表 $A_C$，包含所有原边遇到 $C$ 的标签。可要求对应三角形均在室内有面积。写 $s_C=|A_C|$。

**定理 1。** 可同时做到

1. $\displaystyle \sum_C s_C^2\le 2^{-k}n^2$。
2. 每只室只需相交 $k$ 个固定次数多项式的指定开区，精确定义见下节。其补集连通分支数为 $O(k)$。一条真交段在室中至多分成 $O(k)$ 段。每张真三角形在该室内的截片闭包是带分段光滑边界的平面区域，分支数、边界圈数、分段数及一般线性函数沿边界的极值数均为 $O((1+k)^2)$，包括空截片。
3. 选定一批普通横穿，全部在叶室开部，且每次的两个定义标签都在本室活跃。从每次横穿沿两条定义截段均能各到达至少一个真端点，所走闭段都在同一叶室。另有总计 $O(n^2)$ 条例外红小段。两端均选定的非例外红小段，**整个闭段**在同一叶室。
4. 记 $X$ 为全部普通横穿数，$Y$ 为其中不能由原边沿竖直方向直接看见的数量。遗漏总数 $E$ 满足
$$
 E=O\left(n^2\mathcal A(\min\{n,c^k\})+
                    \min\{Y,n^2\Psi(n)\}\right),                  \tag{1}
$$
其中 $\mathcal A,\Psi$ 如 524。第 1–3 条不依赖第 4 条的平面上界。

此处的 $O(k)$ 来自一条根叶路径。直接拿**全部节点的乘积**分出叶室，再逐室数真交段的分段，不能沿用这个线性估计。

<a id="tree"></a>

## 2　分割和选择

根室为全空间。对每个非空节点取有原边遇本节点的标签，共 $s$ 个。对它们的 $3s$ 条原边支撑直线，用 [Guth 定理 0.3](https://arxiv.org/pdf/1410.8871#page=2) 取次数至多 $d$ 的非零多项式 $p$。这里 $d$ 是以后不再改变的绝对大整数。每个孩子是父室与 $\mathbb R^3\setminus Z(p)$ 的**一整个环境连通分支** $V$ 的交，不再按交后的连通分支拆开。无原边进入的节点可以终止并略去。

每个孩子至多有 $C_0s/d^2$ 个活跃标签，所有孩子合计至多 $3(d+1)s$ 个。第二项只需沿原直线数 $p$ 的零点，若整条在零集上就不进入任何孩子。故孩子标签数平方和至多
$$
                   3C_0(d+1)s^2/d^2\le s^2/2 .
$$
固定这样的 $d$，归纳至深度 $k$。每个节点的孩子数有绝对上界，由同一文第 1 页的补域分支界即得。把所有实际内节点的多项式相乘得非零 $F$，次数至多 $c^k$。若提前没有活跃标签可分，则该处不补节点。

按 524 用 $F$ 作就近检验。凡沿每条定义截段能分别走到一个真端点且闭段都避开 $Z(F)$ 的普通横穿，就选定。两条路的并连通，故在每层都留在同一孩子中。所到的真端点让此孩子有相应活跃标签，不会提前终止。对每份 $e,T$ 表，能通向左端者都分给左端，其他分给右端。分配最多改变一次。因此两端分配不同的相邻红小段合计 $O(n^2)$ 条。其余的两端选定小段均在所选道路上。按 516 只算直接换面，再按 524 算全体，取小即得 (1)。若全表平面落在零集，两篇均已计入这类遗漏。

<a id="shrink"></a>

## 3　把检验留下的紧集放在室内

对所有节点，同时取充分小的正水平值 $\delta_p$，同一多项式在不同节点可以独立选值。在每条根叶路径上，把每个条件 $x\in V$ 改为
$$
                     x\in V,\qquad |p(x)|>\delta_p .             \tag{2}
$$
所有选定道路都是不碰 $Z(F)$ 的闭线段，且数目有限。取值可让所有道路连同端点都留下。最终取原边仍遇该开室者为活跃标签，空表可删。平方和不会增加，且每条道路所需的标签仍在。不同室的闭包已由分叉节点的非零水平相隔。一条原边若遇某室闭包，也已遇收缩前相应的室。

逐个选择正则水平，使两号水平在环境、每张真面、原边直线、真交直线上均横截，避开有限的原顶点、交段端点、三重交和普通横穿。还可要求在每个真面上与较早的水平曲线横截，避开先前的曲线交点及与各指定直线已有的交点。对常值限制直接排除相等。其余在光滑流形上对实值光滑函数取正则值，只有零测集需避开。这样一条原边若遇最终室的闭包，或在室内，或只触及一道横截水平并在一侧进入。故非活跃标签的原边连最终室的闭包也不碰。

对 (2) 的单个条件，补集为 $\mathbb R^3\setminus V$ 与 $\{|p|\le\delta_p\}$ 的并。也可写成 $\{|p|\le\delta_p\}$ 加上所有别的原开分支。后者只有常数个，前者是 $\{|p|<\delta_p\}$ 的闭包，开部由 $p^2-\delta_p^2$ 的补域分支组成。故每个条件的补集有常数个分支。一条路径只用 $k$ 个条件，其补集有 $O(k)$ 个分支。

<a id="format"></a>

## 4　只查路径上的水平

真交直线与每道水平至多有 $d$ 个交点。其余开段上 (2) 的真假不变，因为若一直有 $|p|>\delta_p$，连续路径不可能从一个原开分支跳到另一个。故每条真交段在一室内只有 $O(k)$ 段。

在一张三角形平面上，至多 $2k$ 道固定次数的光滑代数水平曲线连同三边给出边界。每对曲线有常数个横截点，空实零集的公共因子可略去。对一般线性函数，每条曲线也只有常数个临界点。两项均可用 [535 第 2 节](535_charging_only_the_obstacles_enclosed_by_two_seams_and_two_walls.md#island) 的去重及结式法。每个完全落在三角形内的紧曲线分支至少有一个这样的极值，其余曲线弧可按三边上的交点计。沿交点和极值分段，总数 $O((1+k)^2)$。在每个边界点只有一侧、或两道横截条件的公共角域，室的截片闭包在这里是半盘或扇区。一个所属开分支的条件在这些小邻域内不再额外分割。因此每个非空平面分支是有限条边界圈围成的平面域，所有圈和分支均由上述分段控制。$\square$

叶室只服务于计数。到这里还没有获得沿这些曲面作四面体分割的权利。

<a id="english"></a>

## English proof

**A tree of edge partitions.** Fix generic triangles, a vertical direction and an edge order. For any integer $k\ge1$ one can choose pairwise disjoint open semialgebraic rooms $C$, possibly disconnected, with $s_C$ active labels per room, consisting of the triangles with an edge meeting it, so that
$$
                              \sum_C s_C^2\le 2^{-k} n^2.
$$
The complement of each room has $O(k)$ components. Each true intersection segment has $O(k)$ pieces in one room. A plate clipped to a room has $O((1+k)^2)$ components, boundary loops, smooth pieces and boundary extrema of a generic linear functional. The clips are taken with closure. Retained ordinary crossings have both defining labels active, with paths to original endpoints along both traces in that room. Except for $O(n^2)$ elementary red edges, every such edge with both endpoints retained lies in its entirety in one room. With $Y$ the number of non-direct crossings, the omitted count satisfies
$$
        E=O\left(n^2\mathcal A(\min\{n,c^k\})+
                             \min\{Y,n^2\Psi(n)\}\right)          \tag{1}
$$
for an absolute $c>1$. Only the last assertion needs the planar envelope and face estimates.

Start in all of space. At a node with $s$ active labels apply [Guth, Theorem 0.3](https://arxiv.org/pdf/1410.8871#page=2) to their $3s$ original edge lines with a fixed large absolute degree $d$. For each ambient connected component $V$ of $\mathbb R^3\setminus Z(p)$ intersect the parent with $V$ to obtain a child. Do not split this intersection further. A child has at most $C_0s/d^2$ active labels. The sum of child loads is at most $3(d+1)s$ by restriction to original lines, including zero contributions for contained lines. Thus the sum of squared loads is at most $3C_0(d+1)s^2/d^2\le s^2/2$. Drop empty lists. Iterate to depth $k$. The number of children is bounded by an absolute constant by the complement bound on p. 1 of Guth. The product $F$ of all internal node polynomials is nonzero of degree at most $c^k$.

Retain a crossing when on each defining trace a closed path to an original endpoint avoids $Z(F)$. These two segments together are connected and stay in a single child at every step. Their endpoints prevent premature termination. Assign all retained points able to reach the left endpoint of a trace to that endpoint and all others to the right. There is at most one transition per trace. The other elementary red edges between retained points lie on the chosen paths. Apply [516](516_direct_switches_outside_a_sparse_list_at_all_sampling_rates.md#english) to direct switches and [524](524_inner_zone_bounds_for_lateral_switches_and_a_two_degree_cutting_criterion.md#english) to all switches, including contained slice planes. This proves (1).

Shrink each condition independently to
$$
                         x\in V,\qquad |p(x)|>\delta_p
$$
for sufficiently small positive levels. Finitely many compact retained paths avoid all the zero sets, so all paths and endpoints remain. Update active labels by actual edge contact. Room closures in different branches are separated at the branching level. Choose levels successively so both signs are regular in space and on each true plane, edge line, intersection line and earlier smooth level curve on a true plane. Avoid old curve intersections, their contacts with the specified lines, and all original events. Constant restrictions exclude just a value, and the regular value theorem with Sard's theorem permits all the other choices. An edge meeting a room closure thus enters the room, since a boundary contact is on one transverse level. Inactive edges miss the closure.

The complement of a single condition is the union of the other original open components and $\{|p|\le\delta_p\}$. The latter is the closure of the strict sublevel set, itself a union of components of the complement of $Z(p^2-\delta_p^2)$. Thus each condition costs boundedly many components and the complement of the room has $O(k)$. Each intersection line meets each level at most $d$ times. While a path stays above the absolute threshold it cannot switch original components.

On a true plane there are at most $2k$ fixed-degree smooth curves and the frame. Each pair has only constantly many transverse intersections. A generic linear functional has only constantly many critical points on each curve, by the square-free resultant argument of [535](535_charging_only_the_obstacles_enclosed_by_two_seams_and_two_walls.md#english). Compact components away from the frame have extrema, and other arcs are counted at the frame. Split at contacts and extrema for a total of $O((1+k)^2)$ pieces. Locally a boundary of the clip has a half disk or a single sector cut by two transverse conditions. The choice of ambient component makes no further local cut. This bounds all planar components and boundary loops as claimed. No curved level has been used as a tetrahedral face. $\square$
