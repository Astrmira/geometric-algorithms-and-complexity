# 2399　同一点允许各行分别微调，哪些零点计数仍能共用

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2369](2369_complex_polydiscs_from_separated_stars.md) · [2387](2387_tangent_slopes_as_a_third_free_coordinate.md) · [2398](2398_rounding_a_shared_product_table_and_private_polynomial_rows.md) · [有限核验](../experiments/handbook_20261223/simultaneous_line_models_and_a_robust_spectral_floor.py)

<a id="main"></a>

<a id="s1"></a>

## 1　用原点值归一

接 [2398](2398_rounding_a_shared_product_table_and_private_polynomial_rows.md#s4)。下文记 $A=m^{(d+1)^c}$，用到固定次幂或固定多个此类量时可增大固定常数 $c$。因 $d=m^{o(1)}$，有 $\ln A=m^{o(1)}$。记低次为 $(d+1)^{O(1)}$ 次，具体上限在使用前固定。

取 $\mathcal B_t$ 的复线性组合，在原 $w(p)$ 上得到点值列 $f$。若 $\|f\|_2=1$，系数二范数至多 $e^{2\lambda}$。按原 $q_i$ 相乘，逐旗拟合的残差至多 $A e^{2\lambda}\delta$。用 [2368](2368_stable_linewise_interpolation_to_nearly_linear_degree.md#s2) 的线性误差版，$f$ 在所有点上与某个 $td$ 次二元式的差至多 $\exp(-m^{1-o(1)})$。后者的系数范数至少 $1/A$，因为某个列值的模至少为 $|P|^{-1/2}$。由 [2369](2369_complex_polydiscs_from_separated_stars.md#s1)，只有 $m^{2+o(1)}$ 个点能有
$$
                             |f(p)|<1/A .                           \tag{1}
$$
常数列直接成立。这里的 $\exp(-m^{1-o(1)})$ 仅用于判别小值。

在 $\widetilde q_i$ 上按同一基求值。由 [2398](2398_rounding_a_shared_product_table_and_private_polynomial_rows.md#s4) 的 (3)，它在每面旗上与 $f(p)$ 相差至多 $e^{-180\lambda}$。于是任一次数至多 $B$ 的复多项式在 $\widetilde q_i$ 上的限制有如下二择。

* 它在全部整条曲线上恒零。
* 它在 $W_{pi}$ 上为零的旗数至多 $m^{3+o(1)}$。

先用公共乘法表写成所选基的线性组合。系数非零时原求值列也非零，将它归一后用 (1)。因此所选基在新曲线上也线性无关。特别地，次数至多 $t$ 的多项式的共同限制空间维数就是 $k_t\le n_{td}$。

一次坐标 $W_1,\ldots,W_r$ 本身在全部曲线上仍线性无关。原 $w_j$ 中正交单位列与纯幂正交，纯幂的最小奇异值至少 $m^{-O(d)}$，取一行插值即知。每点任选一面旗后的微调远小于此数。

<a id="s2"></a>

## 2　切向上的三元式

在纯幂以外取一个原正交单位列 $u$，相应的校正行多项式记作 $u_i$。令
$$
        \xi_{pi}=(x_p,u_i(x_p),u_i'(x_p)).
$$
**结论。** 任何非零低次三元复多项式在 $\xi_{pi}$ 上为零的旗数至多 $m^{3+o(1)}$。这里允许超过 $B$ 的任意预定低次上限。

由 [2368](2368_stable_linewise_interpolation_to_nearly_linear_degree.md#s2) 给原 $u$ 配一个二元式 $F$。$\deg F\le d$，系数至多 $m^{O(d)}$，$\|F_Y\|_{\rm coeff}\ge m^{-O(d)}$，否则 $F(X,0)$ 就会把 $u$ 逼近到欧氏误差小于一。以 $S$ 记斜率变量。逐行系数估计、求导及 (3) 中微调多项式本身的系数界给出
$$
     \xi_{pi}=\Psi(x_p,y_p,s_i)+O(e^{-\sqrt m/2}),\qquad
     \Psi(X,Y,S)=(X,F,F_X+SF_Y).
$$
记 $R$ 为系数最大模一的受检三元式。$R\circ\Psi$ 的系数最大模至少为 $1/A$。为说明这一点，在 $[-1,1]^2$ 内用等距网格插值取 $|F_Y|\ge m^{-O(d)}$ 的实点，在该点取 $S=0$。Jacobian 行列式为 $F_Y^2$。一二阶导数在单位邻域内至多 $m^{O(d)}$，故像含边长 $m^{-O(d)}$ 的实立方体。具体地，取逆导数范数与二阶导数上界均为 $M_0\ge2$，在线性化逆矩阵下于半径 $1/(4M_0^2)$ 球上作压缩映射，允许像点移动 $1/(8M_0^3)$。在像立方体上对 $R$ 插值，再用原单位邻域上的系数上界反推，即得所需下限。

取 $R\circ\Psi$ 按 $S$ 展开时有上述大系数的一项。由 [2369](2369_complex_polydiscs_from_separated_stars.md#s1) 只去掉 $m^{2+o(1)}$ 个点，这一项的系数多项式在其余点上模至少 $1/A$。固定余点，以 $S$ 为自变量。若有超过该次数的邻行使 $R(\xi_{pi})=0$，由同点斜率间距作一元插值，会使全部系数至多 $A e^{-\sqrt m/2}$，矛盾。加上所去点的度数得到结论。

因此用各行自己的读数就能作 [2387](2387_tangent_slopes_as_a_third_free_coordinate.md#s1) 的检验。原来同一点的切向有公共起点，新读数只保证极其靠近。上面的证明没有把它们当作完全相同的点。
