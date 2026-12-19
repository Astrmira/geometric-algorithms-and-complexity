# 819　三维中所有列接触树同时达到第七问的目标阶

2026-12-19 · [English proof](#english) · [圆盘](328_linear_roof_filling_on_quadrangulated_disks.md#tree) · [中间凸体](631_the_middle_cutting_can_avoid_all_marked_triangles.md#main) · [初始分割](781_exponential_prices_and_terminal_selection_after_transverse_refinement.md#keep) · [路径](796_sharp_three_dimensional_cuttings_for_all_straight_through_paths.md#main) · [分片](807_row_sweeps_from_red_contacts_in_a_column_tree.md#main) · [行片](809_the_cutting_for_every_row_sweep_in_a_column_tree.md#main) · [交对](811_counting_intersecting_pairs_in_the_new_rows_of_a_column_piece.md#pairs) · [截深](813_depth_of_every_subchord_in_the_new_rows_of_a_column_piece.md#main) · [上部](814_sparse_interpolation_with_a_linear_cost_for_the_coarse_graph.md#main) · [下部](818_lowering_the_arms_through_the_original_column_ends.md#main) · [有限核验](821_finite_checks_for_column_pieces_and_their_interfaces.md#check)

<a id="main"></a>

## 1　合并两种方向

三维 $n$ 张三角形有 $m$ 个实际三重交，取 $1\le r\le n$，$p=r/n$，$N=r^2+mp^3$。用 611 的一般位置、612 的抽样及 779–782 的格和选线。在上、下两端分别看 629 的长列曲面。每条原长列为顶点，每段极大连续的红侧配对为一条边，保留重边，点接触分扇区计。

**定理 1。** 取上述图中全部为树的**整个连通分支**，允许孤立列。它们的全部余层与 631 的全部中间部分可以同时用四面体分完，开内部两两不交、避开 $L$，每只开内部至多遇 $n/r$ 张实际输入，总数满足
$$
                     \boxed{\mathbb E\,|\mathcal T|
                         =O\big(r^2+m(r/n)^3\big).}              \tag{1}
$$
不限制树的分支度、深度、接触长度、行区间的包含方向或两端折返次数。按 328 第 2 节，这包括按扇区粘合后为圆盘的所有分支。期望对原抽样及辅助选择取，无须条件于某种树出现。

**证明。** 按 807，每条非根列只参加一次行片及至多两只列片，每条极大行在片内至多分成三段。根列按整列处理。各片及根列总周长期望为 $O(N)$。

1. 行片用 809，直接从真实屋面降到原列图。保留切割前的常面数父体用于相邻交对计数。
2. 列片及根列按 811 分成各批新行。由于第 1 步中与一只父体相交的每条实际交线只有两个端向，跨片的重复收费总和受 811 式 (2) 控制。812、813 用两份起步估计每批所有整宽子图的截深。814 依此把真实屋面切到各批四角图，根列恰在此完成。
3. 815 将列片的笛卡尔树分为若干链。816 按停止发生在哪一侧分别归并新行，817 同时控制接入和交出，818 降到每条原列图。用 635 第 4 节对这些常面数父体作局部切割。由 818 式 (1) 总数期望仍为 $O(N)$。
4. 上下翻转后作同样的事。按 629 的高度夹逼，各处取出的开体都在原格内的相应余层内，真面不进入。一般竖线上的区间恰好拼到每只 $P_Q$ 上，取正厚部分的闭覆盖。加入 631 的中间切割。各处局部切割均按实际原输入计冲突，用 631 的副本保证开部避开全部 $L$。各项相加即得 (1)。$\square$

<a id="scope"></a>

## 2　还需覆盖哪些体积

已有界把三维一般情形剩下的体积限制在**含环的整分支**中。在一份已知输出上，可以任取满足条件的整分支。若有一类输入使上述输出几乎处处为森林，则由期望存在目标阶的全空间切割。更一般地，若能对剩余的上、下两批含环分支再给合计期望 $O(N)$ 的切割，同样得到三维全界。

随意删去反馈边不能直接使用定理。行片沿每行走到的真实外露红单位正对单格，提供端线见证。新切口可能朝向另一条长列。交段穿过新切口时也不能直接当作 632 的余域端点。

<a id="english"></a>

## English proof

Let $n$ triangles in three dimensions have $m$ actual triple intersections. Use the general position of 611, the sampling of 612 and the cells and terminals of 779–782. Write $1\le r\le n$, $p=r/n$, $N=r^2+mp^3$. At each end separately form the graph with one vertex per original long column of 629 and one edge per maximal consecutive red contact. Keep parallel edges and separate point contacts by sectors.

**Theorem.** Take all entire tree components, including isolated columns. Their complete remaining layers and all the middle parts of 631 simultaneously admit a subdivision into tetrahedra with pairwise disjoint interiors avoiding $L$, at most $n/r$ actual input triangles meeting each open tetrahedron, and
$$
                           \mathbb E|\mathcal T|
                                =O(r^2+m(r/n)^3).
$$
There are no restrictions on branching, depth, lengths of contacts, interval containment or reversals of the ends. By Section 2 of 328 this covers all disk components after sector separation. The expectation is over the original sampling and auxiliary choices, without conditioning on the occurrence of any particular tree.

By 807 each nonroot column participates in one row piece and at most two column pieces. Each maximal row splits into at most three segments. Keep each root whole. The expected total perimeter of these pieces and roots is $O(N)$.

Use 809 on the row pieces through their full heights, retaining the bounded-facet parents for counting pairs. Partition the column pieces and roots into the batches of 811. An intersection line has only two end directions at each such parent, giving (2) of 811 for the repeated visits across pieces. The two starts of 812 and 813 bound the depth of every full-width subgraph. Thus 814 cuts the true roofs down to the batch graphs, completing the roots.

For the column pieces, 815 partitions the Cartesian trees into chains. Section by section, 816 merges the new rows on the side of each stop. The two boundary graphs are priced in 817 and the descent to each original column graph is proved in 818. Apply the local cutting of Section 4 of 635 to those bounded-facet parents, using (1) of 818 for expected total size $O(N)$.

Reverse heights at the other end. The inequalities of 629 keep each open body in the appropriate remaining layer of its original cell, avoiding true sheets. Intervals on generic vertical lines concatenate down to each core $P_Q$. Use closed coverage of the positive-thickness portions and add the cutting of 631. All local cuttings count actual inputs, using copies as in 631 to exclude $L$ from their interiors. This proves the theorem. $\square$

The untreated volume in three dimensions is now confined to entire components containing cycles. If the output is almost surely a forest on an input class, the expected bound yields the desired full cutting there. The same follows if the two collections of remaining cyclic components can be cut at combined expected cost $O(N)$. Arbitrary deletion of feedback edges need not leave singleton witnesses at the new ends of row sweeps, and new cut points are not automatically component ends in the remaining domain of 632.
