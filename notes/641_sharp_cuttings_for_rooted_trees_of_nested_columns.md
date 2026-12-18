# 641　每条子列只须贴在父列的一段上，允许任意分叉

2026-12-18 · [English proof](#english) · [同高的拆分](635_all_red_splits_of_aligned_full_columns_have_summable_conflicts.md#main) · [齐底阶梯](638_sharp_cuttings_on_histogram_components_by_nested_roof_prefixes.md#main) · [两次换轴](639_exponential_transfer_by_short_paths_in_several_ordered_tables.md#main) · [一条红弦](640_any_coarsening_of_the_selected_endpoints_on_one_red_side.md#one)

<a id="main"></a>

## 1　沿树向外，列可以任意缩短或断为多条

取 633 的曲面。一只分支有以下表示。根为整条长列，定一侧为左，它的左侧全部外露。每条列的右侧可以有若干孩子，各用自己的**整条左侧**贴在父列上连续的若干小边，所用小边两两不交。没有别的接触。所有未用的红小边外露，顶点按扇区读。允许相邻孩子的端点相接。左右仅指行的直通方向。称这类分支为列树。

**定理 1。** 任意列树分支上的全部余层与中间凸体可以合计用期望 $O(r^2+mp^3)$ 只四面体切完。开部两两不交，避开 $L$，各遇原输入至多 $n/r$ 张。可以同时包括 638 的分支，每个分支只处理一次。

两类分支的差别在于，638 从同一条蓝底向上走，向右的相邻列可以更高。这里从同一条红侧向右走，孩子只须贴住父列的一部分，孩子的上、下两端都可以落在父列中间。没有用交换两色后仍有同一抽样分布的假设。

<a id="schedule"></a>

## 2　一组行如何从左走到右，再从右合回左侧

把沿一条路高度完全相同且整侧相配的列压成一个节点 $A$。节点带一段连续行 $I$，从左数占第 $d+1$ 至第 $t$ 列，根的 $d=0$。沿每条行从根左侧走到该列末端，得到矩形
$$
                 K_A=[0,t]\times I .
$$
坐标表示格数。所有子节点带的行区间都是真子区间。在 $t$ 处把 $I$ 分项，继续到同一孩子的行合为一项，其余每条终止行各为一项。项数 $q_A\ge2$，因为列长至少二，只有一个整高孩子的情况早已合并。每项是一条极大行的终止或一个孩子，故
$$
        \sum_A q_A=\#\{\text{极大行}\}+\#\{\text{非根节点}\}.       \tag{1}
$$

先做孩子，最后做根。对子节点的归纳约定是从它所辖的每条极大行开始，右边新增的整列及后代全部做到终态，左边从 $0$ 到 $d$ 交出一张四角图。于是处理 $A$ 时，每一项在 $[0,t]$ 上已有自己的四角图。终止行用真实上沿，继续项用孩子交回的图。

* 按项数平衡二分，倒序执行，每次跨一条完整蓝边合并两项组。得到 $V_{K_A}$。
* 若 $d>0$，只沿 $d$ 作一次红拆，把 $[0,d]$ 的四角图交给父亲。右半块 $[d,t]$ 用 635 分到整列。根直接用 635。

这些都是 629 允许的操作。沿任一竖线所用区间从真实高度逐步降到终态，没有交叠。以下只须支付蓝并和每节点至多一次的单独红拆。对二分树中有至少两项的块 $K$，令 $X_K$ 含本次蓝并的完整闭层和新旧图。若是节点的最后一次蓝并，把紧随的单独红拆闭层和新图也算进来。将证明
$$
                     \mathbb E\sum_K e^{c\omega(X_K)}=O(N).     \tag{2}
$$

<a id="ends"></a>

## 3　右端哪一岸给出三条横线

记 $D$ 为 $A$ 的最后一列。沿它的右侧，紧靠上沿之下有同一只对岸格 $Q'$。每条本岸小边都与对岸的一条常规小边相配，因 629 删去的只有单格列，未配对的边也已在本岸截成单格。相邻小边在真折线上接续。对岸都沿同一条投影侧，且在同一排内。事实上两个常规片在该普通换面点入射同一条横弦。没有角或三面点；在同一只凸格上这条弦向内的延续唯一。由 621 的排定义即可。

因此在 $Q'$ 上，每项都是一条完整列。继续项是长列，终止行正对一条被删的单格列。每个项组的两个端和每个项间分界全是这一排选中的端点。特别是两端都落在 $D$ 内部时，仍有 640 的弦可用。

按 $K$ 的项数在 $[2^j,2^{j+1})$ 内分档。每档二分路径至多出现两次。给每次蓝并的两张旧图看它们在 $t$ 处的红弦。在一份 $A$ 内，同档这些区间有界重。对不同 $A$ 而言，所有这些右侧属于不同的最后整列。同一只 $Q'$ 的同一排侧上，本岸各整列所占开区间不交，因为贴着同一真实高度的同一侧只有一个邻格。同点按局部扇区计。故在整档可用 640 定理 1。

两条蓝边按来源分开付费。若在 $I$ 的外端，使用 $D$ 的两条 $\widehat f$，见 633。每档每个 $D$ 只付常数次。若在 $I$ 的内部，则是本节点两项的分界。这样的分界从 $0$ 至 $t$ 在全体节点中没有开部重用，同档二分内允许常数次。确实，后代只在其中一项内取**内部**分界，不会再选到该线。每一小段属于一对相邻行间的一个确定位置，从左回到根列也是唯一的。不同分支按空间局部重数计。故内部线用 615 式 (3)。由 640 和 629，每份 $X_K$ 的纯标记由蓝并的两个旧图支付，包括紧随的红拆。得到
$$
                 \mathbb E\sum_{K\text{ 在第 }j\text{ 档}}
                                      e^{c_0|G(X_K)|}=O(N).       \tag{3}
$$

<a id="read"></a>

## 4　中间横线只用一次

每份 $K$ 有三道横线，下端、合并线、上端。在 $t$ 处保住 $Q'$ 与对应三条端线。用 633 定理 2，同时在小表读回的概率有绝对正下界。用下列两种轴。

1. 小表中每只格每排的每条红侧各作一条有向轴，列所选端点。以 $t$ 处的合并点为首项，沿该侧分别读上下两端。
2. 三个点都是普通换面点。端点记录也在对应真面交段的轴上。由合并点沿真交段读到左端 $0$。这里根列的红小边外露，按 636 第 2 节在小表中保留这个位置及本侧极端列的红侧直线。

若本步还要作红拆，再在 $t$ 处读到的任一外端所用真交段上保留本节点**第一整列**的同一端点。具体地，在 $t$ 处的节点外端沿真交段回走到 $d$，在那里是第一整列的真端点。由 633 保住该列为小表的至多九列之并。对于这一步的额外走法，为免许多祖先重复走同一蓝线，**只走从 $t$ 到 $d$ 的新列部分**。不需从 $0$ 开始走。根不作这一步。

上下端及合并线在两条红直线间的位置由投影直线相交给出，高度由固定真面对给出。需要红拆时，$d$ 的直线也已知。因此全部 $X_K$ 都能读回。一组记录只供常数个实际对象，合并点给出这一对项的唯一合并，并且还有两条外端线可查。

第一类走法的重数已在第 3 节核对。第二类中每条合并线只用一次，因为它是二分树唯一一次去掉的分界。额外红拆只在本节点新占有的完整列上走，同一列只属一个节点。以上均按有界局部重数计。两类小表总长的期望都是 $O(N)$。由 (1)，第 $j$ 档的对象数期望为 $O(2^{-j}N)$。用 639 式 (2) 和 (3) 得 (2)。各步按 635 第 4 节切割，余下部分由 631、635 支付。$\square$

若从父列侧面进入的孩子还在本接触的两端以外伸出，右侧的项可能只占对岸列的中间一段。此时第 3 节的端点收费和第 4 节的查表需要分别处理。

<a id="english"></a>

## English proof

A column tree is a component of the surface of 633 with one root column, its whole left side exposed. On the right side of each column attach children using their entire left sides along disjoint runs of units. Unused red units are exposed. There are no other contacts. Endpoints of consecutive children may touch, with sectors read locally. Right and left follow the rows.

**Theorem.** All such components and the middle bodies together admit a cutting of expected size $O(N)$ into closed tetrahedra with disjoint interiors avoiding $L$ and meeting at most $1/p$ original labels each. One may include the components of 638 as well, processing each component only once. Both ends of a child can lie strictly inside its parent.

**Order of operations.** Compress paths of full-height matches to nodes. A node $A$ occupies columns $d+1,\ldots,t$ on a row interval $I$, counted from the root's left side, where $d=0$ for the root. The rectangle $K_A=[0,t]\times I$ includes its prefix back to the root. At $t$ each continuing child is an item. Each row ending there is a separate item. The count $q_A$ is at least two by compression and minimum column length. Its sum equals the number of maximal rows plus the number of nonroot nodes.

Process children first. Each returns a four-corner graph on its item extending from $0$ to $t$. An ending row has its true graph. Use a binary tree balanced by item count, merging bottom up across complete blue sides, to get $V_{K_A}$. If $d>0$ split at $d$ to return the left graph to the parent. Finish the full-height group from $d$ to $t$ by 635. At the root this last group occupies the entire rectangle. These are legal operations of 629. For each nonleaf binary block $K$ let $X_K$ contain the closed merger layer and the new and old graphs. Include the subsequent single red split and its graphs in the last merger of the node, when present.

**Ghost counts.** Write $D$ for the last column of $A$. Along its right side one opposite cell $Q'$ supplies the common true height. Every unit is matched with a regular unit before singletons were deleted. Consecutive opposite plates are in one chain on the same projection side. Indeed at each ordinary switch they continue along the same chord into the same convex cell, with no corner or triple point. On that side of $Q'$ each item is a full column, including the deleted singletons opposite the ending rows. All item boundaries are therefore selected terminals on one side.

Classify $K$ by its number of items in $[2^j,2^{j+1})$. Each descending binary path stays in a class at most twice. The right chords of the two old graphs thus have bounded depth for this class in each node. Distinct nodes use distinct last columns. On a fixed chain side of $Q'$ their open spans are disjoint by uniqueness of the immediate neighbor at true height. Count endpoint incidences locally. Apply 640 to those chords.

At an outer end of $I$ use the extended true segment of $D$ from 633, only boundedly often per class. At an internal item boundary use 615 (3). These internal boundaries from $0$ to $t$ have bounded spatial depth over all nodes, allowing bounded reuse per class in a binary tree. Descendants separate rows strictly inside a single item. Each unit between two rows has a unique continuation back to the root, and different components have bounded local incidence. By 640 and 629 the ghosts of each $X_K$ meet one of the two old graphs, including those of an immediate red split. The sum of their exponential moments in a fixed class is $O(N)$.

**Two ordered tables.** At $t$ preserve the opposite cell and three selected terminals for the bottom, merger and top lines by 633. Use each small chain side as an ordered axis with its terminal endpoints. Start at the merger point and read the two endpoints along this side. The same records at ordinary switches are also indexed on real pair axes. Along the merger line read the left point at $0$. The root has an exposed unit there, so 636 §2 supplies the position and the line supporting the left side.

In a merger followed by a red split, also read the first full column of the node on the axis of one outer end of $I$. Start at $t$ and go only as far as $d$. There its terminal endpoint survives by preserving that column as a union of at most nine consecutive small columns. This extra path uses only the node's own new columns. The root needs no such reading.

These constantly many retentions succeed together with probability bounded away from zero. Intersecting the projected straight lines and using the defining real pairs gives all corners, including those at $d$ when needed. A complete reading has bounded multiplicity by the unique merger at that division and local incidence. The chain walks have the depth already proved. Each merger line is used once, since the binary tree removes its division only once. Each extra walk uses full columns belonging to one node. Both tables have expected size $O(N)$. The expected number of blocks in class $j$ is $O(N2^{-j})$ by the sum of item counts. Apply 639 (2) to get
$$
                          \mathbb E\sum_K e^{c\omega(X_K)}=O(N).
$$
Cut the steps by 635 §4 and finish by 631 and 635. $\square$

An attachment using only a proper subinterval of a child's side can remove the opposite terminal at an endpoint. The pricing and the ordered readings then need separate checks.
