# 2322　接近一条方程时，只排除一个方向就能沿其余直线读数

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [1894](1894_simultaneous_elimination_of_private_real_variables_with_fixed_common_parameters.md) · [1896](1896_iterated_interpolation_from_small_polynomial_values_with_multiple_roots_and_degree_drops.md) · [有限核验](../experiments/handbook_20261223/activation_colors_late_exponents_and_directional_derivatives.py)

<a id="main"></a>

<a id="s1"></a>

## 1　不要求附近有实零点

设 $P(T,Z)$ 是次数至多 $D\ge2$ 的非零实多项式，$\|P\|_\infty$ 指最大系数模。$p=(t,z)$ 和下文直线的斜率、截距都在某个固定有界盒内。取 $m\ge2$，$R\ge C D^2\ln(2mD)$，$C$ 可按盒取。假定
$$
                       |P(t,z)|\le e^{-R}\|P\|_\infty .
$$
给任意多条直线 $Z=c_i T+d_i$，要求斜率间距至少 $1/m$ 且 $|z-c_i t-d_i|\le e^{-R}$。

可选一个偏导数 $Q=\partial_T^a\partial_Z^b P$，允许 $a=b=0$。除了至多一条原直线外，对于每条线，甚至把其两个系数各改动至多 $e^{-R}$ 得到 $\widehat c,\widehat d$，一元式
$$
                   f(X)=Q(X,\widehat c X+\widehat d)
$$
都不是常数，并有一个复根 $\zeta$ 满足
$$
                    |\zeta-t|\le \exp(-R/(8D)).                   \tag{1}
$$
这一选择允许依赖 $p,P,R$，排除哪条原线不依赖改动。对每一个预定的误差层只需排除一条，$D$ 可以超过方向总数。

<a id="s2"></a>

## 2　相邻两阶导数的比值

证明时将 $P$ 除以最大系数模。令 $A_k$ 为在 $p$ 处全部 $k$ 阶偏导的最大模，$0\le k\le D$。在固定盒内作 Taylor 展开再平移回去，各项的系数和至多是对应导数模乘 $\exp(O(D\ln(2D)))$。故某个 $A_k$ 至少为 $\exp(-O(D\ln(2D)))$。取第一个 $k$ 满足
$$
                   A_k\ge \exp\big(-3R/4+kR/(4D)\big).
$$
它存在且 $k\ge1$。从取到 $A_k$ 的导数中去掉一步求导，得到 $Q$。于是
$$
       \|\nabla Q(p)\|_\infty=A_k\ge e^{-3R/4},\qquad
                        |Q(p)|<A_k e^{-R/(4D)} .
$$
若两条原线同时有 $|Q_T+c_i Q_Z|<A_k/(C_1 m)$，相减先得 $|Q_Z|<2A_k/C_1$，再得 $|Q_T|<A_k$，取 $C_1$ 足够大即矛盾。

固定其余任一条线。盒上 $Q$ 的前两阶导数模至多 $\exp(O(D\ln(2D)))$。替换直线并在 $t$ 处取值，得到
$$
        |f(t)|\le 2 A_k e^{-R/(4D)},\qquad
        |f'(t)|\ge A_k/(2 C_1m).
$$
若 $f(t)=0$ 已经完成。否则由 $f'/f=\sum_\zeta 1/(X-\zeta)$，根按重数相加，最近根的距离至多 $D|f(t)|/|f'(t)|$，得 (1)。归一化因子不影响所选导数的根。

<a id="s3"></a>

## 3　读数公式

若 $P$ 来自公共参数表上整式的代入，读数只用未归一化的偏导。给定 $\widehat c,\widehat d$，可读取 (1) 的 $\operatorname{Re}\zeta$。具体地，固定 $f$ 的实际次数 $l$，按此截次取
$$
                     \operatorname{Res}_W(f(W), f(2X-W)).
$$
它是非零一元式，根包含所有两根平均值，因为两式在 $W$ 有公共根当且仅当 $2X$ 为两根之和。实系数使共轭根之平均给出所需实部。按 [1894 第 3 节](1894_simultaneous_elimination_of_private_real_variables_with_fixed_common_parameters.md#read) 指定实根处所有导数符号，另要求该结式非零多项式。对每一组参数均至多有一个输出。

若原整式包括参数在内的总次数至多 $D$，对数一范数至多 $H\ge1$，则上述关于参数、$\widehat c,\widehat d,X$ 的多项式总次数至多 $D^{O(1)}$，对数一范数至多 $(H+1)D^{O(1)}$。这是固定偏导、二项展开、阶数至多 $2D$ 的行列式和求导的直接估计。$\widehat c,\widehat d$ 作为自由输入暂未代入自身的读数公式。所选导数次数、截次和根的符号条件只在选定公式时用一次。
