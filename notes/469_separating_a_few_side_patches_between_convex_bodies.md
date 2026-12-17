# 469　两凸体之间只被少数侧片截断时的填充

2026-12-18 · [English proof](#english) · [两凸体间的分割](225_sharp_cost_between_a_concave_roof_and_a_terrain.md#upper) · [上下两图的删点](382_two_sided_coarsening_with_a_bound_on_the_remaining_overlay.md#main)

<a id="main"></a>

## 1　把边界的大部分留在两凸体上

设 $K\subseteq C$ 为三维有界凸多胞体，$C$ 满维，$K$ 允许低维或空。两者合计复杂度加一为 $b$。$J$ 是有限个闭满维多胞体的并，满足 $J\subseteq C\setminus\operatorname{int}K$。假设
$$
            \partial J\ \subseteq\ \partial C\cup\partial K
                         \cup\bigcup_{i=1}^r T_i ,
$$
每个 $T_i$ 是**含于 $C$** 的闭三角形。取常数个闭半空间 $H_1,\ldots,H_s$，各自包含 $K$，且对每只 $T_i$ 至少有一个 $H_j$ 使
$$
                             T_i\cap\operatorname{int}H_j=\varnothing .
$$
无需 $T_i$ 之间不交，分离可取等号。

**定理 1。** 允许添加点，只要求开内部互不相交，则 $J$ 可用
$$
                                O_s(b+r^3)                        \tag{1}
$$
只四面体填满。特别是 $b$ 可以远大于 $r$。半空间数 $s$ 与小三角形数 $r$ 起不同作用。

<a id="hull"></a>

## 2　只在小凸包内部画全排列

先给一个会用两次的约定。若凸多胞体 $A$ 包含凸多胞体 $B$，它们的顶点、边、面数之和为 $u$，则可用 $O(u+1)$ 只四面体，使开内部不遇 $B$，覆盖 $A\setminus B$，并且内部两两不交。只需 $A$ 满维时讨论。严格嵌套满维时用 [Chazelle–Shouraboura 定理 2.1](https://link.springer.com/content/pdf/10.1007/BF02570716.pdf#page=6)。接触或 $B$ 低维时，取内点 $a$，先以 $a$ 为中心把 $B$ 缩进 $A^\circ$，再和足够小的四面体作闵可夫斯基和。和体的顶点是两体顶点之和，总数至多 $4|V(B)|$，故复杂度仍线性。令两次改变量趋零，按四面体顶点取极限。任一满维极限四面体开内部若含 $B$ 的点，充分近时也会包含近似小体的点，矛盾。$A^\circ\setminus B$ 中的点最终都需覆盖，有限个退化极限不能单独负责开集，取闭包即得约定。$B$ 空时直接取锥。

现在设 $A$ 是复杂度 $u$ 的凸多胞体，开内部仅需避开 $r$ 只给定三角形。先将三角形裁到 $A$。**这里要求裁后总顶点数 $O(1+r)$。** 取这些顶点的小凸包 $B$，复杂度 $O(1+r)$。用上段处理 $A$ 与 $B$ 之间。若 $B$ 满维，在其中才画全部三角形的支撑平面，降维的裁片也可用任一包含它的平面。加上 $B$ 的边界平面仍只有 $O(1+r)$ 张平面。三维平面排列的总面数和面旗数为 $O((1+r)^3)$，例如按每张平面上其余直线的排列求和，面和顶点入射按平面内的角数计。给凸格取锥，全部共用 $O(u+(1+r)^3)$ 个四面体，开内部避开规定三角形。只需每只生成的开四面体不穿边界，就能逐只选择在目标内部的部分。

<a id="clip"></a>

## 3　侧片为什么可以先裁再取小凸包

所有 $T_i$ 原已在 $C$ 内。沿 $s$ 张半空间边界平面分室。每室与 $C$ 的交复杂度为 $O_s(b)$，每片 $T_i$ 只沿 $s$ 张平面裁剪。令 $A_0=C\cap\bigcap_j H_j$。它的开内部没有侧片。用第 2 节的嵌套分割处理 $A_0$ 与 $K$ 之间的区域。其余满维块开内部不遇 $K$，只须避开裁短的侧片，逐块用小凸包论证。所有所得开四面体不遇 $\partial J$，保留位于 $J^\circ$ 中的那些，取闭包即可。若 $A_0$ 低维，直接略去它。$\square$

**包含条件有用。** 若允许用超出 $C$ 的整张三角形作侧片，不计裁到 $C$ 后的边数，式 (1) 会失败。取底为严格凸 $p$ 边形的直棱柱，沿高度等分成 $2k$ 个闭层，隔层选一层，得 $J$。取柱的底面为 $K$，第一层从底面开始编号且不选第一层。每个分层水平面用一只足够大的三角形盖住，所有这些三角形都被同一个包含 $K$ 的下半空间隔开。此时 $b=O(p)$、$r=O(k)$，但每只满维四面体只能落在一层，且每个入选层的每个极点都要有一个四面体顶点，故需 $\Omega(pk)$ 只。令 $p=k^4$ 即见差别。若事先已知裁短后的总复杂度为 $O(r+1)$，逐片三角化则仍可应用定理。

<a id="english"></a>

## English proof

Let $K\subseteq C$ be bounded convex polytopes in three dimensions of combined complexity $b$ including a unit term. Take $C$ full dimensional and allow $K$ empty or lower dimensional. Suppose $J\subseteq C\setminus\operatorname{int}K$ is a finite union of closed full-dimensional polytopes. Assume
$$
           \partial J\subseteq\partial C\cup\partial K
                           \cup\bigcup_{i=1}^r T_i ,
$$
where the closed triangles $T_i$ **lie in $C$**. Suppose $s$ closed halfspaces all contain $K$, and each $T_i$ misses the open interior of at least one of these halfspaces. Then $J$ has an interior-disjoint filling with $O_s(b+r^3)$ tetrahedra, allowing Steiner points.

For nested convex polytopes $B\subseteq A$ with $A$ full dimensional, use [Chazelle and Shouraboura, Theorem 2.1](https://link.springer.com/content/pdf/10.1007/BF02570716.pdf#page=6) to cover $A\setminus B$ by a linear number of interior-disjoint tetrahedra whose open interiors avoid $B$. For touching bodies or a lower-dimensional nonempty $B$, first shrink $B$ toward a point interior to $A$, then add a sufficiently small tetrahedron by Minkowski sum. This has at most four times as many vertices as $B$ and still lies strictly inside $A$. Take a limit as both changes tend to zero. If an open full-dimensional limiting tetrahedron met $B$, nearby tetrahedra would contain points of the approximating body. Degenerate limits cannot cover an open set on their own, so the remaining closed tetrahedra cover $A\setminus B$. Cone the outer polytope if $B$ is empty.

Cut $C$ by the $s$ halfspace boundaries. The part inside all halfspaces has no side triangle in its open interior. Use the nested construction there with $K$ if the part has dimension three. In each other full-dimensional part $A$, the interior misses $K$. The side triangles clipped to $A$ have total complexity $O_s(1+r)$, since only the $s$ planes need to cut them. Take the convex hull of all vertices of the clips. Fill between $A$ and this small hull by the nested construction. Only inside the small hull, if full dimensional, use the arrangement of all supporting planes of the clips and of the hull, choosing any containing plane for a lower-dimensional clip. Its $O_s(1+r)$ planes give total face incidence complexity $O_s((1+r)^3)$ by summation of the planar line arrangements in the planes. Cone the cells. Each open tetrahedron avoids $\partial J$, so retain those inside $J^\circ$ and take closures. The number of parts is bounded in terms of $s$, proving the claim.

The containment requirement matters. Take a prism over a strictly convex $p$-gon, split it into $2k$ equal horizontal layers and retain the even layers. Use the bottom face as $K$. If covering horizontal sections by oversized triangles were allowed, $O(k)$ triangles would suffice and one lower halfspace would separate them all from $K$. Yet every retained layer needs $\Omega(p)$ tetrahedra by its extreme vertices, and no tetrahedron can serve two layers. Taking $p=k^4$ contradicts the proposed estimate without containment. Linear total complexity after clipping to $C$ would also suffice by preliminary triangulation.
