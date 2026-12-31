# 2341　用最大子式选基，全部读数可回到原来的实参数

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2340](2340_returning_from_limiting_row_ratios_to_real_parameters.md) · [有限核验](../experiments/handbook_20261223/contact_elimination_limiting_bases_and_tuple_profiles.py)

<a id="main"></a>

<a id="s1"></a>

## 1　保留所有短有理式在有限区间中的值

在 [2340](2340_returning_from_limiting_row_ratios_to_real_parameters.md#s1) 的假设下，可以把该篇结论中的高次参数取成**原来的 $\theta$**。每组额外添加的固定个实数仍各自使用。关键是预先记下有界输出所在的短区间。必须在消去线性变量以后，单独计算这一批条件的次数。

固定 (3) 中的 $\sigma$。给 [2340 第 3 节](2340_returning_from_limiting_row_ratios_to_real_parameters.md#s3) 的可行系统增加如下条件。取一个统一次数预算 $D_*=m^{\kappa+o(1)}$ 和对数一范数预算 $H_*=m^{\rho+\kappa+o(1)}$，大到能覆盖该篇第 4 节中从基向量到其余向量的一切可能组合系数，取遍主元集和固定阶基。可事先按最大读取树、矩阵阶数和 [2326](2326_propagating_bounded_spans_along_incidence_walks.md#s1) 的维数上限给出这些预算。对所有满足预算的整多项式记录在原 $\theta$ 处的符号。对这些多项式组成的每个商，若原分母非零，就按原来的值选择如下限制。

* 值在 $[-2,2]$ 内，要求新值仍在同一个长度至多 $e^{-m^\sigma}$ 的闭二进区间内。
* 其余要求仍在原来的外侧，即始终大于 $2$ 或始终小于 $-2$。

实际列入的条件有限，区间端点的位长为 $O(m^\sigma)$。按分母符号清分母，次数至多 $D_*$，对数一范数至多 $H_*+O(m^\sigma)$。这些条件不含线性变量 $Y$。先单独按 [2339](2339_linear_parameters_and_a_single_expensive_right_hand_side.md#s1) 对原有线性系统取极点并列出检验，再加上新条件。最后交给 [2338](2338_a_degree_sharp_gap_without_eliminating_the_error_variable.md#s1) 的最高次数仍为 $m^{\kappa+o(1)}$，不用把 $D_*$ 再乘 $s$。正下确界的反证不变。

<a id="s2"></a>

## 2　不让基的转换系数变大

取和 [2340](2340_returning_from_limiting_row_ratios_to_real_parameters.md#s3) 相同的极限 $q^*,Y^*$ 和一列参数 $\theta^{(n)}$。在 [2340 第 4 节](2340_returning_from_limiting_row_ratios_to_real_parameters.md#s4) 选出的那批位置向量中，先固定一组投影后保持张成维数的主元列。在这些列上选绝对行列式最大的行基。因此在 $q^*$ 处每根向量的所有表示系数的模都不超过一。确实，把基的一行换成此向量，行列式之比就是对应的表示系数。

这些组合系数在 $\theta^{(n)}$ 上是第 1 节所列的有理式，并且对充分大 $n$ 定义良好，趋于所选的极限系数。每份分母的符号已经固定，故在**原参数**处也非零。由于极限模至多一，原值不可能属于第 1 节任一外侧。因此原值与极限系数之差至多 $e^{-m^\sigma}$。

额外实参数取各根基在 $V^*$ 上读出的两个坐标，都是固定盒内的数。故换回原参数后，每个位置的误差仍至多 $O_K(e^{-m^\sigma})$，$K$ 为固定维数上限。连线后如 [2340](2340_returning_from_limiting_row_ratios_to_real_parameters.md#s4) 仍有 $\exp(-m^\sigma/4)$ 的误差界。在核或基的秩为零时可以直接用零读数。整个论证没有把近似主元假定成在极限处继续独立。

<a id="s3"></a>

## 3　合并不同的组

不同子图的拟合、主元和基均可独立选择，读数最后共用同一个 $\theta$。合并任意固定多个组，仍只有 $r$ 个高次参数。其他参数个数虽增加，仍为固定数。固定轮数的连线求交或固定深度的代入，仍保持关于 $\theta$ 的次数 $m^{\kappa+o(1)}$、对数一范数 $m^{\rho+\kappa+o(1)}$ 和关于额外参数的固定次数。因此 (3) 中的 $\rho+(r+1)\kappa<\sigma$ 足以用 [2339 第 3 节](2339_linear_parameters_and_a_single_expensive_right_hand_side.md#s3)，与合并的组数无关。

若需要对许多组使用同一批拟合参数，也可让各组的 $Y$ 各自独立，分别消去各组的线性变量，再在 $(\theta,t)$ 上合取。最末的次数与位长只按单组最大预算计算。这一选法允许各组同时取极限。回到原 $\theta$ 时并不需要同步这些极限。
