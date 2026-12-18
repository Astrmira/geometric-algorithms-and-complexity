# 599　把一般平面弱网的大反例送到正则方程组的精确解

2026-12-18 · [English proof](#english) · [固定常数个点](598_a_constant_number_of_point_pins_for_both_moving_coordinates.md#main) · [此前只动高度的谱条件](580_a_common_bounded_dimensional_spectral_obstruction_for_arbitrary_planar_inputs.md#main)

<a id="main"></a>

## 1　精确解上仍须读出大量晚期误差

令 $f_2(R)$ 是平面一般凸集弱 $1/R$ 网的最坏最小大小。固定 $0<a<1/2,\ \beta_0>0$。若沿一列 $R\to\infty$ 有 $f_2(R)>R^{1+a+\beta_0}$，则有如下结论。非等权情形可先按 [580](580_a_common_bounded_dimensional_spectral_obstruction_for_arbitrary_planar_inputs.md#main) 略减 $\beta_0$ 后化成等权。

**定理 1。** 存在固定常数 $c>0,K,C$，沿一列规模能取 $R^c\le r\le R^{1+o(1)}$。写 $B=r^{a+c}$。有一组实数变量
$$
       z=((x_u,y_u)_{u\in U},(s_i,b_i)_{i\in V}),\qquad
       n=2|U|+2|V|\le r^{O(1)}
$$
和恰好 $n$ 个方程。除了至多 $2K$ 个把标号坐标固定为给定实数的方程，全部方程都形如
$$
                         y_u-s_i x_u-b_i=0.                        \tag{1}
$$
有一个**精确实解** $z_*$ 和实数 $Q\ge\max(8,r^c),\ 0<\theta\le1$，满足以下性质，矩阵用无穷范数诱导的算子范数。

* 该解的雅可比矩阵可逆，逆的范数至多
  $P=Q^{C(1+\log\log(4r))^2}$，且 $\|z_*\|_\infty\le P$。
* 存在一列正闭区间，相邻区间至少隔两倍。每个区间上有 $U$ 内标号互不相交的有序三元组，全部区间的三元组总数至少 $|U|B$。每个三元组 $u,v,t$ 的横坐标递增，两相邻横距至少 $1/Q$，两段割线斜率绝对值至多二。中间高度减去两端高度线性内插值的**绝对值**在所属区间内。区间下端至少为 $\theta$。
* 同一组区间和同一批三元组，对 $z_*$ 的整个无穷范数 $\theta Q^{-B}$ 邻域也满足上一项。方程 (1) 只要求在 $z_*$ 本身成立。

$\theta$ 允许很小，扰动半径相对于第一批目标误差计量。方程的系数与雅可比逆的上界都无需包含 $1/\theta$。

<a id="square"></a>

## 2　先取独立方程，再把近似关联改成精确关联

对于任意满足 [598 式 (1)](598_a_constant_number_of_point_pins_for_both_moving_coordinates.md#main) 的数值表 $z_0$，把至多 $2K$ 个给定坐标作为额外方程，右端先取真实值。联合雅可比有列满秩。在其全部 $n$ 行子式中取绝对行列式最大的一个，记方阵为 $A$，原方程相应的方子系统为 $F$。其他每行都是选中行的线性组合，系数绝对值至多一。由 598 式 (1) 得
$$
                         \|A^{-1}\|_\infty\le 2n\Lambda=:L_0 .       \tag{2}
$$
设原关联残差至多 $\tau$。若 $8 L_0^2\tau<1$，则在 $z_0$ 的 $2L_0\tau$ 邻域中有 $F$ 的唯一零点 $z_*$，且
$$
                \|(DF(z_*))^{-1}\|_\infty\le2L_0 .                 \tag{3}
$$
确实，增量 $v$ 的二次余项 $q(v)$ 每行至多一个乘积，半径 $D_0=2L_0\tau$ 球中范数至多 $D_0^2$，Lipschitz 常数至多 $2D_0$。故 $v\mapsto-A^{-1}(F(z_0)+q(v))$ 将此球映入自身且为压缩，(3) 由导数变化量至多 $2D_0$ 得到。

方子系统只选自早期。**未选中的早期关联**在解上的残差可以非零。所有固定坐标来自原表。

<a id="extract"></a>

## 3　保住足够多的后期行

取 [580 §2](580_a_common_bounded_dimensional_spectral_obstruction_for_arbitrary_planar_inputs.md#setup) 中的新表，原始提取使用 $a_0>a$，余量和 $\sigma>0$ 如该节。把新表记为 $N_1,J_1,m_1,D_1,T_1$，横坐标在 $[0,1]$，共用宽度为 $w$。这里先令
$$
                              Q=8/w .
$$
需要下列三件事。

1. 新表满足 [596 式 (1)–(2)](596_slope_spread_from_a_horizontal_quantile_and_a_growing_component.md#main)，固定指数 $p_1>1,G_1>p_1$。每行任意 $\rho m_1$ 项横跨至少 $w$，其中 $\rho\le r^{-c}$。$N_1,J_1$ 至多为 $r$ 的固定次幂。
2. $D_1/(T_1\log^7(2R))\gg B$。每段固定正比例的行，较后的半段与段前的高度参数之比至少 $Q^{10B}$。这是 [579 引理 3](579_spectral_multiplicity_at_a_horizontal_quantile_and_growth_at_the_same_scale.md#growth) 用未剪原行计费的结论，具体用 580 式 (4) 的严格幂次余量。把 $c$ 略减即容纳任一固定常数。
3. 新表还满足 [373 式 (1)](373_multiple_matchings_at_separated_scales_of_affine_error.md#main)，参数为 $T_1$，即使使用历史时只计新表的行也成立。

保留最后 $\lceil\xi J_1\rceil$ 行，$\xi>0$ 固定且充分小。在此前的前缀上按 580 §3 再做一次单侧密度选择，得到标号占比 $1-O(\xi)$、行占比 $1-O(\xi)$、行长至少 $m_1/2$ 的等长表，它自身有 596 式 (1) 的密度界，指数固定。对**整张新表**用 596 定理 1。以斜率最小值和跨度 $S$ 作同一剪切和纵向缩放
$$
               y\mapsto (y-x\min_i s_i-b_0)/S ,
$$
使斜率在 $[0,1]$，$b_0$ 使一个标号高度为零。沿关联图的简单路，归一化后纵坐标和截距为 $O(N_1)$。这是因为每行有邻行，所以每段割线斜率绝对值至多 $5/4$。自此所有 $H_i$ 也都除以 $S$。由 [378 式 (3)](378_many_long_rows_with_separated_directions_on_arbitrary_inputs.md#main)，每个 $H_i\le1$。历史界对这个变换不变。

在已选前缀上按 [597 引理 2](597_two_sided_density_and_stable_propagation_on_affine_rows_and_pencils.md#choose) 取 $\zeta=\xi$，确定两侧指数和 [598](598_a_constant_number_of_point_pins_for_both_moving_coordinates.md#main) 的 $\delta$ 后才删去 596 的坏行束。由于前缀的平均度数与原来相差至多固定倍数，在 596 中取充分小的固定门槛即可。删去的关联只有 $o(J_1m_1)$ 条。再次限制两侧后，所得 $U,V$ 满足 598 的假设，且
$$
        |U|\ge(1-O(\xi))N_1,\qquad
        \omega=\min(w,h/S)\ge Q^{-C_1(1+\log\log(4r))}.            \tag{4}
$$
这里 596 式 (3) 中的 $1/N_1$ 可由 $\log Q$ 吸收，因为按横序每 $\lceil\rho m_1\rceil$ 项取一组，至少 $1/(4\rho)$ 组的跨度之和至多一，故 $w\le4\rho$，有 $Q\ge r^c$。

由新表的标号密度界，在 $U$ 中不足 $m_1/2$ 项的行占比至多 $2^{G_1}O(\xi)^{p_1}<\xi/4$。故最后 $\xi J_1/2$ 行中仍有固定正比例可用。其高度都至少为 $Q^{10B}\tau$，其中 $\tau$ 是原前缀最大的归一化 $H_i$。用 §2 得到 $z_*$。这个步骤的前提成立，因为 $H_i\le1$ 给出 $\tau\le Q^{-10B}$，且由 (2)、(4) 和 598 式 (1)，调大 $C$ 可使 $2L_0\le P\le Q^B$，并覆盖所有坐标大小。

<a id="triples"></a>

## 4　让三元组在改动横坐标后仍有效

在新表上用 373 的匹配选择，取上述末段在 $U$ 中至少半行的行，最低门槛 $H_*=Q^{10B}\tau$。在该篇第 3 节中，将 $V_i$ 内的三处改为横序最前八分之一、中间四分之一、最后八分之一。仍有 $\Omega(|V_i|^3)$ 个合格三元组，因为每对端点只有 $o(|V_i|)$ 个禁用的中间项。相邻两处之间有 $\Omega(m_1/\log^2(2R))$ 项，多于 $\rho m_1$，横距至少 $w$。同一块内最大匹配的计数只改变常数。得总匹配数 $\Omega(N_1D_1/(T_1\log^7(2R)))\ge |U|B$。对于真实表，[373 式 (4)](373_multiple_matchings_at_separated_scales_of_affine_error.md#triples) 给出
$$
                h_b/16 < e_{uvt}\le H_b^+/50,\qquad h_b\ge H_* ,
$$
其中 $e_{uvt}$ 是绝对内插误差。取 $\theta=H_*/32$，用该篇式 (5) 的区间 $[h_b/32,H_b^+/40]$ 和同样的奇偶选择，相邻仍至少隔两倍。

从 $z_0$ 到 $z_*$ 再到定理中的邻域，坐标总改动不超过 $P\tau+\theta Q^{-B}\le2\theta Q^{-B}$。故横距仍至少 $w/2$，两段斜率仍至多二。真实端点弦的斜率绝对值至多 $5/4$，若点坐标各改动至多 $d$，则三点到这条原直线的有符号竖直偏差各改动至多 $9d/4$。两端原来的偏差为零，故用新的非负内插权重估计，内插误差变化至多 $9d/2$。这样整个邻域仍在所选区间内。$\square$

**下一道问题。** 这里可以只研究所有正则方子系统的解上三点误差的分布，但需保留它们来自稠密早期关联且晚期三元组可反复配成匹配的事实。常数个自由输入、二次方程和条件数本身不提供低次数有理表示。

<a id="english"></a>

## English proof

**Theorem.** Suppose $f_2(R)>R^{1+a+\beta_0}$ along a sequence with fixed $0<a<1/2,\ \beta_0>0$. There are constants $c>0,K,C$, scales $R^c\le r\le R^{1+o(1)}$, $B=r^{a+c}$, $Q\ge\max(8,r^c)$ and $0<\theta\le1$ with the following properties. In $n=2|U|+2|V|\le r^{O(1)}$ real variables for point and line coordinates there is a square system of point-line incidence equations (1) and at most $2K$ point coordinate pins. It has an exact regular solution $z_*$ with both sup norm and inverse Jacobian norm at most $P=Q^{C(1+\log\log(4r))^2}$.

There are positive intervals with lower endpoints at least $\theta$ and successive intervals separated by factors of at least two. Each supports a label-disjoint matching of triples in $U$, for a total of at least $|U|B$ triples. Throughout the sup norm ball of radius $\theta Q^{-B}$ about $z_*$ the triples have increasing abscissae with both gaps at least $1/Q$, absolute consecutive secant slopes at most two and absolute vertical interpolation errors in their assigned intervals. Only $z_*$ is required to solve the selected equations. The error scale $\theta$ may be very small.

**Square selection.** At a configuration $z_0$ to which [598](598_a_constant_number_of_point_pins_for_both_moving_coordinates.md#english) applies, append the fixed point coordinate equations. Take $n$ rows of maximum absolute determinant in the augmented Jacobian, denoting this matrix by $A$ and the corresponding equations by $F$. Every augmented row is a combination of these with coefficients bounded by one, so (1) of 598 gives (2). If the original residual bound is $\tau$ with $8L_0^2\tau<1$, the map
$$
                   v\longmapsto -A^{-1}(F(z_0)+q(v))
$$
is a contraction of the closed ball of radius $D_0=2L_0\tau$ into itself. Indeed each quadratic remainder in $q$ is zero or a signed product, bounded by $D_0^2$ with Lipschitz constant at most $2D_0$. This gives an exact root with (3). The early equations outside this square selection may still have nonzero residuals.

**Choice of graph.** Use the new table $N_1,J_1,m_1,D_1,T_1$ from [580 §2](580_a_common_bounded_dimensional_spectral_obstruction_for_arbitrary_planar_inputs.md#setup) with the slack $a_0>a$. Its abscissae are in $[0,1]$. Every $\rho$ fraction of any row spans at least $w$, for $\rho\le r^{-c}$. Write $Q=8/w$. Disjoint consecutive groups of $\lceil\rho m_1\rceil$ items give $w\le4\rho$. The table has (1) and (2) of 596, the history bound of 373 with $T_1$, and $D_1/(T_1\log^7(2R))\gg B$. By [579 Lemma 3](579_spectral_multiplicity_at_a_horizontal_quantile_and_growth_at_the_same_scale.md#growth) and the power slack in (4) of 580, traversing any fixed positive fraction of the ordered rows increases the height bound by at least $Q^{10B}$. Decrease $c$ to absorb fixed constants.

Reserve a final fraction $\xi$ of rows, for a sufficiently small fixed $\xi>0$. Apply the one-sided density selection in 580 §3 to the prefix. It keeps $1-O(\xi)$ of all labels and rows, and length at least $m_1/2$. Use [596](596_slope_spread_from_a_horizontal_quantile_and_a_growing_component.md#english) on the entire new table, normalizing the global slope range to $[0,1]$ by the shear and vertical scaling in §3 above. Set one height to zero by translation. Every row has a neighbour, so all within-row secant slopes have magnitude at most $5/4$. Connectivity gives heights and intercepts $O(N_1)$. The height bounds are divided by the same slope span $S$ and are now at most one by (3) of 378. History is invariant under this transformation.

Apply [597 Lemma 2](597_two_sided_density_and_stable_propagation_on_affine_rows_and_pencils.md#choose) to the selected prefix with $\zeta=\xi$. Choose the exponents and the spread fraction required by 598, then remove the exceptional pencils of 596 with a sufficiently small fixed threshold relative to the original average. The prefix has comparable average degrees, so this costs $o(J_1m_1)$ edges. After two-sided selection, the retained label and row sets $U,V$ satisfy (4), since $Q\ge r^c$ absorbs the factor $N_1$ of (3) of 596.

The original new table's density bound leaves fewer than $\xi J_1/4$ rows with less than half their labels in $U$, as $p_1>1$. In the last $\xi J_1/2$ rows a fixed positive fraction thus remains. Let $\tau$ be the largest normalized height parameter before the reserved suffix. These final rows have parameters at least $H_*=Q^{10B}\tau$, hence $\tau\le Q^{-10B}$. By (2), (4) and 598, $2L_0\le P\le Q^B$ after increasing $C$ for all sufficiently large $r$. The square selection applies to the retained prefix.

**Triple matchings.** Apply [373 §3](373_multiple_matchings_at_separated_scales_of_affine_error.md#triples) on the new table using threshold $H_*$ and the qualifying final rows. In each retained $V_i$ take the first eighth, central quarter and last eighth in horizontal order. There are still $\Omega(|V_i|^3)$ good triples because only $o(|V_i|)$ middle choices are forbidden for each endpoint pair. Both gaps span $\Omega(m_1/\log^2(2R))$ labels, exceeding $\rho m_1$, so both have width at least $w$. The same maximal matching count gives $\Omega(N_1D_1/(T_1\log^7(2R)))\ge |U|B$ triples. The actual errors lie in $(h_b/16,H_b^+/50]$ with $h_b\ge H_*$. Use $\theta=H_*/32$ and the intervals $[h_b/32,H_b^+/40]$ selected by parity as in 373.

Every coordinate changes by at most $d=P\tau+\theta Q^{-B}\le2\theta Q^{-B}$ from $z_0$ to any point in the stated ball. Gaps stay at least $w/2$ and absolute slopes at most two. Measure all three vertical offsets from the original endpoint chord, whose slope has magnitude at most $5/4$. The offsets change by at most $9d/4$ each, and the endpoint offsets were zero. Using the new convex interpolation weights bounds the change of error by $9d/2$. This proves the simultaneous claim. $\square$

The pins are a constant-size real input. High algebraic degree of the resulting local branch remains a possible obstacle.
