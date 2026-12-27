# 1838　任意固定批复画法的逐行多项式检验，允许共轭成对出现

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [复极限分类](1837_the_sharp_complex_flag_inequality_and_classification_of_diffuse_limits.md#main) · [实情形](1417_a_power_saving_for_arbitrary_polynomial_tests_along_rows_of_multiple_real_charts.md#main) · [复比较](1550_complex_stability_and_a_uniform_comparison_radius_in_the_projective_plane.md#main) · [共用交比](1839_one_short_list_of_cross_ratios_generates_each_coordinate_field.md#main) · [English proof](#english)

<a id="main"></a>

## 1　只排除复线性射影对应

采用 [1416 第 1 节](1416_projective_agreement_on_any_dense_subtable_propagates_to_every_label.md#main) 的图，点数、行数均为 $m^{3+o(1)}$，边数 $m^{4+o(1)}$，最大度至多 $m^{1+o(1)}$。任意 $u,v$ 个两端顶点之间的边数至多 $m^{o(1)}((uv)^{2/3}+u+v)$。两侧顶点比例 $a,b$ 之间的边比例至多 $(ab)^{11/20}$。

采用 [1550](1550_complex_stability_and_a_uniform_comparison_radius_in_the_projective_plane.md#main) 中的复坐标 $(x_p,y_p),(s_i,b_i)$，绝对值至多 $B$，边上 $|y_p-s_i x_p-b_i|\le\tau$。同行横坐标、同点斜率在任意半径 $\omega\in(0,1]$ 的闭盘内各至多 $g=m^{o(1)}$ 项，$B\ge 2(N+J)/\omega$，$N,J$ 为两侧大小。令 $\ell=1+\log\log(4m)$，有 $\tau\le B^{-\ell h_m}$，$h_m\to\infty$，允许零。点与线的单位代表分别来自 $(x_p,y_p,1)$ 和 $\overline{(-s_i,1,-b_i)}$，方向距离为夹角正弦。

对绝对常数 $C_0$，称两份画法可对应，若存在一个复线性射影变换，点乘 $A$，法向乘 $A^{-*}$，有
$$
          \|A\|,\|A^{-1}\|\le B^{C_0},\qquad
             \text{全部标号的方向距离误差}\le B^{C_0\ell}\tau .         \tag{1}
$$
下文可对应性按任一方向成立即计。精确画法要求严格相等。给定有限批两两不等价的精确单射画法，总可取一般仿射图及共同 $B,\omega$，使上述条件成立且 $g=1$。

**定理。** 有绝对 $C_0$，使对每组固定正整数 $k,h,d$ 有 $C,\sigma>0$ 如下。给 $k$ 份两两不可对应的画法，写
$$
                       z(p)=(x_p^{(1)},\ldots,x_p^{(k)}).
$$
每行 $i$ 单独选择 $kh$ 元复多项式 $P_i$，每变量次数至多 $d$，最大系数绝对值为一。则
$$
 \#\{(i,p_1,\ldots,p_h): p_j\sim i,\;
                   |P_i(z(p_1),\ldots,z(p_h))|\le B^{-C}\}
                         \le m^{3+h-\sigma}.                        \tag{2}
$$
有序元组可有重复。交换两侧，改用同点各行的斜率元组也成立。允许一行 $m^{o(1)}$ 个多项式取并，减小 $\sigma$ 即可。

(1) **没有排除反线性对应**。多项式的变量就是所列的各份复坐标，不另准对变量作共轭。若两份画法本来互为共轭，则可以把它们同时列为变量，只要不满足 (1)。

<a id="limit"></a>

## 2　稠密子图上的复坐标

任取有 $m^{4-o(1)}$ 条边的子图。去掉孤立顶点，再按 [1416 第 1 节](1416_projective_agreement_on_any_dense_subtable_propagates_to_every_label.md#main) 取一张仍有该边数幂次、满足 $11/20$ 矩形条件的子图 $H$。在 $H$ 上选 [1412](1412_critical_weights_and_conditioned_balancing_for_inexact_incidence_tables.md#main) 的边概率，按 [1550](1550_complex_stability_and_a_uniform_comparison_radius_in_the_projective_plane.md#main) 平衡各份复坐标。变换和逆的范数至多 $B^{O(1)}$。极限坐标均无原子。可以把任意固定批紧空间的两端资料也带上，此时完整资料仍满足极限尖锐不等式。沿子列取联合弱极限。

若任两份平衡后的方向在极限中由同一个酉矩阵对应，先将其中一份乘该固定矩阵。两端均方距离之和趋于零。由 1550 的比较半径，在整个 $H$ 上有共同射影变换，回到原坐标后矩阵及逆的范数至多 $B^{O(1)}$，方向误差至多 $B^{O(\ell)}\tau$。从 $H$ 的两侧至少 $m^{3-o(1)}$ 个顶点出发，用 [1416 式 (3)](1416_projective_agreement_on_any_dense_subtable_propagates_to_every_label.md#separate) 在母图上传播。复情形的两向量估计见 [1550 第 5 节](1550_complex_stability_and_a_uniform_comparison_radius_in_the_projective_plane.md#english)。只需选两个间距合格的已知邻居，$O(\ell)$ 轮可到全部标号。因此足够大的绝对 $C_0$ 在 (1) 中排除了所有这种极限。轮数、换图和误差损失与所取固定份数无关。

由 [1837](1837_the_sharp_complex_flag_inequality_and_classification_of_diffuse_limits.md#main) 和 [1835](1835_a_projection_dichotomy_and_joint_independence_for_mixed_uniform_flags.md#main)，极限中的旗标可按酉和反酉对应分组。各组选一份就联合独立。实型组只有一份，因为共轭在酉变换后的实型上与某个酉变换相同。复型组至多两份，若有两份，则第二份由第一份经固定反酉变换得到。确实两个反酉对应合成酉对应。

给定完整线端资料后，各组第一份的条件点律仍独立，且分别在相应的实射影直线或复射影直线上均匀。用 [1835 第 2 节](1835_a_projection_dichotomy_and_joint_independence_for_mixed_uniform_flags.md#negative) 的条件不等式及边缘结论即可。给定全部底旗标后的线端资料的条件律只取决于底法向元组，故再给定这些资料不改变各组第一份的条件点律。这里给定的资料可以包括逐行选的坐标框架和多项式系数。

<a id="test"></a>

## 3　全纯多项式在这种极限上的小值

先取 $h=1$。若有 $m^{4-o(1)}$ 条合格边，就把第 2 节用于这些边。在第 $j$ 份画法第 $i$ 行的支撑平面，用二元齐次变量作参数
$$
                     (a,b)\longmapsto (a,s_i^{(j)}a+b_i^{(j)}b,b).
$$
经平衡后在像平面取正交标架，把合成映射写成复二阶可逆矩阵 $M_{ij}$。从第一、三分量可见原参数化的最小奇异值至少为一，故 $M_{ij}$ 与逆均有 $B^{O(1)}$ 界。把 $P_i$ 按每变量次数 $d$ 补齐为多齐次式，逐份预合成 $M_{ij}^{-1}$。系数范数和倒数都至多 $B^{O_{k,d}(1)}$，下界只需再代回 $M_{ij}$。将所得式按系数范数归一，记为 $Q_i$。

把原邻点先放到支撑线上，保持横坐标，改动至多 $\tau$。换图、投到支撑平面并归一后，它与直接处理原点所得的方向相距至多 $B^{O(1)}\tau$。对精确放在支撑线上的点，代入 $Q_i$ 仅额外支付 $B^{O_{k,d}(1)}$ 的因子。因此取足够大的 $C=C(k,1,d)$，选中的每面旗在这些单位方向上的 $|Q_i|$ 都趋于零。绝对值与单位代表的相位选择无关。

把标架与系数一同取极限。给定几乎每个完整线端记录，所得非零多齐次式在第 2 节的条件乘积上几乎处处为零。由连续性，它在整个支撑上为零。逐变量作可逆复线性换基后，单份实型可在一张图上取实变量 $a$，单份复型取复变量 $z$，成对的复型取 $z,\bar z$。各组变量独立变化。非零的这种多项式不能恒为零。对成对组，将 $z,\bar z$ 换成 $u+\mathrm i v,u-\mathrm i v$ 是可逆复线性代换，随后只要用实开集上的多项式唯一性。每对齐次变量补齐到固定次数使去齐次化单射。矛盾。

因此有固定 $\sigma_1>0$ 的亏损。若没有统一亏损，可沿反例令规模、度和重数的指数损失趋零，$h_m\to\infty$，同时合格边数为 $m^{4-o(1)}$。这就是已排除的情形。

对 $h>1$，按最后一个 $k$ 元组展开，取一个含模一系数的系数多项式。它在前缀处的值若不超过 $B^{-C_{h-1}}$，用归纳界乘最大度。否则特化并归一最后一个元组的多项式，取 $C_h=C_{h-1}+C(k,1,d)$。给每行邻居任意编号，固定前 $h-1$ 个编号即可逐行使用单次结论。编号组合至多 $m^{h-1+o(1)}$ 个，故合计仍有固定幂亏损。对偶时按 $b_i=-x_p s_i+y_p+O(\tau)$ 作同一证明，若对偶平衡出现酉对应，换回原图仍给复线性射影对应。$\square$

特别地，行内任意固定次数的复代数换参都可以清分母后检验，只要所得多项式非零且控制归一化损失。仅给出反酉对应的极限分类，不能直接把成对坐标当作独立的复随机变量。

---

<a id="english"></a>
# Rowwise polynomial tests for fixed lists of complex drawings, including conjugate pairs

## 1. Only complex linear projective agreement is excluded

Use the graph in [Note 1416, Section 1](1416_projective_agreement_on_any_dense_subtable_propagates_to_every_label.md#english). Both sides have $m^{3+o(1)}$ vertices, there are $m^{4+o(1)}$ edges and the maximum degree is at most $m^{1+o(1)}$. Any $u,v$ vertices on the two sides span at most $m^{o(1)}((uv)^{2/3}+u+v)$ edges. Side fractions $a,b$ span at most edge fraction $(ab)^{11/20}$.

Use the complex coordinates $(x_p,y_p),(s_i,b_i)$ of [Note 1550](1550_complex_stability_and_a_uniform_comparison_radius_in_the_projective_plane.md#english), bounded in modulus by $B$ with $|y_p-s_i x_p-b_i|\le\tau$ on edges. On each row and each pencil any closed disk of radius $\omega\in(0,1]$ contains at most $g=m^{o(1)}$ neighboring abscissae or slopes, respectively. Let $B\ge2(N+J)/\omega$ for side sizes $N,J$ and $\ell=1+\log\log(4m)$. Require $\tau\le B^{-\ell h_m}$ with $h_m\to\infty$, allowing zero. Use unit representatives from $(x_p,y_p,1)$ and $\overline{(-s_i,1,-b_i)}$ and sine of angle as distance.

For an absolute $C_0$ say there is agreement if a single complex linear projectivity acting by $A$ on points and $A^{-*}$ on normals gives
$$
            \|A\|,\|A^{-1}\|\le B^{C_0},\qquad
         \text{direction error at every label}\le B^{C_0\ell}\tau.   \tag{1}
$$
Allow either direction of comparison. Exact drawings require equality. For a finite list of inequivalent exact injective drawings one can take generic charts and common $B,\omega$ satisfying the hypotheses with $g=1$.

**Theorem.** There is an absolute $C_0$ such that for every fixed set of positive integers $k,h,d$ there are $C,\sigma>0$ with the following property. Given $k$ drawings with no pair in agreement, put
$$
                        z(p)=(x_p^{(1)},\ldots,x_p^{(k)}).
$$
Choose separately on each row $i$ a complex polynomial $P_i$ in $kh$ variables of degree at most $d$ in each variable with maximum coefficient modulus one. Then
$$
 \#\{(i,p_1,\ldots,p_h): p_j\sim i,\;
                      |P_i(z(p_1),\ldots,z(p_h))|\le B^{-C}\}
                         \le m^{3+h-\sigma}.                        \tag{2}
$$
Ordered tuples may have repeats. The dual conclusion holds with slope tuples at each point. A union of $m^{o(1)}$ tests per row is allowed after decreasing $\sigma$.

The agreement test in (1) **allows antilinearly related drawings to occur together**. The polynomials use the listed complex variables with no additional conjugation operation. In particular two conjugate drawings can both be listed if they do not satisfy (1).

## 2. Complex coordinates on dense subgraphs

Take any subgraph with $m^{4-o(1)}$ edges, discard isolated vertices and apply [Note 1416, Section 1](1416_projective_agreement_on_any_dense_subtable_propagates_to_every_label.md#english) to get a subgraph $H$ with the same edge exponent and the $11/20$ rectangle bound. Use the edge law of [Note 1412](1412_critical_weights_and_conditioned_balancing_for_inexact_incidence_tables.md#english) on $H$ and balance the complex drawings by [Note 1550](1550_complex_stability_and_a_uniform_comparison_radius_in_the_projective_plane.md#english). The matrices and inverses are bounded by $B^{O(1)}$. The limiting coordinates are diffuse. We may carry any fixed list of extra records in compact spaces on either side, retaining the limiting sharp inequality for the full records. Pass to a joint weak limit.

If two balanced drawings agree by a fixed unitary in the limit, first apply that unitary to one. The sum of the two mean squared distances tends to zero. The comparison radius of Note 1550 gives a common projectivity on all of $H$, with matrix and inverse bounded by $B^{O(1)}$ and error at most $B^{O(\ell)}\tau$ in the original charts. Start with the at least $m^{3-o(1)}$ vertices on each side of $H$ and propagate on the parent graph by [Note 1416, (3)](1416_projective_agreement_on_any_dense_subtable_propagates_to_every_label.md#english). The two-vector estimate over the complex numbers is in [Note 1550, Section 5](1550_complex_stability_and_a_uniform_comparison_radius_in_the_projective_plane.md#english). Each step uses two separated known neighbors and $O(\ell)$ rounds suffice. Thus a sufficiently large absolute $C_0$ in (1) excludes this possibility. None of these costs depends on the fixed list length.

By [Note 1837](1837_the_sharp_complex_flag_inequality_and_classification_of_diffuse_limits.md#english) and [Note 1835](1835_a_projection_dichotomy_and_joint_independence_for_mixed_uniform_flags.md#english) the limiting flags group by unitary and antiunitary correspondences with joint independence of one representative per group. A real-type group has only one member since conjugation on a unitary image of the real form agrees there with a unitary. A complex-type group has at most two members, with the second given by a fixed antiunitary applied to the first. Indeed two antiunitary correspondences compose to a unitary one.

Given the full line record, the first members still have independent conditional point laws, each uniform on the appropriate real or complex projective line. Use the conditional inequality and marginal conclusion of [Note 1835, Section 2](1835_a_projection_dichotomy_and_joint_independence_for_mixed_uniform_flags.md#english). Given all base flags, the conditional law of the line records depends only on the normal tuple. Conditioning further on these records thus leaves the indicated conditional laws unchanged. The records may contain row-dependent frames and polynomial coefficients.

## 3. Small values of holomorphic polynomials

First take $h=1$. If there are $m^{4-o(1)}$ successful edges apply Section 2 to them. On row $i$ of drawing $j$ use the homogeneous parametrization of the supporting plane
$$
                     (a,b)\longmapsto(a,s_i^{(j)}a+b_i^{(j)}b,b).
$$
After balancing use an orthonormal frame of the image plane. Write $M_{ij}$ for the invertible complex two-by-two matrix of the composition. The original parametrization has least singular value at least one by the first and third entries, so $M_{ij}$ and its inverse have $B^{O(1)}$ bounds. Homogenize $P_i$ to degree $d$ in each pair and precompose by $M_{ij}^{-1}$ in the respective slots. The coefficient norm and its reciprocal are at most $B^{O_{k,d}(1)}$, using substitution back for the lower bound. Normalize by this norm to get $Q_i$.

Move a neighboring point onto the original supporting line keeping its abscissa, at cost at most $\tau$. After balancing, projection to the corresponding plane and normalization, its direction differs from that of the similarly processed original point by at most $B^{O(1)}\tau$. At the point moved to the line, evaluation of $Q_i$ only adds a factor at most $B^{O_{k,d}(1)}$. Thus for sufficiently large $C=C(k,1,d)$ every retained edge has $|Q_i|$ tending to zero on the unit directions. Absolute values are phase independent.

Include frames and coefficients in the limit. Given almost every full line record, the resulting nonzero multihomogeneous polynomial vanishes almost surely under the conditional law in Section 2, hence on the whole support. After separate invertible complex linear substitutions a single real-type coordinate has parameter $a$ real on a chart, a single complex-type coordinate has complex parameter $z$, and a paired complex type has parameters $z,\bar z$. The groups vary independently. A nonzero polynomial of this kind cannot vanish identically. For a paired group substitute $u+\mathrm i v,u-\mathrm i v$, an invertible complex linear substitution, and use polynomial uniqueness on a real open set. Homogenization to fixed degree in each pair makes dehomogenization injective. This is a contradiction.

There is thus a fixed power saving $\sigma_1>0$. Otherwise choose failures with the exponent losses in sizes, degrees and multiplicities tending to zero and $h_m\to\infty$, while retaining $m^{4-o(1)}$ successful edges, the case just excluded.

For $h>1$ expand in the last $k$ variables and take a coefficient polynomial having a coefficient of modulus one. If its value on the prefix is at most $B^{-C_{h-1}}$, apply induction and multiply by maximum degree. Otherwise specialize and normalize the last polynomial, taking $C_h=C_{h-1}+C(k,1,d)$. Number the neighbors arbitrarily on each row. Fixing the first $h-1$ indices gives one test per row, and there are at most $m^{h-1+o(1)}$ index combinations. This retains a fixed saving. For duality use $b_i=-x_p s_i+y_p+O(\tau)$. A unitary correspondence after dual balancing still yields complex linear projective agreement on returning to the original graph. $\square$

One can in particular test row-dependent complex rational substitutions of fixed degrees by clearing denominators, provided the result is nonzero and the normalization loss is controlled. Limiting antiunitary correspondence alone would not permit treating the paired coordinates as independent complex random variables.
