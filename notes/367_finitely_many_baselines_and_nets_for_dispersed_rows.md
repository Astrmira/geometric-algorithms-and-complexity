# 367　有限条基线与横坐标分散的重凸集

2026-12-17 · [English proof](#english) · [斜率和截距](365_joint_slopes_and_intercepts_for_sparse_horizontal_bins.md#main) · [局部有序带](366_local_slope_comparison_for_ordered_affine_bands.md#bins) · [层次化点表](368_planar_weak_nets_for_lacunary_abscissae_and_their_hierarchies.md#main)

<a id="main"></a>

## 1　只对指定子集提出分散要求

$P$ 为平面 $n$ 个标号，$x_u>0$，纵坐标任意，允许重合。设 $R\ge2$，$k=\lceil n/R\rceil$，$E=\exp(\sqrt{\log(2R)})$。若一个凸集内存在一份 $k$ 元标号子集 $S$ 满足
$$
         \#\{u\in S:2^j\le x_u<2^{j+1}\}\le k/E^{20}
                               \qquad(j\in\mathbb Z),                \tag{1}
$$
称其具有分散子集。

**定理 1。** 存在大小至多 $R E^C$ 的点集同时击中所有具有分散子集的凸集，$C$ 为绝对常数。只要求 (1) 对所选的 $S$ 成立。输入本身在各档的点数完全自由，横坐标间距比不受限制。

只需击中所有上述 $S$ 的凸包 $Q$。可设 $R$ 充分大，其余用[一般上界](276_a_polylogarithmic_loss_for_general_planar_weak_nets.md#main)。若存在这样的 $S$，则 $k\ge E^{20}$。

<a id="finite"></a>

## 2　每个凸包中都有一条来自短名单的基线

先用闭线段强网击中所有含至少 $k/100$ 个标号的闭线段，费用 $O(R\log(2R))$。余下每个 $Q$ 取指定标号里最左和最右两点的连线 $g$，横坐标由 (1) 必不同。取占多数的一侧，必要时反射纵坐标。有至少 $k/3$ 个标号严格在 $g$ 上方，且每个标号到 $g$ 的竖直线段均在 $Q$ 中。两种符号分开处理。

**断言。** 可事先给出至多 $R^5$ 个实仿射函数 $g_i$，使对每个这样的 $Q$ 至少有 $k/20$ 个指定标号满足
$$
         (x_u,g_i(x_u))\in Q,\qquad y_u>g_i(x_u)                  \tag{2}
$$
且使用同一 $i$。

在参数平面 $(a,b)$ 中，一个标号给出一条直线 $x_u a+b=y_u$。对开三角形内部与这些直线相交的标号集，作门槛 $k/100$ 的强网。该范围由三顶点处仿射函数的符号决定，VC 维有界，故可取 $O(R\log(2R))$ 个标号，见[手册第 47 章](https://arxiv.org/pdf/1702.03676)。用所取直线的排列分割一个足够大的方框，包含所有待处理基线 $g$ 的参数点于内部。所有指定标号子集有限，故方框可选。把闭单元三角剖分，得到 $O(R^2\log^2(2R))$ 个顶点参数，取其函数为名单。允许直线平行或重合。

取包含 $g$ 的参数点的一份闭三角形。内部被穿过的标号少于 $k/100$。对剩余的严格上方标号，三顶点的函数值在 $x_u$ 都不超过 $y_u$，因为在 $g$ 处严格成立且相应直线未过开内部。至少一个顶点的函数值还不小于 $g(x_u)$，由凸组合即知。于是某个共同顶点可保留至少 $(k/3-k/100)/3$ 个标号，其竖段仍在 $Q$ 内。等号 $g_i(x_u)=y_u$ 至多损失 $k/100$ 项，否则这些共线标号的线段已使 $Q$ 被击中。得到 (2)。这也处理参数点在三角形边上的情形。

<a id="heights"></a>

## 3　高度或高度比有一档很重

对 (2) 的标号置 $h_u=y_u-g_i(x_u)>0$。若某个高度档或 $h_u/x_u$ 的某个档至少有 $k/E^6$ 项，按两类分开。第二类对整个半平面作同一射影变换
$$
                             (x,y)\mapsto(1/x,y/x).
$$
因为分母恒正，它把线段送到线段，把 $g_i(x)=a_i x+b_i$ 送到 $y'=a_i+b_i x'$，所需高度变为 $h_u/x_u$。所有顶点在正半平面，网点只需在该半平面内取，随后可变换回去。倒数的一个二进档至多涉及原来两个档。

现在每个这样的 $Q$ 都有同一档的至少 $k/E^6$ 个正高度。按比 $1+1/1000$ 细分，取一组中的
$$
                           m=\lfloor k/E^8\rfloor
$$
项，足够大的 $R$ 下可取。细档下端为 $h_0$，取 $H_i=h_0/4$，行中心线改用基线向上平移 $h_0$。行内各项高于或位于此线，误差至多 $H_i/100$，各有向下长 $4H_i$ 的竖段在凸包中。这里和下文的行号可重新编号。任一横坐标档在行内至多占 $2k/E^{20}\le m/E^6$ 项。

对每一类按 $H_i$ 排序，依 [353 第 2 节](353_counting_all_earlier_translations_in_planar_weak_nets.md#greedy) 做保留行与平移，门槛 $m/2$。若保留行过多，先截取前 $\lfloor R^5\rfloor$ 行。任何这样的前缀都满足 [366 推论 2](366_local_slope_comparison_for_ordered_affine_bands.md#bins)，所以其行数至多
$$
                         n E^{O(1)}/m\le R E^{O(1)}<\lfloor R^5\rfloor .
$$
因此全体保留行也只有 $R E^{O(1)}$ 行。取平移点表上的平行四边形强网，总费用仍为 $R E^{O(1)}$。

<a id="diffuse"></a>

## 4　三种量都分散

其余每份 (2) 中，任一 $h_u$ 档及任一 $h_u/x_u$ 档都少于 $k/E^6$ 项。对第 2 节的有限基线表应用 [365 定理 1](365_joint_slopes_and_intercepts_for_sparse_horizontal_bins.md#main)。在 (2) 的标号中排除该篇三种特殊档，按 (1) 及本节假设，共排除至多
$$
                      E^4(k/E^{20}+2k/E^6)=o(k)
$$
项。仍有至少 $k/40$ 项。

由 [365 推论 3](365_joint_slopes_and_intercepts_for_sparse_horizontal_bins.md#median) 可预定 $n E^{O(1)}$ 份标号与直线的记录，各记该直线在该标号横坐标上的点。对每个当前 $Q$，有 $\Omega(k/\log^2(2R))$ 份记录的点都在同一条直线上，且夹在各自的基线点与标号之间。所以这些点的最小包含线段在 $Q$ 中。对记录表按上述门槛作闭线段强网，费用 $R E^{O(1)}$。也可逐条记录直线按横坐标排序，每隔门槛数取一个点。合并前面各类并还原坐标，定理得证。$\square$

<a id="english"></a>

## English proof

Let $P$ be a table of $n$ labelled planar points in $x>0$, with repetitions allowed. Put $R\ge2$, $k=\lceil n/R\rceil$, $E=\exp(\sqrt{\log(2R)})$. A bin means a half-open interval $[2^j,2^{j+1})$.

**Theorem 1.** A set of size at most $R E^C$, for an absolute $C$, meets every convex set containing a choice of $k$ labels with at most $k/E^{20}$ chosen abscissae per bin. The remaining labels and the ordinates are arbitrary.

It suffices to pierce the convex hulls $Q$ of such choices. We may take $R$ sufficiently large by the [general bound](276_a_polylogarithmic_loss_for_general_planar_weak_nets.md#main). A nonempty family requires $k\ge E^{20}$.

**A common finite list of baselines.** First take a strong net of size $O(R\log(2R))$ for all closed segments containing at least $k/100$ labels. For a hull still unhit, join one leftmost chosen point to one rightmost chosen point. Their abscissae differ by hypothesis. Reflect vertically if necessary, treating the two signs separately. At least $k/3$ chosen labels then lie strictly above the resulting line $g$, with their vertical segments down to $g$ in $Q$.

A list of at most $R^5$ affine functions $g_i$ can be fixed such that, for each such hull, at least $k/20$ chosen labels have
$$
                   (x_u,g_i(x_u))\in Q,\qquad y_u>g_i(x_u)
$$
for one common $i$. Indeed, in the parameter plane $(a,b)$ take the lines $x_u a+b=y_u$. Take a strong net at threshold $k/100$ on labels whose lines meet the interior of a triangle. These ranges have bounded VC dimension by the signs of the three vertex evaluations, so $O(R\log(2R))$ samples suffice by the [VC net theorem](https://arxiv.org/pdf/1702.03676). Clip the sampled arrangement by a square containing all finitely many required parameters of $g$ in its interior, and triangulate the closed cells. Use the $O(R^2\log^2(2R))$ vertex parameters as the list. Parallel and coincident lines cause no difficulty.

In any closed triangle containing the parameter of $g$, fewer than $k/100$ lines cross the open interior. For every remaining strictly upper label, all three vertex values at its abscissa are at most $y_u$ by continuity, and at least one is at least $g(x_u)$ by convex combination. One common vertex thus retains at least $(k/3-k/100)/3$ labels with vertical segments to that vertex function in $Q$. Equality with $y_u$ costs fewer than $k/100$ of these, by the segment net. This proves the claim, including parameters on triangle boundaries.

**A heavy bin of heights or ratios.** On these labels write $h_u=y_u-g_i(x_u)>0$. Handle hulls with at least $k/E^6$ labels in one bin of $h_u$, or in one bin of $h_u/x_u$. For the latter class apply $(x,y)\mapsto(1/x,y/x)$ to the whole half-plane. The denominator is positive, so segments map to segments, the transformed baseline is $a_i+b_i x'$ for $g_i(x)=a_i x+b_i$, and the transformed height is $h_u/x_u$. A reciprocal bin meets at most two original bins. Only net points in the positive half-plane are needed, and they can be mapped back.

Subdivide a heavy height bin by a ratio $1+1/1000$ and select $m=\lfloor k/E^8\rfloor$ labels in one subinterval, possible for large $R$. With $h_0$ its lower endpoint, use $H=h_0/4$ and the baseline shifted up by $h_0$. The labels have nonnegative residuals at most $H/100$, with downward vertical segments of length $4H$ in the hull. Each abscissa bin contains at most $2k/E^{20}\le m/E^6$ of the selected labels.

Reindex the rows in nondecreasing order of $H$ in each class. Use [the retention rule of 353](353_counting_all_earlier_translations_in_planar_weak_nets.md#greedy) with threshold $m/2$. For every prefix of at most $\lfloor R^5\rfloor$ retained rows its repetition bound is $B\le Mm/2$ for $M$ rows. [Corollary 2 of 366](366_local_slope_comparison_for_ordered_affine_bands.md#bins) gives
$$
                      M\le n E^{O(1)}/m
                         \le R E^{O(1)}<\lfloor R^5\rfloor .
$$
Thus the prefix cannot reach the cutoff. The strong parallelogram net on translated records costs $R E^{O(1)}$ in all.

**Three diffuse quantities.** For the remaining hulls all bins of $h_u$ and $h_u/x_u$ have fewer than $k/E^6$ of the retained upper labels. Apply [Theorem 1 of 365](365_joint_slopes_and_intercepts_for_sparse_horizontal_bins.md#main) to the finite baseline list. Removing the three exceptional lists for the current baseline loses at most
$$
                   E^4(k/E^{20}+2k/E^6)=o(k)
$$
labels, leaving at least $k/40$. [Corollary 3 of 365](365_joint_slopes_and_intercepts_for_sparse_horizontal_bins.md#median) fixes $n E^{O(1)}$ records, each a line and a label. Use the point of that line at that abscissa. For each remaining hull, $\Omega(k/\log^2(2R))$ records on a common line lie between their baseline points and labels. Their spanning segment lies in the hull. A strong segment net on the records at this threshold costs $R E^{O(1)}$. Equivalently, sort the records on each line and take every threshold number of records. Combining the classes proves the theorem. $\square$
