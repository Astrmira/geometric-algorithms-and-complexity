# 780　一道横切可以恢复相邻两墙，不用从新角再次出发

2026-12-19 · [English proof](#english) · [横切检验](779_activating_transverse_sections_at_true_and_edge_only_probes.md#test) · [整墙](616_compressing_parallel_chords_between_zero_thickness_sides.md#bands) · [原形保持](617_local_retention_of_trapezoids_bands_and_exposed_tips.md#trap) · [内点](620_slicing_all_interior_roof_vertices_without_a_moment_loss.md#retention) · [平行细分](621_extreme_fold_chords_survive_parallel_subdivision.md#parallel) · [同时减少](771_the_first_filled_direct_wall_survives_joint_thinning.md#joint)

<a id="main"></a>

## 1　构造

固定 616 的整墙格族 $\mathcal M$。有内点事件的条格一律算原非条格，如 620。另按 779 一次算好所有生效检验。

* 原位置检验点到一只 $M\in\mathcal M$，若所试开间隙同 $M$ 的闭列有正长重合。允许该列在投影边界上。
* 侧线检验点到 $M$，若所试开间隙与 $M^\circ$ 相遇。这里只处理 $x=c$ 处的实际高度。该侧线投影位置与原边投影错开。在 $M$ 的开截面内所试的一点即可作证。

每次点到，只在 $c$ 严格处于 $M$ 的横标区间内部时作整截面切口。同一 $M,c$ 不重复。把它叫附加切口，已有同位切口时沿用旧口。处理如下。

1. 原非条格仍作 620 的全部切口，再加入附加切口。
2. 有附加切口的原条格单独保留。保留两道直接侧墙，在格内只作附加切口。**不再经过它自己的四角另切。**
3. 剩下的原条格仍按 616 沿内墙合并为带格。

记输出为 $\mathcal Q_2$。在前两种里保留投影角标记和 620 原内点标记，额外检验本身暂不当作屋面标记。称前两种输出为切开格。每只都是一只原梯形或原条格在一个横标区间上的截取，投影至多六边。第二种原条格称为被切条格。

**定理 1。** $\mathcal Q_2$ 为凸分割，输出格数期望 $O(N)$，开投影内上下界均无真顶点。可以同时减小状态和各 $K_o$。对以下每个要求分别只须保留常数个标号的状态及常数个指定源的余量。

1. 只删纯标记时，一只指定输出格连同原有屋面标记、上下沿和类别完整保留。
2. 同时减真面及标记时，一只指定切开格的开投影被新切开格沿平行横截面完整细分。每个小条的全部开投影就是该处原投影的限制，旧开高度包含于新开高度。原屋面标记在所需处保持。
3. 同时减少时，一份指定附加切口的两端完整列可从新输出的横侧读回。由被切条格新露出的一道内墙的两收缩端，也可从期望长 $O(N)$ 的表读回。

保留余量只指给定源的数值不降，其他可以任意降低。常数在全篇一致，数目不依赖于所用余量。

<a id="size"></a>

## 2　计数及保持检验

每个开间隙与格相接的次数有常数界。沿这一开高度，实际真面不出现。填满直接墙只可能在通过所看投影的常数条原边上出现，覆盖改变只能在本边高度、实际真面或框处发生。辅助横墙若在此处，也只能占同一竖平面。它的接合沿真面、直接墙或起始列，沿列取正长部分时只会再用上述高度。也可先在一般高度看局部扇区，再按通过投影的原边实际高度分开。故 779 式 (2) 给附加切口计数。每多一只被切条格只断开原串的至多两处连接。合并与切开都在凸格中按整截面做。由 616、620 得规模及顶点断言。

固定一份检验及开间隙的内高，使之给出所需接触。依 779 第 3 节，保留一份最优下端、指定余量和所试边即可保持。开间隙的两端支撑也可留下。若减少真面或原边，旧 $M$ 开部只能被新进入的 611 横墙分开。在同一开截面中横墙一旦进入就贯穿，见 771 第 2 节。某道所需附加切口若恰被这种横墙经过，原截面已被隔开。否则该横标的旧开截面在同一只新整墙格中，原位置检验的边界接触由闭包保持，侧线检验的内部接触仍在。因此该横标在所需处仍被切开。

<a id="pure"></a>

## 3　只删纯标记

原非条格的一只原梯形先按 617 第 4 节及 620 整体保住。被切条格则保留两侧直接边的标签，按 617 第 5 节在这一只条格上使用第一次进入论证。两条零厚边由真面夹住，直接墙保留，真面不变，没有横墙能新进入。所指原条格作为整墙格原样保持。再保住一份使它切开的检验。

在这样保住的原梯形或原条格内，附加切口不能新增。确实每个内部横标的整个闭截面不动，生效检验只会减少，原位置用闭列、侧线用开格的条件也不动。保留相邻两头所用检验即可保持一只切开格。

对输出带格，先保住 620 的原带及所用两端墙。新露出的内墙由外侧那只被切条格保证，依上一段保住它。带内部分原条格可因丢掉墙而合并。可是在保住的带中没有附加切口能新进入。若新条格在内部横标 $c$ 被点到，按 779 的单调性，所用位置在原表也有相同生效间隙。侧线位置不在任何原边投影上，必在某只旧条格的开部。对原位置则沿正长接触取一般内高，原来至少有一只旧条格的闭列包含该高度附近的正长段。该条格的横标 $c$ 必在开区间内，因为它的四条边都沿 $x$ 严格单调，投影角仅有零厚度。两种情形都使带内某只旧条格本来就要单独留下，矛盾。原来外侧邻接非条格或启用墙之处仍用 617、620。故整带保持。

<a id="both"></a>

## 4　同时减少时的投影和端列

原非条格的一只原梯形按 771 第 2 节保住平行细分。再保住所需新横标的检验，按第 2 节仍有这些截面，其他新增切口亦全平行。

对被切条格，保住两道直接侧、两道零厚边的约束和各角支撑，再保住产生一刀的检验以及指定小格两端需要的检验。任何新进入的辅助横墙只把原投影分成平行条。固定其中一条，其开体在同一只新整墙格内。对每个中间横标，两端的直接侧或零边仍迫使投影不越过原界，正如 622 第 2 节。若该新格只取到原条格的一部分，它有横墙侧，按非条格切出。同样要检查内部横标两端以外的部分。在新横墙处已有限制，碰到原横标极端时，两条原邻边仍是支撑，不能越过。若整只旧条格未被分开，所保留的四边迫使投影完全相同。新格若成为非条格照旧切开，仍为原条格时由所保留的一刀保证不参与合并。于是每个所需小条都是一只完整输出格的投影。原三面标记按 620 保留，原角在截取侧上仍为角。旧开高度未被障碍侵入。

对于一道附加切口，保留两端的投影约束及真实列端支撑。按上一段和 617 第 3 节取单侧极限。由于该开截面只能整体被新横墙经过，两端及端列在一侧完整读回。对被切条格侧面新露出的内墙，保留该条格如上，另保留内墙两收缩端支撑。若旧条格仍为被切条格，在小表中逐被切条格列它的两道原直接侧端点。若已有辅助横墙切过它，各新整墙格为非条格。内墙上若有新的横墙到达，该间隙已启用，列启用间隙收缩端即可。否则整段在所取一岸仍邻接同一新整墙格。它若是非条格，就按外露或已启用间隙列收缩端。两端不能越过旧的真收缩对，论证与 617 第 3 节相同。上述三张小表由 611、616、620 及第 2 节均有期望长 $O(N)$。$\square$

<a id="chord"></a>

## 5　六边投影上的外缘

621 引理 2 也适用于本篇切开格。只需以分段仿射的两条纵向投影界代替仿射界，把界的拐角全列入旧标记。事实上，若一条外缘穿过的每只小格中，特殊邻片的截取都变成常规片，则跨相邻横切的另一端仍须在开部。它在同一条旧真折线上直通。最外两头的整条边落在原直边上，中途若经过界的拐角就含标记。因此合并仍迫使原片为常规四边形。这个证明不要求所有在原域内的平行切口都交到所看外缘。

由第 4 节，进一步保留特殊片及沿其每个真边的相邻支撑，622 第 3 节原样给出一条外缘开子弦。不同大格在同一小格开投影上的开高度仍有固定的上下次序。因此 729 引理 3 对本篇切开格成立，完整平行细分所需的成功路径总长仍由小格数的常数倍控制。

<a id="english"></a>

## English proof

### Construction and statement

Use the full-wall cells $\mathcal M$ of 616, counting strips with interior events as ordinary nonstrips as in 620. Compute the active tests of 779 once.

A primary test reaches $M$ if the open gap tested has positive length overlap with the closed fiber of $M$ at its position, allowing a projection boundary. A probe test reaches $M$ if the actual gap meets $M^\circ$ at its probe position in $x=c$. This projection avoids all original edges. For each reach with $c$ strictly inside the abscissa interval of $M$, take the whole section at $c$, merging duplicates.

1. Add these cuts to the original cuts of 620 in nonstrips.
2. Keep each original strip receiving such a cut separately, with both direct walls. Inside it make only the added cuts, with no further cuts through its four corners.
3. Merge remaining strips across internal walls into bands as in 616.

Call the first two types of outputs sliced cells. Each is an original trapezoid or strip restricted to an abscissa interval. Retain corner marks and the original interior-event marks. The tests themselves are not roof marks.

**Theorem 1.** The resulting $\mathcal Q_2$ is a convex partition of expected size $O(N)$. Projections have at most six sides. Neither roof has vertices in an open projection. Allow simultaneous state reductions and decreases in the reserves. Each of the following individual requirements uses only boundedly many specified label states and boundedly many specified reserve values to be retained.

* Under deletion of pure marks only, retain a given output cell with its type, roof marks and both roofs.
* Under joint thinning, retain the open projection of a given sliced cell as a complete subdivision by parallel sections into new sliced cells. The full open projection of each piece is the corresponding restriction, and old open heights remain inside the new ones. Keep the required original roof marks.
* Under joint thinning, read both complete end fibers of a specified additional cut at a new transverse side. Both tips of an internal wall newly exposed by a cut strip can also be read from a list of expected size $O(N)$.

### Size and preservation of a test

An individual gap has boundedly many local incidences. There is no real face in its open height. Only constantly many projected original edges pass through the position, and their filled direct coverage can change only at their actual heights, real faces or the frame. Auxiliary transverse walls there share one plane, with attachments on real faces, direct walls or the launch column. Equivalently, use local sectors at a general height, splitting at the bounded set of incident original edge heights. Apply (2) of 779. Each separately kept strip breaks at most two joins in its former chain. Cuts are whole sections and the original merging argument of 616 still applies. This proves the size and vertex assertions.

Keep the optimal lower certificate, reserve and tested edge of a witnessing gap with an interior height giving the required contact, using 779. Its end supports may also be kept. Only auxiliary walls of 611 can newly enter an old open full-wall cell under thinning. Such a wall fills the whole old open section once it enters, by 771. If it crosses at the required abscissa, the section has already been separated. Otherwise that open section is in a single new full-wall cell. Primary contact survives by closure and probe contact by interior inclusion. The cut is made there.

### Deleting pure marks only

In a nonstrip first preserve the entire original trapezoid by 617 and 620. For a separately kept strip retain its two direct labels. Use the first-entry argument of 617 Section 5 on this one strip. The real pinching faces remain, its direct walls remain, and no new auxiliary wall can enter. Preserve one witnessing test for a cut.

In either preserved domain the closed section at each internal abscissa is unchanged, the open test locations remain the same, and active tests can only be lost. Hence it suffices to keep the witnesses at the two abscissa ends of a particular output.

For a band keep the old band of 620 and its two required ends. At an internal wall newly used at an end, keep the cut strip across it by the preceding argument. Within the band strips may merge as walls disappear. Suppose a new strip is reached at an interior abscissa. By 779 the gap was already active at that position. A probe avoids all old edge projections and was inside an old strip. For a primary contact use a general height in the positive overlap. At least one old strip has positive overlap there in its closed fiber. An abscissa with positive fiber is internal to that strip since all four edges are strictly monotone in $x$ and the corners have zero thickness. In either case an old strip of this band would already have been separately kept. This contradiction and the original end witnesses of 617 and 620 prove exact band retention.

### Joint thinning

For an original trapezoid use the parallel subdivision of 771 Section 2. Keep the tests needed at the additional abscissae. The preceding contact argument retains those sections and further cuts are parallel.

For a separately kept strip retain the two direct sides, pinching constraints on both zero sides, corner supports, one test requiring a cut, and any tests needed at the two ends of the specified piece. Newly entering auxiliary walls can only subdivide it in parallel. Between such walls the old open portion lies in a single new full-wall cell. At each intermediate abscissa the original side constraints prevent projection extension in either ordinate direction as in 622. A new cell taking only part of the strip has a transverse side and is treated as a nonstrip. At a new wall the abscissa range is bounded by that wall. At an original extreme, both original incident edges remain supporting and prevent extension. If the entire open strip stays together, its four sides force exactly the same projection. A new nonstrip is sliced as usual. If still a strip, the retained cut prevents merging. Every required piece therefore has the complete open projection of an output. Triple marks are retained by 620, corners at the restricted ends remain corners, and old open heights have not been invaded.

For a specified added cut retain both end constraints and the true supports of the fiber endpoints. Take a one-sided limit as in 617 Section 3. A new auxiliary wall can only occupy the entire old open section, so the whole pair is read from one side. For a newly exposed internal wall keep its cut strip as above and the real supports of both tips. List the two original direct sides of each separately kept strip. If auxiliary walls split the old strip, the new full-wall cells are nonstrips. A new transverse arrival on the direct gap activates it and we list tips of activated gaps. Otherwise the whole gap still adjoins a single new full-wall cell on the specified side. If this is a nonstrip, use the exposed or activated gap list. The gap cannot extend beyond either retained pinch, as in 617. Together these lists have expected length $O(N)$ by 611, 616, 620 and the size estimate. $\square$

### Outer chords in the larger polygons

Lemma 2 of 621 extends to the present cells with piecewise affine ordinate bounds. All their corners are marked. If every restriction of the neighboring special panel along the chord became regular, at each intervening transverse cut the opposite endpoint would still be interior, continuing on the same true fold. At the extreme ends the entire other sides lie on straight old edges. A bend would be a marked corner. Gluing again forces an originally regular quadrilateral. Cuts missing the chord are irrelevant to this argument.

By the joint projection property, retaining the special panel and the neighbors across all its true sides gives an open outer subchord by 622 Section 3. Different large cells over the same small open projection still have a fixed vertical order. Thus Lemma 3 of 729 applies, bounding the total successful traversal length by a constant times the number of small cells.
