# 778　横截面中从一列出发，按隔开的标号数计可达墙位

2026-12-19 · [English proof](#english) · [横侧的余项](777_a_short_trace_to_a_zero_side_and_checks_of_post_recovery.md#left) · [单张截段](739_common_scans_with_finite_segments_and_persistent_endpoint_cuts.md#clip) · [整墙](616_compressing_parallel_chords_between_zero_thickness_sides.md#main) · [区间证据](773_free_deletion_of_edge_marks_by_fractional_witness_counting.md#main)

<a id="main"></a>

## 1　先固定一个横标和一个空间点

取 611 的一般位置，再作 729 第 2 节的选择。取有限表中的横标 $c$ 和空间点 $o=(c,y_0,z_0)$。在 $x=c+\sigma\xi$ 平面工作，$\sigma=\pm1$ 分开，$\xi>0$ 取充分小。先定一切侧线的内移量，再取 $\xi$。下文的闭包在 $\xi\downarrow0$ 时取极限，即取这些闭多边形的极限点集。有限条直线的相交次序在每侧最终不变，允许正面积的格在极限变薄。

用 $A$ 和框的真截段，从 $A$ 截段的自由端向上、下切到第一张其他 $A$ 面或框。记所得开凸格为 $P$。这是 722 第 2 节的平面分割。每个 $i\in B$ 在 $P$ 内单独给出一个分割。用其实际截段，两个自由端作相同的竖切，仍只由 $A$ 和框截停。只要一道竖切进入 $P$ 就贯穿相应开列。每个开片凸，见 739。$G$ 暂不隔开任何点。

给 $P$ 内避开这些分割边界的一点 $q=q(\xi)$，使它所在的各片在上述单侧读法中确定。$P_i(q)$ 是单放 $i$ 时包含它的开片。记极限闭包为 $[P]$ 和 $[P_i(q)]$。在 $x=c$ 的旧源列上取锚点 $a=(c,y_0,z)$。记
$$
 \begin{aligned}
 n_o(z)&=\#\{i\in R\cup\{\text{框面}\}:
       z_i(c,y_0)\in[\min(z,z_0),\max(z,z_0)]\setminus\{z_0\}\},\\
 d_o(q)&=\min_{a\in[P]}
    \left(n_o(z)+\sum_{i\in B}{\bf1}_{a\notin[P_i(q)]}\right).
 \end{aligned}                                                     \tag{1}
$$
只计实际高度，空最小值为无穷。第二行的最小值遍及所述竖线与 $[P]$ 的交。给一个标号只计一次分隔，即使它在这里有两道竖切。第一行另计。

**引理 1。** 在同一个 $P$ 内，只要可连通地移动而不碰任何 $B$ 截段及其端切，$d_o$ 不变。固定所试位置，增加 $s$ 张真面时，原来有限的值不降且至多增加 $2s$。只删纯标记不改变它。

这些断言由 (1) 逐项可见。新增边正好通过目标时，指定局部开片，在这个开片内取一点作检验。旧状态在同一点的读数才参与比较。

<a id="walls"></a>

## 2　只试指定的列

给每条实际经过横标 $c$ 的原边 $e$，取投影支撑的两条紧邻平行线，按 727 的内移约定。可试的列是这些侧线在 $x=c$ 处的 $y$，移到 $c+\sigma\xi$ 后也可沿同一侧线取值。另可试 $y_0$ 及其固定常数种单侧极限。先只用 $A\cup B$ 的原边。

对一条边的侧线和一只 $P$，要求 $e$ 在本横截面发出的竖切通过 $P$，或者给出它的一条正长竖侧。允许以下常数条例外边在任意 $P$ 试。若 $c$ 恰为原顶点、原边和面的实际相交、原边投影相交、或原边投影线同两面交线投影的孤立交点的横标，加入经过该特殊投影位置的原边。按 729 每个 $c$ 只有一个这样的投影位置，原边数有界。共线的强制关联不据此列整条线。所有移量可对有限可能同时选得足够小，使不同的原边位置在横向的严格次序不变。

一列在一只 $P$ 内分成开高度间隙，以实际 $B$ 截高分开。在竖切上按一侧读。计列时保留来源边、方向及 $P$。同一间隙内 $d_o$ 恒定。给定 $j\ge0$，只留 $d_o\le j$ 的间隙。

