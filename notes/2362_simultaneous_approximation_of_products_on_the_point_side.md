# 2362　一组行内插值条件同时限制所有乘积，行与行可用不同参数

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2361](2361_growing_local_widths_in_the_full_critical_table.md) · [有限核验](../experiments/handbook_20261223/critical_rectangles_weights_and_vertical_prefixes.py)

<a id="main"></a>

<a id="s1"></a>

## 1　共同的小空间

取 [2361](2361_growing_local_widths_in_the_full_critical_table.md#s1) 的图。在每面旗 $(p,i)$ 上给 $s_{pi}\in[-1,1]$，只要求同一行内的参数互异，且最小间距至少 $\exp(-m^{\omega+o(1)})$，$\omega\ge0$。各行可以分别平移缩放，甚至不需来源于同一张横坐标表。

给 $k=m^{h+o(1)}$，$0\le h<1$，满足
$$
                         \omega+h<\rho .
$$
取任意 $0<\theta<\rho$。有点侧的一个共同线性子空间 $V$，对每个固定整数 $t\ge0$ 满足
$$
                         \dim V\le m^{f_a(h,t)+o(1)},\qquad
           f_a(h,t)=a(1-1/a)^t+(2a+t)h,                            \tag{1}
$$
使下述所有实列 $Y$ 到 $V$ 的距离均不超过 $\exp(-m^\theta)$。

每个 $Y$ 都容许在每行各自选实多项式 $P_i$，次数小于 $k$，并满足
$$
                         |Y_p-P_i(s_{pi})|\le\exp(-m^\rho).         \tag{2}
$$
对 $Y$ 和 $P_i$ 的大小没有另作限定。等价地，本结论也有齐次版本，可把 (2) 及结论右端同时乘任意给定非负数。

**证明。** 点端存一个未知量，行端存 $k$ 个系数，逐旗比较点值和行多项式值。同一行的任意 $k$ 个位置给出 Vandermonde 方阵。每根 Lagrange 基多项式的系数一范数至多
$$
                        2^{k-1}\exp((k-1)m^{\omega+o(1)}),
$$
由分子各根的模至多一、分母的各个差有间距下界即可。故行范数和所需逆范数均不超过 $\exp(m^\beta)$，取固定 $\omega+h<\beta<\rho$。

取 $\beta<\rho'<\rho$。用 [2361](2361_growing_local_widths_in_the_full_critical_table.md#s1) 在 $\exp(-m^{\rho'})$ 处取右奇异子空间，将它投到点端得到 $V$。任一读数把 $Y$ 和全部 $P_i$ 系数并在一起，在大奇异值方向上的投影范数至多
$$
                m^{O(1)}\exp(-m^\rho+m^{\rho'})\le e^{-m^\theta}.
$$
坐标投影不增范数，故得结论。

<a id="s2"></a>

## 2　乘积的个数不进误差

给一批点列 $Y^{(j)}$，模至多一。每列在每条行上以某个次数至多 $b$ 的多项式满足 (2)，$b\ge1$。取整数 $D\ge1$，使 $k=bD+1=m^{h+o(1)}$ 满足上述两条指数限制。则所有至多 $D$ 项的逐点乘积，允许重复并包括空乘积，都距同一个满足 (1) 的空间至多 $e^{-m^\theta}$。

只需把行多项式逐项相乘，因只在给定位置比较，各因子在那里以 $1+e^{-m^\rho}$ 为界。故误差至多 $D e^{-m^\rho}(1+e^{-m^\rho})^{D-1}$，将 $\rho$ 略减即可。即使乘积总数非常大也不需乘这个总数。对各个乘积取系数一范数不超过一的线性组合，同一距离界仍成立。

这个结论允许用相同的 $V$ 处理无穷多份输入。只对每列或每个乘积估计距离，未将误差直接作为整张任意宽矩阵的算子范数上界。

<a id="s3"></a>

## 3　实际坐标的一种使用方式

短横坐标在 [1929](1929_the_early_seed_exponent_at_five_quarters_for_short_abscissae.md#main) 的临界假设下，先给每条早行用自身的横向直径归一参数，可取 $\omega=0$。对任意固定 $0<\theta<\rho$，任何整数 $D=m^{o(1)}$，所有有界且在该早图每行都有 $\exp(-m^\rho)$ 精度仿射拟合的列，其至多 $D$ 次乘积同时只需 $m^{o(1)}$ 维。

若要使用真实纵坐标，应先把误差换成所用纵向单位，下面给出精确的版本。取一份仿射函数 $g$，尺度 $B>0$，若
$$
                 \max_{p\in G}|y_p-g(x_p)|\le B,\qquad
                                  \tau/B\le e^{-m^\rho}
$$
则 $(y-g(x))/B$ 可作为其中一列。允许加入有界归一横坐标。若不满足该大小条件，可先用第 1 节直接读纵坐标本身，或用齐次版按单位付费。

在一般平面 $3/2$ 的临界假设下，用 [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md#main) 的图有 $a=3$，同一行内横距大于 $1/m$，$\omega=0$，早段误差至多 $\exp(-m^{1-o(1)})$。故任意 $h<1$ 可在适当 $\rho>h$ 下用 (1)。在精确子表上也可令误差为零，取实际核的点侧限制。
