# 2029　秩四急降表中全部相邻因子的 Plücker 比较

2026-12-29 UTC · 手册第 47.6 节第 2 问 · [五维归约](1590_a_subquadratic_packing_criterion_for_the_rapid_case_in_dimension_five.md#english) · [有限核验](../experiments/handbook_20261223/five_dimensional_rapid_chains_and_polar_reduction.py) · [English proof](#english)

<a id="main"></a>

## 1　一条适用于两种枢轴的比较

沿用 [1590 第 1 节](1590_a_subquadratic_packing_criterion_for_the_rapid_case_in_dimension_five.md#english) 的 $\ell_i(x),d_a(x),g_i,E,j_*$。固定一行，先省去行号。令 $\rho_x=\|v_x\|_2$，$u_x=v_x/\rho_x$。负对数均以二为底。定义四个正因子
$$
 f_a(x)=\frac{1}{\rho_x d_a(x)}\ (a\ne j_*),\qquad
 f_{j_*}(x)=\frac{2^{-\ell(x)}}{\rho_x}.
$$
因 $d_{j_*}=1$，所有同行有序四元组都满足
$$
       |\det(u_{x_1},u_{x_2},u_{x_3},u_{x_4})|
               =2^{\pm E/100}\prod_{a=1}^4 f_a(x_a).              \tag{1}
$$
这里 $2^{\pm h}$ 表示在 $[2^{-h},2^h]$ 内的因子。任意正逐列缩放均可相应地并入四个因子。

**引理。** 给定 $1\le a\le3$。若 $x<y$ 前有至少 $a$ 个更早标号，后有至少 $4-a$ 个更晚标号，则
$$
       \frac{f_a(y)}{f_a(x)}\le \Gamma
       \frac{f_{a+1}(y)}{f_{a+1}(x)},\qquad \Gamma=2^{1+E/25}.     \tag{2}
$$
特别，在首尾各去掉三个标号后，任意一对都能同时用三个比较。

**证明。** 固定 $a-1$ 个早标号和 $3-a$ 个晚标号。在中间留下 $w<x<y<z$。写 $[b,c]$ 为把 $b,c$ 放在位置 $a,a+1$ 后的行列式。向固定两列张成空间的商空间投影，或直接按二行展开，有
$$
                  [w,x][y,z]=[w,y][x,z]-[w,z][x,y].
$$
由 (1)，右侧两个乘积的基准值相同。左侧基准值除以它恰为 $f_{a+1}(x)f_a(y)/(f_a(x)f_{a+1}(y))$。两个乘积比较最坏损失 $2^{4E/100}$，加两项再乘二。$\square$

例如 $j_*=2$ 时，(2) 给 $d_4(y)/d_4(x)\le\Gamma$ 以及 $d_1(y)/d_1(x)\ge 2^{\ell(y)-\ell(x)}/\Gamma$，分别要求对应的两侧余位。$j_*=3$ 时则有 $d_1(x)/d_1(y)\le\Gamma d_2(x)/d_2(y)$。这些结论没有球面模长假设。

<a id="normal"></a>

## 2　单位球面上的行间分离

令 $n_i=g_i/\|g_i\|_2,\ \Delta_i(x)=-\log_2 n_i(u_x)$。由 1590 式 (5)，$\Delta_i(x)>E/2$。记 $c_i=\log_2\|g_i\|_\infty$，
$$
 \Delta_i(x)=\ell_i(x)+c_i+\log_2\rho_x+\epsilon_{i,x},\qquad
                -E/100\le\epsilon_{i,x}\le E/100+1.
$$
同一标号上 $c_i$ 属于原允许平移，$\rho_x$ 不随行变。因此若 $\Delta_i(x)\le\Delta_{i'}(x)$，由 1590 式 (4) 有
$$
       \Delta_{i'}(x)-\Delta_i(x)>
                     E(2+S_i(x))-E/50-1 .
$$
这里用 $\ell_i(x)+c_i$ 的顺序必与 $\Delta_i(x)$ 一致，因原中心相距严格超过 $2E$。后面只需此间距大于 $E$。超线性表的构造见 [2045](2045_interpolation_in_triples_for_both_pivots_of_rapid_rank_four_tables.md#main)。

---

<a id="english"></a>

# Plücker comparisons for every pair of consecutive factors in a rapid rank-four table

Fix a row of [1590](1590_a_subquadratic_packing_criterion_for_the_rapid_case_in_dimension_five.md#english) and normalize its columns by $\rho_x=\|v_x\|_2$, writing $u_x=v_x/\rho_x$. With the four positive factors above, every ordered quadruple satisfies (1) by the determinant test. A common positive rescaling of all four factors at each label accommodates any column normalization.

For $1\le a\le3$ and $x<y$ with at least $a$ preceding and $4-a$ following labels, fix $a-1$ earlier and $3-a$ later labels, leaving $w<x<y<z$ in between. Write $[b,c]$ for the determinant with the two remaining columns in slots $a,a+1$. The displayed Plücker identity follows by passing to the quotient by the two fixed columns. Both products on the right have the same reference magnitude in (1). The reference magnitude on the left divided by it is $f_{a+1}(x)f_a(y)/(f_a(x)f_{a+1}(y))$. Four determinant errors and the sum of two terms give (2). Discarding three labels at each end suffices for all three comparisons. Substituting the factors gives the stated inequalities for the weights.

Write $n_i=g_i/\|g_i\|_2$ and $\Delta_i(x)=-\log_2 n_i(u_x)$. Strong cancellation gives $\Delta_i>E/2$. The allowed shift $c_i=\log_2\|g_i\|_\infty$ differs from the Euclidean log norm by at most one. Thus $\Delta_i$ equals $\ell_i+c_i+\log_2\rho_x$ up to an error in $[-E/100,E/100+1]$. At a shared label the common column term cancels. The original shifted centers are more than $2E$ apart, preserving order. Subtracting the error width from the disjointness gap proves the last inequality. See [2045](2045_interpolation_in_triples_for_both_pivots_of_rapid_rank_four_tables.md#main) for constructions.
