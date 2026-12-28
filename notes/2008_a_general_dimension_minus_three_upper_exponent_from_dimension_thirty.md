# 2008　一般凸集弱网从第三十维起可在指数中减去三或更多

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [原来的参数预算](2006_one_more_unit_off_the_upper_exponent_for_every_twenty_five_dimensions.md#budget) · [重新分配锚点](2007_using_different_columns_at_the_same_anchors_for_two_interpolations.md#main) · [有限核验](../experiments/handbook_20261223/reassigned_anchor_columns.py) · [English proof](#english)

<a id="main"></a>

## 1　上界与各项参数

$R=1/\varepsilon$，$f_d(R)$ 是 $\mathbb R^d$ 中对任意有限支撑概率，刺中质量至少 $1/R$ 的一切凸集所需的最坏点数。网点可以任取。

**定理。** 固定整数 $k\ge3$ 和 $d\ge17k-21$。任意 $\alpha>0$ 都有
$$
                         f_d(R)\le C_{d,\alpha}R^{d-k+\alpha}
                                                 \qquad(R\ge2).
$$
特别地，从 $d=30$ 起，
$$
                 \boxed{\quad f_d(R)\le
                   C_{d,\alpha} R^{d-\lfloor(d+21)/17\rfloor+\alpha} .\quad}
$$
第 $30,47,64,81,98$ 维依次可减去 $3,4,5,6,7$，均允许加任意小正常数。上界的维数系数由 [2006](2006_one_more_unit_off_the_upper_exponent_for_every_twenty_five_dimensions.md#main) 的 $24/25$ 降至 $16/17$。与 [1274](1274_dual_widths_for_rounded_hyperplanes_double_the_leading_lower_exponent.md#main) 的一般下界仍有主幂差距。

**证明。** 取 $t=d-k,\ m=t+1,\ c=2(k-2)$。足够的齐次维数是
$$
                     m\ge4(2c+3)=16k-20 .
$$
以下核对各阶段分别使用这个条件的地方。

* **两行和曲率。** [1978](1978_one_common_unknown_scale_at_each_label_in_the_remaining_rows.md#main) 的局部二分只要求费用指数超过 $\max(d/2,t,2k-3,k+\lfloor(t+2)/2\rfloor)=t$。对原来相邻的未读行先用 [2005 第 1 节](2005_the_unread_ratio_separates_a_gap_or_adds_independent_rows.md#main)，保留已有读数或插入的选择。余下用 [2003](2003_a_general_dimension_minus_three_upper_exponent_from_dimension_sixty_one.md#derivatives) 的物理偏导，仅有 $c$ 个实参数。用 [2001 第 2 节](2001_one_derivative_constraint_with_an_unknown_common_slope_offset.md#proof) 选择微分基，再按 [1996](1996_a_dimension_bound_for_products_from_the_curvature.md#main)、[2004](2004_additive_relations_between_products_of_projected_rows.md#main) 及 [2005 第 3 节](2005_the_unread_ratio_separates_a_gap_or_adds_independent_rows.md#count) 得到超过门槛的方向数 $s$。始终有 $3s\le2m+1$，有错位时还有 $s\le\lceil m/2\rceil$。
* **给定第一行锚值。** 按 [2007 第 2 节](2007_using_different_columns_at_the_same_anchors_for_two_interpolations.md#surplus) 取 $D=2c+3$，使用 $q=s$ 个锚点。对曲率估计使用 [1997 第 3 节](1997_placing_anchors_when_curvature_and_coordinate_orders_disagree.md#choice) 的第一种放法，$J=0$ 时不需锚点。给出 $q$ 个第一行数值后，[2001](2001_one_derivative_constraint_with_an_unknown_common_slope_offset.md#proof) 的估计仍用同一变化体。能直接读出一行，或得到斜率和截距的有限公式及第二行锚值的近似。按 [2002 第 2 节](2002_a_projected_representative_supplies_the_origin_for_the_slopes.md#origin) 在工作组中另用一个辅助组的投影代表作斜率原点。
* **第二次插值和编码。** 现在重新选取 [2007 式 (1)](2007_using_different_columns_at_the_same_anchors_for_two_interpolations.md#main) 的 $q_0$ 个投影行及对应的已付锚点。这给出 $m-2q+q_0\ge2c+3$ 和所需的第二行误差界。按 [1999](1999_removing_code_coordinates_paid_for_by_anchor_values.md#basis) 在原投影上取代表，在 $m'=m-q_0$ 维余空间上作仿射基。选 $b_*=c+q-q_0+1$，则 $m'\ge2b_*+1$。由 [2002 第 3 节](2002_a_projected_representative_supplies_the_origin_for_the_slopes.md#main) 的主元论证，用 $m'-b_*$ 维编码及 $c+q$ 个实参数。二者之和恰为 $m-1$，[1989](1989_sample_representatives_for_codes_moving_with_common_parameters.md#main) 的附加费用指数也只须超过 $t$。没有再次使用旧的 $m\ge9D-4$ 或 $m\ge6D-2$ 条件。
* **标记与递归。** 至多 $k$ 个未读行之间只需在原来相邻的未读行对处插入一行。[2006 第 3 节](2006_one_more_unit_off_the_upper_exponent_for_every_twenty_five_dimensions.md#marks) 的标记数至多 $k+\lfloor(d+1)/2\rfloor\le d-k$，这里 $d\ge4k+1$。重新分配插值列只有固定多种下标选择。按 [2000 第 4 节](2000_subtracting_a_fixed_fraction_of_the_dimension_in_a_general_weak_net_upper_exponent.md#cost) 先定各个估计常数和所需组数，再定全维深度和各级分辨率。对 $p=t+\alpha$，子比值至多 $R/2$，$p$ 次幂和至多 $R^p/2$。局部 $O(R^t\log(2R))$ 可吸收在归纳中。最后从一般位置回到任意有限支撑概率，同该篇。$\square$

---

<a id="english"></a>

## Subtracting three or more in the general weak-net exponent from dimension thirty

For $R=1/\varepsilon$, write $f_d(R)$ for the worst minimum number of points anywhere in $\mathbb R^d$ meeting all convex sets of mass at least $1/R$ under any finitely supported probability.

**Theorem.** For fixed integers $k\ge3$ and $d\ge17k-21$, and every $\alpha>0$,
$$
                       f_d(R)\le C_{d,\alpha}R^{d-k+\alpha}
                                             \qquad(R\ge2).
$$
Thus $k=\lfloor(d+21)/17\rfloor$ is admissible from $d=30$ on. The coefficient of the dimension in the upper exponent improves from $24/25$ to $16/17$. A power gap to Note 1274 remains.

**Proof.** Put $t=d-k,m=t+1,c=2(k-2)$. The assumed dimension gives $m\ge4(2c+3)=16k-20$. We check its use at each step.

The local dichotomy of Note 1978 needs a cost exponent above $\max(d/2,t,2k-3,k+\lfloor(t+2)/2\rfloor)=t$. For any originally adjacent unread pair first use the gap lemma of Note 2005, retaining a reading or insertion when available. Otherwise the physical derivative of Note 2003 uses $c$ parameters. Select differential bases by Note 2001, Section 2. Notes 1996, 2004 and 2005 give $3s\le2m+1$ for the number above the curvature threshold and $s\le\lceil m/2\rceil$ when there are mismatches.

Take $D=2c+3$ in Note 2007. Use $q=s$ anchors under the first placement of Note 1997, with none needed at zero curvature. Given $q$ first-row anchor values, the estimates in Note 2001 apply on the same variation body. Either a row is read directly or one has the finite formulas for slope, intercept and second anchor values. In the latter case use a projected representative from an auxiliary group as slope origin by Note 2002.

Reassign the $q_0$ projected rows and the corresponding already paid anchors as in (1) of Note 2007. This gives $m-2q+q_0\ge2c+3$ and the required second-component error bound. Use Note 1999 with representatives in the original projection and an affine basis on the $m'=m-q_0$ dimensional residual space. For $b_*=c+q-q_0+1$ we have $m'\ge2b_*+1$. By the pivot argument in Note 2002 the code dimension $m'-b_*$ plus the $c+q$ parameters is exactly $m-1$. The exponent in Note 1989 need only exceed $t$. The older sufficient conditions $m\ge9D-4$ and $m\ge6D-2$ are unused.

Among at most $k$ remaining unread rows only originally adjacent pairs require insertions. By Note 2006 the mark count is at most $k+\lfloor(d+1)/2\rfloor\le d-k$ since $d\ge4k+1$. Reassigning the interpolation columns adds only finitely many index choices. Follow Note 2000, Section 4, fixing the comparison constants and group counts before tree depth and successive resolutions. For $p=t+\alpha$ each subratio is at most $R/2$ and their $p$-th powers sum to at most $R^p/2$. The local $O(R^t\log(2R))$ cost is absorbed by induction. Removal of general position and passage to finite weights are unchanged. $\square$
