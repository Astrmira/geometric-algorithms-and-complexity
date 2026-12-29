# 1872　靠近实际早段的复点与任意复直线，精确关联损失超过所有固定对数幂

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [全局分离](1728_all_near_incidences_at_inverse_square_resolution_and_global_separation.md#main) · [实段](1854_at_the_limiting_power_all_low_degree_drawings_are_independent_of_the_actual_flags.md#main) · [七点条件](1333_a_hereditary_height_obstruction_and_exact_incidence_saving_near_the_early_points.md#small) · [精确表](1871_passing_a_common_field_from_a_balanced_block_to_an_unbalanced_table.md#deficit) · [复比较](1550_complex_stability_and_a_uniform_comparison_radius_in_the_projective_plane.md#english) · [有限核验](../experiments/handbook_20261223/paired_fourth_moments_and_exact_drawings.py) · [English proof](#english)

<a id="main"></a>

假设 $\limsup\log f_2(R)/\log R=3/2$。取 [1854](1854_at_the_limiting_power_all_low_degree_drawings_are_independent_of_the_actual_flags.md#main) 的早、后两段，选择时按 [1728](1728_all_near_incidences_at_inverse_square_resolution_and_global_separation.md#main) 使实际点两两间距大于 $m^{-2}$。每点在各段有 $m^{1+o(1)}$ 次指定出现。记后段最小、最大高度为 $h,H_*$，则 $H_*\le\exp(-m^{1-o(1)})$。

**定理。** 固定任意 $\epsilon>0$。取任意 $N\ge m^{2+\epsilon}$ 个早段点，各自在复仿射平面中移动至多 $h/m^3$，然后任取 $J$ 条不同的复射影直线。令
$$
 I=(NJ)^{2/3},\quad a=\min(I/N,I/J),\quad M=\max(I/N,I/J),
 \qquad R(a)=\frac{\log a\,\log\log\log a}{\log\log a}.
$$
若 $a\ge(\log(4M))^{1000}$，则对某个绝对常数 $c>0$，全部精确关联数满足
$$
                     \boxed{\quad \#E<I\exp(-cR(a)).\quad}         \tag{1}
$$
直线和所计关联可以与原行完全无关。$N,J=m^{3+o(1)}$ 时，右侧与 $I$ 的比小于任意固定的 $(\log m)^{-A}$。

## 1　两种行列式

任取至少 $m^{2+\eta}$ 个点，$\eta>0$ 固定。扰动后它们含一个任三点行列式模都大于 $1/(3m^3)$ 的四点标架。也含三点，其行列式模在 $[h/(32m),H_*]$ 内。这里仿射列末分量取一。

这是 [1333 第 2 节](1333_a_hereditary_height_obstruction_and_exact_incidence_saving_near_the_early_points.md#small) 在新坐标中的论证。在早段只计这些点的旗，丢去不足 $m^{\eta/2}$ 项的行，剩余旗仍占 $1-o(1)$。选一处共点的两条余行，各取另两点。按 [1854](1854_at_the_limiting_power_all_low_degree_drawings_are_independent_of_the_actual_flags.md#main)，同行横距与共点割线斜率差都大于 $1/m$，实际行宽至多 $O(H_*)$。将这四点先放到过共点的对应割线上，每个三点子式模至少 $m^{-3}$。恢复偏差及扰动只改变 $O(H_*)$。在后段丢去每点最初 $t$ 次出现，$t$ 为其中最小度的一半下取整，历史保留。有一行还剩至少 $m^{\eta-o(1)}$ 项。由 [1818 式 (2)](1818_every_power_threshold_is_equivalent_to_a_sparse_table_of_concave_chains.md#main)，在其余点两端的弦的半宽 $h/16$ 内至多有 $m^{o(1)}$ 个余点。任选一个带外点，三点行列式的模至少 $h/(16m)$，至多 $H_*/50$，扰动只改变 $O(h/m^3)$。按四点标架归一时正逆范数均为 $m^{O(1)}$。故 [1871 式 (2)](1871_passing_a_common_field_from_a_balanced_block_to_an_unbalanced_table.md#deficit) 的七点条件成立，即使允许复扰动。

<a id="real"></a>

## 2　一张不平衡的复表如何取得实坐标

反设 (1) 失败，令 $\Delta=\exp(-cR(a))=a^{-o(1)}$。在复点线图中反复删掉度低于 $\Delta I/(4N)$ 的点和度低于 $\Delta I/(4J)$ 的线，余图至少有 $\Delta I/2$ 面旗。以下两侧比例 $x,y$ 始终按原始的 $N,J$ 计算。由 [Tóth 定理 1](https://arxiv.org/pdf/math/0305283#page=1)，其间旗数除以 $I$ 至多
$$
                         C\big((xy)^{2/3}+(x+y)/a\big).             \tag{2}
$$
取一般仿射图即可用于射影平面。因为 $M\le N\le M^3$，所以 $\log M\asymp\log m$。

**取权。** 可以在余图上取旗概率 $\lambda$，边缘 $\mu,\nu$ 满足
$$
     \max\mu_p\le a^{o(1)}/N,\qquad \max\nu_i\le a^{o(1)}/J,\qquad
     \mathbb E_\lambda fg\le
            \|f\|_{3/2,\mu}\|g\|_{3/2,\nu}+o(1)
                       \quad(0\le f,g\le1).                        \tag{3}
$$
核对 [1846](1846_uniform_flag_mass_exponents_and_a_sharp_limit_law.md#main) 中所需的尺度替换。按原两侧大小取均匀概率，被删项乘子取零。令 $L=\log a,\ F=1+\log(2/\Delta)+\log(2+L)$，用 $s=3/2+\sqrt{F/L}$，上限 $a^{1/8}$，以 $I$ 归一化目标，最大值至少 $\Delta/2$。乘子二进组上端为 $P,Q$ 时，按 (2) 每组的旗概率至多
$$
                  C\Delta^{-1}\big((PQ)^{1-2s/3}+a^{-3/4}\big).
$$
把乘子一以下合为首组。故超过 $a^{(F/L)^{1/4}}$ 的乘子只占 $o(1)$ 旗质量。1846 的单侧极值方程给未达上限的乘子 $u$ 以边缘质量 $q u^s/N$ 或 $q'u^s/J$，$q,q'=1-o(1)$。限制在上述截断以下，按该篇把 $uf$ 除以 $q^{-1/s}\|f\|_{s,\mu}+a^{-1/16}$，另一侧同做，极大性给出最后一式。丢掉的大乘子质量趋零，归一化保留律即得 (3)。

**平衡与比较。** 在原仿射图中用单位列 $u_p$ 表示扰动后的点。任一复条带 $|w^*u_p|\le m^{-10}$，$|w|=1$，至多有 $m^{2+\epsilon/2}$ 个点，否则第 1 节的标架不可能存在。故按 (3) 条带质量为 $o(1)$。最小化 $\mathbb E_\mu\log|Au_p|$，$\det A=1$，得到 $\mathbb E X=I_3/3$ 的点平衡，$X$ 表示平衡后正交投影。矩阵与逆的范数为 $m^{O(1)}$。确实在一个这样的条带外 $|Au_p|\ge m^{-10}\|A\|$，处处 $|Au_p|\ge\|A\|^{-2}$，可与恒等阵比较，再作无迹变分。

把原复画法及其共轭都施以**同一个** $A$，法向都用 $A^{-*}$，则两份新画法在两侧逐项距离均为 $o(1)$。事实上原点与共轭点距离为 $O(h/m^3)$。余图每线至少有两个邻点，原来相距大于 $m^{-2}$，由它们的外积定线只把误差放大 $m^{O(1)}$ 倍。再施共同变换仍有相同类型的界。这里没有要求不同复直线间有指定间距。

用 [1550 第 2 至 4 节](1550_complex_stability_and_a_uniform_comparison_radius_in_the_projective_plane.md#english) 的精确比较。说明这一步所需的假设。参考画法精确且点平衡，(3) 对有界测试给出极限尖锐不等式。由该篇式 (3) 的二阶变分，对投影分量取等得两侧条件均值式 (2)。于是可按其第 3 节修剪，保留两侧质量 $1-o(1)$。修剪只用 (3)、单点质量趋零及条件均值。其第 3 节的无穷小比较只用这些估计与精确正交性。若保留标号上经射影变换的距离下确界为正，则取距离在下确界两倍以内的变换。此距离趋零，两份误差恒零，该篇得到一次修正使距离为原来的 $o(1)$ 倍，矛盾。因此下确界为零。这里不需要 1550 第 5 节的全图传播。

保留点至少 $Na^{-o(1)}\ge m^{2+\epsilon/2}$ 个，且都取正质量。由第 1 节有一个四点标架。固定有限输入，取使保留距离趋零的变换列，各保留点逐一趋于目标。四点和目标均成标架，故由标架矩阵公式，变换在射影群中收敛，极限精确对齐保留点。回到原坐标，保留点及其逐项共轭射影等价。以同一组四个标号各自标准化后，标架中的坐标逐项等于自己的共轭。因此这些保留点在一个共同标架中都是实射影点。

<a id="grow"></a>

## 3　把比例恢复到密度的固定幂

在同一标架中，已实的点确定的线也实，已实的线相交同理。使用修剪前、剥低度后的图。若某侧已实比例为 $x\ge a^{-o(1)}$，对侧有至少两个已实邻居的比例为 $y$，则由最小度和 (2)
$$
                 \Delta x/4-1/a\le C((xy)^{2/3}+2/a),
            \qquad y\ge c_2\Delta^{3/2}\sqrt{x}.
$$
初值满足要求，此后可取已实两侧比例的较大值继续，始终能吸收线性项。迭代至两侧均不低于 $c_3\Delta^3$。例如从初值交替使用上式，$k$ 轮后初值仅剩 $2^{-k}$ 次幂。多走一轮可得已实标号之间至少 $c_4\Delta^4 I$ 面旗。

这些旗构成的图有双向实割线表示。对它应用 [1871 定理 1](1871_passing_a_common_field_from_a_balanced_block_to_an_unbalanced_table.md#main)，可保留原始两侧的其余标号为孤立点，因为表示是为图另选的。取 $c$ 足够小保证 $c_4\Delta^4$ 落入该定理范围。所得子图仍有 $N a^{-o(1)}\ge m^{2+\epsilon/2}$ 个原点标号。在原复画法上使用其域与高度界，同第 1 节的七点条件冲突。定理得证。$\square$

(1) 计精确关联。对原本就要求有宽度的早段，尚未证明能通过如此小的逐点移动，把所需数目的关联同时变为精确。

---

<a id="english"></a>

# Exact incidences of complex perturbations of the early points with arbitrary complex lines

Suppose $\limsup\log f_2(R)/\log R=3/2$. Take the stages of [1854](1854_at_the_limiting_power_all_low_degree_drawings_are_independent_of_the_actual_flags.md#english), choosing the labels as in [1728](1728_all_near_incidences_at_inverse_square_resolution_and_global_separation.md#english) so all distinct actual points are more than $m^{-2}$ apart. Each point has $m^{1+o(1)}$ prescribed occurrences in each stage. The least and greatest late heights $h,H_*$ satisfy $H_*\le\exp(-m^{1-o(1)})$.

**Theorem.** Fix $\epsilon>0$. Choose any $N\ge m^{2+\epsilon}$ early points, move each by at most $h/m^3$ in the complex affine plane, and take any $J$ distinct complex projective lines. Set
$$
 I=(NJ)^{2/3},\quad a=\min(I/N,I/J),\quad M=\max(I/N,I/J),
 \qquad R(a)=\frac{\log a\,\log\log\log a}{\log\log a}.
$$
If $a\ge(\log(4M))^{1000}$, the number of all exact incidences satisfies, for an absolute $c>0$,
$$
                     \boxed{\quad \#E<I\exp(-cR(a)).\quad}         \tag{1}
$$
The lines and incidences may be unrelated to the original rows. When $N,J=m^{3+o(1)}$, the ratio of the bound to $I$ is less than $(\log m)^{-A}$ for every fixed $A$.

## 1. Two determinant ranges

In any subset of at least $m^{2+\eta}$ points for fixed $\eta>0$, the perturbed columns contain a frame whose triple determinants have moduli greater than $1/(3m^3)$. They also contain a triple with determinant modulus in $[h/(32m),H_*]$. The last affine entry is one.

This is the argument of [1333, Section 2](1333_a_hereditary_height_obstruction_and_exact_incidence_saving_near_the_early_points.md#english) in the present chart. Count the early flags on the subset and drop rows with fewer than $m^{\eta/2}$ entries, retaining a fraction $1-o(1)$. Take two remaining rows through a point and two other points on each. By [1854](1854_at_the_limiting_power_all_low_degree_drawings_are_independent_of_the_actual_flags.md#english) the within-row abscissa gaps and the slope gaps of secants through the common point exceed $1/m$. The actual widths are $O(H_*)$. Putting each pair on its corresponding secant through the common point gives triple minors of modulus at least $m^{-3}$. Restoring the errors and perturbing costs $O(H_*)$. For the late stage drop each point's first $t$ occurrences, keeping the history, where $t$ is the floor of half the minimum late degree on the subset. Some row has at least $m^{\eta-o(1)}$ remaining entries. By [1818, (2)](1818_every_power_threshold_is_equivalent_to_a_sparse_table_of_concave_chains.md#english) at most $m^{o(1)}$ of these are within vertical distance $h/16$ of the chord of their extremes. Take any entry outside. The determinant modulus is at least $h/(16m)$ and at most $H_*/50$, and perturbation changes it by $O(h/m^3)$. Frame normalization has matrix and inverse norms $m^{O(1)}$. This proves the seven-point condition of [1871, (2)](1871_passing_a_common_field_from_a_balanced_block_to_an_unbalanced_table.md#english) for complex perturbations.

## 2. A common real chart on a large part

Suppose (1) fails and put $\Delta=\exp(-cR(a))=a^{-o(1)}$. Repeatedly drop points of degree below $\Delta I/(4N)$ and lines of degree below $\Delta I/(4J)$. At least $\Delta I/2$ flags remain. Always take fractions $x,y$ relative to the original $N,J$. By [Tóth, Theorem 1](https://arxiv.org/pdf/math/0305283#page=1), the number of flags between such sets divided by $I$ is at most
$$
                         C\big((xy)^{2/3}+(x+y)/a\big).             \tag{2}
$$
A generic affine chart suffices. Since $M\le N\le M^3$ we have $\log M\asymp\log m$.

**Weights.** The remaining graph has a flag law $\lambda$ with marginals $\mu,\nu$ satisfying
$$
     \max\mu_p\le a^{o(1)}/N,\qquad \max\nu_i\le a^{o(1)}/J,\qquad
     \mathbb E_\lambda fg\le
            \|f\|_{3/2,\mu}\|g\|_{3/2,\nu}+o(1)
                       \quad(0\le f,g\le1).                        \tag{3}
$$
Here are the scale changes in [1846](1846_uniform_flag_mass_exponents_and_a_sharp_limit_law.md#english). Use uniform probabilities on the original sides and set deleted multipliers to zero. Let $L=\log a,\ F=1+\log(2/\Delta)+\log(2+L)$. Use $s=3/2+\sqrt{F/L}$, cap $a^{1/8}$ and normalize the objective by $I$. Its maximum is at least $\Delta/2$. For dyadic groups with upper endpoints $P,Q$, (2) bounds their flag probability by
$$
                  C\Delta^{-1}\big((PQ)^{1-2s/3}+a^{-3/4}\big).
$$
Combine all multipliers below one into the first group. Thus multipliers above $a^{(F/L)^{1/4}}$ carry only $o(1)$ flag mass. The one-sided extremum equations of 1846 give marginal mass $q u^s/N$ or $q'u^s/J$ for an uncapped multiplier $u$, with $q,q'=1-o(1)$. On the part below the indicated cutoff, divide $uf$ by $q^{-1/s}\|f\|_{s,\mu}+a^{-1/16}$ as there, using the dual operation on the other side. Maximality gives the last estimate. The discarded mass tends to zero, so normalizing the retained law gives (3).

**Balancing and comparison.** In the original chart let $u_p$ denote a unit column for the perturbed point. Any complex strip $|w^*u_p|\le m^{-10}$, $|w|=1$, has at most $m^{2+\epsilon/2}$ points by the frame in Section 1. Its mass in (3) is $o(1)$. Minimizing $\mathbb E_\mu\log|Au_p|$ over $\det A=1$ gives point balance $\mathbb E X=I_3/3$ for the transformed projections. The matrix and its inverse have norms $m^{O(1)}$. Indeed $|Au_p|\ge m^{-10}\|A\|$ outside such a strip and $|Au_p|\ge\|A\|^{-2}$ everywhere. Compare to the identity and vary by traceless matrices.

Apply the **same** $A$ to the drawing and its conjugate, and $A^{-*}$ to their normals. The two new drawings are within $o(1)$ labelwise on both sides. Each original perturbed point and its conjugate are at distance $O(h/m^3)$. Every remaining line has two neighbors originally more than $m^{-2}$ apart. Taking their cross product to determine the line amplifies the error by at most $m^{O(1)}$, as does the common transformation. No separation of distinct complex lines is required.

Apply the exact comparison of [1550, Sections 2–4](1550_complex_stability_and_a_uniform_comparison_radius_in_the_projective_plane.md#english). To detail the hypotheses, the reference drawing is exact and point balanced. Estimate (3) gives the sharp limiting inequality on bounded tests. Equality for the projection components in the second variation (3) there gives the conditional means (2) there. Hence Section 3 there trims to mass $1-o(1)$ on both sides, using only (3) here, vanishing individual masses and these conditional means. Its infinitesimal comparison uses these estimates and exact orthogonality. If the infimum of the distance on the retained labels under projective changes were positive, take a transformation within a factor two of the infimum. The distance tends to zero and both errors vanish identically. That comparison gives a correction reducing the distance to little-oh of itself, a contradiction. Thus the infimum is zero. No propagation from Section 5 of 1550 is needed here.

There are at least $Na^{-o(1)}\ge m^{2+\epsilon/2}$ retained points of positive mass, including a frame by Section 1. For each fixed finite input take transformations making the retained distance tend to zero. Individual retained points converge to their targets. Since both quadruples are frames, the frame formula implies convergence in the projective group. The limiting map aligns the retained points exactly. In the original coordinates the retained points and their conjugates are thus projectively equivalent. Normalizing both by the same four labels makes the coordinates equal to their own conjugates. All retained points are real projective points in one frame.

## 3. Recovering fixed powers of the density

A line joining two real points in this frame is real, and dually for intersections. Use the graph after low-degree deletion and before trimming. Suppose the real fraction on one side is $x\ge a^{-o(1)}$. For the opposite fraction $y$ with at least two real neighbors, minimum degree and (2) give
$$
                 \Delta x/4-1/a\le C((xy)^{2/3}+2/a),
            \qquad y\ge c_2\Delta^{3/2}\sqrt{x}.
$$
The initial fraction is large enough. The larger known fraction remains at least this large, allowing the linear terms to be absorbed throughout. Iterate until both fractions are at least $c_3\Delta^3$. Indeed, alternating from the initial side raises the initial fraction to power $2^{-k}$ after $k$ rounds. One further round gives at least $c_4\Delta^4 I$ flags between real labels.

Their graph has real secant interval representations in both orientations. Apply [1871, Theorem 1](1871_passing_a_common_field_from_a_balanced_block_to_an_unbalanced_table.md#english), retaining all other original labels as isolates if needed since the representations can be chosen separately. Take $c$ small enough for $c_4\Delta^4$ to fall in that theorem's range. The resulting subgraph still has $Na^{-o(1)}\ge m^{2+\epsilon/2}$ labels on the original point side. Its field and height bounds for the original complex drawing contradict the seven-point condition of Section 1. $\square$

Estimate (1) counts exact incidences. The early rows have positive width. It remains open whether such small pointwise changes can make enough of their incidences exact simultaneously.
