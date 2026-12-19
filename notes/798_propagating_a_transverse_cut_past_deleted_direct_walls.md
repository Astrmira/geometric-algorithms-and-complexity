# 798　新增横切穿过被删的直接墙时，原表在该墙侧也切开

2026-12-19 · [English proof](#english) · [起始列](611_parallel_transverse_walls_with_one_turn_on_direct_edge_walls.md#transverse) · [填满](616_compressing_parallel_chords_between_zero_thickness_sides.md#chord) · [角切口](620_slicing_all_interior_roof_vertices_without_a_moment_loss.md#main) · [单侧分隔](778_vertical_anchors_and_separating_labels_in_a_transverse_section.md#main) · [横切检验](779_activating_transverse_sections_at_true_and_edge_only_probes.md#same) · [切开格](780_single_round_transverse_cuts_and_clipped_four_sided_strips.md#main)

<a id="main"></a>

## 1　只删纯标记，保留全部余量

固定 $A,B$，真实输入为 $R=A\cup B$，并固定 782 的两张完整余量表 $K,J$。大表使用纯标记 $G$，小表使用任意 $G'\subseteq G$。下文的内、外和相交都在空间中按实际开高度说。设 $\mathcal M,\mathcal M'$ 是 616 的两份整墙分割，尚未压缩内墙。两份表使用同一套事先微移。大表的每只 $M\in\mathcal M$ 有下列性质。

**引理 1。** 在横标 $c$ 的开截面 $S=M^\circ\cap\{x=c\}\ne\varnothing$ 上，假设小表有下列任一种横向墙片与 $S$ 有相对开交。

1. 611 的起始事件横墙。
2. 780 的附加切口。
3. 620 通过真内点事件或原非条格投影角的切口。

则大表在 $M$ 中也沿 $c$ 切开，至多有下列例外。小表用了一个投影角，这个角就是 $M$ 自己的投影角，并且大表的 $M$ 是不含内点事件的条格。

这里所称大表切开包括 620 和 780 的两种切口。并不要求小表在切口的生成端保留原来的一整只格。

<a id="cross"></a>

## 2　穿过一道被删的直接墙

固定一处小表横向墙片的开部。对后两类，取它在小表整墙格 $M'$ 内的开截面 $S'$。第一类取 611 的一道开间隙，从起始列走到截止处。三类中的这片开截面都是凸的，内部无真面及小表填满直接墙。第一类中横墙自身不作为障碍。

若从 $S\cap S'$ 向 $S'$ 另一点前进而在 $S'$ 内离开 $S$，可选一般穿出高度。大表在此有一道小表未留的填满直接墙。确实真实高度没动，两个不同的横切平面不相交，$c$ 在 $\pi M$ 的横标开区间内，切在同一平面上的旧横墙也不可能只挡住 $S$ 的一部分边缘。更具体地，$S$ 的端列若在 $S'$ 内有正长接触，投影的端位置由 $\pi M$ 的非竖直正边给出，零厚度处不可能在 $S'$ 内。此正边必是直接墙。保留下来的直接墙在两表的填满覆盖相同，故这里的支撑边 $e$ 来自 $G\setminus G'$。

取 $e$ 在 $M$ 这一侧紧邻的预定侧线。穿出处的开高度可避开一切真截高及实际原边高度。因 $S'$ 开，侧线的相应内点在 $S\cap S'$，可先定微移再取 $x=c+\sigma\xi$ 的单侧极限。该处 $e$ 的竖切在 778 意义下有资格。它的填满高度直到第一张其他 $A$ 面。若端列恰在投影角或原边端点，沿所用单侧取在该侧继续的正边。非极端横标两侧都有这样的边。特殊投影位置还适用 778 第 2 节的例外边规定。

现说明小表用来生成横切的资料足以使大表中该侧线的检验生效。

* 对附加切口，沿用其源 $o$、方向和生效高度。由 779 第 4 节，原位置的闭列锚或侧线的内点都给出上述新侧线的分隔上界。这里先在小表中比较数值，未要求 $e$ 已在小表。$d_o$ 只看 $A,B$，从小表回到大表不变，$h_o^0$ 不增。于是大表用同一 $K_o$ 即可。
* 对 620 的两种切口，以内点事件或原角列的一个端点为 $o$，其小表费用为零，见 779 第 1 节。该点在开截面闭包内。取趋近该点的内点，按 778 的极限闭包定义，锚点就是 $o$，竖列和分隔两项均为零。这个论证也允许角列只有一个点。确切地，对趋近序列中每一固定内点，先令 $\xi\downarrow0$，各单标号片与新侧线处相同，再在这同一组闭极限中取端点。
* 对 611 的横墙，取所用起始列开间隙的一端为 $o$。该端是真高度、框或起始高度，已由 779 第 1 节列入且费用为零。从开横墙的内点沿同侧极限回到该端，仍给同一个锚。开横墙中无 $A,B$ 截段和它们的端切，因横带止于第一条填满直接墙。故 778 的同一极限证明适用。

因此，若小表的该片越过大表 $S$ 的边缘，大表就在 $M$ 的内部有一次生效侧线检验。780 要求沿 $c$ 作完整截面。对第一类，上述 $S'$ 专指所取的一个开横墙格。

<a id="inside"></a>

## 3　生成点就在原截面上

余下 $S'\subseteq S$。若为附加切口，生成它的侧线内点仍在 $S$ 中，或所用原位置闭列仍有正长接触。按 779 第 3 节只添纯标记，旧检验仍生效。

若为 611 的横墙，原出发事件仍在。起始列的真间隙未变。到所取内点之前的一般开路未跨过大表直接墙，故同一横墙在大表已到此处，与 $S$ 在开格中矛盾。这里在起始列取正长开接触的内高。若大表有另一道直接墙恰在该列而沿所用方向立即阻断，须在这个正长区间内通过同一投影位置。611 的起始事件处，除事件本身的关联原边外无这样的原边，关联的边在两表都在。

最后看 620。$S'$ 内有一点在 $M$ 和 $M'$ 的开部。贴近 $c$ 的充分窄开条内，大表 $M$ 被这条开条截出的部分包含在 $M'$ 中。实际上真面和小表直接墙不能进入 $M^\circ$。其他横标的横墙可用开条避开。同横标的小表横墙若进入 $S$ 必贯穿 $S$，因为在开部不能被真面或小表直接墙截停，见 771 第 2 节。这与 $S'$ 在此属于小表开格矛盾。由连通性即得包含。因而 $S=S'$，且在附近有上述单向包含。

若生成横标的是真内点事件，同一真顶点落在 $\pi M$ 的内部，局部真实屋面未变，故大表也切开。若是小表投影角，它在 $\overline{\pi M}$ 上且是该投影的极点。否则穿过此点的一小段两边都在大表闭投影内，局部包含使它也在小表闭投影内，违反极点性。故它是 $M$ 自己的角。除原条格外，620 已沿这个横标切开。这证明引理。$\square$

<a id="english"></a>

## English proof

### 1. Fixed true labels and fixed reserves

Fix $A,B$, the true labels $R=A\cup B$ and both full reserve tables $K,J$ of 782. Use pure marks $G$ in the large table and any subset $G'\subseteq G$ in the small table. Work in space at actual open heights. Write $\mathcal M,\mathcal M'$ for the filled partitions of 616 before compressing inner walls. Use the same prescribed shifts in both tables.

**Lemma 1.** Let $M\in\mathcal M$ and $S=M^\circ\cap\{x=c\}\ne\varnothing$. Suppose one of the following small-table transverse pieces has relatively open intersection with $S$.

1. A transverse wall from a launch event of 611.
2. An added section of 780.
3. A cut of 620 through a true interior event or a projection corner of an original nonstrip cell.

Then the large table also cuts $M$ at $c$, with at most the following exception. The small table used a projection corner that is a projection corner of $M$ itself, and $M$ is a strip cell without an interior event in the large table.

The large-table cuts include both 620 and 780. No preservation of a whole cell at the source is required.

### 2. Crossing a deleted direct wall

Fix an open piece of the small-table transverse wall. In cases 2 and 3 take the open section $S'$ of its small filled cell $M'$. In case 1 take one open gap of 611 from the launch column to its stopping boundary. In all three cases the open section is convex and free of true faces and small filled direct walls. In case 1 ignore the transverse wall itself as an obstacle.

Suppose one can move from $S\cap S'$ toward another point of $S'$ and leave $S$ inside $S'$. Choose a generic exit height. A filled direct wall absent in the small table occurs there in the large table. Indeed the true heights are fixed, distinct transverse planes do not meet, and $c$ is interior to the abscissa range of $\pi M$. A transverse wall at the same coordinate cannot bound just part of the edge of $S$. More explicitly, a positive length of an end column of $S$ inside $S'$ is supported in projection by a nonvertical positive side of $\pi M$. A zero thickness point cannot be inside $S'$. The positive side is a direct wall. Retained direct walls have the same filled coverage, so the supporting edge $e$ belongs to $G\setminus G'$.

Take the prescribed side line next to $e$ on the side of $M$. Avoid all true section heights and actual edge heights in the open exit interval. Since $S'$ is open, the shifted point lies in $S\cap S'$. Fix the shift before taking the one-sided limit at $x=c+\sigma\xi$. The vertical cut from $e$ is eligible in the sense of 778 since it fills the height up to the first other $A$ face. At a projection corner or an edge endpoint choose the positive side continuing in the prescribed direction. Such a side exists on either side of a nonextreme abscissa here. At a special projection position the exceptional edges of Section 2 of 778 are also available.

We check that the data generating the small transverse wall activate this side line in the large table.

* For an added section use its source $o$, direction and active height. By Section 4 of 779 either the original closed-column anchor or the interior side point gives the separation bound at the new side line. This compares numerical values in the small table without requiring $e$ to be present there. The value $d_o$ uses only $A,B$ and is unchanged on returning to the large table. The cost $h_o^0$ cannot increase. Thus the same $K_o$ suffices.
* For the two cuts of 620 take the interior event or an endpoint of the original corner column as $o$. Its small-table cost is zero by Section 1 of 779. This point is in the closure of the open section. Approach it by interior points. In the limiting closures of 778 the anchor is $o$ itself, with both the vertical and separation terms zero. This allows a corner column consisting of one point. More precisely, at each fixed interior point of the sequence first take $\xi\downarrow0$. The individual label pieces agree with those at the new side line. Then take the endpoint in those same closed limits.
* For the wall of 611 take an endpoint of the open gap used on the launch column as $o$. It is a true height, a frame height or the launch height, included with zero cost in Section 1 of 779. Approach it from the interior of the open wall on the same side. The wall interior avoids all $A,B$ traces and their endpoint cuts since the transverse band stops at the first filled direct wall. The same limiting argument of 778 applies.

Thus whenever the small piece extends past the edge of $S$, the large table has an active side-line test inside $M$. Rule 780 cuts the whole section at $c$. In case 1 the notation $S'$ above refers to just one open transverse wall cell.

### 3. The source is already on the original section

It remains to treat $S'\subseteq S$. For an added cut its generating side point is still inside $S$, or its original closed column still has positive-length contact. By Section 3 of 779 the old test remains active when adding pure marks.

For a wall of 611 the launch event is still present. The true gap on the launch column has not changed. A generic open path to the chosen point crosses no large direct wall, so the large transverse wall already reaches that point. This contradicts its location inside $M$. Here we take an interior height in the positive-length contact at the launch. Another large direct wall blocking the chosen direction immediately at that column would have to pass through the same projection point within this interval. At a launch of 611 only the incident defining edges can do this and they occur in both tables.

Finally consider 620. A point of $S'$ belongs to the interiors of both $M$ and $M'$. In a sufficiently narrow open slab about $c$ the portion of $M^\circ$ in the slab is contained in $M'$. Indeed no true face or small direct wall enters $M^\circ$. Transverse walls at other coordinates can be avoided by the slab. A small transverse wall at this coordinate entering $S$ would cross all of $S$, since neither a true face nor a small direct wall could stop it in the interior, as in Section 2 of 771. This contradicts the open small cell at $S'$. Connectivity gives the inclusion. Consequently $S=S'$ with the indicated one-sided inclusion of cells nearby.

For a true interior event the same true vertex is interior to $\pi M$ and the local true roof is unchanged. The large table therefore also cuts there. A generating projection corner of the small cell belongs to $\overline{\pi M}$ and is an extreme point of that projection. Otherwise a short segment through it in the large closed projection would also lie in the small closed projection by local inclusion, contradicting extremality. Thus it is a corner of $M$ itself. Except in an original strip cell, 620 already cuts at this coordinate. This proves the lemma. $\square$
