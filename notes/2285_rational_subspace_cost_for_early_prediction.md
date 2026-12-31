# 2285　用有理子空间的维数加高度付费，误差指数也可接近一次幂

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2282](2282_packing_small_batches_at_the_exact_input_exponent.md) · [2284](2284_one_height_charge_for_lacunary_integral_forms.md) · [有限核验](../experiments/handbook_20261223/packed_inputs_rational_heights_and_torus_returns.py)

<a id="main"></a>

<a id="s1"></a>

## 1　允许整张表只满足少数自由度

用 [2282](2282_packing_small_batches_at_the_exact_input_exponent.md#s1) 的预测模型。公共参数 $\theta$ 仍有 $m^{o(1)}$ 个。现在一份输入是任意有限长度实向量 $Z$，它属于一个任意选取的有理子空间 $U$，记费用
$$
                         c(U)=1+\dim U+H(U)
$$
其中 $H$ 用 [2284](2284_one_height_charge_for_lacunary_integral_forms.md#s1)。向量长度本身不受限制。公共线性输入表 $W$ 也可按此方式付费，并固定整份表的值。对每一点作如下预测
$$
   \left|y_p-\frac{\sum_i P_i(\theta)Z_i+\sum_j Q_j(\theta)W_j}
                              {D(\theta)}\right|
                 \le \tau\exp(m^{1-\gamma}),\qquad D(\theta)\ne0.   \tag{1}
$$
各多项式的次数有固定上限，所有分子多项式及分母的整数系数绝对值之和至多 $\exp(m^{o(1)})$。预算统一，不同点的公式可不同。公共表费用和每批私有费用各至多 $m^{1-\gamma}$，其中 $0<\gamma<1$ 固定。

**定理。** [2282](2282_packing_small_batches_at_the_exact_input_exponent.md#s1) 的三项结论仍成立，各批长度换成 $c(U)$。即私有费用之和比四次少一固定幂时，预测点的并少一固定幂。固定公共表后，删去少一固定幂的点与行，则每批的典型点数至多 $m^{1+\eta}c(U)$，典型整行数至多 $m^\eta c(U)$，其中 $\eta>0$ 任意固定。两项结论均对所有私有空间、维数、环境长度和其上的实际输入同时成立。

<a id="s2"></a>

## 2　一次预测不可能达到完整主幂

把公共部分与私有部分先取直和。假定整份表费用至多 $m^{1-\alpha}$、误差至多 $\tau\exp(m^{1-\alpha})$，$\alpha>0$ 固定，能预测 $m^{5-o(1)}$ 个点。依 [1929 第 4 节](1929_the_early_seed_exponent_at_five_quarters_for_short_abscissae.md#early) 取晚层，间隔参数用亚幂即可，至少有 $m^{1-o(1)}$ 层。去掉头 $\lceil m^{1-\alpha/2}\rceil$ 层，余下各层的弦高下限都大于 $\tau\exp(2m^{1-\alpha})$。横距比为 $\exp(m^{o(1)})$，故每层取一个指定三元组，用预测值计算的弦高绝对值仍在原区间的半倍至两倍之间。

将这些弦高同时写成分子除以分母。用横坐标短式及 (1)，每份分母都是 $\theta$ 的有界次整系数多项式，系数绝对值之和至多 $\exp(m^{o(1)})$。分母的模只占 $m^{o(1)}$ 个二进档，见 [1435](1435_sharp_counts_of_doubling_values_of_integer_linear_forms_and_their_quotients.md#main)。故可取到同一档内 $m^{1-o(1)}$ 份分母。不必为每个分母另付一次分子的高度。

相应分子是若干条整数行作用在同一份向量上。该向量由 $Z$（已含公共表）乘各个所需单项式后拼接而成，所以落在 $m^{o(1)}$ 份 $U$ 的直和中。总维数和高度均为 $m^{1-\alpha+o(1)}$ 以内，每条整数行的二范数不超过一范数，至多 $\exp(m^{o(1)})$。晚层的间隔保证这些分子绝对值至少逐项翻倍，与 [2284 式 (1)](2284_one_height_charge_for_lacunary_integral_forms.md#s1) 矛盾。

<a id="s3"></a>

## 3　合批和激活只用直和

沿用 [2263 第 2 节](2263_predicting_early_points_in_many_batches.md#s2)。任何固定轮数的同行两点插值仍然只线性使用拼接后的输入。每步作固定次加、乘和清分母，系数一范数只取固定次幂，误差倍率乘 $\exp(m^{o(1)})$。因此可把 $\alpha$ 略微减小再用第 2 节。第 2 节顶替 [2263](2263_predicting_early_points_in_many_batches.md) 的一次预测界以后，该文的三次批数下界照用，成批输入的代价只需满足每一整批的直和费用比一次少固定幂。

再按 [2282 第 1 节](2282_packing_small_batches_at_the_exact_input_exponent.md#s1) 合并小批。私有直和的费用不超过各私有费用的和，每份只需一份 $W$。故总预算、反复删除及四步路论证都不变。这里从未要求把 $U$ 中的向量先换成一组具有统一短分母的独立坐标。
