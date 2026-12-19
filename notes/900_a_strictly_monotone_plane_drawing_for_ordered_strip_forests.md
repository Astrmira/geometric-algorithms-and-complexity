# 900　条带森林的列图可使每道有向边严格向右

2026-12-19 · [English proof](#english) · [按表合并](894_an_ordered_forest_of_strips_gives_a_planar_acyclic_column_graph.md#main) · [真实交段](895_true_strip_adjacencies_after_opening_blue_contacts.md#adj) · [实际费用](896_a_cutting_bound_from_serial_routes_in_the_column_graph.md#price) · [同起讫的两路](901_intersecting_directed_lenses_and_minimal_witnesses_in_a_monotone_drawing.md#main)

<a id="main"></a>

## 1　保住左右侧，并把定向画出来

有向图的**单调平面画法**指平面无交叉画法，每条弧的横坐标沿弧严格增加。这是将 upward planar drawing 的前进方向选为向右。顶点用点，允许平行边。仅有平面性和无环定向时，不能在证明中自行假定给出了这种画法。

**定理 1。** 在 894 的两条条件下，保留其中按表给出的左右侧及红边方向，可以给列图一份单调平面画法。允许 894 的整侧矩形收组与删列。画法可以用有理折线实现，点数和坐标位长都对原表总长为多项式。

<a id="draw"></a>

## 2　先用竖段表示列

**证明。** 先考虑没有收组的情形。将每条带画成一张水平表。逐树选根，给子带选左右朝向，使指向同一父带的配对保序。另选上下朝向，使接父带的岸面对父带。翻转左右与翻转上下可独立进行。先作一棵树，给根分一只开矩形，在中间高度排上互异的格心，按表从左到右，画同一行内相继格心的水平红边。

递归中，当前表有一只开矩形，当初划给它时其中没有其他图。当前表位于其中间高度，连向父表的竖线只从亲近父表的半边进入，止在配对格心。处理一只子带时，在相应岸选一个开横区间，包含从首个匹配格心到最后一个匹配格心的闭区间，闭包仍在本表的横范围内。同岸各子带选出的开区间闭包互不相交。若在面对父带的一岸，还要使其闭包避开连向父带的整段格心范围。这些都由 894 条件 2 保证，只有一个配对位置时也有正余隙。

在这个横区间和相应开半高的乘积内安排子带。与父带配对的格心横坐标已定，其他格心可按次序插入，包括首尾余隙。新列的横坐标与此前所有别列都取不同。配对格心正上、正下对齐，逐对以竖线相连。该矩形内未放入子带的更早图只可能有上一层接线，已被横区间的要求避开。子带以后分给孙带的矩形，同样不会碰到这些新的接线。对所有子树递归。

蓝竖线由此不交，也不穿过任何红边的相对内部。每列是连通的竖段或一点，因为每格在同一方向至多接一条蓝边。列内不会回到同一张表。所有红边已经严格朝右。不同树分配不交的开矩形。

<a id="shrink"></a>

## 3　竖段缩成一个点

对每段红接触只留一条水平红边。每列用足够窄的矩形包住，端部留一点空隙。矩形之间横向不交，只遇到与本列相接的红边，且入边从左边进入、出边从右边离开。有限性及不相关闭线段互不交保证可以这样做。去掉框内旧图，把左右两侧各交点直连到同一个内点。每一侧上交点互异，各直段只在内点相遇。每条新边随方向仍严格向右。

若要收整高相配的矩形块，在第 2 节之前将每行中属于该块的连续格换成一格。同一块的各列经过相同的表，且在每一层共同向下一层配对或共同停止。这是整侧相配的要求。配对在换格后仍是部分双射，保序关系及不同邻带使用范围的分离都保留。余图接触按块的两条外侧读，故可在换格后的表上使用前两步。最后删列只取子图。

坐标可先用有理数，按两数之间的中点反复插入，需要避开已用横坐标时在相邻的两个已有坐标之间再取中点。开矩形的界线也可用相同规则。在收缩前将所有横坐标和纵坐标分别按秩改为相异整数，保持等号。这不改变水平、竖直线段的相交关系。最后用小于 $1/3$ 的固定有理余隙即可取收缩框，得到所述规模。$\square$

此处的横坐标只在列图上使用，与真实三角形在原空间的位置无关。

<a id="english"></a>

## English proof

Under the two hypotheses of 894 the column graph admits a crossing-free drawing in which every directed edge strictly increases in the horizontal coordinate, with the same left and right sides and directions as in 894. This is an upward planar drawing with the forward direction chosen horizontally. Parallel edges, the full-height rectangle contractions and column deletions are allowed.

Root each strip tree. Choose the horizontal orientation of each child list so that the matching to the parent preserves order. Independently choose the vertical orientation so that its attaching bank faces its parent. Reserve disjoint open rectangles for the roots and draw each root list in order at the middle height of its rectangle. Draw horizontal red edges joining consecutive centres of the same row.

In a strip rectangle the only previously drawn links to this list arrive vertically from the parent side and end at matched centres. Give each child an open horizontal interval containing the closed span of its matched centres on the parent list. Use disjoint closures within a bank and keep them inside the current horizontal range. On the bank facing the parent of the current strip, also avoid the closed span of the matches to that parent. This is possible by condition 2 of 894 even for singleton spans. Give the child the product of this interval with the open half of the rectangle on the required side.

At mid-height of the child rectangle the matched centres already have horizontal coordinates in order. Insert the other centres in the remaining gaps, including the end gaps, avoiding coordinates of all earlier distinct columns. Draw the matches vertically. Earlier links cannot enter this child rectangle by the choice of interval. Subsequent rectangles on the attaching side will avoid the new links in the same way. Recursing produces disjoint columns drawn as vertical segments or points. Each cell has at most one link in each vertical direction and each column occurs at most once per list. No vertical link crosses a horizontal red edge.

Keep one horizontal edge per red contact. Surround each column by a narrow rectangle extending just past its ends, with pairwise disjoint horizontal ranges and meeting only incident edges. Replace the portion inside by straight segments from the contact points on the left and right sides to one common interior point. Contact points on either side are distinct. Each fan has disjoint interiors and every edge still goes strictly to the right.

For a full-height rectangle contraction first replace its consecutive cells in each list by a single cell. The columns visit the same lists and either continue together to the next list or stop together, by the full-side hypothesis. The partial bijections, their order and the separation of neighbour spans persist. Apply the construction to these lists and delete any unwanted columns last. Midpoint insertions among existing coordinates suffice. Before shrinking the vertical segments replace both coordinates by their integer ranks, respecting equalities. Incidences of the horizontal and vertical segments persist. A fixed rational margin less than a third then suffices, giving polynomial size and bit length. $\square$
