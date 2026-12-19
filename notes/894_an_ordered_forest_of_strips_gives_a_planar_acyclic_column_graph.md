# 894　按条带排成森林的行给出平面无环列图

2026-12-19 · [English proof](#english) · [红蓝配对](835_sharp_cuttings_with_bounded_cycle_rank_after_short_blue_contacts_are_removed.md#graph) · [按列合组](851_opening_a_blue_contact_between_two_original_stops.md#main) · [同岸折返](888_mapping_direct_contacts_of_the_actual_columns_to_true_banks.md#paths) · [有向两路](893_serial_pairs_of_routes_control_the_cost_of_a_planar_feedback_set.md#main) · [几何对应](895_true_strip_adjacencies_after_opening_blue_contacts.md#main)

<a id="main"></a>

## 1　只对齐格的次序

有若干行，每行由正数个小格排成一串，相邻格沿红侧相配。每格另有上下两条蓝小边，可分别与其他行配对，每条小边最多用一次。沿蓝配对走成列。沿两列公共红侧，每段连续相配构成列图的一条边，称红接触。连续要求两岸的相邻红小边之间有对应的两道蓝配对。允许删除整列。允许先把若干相邻列中从头到尾整侧相配的矩形块收成单列，列只属于一个块。

给行分配类型。一种类型可有很多行。每一类型画成一条带，以两条长边为两岸，行的不同蓝边分别用两岸。每条带上的全部格子排成一张表，同一行占一段连续位置，按本行的一种朝向排列。两岸使用同一张表。给下列条件。

1. 蓝配对只发生在不同带之间。把同一对岸之间的全部配对合成一条边，所得带图是森林，平行边也作圈。
2. 对带图每条边，把每格在一岸上画成带左右端点的单位区间。两岸被配格的对应为单调的部分双射，全部配对连同端点一起保序或一起逆序，只有一对时也按端点记录方向。固定一岸，由每个邻岸所用格的最小、最大序号张成的闭区间两两不交。区间内部可以有任意空档。

**定理 1。** 列图平面可嵌入，且有一个无环定向，满足在每列的一道红侧上所有边都指入，另一侧的边都指出，空侧也允许。结论在上述整侧收组及删列后仍成立。从相反侧进出每个中间列的路，统一保留或反转走向后都是有向路。

<a id="order"></a>

## 2　一个全局的左右次序

**证明。** 逐树选根。从根到叶按需颠倒子带的表，使每条带边的对应保序。蓝配对在同一带边上每格最多一次。一条沿蓝配对直行的列在带图上不会当即折返，因为离开带时用另一岸。它因此不会重访任何带，也不成圈。

给每列一个横坐标，使每张表都严格递增。先给根表依次赋值。接入新带时，与父带相配的格已经按正确次序得到坐标，余格可在相邻已知值间及首尾空处依次插入，避开所有用过的值。树保证新带只与父带已有配对。子树中以后才得到的相等关系，不会把两只已赋值列合并。故可令不同列有不同坐标。

红边按表从左到右定向，横坐标严格上升。沿蓝配对两岸都按同一顺序传递左右侧。这里红侧按每行在表中的先后定义，在一条列内跨蓝边时，同端点接同端点。这是条件 2 对端点定向的要求。这就给出了所需两侧方向。

<a id="plane"></a>

## 3　平面嵌入

先保留每格的中心。在每张带盘中沿中线画出表，不同行间不连线。同一格从中心向两岸各引一条短线到配对位置，只画所需的一侧或两侧。对每条带边，把两岸从首个配对到末个配对的子段以一只矩形相接，子段两头留足够小的空隙。带图是树时，每次都可将一只新盘用这只矩形粘到原盘的一个自由边界区间，结果仍为盘。不同邻岸的所用区间不交，故不会用到已有的胶合部。取适当翻转使子带所用区间的方向相容。两岸各份配对依序用矩形内不交弧相接。未配的空档不画线。

得到平面图。收缩每列的全部蓝边，保留每次连续红接触的一条代表，删除同一接触的其余边，给出所要的列图。不同接触即使端点相同也仍各留一条。

若还收整宽矩形块，平面性由收缩得到。每块内的列在共同出现的每张表上占连续位置，且次序相同。外部相接两块在该表上一前一后，两块各列的横坐标也有同样先后。取每块最左一列的坐标即可保住严格不等式和两侧方向。删列直接取子图。一条路从入侧换到另一侧时保持有向或保持反向，归纳即得最后一句。$\square$

只需次序，不必令一行两头的几何角点与下一行的角点同坐标。特别是同一对带间允许任意多段分离的接触，也允许一行的同一侧有很多邻行。

<a id="english"></a>

## English proof

Rows are chains of cells joined across red sides. Each cell also has two blue sides, individually matched at most once. Columns follow blue matches, and a red contact is a maximal run of red matches between two columns, continued only across blue matches on both sides. A full rectangle of columns matched along their entire heights can be contracted to one column, using disjoint rectangles. Whole columns may then be deleted.

Assign rows to strips. In each strip use one list of all its cells on both banks, each row contiguous in one of its two directions. Opposite blue sides use opposite banks. Assume the following.

1. Blue matches go between different strips. Replacing all matches between a fixed pair of banks by one edge gives a forest on the strips, counting parallel edges as a cycle.
2. Across each such edge the matching is a partial bijection in a consistent order or its reverse. This includes the correspondence of left and right endpoints of the matched unit intervals, even for a single pair. At each bank the closed index intervals spanned by the matches to distinct neighbouring banks are disjoint. Gaps within an interval are unrestricted.

The column graph is planar and has an acyclic orientation with all contacts on one side of each column entering and all those on the other side leaving. The same holds after the contractions and deletions above. Hence every walk using opposite sides at intermediate columns is directed in one of its two traversals.

Root each strip tree. Reverse lists as needed towards the leaves so that every matching preserves order, including endpoints. A column never immediately retraces a strip edge, since it leaves across the other bank. It visits each strip at most once. Give the root list strictly increasing real coordinates. When a new list is added, its cells matched to the parent have already received increasing coordinates. Insert the others in the gaps or at either end, avoiding all earlier values. A column cannot link two earlier cells through a new subtree. This gives distinct column coordinates increasing along each list. Direct red edges from left to right. Coordinates strictly increase and the matched endpoints transport the same left and right sides along each column.

To embed the graph, draw each list through the middle of a disk with horizontal edges only along rows. From cell centres draw the needed spokes to the two banks. For each tree edge attach a rectangular strip joining the two bank intervals spanned by its matching, with small margins. Each step attaches a new disk to a free boundary interval of the preceding disk by the rectangle, again giving a disk. The intervals used at a bank are disjoint. Choose the reflection of the newly attached disk so that matched points can be joined in order by disjoint arcs through the rectangle. Empty positions require no arc. Contract all blue edges of each column. Retain one edge per red contact, keeping distinct contacts even with common ends.

Full rectangle contractions preserve planarity. The columns of each block appear together and in the same order in every list in which they occur. Two adjacent blocks are ordered in that list and hence all coordinates of one precede all those of the other. The leftmost coordinate of each block thus preserves strict increase and the side orientation. Deletion gives a subgraph. Using opposite sides at every intermediate vertex preserves the direction of a traversal. $\square$
