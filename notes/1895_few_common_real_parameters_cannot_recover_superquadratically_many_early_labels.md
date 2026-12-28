# 1895　任意固定幂的指数精度下，早段两侧都不能由固定个实数读出超过平方量级的标号

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [真实表](1854_at_the_limiting_power_all_low_degree_drawings_are_independent_of_the_actual_flags.md#main) · [传播](1337_a_single_asymmetric_cut_reads_almost_the_full_exponent_from_a_few_complete_stars.md#expand) · [比较半径](1550_complex_stability_and_a_uniform_comparison_radius_in_the_projective_plane.md#main) · [精确关联](1892_power_loss_for_exact_incidences_of_moved_early_points_and_arbitrary_complex_lines.md#power) · [同时消元](1894_simultaneous_elimination_of_private_real_variables_with_fixed_common_parameters.md#main) · [有限核验](../experiments/handbook_20261223/long_rows_covers_and_local_real_readouts.py) · [English proof](#english)

<a id="main"></a>

## 1　只在对数精度中花一个小幂

设平面凸集弱网满足 $\limsup_{R\to\infty}\log f_2(R)/\log R=3/2$。取 [1854 第 1 节](1854_at_the_limiting_power_all_low_degree_drawings_are_independent_of_the_actual_flags.md#main)、[1872 第 1 节](1872_exact_incidences_of_complex_perturbations_of_the_early_points_with_arbitrary_complex_lines.md#main) 的实际早段与后段。早段每行取一条端点割线，用 $(x,y)$ 和 $(s,b)$ 表示点和行。坐标有界，同行横距与同点斜率差大于 $1/m$。记宽度参数为 $\tau,h,H_*$，则
$$
        |y-sx-b|=O(\tau),\qquad \tau/h,\ H_*\le e^{-m^{1-o(1)}}.
$$
早段预先剥去低度标号，两侧各 $m^{3+o(1)}$ 个标号，所有度均为 $m^{1+o(1)}$，有遗传关联界 [1893 式 (1)](1893_constant_seeds_for_interpolation_of_arbitrary_fixed_arity_on_long_rows.md#main)。确实两侧最初规模上界为 $m^{3+o(1)}$，最大度由间距控制，取各侧原平均度的四分之一作门槛，至多损失一半旗。以下使用这个固定的早段。

固定 $\epsilon>0$、$0\le\rho<\min(\delta,1)$ 及非负整数 $b_0,d_0$。给出 $b_0$ 个任意公共实数。一个实读数由关于这些参数和一个输出变量的公式指定。它至多另用 $d_0$ 个局部实量词，见 [1894](1894_simultaneous_elimination_of_private_real_variables_with_fixed_common_parameters.md#main)。对每组参数至多允许一个输出。可用任意多个整系数多项式的符号，次数至多 $D$，系数和范数的对数至多 $H$。公式逐读数任选，参数可以依赖整张表。

**定理。** 存在 $\sigma>0$，当 $D\le m^\sigma,\ H\le m^\rho$ 时，早段任一侧能把两个仿射坐标都读到误差 $e^{-m^\delta}$ 的标号少于 $m^{2+\epsilon}$ 个。结论对所有公共实数和公式一致。特别允许单项读数是某个非零一元式的任意指定实根，见 [1894 第 3 节](1894_simultaneous_elimination_of_private_real_variables_with_fixed_common_parameters.md#read)。

下证稍强的序列形式，即排除 $D=m^{o(1)},\ H=m^{\rho+o(1)}$ 下的反例。若没有固定的 $\sigma$，取 $\sigma\downarrow0$ 的反例子列即可。

<a id="coarse"></a>

## 2　先排除一份只达到超多项式精度的精确画法

在任意 $m^{4-o(1)}$ 面早段旗上，不存在把所用两侧标号逐项改动至多 $m^{-\omega(1)}$ 后满足这些精确关联的画法。允许同侧标号重合。

确实，按 [1853 第 2 节](1853_subpower_absolute_heights_for_all_complex_drawings_of_a_large_incidence_subgraph.md#main) 的矩形极大化取一张仍有 $m^{4-o(1)}$ 面旗的临界子图，只用实际图的遗传关联界。实际份和候选精确份对这张图均可取 $B=m^{O(1)},\ \omega=1/(4m),\ g=1$，残差上限同取 $C_0\tau$。按 [1846](1846_uniform_flag_mass_exponents_and_a_sharp_limit_law.md#main) 用同一权重作点平衡，两份的平衡距离模酉作用后为 $o(1)$。这里可直接用 [1891 第 2 节](1891_subpower_complex_drawing_counts_field_degrees_and_approximate_covers_at_all_critical_densities.md#compact) 的极限论证，原位置误差只需乘任何固定幂后仍趋零。具体地，将原来的恒等比较移到平衡坐标，比较矩阵归一到最大奇异值一。平衡变换和逆的范数为 $m^{O(1)}$，所以比较误差仍趋零。由 [1837](1837_the_sharp_complex_flag_inequality_and_classification_of_diffuse_limits.md#main)，源和目标的点极限都不给真射影子空间质量，故矩阵极限可逆。两端均值 $I/3$ 使其为射影酉变换。对偶也收敛，故有上述距离结论。

现在 [1550 定理 1](1550_complex_stability_and_a_uniform_comparison_radius_in_the_projective_plane.md#main) 给出一个共同射影变换，使精确份与实际份在逐标号上的射影正弦误差至多
$$
                m^{O(1+\log\log(4m))}\tau .
$$
回到有界仿射片，点误差小于 $h/m^3$。这与 [1892 第 2 节末](1892_power_loss_for_exact_incidences_of_moved_early_points_and_arbitrary_complex_lines.md#power) 对允许合并的指定旗的结论矛盾。

<a id="transfer"></a>

## 3　从一侧的部分读数到所有保留旗同时成立

反设有这样的 $m^{2+\epsilon}$ 个标号。不妨 $0<\epsilon<1$。若一侧已有 $u\ge m^{2+\epsilon}$ 个已知标号，另一侧至多有 $m^{3+o(1)}$ 面从这些标号发出的旗终止于只有一个已知邻居的顶点。此处和以下可把 $\epsilon$ 稍减。其余的 $v$ 个终点与已知侧间至少有 $um^{1-o(1)}$ 面旗。由遗传关联界，两个线性项均可略，所以
$$
                           v\ge m^{3/2-o(1)}\sqrt u.
$$
每次用两个已知邻居作连线或求交。输入间距至少 $1/m$，坐标有界，实际关联残差 $O(\tau)$。故只要误差远小于 $1/m$，新坐标误差至多为旧误差加 $\tau$ 后乘 $m^{O(1)}$。选择见证邻居时用真实图，公式使用有理运算，要求分母非零。

固定任意充分小的 $\eta>0$。因每轮相对三次幂的亏损减半，至多常数轮就有至少 $m^{3-\eta}$ 个点。再取与它们相邻至少两次的行并计算其坐标，保留的点行间有至少 $m^{4-\eta-o(1)}$ 面旗。固定
$$
                       \rho<\delta_1<\delta_2<\min(\delta,1).
$$
两侧读数的误差最终至多 $e^{-m^{\delta_2}}$，每个保留关联的残差至多 $e^{-m^{\delta_1}}$。每一份新读数只需展开固定大小的运算树，保持单值，所用量词数仅依赖固定参数及 $\eta$。

给每个所用坐标选一段闭二进区间，端点用 $O(\log^2 m)$ 位，含该坐标与读数，长度至多 $4\cdot2^{-\lceil\log^2 m\rceil}$。对每个标号要求两坐标读数存在且在盒内，对每面保留旗要求相应读数存在且 $|y-sx-b|\le z$。这些子句只共享最初的 $b_0$ 个实参数。每次重读唯一，四个坐标在不同子句中不会选成不同的值。清去二进端点的分母后，次数和对数范数仍为 $m^{o(1)},m^{\rho+o(1)}$。

以 $z=e^{-m^{\delta_1}}$ 应用 [1894](1894_simultaneous_elimination_of_private_real_variables_with_fixed_common_parameters.md#main)。先固定 $m$ 令 $z\downarrow0$，在输出盒里取极限，得到误差 $m^{-\omega(1)}$ 的精确画法。最后沿原反例子列令 $\eta\downarrow0$ 足够慢，使每个固定 $\eta$ 的全部估计已成立。所得画法有 $m^{4-o(1)}$ 面旗，与第 2 节矛盾。$\square$

还可给一张长达 $m^\xi$ 的公共实数表，逐标号任取至多 $b_0$ 项作为两个坐标合用的参数。对充分小的固定 $\xi>0$ 结论仍成立，先用 $\epsilon/2$，再对至多 $(1+m^\xi)^{b_0}$ 种下标取并即可。

这个论证不要求在原图先选出能精确求解的方程基。使用的额外条件是大量仿射读数可由固定个公共参数分别给出。若公共参数数随 $m$ 增长，消元的常数也会增长，不能直接套用本定理。

---

<a id="english"></a>

# 1895. Few common real parameters cannot recover more than quadratically many labels at stretched exponential accuracy

[Actual table](1854_at_the_limiting_power_all_low_degree_drawings_are_independent_of_the_actual_flags.md#english) · [Propagation](1337_a_single_asymmetric_cut_reads_almost_the_full_exponent_from_a_few_complete_stars.md#english) · [Comparison](1550_complex_stability_and_a_uniform_comparison_radius_in_the_projective_plane.md#english) · [Exact flags](1892_power_loss_for_exact_incidences_of_moved_early_points_and_arbitrary_complex_lines.md#english) · [Elimination](1894_simultaneous_elimination_of_private_real_variables_with_fixed_common_parameters.md#english) · [中文](#main)

## 1. The cost in logarithmic precision

Assume $\limsup_{R\to\infty}\log f_2(R)/\log R=3/2$ for planar weak nets for convex sets. Use the actual early and late tables of [Notes 1854](1854_at_the_limiting_power_all_low_degree_drawings_are_independent_of_the_actual_flags.md#english) and [1872](1872_exact_incidences_of_complex_perturbations_of_the_early_points_with_arbitrary_complex_lines.md#english). Use endpoint secants on early rows, writing $(x,y)$ and $(s,b)$ for points and rows. Coordinates are bounded, with abscissa gaps on a row and slope gaps at a point greater than $1/m$. For the width parameters $\tau,h,H_*$,
$$
        |y-sx-b|=O(\tau),\qquad \tau/h,\ H_*\le e^{-m^{1-o(1)}}.
$$
Peel low degrees in the early graph once. Both sides have $m^{3+o(1)}$ labels, all degrees are $m^{1+o(1)}$ and [Note 1893, (1)](1893_constant_seeds_for_interpolation_of_arbitrary_fixed_arity_on_long_rows.md#english) holds hereditarily. Indeed each side starts with at most $m^{3+o(1)}$ labels, the gaps give the maximum degree bounds, and thresholds at a quarter of the original respective averages cost at most half the flags. Fix this early table.

Fix $\epsilon>0$, $0\le\rho<\min(\delta,1)$ and nonnegative integers $b_0,d_0$. Give $b_0$ arbitrary common real numbers. A readout is a formula in these parameters and one real output, with at most $d_0$ local real quantifiers as in [Note 1894](1894_simultaneous_elimination_of_private_real_variables_with_fixed_common_parameters.md#english). Each parameter choice admits at most one output. Use signs of any number of integer polynomials of degree at most $D$ and log coefficient norm at most $H$. Formulas can vary per readout and parameters can depend on the whole table.

**Theorem.** There is $\sigma>0$ such that for $D\le m^\sigma,\ H\le m^\rho$ on either side fewer than $m^{2+\epsilon}$ labels admit readouts of both affine coordinates to error $e^{-m^\delta}$. This is uniform over the common parameters and formulas. Individual outputs may be any specified real roots of nonvanishing univariate polynomials by [Note 1894, Section 3](1894_simultaneous_elimination_of_private_real_variables_with_fixed_common_parameters.md#english).

We exclude counterexample sequences even with $D=m^{o(1)},\ H=m^{\rho+o(1)}$. Failure for every fixed $\sigma$ would give such a sequence by taking $\sigma\downarrow0$.

## 2. Excluding exact drawings with superpolynomially small displacements

No set of $m^{4-o(1)}$ early flags can become exact by moving its labels on both sides by $m^{-\omega(1)}$ each. Coincident labels are allowed.

Indeed the rectangle maximization of [Note 1853, Section 2](1853_subpower_absolute_heights_for_all_complex_drawings_of_a_large_incidence_subgraph.md#english) gives a critical subgraph with $m^{4-o(1)}$ flags using only the hereditary incidence bound on the actual graph. Both the actual and proposed exact drawings admit $B=m^{O(1)},\ \omega=1/(4m),\ g=1$ and common residual bound $C_0\tau$. Balance the points with the same weights from [Note 1846](1846_uniform_flag_mass_exponents_and_a_sharp_limit_law.md#english). The distance of the balanced drawings modulo unitary action is $o(1)$. The limit argument of [Note 1891, Section 2](1891_subpower_complex_drawing_counts_field_degrees_and_approximate_covers_at_all_critical_densities.md#english) needs only that the initial error still tends to zero after multiplication by any fixed power. Explicitly, transport the identity comparison into the balanced frames and normalize its matrix to largest singular value one. Since the balancing matrices and inverses have norm $m^{O(1)}$, the comparison error still tends to zero. By [Note 1837](1837_the_sharp_complex_flag_inequality_and_classification_of_diffuse_limits.md#english) the source and target point limits charge no proper projective subspace, so any limiting matrix is invertible. The two means $I/3$ force it to be projectively unitary. The dual action converges as well, giving the distance claim.

Now [Note 1550, Theorem 1](1550_complex_stability_and_a_uniform_comparison_radius_in_the_projective_plane.md#english) gives a single projective transformation taking the exact drawing within projective sine error
$$
                m^{O(1+\log\log(4m))}\tau
$$
of every actual label. In the bounded affine chart the point displacement is less than $h/m^3$. This contradicts the conclusion for designated flags with possible mergers at the end of [Note 1892, Section 2](1892_power_loss_for_exact_incidences_of_moved_early_points_and_arbitrary_complex_lines.md#english).

## 3. From partial information on one side to simultaneous exactness

Suppose $m^{2+\epsilon}$ such labels exist, taking $0<\epsilon<1$. Given $u\ge m^{2+\epsilon}$ known labels on one side, at most $m^{3+o(1)}$ of their flags end at vertices with only one known neighbor. We may decrease $\epsilon$ slightly. The $v$ remaining endpoints span at least $um^{1-o(1)}$ flags with the known side. Both linear terms in the hereditary bound are negligible, hence
$$
                           v\ge m^{3/2-o(1)}\sqrt u.
$$
Use two known neighbors to join or intersect. With input gaps at least $1/m$, bounded coordinates and actual residual $O(\tau)$, the new error is bounded by $m^{O(1)}$ times the sum of the previous error and $\tau$, provided input errors are much less than $1/m$. Witness neighbors are chosen on the actual graph. The formulas use rational operations with denominators required to be nonzero.

Fix any sufficiently small $\eta>0$. Each step halves the gap between the exponent and three, so constantly many rounds suffice for at least $m^{3-\eta}$ points. Read also the rows meeting them at least twice. These points and rows retain at least $m^{4-\eta-o(1)}$ flags. Fix
$$
                       \rho<\delta_1<\delta_2<\min(\delta,1).
$$
The resulting errors on both sides are at most $e^{-m^{\delta_2}}$, and residuals on the retained flags at most $e^{-m^{\delta_1}}$. Expanding a bounded computation tree gives each new readout as a single-valued formula with quantifier count depending only on the fixed parameters and $\eta$.

For each coordinate choose a closed dyadic interval with $O(\log^2 m)$-bit endpoints, containing both its true value and readout, of length at most $4\cdot2^{-\lceil\log^2 m\rceil}$. Require for each label that its readouts exist and lie in the box, and for each retained flag that the relevant readouts exist and $|y-sx-b|\le z$. The clauses share only the original $b_0$ parameters. Uniqueness keeps the coordinate values consistent across clauses. After clearing dyadic denominators the degree and log norm budgets remain $m^{o(1)},m^{\rho+o(1)}$.

Apply [Note 1894](1894_simultaneous_elimination_of_private_real_variables_with_fixed_common_parameters.md#english) with $z=e^{-m^{\delta_1}}$. First fix $m$ and let $z\downarrow0$. A limit in the output boxes gives an exact drawing within $m^{-\omega(1)}$. Finally take $\eta\downarrow0$ sufficiently slowly on the original counterexample subsequence, so all estimates for each fixed $\eta$ hold. The resulting drawings have $m^{4-o(1)}$ flags, contradicting Section 2. $\square$

One can even give a table of $m^\xi$ common reals and choose at most $b_0$ entries jointly for both coordinates per label. For sufficiently small fixed $\xi>0$ apply the result with $\epsilon/2$ and sum over at most $(1+m^\xi)^{b_0}$ index lists.

The argument does not need an exactly solvable basis of original equations. Its extra hypothesis is the separate recovery of many affine coordinates from a fixed number of common parameters. When that number grows with $m$ the elimination constant grows too.
