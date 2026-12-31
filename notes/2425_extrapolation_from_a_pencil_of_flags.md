# 2425　每点自选公式也读不出邻行在外部位置的值

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [1902](1902_slicing_neighborhoods_of_low_degree_zero_sets.md) · [1903](1903_one_extra_coordinate_per_line_from_local_curves_to_a_common_surface.md) · [2423](2423_a_single_excess_direction_is_a_fourth_independent_coordinate.md) · [2424](2424_a_polynomial_matrix_for_moving_samples.md) · [有限核验](../experiments/handbook_20261223/moving_minors_implicit_flows_and_three_step_boxes.py)

<a id="main"></a>

<a id="s1"></a>

## 1　能成功的外推位置极少

假设 [2423](2423_a_single_excess_direction_is_a_fourth_independent_coordinate.md#s1) 的额外读数 $w$ 存在，采用该篇的图、$A_p(S),D_i(X),d,e,\theta,\rho$。特别是 $d,e=m^{o(1)}$，误差至多 $e^{-m^\rho}$，读数离全局空间至少 $e^{-m^\theta}$，$0<\theta<\rho<1$。取固定 $\theta<\beta<\rho$。

给定 $\xi\in[0,1]$，每个点 $p$ 可自选一条非零实二元低次方程
$$
                         G_{p,\xi}(S,V)=0 .
$$
命中一面旗 $pi$ 的要求是
$$
    (s_i,D_i(\xi))\in N_{\exp(-m^\beta)} Z(G_{p,\xi}).             \tag{1}
$$
用最大范数。允许方程可约、重根和竖直分量。次数有共同的 $m^{o(1)}$ 上限。

**定理。** 对每个固定 $\theta<\alpha<\beta$，存在固定 $\kappa>0$，使得除外测度至多 $\exp(-m^\alpha)$ 的 $\xi$ 外，任何这些选法命中的旗都少于 $m^{4-\kappa}$ 面。

也允许点 $p$ 输入 $S$ 后读出有限多个实数，检查其中一个是否距 $D_i(\xi)$ 至多 $\exp(-m^\beta)$。要求其图为固定维半代数公式，原子数和次数为亚幂，系数任意。因为图无内部，用 [1902 第 2 节](1902_slicing_neighborhoods_of_low_degree_zero_sets.md) 的边界结论即可将它收入非零低次方程。输入给每个点的任意实参数都可直接进入系数。

<a id="s2"></a>

## 2　固定一个外推位置

若定理失败，沿子列存在外测度大于 $\exp(-m^\alpha)$ 的一批位置，每个位置命中 $m^{4-o(1)}$ 面旗。这里按 $\kappa\downarrow0$ 选子列，次数等预算仍有统一的亚幂上限。固定其中一个 $\xi$。由邻居处的插值，所有 $D_i,A_p$ 的系数模均至多 $\exp(m^{o(1)})$。取统一的 $U\ge1$，$U=\exp(m^{o(1)})$，使
$$
           z_i=(s_i,b_i,D_i(\xi))/U
$$
都在单位盒内。

在这批带标号的 $z_i$ 上作 [1903](1903_one_extra_coordinate_per_line_from_local_curves_to_a_common_surface.md) 的多项式分割。以下写出所需精度。取 $K=m^{o(1)}$ 充分大，控制图的规模、矩形关联上界的损失及 (1) 的次数，使命中数至少 $m^4/K$，并使 $K\ge\log(2m)$。取 $r=K^C$，其中 $C$ 为充分大的绝对常数。各平分式之积 $F$ 次数 $O(r)$，严格符号类至多 $O(r^3)$ 个，每类至多 $O(Km^3/r^3)$ 条行。按最大系数模将 $F$ 归一。

固定 $\alpha<\beta_1<\beta_2<\beta$。只计命中且 $|F(z_i)|> e^{-m^{\beta_2}}$ 的旗。将 $z_i$ 移到
$$
             (S,y_p-Sx_p,V)/U,\qquad (S,V)\in Z(G_{p,\xi}),
$$
按 (1) 选邻近点，移动量至多 $O(1+m^{C_0})e^{-m^\beta}+O(\tau)$，其中原坐标模至多 $m^{C_0}$。单位盒略大的邻域内，归一化乘积的一阶导数至多 $\exp(m^{o(1)})$。故线段不碰任何因子零集。

每点所走过的严格符号类至多 $K^{O(1)}r$ 个。将各平分式限制到刚才的平面上，沿平面曲线分段，同 [1903 第 3 节](1903_one_extra_coordinate_per_line_from_local_curves_to_a_common_surface.md)。对每个符号类记点、行数为 $u,v$，于是 $\sum u\le K^{O(1)}m^3r$，$\sum v\le Km^3$，$\max v=O(Km^3/r^3)$。用矩形界及 $\sum u^{2/3}\le O(r)(\sum u)^{2/3}$，尚在计数的旗至多
$$
               K^{O(1)}(m^4r^{-1/3}+m^3r)<m^4/(2K).
$$
至少 $m^{3-o(1)}$ 条行有 $|F(z_i)|\le e^{-m^{\beta_2}}$。把三个变量同时除以 $U$ 再归一，最大系数模至多损失 $U^{O(r)}$ 倍。故满足 [2424 式 (1)](2424_a_polynomial_matrix_for_moving_samples.md#s1)，指数取 $\beta_1$。

<a id="s3"></a>

## 3　再让位置变化

由 [2424](2424_a_polynomial_matrix_for_moving_samples.md#s3)，取固定 $\theta<\gamma<\beta_1$，同一低次式 $H(X,S,B,Z)$ 在 $m^{3-o(1)}$ 条行上满足
$$
                \|H(X,s_i,b_i,D_i(X))\|_{\rm coeff}\le e^{-m^\gamma}.
$$
在每条行上取实际相接的全部旗。再作 $B=Y-SX$ 的代换，得到 $H(X,S,Y-SX,Z)$。它非零，因代换有多项式逆，最大系数模至少 $\exp(-m^{o(1)})$。把 $D_i(x_p)$ 换回 $w_{pi}$，截距换为 $y_p-s_i x_p$，再归一，只损失亚幂的对数误差和原拟合误差乘 $\exp(m^{o(1)})$。对任意固定 $\theta<\gamma'<\gamma$，这给出 $m^{4-o(1)}$ 面小于 $e^{-m^{\gamma'}}$ 的旗，违反 [2423 式 (1)](2423_a_single_excess_direction_is_a_fourth_independent_coordinate.md#s1)。$\square$

交换点和行即可处理每行预测 $A_p(\xi)$。可直接用 $(s,-b)$ 作点，$(x,-y)$ 作行，在真旗上这是交换两种坐标。在近旗上，所需的四元小值界直接由 $-b=sx-y+O(\tau)$ 与逆代换得到，沿用第 3 节的归一估计。
