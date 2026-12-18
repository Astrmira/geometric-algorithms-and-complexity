# 589　真实屋面的分盘截线，宽度的对数可以求和

2026-12-18 · [English proof](#english) · [桥图](585_one_bridge_graph_with_a_summable_tail_for_the_full_cycle_rank.md#main) · [端盘接触](562_an_optimized_bridge_cut_bound_for_mixed_triples.md#boundary) · [实际曲面](337_the_intrinsic_surface_of_actual_triangle_intersections.md#glue)

<a id="main"></a>

## 1　用完整真交段组建子曲面

三维一般位置，下端翻转。取 190、191、335 的完整格和两端原墙边，不画格内对角线。按 585 构造图 $G$，沿用 586 第 4 节对直行分点的约定。写 $N=1+n^2+m$。普通横穿只在真正配对的折棱上。对两端分别作以下构造，各量合计。

**定理 1。** 可以选紧直边子曲面 $Q$ 和一族互不相交的正常直弧 $\gamma_i$，使

1. 全部普通横穿都在 $Q$ 内部。$Q$ 的边界段、它与原墙边的接触、真正折棱和原交叠中不在 $Q$ 内部的顶点角合计 $O(N)$。边界和原墙边没有重段。每条真正折棱从边界到边界，互不相交。
2. 把原墙边限制在 $Q$ 内，遇边界和 191 的原同步顶点就分开。继续穿过没有原分点的普通横穿，得到 $O(N)$ 条轨道。轨道在投影中是直的。原同步顶点包括在组图时略去的冗余点。
3. 每条 $\gamma_i$ 整个位于一张真面上，两个端点避开原墙，开部只与轨道开部横截，每对至多一次。它们切开 $Q$ 后都是盘，条数恰为 $\beta_1(Q)$。写 $q_i$ 为横穿次数，对任意固定 $a>0$，
$$
                  \sum_i\log_2^a(2+q_i)=O_a(N).                 \tag{1}
$$
4. 真实高度有一份适配这些弧和真正折棱的三角化，只用边界点，规模 $O(N)$。所有边界段在一张真面内，遇真正折棱已分段。

<a id="widen"></a>

## 2　略微移开桥的两条长边

只留 585 中 $z_e\ge2$ 的组，记图为 $G'$，全部图顶点照留。每组的首末连线及两岸对应的区间围成凸四边形。按 [560 第 3 节](560_a_straight_subsurface_with_no_internal_fold_vertices_and_few_branches.md#graph) 作窄带和桥，先作如下小改动。

在两岸各自把组区间的两个端点略向外移，不越过新的红接点，不到该岸端点，也不使各组的闭区间相接。在开部同一真面里把对应的新点用直段相连。可以使两条新长边完全不碰红图。确实，原首末连线的开部没有红顶点，端点处同一岸只有这一条红射线。远离两端时有与其余红段和障碍的正间隔。在端点小邻域内，向外稍移仍在同一扇区，两个新端点都在旧支撑的外侧，故整段也在外侧。由有限性可同时做到。各桥仍凸且互不相交，仍避开其余真障碍。这里的互不相交按真面分开计算。若一条原红连线在 586 中略去了直行点，按同一几何线段移开，恢复这些点不影响移开后的间隔。

在每个标记段的两岸加足够窄的端带，沿标记段接成一只盘。桥在端带外长边处截平。带宽小到只遇从该岸实际发出的红短射线，并使它们在到达带外长边前不遇任何新事件。标记段端点留在所有红接点以外。由 [562 第 2 节](562_an_optimized_bridge_cut_bound_for_mixed_triples.md#boundary)，可以同时避开不相关的红段与桥。所有组内连线现在均从头到尾受到保护。只剩单条成组的连线、通向特殊角的红小段可能在带外露出。前者每组一条，后者按特殊角计，合计 $O(N)$。因而边界与红图只有 $O(N)$ 次接触，均可取在各自开边上并横截，且无重合。沿桥附着点和边界分直段也只需 $O(N)$。其余第 1 条由端盘包含全部普通横穿、原特殊角总数 $O(N)$ 得到。由 191 原同步边总数为 $O(N)$，再按边界接触截断，得到第 2 条。

<a id="section"></a>

## 3　选择离岸足够近的截线

每条图边是一座桥，沿两个不交区间接到两只顶点盘上。按权 $w_e$ 从大到小取 $G'$ 的生成森林 $F$，在每座落选桥上，靠近选定的一岸，在端带之后作与该岸平行的截线，连两条移开的长边。先定移开量，后取足够窄的端带和足够近的截线。截线处的全部红段都从该岸相应区间进入，尚未遇到任何内部红顶点。用同一局部有限性论证，也可避开所有同步分点。由于开折棱上只有普通横穿及可略的直行分点，且移开没有多包一个接点，
$$
                                  q_i\le w_e .
$$
每次都是横截，端点不在红图上，投影直线性保证每对至多一次。森林上的盘和桥沿树相接，得到盘。截去的桥各留两个半带，只按区间附着，不改变盘性。因此所取截线条数就是 $\beta_1(Q)$。

$G'$ 各阈值子图的秩不超过 $G$ 的相应秩。按 585 式 (1) 和贪心前缀计数，得到 (1)。最后在各真面上作受约束三角化。端带上的辅助边可以先撤去。标记段都是未再相交的折棱，截线只在各桥内，两者端点全在边界。按平面直线图三角化可只用这些端点和原边界点，全部规模 $O(N)$。沿折棱两侧均保留同一整边即可，不需要按红横穿分段。$\square$

截线只给出候选方向。若直接让每条都在上下两图上达到真实高度，费用会按 $\sum_i q_i$ 结算。[587](587_cutting_a_surface_by_first_visits_to_transverse_tracks.md#main) 的替换使这一步只用轨道总数和截线数。

<a id="english"></a>

## English proof

Use both complete end surfaces of Notes 190, 191 and 335 in spatial general position, reversing the lower end. Use the graph $G$ of Note 585 with the straight subdivision convention of Section 4 of Note 586. Keep original wall edges and omit cell diagonals. Write $N=1+n^2+m$.

**Theorem.** There is a compact straight subsurface $Q$ containing all ordinary crossings in its interior, with $O(N)$ boundary segments, contacts with wall edges, genuine creases and overlay corners outside its interior in total. No boundary segment overlaps a wall. Genuine creases are disjoint proper straight arcs. Restrict original walls to $Q$, splitting at its boundary and all original synchronized vertices of Note 191, including redundant points omitted for grouping. Continue through other ordinary crossings. This gives $O(N)$ straight projected tracks. There are $\beta_1(Q)$ disjoint proper straight arcs $\gamma_i$, each on one true face, cutting to disks. Their endpoints miss the walls and they cross tracks transversely in both interiors at most once per pair. Their crossing counts satisfy $\sum_i\log_2^a(2+q_i)=O_a(N)$ for every fixed $a>0$. The true roof admits an $O(N)$ triangulation respecting these arcs and genuine creases using only boundary vertices.

Keep the vertices of $G$ and the groups with $z_e\ge2$, obtaining $G'$. Each such group gives a convex bridge between its shore intervals as in Note 560. Move both ends of each interval slightly outward, picking up no additional red contact, staying short of shore endpoints and keeping distinct closed intervals apart. Join corresponding new ends on the same true plate. Both new long sides can miss the red drawing entirely. Each old extreme link has open interior free of other red incidences, and at each end there is just one red ray on that bank. Away from the ends there is positive clearance from all unrelated red edges and obstacles. Near the ends stay in the adjacent sector. Both new ends lie strictly outside the old supporting line, so the new segment does too. By finiteness this works simultaneously, keeping convex bridges mutually disjoint on each plate and their interiors free of true obstacles. Redundant subdivisions of a straight extreme link do not affect the argument.

Take sufficiently narrow end bands on both shores of each marked segment, glued into a disk along it. Trim bridges at the outer sides of the bands. As in Section 2 of Note 562 the bands meet only the short incident rays from shore contacts and end before the next event, avoiding unrelated edges and bridges. Marked segment ends lie beyond all contacts. Every link of every retained group now has full interior protection. Only singleton groups and red pieces leading to special corners can leave the bands through exposed sides. They total $O(N)$ by the group and special corner bounds. Boundary contacts can thus all be transverse in open edges and total $O(N)$. The boundary segments and genuine creases have the same linear bound. The end disks contain all ordinary crossings. Restore the $O(N)$ original synchronized edges and subdivide at boundary contacts to obtain the claimed tracks.

Take a greedy maximum-weight spanning forest of $G'$ with weights $w_e$. In each rejected bridge choose a cross section parallel to one shore, just beyond its end band and joining the displaced long sides. Choose displacements first, then bands and cross sections sufficiently close to the shore. All red pieces on the section come from that shore interval before any further event, and all synchronized vertices can be avoided. Along an open crease there are only ordinary crossings and redundant subdivision points. Thus $q_i\le w_e$. Projected straightness gives at most one crossing per pair. Gluing disks along forest bridges gives disks. The two half bands left by each section only attach along intervals, preserving this property. Hence the number of sections is $\beta_1(Q)$. Threshold subgraphs of $G'$ have rank at most that of the corresponding subgraphs of $G$. The tail estimate of Note 585 and the greedy prefix identity prove the logarithmic moment bounds. Finally remove auxiliary band edges and triangulate on each true plate subject to the sections and true creases. They have endpoints on the boundary and no interior intersections. Plane triangulation uses only these endpoints and the existing boundary vertices, with no red subdivisions required on the creases, giving size $O(N)$.
