# 799　任意删去纯标记后，每只旧格的开部至多遇到十一只新格

2026-12-19 · [English proof](#english) · [整墙与合带](616_compressing_parallel_chords_between_zero_thickness_sides.md#bands) · [保住带格](617_local_retention_of_trapezoids_bands_and_exposed_tips.md#band) · [附加横切](780_single_round_transverse_cuts_and_clipped_four_sided_strips.md#pure) · [两份余量](782_two_independent_reserves_and_direct_signals_at_corners.md#direct) · [穿墙](798_propagating_a_transverse_cut_past_deleted_direct_walls.md#main)

<a id="main"></a>

## 1　单向重叠数

沿用 798 的固定真面及固定余量。两表均做完 782 第 2 节的空间分割，分别记为 $\mathcal Q_3,\mathcal Q'_3$。各格真实上、下界上的选线不影响这两份空间分割。

**定理 1。** 对每只 $Q\in\mathcal Q_3$，
$$
       \boxed{\#\{Q'\in\mathcal Q'_3:
                   Q^\circ\cap (Q')^\circ\ne\varnothing\}\le11.}    \tag{1}
$$
这里 $G'\subseteq G$ 任意，无须保留 $Q$ 的证据。若 $Q$ 来自原非条格，右端可用一。若来自单只被切条格，右端可用五。没有对每只新格遇到的旧格数作同样断言。

<a id="cut"></a>

## 2　只来自一只整墙格的情形

先看 780 第 1 节的切开格。$Q^\circ$ 在一只大表整墙格 $M^\circ$ 内。真面不动，小表填满直接墙是原覆盖的子集，能进入 $Q^\circ$ 的新墙只可能在 $x=$ 常数的平面中。大表已选的整截面全在 $Q^\circ$ 之外。按 798，若 $M$ 是原非条格，不能再有小表横墙或切口进入。若是被切条格，例外横标只可能来自 $M$ 的四个角。平行切开凸体至多给五片。每个连通开片都在同一只小格内，因直接墙的恢复也只取自填满覆盖。只看墙的相对开片已足够，若一张二维墙碰到三维开集，其中也有该墙的相对开部。

<a id="band"></a>

## 3　压缩的带格

现在 $Q$ 是大表最终留下的一只带格，可为恢复直接墙截出的子带。它由无内点事件、无附加切口的一串原条格拼成。开部的每道大表填满直接墙都是被压掉的整弦，跨相同两条零厚边，互不相交。先不看小表的压缩，列出这些弦中本边在小表仍在的那些。

1. 小表的 611 横墙和 780 附加切口均不能进入 $Q^\circ$。否则其某一相对开片进入一只原条格，798 会要求大表也在那里切开。内弦的投影沿 $x$ 严格单调，不能单独容纳这样的开片。
2. 每道留下的弦仍填满原来的整截面，因 $A,R$ 不变，原投影开段中没有站，收缩端仍由真面封住。小表没有固定站能在中间新增。原边高度不在这只开间隙中。因第 1 项，没有新的横墙接入，故按 611、616 仍为内墙。这里即使整条带两端的格没有保住，结论也适用。
3. 任意两道连续留下的弦之间，开部仍是一只小表整墙条格。确实真面、两道整弦和两条零厚边封住该体，内部没有其他墙，故开体不能越过任一侧，也没有再分割。真实上下沿在这里无内点事件，撤掉原弦时没有新增真顶点。第 1 项又排除附加切口。因此这些中间条格仍按 616 合为一带。按 782 引理 1，只删纯标记、固定 $K,J$ 时，直接记录费用不降。在原本压掉的弦上不能新恢复直接墙。故所有中间条格的开部合计至多遇到一只最终小格。

还剩至多两件端部。没有留下的弦时只取整带这一件。每件都是两条零厚边和两条直接边围出的凸四边形投影上的完整体，开部在**同一只**小表整墙格 $M'$ 内。第 1 项已排除两种横切。若还有 620 的横切进入某件的开部，它必在其中一只原条格内有相对开片。按 798 第 3 节，生成它的小表投影角在该原条格的闭投影内，因而也在该件闭投影内。由于整件的闭投影包含在 $\overline{\pi M'}$ 中，这一极点只能是该件的四角之一。于是每件至多有四个这样的横标，遇到至多五只最终小格。合计 $5+1+5=11$，得 (1)。$\square$

逐只原条格使用四角上界会按带内原弦数收费。这里用两道相邻保留弦之间仍然封闭，把所有可能的例外压在两个端部。

<a id="walk"></a>

## 4　在真实屋面下方走直线

设有一条普通真交段的子段，沿某一指定侧通过 $k$ 条连续原长列，在每列中都是完整真折线，沿路无三面点。在真高度的紧内侧读小表格，则依次遇到的正长开段数至多 $11k$。确实在每列内取朝格内的高度极限，真高度沿这条线仿射。每只小格凸，与微移后的直线交成一个区间。由 (1) 在每个大格内至多十一段。可先在各正长段上各取一处一般内点，再同时选择足够小的移量，故不受两端缩短影响。取必要的邻侧极限处理恰在边界上的方向。

同一结论用于从一只内部见证向一端走到实际墙。此计数只用小表的空间格，不沿小表一条排中所有选出的端线逐项走。

<a id="english"></a>

## English proof

### 1. One-sided overlap

Fix the true labels and both reserves as in 798. Let $\mathcal Q_3,\mathcal Q'_3$ denote the two spatial partitions of Section 2 of 782. Selecting folds on the true roofs and floors does not change these spatial cells.

**Theorem 1.** For every $Q\in\mathcal Q_3$,
$$
       \boxed{\#\{Q'\in\mathcal Q'_3:
                   Q^\circ\cap (Q')^\circ\ne\varnothing\}\le11.}    \tag{1}
$$
The inclusion $G'\subseteq G$ is arbitrary. No certificate for $Q$ needs to survive. For a cell from an original nonstrip cell the bound is one, and for a cell from a single cut strip it is five. We make no such assertion about the number of large-table cells meeting a single small-table cell.

### 2. Cells from one filled cell

First consider a cut cell of Section 1 of 780. Its interior is inside a single large filled cell $M$. The true faces do not change and the small filled direct walls are a subset of the original coverage. The only new walls that can enter $Q^\circ$ are therefore in planes of constant $x$. All sections already chosen in the large table avoid $Q^\circ$. By 798 no further transverse wall or cut can enter if $M$ is an original nonstrip cell. For a cut strip the exceptional coordinates are among those of the four corners of $M$. Parallel cuts of a convex body at these coordinates give at most five pieces. Each connected open piece is in one small cell since restoration of direct walls uses only the filled coverage. Relative open pieces of walls suffice throughout since a two-dimensional wall meeting a three-dimensional open set has relative interior in that set.

### 3. Compressed bands

Now let $Q$ be a final large-table band, possibly a subband cut out by restored direct walls. It is made of consecutive original strips with neither interior events nor added sections. Every large filled direct wall inside is a suppressed full chord. These disjoint chords join the same two zero-thickness sides. Before small-table compression, list those chords whose defining edges remain.

1. Neither a transverse wall of 611 nor an added cut of 780 in the small table can enter $Q^\circ$. Otherwise some relative open piece enters an original strip, where 798 would force a large-table cut. Projections of inner chords are strictly monotone in $x$ and cannot contain such an open piece.
2. Each remaining chord still fills its original section. The sets $A,R$ are fixed, the original open projection segment contains no station and the true faces still close the two tips. No fixed station can be added in between. The defining edge height is outside that open gap. By item 1 no new transverse wall attaches. Thus by 611 and 616 this is still an inner wall, even when the cells at the two ends of the band have been lost.
3. The interior between any two consecutive remaining chords is a small filled strip cell. The true faces, both full chords and both zero-thickness sides close this body, with no wall inside. It cannot extend across any side or be subdivided further at this stage. There is no true interior event on either roof. Removing original chords has created no true vertex. Item 1 excludes added sections. Thus these middle strips are combined by 616 into one band. By Lemma 1 of 782, deleting pure marks with $K,J$ fixed cannot decrease the direct record costs. No direct wall can be newly restored on a previously suppressed chord. All middle strips together therefore meet at most one final small cell in their interiors.

There are at most two end pieces left. With no remaining chord take the whole band as one piece. Each is a complete body over a convex quadrilateral bounded by two zero-thickness sides and two direct sides, with interior in **one** small filled cell $M'$. Item 1 excludes two types of transverse cuts. If a cut of 620 enters such an end piece, some relative open part enters an original strip in the piece. By Section 3 of 798 its generating projection corner lies in the closed projection of that strip, hence also of the end piece. Since the latter closed projection is contained in $\overline{\pi M'}$, this extreme point must be one of the four corners of the piece. Thus there are at most four such coordinates per piece and at most five final small cells meeting its interior. This gives $5+1+5=11$ and proves (1). $\square$

A separate four-corner charge for each old strip would depend on the number of suppressed chords. Closure between consecutive surviving chords confines all possible exceptions to the two end pieces.

### 4. Walking just below the true roof

Suppose a subsegment of an ordinary true intersection passes consecutively through $k$ original long columns on a given side, as a complete true fold in each, without a triple point. Read the small cells immediately inside the true height. The number of successive positive-length pieces is at most $11k$. Indeed the true height on the line is affine. Use the limit from inside each large cell. Each small cell is convex and intersects a slightly shifted line in an interval. By (1) there are at most eleven such intervals per large cell. One can first choose a generic point of every positive-length piece and then take a sufficiently small common shift, so shortening at the ends is harmless. Use the required one-sided limit in boundary directions.

The same count holds going from an interior witness to an actual wall. It counts spatial cells of the small table without enumerating all selected folds of any one of its runs.
