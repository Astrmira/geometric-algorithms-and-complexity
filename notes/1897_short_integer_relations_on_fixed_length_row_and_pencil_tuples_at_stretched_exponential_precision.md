# 1897　同行或共点的任意定长元组，几乎处处避开指数精度的短整数关系

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [整行切分](1302_a_weighted_local_cut_for_rows_and_their_duals.md#dual) · [三元组](1759_a_power_saving_for_algebraically_dependent_triples_in_each_unbalanced_block.md#main) · [常数个起点](1893_constant_seeds_for_interpolation_of_arbitrary_fixed_arity_on_long_rows.md#main) · [精确化](1895_few_common_real_parameters_cannot_recover_superquadratically_many_early_labels.md#main) · [读根](1896_iterated_interpolation_from_small_polynomial_values_with_multiple_roots_and_degree_drops.md#root) · [任意实系数](1898_power_losses_for_row_specific_real_parameters_normalized_residuals_and_cross_ratios.md#main) · [有限核验](../experiments/handbook_20261223/short_relations_and_projective_parameters.py) · [English proof](#english)

<a id="main"></a>

## 1　每个元组单独选方程

假设平面弱网主幂为 $3/2$，取 [1895 第 1 节](1895_few_common_real_parameters_cannot_recover_superquadratically_many_early_labels.md#main) 的固定早段。可任选以下一个方向。

* 以实际行为中心，读其邻点的横坐标 $t=x$。
* 以实际点为中心，读其邻行的割线斜率 $t=s$。

以下两个方向都把中心称为行，另一侧称为点。总计约定有序、同行、标号相异，按行计重。固定整数 $r\ge1$ 和 $0\le\rho<\min(\delta,1)$。

**定理。** 有 $\sigma>0$，对充分大的 $m$，能找到非零整系数多项式 $Q$ 满足下列条件的 $r$ 元组总数至多为 $m^{3+r-\sigma}$。
$$
           \deg Q\le m^\sigma,\qquad \log\|Q\|_1\le m^\rho,\qquad
              |Q(t_1,\ldots,t_r)|\le \exp(-m^\delta).               \tag{1}
$$
这里 $\|\cdot\|_1$ 为系数绝对值之和。各元组的多项式、根、误差均无需协调。总元组数为 $m^{3+r+o(1)}$。

[1759](1759_a_power_saving_for_algebraically_dependent_triples_in_each_unbalanced_block.md#main) 在不平衡块上处理三元组，允许额外公共参数，但要对同一标号统一给出精度随实际后段宽度变化的扰动。这里直接处理多项式残差，精度不使用后段最小宽度 $h$。例如 $\rho=0.01,\delta=0.02$ 就可用。

<a id="minimal"></a>

## 2　取最小元数，再把零散的关系变成整行关系

反设有反例子列。固定方向和 $\rho$，按 [1896](1896_iterated_interpolation_from_small_polynomial_values_with_multiple_roots_and_degree_drops.md#main) 使用短式，即次数 $m^{o(1)}$、对数范数至多 $m^{\rho+o(1)}$。令 $r$ 为能在某子列上使 $m^{3+r-o(1)}$ 个元组各有非零短式且残差至多 $e^{-m^\lambda}$ 的最小正元数，$\rho<\lambda<1$ 为某一固定数。这样的元数存在，否则取 (1) 里 $\sigma\downarrow0$，将 $\delta$ 稍降到 $(\rho,1)$ 内就得到矛盾。

对每个较小正元数 $j$、每个固定的 $\rho<\nu<1$ 和下文使用的任何共同短式预算，合格 $j$ 元组数至多 $m^{3+j-c}$，其中残差门槛取 $e^{-m^\nu}$，$c>0$ 可以依赖这些选择。否则取子列即违反最小性。元数零只需用非零整数模至少一。下文只用有限个这样的判断。

取
$$
                  \rho<\nu<\lambda_2<\lambda_1<\lambda.
$$
有 $m^{3+o(1)}$ 行各有 $m^{r+o(1)}$ 个所给元组。若 $r>1$，可丢弃含太多例外输入的行，使每行前 $r-1$ 项在上述 $\nu$ 门槛下满足任一短关系的输入数至多 $m^{r-1-c/2}$。此处采用足以包含原式关于末变量的各系数的预算。丢弃至多 $m^{3-c/2}$ 行。每个例外至多有 $m^{1+o(1)}$ 个延伸，故在每条余行可固定一个非例外输入，使最后一项仍有 $m^{1+o(1)}$ 种。$r=1$ 时直接用空输入。

把这些最后一项的标号在该行组成 $W$。对于每个标号，原式作为关于末项的一元式有一个系数模至少 $e^{-m^\nu}$，因为至少一个系数是非零形式多项式。按 [1896 第 2 节](1896_iterated_interpolation_from_small_polynomial_values_with_multiple_roots_and_degree_drops.md#root)，由公共的 $r-1$ 个实际输入可逐个读出 $W$ 里所有参数，误差至多 $e^{-m^{\lambda_1}}$。由同篇第 1 节消去这些输入，得到

$$
 \boxed{\ \text{每行 }W\text{ 中每个相异 }r\text{ 元组均有非零短式，残差至多 }e^{-m^{\lambda_2}}.\ }  \tag{2}
$$

消元后的预算仍一致。此处的 $W$ 是逐行选的，某个标号被多行选入时，其实际参数始终相同。

<a id="input"></a>

## 3　取得可以迭代的输入组

对 (2) 的新系数预算再用一次最小性，门槛仍取 $\nu$。只需丢掉至多 $m^{3-c'}$ 行，就可保证每条余行的例外 $(r-1)$ 元组数至多 $m^{r-1-c'}$，其中 $c'>0$ 可缩小。取
$$
                             k=\max(2,r-1).
$$
行内有序相异 $k$ 元组的前 $r-1$ 项非例外时即称可用。$r=1$ 时全部可用。每行不可用的输入至多 $m^{k-c''}$ 个，$c''>0$。任取可用输入和同一 $W$ 中未给定的目标。按 (2) 对前 $r-1$ 项及该目标选方程，关于目标至少一个系数模达 $e^{-m^\nu}$，故有 [1896 式 (4)](1896_iterated_interpolation_from_small_polynomial_values_with_multiple_roots_and_degree_drops.md#root)。

给定 $k$ 个点的近似坐标，即可单值读取目标的第一坐标。第二坐标通过前两点作仿射插值。对偶时把点写成 $(s,b)$，行方程为 $b=-xs+y+O(\tau)$，同样适用。两方向第一坐标间距都大于 $1/m$，实际关联误差 $O(\tau)$，故插值和通常的两邻居生成只使误差加 $\tau$ 后乘 $m^{O(1)}$。因 $\lambda_2<1$，在任意预定常数轮中，可把误差写为 $e^{-m^{\mu_j}}$，从 $\lambda_2$ 开始逐步降低 $\mu_j$，最后仍严格大于 $\nu$。对读根和仿射插值分别预留一步即可。每个输出展开的计算树大小有固定上界，只用短式和固定个局部量词。每步针对实际选到的近似输入指定读数，之后各处重用同一读数。

<a id="cut"></a>

## 4　让点度的幂小于行长的幂

取 $0<\beta<1$ 使 $\beta(k-2)<1$，记 $a=m^\beta$。把所选行限于各自的 $W$，余有 $m^{4+o(1)}$ 面旗。两方向均有割线区间表示，见 [1854 第 1 节](1854_at_the_limiting_power_all_low_degree_drawings_are_independent_of_the_actual_flags.md#main)。按 [1302 推论 3](1302_a_weighted_local_cut_for_rows_and_their_duals.md#dual) 取参数 $m/a$、冲突系数 $10\log(2m)$ 切分，把每行全部保留旗放在同组。损失至多 $m^{4-\beta+o(1)}$ 加原旗数的 $O(m^{-5})$ 倍。在 $O((m/a)^2)$ 组中取一组，得到至多 $m^{2+o(1)}a$ 个点、$m^{1+o(1)}a^2$ 行，至少 $m^{2-o(1)}a^2$ 面旗。

可使点度 $am^{o(1)}$，行长 $m^{1+o(1)}$。具体地，对于超过 $aL$ 的点，数量至多 $m^2a m^{o(1)}/L$。由遗传关联界，取 $L=m^{o(1)}$ 充分大可使它们带走不到四分之一旗，因两线性项已有幂次余量。行长上界原已满足。再按两侧平均度的四分之一剥低度，所需下界即得。剩余规模由度与旗数反推。行内可用性限制到余点后仍成立。

按 [1893](1893_constant_seeds_for_interpolation_of_arbitrary_fixed_arity_on_long_rows.md#main) 取 $\eta=\beta/3$，常数个起点、常数轮就可读出至少 $m^{2+2\beta/3}$ 个点。将起点两坐标作为固定个公共参数，第 3 节给这些点的两个坐标以某个固定 $\mu>\nu>\rho$ 的精度 $e^{-m^\mu}$ 的短式读数。与 [1895](1895_few_common_real_parameters_cannot_recover_superquadratically_many_early_labels.md#main) 取 $\epsilon=\beta/2$ 矛盾。$\square$

本结论对早段是必要条件。要排除 $3/2$，还需迫使某个固定元数出现足够多的 (1)，或用别的性质导出矛盾。没有假定所有窄带都已是直线。

---

<a id="english"></a>

# 1897. Fixed-length tuples on rows and pencils avoid short integer relations at stretched exponential accuracy

[Whole-row partition](1302_a_weighted_local_cut_for_rows_and_their_duals.md#english) · [Triples](1759_a_power_saving_for_algebraically_dependent_triples_in_each_unbalanced_block.md#english) · [Constant seeds](1893_constant_seeds_for_interpolation_of_arbitrary_fixed_arity_on_long_rows.md#english) · [Exactness](1895_few_common_real_parameters_cannot_recover_superquadratically_many_early_labels.md#english) · [Roots](1896_iterated_interpolation_from_small_polynomial_values_with_multiple_roots_and_degree_drops.md#english) · [Real coefficients](1898_power_losses_for_row_specific_real_parameters_normalized_residuals_and_cross_ratios.md#english) · [中文](#main)

## 1. A separate equation for every tuple

Assume the planar weak-net exponent is $3/2$ and use the fixed early table of [Note 1895, Section 1](1895_few_common_real_parameters_cannot_recover_superquadratically_many_early_labels.md#english). Take either direction.

* At an actual row take abscissae $t=x$ of its incident points.
* At an actual point take secant slopes $t=s$ of its incident rows.

Call centers rows and their neighbors points in either direction. Count ordered tuples of distinct labels on the same row, with multiplicity over rows. Fix an integer $r\ge1$ and $0\le\rho<\min(\delta,1)$.

**Theorem.** For some $\sigma>0$ and all sufficiently large $m$, at most $m^{3+r-\sigma}$ tuples admit a nonzero integer polynomial $Q$ with
$$
           \deg Q\le m^\sigma,\qquad \log\|Q\|_1\le m^\rho,\qquad
              |Q(t_1,\ldots,t_r)|\le \exp(-m^\delta).               \tag{1}
$$
Here $\|\cdot\|_1$ sums absolute coefficients. Equations, roots and errors need no coordination across tuples. The total number of tuples is $m^{3+r+o(1)}$.

[Note 1759](1759_a_power_saving_for_algebraically_dependent_triples_in_each_unbalanced_block.md#english) handles triples on unbalanced blocks with additional common parameters but uses a consistent perturbation per label with precision depending on the actual later width. Here polynomial residuals enter directly and the precision is independent of the minimum late width $h$. For instance $\rho=0.01,\delta=0.02$ are admissible.

## 2. Minimum arity turns scattered relations into complete rows

Suppose the assertion fails. Fix the direction and $\rho$. Use short polynomials as in [Note 1896](1896_iterated_interpolation_from_small_polynomial_values_with_multiple_roots_and_degree_drops.md#english), with degrees $m^{o(1)}$ and log norms at most $m^{\rho+o(1)}$. Take $r$ minimal among positive arities admitting on a subsequence $m^{3+r-o(1)}$ tuples each with a nonzero short polynomial of residual at most $e^{-m^\lambda}$ for some fixed $\rho<\lambda<1$. Such arities exist by taking $\sigma\downarrow0$ in counterexamples to (1) and decreasing $\delta$ into $(\rho,1)$.

For every smaller positive arity $j$, fixed $\rho<\nu<1$ and any of the uniform short-polynomial budgets used below, at most $m^{3+j-c}$ tuples qualify at threshold $e^{-m^\nu}$, for some $c>0$ depending on these choices. Otherwise a subsequence contradicts minimality. For arity zero use the unit lower bound on nonzero integers. Only finitely many such applications are needed.

Choose
$$
                  \rho<\nu<\lambda_2<\lambda_1<\lambda.
$$
There are $m^{3+o(1)}$ rows each with $m^{r+o(1)}$ given tuples. If $r>1$, discard rows with more than $m^{r-1-c/2}$ exceptional ordered inputs of length $r-1$ admitting any such relation at threshold $\nu$. Use a budget containing the coefficients of the original polynomial in the last variable. At most $m^{3-c/2}$ rows are lost. Each exception has at most $m^{1+o(1)}$ extensions, so on each remaining row we may fix a nonexceptional input with $m^{1+o(1)}$ possible last entries. For $r=1$ use the empty input.

Let $W$ on each row be this set of last labels. For each of them at least one coefficient of its polynomial in the last variable has modulus at least $e^{-m^\nu}$ since at least one coefficient is formally nonzero. By [Note 1896, Section 2](1896_iterated_interpolation_from_small_polynomial_values_with_multiple_roots_and_degree_drops.md#english) the common $r-1$ actual inputs give readouts of all the parameters on $W$ to error $e^{-m^{\lambda_1}}$. Eliminating the inputs by Section 1 of the same note gives
$$
 \boxed{\ \text{Every distinct }r\text{-tuple in each }W\text{ admits a nonzero short polynomial of residual }\le e^{-m^{\lambda_2}}.\ }   \tag{2}
$$
The budgets remain uniform. The sets $W$ vary per row, but a label selected on several rows always has the same actual parameter.

## 3. Inputs suitable for iteration

Apply minimality again to the new coefficient budget in (2), at the same threshold $\nu$. Discard at most $m^{3-c'}$ rows to leave at most $m^{r-1-c'}$ exceptional inputs of length $r-1$ per remaining row, decreasing $c'>0$ if needed. Put
$$
                             k=\max(2,r-1).
$$
An ordered distinct $k$-tuple is usable if its first $r-1$ entries are nonexceptional. All are usable for $r=1$. At most $m^{k-c''}$ inputs per row are unusable for some $c''>0$. Take any usable input and any further target in the same $W$. Apply (2) to the first $r-1$ entries and the target. Some coefficient in the target variable has modulus at least $e^{-m^\nu}$, giving [Note 1896, (4)](1896_iterated_interpolation_from_small_polynomial_values_with_multiple_roots_and_degree_drops.md#english).

Given approximate coordinates of the $k$ points we now have a single-valued readout of the target's first coordinate. Interpolate the second affinely with the first two points. In the dual case points are $(s,b)$ with row equation $b=-xs+y+O(\tau)$. Both directions have first-coordinate gaps greater than $1/m$ and actual incidence error $O(\tau)$. Interpolation and ordinary two-neighbor operations therefore multiply the sum of the error and $\tau$ by at most $m^{O(1)}$. Since $\lambda_2<1$, over any prescribed constant number of rounds use error bounds $e^{-m^{\mu_j}}$ with $\mu_j$ decreasing from $\lambda_2$ and ending strictly above $\nu$. Allow separate steps for root readout and affine interpolation. Each output has a bounded computation tree using short polynomials and boundedly many local quantifiers. Specify each readout at the approximate inputs actually obtained and reuse that choice thereafter.

## 4. Reducing the point-degree exponent

Choose $0<\beta<1$ with $\beta(k-2)<1$, and put $a=m^\beta$. Keep the selected rows restricted to their respective $W$, retaining $m^{4+o(1)}$ flags. Both directions admit secant interval representations by [Note 1854, Section 1](1854_at_the_limiting_power_all_low_degree_drawings_are_independent_of_the_actual_flags.md#english). Apply [Note 1302, Corollary 3](1302_a_weighted_local_cut_for_rows_and_their_duals.md#english) with parameter $m/a$ and conflict factor $10\log(2m)$, keeping each surviving row in one group. The loss is at most $m^{4-\beta+o(1)}$ plus an $O(m^{-5})$ fraction of the flags. Some group among $O((m/a)^2)$ has at most $m^{2+o(1)}a$ points and $m^{1+o(1)}a^2$ rows, and at least $m^{2-o(1)}a^2$ flags.

We may arrange point degrees $am^{o(1)}$ and row lengths $m^{1+o(1)}$. Indeed there are at most $m^2a m^{o(1)}/L$ points of degree exceeding $aL$. The hereditary incidence bound makes their cost less than a quarter of the flags for sufficiently large $L=m^{o(1)}$, since both linear terms already save powers. Row lengths already have the upper bound. Peel below a quarter of the respective average degrees to get the lower bounds. The remaining sizes follow from degrees and flag count. Usability is inherited by the remaining rows.

With $\eta=\beta/3$, [Note 1893](1893_constant_seeds_for_interpolation_of_arbitrary_fixed_arity_on_long_rows.md#english) gives at least $m^{2+2\beta/3}$ known points from constantly many seeds in constantly many rounds. Taking both coordinates of the seeds as common parameters, Section 3 reads both coordinates of these points by short formulas to accuracy $e^{-m^\mu}$ for some fixed $\mu>\nu>\rho$. This contradicts [Note 1895](1895_few_common_real_parameters_cannot_recover_superquadratically_many_early_labels.md#english) with $\epsilon=\beta/2$. $\square$

The result is necessary for the early table. Excluding $3/2$ still requires forcing sufficiently many instances of (1) at some fixed arity, or deriving a contradiction from another property. No exactness of the original strips was assumed.
