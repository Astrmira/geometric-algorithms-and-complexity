# 904　单调平面图中删至有向路唯一的费用，夹在层流装填量及其六倍之间

2026-12-19 · [English proof](#english) · [单调嵌入](900_a_strictly_monotone_plane_drawing_for_ordered_strip_forests.md#main) · [极小透镜](901_intersecting_directed_lenses_and_minimal_witnesses_in_a_monotone_drawing.md#main) · [外侧计数](902_a_two_per_point_bound_for_external_witnesses.md#exterior) · [两侧合计](903_at_most_two_internal_witnesses_on_each_side_of_a_minimal_lens.md#count) · [列图中的代价](905_fractional_lens_packing_at_the_actual_column_prices.md#main)

<a id="main"></a>

## 1　删边问题

在给定单调平面画法的有限有向多重图上，边价 $w_e\ge0$。令 $B$ 为最小删边费用，使得每对点之间至多一条有向路。透镜及其边界用 901 的定义。考虑
$$
 \begin{aligned}
 L&=\min\left\{\sum_e w_e x_e:x_e\ge0,\
                  \sum_{e\in\partial_E A}x_e\ge1\ \text{对每只透镜 }A\right\},\\
 P&=\max\left\{\sum_A y_A:y_A\ge0,\
                  \sum_{A:\,e\in\partial_E A}y_A\le w_e\ \text{对每条边 }e\right\}.
 \end{aligned}
$$
若再要求正权透镜的开部两两不交或一只包含另一只，就得到层流装填量 $P_{\rm lam}$。

**定理 1。** 有
$$
                   \boxed{P_{\rm lam}\le P=L\le B\le6P_{\rm lam}.} \tag{1}
$$
对给定有理折线嵌入及有理边价，可以在输入规模的多项式时间内同时给出一份删边集和一份层流装填，前者费用不超过后者总量的六倍。允许零价、平行边及不连通图。

有向路唯一的术语可与 [Hartmann–Muluk 的定向问题](https://arxiv.org/abs/2306.02065) 对照。这里已经给定各边方向。证明采用同时提高极小约束的对偶权、最后逆序检查的原始对偶方法，可参看 [Nutov 对集合覆盖框架的讨论](https://arxiv.org/abs/2307.08270)。下面直接证明所需的边界估计和算法保证，不要求透镜族满足该文中的集合族假设。

<a id="grow"></a>

## 2　每轮只增加极小透镜的权

**证明。** 前三个关系来自限制装填、有限线性规划对偶及删边集的示性向量。为证明最后一个关系，初始 $y=0$，保留全图。每轮在当前余图中找出按包含极小的全部透镜 $\mathcal M_j$。无透镜就停止。记 $q_j=|\mathcal M_j|$，$a_j(e)$ 为本轮有多少只极小透镜在边界上用到 $e$，故 $a_j(e)\le2$。

只把 $\mathcal M_j$ 各成员的权同时提高
$$
          \delta_j=\min_{e:\,a_j(e)>0}
          \frac{w_e-\sum_{A:\,e\in\partial_E A} y_A}{a_j(e)} .
$$
选一条取到最小值的边 $e_j$，将它从当前图删去。允许 $\delta_j=0$。后来的透镜不会在边界上再用 $e_j$，所以始终是一份可行装填，且每条入选边最终都取等。至多 $|E|$ 轮。各轮有正增量的透镜合成层流族，因为后一轮的透镜也是先前图中的透镜。由 901，与先前极小透镜有共同内点时必须包含它。

从最后选的边起逆序考虑，若恢复该边仍使有向路唯一，就恢复。记最后仍删的集合为 $F$。考察第 $j$ 轮的轮首图 $G_j$。$F\cap E(G_j)$ 是其中按包含极小的可行删边集。

* 可行性由 $G_j-F$ 是最后余图的子图得到。
* 若 $e_i$ 留在其中，$i\ge j$，逆序试还 $e_i$ 时所有更早选的边仍未恢复。试还失败给出一只透镜，边界除 $e_i$ 外的边在那时都已在场，以后仍在场。其边界特别避开所有 $e_h$，$h<j$，所以它也在 $G_j$ 中，只由 $e_i$ 击中。

于是 903 式 (2) 在每只 $G_j$ 上给出 $\sum_{e\in F}a_j(e)\le6q_j$。交换求和，
$$
            \sum_{e\in F}w_e
              =\sum_j\delta_j\sum_{e\in F}a_j(e)
              \le6\sum_j\delta_j q_j
              =6\sum_A y_A .                                  \tag{2}
$$
这里利用了紧边以后不再获价。即使第 $j$ 轮某只极小透镜的内部有已删边，(2) 也只需要真正落在边界上的入射。$\square$

<a id="find"></a>

## 3　不用枚举全部路径

将所有顶点和折点的不同横坐标排序。在相邻坐标之间的开竖条内，经过的边都是直的，竖向次序不变。把其中任意两条不同边按下、上次序作一个状态，状态的代价是这一整条开竖条内两边间的面积。

在相邻条之间，两边各自要么沿原边继续，要么在当前分界线上的图顶点沿出边继续。两路在该分界线上的位置必须不同。新透镜可在左分界两边从同一图顶点出发时开始，可在右分界两边到达同一图顶点时结束，不能在内部先相遇再分开。允许只使用一条开竖条。这些规则产生一个按条推进的有限无环状态图。每只透镜对应一条从允许开始到允许结束的状态路，反过来也成立。面积等于状态代价之和。

对每个能处在完整状态路上的状态，用前后两次最短路保留一只经过它的最小面积透镜。若极小透镜 $A$ 使用了该状态，则任何其他使用者都与 $A$ 有公共内点，所以包含 $A$。真包含的面积严格更大，故必保留 $A$。对多项式个保留者按集合包含去重、取极小者，即得本轮所需全表。可逐条用端点线性比较检查包含。逆序恢复时用拓扑序中截在二的路数即可。

各轮总数及每轮状态数与转移数均为多项式。面积是多项式个输入有理坐标的线性插值及梯形面积之和，位长有多项式界。先通分全部边价，每轮的分母至多再多一个因子二，因 $a_j(e)\le2$。各透镜总权也不超过边价总和，故整数部分位长同样有界。这里不声称六是最优系数。

<a id="english"></a>

## English proof

Given a finite multigraph with a strictly rightward plane drawing and nonnegative edge costs $w_e$, let $B$ be the least cost of deletions leaving at most one directed path for each ordered pair. Let $L$ be the minimum cost of nonnegative lengths summing to at least one on every lens boundary, in the sense of 901. Let $P$ be the maximum total nonnegative weight of lenses with the sum over boundaries using each edge $e$ at most $w_e$. Let $P_{\rm lam}$ further require any two positive lenses to have disjoint interiors or one to contain the other. Then
$$
                       P_{\rm lam}\le P=L\le B\le6P_{\rm lam}.
$$
For rational polygonal input and costs the two certificates with ratio at most six can be produced in polynomial time. For terminology compare [Hartmann and Muluk](https://arxiv.org/abs/2306.02065) on choosing the orientation. Here it is given. For background on primal-dual growth of minimal sets see [Nutov](https://arxiv.org/abs/2307.08270). The incidence bounds used here were proved directly in 901–903.

The first three relations follow by restriction, finite linear programming duality and the indicator of a deletion. Start with zero lens weights. At round $j$ find all $q_j$ inclusion-minimal lenses in the current graph $G_j$. Stop if there are none. For each edge let $a_j(e)\le2$ count these boundaries through it. Simultaneously raise all $q_j$ weights by
$$
           \delta_j=\min_{e:\,a_j(e)>0}
             \frac{w_e-\sum_{A:\,e\in\partial_E A}y_A}{a_j(e)} .
$$
Delete one attaining edge $e_j$, allowing a zero increase. The weights remain feasible and every selected edge stays tight because later boundaries avoid it. There are at most $|E|$ rounds. A later lens also exists in each earlier graph, so by 901 it contains every earlier minimal lens whose interior meets its own. This proves laminarity.

Consider the selected edges in reverse order. Restore each whenever doing so preserves uniqueness of directed paths. Let $F$ be the final deletion. For each round, $F\cap E(G_j)$ is an inclusion-minimal feasible deletion in $G_j$. Feasibility follows by restriction. If $e_i$ remains deleted and $i\ge j$, its failed restoration produced a lens all of whose other boundary edges were present then and remain present. Earlier selections were all absent during this test, so in particular the lens avoids every boundary edge selected before $j$. Hence the lens exists in $G_j$ and is hit there only by $e_i$.

Applying 903 in $G_j$ gives $\sum_{e\in F}a_j(e)\le6q_j$. Tightness now yields
$$
               \sum_{e\in F}w_e
          =\sum_j\delta_j\sum_{e\in F}a_j(e)
          \le6\sum_j\delta_j q_j=6\sum_A y_A .
$$

For implementation sweep the open strips between consecutive distinct horizontal coordinates of vertices and bends. In each strip two different edges in lower and upper order form a state. Its cost is their intervening area within the strip. Across a strip boundary each edge continues or proceeds along an outgoing edge of its endpoint. The two positions there must be distinct except at a common start or finish vertex of the two paths. Starting and finishing within one strip by its two ends is allowed. This acyclic state graph encodes exactly the lenses by complete paths, with additive area.

For each usable state choose a minimum-area lens through it by forward and backward shortest paths. If a minimal lens uses that state, every other lens using the state intersects its interior and hence contains it. Proper containment strictly increases area. Thus all minimal lenses are found. Deduplicate and keep inclusion-minimal candidates by comparing linear boundaries strip by strip. For the reverse tests count paths capped at two in topological order. All counts of states, transitions and rounds are polynomial. Strip areas and sums have polynomial bit length by rational interpolation. Clearing denominators of input costs first, at most one factor two is added to the common denominator per round. Total weight is bounded by the sum of edge costs. No optimality of the constant six is asserted. $\square$
