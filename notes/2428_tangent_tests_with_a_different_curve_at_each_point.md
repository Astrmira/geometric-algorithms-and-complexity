# 2428　每个点可以自选一条曲线，仍很难预测各邻行在此处的导数

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [1896](1896_iterated_interpolation_from_small_polynomial_values_with_multiple_roots_and_degree_drops.md) · [1902](1902_slicing_neighborhoods_of_low_degree_zero_sets.md) · [1903](1903_one_extra_coordinate_per_line_from_local_curves_to_a_common_surface.md) · [2427](2427_one_tangent_adds_a_fifth_independent_coordinate.md) · [有限核验](../experiments/handbook_20261223/moving_minors_implicit_flows_and_three_step_boxes.py)

<a id="main"></a>

<a id="s1"></a>

## 1　对端的导数

沿用 [2427](2427_one_tangent_adds_a_fifth_independent_coordinate.md#s1)。给每个点 $p$ 一份非零实二元多项式 $G_p$，次数统一为 $m^{o(1)}$。固定 $\theta<\beta<\rho$。存在固定 $\kappa>0$，使
$$
        \#\{pi:(s_i,D_i'(x_p))\in
                         N_{\exp(-m^\beta)}Z(G_p)\}\le m^{4-\kappa}.         \tag{1}
$$
也可代以 $|G_p(s_i,D_i'(x_p))|\le e^{-m^\beta}$，这时要求最大系数模为一。对偶结论是每行自选一条曲线检验 $(x_p,A_p'(s_i))$。这些方程不要求由统一参数族给出。

<a id="s2"></a>

## 2　五个变量一起分割

先证邻域版。若沿子列有 $m^{4-o(1)}$ 面命中旗，给每面这样的旗置一个点
$$
                 (x_p,y_p,s_i,w_{pi},D_i'(x_p))/U\in[-1,1]^5
$$
其中 $U\ge1$ 统一为 $\exp(m^{o(1)})$。同 [2425 第 2 节](2425_extrapolation_from_a_pencil_of_flags.md#s2)，用 $K=m^{o(1)}$ 控制次数、规模及关联界损失，使 $K\ge\ln(2m)$、命中数至少 $m^4/K$。令 $r=K^C$，$C$ 充分大。

用 [1903](1903_one_extra_coordinate_per_line_from_local_curves_to_a_common_surface.md) 的严格符号平分法，维数改为五，平分 $2^j$ 类只需次数 $O(2^{j/5})$，因为五元单项式数按次数五次方增长。得到 $O(r^5)$ 个严格符号类，每类至多 $O(Km^4/r^5)$ 面旗，平分式之积 $F$ 次数 $O(r)$，最大系数模归一为一。固定 $\theta<\beta_0<\beta_1<\beta$。只计 $|F|>e^{-m^{\beta_1}}$ 的命中旗。

* 每条行的这些旗可移到
$$
                  (X,s_iX+b_i,s_i,D_i(X),D_i'(X))/U
$$
的像上而不越过边界。取 $X=x_p$，用旗误差和拟合误差即可。每行至多遇 $K^{O(1)}r$ 个严格符号类，因为代入乘积次数至多 $(d+1)\deg F$。
* 每个点的这些旗可移到
$$
               (x_p,y_p,S,A_p(S),V)/U,\qquad G_p(S,V)=0
$$
的像上而不越过边界。移动量至多 $\exp(m^{o(1)}-m^\beta)+O(e^{-m^\rho})$，用多项式导数界即可。沿平面曲线，代入的乘积次数至多 $(e+1)\deg F$。用 [1902](1902_slicing_neighborhoods_of_low_degree_zero_sets.md) 的曲线分段，仍至多遇 $K^{O(1)}r$ 个严格符号类。乘积恒零的分量不提供计入的旗。

记每类所计旗数为 $a$，用到的点数、行数为 $u,v$。有
$$
        \sum u,\sum v\le K^{O(1)}m^3r,\qquad
           a\le K((uv)^{2/3}+u+v).
$$
在 $a\le 2K(u+v)$ 的类直接相加。其余类用 $a^{3/4}\le (2K)^{3/4}(uv)^{1/2}$，留出 $a^{1/4}$ 取最大值。得到
$$
           \sum a\le K^{O(1)}
                      \big(m^3 r+m^4 r^{-1/4}\big)<m^4/(2K).
$$
故有 $m^{4-o(1)}$ 面旗落在乘积的小值区。将五变量同时除以 $U$ 再归一，最大系数模损失不超过 $U^{O(r)}$ 倍。用指数 $\beta_0$ 违反 [2427](2427_one_tangent_adds_a_fifth_independent_coordinate.md#s1)。

<a id="s3"></a>

## 3　把小值改为到实曲线的距离

取固定 $\theta<\beta'<\beta''<\beta$。写 $G_p(S,V)=\sum c_j(S)V^j$。有一份 $c_j$ 的最大系数模为一。每点除至多 $\deg G_p$ 面旗外，$|c_j(s_i)|\ge e^{-m^{\beta'}}$，否则由一元插值矛盾。在其余命中旗上，按 [1896 第 2 节](1896_iterated_interpolation_from_small_polynomial_values_with_multiple_roots_and_degree_drops.md) 的估计，$D_i'(x_p)$ 到 $G_p(s_i,\cdot)$ 一个复根的实部相差至多 $e^{-m^{\beta''}}$。这里输入的模至多 $\exp(m^{o(1)})$，不影响指数。

按 $S$ 列出所有复根的实部，对代入后恒零的纤维取空表。该有限值半代数图落在非零实低次方程上，同 [2425](2425_extrapolation_from_a_pencil_of_flags.md#s1)。故用指数 $\beta''$ 回到邻域版。交换两端即得对偶结论。$\square$

这也说明，若读数超出全局空间，其沿行的一阶导数不能在完整主幂数量的旗上由逐点的低次多项式拟合。即使逐点给多值半代数预测，或逐点允许竖直分量，仍有上述损失。
