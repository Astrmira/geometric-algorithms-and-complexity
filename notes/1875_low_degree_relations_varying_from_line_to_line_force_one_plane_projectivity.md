# 1875　不同直线上各自有低次关系，便有一个射影变换同时解释大块对应

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [求值与切向微分](1874_diagonal_scaling_on_plane_curves_and_three_independent_tangents_on_a_threefold.md#main) · [交比](1315_global_projective_agreement_from_the_cross_ratios_of_individual_rows.md#main) · [整体方程及例子](1876_algebraic_nonconcentration_up_to_square_root_degree_for_two_inequivalent_drawings.md#main) · [有限核验](../experiments/handbook_20261223/complex_curves_jets_and_nested_cuts.py) · [English proof](#english)

<a id="main"></a>

## 1　逐行的代数假设

有两份同一张标号图的单射复射影点线画法，保留指定边，允许额外关联。把较多的一侧当作点，必要时先对偶。设两侧大小至多为
$$
       N=aM^2,\qquad J=a^2 M,\qquad I=(NJ)^{2/3}=a^2 M^2,
                   \qquad M\ge a\longrightarrow\infty .
$$
给定至少 $\Delta I$ 面旗，其中 $a^{-1/10000}\le\Delta\le1$。取两份仿射图使所用点有限。在每对对应直线 $\ell_i,\ell'_i$ 上分别取仿射参数 $t,t'$。第 $i$ 行的指定邻点对均满足一个非零二元多项式关系
$$
                        F_i(t,t')=0,\qquad \deg F_i=D_i .
$$
各行的方程、参数和次数均可不同。

**定理。** 有绝对常数 $c>0,\ C>1$。若
$$
                   \boxed{\quad\sum_i D_i\le c\Delta^2 J\sqrt M,\quad}     \tag{1}
$$
则存在一个平面射影变换，同时将第一份的点和线送到第二份的对应点和线，所匹配的两侧标号及其间的指定旗至少为
$$
                    (\Delta/C)^C N,\quad(\Delta/C)^C J,\quad
                                       (\Delta/C)^C I .
$$
变换及子图可依赖这两份画法。不要求局部关系给出单值函数，也不要求各局部曲线有界亏格。固定密度下 $\sqrt M$ 的幂次由 [1876](1876_algebraic_nonconcentration_up_to_square_root_degree_for_two_inequivalent_drawings.md#example) 的例子达到。

<a id="split"></a>

## 2　四维曲线与一个公共方程

记 $z_p=(p,p')\in\mathbb C^4$，$\Pi_i=\ell_i\times\ell'_i$。把各 $F_i$ 分解成不同的不可约因子，给每面旗指定一个过它的分量 $C$，次数为 $d_C$。由两份单射，竖直、水平分量各至多承担一个指定点，删去这些旗。其余曲线的两个坐标投影均非常数。不同曲线的指定点集至多交于一个标号。同行用到指定的唯一性，异行用第一份画法的直线互异。

取
$$
                   r=\lceil A\sqrt M/\Delta\rceil,\qquad
                           k=\Delta a/16 ,
$$
$A$ 为充分大的绝对常数，最后取 (1) 的 $c$ 足够小。于是
$$
             r^2>96J/k^2,\qquad
                      1000r\sum_C d_C\le \Delta I/8 .               \tag{2}
$$
先整行删除 $D_i>r$ 的行。由 (1) 其数目至多 $(c/A)\Delta^3J$。由 [复关联界](https://arxiv.org/pdf/math/0305283#page=1) 损失至多 $C_1((c/A)^{2/3}\Delta^2+1/a) I\le\Delta I/16$。现在 $d_C\le r$。每条长度小于 $100r d_C$ 的曲线及每个度小于 $k$ 的点依次剥除至稳定。删除曲线按它删除时的长度计，点总损失至多 $kN$。由 (2) 仍有非空图。

由 [1874 引理 1](1874_diagonal_scaling_on_plane_curves_and_three_independent_tangents_on_a_threefold.md#main)，四元 $r$ 次求值秩至多
$$
            (4r/k^2)\sum_C d_C\le 4r^2 J/k^2
                             < r^4/24 < \binom{r+4}{4}.
$$
故有非零多项式 $F(z)$，次数至多 $r$，在全部剩余标号为零。每个保留的 $C$ 上指定点多于 $r d_C$，所以 $F$ 在该曲线上恒为零。

<a id="smooth"></a>

## 3　重因子和奇点只付一次代价

取方向 $w\in\mathbb C^4$ 使 $F$ 的最高次齐次部分在 $w$ 非零。写 $F^{[j]}=\partial_w^j F$。对每个 $C$ 令 $j_C$ 为 $F^{[j]}$ 在 $C$ 上首次不恒为零的阶数，$1\le j_C\le r$。删去曲线上 $F^{[j_C]}$ 的零点，至多 $r d_C$ 个。再删去局部不可约二元方程任一偏导为零的点，至多 $2d_C(d_C-1)$ 个。两偏导均非零多项式，因为两投影都非常数且特征为零。每个余下的指定切向量在两个平面中都有非零投影。

在每个余下的指定点 $z_p$，$j_C$ 等于在那里首次非零的方向导数阶数，仅由 $p$ 决定。$F^{[j_C-1]}$ 在 $C$ 上恒为零且在 $z_p$ 梯度非零，故恰有一个不可约因子 $H$ 在那里为零，重数一且光滑。它包含整条 $C$。如此每条非空曲线可按 $(j_C,H)$ 分组，任一点的余旗全在同一组。

在各组内删除 $\Pi_i\subset Z(H)$ 的旗。每点至多丢失一面，因为过它的两个不同 $\Pi_i$ 的方向空间合起来张成 $\mathbb C^4$，不可能同时在 $T_{z_p}Z(H)$ 内。因此这一项损失至多 $N=o(\Delta I)$。现在每组若 $f=\deg H$，则
$$
                          \sum_{C\text{ 在该组}} d_C\le J f.        \tag{3}
$$
逐行限制 $H$ 到 $\Pi_i$ 是非零二元多项式，该行该组的曲线都是它的不同不可约分量。这个估计逐组用，无需对所有 $H$ 的次数再求和。

<a id="project"></a>

## 4　先得到线束上的变换，再得到整张子图的变换

继续删除短于 $100r d_C$ 的曲线和度小于 $k$ 的点，另允许下述取出操作。若有度至少 $k$ 的点，当前全部指定切线张成至多二维，则把它的全部当前旗**收下**并从工作图中去掉这个点。只要图非空且没有短曲线和低度点，这个操作一定可行。否则取任意非空组，各点均有三条曲线切线张成三维切空间，(3)、(2) 与 [1874 两引理](1874_diagonal_scaling_on_plane_curves_and_three_independent_tangents_on_a_threefold.md#joints) 矛盾。

最后至少收下 $\Delta I/2$ 面旗。两轮中按低度删除的点互不重复，合计至多 $kN$。删除短曲线总成本至多 $100r\sum d_C$，加上去掉例外点的 $3r\sum d_C$、竖直水平分量以及整行和整平面的损失，所述界由 (2) 成立。

对收下的每束，至少有两条线。两端各自的线方向互异，且切向量投影非零。因此二维张成空间到两个平面都是同构，给出可逆线性映射，将第一束的每条指定方向送往第二束的对应方向。对偶后，这正是每行各自保留全部交比。

对收下的图用 [1315 定理 1](1315_global_projective_agreement_from_the_cross_ratios_of_individual_rows.md#main)，对偶点数至多 $a^2M$，对偶行数至多 $aM^2$，不足可添孤立标号。说明保留量对 $\Delta$ 的依赖。在该篇第 2 节的 $xy\ge a^{-1/8}$ 范围，固定取 $p=3/5$。则
$$
         \Delta/2\le e/(xy)^p\le C_2((xy)^{1/15}+a^{-1+p/8}).
$$
故 $xy\ge c_2\Delta^{15}$，$e\ge c_3\Delta^{10}$。最小度分别至少 $c_4\Delta^{10} M,c_4\Delta^{10} a$。核对 [1315](1315_global_projective_agreement_from_the_cross_ratios_of_individual_rows.md#select) 中变动损失的两处。在截断以下，$uv\le C_3\Delta^{-15}a^{-1/8}$，故相对边比例除以 $u+v$ 至多
$$
     C_4\Delta^{-10}((uv)^{1/6}+1/a)
                  \le C_5(\Delta^{-25/2}a^{-1/48}+\Delta^{-10}/a)=o(1).
$$
截断以上仍有 $f_{\rm edge}\le(uv)^{3/5}$。在该篇第 3 节取 $\lfloor a^{2/3}\rfloor$ 次求值时，秩至多 $O(\Delta^{-20}a^{5/3})=o(a^2)$，且两侧最小度与 $a^{2/3}$ 之比都趋于无穷。因此 [1314](1314_two_scalar_equations_force_a_projective_map_on_a_whole_pencil.md#main) 及 1315 第 3 节的完全传播照用。所选图无孤立点。将得到的对偶变换取逆转置即为所求。$\square$

---

<a id="english"></a>

# Low-degree relations varying from line to line force a common projectivity on a large subgraph

## 1. Algebraic hypotheses on individual lines

Consider two injective complex projective point-line drawings of the same labeled graph, requiring the prescribed incidences and allowing additional ones. Treat the larger side as points, dualizing first if necessary. The side sizes are bounded by
$$
       N=aM^2,\qquad J=a^2 M,\qquad I=(NJ)^{2/3}=a^2 M^2,
                     \qquad M\ge a\longrightarrow\infty.
$$
There are at least $\Delta I$ prescribed flags, $a^{-1/10000}\le\Delta\le1$. Use affine charts keeping the points finite. On each pair of corresponding lines $\ell_i,\ell'_i$ take affine coordinates $t,t'$. The prescribed pairs of neighbors satisfy a nonzero bivariate relation
$$
                         F_i(t,t')=0,\qquad\deg F_i=D_i .
$$
Equations, parameters and degrees may all vary with the line.

**Theorem.** There are absolute $c>0,\ C>1$ such that if
$$
                   \boxed{\quad\sum_i D_i\le c\Delta^2 J\sqrt M,\quad}     \tag{1}
$$
then one plane projectivity matches corresponding points and lines with at least
$$
                    (\Delta/C)^C N,\quad(\Delta/C)^C J,\quad
                                      (\Delta/C)^C I
$$
matched labels on the two sides and prescribed flags between them, respectively. Both the map and the subgraph may depend on the drawings. The local curves can be multivalued and have unbounded genus. At fixed density the exponent of $\sqrt M$ is attained by the example in [Note 1876](1876_algebraic_nonconcentration_up_to_square_root_degree_for_two_inequivalent_drawings.md#english).

## 2. Curves in four dimensions and a common equation

Put $z_p=(p,p')\in\mathbb C^4$, $\Pi_i=\ell_i\times\ell'_i$. Factor each $F_i$ and assign each flag to one irreducible component $C$ through it, of degree $d_C$. Vertical and horizontal components have at most one assigned point each by injectivity. Discard those flags. Both projections of the other curves are nonconstant. The assigned sets of any two curves share at most one point by unique assignment within a line and distinctness of lines in the first drawing.

Set
$$
              r=\lceil A\sqrt M/\Delta\rceil,\qquad k=\Delta a/16
$$
for a sufficiently large absolute $A$ and then take $c$ in (1) sufficiently small. Thus
$$
              r^2>96J/k^2,\qquad 1000r\sum_C d_C\le\Delta I/8 .    \tag{2}
$$
Remove rows with $D_i>r$. By (1) there are at most $(c/A)\Delta^3J$ such rows, costing at most $C_1((c/A)^{2/3}\Delta^2+1/a)I\le\Delta I/16$ by the [complex incidence bound](https://arxiv.org/pdf/math/0305283#page=1). Now $d_C\le r$. Iteratively remove curves of length below $100r d_C$ and points of degree below $k$. Charge a removed curve its length at removal and all low-degree points at most $kN$. By (2) the graph is still nonempty.

By [Note 1874, Lemma 1](1874_diagonal_scaling_on_plane_curves_and_three_independent_tangents_on_a_threefold.md#english) the rank of degree-$r$ evaluations in four variables is bounded by
$$
         (4r/k^2)\sum_C d_C\le4r^2J/k^2<r^4/24<\binom{r+4}{4}.
$$
A nonzero polynomial $F(z)$ of degree at most $r$ vanishes at all remaining labels. Each retained curve has more than $r d_C$ prescribed points, so $F$ vanishes identically on it.

## 3. Paying once for multiplicities and singularities

Choose a direction $w\in\mathbb C^4$ where the top homogeneous part of $F$ is nonzero. Set $F^{[j]}=\partial_w^jF$. Let $j_C$ be the first order giving a nonzero restriction to $C$, so $1\le j_C\le r$. Remove its at most $r d_C$ zeros on $C$. Also remove points where either partial of the irreducible local equation vanishes, at most $2d_C(d_C-1)$ points. Both partials are nonzero polynomials by nonconstant projections in characteristic zero. Every remaining prescribed tangent vector has nonzero projections in both planes.

At each remaining prescribed point $z_p$, $j_C$ is the first nonzero directional derivative order there and depends only on $p$. The polynomial $F^{[j_C-1]}$ vanishes identically on $C$ and has nonzero gradient at $z_p$. Exactly one irreducible factor $H$ vanishes there, simply and smoothly. It contains all of $C$. Group the nonempty curves by $(j_C,H)$. All remaining flags at a point belong to a single group.

Within each group discard flags with $\Pi_i\subset Z(H)$. At most one flag is lost per point, since the direction spaces of two distinct incident $\Pi_i$ span $\mathbb C^4$ and cannot both lie in $T_{z_p}Z(H)$. This costs at most $N=o(\Delta I)$. In each group with $f=\deg H$ we now have
$$
                        \sum_{C\text{ in group}}d_C\le J f.          \tag{3}
$$
On each contributing $\Pi_i$ the restriction of $H$ is a nonzero bivariate polynomial containing the distinct irreducible curves of this row in the group. We use (3) separately in each group, with no summation over degrees of the various $H$.

## 4. From pencils to a common plane map

Keep deleting curves shorter than $100r d_C$ and points of degree below $k$. Also allow the following extraction. If a point has degree at least $k$ and its current prescribed tangents span a space of dimension at most two, **save** all its current flags and remove the point from the working graph. Whenever a nonempty graph has no short curve or low-degree point, extraction is possible. Otherwise in any nonempty group every point has three curves spanning the three-dimensional tangent space, contradicting (2), (3) and the two lemmas of Note 1874.

At least $\Delta I/2$ flags have been saved at the end. Across both rounds the low-degree point deletions cost at most $kN$ in total. Short curves cost at most $100r\sum d_C$. Add $3r\sum d_C$ for the exceptional points and the losses for vertical or horizontal components, whole rows and whole planes. The claim follows from (2).

Each saved pencil has at least two lines. The projected directions are distinct on each side and the two projections of each tangent vector are nonzero. Thus the two-dimensional span projects isomorphically onto both planes. The resulting invertible linear map matches all the prescribed directions in the two pencils. After dualizing, all prescribed cross-ratios are preserved separately in each row.

Apply [Note 1315, Theorem 1](1315_global_projective_agreement_from_the_cross_ratios_of_individual_rows.md#english) to the saved graph, padding to $a^2 M$ dual points and $aM^2$ dual rows with isolated labels as needed. To track dependence on $\Delta$, use $p=3/5$ throughout the maximization over $xy\ge a^{-1/8}$ in Section 2 there. We have
$$
          \Delta/2\le e/(xy)^p\le C_2((xy)^{1/15}+a^{-1+p/8}).
$$
Hence $xy\ge c_2\Delta^{15}$ and $e\ge c_3\Delta^{10}$. The minimum degrees are at least $c_4\Delta^{10}M,c_4\Delta^{10}a$. Check the two uses of variable losses in Note 1315. Below the cutoff $uv\le C_3\Delta^{-15}a^{-1/8}$, so the relative edge fraction divided by $u+v$ is at most
$$
      C_4\Delta^{-10}((uv)^{1/6}+1/a)
             \le C_5(\Delta^{-25/2}a^{-1/48}+\Delta^{-10}/a)=o(1).
$$
Above the cutoff the relative fraction is at most $(uv)^{3/5}$. In Section 3 there at degree $\lfloor a^{2/3}\rfloor$ the rank bound is $O(\Delta^{-20}a^{5/3})=o(a^2)$ and both minimum degrees divided by $a^{2/3}$ tend to infinity. Thus [Note 1314](1314_two_scalar_equations_force_a_projective_map_on_a_whole_pencil.md#english) and the full propagation in Note 1315, Section 3, still apply. No isolate is selected. Take the inverse transpose of the resulting dual map. $\square$
