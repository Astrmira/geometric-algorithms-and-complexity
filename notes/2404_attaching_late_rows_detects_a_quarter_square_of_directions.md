# 2404　以后段的宽度为单位，一批平方多条行就能排除四分之一平方以上的过小方向

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2379](2379_sorting_late_rows_by_actual_chord_deviation.md) · [2380](2380_nearly_d_singular_values_on_each_of_nearly_m_over_d_scales.md) · [2400](2400_several_line_models_from_separately_corrected_curves.md) · [2401](2401_sharp_dimension_for_several_polynomial_line_models.md) · [2402](2402_normalizing_three_numerators_on_the_original_points.md) · [有限核验](../experiments/handbook_20261223/height_quantiles_and_affine_widths_of_algebraic_roots.py)

<a id="main"></a>

<a id="s1"></a>

## 1　原点集上接入附加行

仍取 [2366](2366_one_small_vertical_direction_after_fixing_the_abscissae.md#s1) 的早图 $H=(P,I,E)$。给附加行集 $\mathcal J$，各行在 $P$ 内保留 $m^{1-o(1)}$ 个点，最大行长、每个点在附加行内的次数均至多 $m^{1+o(1)}$。要求

* 各行上横距至少 $1/m$，同一点的附加行之间的割线斜率差至少 $1/m$。坐标与这些割线斜率绝对值至多一。
* 附加行仍有 [1818](1818_every_power_threshold_is_equivalent_to_a_sparse_table_of_concave_chains.md#main) 的宽度、时序及历史条件，$\rho\le H_i\le H_*\le\exp(-m^{1-o(1)})$。早图的关联误差至多 $O(\tau)$，$\tau/\rho\le e^{-m^\xi}$，其中 $\xi>0$ 固定。

[2379](2379_sorting_late_rows_by_actual_chord_deviation.md#s1) 的后段符合要求。可用原来的全局 $h$ 作为 $\rho$，也可用这批行中原宽度的最小值。取 $d=m^{o(1)}$，仍在原点列上，将这些行的次数至多 $d$ 的最小二乘投影残差追加在 $A_d(H)$ 后得 $D$。

**定理。** 有固定 $C$，同时对每一批附加行有
$$
        \boxed{\quad
          \sigma_{b_d+1}(D)<\rho^{\exp((d+1)^C)}
                    \quad\Longrightarrow\quad |\mathcal J|\le m^{2+o(1)} .
              \quad}                                                \tag{1}
$$
对给定原表和一致的行长等预算，$o(1)$ 可统一。等价地，任取固定 $\epsilon>0$，充分大时加入 $m^{2+\epsilon}$ 条这样的行就有相反的奇异值下限。未对整个新表要求矩形扩张，也没有要求每点都收到附加行。

当 $d$ 固定，原平面上这批行可同时把至少 $\lfloor(d+1)^2/4\rfloor$ 个排序下标抬到 $\rho$ 的固定幂。这里与 [2380](2380_nearly_d_singular_values_on_each_of_nearly_m_over_d_scales.md#s1) 的比较有两点区别。所计下标更多或相同，另一篇的高度损失则只乘一个因子，适于逐次倍增。此处取幂，不能凭相邻高度相差一个大倍数就断言这些下标已全部倍增。

<a id="s2"></a>

## 2　为什么可以只靠早图控制乘法

令 $L=2\ln(1/\rho)$。反设 $|\mathcal J|\ge m^{2+\epsilon}$，且 (1) 的小值条件成立，$C$ 充分大。用 $D$ 的前 $r=b_d+1$ 个方向按 [2398](2398_rounding_a_shared_product_table_and_private_polynomial_rows.md#s2) 取 $w$。该篇只在两处需要复核新行的作用。

1. 压低 $U_t$ 大奇异值个数时只用早图。所有点都在早图上，$A_{td}(H)$ 可以限制逐点乘积。只要每条附加行也有同一精度的逐列拟合，所取公共基之间的同一组关系就能在附加行的点样本上使用。横距与行长保证逐条插值，故 [2398](2398_rounding_a_shared_product_table_and_private_polynomial_rows.md#s4) 的校正可包括全部新行。
2. [2399](2399_independence_after_separate_corrections_at_each_flag.md#s1) 的点上归一仍只用早图，转成旗数时用合并后的最大点度。[2399](2399_independence_after_separate_corrections_at_each_flag.md#s2) 的三元式检验在附加行上也成立。把该处 $F(x_p,y_p)$ 移到附加行的割线上，误差至多 $m^{O(d)} H_*$。原点值与 $F$ 的误差仍由早图控制。同行插值后再求导，所得误差小于 $e^{-\sqrt m/2}$。最后在一点上按斜率插值时，旧、新两批分开计即可。

故 [2400](2400_several_line_models_from_separately_corrected_curves.md#s1)、[2401](2401_sharp_dimension_for_several_polynomial_line_models.md#s2) 应用于这些行的公共曲面与直线坐标。除去 $m^{2+o(1)}$ 条行，其余每行都在某套坐标上精确为一次。精确性指校正后的多项式，尚未把原来的点值等同于行上读数。

<a id="s3"></a>

## 3　只归一一套坐标

取承载 $m^{4-o(1)}$ 面**早旗**的一套坐标，在它上面按 [2402](2402_normalizing_three_numerators_on_the_original_points.md#s1) 定义 $N,D_0,F_0$ 与 $Y_p=N_p/(D_0)_p$。这里 $D_0,F_0$ 指该篇归一后的 $D,F$，以免与矩阵重名。三列是在 $\mathcal B_B$ 上按原 $w(p)$ 求出的。令 $A=m^{(d+1)^{O(1)}}$。按该篇去掉分母小于 $1/A$ 的点和损失超过一半项的行，去掉的点数和行数均至多 $m^{2+o(1)}$。在所有剩下的旗上，校正后的商与 $Y_p$ 的差至多 $e^{-150L}$。这一项只需 (3) 的微调与分母下界，不要求商在所用行上为一次。

**结论。** 存在复数 $a,b,c$，$|a|,|b|,|c|\le \exp(m^{o(1)})$，$|c|\ge\exp(-m^{o(1)})$，使全部余点都满足
$$
              Y_p=a+bx_p+cy_p+O\big(\exp(m^{o(1)})(\tau+e^{-L})\big).
                                                                    \tag{2}
$$
先在上述所属早旗中按 [2366](2366_one_small_vertical_direction_after_fixing_the_abscissae.md#s1) 取最大化图。由该篇的竖直速度估计及 [2402](2402_normalizing_three_numerators_on_the_original_points.md#s2) 的逐行一次拟合，在此子图上得到 (2)。用一份面积行列式模至少 $m^{-O(1)}$ 的三点解系数，即得上界。该篇非仿射条件保证 $|c|\ge 1/(2A)$，增大 $A$ 即可。这里 $\tau+e^{-L}$ 比 $\rho$ 小一个指数因子。

为推广到全部余点，先将 $N,D_0$ 各自按原 $q_i$ 拟合。基系数范数至多 $e^{2\lambda}$，原始误差至多 $A e^{2\lambda}\delta$，见 [2398](2398_rounding_a_shared_product_table_and_private_polynomial_rows.md#s2)。它小于 $e^{-L}$。由 [2368](2368_stable_linewise_interpolation_to_nearly_linear_degree.md#s2) 在**整个早图**给出二元多项式 $N',D'$，总次数至多 $dB$，点上误差至多 $\exp(m^{o(1)})(\tau+e^{-L})$。二元式
$$
                        N'-(a+bX+cY)D'
$$
已在 $m^{3+o(1)}$ 个点上满足同样的上界。由 [2369](2369_complex_polydiscs_from_separated_stars.md#s1) 系数也有同样形式的上界，因此全部点上的值都有该上界。在余点上除回分母即得 (2)。

<a id="s4"></a>

## 4　晚行只剩一种可变的弯曲

由 [2401](2401_sharp_dimension_for_several_polynomial_line_models.md#s3)，第 3 节所用的坐标是对本套 $Y_l$ 作非退化仿射改动后的结果。它在任意另一套坐标中都是该套纵坐标的常数倍，加一个仿射式，再加 $\beta g(X)$。其中 $g=X^2$ 或 $g=1/(X-z)$，$\beta$ 只依赖坐标系，允许为零。这个等式可在共同曲面上清分母，限制到整条所属行。已去掉分母恒零的行，$T-z$ 本身也非零式。于是用 (2) 解出真实 $y$，对每一组附加行得到
$$
         y_p=a_i x_p+b_i+\gamma g(x_p)+O(\eta),\qquad
         \eta=\exp(m^{o(1)})(\tau+\rho^2),\qquad \eta/\rho\to0 .     \tag{3}
$$
组内的 $\gamma$ 为同一复数。只需在有限极点情形另略去每行距 $z$ 小于 $1/(3m)$ 的至多一项。由 [2405](2405_history_for_a_common_quadratic_or_a_finite_pole.md#s1)，每组只有 $m^{2+o(1)}$ 条附加行。计入所删行和至多 $d$ 个组，仍只有 $m^{2+o(1)}$ 条，矛盾。
