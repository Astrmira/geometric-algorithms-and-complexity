# 2451　沿点纤维消失的方程，在几乎所有行上必须整段失去读数变量

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2449](2449_row_tangent_predictions_of_almost_linear_degree.md) · [2450](2450_testing_polynomial_reads_by_truncated_identities.md) · [有限核验](../experiments/handbook_20261223/long_flag_tubes_tangent_recovery_and_truncated_jets.py)

<a id="main"></a>

<a id="s1"></a>

## 1　不必先给斜率次数设上界

沿用 [2450](2450_testing_polynomial_reads_by_truncated_identities.md#s1) 的假设及
$$
          \max(\theta,\alpha)<\gamma<\beta<\rho<1 .
$$
取 $1\le k=m^{o(1)}$ 和 $16k(e+1)\le J\le m^{\alpha+o(1)}$。可先要求 $|s_i|,|b_i|\le1$，例如对 $y,s,b$ 同除以一份多项式量，再在点端多项式中作相应的参数替换。这保持全局空间及指数精度，星上间距倒数仍为多项式量。

给 $F(X,S,B,V)$，关于 $X$ 次数至多 $m^{\alpha+o(1)}$，关于 $V$ 次数至多 $k$。允许 $(S,B)$ 的次数高达 $m^C$，$C$ 固定，所有系数模至多 $\exp(m^{\alpha+o(1)})$。每个点带一条曲线
$$
                  S\longmapsto (x_p,S,y_p-Sx_p,A_p(S)).
$$
对旗 $pi$ 只要求邻近 $s_i$ 的前 $4J+1$ 个系数很小，
$$
   \max_{j\le4J}\left|[T^j]F(x_p,s_i+T,y_p-(s_i+T)x_p,A_p(s_i+T))\right|
                                      \le e^{-m^\beta}.             \tag{1}
$$
若 $F$ 在这些点的整条曲线上恒零，该条件自动满足。对行定义
$$
                  Q_{ij}(X,V)=[T^j] F(X,s_i+T,b_i-XT,V).            \tag{2}
$$

**结论。** 存在固定 $\kappa>0$，在满足 (1) 且
$$
                   \max_{0\le j\le J}\|Q_{ij}\|_{\rm coeff}
                                    \ge e^{-m^\gamma}               \tag{3}
$$
的行旗对中，至多有 $m^{4-\kappa}$ 对。事实上每条行可以自选 $F$。若所有点的上述曲线都在同一零集里，则除 $m^{3-\kappa/2}$ 条行外，(2) 的前 $J+1$ 项作为 **$X,V$ 两个独立变量**的多项式，全部系数模均小于 $e^{-m^\gamma}$。

**证明。** 在 (2) 中只取 $j\le4J$。二项展开时，每项的额外 $X$ 次数至多 $j$，系数放大至多 $m^{O_C(1+j)}$，因为两个展开中心的模至多一，二项系数只按选出的 $j$ 个因子计。故
$$
                        H_i=\sum_{j=0}^{4J}T^j Q_{ij}(X,V)
$$
满足 [2450 式 (1)](2450_testing_polynomial_reads_by_truncated_identities.md#s1) 的上界，(3) 给出下界。把 $X$ 取为 $x_p$ 时，(1) 与代入这份 $H_i$ 只差把 $b_i$ 移到 $y_p-s_i x_p$。逐项取系数，多付 $\tau\exp(m^{\alpha+o(1)})$，因为 $(1+\tau)^{m^C}=1+o(1)$，而 $A_p$ 只用了亚幂次。取 $\gamma$ 与 $\beta$ 之间的固定精度指数，用 [2450 式 (2)](2450_testing_polynomial_reads_by_truncated_identities.md#s1) 即可。若 (1) 处处成立，用最小度下界得到行数结论。$\square$

例如 $F=G-VL$ 时，不能从一条点纤维的恒等式直接断言 $G/L$ 在行上可微取值。若有额外读数，上述结论要求在绝大多数行上，不仅 $G,L$ 的零阶项同时很小，它们沿 (2) 的前 $J+1$ 项还必须分别很小。

<a id="s2"></a>

## 2　作为一张矩阵的下界

仍假设有额外读数。每行允许取任意邻点子集 $U_i$。设 $n\ge1$，$n\le m^{\alpha+o(1)}$。考虑线性映射
$$
 \begin{aligned}
 H(X,T,V)&=\sum_{a=0}^n\sum_{b=0}^k\sum_{j=0}^J c_{abj}X^a V^b T^j,\\
                c&\longmapsto
      \left([T^l]H(x_p,T,A_p(s_i+T))\right)_{p\in U_i,\ 0\le l\le4J}.
 \end{aligned}                                                       \tag{4}
$$
存在固定 $\sigma>0$，使除至多 $m^{3-\sigma}$ 条行外，**同时对该行一切 $|U_i|\ge m^{1-\sigma}$ 的子集**，(4) 的最小奇异值大于 $e^{-m^\beta}$。这里包括右核，故还给出列满秩。若不预设读数的存在，这只是一个必要条件。

取 $\max(\alpha,\theta)<\gamma<\beta'<\beta$，按 $\beta'$ 用 [2450](2450_testing_polynomial_reads_by_truncated_identities.md#s1) 得 $\kappa$。在每条违反结论的行上，选一份子集和一个单位右向量，输出范数至多 $e^{-m^\beta}$。输入最大分量至少为列数平方根的倒数，按它归一，则 (2) 在该子集上成立，这里指 [2450 式 (2)](2450_testing_polynomial_reads_by_truncated_identities.md#s1)，精度用 $\beta'$。令 $\sigma<\kappa/3$，若有 $m^{3-\sigma}$ 条这样的行，合计至少 $m^{4-2\sigma}$ 面旗，矛盾。

第 1 节允许未知表有高达 $4J$ 阶的尾项，第 2 节只在前 $J+1$ 项上放未知量。对后一种情形，读完全部代入系数也能证明列满秩。前一种情形需要在没有更高系数信息时处理多值根。
