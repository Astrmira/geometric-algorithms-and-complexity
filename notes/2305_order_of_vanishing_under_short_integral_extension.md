# 2305　高阶消失可以抵消高次数和大系数的开销

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2304](2304_short_integer_columns_close_to_the_original_space.md) · [2302](2302_slotwise_substitution_in_short_polynomial_identities.md) · [有限核验](../experiments/handbook_20261223/short_relations_nearby_columns_and_determinant_orders.py)

<a id="main"></a>

<a id="s1"></a>

## 1　一个整数多项式

用 [2304](2304_short_integer_columns_close_to_the_original_space.md#s1) 的 $V,V_L,A,M,Q$，令 $V_+=\operatorname{col}Q$。置
$$
             B_0=L-\ln(128n),\qquad M_0=M+\ln(4n^2).
$$
取一个整系数多项式 $f$，总次数至多 $D$，系数一范数至多 $e^K$。说 $f$ 在 $V$ 上至少 $t$ 阶消失，是指 $f(x+y)$ 在 $x\in V$ 且 $y$ 为自由变量时，不含 $y$ 次数小于 $t$ 的项。若
$$
                     t B_0>K+D M_0,                               \tag{1}
$$
则 $f$ 在 $V_+$ 上恒为零，包括在 $V_L$ 上。这里 $D$ 可以超过 $L$，关键看消失阶数。

**证明。** 写 $Q=Q_0+E$，两项分别为列向 $V$ 和 $V^\perp$ 的投影。每个 $E$ 列长度至多 $e^{-B_0}$。设 $w$ 为独立不定元。先将 $f(Q_0 w+u E w)$ 作为 $u$ 的多项式，次数小于 $t$ 的项恒为零。把 $E$ 换成 $e^{B_0} E$ 后，每个坐标线性式的两部分系数一范数之和至多
$$
                       n(2n e^M+1)\le e^{M_0}.
$$
所以换后整个多项式在 $u,w$ 上的系数一范数至多 $e^{K+DM_0}$。令 $u=e^{-B_0}$ 恢复 $f(Qw)$，其系数一范数至多 $e^{K+DM_0-tB_0}<1$。它的系数全是整数，只能恒为零。$\square$

<a id="s2"></a>

## 2　先后两个空间上的阶数

若 $f$ 在 $V$ 上的消失阶数是 $t$，在 $V_+$ 上为 $t_+$，$f\ne0$，则
$$
                     t-t_+\le\frac{K+D(M_0+\ln2)}{B_0}.            \tag{2}
$$
取 $f(x+y)$ 中某个 $y$ 次数为 $t_+$ 且系数在 $V_+$ 上不恒为零的项。其系数为 $x$ 上的整多项式，一范数至多 $2^D e^K$，且在 $V$ 上至少 $t-t_+$ 阶消失。这最后一点可在 $x\in V$ 处先展开 $f(x+(z+y))$，选出指定的 $y$ 次数后，$z$ 次数至少为 $t-t_+$。用 (1) 的逆否命题即得。

<a id="s3"></a>

## 3　普通短横坐标也能用正幂次数

取 [2301](2301_rational_rank_with_all_surviving_target_directions.md#s1) 的 $A,P_B$。现在 $V$ 是 $A$ 的列空间，$n$ 是读法条数，$M$ 可放宽到足够盖住列长，仍为亚幂。按该文式 (2)，$L=B/2$ 时 $P_B$ 的每一列都属于 $V_L$。故 [2303 式 (1)](2303_relative_dimension_of_translated_polynomial_families.md#s1) 只需
$$
                    K+D(M+\ln(4n^2))<B/2-\ln(128n).
$$
尤其对任意固定 $0<\delta<\rho$，可以取 $K,D\le m^{\rho-\delta}$。这里不要求实际横坐标有理。这个结论把 [2302](2302_slotwise_substitution_in_short_polynomial_identities.md#s3) 对次数的放宽推广到了任意允许的公共参数。对有序张量也可以直接逐槽把 $Q$ 分成两部分，或者给各槽独立的不定元，再把各份 $A$ 作直和使用同一估计。
