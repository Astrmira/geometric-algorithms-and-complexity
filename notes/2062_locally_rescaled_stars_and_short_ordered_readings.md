# 2062　随观察区间重新定标，一块很短的邻接表也不能用少数实数读出

2026-12-29 UTC · 手册第 47.6 节第 2 问 · [共同切分](1652_simultaneous_secant_partitions_with_additive_cost_on_common_refinements.md#main) · [向上生成](1653_a_generating_set_of_size_polynomial_in_the_reciprocal_incidence_density.md#main) · [小块次序](1892_power_loss_for_exact_incidences_of_moved_early_points_and_arbitrary_complex_lines.md#orders) · [精度](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md#main) · [有限核验](../experiments/handbook_20261223/rescaled_stars_and_local_windows.py) · [English proof](#english)

<a id="main"></a>

## 1　用区间长度替代全表尺度

假设平面弱网的上极限主幂为 $3/2$。取 [1854](1854_at_the_limiting_power_all_low_degree_drawings_are_independent_of_the_actual_flags.md#main) 的早、后两段及 [1872](1872_exact_incidences_of_complex_perturbations_of_the_early_points_with_arbitrary_complex_lines.md#main) 的分离，沿用 [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md#main) 的早图或其母图。早段的点、行数分别为 $N,J$，坐标 $(x,y),(s,b)$ 有常数界，旗上 $|y-sx-b|\le\tau$。同行横距及同点斜率差至少 $1/m$，后段最小、最大宽度为 $h,H_*$，有
$$
                 \tau/h,\ H_*\le e^{-m^{1-o(1)}}.
$$
按行内横坐标或点上斜率排序，称该参数为 $v$。选其中一个方向。令 $2\le w\le m$。只在选中的旗集 $F$ 上按各中心的次序分段，每段允许自己的至多 $w^{1/3-\delta}$ 组实数，每组最多 $k$ 个，$0<\delta<1/3$ 固定。一次可取本段任一组，以 [1894](1894_simultaneous_elimination_of_private_real_variables_with_fixed_common_parameters.md#read) 的单值实公式输出一个数，局部量词至多 $d$ 个。另给中心的真实坐标。每次可独立选公式。

**定理。** 固定 $\delta,k,d$。存在 $C,\sigma>0$，沿上述序列对充分大的 $m,w$，若
$$
  N+J\le m^3 w^\sigma,\qquad
  \#\{\text{所有段}\}\le m^4/w,\qquad
  B=D^C(H+\log(2w))\le \log(1/(m^2\tau)),                         \tag{1}
$$
则在每面所选旗上，都以整式总次数至多 $D\ge2$、对数系数和至多 $H\ge1$ 的公式将 $v$ 读到误差至多 $(w/m)e^{-B}$ 时，必有
$$
                              |F|\le m^4 w^{-\sigma}.              \tag{2}
$$
亦可直接读取 $m(v-c)/w$ 到误差 $e^{-B}$，其中 $c$ 每段任取。所有系数为整数。常数倍的旗误差上界可吸收入 $\tau$。

特别地，若 $N+J\le m^3w^{o(1)}$ 且早段有 $m^4w^{-o(1)}$ 面旗，则结论在比例上也有意义。允许 $w=m^{o(1)}$。次数固定、系数和至多 $w^A$ 时，只须相对于 $w/m$ 有固定负幂 $w^{-C'}$ 的精度。这里的 $C'$ 与 $m$ 和 $w$ 的对数比无关。

<a id="cut"></a>

## 2　给同一底块加横坐标格与斜率格

取反例 $C\to\infty,\sigma\downarrow0$，于是 $|F|\ge m^4w^{-o(1)}$。选 $\alpha<1$ 充分接近一使 $1/3-\delta<\alpha(1/3-\delta/2)$，置 $t=w^\alpha,\ l=t/m$。在 $F$ 上按 [1653 第 2 节](1653_a_generating_set_of_size_polynomial_in_the_reciprocal_incidence_density.md#main) 取相对矩形界指数 $11/20$ 的诱导子图 $G$。补齐参数 $M=\max(m,N^{1/3},J^{1/3})=mw^{o(1)}$，其密度损失为 $w^{o(1)}$ 倍。$G$ 仍有 $m^4w^{-o(1)}$ 面旗。使用 [1652 推论 2](1652_simultaneous_secant_partitions_with_additive_cost_on_common_refinements.md#main) 的 $t,t^{5/4},\ldots,M$ 分层，先作共同细分，暂缓剥度。最底块每侧 $O(t^3)$ 个标号，底层顶点副本合计 $O(M^4/t)$。每个底层副本的邻居在所留次序中连续，见 [2052](2052_fresh_parameters_on_each_ordered_piece_of_a_critical_table.md#piece)。

再按 $x,s$ 各自所属的半开格 $[x_0,x_0+l),[s_0,s_0+l)$ 分底块。固定任一顶点时只可能由另一侧的格引入新分界，每个原顶点新增至多 $O(1/l)$ 个。故副本总数仍为 $O(M^4/t)$，邻居仍连续。此时每个副本度数至多 $1+t$。若一副本跨越了原分段的分界，删去它的所有旗。只看要求的方向，一处原分界最多落在一个副本内部。因此损失至多
$$
                     (1+t)m^4/w=o(|E(G)|).                         \tag{3}
$$

在给定格对上取
$$
 X=(x-x_0)/l,\quad S=(s-s_0)/l,\quad
 Y_0=(y-s_0(x-x_0))/l^2,\quad B_0=(b+x_0s)/l^2 .
$$
有 $Y_0-SX-B_0=(y-sx-b)/l^2$。按 $\lfloor Y_0\rfloor,\lfloor B_0\rfloor$ 的有序对再分底块。因 $|Y_0-B_0|\le2$，每副本至多分成五份。减去同一整数 $\lfloor Y_0\rfloor$ 后记纵坐标、截距为 $Y,B_1$。在每块内得到
$$
 |X|,|S|,|Y|,|B_1|\le4,\quad
 |Y-SX-B_1|\le m^2\tau,\quad
                |\Delta X|,\ |\Delta S|\ge 1/t                    \tag{4}
$$
最后的间距分别在行与点上取。两个方向的排序均未改变。不再要求最后的副本在邻居次序中连续。

按 1652 同时剥度。底度可取 $t^{1-o(1)}$，因为底层副本上界只乘绝对常数，且 $|E(G)|\ge M^4 t^{-o(1)}$。上层的副本与删边预算不变，各尺度 $u$ 仍可取最小度 $u^{0.99}$、两侧各至多 $u^{3.01}$ 个顶点。初始切分的截尾常数取充分大，使全部损失后仍有余旗。任选其所在的底块 $Q$。由割线界和最小度，$Q$ 两侧各 $t^{3+o(1)}$ 个顶点，旗数 $t^{4+o(1)}$。在 $Q$ 的任一侧知道 $t^{2.7}$ 个标号，即可按 [1653 第 3、4 节](1653_a_generating_set_of_size_polynomial_in_the_reciprocal_incidence_density.md#main) 在 $O(1+\log\log(4m))$ 轮内生成 $G$。附加的格只细分最底层，父块仍包含子块的全部旗。

<a id="local"></a>

## 3　底块的精确画法障碍

$Q$ 的任何 $t^{4-o(1)}$ 面旗都不能有保持行内次序的单射精确实画法。这正是 [1892 第 3 节](1892_power_loss_for_exact_incidences_of_moved_early_points_and_arbitrary_complex_lines.md#orders) 的结论在所选块上的版本。核对其选块要求如下。[1882 第 2 节](1882_superpolynomial_realization_degree_from_orders_in_one_subpower_block.md#propagate) 只用底块任一侧的 $t^{2.7}$ 个标号能按上述轮数生成母图的 $m^{3+o(1)}$ 个点。这个条件刚已证明。传回时用原坐标，间距至少 $1/m$，同一数域内叉积每轮只将高度加一放大常数倍，故仍与后段七点矛盾。[1882 第 3 节](1882_superpolynomial_realization_degree_from_orders_in_one_subpower_block.md#local) 及 1892 用到的块大小、实际误差和双向间距也都保留。这里 $t\le m$，可在实际画法使用 $m^{O(1)}$ 的参数，最后只比较次序。

特别地，不能在 (4) 中将两侧各坐标改动 $o(1/t)$ 后使 $t^{4-o(1)}$ 面旗精确。即使合并标号，同一中心的各邻居仍然互异，原次序不变。按 [1854](1854_at_the_limiting_power_all_low_degree_drawings_are_independent_of_the_actual_flags.md#main) 的相等类大小分档，两侧类之间是匹配，由相异点线的关联上界，保有 $t^{4-o(1)}$ 面旗的档内两侧类大小均为 $t^{o(1)}$。独立取代表仍可保有 $t^{4-o(1)}$ 面旗，违反上段。

<a id="read"></a>

## 4　只在底块上消元

用 (4) 及 [1899](1899_a_sixth_singular_moment_bound_for_strip_incidences_with_spaced_stars.md#main)、[1900](1900_three_rounds_from_any_superquadratic_set_of_known_labels_reach_the_full_exponent.md#main) 取 $Q$ 的一张诱导子图，两侧度均为 $t^{1+o(1)}$，任意一侧 $t^{2+\epsilon}$ 个起点四轮后可得 $t^{4-o(1)}$ 面两端已知的旗，$\epsilon>0$ 任意固定。横坐标与斜率的短读数都可以加上本格的原点及比例作仿射变换，得到 $X$ 或 $S$ 的读数。将这些真实常数和中心两坐标直接附入每组，组长只增常数，局部量词数只增常数。误差至多 $w e^{-B}$，每中心的组数至多 $t^{1/3-\delta/2}$。

按 [1935 第 3 节](1935_quadratically_many_common_groups_and_a_cube_root_per_center.md#main) 的整行切分和 [1933](1933_two_neighbor_generation_from_groups_below_two_thirds.md#main) 的分组扩张，取固定 $0<\beta<\delta/16$，在点数 $t^{2+\beta+o(1)}$、行数 $t^{1+2\beta+o(1)}$ 的块内，将每个被读标号分给一个相邻中心的一组。若中心为点则交换侧名。附上该中心的归一坐标后，另一坐标由旗方程给出。组数至多
$$
           t^{1+2\beta+1/3-\delta/2+o(1)}
                  \le (t^{2+\beta})^{2/3} t^{-\delta/4}.
$$
于是固定个组和固定轮数即可得到同侧至少 $t^{2+2\beta/3}$ 个标号。用上段四轮结论继续。全部输出只用共同的固定个真实数，单个输出树大小有固定界。仿射连线与求交在 (4) 的间距下每轮至多将误差加 $O(m^2\tau)$ 后乘 $t^{O(1)}$，故最终误差至多 $e^{-B/2}$。

按 [1901 第 3 节](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md#proof) 选长度至多 $t^{-3}$、端点位长 $O(\log(2t))$ 的二进盒，令输出留在盒内，所知旗的残差同时至多 $z$。由单值性，重读同一标号不改变值。每个子句的量词数有固定界，次数至多 $D^{O(1)}$、对数预算至多 $(H+\log(2w))D^{O(1)}$。在 $z=e^{-B/3}$ 成立。由 $C\to\infty$ 和 [1894](1894_simultaneous_elimination_of_private_real_variables_with_fixed_common_parameters.md#main)，可令 $z\downarrow0$。取输出极限得到第 3 节禁止的精确画法。由子列反证得统一常数。$\square$

---

<a id="english"></a>

# Renormalization and the obstruction to reading a short interval from few real parameters

## 1　The length of the interval as the scale

Assume the upper limiting planar exponent is $3/2$. Take the early and late stages of [1854](1854_at_the_limiting_power_all_low_degree_drawings_are_independent_of_the_actual_flags.md#english) with the separation in [1872](1872_exact_incidences_of_complex_perturbations_of_the_early_points_with_arbitrary_complex_lines.md#english), using the early graph of [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md#english) or its parent. There are $N$ points and $J$ lines with bounded coordinates $(x,y),(s,b)$, and $|y-sx-b|\le\tau$ on the flags. Abscissae on a line and slopes at a point have gaps at least $1/m$. The smallest and largest late widths $h,H_*$ satisfy
$$
                    \tau/h,\ H_*\le e^{-m^{1-o(1)}} .
$$
Choose either the order of abscissae on lines or that of slopes at points. Write $v$ for the ordered parameter. Let $2\le w\le m$. Partition the selected flags $F$ in order at each center, ignoring unselected flags. Each piece has its own list of at most $w^{1/3-\delta}$ groups of at most $k$ real numbers each, for fixed $0<\delta<1/3$. To read a value use any one group on this piece and the true center coordinates, with a single-valued real formula as in [1894](1894_simultaneous_elimination_of_private_real_variables_with_fixed_common_parameters.md#english) with at most $d$ local quantifiers. Formulas can vary by flag.

**Theorem.** Fix $\delta,k,d$. There are $C,\sigma>0$ such that, for sufficiently large $m,w$ along the sequence, suppose
$$
  N+J\le m^3 w^\sigma,\qquad
  \#\{\text{all pieces}\}\le m^4/w,\qquad
  B=D^C(H+\log(2w))\le \log(1/(m^2\tau)).                          \tag{1}
$$
If on every selected flag we read $v$ to error at most $(w/m)e^{-B}$ with integer polynomials of total degree at most $D\ge2$ and log coefficient one-norm at most $H\ge1$, then
$$
                          |F|\le m^4 w^{-\sigma}.                  \tag{2}
$$
We can instead read $m(v-c)/w$ to error $e^{-B}$ with any separate $c$ per piece. Absorb any constant in the flag error into $\tau$.

This gives a relative saving when $N+J\le m^3 w^{o(1)}$ and the graph has $m^4 w^{-o(1)}$ flags. It allows $w=m^{o(1)}$. For fixed degrees and coefficient sums at most $w^A$, an accuracy of $w^{-C'}$ relative to $w/m$ suffices, with $C'$ independent of the ratio of the logarithms of $m,w$.

## 2　Two additional grids on the bottom blocks

Take counterexamples with $C\to\infty,\sigma\downarrow0$, so $|F|\ge m^4 w^{-o(1)}$. Choose $\alpha<1$ close enough to one for $1/3-\delta<\alpha(1/3-\delta/2)$ and set $t=w^\alpha,\ l=t/m$. Apply Section 2 of [1653](1653_a_generating_set_of_size_polynomial_in_the_reciprocal_incidence_density.md#english) to $F$ with padded parameter $M=\max(m,N^{1/3},J^{1/3})=mw^{o(1)}$. This gives an induced subgraph $G$ satisfying the proportional rectangle bound with exponent $11/20$, still with $m^4 w^{-o(1)}$ flags. Use [1652, Corollary 2](1652_simultaneous_secant_partitions_with_additive_cost_on_common_refinements.md#english) at scales $t,t^{5/4},\ldots,M$, taking the common refinement before peeling. Each bottom block has $O(t^3)$ labels per side. There are $O(M^4/t)$ bottom copies of vertices. Each copy has a consecutive set of neighbors in the retained list by [2052](2052_fresh_parameters_on_each_ordered_piece_of_a_critical_table.md#english).

Refine each bottom block using the half-open grid intervals $[x_0,x_0+l),[s_0,s_0+l)$ of $x,s$. At a fixed vertex only the opposite grid can add boundaries, at most $O(1/l)$ per original vertex. Thus the number of copies is still $O(M^4/t)$ and the lists are still consecutive. Each copy has degree at most $1+t$. Remove all flags at any copy in the tested direction crossing a piece boundary. Each original boundary lies inside at most one copy. The cost is at most
$$
                     (1+t)m^4/w=o(|E(G)|).                         \tag{3}
$$

On a fixed grid pair put
$$
 X=(x-x_0)/l,\quad S=(s-s_0)/l,\quad
 Y_0=(y-s_0(x-x_0))/l^2,\quad B_0=(b+x_0s)/l^2 .
$$
Then $Y_0-SX-B_0=(y-sx-b)/l^2$. Refine once more by the pair $\lfloor Y_0\rfloor,\lfloor B_0\rfloor$. Since $|Y_0-B_0|\le2$, each copy splits into at most five. Subtract the same integer $\lfloor Y_0\rfloor$ from the ordinate and intercept to obtain $Y,B_1$. In each block
$$
 |X|,|S|,|Y|,|B_1|\le4,\quad
 |Y-SX-B_1|\le m^2\tau,\quad
             |\Delta X|,\ |\Delta S|\ge 1/t.                       \tag{4}
$$
The gaps refer to the respective stars. Both orders are preserved. Consecutivity of the final copies is no longer needed.

Peel simultaneously as in 1652. Bottom minimum degree $t^{1-o(1)}$ is available since the copy bound changed only by a constant and $|E(G)|\ge M^4 t^{-o(1)}$. The upper levels have the same copy and deletion budgets, with minimum degree $u^{0.99}$ and at most $u^{3.01}$ vertices per side at scale $u$. Take the initial truncation constant large enough to leave a flag. Let $Q$ be its bottom block. The secant bound and minimum degree give $t^{3+o(1)}$ labels per side and $t^{4+o(1)}$ flags. From any $t^{2.7}$ labels on either side of $Q$, Sections 3 and 4 of [1653](1653_a_generating_set_of_size_polynomial_in_the_reciprocal_incidence_density.md#english) generate $G$ in $O(1+\log\log(4m))$ rounds. The extra grids only refine the bottom, leaving all child flags in their parent.

## 3　Exact drawings of the bottom block

There is no injective exact real drawing preserving the line orders on any $t^{4-o(1)}$ flags of $Q$. This is the conclusion of Section 3 of [1892](1892_power_loss_for_exact_incidences_of_moved_early_points_and_arbitrary_complex_lines.md#english) for our choice of block. Indeed, Section 2 of [1882](1882_superpolynomial_realization_degree_from_orders_in_one_subpower_block.md#english) uses only that any $t^{2.7}$ bottom labels on either side generate $m^{3+o(1)}$ points in the indicated number of rounds. This was just proved. Propagation up uses the original chart and gaps at least $1/m$. Cross products within a common number field multiply height plus one by a bounded factor each round, giving the same late seven-point contradiction. The size, actual errors and two star gaps used in Section 3 of 1882 and in 1892 are unchanged. Since $t\le m$, the actual drawing can use a parameter $m^{O(1)}$, with only the order compared in the end.

In particular, moving every coordinate in (4) by $o(1/t)$ cannot make $t^{4-o(1)}$ flags exact. Even allowing coincidences, neighbors of each center are distinct and ordered. Group equal labels by dyadic multiplicities on both sides as in [1854](1854_at_the_limiting_power_all_low_degree_drawings_are_independent_of_the_actual_flags.md#english). Edges between classes form a matching. The incidence bound on distinct points and lines forces both multiplicities to be $t^{o(1)}$ in any bin with $t^{4-o(1)}$ flags. Taking independent representatives would still give $t^{4-o(1)}$ flags, a contradiction.

## 4　Eliminating only on the bottom block

Apply [1899](1899_a_sixth_singular_moment_bound_for_strip_incidences_with_spaced_stars.md#english) and [1900](1900_three_rounds_from_any_superquadratic_set_of_known_labels_reach_the_full_exponent.md#english) using (4). In an induced subgraph of $Q$ of degrees $t^{1+o(1)}$, starting with $t^{2+\epsilon}$ labels on either side gives $t^{4-o(1)}$ flags with both ends known in four rounds for any fixed $\epsilon>0$. Affinely convert the readings to $X$ or $S$ by adjoining grid origins, scales and center coordinates to each group. These add a constant to the group length and local quantifier count. Errors are at most $w e^{-B}$, and each center uses at most $t^{1/3-\delta/2}$ groups.

Use the whole-row cut from Section 3 of [1935](1935_quadratically_many_common_groups_and_a_cube_root_per_center.md#english) and grouped growth in [1933](1933_two_neighbor_generation_from_groups_below_two_thirds.md#english). For fixed $0<\beta<\delta/16$ take a block with $t^{2+\beta+o(1)}$ points and $t^{1+2\beta+o(1)}$ lines. Assign each point to a group at one adjacent center, interchanging sides if needed. Adjoin the normalized center coordinates so that the flag equation gives the other coordinate. The group count is at most
$$
           t^{1+2\beta+1/3-\delta/2+o(1)}
                  \le (t^{2+\beta})^{2/3} t^{-\delta/4}.
$$
A bounded number of groups in a bounded number of rounds therefore give at least $t^{2+2\beta/3}$ labels on one side. Continue with the four rounds above. There are only a bounded number of shared reals, and each output tree has bounded size. By (4), joining and intersecting multiply the error plus $O(m^2\tau)$ by at most $t^{O(1)}$ in each round, giving final errors at most $e^{-B/2}$.

As in Section 3 of [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md#english) use dyadic boxes of length at most $t^{-3}$ with endpoint bit lengths $O(\log(2t))$. Require the outputs to stay in the boxes and all the resulting flag errors to be at most $z$. Single-valued formulas ensure identical values on repeated uses. Each clause has bounded local quantifier count, degree $D^{O(1)}$ and log budget $(H+\log(2w))D^{O(1)}$. This holds for $z=e^{-B/3}$. By $C\to\infty$ and [1894](1894_simultaneous_elimination_of_private_real_variables_with_fixed_common_parameters.md#english), let $z\downarrow0$. The limiting outputs give the drawing forbidden in Section 3. The subsequence argument gives the uniform constants. $\square$
