# 1268　每个三角数前一维的凸集弱网下界多出 $R^{1/6}$

2026-12-24 UTC · [手册第 47.6 节第 2 问](https://arxiv.org/pdf/1702.03676#page=21) · [五维](1266_a_five_dimensional_weak_epsilon_net_lower_bound_from_a_staircase_covariance.md#main) · [部分矩标记](1267_charging_all_integer_slope_choices_by_one_partial_covariance_matrix.md#main) · [原有两档](1007_polynomial_grids_in_convex_and_general_position_at_the_higher_dimensional_thresholds.md#main) · [English proof](#english)

**适用范围。** 本篇保留精确整数表的推导。[取整超平面构造](1274_dual_widths_for_rounded_hyperplanes_double_the_leading_lower_exponent.md#main)在相同维数给出更强的一般下界。[同号混合差分的紧阶](1272_a_zero_rectangle_controls_all_queries_pierced_at_one_point_and_gives_matching_powers.md#sharp)解释了整数表受限在哪一步。

<a id="main"></a>

## 1　新的一档

令 $d_s=\binom{s+2}{2}$。用 $f_d(R)$ 表示任意点集对全部凸集的弱 $1/R$ 网的最坏最小规模。固定 $s\ge1$，以下 $R$ 充分大。

**定理 1。** 当 $d\ge d_{s+1}-1$ 时有
$$
                      f_d(R)=\Omega_s(R^{1+s/2+1/6}).               \tag{1}
$$
在固定维数上，合并 [265](265_projecting_flat_queries_and_quadratic_moments.md#main) 的下界得到下表。每一档给出的是一般问题的下界。

| 维数 | 下界 |
|---|---|
| 3、4 | $\Omega(R^{3/2})$ |
| 5 | $\Omega(R^{5/3})$ |
| 6 至 8 | $\Omega(R^2)$ |
| 9 | $\Omega(R^{13/6})$ |
| 10 至 13 | $\Omega(R^{5/2})$ |
| 14 | $\Omega(R^{8/3})$ |
| 15 至 19 | $\Omega(R^3)$ |
| 20 | $\Omega(R^{19/6})$ |

在 $d=d_{s+1}-1$，[此前](274_an_encoded_mean_in_quadratic_moment_lifts.md#main) 给出 $\Omega_s(R^{1+s/2}\log R)$。本次把对数项提高到幂次项 $R^{1/6}$，改进倍率为 $R^{1/6}/\log R$。参见 [Bhore、Browne 和 Zheng 的格子与富超平面方法](https://arxiv.org/abs/2610.40982)。上界见 [1265](1265_full_proof_of_a_dimension_minus_one_upper_exponent_for_weak_epsilon_nets.md#english)，仍未确定紧阶。

<a id="proof"></a>

## 2　计算维数与样本数

取偶数 $u\ge2$，在 [1267](1267_charging_all_integer_slope_choices_by_one_partial_covariance_matrix.md#main) 中令 $q=u^2$，$L=u^3$，截距 $b\in[u^6]_0$，样本纵坐标取 $Y\in[(s+5)u^6]_0$。所有表内坐标均在此范围。事实上
$$
             a_1 X_1<4q^3,\qquad cJ<q^2,\qquad
                      \sum_{j>1} a_j X_j<(s-1)L^2
$$
其中最后一项在 $s=1$ 改为等号。每张表有
$$
             M=q^2 L^{s-1}=u^{3s+1}
$$
项，总样本数 $(s+5)u^6 M$，不同参数表 $u^6M$ 张。对每张表取任意 $M/2$ 个提升标号的凸包为查询。每个查询至少含 $1/(2(s+5)u^6)$ 比例的样本。

由 1267，每个刺点总计至多标出 $2M$ 项，就能在每张表上遇到该刺点所命中的每个半数子集。每张表最终必须有超过 $M/2$ 个标记，否则尚有一个半数子集避开所有标记。故提升空间至少要 $u^6 M/4$ 个刺点。

在给定表上，1267 式 (2) 的提升中的 $Y$ 由 $X,J$ 仿射表示，$XY$ 由 $X,XX^\top,XJ$ 线性表示。因此每个查询所在仿射空间维数至多为
$$
          s+1+\tfrac{s(s+1)}2+s
                           =d_{s+1}-2 .
$$
由 [同时投影引理](265_projecting_flat_queries_and_quadratic_moments.md#transfer)，保留一份投影到 $d_{s+1}-1$ 维的样本，刺点数下界至多损失 $d_{s+1}-1$ 倍。更高维直接嵌入。取最大偶数
$$
                         u\le (R/(2(s+5)))^{1/6}.
$$
则 $u^6 M=u^{3s+7}=\Theta_s(R^{1+s/2+1/6})$，证毕。$\square$

<a id="other"></a>

## 3　分数刺穿与 $(p,q)$

每点给权 $2/M$，全部查询的分数横截数至多 $2(s+5)u^6\le R$。故上述维数的最坏积分间隙至少为 $\Omega_s(R^{s/2+1/6})$。若 $p\ge q_0\ge d+1$ 且 $p/q_0$ 充分大，令 $R=p/q_0$。任取 $p$ 个查询，其样本关联总数至少 $q_0$ 倍样本数，故至少有 $q_0$ 个有公共点。因此 Hadwiger–Debrunner 数满足
$$
                        HD_d(p,q_0)
                    =\Omega_s((p/q_0)^{1+s/2+1/6}).
$$
若要求族大小至少为 $p$ 且没有重复，可将每个闭多胞体取足够多个不同的正半径小邻域。有限性和紧性保证存在共同正的加厚余量，原为空交的每个子族仍空交。每个新刺点能由一个原公共点替代，重性也不降。

<a id="english"></a>

## English proof

The rounded construction in [1274](1274_dual_widths_for_rounded_hyperplanes_double_the_leading_lower_exponent.md#english) gives a higher exponent in the same dimensions. This note treats the exact integer model.

**Theorem.** For fixed $s\ge1$ and $d\ge d_{s+1}-1$, where $d_s=\binom{s+2}2$, weak $1/R$-nets for convex sets can require $\Omega_s(R^{1+s/2+1/6})$ points. In dimensions five, nine and fourteen the exponents are $5/3,13/6,8/3$. This strengthens the logarithmic gain in [274](274_an_encoded_mean_in_quadratic_moment_lifts.md#main) to a power at these dimensions.

For even $u\ge2$ take $q=u^2$, $L=u^3$ in [1267](1267_charging_all_integer_slope_choices_by_one_partial_covariance_matrix.md#main), intercepts $b\in[u^6]_0$ and $Y\in[(s+5)u^6]_0$. All graph values are present since $a_1X_1<4q^3$, $cJ<q^2$, $\sum_{j>1}a_jX_j\le(s-1)L^2$. There are $M=q^2L^{s-1}=u^{3s+1}$ entries per table, $u^6M$ tables and $(s+5)u^6 M$ samples. Take all lifted half-subset hulls in every table. Each contains at least a $1/(2(s+5)u^6)$ fraction of the sample.

By 1267 each piercing point can be replaced by a total of at most $2M$ marked entries across the tables, meeting every half-subset whose hull it pierces. Every table needs more than $M/2$ marks, so at least $u^6M/4$ piercing points are needed in the lift. On any one table, $Y$ is affine in $X,J$ and $XY$ linear in $X,XX^\top,XJ$. Thus its lifted affine dimension is at most $s+1+s(s+1)/2+s=d_{s+1}-2$. By [265](265_projecting_flat_queries_and_quadratic_moments.md#transfer) a single generic projection to $d_{s+1}-1$ dimensions loses at most that dimension as a factor. Embed in any higher dimension. Take the largest even $u\le(R/(2(s+5)))^{1/6}$. Then $u^6M=\Theta_s(R^{(3s+7)/6})$, giving (1). $\square$

Weighting every sample by $2/M$ shows a fractional budget at most $R$ and integrality gap $\Omega_s(R^{s/2+1/6})$. For $p\ge q_0\ge d+1$ with large $p/q_0$, use $R=p/q_0$. Counting incidences with the sample forces $q_0$ of any $p$ queries to have a common point. Thus $HD_d(p,q_0)=\Omega_s((p/q_0)^{1+s/2+1/6})$. Distinct small closed neighborhoods of each query may be used to reach family size $p$. Finitely many empty intersections remain empty under sufficiently small thickenings by compactness.