**定理 2。** 每个 $o$ 的可用列数为 $O((1+j)^2)$，可用间隙数为 $O((1+j)^3)$。估计对任意 $A,B$ 一致。若再计 $x=c$ 处的实际开间隙，只要其紧内点在所试单侧间隙内，仍有相同阶的界。

<a id="count"></a>

## 3　证明

先在源列上看 $n_o\le j$ 的高度。只出现 $O(1+j)$ 个真实高度及其间的开区间。这里把 $z_0$、端点和各次并列分开。$A$ 分割在源列上的极限边界，除实际截高以外，只可能来自支撑投影经过 $(c,y_0)$ 的原边竖切。后一种原边只有常数条，竖切端点也只有常数个。同样，对非 $A$ 原边，这种强制经过的竖切总数仍有常数界。

因此可把上述高度分成 $O(1+j)$ 个点或开区间，使每份上可用的 $P$ 及各单标号片的极限闭包成员关系不变。这里指对每个固定 $P$ 的单标号分割，所有标号共用这些分点。确实每条片边来自实际截段、$P$ 边界或所述竖切。竖边的端点若不是截段自身的端点，就在实际截段或框上。每份只邻常数只 $P$，因为在给定空间点只有常数张真面和常数条原边的竖切可以通过。即使有消失的窄片，取极限时当地也只用这些支撑。故只需 $O(1+j)$ 份 $(a,P)$，每份任选一个代表。

固定一份。在 $P$ 内从 $y_0$ 向任一方向看。每道严格夹在 $y_0$ 与所试位置之间的 $B$ 端切，均使所属标号在 (1) 中付一。因为贯穿的竖切把整只 $P$ 分成两边，目标所在开片的极限闭包不含 $a$。一个标号至多给两道。只计极限横向位置严格不同的切口即可，重合和贴住 $y_0$ 的原边只有常数条。$A$ 的竖切只能是 $P$ 的竖侧。连同例外边及两种侧移，至多 $O(1+j)$ 列能用。

固定其中一列，取任意两个合格间隙。在它们之间的每个 $B$ 截段把两点放在该标号的不同开片中。除非两片的极限闭包都含 $a$，该标号必在至少一头付一。这个例外若发生，$a$ 在该标号的截段或端切上。为看清最后一点，在限制到 $P$ **以前**看两片。若由竖切分开，两个横向闭半平面只能在切线上共有 $a$。否则两点在同一无端切的条中，由实际段的上下分开。极限取等仍在实际段的闭范围内。故例外只有常数个。两间隙之间至多 $2j+O(1)$ 个截高，取最外两份即得 $O(1+j)$ 个合格间隙。这里两份用同一个代表锚点。

最后，从 $x=c$ 的正长开间隙在内部取一点，避开截高并作所指单侧读取。两份不同的旧间隙若读到同一个新间隙，中间消失的实际截高必位于一条原边上。同一投影位置这样的标签只有常数个。合并以上各数即得定理。$\square$

本篇没有给离源近的全部二维格数作估计。若一个凸多边形有许多边，一步就有许多邻居。这里用的是原边竖切的位置。

<a id="english"></a>

## English proof

### A distance for transverse sections

Fix the general position in 611 and 729. Let $o=(c,y_0,z_0)$ be fixed. Work on each side separately in $x=c+\sigma\xi$, $\sigma=\pm1$, for sufficiently small positive $\xi$. Fix probe offsets before taking $\xi$ small. For an open polygon in this section, brackets denote the limiting closed set as $\xi\downarrow0$. The combinatorics stabilize on each side by finiteness and linearity. A positive-area cell can have a thin limit.

Use the actual $A$ segments and the frame. Cut vertically from each free endpoint to the first other $A$ face or the frame. Denote the open convex cells of 722 by $P$. Each $i\in B$ separately partitions $P$ by its actual segment and the same endpoint cuts, still stopped only by $A$ and the frame. An endpoint cut entering $P$ spans the corresponding open fiber. Each open piece is convex by 739. Write $P_i(q)$ for the piece containing a test point $q=q(\xi)$ with stable incidence in the open pieces. Marks in $G$ play no role in this partition.

