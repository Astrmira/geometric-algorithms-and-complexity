# 2444　沿旗的两条纤维保留长方向，代数方程的底坐标次数只付一次

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2369](2369_complex_polydiscs_from_separated_stars.md) · [2371](2371_relative_motion_of_algebraic_roots_without_a_separation_assumption.md) · [2421](2421_tracking_higher_derivatives_of_nearby_algebraic_branches.md) · [有限核验](../experiments/handbook_20261223/long_flag_tubes_tangent_recovery_and_truncated_jets.py)

<a id="main"></a>

<a id="s1"></a>

## 1　需要避开的零点

用 [2368 第 2 节](2368_stable_linewise_interpolation_to_nearly_linear_degree.md#s2) 的图。度数 $m^{1+o(1)}$，点、行数 $m^{3+o(1)}$，旗数 $m^{4+o(1)}$，坐标模与星上间距倒数至多 $m^C$。旗上
$$
                        |y_p-s_ix_p-b_i|\le \tau\le e^{-m^\rho}
$$
其中 $0<\rho<1$ 固定。记 $z_f=(x_p,y_p,s_i)$，$f=pi$。导子为
$$
                 P=\partial_X+S\partial_Y,\qquad Q=\partial_S .
$$
取 $0\le\alpha<\lambda<\rho$。给定 $m^{o(1)}$ 个非零复多项式 $g(X,Y,S)$，次数均至多 $m^{\alpha+o(1)}$。在每个中心用两种局部坐标，
$$
 \begin{array}{c|ccc}
             &\text{长坐标 }t&u&v\\ \hline
      P& X-x_p&S-s_i& Y-y_p-S(X-x_p)\\
      Q& S-s_i&X-x_p&Y-y_p .
 \end{array}                                                       \tag{1}
$$
在各自的坐标中，导子就是固定 $u,v$ 对 $t$ 求导。称
$$
                |t|\le m^{-B},\qquad |u|,|v|\le e^{-m^\lambda}       \tag{2}
$$
为相应的管，坐标取复数。$B$ 是足够大的常数。

**引理。** 除去至多 $m^{3+\alpha+o(1)}$ 面旗外，每个给定的 $g$ 在两管内均满足
$$
             |g(z)|\ge \exp(-m^{\alpha+o(1)})\|g\|_{\rm coeff}.     \tag{3}
$$

确实，对一个次数 $n$ 的 $g$，先在 $S$ 的系数中取最大者，用 [2369 式 (2)](2369_complex_polydiscs_from_separated_stars.md#s1)，再在每点用斜率插值。如 [2421 式 (3)](2421_tracking_higher_derivatives_of_nearby_algebraic_branches.md#s2)，除 $m^{3+o(1)}(1+n)$ 面旗外中心值至少为 $m^{-O_C(1+n)}\|g\|_{\rm coeff}$。这里只用 $n\ll m^{1-o(1)}$、$\tau m^{O_C(1+n)}$ 可略。以下令系数范数为一。

在每行看 $g(X,s_iX+b_i,s_i)$，在每点看 $g(x_p,y_p,S)$。若恒为零，相应旗已在例外中。否则分别删除横坐标或斜率离某个复根小于 $m^{-C}/3$ 的旗，每个顶点至多删 $n$ 面。根分解显示，在以余下参数为心、半径 $m^{-C-4}$ 的复盘内，模至少为中心模的一半。行上把截距平移到通过 $p$，全段误差至多 $\tau m^{O_C(1+n)}$。再在 (1) 中放开 $u,v$，变化至多 $e^{-m^\lambda}m^{O_C(1+n)}$。这就给出 (3)。$\square$

<a id="s2"></a>

## 2　对读数次数和底坐标次数分别计费

给 $H(z,Z)$，系数最大模为一，关于 $z=(X,Y,S)$ 的总次数 $n\le m^{\alpha+o(1)}$，关于 $Z$ 的次数 $1\le k=m^{o(1)}$，在 $\mathbb C(z)$ 上无重根。取 $d,e=m^{o(1)}$ 或零，任意 $0<\eta\le1$。

**结论。** 同样只去掉 $m^{3+\alpha+o(1)}$ 面旗。增大固定 $B$，每个余下中心在两管上都可把 $k$ 个根编号为全纯函数，按中心的根值对应。至少有一个 $Z$ 系数在两管上满足 (3) 且其系数范数为一。每对不同的根差，其模介于中心模的 $1/2$ 至 $2$ 倍。对每个根 $h$，三项 $g=h,P^{d+1}h,Q^{e+1}h$ 均有
$$
                         |g(z)|\le2|g(z_f)|+3\eta .                \tag{4}
$$
$\eta$ 是任意另给的小量，没有要求它大于管的宽度。

用第 1 节时先把 $\lambda$ 换成 $\alpha$ 与 $\lambda$ 之间的固定数。要避开的多项式为一个范数最大的 $Z$ 系数、最高系数、判别式以及以下三个非零多项式。用 [2421 第 3 节](2421_tracking_higher_derivatives_of_nearby_algebraic_branches.md#s3) 的递推将这三个 $g$ 分别写成 $R(z,h)/H_Z(z,h)^b$。分子和分母关于 $z$ 的次数至多 $O((1+d+e)(n+1))$，关于 $Z$ 的次数至多 $O((1+d+e)(k+1))$。作
$$
                L_g(z,U)=\operatorname{Res}_Z(H,R-UH_Z^b).
$$
行列式大小由关于 $Z$ 的次数控制，只有 $m^{o(1)}$。故关于 $z$ 的次数至多 $m^{\alpha+o(1)}$，这里没有把 $n$ 再乘一次。取任一 $0<|\mu|\le\eta$ 使 $L_g(z,\mu)$ 不恒零，各添一份这样的多项式。可选是因为 $H_Z$ 在一般纤维的各根处都非零。

(3) 保证无分歧，根可在单连通的稍大管内编号。沿局部坐标的任一复径向直线，代回原坐标至多把次数加倍。关于根差取值次数的检验用 $H(z,Z),H(z,Z+c)$ 的结式，关于 $g-\mu$ 的检验用上式。在中心避开有限多个取值，便能保证检验沿切片不恒零。因此除有限多个取值以外，每个检验的解数至多 $m^{\alpha+o(1)}$。由 [2371 第 2 节](2371_relative_motion_of_algebraic_roots_without_a_separation_assumption.md#s2) 的对数导数估计，把各轴半径都缩小一个多项式倍数，根差和 $g-\mu$ 的模在中心的 $1/2$ 至 $2$ 倍之间。这给出 (4)，(2) 所需的半径仍可保留。$\square$

只在管的长方向才需要读到 $m^{\alpha+o(1)}$ 阶。短方向只读到 $m^{o(1)}$ 阶。若把三个方向都缩到 $e^{-m^\lambda}$ 再读同样多阶，Cauchy 估计会付出 $\exp(m^{\alpha+\lambda+o(1)})$，在 $\alpha$ 接近 $\rho$ 时不够。
