# 851　把整高接续的列合组，只在两岸都有原停止处的横线开缝

2026-12-19 · [English proof](#english) · [完整长列](629_closed_layers_without_marked_edges_and_the_four_old_sides.md#sweep) · [组底](635_all_red_splits_of_aligned_full_columns_have_summable_conflicts.md#main) · [对岸](641_sharp_cuttings_for_rooted_trees_of_nested_columns.md#ends) · [继续](653_weak_contacts_can_break_cycles_and_narrow_dominoes_can_be_removed.md#erosion) · [蓝接触端](656_shortening_horizontal_contacts_even_when_both_rows_continue.md#ends) · [孔排](849_dilated_staggered_holes_can_force_a_large_prefix_charge.md#main)

<a id="main"></a>

## 1　分组只做一次

在 782 的原长列曲面上，两条原列若沿一段红接触整侧相配，覆盖双方全部行，就将它们接起来。取极大连续串，称为列组 $G$，单列也计。用 $d_G$ 表示其原列数。一条原列每侧至多一个这种邻居。沿任一行有序前进不会成圈。列组是完整矩形，原列分隔从头到尾存在，所有横线均穿过整组。

规定只有下述蓝接触可以被选中。

> 这条原蓝接触恰好从一只列组的左红侧到它的右红侧，两端都在那里停止。

也就是把列组各计成一列后，接触宽度为一。记任意一批这样的原接触为 $B$，同时将其蓝配对整段打开。各原列组按所选高度切成数段，每段记为 $D$，保留原宽 $d_D=d_G$。只切一次，不因后来出现新的整高相接就再次合组。一行高的段暂称单行段。至少两行高的段在后续列图中各计成一列。原行单位在一只段内按整宽计一个。

<a id="wall"></a>

## 2　每一道纵侧都有两份原记录

**引理 1。** 下列结论同时成立。

1. 在 $D$ 的任一外红侧 $H$，两端角都有位置就在 $H$ 上的原见证，允许紧邻对岸和旧单格。每份原记录在所有段两侧的这些指定中只出现常数次。
2. 两只原列组之间的红接触都不被这些横切从内部打断。若一只段的新端角邻接另一只段，且两段朝端内的第一行相配，则后一只在该角是**原端**。沿该红接触，邻接的原列包含直到此端的整个公共行区间。
3. 去掉单行段后，剩余长段仍有 653 的继续性质。若一条红单位外露，对岸是被删的旧单格或新的单行段。任一侧的对岸原排仍覆盖整侧。

**证明。** 原端直接用最边原列自己的端线。若端角来自所选接触，在本岸最边原列内有该蓝配对。它在这道墙停止。若对岸也有配对，且相邻行都经过红侧，则四个相配齐全，原蓝接触还会继续。由 641、656，对岸紧靠真高度的排在此处有一道原端线。若朝内侧的红单位在原长列间有配对，则对岸原列在该角停止。否则对岸在这一行是旧单格。因而选择的角不在任何组间红接触的内部。固定一份原记录和入射，相关侧的行单位及其列组唯一，每角两向至多各一段。得前两项。

在两只长段都继续时，原列未停止，653 的红配对继续；跨端切开时至少一只段已不再继续。删去单行段仅改变相邻单位是否外露，不改变相配单位所依托的原空间格和整排。$\square$

特别地，若两段沿某红侧有公共区间 $[s,t]$，在这个区间的端点处，其中任何一条来自新切线的端都可换用另一岸覆盖 $[s,t]$ 的原列记录。该结论会用在横向读回另一条折线时。

<a id="size"></a>

## 3　基本计数

原列数、原行数、原蓝接触数均为 $O(P)$，$P$ 为原周长。段数为组数加 $|B|$。删一只单行段至多使一行多出一段，至多新露两个红单位。因此按长段作列的曲面周长仍为 $O(P)$。有
$$
 \sum_D(1+\log d_D)^4
   \le C P+\sum_{b\in B}(1+\log |b|)^4,                          \tag{1}
$$
其中 $|b|$ 是原蓝单位数，左侧含单行段。每只原组先收一次，由 $(1+\log d)^4=O(d)$ 和 $\sum_G d_G=O(P)$ 即得。以后每次被切多收一份。

在一只组的高度内，不能把长段看成一条由单个空间格生成的列。下文始终在两侧的实际原格上使用端点和读取估计，横向读过该段时按 $d_D$ 计。

<a id="english"></a>

## English proof

Join original long columns of 782 across a red contact exactly when it covers both full sides. The maximal strings are groups $G$, including single columns. Each side has at most one full match, and following a row orders a string without cycles. Each group is a complete rectangle of $d_G$ original columns with every separator present throughout.

Select any set $B$ of original blue contacts spanning exactly one such group, ending on its two outer red sides. Open their pairings simultaneously. The resulting pieces $D$ in a group keep its width $d_D=d_G$. Do not regroup. Set aside the pieces of height one. Use each remaining piece as a column for the combinatorial decompositions, with one unit per row across the piece.

**Lemma.** On either outer wall of $D$ both end corners have original witnesses on that wall, possibly across it or on an old singleton. Each record serves a bounded number of these assignments. No contact between groups is cut internally. If a new end is incident to a matched first row across the wall, the opposite column has an original end there. It contains the entire common interval up to that end.

Indeed at an old end use the outermost original column. A selected blue contact has a pairing on the near bank and stops at this wall. Pairing also on the other bank with the two red matches would continue the contact. By 641 and 656 the opposite run has a selected original terminal at this corner. Across a matched inward row the opposite original column ends there. An unmatched row faces an old singleton. The fixed incidence determines the row unit and group, with at most one piece on either side of the level. This proves bounded reuse. Where both long pieces continue, the red matching continues by 653. Deleting height-one pieces exposes only their neighbors. The opposite original run still covers the whole side. $\square$

In particular if two pieces share an interval, a new end on their common wall can be read using an original column containing that interval on the opposite bank.

There are $O(P)$ groups, rows and contacts in terms of the original perimeter. The number of pieces is the group count plus $|B|$. Removing a height-one piece adds at most one row interval and exposes at most two red units. Hence the new perimeter in piece units is $O(P)$. Summing $(1+\log d_D)^4$ costs $O(P)+\sum_{b\in B}(1+\log |b|)^4$, since the first copy per group costs $O(d_G)$ and each cut adds one copy. Here $|b|$ counts original blue units.

Each piece can span many spatial cells. Reads along a wall always take place in the actual incident original cells. A horizontal traversal still counts $d_D$ columns.
