# 1498　平面每点可选不同的隐式曲线，弱网上界的主幂严格小于 $3/2$

2026-12-25 UTC · 手册第 2 问 · [原输入上的提取](1462_full_scale_extraction_of_ordered_rows_from_the_original_planar_input.md#english) · [奇点处读取](1496_reading_a_plane_curve_from_a_nearby_line_even_at_a_singular_point.md#main) · [逐中心实参数](1497_implicit_algebraic_readings_on_rows_and_pencils_of_a_critical_table.md#main) · [English proof](#english)

<a id="main"></a>
## 1　原输入上的定理

设 $R=1/\varepsilon$，固定正整数 $d$ 及 $0<\delta<1/2$，另取任意固定 $0<\beta<1$。给定一个实数表 $z=(z_1,\ldots,z_q)$。称一个平面点可用这个表描述，若它属于某条次数至多 $d$ 的非零实多项式的零集，且多项式的每个系数都能写成
$$
                 \sum_{i=1}^q a_i z_i,\qquad
                 a_i\in\mathbb Z,\quad |a_i|\le \exp(R^{1/2-\delta}).
$$
每个点可以选自己的多项式、分支和根。点沿曲线的位置可以完全自由。

**定理 1。** 有常数 $c=c(d,\delta,\beta)>0$，对任意有限支撑平面概率，可先不考虑总质量至多 $R^{-\delta}$ 的点。假设余下支撑的每个大小位于 $[R^{3/2-\beta},R^{3/2+\beta}]$ 的子集 $S$ 中，至少 $|S|R^{-c}$ 个点可用同一个长度至多 $R^c$ 的表描述。表可随 $S$ 改变。则**原概率**对所有凸集有大小至多
$$
                           O_{d,\delta,\beta}(R^{3/2-c})
$$
的弱网。网点可以在支撑以外。

例如，对任意固定 $\delta>0$，每点在自己的一条有理直线或定次有理系数曲线上，系数的分子分母位长至多 $R^{1/2-\delta}$，就有固定幂次改进。允许在检验每个子集时单独作一次共同射影换图。换图系数可以是任意实数。在只有一个方向且横坐标有短表示的情形，[早先的上界](431_weak_nets_with_one_free_coordinate_at_the_five_quarters_exponent.md) 给出更具体的 $5/4+o(1)$ 指数。

## 2　推导和限制

假设不存在统一的 $c$，沿 $c\downarrow0$ 有需要 $R^{3/2-o(1)}$ 个点的反例。由 [原规模提取](1462_full_scale_extraction_of_ordered_rows_from_the_original_planar_input.md#english)、[五段选择](953_a_light_child_at_every_prescribed_rank_in_a_true_row.md)、[双向分散](954_simultaneous_power_spread_in_rows_and_pencils.md#main) 与 [两段尺度](1311_the_global_height_window_in_the_planar_weak_net_obstruction.md) 得到 [早晚表](1347_projective_projections_and_additive_energy_in_near_incidence_tables.md#english)，其中 $m=R^{1/2+o(1)}$，早期点是 $R^{3/2+o(1)}$ 个不同原始点的可逆仿射像。因 $\beta$ 固定，取这些原始点为 $S$ 时必在检验窗口内。

可描述的点给出 $m^{4-o(1)}$ 次早期关联。在每个这样的点处只删有限个方向区间，用 [曲线限制与一阶导数](1496_reading_a_plane_curve_from_a_nearby_line_even_at_a_singular_point.md#main) 让每条剩下的关联行读出该点横坐标。每条行只需共同表、换图参数和自己的直线系数。读数满足 [定理 1](1497_implicit_algebraic_readings_on_rows_and_pencils_of_a_critical_table.md#main)，其中取 $\gamma=\delta$，从而只能有幂次小比例的关联，矛盾。

结论中的 $c$ 是存在性的。任意实点集未必满足给定次数和系数条件。[平面一般上界](1472_a_fourth_iterated_logarithm_in_the_planar_weak_net_bound.md#main) 与 [下界](1237_a_planar_weak_net_lower_bound_by_choosing_free_positions_on_each_line.md#main) 之间的主幂差距仍在。

<a id="english"></a>

# A planar weak-net power saving with a different implicit curve at each site

**Abstract.** Suppose each site lies on its own plane curve of bounded degree, with rational coefficients of bit length at most $R^{1/2-\delta}$, where $R$ is the reciprocal mass threshold. Its position on this curve is arbitrary. We obtain a weak-net bound with exponent strictly smaller than $3/2$. The criterion allows real coefficient lists chosen separately on each large subset and only needs to cover a small fraction there. We use recovery of an abscissa from a nearby line at singular as well as regular points.

## 1. Statement

Fix a positive integer $d$ and constants $0<\delta<1/2$ and $0<\beta<1$. A point is described by a real list $z=(z_1,\ldots,z_q)$ if it is a zero of some nonzero polynomial in $X,Y$ of total degree at most $d$ with all coefficients in
$$
       \left\{\sum_{j=1}^q a_j z_j:
                a_j\in\mathbb Z,\quad |a_j|\le\exp(R^{1/2-\delta})\right\}.
                                                                    \tag{1}
$$
The polynomial can be different at every point. No regularity or bound on the position of the point on its curve is required.

**Theorem 1.** There is a constant $c=c(d,\delta,\beta)>0$ with the following property. Take $R\ge2$ and a finitely supported probability in the plane. Allow an exceptional set of sites of total probability at most $R^{-\delta}$. Suppose that for every subset $S$ of the remaining support with
$$
                         R^{3/2-\beta}\le |S|\le R^{3/2+\beta},
$$
at least $|S| R^{-c}$ sites are described by a common list of length at most $R^c$. This list can be chosen separately for each $S$. Then all convex sets of probability at least $1/R$ for the original measure can be hit by
$$
                           O_{d,\delta,\beta}(R^{3/2-c})
$$
points in the plane. One can also choose an arbitrary common projective chart separately for each $S$, testing only the points finite in that chart, with the required number still measured against $|S|$.

In particular one may take a separate rational line or bounded-degree curve through each site, using coefficients of numerator and denominator bit lengths at most $R^{1/2-\delta}$. Clear the bounded number of denominators and use $\delta/2$ in the theorem to absorb constants. Even a family using every direction and singular curves is allowed. In the special case of one short coordinate the estimate of Note 431 gives the stronger exponent $5/4+o(1)$ under its own shortness assumptions.

## 2. A restriction on either side of a nearly incident table

Use the two tables of Note 1347, Section 1, with $m\to\infty$, and its parameters $B,\omega,g,\tau,H_-$. Write $\eta=H_-B^{-\log^2(2m)}$. For either choice of sites or rows as the objects to be described, take the corresponding planar points $(x_v,y_v)$ or $(s_i,b_i)$.

**Lemma 2.** Fix $0<\gamma<1$. Suppose we have a common list of $m^{o(1)}$ real numbers. Even allowing each object to move by at most $\eta B^{-3}$ in maximum norm, at most $m^{3-\sigma}$ objects can lie on nonzero curves of degree at most $d$ with coefficients as in (1) using $\exp(m^{1-\gamma})$ in place of the indicated bound. Here $\sigma>0$ on each sequence, uniformly over choices with the given list size bound. This remains true after a common projectivity on the moved objects, counting only those with finite image.

**Proof.** Absorb the projectivity first. Pull back each homogenized equation by the common invertible matrix and dehomogenize. The result is nonzero, since substitution by an invertible linear map is invertible on homogeneous polynomials and dehomogenization at a fixed degree is injective. The new coefficients are linear combinations of products of the old list entries and bounded-degree monomials in the matrix. There are still $m^{o(1)}$ entries, and the integer bounds increase by at most a constant factor depending on $d$.

If $m^{3-o(1)}$ sites could be so described along a subsequence, fix one equation and zero near each such site. For each site use Section 4 of Note 1496 with $\Delta=\eta B^{-3}$. At most $g d(d+1)/2$ flags there are dropped, negligible relative to its degree. For all others the abscissa is within
$$
           \eta B^{-3}+128 d^3(\tau+2\eta B^{-3})/\omega\le\eta
$$
of a real root of $P(X,s_iX+b_i)$ or its first derivative. Both are nonzero polynomials. Here $1/\omega\le B$, and $\tau/\eta$ is smaller than every fixed negative power of $B$. Give each row the common list together with $s_i,b_i$. The selected equation has bounded total degree in this list and the unknown. Its integer coefficient one-norm is at most $m^{o(1)}O_d(1)\exp(m^{1-\gamma})\le\exp(m^{1-\gamma/2})$. Thus $m^{4-o(1)}$ flags are explained, contrary to Theorem 1 of Note 1497.

For the other orientation use sites $(s_i,b_i)$ on approximate lines with slopes $-x_v$ and intercepts $y_v$. All slope magnitudes are still at most one and the window bound follows from separation in the original rows. The predictions now concern the slopes at the original sites. The same contradiction applies. $\square$

## 3. Transfer to the original support

If no $c$ works, choose counterexamples along $c\downarrow0$ requiring at least $R^{3/2-o(1)}$ points, with $R\to\infty$. This choice is possible by the uniform bound on bounded ranges of $R$. Use the full-scale extraction of Note 1462, Theorem 1, with the exceptional sites unavailable. It gives ordered rows of length $m=R^{1/2+o(1)}$ on $R^{3/2+o(1)}$ distinct available original sites, with the history and separation hypotheses of Note 951.

We recall the passage to the precise input of Lemma 2. Take the five ordered parts of Note 953, Theorem 2. Use the simultaneous spread of Note 954, Corollary 2, and the two gaps of Note 1311, Section 2. Use the early part for the first table and the middle part for later uses, keeping just designated appearances of the final early sites. Each such site still occurs $m^{1-o(1)}$ times in the middle part by the common-site selection. The early degrees are $m^{1+o(1)}$. The window on each middle row contains at most $m^{o(1)}$ designated positions by the small rank exponent in Note 953. The history bound is inherited upon restricting appearances. With the common affine normalizations the first gap gives $\tau\le H_-B^{-\log^3(2m)}$. The second gives $H_+\le B^{-\log^3(2m)}$ because the minimum height in the final part is polynomially bounded by a separated chord there. Both gaps allow every fixed logarithmic power. The normalized sites are obtained by a common invertible affine map. The parameter $A$ in Note 1462 may be taken to be any sufficiently large fixed constant.

Take $S$ to be the original sites corresponding to the early table. Their number is $m^{3+o(1)}=R^{3/2+o(1)}$ and hence lies in the test window because $\beta$ is fixed independently of $c$. The chosen list describes at least $|S|R^{-c}=m^{3-o(1)}$ such sites using at most $R^c=m^{o(1)}$ parameters. The coefficient bound in (1) is at most $\exp(m^{1-\delta})$ eventually. Any test chart composed with the inverse of the normalization is a single projectivity. This contradicts Lemma 2 with $\gamma=\delta$ and no movement. $\square$

The saving obtained here is existential. Arbitrary planar supports are not known to pass this test. In particular the bound does not by itself lower the exponent for unrestricted convex weak nets.
