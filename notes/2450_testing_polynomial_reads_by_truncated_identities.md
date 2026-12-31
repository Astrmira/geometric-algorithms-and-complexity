# 2450　同一条行上，把各点的整份多项式代入一张表，前面一段系数就能排除共同方程

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2371](2371_relative_motion_of_algebraic_roots_without_a_separation_assumption.md) · [2447](2447_sampling_the_extrapolation_parameter_during_partition.md) · [2448](2448_implicit_tangent_recovery_with_high_base_degree.md) · [有限核验](../experiments/handbook_20261223/long_flag_tubes_tangent_recovery_and_truncated_jets.py)

<a id="main"></a>

<a id="s1"></a>

## 1　只查截断，允许方程多值

用 [2447](2447_sampling_the_extrapolation_parameter_during_partition.md#s1) 的额外读数及 $0\le\alpha<\beta<\rho,\ \theta<\beta$。每条行各选一个复多项式
$$
             H_i(X,T,V)=\sum_{j=0}^{4J} T^j H_{ij}(X,V),
$$
其中 $1\le J\le m^{\alpha+o(1)}$ 是整数，可逐行改变。对 $X$ 次数至多 $m^{\alpha+o(1)}$，对 $V$ 次数至多 $k=m^{o(1)}$。取 $k\ge1$，要求 $J\ge16k(e+1)$ 且
$$
      \max_{0\le j\le4J}\|H_{ij}\|_{\rm coeff}
                    \le \exp(m^{\alpha+o(1)}),\qquad
      \max_{0\le j\le J}\|H_{ij}\|_{\rm coeff}
                    \ge \exp(-m^\gamma)                            \tag{1}
$$
其中 $\max(\theta,\alpha)<\gamma<\beta$ 固定。

**定理。** 存在固定 $\kappa>0$ 使下列检验至多在 $m^{4-\kappa}$ 面旗成立，
$$
         \boxed{\quad
          \max_{0\le j\le4J}
            |[T^j]H_i(x_p,T,A_p(s_i+T))|\le e^{-m^\beta} .
             \quad}                                                 \tag{2}
$$
方程的各个系数可随行任意选择。只需 (1) 中有一个靠前的系数有足够大小，不必是常数项，也不要求某个分母在 $T=0$ 处能取逆。

<a id="s2"></a>

## 2　选一个可同时取很多阶导数的小圆盘

固定
$$
                \gamma<\lambda<\beta,\qquad M=m^\lambda,\qquad
                              r_i=e^{-M/J}.
$$
量 $M/J$ 比任意固定倍的 $\ln m$ 大。先在 (1) 的第二份最大值中选一项 $T^j V^a$，其 $X$ 系数多项式范数至少为 $e^{-m^\gamma}$。用星上横距反插，除 $m^{\alpha+o(1)}$ 个邻点外，在 $x_p$ 的值模至少 $e^{-2m^\gamma}$。这些例外总共只有 $m^{3+\alpha+o(1)}$ 面旗。以下固定一行，在余下的命中旗上，对 $U=T/r_i$ 考虑
$$
                    B_p(U,V)=H_i(x_p,r_i U,V).
$$
至少一个 $V$ 系数作为 $U$ 多项式的范数大于 $e^{-1.1 M}$。在 $|U|\le2$ 上，
$$
             |B_p(U,A_p(s_i+r_iU))|\le e^{-3.8M}.                  \tag{3}
$$
确实前 $4J+1$ 项用 (2)，余下每项在缩放前系数至多 $\exp(m^{\alpha+o(1)})$，代入后高次尾至多 $\exp(m^{\alpha+o(1)})(2r_i)^{4J+1}$。这里 $A_p$ 只被乘了亚幂次。

只在 $H_i$ 的常数项作一次不超过 $e^{-5M}$ 的一般复扰动。对全部这些 $p$，可使 $B_p$ 关于 $V$ 有正次数时在 $\mathbb C(U)$ 上无重根，且某个系数的下界改为 $e^{-1.2 M}$ 仍成立。因为只有有限多个 $p$，每个有正次数的多项式仅禁有限多个常数。$V$ 次数为零的情形与 (3) 及单位圆的系数估计矛盾。以下 (3) 右边放宽至 $e^{-3.7M}$。

将每个 $p$ 的一份上述非小系数、最高系数以及判别式作为 $U$ 的多项式，列出全部复根。总数为 $m^{O(1)}$，因为每份次数至多 $m^{\alpha+o(1)}$。可在 $[1/2,1]$ 内取同一个 $u_i$，距这些根全都至少 $m^{-C_1}$，$C_1$ 充分大。在以 $u_i$ 为心、半径 $m^{-C_1}/2$ 的复圆盘内，各份非小系数的值模至少 $e^{-1.3 M}$。事实上对次数 $n$ 的多项式，以每个因子的 $1+|\text{根}|$ 之积乘最高系数模上界系数范数，再逐因子比较，损失至多 $m^{O_{C_1}(n)}$。

<a id="s3"></a>

## 3　只引入一个根，越过所有消失阶

在上段圆盘内根可全纯编号。用 [2371](2371_relative_motion_of_algebraic_roots_without_a_separation_assumption.md#s1) 缩小一个多项式倍数，得到根差倍率界，仍有半径 $m^{-C_2}$。由 (3)、非小系数界及 [2371 第 3、4 节](2371_relative_motion_of_algebraic_roots_without_a_separation_assumption.md#s3)，有一支根 $h_p$ 在整个小圆盘内满足
$$
                  |h_p(U)-A_p(s_i+r_i U)|\le e^{-M/(2k)}.           \tag{4}
$$
用到了读数在此处至多为 $\exp(m^{o(1)})$。为外推到 $t\in[0,1]$，需要在 $T$ 坐标取 $e$ 阶 Taylor 多项式。由 Cauchy，(4) 为此至多损失
$$
                  \exp(m^{o(1)}+eM/J).                             \tag{5}
$$
由 $J\ge16k(e+1)$，这个损失小于 $e^{M/(4k)}$。因此在 $T=r_i u_i$ 取这支根关于 $T$ 的 $e$ 阶 Taylor 多项式，再在 $T=t-s_i$ 求值并取实部，误差至多 $e^{-M/(4k)}$。用真实的 $A_p$ 作同样运算会恰好得到 $A_p(t)$。

<a id="s4"></a>

## 4　把所有点交给同一张行内公式

给行 $i$ 输入 $X$。取已经扰动过的 $H_i$，在 $T=r_i u_i$ 选一个关于 $V$ 的简单复根。对该根用
$$
            \mathcal L=\partial_T-
                      \frac{\partial_T H_i}{\partial_V H_i}\partial_V .
$$
列出
$$
        \operatorname{Re}\sum_{j=0}^e
                \frac{(t-s_i-r_i u_i)^j}{j!}\,\mathcal L^j V .
$$
导子先作用，最后才代入 $T$ 和所选根。在 $X=x_p$ 时，第 3 节的值在候选表中。若无根则输出空表。消去 $T$ 的做法是直接代入一个常数，$T$ 在原式中的高次数不进入其余短变量的次数。由 [2448 第 4 节](2448_implicit_tangent_recovery_with_high_base_degree.md#s4) 的分母递推，通分后关于 $X$ 次数至多 $m^{\alpha+o(1)}$，关于根及其余短变量的次数至多 $m^{o(1)}$。对复根取两实变量，使用 [2446 第 1 节](2446_one_long_variable_in_elimination_and_sign_crossings.md#s1)。

于是若 (2) 命中 $m^{4-o(1)}$ 面旗，则删掉第 2 节的例外以后，对**每个** $t\in[0,1]$ 都可以预测 $A_p(t)$ 到 $e^{-M/(4k)}$。以 $\gamma$ 与 $\lambda$ 之间的固定精度指数用 [2447](2447_sampling_the_extrapolation_parameter_during_partition.md#s1)，矛盾。$\square$

截断长度需要超过读数次数。若 $J$ 任意小，单用 $H_i=V$ 就可能只看到一个多项式起初的零系数，不能自动恢复其余系数。本篇的余量可直接由 (5) 检查。
