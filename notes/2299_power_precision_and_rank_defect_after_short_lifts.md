# 2299　把随机相位的精度提高到幂次位，相对秩误差也降到负幂

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2298](2298_concentrated_labels_and_the_extra_bit_factor.md) · [2294](2294_any_two_positions_recover_two_independent_letters.md) · [2262](2262_rank_after_short_combinations_and_edge_directions.md) · [有限核验](../experiments/handbook_20261223/wide_digit_bins_alternating_masks_and_power_precision_rank.py)

<a id="main"></a>

<a id="s1"></a>

## 1　系数表仍短，受检关系可以很长

沿用 [2252](2252_batch_activation_of_early_rows_requires_cubically_many_batches.md#s1) 的假设。固定 $0<\rho<1$，令 $B=m^\rho$。给 $k$ 个随机位置，要求
$$
                         Bk\le m^{1-\xi},\qquad \xi>0\text{ 固定}.
$$
位置可全是点，也可全是行。点取自己的纵坐标，行各有预定两锚点。可另给 $O(k)$ 个预先指定的实数，要求相位同步到零。选定长度 $b=m^{o(1)}$ 的公共实数表 $\theta$。在行的情形也可用 [2294](2294_any_two_positions_recover_two_independent_letters.md#s1) 的整行伸缩读法。每个版本在本点或两锚点上的系数是 $\theta$ 的整数线性组合，版本系数行的一范数至多 $e^M$，$M=m^{o(1)}$。版本总数为多项式量。

取 $H=B$ 和 $J=100(b+1)H$。只删去少一固定幂的位置，再均匀无放回抽取。以如下失败概率为上界，任意短近似关系中，每个抽中位置对应的每个实际系数都小于 $e^{-J}$。这里取绝对值，关系允许用各锚点或抽中点及预给输入，系数是 $\theta$ 上一范数至多 $e^{10H}$ 的整数行，关系误差至多 $\tau e^J$。可给 $\theta$ 添加一。对任意固定 $\eta>0$，失败概率上界为
$$
 \begin{array}{ll}
       k^2 B m^{-4+\eta+o(1)}                & \text{抽点},\\
       k^2 B^2 m^{-3+\eta+o(1)}              & \text{抽行},\\
       k^2 B m^{-3+\eta+o(1)}                &
             \text{抽行且 } B^2k\le m^{1-\xi'}\text{，某个固定 }\xi'>0 .
 \end{array}                                                        \tag{1}
$$
证明如 [2293](2293_simultaneous_anchor_relations_on_random_rows.md#s1)，给定其余位置和预给输入，费用 $O(Bk)$。抽点时把系数绝对值至少 $e^{-J}$ 的一项移到另一边相除，再用 [2296](2296_prediction_budget_with_polynomial_coefficient_bit_length.md#s1) 的点数界。误差指数增到 $2J$ 仍有固定余量。抽行时用该文的单约束界，在第三种范围内用 [2298](2298_concentrated_labels_and_the_extra_bit_factor.md#s1)。删除可在预给附加输入以前完成。若附加输入量为 $k m^{o(1)}$，右边只多亚幂倍。

<a id="s2"></a>

## 2　存数的位数和素数的位数分开取

在 [2265](2265_prescribed_phases_at_points_with_pinned_inputs.md#s1)、[2294](2294_any_two_positions_recover_two_independent_letters.md#s2) 中取上述 $H,J$。同步引理 [2259](2259_prescribing_separated_phases_with_one_real_parameter.md#s1) 只需要 $H$ 足够大，没用到亚幂上界。所有受检频率组合在每点或每行的两锚点上给出的整数行都满足第 1 节的要求。目标误差可取 $e^{-H}$，同时 $|t|\tau\le e^{-3H}$。

取 $L=m^{o(1)}$ 满足 $M+\ln m=o(L)$，可选定素数 $p$ 及整数 $r$ 使
$$
       e^L\le p\le e^{2L},\qquad r=\lfloor B/(4L)\rfloor,\qquad
                  B/5\le r\ln p\le B/2 .                          \tag{2}
$$
此处 $\rho>0$，故 $r\to\infty$。选素数时所避开的非零整数虽有 $O(bH)$ 位，但全部位数之和仍为 $m^{O(1)}$。所以 [2260](2260_simultaneous_prime_alphabet_without_a_known_prefix.md#s2) 的素数计数仍足够。[2294 式 (1)](2294_any_two_positions_recover_two_independent_letters.md#s1) 中二阶行列式保留非零的证明不变。抽点时取 [2265](2265_prescribed_phases_at_points_with_pinned_inputs.md#s1) 中绝对值在 $[1,e^M]$ 的倍数版本。

照 [2266](2266_systematic_and_zero_positions_in_one_modular_table.md#s2)、[2294](2294_any_two_positions_recover_two_independent_letters.md#s3) 舍入 $p^r tY$ 并模 $p^r$。因为 $p^r e^{-H}\le e^{-B/2}$，各读法现在满足
$$
                      AX=p^r C+p^{r-1}P+E,\qquad
                          \|E\|_{\max}\le 3e^M+3.                  \tag{3}
$$
$P$ 给出模 $p$ 的目标行，$A$ 可为任意一批已允许的短整数读法。抽行时任意两点仍能读出两个字母。读出除数改为 $p^{r-1}$，总舍入误差至多 $2kp(3e^M+3)<p^{r-1}/2$。

<a id="s3"></a>

## 3　可以随意给边附加模素数的方向

对 (3) 的多项式条读法，取任意多项式维整向量 $v_e$ 放到各行上，另取任意多项式行数的整数行变换 $R$，向量及行变换的系数所需位数至多 $m^{\alpha+o(1)}$，$0\le\alpha<\rho$。二者可在编码以后选。用 [2262](2262_rank_after_short_combinations_and_edge_directions.md#s2) 的记号，有
$$
 \boxed{\quad
   \operatorname{rank}_{\mathbb F_p}[RA^v,RP^v]\le
       (1+m^{\alpha-\rho+o(1)})\operatorname{rank}_{\mathbb Q}RA^v.
       \quad}                                                       \tag{4}
$$
因为 [2262 式 (1)](2262_rank_after_short_combinations_and_edge_directions.md#s1) 的 $\ln K$ 只用 $[RA^v,RE^v]$ 的列长，至多为 $m^{\alpha+o(1)}$，而 $(r-1)\ln p\ge B/6$。特别是 $\alpha=0$ 时，$v_e$ 和 $R$ 可用任意模 $p$ 系数的普通整数代表。右边仍取这些代表所成矩阵在有理数域上的秩。

若右边的有理秩至多 $m^{\rho-\alpha-\epsilon}$，$\epsilon>0$ 固定，则可直接去掉括号中的误差。只有在 $RA^v$ 模 $p$ 本身没有降秩时，这才推出 $RP^v$ 模 $p$ 不增加秩。这里允许近乎一次幂的存数位数，但相应需要减少独立字母数量。
