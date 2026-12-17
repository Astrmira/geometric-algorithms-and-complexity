# 390　没有三重交时，真实折棱之外还有多少回路

2026-12-17 · [English proof](#english) · [端点曲面的构造](337_the_intrinsic_surface_of_actual_triangle_intersections.md#glue) · [选择切口](391_cutting_selected_folds_and_charging_each_component_separately.md#main)

<a id="main"></a>

## 1　把一张图册写成沿区间拼接的平面区域

设三维中 $n$ 张一般位置三角形有 $I$ 对相交，三重交数 $m=0$。取 [337](337_the_intrinsic_surface_of_actual_triangle_intersections.md#main) 的上图册或下图册，去掉外框。把每只三角形沿全部真实交段切开，在裂缝尖端保留扇区。保留所有平面片，即使有的片不与任何别片拼合。

对每一相交对，交段的两个端点各落在一张三角形的边上，在另一张的内部。有两种情形。

* 两端属于同一张的边界。在这张上切出一条弦，在另一张上切出一条两端位于内部的裂缝。记这种相交对数为 $h$。
* 两端分属两张的边界。在两张上各从边界切到内部。

各片作为图 $G$ 的顶点。每对真实相交按 337 给一次拼合，记为一条边，称为折棱。只在两张都在间隙同一侧的地方拼，余下两岸不配对。给 $E'\subseteq E(G)$，只保留 $E'$ 的拼合，所得图记为 $G'$，仍保留全部孤点。记其对应曲面为 $S'$。给定连通分支 $U$，记所含平面片中两端内部裂缝的总数为 $h_U$。

**定理 1。** $G$ 有 $n+h$ 个顶点和 $I$ 条边。图和曲面分支一一对应，且
$$
 \boxed{\displaystyle
  \beta_1(S'_U)=h_U+|E(U)|-|V(U)|+1,\qquad
  \beta_1(S')=h+\dim H_1(G';\mathbb F_2).}                       \tag{1}
$$
这里 $U$ 取自 $G'$。尤其保留生成森林能消去图的回路，仍留下恰好 $h$ 个独立回路。只准沿真实折棱切开时，即使把全部折棱都切开也无法再少。

**证明。** 每只三角形里的真实交段两两不交，连端点也互异，否则出现三重交。先切全部弦，每切一条多一个圆盘。由边界到内部的切口不改变圆盘型。两端内部的裂缝各增加一个内边界圈，小邻域可用互不相交的细长开圆盘代替。故共 $n+h$ 片，每片的第一同调秩等于其中两端内部的裂缝数。每次拼合沿一个闭区间进行，同一片上不同次拼合的闭区间互不相交。于是连通性就是图连通性。每拼一次欧拉示性数减一。每片都留有边界，例如原边的一部分或未配对的岸。代入 $\beta_1=1-\chi$ 即得。原片中绕裂缝的类在拼合后仍独立，也可由沿可缩区间拼接的同调正合列直接看出。$\square$

令 $E'=E(G)$，代入 $|V(G)|=n+h$，恢复 $\beta_1=c-n+I$。$c$ 是**图册分支数**，不等于原三角形相交图的分支数。沿交段切开的平面片可能有多块。

<a id="example"></a>

## 2　所有独立回路都能避开折棱

**例 2。** 对每个 $k\ge1$，有 $2k$ 张三角形，$I=h=k^2$，$m=0$。两张端点曲面上都可用完全避开折棱的闭路给出全部第一同调的一组基，秩均为 $k^2$。真实零冲突分割只需 $O(k^2)$ 只单形。

取水平三角形 $A_i$ 在 $z=i$，$1\le i\le k$，其投影内部都含矩形 $[0,3k+2]\times[-2,2]$。另取三角形 $B_j$，顶点为
$$
             (3j,-1,0),\quad(3j,1,0),\quad
                         (3j+1,0,k+1),\qquad 1\le j\le k .
$$
各 $B_j$ 的横坐标带不交。每个 $A_i\cap B_j$ 是 $B_j$ 上的一条横弦，严格在 $A_i$ 内部。小扰动可使位置一般，同时保留相交、端点归属、各带分离和各面高低侧的关系。

在 $B_j$ 被切出的 $k+1$ 片中，按上端拼合时每条弦只接到较低一片，按下端只接到较高一片。因此每片至多拼一次。图是以各 $A_i$ 为中心的 $k$ 只星和 $k$ 个孤点，$c=2k$。在 $A_i$ 内分别围住各裂缝取小圈，完全不触及折棱。由定理 1 得到所称基。特别地，取 $k=1$ 已能在两只相交三角形上看到这个现象。

在含输入的大盒中先用 $k$ 张 $A_i$ 支撑平面和相邻 $B_j$ 之间的 $k-1$ 张竖直隔面分层分带。每只小格至多遇一张 $B_j$，用其支撑面再分一次即可。小扰动时令 $A_i$ 的支撑平面在整个固定盒内仍上下有序。各格面数有常数界，取锥并补外部，总费用 $O(k^2)$。故这些内在回路本身不能给出分割的超二次下界。

<a id="limit"></a>

<a id="slab"></a>

## 3　同一薄板中的完整相交图

**例 3。** 取 $s$ 张支撑面
$$
       z=2t_i x-t_i^2+b_i y,\qquad t_i=i/(s+1),\qquad i=1,\ldots,s .
$$
$b_i$ 可任取。$y=0$ 时第 $i,j$ 两张在 $x=(t_i+t_j)/2$ 相交。在充分薄的共同闭板 $|y|\le d$ 中，这些横坐标都保持在 $(0,1)$ 内，且对每个固定 $i$，与各 $j$ 相交的位置仍严格按 $j$ 排列。特别地，整板内没有支撑面的三重交。

第 $i$ 张取投影顶点 $(-1,\pm d\,4^{-i}),(2,0)$ 的三角形。若 $i>j$，第 $i$ 张严格较窄，交段是它的弦和第 $j$ 张的内部裂缝。所有相交对都如此，故 $I=h=\binom{s}{2}$。沿第 $i$ 张的 $i-1$ 条弦切开，按上端拼合时，每条弦只用左邻片与更宽的面拼，按下端只用右邻片。把图边从窄片指向宽片，每个顶点出度至多一，标签严格下降。若有无向圈，圈上最大标签的片必须有两条出边，矛盾。两图都是森林，故
$$
                 c=s,\qquad \beta_1=\binom{s}{2}.
$$
相交图是完全图也不能据此设 $c=1$。小扰动保持这些严格关系。对三角形顶点作小扰动时，可在足够大的固定外框内保留薄板内没有支撑面三重交的条件。

在大外框内用常数面数的凸盒包住全部三角形，使其包含在这块薄板内。对盒内启用全部支撑面，盒外不启用。由 [241 定理 1](241_sealing_convex_polytope_edges_before_plane_cuttings.md#main)，这里只用一个凸体，$V=0$，任意 $r$ 都只需 $O(r^2)$ 个单形。若取 $s=8$，$b_i=3(-1)^{i-1}i/10$，[有理数复算](../experiments/verify_direct_switches_and_fold_cuts.py)给出有公共点的支撑面三元组中最小 $|y|$ 为 $5/1701$。另有八个三元组无公共点。还须如上选择真实三角形，才能确定 $c$。

## 4　与切口和真实三重交的关系

切掉某条折棱，若它在原格边上有很多横穿，按 [340](340_independent_cuts_on_the_two_endpoint_surfaces.md#main) 需要在这些位置先分段。只按图边数计算切口数还少了这笔费用。[391](391_cutting_selected_folds_and_charging_each_component_separately.md#main) 单独对每个留下来的分支计费。

在同一小片投影内，第三张三角形分别遇到两张换面三角形，也不推出它遇到两者的交线。例如在含 $[-1,1]^2$ 的共同投影内取 $z=x,\ z=-x,\ z=t$，$0<t<1/2$。第三张在 $x=t,-t$ 处分别相交，前两张在 $x=0$ 换面，三张无公共点。从下方看前两张的最小值时，第三张严格在其上。$t$ 可任意小。一般位置扰动仍可保留这些性质。这个例子检验的是局部相交推论，没有构造出同时具备任意大换面密度和任意大回路密度的不可分割区域。

<a id="english"></a>

## English proof

Take either endpoint surface of [337](337_the_intrinsic_surface_of_actual_triangle_intersections.md#glue), without the frame, for $n$ triangles in general position with $I$ intersecting pairs and no triple point. First cut each triangle along all its true intersection segments. Each endpoint of such a segment is on the boundary of one triangle and in the interior of the other. Let $h$ count pairs for which both endpoints belong to the boundary of the same triangle. Each such pair gives a chord in that triangle and an interior slit in the other. Each remaining pair gives two cuts from the boundary to the interior.

Make the planar pieces the vertices of a graph $G$. Each true fold gives an edge for the one interval glued in 337. The other two banks stay unpaired. Keep any subset $E'$ of the gluings, retaining all vertices in the resulting graph $G'$ and all pieces in the surface $S'$. Write $h_U$ for the number of interior slits in the pieces of a connected component $U$ of $G'$.

**Theorem 1.** The graph $G$ has $n+h$ vertices and $I$ edges. Graph and surface components correspond bijectively and
$$
       \beta_1(S'_U)=h_U+|E(U)|-|V(U)|+1,\qquad
       \beta_1(S')=h+\dim H_1(G';\mathbb F_2).
$$
Thus retaining a spanning forest removes exactly the graph cycle term. Even cutting every fold leaves $h$ independent cycles.

Indeed, all cuts in a given triangle are pairwise disjoint including their endpoints, since there are no triple points. Cutting the chords first creates one additional disk per chord. A boundary-to-interior cut preserves disk type. Each interior slit creates one inner boundary circle, as one sees by replacing the slit with a thin open disk. Each gluing takes place along a closed interval disjoint from all other gluing intervals in its piece. This gives the component correspondence and decreases Euler characteristic by one per gluing. Every component has boundary. The formulas follow from $\beta_1=1-\chi$ on each connected component. The classes around interior slits stay independent under gluing by the homology exact sequence for gluing along a contractible interval. $\square$

Taking all edges recovers $\beta_1=c-n+I$. Here $c$ counts components of the endpoint surface, which may differ from the number of components of the triangle intersection graph.

**Example 2.** For each $k\ge1$ take $k$ large horizontal triangles $A_i$ at $z=i$ whose projected interiors contain $[0,3k+2]\times[-2,2]$. Add $k$ triangles $B_j$ with vertices
$$
                 (3j,-1,0),\quad (3j,1,0),\quad (3j+1,0,k+1).
$$
The $B_j$ lie in disjoint horizontal-coordinate strips. Each intersection $A_i\cap B_j$ is a chord of $B_j$ strictly inside $A_i$, so $I=h=k^2$ and $m=0$. A small generic perturbation preserves the incidences, endpoint types, strip separation and ordering.

Among the $k+1$ pieces of $B_j$, each chord is attached only to the lower adjacent piece on the upper endpoint surface, and only to the higher one on the lower surface. Each piece is attached at most once. Each graph is the disjoint union of $k$ stars centred at the $A_i$ and $k$ isolated vertices, so $c=2k$. Small loops in the $A_i$ encircling the individual slits form an entire basis of size $k^2$ disjoint from all folds. Already $k=1$ gives this phenomenon with just two triangles.

In a bounding box use the $k$ supports of the $A_i$ and $k-1$ vertical planes separating consecutive strips. Each resulting cell meets at most one $B_j$, so one more plane suffices there. Under a small perturbation keep the supports of the $A_i$ ordered throughout the fixed box. Cone the constant-complexity cells and complete the exterior. The exact subdivision has size $O(k^2)$. The cycles alone do not force a superquadratic cost.

**Example 3.** Take $s$ planes $z=2t_i x-t_i^2+b_i y$ with $t_i=i/(s+1)$ and arbitrary $b_i$. In the section $y=0$ the crossings have $x=(t_i+t_j)/2$. In a sufficiently thin common closed slab $|y|\le d$ they all stay in $(0,1)$, ordered strictly by $j$ for each fixed $i$. There are no triple points of the supporting planes in this entire slab.

Give triangle $i$ projected vertices $(-1,\pm d\,4^{-i}),(2,0)$. For $i>j$ the intersection is a chord in the narrower triangle $i$ and an interior slit in $j$. Hence $h=I=\binom{s}{2}$. Cutting the $i-1$ chords in triangle $i$, each chord uses only its left adjacent piece to attach to a wider triangle on the upper surface, only its right adjacent piece on the lower. Orient graph edges from narrower to wider. Outdegree is at most one and labels decrease. On an undirected cycle the largest label would have two outgoing edges. Both graphs are forests, so $c=s$ and $\beta_1=\binom{s}{2}$ even with a complete intersection graph. Small generic perturbations preserve these strict relations and the absence of supporting triple points in the bounded portion of the slab in a fixed large frame.

Use one constant-complexity convex box containing the triangles inside the slab, activating all supporting planes inside the box and none outside. [241, Theorem 1](241_sealing_convex_polytope_edges_before_plane_cuttings.md#main) gives $O(r^2)$ simplices for all $r$ since $V=0$. For $s=8$, $b_i=3(-1)^{i-1}i/10$, [rational checks](../experiments/verify_direct_switches_and_fold_cuts.py) give minimum $|y|=5/1701$ over intersecting triples of supports. Eight other triples have no common point. The actual triangle domains are still needed to determine $c$.

**Limits.** [340](340_independent_cuts_on_the_two_endpoint_surfaces.md#main) subdivides each chosen fold at intersections with original cell edges. A bound on the number of chosen graph edges can miss these costs. [391](391_cutting_selected_folds_and_charging_each_component_separately.md#main) accounts for them and treats the remaining components separately.

A third triangle meeting both switching triangles in the same small projected neighbourhood need not meet their common line. Over a common domain containing $[-1,1]^2$, take $z=x$, $z=-x$, $z=t$ with $0<t<1/2$. The third meets the other two at $x=t,-t$. The first two switch at $x=0$ and their minimum is strictly below the third. There is no triple point, even for arbitrarily small $t$. These properties persist under small generic perturbations. This local example does not produce an inseparable region of arbitrarily high switch and cycle densities.
