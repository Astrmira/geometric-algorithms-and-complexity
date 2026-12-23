# 982　实平面近极值点线构型中的八维刚性子构型

2026-12-23 · [逐步生成](966_bounded_depth_generation_of_near_extremal_real_point_line_incidence_graphs.md#trim) · [极限分布](980_a_diffuse_affine_chart_for_critical_finite_incidence_tables.md#main) · [运动的归一化](971_eight_tangent_directions_under_an_absolutely_continuous_flag_limit.md#normalize) · [English proof](#english)

<a id="main"></a>

## 1　独立表述

两侧各自互异的实平面点、直线分别有 $N,J$ 个。可只指定一部分真实关联。记
$$
      I=(NJ)^{2/3},\quad d_P=I/N,\quad d_L=I/J,\quad
      a=\min(d_P,d_L).
$$
两侧的关联微分指在非竖直图中对每条指定关联 $y=sx+b$ 取 $Y-sX-ux-v=0$，每个点、每条线各有两个未知数。其核在实数和复数上的维数相同。换射影图不改维数，因为对每一侧作可逆换元，方程乘非零因子。

**定理 1。** 对每个 $\Delta>0$ 有正常数 $a_0,c$。若 $a\ge a_0$ 且指定关联至少为 $\Delta I$，则能取点集 $P'$ 和线集 $L'$，使
$$
    |P'|\ge cN,\qquad |L'|\ge cJ,\qquad
    |E\cap(P'\times L')|\ge cI .
$$
保留它们之间全部指定关联。其联合微分核**恰为八维射影变化**。仅在 $P'$ 上对指定的同行共线三元组取微分，核亦恰为八维。相应复代数集在给定点构型处的局部维数为八。

可将条件 $a\ge a_0$ 写成 $N^2\ge a_0^3J$ 且 $J^2\ge a_0^3N$。这里无须两侧规模相近。[Currier、Solymosi 和 Yu 的定理 1.3](https://arxiv.org/pdf/2409.06115#page=2) 在相应常数密度范围内给出一份正比例点集上的 $O_\Delta(1)$ 维数界。这里论证的是一份同时保留两侧正比例标号与正比例关联的子表，并计算其切空间。未对原表所有标号作刚性断言。

**定理 2。** 当 $a\to\infty$，若指定关联数至少 $I a^{-o(1)}$，则可使上述三份比例都至少为 $a^{-o(1)}$，其余结论不变。

<a id="selection"></a>

## 2　选择子表

先证定理 1。若无所需常数，取一列反例，$a\to\infty$，所要求的比例趋于零。以 $x,y$ 表所选点、线占整侧比例，$e$ 表它们之间指定关联数除以 $I$。用 [Szemerédi–Trotter 关联上界](https://arxiv.org/pdf/2409.06115#page=1)，有绝对常数 $C$ 使
$$
              e\le C((xy)^{2/3}+(x+y)/a).                         \tag{1}
$$
在 $xy\ge a^{-1/8}$ 内最大化 $e/(xy)^p$，取 $p=3/5$。最大值至少为 $\Delta$。由 (1)，最优处 $xy$ 和 $e$ 均有只依赖 $\Delta$ 的正下界。删除单个顶点仍合格，故两侧最小度至少为对应侧新平均度的 $p$ 倍，都趋于无穷。记所选表为 $G$，重新按各侧和边数归一化。写 $u,v$ 为新表内顶点占比，$f$ 为新表内边占比，有
$$
 \begin{aligned}
     f&\le (uv)^p \qquad (xyuv\ge a^{-1/8}),\\
     f&\le C_\Delta((uv)^{2/3}+(u+v)/a) .                          \tag{2}
 \end{aligned}
$$
特别地，第一行若允许加一致 $o(1)$ 就对一切子集成立。对定理 2，在最大化时改用 $p=2/3-\sigma$，$\sigma\to0$ 足够慢使 $(2C/\Delta_a)^{1/\sigma}=a^{o(1)}$，其中 $\Delta_a=\min(1,|E|/I)$。则 $xy,e\ge a^{-o(1)}$，第二行常数可改为 $a^{o(1)}$。在第一行范围内有 $f\le (uv)^{2/3}+o(1)$，范围外第二行给出 $f=o(1)$。因此两种情形都满足
$$
               f\le (uv)^{3/5}+o(1),\qquad
               f\le C'(uv)^{2/3}+o(1),                            \tag{3}
$$
余项一致，$C'$ 固定。顶点等权律均由边缘的固定倍数支配。

作一般射影换图，使点的横坐标互异，直线非竖直且斜率互异，缩放坐标到 976 的界。把 $\omega$ 取为小于所有正横距、斜率间距的正数。因为最小度趋于无穷，976 的两个短区间条件一致成立。没有坐标精度限制，残差恒为零。

<a id="slack"></a>

## 3　固定规模分划允许余项

这里核对 980 对 (3) 的适用性。区别在于 (3) 第一项有一致余项，第二项前有常数。可在 976–980 的证明中作以下三处调整。

* 977 引理 1 中对固定 $\delta>0$ 最多形成 $1/\delta+1$ 组，求和只增加 $o_\delta(1)$。当指定区间的全局质量一致趋零时，先用任意固定 $\delta$ 给极限作界，再让 $\delta$ 趋零。故 977 的全部结论仍成立。979 及 980 只用固定有限分划，980 式 (1) 本来允许固定常数及一致余项。
* 976 第 2 节第二次最大化时，对 $1/2<q<3/5$ 优化，但把占比乘积下限设为趋零足够慢的 $\zeta$。取 $\zeta$ 使 (3) 第一项的余项除以 $\zeta^q$ 趋零。最优处两侧及边占比仍有正下界。对所得表 $D$，占比乘积低于截断的子表由原估计给 $o(1)$，故 (2) 型的两块排除在极限中完全不变。删单点得到的最小度下界是精确的。971 第 2 节再取子表时也作相同截断。
* 976 拟合过半点若完全共线，在 $G$ 中不可能覆盖正比例的点。确实除这条线自身外，每条线只给一次这样的关联，故边数至多为两侧大小之和，是总数的 $o(1)$，与最小度下界矛盾。若拟合误差为正但可忽略，仍用 976 原来的两个短区间论证。

故可用 980 得到有界的正比例关联及有绝对连续极限的换图。此处实际只需换图在该子表上有定义，微分可以在该子表上单独换元。对 971 第 2 节得到的子表 $D$，点侧等权位置极限有面积密度，关联极限有三维密度。

<a id="propagate"></a>

## 4　精确运动的传播

假设 $G$ 有非射影运动。在 $D$ 上按 971 第 3 节最小化点速度到射影场的中位误差。若最小误差为正，即使极小也可以直接除以它，因为原关联和微分都是精确的。此时 971 第 4–5 节的紧化、两块排除及 970 的正质量一致性证明逐字适用，给出矛盾。若沿子列总是正，取该子列即可。余下情形为有一射影场在 $D$ 至少一半点上精确给出运动。将该场拉回到原图。由一般射影变换在射影平面上的共轭，所得场在所有原标号处均有定义。

减去此场。设剩余非零点速度、非零线速度在 $G$ 中分别占 $u,v$。所有非零点各至多接一条零线，因为两个不同斜率迫使点速度为零。所有非零线各至多接一个零点。故跨越零与非零两块的边占比为 $o(1)$。由 (3) 取极限，用 $3/5>1/2$ 及已有正比例零点，得 $u+v=o(1)$。

若非零部分不空，由最小度，其内部边占比至少为 $c_0(u+v)$，$c_0>0$ 固定。若 $xyuv\ge a^{-1/8}$，则 (2) 第一行至少以指数 $3/5$ 给出 $o(u+v)$ 上界。否则 $uv\le a^{-1/8+o(1)}$，由
$$
        (uv)^{2/3}\le \tfrac12 (u+v)(uv)^{1/6}
$$
和 (2) 第二行，即使带有因子 $a^{o(1)}$ 也得到 $o(u+v)$。两种情形均矛盾。这一步避免了对极不平衡的两侧设任何规模幂次关系。

故所有运动均为射影运动。$D$ 的极限点位置有面积密度，故能选一般位置的四点，射影变化在这些点上的评价单射，维数确为八。对定理 1，$G$ 的三份比例均有固定正下界，与反例列矛盾。定理 2 用同一证明，任意失败子列均导致矛盾。

<a id="points"></a>

## 5　只保留点的共线方程

每一行取两个不同的指定点。已知点速度时，二者唯一决定这条线的速度。第三个点的三点共线行列式微分为零，恰等价于该点满足这条线的微分方程，因两基点横坐标差非零。故共线三元组的微分核与联合核同构。相应复代数集在输入构型处的局部维数至多为切空间维数八，又至少为标架自由移动的射影轨道维数八。增加原有真实共线三元组不会扩大微分核，也不删去射影运动。$\square$

<a id="english"></a>

## English proof

Let $I=(NJ)^{2/3}$ and $a=\min(I/N,I/J)$. For every fixed positive density $\Delta$, provided $a$ is sufficiently large in terms of $\Delta$, a real arrangement with at least $\Delta I$ designated incidences has a subarrangement keeping positive fractions of both sides and of $I$ on which every infinitesimal motion is projective. For density $a^{-o(1)}$ one retains fractions $a^{-o(1)}$. The tangent dimension for the collinear triples on the selected points is also eight.

For fixed density argue by contradiction along $a\to\infty$ with the required fractions tending to zero. Maximize the normalized incidence count divided by $(xy)^{3/5}$ for $xy\ge a^{-1/8}$. The Szemerédi–Trotter bound (1) keeps the maximizing product bounded below. For subpower density use exponent $2/3-\sigma$ with $\sigma$ tending to zero sufficiently slowly. The product is then at least $a^{-o(1)}$. Deleting individual vertices gives minimum degrees at least a fixed multiple of the respective averages. Maximality and (1) imply (2) and (3).

Choose a generic chart and take the short interval scale below all abscissa and slope separations. To apply 980, the additive errors in (3) are harmless. The interval proof uses at most $1+1/\delta$ groups for fixed $\delta$, and one sends $\delta$ to zero only afterwards. In the two secondary maximizations of 976 and 971 truncate the product at a slowly vanishing threshold whose power dominates the additive error. The maximizing fractions are bounded below and the two-block inequality passes to the limit exactly. All entropy arguments use fixed finite partitions. Thus we obtain a positive fraction of flags with an absolutely continuous limit.

Take any nonprojective motion. On the latter subtable perform the median fit of 971. Whenever the residual median is positive, divide by it with no loss because all equations are exact. Sections 4–5 of 971 give a contradiction on any such subsequence. Otherwise subtract the best projective motion, pulled back to the original chart. A positive fraction of the points have zero velocity. A nonzero vertex meets at most one zero neighbor, so the crossing fraction tends to zero. The two-block estimate gives vanishing fractions $u,v$ of nonzero vertices. If any remain they span at least $c_0(u+v)$ of the edges by minimum degree. Above the truncation this contradicts maximality. Below it use $(uv)^{2/3}\le(u+v)(uv)^{1/6}/2$ and the second bound in (2), even with its subpower factor. Thus every motion is projective. Four points in general position exist by the density limit. Two points per line determine its velocity uniquely, giving the same tangent dimension for triples. The projective orbit gives the matching lower bound on local algebraic dimension.
