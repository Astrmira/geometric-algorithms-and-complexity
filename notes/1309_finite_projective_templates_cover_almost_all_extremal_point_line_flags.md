# 1309　实点线极值构型几乎全部指定关联都有小规模代数见证

2026-12-24 UTC · 手册第 2 问 · [双向局部表](1305_two_independent_degrees_in_a_local_decomposition_of_incidence_tables.md#density) · [实实现和模型数](1308_subpower_logarithmic_counts_of_real_projective_realizations_and_approximate_models.md#main) · [原刚性结论](982_eight_dimensional_rigidity_in_real_extremal_point_line_arrangements.md#main) · [English proof](#english)

<a id="main"></a>

## 1　不要求大表全局刚性

给实平面内两侧各自互异的 $N$ 个点、$J$ 条线，指定部分真实关联。写
$$
    I=(NJ)^{2/3},\qquad d=\min(I/N,I/J).
$$

**定理 1。** 给定 $0<\delta<1/2$ 和整数 $h\ge4$。当 $d$ 充分大时，除至多 $\delta I$ 个指定关联外，其余可分成若干关联不交的小表，每张都有以下性质。

1. 两侧各有至多 $C_h\delta^{-C_h}$ 个顶点，每个顶点在本表中度至少为 $h$。顶点允许跨表共用。
2. 对这同一张带标号的小表，任何实射影单射实现的关联微分核恰为八维射影运动。模共同射影变换，只有有限多个实现。
3. 存在一份只依赖 $\delta,h$ 的有限实代数模板清单，每张小表都可在独立的射影图中由一份模板给出。特别地，全部小表内同行四点的交比以及同束四线的交比，均取自只依赖 $\delta,h$ 的同一有限实代数数集。这里的交比对全部有序选择计。

若原指定关联数至少为 $\Delta I$，要覆盖其中 $1-\xi$ 比例，只需 $\delta\le\xi\Delta$。不要求 $N$ 与 $J$ 有固定幂次关系。定理不限制两张不同小表之间的相对标架。

<a id="power"></a>

## 2　统一的幂次门槛

更精确地，对每个固定的 $\eta>0$ 有 $c>0,T_0$，使对任意
$$
                T_0\le T\le d
$$
可给上述覆盖取例外数 $T^{-c}I$，两侧大小至多 $C T^3$，每侧最小度至少 $T^{1/2}$，小表关联数至少 $T^{7/2}$，每张带标号表的实射影实现数、实现所需域次数和每个交比的定义多项式次数及对数高度分别至多 $\exp(T^\eta)$。这里的域次数逐实现计算。

**证明。** 只需证明在任意至少 $T^{-c}I$ 个未使用关联中能取出一张合格小表，再反复移除整张小表的**关联**。若这样的常数不存在，取 $c=1/j,\ T\ge j\to\infty$ 的失败列。对每项在未使用表上用 1305 第 3 节，两种局部度都取 $T$。由于 $T^{1-1/j}\to\infty$，得到两侧各至多 $C T^3$ 且有关联至少 $T^{4-o(1)}$ 的一张表。常数 $C$ 取该分块的绝对常数。

对这张表用 1307 和 1308，所得 $G$ 两侧大小为 $T^{3+o(1)}$，度为 $T^{1+o(1)}$，边为 $T^{4+o(1)}$。对每种单射实实现，交比可用一条射影线上的两个齐次分量计算。选其在该线对应二维向量空间上线性无关的一对分量，用四个二阶行列式的比积。线束用对偶坐标。均是固定复杂度有理式，故满足 1308 的界。这与失败矛盾。

取 $\eta=1$，$T$ 取不小于 $T_0,h^2,\delta^{-1/c}$ 的最小整数。至多给定个数顶点的关联表只有有限种。对满足条件的表合并 1308 的模型清单，仅保留真实实现。交比在共同换图下不变，故有同一有限值表。$\square$

<a id="inverse"></a>

## 3　一个算术逆推论

固定 $h\ge4$，设一族真实点线表满足 $d\to\infty$。若对每个有限实代数数集 $S$，含有下列见证的指定关联只有 $o(I)$ 个，则总关联数也是 $o(I)$。所需见证是该关联的行上有另 $h-1$ 个指定点、该关联的点处有另 $h-1$ 条指定线，两组内的**全部交比**均属于 $S$。必要时可让 $S$ 包含所有排列的值。

确实，若总数至少为某个固定 $\Delta I$，取 $\delta<\Delta/2$ 则定理 1 给出同一有限 $S$ 并保住至少 $\Delta I/2$ 个见证。也可以只在点侧或只在线侧假设上述稀少性。这个推论针对真实点线关联。真实纵坐标带有非零残差时不能直接使用它。

<a id="english"></a>

## English proof

Let $N$ distinct real points and $J$ distinct real lines have a prescribed subset of incidences. Put $I=(NJ)^{2/3}$ and $d=\min(I/N,I/J)$. Given $0<\delta<1/2$ and an integer $h\ge4$, for sufficiently large $d$ all but at most $\delta I$ prescribed incidences partition into tables of minimum degree at least $h$ on both sides, each having at most $C_h\delta^{-C_h}$ vertices per side. Vertices may recur. Every sidewise injective real projective realization of each table has exactly the eight projective infinitesimal motions. Up to a projectivity there are only finitely many such realizations. A common finite list of real algebraic templates suffices, depending only on $\delta,h$. In particular the ordered cross-ratios of four specified points on a row and of four specified lines at a point, within each table, belong to one finite algebraic alphabet. Relative frames of different tables are unrestricted.

More precisely, for each $\eta>0$ there exist $c>0,T_0$ such that for $T_0\le T\le d$ we can take at most $T^{-c}I$ exceptional incidences. Each table has at most $CT^3$ vertices per side, minimum degree at least $T^{1/2}$ and at least $T^{7/2}$ incidences. The number of labelled real projective classes per table, the required field degree per realization, and the defining degree and logarithmic height of any one cross-ratio are each at most $\exp(T^\eta)$.

It suffices to find one such table in every subset containing at least $T^{-c}I$ incidences and then remove its incidences repeatedly. Otherwise choose failures for $c=1/j,\ T\ge j\to\infty$. Section 3 of 1305 with both target degrees $T$ gives a table with at most $CT^3$ vertices on each side and at least $T^{4-o(1)}$ incidences, since $T^{1-1/j}\to\infty$. Choose $C$ from that decomposition. Apply 1307 and 1308. The resulting graph has side sizes $T^{3+o(1)}$, degrees $T^{1+o(1)}$ and $T^{4+o(1)}$ edges. Use two homogeneous coordinates independent on the vector plane of a row to write the cross-ratio as a quotient of products of two by two minors. Pencils use the dual formula. These have bounded complexity, so 1308 applies. This contradicts failure.

Set $\eta=1$ and take the least integer $T$ at least $T_0,h^2,\delta^{-1/c}$. There are only finitely many table types on that many vertices, so combine their lists, retaining real realizations. Cross-ratios are unchanged by the chosen frames. This proves the assertion without any power relation between the ambient side sizes.

Consequently, as $d\to\infty$, a sufficient condition for $o(I)$ incidences is that for every finite set $S$ of real algebraic numbers only $o(I)$ incidences admit $h$ specified points on their row and $h$ specified lines at their point, including the incidence itself, with all within-group cross-ratios in $S$. Otherwise some fixed positive density and a smaller exceptional budget yield a common finite list contradicting this condition. Sparsity on just one side also suffices. $\square$
