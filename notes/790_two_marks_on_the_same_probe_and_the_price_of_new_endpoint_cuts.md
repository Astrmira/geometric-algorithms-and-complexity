# 790　恢复前只标两头，新增竖切按到第一处的名单支付

2026-12-19 · [English proof](#english) · [格内质量](788_mass_on_corners_after_inserting_the_missing_chords.md#main) · [两张先验表](782_two_independent_reserves_and_direct_signals_at_corners.md#two) · [合并带](730_normalizing_every_column_by_reading_the_zero_sides_of_merged_strips.md#zero) · [成批互报](728_paying_for_two_end_records_when_the_lookup_length_varies.md#axis) · [端切](739_common_scans_with_finite_segments_and_persistent_endpoint_cuts.md#clip) · [状态概率](770_deletion_certificates_for_posts_with_unknown_sources.md#restore)

<a id="main"></a>

## 1　同一条探针上的两个标记

采用 782 的分割、端线、两套先验表和 770 的联合抽薄。每条实际长列 $D$ 有 $h_D\ge2$ 行，属于一只格的一排。为这列预定一条探针，依 782 取微移。

* 切开格有直接红侧时取直接侧，否则取一横侧。
* 子带的两端线若都能从同一侧报告，取该侧。否则每头分别使用它的来源侧，任选其中一条作探针。

**引理 1。** 给每种先验和 $j\ge1$，可列期望长度至多 $C e^{Cj}N$ 的带标记顶点表，$N=r^2+mp^3$。每条长列有一次同时读出两头的成功事件，任意固定常数份读法及额外的固定常数张真面可同时以统一正概率保留。其中成功但超限的长列数期望至多 $C e^{-c j}N$。成功又未超限时，两头在同一先验平面格 $P$ 的上链上都有标记。下端对称。

保留列内任一指定真折线的两支撑后，其交点 $t$ 也是 $P$ 的真顶点。两头、$t$ 以及列内其余能保留的真折点，在恢复后的平面细分中处于同一只闭格。在这只格内两头之间的先验上链顶点数至多 $h_D-1$，不论原来先验格上共有多少折点。

**证明。** 切开格和子带两头同侧可报时用 782 第 3 节。两横侧若有一头只能先在另一侧读到，再用 729 第 4 节沿该端线报到指定侧。这里保持本格的平行细分，走过的小条按 780 第 5 节和 729 引理 3 求和。781 第 4 节保证这种排的端线总数在每格有常数界。给这一步也设 $\lceil e^j\rceil$ 的限长，超限期望仍为 $O(e^{-j}N)$。每个成功标记在预定微移线上用局部下方的格。先验平面格按 722 构造，用先验真面、所有先验原边的端切以及固定框。取 739 的完整端切，至第一张其他 $A$ 面。以后放回时加入真截段及可能新增的端切。在原格开部没有这些截段和贯穿端切。子带中探针一直在紧靠外侧的第一只条格内。因此实际横截面在一只先验格中，也在一只恢复后格中。保住折点支撑时，靠近折点的两片均留在上沿。反过来，一处先验上链真顶点若仍在这只恢复后格中，必是恢复后上沿的真顶点，因为约束只加不撤。探针在两头之间只经过 $h_D$ 片。

余下的子带在两侧各有一头的本地报告。用 730，从每侧的成功记录在先验截面中读出同一条零厚边的真支撑对及探针微移以前在该边上的位置。需要保留零厚边支撑。原带在内墙处缩短后两条零边仍沿原直线，外侧紧邻的条格仍跨两条零边。收缩点在所用微移处由两张真面相夹，另一张新平行横切不会改变先验**平面格**的这一限制。

先在 782 以参数 $j$ 列位置。按零边轴合并同位置的读法，记各位置的记录数为 $m_i$。对实际使用的两位置 $i,i'$，把期间记录总数除以 $\min(m_i,m_{i'})$，向上取整。比值乘以这一对位置上两头都成功入表的实际列数，至多为期间记录总数的常数倍。因为每份本地记录在大表上由入射给出有界个端线。沿零边，合并同一只子带以后区间有界重，见 730 第 3 节。故这些列的比值和期望至多 $C e^{Cj}N$。取 $k=\lceil e^{(C+1)j}\rceil$，去掉比值大于 $k$ 的成功列，期望至多 $C'e^{-j}N$。在先验表上按 728 第 3 节把全部比值至多 $k$ 的位置互报，只把定义对送到对方侧，不作两边定义对的笛卡尔积。表长只多 $O(k)$ 倍。先前 782 的超限按一端最多两列计入即可。$\square$

