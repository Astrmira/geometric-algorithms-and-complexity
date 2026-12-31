# 2487　在多项式精度下，沿任一端的导数仍能在两端用短分段多项式读出

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [1832](1832_stable_interpolation_for_fixed_bidegrees_on_near_incidence_tables.md) · [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md) · [2428](2428_tangent_tests_with_a_different_curve_at_each_point.md) · [有限核验](../experiments/handbook_20261223/rescaled_flag_boxes_and_central_derivatives.py)

<a id="main"></a>

<a id="s1"></a>

## 1　图与读数

设 $m\to\infty$，简单图点、行数至多 $m^{3+o(1)}$，旗数为 $m^{4+o(1)}$。点行坐标 $(x_p,y_p),(s_i,b_i)$ 有界，同行横距、共点斜率差至少为 $1/m$，关联误差 $|y_p-s_ix_p-b_i|$ 小于任意固定负幂，简记为 $m^{-\omega(1)}$。这包括 [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md#main) 的临界早图。

给 $m^{o(1)}$ 份读数。每份在旗上的值为 $w_{pi}$，模至多一。每个点、行各给至多 $m^{o(1)}$ 份多项式，次数至多 $m^{o(1)}$，分别以 $s,x$ 为变量。每面旗可选本点、本行各一份，满足
$$
                |w_{pi}-A_p(s_i)|,\ |w_{pi}-D_i(x_p)|
                                      \le m^{-\omega(1)} .         \tag{1}
$$
先固定每面旗的选择。若有多份读数，要求每个顶点所用的**整组**选择至多 $m^{o(1)}$ 种。各处次数与误差一致，不限制系数。

**定理。** 固定整数 $j_0\ge1$。除去 $o(|E|)$ 面旗，所有读数的
$$
       (D_i^{(j)}(x_p),\ A_p^{(j)}(s_i))_{1\le j\le j_0}            \tag{2}
$$
模至多 $m^{o(1)}$，且仍满足 (1) 那样的双向表示。即使是 $D_i^{(j)}$，在每一点也只要至多 $m^{o(1)}$ 份关于 $s$ 的多项式。输出的整组选择数和次数仍为 $m^{o(1)}$。同一面旗的新点端、行端表示可以取自同一份局部公共多项式，见 [2489](2489_fixed_order_taylor_expansion_in_rescaled_flag_boxes.md#s2)。

<a id="s2"></a>

## 2　精度界线

一个 $m^{o(1)}$ 的统一倍数可将输出重新缩到单位盒。因此定理可以逐次应用任意固定次数。每次都可把输入值及先前的导数一起保留。实际取导数时，使用上次给出的多项式，先前没有定义的混合导数不预设交换关系。

取 [2428](2428_tangent_tests_with_a_different_curve_at_each_point.md#s1) 假设中尚未排除的额外旗读数。它的第一行导数在每点可用一份次数 $m^{o(1)}$ 的平面曲线逼近到任意固定负幂，只需把本点所有输出图的方程相乘。相反，在该篇的指数精度 $e^{-m^\beta}$ 下，任何这类逐点预测都只有 $m^{4-\kappa}$ 面以内的成功旗。两种精度之间仍有距离。

[2487](2487_two_sided_piecewise_readings_for_every_fixed_flag_derivative.md#s1) 的结论只需在任意给定的 $m^{4-o(1)}$ 面旗中找到同量级的一批，就可推广到所称的覆盖范围。具体的合并与精度选择见 [2490](2490_assembling_patchwise_derivatives_on_most_flags.md#s1)。
