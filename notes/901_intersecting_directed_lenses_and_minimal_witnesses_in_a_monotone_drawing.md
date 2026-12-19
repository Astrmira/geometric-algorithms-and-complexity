# 901　两条单调路围出的区域及删边见证

2026-12-19 · [English proof](#english) · [单调画法](900_a_strictly_monotone_plane_drawing_for_ordered_strip_forests.md#main) · [外侧](902_a_two_per_point_bound_for_external_witnesses.md#main) · [内侧](903_at_most_two_internal_witnesses_on_each_side_of_a_minimal_lens.md#main) · [装填与删边](904_a_six_factor_packing_bound_for_deleting_arcs_to_unique_directed_paths.md#main)

<a id="main"></a>

## 1　由同起讫的有向路取盘

给有限有向多重图的一份单调平面画法，边为严格向右的折线，边的开部互不相交且不含顶点。两条不同的同起讫有向路若除两端外不相交，就围出一只闭盘，下称透镜。包括两条平行边。记盘 $A$ 的整条边界上的边集为 $\partial_E A$。两路取为上路 $u_A$ 和下路 $l_A$。在横向区间的内部，$l_A(x)<u_A(x)$，在两端相等。

**引理 1。** 余图中每对点之间的有向路唯一或不存在，等价于每只透镜的边界都失去至少一条边。任意两只透镜 $A,B$ 的开内部之交的每个非空连通分支的闭包仍是一只透镜 $C$，且
$$
                       \partial_E C\subseteq
                           \partial_E A\cup\partial_E B.          \tag{1}
$$

**证明。** 给两条不同路，从分开处到下次相遇处就是一只透镜。反向直接成立。对第二句，取共同横向区间内
$$
                \max(l_A,l_B)<\min(u_A,u_B)
$$
的各开区间。每个区间都给一个开部连通分支，在其左右端点两侧界线必相等。两条界线各沿原有向路向右前进，只有在共点或共段才会换路。由于是平面嵌入，真正换边及两路的端点都在图顶点上。共段按同一条边继续。所得两路在区间内部严格分离，故给出 (1)。$\square$

称按集合包含极小的透镜为极小透镜，记其族为 $\mathcal M$。不同极小透镜的开部互不相交。任意透镜与极小透镜若有公共内点，就包含该极小透镜。两句都由 (1) 得到。每只透镜至少含有一只极小透镜，因为图有限。极小透镜数不超过有界面数。这里允许盘中另有边和顶点，未要求极小透镜就是一个面。

<a id="witness"></a>

## 2　一个割集的指定见证

设 $F$ 是按包含极小的删边集，使余图中有向路唯一。对每条 $e\in F$ 至少有一只透镜，使
$$
                         \partial_E W_e\cap F=\{e\}.              \tag{2}
$$
这是因为单独加回 $e$ 就出现两条路。固定一只满足 (2) 且对本条边按包含极小的透镜 $W_e$。不要求它的内部避开 $F$，只限制边界。

计数对象是入射 $(e,M)$，其中 $e\in F$，$M\in\mathcal M$，$e\in\partial_E M$。若 $M\subseteq W_e$ 称为内侧入射。其余称为外侧入射，这时 $M,W_e$ 的开部不交。一道边最多有两份入射，每侧至多一份。若有两份，$W_e$ 沿 $e$ 的内部一侧必和其中一只盘有公共内点。因此同一边至多有一份外侧入射。

**引理 2。** 给定不同的 $e,f\in F$，若 $W_e,W_f$ 有公共内点，且 $f$ 不在 $W_e$ 的开部，则 $W_e\subseteq W_f$。这里“在开部”就图边的相对内部判断。

**证明。** $f$ 不在 $W_e$ 的边界上，由 (2)。图边的相对内部不能一部分在 $W_e$ 内、一部分在外。取引理 1 的一只交盘 $C$，它的边界不能用 $f$，所以 $\partial_E C\cap F\subseteq\{e\}$。又 $F$ 击中每只透镜，故必为等号。$C\subseteq W_e$，由 $W_e$ 的选择得 $C=W_e$。$\square$

若 $(f,L)$ 是任一入射，且 $L$ 未被 $W_e$ 包含，则 $f$ 不能在 $W_e$ 的开部。否则沿 $f$ 取足够小的邻域，$L$ 与 $W_e$ 有公共内点。这一推论只在 $L$ 是极小透镜时使用。

<a id="english"></a>

## English proof

Use a finite plane multigraph drawn with strictly rightward polygonal arcs. Two distinct directed paths with common ends and disjoint interiors bound a closed disk called a lens, including the case of parallel arcs. Write $\partial_E A$ for the edges on its boundary, $u_A,l_A$ for its upper and lower paths as graphs over their common horizontal interval. To leave at most one directed path between every ordered pair one must and need only hit every lens boundary. Indeed two different paths contain a pair between a divergence and the next meeting.

For lenses $A,B$, the closure of each component of the intersection of their open interiors is another lens $C$ with $\partial_E C\subseteq\partial_E A\cup\partial_E B$. Take the maximal open intervals on which $\max(l_A,l_B)<\min(u_A,u_B)$. The two bounding graphs coincide at either end of each such interval and trace directed paths. A genuine change of edge or separation from a common arc occurs only at a vertex by planarity. The two paths are strictly separated in between.

Consequently the inclusion-minimal lenses $\mathcal M$ have pairwise disjoint interiors. Any lens meeting the interior of a minimal lens in an interior point contains that minimal lens. Every lens contains a minimal one by finiteness. Their number is at most the number of bounded faces. A minimal lens may have edges inside.

Let $F$ be an inclusion-minimal deletion leaving unique directed paths. For each $e\in F$ choose an inclusion-minimal lens $W_e$ among those with $\partial_E W_e\cap F=\{e\}$. Existence follows by restoring $e$ alone. Edges of $F$ inside a witness are unrestricted. Count incidences of an edge $e\in F$ with a minimal lens $M$ having $e$ on its boundary. The incidence is internal if $W_e$ contains $M$, and external otherwise. In the latter case their interiors are disjoint. At most one incidence on either side is possible. If there are two, the interior side of $W_e$ meets one of them. Thus each edge has at most one external incidence.

For distinct $e,f\in F$, if $W_e,W_f$ have intersecting interiors and the open edge $f$ is outside the interior of $W_e$, then $W_e\subseteq W_f$. Indeed $f$ is absent from the boundary of $W_e$ and its open edge cannot cross that boundary. A lens from the intersection has boundary hit only by $e$, necessarily with a hit. By minimality for $e$ this lens is $W_e$. In particular, if $f$ is incident with a minimal lens $L$ which $W_e$ does not contain, the open edge $f$ cannot be inside $W_e$, since that would give a common interior point with $L$. $\square$
