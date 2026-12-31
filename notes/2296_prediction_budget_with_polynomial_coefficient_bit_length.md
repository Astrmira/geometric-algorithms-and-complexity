# 2296　自由量按位数收费，整行预测保留四次以下的总费用界

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2295](2295_wide_bins_and_integer_digit_sums.md) · [2285](2285_rational_subspace_cost_for_early_prediction.md) · [2292](2292_cubic_total_cost_for_one_constraint_per_row.md) · [有限核验](../experiments/handbook_20261223/wide_digit_bins_alternating_masks_and_power_precision_rank.py)

<a id="main"></a>

<a id="s1"></a>

## 1　扩大系数预算

假设 [2252](2252_batch_activation_of_early_rows_requires_cubically_many_batches.md#s1) 的短横坐标临界情形。固定 $0\le\rho<1$，$1\le B=m^{\rho+o(1)}$。把 [2285](2285_rational_subspace_cost_for_early_prediction.md#s1) 中公共输入和各批私有输入的费用均改为
$$
                      s(U)=B(1+\dim U)+H(U).
$$
要求每份费用至多 $m^{1-\gamma}$，$0<\gamma<1-\rho$ 固定。公式的分子、分母整系数一范数之和至多 $\exp(B m^{o(1)})$。预测误差仍至多 $\tau\exp(m^{1-\gamma})$。公共参数表长度为 $m^{o(1)}$。允许有界次数，也可事先给一个含 $m^{o(1)}$ 个固定实数的字典，公式中的多项式直接改为该字典的整数线性组合。任意固定次相乘只须预先展开所有用到的字典乘积，数目仍是亚幂。

对于给一条行一个线性组合，排除小系数的阈值仍用 [2289 式 (1)](2289_recovering_a_row_from_one_linear_constraint_and_one_point.md#s1)。在该式中也使用上述扩大后的系数预算。

**定理。** 对任意固定 $\beta>0$，下列两个结论成立。

* 若私有总费用至多 $m^{4-\beta}$，全部预测点的并至多有 $m^{5-\sigma}$ 个。因而全部可预测整行也少一固定幂。
* 若私有总费用至多 $m^{3-\rho-\beta}$，全部能以一个线性组合约束的行的并至多有 $m^{5-\sigma}$ 条。

这里 $\sigma>0$ 固定，允许两条取不同常数。对任意给定的 $\eta>0$，先去掉少一固定幂的点和行，在剩余对象上，费用 $s$ 的任意一批输入分别至多能预测 $s m^{1+\eta}$ 个点、$s m^\eta$ 条整行、约束 $s m^{2+\rho+\eta}$ 条行。公共输入只付一次且可以在删除前指定。

<a id="s2"></a>

## 2　点和整行

先考虑一份费用至多 $m^{1-\alpha}$ 的表，误差至多 $\tau\exp(m^{1-\alpha})$，其中 $0<\alpha<1-\rho$ 固定。若已知 $m^{5-o(1)}$ 个点，照 [2285 第 2 节](2285_rational_subspace_cost_for_early_prediction.md#s2)，丢开最前面 $\lceil m^{1-\alpha/2}\rceil$ 个晚层，再用预测值计算每层一份真实三元组的弦高。真实横距比仍为 $\exp(m^{o(1)})$，误差安全。弦高之间可以保证至少逐个翻倍。每份弦高只涉及固定个预测式，分子分母的系数仍在 $\exp(B m^{o(1)})$ 以内。由 [2295 式 (4)](2295_wide_bins_and_integer_digit_sums.md#s2) 和该文第 3 节，它们共至多有
$$
                    m^{o(1)}(H(U)+B\dim U)
                           \le m^{1-\alpha+o(1)}
$$
个，矛盾。这里只需原来的亚幂位晚层间隔，不必特地把晚层数减少 $B$ 倍。

在 [2263](2263_predicting_early_points_in_many_batches.md#s2) 的合并和激活论证中，将批大小换成费用，直和费用次可加。普通插值只需先前的预测值，不添任意新输入。固定轮数只使系数位数乘亚幂，误差指数仍比一次少固定幂。一次预测界已经证得，故该文三次以下批数界成立。再用 [2282](2282_packing_small_batches_at_the_exact_input_exponent.md#s1) 的装批，得四次以下总费用界。若整行的并达到完整主幂，按总旗数和最大点度，其点的并也达到完整主幂。单批点数与整行数的证明用 [2282 第 2、3 节](2282_packing_small_batches_at_the_exact_input_exponent.md#s2)，原样以费用代替长度即可。

<a id="s3"></a>

## 3　给标号和末行分别增加一笔费用

单约束的证明沿用 [2292](2292_cubic_total_cost_for_one_constraint_per_row.md#s2)。令
$$
                 0<\kappa<\min(\beta/2,(1-\rho)/5).
$$
第一个开销来自逐标号处理。若从一条原行可换到超过 $m^{\rho+\kappa/4}$ 条尚留的该标号其他行，且交点在到达行上可用于反解，就记录这条原行，取出这些到达行。记录 $a$ 条时，整份私有费用至多 $s_q+2aB$，所以不能记录到 $\lceil s_q/B\rceil$ 次。否则费用至多 $5s_q$，已取出的行却超过 $(s_q/B)m^{\rho+\kappa/4}$，违反第 2 节的整行上界，容差取 $\kappa/8$。共删去至多 $5m^{\kappa/8}\sum_q s_q$ 条行。

第二个开销出现在 [2291](2291_two_paths_spend_less_than_a_linear_seed_budget.md#s1) 的末行。两臂各内部位置的标号和每条末行入样概率改成
$$
               p=m^{-2+\rho+\kappa},\qquad
               w=m^{-4-\rho-\kappa/4}.
$$
内部位置期望费用至多 $p\sum_q s_q\le m^{1-\beta+\kappa}$，每臂末行的期望费用至多 $2Bwm^{5+o(1)}=m^{1-\kappa/4+o(1)}$。下面核对碰撞。

<a id="s4"></a>

## 4　把三步窗口放长

在 [2290](2290_three_switches_and_two_sided_label_conditioning.md#s1) 的半步递推中，指数 $b$ 距五的差在每步至少缩小为原来的 $4/5$，先忽略固定容差。故可取固定步数 $h$，再取每次足够小的固定容差，使指定窗口末行的质量至多 $m^{-5+\kappa}$，总筛选损失仍趋零。只给内部标号时，每个指定位置的正向、反向概率上界均为 $m^{-2+\rho+\kappa/4+o(1)}$，相对 $p$ 节省 $3\kappa/4$ 的指数。

仍取 $l_0=\lceil 10/\kappa\rceil$，把每臂长度改成 $r=h(l_0+2)$。若指定的内部位置数 $l\ge l_0$，多出的余量已够再付末行的 $4+\rho+\kappa/4$。否则存在 $h-1$ 个相邻未指定位置，用 $h$ 步窗口连接两端，末行的余量至少为 $1-\rho-5\kappa/4$。所以 [2291 式 (2)](2291_two_paths_spend_less_than_a_linear_seed_budget.md#s2) 及其二阶矩证明仍成立。得到总费用至多 $m^{1-\kappa/8}$ 的一批输入，按 [2292 第 3 节](2292_cubic_total_cost_for_one_constraint_per_row.md#s3) 恢复完整主幂条整行，矛盾。

由总预算到单批照旧反复取出违例行。单约束界中额外的 $\rho$ 来自第 3 节第一个开销。下一步要改进的是这项。
