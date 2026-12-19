# 730　从零厚边互报端点，给所有原长列一份归一化指数矩

2026-12-19 · [English proof](#english) · [零厚边](615_exponential_conflicts_per_projected_side_in_the_spatial_core.md#edge) · [带格](616_compressing_parallel_chords_between_zero_thickness_sides.md#bands) · [贯穿](621_extreme_fold_chords_survive_parallel_subdivision.md#hull) · [两头来源](705_starting_an_interior_scan_from_each_end_of_a_whole_column.md#read) · [平面格](722_pricing_retained_folds_in_one_fixed_planar_gap_by_the_ratio_of_counts.md#gap) · [边缘分布](725_exact_marginals_for_both_trees_and_a_relative_load_bound.md#theorem) · [归一化](727_normalized_directional_prices_from_two_readings_on_the_same_wall.md#main) · [互报](728_paying_for_two_end_records_when_the_lookup_length_varies.md#axis) · [梯形](729_reading_both_ends_across_parallel_subdivisions_of_a_trapezoid.md#main)

<a id="main"></a>

## 1　每列至少有一条可用的侧

对 633 的每条原长列 $D$，可以按下面规则选一条红侧。

* 梯形有直接墙红侧，取直接墙。两条红侧都是横侧时任选。
* 合并带格（含单只条格）中，从 705 的端线来源给两头各指一条侧。若指向同一侧，取该侧。若指向不同侧，任选一条。

沿选定侧向内稍作平移，以 $v_D$ 为沿侧的单位方向，按行进次序取内部真折线 $y$ 的相邻支撑梯度 $P_y^-,P_y^+$，高度符号照 723。给定固定输入、$A$ 和有向侧支撑及岸，预先给一份无原子概率测度 $\nu$。写
$$
       I_D(y)=(P_y^+\cdot v_D,P_y^-\cdot v_D),\qquad
       L_D=\sum_{y\ {\rm 内部}}\nu(I_D(y)),\qquad
       \sigma_D^*(y)=\nu(I_D(y))/L_D .
$$
仍约定零分母时权全零。

**定理 1。** 对这些列同时有
$$
    \boxed{\displaystyle
       \mathbb E\sum_{D,y}\sigma_D^*(y)e^{cF_D(y)}
                  =O(N),\qquad N=r^2+mp^3 .}                      \tag{1}
$$
允许在所有列预先作有界次初始截短，按截短后首末片重新归一化。使用具有处处正密度的测度时，每条剩余长列的内部总权恰为一。这里没有对原长列接触图的路径、分叉或圈提出条件。

每条侧给出的方向和两种朝向都可预先列出，同时用有读法的全部常数种选项。不允许在给定有向支撑后再按未知样本自由选测度。

<a id="zero"></a>

## 2　从带格一侧的任一蓝端读出同一条轴

只需处理带格 $Q$。其投影是两条直接墙与两条零厚边围出的四边形。在讨论的一端，所有内部真折线都跨两条直接墙。按 621、705，长列的端线不会是零厚边本身。分点起步时，627 给出相应侧及真定义对。对岸特殊片起步时，提供外缘的是梯形格，共用的墙为直接墙。622、727 给出该墙及真定义对。因而任意一头都有所指侧的本地读法。两头指向同一侧的情形已由 727 处理。

为每只带格固定其一条零厚边 $e$。它在空间是一段真实交线，见 615。固定 $A,S$，减半 $B$。除本地读法还要求保留 $e$ 的两张真支撑，框面常驻。在所指侧按 727 作向内的平移线。它足够靠近该侧，故横跨两条零厚边，并且从一条零厚边到另一条的整条开截面都在最靠本侧的原条格中。确实内部已删墙的端点在零厚边的开部，与所用红侧两端有正距离。对所有有限选择同时取足够小的量。

按 722 在这条平移线所在的竖直平面中取小表凸格。从蓝端折点往格内找，试两个方向。旧截面包含在此格内。平移线在 $e$ 的交点是两条保留真截线在相对内部相交的收缩点。取平移时可避开全部无关入射。原开部靠近它时被这两条线从上、下限制。故小表格在该方向**恰在此点终止**。更具体地，凸格在两条局部支撑直线的相应闭半平面内，它们的竖直间隔越过交点立即为空。于是只从本侧的起步就能在小表读出 $e$ 的真定义对，并用它们的交线和本侧原支撑在投影相交，求出原来 $e$ 在本侧的空间端点。

取每一对真实支撑的空间交线为一条轴，按 $x$ 排序。框边同理。小表上由上述读取给每份本地记录加上轴名和坐标。按同一轴、坐标、所指直接墙支撑及岸合并成位置，保留其中所有端线定义对。坐标重合时按支撑和岸以固定次序分开。实际所需的坐标只会有常数种直接墙入射。所有位置的记录总数期望 $O(N)$，因为每份本地读法只试常数种方向与端部入射。

<a id="charge"></a>

## 3　整带只付一次沿轴查找的距离

给定两样本，将两头指向不同侧且成功读出的列按所用位置对归类。对一只带格，其两侧的本地读法一律读上节同一条 $e$，所以只用一对位置。按 $e$ 给出的闭区间，在一条真交线上覆盖重数有绝对上界。可直接用 615 第 2 节。具体地，在开段的一般点，零厚侧对应实际两面之间的一个局部扇区。同一扇区紧靠此点没有另一只格能占据同一开部。端点处可分别取左、右极限，因为每一条所记边有正长度。合并相同位置对只会减小重数。

设两位置的记录数为 $m_i,m_j$。实际使用的列数至多 $C\min(m_i,m_j)$。确实每份本地读法只给常数个蓝端入射使用，分点由 627 的空间位置与读法确定，外缘小弦由 622、705 给出有界重数。每道蓝端在同一排至多供相邻两列。

按 728 第 3 节互报。由另一侧报告的定义对正是本侧所需的真定义对，因为蓝端贯穿整带。用原交线与本侧的平移截线求折点。成功读法上该点仍在同一小表凸格的上链上。这里没有沿内部各条已删墙逐个传送，也不用在小样本中复原原带格的合并过程。互报表的期望长度为 $O(kN)$，成功而所需查找长度大于 $k$ 的列数期望为 $O(N/k)$。

上述各项只在两端及所选零厚边上保留常数张支撑。保留任一内部折线的两支撑后仍成立，故由 728 得带格部分的 (1)。梯形由 729 给出。固定次截短同 728。$\square$

<a id="path"></a>

## 4　对一般列路径还需要什么

把 (1) 的正权加入 725 的可用记录。于是 724 的每个树节点都能使用它的任一列，内部每个位置都能取得正权（用正密度），每列总供给一。若 $\rho_{D,y}$ 为分给该列内部位置的总质量，费用按
$$
             \sum_{D,y}\rho_{D,y}
                    \log^3(2+\rho_{D,y}/\sigma_D^*(y))
$$
计，选中端线仍用单位权。任意路径上的条件是要在两棵树的顺序约束下把这个量与端线费用的和压到 $O(N)$ 的期望。

例如 727 第 4 节中各块可用同向平行侧的情形，现在两头来源可以不同，合并带格也允许。公共带若只占很小的相对斜率质量，直接选一条共同线仍可能贵。逐列有一整份概率本身不保证可按树序使用。

<a id="english"></a>

## English proof

For a trapezoid use the choice in 729. In a merged strip, including a single strip, assign each terminal crease a supplying side according to 705. Use that side if both assignments coincide, and either side otherwise. For the oriented unit direction $v_D$ on the chosen side put
$$
 I_D(y)=(P_y^+\cdot v_D,P_y^-\cdot v_D),\qquad
 \sigma_D^*(y)=\nu(I_D(y))\big/\sum_{z\ {\rm internal}}\nu(I_D(z)).
$$
Use zero for a vanishing denominator. The atomless law can depend on the input, $A$, the oriented side line and bank as in 727.

**Theorem.** For all original long columns, with no restriction on the contact graph,
$$
              \mathbb E\sum_{D,y}\sigma_D^*(y)e^{cF_D(y)}=O(N).
$$
This includes bounded initial trims followed by renormalization. Every remaining long column has total weight one for a law with positive density everywhere.

By 729 only merged strips remain. Their two red sides are direct walls and the two remaining boundary edges have zero thickness. Every internal crease traverses both walls by 621. Neither terminal crease of a long column is a zero side. For a start at a mark, 627 provides the side and support pair. For an opposite special panel the providing cell is a trapezoid sharing the direct wall. Apply 622 and 727. Thus each end has a local reading. If the sides agree use 727.

**A common axis from independent starts.** Fix one zero side $e$ per merged strip, lying on a true intersection line by 615. Thin $B$ and retain its two supports in addition to the local readings. On each supplying side take the inward parallel offset of 727. The entire open section between zero sides lies in the original strip next to that side. Indeed the endpoints of every removed internal wall are strictly inside the zero sides. The offset can be chosen sufficiently small for all finite possibilities.

Form the pilot polygon of 722, starting below the retained terminal vertex on the offset. The old open section lies inside. At the point where the offset meets $e$, two retained true sections cross in their relative interiors, one constraining the polygon from above and the other from below. Avoid all accidental incidences in choosing the offset. The polygon ends exactly at this point in that direction, since the vertical gap between the two supporting lines is empty immediately beyond. Trying both directions reads the support pair of $e$. Intersecting its projected line with the original side line recovers the actual spatial endpoint on that side.

Index an axis by the true support pair and order by $x$, including frame edges. Group local records by axis, coordinate, wall line and bank, retaining all the terminal definitions at a position. Ties are ordered consistently, with bounded wall incidence at required positions. The expected total number of records is $O(N)$ since each local reading has only boundedly many options.

**Transmitting a list.** For successful columns with different supplying sides use the same zero edge throughout their merged strip. Thus each strip uses one position pair. The corresponding closed intervals have bounded multiplicity on the axis by 615. At a generic interior point the two true faces determine boundedly many incident sectors, each with disjoint open cells. At endpoints use one-sided limits from the interiors of the positive-length segments. Identifying identical pairs only lowers the multiplicity.

For a pair of positions with $m_i,m_j$ records, at most $C\min(m_i,m_j)$ columns use the pair. This follows from bounded use of a local reading in 622, 627 and 705 and at most two neighboring columns per terminal crease. Exchange the records as in 728. The reported support pair also defines the intended crease at the receiving side since it traverses both walls. Its intersection with the offset gives the desired vertex of the same pilot polygon. The expected list size is $O(kN)$ and the expected number of successful columns requiring more than $k$ is $O(N/k)$. All required retentions remain valid when two more internal supports are kept. Apply 728, including its trimming argument. $\square$

In 725 every internal position now has a positive weight under a law with positive density, for a total of one per column. The remaining path question is to respect both tree orders while bounding the expected sum of $\rho\log^3(2+\rho/\sigma^*)$ and the analogous terminal charges by $O(N)$. A common band can still have small relative slope mass.
