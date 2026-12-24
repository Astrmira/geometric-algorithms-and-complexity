# 1141　两截面的凸包与相邻凸体的包含关系

2026-12-24 UTC · [空截面](1139_a_closed_empty_polygon_at_a_red_exit_with_every_boundary_point_in_one_leaf.md#main) · [整圈记录](1140_counting_complete_polygon_cycles_by_extreme_points_of_the_ordered_transition_lists.md#cycle) · [English proof](#english)

<a id="main"></a>

## 1　只使用同一棵树上的完整记录

固定 1140 的资料，采用已经补切全部 $H$ 三重交的版本。按定向循环表相同或反向相同合并，内部半空间也必须相同。以下用“端面”指两只截面多边形，用“侧面”指一对对应边之间的四边形。本文的凸体与棱柱有相同的面邻接关系，端面未必平行。

**定理 1。** 同一类中任取两只不同的多边形 $C_0,C_1$。记
$$
                         Q=\operatorname{conv}(C_0\cup C_1).
$$

1. $Q$ 是三维凸多胞体。除两端面外，其余各面恰为 1140 的闭凸四边形，每只四边形分别包含在相应的实际 $H$ 三角形中。任何非侧面标号的 $H$ 三角形若进入 $Q$ 的开内部，必**整张严格含在内部**。
2. 按某一条共同实交线给同类排列。两成员之间的每一成员，都是 $Q$ 在那个竖平面上的完整截面，并把 $Q$ 分成两只同样的凸体。
3. 只在每类相邻的成员间取 $Q$。不同的这些凸体若开部相交，则有一只的闭包严格含在另一只的开部。开部遇到任何 $H$ 实际片的凸体合计至多 $|H|$ 只。

<a id="facets"></a>

## 2　为何没有斜着截去一角的新面

令 $D$ 为该类别全部侧面支撑的指定闭半空间之交。对任一成员 $C$，其所在竖平面 $P$ 有
$$
                              D\cap P=C.                           \tag{1}
$$
这是平面凸多边形的边支撑表示。两不同成员不可能在同一竖平面内。由 1140 第 2 节它们不相交，而由 (1)，每一只均不遇另一只的竖平面。因此两端面都是 $Q$ 的面。任一指定侧面支撑在 $Q$ 上取等的集合恰为两条对应边的凸包，按 1140 是由两边和两根对应顶点间连线构成的四边形。

列出的每条棱都已经有两个相邻面。端面的边另在相应四边形上，连接对应顶点的棱另在后一只四边形上。三维凸多胞体的面沿棱相邻的图连通，例如在内部一点的球面上作径向投影，走一条避开顶点的路即可。因此没有漏面。特别地 $Q$ 也等于 $D$ 被两端面的内侧半空间截出的部分。

在 $\partial Q$ 上，所有 $H$ 接触只能来自列出的侧面标号，且只能在规定的侧面上。端面用 1139，侧面用 1140，公共棱全段均已检验。这些支撑本身不进开部。其他三角形闭且连通，若进开部而不全含在其中，就会接触边界。得到第 1 项。

沿共同实交线排序后，中间成员的每个顶点都在对应两顶点之间，由 1140 的共同次序可知。于是它包含在 $Q$ 中，由 (1) 即为完整截面。其平面不碰两端面，穿过每条对应棱，故分开两端。两边各用上一段的半空间表示，得到第 2 项。

<a id="laminar"></a>

## 3　一只侧面进去，全部侧面都要进去

取两只相邻成员间的凸体 $Q,Q'$，不要求来自同一类。若 $Q$ 的一只闭侧面接触 $(Q')^\circ$，由第 1 项，承载该面的整张实际三角形都严格在 $(Q')^\circ$ 内。相邻的侧面三角形沿共有棱接触它，也整个进去。沿环继续得到 $Q$ 的全部顶点都严格在 $(Q')^\circ$，故 $Q\subset (Q')^\circ$。反向也一样。

现设双向都没有侧面进入，开内部却相交。除非二者相等，其中一只的相对开端面必有一点进到另一只的开部。确实，从公共内点连向一只内部而另一只外部的点，首次离开时只能在端面开部。若二者相等，端面可由相对内部不在 $H$ 上辨认，故两对端面相同，原已是同一只。

设 $Q$ 的端面 $C$ 进入 $(Q')^\circ$，平面为 $P$。其相对内部避开 $H$，既不能穿过 $Q'$ 的侧面，也不能穿过 $Q'$ 的端面。后者在不同观察墙间用 1140 的不相交；若同一竖平面已为 $Q'$ 的支撑平面，则根本不能进入。因此 $C$ 的相对内部全在 $(Q')^\circ$。又 $\partial_{\rm rel}C$ 位于 $Q$ 的侧面上，无一点进入 $(Q')^\circ$。由平面截面的凸性，
$$
                              Q'\cap P=C .                         \tag{2}
$$
两只原端面均不遇 $P$，否则由 (2) 碰到 $C$。故它们在 $P$ 的相反两边，每一条连接两端的棱都被 $C$ 从中间横截。

此时 $C$ 的每条边是 $Q'$ 一只侧面上的整条跨接线。该侧面是 1140 画出的同组空四边形，新边在原两边之间，接到同两岸的同侧。整只四边形都在同一个收紧的叶室中。由 885 的围盘条件，新边属于同一连线组；补切的三重交也不在这段岸上。由 (2) 内侧符号相同。因此 $C$ 的循环记录与 $Q'$ 的两端完全相同，且处处居中。这与只取相邻成员矛盾。证明了严格包含或开部不交。

<a id="inside"></a>

## 4　数真正藏入内部的三角形

称内部有 $H$ 三角形的相邻凸体为非空。对每只非空凸体，有严格子体时，取其一只极大的严格子体的侧面标号。其整张三角形都在父体内部，却不进入这只子体的内部。没有严格子体时，任取一张内部三角形。

这些选择不会重复。开部不交者显然。对有严格子体者，所选三角形不能进入任一严格子体的开部。对选定的极大子体及其后代由支撑性可知。对另一极大子体及其后代，若同一张三角形进去，它必整张包含在其中，连同选定子体的侧面也进去，与极大子体开部不交矛盾。因此严格祖先和后代也不会取同一标号。非空者数至多 $|H|$。$\square$

若把每个循环类在这些非空间隔处断开，新增的段至多 $|H|$。每一段从首至末的凸包开部都避开 $H$，因为中间各截面的相对内部为空，边界在外侧面上。不同段的这些凸包开部不交。这里的空只针对 $H$，并不禁止未观察片穿过。

<a id="english"></a>

## English proof

Intersect the common side halfspaces. Each section plane cuts this intersection in exactly its polygon. Distinct members avoid one another's planes. Their hull has the two end facets and all corresponding lateral quadrilaterals. Each listed edge already has both incident facets, so connectedness of the facet adjacency graph excludes other facets. Every unlisted observed triangle entering the interior is entirely enclosed, by the boundary tests. A middle polygon has all vertices on the corresponding connecting edges and is a full section.

Take only consecutive hulls. If a lateral face of one enters the other, its entire carrier triangle enters. Propagating around the lateral ring gives strict containment. Otherwise an overlap of distinct interiors forces an end polygon to enter. Its relative interior misses the other boundary and its edges miss the other interior. Hence it is a full section separating the two end polygons. It crosses every lateral quadrilateral within the same link group and has the same interior signs. This contradicts consecutiveness.

For each nonempty hull with a child charge a lateral carrier of a maximal child. It lies inside the parent and cannot be inside any child. At a leaf charge an enclosed triangle. Strict nesting and interior disjointness make these charges injective. Breaking the ordered classes at nonempty gaps leaves prisms with observed-empty, pairwise disjoint interiors.
