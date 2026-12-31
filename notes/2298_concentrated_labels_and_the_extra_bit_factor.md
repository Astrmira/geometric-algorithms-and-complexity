# 2298　输入费用乘位数比一次少固定幂时，单约束界省回整个位数因子

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2297](2297_alternating_rows_in_a_recovery_tree.md) · [2296](2296_prediction_budget_with_polynomial_coefficient_bit_length.md) · [有限核验](../experiments/handbook_20261223/wide_digit_bins_alternating_masks_and_power_precision_rank.py)

<a id="main"></a>

<a id="s1"></a>

## 1　结论

沿用 [2296](2296_prediction_budget_with_polynomial_coefficient_bit_length.md#s1) 的模型，另要求每批的私有费用 $s_q$ 满足
$$
                      B s_q\le m^{1-\xi},\qquad \xi>0\text{ 固定}.  \tag{1}
$$
仍要求公共和私有费用各比一次少固定幂。若固定 $\beta>0$ 且 $\sum_q s_q\le m^{3-\beta}$，则全部单约束覆盖的行的并至多有 $m^{5-\sigma}$ 条，$\sigma>0$ 固定。因而对任意固定 $\eta>0$，可先去掉少一固定幂的行，使每个满足 (1) 的私有输入同时至多约束
$$
                              s_q m^{2+\eta}                       \tag{2}
$$
条余行。例如用 $m^v$ 个自由实数、系数允许 $m^\rho$ 位，且 $v+2\rho<1$，此时 $s_q=m^{v+\rho+o(1)}$，式 (2) 的行数指数为 $2+v+\rho$ 加上任意小余量。这里不主张 $\rho>0$ 时这个单批指数一定能达到。

<a id="s2"></a>

## 2　先切成大小合适的标号

反设被约束的行共 $m^{5-o(1)}$ 条，每条行只留一个标号和一份公式。取
$$
   0<\delta<\min(\beta/4,\xi/4,(1-\rho)/4),
          \quad\kappa=\delta/4,\quad \lambda=\kappa/4.
$$
先按 [2296](2296_prediction_budget_with_polynomial_coefficient_bit_length.md#s2) 的整行预测结论去掉少一固定幂的行。下面只需该结论容纳三种固定长度的预测。第一种只走两次，第二种用 [2297](2297_alternating_rows_in_a_recovery_tree.md#s3) 的树，取 $\epsilon=\xi/4$，第三种用 [2296 第 4 节](2296_prediction_budget_with_polynomial_coefficient_bit_length.md#s4) 的两臂。对费用和误差用小于 $\min(\gamma/4,\xi/8,\kappa/16)$ 的固定指数余量。整行数的容差可取这份余量的一半。

按 $s_q$ 的二进档取一档保留完整主幂，沿子列记费用为 $m^{u+o(1)}$。由 (1) 有 $u+\rho\le1-\xi$。这一档至多 $m^{3-\beta-u+o(1)}$ 个标号。每个标号的行按 $\lceil m^{2+u+\delta}\rceil$ 条一组切开，舍弃各自的零头。损失至多 $m^{5-\beta+\delta+o(1)}$ 条。每个整组单列为新标号，私有表照抄。由行总数，新标号总费用至多 $m^{3-\delta+o(1)}$，仍有 $m^{5-o(1)}$ 条行。删去每行至多一个不便反解的交点位置。

<a id="s3"></a>

## 3　同一点上的集中

若某面旗所在的点接到至少 $m^{\lambda/4}$ 条与这面旗的行同标号的行，称其为重旗。重旗总数少一固定幂。否则有 $m^{6-o(1)}$ 面重旗，取一标号使其重旗数与该标号行数之比至少为 $m^{1-o(1)}$。在这一标号的重旗图中，原来每个出现的点度至少 $m^{\lambda/4}$。剥至行长至少 $m^{1-o(1)}$、点度至少 $m^{\lambda/4}/4$，两侧都用初始平均度的四分之一即可。

给任一余行的两锚点和该标号的私有表，就能先知道这条行上的所有点，再通过这些点和单约束恢复 $m^{1+\lambda/4-o(1)}$ 条不同余行。不同交点不会带到同一条其他行。费用至多 $s_q+2B$，比一次少固定幂，违反预留的整行上界。故可删去重旗，然后剥至两侧最小度数均为 $m^{1-o(1)}$，保留 $m^{6-o(1)}$ 面旗。

<a id="s4"></a>

## 4　沿不同的点集中到同一个标号

在所剩图上，对每条行 $I$ 和每个标号 $q$，看从 $I$ 换到该标号其他行 $X$ 的选择数。若超过 $m^\lambda$，先将这些有向转移标记。标记的有向转移总数少于 $m^{7-\sigma'}$，某个 $\sigma'>0$ 固定。

否则取一档，使该档选择数为 $m^{a+o(1)}$，$a\ge\lambda$，转移共 $m^{7-o(1)}$ 次。按到达标号 $q$ 分，所有到达行按其自己的标号合计至多 $m^{5+o(1)}$ 条。因此可选一个标号使该档的转移次数除以该标号到达行数至少为 $m^{2-o(1)}$。把到达行当 [2297](2297_alternating_rows_in_a_recovery_tree.md#s1) 的 $\mathcal X$，起行当 $\mathcal I$。在这些转移中剥至两侧最小度分别是 $m^{2-o(1)},m^{a-o(1)}$，各自的最大度上界有同样的指数。因重旗已删，每个普通行的单个交点至多带到 $m^{\lambda/4}$ 条该标号行。

于是 [2297 式 (3)](2297_alternating_rows_in_a_recovery_tree.md#s3) 要求 $\mathcal X$ 的行数指数至少 $3+a-\rho$。但是整组的行数指数为
$$
                       2+u+\delta\le3-\rho-\xi+\delta.
$$
二者相差固定幂，矛盾。上述两次反证都可在任意趋于完整主幂的违例子列上进行，故得到固定的幂次节省。

<a id="s5"></a>

## 5　回到两条路径

在 [2290](2290_three_switches_and_two_sided_label_conditioning.md#s1) 的筛选外，再禁用全部已标记的转移及其反向。给定一条有向转移的无条件质量至多为 $m^{-7+o(1)}$，这是均匀起行和两次选邻点的乘积。任意固定步处的边际至多增加亚幂倍。所以加上这些禁止后，任一固定长路径的损失仍趋零。无需对新核重新归一。

每步的指定标号质量上界现在是 $m^{-2+\lambda+o(1)}$，两个方向都成立。用 [2296 第 4 节](2296_prediction_budget_with_polynomial_coefficient_bit_length.md#s4) 的窗口和末行概率 $w=m^{-4-\rho-\kappa/4}$，将内部标号抽样概率改回 $p=m^{-2+\kappa}$。每个内部位置的期望费用至多 $m^{1-\delta+\kappa+o(1)}$，相对 $p$ 的指定标号余量仍是 $3\kappa/4$。故 [2291](2291_two_paths_spend_less_than_a_linear_seed_budget.md#s3) 的二阶矩及 [2292](2292_cubic_total_cost_for_one_constraint_per_row.md#s3) 的恢复给出矛盾。定理成立。若 $B s_q$ 只知至多 $m^{1+o(1)}$，第 4 节使用的固定余量未必存在。
