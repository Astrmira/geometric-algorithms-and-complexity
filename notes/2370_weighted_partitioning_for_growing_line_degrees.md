# 2370　按行内次数给新增坐标计权，方程关于读数本身的次数可以很低

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [1903](1903_one_extra_coordinate_per_line_from_local_curves_to_a_common_surface.md) · [2368](2368_stable_linewise_interpolation_to_nearly_linear_degree.md) · [2369](2369_complex_polydiscs_from_separated_stars.md) · [有限核验](../experiments/handbook_20261223/growing_degree_partition_roots_and_triangular_dimensions.py)

<a id="main"></a>

<a id="s1"></a>

## 1　先把逐行多项式放在一张曲面附近

用 [2368](2368_stable_linewise_interpolation_to_nearly_linear_degree.md#s2) 的图。设 $L=dK^{400}$，$\tau\le e^{-L}$。给 $|w_p|\le1$ 和每行次数至多 $d$ 的实多项式 $q_i$，要求
$$
                       |w_p-q_i(x_p)|\le e^{-L}\qquad(p\sim i).
$$
每行都有 $d+1$ 个横距足够的样本，故 $\|q_i\|_{\rm coeff}\le m^{O_C(d)}$。

给 $X,Y$ 权一，$Z$ 权 $d$。有实多项式 $H(X,Y,Z)$，系数最大模为一，加权次数至多 $T=dK^{31}$，关于 $Z$ 的次数 $k$ 在 $1$ 到 $K^{31}$ 之间，在 $\mathbb C(X,Y)$ 上无重根。可以去掉 $o(|E|)$ 面旗，使对每条还有余旗的行都满足
$$
             \|H(X,s_iX+b_i,q_i(X))\|_{\rm coeff}\le e^{-L/3}.      \tag{1}
$$
并不要求最高次项的系数大，也不要求判别式的系数大。可将 $T$ 向下取整。

<a id="s2"></a>

## 2　用加权单项式平分严格符号类

按 [1903](1903_one_extra_coordinate_per_line_from_local_curves_to_a_common_surface.md#partition) 的办法给三维点 $(x_p,y_p,w_p)$ 作多项式分割，保留标号重数。取 $h$ 使 $M=2^h$ 在 $d^2K^{90}$ 和 $2d^2K^{90}$ 之间。第 $j$ 次同时平分至多 $2^{j-1}$ 类，用加权次数
$$
                   O\big(\min(2^{j/2},(2^j d)^{1/3})\big).          \tag{2}
$$
当 $2^j\le d^2$，只用 $X,Y$ 两个变量已有足够多的单项式。否则取 $r$ 为 $(2^j d)^{1/3}$ 的充分大常数倍，三个次数分别可取至 $\lfloor r/3\rfloor,\lfloor r/3\rfloor,\lfloor r/(3d)\rfloor$，同样有多于 $2^{j-1}$ 个单项式。平分时把每个标号换成小球上的概率，使用系数单位球面上各类正负质量差构成的奇映射，取零点，再让球半径趋零。非零多项式的零集体积为零，故和普通次数的平分证明相同。

所得各式乘积 $H_0$ 归一到系数最大模为一。加权总次数为 $O(dK^{30})$，因为 (2) 沿两段几何级数求和。每个严格符号类中的点数至多 $Km^3/M$。

<a id="s3"></a>

## 3　读数不小的旗很少

只看 $|H_0(x_p,y_p,w_p)|>e^{-L/2}$ 的旗。把位置移到
$$
                     (x_p,s_ix_p+b_i,q_i(x_p)).
$$
整条连接线段上 $H_0$ 与原值之差至多 $e^{-L}m^{O_C(T)}$，不能遇到任何因子为零。于是这条旗仍在同一严格符号类。沿一条行，代入 $(X,s_iX+b_i,q_i(X))$ 后乘积次数至多其加权次数，故最多遇见 $O(dK^{30})$ 个严格符号类。乘积恒零的行没有所计的旗。

记 $n_A$ 为类 $A$ 的点数，$u_A$ 为对应的行数。则
$$
            n_A\le Km^3/M,\qquad
            \sum_A u_A\le O(Km^3 dK^{30}).
$$
逐类使用图的矩形关联界，所计旗数至多
$$
 \begin{split}
 K\sum_A((n_Au_A)^{2/3}+n_A+u_A)
 &\le K(Km^3/M)^{2/3} M^{1/3}(\sum_Au_A)^{2/3}
                       +O(K^2m^3 dK^{30})\\
 &\le O(K^{7/3}m^4 K^{-10}+K^{32}m^3d)
                             =o(|E|).
 \end{split}
$$
决定次数范围的地方就在这里。若把三个变量按同一次数计，代入行多项式后还要把次数乘 $d$。

<a id="s4"></a>

## 4　把点值换成整行系数

在次数预算内用极小实扰动将 $H_0$ 改为 $H$。具体取 $k=\lfloor T/d\rfloor$，沿 $Z^k-1$ 的方向加上系数模至多 $e^{-2L}$ 的一项，再按最大系数归一。关于 $Z$ 的最高系数及判别式都可使之非恒零，因为在扰动参数中只有有限个例外。对判别式可直接看参数最高次项，它是 $Z^k-1$ 的非零判别式，$k=1$ 时按常数一处理。$C$ 固定且 $K\to\infty$，故 $H_0$ 和扰动均在所用预算内。

去掉第 3 节的旗，再去掉余旗不足 $T+1$ 面的行。最后损失至多 $(T+1)|I|=o(|E|)$。在余行取 $T+1$ 面余旗。所代入的一元多项式在这些位置至多为 $2e^{-L/2}$，包括移到行上的代价。插值只需 $m^{O_C(T)}$ 倍，故得 (1)。
