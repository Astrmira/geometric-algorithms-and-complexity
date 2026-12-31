# 2342　逐行预报另有固定多个任意实参数时的命中分布

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2333](2333_partial_covers_of_one_side_of_the_early_graph.md) · [2334](2334_partial_activation_with_a_position_degree_guarantee.md) · [2341](2341_maximal_minors_preserve_the_original_parameter_values.md) · [有限核验](../experiments/handbook_20261223/contact_elimination_limiting_bases_and_tuple_profiles.py)

<a id="main"></a>

<a id="s1"></a>

## 1　两个连续变化的指数

按 [2340 第 1 节](2340_returning_from_limiting_row_ratios_to_real_parameters.md#s1) 每面旗可自选有理式 $w_{pi}$，全图共用 $r$ 个实数，每行另选任意两个实数作原点和单位。次数至多 $m^{o(1)}$，对数一范数至多 $m^{\rho+o(1)}$，误差至多 $e^{-B}$，$\min(B,L)\ge m^{\delta-o(1)}$。令
$$
                        \mu=\frac{\delta-\rho}{2r+1},
                 \qquad 0\le\rho<\delta\le1 .
$$
记各行成功数 $l_i$。若有 $m^{j+o(1)}$ 行各至少 $m^{b-o(1)}$ 次成功，$0\le b\le1$，则
$$
                      j\le\min(3,\max(3-b,6-\mu-4b)).              \tag{1}
$$
于是
$$
          \sum_i l_i\le m^{\,3+(3-\mu)/4+o(1)},\qquad
          \sum_i l_i^2\le m^{\,3+(3-\mu)/2+o(1)}.                   \tag{2}
$$
第一条斜边与 $j=3$ 交于 $b=(3-\mu)/4$，与 $j=3-b$ 交于 $b=1-\mu/3$。在各段上直接最大化 $j+b$、$j+2b$ 即得 (2)。图的两个方向都可用。$\delta=1,\rho=0,r=0$ 给出 [2335](2335_the_distribution_of_successful_rowwise_predictions.md#s1) 中有理数的三段界。

<a id="s2"></a>

## 2　参数组合时不重复增加高次维数

若 (1) 失败，选固定 $0<\kappa<\mu$ 使
$$
                            j+b>3,\qquad j+4b>6-\kappa .
$$
仍如 [2335 第 2 节](2335_the_distribution_of_successful_rowwise_predictions.md#s2) 取位置侧规模 $m^{a+o(1)}$、度数 $m^{u+o(1)}$，$u=j+b-a>0$。若 $a\le7/3$，有 $j+4b>5$，按该节用 [2319](2319_row_activation_in_sparse_hereditary_incidence_graphs.md#s1) 保住两侧度数主幂，$u+2b>2$。由 [2340](2340_returning_from_limiting_row_ratios_to_real_parameters.md#s1) 矛盾。

若 $a>7/3$，由 [2334](2334_partial_activation_with_a_position_degree_guarantee.md#s1) 激活一批行，其中位置度主幂至少为
$$
                  d=\min(u,u+b-(j-\kappa)/2)>0 .
$$
因为第二项为 $(j+4b+\kappa)/2-a>0$。又 $b\le1,\ j\le3,\ \kappa\le1$ 给出 $d\ge u+b-3/2+\kappa/2$，故
$$
             d+2b-(2-a/3)\ge j+4b-7/2+\kappa/2-2a/3
                            >(1-\kappa)/2\ge0 .                    \tag{3}
$$
由 [2340](2340_returning_from_limiting_row_ratios_to_real_parameters.md#s1) 和 [2341](2341_maximal_minors_preserve_the_original_parameter_values.md#s3)，在任一剩余半数位置中可找出至少 $m^{2-a/3+\eta}$ 个两坐标都可读的位置，$\eta>0$ 固定。这里全部组共用原来的 $r$ 个高次参数。

说明覆盖的量词顺序。先取 [2340 式 (3)](2340_returning_from_limiting_row_ratios_to_real_parameters.md#s1) 中的 $\sigma$，再用充分小的固定余量 $\nu>0$，将每组的高次预算放到 $m^{\kappa+\nu}$、对数一范数放到 $m^{\rho+\kappa+\nu}$，保持
$$
                     \rho+\kappa+\nu+r(\kappa+\nu)<\sigma .
$$
额外参数个数与关于这些参数的次数都有一个对所有剩余半数集合一致的固定上界。若没有，取要求上界逐步增大的反例子列，沿该列重新提取 (3) 的子图并应用 [2340](2340_returning_from_limiting_row_ratios_to_real_parameters.md#s4)，所得固定上界即矛盾。这里每次取出的组可以自由重选，要求的是存在某个符合预算的组。

重复取组到覆盖至少半数位置，共用至多 $m^{(4a-6)/3-\eta+o(1)}$ 组。按 [2333 第 1 节](2333_partial_covers_of_one_side_of_the_early_graph.md#s1) 的纯组合部分，固定多组经固定轮可读到超过平方主幂的同侧标号。[2341](2341_maximal_minors_preserve_the_original_parameter_values.md#s3) 保证合并后仍满足 [2339 式 (4)](2339_linear_parameters_and_a_single_expensive_right_hand_side.md#s3)，与双坐标门槛矛盾。

<a id="s3"></a>

## 3　逐位置预报

若每个成功位置在 $m^{1+o(1)}$ 条行上都成功，可另用 [2330](2330_sublinear_interpolation_seeds_for_any_positive_row_exponent.md#s1)。若有 $m^{2+\alpha+o(1)}$ 个这样的位置，则有一档行数主幂 $j$、行长主幂 $b$，$j+b=3+\alpha$，$b\ge\alpha$。若 $b>1/3$，由 $j<2+3b$，可在 [2319](2319_row_activation_in_sparse_hereditary_incidence_graphs.md#s1) 的子图中保住两个度数主幂，种子数主幂至多 $\max(0,1-2b)$。对任意 $b>0$，由 [2330](2330_sublinear_interpolation_seeds_for_any_positive_row_exponent.md#s1) 也可用 $1-b/4$。当其中一个严格小于 $\mu$ 时，矛盾于 [2340](2340_returning_from_limiting_row_ratios_to_real_parameters.md#s1) 的 $2u+b>2$ 情形。所以
$$
          \alpha\le
             \min\big(4(1-\mu),\max(1/3,(1-\mu)/2)\big).           \tag{4}
$$
这是只用 $e^{-B}$ 精度的实参数结果。若改用 [2321](2321_seven_thirds_for_rational_single_coordinate_predictions.md#s1) 的后段高度精度和其余假设，该篇对增长的表仍有独立的优势。
