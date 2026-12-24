# 1344　任一不平衡临界块内，共用简单插值系数的关联必须稀少

2026-12-24 UTC · 手册第 2 问 · [定长插值](1343_fixed_length_interpolation_from_random_single_anchors_in_unbalanced_tables.md#main) · [切分与扩张](1337_a_single_asymmetric_cut_reads_almost_the_full_exponent_from_a_few_complete_stars.md#block) · [整系数化与分档](1340_large_local_linear_systems_and_field_coefficients_in_independent_charts.md#bands) · [真实弓高](1336_separated_chord_errors_in_every_large_subset_of_early_labels.md#main) · [English proof](#english)

<a id="main"></a>

## 1　只在一个块上发问

用 1338 的平面弱网反设和早期表，保持 $B,\omega,\tau,\eta,\rho$。任选一侧作标号侧 $A$。若取原点，则标号是 $P_v=(x_v,y_v)$，行是原直线。若取原直线，则标号是 $P_v=(s_v,b_v)$，行是过原点的线束，在对偶图中有 $b_v=-x_i s_v+y_i+O(\tau)$。统一记 $t_v$ 为 $P_v$ 的第一坐标。

固定 $0<\beta\le1$，$b=m^\beta$。取任一子表，含至多 $mb^2$ 个标号、$m^2 b$ 条行。固定 $0<\gamma<1$ 和整数 $p\ge1$。

**定理。** 存在 $\sigma>0$，使以下指定关联集合 $F$ 必满足
$$
                             |F|\le m^{2-\sigma} b^2 .             \tag{1}
$$
用一份本块共用的至多 $m^\sigma$ 个任意实数的表和一个次数至多 $m^\sigma$ 的实数域。对任意同行的三个 $F$ 关联 $u,z,v$，若第一坐标两两相隔至少 $\omega$，就要求
$$
                   r_{uzv}=\frac{t_v-t_z}{t_u-t_z}                 \tag{2}
$$
能在误差 $\eta$ 内由表中实数的有理式表示，两多项式总次数至多 $p$，系数在上述域中且绝对对数高度至多 $m^{1-\gamma}$，实际分母非零。每个三元组可单独选式子。

普通关联界在此规模只给出 $m^{2+o(1)}b^2$。式 (1) 适用于整块第一坐标都有简单表示的情形，还允许先在每行独立改变原点和单位，因为 (2) 不变。共用表只在所取的这一块内共用。全图无须由这类块覆盖。

<a id="cut"></a>

## 2　先把行长调到任意小的固定幂

反设沿 $\sigma\downarrow0$ 可取 $m^{2-o(1)}b^2$ 条关联，所有预算为 $m^{o(1)}$（高度界保持原值）。用 1305 分色保留最多的一色，保证两向的间距条件和割线区间条件。任选固定 $0<\alpha<\beta$，置 $a=m^\alpha$。将标号当作切分时的行，用 1302 推论 3，取 $r=b/a,\ K=10\log(2m)$。

切分时的标号数为原行数 $J_0\le m^2 b$，由关联数和原行最大度可知 $J_0\ge m^{1-o(1)} b^2>r$。每条原行的度至多 $m^{1+o(1)}$，所以损失至多
$$
 O\left((b/a)(m^{1+o(1)}+m^2 b)+m^{-5}|F|\right)=o(|F|).
$$
由平均，某块标号数至多 $ma^2m^{o(1)}$，行数至多 $m^2 a m^{o(1)}$，关联数至少 $m^2 a^2 m^{-o(1)}$。

用 1303 的高次数界，先将两侧度截到 $m^{1+o(1)}$ 和 $a m^{o(1)}$ 而只损失小比例。具体说若两侧数目界的额外倍数及关联数下界的倒数因子均至多 $h=m^{o(1)}\to\infty$，对标号度 $>mh^4$ 的总损失为 $O(m^2ah+(m^2ah)^2/(mh^4)^2)$，对行度 $>ah^4$ 对称，均可略。再以各侧原平均度的四分之一为阈值迭代修剪。得到 1343 的全部条件，保留数和度数都有双向估计。

<a id="read"></a>

## 3　把两类次数分开算

用 1343，先记住至多 $\lceil a^3\rceil+1$ 个锚和起点的两个真坐标，称为第一组参数。任一读取步用
$$
                            P_v=r_{uzv} P_u+(1-r_{uzv})P_z          \tag{3}
$$
作近似。用真比值时第一分量精确，第二分量误差至多 $(2+2/\omega)\tau$。每步用近似比值时误差至多固定次幂的 $B$ 乘输入误差与 $\eta+\tau$ 之和。路长只依赖 $\alpha$，故得到至少 $ma^{3/2}m^{-o(1)}$ 个标号。

这些标号携带至少 $m^2a^{3/2}m^{-o(1)}$ 条块内关联。每行只给一次关联的部分至多 $m^2 a m^{o(1)}$，故有至少 $m^2 a^{1/2}m^{-o(1)}$ 条行可用两个已读标号读出。撤销块与颜色限制。取 $\lambda=\gamma/4$，由 1337 第 4 节再用只依赖 $\lambda$ 的有界层数，得到至少 $m^{3-\lambda}$ 个原点。误差至多 $B^{C_{\alpha,\lambda}}(\eta+\tau)\le\rho$，沿途分母因间距仍可用。

由 1340 第 2 节把共用表和数域基并为第二组参数，共 $m^{o(1)}$ 个。清掉有理分母，每个近似比值都是第二组参数上次数至多 $p+1$、整系数绝对值之和至多 $\exp(m^{1-\gamma+o(1)})$ 的两多项式之商。这里用了单个式子只有 $m^{o(1)}$ 个系数。

**关键次数。** 在任意长的 (3) 路径上，第一组参数始终只线性出现，分母完全不含第一组。后续连线、求交及计算三点弓高只用依赖 $\lambda$ 的固定次运算，所以最终的分子分母对第一组参数的总次数至多 $h_\lambda$，独立于 $\alpha$。对第二组的总次数可以依赖 $\alpha,\lambda,p$，仍为常数。合并后的整系数绝对值之和仍至多 $\exp(m^{1-\gamma+o(1)})$。

全部所需单项式的个数至多
$$
                              q\le m^{3\alpha h_\lambda+o(1)} .
$$
用 1340 式 (4) 和 1336 定理 1 比较弓高分档，得到
$$
                     m^{1-\lambda-o(1)}
                       \le m^{9\alpha h_\lambda+1-\gamma+o(1)} .
$$
预取 $\alpha<\min(\beta,(\gamma-\lambda)/(18h_\lambda))$ 即矛盾。$\square$

所有规模上界允许统一多出 $m^{o(1)}$ 倍。若 $t_v$ 本身可用同一预算以误差 $\eta B^{-10}$ 表示，则有间距的 (2) 可在误差 $\eta$ 内表示，次数与高度换固定倍数即可，必要时改用 $\gamma/2$。

<a id="english"></a>

## English proof

In the obstruction of 1338 use either the original or dual table. Let $P_v$ denote the pair of coordinates of a site and $t_v$ its first coordinate. Fix $b=m^\beta$ with $0<\beta\le1$. Take any block of at most $mb^2$ sites and $m^2 b$ rows. Fix $0<\gamma<1$ and integer $p\ge1$. Suppose that on selected flags every ordered separated triple on a row has ratio $(t_v-t_z)/(t_u-t_z)$ approximated within $\eta$ by a rational function of a common list of at most $m^\sigma$ reals. Each polynomial has degree at most $p$ with coefficients of absolute log height at most $m^{1-\gamma}$ in a common real number field of degree at most $m^\sigma$. For some $\sigma>0$ the number of selected flags is at most $m^{2-\sigma} b^2$.

Otherwise along $\sigma\to0$ take $m^{2-o(1)}b^2$ flags. Keep a largest color of 1305. For any fixed $0<\alpha<\beta$ put $a=m^\alpha$. Cut with sites as rows in 1302, taking $r=b/a$ and $K=10\log(2m)$. The loss is negligible by the row count and the full table degree bound. Some block has at most $ma^2m^{o(1)}$ sites and $m^2am^{o(1)}$ rows and at least $m^2 a^2 m^{-o(1)}$ flags. With loss factors bounded by $h=m^{o(1)}\to\infty$, the rich-vertex bound of 1303 discards negligible mass above degrees $mh^4$ on sites or $ah^4$ on rows. Pruning at one quarter of each original average now gives the hypotheses of 1343.

Remember the two true coordinates of its anchors and one start, at most $\lceil a^3\rceil+1$ sites in total. Along a path use $P_v=rP_u+(1-r)P_z$ with the approximated ratio. The error with true inputs and ratio is at most $(2+2/\omega)\tau$. All errors propagate by bounded powers of $B$ in each step. We read at least $ma^{3/2}m^{-o(1)}$ sites. They give at least $m^2a^{3/2}m^{-o(1)}$ flags, hence at least $m^2a^{1/2}m^{-o(1)}$ rows with two readable sites. Return to the full graph as in 1337 and recover at least $m^{3-\lambda}$ original points for $\lambda=\gamma/4$, in a bounded number of additional steps depending only on $\lambda$. The total error is at most $B^{C_{\alpha,\lambda}}(\eta+\tau)\le\rho$.

The first group of variables consists of the remembered coordinates. The second consists of the common list and a field basis as in 1340, of size $m^{o(1)}$. Clear rational denominators in each ratio approximation. Degrees in the second group are bounded and integer coefficient one-norms are at most $\exp(m^{1-\gamma+o(1)})$. The interpolation paths preserve linearity in the first group with denominators independent of it. Thus the final chord errors have numerators and denominators of degree at most $h_\lambda$ in the first group, independent of $\alpha$, and bounded degree depending on $\alpha,\lambda,p$ in the second. Coefficient bounds remain of the same form. There are at most $m^{3\alpha h_\lambda+o(1)}$ required monomials. Applying 1340 and 1336 gives $m^{1-\lambda-o(1)}\le m^{9\alpha h_\lambda+1-\gamma+o(1)}$, impossible for sufficiently small fixed $\alpha$. $\square$
