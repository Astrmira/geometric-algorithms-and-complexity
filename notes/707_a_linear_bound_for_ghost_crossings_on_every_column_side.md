# 707　每条列侧的纯标记相交对至多按列高线性增长，另加可求和余项

2026-12-19 · [English proof](#english) · [真实三重交](624_transverse_sections_left_after_raising_the_outer_chords.md#count) · [闭层](629_closed_layers_without_marked_edges_and_the_four_old_sides.md#closed) · [端线价格](633_preserving_a_long_column_and_charging_both_extended_blue_ends.md#run) · [双向扫描](704_reading_crossings_by_two_descents_or_a_first_closure.md#two) · [起步表](705_starting_an_interior_scan_from_each_end_of_a_whole_column.md#budget)

<a id="main"></a>

## 1　不逐单位重复计算

取 705 的原长列 $D$、高度 $h_D$ 和一个红侧，$W$ 为这一侧从整列底弦到真高度的闭层。记 $J_D$ 为在 $W$ 内实际相遇的两张不同纯标记的无序对数。$N=r^2+mp^3$。

**定理 1。** 每列每侧可给非负数 $B_D$，使
$$
           \boxed{\displaystyle
           J_D\le C h_D+B_D,\qquad
                        \mathbb E\sum_D B_D=O(N).}              \tag{1}
$$
期望只在余项和上。任取一批列侧都能用同一份逐列界。特别地，若所取高度之和的期望为 $O(N)$，相交对合计也达到此阶。

<a id="travel"></a>

## 2　让一条实际交线走到两个起步所用的截面

在这列用 705 的两条横截线，必要时把相应的对岸四边形 $D'$ 一起列出。整列的上下蓝端线记为 $q_0,q_1$，其普通真交整段为 $\widehat q_0,\widehat q_1$。给本列一份纯标记名单 $E$，含遇到 $V_D$ 或这两条整段的标签。由 630、633，
$$
                            \mathbb E\sum_D |E|^2=O(N).          \tag{2}
$$
先除去两张都在 $E$ 中的对。在所用墙的底弦上相遇已属此情形。在真高度上相遇则交给一张真面和两张纯标记的真实三重交。

余下交点严格位于 $W$ 两界之间。沿这两张纯标记的实际交线往列内走。投影横过红侧，由一般位置可排除沿侧重合。在投影四边形内始终要求
$$
                         V_D<z<U .
$$
若先达 $V_D$，两张都在 $E$ 中。若先达 $U$，再用实际三重交。蓝端上厚度为零，纯标记原边也不能在闭层内截停交线。故其余者从另一条红侧严格穿出。投影连接两红侧，相对于两道蓝端，把一端与另一端严格分开。

如要在某道红侧的对岸 $D'$ 扫描，就由该侧的严格穿越点继续。用 $D'$ 四角的真高度作四角图 $V_{D'}$。它和 $V_D$ 在接缝上同为端点弦。它位于对岸闭格 $Q'$ 内，因为四角属于该凸格。因而从 $V_{D'}$ 到 $U$ 全在 $Q'$ 中。此处只借用对岸的真面和格，允许这一段穿过对岸后来添加的中间体。

两纯标记都实际进入 $Q'^\circ$，因为在接缝处高度严格在两界之间且不在原边上。它们在该格内的闭平面截面完整。以下比较解释了为何仍只用原来的 $E$。

* 对一张不在 $E$ 的标签，在原列一侧有严格内点时，四个原角处均严格高于真高度。否则朝那个角走，由 $U-g$ 凹可一路保持不高于真高度，至迟在该角实际碰到 $V_D$。这里 $g$ 是其仿射高度，且原列闭层避开标记原边。
* 在 $D'$ 上，从接缝两端沿蓝端线走到各自远端，仍严格偏高。一次等高会由完整截面给出 $\widehat q_0$ 或 $\widehat q_1$ 的实际接触，因为这些真交线一直直通到对岸端点。故该平面在整个 $D'$ 上严格高于 $V_{D'}$。

因此余下的对至少一张在 $E$ 外，不会在 $V_{D'}$ 相遇。延伸只需走到所用内截线。若在此之前触到真高度，按真实三重交计。否则交线到达所需的横截线并严格在两沿之间。确实整个投影交线横过从接缝至横截线的四边形，不能在其两条蓝边越出。完整截面保证这些点都是实际的。原列内所需的横截线也都被严格横穿。

所有这类真实三重交的总费用期望为 $O(mp^3)$。每个使用位置在原列或所用对岸部分，按 624 第 3 节的局部有界入射计。对岸的额外重数按 705 的特殊片来源，每只格只供应有界多个这种四边形。无须给每条可能横截线都开一份账。三标签都入 $L$ 的概率为 $O(p^3)$。

<a id="order"></a>

## 3　两条截线上确实是相反次序

按沿蓝线直通的方向，把各横截线的第一端看作 $q_0$，另一端看作 $q_1$。实际交线的投影穿过原列的两道红侧，也穿过每个所用的对岸部分直到它的横截线。两张平面之差在 $q_0$ 上的符号沿这些部分不变，在 $q_1$ 上的符号也不变，且两者相反。因为一条直线横穿凸四边形的两条相对红侧以后无法再切开它的蓝侧，沿接缝相邻部分的符号一致。故一条从 $q_0$ 开始，另一条从 $q_1$ 开始时，两起步的相对次序相反。

此外，至少一张在 $E$ 外，因此在**两次起步**都严格高于真高度。其余一张可以偏低。704 的实际迹条件由 705 给出。故余下相交对数由 704 式 (2) 支付，至多为 $C(h_D+Y_D)$。连同 (2) 及真实三重交即证 (1)。$\square$

一张纯标记在某个深位置能和很多张同时出现。这里用到的是两张在墙上有真实交点、且交线能在两次扫描上保持相反次序。没有估计任意一点的重叠深度。

<a id="english"></a>

## English proof

For either red side of each original long column $D$ of Note 705, let $J_D$ count unordered pairs of ghosts actually meeting on the closed wall layer between the column chord and true roof. There are nonnegative remainders $B_D$ such that
$$
                       J_D\le C h_D+B_D,\qquad
                           \mathbb E\sum_D B_D=O(N).
$$
The same pointwise bounds apply to any selection of sides.

Choose the two transversals of Note 705, with opposite quadrilaterals $D'$ when needed. Let $E$ be the ghosts hitting $V_D$ or either extended ordinary segment $\widehat q_0,\widehat q_1$ of its blue ends. Notes 630 and 633 give $\mathbb E\sum_D |E|^2=O(N)$. Discard pairs both in $E$, including those meeting on the bottom chord. A meeting on the true roof is charged to an actual triple with one real face.

Follow each remaining actual intersection line into the column from its strict wall crossing. General projection excludes travel along this wall. A first hit on $V_D$ puts both labels in $E$ and a hit on $U$ gives a real triple. The blue sides have zero thickness and marked edges miss the closed layer. The remaining lines therefore cross strictly to the opposite red side and their projections separate the blue ends.

To reach a transversal in an opposite quadrilateral $D'$, continue from the strict crossing of its common side with $D$. The four-corner graph $V_{D'}$ has the same chord on that side as $V_D$. Its four corners belong to the convex opposite cell $Q'$, so the graph and the entire layer up to $U$ lie in $Q'$. We can pass through intermediate bodies subsequently added there. Both ghosts enter the open cell at this seam because the crossing is strict and off marked edges. Their plane sections are complete.

Any label outside $E$ with such a point is strictly high at the four original corners. Otherwise walk to the offending corner, staying at or below the roof by concavity of $U-g$. One hits $V_D$ by that corner, an actual contact by closed-layer avoidance of marked edges. These strict signs persist along both blue ends across $D'$. Equality would be an actual hit on $\widehat q_0$ or $\widehat q_1$ by completeness and the ordinary continuation of the folds. Thus the label is above $V_{D'}$ throughout. At least one of the two labels is outside $E$. The pair cannot meet on $V_{D'}$ and either reaches the opposite transversal strictly inside the gap or incurs a real triple. Indeed it cannot leave through the blue ends of the subquadrilateral between the seam and this transversal. Completeness gives actual points throughout.

All triple charges cost $O(mp^3)$ in expectation. Use bounded local incidence as in Section 3 of Note 624. Each opposite cell supplies boundedly many additional quadrilaterals since each is read from an original outer fold there. Only the chosen transversals are used. The three labels must all be marked, with probability $O(p^3)$.

The projected intersection line crosses both red sides of the column and both transverse sides of each required additional portion. It cannot cut either blue side of any of those convex quadrilaterals. The relative sign on $q_0$ is therefore constant across them, and that on $q_1$ is constant and opposite. The two starts taken from opposite ends see reversed orders. At least one label starts strictly above the roof in both scans. The full trace conditions follow from Note 705. Equation (2) of Note 704 bounds the remaining pairs by $C(h_D+Y_D)$, proving the assertion. The argument controls actual meetings, allowing large overlap depth at individual positions.
