# 816　沿选定列先拆左右，各边等到本侧停止才把新行交给前缀

2026-12-19 · [English proof](#english) · [闭层追角](629_closed_layers_without_marked_edges_and_the_four_old_sides.md#sides) · [两段](661_sparse_interpolation_removes_the_product_of_edge_load_and_roof_size.md#two) · [实际行](811_counting_intersecting_pairs_in_the_new_rows_of_a_column_piece.md#main) · [初始图](814_sparse_interpolation_with_a_linear_cost_for_the_coarse_graph.md#main) · [交替链](815_turning_paths_in_the_cartesian_tree_of_a_column_piece.md#shared)

<a id="main"></a>

## 1　把另一边的多次停止合在一起

在 815 的一条链上，所有 $X_i$ 都经过选定列 $C$。把它的两侧分别称为一臂，按从外向 $C$ 的方向书写每臂的列。令 $Y_i$ 为 $X_i$ 在本臂上的部分，不含 $C$。当 $u_i$ 在另一臂时 $Y_{i+1}=Y_i$。当 $u_i$ 在本臂时，去掉从最外一列到 $u_i$ 的整个前段，剩余部分正是 $Y_{i+1}$。

对每条非空臂，将 $Y_i$ 相同且非空的极大连续指标组记作 $I=[l,r]$，共同列串记 $Y$。若 $r<k$，$u_r$ 在 $Y$ 内，此组以一次本臂停止结束。若 $r=k$，$u_k=C$ 紧邻 $Y$。还取一组 $[1,k]$，宽度为 $Y=\{C\}$。各组的权为所含 $1+\Delta_i$ 的和，总权至多 $3H_{\mathcal C}$。

**定理 1。** 将 814 给出的 $F_i$ 在 $C$ 的两侧同时红拆。在每组 $I$ 内可将所得的新行图合成
$$
                         F'_I=V_Y(d_{l-1},d_r).                   \tag{1}
$$
空高略去。对全体链，所取各步常面数父体的闭接触权加一后的立方和有期望 $O(N)$。各非空 (1) 的整图权和闭层原边费有可求和的指数矩。这里及下文的闭接触权限非真面。

<a id="edges"></a>

## 2　一组的闭层原边费

在各组内用 815 第 3 节的中位二叉树，项权为 $1+\Delta_i$。对每只节点 $J=[a,b]\subseteq I$ 且 $d_{a-1}<d_b$，记
$$
             K_J=V_Y(d_{a-1},d_b),\qquad x_J=x(K_J).
$$
对于整组 $I$，按 806 从 $u_r$ 的 $d_r$ 端走 $d_r-d_{l-1}$ 行，取该列在 $Y$ 上或紧邻 $Y$ 的侧。得到 $x_I$ 的可求和指数矩。因为每个停止列只作有界次组末，且所有组高之和有期望 $O(N)$。这也包括中央组。

**引理 2。** 同组同档有 $\sum_J x_J\le C x_I$，允许闭边接触。

**证明。** 同档在指标上有界重，分成常数族互不重叠的连续指标区间。对一族，按各 $J$ 及其间的空隙把整个高度划开。在所选区间用各自的四角图，在空隙用真高度，得到连续凹图 $H$。各分界取真高度，且 $K_I\le H\le U$。

沿一条原边，闭投影内高度不高于 $U$ 是一段，再删掉严格低于 $H$ 的区间，至多剩两段。若穿过多个所选区间，越过各蓝分界处必须取真高度。与本组闭层相遇的原边不属于 $L$，其所在直线不含于任何一张真支撑面，按一般位置处理。故在前一段上与 $U$ 的相等位置至多两个。确实凹的非负差若在区间内点为零必全段为零，非退化时将与某张仿射片共线。沿分界投影走时只用该界两岸。于是每条原边仅接触常数个所选闭层，且接触过的必已在整组名单内。每个标签只有三条原边，得引理。$\square$

<a id="graphs"></a>

## 3　子区间在另一臂上停止时怎么办

$u_b$ 可以远在另一臂，不能把它当成本臂的紧邻见证。先在整个 $X_b$ 上取辅助图
$$
                          G_J=V_{X_b}(d_{a-1},d_b).
$$
$X_b$ 包含 $Y$。由 815 式 (3) 第一种图，各 $G_J$ 的费用有可求和的指数矩。每条链分两臂和中央组三次求和，每类同档在原指标上有界重。把 $G_J$ 限到 $Y$ 作一次假想红拆，按 629 第 4 节的闭层追角，
$$
                        \omega(K_J)\le\omega(G_J)+x_J.           \tag{2}
$$
这个比较不取体。由引理 2 和 815 第 3 节的第二类分摊，全部 $x_J$ 也有可求和的指数矩。

实际操作从每个 $F_i$ 开始。红拆到两臂及中央列所取的闭层用 $F_i$ 的图权和各叶的原边费支付。其后在每组内从下往上蓝并，所取的闭层由两个旧图及目标的原边费支付。空高的一边直接跳过。上述费用每份只用常数次，合并 (2)、811 式 (1) 及引理 2，得定理。$\square$

这一步中本臂上的新行在整组完成之前不接入旧前缀。即使另一臂连续删除很多列，固定的前缀端价也不会在这些删除中重复。

<a id="english"></a>

## English proof

On a chain of 815 write each side of $C$ as an arm ordered from outside toward $C$. Put $Y_i=X_i$ restricted to this arm, excluding $C$. A stop on the other arm leaves $Y_i$ unchanged. A stop on this arm removes the prefix ending at that stop. Take the maximal consecutive index groups $I=[l,r]$ with a constant nonempty $Y_i=Y$. If $r<k$ then $u_r$ belongs to $Y$. If $r=k$ the stop is $C$, adjacent to $Y$. Add one central group $[1,k]$ of width $\{C\}$. Give indices weight $1+\Delta_i$. The total group weight is at most $3H_{\mathcal C}$.

Split each graph $F_i$ of 814 at the two sides of $C$ simultaneously. In each group merge its new rows to
$$
                          F'_I=V_Y(d_{l-1},d_r),
$$
omitting empty heights. The expected sum of cubes of one plus the closed nontrue contact weights of all bounded-facet parents is $O(N)$. The nonempty final graphs and their closed edge charges have summable exponential moments.

Use the median trees of 815 inside the groups. For $J=[a,b]\subseteq I$ of positive increment write $K_J=V_Y(d_{a-1},d_b)$ and $x_J=x(K_J)$. The whole group charges $x_I$ have summable exponential moments by 806, reading down from $u_r$ by the group height. This column is inside or adjacent, each stop ends boundedly many groups and the expected sum of group heights is $O(N)$.

Within one group and bin we have $\sum_J x_J\le Cx_I$, including closed contacts. Partition the intervals into boundedly many families disjoint on indices. For a family splice the graphs on the chosen intervals with the true roof in gaps. The resulting continuous concave graph $H$ satisfies $K_I\le H\le U$. Along an original edge, take the interval in the closed projection at or below $U$ and delete the interval strictly below $H$. At most two intervals remain. Passing from one chosen band to another across a blue boundary requires equality with $U$ there. An edge meeting the group layer is outside $L$ and its line is contained in no true support plane by general position. Hence there are at most two equality positions in the first interval. Indeed a nonnegative concave difference vanishing at an interior point vanishes throughout, which would give collinearity on a nontrivial interval. A projection running along a division uses only its two banks. Thus each edge meets boundedly many selected closed layers, all contained in the group layer. Each label has only three edges.

For a subinterval the stop $u_b$ could be far away on the opposite arm. Use the full auxiliary graph $G_J=V_{X_b}(d_{a-1},d_b)$ of (3) in 815. Its cost has a summable exponential moment over all such nodes by bounded multiplicity per bin on each arm and the central group. Since $X_b$ contains $Y$, a hypothetical red split and the corner argument of Section 4 of 629 give
$$
                           \omega(K_J)\le\omega(G_J)+x_J.
$$
This comparison takes no volume. The group estimate on $\sum_J x_J$ gives summable exponential moments for the individual charges by Section 3 of 815.

The actual initial splits use each $F_i$ and its leaf edge charges. Each subsequent blue join uses its two old graphs and its target edge charge. Skip empty heights. Each cost is used boundedly often. Together with (1) of 811 this proves the assertion. The old prefix is left untouched until the new rows on that arm have been merged. $\square$
