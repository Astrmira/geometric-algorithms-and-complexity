# 801　小表的一道横侧不能横穿大表长列间的直接红缝

2026-12-19 · [English proof](#english) · [移动一面墙](642_a_moving_red_side_can_be_tested_without_nested_conflict_lists.md#test) · [原例外](644_only_edges_meeting_the_moving_side_can_invalidate_a_shorter_test.md#seam) · [内墙](616_compressing_parallel_chords_between_zero_thickness_sides.md#chord) · [穿墙](798_propagating_a_transverse_cut_past_deleted_direct_walls.md#cross) · [带格](799_bounded_overlap_of_the_refined_cells_under_deletion_of_pure_marks.md#band)

<a id="main"></a>

## 1　允许所有方向的红缝

用 782 的最终空间格，固定 $A,B,K,J$，只删一部分纯标记。这里 $K,J$ 为两份余量表。取大表中的长列矩形 $D$。设一条小表红侧的一段从 $D$ 一条蓝边直通到另一条蓝边，位于该侧正厚直边的相对内部。沿段小格的真上沿和大矩形相同，小格在所用方向紧接真高度的下方。下端说法相反。

**引理 1。** 这条线段不会横穿 $D$ 的任何内部红缝。允许两线重合。结论也适用于小表红侧是 $x=$ 常数、所遇大表红缝为直接墙的情形。

**证明。** 小表直接侧用 642 引理 2。原来的理由在这里仍适用。填满覆盖不变，大表开格内仅有被压掉的整弦能含有开直接墙片，它不能在大格正厚红侧开部遇到另一条缝。两条横侧相互平行。

余下小表横侧 $x=c$ 与一条大表直接缝横穿。设投影交点为 $w$。它在大表两岸长列的正厚直边开部。紧靠 $w$ 的真高度下方，有一个正长开高度区间，两岸紧接同一真屋面。可以在其中选一般内高，使小表横侧在所选高度附近跨过大表墙的两岸。确实 $w$ 是所用小表直边的内部点，该格的厚度正，下沿连续。在大表两岸，即使开格是一只带格，压掉的内弦闭投影也不碰这段正厚边的开部。因此墙的每一岸紧邻一只大表整墙格 $M_1,M_2$，两格在 $x=c$ 都有开截面。取点时可贴近真高度，避开原边本身及一切截高。沿直接墙的支撑线横标严格单调。

小表横侧在上述两岸分别有相对开片。由 798，若是 611 横墙、780 切口或真内点事件切口，大表相应一岸也要切开，矛盾。若用 620 的角切口，则在相交处必为一只小表整墙格 $M'$ 中的完整切口。小表带格的正侧全是直接侧。若侧面是原横墙而在同一平面另有其他切口，只要一小片原横墙进入任一岸，已有前述矛盾。故在唯一待查情形，$M'$ 的同一开截面在所选高度贯穿两岸。

记 $S'=(M')^\circ\cap\{x=c\}$，$S_j=M_j^\circ\cap\{x=c\}$。有 $S'\cap S_j\ne\varnothing$，并且 $S'\not\subseteq S_j$，因为它在另一岸也有内点。于是对任一岸用 798 第 2 节的穿墙情形，必在该大格内沿 $c$ 触发切口。该节没有角例外。切口穿过大表开格，与所取的长列矛盾。$\square$

此处用的是两岸同一正厚层内的穿越。只知道两条投影直线相交，不能使用引理。

<a id="test"></a>

## 2　从固定一端检验整份原边名单

给小表以及固定红侧两道普通真蓝线的端点、支撑和向内方向。依 642 第 3 节，列从此侧出发的所有候选矩形，远端为上述小表红侧的一段，小格在该侧朝固定端的一边。可用同排至多九列之并中的一段。**直接侧和横侧一起列**。要求在固定端及移动端都读到真实上沿，在整个候选内用相同的普通换面延续。实际旧矩形要能按这些资料读到，包括保住远端的原列。

**推论 2。** 给定小表及上述固定资料，对任意 $u>0$，某只这样读到的大表矩形满足 $x_D\ge u$ 的条件概率至多 $e^{-u/4}$。可另给一道固定的真实内部拆线，检验拆后两层的名单之并。

**证明。** 候选按包含排序。依 642 定理 3，若两条候选远侧在内部相交，则它们朝固定端的两片开半平面相交，在共同真屋面紧下方两只小格重叠。若为同一只小格，其投影凸，两条侧的相对内部也不能横穿。故两蓝线上的先后次序相容。投影重合的候选有相同真屋面。

