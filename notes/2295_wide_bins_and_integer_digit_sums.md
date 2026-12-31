# 2295　系数允许多项式位数时，分子分母按宽档一起计数

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2284](2284_one_height_charge_for_lacunary_integral_forms.md) · [有限核验](../experiments/handbook_20261223/wide_digit_bins_alternating_masks_and_power_precision_rank.py)

<a id="main"></a>

<a id="s1"></a>

## 1　把子集和换成整数字串

用 [2284](2284_one_height_charge_for_lacunary_integral_forms.md#s1) 的有理子空间 $U$、维数 $r$、对数余体积 $H(U)$ 和 $z\in U$。整数行 $a_i$ 满足 $\|a_i\|_2\le e^L$。取整数 $b\ge2$，若
$$
            0<|a_1z|,\qquad |a_{i+1}z|\ge b|a_i z|,
$$
则
$$
              k\ln b\le H(U)+r\big(L+\ln(2kb+1)\big).              \tag{1}
$$
只须将 [2284](2284_one_height_charge_for_lacunary_integral_forms.md#s1) 的子集和换成数字 $0,\ldots,b-1$ 的所有 $b^k$ 个线性组合。两串最末相异项的贡献至少为该项绝对值，此前各项即使差都取到 $b-1$ 仍严格小于它。在最大行列式坐标中，每个坐标绝对值至多 $k(b-1)$。余下证明不变。

<a id="s2"></a>

## 2　一个商的所有数量级

取 $B\ge1$，有不超过 $m^{O(1)}$ 个非零的商
$$
                     w_i=\frac{a_i z}{d_i\theta},
$$
其中 $\theta$ 为长度 $t$ 的公共实向量，$a_i,d_i$ 为范数至多 $e^B$ 的整数行。将分子、分母各按 $\ln|\cdot|$ 所在的半开区间 $[jB,(j+1)B)$ 分档。不管实际分母多小，占用的分母档数至多为
$$
                         O\big(t(1+\ln m/B)\big).                  \tag{2}
$$
占用的分子档数至多为
$$
                O\big(H(U)/B+r(1+\ln m/B)\big).                   \tag{3}
$$
分别按档号奇偶分组，每个占用档取一个，相邻代表的绝对值之比超过 $e^B$，故对 $b=\lfloor e^B\rfloor$ 用 (1)。分母处用整个 $\mathbb R^t$，无需高度项。

每对分子分母档给出长度至多 $2B$ 的对数区间。故若各商按绝对值排列以后至少逐个翻倍，其数量至多为
$$
             O\left(t(1+\ln m/B)
                 \left[H(U)+r(B+\ln m)\right]\right).              \tag{4}
$$
当 $t=m^{o(1)}$ 时，这是 $m^{o(1)}(H(U)+rB)$。直接数分子与分母各自的二进档再相乘，会给 $r$ 多乘一个 $B$，此处通过同时放宽两边的档距省下了它。

<a id="s3"></a>

## 3　参数的有界次多项式

若分子为 $\theta$ 的有界次多项式对 $z$ 的线性组合，分母也是这样的多项式，所有整系数一范数之和至多 $\exp(B m^{o(1)})$，且 $\theta$ 的长度为 $m^{o(1)}$，仍有上述最后一条估计。把分母作用的向量换成所用单项式表，分子作用的向量换成这些单项式乘 $z$ 的直和。维数、对数余体积至多各乘 $m^{o(1)}$，再相应放宽 $B$。允许 $\theta$ 的实际数值无界，$1\le B\le m^{O(1)}$。
