# 807　从整段红接触出发，把列树分成沿行走的部分和共底的余列

2026-12-19 · [English proof](#english) · [圆盘](328_linear_roof_filling_on_quadrangulated_disks.md#base) · [整排](641_sharp_cuttings_for_rooted_trees_of_nested_columns.md#ends) · [继续相配](653_weak_contacts_can_break_cycles_and_narrow_dominoes_can_be_removed.md#main) · [外露行](630_exponential_conflict_moments_on_both_end_states_of_the_roof_sweep.md#rows) · [下部](804_lowering_through_an_arbitrary_common_band_to_the_original_column_graphs.md#main)

<a id="main"></a>

## 1　把整列留在原图中

在 782 的输出中，分别看上、下端。每条原长列作一个顶点，沿红侧每一极大连续接触作一条边，保留重边，闭点按扇区计。以下取这张图的一切树分支，不要求孩子贴上自己完整的一侧。这里的树条件是 328 第 2 节的列接触树条件，比 641 的包含条件宽。

固定一分支，任取一列作根，先只取该列。其余每次从一条已取原列 $D_0$ 到仍未取的 $D_1$ 的边出发，称这条边上的完整接触区间为基边。给从 $D_0$ 到 $D_1$ 的方向一个局部的向外朝向。用下述规则一次收进若干**整列**。

* 将基边上的每一行穿过 $D_1$，再按同一行从每列另一侧直走，直到遇到真实外露红单位。把走过的各列收进本次。将实际走过的各行部分合称一片，称为行片。
* 在本次收进的一列上，走过的是一个非空连续区间 $I_D$。它以上、以下的剩余部分分别按共同的起始蓝线相连，取极大连续组，称为列片。每只列片从其基蓝线 $f$ 向外，直到各自原列的真实端点。
* 做完本次，再从所有已取与未取列间的边继续。根列自身暂单列处理。

**引理 1。** 上述分割覆盖整个树分支，每条非根原列只归一次，包含一段行片及至多两段列片。不同片只在边界相遇。每只列片是一条直通列串的同向部分，各列的基线 $f$ 都在原列严格内部。在它两头，紧邻相应红侧的对岸排都有选中端线 $f$，且允许是单格端线。

**证明。** 由 653 第 2 节，相邻原列在一行相配时，从这一行往两向，只要两列还都继续，相配就继续。将此行对齐，接触区间正是两个原区间之交。外行在一列沿另一侧进入下一列时，用此前走到的区间和下一列全区间相交。树上从基边到一列只有一条简单路径，行的直行不沿来边折回。因此得到的全部行恰成一个区间，走出去既不能再碰到已取列，也不能从别路返回，必须止于外露单位。收进各列以后，与未取子树的每一条边仍为整段原接触。

沿同一条被走过的树边，若相邻两列在行片以外还有接触，如在上方，那么两列的行片上端必相等。确实有上方接触时，下一列完整上端比当前行片上端更高，故通过这次取交时仍留住原上端。两边剩余部分均从同一蓝线开始。一个上端能在外侧接着延伸的邻列至多一条，因为紧贴这一端的行唯一。向内至多有一条来边，故这些余列只沿直通方向组成路径，另一端同理。

在一组余列的任一红侧端头，考察对岸。如果 $f$ 所在位置没有选中端线，对岸就在同一条列内部。它至少两行，是长列，且一行在 $f$ 内侧，另一行在 $f$ 外侧。内侧行在本次行片中。若越墙朝外走，该邻列收进同一次；若沿来路回去，它也是本次的上一列。两行都配上，就应属于同一组余列，除非这道墙是基边。基边时 $D_0$ 若两行都有，起始区间就不会停在 $f$。以上都是矛盾。邻排及其直通用 641 第 3 节。$\square$

<a id="count"></a>

## 2　行和接缝

设 $P$ 为原长列曲面的边界小边总数，$\mathbb E P=O(N)$。每只行片的基边长度等于它所走的行数，每行都在一条真实外露边结束，所用外露边不重复。列片基宽之和至多原列数的两倍。每道新红接缝都是一只行片的基边，每道新蓝接缝是一只列片的基蓝线。故全部片的周长和为 $O(P)$。根列按完整周长计也成立，它的每个非外露单位都给一只行片作基边。

每条原极大行至多包含一个根列段或列片行段，及至多两段行片。因为从每一段新红接缝的一侧出发，该行就一直走到旧外露边。两道这样的缝之间若有另一道，那一道的向外行走就会碰到其中一边。列片内部同一高度的极大连续行段全部保留。于是原极大行上的权重总价按 630 第 4 节只须复制常数次。

<a id="tree"></a>

## 3　一只行片内的区间树

从基边向外，把通过同一区间 $I$ 的相邻列压成一个节点 $A$。它是一串连续原列 $P_A$，区间全等。用 $X_A$ 表示从基边走到 $P_A$ 末端的完整列串，限在 $I$ 上时是一只矩形。最外侧的红边把 $I$ 分成**项**，每个继续的孩子占一项，其余每条终止行各占一项。即使单独一行也可能继续到一条原长列，此时保留这个孩子。

除只有一个终止行的节点，其余节点至少有两项。唯一孩子占满区间时已压缩。从基边到这里每次都只取交，各孩子区间严格缩小。所有项数之和为行片行数加非根节点数。由 641 第 3 节，内分界都是对岸排的真实选中端线。每个孩子在它的首列上，凡是相对母区间收进来的那一端，必为首列实际选中端线。根区间的每端来自 $D_1$ 或对岸 $D_0$ 在基边上的选线。

后文常从最远端倒着写列串，使行片基边为固定右墙，$P_A$ 的首列是它最靠近基边的一列。不能把一直继承而来的另一端当成这条首列的选线。

<a id="english"></a>

## English proof

### 1. Keeping the original columns

In the output of 782 take either roof orientation. Make the original long columns vertices and maximal continuous red contacts edges, retaining parallel edges and reading point contacts by sectors. We take every tree component, without requiring the whole side of a child to be attached. This is the column contact tree condition of Section 2 of 328. The containment assumption of 641 can be dropped for this decomposition.

Take any column as the root and take only that column initially. In each round, start on an edge from a taken column $D_0$ to an untaken one $D_1$. Call the whole contact interval the base. Orient the walk locally outward from $D_0$ to $D_1$. Take whole columns according to the following rules.

* Pass each base row through $D_1$ and continue straight through the opposite side of each column to an original exposed red unit. Take all visited columns in this round. Call the union of the traversed portions the row piece.
* In each column of this round the visited rows form a nonempty interval $I_D$. Group the remaining parts above and below separately into maximal strings along a common starting blue fold. Call these column pieces. They run from their blue base $f$ to the original far endpoints.
* Continue from edges between taken and untaken columns. Keep the original root separate.

**Lemma 1.** This partitions the component up to shared boundaries. Each nonroot column is taken once and consists of one row-piece interval and at most two column-piece intervals. Each column piece follows a straight-through string from a fold $f$ strictly interior to every participating original column. At each end of the string the immediately opposite run has $f$ as a selected terminal, possibly of a singleton.

**Proof.** By Section 2 of 653 two columns paired in a row keep pairing in either direction as long as both continue. The contact is their full intersection after aligning this row. At each next column intersect the current interval with its full interval. There is a unique simple path from the base to a column in the tree and straight rows never reverse on the incoming edge. The reached rows thus form an interval, cannot encounter a previously taken column or return by another route, and must end at an exposed unit. All edges to remaining subtrees are still whole original contacts.

Along a traversed edge, any additional contact above the visited interval forces the two upper endpoints of the visited intervals to agree. The next full interval extends beyond the current upper endpoint, which the intersection therefore retains. The remaining parts start at the same fold. At most one outward neighbor can continue through that endpoint by uniqueness at the adjacent row. There is at most one inward predecessor. Thus the groups are straight-through paths. Reverse ends for the lower case.

Consider the opposite bank at either red end of such a group. Without a selected terminal at $f$ it would lie inside a single column there, necessarily long, with a row on either side of $f$. Its inner row is reached in this round. Across an outgoing edge this takes the neighbor in this round, and across an incoming edge the neighbor is the preceding column of this round, except at the base. With both rows paired it would continue the same remaining group. At the base $D_0$ having both rows would contradict termination of the base interval at $f$. Use Section 3 of 641 for the neighboring run and straight continuation. $\square$

### 2. Rows and seams

Let $P$ count original boundary units of the long-column surface, with $\mathbb E P=O(N)$. Each row piece has base length equal to its number of rows, all ending at distinct original exposed units. The sum of column-piece base widths is at most twice the original column count. Each new red seam is a row-piece base and each new blue seam a column-piece base. The total perimeter of all pieces is $O(P)$, including whole root columns since every nonexposed root unit starts a row piece.

An original maximal row has at most one root or column-piece segment and at most two row-piece segments. From one side of every new red seam that row continues to an original exposed end. A third seam between two others would meet one of them on its outward walk. Inside a column piece we retain entire maximal consecutive row segments at a common level. The row estimates of Section 4 of 630 are thus used with bounded multiplicity.

### 3. The interval tree of a row piece

Compress successive columns carrying the same reached interval $I$ into a node $A$, a contiguous string $P_A$ of original columns. Let $X_A$ be the full string from the base through the last column of $P_A$. Its restriction to $I$ is rectangular. The outward red side partitions $I$ into items, one per continuing child and one per terminating row. A child can consist of a single reached row in an original long column. Keep that child.

Except for a node with one terminating row there are at least two items. A sole child occupying the whole interval was compressed. The child intervals strictly shrink by intersection. Total item count is the number of rows plus the number of nonroot nodes. By Section 3 of 641 all internal item boundaries are actual selected terminals of the opposite run. Each end newly restricted from the parent interval is an actual selected terminal of the child's first column. Each root endpoint is a selected terminal of $D_1$ or $D_0$ on the base.

We will often reverse the display of these strings, putting the base at a fixed right wall. The first column of $P_A$ remains the one closest to the base. An inherited endpoint need not be a selected terminal there.
