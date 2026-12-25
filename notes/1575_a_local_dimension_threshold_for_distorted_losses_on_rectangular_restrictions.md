# 1575　局部读数的维数门槛，任意子表、逐项失真与随尺度增长的误差

2026-12-25 UTC · 手册第 2 问 · [原先的整表结论](1279_finite_rank_witnesses_and_the_minimum_dimension_even_for_approximate_grid_losses.md#main) · [不同带宽的图样](1574_patterns_at_varying_band_widths_and_the_mass_of_a_thickened_subtable.md#main) · [English proof](#english)

<a id="main"></a>
## 1　只检查离取整值有限倍误差尺度的读数

取整超平面表中任意保留行集与列集，令 $E$ 为剩余的真关联数。写
$$
       e=y-b-\lfloor a\cdot x/M\rfloor,\qquad H\ge1,\qquad R=M/H.
$$
也可以将 $e$ 换成未取整误差 $y-b-a\cdot x/M$，$E$ 仍按原来的取整值统计。

**定理。** 给定 $s\ge1,\ \beta>0,\ 0<c\le C,\ A\ge0$。存在 $K,\sigma,\gamma>0$。只要 $R$ 充分大且 $E\ge M^{2s+1}R^{-\sigma}$，任何秩小于 $\binom{s+3}2$ 的矩阵 $P$ 都至少在 $\gamma H E$ 个满足 $|e|\le K H$ 的位置违反
$$
                      c|e|^\beta-AH^\beta\le P\le C|e|^\beta+AH^\beta .
$$

如果读数由一个公共高度减去行仿射函数得到，就要求空间维数至少为 $\binom{s+3}2-2$。例如两维斜率对应八维门槛。当 $\beta=2$ 时未取整的误差平方可以在这个维数精确表示。这里不要求远处还有精度，也无须在不同子表上使用同一个提升。

## 2　原理

[有限秩见证](1278_a_sharp_rank_bound_for_arbitrarily_distorted_powers_of_absolute_inner_products.md)同时指定了若干接近零与远离零的读数。把这份固定表放大一个常数倍，就能吸收加性误差。再按 $H$ 缩放，用[宽带结论](1574_patterns_at_varying_band_widths_and_the_mass_of_a_thickened_subtable.md#main)放进保留子表，避开所有少量错误。有限见证中的每一项都落在被检查的范围内。

这个维数结论比整表上的误差读数限制更强。它对只给出正负号、没有上下数值控制的表示没有同样的效力。符号情形见[子表上的符号秩](1573_sign_rank_stabilizes_on_every_subtable_with_many_incidences.md#main)。

<a id="english"></a>
# A local dimension threshold for distorted losses

**Abstract.** On an arbitrary rectangular restriction of a rounded hyperplane table, suppose a matrix must read a positive power of the absolute residual up to fixed multiplicative distortion and additive error of order $H^\beta$. It suffices to check a fixed multiple of the error scale around each hyperplane. If the restriction retains sufficiently many incidences, every matrix of rank below the quadratic threshold fails on at least a constant times $H$ times the retained incidence count.

## 1. The local requirement

Fix $s\ge1$. The rows have $a\in[M]_0^s,b\in[M]_0$, and the columns have $x\in[M]_0^s,y\in[(s+1)M]_0$. Keep arbitrary subsets of rows and columns. Count by $E$ the remaining pairs satisfying $y=b+\lfloor a\cdot x/M\rfloor$. Set $R=M/H$, $H\ge1$. Use either of the residuals
$$
                e=y-b-\lfloor a\cdot x/M\rfloor,\qquad
                e=y-b-a\cdot x/M .
$$

**Theorem 1.** Fix $\beta>0$, $0<c\le C$ and $A\ge0$. There are $K,\sigma,\gamma>0$ such that for sufficiently large $R$ and $E\ge M^{2s+1}R^{-\sigma}$, every matrix $P$ on the restriction with
$$
                             \operatorname{rank}P<\binom{s+3}2
$$
violates
$$
                 c|e|^\beta-AH^\beta\le P\le C|e|^\beta+AH^\beta     \tag{1}
$$
at no fewer than $\gamma H E$ entries with $|e|\le KH$. There is no requirement at more distant entries.

## 2. Finite witnesses and scaling

We use the finite rank statement of [Note 1278, Section 4](1278_a_sharp_rank_bound_for_arbitrarily_distorted_powers_of_absolute_inner_products.md) in the affine charts of [Note 1279](1279_finite_rank_witnesses_and_the_minimum_dimension_even_for_approximate_grid_losses.md#english). In the needed form there are finite real lists $\alpha_i,b_i',u_j,v_j$ and $\delta>0$ such that, with
$$
                         F_{ij}=v_j-b_i'-\alpha_i\cdot u_j,
$$
every real matrix between $c|F|^\beta-\delta$ and $C|F|^\beta+\delta$ entrywise has rank at least $\binom{s+3}2$. Indeed use dimension $s+2$ and row and column charts with vectors $(-\alpha_i,1,-b_i')$ and $(u_j,v_j,1)$. The positive chart multipliers in $(1,2)$ in that argument can be removed by diagonal rescaling and shrinking the additive tolerance. Their products raised to $\beta$ are uniformly bounded. The cited finite argument allows the multiplicative factors to vary independently from entry to entry.

Take a sufficiently large fixed $J\ge1$ such that $A/J^\beta<\delta/2$ and
$$
             \left||z|^\beta-|F_{ij}|^\beta\right|
                  <{\delta\over 2C}
                   \quad\text{if}\quad |z+F_{ij}|\le2/J .           \tag{2}
$$
Finiteness and continuity suffice, including at zero. Use [Note 1574, Theorem 1](1574_patterns_at_varying_band_widths_and_the_mass_of_a_thickened_subtable.md#english) with target $J F_{ij}$ and tolerance one. These are admissible targets, taking row data $(-J\alpha_i,-J b_i')$ and column data $(u_j,Jv_j)$. It gives $\sigma,\gamma>0$. Choose $K>J\max|F_{ij}|+2$.

If fewer than $\gamma H E$ failures occur in the specified band, forbid those pairs. The selected submatrix has
$$
        \left|{b-y+a\cdot x/M\over H}-J F_{ij}\right|<1.
$$
Rounding changes a residual by less than one, hence $|e/(JH)+F_{ij}|<2/J$ and every selected pair lies in the band. Apply (1), divide the submatrix by $(JH)^\beta$ and use (2). The resulting matrix is admissible for the finite witness. Its rank is at least $\binom{s+3}2$, a contradiction. $\square$

## 3. Ambient dimension

For arbitrary assigned points $\Phi(x,y)\in\mathbb R^d$, a common height $g(x,y)$ and row-dependent affine functions $L_{a,b}$, the matrix $g(x,y)-L_{a,b}(\Phi(x,y))$ has rank at most $d+2$. Thus the dimension needed below the error count of Theorem 1 is at least $\binom{s+3}2-2$. This bound is attained for unrounded squared residuals by [the quadratic construction in Note 1276](1276_a_common_squared_loss_and_a_finite_fourier_proof_for_the_rounded_rows.md#english). The same squared residual gives fixed two-sided factors and bounded additive error for rounded data, since the two residuals differ by at most one.

With $H=1$ a fixed number of levels suffices even on the retained subtable. With $H$ growing, the number of checked levels grows in proportion. The theorem concerns simultaneous numerical readings. It gives no corresponding quadratic rank bound for signs alone and no upper bound on piercing numbers of arbitrary images.
