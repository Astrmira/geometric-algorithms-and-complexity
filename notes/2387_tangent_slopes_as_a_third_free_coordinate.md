# 2387　用一根非平凡的真核列，把一阶切向变成第三个可检验的坐标

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2368](2368_stable_linewise_interpolation_to_nearly_linear_degree.md) · [2369](2369_complex_polydiscs_from_separated_stars.md) · [2386](2386_half_square_bound_for_exact_polynomial_kernels.md) · [有限核验](../experiments/handbook_20261223/directional_jets_curve_recovery_and_plane_models.py)

<a id="main"></a>

<a id="s1"></a>

## 1　选择曲线的第二坐标

按 [2386](2386_half_square_bound_for_exact_polynomial_kernels.md#s2) 反设，$d=m^{o(1)}$，$r=\dim W_d>b_d$。由 [2374](2374_a_triangular_spectral_count_at_every_sublinear_power.md#s2)，对任何 $j=m^{o(1)}$ 都有 $\dim W_j\le n_j$。实真核有一列 $u$ 到纯横坐标列空间 $V_d$ 的最大模距离为一，且 $\|u\|_\infty=1$，从任一非平凡列减去最佳一致逼近再缩放即可。把 $u$ 也取作一项基。每行插值式记为 $u_i(X)$。

后面称次数为 $m^{o(1)}$ 的多项式为低次式，允许逐表选取任意复系数。界对给定的统一次数预算一致。向量的坐标数、乘积中的因子数、行列式的阶数也可为 $m^{o(1)}$。反复做**固定轮数**的多项式次数运算仍在此范围。

**结论。** 每面早旗给三元组
$$
                         (x_p,u_p,v_{pi}),\qquad
                               v_{pi}=u_i'(x_p).
$$
任一非零低次三元式在这些三元组上精确为零的旗数至多 $m^{3+o(1)}$。因此不能在 $m^{4-o(1)}$ 面旗上满足一条这样的方程。下面也会用到任一非零低次二元式在 $(x_p,u_p)$ 上的零点数至多 $m^{2+o(1)}$。

<a id="s2"></a>

## 2　绝大多数点的全部切向不同

由 [2368](2368_stable_linewise_interpolation_to_nearly_linear_degree.md#s2) 取 $F(X,Y)$，总次数至多 $d$，系数至多 $m^{O(d)}$，满足
$$
          \|F|_P-u\|_\infty,\quad
          \max_i\|F(X,s_iX+b_i)-u_i(X)\|_{\rm coeff}
                                      \le \exp(-m^{1-o(1)}).
$$
因为 $u$ 到 $V_d$ 的距离为一，$\partial_Y F$ 的系数范数至少 $m^{-O(d)}$，否则 $F(X,0)$ 就够了。由 [2369](2369_complex_polydiscs_from_separated_stars.md#s1) 式 (2)，除至多 $m^{2+o(1)}$ 个点，有 $|\partial_Y F(x_p,y_p)|\ge m^{-O(d)}$。在其余点，
$$
   v_{pi}=\partial_X F(x_p,y_p)+s_i\partial_Y F(x_p,y_p)
                                     +O(\exp(-m^{1-o(1)})).
$$
这是先在行多项式的系数上求导，再换回实际点值。斜率间距至少 $1/m$，所以同一点上各条指定曲线的 $v_{pi}$ 两两不同。称这样的点为普通点。

<a id="s3"></a>

## 3　先检验 $(x,u)$

任一非零多项式 $R(X,U)$ 次数至多 $j=m^{o(1)}$。若有 $m^{2+\alpha}$ 个点为零点，固定 $\alpha>0$，从这些点出发有至少 $m^{3+\alpha-o(1)}$ 面旗。行上至多 $jd$ 个零点的行合计至多 $m^{3+o(1)}$ 面这样的旗。其他行均有
$$
                               R(X,u_i(X))\equiv0
$$
因为左端次数至多 $jd$。至少有一普通点属于超过 $j$ 条这样的行，否则这些行上的总旗数被 $j|P|$ 加全部非普通点的度数和控制，矛盾。

在这个普通点的 $(x_p,u_p)$ 处平移 $R$，取最低非零齐次项 $R_k$，$k\le j$。代入各条曲线得到 $R_k(1,v_{pi})=0$，有超过 $j$ 个不同根，矛盾。故二元零点计数成立。对三元式按最后一项的幂展开，取一份非零二元系数。该系数的零点与非普通点合计至多 $m^{2+o(1)}$ 个。余点只须各付三元式的次数，得第 1 节结论。

<a id="s4"></a>

## 4　所有真核列上的一个零点规则

任一非零列 $f\in W_j$，$j=m^{o(1)}$，精确为零的点数至多 $m^{2+o(1)}$。把列归一到最大模一，按 [2368](2368_stable_linewise_interpolation_to_nearly_linear_degree.md#s2) 取平面式，其系数范数至少 $m^{-O(j)}$。每个列值为零的点都使平面式满足 [2369](2369_complex_polydiscs_from_separated_stars.md#s1) 式 (2)。常数列情形直接成立。这也适用于复列。

若基向量的任意低次多项式在 $m^{2+\alpha}$ 个点上为零，则它在全部点上为零，并且逐行代入整条多项式曲线后恒为零。确实这一列本身就在 $W_{j d}$ 内，$j$ 为代入式次数，第二项再用行长远大于 $j d$。特别地，无须假设提升后的点两两不同。
