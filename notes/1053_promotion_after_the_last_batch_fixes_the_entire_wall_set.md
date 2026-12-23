# 1053　最后再把一部分纯标记变成真面，两次抽薄都不再伸入新墙

2026-12-23 UTC · [末批射线](1049_simultaneous_edge_only_shots_after_all_real_firings.md#identity) · [留片](1050_monotone_selection_of_real_gap_pieces_with_linear_projected_size.md) · [条串](616_compressing_parallel_chords_between_zero_thickness_sides.md#bands) · [局部保留](617_local_retention_of_trapezoids_bands_and_exposed_tips.md) · [English proof](#english)

<a id="main"></a>

## 1　原始墙全部不动

从本篇起将 1047 的到场集改记为 $R_0$，1049 的末批改记为 $S$。固定 $A,R_0$、到场出发资料和 $S$ 后，在 $S$ 中独立以概率 $q$ 取 $B$，$1/4\le q\le1/2$。记
$$
       L=R_0\cup S,\qquad R=R_0\cup B,\qquad G=S\setminus B .
$$
只在此时把 $B$ 变成真面。**不重新射墙。** 所有直接带、原出发片、末批同时出发片合称原始墙。由 1049，原始墙的几何并与 $B$ 无关。删 $G$ 时，每张留下的原始墙仍完全相同。

设 $M$ 计下列各项，并加一。

* $|L|^2$ 及输入限制到 $L$ 后有公共点的三元组数 $m_L$。
* 原始墙片数，1050 的固定端列和相遇登记数。在每处从原来的 $R_0$ 读法起，再数所有 $S$ 实际截高，计入它们产生的子间隙。
* 对 $e$ 与 $S$ 面在本边上的实穿位置，补列对应直接带的整列，同样登记。若某个 $S$ 原边端点在一张原始墙的开部出现，登记所在整列。相应 $S$ 直接带早已在这里与此墙相遇，以下也把它单列为切分资料。

则 $\mathbb E M=O(N)$，$N=r^2+mp^3$。前两项用 1047、1049、1050。补充位置每一处有实际边点，按 1050 第 2 节的固定标签及 $A$ 初始空隙计，指定至多两个不同标签。即使同时看所有 $S$ 截高，几何尾再作二项抽样仍给出每处常数期望。对于原始延长片内的端点，计的是这张片对应的高度层。在同一原边平面同一位置，开原片的重数有绝对上界。不同出发层不交，直接部分与延长部分在同一初始通道内不交。

<a id="selection"></a>

## 2　两个凸分割

对每个 $B$，用 1050 的规则按 $R$ 给原始墙作固定切分，出发片本身仍用原来的端列。一个 $B$ 截段的内端点须增加竖切，原始墙内的真截线在切开后都是整弦。直接带再在 $e$ 的 $B$ 实穿处切分。其余 $S$ 位置按第 1 节登记，正长部分只作选留依据。含沿边段的基本片同样选留。写 $\mathcal C$ 为选留后的空间格，$\mathcal M$ 为用全部原始墙的空间格。

**引理 1。** 对每一个 $B$，两分割均凸。$\mathcal C$ 的留片、登记子间隙和投影边合计 $O(M)$。每张未留基本片的开部均在一个 $C^\circ$ 内，是该格被其支撑竖平面截得的整个开截面。其投影连接两条不同零厚边的开部。在同一个 $C$ 内这些投影弦互不相交，端点也不同。

**证明。** 新真面的原边早已封住。原始墙交会在每个实际高度仍有至少一面贯穿。沿用 1050 的局部凸性证明，逐个 $B$ 的计数以 $M$ 代替抽样平均。未留片的两端必收缩，不含本边，无其他墙在内部接入。开列占满所在格整列。沿投影直线再走过任一收缩端，若仍有同格点，与开片内点连线会使该端出现正厚度，矛盾。故是整个截面。除真实交线在竖平面中的正常收缩外，碰到第三张真面、另一竖墙或边界强制关联的位置已登记或由一般位置排除。于是端点在零厚边开部，且不同。若在同一格内投影弦相交，整截面必相交，早已登记。详见 616 的弦论证。$\square$

在 $\mathcal M$ 中将投影为正、零、正、零四边形的格叫条格，其余为非条格。相邻条格只跨未留片合并，称带格。由 616 第 3 节，把同一对零边之间的无交叉弦分组，只保留首末弦，每格组数是投影边数的一次量。故
$$
   \sum_{\text{非条格 }P} v(\pi P)
        +\#\{\text{带格}\} +\#\{\text{未合掉的未留片}\} = O(M).       \tag{1}
$$
最后一项也称外露内墙。每张外露内墙至少接一只非条格。这里不对 $\mathcal M$ 的全部投影边数作此估计。

<a id="keep"></a>

## 3　两次减样的局部保留

减 $B$ 时留边身份，减 $G$ 时不动 $R$。以下每次只减一种。**原始**分割只能合并开格，旧开格都包含在唯一的新开格里。保住开格一个正侧的开片，至多要一张末批标签。保住一条零侧的支撑只须保住两张真面。按 617 第 2 节，保住三张不同正侧、两条相邻正侧或两条相邻零侧之一，非条格所在的新格仍是非条格。若没有上述三种情况，正零交替且正侧至多两条，必为条格。相邻两侧的接点仍由两条保留的支撑线固定，厚度为零的开段因真面仍在而不变。

因此，非条格的一个投影角、沿固定方向从该角所作截面的两端完整列，在少放 $B$ 时可由常数张标签保留。保住所需的局部支撑即可。具体地，保留该角的相邻支撑和端列的真实上、下支撑，在远端保留一张墙或一对封口真面以及端列支撑。新格凸且包含原格，这些支撑使所指位置和整列都不变。沿竖平面遇本边时用所属一侧的支撑。原始墙不动，无需检验新横墙。

少放 $G$ 时，整个带格可保留。保留两个外侧和必要的选留登记，若某外侧是外露内墙则保留对岸非条格见证。带内的未留片若还在仍未留，因真面不动、登记只减。这里固定切分在新纯位置只作登记，不使整个基本片改变形状。余弦仍从同两条零侧之间通过，两端真界不动，故删掉部分弦只会把相邻条格合并。最外侧没有改，得到原带格。所给见证总数有绝对上界。

这些结论与 617 的关键区别在于少放 $B$ 时**全部墙**不变，少放 $G$ 时也没有一张留下的墙需要重新向外走。没有说选留分割在少放 $B$ 时一定只合并。用到只合并时均在原始分割上。

<a id="english"></a>

## English proof

Call the real set of Note 1047 $R_0$ and the last simultaneous batch of Note 1049 $S$. Independently promote each member of $S$ with probability $q$ in $[1/4,1/2]$ to form $B$. Use $R=R_0\cup B$ and $G=S\setminus B$. Do not refire any sheet. The entire raw wall set is independent of the promotion. Deleting pure labels removes only their own raw sheets.

The common budget $M$ counts the squared number of labels, triples in $L=R_0\cup S$, raw sheets and stations together with all final height subdivisions using even the whole of $S$. Add edge crossings with $S$ faces and new trace endpoints. Its expectation is $O(N)$ by Notes 1047–1050, using the initial geometric gap estimate at every position with an actual edge point. Sheets on a given carrier have bounded interior multiplicity at a given height.

Subdivide raw sheets as in Note 1050 using the new real traces. Keep the old firing endpoints. Split at new real trace endpoints and real crossings of the carrier edge. Other pure positions register whole pieces. Both the selected partition and the raw partition are convex. The selected count is $O(M)$ for every promotion. Each omitted piece contracts at both ends and gives a full cut between two distinct zero-thickness sides in one selected cell. Such cuts are disjoint even at their ends. Compress chains of alternating quadrilaterals across omitted cuts as in Note 616. Keeping only extreme cuts per pair of sides gives (1).

Under demotion at fixed edge marks or deletion at fixed real faces the raw partition only coarsens. Retain three positive sides, two consecutive positive sides or two consecutive zero sides to keep a nonband witness. Retaining the supports of a projection corner, its end heights and the far end of a prescribed section keeps the exact columns under demotion. Under pure deletion keep both outer sides and their registration or the opposite nonband witness to keep a whole compressed band. Remaining inner cuts stay unregistered and the same two zero sides persist. Each certificate uses boundedly many labels. Monotonicity under demotion is used for the raw partition only.
