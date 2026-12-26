# 1657　从一张平衡小表生成度数悬殊的大表

2026-12-26 UTC · 手册第 2 问 · [整行切分](1302_a_weighted_local_cut_for_rows_and_their_duals.md#english) · [共同顺序](1652_simultaneous_secant_partitions_with_additive_cost_on_common_refinements.md#main) · [平衡生成](1653_a_generating_set_of_size_polynomial_in_the_reciprocal_incidence_density.md#main) · [English proof](#english)

<a id="main"></a>
## 1　只在第一层两侧都短

设图有 $N=a^2m$ 个点、$J=am^2$ 行、至少 $\Delta I$ 条旗，其中 $I=a^2m^2,\ 1\le a\le m,\ 0<\Delta\le1$。假定两向有割线区间表示。把超过 $g$ 个邻居已知的顶点同时加入，$g\ge1$ 为整数。写
$$
             d=1+\log\log(4a)+\log m/\log a .
$$

**定理 1。** 存在绝对常数 $C$，使得
$$
            a\ge\max\{(Cg/\Delta)^C,(\log(4m))^{1000}\}             \tag{1}
$$
时，可取一张子表 $H$，两侧各至多 $C a^3$ 个顶点、至少 $(\Delta/C)^C a^4$ 条旗。从 $H$ 的点侧任意至少 $a^{2.8}$ 个已知点出发，$C d$ 轮内在两侧分别可知至少 $(\Delta/C)^C N$ 个点与 $(\Delta/C)^C J$ 行，已知顶点间至少有 $(\Delta/C)^C I$ 条旗。可以只用同一串从 $H$ 到原图的嵌套子表。特别地，原图有一张满足后三个规模界的诱导子图，由至多 $(Cg/\Delta)^C$ 个种子在 $C d$ 轮内生成。

较大的顶点类也可以是实际点，先交换两侧即可。子表 $H$ 可以不是诱导的。固定初始点集后，最终诱导图取足够轮数内得到的全部顶点，故其生成无需图外标号。

## 2　行不再复制

取
$$
                   u_j=a^{1+j/4}\le m,\qquad j=0,1,\ldots
$$
并在最后添尺度 $m$ 的根。对每个 $j$ 在原图用第 1302 篇推论 3 的单向切分，参数 $m/u_j$，冲突上限常数 $K_j=K_0+10\log(2+j)$。各层保留集取交，损失合计至多
$$
              C_1\sum_j(I/u_j+e^{-K_j/2}\#E)\le\#E/4 .              \tag{2}
$$
这里 $\#E$ 是原旗数，取 $K_0$ 及 (1) 的 $C$ 足够大。用了 $\#E\le N(N-1)+J$，因而切分中的取样损失为 $O((m/u_j)N)$。每层至多 $C_1(m/u_j)^2$ 块，每块至多 $K_j a^2u_j$ 个点、$2au_j^2$ 行。

按第 1652 篇在各点的邻行上保持同一顺序。在尺度 $u_j$ 按所有更大及相等尺度的块名一起分组。点副本数至多 $C_2\sum_{i\ge j} K_i I/u_i\le C_3 K_j I/u_j$。每一行全部保留旗始终只出现于一个组，在根也如此。

在所有级别共同剥去低度顶点。行只需按全图门槛 $c\Delta a$ 剥一次，根的点门槛为 $c\Delta m$，第 $j$ 级的点副本门槛为 $c\Delta u_j/(2+j)^3$。每个副本仅在当前度数低于相应门槛时删除其全部当前旗，全图同步删除。共损失至多
$$
                 c\Delta I\left(2+C_3\sum_j K_j/(2+j)^3\right)
                                 \le\Delta I/4
$$
只需 $c$ 充分小。从任意剩余旗读取所需的嵌套子表。底层两侧规模上界已得。两侧最小度至少 $c\Delta a/8$，用割线关联界得两侧规模至少 $c' \Delta^3 a^3$，旗数至少 $c''\Delta^4 a^4$。

## 3　按两侧各自的规模计算

在尺度 $u$ 按 $a^2u,au^2$ 分别归一化点数和行数。各级归一化规模至多 $a^{0.01}$，两侧最小度分别至少 $a^{-0.01}u,\ a^{-0.01}a$。因为 $j=O(\log(4m))$，(1) 保证这些界。$g\le a^{0.01}$。

若某侧已知数的归一值为 $x\ge a^{-0.45}$，对侧有超过 $g$ 个已知邻居的顶点归一数记为 $y$。两组之间的旗数除以 $a^2u^2$ 至少为 $a^{-0.01}x-ga^{-0.99}$。割线关联界给出的上界为 $C_4((xy)^{2/3}+2a^{-0.99})$，故
$$
                          y\ge c_1 a^{-0.015}\sqrt x .              \tag{3}
$$
子表若已知归一值至少 $a^{-0.2}$ 的点，进入父表时点侧归一值仍至少 $a^{-0.45}$。式 (3) 两次后的指数损失为 $0.45/4+0.015(1+1/2)=0.135<0.2$，恢复归纳条件。因此每次两轮即可。

根的实际最小度允许把 (3) 写为 $y\ge c_2\Delta^{3/2}\sqrt x$，适用于上述起点及以后。迭代 $O(1+\log\log(4a))$ 轮，两侧归一值均至少 $c_3\Delta^3$。再多一轮，从已知点发出的旗除去终止于至多 $g$ 个已知邻居的行者，仍至少 $c_4\Delta^4 I$，端点均已知。这就证明第一项断言。

最后对 $H$ 用第 1653 篇，取平衡尺度为常数倍的 $a$，密度至少 $c_5\Delta^4$。增大 (1) 中的 $C$，生成的点数至少 $a^{2.8}$，种子数及额外轮数均合要求。$\square$

<a id="english"></a>
# Generating an unbalanced incidence table from one balanced block

**Abstract.** One balanced subgraph at the smaller degree scale supplies enough seeds to generate polynomial fractions of both sides and edges of an unbalanced graph. Preserving whole rows across all remaining scales makes a single row-degree threshold sufficient.

## 1. Statement

Consider $N=a^2m$ points and $J=am^2$ rows with at least $\Delta I$ flags, where $I=a^2m^2$, $1\le a\le m$, $0<\Delta\le1$. Assume [secant interval representations in both orientations](1652_simultaneous_secant_partitions_with_additive_cost_on_common_refinements.md#english). At each round add all vertices with more than $g$ known neighbors, $g\ge1$ an integer. Put
$$
             d=1+\log\log(4a)+\log m/\log a .
$$

**Theorem 1.** For an absolute $C$ assume
$$
             a\ge\max\{(Cg/\Delta)^C,(\log(4m))^{1000}\}.              \tag{1}
$$
There is a subgraph $H$ with at most $Ca^3$ vertices per side and at least $(\Delta/C)^C a^4$ edges. From any $a^{2.8}$ or more known points in $H$, within $Cd$ rounds at least $(\Delta/C)^C N$ points and $(\Delta/C)^C J$ rows become known, with at least $(\Delta/C)^C I$ edges between known vertices. A single chain of nested subgraphs suffices. In particular an induced graph meeting these three lower bounds can be generated in $Cd$ rounds from at most $(Cg/\Delta)^C$ seeds.

The actual points may also be the larger vertex class by interchanging the two sides. The intermediate graph $H$ need not be induced. Once the initial set is fixed take the final induced graph on all vertices obtained by the indicated round, so generation uses no outside labels.

## 2. No further row copies

Take
$$
                   u_j=a^{1+j/4}\le m,\qquad j=0,1,\ldots
$$
and append a root at $m$. At every $j$ apply the [one-sided cut](1302_a_weighted_local_cut_for_rows_and_their_duals.md#english) to the original graph with parameter $m/u_j$ and $K_j=K_0+10\log(2+j)$. Intersect the retained edge sets. The total loss is at most
$$
              C_1\sum_j(I/u_j+e^{-K_j/2}\#E)\le\#E/4 .              \tag{2}
$$
Here $\#E$ is the original count, with $K_0$ and the constant in (1) sufficiently large. Pair uniqueness gives $\#E\le N(N-1)+J$, so the sampling cost in a cut is $O((m/u_j)N)$. There are at most $C_1(m/u_j)^2$ blocks at level $j$, with at most $K_j a^2u_j$ points and $2au_j^2$ rows per block.

Use the same order on each point star as in Note 1652. At scale $u_j$ group by all block names with indices $i\ge j$. Point copies number at most $C_2\sum_{i\ge j}K_i I/u_i\le C_3 K_j I/u_j$. All retained flags of any one row are together in a single group at every scale.

Prune low degrees simultaneously. Use one global threshold $c\Delta a$ for rows, threshold $c\Delta m$ for points at the root and $c\Delta u_j/(2+j)^3$ for point copies at level $j$. When a copy falls below its threshold remove its current flags throughout. The total loss is at most
$$
                 c\Delta I\left(2+C_3\sum_j K_j/(2+j)^3\right)
                                 \le\Delta I/4
$$
for sufficiently small $c$. Follow any surviving flag to get the nested subgraphs. At the bottom the size upper bounds hold and both minimum degrees are at least $c\Delta a/8$. The secant incidence bound gives each side at least $c'\Delta^3 a^3$ vertices and hence at least $c''\Delta^4 a^4$ edges.

## 3. Two separate normalizations

At scale $u$ normalize the point and row counts by $a^2u,au^2$ respectively. Normalized side sizes are at most $a^{0.01}$ and minimum degrees at least $a^{-0.01}u,\ a^{-0.01}a$ respectively since $j=O(\log(4m))$ and (1) holds. Also $g\le a^{0.01}$.

If one side has normalized known count $x\ge a^{-0.45}$, let $y$ be the normalized number with more than $g$ known neighbors on the other side. The number of edges between the two sets divided by $a^2u^2$ is at least $a^{-0.01}x-ga^{-0.99}$. The secant bound gives at most $C_4((xy)^{2/3}+2a^{-0.99})$. Hence
$$
                          y\ge c_1 a^{-0.015}\sqrt x .              \tag{3}
$$
A normalized known point count at least $a^{-0.2}$ in a child gives at least $a^{-0.45}$ in the parent. The exponent loss after two uses of (3) is $0.45/4+0.015(1+1/2)=0.135<0.2$, restoring the invariant. Each transition takes two rounds.

At the root use the actual degree thresholds to get $y\ge c_2\Delta^{3/2}\sqrt x$ from this starting point onward. After $O(1+\log\log(4a))$ more rounds both normalized counts are at least $c_3\Delta^3$. After one further round at least $c_4\Delta^4 I$ edges have known endpoints, counting those from known points and excluding rows with at most $g$ known neighbors.

Finally use [Note 1653](1653_a_generating_set_of_size_polynomial_in_the_reciprocal_incidence_density.md#english) on $H$ at a constant multiple of scale $a$ and density at least $c_5\Delta^4$. Increase the constant in (1) so at least $a^{2.8}$ points are generated. The seed and additional round bounds suffice. $\square$
