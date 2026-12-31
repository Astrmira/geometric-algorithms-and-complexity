# 2259　短整系数线性形式分出的刻度，可以由一个实参数同时指定相位

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2258](2258_many_pairs_recover_one_common_height.md) · [1435](1435_sharp_counts_of_doubling_values_of_integer_linear_forms_and_their_quotients.md) · [有限核验](../experiments/handbook_20261223/common_heights_phase_synchronization_and_modular_rank.py)

<a id="main"></a>

<a id="s1"></a>

## 1　只须查短关系

以 $\|x\|_{\mathbb T}$ 表示到最近整数的距离。取 $D\ge1$，$H\ge 10\ln(10D)$，$T>0$。令 $L=\lceil e^{2H}\rceil,\ r=8D$。给 $w,v\in\mathbb R^D$。假设对任意 $n\in\mathbb Z^D$ 有
$$
 \|n\|_\infty\le rL,\quad |n\cdot w|\le e^{-H}/T
               \quad\Longrightarrow\quad \|n\cdot v\|_{\mathbb T}\le1/6 .
                                                                        \tag{1}
$$
则存在 $|t|\le r T e^{3H}$ 使
$$
                  \max_a\|t w_a-v_a\|_{\mathbb T}<e^{-H}.            \tag{2}
$$

**证明。** 令 $P(x)=|L^{-1}\sum_{j=0}^{L-1} e^{2\pi\mathrm i jx}|^{2r}$。其 Fourier 系数非负，最高频率小于 $rL$，在零处等于一。零频率系数至少 $1/(100rL)$，在 $\|x\|_{\mathbb T}\le1/(100rL)$ 内把指数和的实部作下界即可。归一到均值一，得到 $P_0$。则
$$
 \|P_0\|_\infty\le100rL\le e^{3H},\qquad
 P_0(x)\le e^{3H-2rH}\quad(\|x\|_{\mathbb T}\ge e^{-H}),
$$
第二式用几何和。令 $t$ 为 $r$ 个独立均匀分布在 $[-Te^{3H},Te^{3H}]$ 上的数之和。考察
$$
                     \mathbb E\prod_{a=1}^D P_0(tw_a-v_a).
$$
其常数项为一。由 $r$ 为偶数，$t$ 的特征函数是非负实数。在 (1) 涉及的频率上，移相后的实部也非负。其余频率处特征函数至多 $e^{-2rH}$，而全部展开系数的绝对值和至多为 $e^{3DH}$。所以期望超过 $1/2$。若对每个 $t$ 都至少有一项距离不小于 $e^{-H}$，整个乘积至多 $e^{3DH-2rH}<1/2$。得证。

<a id="s2"></a>

## 2　把所有可能互相抵消的层对去掉

用 [2258](2258_many_pairs_recover_one_common_height.md#s1) 的 $z_i,\lambda_e,\rho$。这一节只需要 (2) 中的表示、各层间距和边总数至多 $m^{O(1)}$。取
$$
                    M+\ln m=o(H),\qquad H=o(G).
$$
可保留 $m^{1-o(1)}$ 层，使得对**任意**一组实数 $|\theta_i|\le1$，有同一个 $|t|\le e^{4H}/z_1$ 令保留层的每条边都有
$$
                    \|\lambda_e(z_i t-\theta_i)\|_{\mathbb T}
                                      < e^{-H}.                    \tag{3}
$$
$z_1$ 仍可用原来的最小值。层的选择与所要求的相位无关。

取正数集
$$
   \mathcal A=\{|u\cdot\rho|:\ u\in\mathbb Z^s,\ \|u\|_\infty\le e^{4H},\ u\cdot\rho\ne0\},
$$
即所有符合条件的非零绝对值。由 [1435](1435_sharp_counts_of_doubling_values_of_integer_linear_forms_and_their_quotients.md#main)，$\mathcal A$ 只占 $m^{o(1)}$ 个二进档。若有 $a,b\in\mathcal A$ 使 $z_i a/(z_j b)\in[1/10,10]$，就在两不同层间连边。对给定的 $i$ 和一对二进档，$z_j$ 至多有一个选择，因为层间距大于固定常数。图的最大度至多 $m^{o(1)}$。贪心取独立集，保留所需层数。

在这些层的所有匹配边上用第 1 节，取 $D$ 为留下的边总数，$T=1/z_1$，以及
$$
                w_e=z_i\lambda_e,\qquad v_e=\theta_i\lambda_e .
$$
任一所查频率 $n$ 在各层内的和 $a_i=\sum_{e\text{ 在层 }i}n_e\lambda_e$ 若非零，都有 $|a_i|\in\mathcal A$。因为 $D r L e^M\le e^{4H}$。不同层的非零 $|z_i a_i|$ 相差超过十倍。故若 $|n\cdot w|\le z_1 e^{-H}$，按最大项与其余项的几何和，每项至多 $2 z_1 e^{-H}$。于是
$$
                    |n\cdot v|\le\sum_i |a_i|\le2k e^{-H}<1/6 .
$$
这就验证了 (1)。将 (2) 代入并用 $r\le e^H$，即得 (3)。

这里保留了每个实倍数本身，包括可能无法用短有理数逼近到所需精度的倍数。只靠一个接一个在嵌套区间里调相位，未必能同时处理这些倍数。
