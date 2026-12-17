# 294　无速度限制的格线紧阶与四指标下界的位数

2026-12-17 · [English proof](#english) · [四指标构造](293_four_direction_indices_in_planar_weak_nets.md#main) · [格盒上界](273_rational_grid_curves_and_cubic_direction_counts.md) · [任意支撑](275_progressions_sparse_supports_and_entropy.md) · [坐标精度](284_coordinate_cost_of_the_planar_lower_bound.md#main)

<a id="models"></a>

## 1　两种等差列模型的紧阶

记
$$
             G_4(R)=\frac{(\log R)^4}{(\log\log R)^3}.
$$
使用等差列模型时，列长均为偶数 $q$，输入 $N$ 个标签且 $2N/q\le R$。查询仅为所取各列中每个半数子集的像凸包。沿每列所在的实线段，像的两个坐标为无极点的有理函数，分子和分母次数至多固定的 $d\ge2$。映射在样本上单射、在相应空间中为 $C^2$。下述第一项用盒的邻域即可。

**定理 1。** 在以下任一模型中，最大横截数均为
$$
                           \boxed{\Theta(RG_4(R))}.
 \tag{1}
$$
常数允许依赖所固定的模型参数。两者均不要求不同方向的横向速度可比。

1. [273 定理 1](273_rational_grid_curves_and_cubic_direction_counts.md) 的格盒，$q$ 不大于最短边长，各方向在同一坐标有相同非零分量，最长边不超过最短边的平方。
2. [275 定理 1](275_progressions_sparse_supports_and_entropy.md) 的任意有限实点集，各方向 $v$ 有共同的线性形式 $l(v)=1$，且对每个使用的 $v$，同方向标签不交的列能覆盖至少 $\delta N$ 个标签，$0<\delta<1$ 固定。

**证明。** 上界分别使用 273 的一般速度情形及 275 的 $(\alpha,\beta)=(0,1)$。若实际参数 $2N/q$ 有界，则直接用[平面弱网定理](276_a_polylogarithmic_loss_for_general_planar_weak_nets.md#main)只需常数规模。下界取 [293](293_four_direction_indices_in_planar_weak_nets.md#directions) 的单个格盒。第零坐标的步幅为一。对第二种模型，必要时把 $M_0=32qh^2$ 中的 $32$ 提高到固定整数 $C_\delta$，使 $(1-1/C_\delta)^{11}\ge\delta$。同方向各列标签不交，按 [293 式 (3)](293_four_direction_indices_in_planar_weak_nets.md#directions) 的计数，覆盖率足够。对任意充分大的 $R$，按改变后的 $M_0$ 选择 $h,M$，仍有 $M=O_\delta(qh^2)\le q^2$。两种下界都只用二次多项式。$\square$

在共同步幅下，若另加 273 或 275 的速度比限制，已有三指标的 $\Theta(R(\log R)^3/(\log\log R)^2)$。因此这项限制会改变最坏阶。去掉共同步幅后，[295](295_speed_levels_without_a_common_step.md#main) 将任意支撑版本的额外因子降到 $\log\log R$，[297](297_modular_anchors_for_polynomially_many_steps.md#main) 在步向量数至多是列长的固定次幂时完全去掉它。[298](298_sparse_boxes_and_rounding_a_linear_speed.md#main) 处理长宽比任意的稀疏格盒。

<a id="bits"></a>

## 2　保留二次映射与一般位置

**引理 2。** 在 293 中令 $M=O(q h^2)$。可以用同一个二次映射及统一缩放，得到一般位置整数样本，每个坐标只需 $O(q)$ 位。

**证明。** 写 $B_0=h^4\log_2(2h)=\Theta(q)$。格点的坐标、方向分量和坐标总数均为 $h^{O(1)}$。全部初始系数用二进分数表示，分子和共同分母至多 $2^{O(B_0)}$，由 $\log_2 A_{h-1}=h^4\log_2 H$ 及各负幂的量级可见。映射系数和导数的所有相关表达式均为固定次数，实盒内绝对值至多 $2^{O(B_0)}$。

先选 $S,W$。将 [293 式 (5)](293_four_direction_indices_in_planar_weak_nets.md#map) 中的正速度分母清去。在线性阶段，初始点到各不等式边界的余量至少 $2^{-O(B_0)}$。所以在系数半径 $2^{-C_1B_0}$ 内仍有同阶余量。不同格点、两线及三线的排除条件只涉及 $2^{O(h\log h)}$ 个常数次非零多项式，见 [293 §4](293_four_direction_indices_in_planar_weak_nets.md#concurrence)。每个系数在允许区间内各取多于总次数的二进网格值。将一元多项式根数界逐变量使用在乘积上，就可选到共同分母为 $2^{O(B_0)}$ 的合格线性映射。

令 $\rho=2^{-\lceil C_2B_0\rceil}$。$C_2$ 足够大时，整个实盒上的 (5) 仍有至少 $2^{-O(B_0)}$ 余量。由 [284 引理 3](284_coordinate_cost_of_the_planar_lower_bound.md#separation)，加上 $\rho(Q_1,Q_2)$ 所有格点的移动量还可小于保持原来空交所容许位移的一半。线性像的互异性也有至少 $2^{-O(B_0)}$ 的间隔。

最后只改变 $Q_1,Q_2$ 的系数，允许任意齐次二次式，系数变化不超过 $2^{-C_3B_0}$，$C_3$ 足够大。保留 (5) 和空交条件，另使任意三个格点的像不共线。每个对应行列式都是非零多项式。在线性阶段就要求第一坐标 $S$ 在全部格点互异，只需多排除有限个线性等式。若三像在线性阶段共线，在第二坐标加入 $\rho S^2$、第一坐标保持不变就破除共线，因三点的 Vandermonde 行列式非零。在线性时不共线的三点直接取二次项为零即可证明非恒等。这里只是在检验多项式是否恒为零。仍按前述网格选择，同时满足全部三点条件。

[293 §5](293_four_direction_indices_in_planar_weak_nets.md#mark) 在改变二次项后仍然适用。它只用到了 (5)、实线段共点、二次展开和固定点处的微分对方向向量为线性。特别地，$s_vV-w_vU$ 关于 $t$ 仍为至多二次。全部映射系数有 $2^{O(B_0)}$ 的共同二进分母，统一缩放即得结论。$\square$

<a id="precision"></a>

## 3　精度作为独立参数

令 $F(R,b)$ 如 [284](284_coordinate_cost_of_the_planar_lower_bound.md#main)，只允许盒 $[-2^b,2^b]^2$ 内非空整数样本。对充分大的 $R$、$b\ge C\log R$，有
$$
             \boxed{F(R,b)\ge cR\min\{b,G_4(R)\}.}                  \tag{2}
$$
在 284 定理 2 的共同层号、逐列有界次数模型中，固定 $d\ge2$ 且 $C\log R\le b\le G_4(R)$ 时，最坏阶因而为 $\Theta_d(Rb)$。该模型只要求每列层号逐步加一，沿不同列可用不同有理函数。一般凸集的位数上界仍可用 $O(Rb^2)$。

**证明。** 令 $M=M_0(h)$，取同时满足 $R_h=2M^{11h}\le R$ 和 $q_h=2h^4(1+\lfloor\log_2 h\rfloor)\le c_0 b$ 的最大 $h$。因 $q_{h+1}/q_h$ 有界且 $\log R_h=\Theta(h\log h)$，
$$
                         q_h=\Theta(\min\{b,G_4(R)\}).
$$
用引理 2 的整数样本，沿水平方向作 $\lfloor R/R_h\rfloor$ 份相距足够远的平移，使包围盒内部和边界都不相交。每份用同一层号，选取的查询仍重，横截数相加。坐标用 $O(q_h+\log R)$ 位，取足够小的 $c_0$ 和足够大的 $C$ 即可。若要求各副本的并也处于一般位置，可在分离的平移窗口内各自选整数平移。依次加入时，旧两点与新一点、旧一点与新两点造成的共线各排除平移平面中一条直线。排除线数为 $O((Rq_h)^3)$，每个窗口用边长为该数的上界加二的整格即可，额外位数为 $O(\log R)$。由 [293 式 (9)](293_four_direction_indices_in_planar_weak_nets.md#count) 的逐份标记下界得 (2)。共同层号模型的上界直接用 284 定理 2。$\square$

<a id="english"></a>

## 4　Optimal orders for progressions with a common step

Let $G_4(R)=(\log R)^4/(\log\log R)^3$. Consider $N$ labels, even progression length $q$ with $2N/q\le R$, and queries given by the hulls of all half-subsets of the image of each chosen progression. The map is injective on the sample, twice continuously differentiable on the required domain, and has pole-free rational coordinates of degree at most fixed $d\ge2$ on the corresponding real segments, bounding both numerator and denominator degrees.

**Theorem.** The worst transversal number is $\Theta(RG_4(R))$ in either model below, with no comparability assumption on horizontal speeds.

1. The grid model of [Note 273](273_rational_grid_curves_and_cubic_direction_counts.md), with $q$ at most the shortest side length, longest side at most the square of the shortest, and a common nonzero step in one coordinate.
2. The arbitrary finite support model of [Note 275](275_progressions_sparse_supports_and_entropy.md), with a linear functional taking value one on all step vectors, and with label-disjoint progressions covering at least a fixed $\delta$ fraction of the labels for each used step vector, $0<\delta<1$.

Use the general-speed bound of Note 273 and the case $(\alpha,\beta)=(0,1)$ of Note 275. For bounded $2N/q$, an ordinary planar weak net of constant size suffices. For the lower bounds use [Note 293](293_four_direction_indices_in_planar_weak_nets.md#english). The first coordinate increases by one. Replace 32 in $M_0$ if necessary by a constant $C_\delta\ge32$ with $(1-1/C_\delta)^{11}\ge\delta$. For each direction the progressions are disjoint and cover that fraction. Choosing $h,M$ as before still gives $M=O_\delta(qh^2)\le q^2$ for large $R$. The fixed-speed-ratio versions in Notes 273 and 275 have order $R(\log R)^3/(\log\log R)^2$. Without a common step functional [295](295_speed_levels_without_a_common_step.md#english) reduces the extra factor to $\log\log R$ and [297](297_modular_anchors_for_polynomially_many_steps.md#english) removes it for polynomially many steps in the record length. See [298](298_sparse_boxes_and_rounding_a_linear_speed.md#english) for sparse boxes of arbitrary aspect ratio.

**Precision.** The construction with $M=O(qh^2)$ can retain a common quadratic map and give integer points in general position with $O(q)$ bits per coordinate. To see this write $B_0=h^4\log_2(2h)=\Theta(q)$. The original coefficients are dyadic with numerators and common denominator bounded by $2^{O(B_0)}$. Box dimensions, coordinates and direction entries are polynomial in $h$. All fixed-degree expressions used for the uniform inequalities (5) of Note 293, after clearing the positive speed denominator, vary by at most $2^{O(B_0)}$ times the sup norm change in coefficients in a unit neighborhood. Initially the slack is at least $2^{-O(B_0)}$.

Choose the linear map in a coefficient box of radius $2^{-C_1B_0}$, also requiring the first coordinate to separate all grid points. The genericity conditions of Note 293 exclude only $2^{O(h\log h)}$ zero sets of nonzero bounded-degree polynomials. In each coefficient interval use a dyadic grid with more points than the sum of the degrees. The product polynomial cannot vanish on this Cartesian grid, by the univariate root bound in successive variables. This uses one common denominator of $O(B_0)$ bits. Choose $\rho=2^{-\lceil C_2 B_0\rceil}$ small enough to retain strict slack of at least $2^{-O(B_0)}$ in (5) and to move each sample less than half the tolerance of [Note 284, Lemma 3](284_coordinate_cost_of_the_planar_lower_bound.md#separation) for preserving empty hull intersections. The linear images also have pairwise separation at least $2^{-O(B_0)}$.

Now vary the two homogeneous quadratic forms in a box of radius $2^{-C_3 B_0}$, retaining both requirements and avoiding every collinear image triple. Each triple determinant is a nonzero polynomial in these coefficients. If it vanishes for the linear image, adding $\rho S^2$ to the second coordinate alone would make it nonzero by the Vandermonde determinant for the three distinct first coordinates. This tests nonidentity only. Use the same finite-grid argument. The marking proof uses just (5), the concurrence property, quadratic expansion, and linearity of the differential in its direction, so still applies. Common scaling gives the stated integers.

**Two parameters.** For arbitrary convex queries and $b\ge C\log R$, the worst weak-net size for integer samples in $[-2^b,2^b]^2$ is at least $cR\min(b,G_4(R))$. In the common-layer model of [Note 284, Theorem 2](284_coordinate_cost_of_the_planar_lower_bound.md#main) the worst order is therefore $\Theta_d(Rb)$ throughout $C\log R\le b\le G_4(R)$ for fixed $d\ge2$. The latter upper bound uses the common integer layers increasing by one at each step and bounded-degree rational parametrizations, which may differ between progressions. The general convex upper bound in terms of bits remains $O(Rb^2)$.

Indeed take the largest $h$ with $R_h\le R$ and $q_h\le c_0 b$ for small fixed $c_0$, using $M=M_0(h)$. Then $q_h=\Theta(\min(b,G_4(R)))$. Place $\lfloor R/R_h\rfloor$ translates in disjoint boxes, reusing the same layer indices. The queries remain heavy and transversal numbers add. For general position between boxes add translates one at a time, avoiding the $O((Rq_h)^3)$ lines in the translation plane excluded by mixed triples. A square integer grid with more points per side than excluded lines suffices in each separate window. This uses $O(q_h+\log R)$ bits, within the budget for $C$ large and $c_0$ small. $\square$
