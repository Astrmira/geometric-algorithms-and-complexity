# 609　在第二次抽真面以前固定全部出发列

2026-12-18 · [English proof](#english) · [按通道立墙](605_pricing_a_stopped_wall_at_the_earlier_affine_core.md#main) · [盘上接合](608_stopped_affine_cores_on_a_disk_have_constant_moments_at_all_contacts.md#main) · [投影角点](190_extrema_and_the_projected_size_of_sliced_cells.md#result)

<a id="main"></a>

## 1　要防止哪种改变

在一般位置的 $n$ 张三角形上取两次独立的 $p=r/n$ 样本，第一次的真面记为 $R_0$，第二份只取 $R_0$ 外的部分，记为 $S$。先用 $R_0$ 真面和 $R_0\cup S$ 的原边。再把 $S$ 中每张面独立以概率 $1/2$ 加为真面，记新增标签为 $R_1$。本篇的测试名单是 $S\setminus R_1$，不是全部未选标签。

若加入 $R_1$ 后把通道全部重画，挡住某条原边的真面可能使原竖切缩短，某条横向延长就能从旧端头继续穿过去。这样会改变 608 在抽样前所用的弧系。下面保留旧端头上的出发要求，允许在其间撤掉不再需要的墙片。

**定理 1。** 仅看 $R_0,S$，可固定一批竖直列、开凸带和每带内的起点，满足以下条件。

1. 设 $M=1+|R_0\cup S|^2$，$H$ 为各列所遇 $S$ 标签次数之和。列与带的个数为 $O(M)$，起点数为 $O(M+H)$，$\mathbb E(M+H)=O(r^2)$。
2. 对每份 $R_1$，可从这些起点按任意顺序延长成竖墙，与 $R_0\cup R_1$ 的真实面一起给出凸格。全部 $R_0\cup S$ 原边不进入开格。只在两条带开部的会合处需要按先后截停。按后起点至多两处。所有其他正厚接头及通道端合计 $O(M+H)$，按投影角点计，另有真三重交。不计上、下沿的同侧换面。
3. 不同竖直支撑的两条带若在开部会合，必是原来都在直接部分以外的延长带。它们是同一张初始间隙曲面上的两条直弧。若这些曲面开部都是盘，可选择次序使保留的会合处对 $S\setminus R_1$ 的 [608 局部接合费用](608_stopped_affine_cores_on_a_disk_have_constant_moments_at_all_contacts.md#both) 有任意固定阶矩和 $O_a(r^2)$，取全部抽样的期望。这里不要求每张盘的投影全局单层。

<a id="station"></a>

## 2　哪些列必须留下

对每条使用的 $e$，采用 605 的初始开通道 $D$，在 $P_e$ 内略去自身标签。它们遇到真实的 $e$，该接触的横区间为 $J_D$。分出三类位置，均取所在通道的整列，只把正长的列称为站。

* 通道的两端；
* $J_D$ 的两端，以及 $J_D$ 中 $e$ 与 $S$ 其他真截段的横穿；
* 在 $J_D$ 内，投影支撑线与任何其他使用的原边支撑线的交点，另一条原边本身可不到此处。

所有相邻位置之间的开带分别保留。落在 $J_D$ 中的叫直接带，其余叫延长带。每条真实边横穿的真段和来自其他原边的切缝共 $O(1+|R_0\cup S|)$ 条，故带与站的总数为 $O(M)$。

每站都含以下至少一个确定高度，或是这样一列的单侧部分。高度取自 $e$、另一原边上的切缝起点或 $e$ 的端点。确实，通道端若非收缩，必有真实截段端点或额外标记点引起竖切。$J_D$ 在通道内部起止则来自 $e$ 的端点或横穿。固定一条边或一对标签并指定其抽样身份，所有可能的这些位置和所用高度均已确定。沿该竖线向上、下到首个其余 $R_0$ 横截，次数受几何尾控制。指定标签产生的开端、单侧极限及略去自身只需额外常数。每个确定位置的每个起始高度只触及常数个相邻层。其余标签进入 $S$ 还须通过独立概率 $p$ 的第二次选择。故每处所遇 $S$ 次数有统一指数矩，按指定事件的概率 $O(p)$ 或 $O(p^2)$ 求和，得
$$
             \mathbb E\sum_{\rm 站}\exp(c\,\#\{S\text{ 到站}\})=O(r^2).
                                                                    \tag{1}
$$

<a id="seed"></a>

## 3　只选一次起点

每条开带中，来自 $S$ 的其他真截段都没有自由端点。这些点的竖切在初始表里已经作完。故测试截痕都是完整弦。对每个正长站，在其开列上以全部 $S$ 的高度分出小区间，在每个相邻带内、紧贴每个小区间取一个起点。若省去的自身标签沿直接带经过，按自身高度另分一次。每站在每个表内只有常数个相邻带。先固定小区间中的一般高度，再向带内足够小地移动，使对任何 $R_1$，该起点都在该高度所邻的开格中。只需有限个严格关系。

在每个直接带内还沿 $e$ 取一次起点，沿边两侧极近处各取一个以兼容自身真面。除了自身，该开段不遇任何测试弦，因所有横穿已经列站。若带只有收缩端也允许这种起点。总数为 $O(M+H)$。在各延长带内，所有站起点可取在一般位置，且比全部其他支撑的开部横截更靠近本站。事实上归到开部横截的一定在站的严格外侧。两端都收缩且没有起点的延长带不用立墙。

给定 $R_1$，沿起点所在开带取被新增真面分出的开凸格。若自身有真面沿 $e$，在直接带中也按该面分开。只对有起点的开凸格立墙，不同出发位置仍分别保留。一个有正长站侧的格必有起点，故站旁每个一般高度都有一小段墙。直接带中紧贴 $e$ 的各格也都有起点。直接带的开部没有其他支撑横穿，理由见下节。

<a id="convex"></a>

## 4　站旁没有悬空侧界

先看两个不同的支撑 $P_e,P_f$。若一条直接带在投影交点处有正厚开截面，该点在 $J_D$，已按第三类位置列站。故**真正的开带横穿只能发生在两条延长带之间**。在没有原边点的同一初始空隙中，一个开带的竖截面覆盖整个空隙。按新增真面再分开后，两个开格的开截面相遇便是一整个相同的新间隙。若在这一层上 $e$ 的自身标签有实际边点，那里本来已是直接部分或其端点，同理适用于 $f$。

对有起点的格从起点列向左右延长，整列放满，遇已放的其他竖墙或本格尽头即止。直接带和延长带在站旁有起点，不能刚好在站外被拦去一整段，因为起点已比任何内部横穿更靠站。若同一格两端都有站起点，须从**两端**发出。在这一情形保留每端最早的起点，分别按顺序处理，同支撑的已放部分取并，不互相阻断。相同规则适用于有多个出发位置的格。每个起点每侧至多一次截停。

在站的一般高度看垂直交线。若相邻开带在两侧延续，两侧均有起点，故墙贯穿。若初始通道本身终止，则按 605 的局部检查，另一条实际原边的直接部分或自身直接部分贯穿。即使新增真面把原边与所查高度隔开，**该直接部分在这里两侧已经列站**，各个新间隙在靠近站的一侧都有起点。特别地，原边刚在此列出现在另一切片中时，在它自己的切片里要看它所在的整个原间隙。另一原边也在同层终止时，使用所查高度可直达的原边。相邻边共顶点的列由两边自身的直接区间端和相应的外延侧共同保证。若站只沿一面出现，人工分段线两侧都是同一支撑，直接接回去。其余开部截停有早墙贯穿。结合全部真边已封和 268 的局部凸性证明，开格凸。

这些列上的接头个数按新增真面切出的区间计为 $O(M+H)$。另有至多每出发点两次开部截停，每次只在一个新间隙内。一条带内每个已选开凸格横向起止至多各一次，含夹在两真面之间的收缩点。按 190 第 4 节，同侧换面不给投影拐角。只有三真面或边标签的强制关联还须另看，分别由真实三重交与 $O(M)$ 支付。

<a id="gap"></a>

## 5　用于读数的初始间隙

只用 $R_0$ 真面和从 $R_0\cup S$ 原边出发、在初始真实空隙中直达首障碍的部分。一般投影位置把每个剩余开竖区间记为一张局部图。仅当邻近两边是同一个连续的正厚区间且其间没有直接墙时才粘合。真实上、下界同侧换面处继续，夹在两面间而厚度降零时停止。直接墙投影与收缩线均为边界。端点按扇区分开。可先用全部延长墙的一个凸格分割，再在相应处删去纯延长的墙边粘合，这给出同一组开曲面。开部每点都有投影圆盘邻域，且带在空间中不重叠。所有 $S$ 边都已在直接部分，故不进入开体。

延长带的内部一定在一张这样的图中。沿 $P_e$，任何其他原边的直接竖段都会在其原边点处引起一次初始端点切缝。若自身原边在这一高度层，那一列属于直接部分。两者在延长开带都没有发生。故其投影弧和整个开竖带满足 608 的几何条件。不同起点使用同一弧时保留所有副本。若每张开曲面是盘，条件于 $R_0,S$，用 608 的价格定次序，$\theta=1/2$。实际截停对应一个新的共同间隙，按实际提供早墙的起点记。由 608 式 (2) 的逐点收费和 (1) 取期望即得第 3 条。$\square$

此处的盘假设有实际内容。孤立三角形的直接部分在外面就能留下投影环域。证明也没有把先前只算过局部接合的原核，当成跨多个截停都满足同一高度条件的最终墙面。

<a id="english"></a>

## English proof

Choose $R_0$ at rate $p=r/n$ and take an independent sample at the same rate outside $R_0$, called $S$. Start with the real triangles of $R_0$ and the edges of $R_0\cup S$. Then choose $R_1$ independently at rate $1/2$ from $S$ as additional real triangles. The tests in the conclusion are the remaining labels of $S$.

Using only $R_0,S$, one can fix vertical stations, open convex strips and seeds in them. Put $M=1+|R_0\cup S|^2$ and let $H$ count incidences of $S$ with stations. There are $O(M)$ strips and stations and $O(M+H)$ seeds, with $\mathbb E(M+H)=O(r^2)$. For any $R_1$ extend from the seeds in any order, obtaining convex cells avoiding the real triangles and all participating edges in their interiors. Each later seed makes at most two interior stops. Other junctions and channel ends cost $O(M+H)$ in projected corners, apart from real triples. Same-side switches are excluded. If the initial gap surfaces defined below are disks, an order gives expected total local joining cost $O_a(r^2)$ as in [608](608_stopped_affine_cores_on_a_disk_have_constant_moments_at_all_contacts.md#english), for every fixed moment.

Use the initial crossed channels of 605, omitting the edge's own label in its vertical plane. In each channel $D$ write $J_D$ for the projection of its open contact with the edge $e$. List the following abscissae. Use full sections and call the positive ones stations.

* Both channel ends.
* The ends of $J_D$ and the crossings of $e$ with other traces from $S$ in $J_D$.
* Within $J_D$, the crossing with the projected supporting line of any other participating edge, even if its actual projection stops short.

Keep the open strips between consecutive positions. Call them direct over $J_D$ and extensions otherwise. Each edge meets only linearly many real traces and endpoint cuts in the number of participants, proving the $O(M)$ bound. Each positive station starts from a known height on $e$, a triggering edge or an endpoint of $e$, or is a one-sided part of such a column. Fix the one or two participating labels and their states. In the fixed vertical order the searches to the first remaining $R_0$ hit have geometric tails. Omitted labels, specified endpoints and one-sided choices add only a constant. Each starting height supplies only constantly many incident layers. Other labels of $S$ must pass an independent $p$ test. Thus the number of $S$ hits has a uniform exponential moment per specified event. Summing the $O(p)$ and $O(p^2)$ participation probabilities gives
$$
              \mathbb E\sum_{\rm stations}\exp(c\,\#\{S\text{ hits}\})=O(r^2).
$$

All other $S$ traces in each strip are complete chords since their endpoints already triggered cuts. Split each station by all $S$ heights and by the own edge if needed. In each incident strip take a seed just inside next to every open subinterval. Choose it sufficiently close for all possible $R_1$, avoiding the finite set of ties, and closer to the station than any interior crossing of supports. On each direct strip also take seeds close to both sides of $e$. No other test crosses its open piece. Even a strip with collapsed ends can use these seeds. This costs $O(M+H)$ seeds.

Within a strip use the convex cells of the added real sections, including the own edge as a trace if real. Lay walls only from seeds. Every positive station side of a cell has a seed and every incident open piece of a direct edge is guarded. Direct strips cannot be crossed in their interiors since all such abscissae were listed. At a genuine interior crossing of extensions in the same layer, the two strips cover the same initial gap. Their new cells meet on the whole of a common new gap if at all. From each seed extend in both directions, filling the section to the first wall of a different support already present or the cell end. Start from both ends if both have seeds, in the chosen order, taking unions on a common support. Only the first establishment of a contact is needed. Each seed gives at most two interior stops.

At a station, continuation on the same support is guaranteed when the initial strip continues on both sides, since no internal crossing can intervene before the seeds. At an actual end of a positive initial channel use the direct piece of the triggering edge, or of the edge itself, as in 605. Even if a new triangle now separates that edge from the height under consideration, the direct piece has stations on both sides at this crossing. All its new gaps are therefore guarded close to the station. When two edges occur in the same layer use the one accessible at the height in question. At a common vertex use the direct ends and incident extensions of its two edges. An artificial subdivision along one support rejoins across the station. At interior stops an earlier wall continues. As in 268, the local full-section property and coverage of true boundaries give convex cells. Station junctions cost $O(M+H)$ by splitting at the new heights. Count each selected strip cell end, including a collapsed end, at most twice per seed before stops. By 190 only actual triples and the forced edge incidences remain in the projected corner count.

For the initial gap surfaces take $R_0$ together with just the direct vertical parts from participating edges up to the first real obstructions. Use the open vertical intervals as local sheets, gluing only across unblocked continuations of the same positive interval. Continue through same-side switches, stop at collapses and direct walls and separate sectors at endpoints. Equivalently use a completed initial convex wall subdivision and reglue its purely extended sides wherever the direct walls are absent. The open sheets have local planar projection and their open volumes are disjoint. No edge of $S$ enters them. Inside each extension strip another edge's direct wall would have caused an endpoint cut, and its own edge is absent from this layer. Thus each such strip is a full carrier over an arc on a single gap surface. Use copies for different seeds. Under the disk assumption, condition on $R_0,S$ and apply 608 at rate $1/2$. Charge each actual meeting to the later seed, using the earlier seed that supplied its obstruction. Take expectations to obtain the claim.

The exterior of a single isolated projected triangle already allows an annulus. The disk assumption is substantive. This argument controls local joins of original cores, without propagating modified heights between successive stops.
