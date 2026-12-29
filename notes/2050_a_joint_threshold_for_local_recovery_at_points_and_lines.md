# 2050　点和行都能再读一组时，两边的组大小满足一个联合门槛

2026-12-29 UTC · 手册第 47.6 节第 2 问 · [单向分组](2048_recovering_one_group_of_a_known_point_on_a_known_line.md#main) · [覆盖扩张](1933_two_neighbor_generation_from_groups_below_two_thirds.md#main) · [规则应用](2051_square_root_and_joint_two_thirds_bounds_for_single_parameter_readings.md#main) · [有限核验](../experiments/handbook_20261223/local_groups_transversals_and_two_sided_growth.py) · [English proof](#english)

<a id="main"></a>

## 1　从一个关联出发

使用 [2048](2048_recovering_one_group_of_a_known_point_on_a_known_line.md#main) 的图、关联界 (1) 及两邻居规则。在每个点也对邻行分组。对于已知点和已知行的一次关联，能读出行内包含该点的整组点，也能读出点上包含该行的整组行。给定固定的 $0<a,b\le1$，假设全部点上合计至多 $m^{4-a+o(1)}$ 组，全部行内合计至多 $m^{4-b+o(1)}$ 组。

**定理。** 若
$$
                            \max\{2b+a,\,2a+b\}>1,                 \tag{1}
$$
则任意固定 $\eta>0$ 下，从有界个标号出发，经有界轮可以在两侧各知至少 $m^{3-\eta}$ 个标号。界只依赖 $a,b,\eta$。特别地，若点和行每处各分为至多 $m^{2/3-\delta}$ 组，$\delta>0$ 固定，结论成立。

对称情形的结论允许比单向的 $m^{1/2-\delta}$ 更多的组。这里没有证明 (1) 对双向更新最优。

<a id="grow"></a>

## 2　在任意半数点中扩张

不妨设 $2b+a>1$。任取至少半数点构成 $Y$。只看它们发出的边，仍有 $A=m^{4+o(1)}$ 条。以 $K_P,K_J$ 表示最初的点侧和行侧组总数。对限制后的组，反复将当前边数小于 $A/(4K_P)$ 的点侧组或小于 $A/(4K_J)$ 的行侧组的边全部删去。每组至多收一次费，至少余 $A/2$ 条边。每个余关联可以在点上读出至少 $m^{a-o(1)}$ 条行，在行内读出至少 $m^{b-o(1)}$ 个 $Y$ 点，仍是余关联。执行时使用原组，只需保留这些得到的标号。

从任一余关联的两端出发。设已得到至少 $m^{x-o(1)}$ 个点，每个点都有已知的余邻行。各选一条这样的邻行，一轮后这些点与新旧已知行之间有至少每点 $m^{a-o(1)}$ 条余边。若用到 $u$ 个点、$v$ 条行，按关联界
$$
              u m^{a-o(1)}\le m^{o(1)}((uv)^{2/3}+u+v).
$$
因 $a>0$，线性 $u$ 项可略。故用
$$
                  F_c(x)=\min\{x+c,\ x/2+3c/2\}
$$
可知 $v\ge m^{F_a(x)-o(1)}$，各行也有一个已知余邻点。交换方向得到 $F_b$。

令 $x_0=0,\ y_j=F_a(x_j),\ x_{j+1}=F_b(y_j)$，其中 $x$ 计点，$y$ 计行。这两个序列递增，分别趋于
$$
                             x_*=2b+a,\qquad y_*=2a+b .             \tag{2}
$$
确实，右端为不动对，各映射连续递增，斜率至多一。若另有较小的不动对，则两坐标与 (2) 的距离在两步都不能缩小。然而 $x_*>a$，故 $F_a$ 在靠近 $x_*$ 的左侧斜率为 $1/2$，距离必严格缩小。由此得唯一性和收敛。全程只需固定轮，次幂误差均可吸收。

## 3　先覆盖，再选择

取 $0<\rho<\min((2b+a-1)/3,1/4)$。第 2 节给出固定轮数，使任意这样的 $Y$ 内至少 $m^{1+2\rho}$ 个点可由一对起始标号得到。每次取这些点作一个集合，从未覆盖点中去掉，直到覆盖至少半数点。至多用 $m^{2-\rho}$ 个集合。

在覆盖部分取全部边，如 [2048 第 2 节](2048_recovering_one_group_of_a_known_point_on_a_known_line.md#cover) 剥去低度，应用 [1933](1933_two_neighbor_generation_from_groups_below_two_thirds.md#main) 的平衡情形。从有界个集合开始，只用两邻居操作就可得到至少 $m^{3-\epsilon}$ 个点，这里 $0<\epsilon<\min(\eta/2,1/4)$。每个所用集合已由一对起始标号和固定轮数给出，可并行执行。再做一次两邻居更新。由最小度，这些点发出至少 $m^{4-\epsilon-o(1)}$ 条边，至多 $m^{3+o(1)}$ 条终止在仍未知的行。用最大度得已知行也超过 $m^{3-\eta}$ 条。另一方向相同。$\square$

<a id="overlap"></a>

## 4　不必预先有划分

对每一行，在它的邻点上另有无向图。知道行和其中一点，允许沿此图走一步读邻点。点上的邻行也如此。假设有 $m^{4+o(1)}$ 面旗，在各自的点上至少有 $m^{a-o(1)}$ 个这样的邻居，在各自的行内至少有 $m^{b-o(1)}$ 个这样的邻居。邻居本身不必属于这批旗。

在每行的合格点中取一个极大子集，使所选点的开邻域互不相交。所选点至多 $m^{1-b+o(1)}$ 个。给每个合格点指定一个与其开邻域相交的所选点，可以是自己。这样每一组内任意两点之间都有长度至多四的路，中间点允许在这批旗外。点侧同理。

在合格旗上剥至两侧度数 $m^{1+o(1)}$，所剩两侧仍有 $m^{3+o(1)}$ 个标号。限制上述分组，组数符合第 1 节。每次读出一组至多用四轮，即得同一结论。只有一个方向受控且 $b>1/2$ 时，同法用 [2048](2048_recovering_one_group_of_a_known_point_on_a_known_line.md#main)。这里邻居的数量必须指不同标号，重复的读法只算一次。

---

<a id="english"></a>

# A joint threshold for local recovery in both directions

## 1. Two local rules

Use the graph, incidence bound and two-neighbor rule of [2048](2048_recovering_one_group_of_a_known_point_on_a_known_line.md#main). Partition both the points on each line and the lines through each point. From a known incident pair one may reveal both corresponding groups. For fixed $0<a,b\le1$ suppose there are at most $m^{4-a+o(1)}$ groups at all points together and at most $m^{4-b+o(1)}$ groups on all lines together.

**Theorem.** If
$$
                            \max\{2b+a,\,2a+b\}>1,                 \tag{1}
$$
then for every fixed $\eta>0$ boundedly many seeds and rounds suffice to reach at least $m^{3-\eta}$ vertices on each side. Both bounds depend only on $a,b,\eta$. In particular, $m^{2/3-\delta}$ groups per vertex suffice on both sides for fixed $\delta>0$. We make no claim of optimality for this joint condition.

## 2. Growth within any half of the points

Assume $2b+a>1$. For any set $Y$ of at least half the points keep the $A=m^{4+o(1)}$ edges from $Y$. Write $K_P,K_J$ for the initial group totals. Repeatedly empty any point group with fewer than $A/(4K_P)$ remaining edges or line group with fewer than $A/(4K_J)$. Each group is charged at most once, so at least $A/2$ edges survive. Each surviving pair reveals at least $m^{a-o(1)}$ lines at its point and at least $m^{b-o(1)}$ points of $Y$ on its line, still along surviving edges. Use the original groups and keep just the needed outputs.

Start with the two vertices of any surviving edge. Suppose at least $m^{x-o(1)}$ known points each have a known neighbor along a surviving edge. At each point use one such line. After one round there are at least $m^{a-o(1)}$ surviving edges per such point going to known lines. If $u,v$ count the points and lines used, then
$$
              u m^{a-o(1)}\le m^{o(1)}((uv)^{2/3}+u+v).
$$
Absorb the linear term in $u$. With $F_c(x)=\min\{x+c,x/2+3c/2\}$ this gives $v\ge m^{F_a(x)-o(1)}$, each with a known surviving neighbor. The reverse step uses $F_b$.

Set $x_0=0,\ y_j=F_a(x_j),\ x_{j+1}=F_b(y_j)$. These nondecreasing sequences converge respectively to
$$
                             x_*=2b+a,\qquad y_*=2a+b .             \tag{2}
$$
This pair is fixed. Both maps are continuous, increasing and 1-Lipschitz. At any smaller fixed pair the distances to (2) could not decrease at either step. But $x_*>a$, so $F_a$ has slope $1/2$ immediately to the left of $x_*$ and strictly decreases the distance. This proves convergence. Only a fixed number of iterations is used before applying the estimates with subpower errors.

## 3. Covering and selecting

Take $0<\rho<\min((2b+a-1)/3,1/4)$. A pair of seeds reaches at least $m^{1+2\rho}$ points of any such $Y$ in fixed time. Take these points as a set and remove them from the uncovered points, repeating until at least half are covered. This costs at most $m^{2-\rho}$ sets.

Keep all edges from the covered part, peel low degrees as in [2048](2048_recovering_one_group_of_a_known_point_on_a_known_line.md#cover), and apply the balanced case of [1933](1933_two_neighbor_generation_from_groups_below_two_thirds.md#main). Starting with boundedly many sets and using ordinary two-neighbor updates gives at least $m^{3-\epsilon}$ points for $0<\epsilon<\min(\eta/2,1/4)$. Form the selected sets in parallel. The points send at least $m^{4-\epsilon-o(1)}$ edges, of which at most $m^{3+o(1)}$ end at lines still unknown after another update. The maximum degree bound now gives more than $m^{3-\eta}$ known lines. The other orientation is symmetric. $\square$

## 4. Overlapping neighborhoods

Instead of a partition, put an undirected graph on the neighbors of every vertex. From a known incident pair allow one step in each of the two local graphs. Suppose $m^{4+o(1)}$ flags each have at least $m^{a-o(1)}$ such neighbors at their point and at least $m^{b-o(1)}$ such neighbors on their line. These neighbors need not belong to the selected flags.

On each line choose a maximal set of qualifying points with disjoint open neighborhoods. There are at most $m^{1-b+o(1)}$ chosen points. Assign each qualifying point to a chosen point whose open neighborhood meets its own, possibly itself. Any two members of a group are joined by a path of length at most four. Intermediate points may lie outside the qualifying flags. Do the same at points.

Peel the qualifying flags to degrees $m^{1+o(1)}$ on both sides, retaining $m^{3+o(1)}$ vertices on each. Restrict the partitions. Their counts satisfy Section 1, and revealing each group costs at most four rounds. This proves the same conclusion. If only the line side is available and $b>1/2$, use [2048](2048_recovering_one_group_of_a_known_point_on_a_known_line.md#main) instead. The degrees count distinct neighbors, regardless of how many rules might reveal one neighbor.
