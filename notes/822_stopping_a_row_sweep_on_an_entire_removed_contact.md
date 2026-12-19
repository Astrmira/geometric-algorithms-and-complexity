# 822　沿选定红接触打开成森林，行片到切口时整段停止

2026-12-19 · [English proof](#english) · [整排](641_sharp_cuttings_for_rooted_trees_of_nested_columns.md#ends) · [继续相配](653_weak_contacts_can_break_cycles_and_narrow_dominoes_can_be_removed.md#erosion) · [分片](807_row_sweeps_from_red_contacts_in_a_column_tree.md#main) · [列片新行](811_counting_intersecting_pairs_in_the_new_rows_of_a_column_piece.md#main) · [整树](819_the_three_dimensional_cutting_for_all_column_trees.md#main) · [补线](820_extending_the_column_tree_bound_to_broken_cycles.md#main)

<a id="main"></a>

## 1　只在组合图上删去接触

在 819 的原始输出上，取长列接触多重图 $G_0$。任选边集 $F$ 使 $G_0-F$ 为森林。只把 $F$ 中每道红接触的两岸解开，不动真面、格、选线及中间凸体，也不沿这些墙加单格。切口以原墙上的位置和相配扇区为准。后续所用的 $F$ 可以在看到整份样本后决定。

设原边界小边数为 $P$，记
$$
                    P_F=P+2\sum_{c\in F}|c|,
$$
其中 $|c|$ 为接触的行数。一条长列仍有完整两端。每条极大行按穿过的切口分成若干段，每段称森林中的一行。

在各棵树上仍按 807 取单独根列、行片和列片。行片每一行走到真实外露单位或已打开的接触。**到切口时不拆成逐行的终止项。** 具体在 807 第 3 节中，节点 $A$ 的行区间是 $I_A$，从基边到本节点末端的整串是 $X_A$，最外一列是 $D$。对 $D$ 向外一侧的每一条打开接触 $c$，将
$$
                     J=I_A\cap c,\qquad X_A\times J              \tag{1}
$$
在 $J$ 非空时作为一个终止项及其矩形，称为终止带。真实外露单位仍按各自单行作终止项。一个节点可以仅有一项，即使其中有很多行。

**引理 1。** 下列结论同时成立。

1. 分片覆盖每条原列，每条非根原列仅有一个行片区间和至多两段列片。各列片有一条公共严格内部基线 $f$，且至少在**朝向行片基边的一头**有合格的紧邻端线见证。各片、单独根列周长和及各节点总项数均为 $O(P_F)$。
2. 森林中每一行至多有一个列片或根列行段，另有至多两个行片行段。行片的每一行恰在一条终止带或一只真实单行终止项中。各列片照 811 在其新行上取极大连续串。
3. 每条终止带两端在 $X_A$ 内或紧邻各有 710 的见证。在全部终止带、列片新行及单独根列中，这些端点记录的使用重数有绝对上界。终止带数至多 $2|F|$。

<a id="proof"></a>

## 2　一个基线见证已经足够

**证明。** 没有切开的边仍为两整列的完整接触。807 的整列遍历、沿路取交和树上唯一性不变。发生在新外露红边的终止也只计入 $P_F$ 一次。不同列片按**保留**的边组成连续串。到一只列片朝向基边的首列时，考察从先前一列进来的那条边。它一定保留。若先前一列的整区间也跨过 $f$，两岸紧邻 $f$ 的配对必继续。若在基边，原基边就不应止于 $f$。否则先前一列同样留有基线 $f$ 的剩余部分，违背首列的选择。因此先前一列有实际端线 $f$。同一排覆盖所需全高，见 641。远离基边的一头允许被切口截住，那里不要求端线。811、815 中只在列片笛卡尔树的根和第一条链使用一次这个进入见证，皆可取朝内的一头。

在每条森林行内，沿新基边向外仍一次走到行端，故 807 第 2 节的三段计数不变。沿同一行片从基边出发的各行按离开位置分成各终止项。基边总长由森林行端支付，列片的总基宽至多原列数的两倍。所有终止项数至多基边总长，继续项总数至多收进的列数，得前两项。

终止带的端点若严格位于 $I_A$ 内，必是紧邻对岸列的端点，因为相配沿整接触不提前停止。若是 $I_A$ 的端点，从基边走到这里，第一次取得这个限制时有一条列的实际端点，在基边处也可来自起步以前一列。它在 $X_A$ 内或紧邻，710 可用。由 641，邻排覆盖整段，不要求所用的邻列也覆盖整段。

每条打开接触在一岸只能遇到该岸所在列唯一的行片区间，故至多一条终止带。内部端点按紧邻方向和行单位唯一确定。对从先前位置继承的端点，在一个行片内各终止项把基边分成互不重叠的行区间，故同一位置只用至多两次。每条原列只在一个行片里被收进，从基边对岸借用时同一端每侧每方向也只给一个相邻基边使用。列片基线按首列所用来边计，同一端每侧至多一个紧邻行单位。合并 811 的母停止列与孩子重数即得第三项。$\square$

<a id="cost"></a>

## 3　终止带的整图

以 $\mathcal E$ 表示 811 的列片新行和单独根列，再加入本篇的所有终止带，真实外露的单行可另计。用 $h_E$ 表示行数，令
$$
               N_F=N+\mathbb E\sum_{c\in F}|c|,\qquad
               N=r^2+m(r/n)^3.
$$
则对某个绝对常数 $c_0>0$，
$$
  \mathbb E\sum_{E\in\mathcal E}
    \left[h_E+\exp\!\left(c_0(x_E+\omega(V_E))\right)\right]=O(N_F).
                                                                    \tag{2}
$$
行数项由引理 1。对终止带，由任一端的见证以秩 $h_E$ 用 806。该见证若在外，就从端点转入紧邻列朝带内的第一行。再用 710 和引理 1 的有界重，按 811 式 (1) 的同一估计求和。其余图的证明不变。这里尚未取出非空终止带上从 $U$ 到 $V_E$ 的层。

<a id="english"></a>

## English proof

In the original output of 819 take any possibly adaptive edge set $F$ whose deletion from the column contact multigraph $G_0$ leaves a forest. Separate the banks of these entire contacts only in the incidence structure. Preserve the sheets, cells, terminals and cores. Locations and sectors on the original walls identify the cuts. Put
$$
                        P_F=P+2\sum_{c\in F}|c|
$$
where the length counts rows. Each old maximal row splits at the cuts into forest rows.

Use the isolated roots, row pieces and column pieces of 807 on the trees. A sweep ends at a truly exposed unit or an opened contact. At a node $A$ of Section 3 of 807, take its interval $I_A$, its full string $X_A$ from the base through the node, and the final column $D$. For every opened contact $c$ on the outward side of $D$ take the whole nonempty intersection $J=I_A\cap c$ as one terminal item, with **terminal band** $X_A\times J$. At truly exposed units keep the old single-row items. A node with one item can now have arbitrary height.

The pieces still cover the surface. Each nonroot column has one row-piece interval and at most two column-piece intervals. Each column piece has a common strictly interior base $f$ and an adjacent witness at least at the end toward the sweep base. Indeed the traversal and interval intersections in 807 use only entire retained contacts. At the first column of a column piece the incoming edge was retained. If the preceding column crossed $f$, the matching would continue. At the sweep base this contradicts its endpoint, and elsewhere the preceding column would belong to the same residual string. Thus the preceding column ends at $f$, and its run covers the required height by 641. The outward end can be a cut. Only one witness is needed at the entry to the root in 811 and the first chain in 815.

Within each forest row there are at most two row-piece segments and at most one segment of a column piece or root. Indeed from any new base the outward sweep continues to a forest row end, as in Section 2 of 807. The terminal items partition each sweep by exit from its base. The total length of all bases is paid by forest row ends, and the column-piece bases have total width at most twice the column count. Thus the sum of perimeters and the total number of items are $O(P_F)$, counting continuing items by the newly taken columns.

An endpoint of a terminal band interior to $I_A$ must be an actual end of the adjacent column, since the full contact continues whenever both columns do. At an endpoint of $I_A$ use the column imposing that bound along the path from the base, possibly the column immediately before the start. The record is inside or adjacent, and the run covers the required height by 641. Every opened contact meets at most one terminal band per bank since its incident column has just one row-piece interval. There are thus at most $2|F|$ bands. Interior endpoints have bounded use by incidence. Inherited endpoints are used at most twice per position in a sweep by the partition of its base into terminal intervals. A column belongs to just one sweep, and an end on the opposite bank of a base can be borrowed only for the adjacent unit in each direction. The same reasoning applies to the inward witness of a column piece. With the parent and child multiplicities of 811, all the endpoint witnesses have bounded use.

Add the terminal bands to the column-piece batches and isolated roots of 811, calling the collection $\mathcal E$. Put $N_F=N+\mathbb E\sum_{c\in F}|c|$, $N=r^2+m(r/n)^3$. Then
$$
 \mathbb E\sum_{E\in\mathcal E}
   \left[h_E+\exp\!\left(c_0(x_E+\omega(V_E))\right)\right]=O(N_F)
$$
for an absolute $c_0>0$. Use the row count just proved. For a band use 806 from either witness by rank $h_E$, entering the incident column in the first row if the record is adjacent. Apply 710 with bounded multiplicity and sum as in (1) of 811. The other graphs have the same proof as before. The volume between the true roof and a terminal band graph will be charged separately. $\square$
