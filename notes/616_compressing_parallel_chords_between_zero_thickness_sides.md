# 616　把同跨两条零厚边的直接墙压成一带

2026-12-18 · [English proof](#english) · [平行补墙](611_parallel_transverse_walls_with_one_turn_on_direct_edge_walls.md#main) · [未启用的直接格](613_preserving_a_cell_under_deletion_of_edge_only_marks.md#basic) · [竖列凸包](615_exponential_conflicts_per_projected_side_in_the_spatial_core.md#main)

<a id="main"></a>

## 1　先补回全部直接墙，保留原来的横墙

在 [611](611_parallel_transverse_walls_with_one_turn_on_direct_edge_walls.md#direct) 的一般位置和四面体外框下，$A,S$ 不交，$B\subseteq S$，$R=A\cup B$，$L=A\cup S$。写 $\mathcal C$ 为 611 的空间格，$H$ 用该篇的站上计数。记
$$
                M=1+|L|^2+H+m_R .
$$
逐格投影边数之和为 $O(M)$。投影边分两种。开边上高度区间为正长时，它是一张竖直侧面的投影，称正厚边。否则整边厚度为零，来自两张真面的交线，框面也算。后一断言见 [615 第 2 节](615_exponential_conflicts_per_projected_side_in_the_spatial_core.md#edge)。

把每条直接带填满，保留原有横墙，不把横带填满。真面仍是 $R$。记所得格族为 $\mathcal M$。开直接带只取决于 $A,L$，在其中忽略本边自身，用 $B$ 切出的格一律当墙。等价地，在每个实际边点上下直到首张其他 $A$ 面均作竖切，按两侧极限取闭包。这样在 $A,B$ 不动而删纯标记时，**留下的边上直接墙的总覆盖不变**。

**定理 1。** 可将 $\mathcal M$ 中的一些四边形投影格逐串并回去，再把其余格按投影切开，得到 $\mathcal C$ 的凸细分 $\mathcal Q$，满足
$$
                |\mathcal Q|=O(M),\qquad v(\pi Q)\le4
                         \quad(Q\in\mathcal Q).                 \tag{1}
$$
每只 $Q$ 在它的整个投影上保留原格的完整竖截面。更具体地，待切开的 $\mathcal M$ 格的投影总边数为 $O(M)$。即使把各串最外面的两道墙都算上，所需额外的直接墙也仅 $O(M)$ 道。这里不需要估计 $|\mathcal M|$。

单按 611 的投影计数也能在 $\mathcal C$ 上画梯形。本篇采用另一组切口，目的是让每条新射线在投影内走到**第一张填满的直接墙**或收缩处就停。这样可以在删去部分真面后重新识别起点。

<a id="chord"></a>

## 2　新补的墙都是两端收缩的整截面

一只补回的开直接格 $D$ 没有接入，不含本段 $e$，也不以正长度接触站。它有两个收缩端。除本边在真实投影上的必然关联外，取一般位置，收缩端横标和站横标不重合。确实端点是另两张真面交线在 $P_e$ 上的点，意外相等只涉及有限多个位置。框不接触输入。$D$ 内没有旧真面或另一直接墙。后者的投影相遇早已列站。横墙不能穿过它，也不在这里截止，否则 611 已经把它启用。因此 $D$ 在唯一的旧开格 $C^\circ$ 内。

在本带开部，$D$ 的上下界都由实际真面或框给出。在开投影每一点，它的开列恰是 $C^\circ$ 的整列。否则真障碍进入开格。到端点时截长降到零。由凸性，$C$ 在该投影位置的闭截面也是单点，投影不可能在同一条直线上继续延伸。于是
$$
                  \overline D=P_e\cap C .
$$
它的投影为贯穿 $\pi C$ 的一条直弦，两端分别落在两条不同的零厚边的开部。端点处若是原拐角，还须有第三张真面或原竖墙在该点，已由一般位置和开带内的相遇规则排除。

称这些补回的整截面为内墙。它们在每个 $C$ 中给出的弦两两不交，连端点也不同。若两弦在投影内部相交，它们都占满相交位置的竖列，而不同直接墙的交点已列站。同一支撑在同一格中只有一张整截面。沿不同 $C$ 分开做此论证。加内墙只是用平面整切，所得 $\mathcal M$ 确实为凸分割。原来的正厚边从不被内墙的端点分割。

<a id="bands"></a>

## 3　只看单格自己的形状就能识别要并的四边形

在 $\mathcal M$ 中，把投影恰为四边形、两条相对边为直接墙的正厚边、其余两条为零厚边的格称为条格。直接墙可以本来就在。只按本格自己的侧面判断，忽略对岸分点。其余称为非条格。

把共享同一道内墙的两个条格相连。内墙整个开部两侧各只有一格。每个条格至多连两次。在一个 $C$ 中，逐条画互不相交的弦，每次在一个多边形内切一刀，所得邻接图是树。因此相连的各串都是路径，孤立条格也作一串。每次合并时，两条零厚边各沿原投影的一条直边继续。故每串的并仍投影为四边形，有两条零厚边和两条原状的直接侧面。它占满原格 $C$ 在此四边形上的全部高度，因而是凸体。称为带格。

给定 $d=v(\pi C)$。一条内墙弦的两端所在边不同。把同跨一对边的多条弦合为一组。每组中相邻两弦之间没有别组弦。事实上中间的四边形在原边界上只用那两条边，内部弦不能接到别处。因此同组相邻弦之间都是条格，且在同一串内。

只留每组一弦，将所用的原边各收缩成一点，得到圆盘中顶点在边界上的无交叉简单图。故组数为 $O(d)$。每组仅保留首末弦，单弦组留一条。删掉的都是串内切口。现在所余多边形的总边数至多 $d$ 加留下弦数的两倍。再删串内的其余切口只会降低总量。这就给出 $O(d)$ 的非条格总边数及带格个数。

<a id="cut"></a>

## 4　沿平行方向分割非条格

在非条格 $P$ 的投影内，通过每个拐角作 $x=$ 常数的完整弦，按相邻不同横标切成梯形，含三角形的情形。竖直提升这些切口。原本投影在 $x=$ 常数上的边是横墙边，它在凸投影的极端，无须再向内发射。可在 611 的一般位置中要求所有非横墙支撑给出的不同投影角点有不同横标，除强制关联外。直接墙与真交线的投影都不垂直于 $x$ 轴。所得小格加上第 3 节的带格就是 $\mathcal Q$。对 $C$ 求和得到 (1)。$\square$

有两点供后面使用。第一，非条格的每一张内墙侧面，或带格外侧用到的内墙，必邻接一只非条格。否则两边应已合并。第二，非条格内切口的远端若仍有正厚度，必在直接墙上。平行横墙绝不会在这条射线的中途把它截断。

<a id="english"></a>

## English proof

Use [611](611_parallel_transverse_walls_with_one_turn_on_direct_edge_walls.md#english) with disjoint $A,S$, $B\subseteq S$, $R=A\cup B$ and $L=A\cup S$. If $H$ is the station count there, set $M=1+|L|^2+H+m_R$. The cells $\mathcal C$ have total projected size $O(M)$. A side of a projected polygon has positive thickness in its relative interior, or zero thickness throughout. In the latter case it lies on the projection of a true intersection line, including frame supports, as in [615](615_exponential_conflicts_per_projected_side_in_the_spatial_core.md#english).

Fill every direct strip completely, keeping just the transverse walls already built and the true faces $R$. Call this subdivision $\mathcal M$. In the direct carrier omit the edge's own face and take the whole initial $A$ gap around the actual edge at every position, with one-sided closures. In particular deleting pure marks leaves the total wall coverage of each retained direct carrier unchanged.

**Claim.** By joining certain runs of cells of $\mathcal M$ and cutting the other cells in projection we get a convex refinement $\mathcal Q$ of $\mathcal C$ with
$$
               |\mathcal Q|=O(M),\qquad v(\pi Q)\le4 .
$$
All cells use the complete fibers of their original cells. The cells of $\mathcal M$ to be cut have total projected size $O(M)$. No bound on $|\mathcal M|$ is needed. The new shots will stop at the first filled direct wall or at a collapse.

**Added sections.** An added open cell $D$ in a direct strip has no arrival, does not contain the edge $e$ and has no positive contact with a station. It collapses at both ends strictly inside the strip. Indeed the end is the intersection of $P_e$ with the intersection line of two other real faces. Genericity excludes accidental coincidence with a station. There are no real faces in $D$ and no other direct wall there since projected contacts are stations. A transverse wall cannot cross $D$ and any arrival there would already have activated it. Thus $D$ lies in a single $C^\circ$.

Its upper and lower boundaries come from actual faces or the frame. Hence each open fiber in the open projection is the entire open fiber of $C$. The closed fiber at each end is a singleton by convexity, and the projection cannot extend along the same line past this end. Thus $\overline D=P_e\cap C$. The projection is a chord with ends in the relative interiors of distinct zero-thickness sides. An original corner at such an end would require a third real face or a prior wall, excluded by genericity and the contact rules. Call each added section an internal wall. In one $C$ their chords are pairwise disjoint with distinct endpoints. An interior intersection would use the same fiber on two direct carriers, where a station would have been required. Each carrier gives at most one whole section of this cell. This proves convexity of $\mathcal M$. No old positive side gets split at these ends.

**Runs.** Call a cell of $\mathcal M$ a strip cell if its projection is a quadrilateral with two opposite positive sides on direct walls and two zero sides. A direct wall may have been present already. Test the cell's own sides, ignoring marks across them. Call all other cells ordinary. Connect strip cells sharing an internal wall. This graph has maximum degree two and is a subgraph of the tree dual to the disjoint chords in each original polygon. Each component is a path, possibly a singleton. Its union projects to a quadrilateral since both zero sides continue along straight sides throughout. It has two unchanged direct facets and uses the complete fibers of $C$ over this quadrilateral. The union is convex. Call it a band.

For $d=v(\pi C)$ group chords by the unordered pair of sides they join. Consecutive chords in one group bound a strip cell. A different chord between them would also have to join these same sides. With one representative per group, contracting boundary sides gives a simple outerplanar graph, hence $O(d)$ groups. Retain only the first and last chords of each group. All discarded cuts are internal to runs. The remaining polygons have total size at most $d$ plus twice the number of retained chords. Dropping the remaining cuts within runs can only decrease this. Ordinary cells have total projected size $O(d)$ and there are $O(d)$ bands in $C$.

**Parallel cuts.** In each ordinary cell cut the projection at the distinct $x$ coordinates of its corners by full chords of constant $x$, and lift vertically. This gives trapezoids, allowing triangles. A side at constant $x$ comes from a transverse wall and lies at an extremity. All direct and true ridge projections are $x$-monotone. We may separate the $x$ coordinates of distinct projected corners defined without transverse planes except for forced incidences, by the finite generic choices in 611. These pieces and the bands give the asserted bounds.

Every internal wall still used on a band or an ordinary cell is incident to an ordinary cell. Otherwise it would have been removed inside a run. Every interior shot with positive thickness at the far end reaches a direct wall. Transverse walls are parallel to it.
