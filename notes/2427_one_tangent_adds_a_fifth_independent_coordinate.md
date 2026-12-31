# 2427　额外旗读数的任一侧导数都要再添一个独立坐标

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2423](2423_a_single_excess_direction_is_a_fourth_independent_coordinate.md) · [2425](2425_extrapolation_from_a_pencil_of_flags.md) · [2426](2426_implicit_derivative_recovery_of_row_polynomials.md) · [有限核验](../experiments/handbook_20261223/moving_minors_implicit_flows_and_three_step_boxes.py)

<a id="main"></a>

<a id="s1"></a>

## 1　五个数

用 [2425](2425_extrapolation_from_a_pencil_of_flags.md#s1) 的图和额外读数。固定 $\theta<\beta<\rho$，$n=m^{o(1)}$。仍允许全图的坐标模和间距倒数为 $m^{O(1)}$。定义
$$
          u_{pi}=D_i'(x_p),\qquad v_{pi}=A_p'(s_i).
$$

**定理。** 存在固定 $\kappa>0$，对最大系数模为一、总次数至多 $n$ 的任意复多项式 $H$，有
$$
       \boxed{\quad
       \#\{pi:|H(x_p,y_p,s_i,w_{pi},u_{pi})|\le e^{-m^\beta}\}
                                         \le m^{4-\kappa}. \quad}     \tag{1}
$$
将 $u_{pi}$ 换为 $v_{pi}$ 也成立。每次可重选 $H$。本篇没有同时给出两个导数与前四项的六元独立性。

<a id="s2"></a>

## 2　外推位置从整段区间里取

反设沿子列有 $m^{4-o(1)}$ 面旗命中。若 $H$ 与最后一项无关，用 [2423](2423_a_single_excess_direction_is_a_fourth_independent_coordinate.md#s1) 即矛盾。余下令 $k$ 为关于最后一项的次数，作系数模小于 $e^{-2m^\beta}$ 的一般扰动，保持该次数并使其在前四元的函数域上无重根。只改常数项避开有限个值也可。再归一。由邻居处插值，$D_i,A_p$ 及其一次导数的系数模至多 $\exp(m^{o(1)})$，所以在所计旗上扰动后仍至多 $2e^{-m^\beta}$。

取
$$
               \theta<\gamma<\nu<\beta_0<\beta .
$$
每条命中多于 $n(1+d)$ 面旗的行，作单变量代换
$$
                H(X,s_iX+b_i,s_i,D_i(X),D_i'(X)).
$$
在命中处有误差至多 $2e^{-m^\beta}+\exp(m^{o(1)})(\tau+e^{-m^\rho})$。次数至多 $n(1+d)$，用横距至少 $m^{-C}$ 的邻居插值，系数模至多 $e^{-m^{\beta_0}}$。其他行一共只提供 $m^{3+o(1)}$ 面旗。

用 [2426](2426_implicit_derivative_recovery_of_row_polynomials.md#s1)，再去掉至多 $m^{3+o(1)}$ 面旗。对每个留下的 $pi$，知道
$$
                      (x_p,y_p,s_i,A_p(s_i))
$$
就可从同一份候选表把 $D_i$ 恢复到系数误差 $e^{-m^\nu}$。给每个点输入一个斜率 $S$，代入 $(x_p,y_p,S,A_p(S))$，输出候选表在 $\xi$ 的值。这是一张点端可自选的有限值半代数表，复杂度为亚幂，量词数固定。对**每个** $\xi\in[0,1]$，在 $m^{4-o(1)}$ 面旗上的误差至多 $(d+1)e^{-m^\nu}<e^{-m^\gamma}$。这违反 [2425](2425_extrapolation_from_a_pencil_of_flags.md#s1)。反设不成立，故存在所称的固定幂节省。

交换点和行，再用 $-b_i=s_i x_p-y_p+O(\tau)$ 作变量替换，其逆也为二次。归一化至多损失 $\exp(m^{o(1)})$ 倍，代换误差可吸收，故 $v$ 也满足要求。$\square$

<a id="s3"></a>

## 3　近似方程中导数的选取

若只知道每一端存在某份拟合式，那么换一份同次数、同精度的拟合式也不改变 (1) 的幂节省。两份拟合式在所有相接位置之差至多 $2e^{-m^\rho}$。由插值，它们一次导数在这些位置也只相差 $\exp(m^{o(1)}-m^\rho)$。取 $\beta$ 与 $\theta$ 之间稍小的固定指数即可。

整个论证按子列成立。因此也可把次数上限换为某个足够小的固定正幂 $m^c$，仍有某个固定幂的节省。否则沿 $c,\kappa$ 同时趋零的反例子列，就回到亚幂次数的反设。这里原拟合次数 $d,e$ 仍按本篇开头取亚幂。
