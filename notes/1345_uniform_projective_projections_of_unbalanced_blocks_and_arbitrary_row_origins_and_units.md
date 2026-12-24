# 1345　任意射影投影及逐行选择原点与单位后的稀少性

2026-12-24 UTC · 手册第 2 问 · [单块插值](1344_a_power_saving_for_shared_interpolation_coefficients_in_every_extremal_unbalanced_block.md#main) · [系数预算](1340_large_local_linear_systems_and_field_coefficients_in_independent_charts.md#main) · [English proof](#english)

<a id="main"></a>

## 1　可以从任意中心投影

取 1344 的任一方向、任一 $\beta$ 和单个不平衡块，$b=m^\beta$，两侧数目至多 $mb^2,m^2 b$。标号写为 $X_v=(t_v,y_v,1)$，行方程写为 $y=s_i t+q_i$，$|t_v|,|s_i|\le1$，$|y_v|,|q_i|\le B$，指定关联误差至多 $\tau$。

任取一对正交单位向量 $c,d\in\mathbb R^3$，每行独立选取 $A_i\ne0$ 及 $C_i$。在 $d\cdot X_v\ne0$ 处用标量
$$
                   U_{iv}=A_i\frac{c\cdot X_v}{d\cdot X_v}+C_i.   \tag{1}
$$
这包括任意一维射影投影后再逐行仿射变换。事实上可先把分母归一，分子减去平行于分母的分量并归一，全部差异吸收到 $A_i,C_i$。

**定理。** 给定 $p\ge1,\ 0<\gamma<1$，存在 $\sigma>0$。一块内共用至多 $m^\sigma$ 个实参数与一个次数至多 $m^\sigma$ 的实数域，允许各关联独立用有理式，分子分母次数至多 $p$，系数绝对对数高度至多 $m^{1-\gamma}$。则能在误差 $|A_i|\eta$ 内解释 (1) 的关联至多为
$$
                                  m^{2-\sigma}b^2 .                \tag{2}
$$
分母为零者即使全部另计为成功，结论仍成立。各行的 $A_i,C_i$ 不占参数预算。结论对任意选取的投影一致。

<a id="drop"></a>

## 2　先排除靠近极线和投影中心的退化

记 $N_0=mb^2,\ J_0=m^2 b$，短区间上限 $g=m^{o(1)}$。以下只损失
$$
                             O(g(N_0+J_0))                         \tag{3}
$$
条关联，较 $m^2b^2$ 少固定幂。

先看 $|d\cdot X_v|<B^{-10}$ 的标号。若某行内这样的标号有两个满足 $|t_v-t_w|\ge\omega$，代入行方程相减得
$$
                         |d_1+d_2s_i|\le 4 B^{-9}.
$$
且 $|d_2|\ge B^{-3}$，否则 $d_1$ 也小，利用该行任一上述标号和 $|y_v|\le B$ 得 $|d_3|=O(B^{-2})$，与单位长度矛盾。因此所有这样的行斜率都落入同一长度至多 $\omega$ 的区间，合计至多 $gN_0$ 个关联。其他行各损失至多 $g$ 项。

再写 $p=c\times d$，$\ell_i=(-s_i,1,-q_i)$。丢弃 $|p\cdot\ell_i|<B^{-30}$ 的行。在一个保留标号 $v$ 上，如有两条这种行的斜率相差至少 $\omega$，则对每条都有
$$
            |(p_2-p_3 y_v)-s_i(p_1-p_3 t_v)|\le B^{-30}+\tau .
$$
两式相减解得 $p=p_3 X_v+O(B^{-29})$。由 $|p|=1$ 有 $|p_3|\ge 1/(4B)$，而 $p\cdot d=0$，推出 $|d\cdot X_v|=O(B^{-28})$，矛盾。因此每个保留标号至多再损失 $g$ 项。得 (3)。

<a id="lift"></a>

## 3　齐次插值不增加第一组参数的次数

在剩下的每个关联上把 $X_v$ 竖移至真行上得到 $X_{iv}^*$，移动至多 $\tau$。令
$$
   Q_v=X_v/(d\cdot X_v),\quad Q^*_{iv}=X^*_{iv}/(d\cdot X^*_{iv}),\qquad
   u_v=c\cdot Q_v,\quad u^*_{iv}=c\cdot Q^*_{iv}.
$$
各项大小至多 $B^{O(1)}$，同名带星和不带星者相差至多 $B^{O(1)}\tau$。同行第一坐标相距至少 $\omega$ 的两项满足
$$
 |u^*_{iv}-u^*_{iw}|
 =\frac{|p\cdot\ell_i|\,|t_v-t_w|}
         {|d\cdot X^*_{iv}|\ |d\cdot X^*_{iw}|}\ge B^{-35}.
$$
因为 $X^*_{iv}\times X^*_{iw}$ 等于 $\ell_i$ 乘有符号的第一坐标差。带星的 $Q^*$ 在平面 $d\cdot Q=1$ 内共线，$u^*$ 是这条线上的仿射参数。

若 (2) 失败，按 1344 的对角取法和第 2 节切分、修剪。在每一步插值，用三个关联的 (1) 的近似值作差再求比。逐行的 $C_i,A_i$ 在真值上恰好消去，误差除以 $|A_i|$ 后至多 $\eta$。故所得插值系数与真 $u^*$ 比值只差 $B^{O(1)}(\eta+\tau)$。它是共用表上有界次数的有理式，系数高度的常倍或 $m^{o(1)}$ 倍损失无碍。用 $Q_v$ 的三个分量作为 1344 的锚和起点坐标，沿同一路线性插值，每步误差仍由固定次幂的 $B$ 控制。

还原时 $|(Q_v)_3|\ge1/(3B)$。两次相除即可得原坐标。它只增加有界次运算，与 $\alpha$ 无关。于是 1344 第 3 节末的两组次数估计照常成立，得到同一矛盾。$\square$

<a id="english"></a>

## English proof

Use the block and coefficient budget of 1344 in either orientation. Write $X_v=(t_v,y_v,1)$ and the rows as $y=s_i t+q_i$ with $|t_v|,|s_i|\le1$, $|y_v|,|q_i|\le B$. Fix any orthonormal $c,d\in\mathbb R^3$. On each row independently choose $A_i\ne0,C_i$. At most $m^{2-\sigma}b^2$ flags can have $U_{iv}=A_i(c\cdot X_v)/(d\cdot X_v)+C_i$ approximated to tolerance $|A_i|\eta$ by rational functions of the common list with the stated degree and height budgets, for some $\sigma>0$. Even counting all poles as successes is allowed.

Discard sites with $|d\cdot X_v|<B^{-10}$. Any row with two such sites at gap at least $\omega$ satisfies $|d_1+d_2s_i|\le4B^{-9}$, hence $|d_2|\ge B^{-3}$ by the unit norm and either site equation. All such slopes lie in a common window of length $\omega$. Other rows lose at most $g$ flags each. Put $p=c\times d$, $\ell_i=(-s_i,1,-q_i)$ and discard rows with $|p\cdot\ell_i|<B^{-30}$. Two such rows at a retained site with slopes separated by $\omega$ imply $p=p_3 X_v+O(B^{-29})$ by subtraction. Thus $|p_3|\ge1/(4B)$ and $p\cdot d=0$ implies $|d\cdot X_v|=O(B^{-28})$, impossible. The total loss is $O(g(mb^2+m^2b))$.

Write $Q_v=X_v/(d\cdot X_v)$ and use stars for the corresponding quantities after vertical motion onto an incident row. Starred and unstarred $Q$ differ by $B^{O(1)}\tau$. The starred vectors are collinear on each row in $d\cdot Q=1$. Their affine parameter $c\cdot Q^*$ has gaps at least $B^{-35}$ on separated pairs by the cross product identity in Section 3. Form ratios of differences of the approximated $U$ values. The true shifts and scales cancel exactly, leaving coefficient errors $B^{O(1)}(\eta+\tau)$. Under failure repeat 1344, now interpolating three homogeneous components, linear in the anchor variables throughout the paths. Each final third coordinate has true magnitude at least $1/(3B)$, so dehomogenization costs boundedly many extra operations independent of $\alpha$. The two separate degree bounds and the contradiction of 1344 persist. $\square$
