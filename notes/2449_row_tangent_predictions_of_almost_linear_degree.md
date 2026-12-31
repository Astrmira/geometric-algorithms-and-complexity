# 2449　每条行自选有理公式，次数离行长只差任意小的固定幂，仍很少猜中对端导数

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2428](2428_tangent_tests_with_a_different_curve_at_each_point.md) · [2446](2446_one_long_variable_in_elimination_and_sign_crossings.md) · [2448](2448_implicit_tangent_recovery_with_high_base_degree.md) · [有限核验](../experiments/handbook_20261223/long_flag_tubes_tangent_recovery_and_truncated_jets.py)

<a id="main"></a>

<a id="s1"></a>

## 1　逐行另选检验

用 [2448](2448_implicit_tangent_recovery_with_high_base_degree.md#s1) 的假设，$v_{pi}=A'_p(s_i)$。给每条行 $i$ 任意非零实多项式 $G_i(X,V)$，
$$
               \deg_X G_i\le m^{\alpha+o(1)},\qquad
               \deg_V G_i\le m^{o(1)},\qquad
                    \max(\alpha,\theta)<\beta<\rho<1 .
$$
存在固定 $\kappa>0$ 使
$$
       \boxed{\quad
           \#\{pi:(x_p,v_{pi})\in N_{\exp(-m^\beta)}
                               Z_{\mathbb R}(G_i)\}\le m^{4-\kappa}.\quad}    \tag{1}
$$
若各式按最大系数模归一，也可改为 $|G_i(x_p,v_{pi})|\le e^{-m^\beta}$。两项都有点行交换的对偶版本，检验 $(s_i,D'_i(x_p))$。

特别地，精确关联、精确拟合下，若一份旗读数到全局空间的距离有固定正下界，则对任意固定 $\delta>0$，每行各自取关于 $X$ 次数至多 $m^{1-\delta}$ 的有理函数，也只能命中 $m^{4-\kappa}$ 面旗。因为在实际分母非零处，其图落在关于 $V$ 一次的方程内，$\rho,\beta$ 可取到介于 $1-\delta$ 与一之间。对 [2423 第 3 节](2423_a_single_excess_direction_is_a_fourth_independent_coordinate.md#s3) 取到的极小奇异值方向，在相应精度范围也有 (1)。

<a id="s2"></a>

## 2　用横坐标和纵坐标负担高次数

反设命中 $m^{4-o(1)}$ 面旗。仍如 [2447 第 2 节](2447_sampling_the_extrapolation_parameter_during_partition.md#s2) 取 $K=m^{o(1)}$ 控制各亚幂因子，$K\ge\ln(2m)$，命中至少 $m^4/K$ 面。取 $D_0\ge2$ 覆盖各 $\deg_XG_i$，$D_0\le m^{\alpha+o(1)}$。置 $R=K^C,\ D=D_0R$。

在命中旗给出的五元表
$$
                     (x_p,y_p,s_i,w_{pi},v_{pi})
$$
上用 [2446 式 (3)](2446_one_long_variable_in_elimination_and_sign_crossings.md#s3)，前两个变量为长变量，每个严格符号类的旗数至多 $K m^4/(D^2 R^3)$。令 $F$ 是平分式乘积，按最大系数模归一。取固定 $\max(\alpha,\theta)<\beta_0<\beta$。先只计 $|F|>e^{-m^{\beta_0}}$ 的命中旗。

在每点可移到
$$
                  (x_p,y_p,S,A_p(S),A'_p(S)) .
$$
代入乘积的次数至多 $K^{O(1)}R$。在每行可移到
$$
           (X,s_iX+b_i,s_i,D_i(X),V),\qquad G_i(X,V)=0 .
$$
用 (1) 的邻域条件，位移至多 $\exp(m^{o(1)}-m^\beta)+O(e^{-m^\rho})$。因 $F$ 在位移线段上的一阶导数模至多 $\exp(m^{\alpha+o(1)})$，两种移动都不跨过任一因子的零点。行端代入后关于 $X,V$ 的次数至多 $K^{O(1)}D,K^{O(1)}R$，如 [2447 第 3 节](2447_sampling_the_extrapolation_parameter_during_partition.md#s3) 用分根支及结式，严格符号类数至多 $K^{O(1)}D$，这里用 $D_0 R=D$。

记每类所计的旗数为 $b_A$，遇到的点、行数为 $p_A,i_A$。得到
$$
            \sum_A p_A\le K^{O(1)}m^3R,\qquad
            \sum_A i_A\le K^{O(1)}m^3D .
$$
在 $b_A>2K(p_A+i_A)$ 的类中用 $b_A^{3/4}\le (2K)^{3/4}(p_A i_A)^{1/2}$，再用 Cauchy，其余类直接相加。故
$$
 \begin{aligned}
      \sum_A b_A
      &\le K^{O(1)}\left[
       m^3 D+\left(\frac{m^4}{D^2 R^3}\right)^{1/4}
                              m^3(RD)^{1/2}\right]\\
      &=K^{O(1)}(m^3D+m^4 R^{-1/4})<m^4/(2K).
 \end{aligned}
$$
各处 $K$ 上的固定指数与 $C$ 无关，取 $C$ 足够大即可。留下的小值旗至少有 $m^4/(2K)$ 面。$F$ 的前三项总次数至多 $m^{\alpha+o(1)}$，后两项总次数至多 $m^{o(1)}$，违反 [2448](2448_implicit_tangent_recovery_with_high_base_degree.md#s1)。

<a id="s3"></a>

## 3　从小值回到实曲线

给定一行，取 $G_i$ 作为 $V$ 多项式的系数中一份按 $X$ 计的系数最大模为一的。除至多 $D_0$ 个邻点外，该系数的值模至少为 $\exp(-O_C(D_0\ln m))$，否则由横距插值矛盾。所有行的例外旗合计至多 $m^{3+\alpha+o(1)}$ 面。

在其余命中旗上用 [2371 式 (2)](2371_relative_motion_of_algebraic_roots_without_a_separation_assumption.md#s3)，因 $V$ 次数至多 $m^{o(1)}$，导数值到某复根的实部的距离至多 $e^{-m^{\beta'}}$，其中 $\max(\alpha,\theta)<\beta'<\beta$ 任取。若恒为常数则没有这些小值。对每个 $X$，只取 $G_i(X,\cdot)$ 不恒零时的复根实部。这张有限值表由固定维公式给出，故 [2446](2446_one_long_variable_in_elimination_and_sign_crossings.md#s1) 给出相同次数范围的一条实曲线。用 (1) 即可。对偶换元用 [2448 第 4 节](2448_implicit_tangent_recovery_with_high_base_degree.md#s4)。$\square$

这里提高的是自变量次数。若把导数变量的次数也放到 $m^{1-\delta}$，两项次数的乘积可以超过一条行的长度，光用线性插值就能让非零式在整行消失。
