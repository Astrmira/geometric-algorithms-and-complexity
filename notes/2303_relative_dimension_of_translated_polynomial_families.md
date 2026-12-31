# 2303　把目标方向加回原读法后，整族多项式的秩只增加负幂比例

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2300](2300_short_relations_and_the_height_of_the_restricted_kernel.md) · [2302](2302_slotwise_substitution_in_short_polynomial_identities.md) · [有限核验](../experiments/handbook_20261223/short_relations_nearby_columns_and_determinant_orders.py)

<a id="main"></a>

<a id="s1"></a>

## 1　每个槽独立选择

取 [2302](2302_slotwise_substitution_in_short_polynomial_identities.md#s1) 的配置，用 $P$ 简记 $P_B$。对 [2302 式 (3)](2302_slotwise_substitution_in_short_polynomial_identities.md#s2) 的每个槽可以独立选择保留 $A$ 或换成 $P$。照原来的次序，遇到想保留的槽就跳过，后面的位数只会更省。因此整张量关系在每个槽都换成 $[A,P]$ 后仍为零。特别地，
$$
        f(AZ)\equiv0\quad\Longrightarrow\quad
                          f(AZ+PW)\equiv0 .                        \tag{1}
$$
系数一范数和次数预算按 [2302](2302_slotwise_substitution_in_short_polynomial_identities.md)。注意 (1) 在独立不定元 $Z,W$ 上成立。抽取 $W$ 的一次项、二次项等，都分别为零。

<a id="s2"></a>

## 2　不需找到多项式之间的短依赖

任取有 $l$ 项的整系数多项式族 $\mathcal F=(f_1,\ldots,f_l)$，最大次数 $d$。$r_0,r_+$ 分别记下列两族在有理数域上张成的线性空间维数
$$
                 (f_i(AZ))_i,\qquad (f_i(AZ+PW))_i .
$$
令 $\ln\max(1,\|f_i\|_1)\le K$，且 $L$ 为 (1) 中可用的对数一范数上限。原读法矩阵每行一范数至多 $e^M$。只要 $K+\ln l<L$，就有
$$
 \boxed{\quad 0\le r_+-r_0\le
                 \frac{K+dM+\tfrac12\ln l}{L-K-\ln l}\,r_0 .
        \quad}                                                      \tag{2}
$$
事实上分别将两批代入所得的系数向量作列，记为 $C_0,C_+$。$C_0$ 是整矩阵，$C_+$ 只要求有理。若 $u\in\mathbb Z^l$ 且 $\ln\|u\|_2\le L-K-\tfrac12\ln l$，则 $\|\sum u_i f_i\|_1\le e^L$，故 $C_0u=0$ 蕴涵 $C_+u=0$。代入不定元时，每个 $f_i(AZ)$ 的系数一范数至多 $e^{K+dM}$，故 $\|C_0\|_{\rm op}\le\sqrt l\,e^{K+dM}$。对两矩阵应用 [2300](2300_short_relations_and_the_height_of_the_restricted_kernel.md#s1)，取整个组合空间。令 $W=0$ 说明 $C_+$ 已含原输出，所得正是 (2)。

当 $d$ 固定、$K$ 与 $\ln l$ 均为亚幂时，(2) 右边至多 $m^{-\rho+o(1)} r_0$。因此即使 $r_0$ 很大，能增加的也只是负幂比例。若 $K+dM+\ln l\le m^{\alpha+o(1)}$，且次数在 [2302](2302_slotwise_substitution_in_short_polynomial_identities.md#s2) 的范围内，$\alpha<\rho$，相对误差至多 $m^{\alpha-\rho+o(1)}$。整数目标情形只需用该文第 3 节的次数预算。矩阵 $C_+$ 的高度没有进入估计。

<a id="s3"></a>

## 3　允许槽之间有顺序

把 $f_i$ 换成任意有序整张量，对各槽分别代入同一个 $A$ 以及同一个 $[A,P]$，以展开坐标的张成维数作秩，(2) 仍成立。在 [2302](2302_slotwise_substitution_in_short_polynomial_identities.md#s2) 的证明中无需对称化，一范数上限的对数可取 $h_1/8$。整数目标情形甚至只需 $L+dM\le B/2$。不同次数可放在直和的不同分量。此处 $l$ 可以远大于多项式，只用 $\ln l$ 计费。

例如对包含不同位置和不同边的元组族，每个元组各取一个基张量，$K=0$。把每个槽的读法向量换成原向量与目标向量的拼接后，所有张量积的总秩受 (2) 控制。已指定的元组可以依赖 $A,P$ 的实际数值，指定数不同也无须另作概率估计。
