# 620　把上下界的全部内部顶点切到边界，不损失冲突矩

2026-12-18 · [English proof](#english) · [带格](616_compressing_parallel_chords_between_zero_thickness_sides.md#bands) · [保留](617_local_retention_of_trapezoids_bands_and_exposed_tips.md#ordinary) · [角列凸包](619_unscaled_exponential_moments_for_all_spatial_column_cores.md#result)

<a id="main"></a>

## 1　加切的条件

用 616–619 的一般位置、分布和记号，$q=1/2$。每只整墙格 $P\in\mathcal M$ 的上、下界分别记为 $U_P,L_P$。称投影内点处上界或下界的真顶点为内点事件。用四面体框，把它的面也算真支撑。内点事件必由三张真面确定。确实该列有正厚度，原边由直接墙封住，若上、下界之一沿原边终止，该列旁的格就会被墙截断。框的顶点也按同一规则处理。

修改 616 两处。

* 任何带内点事件的条格都转作非条格。只按新规则合并条格。
* 每只非条格在每个投影角和每个内点事件上作 $x=$ 常数整截面。保持原来的不同横标分片规则。内点事件在这条新边上另记为一道分点，给出事件位置的**完整闭列**，不计作投影角。

记新输出为 $\mathcal Q^*$，在每个 $Q$ 上以投影角和新增分点的完整列作凸包 $K_Q^*$。$u_Q$ 计有原边进入 $Q^\circ$ 的输入标签，$w_Q^*$ 计接触 $K_Q^*$ 的非真面标签。

**定理 1。** 所有投影至多四边，新增分点每格至多两个。上下任一界在开投影内都无顶点。存在绝对常数 $c>0$ 使
$$
             \mathbb E\sum_{Q\in\mathcal Q^*}
                   \exp(cp(w_Q^*+u_Q))=O(r^2+mp^3).             \tag{1}
$$
一只格一端的各条真折线在开投影内为两两不交的直弦。两端的折线可以交叉。

<a id="retention"></a>

## 2　内点事件的见证

内点事件至多 $O(1+m_R)$ 次，按每个三面交点处的常数个入射扇区计。每改一只条格最多切断原串的两处连接，且只多计四条非条格边。新增截面数也至多是事件数。故 616 的 $O(1+|L|^2+H+m_R)$ 规模界不变。取水平一般方向，使三面相交的不同点有不同 $x$，避开所有起始事件和不相关的角横标。在真面相交产生的投影轮廓角处，另一只格可能从同一三面点出发，这不影响单格内的分片。

对新非条格保留 [617 第 2 节](617_local_retention_of_trapezoids_bands_and_exposed_tips.md#ordinary) 的原见证，或为转来的条格保留任一内点事件的三张真支撑。旧开格只可能被新来的横墙分开。分开后的各邻格有横墙侧面。若没有分开，包含原开格的新格仍以该点为同一端的真顶点。事实上原来的三小片都在局部约束该格，保留支撑后开格不能从片旁穿过去。原投影内点仍在投影内部。因此新规则下所需的非条格见证仍有常数大小，两种删除都成立。

只删 $G$ 时，617 第 4、5 节保留整只输出格的证明照用。对新横标由三面交点给出的端部，真支撑不动，保留两条长边使开横标区间内各截面不动。端部原事件在投影内部，沿相邻一侧仍有原格邻域，且无横墙支撑能取这个横标，故它仍是内点事件。开横标区间中不可能增加内点事件。合并所得的旧带中没有内点事件，删去串内若干墙后也不会产生。确实每道消失的墙在开格内只会让两边的真折线接回，三面点不落在直接墙上。外岸的非条格见证则已按新规则保留。

<a id="price"></a>

## 3　在小真面表中读回三列

固定 $A,S$，独立减半 $B$。对新非条格的角射线和外露内墙，仍用 617 第 3 节和上节见证。对内点事件，保留三面支撑、该处另一端的真支撑、沿 $y$ 两个方向的远端整列所用支撑。每个远端在填满的直接墙上，或由一对真面收缩给出。各侧取原格内极限的支撑即可，常数个足够。内点横标不是辅助横墙横标，整个开截面仍在同一只新非条格内。真面约束和直接墙使截面不能越过原来两端，也不能改变上述三列的端高。由此这三列的凸包可在小表中原样读到。两远端之间的其他上、下界允许改变。

给 [618 第 2 节](618_charging_new_projection_cuts_by_thinning_the_real_faces.md#lists) 的小表补入逐内点事件的三列凸包，表长仍为 $O(1+|L|^2+H+m_L)$。在两样本中按三面点及入射格计，重数有常数界。每个大表项都是位于闭格内的有界支撑凸集，故 618 第 3 节的恢复估计给每个这类凸包的纯标记数以可求和的指数矩。该估计同时支付从中间列到两远端的两片。其余旧边的再分段仍用 618 第 4 节。新增列沿周界连接相邻角列，故完整纯标记截面的异号论证同 619 第 3 节。利用上节对整格的保留和 [619 式 (3)](619_unscaled_exponential_moments_for_all_spatial_column_cores.md#transfer)，得 (1)。分点从几何格自身可以辨认，或在固定真面表中取侧面上的三面点。

最后，在开投影内每个端面的折线沿两真支撑的交线走，不能在内部遇支撑终点或产生三面顶点。故每条都贯穿开投影，两条不同折线不在开投影内相遇。$\square$

下文把新增分点也作边界分点。每一端分别看，折线可共用位于三面点的端点，分支数有绝对上界。定理没有计所有弦的条数。

<a id="english"></a>

## English proof

Work with the generic position and sampling of 616–619, with $q=1/2$. A roof means either the upper or the lower height of a full-wall cell $P\in\mathcal M$. Count a roof vertex projecting to the interior of $\pi P$ as an event. It is an intersection of three true supports, including frame supports. Indeed the fiber has positive length, and the end of a true face on an input edge would bring a direct wall into the cell just inside that fiber.

Treat a strip cell containing an event as ordinary. Merge strips as in 616 with this new convention. In every ordinary cell take the full constant-$x$ sections at the projected corners and at all events. On an event section mark the full fiber of the event as well as the two end fibers. Denote the resulting cells by $\mathcal Q^*$ and let $K_Q^*$ be the hull of all corner and marked fibers. Write $w_Q^*$ for the number of nonreal triangles meeting this closed hull and $u_Q$ for the number of input labels with an edge entering the open cell.

**Theorem.** Each projection has at most four sides and at most two additional marks. Neither roof has an interior vertex. Each roof separately has disjoint open straight fold chords. For absolute $c>0$,
$$
              \mathbb E\sum_{Q\in\mathcal Q^*}
                      e^{cp(w_Q^*+u_Q)}=O(r^2+mp^3).
$$

**Proof.** There are $O(1+m_R)$ event occurrences by local incidence. Each reclassified strip breaks at most two links and adds four ordinary sides. Thus the bound $O(1+|L|^2+H+m_R)$ of 616 still holds, including the new sections. Choose the horizontal direction so distinct triple points have distinct abscissae, avoiding launch planes and unrelated corner abscissae. A contour corner of a different cell at the very same point does no harm.

In either deletion of 617 keep the ordinary witness there or the three supports of an event for a reclassified strip. Only an incoming transverse wall can split the old open cell. If split, every overlapping new cell has a transverse side. In a cell containing the old open cell the three local patches are still binding, so the retained vertex remains over the interior. This establishes the new ordinary witness.

When only edge marks are deleted, apply 617, Sections 4–5. For a slab bounded at an event, the true faces stay fixed and the retained long sides keep all intermediate sections unchanged. At the event no transverse plane can enter at that abscissa and the event is still interior to the parent projection. There is no new interior event between the two cuts. An old band has no events. Removing some of its internal walls cannot expose a new one since no triple point lies on such a direct wall. The outside ordinary witnesses use the new convention. Hence the entire output cell is retained at constant cost.

For thinning $B$ with $A,S$ fixed, use 617 for old corner shots and exposed walls with the new ordinary witnesses. At an event retain its three supports, the opposite height support there and the supports for the full fibers at both far ends of the section. Each end lies on a filled direct wall or at a pinch of two true supports. Use the one-sided supports from the cell. No transverse plane coincides with this section. Its old open part survives in one ordinary cell. The retained constraints prevent either end from moving out and fix the three fibers. This recovers their exact hull even though the intermediate boundaries may change.

Add those three-fiber hulls to the small list of 618. Its size is $O(1+|L|^2+H+m_L)$ and multiplicity is bounded by the local incidence at the defining event. The restoration bound in 618, Section 3, applies to these closed bounded-support sets inside cells. It pays for both successive panels of each new cut. Use Section 4 there for split old sides. Every ghost section strictly separating the generators meets the connected boundary panels. The pure-mark estimate and whole-cell retention now give the assertion by 619, equation (3). The marks are recoverable from the cell with the fixed true supports.

An open fold runs along the intersection of two true supports. It cannot end, turn or meet another fold in the open projection since that would require an edge termination or a roof vertex. This proves the chord assertion. $\square$

Folds on opposite roofs may cross in projection. The estimate does not count all the chords separately.
