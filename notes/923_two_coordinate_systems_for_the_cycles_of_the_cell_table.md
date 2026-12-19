# 923　同一份环空间的红坐标和蓝坐标

2026-12-19 · [English proof](#english) · [两色配对](581_thinning_red_seams_by_splitting_only_the_ends_of_blue_contacts.md#main) · [行列计数](835_sharp_cuttings_with_bounded_cycle_rank_after_short_blue_contacts_are_removed.md#graph) · [整组](851_opening_a_blue_contact_between_two_original_stops.md#main) · [列图](894_an_ordered_forest_of_strips_gives_a_planar_acyclic_column_graph.md#main) · [整数价格](919_the_red_feedback_budget_equals_a_sum_of_unweighted_cycle_ranks_up_to_constants.md#main)

<a id="main"></a>

## 1　按小格分别画点

取完整的行列配对表。可沿 851 已经收成的整组作，每一行经过该组时暂按一格算。红邻接沿行，蓝邻接沿列，各自为路径，允许单点。一条红接触是同两列之间上下接续的极大段，蓝接触交换两色。内部接头的四个邻接构成一个四边形，只有通过这样的接头才把连续单位算成同一接触。使用每条接触内部的接续次序为路径的情形，实际表满足此条件。允许重边。

在小格中心图 $X$ 中，每只小格一个图点，每个邻接一条图边。用二元系数。记 $Z_1(X)$ 为各点偶度的边集空间，写
$$
       Z=Z_1(X)\big/\langle\text{全部内部接头四边形的边界}\rangle .
$$
对红接触 $c$ 把属于它的所有红边坐标相加，给出 $r_c$。对蓝接触 $b$ 类似记 $s_b$。每个四边形在所用的每条接触上恰有两边，故这些量在 $Z$ 上有定义。

**定理 1。** 红、蓝两份坐标分别给同构
$$
 Z\xrightarrow{\ (r_c)_c\ } Z_1(G_{\rm col}),\qquad
 Z\xrightarrow{\ (s_b)_b\ } Z_1(G_{\rm row}),                     \tag{1}
$$
其中两图分别把列、行作为图点，把红、蓝接触作为边。两图不要求平面，也不要求按带归组后无环。

**证明。** 先把蓝邻接路径各自收缩，暂留每条红单位。环空间到新图环空间是一一对应。事实上每根列内需用蓝边纠正的奇点有偶数个，树上有唯一纠正边集，从叶向内取即可。每个内部四边形此时成为同一红接触上相邻两单位之和。在一条接触的单位表上，此类向量恰给出偶数坐标和的全体向量。不同接触用不交的坐标。因此取商等价于按每道接触求和。列图中任一偶度集都可为每个入选接触任取一个单位再作蓝纠正，故得到第一份同构。交换两色得第二份。$\square$

<a id="open"></a>

## 2　开蓝缝后保留哪些向量

设把一批蓝接触 $B$ 整段打开，先保留全部单行列。原红接触被分为连续子段。之后还可删去若干整列，或在剩余表上删去红接触。

**引理 2。** 开蓝缝而尚未删列时，新环空间单射进 $Z$，像恰为
$$
                       \{z\in Z:s_b(z)=0\ (b\in B)\}.             \tag{2}
$$
旧红坐标拉回后是所有子接触坐标之和。因此若再对一批旧红接触 $F$ 删尽各自的所有子接触，所得环空间的像包含于
$$
             \{z\in Z:s_b(z)=0\ (b\in B),\ r_c(z)=0\ (c\in F)\}. \tag{3}
$$
若各 $c\in F$ 都未分段且未删列，则像为等号。删除整列和它的入射边只会缩小像。

**证明。** 未删列时行完全不动。行图恰删去 $B$，对其余蓝接触既不截短也不合并。以 (1) 的蓝坐标读出 (2)。它也由中心图的包含给出，因为每个余下的内部四边形原就在场。故红坐标确实是子接触坐标的和。在新列图用 (1) 的红坐标删除各子接触。无分段时恰强制所列原红坐标为零，有分段时逐项为零还可能强于和为零。最后删列为列图取子图。$\square$

<a id="mixed"></a>

## 3　有价的混合选择

在 851 的收组表上，允许选择的蓝接触恰跨一只整组。这种蓝开缝不使任何组间红接触分段。给蓝接触原宽度价格 $p_b=(1+\log |b|)^4$，不可选者取无穷价。红接触价格为 $h_c=|c|$。蓝宽按收组前计，红高按行计。取两色中可选坐标构成 $Z^*$ 的一组基，记最小总价为 $B_{\rm mix}$。所有红坐标张成 $Z^*$，故有有限解。

**推论 3。** 不去单行段时，开蓝缝、删红边后使列图成为森林的最小合计价正是 $B_{\rm mix}$。在实际构造中，即使先去单行段，也有三维切割上界
$$
                            O(N+\mathbb E B_{\rm mix}).            \tag{4}
$$

由 (3) 的等号，开缝后无环当且仅当所选坐标的共同核为零，等价于张成 $Z^*$。非负费用下可删至基。开蓝缝后若去掉单行段，只保留所选红边中仍在场的那些。用 918 的双端结论，即得 (4)。$\square$

这里选基时允许同一批中既有红又有蓝。仅按蓝带间的图边求森林，会漏掉红坐标已经分开的向量。

<a id="english"></a>

## English proof

Take a cell table with horizontal red row adjacencies and vertical blue column adjacencies, each color forming paths including isolated vertices. Whole groups of 851 may already be single columns. Adjacent units continue a contact precisely through internal four-way joints, along paths of successive units. Let $X$ have a vertex per cell and edges for the adjacencies. Over the binary field take its cycle space modulo the boundaries of the joint squares. Call the result $Z$. Sum edge coordinates along each red contact to get $r_c$ and along each blue contact to get $s_b$. Joint boundaries vanish in both systems.

Each coordinate system in (1) is an isomorphism. Contract the blue paths, retaining all red edges. A cycle in the resulting graph has a unique lift since the odd incidences in each column have even total parity and admit a unique tree correction. The squares now give the adjacent pair sums in each red contact, spanning exactly the even subspace of its units. Quotienting thus sums the coordinates per contact. Surjectivity follows by taking one unit per chosen contact and correcting along blue paths. Exchange the colors for the row graph. Planarity is unnecessary.

Opening whole blue contacts $B$ before removing singleton columns leaves the rows intact and deletes exactly these edges in the row graph. Thus the new cycle space injects with image (2). This map comes from inclusion of center graphs because retained joint squares were original squares. Each old red coordinate restricts to the sum on its new pieces. Deleting every piece of each contact in $F$ gives image contained in (3), with equality when these contacts are unsplit and no columns have been deleted. Removing whole columns only takes a subgraph of the column graph.

On the grouped table of 851 permit blue openings precisely for contacts spanning a single whole group, so intergroup red contacts are unsplit. Use prices $(1+\log |b|)^4$ with original blue width and $h_c=|c|$ with red row count. The red coordinates alone span $Z^*$. Before deleting singletons, the exact minimum price to reach a column forest by these mixed operations is the minimum price $B_{\rm mix}$ of a coordinate basis of $Z^*$. Indeed by equality in (3) the selected coordinates must have zero common kernel, and a spanning family can be reduced to a basis. In the actual construction deleting singleton segments only removes vertices and their incident edges. Pay only for the selected red edges still present and use the whole-group case of 918. This proves (4).
