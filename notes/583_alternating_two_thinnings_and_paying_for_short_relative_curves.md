# 583　两色交替稀疏，允许短连线反复转弯

2026-12-18 · [English proof](#english) · [稀疏一步](581_thinning_red_seams_by_splitting_only_the_ends_of_blue_contacts.md#thin) · [树与路径](582_a_logarithmic_cost_for_each_independent_blue_contact.md#compress) · [相对路径](332_paths_between_marks_and_the_remaining_homology_rank.md#main)

<a id="main"></a>

## 1　沿曲线计数

在 581 的方格曲面 $S$ 上以 $\mathbb F_2$ 为系数。取避开顶点、横截内部小边的分段线性曲线，允许闭曲线或两端在边界小边开部的曲线。除端点外均在曲面内部。长度 $l$ 是与内部小边的相交次数，重过同一条边也按次计。用
$$
 W=H_1(S,\partial S),\qquad
 d(t)=\dim\big(W/\langle[\xi]:l(\xi)\le t\rangle\big).
$$
每片有边界，故 $\dim W=\beta_1(S)=\beta$。这些曲线生成 $W$，可由三角化中的相对边链分解、略向内部推移得到。

**定理 1。** 从整列到整行的拆并操作数和首尾块数之和，以及 328 高度问题中的填充与终态片数，均为
$$
               \boxed{O\left(P+\sum_{j\ge0} d(2^j)\right).}       \tag{1}
$$
等价地，对任一组类张成 $W$ 的曲线，可付 $O(P+\sum_\xi\log_2(2+l(\xi)))$。两者取同阶最小值的证明是按长度从小到大贪心取基，注意 $\beta=O(P)$。这里不要求曲线互不相交，也不要求只使用一种颜色。

<a id="cut"></a>

## 2　限制到余片

每次切缝都沿当前小边，从已露出的边界开始。按扇区打开，未保留的盘可丢掉。对偶地，把原相对曲线在切缝处打断，只留余片内的各段。这个操作诱导相对一维同调的**满射**。可用以下链论证。

对每次切缝先作共同三角化，包含要用的有限批曲线及切缝。对相对边链保留处于余片且不在新边界上的边。内部顶点处闭性不变。面边界的限制等于所留面在新曲面上的相对边界，故映射良定义。原来同一条边的多份新副本都在新边界时全部略去。切一条从边界起的内部小边时，新相对链投回后如在原内部的另一端有奇端点，可补上该小边，把奇端点送到旧边界。细分点上的奇端点也可沿同一边逐个送回。因所补小边的限制为零，得到满射。丢掉整片对应直和投影。压缩成大格只改格网，拓扑不变。

582 的整理开缝都有以上次序。沿整段接触切开时从其端点开始，截贯穿矩形时先开两端在公共部分以外的接触，再从已打开的端点向内切。581 的两条尾段也从端点开始。即使一条完整接触的内部经过很多格点，这个论证也逐小边适用。

**零长度。** 在每轮的起态，先把有一对相对侧已露出的格的所有内部侧都打开，孤立这些格。费用 $O(P_i)$，其中 $P_i$ 是本轮起态周长。只看操作前的格，至多 $P_i$ 只，每条新开边已有边界端点。它们可在操作开头按蓝侧拆、末尾按红侧合，增加周长至多常数倍。凡在这一步**以前**穿边数为零的曲线，开完后都给零类。闭曲线在一个盘内。端点在同一侧或相邻露出侧时可沿边界接回，端点在相对侧时相应格已孤立。这里不要求新的边界情况也在本轮清理干净。

<a id="both"></a>

## 3　同一递归问题可从两端缩小

执行上面的零长度步骤，再按 582 第 2 节整理和 581 稀疏。在偶数轮从整列一端稀疏红色。在奇数轮交换两色，从整行一端稀疏蓝色，得到的操作倒放。每步都把一个从整列到整行的问题化为**同类**问题和放在其两端的若干已知操作。于是无论孩子从哪一端开始，父亲都能调用。只有在全程恢复原格以后才倒放取高度，上下界并不交换。

零长度步骤后的秩记为 $b_i$，周长仍用步骤前的 $P_i$。把周长的固定放大倍数并入 582 中的 $C$，取充分小的固定 $p<1/4$。按该篇式 (3)，
$$
 \mathbb E[P_{i+1}\mid S_i]\le P_i/2+C_p b_i,\qquad
 \mathbb E[\text{本轮费用}\mid S_i]\le C_p P_i .                  \tag{2}
$$
若只剩盘，则用 328 结束，以后各量取零。

跟踪**一条原曲线**。在所有余片中合计穿边次数，打断处已是边界，不计。整理、开缝、收成一行和并成大格都只会去掉内部边或用原来连续的同色边拼成一条边，没有任何新位置的内部边。原曲线避开旧顶点，也避开新顶点。每一轮中被稀疏的颜色，每一次尚在的内部横穿只有在对应接触入选时才能留下，条件概率至多 $p$。另一颜色的总横穿次数不增。因此在第 $2j$ 轮开始，原长度 $l$ 的曲线的剩余长度期望至多
$$
                                p^j l.                          \tag{3}
$$
这里没有按打断后的曲线条数再加一项，这是用**横穿次数**定义长度的原因。

<a id="sum"></a>

## 4　只对仍有贡献的基向量收费

对每个 $j$，在起初的 $W$ 中以长度至多 $2^j$ 的曲线取出 $\beta-d(2^j)$ 个独立类，再补成基。到第 $2j$ 轮的零长度步骤以后，基的像仍张成。前一批中每个类由 (3) 和零长度步骤，非零概率至多 $(2p)^j$。第 $2j+1$ 轮的相对空间还是它的商。故
$$
          \mathbb E b_{2j+1}\le\mathbb E b_{2j}
                       \le d(2^j)+\beta(2p)^j .                 \tag{4}
$$
对 (2) 求和即有 (1)。同 582，总周长期望有限保证几乎必然终止。固定一份费用不超过期望的序列即可。$\square$

还可用任意一批总横穿次数为 $E$ 的曲线，若其类的余维至多 $D$，直接取 $d(t)\le D+E/t$。这批曲线可随 $t$ 改变。这里按各曲线的横穿次数之**和**，共用的长段若被许多条曲线重过，需要另作处理。

<a id="english"></a>

## English proof

For the surface of Note 581 use $W=H_1(S,\partial S;\mathbb F_2)$ of dimension $\beta=\beta_1(S)$. Use polygonal arcs between open boundary sides and closed curves, otherwise in the interior, transverse to interior edges and avoiding vertices. Their length $l$ counts crossings of interior small edges with multiplicity. They generate $W$ by perturbing relative chains. Let $d(t)$ be the codimension of the classes spanned at length at most $t$.

**Claim.** The full-column to full-row cost, including both end counts, and hence the filling cost of Note 328, is
$$
                O\left(P+\sum_{j\ge0}d(2^j)\right).
$$
This is equivalent to paying $P$ plus the sum of $\log_2(2+l)$ over a cheapest generating family, by greedy basis selection and $\beta=O(P)$.

**Restriction.** Cutting from the boundary along grid edges and retaining pieces induces a surjection on relative homology. Subdivide compatibly with any finite family of curves and cuts. Restrict a relative chain to surviving edges off the new boundary. Interior parity is unchanged, and a face boundary restricts to the relative boundary of the retained faces. To lift through a cut of one edge starting at the boundary, project back and correct each odd endpoint in the old interior along that edge to its old boundary end. These corrections all vanish upon restriction. Discarding entire components is projection on summands. Compressing cells changes no topology. The cuts in Notes 581–582 have this order. Open contacts from their ends, and for a through path first open the losses at the end contacts before cutting its two sides.

At the start of round $i$, with perimeter $P_i$, isolate every cell already having two opposite sides exposed by opening its remaining internal sides. This costs $O(P_i)$ including the blue splits at the start and red merges at the end and increases perimeter by at most a constant factor. Every newly opened edge starts at the boundary. Each curve with zero crossings just before this operation now has zero class. A closed curve is in a disk. Exposed sides in a cell that are equal or adjacent give an arc homotopic into the boundary, and opposite exposed sides cause isolation. One simultaneous pass suffices.

**Alternation.** Write $b_i$ for rank after this pass. Apply Section 2 of Note 582 and then thin by Note 581. In even rounds thin red from the column end. In odd rounds swap colors and work from the row end, reversing the operations. Each reduction leaves the very same kind of problem between specified full columns and full rows, with known operations bracketing the recursive solution. Thus the next round can work from either end. Heights are used only after expanding the operations back into the original grid.

Enlarging the constant $C$ in Note 582 to include isolation and choosing a sufficiently small fixed $p<1/4$, we have
$$
 \mathbb E[P_{i+1}\mid S_i]\le P_i/2+C_p b_i,\qquad
 \mathbb E[\text{round cost}\mid S_i]\le C_p P_i .
$$
Solve remaining disks by Note 328 and pad with zeros. Track one original curve, summing the remaining crossings over all its pieces. Cutting, discarding and compression only remove interior edges or concatenate existing edges of the same color. There are no new grid vertices off the old vertex set. In a round, each surviving crossing of the thinned color needs its contact to be retained and thus has conditional probability at most $p$ of persisting. The other count cannot increase. After $2j$ rounds the expected remaining length is at most $p^j l$, with no charge per new arc.

Choose $\beta-d(2^j)$ independent classes of length at most $2^j$ and extend to a basis of the original space. Its images still span after the isolation pass of round $2j$. For each short member the probability of a nonzero image is at most $(2p)^j$ by the zero-crossing observation. Thus
$$
          \mathbb E b_{2j+1}\le\mathbb E b_{2j}
                       \le d(2^j)+\beta(2p)^j .
$$
Summation as in Note 582 gives finite expected total perimeter, almost sure termination and the claimed bound. In particular curves of total length $E$ spanning up to codimension $D$ give $d(t)\le D+E/t$. The family may depend on $t$. Length in this last bound counts repeated uses of a common segment.