对 $p$ 倍名单大小首次达到 $u$ 的候选作一次检验。只要有实际成功项，第一次达到阈值的候选就包含在这只实际矩形内。由引理 1 和 642 引理 1，它的整层避开全部大表标记原边。若指定拆线，分两块用同一证明。因而其固定名单中没有标记，由 619 的条件补回率即得推论。$\square$

这去掉了 644 在移动墙本身留下的原边费用。所用额外性质来自 779–782 的横切规则。对任意一条斜线或任意小样本构造仍须保留 644 的限制。

<a id="english"></a>

## English proof

### 1. Internal seams of arbitrary directions

Use the final cells of 782 with $A,B,K,J$ fixed, where $K,J$ are the two reserves. Delete any subset of the pure marks. Take a large-table rectangle $D$ of long columns. A segment on a small-table red side goes from one blue edge of $D$ to the other in the relative interior of a positive-thickness straight side. The small cell has the same true roof along the segment and is incident immediately below that roof on the indicated side. Reverse heights for the lower version.

**Lemma 1.** The segment cannot cross an internal red seam of $D$ transversely. Coincidence is allowed. This includes a transverse small side $x=c$ meeting a direct large seam.

**Proof.** For a small direct side apply Lemma 2 of 642. The filled coverage on that support persists. The only open filled direct sheets inside a final large cell are suppressed full chords, which cannot meet the interior of a positive-thickness red side there. Two transverse sides are parallel.

Suppose a small side $x=c$ crosses a large direct seam at projected point $w$. The point is internal to positive-thickness straight sides of both incident long columns. Just below the true roof at $w$ there is a positive interval of heights adjacent to both banks. We may take a generic height in this interval sufficiently near the roof for the small side to reach across both banks in a neighborhood of that height. Indeed $w$ is internal to the small side, with positive thickness and continuous floor. Even in a large band no suppressed inner chord reaches this open portion of the side. Hence we have adjacent large filled-wall cells $M_1,M_2$ on the two banks, both with open sections at $x=c$. Avoid the original edge itself and all true section heights. The abscissa varies strictly on the direct support.

The small transverse wall has relatively open portions on both banks. For a launch wall of 611, a cut of 780 or a true interior vertex cut, 798 forces a cut in the large cell on the relevant bank, a contradiction. The remaining possibility is a corner cut of 620 through a single small filled-wall cell $M'$. A small band has only direct positive sides. If the side came from an original transverse wall with further coplanar cuts, any open piece of the original wall entering a bank already gives the contradiction above. Thus in the remaining case the same open section of $M'$ crosses both banks at the chosen height.

Write $S'=(M')^\circ\cap\{x=c\}$ and $S_j=M_j^\circ\cap\{x=c\}$. For each $j$, $S'$ meets $S_j$ and is not contained in it, since $S'$ also has interior points on the other bank. Section 2 of 798 forces a cut at $c$ inside the large cell. Its crossing argument has no corner exception. The cut enters the final large cell, contradicting the long column. $\square$

The common positive layer on the two banks is essential. An intersection of projected supporting lines alone does not suffice.

### 2. Testing the full edge list from one fixed end

Given the small table, the two ordinary true blue endpoints on a fixed red side, their supports and the inward orientation, form the candidates of Section 3 of 642. Use any far segment as above, with its small cell on the side facing the fixed end. It may be a portion of a side of a union of at most nine consecutive columns of one run. Include direct and transverse sides together. Require the specified true heights on both ends and the ordinary continuation of the same roof. A successful rectangle must be readable from these data, including retention of its far column.

**Corollary 2.** Conditional on the smaller table and these fixed data, the probability that any such readable large rectangle has $x_D\ge u$ is at most $e^{-u/4}$ for $u>0$. One may specify a fixed actual internal seam and test the union of the two lists after splitting there.

**Proof.** Candidates are ordered by inclusion. As in Theorem 3 of 642, crossing far sides would give overlapping open half-planes facing the fixed side, hence overlapping small cells just below their common roof. Two sides of the same convex projection cannot cross in their relative interiors either. Orders on the two blue lines agree. Coincident projections have the same roof.

Test the first candidate reaching weighted list size $u$. If there is a success, this candidate is contained in a successful rectangle. By Lemma 1 above and Lemma 1 of 642 its entire layer avoids marked edges of the larger sample. With an internal seam argue separately on both pieces. Its fixed list is therefore unmarked, giving the claim by conditional restoration as in 619. $\square$

This removes the moving-wall exception of 644 for the transverse rules of 779–782. For general auxiliary segments or other sampling schemes the qualification of 644 still matters.
