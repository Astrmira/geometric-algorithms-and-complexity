# 2332　平方门槛允许同一数域，次数可以增长

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2331](2331_the_square_threshold_for_rowwise_rational_positions.md) · [有限核验](../experiments/handbook_20261223/number_field_ratios_partial_covers_and_rowwise_moments.py)

<a id="main"></a>

<a id="s1"></a>

## 1　读数来自怎样的数域

用 [2331](2331_the_square_threshold_for_rowwise_rational_positions.md#s1) 的固定早图、$\alpha,H,B,L$ 及该文式 (1)。给一个共同的实代数数 $\theta$，它的本原不可约整多项式次数至多 $D=m^{o(1)}$，对数一范数至多 $H$。每面旗可以用自己的
$$
                         P(\theta)/Q(\theta)
$$
代替短有理数。两式都是整多项式，次数至多 $D$、对数一范数至多 $H$，实际分母不为零。所有这些数据可随 $m$ 改变。

**结论。** [2331](2331_the_square_threshold_for_rowwise_rational_positions.md#s1) 的逐行原点和单位版本，以及该篇第 2 节的齐次版本都仍成立。特别地，若 $H=m^{o(1)}$、$B\ge m^{1-o(1)}$，则全局读横坐标或斜率只能读出 $m^{2+o(1)}$ 个标号。这里的数域必须能共同选取。

<a id="s2"></a>

## 2　先核对任意大小的子式

设 $F$ 为上述最小多项式，次数 $d$、首项系数 $a$。设整多项式 $G$ 次数至多 $N$、对数一范数至多 $W$，且 $G(\theta)\ne0$。有
$$
 \left|\ln |G(\theta)|\right|\le
           C(d+1)\big(W+N(H+1)+1\big).                            \tag{1}
$$
上界由每个共轭根的模至多 $1+e^H$ 得到。下界用非零整数
$$
              \operatorname{Res}(F,G)
                      =a^{\deg G}\prod_{F(\theta_j)=0} G(\theta_j)
$$
并给其余各因子用同一上界。还可将 $G$ 改写为 $a^{-N}G_0$ 在 $\theta$ 处的值，$\deg G_0<d$，对数一范数至多 $W+O(N(H+1))$。确实，从最高项开始，每步先乘 $a$，再减去适当单项式乘 $F$ 抵消原最高次，最后补足 $a$ 的乘数。每步使一范数至多乘 $2e^H$。若一整行共用分母，就用同一个 $N$ 处理其分子分母。

特别地，设 $s=m^{O(1)}$，有一张在 $\theta$ 处取值的矩阵，每行所有系数用同一整多项式作分母，分子分母次数至多 $m^{o(1)}$，对数一范数至多
$$
                           H_0=(H+\ln(2m))m^{o(1)}.
$$
任取阶数至多 $s$ 的非零子式，先按行清分母，行列式分子与分母次数至多 $s m^{o(1)}$，对数一范数至多 $s H_0$，这里和下文可放宽亚幂因子。由 (1)，其实际模及倒数至多 $\exp(s H_0)$。再将次数降回 $d$ 以下，分子分母对数一范数仍至多 $sH_0$。同一组主元列产生的所有列替换小式，可以用同一份行分母和同一个降次幂。若各步提前分别取互不共用的分母，再估统一分母，可能会无端多付一个 $s$。

<a id="s3"></a>

## 3　沿用有理插值

记 $T=\min(B,L)$。在 [2331 第 3 节](2331_the_square_threshold_for_rowwise_rational_positions.md#s3) 中以 $\mathbb Q(\theta)$ 作系数域。每次插值只处理二阶小式，依 (1) 给出放大因子 $\exp(H_0)$。每个读数展开有 $m^{o(1)}$ 个节点，可先作为不定元的有理函数逐层清分母，次数和位长按各节点相加，最终每行的次数至多 $m^{o(1)}$，对数一范数至多 $H_0$。实际真分母均非零。

[2331 第 4 节](2331_the_square_threshold_for_rowwise_rational_positions.md#s4) 所用 $s$ 的固定倍仍有 $s H_0=o(T)$。用第 2 节估计主元修正量，并对核参数式降次，得到系数次数至多 $D$、对数一范数至多 $s H_0$。限制原读法时，可用核的主元行列式和该读法自己的行分母作公分母。对每个非主元分量，相应核系数由同一组主元的列替换给出，故位长预算不变。

按真实嵌入把限制后的系数行视作实向量，[2326](2326_propagating_bounded_spans_along_incidence_walks.md#s4) 给出同一个固定维空间。最后从若干基向量读全部选中的位置，只算固定阶小式。将 $\theta$ 自身加到最终的实参数表，整式次数至多 $m^{o(1)}$，对数一范数至多
$$
               (H+\ln(2m))m^{1-b/4+o(1)}\le T m^{-\xi+o(1)} .
$$
[2318](2318_growing_shared_parameter_lists_for_two_coordinate_predictions.md#s1) 的次数损失可以吸收，矛盾。整个证明中只有一次需要给增长阶数的主元小式估计模和降次。