<a id="endpoint"></a>

## 2　可能新增的端切单独处理

固定先验表和一个标记。在本格 $P$ 中沿探针正反两向分别列出所有可能贯穿的端切。只查先验里尚未出现的标号，每标号在该方向上只保留第一处。查到第一张在大表中至少恢复为纯标记的标号即停。以 $H$ 为两向停止前不同标号数乘 $p$。

**引理 2。** 每份事前标记均满足
$$
              \mathbb E(e^{cH}\mid\text{先验})\le C.               \tag{1}
$$
若大表的两端由引理 1 保住，则在先验格内、两标记横标之间会新增贯穿端切的未入样标号，其 $p$ 倍总数至多是第一头的 $H$。

**证明。** 端切是否贯穿给定先验格，只用原边位置、$A$ 及局部入射。由 770 第 3 节，给定先验以后每个先验未入样标号恢复为至少纯标记的概率至少 $3p/8$，各标号独立。这给每向停止前的几何尾，两向用柯西合并。在实际两端之间通过 $P$ 的任何端切都会切进实际开格，因此不能有这样的恢复。微移避开实际换面与端切的无关巧合。故上述标号全在停止以前。$\square$

<a id="both"></a>

## 3　任意附加直弦的后表质量

在先验格 $P$ 中，标记所有第一节列出的上链点。对每个大状态，取真截段及其端切、纯标记的端切。每只细格为凸开格。每处先验真顶点属于唯一一只细格的闭包，这里只取由两实际支撑给出、在两边均有上片的普通换面，微移排除所有可能新增标号通过这些点。旧约束和关联按单侧取格。引理 788 的平面图证明仍成立。具体地，可先按竖切分条，每条内的所有其余截段都是整弦。各条之间的格相互分离，格内连接两个上链点的线段都留在同一竖条及同一组半平面中。总质量按整只 $P$ 上的标记计，不能给每条竖条另加常数。

对原测量列 $D$ 上一个 $t$，先剔除第 2 节的新增端切及所有在两端或 $t$ 实际取等的标号。无关标号取等已由微移排除。其余每张加入真面后，在两端横标间要么不给出切口，要么在 $P$ 的该条内用完整直弦切。因而凡支撑在 $t$ 上方的均可用 788 第 2 节，分至多两批，放回任何一批中的任意子集后，
$$
                            \mu_{\rm 后}(t)\ge1/h_D .             \tag{2}
$$
同样适用于与一固定端同侧的任何一批。两端初始只需各自入表，无须先验表给出它们的配对。这里所说的无关取等只在预定探针的三个实际高度点检验，不在整道空间折线上检验。

<a id="english"></a>

## English proof

### Two marks on the same probe

Use 782 and the joint thinning of 770. For each long column $D$ of height $h_D\ge2$ fix one shifted probe. In a cut cell choose a direct red side when present and otherwise one transverse side. In a subband, if both ends can be reported locally from the same side use it. Otherwise use the two local reports and choose one of their sides for the probe.

**Lemma 1.** For either prior and $j\ge1$ there is a table of marked vertices of expected size at most $C e^{Cj}N$, $N=r^2+mp^3$. Success for any bounded number of specified columns and additional real supports holds jointly with uniformly positive probability. The expected number of successful columns over the limits is at most $C e^{-cj}N$. On success within the limits, both ends are marked on the upper chain of a single prior polygon $P$, with the lower version by reflection.

Keeping the supports of a specified internal fold makes its intersection $t$ a prior vertex as well. The ends, $t$ and all other retained folds of the column share a closed cell after restoration. At most $h_D-1$ prior upper vertices belong to this cell strictly between the ends.

