# 2421　同时追踪代数根和两种高阶导数，即使判别式极小

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2369](2369_complex_polydiscs_from_separated_stars.md) · [2371](2371_relative_motion_of_algebraic_roots_without_a_separation_assumption.md) · [2420](2420_finite_contact_jets_by_divisibility_at_zero_and_one.md) · [有限核验](../experiments/handbook_20261223/two_thresholds_contact_jets_and_implicit_derivatives.py)

<a id="main"></a>

用 [2418](2418_singular_counts_with_growing_flag_bidegrees.md#s2) 的图及 [2368](2368_stable_linewise_interpolation_to_nearly_linear_degree.md#s2) 的 $K\ge\ln(2m)$。旗 $p i$ 的中心为 $z_{pi}=(x_p,y_p,s_i)$，坐标变量为 $z=(X,Y,S)$，导子 $P,Q$ 如 [2420](2420_finite_contact_jets_by_divisibility_at_zero_and_one.md#s1)。固定 $d,e\ge0$。设复多项式 $H(z,Z)$ 总次数至多 $n\ge1$，最大系数模为一，关于 $Z$ 次数 $k\ge1$，在 $\mathbb C(z)$ 上无重根。写
$$
         J=K+n+d+e+2,\qquad J^{100}\le m .
$$
本篇只在 $m$ 充分大时使用，起始门槛可依赖坐标指数 $C$。

<a id="s1"></a>

## 1　一个统一的小圆盘

取任意 $0<\lambda\le1$。除 $O_C(J^{10}m^3)$ 面旗外，在每个中心 $z_0$ 的复三重圆盘
$$
                         \|z-z_0\|_\infty\le e^{-J^{10}}           \tag{1}
$$
及其某个开邻域内，全部 $k$ 个根可写成单值全纯函数 $h_i$。在整个 (1) 上有

1. $H(z,\cdot)$ 至少一个系数的模不小于 $e^{-J^{10}}$。
2. 各根差的模在其中心值的 $1/2$ 至 $2$ 倍之间。
3. 对 $g=h_i,P^{d+1}h_i,Q^{e+1}h_i$ 三类函数中的每一项，
$$
                       |g(z)|\le 2|g(z_0)|+3\lambda .               \tag{2}
$$

第三条让中心处的导数小值传到整个盘。这里甚至允许某一高阶导数在某个根上恒为零。$\lambda$ 可比盘半径小任意多倍。

<a id="s2"></a>

## 2　避开预先给出的多项式

对任一非零三元多项式 $f$，次数 $1\le D\le J^5$，有
$$
       |f(z_{pi})|\ge m^{-O_C(D)}\|f\|_{\rm coeff}
             \quad\text{除 }O(K^3 D m^3)\text{ 面旗外}.              \tag{3}
$$
取一个达到最大系数的 $S$ 系数，在点侧用 [2369 式 (2)](2369_complex_polydiscs_from_separated_stars.md#s1)。其证明只需在次数 $D$ 上有足够的分离邻居，且 $\tau m^{O_C(D)}=o(1)$，此处均成立。把例外点数乘最大度，其余每点至多 $D$ 个斜率例外，否则用 $D+1$ 个斜率反插即可。非零常数无需删除。按系数界直接估计一阶偏导，(3) 使得在半径 $e^{-J^8}$ 的盘上函数变化至多是中心模的一半。全部估计对系数的共同缩放不变。

将 (3) 用于 $H$ 的一个最大范数系数、最高系数和关于 $Z$ 的判别式。于是根能在较大的盘内同时编号，且第 1 条成立。对根差用 [2371](2371_relative_motion_of_algebraic_roots_without_a_separation_assumption.md#s2) 的一元切片论证，维数由二变三没有影响。所需缩小只是关于 $J$ 的多项式倍数。

<a id="s3"></a>

## 3　给导数另作一个消去式

记 $A=H_Z$，先取 $D_0=P$ 或 $Q$。沿任何一个根，
$$
                      D_0 h=-\frac{D_0 H}{A}(z,h(z))
$$
右端 $D_0$ 固定 $Z$。反复使用链式法则，$D_0^j h$ 可写成 $R_j(z,h)/A(z,h)^{2j-1}$。若当前分子为 $R$、分母指数为 $b$，下一分子为
$$
       A^2 D_0 R-AH_{D_0}R_Z-bR A D_0 A+bR H_{D_0} A_Z ,
                 \qquad H_{D_0}=D_0 H .
$$
因此 $\deg R_j\le (2j-1)(n+1)$。原根本身用 $R=Z,b=0$。对这三种 $g$ 各作
$$
                 L_g(z,U)=\operatorname{Res}_Z(H,R-U A^b).
$$
这个记号只区分三种运算，不指定第几个根。它在 $\mathbb C[z,U]$ 中非零，因在一般 $z$ 上 $A$ 在每个根处非零。Sylvester 行列式大小 $O(J^2)$，条目次数 $O(J^2)$，总次数至多 $J^5$。各选一个非零 $\mu$，$|\mu|\le\lambda$，使 $L_g(z,\mu)$ 不恒零。仅须再对三份这样的多项式用 (3)。在留下的盘上，所有相应的 $g-\mu$ 均无零点。

固定中心的一条复直线，沿单位方向参数化。在切片上除至多有限个 $u$ 外，$g=u$ 至多有 $J^5$ 个解，因为都使 $L_g(z,u)$ 为零，且只须避开中心处的有限个根就能保证它沿切片不恒零。由 [2371 第 2 节](2371_relative_motion_of_algebraic_roots_without_a_separation_assumption.md#s2) 对全纯无零点函数的对数导数估计，缩小 $O(1+J^5)$ 倍后，
$$
              |g(z)-\mu|\le 2|g(z_0)-\mu| .
$$
这就给出 (2)。所有缩小均在 (1) 预留的范围内。整个证明不除以判别式的数值下界，只在无分歧区域作了形式求导。
