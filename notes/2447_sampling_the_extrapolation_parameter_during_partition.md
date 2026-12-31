# 2447　外推位置参与分割，逐个位置数关联，不再取随位置变动的大子式

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2424](2424_a_polynomial_matrix_for_moving_samples.md) · [2425](2425_extrapolation_from_a_pencil_of_flags.md) · [2445](2445_gluing_flag_jets_with_high_base_degree.md) · [2446](2446_one_long_variable_in_elimination_and_sign_crossings.md) · [有限核验](../experiments/handbook_20261223/long_flag_tubes_tangent_recovery_and_truncated_jets.py)

<a id="main"></a>

<a id="s1"></a>

## 1　每条行可以换公式

用 [2445](2445_gluing_flag_jets_with_high_base_degree.md#s1) 的图和额外读数，
$$
            \operatorname{dist}_\infty(w,\mathcal U)\ge e^{-m^\theta},
                \qquad \max(\alpha,\theta)<\beta<\rho<1.
$$
$d,e=m^{o(1)}$。固定 $0<\gamma<\beta$。给定 $t\in[0,1]$，在每条行 $i$ 上任选一个非零实多项式 $G_{i,t}(X,V)$，限制
$$
                        \deg_X G_{i,t}\le m^{\alpha+o(1)},\qquad
                        \deg_V G_{i,t}\le m^{o(1)} .
$$
次数上界统一。检验旗 $pi$ 上
$$
           (x_p,A_p(t))\in N_{\exp(-m^\beta)}
                                  Z_{\mathbb R}(G_{i,t}) .           \tag{1}
$$
邻域用最大范数。每个 $t$ 可重选全部公式和命中旗集。

**定理。** 对任意固定 $\epsilon>0$，存在 $\kappa>0$，使得在任意 $\lceil m^\epsilon\rceil$ 个两两距离至少 $e^{-m^\gamma}$ 的位置中，至少一个位置至多命中 $m^{4-\kappa}$ 面旗，即使每条行都取该位置的最优公式。因而，超过这一上界的全部位置可以由至多 $\lceil m^\epsilon\rceil$ 个半径 $e^{-m^\gamma}$ 的区间覆盖。对偶结论同样成立。

换成固定维公式给出的有限候选值也可以，若原子数、短变量次数均为亚幂，且关于长变量 $X$ 次数至多 $m^{\alpha+o(1)}$。这由 [2446 第 1 节](2446_one_long_variable_in_elimination_and_sign_crossings.md#s1) 给出。对 $\alpha=0$，本篇在 [2425](2425_extrapolation_from_a_pencil_of_flags.md#s1) 的测度结论以外还控制分离位置数。

<a id="s2"></a>

## 2　同一符号连续保留了多少次

若失败，沿子列取 $J=\lceil m^\epsilon\rceil$ 个如上位置，递增排列为 $t_j$，每处命中 $m^{4-o(1)}$ 面旗。取 $K=m^{o(1)}$，$K\ge\ln(2m)$，使各处命中至少 $m^4/K$ 面旗。扩大 $K$ 控制图的规模、度数、矩形关联界中的因子、$d,e$ 和 $\deg_V G$。取整数 $D_0\ge2$ 覆盖 $\deg_X G$，$D_0\le m^{\alpha+o(1)}$。取 $R=K^C,\ D=D_0R$，$C$ 固定稍后取大，所有 $K^{O(1)}$ 的指数均可与 $C$ 无关。

在带重数的表
$$
                    (x_p,y_p,t_j,A_p(t_j))\qquad(p\in P,\ 1\le j\le J)
$$
上用 [2446 式 (3)](2446_one_long_variable_in_elimination_and_sign_crossings.md#s3)，前两个是长变量。每个严格符号类出现至多 $K m^3 J/(D^2R^2)$ 次。记平分式乘积为 $F$，按最大系数模归一。

固定 $p$，沿 $(x_p,y_p,T,A_p(T))$ 代入乘积，次数至多 $K^{O(1)}R$。若恒零，没有严格符号。否则按 $j$ 的顺序，严格符号连续不变的各段至多有 $K^{O(1)}R$ 个。**只在严格符号中**略去长度小于 $J/(RK^B)$ 的段，$B$ 为足够大的固定常数。每个点至多略去 $J/K^{10}$ 项。这些位置上的全部旗合计至多 $Jm^4/K^8$。

于是固定 $j$ 和任一严格符号类 $A$，未略去、在此类的点数 $n_A(j)$ 满足
$$
                       n_A(j)\le\frac{K^{B+1}m^3}{D^2R}.            \tag{2}
$$
因为每一个这样的点在全表中对该类至少贡献 $J/(RK^B)$ 次。这里取回一个 $R$，仍留下一个 $R$ 的节省。

<a id="s3"></a>

## 3　固定位置以后再沿行数严格符号

取
$$
           \max(\alpha,\theta,\gamma)<\beta_0<\beta_1<\beta .
$$
固定 $t_j$。只计此处未略去、命中 (1) 且 $|F(x_p,y_p,t_j,A_p(t_j))|>e^{-m^{\beta_1}}$ 的旗。沿行 $i$ 可以把这些记录移到
$$
                (X,s_iX+b_i,t_j,V),\qquad G_{i,t_j}(X,V)=0 .
$$
总位移至多 $m^{O(1)}e^{-m^\beta}+\tau$。在当前位置及移动线段上，$F$ 及其一阶偏导上界为 $\exp(m^{\alpha+o(1)})$，因为 $x,y$ 为多项式量，$A_p(t_j)$ 虽可达 $\exp(m^{o(1)})$，但它只取亚幂次。故不跨过任一因子的零点。

代入后乘积关于 $X$ 的次数为 $O(D\ln m)$，关于 $V$ 的次数为 $O(R\ln m)$。直接按 [2446 第 2 节](2446_one_long_variable_in_elimination_and_sign_crossings.md#s2) 分根支，每个非竖直因子 $g$ 与乘积的结式次数至多
$$
           \deg_X g\cdot O(R\ln m)+\deg_V g\cdot O(D\ln m)
                      \le K^{O(1)}(D_0 R+D)=K^{O(1)}D .
$$
其余切点只看 $g$，根支数只看 $\deg_V g\le K$。竖直分量至多 $D_0$ 条，每条至多遇 $1+O(R\ln m)$ 类。故以 $u_A$ 记各类中用到的行数，有
$$
                  \sum_A u_A\le K^{O(1)}m^3D .
$$
选 $D=D_0R$ 使这里不再多出一个 $R$。

缩写 $n_A=n_A(j)$。逐类使用关联界，所计旗数至多
$$
 \begin{aligned}
 K\sum_A\big((n_Au_A)^{2/3}+n_A+u_A\big)
 &\le K\big((\max n_A\sum n_A)^{1/3}(\sum u_A)^{2/3}
                              +\sum n_A+\sum u_A\big)\\
 &\le K^{O(1)}(m^4 R^{-1/3}+m^3 D) .
 \end{aligned}
$$
由 $\alpha<1$，取 $C$ 充分大，右边小于 $m^4/(4K)$。

<a id="s4"></a>

## 4　把移动位置再当成不定元

合计全部 $j$，至少 $Jm^4/(2K)$ 面带位置的旗满足 $|F|\le e^{-m^{\beta_1}}$。由最大度界，有至少 $m^3/(4K^2)$ 个点各有至少 $J/(4K^3)$ 个这样的位置。确实小值点位对至少有 $Jm^3/(2K^2)$ 个，未达门槛的点合计贡献至多一半。

固定其中一点。多项式 $F(x_p,y_p,T,A_p(T))$ 的次数至多 $K^{O(1)}R=m^{o(1)}$。可取足够多的不同位置作一元插值，间距至少 $e^{-m^\gamma}$，损失至多 $\exp(m^{\gamma+o(1)})$ 倍。因此在 $T=s_i$ 处也有小值，改用实际 $w_{pi}$ 后仍小于 $e^{-m^{\beta_0}}$。对这些点的全部邻居都成立，给出 $m^{4-o(1)}$ 面小值旗。乘积关于 $X,Y,T$ 的总次数至多 $m^{\alpha+o(1)}$，关于读数的次数至多 $m^{o(1)}$，与 [2445 式 (1)](2445_gluing_flag_jets_with_high_base_degree.md#s1) 矛盾。$\square$

若超过所述上界的位置无法按第 1 节覆盖，逐次取一个尚未覆盖的位置就得到所禁的分离表。证明只使用一次共同分割，$G_{i,t}$ 随 $t$ 如何变化无需测度条件，也不必列出全部命中模式。