For $a=(c,y_0,z)$, let $n_o(z)$ count actual $R$ and frame heights between $z_0$ and $z$, including the endpoints but omitting $z_0$. Put
$$
 d_o(q)=\min_{a\in[P]}
  \left(n_o(z)+\sum_{i\in B}{\bf1}_{a\notin[P_i(q)]}\right),       \tag{1}
$$
where the minimum runs over that single vertical line, with empty minimum infinite. One label contributes at most one separator and at most one height.

**Lemma 1.** The value is constant under connected motion in $P$ avoiding every $B$ segment and endpoint cut. At a fixed test point inserting $s$ real triangles increases a finite value by between zero and $2s$. Deleting pure marks leaves it unchanged.

All assertions follow termwise from (1). For a new boundary specify a local open piece and compare at the same interior test position in both states.

### Probes

At an original edge $e$ meeting abscissa $c$, use the two preset parallel offsets of 727, evaluated at $c$ or followed to the nearby section. Also allow the central ordinate $y_0$ with a bounded number of one-sided readings. First use only edges of $A\cup B$. For an edge probe in $P$ require its vertical cut to cross $P$ or supply a positive vertical side. Allow a bounded exceptional set of edges to probe every $P$. When $c$ is the abscissa of a vertex, an actual edge-face incidence, a projected edge crossing or an isolated intersection of a projected edge line and a projected two-plane intersection line, allow the original edges through that special projection. There is at most one such projection at $c$ by 729. Forced coincident lines contribute no continuum of exceptions. Choose offsets small enough to preserve every strict order between distinct original edge positions. Split each probe in $P$ into open gaps by actual $B$ heights, reading a vertical cut from one side. Keep the edge identity, side and $P$.

**Theorem 2.** For $j\ge0$ at most $O((1+j)^2)$ probes have a gap of distance at most $j$, and the number of such gaps is $O((1+j)^3)$, uniformly in $A,B$. The same bounds hold for actual gaps at $c$ read by an interior point on the specified side.

**Proof.** Along the line of anchors with $n_o\le j$ we have $O(1+j)$ actual heights and intervals. Separate $z_0$, endpoints and ties. The limiting boundaries of the $A$ partition meet this line only at actual heights or on vertical cuts of edges projecting through $(c,y_0)$. There are constantly many such edges even counting non-$A$ edges. The endpoints of their vertical cuts add boundedly many divisions. The same list of divisions suffices for all the individual partitions within the various $P$. All their boundaries come from the listed cuts, the $P$ boundaries and actual segments. Vertical sides end at actual segments or the frame. Only constantly many $P$ can be incident at each point, since only constantly many real faces and cuts pass through it, even for collapsing cells. Thus $O(1+j)$ representatives $(a,P)$ suffice for all memberships in limiting closures.

Fix one representative. In either direction from $y_0$, every $B$ endpoint cut of $P$ strictly between the anchor and a probe in limiting ordinate forces its label to count in (1). The limiting closed piece at the probe stays on the other side of that full cut. A label gives at most two cuts. Coinciding limits and edges through $y_0$ affect only boundedly many edges. Cuts of $A$ can supply only vertical sides of $P$. Counting the exceptional edges and both offsets gives $O(1+j)$ possible probes.

On each such probe, take any two qualifying gaps for the fixed representative. Each intervening $B$ segment places their test points in different open pieces for its label. Unless both limiting closed pieces contain $a$, at least one test pays for the label. In the exceptional case the anchor must lie on the segment or the projected line of an endpoint cut. Indeed a separating vertical cut forces equality of the limiting ordinates. In the same strip free of endpoint cuts the pieces are separated by opposite halfplanes of the actual segment, and equality in the limit stays in its closed extent. This gives only constantly many exceptions. There are at most $2j+O(1)$ intervening heights. Taking the extreme gaps gives $O(1+j)$ gaps per probe.

Finally use an interior point of each positive gap at $c$ and read it in the nearby section. Any intervening height disappearing between two gaps with the same reading is on an original edge at the given projection. Such labels have bounded multiplicity. Multiplying the bounds proves the theorem. $\square$

This counts prescribed edge probes. A general cell may have arbitrarily many neighbors across nonvertical sides.
