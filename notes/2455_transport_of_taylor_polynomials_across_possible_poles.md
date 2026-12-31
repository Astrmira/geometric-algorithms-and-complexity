# 2455　同行两端的展开多项式怎样越过中间的奇点

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2453](2453_a_weighted_vector_of_all_derivatives_of_the_cutting_polynomial.md) · [2454](2454_vertical_motion_of_the_level_and_transport_of_transverse_jets.md) · [有限核验](../experiments/handbook_20261223/weighted_jets_multilevel_gluing_and_ordered_spectral_growth.py)

<a id="main"></a>

<a id="s1"></a>

## 1　只延拓系数的有理函数

在 [2454](2454_vertical_motion_of_the_level_and_transport_of_transverse_jets.md) 的同一批中看其中一条行 $i$。从该批的余旗再删去至多 $m^{c+\eta+o(1)}$ 面，就有对余下的任意 $pi,qi$ 以及任意固定 $c<\lambda'<\lambda$，
$$
                  \|R_p-R_q\|_{\rm coeff}\le \exp(-Wm^{\lambda'}).
                                                                    \tag{1}
$$

先说明有理式的代价。$h_{jk}(Z)$ 是用 $A,D_y$ 对 $z$ 连续作用 $j+k$ 次再除以 $j!k!$。对 $P/f_z^l$ 作用一次 $A$，可写为
$$
           \frac{f_z(f_zP_x-lP f_{zx})-f_x(f_zP_z-lP f_{zz})}
                       {f_z^{l+2}},
$$
$D_y$ 同理。于是 $R_Z$ 及其一阶中心偏导的各个系数，分母可统一用 $f_z^{2d+2}$，分子、分母次数至多 $O((d+1)(D+1))$，系数和至多 $\exp(Wm^{c+o(1)})$。每步只乘有界个 $f$ 的偏导或次数因子，步数为 $m^{o(1)}$。用 [2453 式 (1)、(3)](2453_a_weighted_vector_of_all_derivatives_of_the_cutting_polynomial.md#s1)，在每个余点分母模至少为
$$
                            \exp(-Wm^{c+\lambda+o(1)}) .
$$
把 $Z_p$ 换成 $C_i(x_p)$，分子和分母的改变量均至多 $\exp(-Wm^\sigma+Wm^{c+o(1)})$。因 $\sigma>c+\lambda$，分母不为零，有理式的改变量为 $o(r)$。由 [2454 式 (5)](2454_vertical_motion_of_the_level_and_transport_of_transverse_jets.md#s3) 得
$$
   \|R_{C_i(x_p)}-R_p\|_{\rm coeff}\le r,\qquad
   \left\|\left.\frac{d}{dt}R_{C_i(t)}\right|_{t=x_p}\right\|_{\rm coeff}
                                                       \le rB .     \tag{2}
$$

<a id="s2"></a>

## 2　复平面上的一条折线

令 $g(t)$ 逐个取 (2) 中导数的各个系数。作为有理函数，它们分子、分母的总次数之和至多 $m^{c+o(1)}$，因为代入曲线和数全部系数都只乘 $m^{o(1)}$。略去恒零的导数。若一条行尚有余旗，各分母均非零多项式。列出这些分子分母的全部复根。删去 $x_p$ 距某根不足 $e^{-W}/4$ 的旗，费用如篇首。

给任意余下的 $x_p,x_q$，先从 $x_p$ 竖直走到虚部 $h\in[1,2]$，再水平走到 $x_q+ih$，最后竖直走到 $x_q$。为保证两条竖边也安全，删旗时加上 $x_p$ 距某根的**实部**不足 $e^{-W}/4$ 的情形，仍是同一费用。取 $h$ 到每个根的虚部距离至少为 $1/(10(1+N))$，其中 $N$ 是列出的根数。整条路程至多 $O(e^W)$，与所有根的距离至少为 $\exp(-O(W))$。所以对每个根 $\alpha$ 及路上每个 $t$，由三角不等式，
$$
              \frac{|t-\alpha|}{|x_p-\alpha|},\quad
              \frac{|x_p-\alpha|}{|t-\alpha|}\le\exp(O(W)).
$$
分解成一次因子，得到 $|g(t)|\le |g(x_p)|\exp(Wm^{c+o(1)})$。若有非零常数项或分母为常数，上界不变。沿路径积分的是已有有理函数的导数，原函数在路径上无极点。为此可在列根时把 $R_{C_i(t)}$ 的公共分母也加入。于是两端每个系数的改变量至多
$$
                            r\exp(Wm^{c+o(1)}).
$$
由 $\lambda>c$ 和 (2) 得 (1)。不需要在中间各个实点上选择连续的隐函数支。
