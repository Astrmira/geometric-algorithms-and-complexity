# 1047　只在原边平面上出发，按到场时刻留下整列

2026-12-23 UTC · [通道](268_cuttings_from_the_channels_met_by_input_edges.md#first) · [固定站](609_fixed_vertical_stations_before_a_second_sample_of_real_triangles.md#station) · [分时抽样](1045_candidate_lists_with_separate_arrivals_and_firing_times.md#main) · [English proof](#english)

<a id="main"></a>

## 1　原带只作一次

沿用 268 的一般位置和四面体框。给 $n$ 张三角形，$p=r/n$。以概率 $p$ 独立取 $A$。以 $A$ 为已知标签作 1045，各标签**到场即是真面**，最终真面集 $R$ 是概率 $p+(1-p)p$ 的独立样本。当前到场集为 $H$。每张到场面有自己的出发时刻，同一标签的三边一起出发。

一开始给每条可能使用的原边 $e$ 在竖平面 $P_e$ 上作 268 的通道，**只用 $A$**，略去自己的面，其他真截段的端点向上下切至第一障碍。只用开部与 $e$ 有开接触的凸通道 $D$。$J$ 是接触的横区间。$J$ 上全高部分叫直接带，$D$ 在 $J$ 左右的部分是两条分别朝外的延长带，空带略去。延长带近端有正长，因为此端是 $D$ 的开横区间内点。此处 $e$ 结束或碰到一张 $A$ 面。远端要么收缩，要么是初始端点竖切。

按如下规则暂存墙片。

1. 每个标签一到场就放下全体直接带，包括最初 $A$ 的直接带。可以穿过以前的墙。以后的延长遇到直接带必须停。
2. 到出发时刻，取每条延长带在近端的所有当前开间隙。对每个，从近端走它在 $H$ 下的整条空隙，遇到已放的直接带或更早的延长片就截停。零厚终止，不跳过。所走的是完整开列。取闭包。同批延长彼此不挡，遇到则作十字相交。
3. 暂存阶段从不缩短旧片。新面穿过旧片时，不取消旧片上任何一部分。最后再按真面切分及选留。

起点处只认正长度的相邻开列。直线在出发原点的必然关联按单侧极限，不作前方阻挡。相邻原边的投影支撑在公共顶点处相遇，在与该顶点无关的高度也按实际间隙看两道墙。

<a id="invariant"></a>

## 2　开列检验

**引理 1。** 在一条延长带中，走到首个现有直接带以前，所有当前真截线在剩余开带内都是整弦。每个起列间隙决定唯一开凸格。走到远端、收缩点或第一处挡墙为止的整段也凸。在严格内部与另一延长片的投影支撑相遇时，若旧片接触所走开列，它就覆盖这根开列。这里和以下接触要求开列重叠正长。

**证明。** 延长带内没有本边。另一条到场原边 $f$ 若在里面给出端点，过该点的当前直接带仍按**初始**的 $A$ 空隙放满。若 $f$ 属于 $A$，其端点竖切已在原通道边界。否则其截点所在的整根初始开列都被挡，故在此前没有这种端点。固定某一支撑投影交点，在延长带开部本边的面不占高度。另一开延长片也不含自己的实际边。旧片在这里曾是当时整个间隙的截面，且当时全部真面仍在场。新间隙只能包含于旧间隙或与其开部不交。故较早的墙一旦接触就是整列阻挡。开带中的整弦和首个截停的竖直界给出凸性。$\square$

**引理 2。** 在一个现在尚未出发的标签上，固定延长带及近端一个不随时间移动的高度芽。假想它现在到场并出发，记走到的开片为 $D_v(s)$，不计它同批的其他延长。仍未实际出发时，$D_v(s)$ 随 $s$ 只缩小。假想到场时包含该标签的直接带，用它的真面。沿自己的开延长带二者均不增加内部阻挡。

**证明。** 新直接带只能提前截停。在此前，所有新真面在旧凸片内的每个内端点也会触发整列截停。近端芽所选新开列缩小，新格不能穿过旧真支撑。若还走到旧的截停位置，阻挡片仍在且仍覆盖新开列。如原来收缩则不能向外多走。空片以后照空片算。自己的直接部分在 $J$ 中，其他两边只能在投影顶点处相接。本边若经过这个顶点的投影而仍在延长带开部，其高度与顶点分属不同初始空隙，否则就已在 $J$ 的闭包上。其真面在 $P_e$ 上也只有本边。$\square$

## 3　近端的芽名

每带使用以下有限名字。

* 初始下端紧上方的芽。
* 其他每个不属 $A$ 的标签若在此列开部有截点，取该点紧上方的芽。仅在该标签实际到场后才作真实出发名。提前作假想检验时也用同一个芽。

任一时刻的近端正长间隙按下界有唯一实际名字。设 $S_0$ 为最终到场的边主的全部这些名字数，只列最终也到场的供芽标签，不问它在出发前还是以后到达。则
$$
                              \mathbb E S_0=O(r^2).                \tag{1}
$$
确实出发线来自原顶点或 $e$ 与 $A$ 真面的横穿。给定所需的一两个标签及身份，合计概率 $O(r^2)$。其余输入在该列从原点高度向两侧读到首个 $A$ 命中，之前的未选数乘 $p$ 有统一指数矩。它们再到场的概率为 $p$，故每个起始事件只贡献常数期望的芽，见 609 的固定站计数。即使某些芽在出发时不需要，也可在上界中使用。这里没有对全部已到场原边之间的实际交点再产生出发任务。

<a id="english"></a>

## English proof

First sample $A$ at rate $p$ and use the clocks of Note 1045. Every arrival becomes a real face immediately. For each possible edge form the channels of Note 268 using only $A$, omitting its own face. A channel with open contact with the edge has a direct strip above the contact interval and up to two extension strips directed outwards from that interval. Each nonempty extension starts at a positive section at an original vertex or a crossing with an $A$ face.

Put down the entire initial direct strips on arrival, allowing them to cross older sheets. At firing, from each current open gap on each launch section follow the whole gap up to first closure, the original strip end or the first previously placed sheet. Simultaneous extensions do not block one another. Keep all old sheets unchanged until the final selection.

A trace endpoint inside an extension forces the whole initial column to be blocked by a direct strip. An endpoint from $A$ already induced a slit in the original channel. Therefore all traces act as full chords before a direct stop. A previously placed extension, if met in positive length, covers the whole current gap because its earlier defining faces are still present. The shot is convex. For an unlaunched strip and fixed launch germ the hypothetical shot only shrinks. Direct stops can move earlier, new faces subdivide the old gap, and old stops remain effective wherever reached. Its own face meets the edge plane only in the edge, which is absent from the open extension. Adjacent edges meet that projection line only at projected vertices, outside the open extension at the corresponding height.

Name a launch gap by the germ just above its lower end, either the initial lower end or a further arrival. Allow names even if their owner arrives too late. With both the firing and naming labels eventually present, the expected number of possible names is $O(r^2)$. Indeed the defining launch events specify at most two labels with total probability $O(r^2)$. From the event height the scaled count up to the next initially present trace in either direction has a uniform exponential moment. Thinning by the arrival probability gives the assertion.
