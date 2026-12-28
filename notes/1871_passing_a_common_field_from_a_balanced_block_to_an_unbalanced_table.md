# 1871　从平衡块把同一数域带回整张不平衡表，及任意重选实直线的关联损失

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [不平衡表](1657_generating_an_unbalanced_incidence_table_from_one_balanced_block.md#main) · [高度](1853_subpower_absolute_heights_for_all_complex_drawings_of_a_large_incidence_subgraph.md#main) · [新计数](1870_subpower_counts_of_complex_drawings_throughout_the_previous_polynomial_range.md#main) · [七点条件](1763_a_one_third_logarithmic_deficit_for_hereditary_seven_point_obstructions.md#main) · [复数情形](1872_exact_incidences_of_complex_perturbations_of_the_early_points_with_arbitrary_complex_lines.md#main) · [有限核验](../experiments/handbook_20261223/paired_fourth_moments_and_exact_drawings.py) · [English proof](#english)

<a id="main"></a>

## 1　选择子图后同时控制域和高度

设简单图有 [1652](1652_simultaneous_secant_partitions_with_additive_cost_on_common_refinements.md#main) 的双向割线区间表示，两侧大小 $N,J$，令
$$
 I=(NJ)^{2/3},\quad a=\min(I/N,I/J),\quad M=\max(I/N,I/J),
 \qquad L_a=\log a,\qquad
        R(a)=\frac{L_a\log\log L_a}{\log L_a}.
$$
设 $a\to\infty,\ a\ge(\log(4M))^{1000}$，旗数至少 $\Delta I$，$0<\Delta\le1$。

**定理 1。** 若 $\log(1/\Delta)\le cR(a)$，$c$ 为足够小的绝对正常数，则能只依赖图与表示选一子图，仍有至少 $(\Delta/C)^C N,(\Delta/C)^C J$ 个两侧标号和 $(\Delta/C)^C I$ 面旗。对该子图的**每份**精确单射复画法，在任意四点标架中归一后，
$$
     [K:\mathbb Q]\le a^{o(1)},\qquad
                 \max_{\text{标号 }z} h_0(z)\le M^{o(1)}.           \tag{1}
$$
$K$ 为共同坐标域，$h_0$ 为绝对对数射影高度。画法不必与割线表示有关。另可把子图取成其顶点诱导的图。

**证明。** 必要时交换两侧。用 [1657 定理 1](1657_generating_an_unbalanced_incidence_table_from_one_balanced_block.md#main)，$g=1$，取底层 $H$，两侧各至多 $C a^3$ 个标号，至少 $(\Delta/C)^C a^4$ 面旗。该篇的规模条件因 $\Delta=a^{-o(1)}$ 满足。从其点侧任意至少 $a^{2.8}$ 个标号出发，至多
$$
               C(1+\log\log(4a)+\log M/\log a)
$$
轮连线、求交就能得到定理要求的三项规模。每次加入有两个已知邻居的标号。

在 $H$ 上用 [1653 第 2 节](1653_a_generating_set_of_size_polynomial_in_the_reciprocal_incidence_density.md#main) 的截度及矩形极大化。先取 $t$ 为 $a$ 的固定常数倍使两侧各不超过 $t^3$。得到两侧至少 $(\Delta/C)^C a^3$、旗数至少 $(\Delta/C)^C a^4$ 的临界图 $G$，最大度至多 $(C/\Delta)^C a$。在 [1870](1870_subpower_counts_of_complex_drawings_throughout_the_previous_polynomial_range.md#main) 中可用参数 $a$ 与
$$
                   F=C'(1+\log(1/\Delta)+\log(2+\log a)).
$$
这里 $C'$ 绝对，因遗传割线关联界只有绝对常数。取 $c$ 充分小，使之进入 1870 的次幂范围。由该篇和 [1853](1853_subpower_absolute_heights_for_all_complex_drawings_of_a_large_incidence_subgraph.md#main)，在 $G$ 的四点标架中，$G$ 的全部标号在同一个次数 $a^{o(1)}$ 的域内，且高度至多 $a^{o(1)}$。标架可在每份画法中单独选。两条不同的行各取两个异于交点的邻点即可。

从 $G$ 的点侧按 1657 生成，初始标号数大于 $a^{2.8}$。取所得顶点的诱导图，其中可把 $G$ 的其余顶点一并保留。在任一份单射画法中，每次由同域内两列的叉积确定新列，域不变，最大高度加一至多扩大固定倍。总放大因子
$$
             \exp O(1+\log\log(4a)+\log M/\log a)=M^{o(1)} .
$$
取对偶或换到另一四点标架只需固定次有理运算。子图选择和生成都先于画法，故 (1) 同时成立。$\square$

<a id="deficit"></a>

## 2　允许任意重选所有直线

取 [1763](1763_a_one_third_logarithmic_deficit_for_hereditary_seven_point_obstructions.md#main) 的遗传七点条件。具体地，$m^{3+o(1)}$ 个平面标号，给定半径 $\rho$。任意固定 $\epsilon>0$ 下，任取至少 $m^{2+\epsilon}$ 个标号在各自半径内独立扰动，仍能选一四点标架 $F$ 和三点 $p,q,r$，使
$$
                     0<D_F(p,q,r)\le\exp(-m^{1-o(1)}).              \tag{2}
$$
$D_F$ 是把标架送到三坐标点与全一列，再把三点各按最大模分量归一得到的行列式的模。两组允许重用标号。只用于实时，假设也只须覆盖实扰动。

**定理 2。** 任取其中 $N\ge m^{2+\epsilon}$ 个标号，扰动成互异实点，任取 $J$ 条互异实直线。在第 1 节的规模范围内，**全部精确关联**满足
$$
                       \boxed{\quad \#E<I\exp(-cR(a)).\quad}        \tag{3}
$$
更一般地，对任意允许的互异复点扰动和互异复直线，若七点条件适用于这些扰动，且所计图有双向实割线区间表示，同一结论成立。

**证明。** 实点线图通过一般换图自动具备两向割线表示。若达到 (3) 右边，取 $\Delta=\exp(-cR(a))$ 应用定理 1。由 $M\le N\le M^3$ 有 $\log M\asymp\log m$，故子图含至少 $m^{2+\epsilon/2}$ 个原侧点标号。应用 (2)。按 [1333 第 3 节](1333_a_hereditary_height_obstruction_and_exact_incidence_saving_near_the_early_points.md#height)，非零的该行列式用 (1) 中七个点的常数次有理运算即可给出，绝对对数高度至多 $M^{o(1)}$。在给定嵌入下其模至少 $\exp(-[K:\mathbb Q]M^{o(1)})=\exp(-m^{o(1)})$，矛盾。$\square$

在 $N,J=m^{3+o(1)}$ 时，(3) 的损失因子比任何固定的对数幂都大。它改进 [1763](1763_a_one_third_logarithmic_deficit_for_hereditary_seven_point_obstructions.md#main) 的**精确**一项。该篇的近似一项不能如此替换，因为生成后的精确关联是定理 1 的输入。

---

<a id="english"></a>

# Passing a common field from a balanced block to an unbalanced table

## 1. One subgraph for all drawings

Let a simple bipartite graph with side sizes $N,J$ admit secant interval representations in both orientations as in [1652](1652_simultaneous_secant_partitions_with_additive_cost_on_common_refinements.md#english). Set
$$
 I=(NJ)^{2/3},\quad a=\min(I/N,I/J),\quad M=\max(I/N,I/J),
 \qquad L_a=\log a,\qquad
        R(a)=\frac{L_a\log\log L_a}{\log L_a}.
$$
Assume $a\to\infty,\ a\ge(\log(4M))^{1000}$ and at least $\Delta I$ edges, $0<\Delta\le1$.

**Theorem 1.** If $\log(1/\Delta)\le cR(a)$ for a sufficiently small absolute $c>0$, we can select a subgraph using only the graph and the representations with side sizes and edge count at least $(\Delta/C)^C N,(\Delta/C)^C J$ and $(\Delta/C)^C I$, respectively. Every exact injective complex drawing of this subgraph, normalized in any four-point frame, satisfies
$$
     [K:\mathbb Q]\le a^{o(1)},\qquad
                 \max_{\text{labels }z} h_0(z)\le M^{o(1)}.        \tag{1}
$$
Here $K$ is the joint coordinate field and $h_0$ denotes absolute logarithmic projective height. The drawing need have no relation to the secant representations. We can take an induced subgraph.

**Proof.** Interchange sides if necessary. Use [1657, Theorem 1](1657_generating_an_unbalanced_incidence_table_from_one_balanced_block.md#english) with $g=1$. Its size conditions hold since $\Delta=a^{-o(1)}$. The bottom block $H$ has at most $C a^3$ labels per side and at least $(\Delta/C)^C a^4$ flags. Any set of at least $a^{2.8}$ points there generates the three required sizes in at most
$$
               C(1+\log\log(4a)+\log M/\log a)
$$
rounds of joins and intersections. Each round adds vertices with two known neighbors.

Inside $H$ use the degree cutoff and rectangle maximization of [1653, Section 2](1653_a_generating_set_of_size_polynomial_in_the_reciprocal_incidence_density.md#english), first taking a fixed multiple $t$ of $a$ to bound the two sizes by $t^3$. The critical graph $G$ obtained has at least $(\Delta/C)^C a^3$ vertices on each side, at least $(\Delta/C)^C a^4$ edges and maximum degree at most $(C/\Delta)^C a$. In [1870](1870_subpower_counts_of_complex_drawings_throughout_the_previous_polynomial_range.md#english) use parameter $a$ and
$$
                   F=C'(1+\log(1/\Delta)+\log(2+\log a)).
$$
The hereditary secant incidence bound has an absolute constant, so $C'$ is absolute. Take $c$ sufficiently small for the subpower range of 1870. By that note and [1853](1853_subpower_absolute_heights_for_all_complex_drawings_of_a_large_incidence_subgraph.md#english), in a four-point frame of $G$ all labels of $G$ lie in a common field of degree $a^{o(1)}$ at heights at most $a^{o(1)}$. Such a frame can be chosen separately in each drawing by taking two neighbors away from the intersection on each of two distinct lines.

Starting with the points of $G$, more than $a^{2.8}$ of them, generate as in 1657. Use the graph induced by the resulting vertices, retaining the remaining vertices of $G$ as well. In any injective drawing each step determines a new column by a cross product of two columns over the same field. The maximum height plus one increases by at most a constant factor per round. The total factor is
$$
             \exp O(1+\log\log(4a)+\log M/\log a)=M^{o(1)} .
$$
Passing to the dual or another four-point frame takes only a bounded number of rational operations. Selection and generation precede the choice of drawing, proving (1). $\square$

## 2. Allowing all lines to be chosen anew

Use the hereditary seven-point condition of [1763](1763_a_one_third_logarithmic_deficit_for_hereditary_seven_point_obstructions.md#english). More explicitly, take $m^{3+o(1)}$ planar labels with a radius $\rho$. For every fixed $\epsilon>0$, in every subset of at least $m^{2+\epsilon}$ labels after independent perturbations by at most $\rho$, there is a four-point frame $F$ and three points $p,q,r$ with
$$
                     0<D_F(p,q,r)\le\exp(-m^{1-o(1)}).              \tag{2}
$$
Send the frame to the coordinate points and the all-ones column. Then $D_F$ is the absolute determinant after normalizing each of the three columns by a largest entry in modulus. The groups can share labels. For real applications the hypothesis need cover only real perturbations.

**Theorem 2.** Choose any $N\ge m^{2+\epsilon}$ labels, perturb to distinct real points and take any $J$ distinct real lines. In the size range of Section 1 the number of **all exact incidences** satisfies
$$
                       \boxed{\quad \#E<I\exp(-cR(a)).\quad}        \tag{3}
$$
More generally take any allowed perturbations to distinct complex points and any distinct complex lines. If the seven-point condition covers these perturbations and the graph being counted admits real secant interval representations in both orientations, the same conclusion holds.

**Proof.** Real point-line graphs admit the two representations after a generic change of chart. If the right side of (3) is reached take $\Delta=\exp(-cR(a))$ in Theorem 1. Since $M\le N\le M^3$ we have $\log M\asymp\log m$. At least $m^{2+\epsilon/2}$ labels on the original point side remain. Apply (2). By [1333, Section 3](1333_a_hereditary_height_obstruction_and_exact_incidence_saving_near_the_early_points.md#english) the nonzero determinant can be computed from seven points in (1) by a bounded number of rational operations and has absolute logarithmic height at most $M^{o(1)}$. Its modulus in the given embedding is at least $\exp(-[K:\mathbb Q]M^{o(1)})=\exp(-m^{o(1)})$, a contradiction. $\square$

When $N,J=m^{3+o(1)}$, the saving in (3) exceeds every fixed power of a logarithm. This strengthens the **exact** case in [1763](1763_a_one_third_logarithmic_deficit_for_hereditary_seven_point_obstructions.md#english). The approximate case there still needs a different argument, since Theorem 1 relies on exact incidences throughout generation.
