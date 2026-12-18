# 642　移动红侧时原边名单不嵌套，仍可只检验一只候选四边形

2026-12-18 · [English proof](#english) · [填满直接带](616_compressing_parallel_chords_between_zero_thickness_sides.md#chord) · [闭层](629_closed_layers_without_marked_edges_and_the_four_old_sides.md#closed) · [端线记录](633_preserving_a_long_column_and_charging_both_extended_blue_ends.md#keep) · [沿蓝侧伸长](638_sharp_cuttings_on_histogram_components_by_nested_roof_prefixes.md#nested)

<a id="safe"></a>

## 1　可以从长列的开部斜着截下一段

取 629 的一只矩形 $K$，两条蓝边是上沿的真实直折线。允许从一条蓝边到另一条新作一段投影直线 $l$，使它在开矩形中不横越任何实际列间红缝。它可以重合于一条缝。在分出的任一闭四边形 $J$ 上令
$$
                          Y_J=[V_J,U],
$$
即从四个真实角点的上壳到真实上沿的整个闭体。若一侧退到原侧，可直接用原 $K$。

**引理 1。** $Y_J$ 避开所有 $L$ 的实际原边。对在一条原列内部新截出的侧，不要求 $V_J$ 高于该列的旧四角壳。

**证明。** 在每条相交原列上，所用小带是凸四边形。其四角在 $J$ 的两条蓝侧，$V_J$ 取真实高度。原格下沿为凸函数，故在小带上不高于 $V_J$。若在原列的投影开部，任一标记原边都不会接触这一闭格的整列，见 628 第 2 节。若在原列的红侧，$V_J$ 沿此线不低于其上下两端的真高度弦，也不低于这条原列的整侧端点弦，因 $U$ 凹。于是可用 629 的闭侧避边。原蓝端仍取真实高度，亦无接触。$\square$

<a id="direct"></a>

## 2　哪些小表直线不可能横穿旧红缝

固定 $A,B$，将 $G$ 减半。用小样本的一条红侧时，要求所用段落在原格一条正厚直边的相对内部，紧靠实际真上沿的内侧有该格。取一只已知的大矩形 $K$ 作比较，小表只用于选一条投影线从 $K$ 的一条蓝边连到另一条。比较以下两种情形，各自只要求在重叠的高度层成立。

* **直接。** 这条小表红侧在一张直接墙上。它沿所用段与 $K$ 使用同一片真实上沿，高度相同，紧靠上沿的间隙位于同一侧。
* **平行。** 小表红侧在平行切片 $x=$ 常数上，$K$ 内所有列间红缝也都是这个方向。边界的固定红侧可用别的方向。

**引理 2。** 在任一情形下，若所用段在 $K$ 内，就符合引理 1 的不横越要求。

平行情形直接成立。直接情形，用 616 的填满版本。留下的原边标签在大样本中仍在，$A$ 不变，在所用段上、紧靠真上沿的高度层确有填满墙。若该段横穿大矩形的某条内部红缝，取横穿前紧邻的一个开部。它在某只大格 $Q$ 的开投影中。在此处真上沿附近取正厚的开高度，填满墙出现在 $Q^\circ$ 中。可避开投影上的个别交点和沿此墙的分段点。

梯形格的开部不会有这样的墙。带格中唯一可能是 616 的已压缩内墙。其投影弦直通两条零厚边，连端点都不能在一条正厚侧的开部。620 的修改只撤销一部分压缩。所考虑的横穿点恰在 $Q$ 的正厚侧开部，因为长列闭侧不含投影角。沿同一直线的压缩内墙在 $Q$ 内没有其他停止位置，矛盾。$\square$

<a id="test"></a>

## 3　只读固定一端

现在固定小样本资料。在一条已知红侧指定两个蓝端点和它们的真面定义对，知道向哪一侧读，称为右端。左端未知。只列下列有限候选。

* 从右端沿两条已知真实蓝直线到小样本某只格的一条红侧，两端接成凸四边形。只用该红侧相对内部的正厚段。这条红侧必须是小表中 633 同排至多九列之并的一侧或它的一段。小格在该侧朝右端的半平面内。
* 四边形内部及边界有 638 第 2 节意义的真上沿，右端及左侧的实际高度与记录相合，紧靠上沿的间隙一致。两条蓝线都是普通的真实折线。可要求附加给定的若干中间蓝线也横贯。
* 候选的左侧限于直接类，或限于平行类，分两次列。还允许指定一条**固定**中间红线，要求在候选中从一蓝边通到另一蓝边。

这里的侧记录给出真实上沿，所论上端与翻转后的下端分开。假设要考查的旧矩形满足相应一类的引理 2，且以所给左端成为候选。固定中间红线如有，应是旧列间缝。

**定理 3。** 对每个候选 $J$，若未给中间红线，令名单为有原边遇 $Y_J$ 的非真面标签。若给了中间红线，就把 $J$ 沿它分成两块，取两份此类名单的并。对任意 $s\ge1$，按同一份右端资料，能够产生一只上述旧矩形且其名单大小至少为 $s/p$ 的条件概率至多
$$
                                  \exp(-s/4).                  \tag{1}
$$
条件只包括小样本和不动资料，不能再条件于某候选实际被用到。定理不要求横向延长的两份名单有包含关系。

**证明。** 各候选的投影按包含排成一列。首先，任何两个在交集上使用同一屋面，由右端向内作 636 的唯一延拓。若两条左侧在交集内部的同一空间高度相交，则两只小格在这一点附近都从左侧向右取紧靠上沿下方的开片。两条横穿的开半平面有公共开楔，在那里紧贴同一真实屋面的两格开部重合，不可能。这里用到两条左侧都在投影直边的相对内部，取交点附近的高度即可。若交点就在蓝端，允许两候选只在这一端同位，仍无次序反转。两条共线的左侧给同一截段。因此两条蓝边上的向外次序相容。也可将直接类的不能横穿直接用引理 2 的论证，在同一份小样本的两只侧面之间比较。

按此顺序取**第一只**名单大小达到 $s/p$ 的候选 $J_0$。没有这种候选时事件为空。若存在满足条件的旧矩形，它的投影包含 $J_0$。由引理 2，$J_0$ 的左侧不会横穿这个旧矩形的任何列间缝。由引理 1，$J_0$ 的名单没有任何大样本标记。有固定中间线时分别应用引理 1 即可。小样本给定后，这是一份固定名单。已有纯标记者概率为零，其余每标签独立以至少 $p/4$ 的概率恢复，故有 (1)。$\square$

若在一个真间隙中使用平行类候选左侧，而旧矩形**内部**还夹有非平行的直接红缝，不能直接套用第二条引理。删掉这张直接墙的标签时，平行切片在该高度层可能延伸到它的另一侧。

<a id="english"></a>

## English proof

**Safe subrectangles.** In a rectangle $K$ of 629 take a projected straight cut joining its two true blue sides without transversely crossing any actual interior red seam. It may coincide with a seam. On either resulting quadrilateral $J$ write $Y_J=[V_J,U]$. It avoids all marked original edges. Indeed the part used in each old column is a convex quadrilateral with its four corners on the two blue sides at true height. The convex lower boundary of the cell is at most $V_J$ throughout. No marked original edge touches the cell over its open projection by 628 §2. On an original red side, $V_J$ dominates the chord between the two true endpoint heights there and hence the old full-side chord by concavity of $U$. Apply 629. The new side inside a column need not dominate the old four-corner graph.

**Two ways to ensure no transverse crossing.** Fix the real data and halve $G$. Use a subsegment in the relative interior of a positive straight side of a small cell with the same true roof and the same inward gap as the old rectangle. Suppose this segment lies in $K$ and joins the blue sides.

1. If the small side is direct, its label is still present in the large sample and $A$ is unchanged. The filled direct wall of 616 therefore exists just inside the common true roof. If it crossed an interior red seam transversely, take a short portion just before the crossing, avoiding incidental projected events. Some open height on it lies inside a large cell. No such wall is possible inside an output trapezoid. Inside a band it must be a compressed interior wall. That chord runs between two zero sides and cannot reach the relative interior of a positive side. The crossing would be at just such an interior point since long columns avoid corners. The change in 620 only cancels some compressions.
2. If the small side is a parallel cut $x=\text{constant}$ and all internal red seams of $K$ are parallel cuts, the conclusion is immediate. The fixed outer side need not be parallel.

**One-sided test.** Given the small sample, specify a right red side by its two blue endpoints and defining real pairs, with direction inward. List candidate convex quadrilaterals extending along the blue lines to a left side of a small union of at most nine consecutive columns of 633. Use only a subsegment in the relative interior of a positive cell side with the small cell toward the right. Require the true continuation of 638 §2, ordinary real blue folds, agreement with the indicated heights and the same inward gap. Additional prescribed blue folds may be required to traverse the candidate. Enumerate direct left sides or parallel left sides separately. One can also prescribe a fixed internal red line joining the blue sides.

For each candidate $J$ take the nonreal labels with original edges meeting $Y_J$, or the union of the two such lists after splitting at the fixed internal line when specified. Conditional on the small sample and fixed data, the probability that any eligible large rectangle in this list has at least $s/p$ labels is at most $e^{-s/4}$. Eligibility requires the corresponding no-crossing hypothesis above and, if used, an actual seam at the fixed internal line.

Indeed the candidate projections are nested. They have the same roof on their intersection by local continuation from the right as in 636. Two left sides cannot cross at an interior point. The small cells would both have open neighborhoods on the right just inside the same roof, since both sides use relative interiors of straight projection edges. Their interior half-planes overlap in an open wedge, impossible for distinct cells. A shared blue endpoint cannot reverse the order. Collinear left sides give the same segment. Thus the orders on both blue sides agree.

Take the first candidate in increasing projection order whose list reaches the threshold. If an eligible large rectangle reaches it then its projection contains this first candidate. The latter's left side cannot cross an interior seam of the large rectangle. Its entire list therefore avoids the large marks by the safe subrectangle argument, applied separately on the two pieces if needed. This fixed list is empty of restored labels with probability at most $e^{-s/4}$ by 619. A label already present makes the event impossible. This argument needs no inclusion between the lists themselves. $\square$

When a small parallel side runs across an old nonparallel direct seam, the deleted label of that seam may have allowed the parallel cut to extend. This case is outside the parallel test.
