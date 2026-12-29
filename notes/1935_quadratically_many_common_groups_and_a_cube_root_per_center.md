# 1935　一般实坐标的早段需要平方数量的公共参数组，逐行至少需要立方根数量

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [单值公式](1894_simultaneous_elimination_of_private_real_variables_with_fixed_common_parameters.md#main) · [固定精度预算](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md#main) · [分组扩张](1933_two_neighbor_generation_from_groups_below_two_thirds.md#main) · [树上关系](1936_joint_short_relations_on_free_coordinates_along_a_tree.md#main) · [有限核验](../experiments/handbook_20261223/grouped_closures_and_coordinate_assignments.py) · [English proof](#english)

<a id="main"></a>

## 1　每一组可含任意固定个实数

假设一般平面弱网的主幂为 $3/2$。使用 [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md#main) 的固定早段，两侧各有 $m^{3+o(1)}$ 个标号，度数均为 $m^{1+o(1)}$。可用点侧或行侧为中心，另一侧为其邻居。前者在邻居上读斜率 $s$，后者读横坐标 $x$，统称 $t$。关联误差上界记为 $\tau$，$L=\log(1/\tau)\ge m^{1-o(1)}$。

每组参数至多含 $b$ 个任意实数。读一个实数时选一组，用 [1894](1894_simultaneous_elimination_of_private_real_variables_with_fixed_common_parameters.md#main) 的单值公式。不同标号、不同出现都可改选公式和组，公式中每个整式总次数至多 $D\ge2$，系数绝对值和至多 $e^H$，$H\ge1$，局部量词至多 $d$ 个。没有限制候选公式的总数。

**定理。** 给定 $0<\delta<1/3$ 与固定非负整数 $b,d$，存在 $C,\sigma>0$，使对充分大 $m$，只要
$$
                     B=D^C(H+\log(2m))\le L,
$$
以下两项都成立，精度均为绝对误差 $e^{-B}$。

1. 给全图一张至多 $m^{2-\delta}$ 组的公共表。在任一侧，能用同一组分别读出两个仿射坐标的标号数至多 $m^{3-\sigma}$。两次读数用的公式可不同。
2. 各中心有自己的表。只要组数之和不超过 $m^{3+1/3-\delta}$，能读出一个邻居参数 $t$ 的旗数至多 $m^{4-\sigma}$。特别地，允许每个中心分别给出 $m^{1/3-\delta}$ 组，此时必要时把 $\delta$ 略减。

例如一张表有 $s$ 个实数，每次合计用至多 $p\ge1$ 项，可把全部有序下标组列出来。要读到几乎完整主幂，公共表的两坐标合计查询需要 $s\ge m^{2/p-o(1)}$，逐中心等长表的单坐标查询需要 $s\ge m^{1/(3p)-o(1)}$。这里指误差对允许预算充分小，例如固定次数、系数至多多项式、误差比任意固定负幂小。参数表本身无高度限制。

<a id="transfer"></a>

## 2　常数组一起用时仍然是固定维

先记一次推论。沿反例列可令 $C\to\infty,\sigma\downarrow0$，固定失效的一项与方向。记 $M=H+\log(2m)$，则对任意固定 $c$，$B/(M D^c)\to\infty$。若 $B=L$ 也允许。凡使用固定个参数组、固定轮连线求交而得的标号，其两坐标可从一张**固定个实数**的表读出，误差至多 $e^{-B/2}$。

确实，实际坐标有界，行内横距和点上斜率差至少 $1/m$。每一步用两条真实指定关联，输入误差加 $O(\tau)$ 再乘 $m^{O(1)}$ 即控制输出误差，分母在近似输入上仍非零。树大小有固定界，逐项写下所用公式与有理运算的图，量词数仍固定，次数和对数系数和至多 $D^{O(1)}$ 与 $M D^{O(1)}$。每个起始标号选一份实际读法，允许公式不同。由 [1901 第 1 项](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md#main)，任意固定 $\epsilon>0$，这样的输出在同一侧少于 $m^{2+\epsilon}$ 个。应用该定理的常数可依赖这次用的组数、轮数与 $\epsilon$，但都已固定。误差预算 $B/2$ 足够。

现在在这张图中取一个满足 [1933](1933_two_neighbor_generation_from_groups_below_two_thirds.md#main) 的子图，$a=m^\beta$，点侧为需要读取的那一侧，$0<\beta\le1$ 固定。若这些点的两坐标能由至多
$$
                       (m^2a)^{2/3}m^{-\kappa}                     \tag{1}
$$
个组分组读取，$\kappa>0$ 固定，则取 $\eta=\beta/3$ 用 1933。常数组和常数轮给出至少 $m^{2+2\beta/3}$ 个点，取 $\epsilon=\beta/2$ 即与上一段矛盾。每组若另添固定个真实数，或初始误差多乘 $m^{O(1)}$，结论相同。

## 3　公共表与各中心私有的表

第 1 项若失效，保留能读的 $m^{3+o(1)}$ 个标号及与它们关联的旗，旗数为 $m^{4+o(1)}$。按原图度数上界反推两侧规模，剥去低度后两侧仍为 $m^{3+o(1)}$ 个标号，所有度为 $m^{1+o(1)}$。遗传关联界沿用母图的。用 $\beta=1,\kappa=\delta$ 代入 (1) 即得矛盾。

第 2 项若失效，先去掉组数大于 $m^{1/3-\delta/2}$ 的中心，至多 $m^{3-\delta/2}$ 个，删去的旗至多 $m^{4-\delta/2+o(1)}$。只用余下的可读旗。取 $\beta=\delta/8$，按 [1897 第 4 节](1897_short_integer_relations_on_fixed_length_row_and_pencil_tuples_at_stretched_exponential_precision.md#cut) 作整行切分，每个中心的保留旗在同一块。得到一块有点数 $m^{2+\beta+o(1)}$、中心数 $m^{1+2\beta+o(1)}$、关联数 $m^{2+2\beta+o(1)}$，剥度后满足 1933 的条件。

将本块每个点指定给任一相邻中心，用其实际选中的一组，附上该中心真实坐标。通过中心的仿射关系，已有的一个读数就给出该点的两个坐标，误差至多 $O(e^{-B}+\tau)$。若互换两侧则用 $b_j=y_p-s_jx_p+O(\tau)$。合并所需组数至多
$$
             m^{1+2\beta+1/3-\delta/2+o(1)}
                 \le (m^2a)^{2/3}m^{-\delta/4}.
$$
确实两指数的余量为 $\delta/2-4\beta/3=\delta/3$。这又与 (1) 矛盾。$\square$

这两个下界针对 $3/2$ 假设下的真实早段，没有要求横坐标来自有理数或任何短表示。仍须证明这种大规模的代数不可读性与后段弦高等条件不相容，才能由此改进一般主幂。

---

<a id="english"></a>

# Quadratically many common parameter groups and a cube root per center

Assume exponent $3/2$ for weak nets for planar convex sets. Use the fixed early graph of [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md#english), with $m^{3+o(1)}$ labels on each side, all degrees $m^{1+o(1)}$ and incidence error at most $\tau$, where $L=\log(1/\tau)\ge m^{1-o(1)}$. Take either side as centers. Read the abscissa $x$ of a neighboring point or the slope $s$ of a neighboring row, denoting either by $t$.

Each parameter group holds up to $b$ arbitrary reals. For a reading use one group and a single-valued formula as in [1894](1894_simultaneous_elimination_of_private_real_variables_with_fixed_common_parameters.md#english). The choice of group and formula can change at every occurrence. Each integer polynomial in the formula has total degree at most $D\ge2$ and coefficient sum norm at most $e^H$, $H\ge1$. Allow $d$ local quantifiers. The number of available formulas is unrestricted.

**Theorem.** For fixed $0<\delta<1/3$ and nonnegative integers $b,d$ there are $C,\sigma>0$ such that for sufficiently large $m$, whenever $B=D^C(H+\log(2m))\le L$, both statements hold with absolute error $e^{-B}$.

1. With one common table of at most $m^{2-\delta}$ groups, at most $m^{3-\sigma}$ labels on either side have both affine coordinates readable using a single group per label. The two formulas may differ.
2. Give each center a private table, the total number of groups at most $m^{3+1/3-\delta}$. At most $m^{4-\sigma}$ flags admit a reading of $t$. This includes a budget of $m^{1/3-\delta}$ groups per center upon decreasing $\delta$ slightly.

For instance a table with $s$ entries used up to $p\ge1$ at a time can list all ordered address tuples. To attain the full counting exponent at sufficient precision one needs $s\ge m^{2/p-o(1)}$ for both coordinates together from a common table and $s\ge m^{1/(3p)-o(1)}$ for a single coordinate from equal-sized private tables. This applies in particular at bounded degree with polynomially bounded coefficients and error below every fixed inverse power. The reals in the tables have no height bound.

**Proof.** Pass along counterexamples with $C\to\infty,\sigma\downarrow0$, fixing the failed statement and side. Write $M=H+\log(2m)$. Then $B/(MD^c)\to\infty$ for every fixed $c$, even allowing $B=L$. From a fixed number of groups after a fixed number of rounds of joins and intersections, both coordinates of each resulting label have readings to error $e^{-B/2}$ using a fixed number of reals.

Indeed, actual coordinates are bounded and separation of abscissae on a row and of slopes at a point is at least $1/m$. Each step using two prescribed incidences multiplies the input error plus $O(\tau)$ by at most $m^{O(1)}$. The denominators remain nonzero. Write the graphs of all seed readings and rational operations on a bounded tree. The local quantifier count stays bounded and the degree and logarithmic norm are at most $D^{O(1)}$ and $M D^{O(1)}$ respectively. Choose one actual reading per seed. By part 1 of [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md#english), for every fixed $\epsilon>0$ there are fewer than $m^{2+\epsilon}$ such outputs on either side. Its constants can depend on the number of groups and rounds and on $\epsilon$, all fixed. The budget $B/2$ suffices.

Consider a subgraph as in [1933](1933_two_neighbor_generation_from_groups_below_two_thirds.md#english) with the side to be read called points, $a=m^\beta$ for fixed $0<\beta\le1$. If all its points have both coordinates readable using
$$
                     (m^2a)^{2/3}m^{-\kappa}                         \tag{1}
$$
groups, $\kappa>0$ fixed, apply 1933 with $\eta=\beta/3$. A bounded number of groups and rounds give at least $m^{2+2\beta/3}$ points, contradicting the preceding paragraph with $\epsilon=\beta/2$. Appending a bounded number of actual reals per group or multiplying initial errors by $m^{O(1)}$ is harmless.

If part 1 fails, keep $m^{3+o(1)}$ readable labels and their $m^{4+o(1)}$ flags. By the degree bounds, pruning low degrees leaves $m^{3+o(1)}$ labels on both sides with all degrees $m^{1+o(1)}$. The incidence bound is hereditary. Take $\beta=1,\kappa=\delta$ in (1).

If part 2 fails, discard centers having more than $m^{1/3-\delta/2}$ groups. There are at most $m^{3-\delta/2}$ of them and they cost at most $m^{4-\delta/2+o(1)}$ flags. On the remaining readable flags take $\beta=\delta/8$ and use the cut of [1897, Section 4](1897_short_integer_relations_on_fixed_length_row_and_pencil_tuples_at_stretched_exponential_precision.md#cut), keeping the retained flags of each center together. This gives a block with $m^{2+\beta+o(1)}$ points, $m^{1+2\beta+o(1)}$ centers and $m^{2+2\beta+o(1)}$ flags, satisfying 1933 after degree pruning.

Assign each point of the block to any adjacent center. Use the designated group with the actual center coordinates appended. The affine relation gives both coordinates from the one reading with error $O(e^{-B}+\tau)$, using $b_j=y_p-s_jx_p+O(\tau)$ in the dual direction. The combined group count is at most
$$
         m^{1+2\beta+1/3-\delta/2+o(1)}
             \le (m^2a)^{2/3}m^{-\delta/4},
$$
since the saving before lower order terms is $\delta/2-4\beta/3=\delta/3$. Again (1) gives a contradiction. $\square$

These are necessary conditions for an early graph over arbitrary reals. Whether the later chord heights are compatible with this much algebraic independence remains open.
