# 1882　主幂若达 $3/2$，一个次幂小块仅凭次序就要求超多项式的实现域次数

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [生成](1653_a_generating_set_of_size_polynomial_in_the_reciprocal_incidence_density.md#main) · [七点](1872_exact_incidences_of_complex_perturbations_of_the_early_points_with_arbitrary_complex_lines.md#main) · [高度](1873_absolute_heights_for_balanced_complex_incidence_graphs_without_secant_orders.md#main) · [预测](1880_predicting_abscissas_from_several_drawings_requires_large_products_of_degrees.md#main) · [次序](1881_comparing_real_drawings_using_only_relative_orders_on_individual_lines.md#main) · [有限核验](../experiments/handbook_20261223/grid_products_orders_and_local_generation.py) · [English proof](#english)

<a id="main"></a>

## 1　只要求在一个小块内找到实坐标

假设平面弱网主幂 $\limsup\log f_2(R)/\log R=3/2$，用 [1854 第 1 节](1854_at_the_limiting_power_all_low_degree_drawings_are_independent_of_the_actual_flags.md#main) 的早、后两段及其尺度 $m,\tau,h,H_*$，并如 [1872](1872_exact_incidences_of_complex_perturbations_of_the_early_points_with_arbitrary_complex_lines.md#main) 预先使实际点两两分离。两段共用坐标，同行横距与同点斜率差都大于 $1/m$。将早段两侧大小的立方根的较大值记为 $M_0=m^{1+o(1)}$，令
$$
             \Delta=\min(1,|E|/M_0^4)=m^{-o(1)}.
$$
取任意满足
$$
        T\longrightarrow\infty,\qquad T\le M_0,\qquad
                        \log(1/\Delta)=o(\log T)                   \tag{1}
$$
的尺度。特别地，$\log T=\sqrt{\log M_0\cdot (1+\log(1/\Delta))}$ 满足 (1)，且 $T=m^{o(1)}$。

**定理。** 可在早段内选一块 $H$，两侧各 $T^{3+o(1)}$ 个顶点，旗数 $T^{4+o(1)}$，有以下性质。固定 $\sigma>0,\ 0<\epsilon<1/2$。任取 $T^{4-o(1)}$ 面块内旗，仅对这批标号与旗要求有一份精确单射实画法。若每行相对于真实横序的排列能分成至多 $T^{1/2-\epsilon}$ 个任意交错的单调子序列，则这份画法不能在次数至多 $m^{1-\sigma}$ 的数域上定义。按行任意反转或循环移位均允许。也可改为每行至多 $T^{1-\epsilon}$ 个连续单调段。

特别地，若 $T=m^{o(1)}$，即使只要求相同的逐行顺序，任何这样的精确实画法若存在，都要求超过块大小任意固定幂的域次数。结论允许在每一行上删去许多位置，允许坐标完全重选，块外没有给定任何实现要求。行内相对次序是唯一用于比较这两份图的数据。

<a id="propagate"></a>

## 2　小块上的高精度拟合为何能传回母图

由 [1653 定理 1](1653_a_generating_set_of_size_polynomial_in_the_reciprocal_incidence_density.md#main) 取早段诱导子图 $G$ 和以 $T$ 为最底尺度的嵌套链，$g=1$。规模条件由 (1) 满足。取最底块为 $H$。两侧至多 $C T^3$，最小度至少 $c\Delta T$，故由遗传关联界，两侧至少 $c'\Delta^3 T^3$，旗数至少 $c''\Delta^4 T^4$。$G$ 在母图中仍有 $m^{3+o(1)}$ 个点。从 $H$ 任一侧任意至少 $T^{2.7}$ 个标号，用两邻居生成至多 $O(1+\log\log(4m))$ 轮即得全部 $G$。

以下先证明更基本的排除结论。令 $\ell_m=1+\log\log(4m)$。在 $H$ 的一侧任选至少 $T^{2.7}$ 个标号，不能同时满足以下两项。

* 在次数至多 $m^{1-\sigma}$ 的一个数域内，有这些标号的射影列，绝对对数射影高度均为 $m^{o(1)}$。
* 经过任意共同复射影变换后，它们与对应的实际标号的正弦距离均至多 $m^{C\ell_m}\tau$，其中 $C$ 为任意固定常数。线用对偶变换。

**证明。** 在给定域中逐轮作叉积，同时在变换后的坐标中与真值比较。由射影等变性，两处的运算相容。实际列在有界仿射图内。生成直线时，两已知点的横距大于 $1/m$，生成点时，两已知割线的斜率差大于 $1/m$。由早段残差 $O(\tau)$，每次归一叉积误差至多 $m^{O(1)}$ 乘输入误差加 $m^{O(1)}\tau$。因此叉积一直非零，最终仿射误差至多
$$
                          m^{O(\ell_m)}\tau<h/m^3 .
$$
在原数域坐标中，最大高度加一每轮至多放大固定倍，故全部新列高度仍为 $m^{o(1)}$。这里完全不计外部比较变换的高度，也没有假定生成的新列精确满足其余关联。

由 [1872 第 1 节](1872_exact_incidences_of_complex_perturbations_of_the_early_points_with_arbitrary_complex_lines.md#main)，这些 $m^{3+o(1)}$ 个变换后的点里有一个四点标架及三个点，使在该标架下、各列按最大模分量归一的行列式模在 $(0,\exp(-m^{1-o(1)})]$ 中。因标架归一消掉外部变换，在原数域中对同七个标号作有界次有理运算便可算出同一模的非零数及倒数。高度均为 $m^{o(1)}$，给定嵌入下模至少 $\exp(-m^{1-\sigma+o(1)})$，矛盾。$\square$

<a id="local"></a>

## 3　从排序一致到禁止的拟合

若有定理中所述的小次数实画法，对给出的 $T^{4-o(1)}$ 面旗应用 [1873](1873_absolute_heights_for_balanced_complex_incidence_graphs_without_secant_orders.md#main)，取尺度 $T$ 的临界图 $G_T$。其精确实画法在四点标架下仍可在原域中定义，且最大高度为 $T^{o(1)}$。两种次序条件限制到子序列后都保留。两侧均有 $T^{3+o(1)}$ 个标号。

以 $T$ 为图尺度、$B_{\rm act}=m^{O(1)}$ 为实际份参数。后者允许高于 $T$ 的任意固定幂，$\tau/h\le\exp(-m^{1-o(1)})$ 仍满足 [1858](1858_propagating_agreement_back_from_a_sequence_of_smaller_posterior_graphs.md#main) 的精度要求。精确份的参数可以任意放大。应用 [1863 第 2 节](1863_separate_lists_on_each_early_line_for_actual_and_low_degree_real_drawings.md#actual) 的分别取参论证，仅将其最后的排除依据换成第 2 节。具体地，若在好检查点上两份平衡极限射影相容，按该篇以实际份为基准作校正，另一份的残差始终为零。逐步传回 $G_T$ 后，一个共同变换使精确份与实际份的逐标号误差至多
$$
                 m^{O(1+\log\log(4T))}\tau\le m^{O(\ell_m)}\tau .
$$
这就在 $H$ 内给出了第 2 节禁止的拟合。因此联合熵结论在该图上成立，包括在任意 $T^{4-o(1)}$ 面旗上重选保留集的版本。用 [1881 第 2 节](1881_comparing_real_drawings_using_only_relative_orders_on_individual_lines.md#orders) 即矛盾。$\square$

**另一种检验。** 第 3 节同样适用 [1880](1880_predicting_abscissas_from_several_drawings_requires_large_products_of_degrees.md#main)。例如在块内某 $T^{4-o(1)}$ 面旗上，任取一份在次数至多 $m^{1-\sigma}$ 的数域中定义的精确单射实画法。若每行可用一个次数至多 $T^{1-\epsilon}$ 的有理函数从该画法行参数预测实际横坐标，逐项误差至多 $m^{-C_0}$，其中 $C_0$ 充分大且固定，也不可能。只要每份预测分母在所计处非零即可。此项只需对预测的子表有精确画法。

**当前缺口。** 这里给出主幂假设所迫使的局部障碍。要用它改变主幂，一种充分条件是在这样的有序小块上证明存在至多块大小固定幂次数的保序精确实画法。目前只知道小块本身有极高精度的近似实画法。从近似存在到保序精确存在这一步仍待证明。

---

<a id="english"></a>

# At exponent $3/2$ the orders in one subpower block already require superpolynomial realization degree

## 1. Asking for real coordinates only within a small block

Suppose the planar weak-net exponent is $\limsup\log f_2(R)/\log R=3/2$. Use the early and late stages and $m,\tau,h,H_*$ of [Note 1854, Section 1](1854_at_the_limiting_power_all_low_degree_drawings_are_independent_of_the_actual_flags.md#english), with the actual points separated as in [Note 1872](1872_exact_incidences_of_complex_perturbations_of_the_early_points_with_arbitrary_complex_lines.md#english). The stages share coordinates. Abscissas on a line and slopes in a pencil are separated by more than $1/m$. Write $M_0=m^{1+o(1)}$ for the larger cube root of the two early side sizes and put
$$
                    \Delta=\min(1,|E|/M_0^4)=m^{-o(1)} .
$$
Take any scale satisfying
$$
       T\longrightarrow\infty,\qquad T\le M_0,\qquad
                     \log(1/\Delta)=o(\log T).                     \tag{1}
$$
For example $\log T=\sqrt{\log M_0\cdot(1+\log(1/\Delta))}$ gives (1) with $T=m^{o(1)}$.

**Theorem.** One can select an early block $H$ with $T^{3+o(1)}$ vertices per side and $T^{4+o(1)}$ flags with the following property. Fix $\sigma>0,\ 0<\epsilon<1/2$. Take any $T^{4-o(1)}$ flags in the block. Require an exact injective real drawing only on the selected labels and flags. If on each line its permutation relative to the actual horizontal order splits into at most $T^{1/2-\epsilon}$ arbitrarily interleaved monotone subsequences, the drawing cannot be defined over a number field of degree at most $m^{1-\sigma}$. Reversals and cyclic shifts are allowed on each line. One may instead require at most $T^{1-\epsilon}$ consecutive monotone runs on each line.

In particular with $T=m^{o(1)}$, requiring only the same order along each line already forces any such exact real drawing, if one exists, to have field degree above every fixed power of block size. Many positions may be deleted on each line, the coordinates may be freely reselected and there is no realization requirement outside the block. Relative order is the only comparison between drawings.

## 2. Propagating a high-precision fit from the block to the parent

By [Note 1653, Theorem 1](1653_a_generating_set_of_size_polynomial_in_the_reciprocal_incidence_density.md#english) choose an induced early graph $G$ and its nested chain with bottom scale $T$, taking $g=1$. Condition (1) ensures the size hypotheses. Take the bottom block as $H$. The two sides have at most $C T^3$ labels each and minimum degree at least $c\Delta T$. Thus the hereditary incidence bound gives at least $c'\Delta^3T^3$ labels per side and $c''\Delta^4T^4$ flags. The graph $G$ still has $m^{3+o(1)}$ points. From any $T^{2.7}$ or more labels on one side of $H$, two-neighbor generation in $O(1+\log\log(4m))$ rounds gives all of $G$.

We first prove a more basic exclusion. Put $\ell_m=1+\log\log(4m)$. For any $T^{2.7}$ or more labels on one side of $H$ the following two conditions cannot hold simultaneously.

* There are projective columns for these labels over a common number field of degree at most $m^{1-\sigma}$, all of absolute logarithmic projective height $m^{o(1)}$.
* After an arbitrary common complex projectivity, their sine distances to the corresponding actual labels are all at most $m^{C\ell_m}\tau$, for any fixed $C$. Use the dual transformation for lines.

**Proof.** Form cross products in the given field round by round while comparing in the transformed coordinates to the actual labels. Projective equivariance makes the two operations consistent. Actual columns lie in a bounded affine chart. When generating a line the known points have abscissas separated by more than $1/m$, and when generating a point the known secants have slopes separated by more than $1/m$. The early residuals are $O(\tau)$. Each normalized cross product therefore has error bounded by $m^{O(1)}$ times the input error plus $m^{O(1)}\tau$. Cross products stay nonzero and the final affine error is at most
$$
                        m^{O(\ell_m)}\tau<h/m^3.
$$
In the original number-field coordinates the maximum height plus one grows by a constant factor per round. All resulting heights are still $m^{o(1)}$. The external comparison transformation incurs no height cost. Generated columns need not satisfy the remaining incidences exactly.

By Note 1872, Section 1, these $m^{3+o(1)}$ transformed points contain a four-point frame and three points whose determinant has modulus in $(0,\exp(-m^{1-o(1)})]$ after frame normalization and division of each column by a largest-modulus entry. Frame normalization cancels the external transformation. Boundedly many rational operations on the same seven labels in the original field produce a nonzero reading of that modulus and its reciprocal. Both have height $m^{o(1)}$, giving modulus at least $\exp(-m^{1-\sigma+o(1)})$ in the given embedding, a contradiction. $\square$

## 3. From order agreement to the forbidden fit

Suppose there were such a low-degree real drawing. Apply [Note 1873](1873_absolute_heights_for_balanced_complex_incidence_graphs_without_secant_orders.md#english) to the selected $T^{4-o(1)}$ flags, obtaining a critical graph $G_T$ at scale $T$. Its exact drawing normalized in a four-point frame is still defined over the original field, with maximum height $T^{o(1)}$. Both order conditions persist on subsequences. Each side has $T^{3+o(1)}$ labels.

Use graph scale $T$ and actual drawing parameter $B_{\rm act}=m^{O(1)}$. It may exceed every fixed power of $T$, since $\tau/h\le\exp(-m^{1-o(1)})$ still gives the precision required in [Note 1858](1858_propagating_agreement_back_from_a_sequence_of_smaller_posterior_graphs.md#english). Enlarge the exact drawing's parameter freely. Use the separate-parameter argument of [Note 1863, Section 2](1863_separate_lists_on_each_early_line_for_actual_and_low_degree_real_drawings.md#english), replacing its final exclusion by Section 2 above. Specifically, if the two balanced limits match at a good checkpoint, use the actual drawing as reference for correction as there. The other drawing has zero residual throughout. After propagating back to $G_T$, one transformation gives labelwise errors at most
$$
                m^{O(1+\log\log(4T))}\tau\le m^{O(\ell_m)}\tau .
$$
This is the forbidden fit in $H$. Hence the joint entropy conclusion applies, including reselection on arbitrary sets of $T^{4-o(1)}$ flags. [Note 1881, Section 2](1881_comparing_real_drawings_using_only_relative_orders_on_individual_lines.md#english) gives a contradiction. $\square$

**Another test.** Section 3 also allows [Note 1880](1880_predicting_abscissas_from_several_drawings_requires_large_products_of_degrees.md#english). For instance take any exact injective real drawing of a subtable of $T^{4-o(1)}$ flags of the block over a number field of degree at most $m^{1-\sigma}$. Prediction of actual abscissas from its line parameters by rational functions of degree at most $T^{1-\epsilon}$ per line with individual errors at most $m^{-C_0}$ is impossible for a sufficiently large fixed $C_0$. Only nonzero denominators at the positions used are required. Only the predicted subtable needs a drawing.

**Remaining gap.** This is a local obstruction forced by the exponent hypothesis. One sufficient way to change the exponent would be to prove existence of order-preserving exact real drawings of at most polynomial degree in the size of such small blocks. At present one has highly accurate approximate real drawings. Existence of order-preserving exact ones still needs proof.
