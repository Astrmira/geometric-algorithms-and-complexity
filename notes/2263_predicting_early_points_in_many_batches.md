# 2263　给每批任意实数作输入，仍然需要至少立方多批

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2252](2252_batch_activation_of_early_rows_requires_cubically_many_batches.md) · [1929](1929_the_early_seed_exponent_at_five_quarters_for_short_abscissae.md) · [有限核验](../experiments/handbook_20261223/random_early_points_pinned_inputs_and_reversible_groups.py)

<a id="main"></a>

<a id="s1"></a>

## 1　从激活改成直接预测

在 [2252](2252_batch_activation_of_early_rows_requires_cubically_many_batches.md#s1) 的设定中固定 $0<\gamma<1$。预先指定 $m^{o(1)}$ 个公共实数 $\theta$，可含描述横坐标的参数。固定次数上限 $d$ 和位数、误差指数上限 $H=m^{o(1)}$。一批取至多 $m^{1-\gamma}$ 个任意实数 $Z_j$，若一个点 $p$ 满足
$$
  \left|y_p-\frac{\sum_j P_{pj}(\theta)Z_j}{D_p(\theta)}\right|
                    \le e^H\tau,\qquad D_p(\theta)\ne0,             \tag{1}
$$
就说这一批可预测该点。这里各多项式为整系数，次数至多 $d$，系数绝对值至多 $e^H$。可给 $Z$ 表添一项常数一。分母只要求非零。每一项的多项式均可以按要预测的点选择。

**定理。** 对任意固定 $\beta>0$，至多 $m^{3-\beta}$ 批在 $G$ 中所能预测的点的并至多有 $m^{5-\sigma}$ 个，$\sigma>0$ 固定。因而对任意固定 $\eta>0$，能去掉至多 $m^{5-\sigma'}$ 个点，使剩下的点中**任意一批**可预测的点至多 $m^{2+\eta}$ 个，$\sigma'>0$ 固定。

可预测点数的第二个结论先选余集，随后才选输入与公式。它允许不同批给同一个点不同的预测。

<a id="s2"></a>

## 2　核对两处需要修改的地方

第一，若 $m^{1-\gamma'}$ 个输入就给出 $G$ 中 $m^{5-o(1)}$ 个不同点的 (1)，其中 $\gamma'>0$ 固定，按 [1929 第 4 节](1929_the_early_seed_exponent_at_five_quarters_for_short_abscissae.md#early) 取晚层，间隔指数大于误差指数及横距比对数的充分大常数倍。每层用一个真实三元组，换成预测值，弦高绝对值仍在原区间的半倍到两倍之间。每个新弦高是上述输入的线性组合，分子系数与共同分母仍为公共参数的有界次整系数多项式，位数 $m^{o(1)}$。由 [1435](1435_sharp_counts_of_doubling_values_of_integer_linear_forms_and_their_quotients.md#main)，分子最多占 $m^{1-\gamma'+o(1)}$ 个二进档，分母最多占 $m^{o(1)}$ 档，商不可能给出 $m^{1-o(1)}$ 个分离的值。

第二，从任意两份已知点的并继续激活一轮，所有所得点仍能用两份输入的拼接给出 (1)，允许增加次数、位数与误差指数。具体地，从同一行两个点插值得出第三点，点的误差上界在加上 $O(\tau)$ 后至多乘常数倍横距比。固定轮数内仍为 $\tau\exp(m^{o(1)})$。每个点只经过一棵大小有界的插值树，清分母后的次数有界，位数也仍为亚幂。

现完整地沿用 [2252 第 2、3 节](2252_batch_activation_of_early_rows_requires_cubically_many_batches.md#s2)。第 $i$ 次的集合族改成从至多 $2^i$ 批原预测点的并出发再走 $i$ 轮，取所知点集的子集。若相邻覆盖数的指数 $x<\gamma/2$，合并各批的输入即违反上面的第一点。所余论证只用两份取并后可以再激活一轮、[1929 式 (1)](1929_the_early_seed_exponent_at_five_quarters_for_short_abscissae.md#density) 和两条固定早行间的中间行数界。这两条图本身的性质没有改变。故在 $x\le3-\beta$ 时同样得到矛盾，第一结论成立。

最后反复去掉一批能预测的超过 $m^{2+\eta}$ 个剩余点。可假设 $0<\eta<1$，最多用 $m^{3-\eta+o(1)}$ 批。用第一结论取 $\beta=\eta/2$ 即得第二结论。
