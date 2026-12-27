# 1854　极限主幂要求早段的所有低次数精确画法都与实际画法独立

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [幂次判据](1818_every_power_threshold_is_equivalent_to_a_sparse_table_of_concave_chains.md#main) · [两段](1833_normalized_late_chord_gaps_from_polynomial_readings_on_actual_early_rows.md#select) · [绝对高度](1853_subpower_absolute_heights_for_all_complex_drawings_of_a_large_incidence_subgraph.md#main) · [独立性](1837_the_sharp_complex_flag_inequality_and_classification_of_diffuse_limits.md#main) · [有限核验](../experiments/handbook_20261223/balanced_cuts_and_exact_fits.py) · [English proof](#english)

<a id="main"></a>

## 1　允许只拟合部分旗，也允许合并标号

假设平面弱网函数满足 $\limsup\log f_2(R)/\log R=3/2$。取 [1833 第 1 节](1833_normalized_late_chord_gaps_from_polynomial_readings_on_actual_early_rows.md#main) 的实际早段 $E$ 和后段 $W$，按该篇记
$$
   \tau=\max_E H_i,\quad h=\min_W H_i,\quad H_*=\max_W H_i,\qquad
                 \tau/h,H_*\le e^{-m^{1-o(1)}} .
$$
早段的点和行各有 $m^{3+o(1)}$ 个，旗数 $m^{4+o(1)}$。每个活跃点在每段有 $m^{1+o(1)}$ 面旗。实际坐标、行割线斜率有界，同行横距和同点任意所选行割线的斜率间距都大于 $1/m$。按 [1726](1726_inverse_degree_gaps_in_a_common_chart_for_two_ordered_stages.md#main) 的选择，早段有双向割线区间表示。确实，各行割线斜率相差 $O(m\tau)$，对偶坐标取各行一条割线的斜率和截距。同一点 $(x,y)$ 的邻行在对偶平面中各割线斜率为 $-x+O(m\tau)$，两种间距分别保证两个方向的区间不交。

**定理 1。** 任取早段中 $m^{4-o(1)}$ 面旗，给每个所用点一个复仿射位置，逐点误差至多 $h/m^3$。若在所选的每行中这些新位置都在一条复直线上，则有一张仍含 $m^{4-o(1)}$ 面旗的子表，其新位置经四点标架归一后全部为代数坐标，共同域的次数至少为
$$
                                   m^{1-o(1)} .                     \tag{1}
$$
可以逐行选择直线，允许点标号或线标号重合。也允许预先使用任意共同复射影变换使新位置达到所要求的误差。因而对任何固定 $\sigma>0$，所有可在次数至多 $m^{1-\sigma}$ 的同一数域上定义的精确模型，都不能在这样的旗数上达到这个误差。

**证明。** 先在所给子表上反复去掉低度，保留 $m^{4+o(1)}$ 面旗和两侧 $m^{1+o(1)}$ 的度数。每行选其两个指定点，横距大于 $1/m$，故新位置确定唯一的线，其斜率与这两个实际点的割线斜率之差为 $O(h/m^2)$。所以每行的新点互异，同一点标号的邻线也互异。两侧分成相同新位置或相同新直线的类，任意一对类之间是匹配。

按点类和线类大小的二进档 $u,v$ 分旗，取一档仍有 $m^{4+o(1)}$ 面旗。用 [Tóth 的复点线关联定理](https://arxiv.org/abs/math/0305283) 于相异点线，得到
$$
 m^{4+o(1)}
  \ \le\ \min(u,v)\,m^{o(1)}
           \left(\frac{m^4}{(uv)^{2/3}}+\frac{m^3}u+\frac{m^3}v\right).
$$
故 $\max(u,v)=m^{o(1)}$。各类独立均匀取一个标号，按期望可保留 $m^{4+o(1)}$ 面旗，画法在两侧都单射。应用 [1853](1853_subpower_absolute_heights_for_all_complex_drawings_of_a_large_incidence_subgraph.md#main) 取临界子图，点集记为 $S$。同一张图的实际标号仍满足双向割线条件，这里只用了指定边。

选四个条件数可控的点。取一处共点的两条早段行，在每条上各取两个异于共点的邻点。在实际坐标中，两点横距大于 $1/m$，另一行的任一所取点离第一行过共点的割线有至少 $m^{-2}$ 的竖向差。将第一行的割线改成过其所取两点的直线，在有界区间只改变 $O(m\tau)$，因原行宽为 $O(\tau)$。所以每个三点行列式的模至少 $1/(2m^3)$。移到新位置后仍至少 $1/(3m^3)$，因为 $h\le H_*$。由三阶子式公式，到四点标准标架的变换及逆变换均可取范数 $m^{O(1)}$。在此标架下所有点、线的高度为 $m^{o(1)}$。

后段限于 $S$ 仍有 $m^{4+o(1)}$ 面旗。按 [1833 第 2 节](1833_normalized_late_chord_gaps_from_polynomial_readings_on_actual_early_rows.md#select)，在各行取所余最左最右点作端点，有 $m^{4+o(1)}$ 面内点旗到该弦的竖向差在 $(h/16,H_*/50]$。这一步只用每点的后段度数和历史条件，与 $S$ 的选择无关。任选一组三点。实际行列式绝对值为端点横距乘该竖向差，至少 $h/(16m)$，至多 $O(H_*)$。新位置改变它至多 $O(h/m^3)$。因此在标准标架中逐列按最大分量归一后，得到一个**非零**行列式，模至多 $m^{O(1)}H_*$。

记共同域次数为 $d_K$。由 [1853 第 5 节](1853_subpower_absolute_heights_for_all_complex_drawings_of_a_large_incidence_subgraph.md#q2)，这个数的模至少 $\exp(-d_K m^{o(1)})$。与上界相比即得 (1)。在其他标架上已有数域表示时，用该域内的四点作标架仍在同一域内，故次数下界与之前用来对齐的变换无关。$\square$

<a id="independent"></a>

## 2　低次数画法连定误差的相关性也不能保留

在早段任取 $m^{4-o(1)}$ 面旗，丢掉孤立项。按 [1846](1846_uniform_flag_mass_exponents_and_a_sharp_limit_law.md#main) 加权。也可用任何逐旗、逐顶点质量分别至多 $m^{-4+o(1)},m^{-3+o(1)}$ 且满足该篇式 (2) 的权。取实际早段行的割线画法，同时取同一图的一份精确单射复画法，其射影类在次数至多 $m^{1-\sigma}$ 的数域上有定义，$\sigma>0$ 固定。两份分别按同一权平衡。

**定理 2。** 在任一联合弱极限中，这两份画法的旗标独立。更一般地，实际旗标与任意固定多份这样的低次数旗标构成的整个元组独立。特别地，对两边任意固定连续读数，相关项减去边缘期望之积为 $o(1)$。这里权作用在所选子表的旗上。

**证明。** 用 [1550 第 2、4 节](1550_complex_stability_and_a_uniform_comparison_radius_in_the_projective_plane.md#english)，两份平衡画法的极限均无原子。实际表取 $B=m^{O(1)},\omega=1/(3m),g=1$，残差为 $O(\tau)$。精确表可以取任意大的独立参数 $B'$。这一步及下文保留集上的比较都不需要原图的临界矩形条件。

由 [1837 的分类](1837_the_sharp_complex_flag_inequality_and_classification_of_diffuse_limits.md#main) 和 [1835 的独立性](1835_a_projection_dichotomy_and_joint_independence_for_mixed_uniform_flags.md#main)，若不独立，可在子列上通过共同酉变换或反酉变换使平衡距离趋零。精确画法的共轭仍在相同次数的域上。现在**以实际表为基准**，用 [1550 第 3、4 节](1550_complex_stability_and_a_uniform_comparison_radius_in_the_projective_plane.md#english) 的精确比较。该结论是保留集上对精确一侧任意施加射影变换所得距离的下确界至多为基准表的平衡残差范数乘常数。原因是第二份画法在任意变换后残差仍为零，故若下确界远大于基准残差，在近极小位置仍能用该篇第 3 节把距离降为其小量。这里没有 $B'$ 因子。

预先把质量小于 $m^{-6}$ 的顶点放进初始例外集。保留顶点和内部旗的质量均为 $1-o(1)$。取达到 $m^{O(1)}\tau$ 距离的变换，保留集上逐项距离至多再乘 $m^3$。只需撤销实际表的平衡变换，其条件数为 $m^{O(1)}$。实际点位于有界仿射片，故对齐后的复仿射误差至多 $m^{O(1)}\tau<h/m^3$。内部旗至少有 $m^{4-o(1)}$ 面，与定理 1 矛盾。对固定多份画法，1835 的分组独立性表明实际旗标单独成组，得到元组结论。$\square$

这两个定理都不假设近似关联一定能精确化。若早段图根本没有精确画法，第二个结论不会产生画法。要排除主幂 $3/2$，还需处理这种情况和大次数域的情况。

---

<a id="english"></a>

# At the limiting exponent every low-degree exact drawing of the early flags is independent of the actual drawing

## 1. Partial fits and coincident labels

Suppose $\limsup\log f_2(R)/\log R=3/2$ for planar weak nets. Use the actual early and late stages $E,W$ of [Note 1833, Section 1](1833_normalized_late_chord_gaps_from_polynomial_readings_on_actual_early_rows.md#english), writing
$$
   \tau=\max_E H_i,\quad h=\min_W H_i,\quad H_*=\max_W H_i,\qquad
                 \tau/h,H_*\le e^{-m^{1-o(1)}} .
$$
There are $m^{3+o(1)}$ early points and rows on each side with $m^{4+o(1)}$ flags. Each active point has $m^{1+o(1)}$ flags in each stage. Actual coordinates and secant slopes are bounded. Abscissae on a row and arbitrary chosen row secant slopes at a point have gaps greater than $1/m$. The selection of [Note 1726](1726_inverse_degree_gaps_in_a_common_chart_for_two_ordered_stages.md#english) gives both secant interval representations for the early graph. Indeed row secant slopes vary by $O(m\tau)$ within each row. In the dual plane take the slope and intercept of one secant per row. Among rows at a point $(x,y)$ the dual secant slopes are $-x+O(m\tau)$. The two gap bounds give the required disjointness in the respective directions.

**Theorem 1.** Choose any $m^{4-o(1)}$ early flags and assign a complex affine position to each point in use, with error at most $h/m^3$ per point. If the new positions on every selected row lie on a complex line, there is a subtable still with $m^{4-o(1)}$ flags whose new positions after normalization by four frame points are algebraic with common field degree at least
$$
                                   m^{1-o(1)} .                     \tag{1}
$$
Lines may be chosen separately on each row and point or line labels may coincide. One may first apply an arbitrary common complex projectivity to attain the specified accuracy. Thus for any fixed $\sigma>0$ no exact model defined over one field of degree at most $m^{1-\sigma}$ can achieve this accuracy on so many flags.

**Proof.** Peel low degrees in the selected subtable, retaining $m^{4+o(1)}$ flags and degrees $m^{1+o(1)}$ on both sides. Any two specified points on a row have abscissa gap greater than $1/m$. Hence the new positions determine a unique line with slope differing by $O(h/m^2)$ from the actual secant slope of these two points. New points on a row are distinct and neighboring lines at one point label are distinct. Group labels by equal new positions or lines. Between any two classes the flags form a matching.

Choose dyadic point and line class sizes $u,v$ retaining $m^{4+o(1)}$ flags. By [Tóth's complex point-line incidence theorem](https://arxiv.org/abs/math/0305283) on the distinct positions and lines,
$$
 m^{4+o(1)}
  \ \le\ \min(u,v)\,m^{o(1)}
           \left(\frac{m^4}{(uv)^{2/3}}+\frac{m^3}u+\frac{m^3}v\right).
$$
Thus $\max(u,v)=m^{o(1)}$. Choose one independent uniform label per class. By expectation we can retain $m^{4+o(1)}$ flags with injective labels on both sides. Apply [Note 1853](1853_subpower_absolute_heights_for_all_complex_drawings_of_a_large_incidence_subgraph.md#english) to choose a critical subgraph and write $S$ for its point set. The actual labels still give the two secant representations because we require only the specified edges.

Choose a well-conditioned frame. Take two early rows at a common point and two neighbors on each distinct from that point. On either row the two actual abscissae differ by more than $1/m$. Each chosen point of the other row has vertical difference at least $m^{-2}$ from a secant of the first row through the common point, by slope separation. Changing that secant to the line through the two chosen points of the first row costs $O(m\tau)$ on the bounded interval since the original width is $O(\tau)$. Thus all four absolute triple determinants are at least $1/(2m^3)$ and remain at least $1/(3m^3)$ after moving, since $h\le H_*$. By the minor formulas, the change to the standard frame and its inverse can both have norm $m^{O(1)}$. In this frame all point and line heights are $m^{o(1)}$.

Restricting the late stage to $S$ leaves $m^{4+o(1)}$ flags. As in [Note 1833, Section 2](1833_normalized_late_chord_gaps_from_polynomial_readings_on_actual_early_rows.md#english), take the leftmost and rightmost remaining points of each row. There are $m^{4+o(1)}$ interior flags with vertical gap from this chord in $(h/16,H_*/50]$. This only uses late degrees at each point and the history condition, independently of how $S$ was chosen. Choose one triple. Its absolute determinant is the endpoint abscissa gap times the vertical gap, at least $h/(16m)$ and at most $O(H_*)$. Moving the points changes the determinant by $O(h/m^3)$. Thus in the standard frame, after normalizing each column by its largest component, we obtain a **nonzero** determinant of absolute value at most $m^{O(1)}H_*$.

Let the common field degree be $d_K$. By [Note 1853, Section 5](1853_subpower_absolute_heights_for_all_complex_drawings_of_a_large_incidence_subgraph.md#english) this absolute value is at least $\exp(-d_K m^{o(1)})$. Comparing gives (1). If the model already has a presentation over a field in another frame, normalizing by four of its points stays in that field. Hence the degree obstruction is independent of the preliminary alignment. $\square$

## 2. Asymptotic independence at fixed accuracy

Choose any $m^{4-o(1)}$ early flags and delete isolated vertices. Use the weights of [Note 1846](1846_uniform_flag_mass_exponents_and_a_sharp_limit_law.md#english), or any law with flag and vertex masses at most $m^{-4+o(1)},m^{-3+o(1)}$ satisfying (2) there. Take the actual drawing using secants on the early rows and any injective exact complex drawing of this graph whose projective class is defined over a field of degree at most $m^{1-\sigma}$, for fixed $\sigma>0$. Balance them separately using the same law.

**Theorem 2.** In every joint weak limit the two flags are independent. More generally the actual flag is independent of the entire tuple of flags from any fixed number of such low-degree drawings. For fixed continuous readings of these two sets of records the joint expectation of their product thus differs by $o(1)$ from the product of marginal expectations. The probability is on the flags of the selected subtable.

**Proof.** By [Note 1550, Sections 2 and 4](1550_complex_stability_and_a_uniform_comparison_radius_in_the_projective_plane.md#english), both balanced drawings have diffuse limits. For the actual table take $B=m^{O(1)},\omega=1/(3m),g=1$ with residual $O(\tau)$. For the exact table use an arbitrarily large separate $B'$. Here and in the retained-set comparison below we do not need the critical rectangle condition on the original graph.

By the [classification of Note 1837](1837_the_sharp_complex_flag_inequality_and_classification_of_diffuse_limits.md#english) and [independence of Note 1835](1835_a_projection_dichotomy_and_joint_independence_for_mixed_uniform_flags.md#english), failure of independence allows a common unitary or antiunitary change on a subsequence making the balanced distance tend to zero. Complex conjugation preserves the degree bound. Now **use the actual table as reference** in the exact comparison of [Note 1550, Sections 3 and 4](1550_complex_stability_and_a_uniform_comparison_radius_in_the_projective_plane.md#english). On the retained sets the infimum of the distance over arbitrary projectivities applied to the exact side is at most a constant times the balanced residual norm of the reference. The second drawing stays exact after every projectivity. If the infimum were much larger than the reference residual, near the infimum Section 3 there would still reduce the distance to a vanishing fraction of itself. No factor $B'$ occurs.

Include all vertices of mass below $m^{-6}$ in the initial exceptions. The retained vertices and internal flags have mass $1-o(1)$. Choose a change attaining distance $m^{O(1)}\tau$. Individual distances on the retained sides cost at most a further factor $m^3$. Undo only the balancing change of the actual drawing, of condition number $m^{O(1)}$. Its actual points lie in a bounded affine chart. The aligned complex affine errors are therefore at most $m^{O(1)}\tau<h/m^3$. At least $m^{4-o(1)}$ flags are internal, contradicting Theorem 1. For a fixed tuple the independence by classes in Note 1835 puts the actual flag in a class of its own, proving the assertion. $\square$

Neither theorem assumes that approximate incidences can be made exact. If the early graph has no exact drawing, the second theorem supplies none. Both this case and the possibility of large field degrees remain to be addressed to exclude exponent $3/2$.
