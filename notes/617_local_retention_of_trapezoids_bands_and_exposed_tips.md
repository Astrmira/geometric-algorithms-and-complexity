# 617　保住一个局部梯形、一个整带或一个出发角只要常数张标签

2026-12-18 · [English proof](#english) · [压缩条格](616_compressing_parallel_chords_between_zero_thickness_sides.md#main) · [旧侧面的见证](613_preserving_a_cell_under_deletion_of_edge_only_marks.md#side)

<a id="main"></a>

## 1　两种删除所保留的对象不同

沿用 616，记 $G=S\setminus B$。每次删除均按相同坐标从头重建。$\mathcal M$ 中一只非条格记为 $P$。称被非条格用作侧面的内墙为外露内墙。由 616，串压缩后留下的每张内墙都外露。

**定理 1。** 以下三项各只须保留绝对常数张所删种类的标签。保留指定标签后，其余可以任意删。

1. 固定 $A,S$，只从 $B$ 删真面身份，删掉的仍作纯边标记。给定 $P$ 的一个投影角 $v$，可使它在某只新非条格上仍为投影角，且角上的完整竖列相同。原来从 $v$ 沿 $x=$ 常数发出的内部切口，可使两端的完整竖列都原样保留，在新格中从同一端同一侧读到。
2. 同样只减 $B$。给定一张外露内墙，可使其所在直接带内的间隙仍以原两点收缩。新间隙是外露内墙或已启用的直接格。中间高度范围可以变大。
3. 固定 $A,B$，只删 $G$。给定 616 的任一只输出格 $Q\in\mathcal Q$，可使它仍为一只完整的输出格，包括其全部真实上下界。无论原投影有多少边、原串有多长，所需数目有同一上界。

不要求一次保住所有对象。第 1 项只为一条新切口提供固定的起始资料。第 3 项才用于保住整只输出格。

<a id="ordinary"></a>

## 2　一只非条格怎样继续被认出来

在两种删除下，旧 $\mathcal M$ 格的开内部都只有**新伸入的横墙**可能把它分开。减 $B$ 时所有填满的直接墙不变，真面只减。减 $G$ 时去掉一些直接墙，真面不变，所有留下的直接支撑有原覆盖。横墙支撑总是平行。

对旧非条格 $P$，指定以下有界份局部资料。看它的投影多边形，记正厚边为正边，零厚边为零边。

* 若有横墙侧面，保留一处开面接触。若至少有三条正边，保留三张不同侧面各一处开面接触。
* 若有两条相邻正边，可保留它们的局部接触和相交处的两道支撑。
* 若有两条相邻零边，可保留给出这两段的两对真支撑。

总有一项可用。否则正、零交替，正边至多两条且都是直接墙，恰为条格。

保留一处接触时，可取相对开片中避开一切无关分点的点。直接支撑只需本边标签。横墙保留其出发标签。减 $G$ 时原真间隙不变，第一次端点竖切只能推远。减 $B$ 时横带不变，原起始格只会长大。故横墙接触仍在。零边上的两个真实支撑保留后，在其开段附近仍给出同一侧的投影约束。实际取零边开部的短段即可。选相邻两边时可在各边任取短的开接触，只须保留两条支撑线及其同侧约束。以上均只用常数个标签。

若新 $\mathcal M$ 格 $P'$ 与 $P$ 开部相交而未包含整个 $P$，则 $P'$ 必有横墙侧面。确实从公共开部在 $P^\circ$ 内走向未包含的开部，以一般直段第一次离开 $P'$，只能遇横墙。若 $P\subseteq P'$，所保留的侧面接触仍是支撑。它们在两相邻边上时，两条支撑直线仍夹住原角点，故仍相邻，正边仍正、零边仍零。后一项用两真面在开段处仍夹住所看高度层。由此所有开部遇到 $P$ 的新格都是非条格。

<a id="tip"></a>

## 3　少放真面时的起点和端点

先对 $P$ 用第 2 节。另保留 $v$ 上整列两端的真实支撑，及两条投影邻边所用的真实支撑。每条正边用竖墙，每条零边用一对真面。取单侧在所看格内读到的支撑，包含原边的强制关联。一般位置使标签数有绝对上界。

原角附近若没有新的横墙进入，取邻接其内扇区的新格。旧直接墙仍在，原有横墙也不会缩短。两端的真实约束可用旧扇区中的内侧极限读出。对每个固定支撑型，取角旁足够小的邻域，非入射的有限张平面不在这里改变次序。所保留的邻边支撑给出同一投影角，完整竖列不能长大。若新的横墙恰从角点通过，按内扇区分侧。由于同一 $x$ 上只有这一个辅助平面，分出的扇区至少各有原角的一条边和新横墙，或保有原来的两边。横墙在 $P^\circ$ 内若出现，就截满它所遇的整个开截面。事实上横带沿同一真间隙走到收缩或首张填满的直接墙，两者都不能在 $P^\circ$ 内发生。在横墙旁所取的闭包也得到整列。保留端支撑是为了防止接触的真面在减 $B$ 时消失。

特别地，若 $v$ 给出一条内部切口，它在非条格投影的非极端横标上。可以向切口任一邻侧取极限。切口所用原开截面包含在所选新格的闭截面里。确实原开截面内只可能新加与它共面的横墙。取足够薄的单侧邻域，其余平行支撑均在邻域外。用内部点逼近，整张原截面仍属于这一侧的闭格。再为远端保留其列两端的真实约束。若远端正厚，填满的直接墙不动，原来一路使用的竖直支撑仍在远端给出同一侧约束。若远端为零，保留的上下界在那里相遇，其投影半平面不许截面走得更远。两种情形都保住远端整列。即使切口变成一条投影边，从角点取同横标的完整截面，仍能读出两端。

再看外露内墙 $D$。在其非条格一侧用第 2 节，另保留两个收缩端各自的两张支撑。$P_e$ 上的直接带不变。原细间隙只会扩大，而两对支撑已迫使两端仍在原处封口。这里保留的是两端和其间的**截面位置**。若希望使上下弯曲边界也原样保留，可能需要许多支撑。开投影内仍有原格的开高度可用。相邻的新横墙若在中途接入，会在这一侧把新格分开。此时该间隙已经转为启用，由实际接入计数。若没有接入，新间隙仍外露。无论哪种情形，两个收缩点之间的空间线段保持不变，在新间隙闭包内。

<a id="trap"></a>

## 4　少放纯标记时的梯形

保留旧非条格 $P$ 在第 2 节的见证。给定 $P$ 在相邻横标 $\alpha,\beta$ 间的一只输出梯形格。其开投影上、下两条边指 $y$ 的上、下界。它们由直接墙或两真面收缩给出，保留相应支撑。两端另保留给出横标的投影角所用支撑，包括原来以横墙为边时的出发标签。只用常数张。

开条 $\alpha<x<\beta$ 内不会有新横墙进入所保留的部分。因真面未动，横墙只能由仍在的原事件出发，在某侧越过旧的首个端点切缝。若进入，沿该 $x$ 的截面回查第一次进入。正厚的通过不能越过收缩，也不能越过保留的直接墙。后一情形正是该墙在原始 $A$ 间隙内的实际原边截点发出竖切，见 [613 第 4 节](613_preserving_a_cell_under_deletion_of_edge_only_marks.md#intrusion)。起始列本身的原邻接不变。横墙平行，不能从 $\alpha,\beta$ 跨进来。

因而梯形开体仍在同一只新格内。每个中间横标的整个截面也不能扩大，两边的直接墙仍在或由真面封死，真实上下界未动。两端定义角的邻边支撑仍在，故仍有这些横标。若端部有新横墙隔开一侧，该横标本身就是新边的位置。中间的截面不变，不能新增内部角。第 2 节保证新格还要按角切开。于是这只梯形格仍输出。

<a id="band"></a>

## 5　少放纯标记时的整串

带格只须保留外侧两张直接墙的本边。零边由不动的真面夹住。若外侧原来已启用，再按 [613 第 2、3 节](613_preserving_a_cell_under_deletion_of_edge_only_marks.md#basic) 为该原侧面保住启用状态。若它是内墙，则在外侧相邻的非条格上取第 2 节的见证。

第 4 节的第一次进入证明同样排除新横墙进入整带开部。原串内部留下的直接墙仍为内墙。确实其两端的真支撑不动，删标记不能增加固定站。要新启用必须有横墙进入带内。故仅有一些串内弦消失，余下的格仍是条格。两极端处若是已启用的墙，串不能过去。若原是内墙，现在可能有横墙从外面接入，使它启用，同样不能过去。若仍是内墙，对岸开部与原非条格相交，由所保留见证仍为非条格。因此没有一端能继续合并，整带原样输出。$\square$

<a id="english"></a>

## English proof

In [616](616_compressing_parallel_chords_between_zero_thickness_sides.md#english) write $G=S\setminus B$. Call an internal wall exposed if it bounds an ordinary cell of $\mathcal M$. All internal walls used after joining runs are exposed. Rebuild in the same coordinates in each of the following operations.

**Claim.** Each of the following individual requests needs at most an absolute constant number of retained labels of the kind being thinned. All other labels of that kind may be deleted arbitrarily.

1. Fix $A,S$ and decrease $B$, demoting real labels to pure edge marks. A projected corner of an ordinary cell $P$ persists on an ordinary cell with the same complete fiber. For an interior shot one can preserve both complete end fibers.
2. In the same operation, an exposed internal wall still has both its original tips on one gap in the direct strip. This gap is exposed or activated. Its intermediate fibers may grow.
3. Fix $A,B$ and decrease $G$. Any one output cell $Q$ of 616 persists in the output with its full geometry. The bound is independent of the original polygon size and the run length.

**Recognizing an ordinary cell.** In either operation only additional transverse walls can enter the interior of an old $\mathcal M$ cell. When decreasing $B$ the filled direct walls are fixed and the real faces only decrease. When decreasing $G$ the retained carriers have their original coverage and real faces are fixed.

For an ordinary $P$ use any available witness below, writing positive and zero for the two types of projected sides.

* One transverse facet, or three distinct positive facets.
* Two adjacent positive sides.
* Two adjacent zero sides.

If none occurs, positive and zero sides alternate and at most two sides are positive, both direct. This would be a strip cell.

For a positive side keep a small open contact on its wall, away from unrelated marks. A direct wall needs its own label and a transverse wall its launch label. When decreasing $G$ the true gap stays and the first endpoint cut can only move farther away. When decreasing $B$ the transverse strip is fixed and the gap at the launch can only grow. For a zero side retain the two real supports pinching its height along an open subinterval. For two adjacent sides retain both local supporting lines.

Any new cell meeting the open interior of $P$ without containing all of $P$ has a transverse facet, by taking a generic segment leaving it within $P^\circ$. If it contains $P$, the preserved open contacts still support it. For adjacent sides their supporting lines still meet at the old corner, with the cell on the prescribed sides. They remain adjacent, with positive sides positive and zero sides pinched by the same real supports. Thus all new cells overlapping $P$ in their interiors are ordinary.

**Thinning the real faces.** Apply this witness to $P$. At a projected corner also retain the real supports at both ends of the fiber and those of the incident sides. Use the one-sided supports seen from the old cell, including forced incidences. The local number is bounded.

An old direct wall is unchanged and a transverse wall cannot shrink. The retained local supports still give the corner with the same end heights on the adjoining sector. These assertions are local, since in a small neighborhood nonincident planes cannot change their order. If a newly extended transverse wall goes through the corner, take a one-sided sector. The only new plane there is the transverse plane of that $x$ coordinate. A sector keeps either both old sides or one side and the transverse plane. Where such a wall enters $P^\circ$ it fills the entire section there, since neither a collapse nor the first filled direct wall can occur in that interior. The complete fiber is still obtained by closure.

For an interior shot, take either required side limit if a new wall lies on the shot. The original section belongs to the closure on that side. Indeed only a coplanar transverse wall can be added within the open section. Use a sufficiently thin one-sided neighborhood avoiding every other parallel support and approximate by interior points. Retain in addition the real supports at both ends of the far fiber. A positive far end still meets the fixed direct wall, giving the same projected supporting line. At a zero end the retained pinching pair prevents further extension in projection. In either case the far fiber stays fixed. Even if the shot becomes a side, the entire section at the corner coordinate still gives both ends.

For an exposed internal wall use the ordinary witness on its ordinary side and retain the two pairs of supports at the tips. In the fixed direct strip the gap can only expand but must still close at both original tips. The segment between them stays in its closure. If an arrival now subdivides the side, the gap is activated. In the absence of activation the new gap is still exposed by the ordinary witness.

**Thinning pure marks.** For a trapezoid between consecutive coordinates $\alpha,\beta$ of an ordinary $P$, retain the ordinary witness. At the two $y$ boundaries within the open slab retain the direct carriers when present. Pinches use real supports, which stay fixed. Also retain the local supports at the corners defining the end coordinates and the launch label of any transverse end facet.

No newly extended transverse wall enters the open trapezoid. Trace back in its plane at fixed $x$. Launch germs are unchanged at surviving events. A passage of positive thickness cannot go through a pinch. At a retained direct boundary the edge point gives a cut in the original $A$ gap, as in [613](613_preserving_a_cell_under_deletion_of_edge_only_marks.md#english). Hence the wall cannot pass there either. Parallel walls cannot enter across the two end coordinates.

The open body stays in one new cell. Its sections in the open slab cannot grow because the direct walls or pinches persist and the real heights are fixed. The retained corner supports still prescribe both end coordinates. If a transverse cut at an end separates one side, that same coordinate now gives a side. No internal corner can appear in the unchanged sections. The ordinary witness ensures that the new cell is still cut at its corners, so the output trapezoid persists.

For a band retain its two outside direct carriers. For each originally activated outside facet also preserve activation on that facet by [613](613_preserving_a_cell_under_deletion_of_edge_only_marks.md#english). For each outside internal wall preserve the ordinary witness across it. The two zero sides use fixed real supports. As above no new transverse wall can enter the band. Retained internal walls strictly within the run stay internal, since tips are fixed, stations cannot be added and new activation would require an arrival inside. Some chords may disappear, leaving only strip cells. An activated outside facet stops the run. A previously internal outside wall can become activated from outside, which also stops it. If still internal it has an ordinary cell across it by the witness there. Thus the entire band persists.
