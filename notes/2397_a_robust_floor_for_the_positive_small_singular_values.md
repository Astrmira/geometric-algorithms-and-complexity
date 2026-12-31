# 2397　从一般早图的四分之一平方个正小值读出定量下限

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2366](2366_one_small_vertical_direction_after_fixing_the_abscissae.md) · [2374](2374_a_triangular_spectral_count_at_every_sublinear_power.md) · [2386](2386_half_square_bound_for_exact_polynomial_kernels.md) · [有限核验](../experiments/handbook_20261223/simultaneous_line_models_and_a_robust_spectral_floor.py)

<a id="main"></a>

<a id="s1"></a>

## 1　把真正的比较量列出来

用 [2366](2366_one_small_vertical_direction_after_fixing_the_abscissae.md#s1) 所选的临界早图 $H=(P,I,E)$、[2374](2374_a_triangular_spectral_count_at_every_sublinear_power.md#s1) 的投影残差矩阵 $A_d(H)$。一条行的残差是到这一行上次数至多 $d$ 的横坐标多项式求值空间的正交距离。右奇异值从小到大排，含零。沿用
$$
   n_d=\binom{d+2}2,\qquad b_d=\lfloor(d+2)^2/4\rfloor .
$$
给 $1\le d=m^{o(1)}$。在 $H$ 的每一批至少有 $|E|/(2d)$ 面旗的子表内，选使旗数除以两侧大小乘积的 $11/20$ 次方最大的非空子图 $G$。容许并列。置
$$
                 s_*=\min_G\sigma_3(A_1(G)).
$$
每一份 $G$ 都有 $m^{4-o(1)}$ 面旗，两侧各 $m^{3+o(1)}$ 个标号，按 [2366](2366_one_small_vertical_direction_after_fixing_the_abscissae.md#s1) 仍有 $s_*>0$。这里可先每表选达到最小值的 $G$，再用沿序列的结论。不需要估计可选子表的数目。

**结论。** 存在固定常数 $C$ 使
$$
   \boxed{\quad
       s_*^{\,\exp((d+1)^C)}
       \ \le\ \sigma_{b_d+1}(A_d(H))
       \ \le\ \sigma_{n_d}(A_d(H))
       \ \le\ e^{-\sqrt m}.
     \quad}                                                        \tag{1}
$$
最右端见 [2374](2374_a_triangular_spectral_count_at_every_sublinear_power.md#s2)。左端给出 [2386](2386_half_square_bound_for_exact_polynomial_kernels.md#s1) 所数的全部
$\lfloor(d+1)^2/4\rfloor$ 个严格正小值的共同下界。固定次数时，左端只损失一个固定幂。若 $(d+1)^C=o(\ln m)$，取负对数后只损失 $m^{o(1)}$ 倍。[2376](2376_the_last_small_singular_value_at_every_degree.md#s3) 对最后一个小值的比较更紧且用整图。

删项有实际原因。若一张精确表只改一个点的横坐标，由 $x_0$ 改成 $x_1$，则除纯横坐标列外，所有
$$
             (X-x_0)(X-x_1)F(X,Y),\qquad \deg F\le d-2
$$
在原图上的点值仍在新核内。出问题的点用到两个零点，其他点完全没动。只要这些列在其余点上独立，改动一处也留得住接近整个三角数的维数。文末不把 $s_*$ 换成整图上的第三个奇异值。

<a id="s2"></a>

## 2　更细的分组结论

以下各篇用 [2368](2368_stable_linewise_interpolation_to_nearly_linear_degree.md#s2) 的一般图、度数与坐标条件，并要求 $\tau\le\exp(-m^{1-o(1)})$。不必先有弱网假设。给 $d=m^{o(1)}$、$b_d<r\le n_d$，置
$$
     B(d,k)=\sum_{j=0}^d(d+1-2j+\lfloor j/k\rfloor)_+,\qquad
     k(d,r)=\max\{k\ge1:B(d,k)\ge r\}.
$$
$B(d,1)=n_d$，当 $k>\lceil d/2\rceil$ 时 $B(d,k)=b_d$。因而 $1\le k(d,r)\le\lceil d/2\rceil$。

**分组定理。** $L\ge\sqrt m$ 任意大。若
$$
               \sigma_r(A_d)\le\exp\{-L\exp((d+1)^{C_0})\},          \tag{2}
$$
则可各删至多 $m^{2+o(1)}$ 个点和行，将其余行分成至多 $k(d,r)$ 组。对每一组，有一列复数 $Y_p$，在全部余点上给定。组内每行有仿射式 $a_iX+c_i$，使每面余旗满足
$$
                |Y_p-a_ix_p-c_i|\le e^{-L}.
$$
有固定 $C_1$，记 $M=m^{(d+1)^{C_1}}$，可同时要求 $|Y_p|\le M$。任一复仿射式 $aX+c$ 至多在 $m^{2+o(1)}$ 个余点上满足 $|Y_p-ax_p-c|<1/M$。横坐标全程保持原值。

| $d$ | $n_d$ | $b_d$ | 当 $r=b_d+1$ 时最多分几组 | 保证一组就够所需的 $r$ |
|---:|---:|---:|---:|---:|
| 2 | 6 | 4 | 1 | 5 |
| 3 | 10 | 6 | 2 | 8 |
| 4 | 15 | 9 | 2 | 11 |
| 5 | 21 | 12 | 3 | 15 |
| 6 | 28 | 16 | 3 | 20 |

[2398](2398_rounding_a_shared_product_table_and_private_polynomial_rows.md#s1) 把乘法调成逐行精确，代价不含行数。[2399](2399_independence_after_separate_corrections_at_each_flag.md#s1) 检查这种微调仍保留哪些独立性。[2400](2400_several_line_models_from_separately_corrected_curves.md#s1) 给出覆盖曲线族。[2401](2401_sharp_dimension_for_several_polynomial_line_models.md#s1) 数这些族允许多少个不同的直线画法。[2402](2402_normalizing_three_numerators_on_the_original_points.md#s1) 回到同一点在所有行共用一个值的要求，并推出 (1)。
