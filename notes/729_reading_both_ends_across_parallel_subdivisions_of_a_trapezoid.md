# 729　梯形两头隔着平行切口时，沿端线读回指定侧

2026-12-19 · [English proof](#english) · [整墙](616_compressing_parallel_chords_between_zero_thickness_sides.md#main) · [横标](620_slicing_all_interior_roof_vertices_without_a_moment_loss.md#main) · [小梯形](622_reading_one_subchord_on_the_smaller_real_sample.md#domain) · [分点来源](627_recovering_the_first_roof_changes_from_boundary_points.md#read) · [配对](628_pricing_unmatched_sides_across_two_different_vertical_intervals.md#local) · [保留分点](633_preserving_a_long_column_and_charging_both_extended_blue_ends.md#marks) · [对岸](652_trimming_both_ends_of_every_column_preserves_the_cutting_estimates.md#source) · [同墙](727_normalized_directional_prices_from_two_readings_on_the_same_wall.md#cases) · [可变长度](728_paying_for_two_end_records_when_the_lookup_length_varies.md#main)

<a id="main"></a>

## 1　结论和方向选择

采用 620 的非条格切出的梯形，含三角形退化。一道红侧只有两种可能，一是实际原边下方或上方的直接墙，一是 $x=$ 常数的侧，称为横侧。考察 633 中这些梯形的所有原长列 $D$。

**定理 1。** 有直接墙时，任取一条直接墙红侧。两侧均为横侧时，任取一条横侧。各侧按 727 取方向、无原子测度及归一化折线权。在这些选择下，
$$
         \mathbb E\sum_{D,y}\sigma_D^*(y)e^{c F_D(y)}
                    =O(N),\qquad N=r^2+mp^3.                      \tag{1}
$$
其中 $F_D(y)$ 是 723 的实际价格。允许固定上限的初次截短。这里不要求两道蓝端从同一条墙发出。

<a id="cross"></a>

## 2　沿一条横侧，真正改变对岸的次数有常数界

在竖直方向选定后，列出原边投影直线及任意两张支撑面的交线投影，含外框，重线合并。另记原顶点、原边与其他面的交点及三面点的投影。对有限集合可使不同的上述投影点及所有不同的两线交点有不同的 $x$，并使列出的直线都沿 $x$ 严格单调。仍可同时满足 611、620 的一般位置。因而在任一 $x=x_0$ 上只有至多一个这样的特殊投影位置。与后来平行切口相交得到的人工角没有列入这份有限集。

**引理 2。** 在任一梯形的一条横侧上，按 633 每端只保留 $O(1)$ 个分点。每只梯形内两条红侧都是横侧的长列数有绝对上界。

**证明。** 在横侧的开投影内删去上述特殊位置。逐剩余开段看真上下界之间的相对开侧面，即
$$
         x=x_0,\quad y\in J,\quad L_Q(x_0,y)<z<U_Q(x_0,y).
$$
它连通。把支撑在 $x=x_0$ 上的横墙和切口暂时忽略。在这片开侧面上没有真面。若有，则该真面在高度有正余量处向本岸继续，进入开格。唯一可能只向另一岸继续的极端投影横标会落在原顶点，已删去。

同样，填满的直接墙不能出现在开侧面的内部。实际边上的一块直接墙在此高度若横穿该侧，就沿原边向本岸进入开格。具体说，直接墙投影的 $x$ 严格单调，原边的端点、与真面相交、与别的原边在投影相遇均已排除。固定 $A,L$ 的完整竖切沿本边在这里没有间断，截停它的真面若在所取开高度内，已违反上一段。若所取高度恰是原边自身，边也向本岸继续。这里本岸是由整墙非条格切出的梯形，内部没有任何删去的带内墙。

因此在这片连通开侧面向对岸作局部延续，总是同一只邻格。可先在整墙格中延续，其余横墙、切口均与本侧平行，有限条之中可取足够薄的邻域。每一点向对岸的小半邻域给出唯一局部读数，这个读数局部常值。带格合并只会去掉内部隔断。靠近上沿或下沿的读数也相同。沿一段真原边终止的情形不能出现在横侧开段，因为原边不平行于横侧。这里仅排除了对岸改变，允许上沿本身有很多普通换面。

633 第 1 类分点除两端外至多落在刚删的那个位置。第 2 类按上段也只能在那里发生。因此只需常数个分点。每个分点至多给出两方向前两次换面。每个分点间的对岸固定，余下未配对小边只能正对这只邻格的特殊片，见 628 第 2 节。按 620、621，单格的特殊片总边数有常数界。若两侧均为横侧，两头来源因而总共只有常数份，加上本格原外缘也一样。$\square$

<a id="strips"></a>

## 3　一条原外缘在新表中经过多少个小梯形

只减半 $B$。设大梯形 $Q$ 有 622 第 2 节的投影保留条件，故沿整个开投影有若干小梯形。每只所用小梯形 $P$ 的**全部开投影**是 $Q$ 在一个子横标区间上的截取。旧开高度在新开高度内。

取 $Q$ 上一道上端真折线 $t$，两支撑均保留。只数与 $t$ 开投影有正长相交的这些 $P$。在所交的开段内，$P$ 的真实上界等于 $t$ 的高度。因为紧贴该高度下方的旧开高度仍在小格中，而两张真支撑仍限制小格。

**引理 3。** 给定两份样本，任一小梯形 $P$ 在上面的计数中只能来自一只大梯形 $Q$，下端另算。若每只大梯形只指定常数段这样的路，则全部路长之和至多是小梯形数的常数倍。长度按经过的小梯形数计。

**证明。** 假设 $P$ 同时计在两只大梯形内。两只都占满 $P$ 的开投影。沿每个开投影点，它们的开高度都是非空区间，包含在 $P$ 的开高度中，且彼此不交。由连通性和高度连续性，两区间上下次序固定。较低者的上端在整个开投影上都严格低于 $P$ 的上端，因其上方还有正长区间。所以它不能有上述保留折线。对同一只大格，每条所取直路在一只小梯形的开投影中只有一段。$\square$

这个计数允许 $Q$ 被任意多道新墙切过。需要的是上端在每一条经过的窄条中至少有一点不动，不要求各窄条用同一横向位置。

<a id="read"></a>

## 4　沿同一普通真交段列举可能的墙

固定每个蓝端的来源。按 705，同时保留两端的定义对、627 或 622 的起步条件，及所需本格、对岸梯形的 622 平行细分条件。这些都是常数份。引理 2 没有限制一个直接墙上的起点数。

先说明走法。给定小表的一份起步位置及真定义对，试沿交线的两个方向走。按相应一端紧靠交线的高度，从小表依次读所经的梯形及开段，列每个横侧横标及本片的两条斜边支撑。试两岸。可以从位于一条侧上的点向内起步。只在普通真交开段上走，经过横侧时取直通的下一开段。小表可按整条交线的一维次序实现此枚举，一次通过没有累积的分叉。更明确地，每个非切口的所需位置，紧下方的竖直短段只在一个开格里。所需交线上没有第三真面、没有重合的竖墙支撑，也没有原边端点。若实际交线以外的延续发生例外，枚举到此可停止。在第 $k$ 张表上每份起步只报告最先 $k$ 个开段的侧，故总期望长度 $O((1+k)N)$。

逐个情况使用。

* **两条直接墙。** 按 727 第 3 节，两头都可报给任选的一条，路长按一计。
* **一条直接墙，一条横侧。** 指定直接墙。除横侧对岸特殊片外，均由 727 第 3 节直接报告。剩余情形从对岸 622 的一条小外缘出发，沿其保留下来的原外缘到达横侧。过横侧进入本格的第一个小梯形时，斜边支撑中就有指定直接墙。只需对岸原外缘上的路和本格一步。每只供给对岸读法的梯形只有常数条原外缘，每条从两头各供常数次，故这批路按引理 3 计。
* **两条横侧。** 指定其中一条。分点起步已经有所在侧的交点，由此可沿端线走到另一头。本格外缘从 622 的小子弦出发。对岸特殊片则先按上一项从对岸走到本格。入本格后沿已保留的同一端线继续，直到要报告的横侧。这里仅需把每次遇到的横侧都列成候选，不预知在哪一步转入本格或到达目标。对岸部分费用同上。本格部分每只大格只有常数份这样的使用，由引理 2、3 计。

上述成功路线在入射处都以 652 的同一普通真交段直通。所有计长的开段均在相应原折线上，起点和终点多列常数份即可。给每条成功列取两端较大的报告步数加常数为 $k_D$，按引理 3 及小表期望规模，
$$
            \mathbb E\sum_{D\ {\rm 成功}} k_D=O(N).
$$
因此 728 式 (1) 成立，$\alpha=\beta=1$。保留任一额外内部折线的两支撑不改变以上保证，(1) 由 728 得到。$\square$

本结论未要求在一直接一横侧时把两头都送到横侧。混合情形中沿许多不同端线横穿本格，可能在同一大格中重复使用同一批窄条，本证明没有给这些读法计费。

<a id="english"></a>

## English proof

Consider the trapezoids cut from non-strip cells in 620, including triangular projections. Call a red side transverse if it lies on a constant-$x$ cut. All other red sides are direct walls.

**Theorem.** For the original long columns of these cells, use either direct red side if one exists, and either transverse side if both are transverse. With the atomless objective and relative weights of 727,
$$
           \mathbb E\sum_{D,y}\sigma_D^*(y)e^{cF_D(y)}=O(N).
$$
The price includes all original triangles. Bounded initial trims are allowed.

**Changes across a transverse side.** After fixing the vertical direction, list all projected original edge lines and projected intersection lines of pairs of support planes, including the frame. Identify coincident lines. Include all distinct intersections of these lines and the projected vertices, edge-face crossings and triple points. Choose $x$ injective on the finite set of points and nonconstant along all listed lines, consistently with 611 and 620. Each constant-$x$ line then has at most one such exceptional location. Artificial corners created by transverse cuts are excluded from this list.

Remove this possible location from the open side. On each remaining interval take its connected relatively open face between the true upper and lower heights. Ignore walls and cuts in the transverse plane itself. No true face passes through this open face. At a positive height margin it would continue into the cell, since an extreme $x$ of the triangle requires a vertex. Nor can a filled direct wall be present. Its edge is strictly monotone in $x$, with no endpoint, edge-face event or projected edge crossing here. The vertical cut to the first other $A$ face would continue into the cell. A stopping face at this height would itself violate the previous assertion. The cell on our side was cut from a non-strip cell and has no removed internal direct walls.

Thus continuation of the relative open face to the opposite side is locally constant. Indeed the other parallel cuts can be avoided in a sufficiently small neighborhood. First take the neighboring sector before strip mergers, which can only remove partitions. Connectedness gives one neighbor, including immediately next to the roof. A terminating edge cannot run along the transverse line. The marks of 633 are therefore confined to the ends and the one possible exceptional location. Each mark supplies only the first two changes in either direction. Unpaired units in a remaining interval face a special panel of the unique neighbor by 628, with bounded total degree by 620 and 621. Hence only a bounded number of columns in a trapezoid can have both sides transverse.

**Charging pilot strips.** Preserve the projection witnesses of 622 in the thinning of $B$. Each pilot trapezoid $P$ of the parallel subdivision has its entire open projection covered by the original trapezoid $Q$. The old open heights lie in the new ones. Count a visit to $P$ along an original upper crease with both supports retained when a positive length passes through the open projection. The small and large roof heights agree there.

For a fixed pilot $P$, every such visit must come from the same original trapezoid, for a given end orientation. Indeed if two original cells used $P$, they would occupy disjoint nonempty open height intervals throughout its open projection. Their vertical order is constant by continuity and connectedness. The lower interval cannot touch the upper roof of $P$ anywhere in this projection. Each straight run in one cell visits each pilot strip at most once. It follows that boundedly many runs per original cell have total length linear in the pilot cell count. Reverse heights for lower visits.

**Reading the ends.** Retain both terminal support pairs, the starts from 622 or 627, and the projection witnesses for every required original or opposite cell. From each pilot start follow its ordinary intersection segment in either direction. On an open piece read the trapezoid immediately below the upper crease and report its transverse boundaries and the two sloping side lines, trying the bounded incidences. The required pieces have no third true face or original endpoint and the intersection line is not a wall support. Between cuts the short vertical interval below this line locates a unique cell. The list follows a single order along the line with no accumulated branching. Extraneous continuations may stop at exceptional events. Listing the first $k$ visits costs $O((1+k)N)$ in expectation.

* For two direct walls use 727 on either.
* For one direct and one transverse wall, use the direct wall. The only remaining case in 727 is a special panel across the transverse side. Start from a pilot subchord of the opposite outer crease furnished by 622. Follow that crease to the seam. The first pilot trapezoid inside our cell reports the desired sloping line. The opposite runs have bounded multiplicity per providing cell since there are boundedly many outer creases and uses per end.
* For two transverse sides start at the departure mark, the pilot outer subchord or the opposite subchord as above. Continue on the same straight crease to the specified side. Report each transverse position in turn. The locations of the seam and destination need not be recognized. The additional runs in our own cell now have bounded multiplicity by the transverse-side argument.

The passage from an opposite cell uses the ordinary straight continuation of 652. Taking $k_D$ to be a constant plus the larger of the two required lengths gives $\mathbb E\sum_{\rm successful} k_D=O(N)$ by the strip count. Retaining the two supports of any further internal fold preserves these facts. Apply 728 with $\alpha=\beta=1$. The argument does not pay for transmission to the transverse side in the mixed case. $\square$
