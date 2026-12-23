# 983　两端同步时补入的竖列仍有指数矩

2026-12-23 · [分点传递](191_gluing_caps_after_shortening_vertical_walls.md#result) · [抽样格](620_slicing_all_interior_roof_vertices_without_a_moment_loss.md#main) · [起点与换面](627_recovering_the_first_roof_changes_from_boundary_points.md#main) · [English proof](#english)

<a id="main"></a>

## 1　只传坐标，不穿过完整真面

三维一般位置，沿用 [611](611_parallel_transverse_walls_with_one_turn_on_direct_edge_walls.md)、[616](616_compressing_parallel_chords_between_zero_thickness_sides.md)、620 的外框、抽样和凸格 $\mathcal Q^*$。用 $p=r/n$，$N=r^2+mp^3$，$L=A\sqcup S$，$R=A\sqcup B$，$G=S\setminus B$。$R$ 给真面，$L$ 的全部原边都不进开格。赋权 $\mu_i=p+{\bf1}_{i\in L}$，$\omega(Y)=\sum_{T_i\cap Y\ne\varnothing}\mu_i$，这次连真面也计。$u_Q$ 为有原边进入 $Q^\circ$ 的标签数。

在每个 $Q$ 的投影多边形 $D_Q$ 上取 620 的角与三面分点。在每条正厚边上，另取 627 的空间起点落在闭侧面时的投影，包括对岸的角列端点、原顶点、原边与另一标记面的交点及标记原边的投影交叉记录。按 191 的规则，将同支撑直线上同一位置的标记沿**正长重叠**的闭列传递到整个连通分支。收缩为点的列不传递。记 $V_Q$ 为所得边界点集，$J_Q(t)$ 为该格在 $t$ 处的完整竖列。

**定理 1。** 上下两张图册可以使用同一份 $V_Q$。只在一端配对的墙段也无须悬挂分点。存在绝对 $c>0$ 使
$$
 \boxed{\displaystyle
   \mathbb E\sum_Q\sum_{t\in V_Q}
             \exp\big(c(\omega(J_Q(t))+p u_Q)\big)=O(N).}             \tag{1}
$$
没有在每一次普通屋面换高处添点。

<a id="sync"></a>

## 2　局部重数和配对

一条竖线只遇常数条实际原边，平行补墙和 620 的新切口在该处至多给一张平面。除经过原边的真面外，每一真实截高都完整横截，不能在任一相关闭列的相对内部，否则从该格投影内侧逼近会使真面进入格内。这里正长列的相对内部指删去两端。故一次传递留在删去那些原边例外后的一只间隙之内。每个高度层的局部墙扇区数有绝对上界，一个起点只产生有界多个记录。传到另一支撑上的真拐角时，该角本来就在起点表中。传到直边内点时，只有这一个边支撑。因而不用在不同方向间反复追索。所有记录数期望为 $O(N)$，用 620 和 627 的起点计数即可。

沿相邻分点间的开段，在紧邻上端处按 628 §2 配对。若被真面自身的原边挡住，则上端就在这条仿射边上，留作边界。若可继续，另一岸的角、三面点或真边终止都已分段。普通换高时两侧仍是同两张支撑的最小值。额外传来的分点若处在同一开配对段上，两岸在紧靠上端的地方有正长重叠，已同时传到。若共有的上段在某处收缩至零，该处本来就是角或邻接变化的记录。下端同理。零厚边单独留作边界，两高度在其上相等且仿射。

还可用公共细分检查局部拓扑。对同一份真面 $R$ 另作 190 的原切片。两种分割的非竖直界都在真面或框上。在一般投影点，各自出现的开竖列都是相邻真实截高间的完整空隙，故两列相遇就相等。两格的满维交在每个母格中都只限制投影，在内部不会把一根开竖列从中截断。具体说，二者开投影的交为凸集，正厚的两区间在那里要么相同要么不交。相同与严格分开不能相互过渡，因为区间端点连续、厚度为正，且正长重叠就要求相同。闭包给各段端点。按空间扇区细分和接回，两端图册都只多了内部分界，原来的轮廓和真面终止侧没有被越过。故 [335 §2](335_simultaneous_interpolation_in_actual_vertical_gaps.md#links) 的内部正厚度、整圈局部坐标和真上端局部凹性仍成立。使用公共细分只是核对拓扑，不给它的大小定价。

<a id="price"></a>

## 3　两次抽薄各负责什么

对一个传递记录，保留它的**原始空间起点** $w$。$w$ 与目标闭列同投影，二者之间只有常数个真截高，计入端点和原边例外也是如此。这比要求 $w\in Q$ 稍宽。

先固定 $A,S$，将 $B$ 减半。用 627 §2 的小表，期望表长 $O(N)$，每个来源 $w$ 由常数份见证读回。由 $w$ 向上、下读前常数个截高，另试并列者和框。只须保留目标列两端的真支撑，它们就仍在这些候选中。删去其他真面不会增加中间截高数。对一份固定大小样本，同一端点对只供常数个格角或侧面记录。计算纯标记数时，给定小表，删去的身份各自以 $1/3$ 恢复为真面。若一份候选被采用，在两端严格之间，除了原边带来的常数个例外，不得有恢复成功的截高，且该处不能已有完整真截高。给定候选，按高度检查可恢复身份。每个标签至多一个截高，故实际采用时的纯标记数受固定次成功前的失败数加常数所界。对每个大样本记录先以常数概率读回，再按小表候选求和，得到
$$
     \mathbb E\sum_{Q,t}\exp(c_0\,\#\{i\in G:T_i\cap J_Q(t)\ne\varnothing\})=O(N).
$$

再固定 $A,B$，只减半 $G$。由 617、620，保住常数张纯标记可保住每只指定的完整 $Q$。对传递链，保住原起点所用来源格或定义标签及一条最短链上各格。该链在 §2 的有界局部扇区中，故总见证数有绝对上界。小表重做同步后必在相同的格上保有这条列，不要求别处的网格不变。把接触该列的非真标签和原边进入开格的标签并为一表。后一类没有纯标记。给定小样本，每个被删的候选独立以至少 $p/4$ 的概率补入。按 [619 §2](619_unscaled_exponential_moments_for_all_spatial_column_cores.md#transfer) 的二项下尾得到 (1)，因为并表大小至少是两表大小和的一半。每列只有常数个真面接触，已由 §2 覆盖。角列以及 620 本来的三面分点可直接用 620 的角列凸包矩，或用同一论证。$\square$

<a id="english"></a>

## English proof

Use the real faces $R$ and the protected edges of $L$ from Notes 611 and 620. On every projected cell mark its corners, the triple marks of Note 620, and the projections of the starting records of Note 627 lying on a positive side. Propagate a mark at a fixed location on the same vertical plane across fibers overlapping in positive length. The resulting boundary marks $V_Q$ synchronize both end atlases and satisfy (1), where $\mu_i=p+{\bf1}_{i\in L}$, $\omega$ counts all weighted contacts and $u_Q$ counts input labels with an edge in the open cell.

At any projection, only constantly many true traces can lie on input edges. Every other transverse trace separates all incident fibers. Each propagation component therefore occupies a bounded number of consecutive gaps with only boundedly many local sectors. A corner on another wall already has its own source. Along any matched open side the fibers overlap at the relevant end. A change of neighbor, a terminating edge or a collapse has already been marked, as in Note 628. Ordinary switches do not break a match. Thus a common set of marks suffices. To check topology intersect this partition with the old slicing of the same real sample. Over the intersection of open projections two overlapping open fibers must coincide, since both are entire real gaps. This holds first generically and then by continuity. Coincidence is both open and closed within the convex intersection, since both lengths are positive. Full-dimensional intersections only subdivide the projection. Rejoining the same sectors recovers the original end atlases and the local properties of Note 335. This check incurs no overlay charge.

Keep the spatial source of a propagated record. Only a bounded number of real heights lie between the source and either end of the target fiber. On thinning $B$ at fixed $A,S$, use the small source table of Note 627 and read a bounded number of heights in both directions. Retaining the source supports and the two true endpoints suffices. Candidate multiplicity is bounded locally. Conditional on the small sample, eligible labels return independently with probability $1/3$. For an adopted pair, all but a bounded number of transverse traces strictly between its ends must fail to return. The failures before a bounded number of successes have an exponential moment. Summing over the small table and using constant recovery probability gives the unscaled pure-marker moment.

Next thin only $G$ at fixed $A,B$. Keep the source and a shortest propagation chain of whole cells using Notes 617 and 620. Its bounded length gives constant recovery probability. Apply the binomial transfer of Note 619 to the union of nonreal contacts and labels with an edge in the open cell. The latter contain no pure marker. Real contacts on the fiber have bounded multiplicity. This proves (1).