**Proof.** Use Section 3 of 782 for cut cells and reports on one side of a subband. With two transverse sides a report may first reach the other side. Continue along the terminal to the designated side by Section 4 of 729. Retain the parallel subdivision of the home cell. Section 5 of 780 and Lemma 3 of 729 bound the sum of the lengths since there are only constantly many such terminals per cell by Section 4 of 781. A limit of $\lceil e^j\rceil$ for this additional trip also loses $O(e^{-j}N)$ in expectation. On the prescribed shifted line take the cell locally below each successful vertex. Construct prior polygons as in 722 with prior real segments, prior edge cuts to the first other $A$ surface and the frame. Restoration adds segments and possibly more vertical cuts as in 739. They do not enter the original open section. In a subband the probe stays in its first strip. The actual section therefore lies in one prior cell and one restored cell. At a retained switch the two incident panels still constrain the roof. Conversely a prior true corner still in this restored cell must be a corner of its roof by inclusion. The actual probe has only $h_D$ panels between the ends.

For a subband with reports on opposite sides, retain the two real supports of one pinched side. As in 730 read that same axis and the position before shifting from each local report in the prior section. The zero sides remain collinear after shortening a band and the first strip still joins them. Both supports constrain the shifted pinching point even in the prior planar polygon. Additional parallel spatial subdivisions do not enter its definition.

Use 782 with parameter $j$ to list positions. On each zero axis group local reports at the same position and write $m_i$ for their number. For two used positions $i,i'$ divide the total number of records between them inclusively by $\min(m_i,m_{i'})$ and round up. The product of this ratio and the number of actual columns reporting both ends there is at most a constant times the inclusive count, since each local report has bounded actual incidence. Intervals have bounded depth after combining equal subbands by Section 3 of 730. Thus the expected sum of ratios is at most $C e^{Cj}N$. Discard ratios above $k=\lceil e^{(C+1)j}\rceil$, losing at most $C'e^{-j}N$ successful columns in expectation. Transmit all defining pairs to the opposite sides at ratios at most $k$ as in Section 3 of 728. The table grows by only $O(k)$ without taking Cartesian products of defining pairs. The earlier losses in 782 count at most two columns per end. $\square$

### New endpoint cuts

Given the prior and one mark in $P$, list all possible spanning endpoint cuts in each direction. Consider only prior absent labels, retaining only their first cuts in that direction. Stop at the first label returning at least as an edge mark. Write $H$ for $p$ times the number of distinct labels strictly before the stops in either direction.

**Lemma 2.** Each prior mark satisfies
$$
                  \mathbb E(e^{cH}\mid\text{prior})\le C .
$$
For two retained ends as above, all absent labels that would add a spanning cut between the two probe abscissae have weight at most the first mark's $H$.

Indeed spanning is decided by the edge, $A$ and the prior polygon. By Section 3 of 770 each prior absent label has independent probability at least $3p/8$ to return at least as an edge mark. Apply a geometric tail in each direction and Cauchy–Schwarz. Any such spanning cut between actual ends would enter the actual open section. No such label has returned, so all precede the stop. The shift avoids unrelated endpoint coincidences. $\square$

### Using the final mass with finite segments

In $P$ mark all listed upper vertices. In the final state add real segments with endpoint cuts, and the cuts of pure marks. Each open cell is convex. Use ordinary prior switches of two actual supports with a panel on each side. Generic shifting avoids incidence with any newly added label there. Use the appropriate one-sided cell at fixed incidences. The planar proof in 788 applies. Indeed first split by the vertical cuts, after which the remaining segments are chords in each strip. Joining vertices of one cell stays in its strip and half-planes. Apply the graph count in the whole polygon, with no extra constant per strip.

At an internal $t$ discard the new endpoint cuts of Lemma 2 and any equality at an end or $t$ itself. Unrelated equalities there have been avoided by shifting. Any remaining inserted face either imposes no cut between the two abscissae or uses a complete line constraint in that part of $P$. Those above $t$ can be split in at most two batches by 788. Inserting any subset of either gives
$$
                            \mu_{\rm final}(t)\ge1/h_D .
$$
The same holds for a batch sharing the sign of $t$ at one fixed end. The two marks need not be paired in the prior. The generic equality exclusions concern the three points on the probe only, with no exclusion of intersections along whole spatial folds.
