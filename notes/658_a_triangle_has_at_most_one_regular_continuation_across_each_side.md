# 658　一张三角形从一侧至多通往一个没有例外的邻块

2026-12-19 · [English proof](#english) · [闭层](629_closed_layers_without_marked_edges_and_the_four_old_sides.md#sweep) · [余域](632_linear_weighted_trace_complexity_in_the_entire_remaining_domain.md#main) · [整段](633_preserving_a_long_column_and_charging_both_extended_blue_ends.md#run) · [对齐整列](635_all_red_splits_of_aligned_full_columns_have_summable_conflicts.md#read) · [真高度延续](636_the_whole_true_roof_over_every_rectangular_component.md#height)

<a id="main"></a>

## 1　将两端完全相同的整列合为一块

沿用 633 的长列曲面。允许作 652 中预先给定的固定层数截短。若两条相邻长列从头到尾整侧相配，两头都对齐，便将它们放在同一组。取此关系生成的极大组，也可在组内任意再分成连续几组。各组 $K$ 称为块。每条列只归一块。沿任意一行，所经过的相接列依次向前，因而不能回到起点。每块是 635 意义下的完整矩形。允许不同块的行数相差任意倍，外面的列接触图可以有圈。

写 $h_K$ 为行数，$U$ 为真实高度，$V_K$ 为四个真角的上凸壳。记
$$
        Z_K=[V_K,U],\qquad
        E_K=\{i\notin R:\ \partial T_i\cap Z_K\ne\varnothing
                 \ \text{或}\ T_i\cap V_K\ne\varnothing
                 \ \text{或}\ T_i\cap(\widehat f_0\cup\widehat f_1)
                                           \ne\varnothing\}.     \tag{1}
$$
$\partial T_i$ 只指三条原边。$V_K$ 在相交式中指图，$f_0,f_1$ 是两条蓝外边，带帽表示沿真实交段向两头走到第三真面或原交段端点。给定 $K$，称不在 $E_K$ 的非真面标签在 $K$ 上常规。记 $\mu_i=p+{\bf1}_{i\in L}$、$e_K=\sum_{i\in E_K}\mu_i$、$N=r^2+mp^3$。

**引理 1。** 即使分组取决于整个输入和大样本，也有
$$
                     \mathbb E\sum_K e^{c e_K}=O(N).             \tag{2}
$$

**证明。** 末两项用 635 定理 1 和 633 定理 3。第一项只含 $L$ 以外的标签，见 629。对每块按 635 第 3 节给出最左与最右整列，沿同一条蓝外边读两份记录。两极端给出四角和两条红侧，真实屋面由 636 第 2 节唯一恢复。故原边的整份名单可读。不同块的蓝边按真面交段逐点有界重叠，按小边所在扇区计。完整读法只供应常数次，因极端列和两头已定，沿行直通唯一。用 639 的零纯标记情形，再由凸性合并得 (2)。$\square$

<a id="cap"></a>

## 2　常规标签的全部负号区域都在实际三角形上

**引理 2。** 设 $i$ 在 $K$ 上常规，且 $T_i$ 在 $K$ 上有一点严格位于 $V_K$ 和 $U$ 之间。允许该点在红侧。写 $g_i$ 为其支撑平面高度。则

1. $g_i$ 在四个角严格高于 $U$，在整个底域严格高于 $V_K$。
2. 在 $\{g_i\le U\}$ 的整个闭区域上，平面点都在实际 $T_i$ 上。这一区域凸。

**证明。** 由已知点向任一角走。若该角 $g_i\le U$，则由 $U-g_i$ 凹，路上始终不高于 $U$。该角处 $V_K=U$，至迟在角上第一次遇到 $V_K$，此前都在 $Z_K$ 中，不可能被原边截停。这样会实际遇到底图，与 (1) 矛盾。四角严格不等式经凸组合传到四角上壳。现在从已知点向任意满足 $g_i\le U$ 的点走，整段都在这两个界之间，仍无原边。$\square$

<a id="unique"></a>

## 3　邻块很多，但对同一标签的常规去向唯一

看 $K$ 的一条红侧。其他块通过若干段红接触与它相邻。这里邻接按实际接触计，顶点扇区分开。一条接触的竖向位置是两条参与侧在对齐坐标中的交。只要两侧都还继续，接触就继续，见 653 第 2 节。不同接触的开区间不交。

**定理 3。** 固定一个非真面标签 $i$。在给定的这条侧上，至多有一段接触通往如下的邻块 $H$：

* $i$ 在 $H$ 上常规；
* 在接触的开部有 $T_i$ 的实际点严格低于共用真高度，并严格高于 $V_H$。

不要求 $i$ 在 $K$ 上也常规，甚至未要求该点高于 $V_K$。

**证明。** 若有两段这样的接触，各取上述一点。沿 $K$ 的整条红侧，$g_i-U$ 凸。在两点之间必严格为负。沿两点方向，第一段接触在到达第二点以前结束，且在 $K$ 红侧的开部。因此第一段的邻块在此处结束。这里是它的真角，真高度相同，由引理 2 必有 $g_i>U$，矛盾。$\square$

沿一串相邻块前进，每步从与入口相对的红侧出去。若指定标签从第一块以后都常规，且每次跨越都符合定理 3，给出第一块和出发侧后，每一个给定长度至多有一条可能路径。该结论沿反向同样成立。它将允许从路径两头各给一张三角形计费。

<a id="english"></a>

## English proof

Use the long columns of 633, optionally after fixed trimming by 652. Join consecutive columns paired on both entire sides with both ends aligned. Take maximal such groups, optionally subdivided into consecutive groups. Call each group a block $K$. Every row progresses strictly, so there is no closed chain of such joins. Each block is a full rectangle of 635. Block heights may differ arbitrarily and the ambient contact graph may have cycles.

Write $h_K$ for the number of rows, $U$ for the true roof and $V_K$ for the four-corner upper hull. Let $Z_K=[V_K,U]$. Define $E_K$ to consist of nonreal labels $i$ with at least one of the following properties.

* An original edge of $T_i$ meets $Z_K$.
* The triangle meets the graph $V_K$.
* The triangle meets either full real run $\widehat f_0,\widehat f_1$ through the two outer blue sides, up to the next third real face or original segment endpoint in each direction.

A nonreal label outside this list is regular on $K$. Set $\mu_i=p+{\bf1}_{i\in L}$, $e_K=\sum_{i\in E_K}\mu_i$ and $N=r^2+mp^3$.

**Lemma 1.** Even for grouping based on the full input and larger sample,
$$
                           \mathbb E\sum_K e^{c e_K}=O(N).
$$
The last two lists use Theorem 1 of 635 and Theorem 3 of 633. The first contains no label of $L$ by 629. As in Section 3 of 635, read the two extreme columns along the same blue side. These give the four corners and both red lines. Section 2 of 636 determines the true roof and hence the edge list. The blue sides have bounded depth on the real runs by local incidence. The extreme columns and end data determine the straight continuation, with bounded reuse. Apply 639 with zero pure marks for this list, then convexity. $\square$

**Lemma 2.** Suppose $i$ is regular on $K$ and $T_i$ contains a point strictly between $V_K$ and $U$, possibly on a red side. Its plane height $g_i$ is strictly above $U$ at all four corners and strictly above $V_K$ on the whole domain. Moreover every plane point over the convex set $\{g_i\le U\}$ belongs to the actual triangle.

Indeed if $g_i\le U$ at a corner, go to that corner from the given point. Concavity of $U-g_i$ keeps the path below or on the roof. It must reach $V_K$ by the corner and cannot stop at an original edge before then. This contradicts regularity. The strict corner inequalities extend to the upper hull by convex combinations. A path from the given point to any point of $\{g_i\le U\}$ now stays in $Z_K$, again without meeting an original edge. $\square$

**Theorem 3.** Fix a red side of $K$ and a nonreal label $i$. At most one contact on this side leads to a neighboring block $H$ on which $i$ is regular and where an actual point of $T_i$ in the open contact is strictly below the common roof and strictly above $V_H$. Regularity on $K$ and a lower inequality with $V_K$ are unnecessary.

Indeed two such points would force $g_i-U<0$ between them by convexity on the entire side of $K$. The first contact ends before the second point and inside the side of $K$. By the continuation property in Section 2 of 653 the first neighbor ends there, since a contact continues whenever both columns continue. The resulting true corner of that neighbor has $g_i>U$ by Lemma 2, a contradiction. $\square$

Consequently, on paths leaving each intermediate block through the red side opposite the entrance, one starting block and side give at most one path of any fixed length if the specified label is regular after the first block and the contacts satisfy Theorem 3. This works in reverse as well.
