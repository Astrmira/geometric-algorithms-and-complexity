# 1906　从三步路的末行恢复中间斜率，再存一个任意实数仍不够

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [重数](1900_three_rounds_from_any_superquadratic_set_of_known_labels_reach_the_full_exponent.md#paths) · [四元检验](1904_four_coordinates_from_two_three_step_paths_ending_at_the_same_line.md#main) · [多路径](1905_an_independent_real_coordinate_per_path_in_a_two_degenerate_bipartite_graph.md#main) · [有限核验](../experiments/handbook_20261223/paired_three_step_paths_and_algebraic_readouts.py) · [English proof](#english)

<a id="main"></a>

## 1　每个起点可自由设计公式

在 [1904](1904_four_coordinates_from_two_three_step_paths_ending_at_the_same_line.md#main) 的实图上，假设六步闭游走总数至多 $m^{6+o(1)}$。这是 [1899](1899_a_sixth_singular_moment_bound_for_strip_incidences_with_spaced_stars.md#main) 适用时的结论。固定 $\epsilon>0$ 及公式的局部实变量数上界 $d$。使用固定个自由变量的实半代数公式，复杂度是所用多项式的个数与次数上界的较大者，系数完全自由，允许至多 $d$ 个量词。读数可多值，但要求每次输入只有有限个输出。

**定理。** 存在 $\sigma>0$ 使下述三类方案能以 $m^{-\epsilon}$ 误差恢复的路径数均至多 $m^{6-\sigma}$。路径是 $p\to i\to q\to j$。每个起点 $p$ 选自己的读数公式，复杂度至多 $m^\sigma$。

1. 每条末行 $j$ 存放 $(s_j,b_j)$ 和一个任意实数 $u_j$。由这三个数读 $s_i$。
2. 每条末行仅存任意三个实数，由这三个数同时读 $(s_j,b_j,s_i)$。
3. 将前两项的 $s_i$ 换成 $x_q$。也可以全部对偶。

第一项是第二项的特例。每条末行甚至可以存放至多 $m^\sigma$ 张三元表，每次自行选一张。读数只要求有一个允许的输出命中。读数公式可以利用整个输入来设计，但在同一起点须对所有询问共用。第一项允许逐起点任意有理函数、取实根以及分段选择。

例如，在 [1900](1900_three_rounds_from_any_superquadratic_set_of_known_labels_reach_the_full_exponent.md#main) 的早段上，在每个可达点行对中任选一条路。这给出 $m^{6-o(1)}$ 项的部分矩阵。即使任意分配行参数和每列一个额外实数，低复杂度的上述读数仍只能复原其中有幂次损失的一部分。若改用一张投影或量化精度不同的表来存三个数，第二项允许这种选择。

<a id="elimination"></a>

## 2　有限输出的消元

先记录一个事实。固定总变量数，若有 $h$ 个实输入和 $k>h$ 个实输出，半代数关系的复杂度为 $D\ge2$，每个输入的候选输出向量有限，则所有可能输出都在某个次数至多 $D^{O(1)}$ 的**非零**多项式的零集里。

给出直接消元。对各输出单独投影，其余输出并入量词，用 [1902 第 2 节](1902_slicing_neighborhoods_of_low_degree_zero_sets.md#cad) 的柱状分解，先留输入，再留这一项。有限性保证每个可能值都在某个关于该项的非零一元式的根图上，不能落在开区间中。列出的多项式数和次数至多 $D^{O(1)}$。对各项分别固定一个式子和代入后实际非零的首项，按该次数截断。选择数仍为 $D^{O(1)}$。

照 [1896 第 1 节](1896_iterated_interpolation_from_small_polynomial_values_with_multiple_roots_and_degree_drops.md#main) 降幂。记 $d_0$ 是上述次数上界。将每个输出指数至多 $L$ 的单项式乘以各首项系数之积的 $L$ 次幂，化为至多 $d_0^k$ 种输出低次单项式，系数为输入的次数 $O_k(d_0 L)$ 多项式。对充分大的 $L=D^{O(1)}$，
$$
                (L+1)^k>d_0^k\binom{h+O_k(d_0 L)}h .
$$
故有实系数非平凡线性关系，首项乘积不为零时即给出输出多项式。对所有选择相乘即可。此处不估计系数大小，也无需任何根间距。

## 3　固定一张表，再抽取共同起点

反设有 $\sigma\downarrow0$ 的反例，命中 $m^{6-o(1)}$ 条路。记 $w(p,j)$ 为给定两端的路数。由
$$
                 \sum_{p,j} w(p,j)^2\le m^{6+o(1)}
$$
和 Cauchy，至少有 $m^{6-o(1)}$ 个命中位置。每个位置只选一条命中路和所用的表。固定最常用的表编号，仍有 $m^{6-o(1)}$ 个位置，从此每个 $j$ 最多用一张表。记位置集为 $S$。

若 $n_j$ 为 $S$ 中第 $j$ 列的大小，则 $\sum_j n_j^2\ge m^{9-o(1)}$。因此可固定一个起点 $p_0$，使至少 $m^{6-o(1)}$ 对 $(p,j)$ 同时有 $(p_0,j),(p,j)\in S$。每个这样的 $j$ 使用 $p_0$ 在原选路中的第一路。

对每个 $p$，将两套读数合并。只用 $j$ 的同一组三个实输入，由 $p_0$ 的公式读三个数，由 $p$ 的公式再读一个中间斜率。按第 2 节，有一个次数 $m^{o(1)}$ 的非零四元式，其零集离 $(s_i,s_j,b_j,s_{i_0})$ 至多 $m^{-\epsilon}$。每个 $p$ 的式子可不同。这违反 [1904 式 (1)](1904_four_coordinates_from_two_three_step_paths_ending_at_the_same_line.md#main)。用 $x_q$ 时按 [1905 第 3 节](1905_an_independent_real_coordinate_per_path_in_a_two_degenerate_bipartite_graph.md#switch) 转换，舍去分母过小的第一路时，每个末端至多损失 $m^{3+o(1)}$ 个位置，故仍有幂次节省。$\square$

<a id="dimension"></a>

## 4　固定一组路径时的总参数数目

在 [1905 定理](1905_an_independent_real_coordinate_per_path_in_a_two_degenerate_bipartite_graph.md#main) 的二退化图上，若一次使用 $h<2n+e$ 个任意实数，按**同一**有限输出公式同时恢复 $W$，在复杂度和清单长至多 $m^\sigma$ 时，至多有 $m^{3n-\sigma}$ 条记录可达到 $m^{-\epsilon}$ 精度，$\sigma>0$ 可依赖小图及固定变量数。允许输入随每条记录变化。由第 2 节和 1905，缩小 $\sigma$ 即得。特别地，即使把 $2n$ 个端点坐标作为现成输入，另外仍要至少 $e$ 个实参数才能覆盖完整主幂的记录。

**范围。** 上述障碍也适用于符合间距的精确点线表。因此单凭这个障碍不能区分弱网的早段与精确例子。它排除了将三步路候选数量少直接解释成存在短实代数读数的做法。若能利用后段弯曲在许多路径上强迫这类读数，才会排除 $3/2$ 主幂。

---

<a id="english"></a>

# One more real number at the terminal line cannot recover the intermediate slope

## 1. A separate formula for every starting point

Use the real graph of [Note 1904](1904_four_coordinates_from_two_three_step_paths_ending_at_the_same_line.md#english), assuming also at most $m^{6+o(1)}$ closed walks of length six, as in [Note 1899](1899_a_sixth_singular_moment_bound_for_strip_incidences_with_spaced_stars.md#english). Fix $\epsilon>0$ and a bound $d$ on the number of local real variables in a formula. Use real semialgebraic formulas with a fixed number of free variables and at most $d$ quantifiers. Complexity bounds both the number and the degrees of the polynomials, with arbitrary coefficients. A readout may be multivalued with finitely many outputs per input.

**Theorem.** There exists $\sigma>0$ such that each of the following schemes succeeds to precision $m^{-\epsilon}$ on at most $m^{6-\sigma}$ paths $p\to i\to q\to j$. Each starting point $p$ gets its own readout formula of complexity at most $m^\sigma$.

1. Each terminal line $j$ stores $(s_j,b_j)$ and any one real number $u_j$. Read $s_i$ from these three numbers.
2. Each terminal line stores any three real numbers. Read $(s_j,b_j,s_i)$ together from them.
3. Replace $s_i$ by $x_q$ in the preceding schemes. The dual statements also hold.

The first scheme is a special case of the second. Each terminal line may even store at most $m^\sigma$ triples, with a fresh choice per query. One matching output suffices. The formula at a starting point may be designed from the entire input and is shared by all queries from that point. Scheme 1 includes arbitrary rational functions per start, real roots and piecewise choices.

For instance in the early graph of [Note 1900](1900_three_rounds_from_any_superquadratic_set_of_known_labels_reach_the_full_exponent.md#english) one may select a single path at every reachable point-line pair. This gives a partial matrix with $m^{6-o(1)}$ entries. Even with arbitrary row parameters and an extra real number per column, these low-complexity readouts incur a power loss in the number of recovered entries. Scheme 2 also allows projection or quantization when storing the three numbers.

## 2. Eliminating finite outputs

With a fixed total number of variables, suppose a semialgebraic relation of complexity $D\ge2$ has $h$ real inputs and $k>h$ real outputs with finitely many output vectors per input. All possible outputs lie in the zero set of some **nonzero** polynomial of degree at most $D^{O(1)}$.

For a direct proof project onto one output at a time, quantifying the other outputs. Use the cylindrical decomposition of [Note 1902, Section 2](1902_slicing_neighborhoods_of_low_degree_zero_sets.md#english), retaining first the inputs and then this output. Finiteness puts each possible value on a root graph of a specialized nonzero univariate polynomial, since an open interval would give infinitely many values. The polynomial count and degrees are at most $D^{O(1)}$. For each output fix a polynomial and the leading term that survives specialization, truncating at its degree. There are $D^{O(1)}$ choices in total.

Reduce powers as in [Note 1896, Section 1](1896_iterated_interpolation_from_small_polynomial_values_with_multiple_roots_and_degree_drops.md#english). Let $d_0$ bound these degrees. Multiply every monomial with individual output exponents at most $L$ by the $L$-th power of the product of the leading coefficients. Reduce it to at most $d_0^k$ possible lower output monomials with coefficients of degree $O_k(d_0 L)$ in the inputs. For sufficiently large $L=D^{O(1)}$,
$$
                (L+1)^k>d_0^k\binom{h+O_k(d_0 L)}h .
$$
A nontrivial real linear dependence gives the required output polynomial wherever the product of leading coefficients is nonzero. Take the product over all choices. The coefficient sizes and the root separations play no role.

## 3. Fixing a triple and then a common start

Take counterexamples with $\sigma\downarrow0$ and $m^{6-o(1)}$ successful paths. For $w(p,j)$ the number of paths with given endpoints, the bound
$$
                 \sum_{p,j} w(p,j)^2\le m^{6+o(1)}
$$
and Cauchy–Schwarz give at least $m^{6-o(1)}$ successful pairs. Choose just one successful path and triple index per pair. Keep the most common index, still giving $m^{6-o(1)}$ pairs and at most one triple per $j$. Call the retained support $S$.

Let $n_j$ be the size of the $j$-th column of $S$. Since $\sum_j n_j^2\ge m^{9-o(1)}$, there is a starting point $p_0$ such that $m^{6-o(1)}$ pairs $(p,j)$ have both $(p_0,j),(p,j)\in S$. Use the already selected first path from $p_0$ for each such $j$.

For each $p$ combine the two formulas. From the same three real inputs at $j$, read three numbers by the formula for $p_0$ and one more intermediate slope by that for $p$. Section 2 gives a nonzero four-variable polynomial of degree $m^{o(1)}$ with zero set within $m^{-\epsilon}$ of $(s_i,s_j,b_j,s_{i_0})$. Each $p$ may have a different polynomial. This contradicts [Note 1904, (1)](1904_four_coordinates_from_two_three_step_paths_ending_at_the_same_line.md#english). For $x_q$ use the conversion in [Note 1905, Section 3](1905_an_independent_real_coordinate_per_path_in_a_two_degenerate_bipartite_graph.md#english). Each first path discarded for a small denominator costs at most $m^{3+o(1)}$ pairs, so the loss still has a power saving. $\square$

## 4. Total number of parameters for a fixed arrangement of paths

In the 2-degenerate graph theorem of [Note 1905](1905_an_independent_real_coordinate_per_path_in_a_two_degenerate_bipartite_graph.md#english), suppose $h<2n+e$ arbitrary reals are used at once to recover $W$ by a **common** finite-output formula. With complexity and list lengths at most $m^\sigma$, at most $m^{3n-\sigma}$ records admit recovery to precision $m^{-\epsilon}$, for some $\sigma>0$ depending also on the small graph and the fixed variable bound. The inputs may vary with the record. Apply Section 2 and Note 1905, decreasing $\sigma$ as needed. Thus even given the $2n$ endpoint coordinates as inputs one needs at least $e$ additional real parameters to cover a family of records of full exponent.

**Scope.** The same obstruction holds for spaced exact incidence examples, so it cannot by itself distinguish the early graph of a weak net from an exact configuration. It rules out inferring a short real algebraic readout from the small number of paths between typical endpoints. Forcing such readouts on enough paths by using the later bending would exclude the exponent $3/2$.
