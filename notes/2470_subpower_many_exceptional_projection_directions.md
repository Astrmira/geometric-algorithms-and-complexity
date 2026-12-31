# 2470　在原早图上选方向，真核只剩一元式的例外方向至多亚幂个

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [1818](1818_every_power_threshold_is_equivalent_to_a_sparse_table_of_concave_chains.md) · [1833](1833_normalized_late_chord_gaps_from_polynomial_readings_on_actual_early_rows.md) · [2379](2379_sorting_late_rows_by_actual_chord_deviation.md) · [2380](2380_nearly_d_singular_values_on_each_of_nearly_m_over_d_scales.md) · [2463](2463_rotating_the_abscissa_to_bound_each_positive_singular_value.md) · [2469](2469_a_triangular_loss_from_polynomial_minor_ratios.md) · [有限核验](../experiments/handbook_20261223/rotating_abscissae_minor_continuation_and_row_reversion.py)

<a id="main"></a>

<a id="s1"></a>

## 1　先分开两批斜率

用 [2463](2463_rotating_the_abscissa_to_bound_each_positive_singular_value.md#s1) 的早图及其后段。[1833](1833_normalized_late_chord_gaps_from_polynomial_readings_on_actual_early_rows.md) 与 [2366](2366_one_small_vertical_direction_after_fixing_the_abscissae.md) 给出同一坐标系中的两段。每个早图点在两段都各有 $m^{1+o(1)}$ 面旗，后段此处只限制点集。横纵坐标和割线斜率模至多一，同行横距、同点所选行间割线斜率差至少 $1/m$。每行先任选一条端弦，改取同一行的其他割线时斜率改变至多 $e^{-m^{1-o(1)}}$，用带宽和横距即可。以下区分两种颜色。

对两段的所有端弦斜率，用长 $m^{-3}$ 的格子。可平移共同格子使全部这些数到格界的距离至少为 $m^{-10}$，因为只有 $m^{3+o(1)}$ 个数。给格子独立等概率染红蓝两色。同点同一段的各次出现分别在不同格子。由二项分布尾界和并集界，可让每个早图点在两段的两种颜色中各有原来至少四分之一的出现。用红色早旗作 [2464 第 2 节](2464_short_interpolation_trees_for_a_pencil_of_coordinates.md#s2) 准许的旗，取得 $G_0,P_0$。在两段的蓝行中另取端弦以后，仍然和所有用过的红斜率有固定负幂间距。

<a id="s2"></a>

## 2　真核不需要给出任何一致弦高

在 $P_0$ 上保留蓝色早旗，取 $m^{3+o(1)}$ 条有 $m^{1+o(1)}$ 个位置的行。可以剥到两侧最小度均为 $m^{1-o(1)}$，因为原有 $m^{4-o(1)}$ 面旗。这些行的弦参数满足 [2463 式 (2)](2463_rotating_the_abscissa_to_bound_each_positive_singular_value.md#s2)。把 $(s_i,b_i)$ 当点，用邻点给出的 $B=y_p-x_p S$ 当行，再用 [2369 第 1 节](2369_complex_polydiscs_from_separated_stars.md#s1) 的两次插值。这里的对偶行斜率差来自原来的横距。每条检测行都有正的 $R_i$，因为 [1818](1818_every_power_threshold_is_equivalent_to_a_sparse_table_of_concave_chains.md) 的严格凹性经保留子列和保序射影换图后仍排除共线三点。取这张表内的最小值 $r>0$。

[2463 式 (3)](2463_rotating_the_abscissa_to_bound_each_positive_singular_value.md#s2) 现在只用早图就能应用。还需把极小区间数换成**真零位置数**。反设对一列越来越大的表，某个 $d$ 有多于 [2465 第 3 节](2465_continuation_of_several_columns_with_one_surviving_minor.md#s3) 次数界的不同真零位置，指 $\sigma_{d+2}=0$。取 $k=d$。在这张表上只留所需的有限多个不同位置。可对任意 $\epsilon>0$ 施行 [2465](2465_continuation_of_several_columns_with_one_surviving_minor.md)。从分离转向互异时，唯一可能失控的是从这些位置插值 $JV$ 的损失。把所选方向上该次数的插值算子范数记为 $L$，它只依赖这些位置和预定次数。将 $\epsilon$ 取为 $r^d e^{-m}/(1+L)$。于是延续以后 $JV$ 的系数仍至多 $B r^d e^{-m}$，其余各步也都能用这个上界。由 [2469](2469_a_triangular_loss_from_polynomial_minor_ratios.md) 矛盾。

这给出 [2463 式 (1)](2463_rotating_the_abscissa_to_bound_each_positive_singular_value.md#s1)，合并至多 $D$ 份清单仍只有 $m^{o(1)}$ 个例外方向。取 $w=2\ln m$ 可供间距至少 $1/m$ 的候选集使用，更密的候选可相应放大 $w$。取比区间总数多一的等距候选，或取任意固定正幂个等距候选，得到 [2463 第 1 节](2463_rotating_the_abscissa_to_bound_each_positive_singular_value.md#s1) 的选点结论。

<a id="s3"></a>

## 3　若使用后段，弦高能从历史读出

在 $P_0$ 上改取蓝色后段。按 [2379 第 2 节](2379_sorting_late_rows_by_actual_chord_deviation.md#s2) 在每点略去最初 $m^{o(1)}$ 次蓝色后段出现，保留它们的历史，再剥到两侧最小度均为 $m^{1-o(1)}$。用余下位置取端弦，有
$$
                   h/16<R_i\le H_i/50\le H_*/50 .
$$
对偶插值仍成立。故追加这批行后，取 $r=h/16$ 有 [2463 式 (3)](2463_rotating_the_abscissa_to_bound_each_positive_singular_value.md#s2)。而且把 $U(t)$ 当横坐标、$x$ 当纵坐标时，每个位置到新端弦的纵向差正好为原弦差除以 $t-s_i$，绝对值只差常数倍。新行参数为 $(1/(s_i-t),-b_i/(s_i-t))$，同点斜率差、同行横距均有固定负幂下界。

因此在 $[3,4]$ 的每个方向，[2377](2377_selecting_independent_functionals_on_arbitrary_lines.md)、[2378](2378_a_nontrivial_derivative_test_on_every_late_row.md) 的三角选行和 [2380 第 2 节](2380_nearly_d_singular_values_on_each_of_nearly_m_over_d_scales.md#s2) 的极小极大论证都适用。所需的窄带计数仍由对偶 [2369](2369_complex_polydiscs_from_separated_stars.md#s1) 给出。实际用 $m^{-C}$ 代替 $1/m$ 时只改变固定常数。因 $\tau/h\le e^{-m^{1-o(1)}}$，可以吸收早段误差。所以第一档的下标可从 $n_d$ 提前到 $n_d-d+1$，结合新的各档，在例外区间外有
$$
         \sigma_{n_d-\max(d,T_k)+1}(M_d(t))\ge h^k/B ,
                         \qquad 1\le k\le d .
$$
常数 $16^k$ 已包含在 $B$ 内。这组结论也适用于保留了全部后段位置的追加矩阵，因为最小二乘残差在增加观测后不减。$h^k$ 与 $h$ 的区别必须保留。只知道相邻批的弦高有很大的倍率，不能推出所有这些下标在相邻批次之间都有很大的倍率。
