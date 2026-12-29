# 1892　主幂若达 $3/2$，早段微移点与任意复直线的精确关联必有幂次损失

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [新计数](1891_subpower_complex_drawing_counts_field_degrees_and_approximate_covers_at_all_critical_densities.md#main) · [高度](1873_absolute_heights_for_balanced_complex_incidence_graphs_without_secant_orders.md#main) · [不平衡图](1878_common_heights_field_degrees_and_drawing_counts_for_unbalanced_complex_incidence_graphs.md#main) · [七点](1872_exact_incidences_of_complex_perturbations_of_the_early_points_with_arbitrary_complex_lines.md#main) · [早段](1854_at_the_limiting_power_all_low_degree_drawings_are_independent_of_the_actual_flags.md#main) · [小块次序](1882_superpolynomial_realization_degree_from_orders_in_one_subpower_block.md#main) · [有限核验](../experiments/handbook_20261223/transverse_line_matrices_and_real_frames.py) · [English proof](#english)

<a id="main"></a>

## 1　先把高度和次数放在一起

给定两侧 $N,J$ 个标号，记
$$
      I=(NJ)^{2/3},\quad a=\min(I/N,I/J),\quad M=\max(I/N,I/J).
$$
若两侧分别单射的复射影点线画法有至少 $\Delta I$ 面指定旗，且
$$
      a\to\infty,\quad a\ge(\log(4M))^{1000},\qquad
                         0<\Delta\le1,\quad \Delta=a^{-o(1)},
$$
则可仅按图选一张诱导子图，两侧及旗数至少是 $(\Delta/C)^C$ 倍的 $N,J,I$。对这张子图本身的全部单射精确复画法，在任意四点标架下同时有
$$
    \boxed{\quad \#\{\text{射影类}\},\ [K:\mathbb Q]\le a^{o(1)},
                     \qquad \max_z h_0(z)\le M^{o(1)} .\quad}       \tag{1}
$$
其中 $K$ 是每一份归一化画法所有标号的共同坐标域，$h_0$ 是绝对对数射影高度。[1878](1878_common_heights_field_degrees_and_drawing_counts_for_unbalanced_complex_incidence_graphs.md#main) 的生成链和高度证明不变。在它的平衡临界子图 $G$ 上以 [1891](1891_subpower_complex_drawing_counts_field_degrees_and_approximate_covers_at_all_critical_densities.md#main) 取代原计数，得 $a^{o(1)}$。每个生成标号由两个已知邻居唯一确定，故限制仍在射影类上单射，坐标不扩域。若本来就是尺度 $m$ 的平衡临界图，由 [1873](1873_absolute_heights_for_balanced_complex_incidence_graphs_without_secant_orders.md#main) 和 1891 直接对全图用 (1)，以 $m$ 同时代替 $a,M$。

<a id="power"></a>

## 2　对所有复直线的幂次损失

假设平面弱网满足
$$
                       \limsup_{R\to\infty}
                       \frac{\log f_2(R)}{\log R}=\frac32 .
$$
按 [1854 第 1 节](1854_at_the_limiting_power_all_low_degree_drawings_are_independent_of_the_actual_flags.md#main)、[1872 第 1 节](1872_exact_incidences_of_complex_perturbations_of_the_early_points_with_arbitrary_complex_lines.md#main) 取一列真实早段和后段，预先使点两两相距大于 $m^{-2}$。点有 $m^{3+o(1)}$ 个。记早段最大宽度 $\tau$，后段最小、最大宽度 $h,H_*$，则 $\tau/h,H_*\le\exp(-m^{1-o(1)})$。

**定理。** 固定 $\epsilon>0$。任取 $N\ge m^{2+\epsilon}$ 个这样的点，各自在复仿射平面中移动至多 $h/m^3$，任取 $J$ 条互异复射影直线。只要 $a\ge(\log(4M))^{1000}$，就存在固定 $\delta>0$ 使这列早段上最终一致地有
$$
                      \boxed{\quad \#\{\text{精确关联}\}
                              \le (NJ)^{2/3} a^{-\delta} .\quad}    \tag{2}
$$
特别地，$N,J=m^{3+o(1)}$ 时有至多 $m^{4-\delta'}$ 个精确关联，其中 $\delta'>0$。这里的直线可以与原行完全无关。旧的 [1872](1872_exact_incidences_of_complex_perturbations_of_the_early_points_with_arbitrary_complex_lines.md#main) 只在 $(NJ)^{2/3}$ 前给出了小于每个固定对数负幂的次幂因子。

**证明。** 若没有这样的固定 $\delta$，可取子列和输入使精确关联数至少为 $I a^{-o(1)}$。由 $\{N,J\}=\{aM^2,a^2M\}$ 有 $M\le N\le M^3$，故 $\log M\asymp\log m$ 且 $a\to\infty$。所选微移点仍不同。应用第 1 节，所得点集大小至少 $m^{2+\epsilon/2}$。由 [1872 第 1 节](1872_exact_incidences_of_complex_perturbations_of_the_early_points_with_arbitrary_complex_lines.md#main)，在这个集合内有四点标架和另一个三元组，在该标架下各列除以最大模分量后，三点的行列式 $z$ 满足
$$
                            0<|z|\le\exp(-m^{1-o(1)}).
$$
这里标架将原位置的选择与代数坐标联系起来，一共只需同一批标号上的固定次域运算。由 (1)，$z\in K$，且 $h_0([1:z])\le M^{o(1)}$。对倒数使用同一绝对高度，指定无穷处的权至少为 $1/[K:\mathbb Q]$，故
$$
                  \log(1/|z|)\le [K:\mathbb Q] h_0([1:z])
                                    \le a^{o(1)}M^{o(1)}
                                    =m^{o(1)} ,
$$
矛盾。$\square$

同一论证适用于满足 [1878 第 2 节](1878_common_heights_field_degrees_and_drawing_counts_for_unbalanced_complex_incidence_graphs.md#seven) 的一般遗传七点条件，原点不必为实点。若只讨论原早段的指定旗，即使允许合并点标号或行标号，也不能以该精度使 $m^{4-o(1)}$ 面旗精确关联。这由 [1854 定理 1](1854_at_the_limiting_power_all_low_degree_drawings_are_independent_of_the_actual_flags.md#main) 的类大小分档、匹配和抽代表得到一个单射临界子图，所要求的域次数至少 $m^{1-o(1)}$，与 1891 矛盾。

<a id="orders"></a>

## 3　一个小块内的顺序也不能保留

取 [1882 第 1 节](1882_superpolynomial_realization_degree_from_orders_in_one_subpower_block.md#main) 允许的任意底尺度 $T\to\infty$，可以是 $m^{o(1)}$。在该篇选出的块 $H$ 内，固定任意 $0<\eta<1/2$。**任取 $T^{4-o(1)}$ 面旗，都不存在以下画法。** 它在所选标号上为单射精确实画法，且在每条线上相对真实横序至多用 $T^{1/2-\eta}$ 个任意交错的单调子序列。也可把后一个条件换成至多 $T^{1-\eta}$ 个连续单调段。特别排除了原序、反序及逐行循环移位。

确实，若有这样的实画法，在所选旗内用 [1873](1873_absolute_heights_for_balanced_complex_incidence_graphs_without_secant_orders.md#main) 取尺度 $T$ 的临界子图。限制仍保留所称顺序性质。按 1891 在它的四点标架内，坐标域次数至多 $T^{o(1)}\le m^{o(1)}$。这是实标架，若需仿射图，取有理的一般仿射片。各行射影次序最多反转和循环移位，将交错子序列或段数至多加倍，仍可用 $\eta/2$。这与 1882 对所保留的 $T^{4-o(1)}$ 面旗的排除结论相矛盾。

**第二问仍待处理的部分。** (2) 针对精确关联。在真实图上，$m^{4+o(1)}$ 面旗只有宽度至多 $\tau$ 的误差保证。若能在这种表上将 $m^{4-o(1)}$ 面旗同时精确化且移动不超过 $h/m^3$，或仅在上述小块中找到所需的保序实画法，就可排除主幂 $3/2$。本篇没有证明这两条实现原则，也没有构造满足所有弱网条件的反例。

---

<a id="english"></a>
# At weak-net exponent $3/2$, small moves of the early points force a power saving for exact incidences with arbitrary complex lines

## 1. Height and degree together

For $N,J$ labels on the two sides put
$$
      I=(NJ)^{2/3},\quad a=\min(I/N,I/J),\quad M=\max(I/N,I/J).
$$
Suppose an injective complex projective drawing on both sides has at least $\Delta I$ prescribed flags, with
$$
      a\to\infty,\quad a\ge(\log(4M))^{1000},\qquad
                         0<\Delta\le1,\quad \Delta=a^{-o(1)}.
$$
One can use the graph alone to select an induced subgraph retaining at least $(\Delta/C)^C$ times $N,J,I$ in the two sizes and flag count. For all its own exact injective complex drawings, in any four-point frame,
$$
    \boxed{\quad \#\{\text{projective classes}\},\ [K:\mathbb Q]\le a^{o(1)},
                     \qquad \max_z h_0(z)\le M^{o(1)} .\quad}       \tag{1}
$$
Here $K$ is the common coordinate field of all labels in each normalized drawing and $h_0$ denotes absolute logarithmic projective height. Keep the generation chain and height proof of [Note 1878](1878_common_heights_field_degrees_and_drawing_counts_for_unbalanced_complex_incidence_graphs.md#english). On its balanced critical subgraph $G$ replace the count by [Note 1891](1891_subpower_complex_drawing_counts_field_degrees_and_approximate_covers_at_all_critical_densities.md#english), giving $a^{o(1)}$. Each generated label is uniquely determined by two known neighbors, so restriction is injective on projective classes and no field extension is needed. On a balanced critical graph of scale $m$ use [Note 1873](1873_absolute_heights_for_balanced_complex_incidence_graphs_without_secant_orders.md#english) and Note 1891 directly on the whole graph, replacing both $a,M$ in (1) by $m$.

## 2. A power saving for arbitrary complex lines

Suppose the planar weak-net function satisfies
$$
                       \limsup_{R\to\infty}
                       \frac{\log f_2(R)}{\log R}=\frac32 .
$$
Take the actual early and late tables in [Note 1854, Section 1](1854_at_the_limiting_power_all_low_degree_drawings_are_independent_of_the_actual_flags.md#english) and [Note 1872, Section 1](1872_exact_incidences_of_complex_perturbations_of_the_early_points_with_arbitrary_complex_lines.md#english), first separating all points by more than $m^{-2}$. There are $m^{3+o(1)}$ points. Write $\tau$ for the largest early width and $h,H_*$ for the smallest and largest late widths, so $\tau/h,H_*\le\exp(-m^{1-o(1)})$.

**Theorem.** Fix $\epsilon>0$. Take any $N\ge m^{2+\epsilon}$ of these points, move each by at most $h/m^3$ in the complex affine plane, and take any $J$ distinct complex projective lines. For $a\ge(\log(4M))^{1000}$ there is a fixed $\delta>0$ such that eventually, uniformly along this sequence of early tables,
$$
                      \boxed{\quad \#\{\text{exact incidences}\}
                              \le (NJ)^{2/3} a^{-\delta} .\quad}    \tag{2}
$$
In particular for $N,J=m^{3+o(1)}$ there are at most $m^{4-\delta'}$ exact incidences with some $\delta'>0$. The lines may be completely unrelated to the original rows. The previous [Note 1872](1872_exact_incidences_of_complex_perturbations_of_the_early_points_with_arbitrary_complex_lines.md#english) supplied a subpower factor smaller than every fixed inverse logarithmic power in front of $(NJ)^{2/3}$.

**Proof.** If no fixed $\delta$ works, choose a subsequence and inputs with at least $I a^{-o(1)}$ exact incidences. Since $\{N,J\}=\{aM^2,a^2M\}$, we have $M\le N\le M^3$, hence $\log M\asymp\log m$ and $a\to\infty$. The moved points are still distinct. Apply Section 1. At least $m^{2+\epsilon/2}$ points remain. By [Note 1872, Section 1](1872_exact_incidences_of_complex_perturbations_of_the_early_points_with_arbitrary_complex_lines.md#english) these points contain a four-point frame and a triple with the following property. In that frame, after each column is divided by a component of largest modulus, the triple determinant $z$ satisfies
$$
                            0<|z|\le\exp(-m^{1-o(1)}).
$$
The frame links the choice in the original positions to the algebraic coordinates using a bounded number of field operations on the same labels. By (1), $z\in K$ and $h_0([1:z])\le M^{o(1)}$. The reciprocal has the same absolute height. The designated infinite place has weight at least $1/[K:\mathbb Q]$, so
$$
                  \log(1/|z|)\le [K:\mathbb Q] h_0([1:z])
                                    \le a^{o(1)}M^{o(1)}
                                    =m^{o(1)} ,
$$
a contradiction. $\square$

The argument also works under the general hereditary seven-point hypothesis of [Note 1878, Section 2](1878_common_heights_field_degrees_and_drawing_counts_for_unbalanced_complex_incidence_graphs.md#english), with no reality assumption on the original positions. On the prescribed early flags alone, even allowing point or row labels to merge cannot make $m^{4-o(1)}$ flags exact at this precision. The size classes, matchings and representative selection in [Note 1854, Theorem 1](1854_at_the_limiting_power_all_low_degree_drawings_are_independent_of_the_actual_flags.md#english) give an injective critical subgraph requiring field degree at least $m^{1-o(1)}$, contrary to Note 1891.

## 3. Orders in a single small block

Take any bottom scale $T\to\infty$ allowed by [Note 1882, Section 1](1882_superpolynomial_realization_degree_from_orders_in_one_subpower_block.md#english), possibly $T=m^{o(1)}$. In the block $H$ chosen there, fix $0<\eta<1/2$. **No choice of $T^{4-o(1)}$ flags admits the following drawing.** It is an exact injective real drawing on the selected labels and its order on each line relative to the actual abscissae uses at most $T^{1/2-\eta}$ arbitrarily interleaved monotone subsequences. Alternatively one can require at most $T^{1-\eta}$ consecutive monotone runs. In particular the same order, reversal and cyclic shifts chosen separately on each line are excluded.

Indeed, from such a drawing take a critical subgraph at scale $T$ on the selected flags by [Note 1873](1873_absolute_heights_for_balanced_complex_incidence_graphs_without_secant_orders.md#english). Restriction preserves the order condition. By Note 1891 the coordinate field in a four-point frame has degree at most $T^{o(1)}\le m^{o(1)}$. This frame is real and a generic rational affine chart can be used. Projective reparametrization at most reverses and cyclically shifts the order on each line, at most doubling the number of subsequences or runs, so $\eta/2$ still works. This contradicts Note 1882 on the retained $T^{4-o(1)}$ flags.

**Remaining issue for Question 2.** Bound (2) concerns exact incidences. In the actual graph the $m^{4+o(1)}$ flags are only guaranteed errors at most $\tau$. Making $m^{4-o(1)}$ of them simultaneously exact within displacement $h/m^3$, or even producing the stated order-preserving realization in the small block, would exclude exponent $3/2$. Neither realization principle nor a counterexample satisfying all weak-net conditions is proved here.
