# 2491　在有限旗表的读数上求导，两种三重交换子都消失

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [1939](1939_two_contact_derivatives_and_polynomial_sums_on_closed_walks.md) · [2487](2487_two_sided_piecewise_readings_for_every_fixed_flag_derivative.md) · [2488](2488_subpower_transfer_of_balanced_interpolation_to_separated_flags.md) · [2489](2489_fixed_order_taylor_expansion_in_rescaled_flag_boxes.md) · [2490](2490_assembling_patchwise_derivatives_on_most_flags.md) · [有限核验](../experiments/handbook_20261223/rescaled_flag_boxes_and_central_derivatives.py)

<a id="main"></a>

<a id="s1"></a>

## 1　读数上的两个导子

固定 [2487](2487_two_sided_piecewise_readings_for_every_fixed_flag_derivative.md#s1) 的图序列。允许函数只定义在除 $o(|E|)$ 面以外的旗上。读数之间的等价指略去 $o(|E|)$ 面旗后差为 $m^{-\omega(1)}$，要求一致。取具有该文双向表示且模至多 $m^{o(1)}$ 的实函数，按这个等价关系取商，记为 $\mathcal A$。这是含单位元的实交换代数。只在共同定义域内实施每次运算，表示可用公式对的编号，故份数仍为 $m^{o(1)}$。

用 $P$ 表示沿行对 $x$ 求导，用 $Q$ 表示沿点束对 $s$ 求导。由 [2490](2490_assembling_patchwise_derivatives_on_most_flags.md#s2)，这在 $\mathcal A$ 上给出两个导子。置 $Z=[Q,P]$，算子乘积从右向左作用。

**定理。** 在整个 $\mathcal A$ 上有
$$
                  [P,Z]=[Q,Z]=0 .                                 \tag{1}
$$
特别地，$\partial_x^*=P-sZ,\ \partial_y^*=Z,\ \partial_s^*=Q$ 是两两交换的三个导子。在协调的底坐标 $x,y,s$ 上，它们的作用就是三个普通偏导。这里 $y$ 在点端为常数，在行端取 $s_i x+b_i$，两者由关联精度相容。$P x=1,\ Py=s,\ Ps=0,\ Qx=Qy=0,\ Qs=1$，所以 $Zy=1$。

<a id="s2"></a>

## 2　一份局部公式要用到底

给任意 $w\in\mathcal A$，用 [2490](2490_assembling_patchwise_derivatives_on_most_flags.md#s1) 的各批各盒给同一面旗指定一份局部公共多项式 $H$。回到原来的底变量，置
$$
 F(x,y,s)=H\big((x-x_0)/h,(y-y_0-s_0(x-x_0))/h^2,(s-s_0)/h\big),
 \qquad P_0=\partial_x+s\partial_y,\quad Q_0=\partial_s .
$$
每个顶点仍只需 $m^{o(1)}$ 种选择。对任意预定长度 $l$，在该处作对角选择时可令截断阶数趋于无穷，同时保证在对应盒扩张常数倍的范围上，$H$ 及其至 $l+1$ 阶的导数都为 $m^{o(1)}$。事实上每个固定截断阶先有 [2488](2488_subpower_transfer_of_balanced_interpolation_to_separated_flags.md#s1) 的次幂系数界，固定次求导与有界盒求值不改量级，再让阶数充分慢地增长即可。$h^{-1}$ 在对角选择后也是 $m^{o(1)}$。

于是用 $F$ 给出的点、行端多项式表示 $w$。对任意长度不超过 $l$ 的算子串，将其中 $P,Q$ 换成 $P_0,Q_0$，直接作用于**同一份** $F$。所得多项式的点端和行端限制仍是双向表示，代入实际近似旗的差由上一段的界和 $\tau=m^{-\omega(1)}$ 控制。在点端求一次导数等于作用 $Q_0$ 后限制，在行端求一次导数等于作用 $P_0$ 后限制。由 [2490](2490_assembling_patchwise_derivatives_on_most_flags.md#s2) 的唯一性逐步归纳，这些值代表原算子串作用于 $w$ 的结果。

取 $l=3$，由 $[Q_0,P_0]=\partial_y$ 及其与两者交换即得 (1)。再用 $Qs=1,\ Zs=0$ 验算三个新导子的对易性。$\square$

并没有把一张有限图直接等同于连续旗空间。这里的商丢弃稀少的旗，还会把小于所有固定负幂的非零量当成零。在这个意义下，有限次混合微分可以不依赖于每一步选的局部公式。
