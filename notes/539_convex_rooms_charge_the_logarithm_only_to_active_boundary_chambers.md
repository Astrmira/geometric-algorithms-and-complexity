# 539　凸室内只让活跃排列的边界腔室承担回路对数

2026-12-18 · [English proof](#english) · [凸板的停止估计](536_triples_on_selected_chambers_of_arbitrary_convex_plates.md#main) · [被动截面](537_cutting_an_active_roof_by_complete_plane_sections.md#plane) · [每个分支的第一次](538_the_first_cycle_of_each_surface_component_costs_no_logarithm.md#cut) · [原先的逐段界](468_edge_rooms_and_the_triples_that_split_used_folds.md#main)

<a id="main"></a>

## 1　先区分三种对象

沿用 190、463 的三维一般位置和全部原格。上、下端用同一批有限、两两不交的开凸多面体 $C$，称为室，不必铺满空间。裁剪一般，室的边界避开真交段端点、三重交、原顶点及普通横穿。在每室内，把有原边遇该室的三角形全部选为活跃，还允许多选任何有面积截片的三角形。

* **活跃板**是在该室内所选真三角形的截片闭包。其余三角形在室内为空或给出完整平面截面，称为被动截面。确实，平面与开室的交连通，且不遇其三角形的相对边界。
* **活跃腔室**是只用本室活跃板的并，从整个三维空间取补得到的开连通分支。无界或闭包遇活跃板相对边界的称为边界腔室。此处包括新裁出的边。
* **屋面分支**是在板上按 337 取得的一端曲面分支。先对活跃板取屋面，再沿被动截面切开。这些都是二维对象。

取一批保留的普通横穿，每次都在一只室中，且两张定义板在这里活跃。用 $E$ 计遗漏总数，$Z$ 计两端均保留却分属不同室的红小段总数。用
$$
        N=1+n^2+m,\quad L=\log_2(4+X/N),\quad W=1+\log^*(2+L).
$$
对每只室 $C$ 记活跃板数 $s_C$、室内活跃板相交对数 $I_C$。令
$$
 \begin{aligned}
       K&=\sum_C (s_C+I_C),\qquad D_0=\sum_C\sum_{T\ {\rm 活跃}}|\partial(T\cap\overline C)|,\\
       v_*&=\sum_C\#\{\text{本室三个活跃标签的三重交，落在活跃边界腔室的闭包中}\},\\
       t&=\sum_C\#\{\text{本室恰有两个活跃标签的三重交}\}.
 \end{aligned}
$$
$D_0$ 只数裁剪后各板的原始多边形边数。所有三重交在某一室内至多归一次，$v_*+t\le m$。由 536 及 Hölder 不等式，
$$
                         v_*=O(m^{1-\eta} K^\eta).                \tag{1}
$$

**定理 1。** 置 $a=D_0+K+v_*+t$。三维自由零冲突分割满足
$$
 \boxed{\tau_0=O\left(N+E+Z+(a+\sqrt{am})W+(K+v_*)L\right).}     \tag{2}
$$
特别在 $D_0+K=O(N)$ 时，有
$$
 \boxed{\tau_0=O\left(NW+E+Z+(K+m^{1-\eta}K^\eta)L\right).}        \tag{3}
$$
无论一对活跃板被多少张被动板分隔，$t$ 只出现在边界估计里。此前按每条实际拼合收费时，这些分隔可以直接乘上 $L$。代价是这里用活跃相交对总数，且 (1) 只有某个绝对正幂。两种界可以取小。

<a id="which"></a>

## 2　有保留横穿的分支来自哪一只腔室

先在 $C$ 中取活跃屋面，固定上端。其每个连通分支内部紧邻下方的开隙属于同一只活跃腔室。事实上，开面上沿路可在其下方局部跟随，跨拼合棱时沿两板下方的共同侧走。分支内部连通，可避开有限个内顶点。取闭包可知整个分支在这只腔室的闭包上。下端反向同理。

设该分支上有保留横穿。若对应的活跃腔室 $U$ 不是边界腔室，它有界而且闭包不接触任何活跃板的相对边界。按 536 所用的凸腔室性质，$\overline U$ 是各面由活跃板实际覆盖的凸多胞体。其每个顶点均在活跃板相对内部，因而在 $C$ 内。由凸性 $\overline U\subset C$。

在保留横穿处取 190 的相应墙角。紧邻屋面下方的墙内点可在无真实三角形的开隙内沿该切片到达生成原边 $e$ 的任意小邻域，并且趋于 $e$ 上的点。这是 [462 第 2 节](462_localizing_direct_and_lateral_switches_at_true_edges.md#slit) 所用的可达性，在原排列中撤掉较早的墙即可，尚未为平面计数而开缝。直接及侧向换面都适用。这条路当然也避开活跃板，且从 $U$ 内出发。故 $\overline U$ 遇到 $e$。由 $\overline U\subset C$，这条边属于活跃标签，接触点在其活跃板相对边界，矛盾。

因此，任何需要的原活跃分支都对应边界腔室。其所有内顶点以及落在该分支边界的三个活跃标签交点都由 $v_*$ 控制。每个三重交只在常数个局部扇区出现。这里没有要求原边 $e$ 本身在发生横穿的室中。

<a id="rank"></a>

## 3　切开后取完整分支

对上述原活跃分支按 537 沿所有被动截痕切开。两端都做，各只保留含有至少一个保留横穿的完整分支，合记为 $Q$。所有未接合的岸均分开。开面和拼合岸只用真实屋面中原有的邻域。被动截面虽没有贴回，其截痕在真实板内均为实交段，故这种取法是 463 允许的子曲面。由 537 式 (2)，
$$
                 \sum_{U\in\pi_0(Q)}(\beta_1(U)-1)_+
                                      =O(K+v_*).                 \tag{4}
$$
即使切开后产生很多圆环，式 (4) 也不多付。

在同一室内连接两个保留横穿的一条红小段，开部只在一张共同的真三角形上，避开全部真交段。因室凸，它也不遇室边界，且共同真三角形必为活跃板。故整段在 $Q^\circ$ 中。由 190 的特殊角预算，463 的 $J,V$ 合计 $O(N+E+Z)$。

<a id="size"></a>

## 4　对真实板上的边数另行估计

数 $Q$ 实际用到的活跃拼合小段。每条小段内部没有三重交，端点为该室的一对活跃板交段端点、三个活跃标签在所选分支闭包上的三重交，或两个活跃标签与一个被动标签的三重交。每个这样的点只给常数次。因此拼合小段数为 $O(I_{\rm all}+v_*+t)$，其中 $I_{\rm all}=\sum_C I_C$。每个所留分支都含一次保留横穿，故至少有一条拼合小段。拆开所有拼合，所用的平面开面数至多为小段数的两倍。孤立顶点不连接不同扇区。

在每只活跃板上，以全部别的真三角形所给的实交段作图。它们在板的开内部的原端点总数只需 $O(I_{\rm all})$，因为被动截面没有这样的端点。内部横穿总数至多 $3m$，按端计常数次。用 [466 定理 1](466_selected_faces_in_a_window_by_actual_crossings.md#main) 并对根号项用柯西不等式，所用平面开面的总周界直段数为 $O(a+\sqrt{am})$。在各面上按直边三角化，拼合两岸按相同事件同步，故 463 的 $H,P$ 也满足这个估计。没有按所有未选平面片的交段分点收费。

将 (4) 与这些计数代入 [538 式 (2)](538_the_first_cycle_of_each_surface_component_costs_no_logarithm.md#cut)，得 (2)。用 $v_*+t\le m$ 及 (1) 即得 (3)。$\square$

<a id="test"></a>

## 5　对测试平面的具体含义

取 $D$ 张一般位置测试平面分出的开室，只激活碰到原边的标签，保留 462 的全部就近普通横穿。由 [468 第 2 节](468_edge_rooms_and_the_triples_that_split_used_folds.md#zone) 及 462，
$$
  D_0=O(n(D+1)),\quad Z=O(n^2),\quad
  E=O(n^2\mathcal A(\min\{D,n\})).
$$
若 $D=O(n)$ 且 $K=O(N/L^{1/\eta})$，则 (3) 只需
$$
                 O\big(NW+n^2\mathcal A(\min\{D,n\})\big).
$$
若另有 $(D_0+t)W^2=O(N)$，则 (2) 给 $O(N+E+Z)$。后者用到 $W\sqrt{am}\le(m+aW^2)/2$ 和 $W^2=O(L)$。在 $m=O(n^2)$ 时，若每室至多有 $O(n/D^2)$ 个活跃标签，且 $L^{1/\eta}\le D\le n/L^{1/\eta}$，则 $K$ 条件由 $\sum s_C=O(n(D+1))$ 得到。

这是凸室判据。尚未证明每份输入都有这样的测试平面。535 所用一般多项式的开室可以非凸，被动板在其中也未必给出整张支撑的所有连通截片。不能把那里的名单估计直接代入 (2)。

<a id="english"></a>

## English proof

**The cycle logarithm in convex rooms.** Use 190 and 463 in general position with full projected cells. Take a finite collection of pairwise disjoint open convex polyhedra $C$, called rooms, with generic boundaries missing original vertices, intersection endpoints, triples and ordinary crossings. In each room activate all triangles having an edge there, optionally adding any other triangles with a patch of positive area. Active plates are the closures of these clips. Every other triangle in the room is absent or gives a full plane section by convexity and absence of its relative boundary.

An active chamber is a component in *all of space* of the complement of the union of the active plates of this room. Call it a boundary chamber if unbounded or if its closure meets a relative boundary of an active plate, including the new clip edges. Use the same rooms at both ends. Retain any ordinary crossings inside rooms with both defining plates active. Count $E$ omitted crossings and $Z$ elementary red edges whose two endpoints are retained in different rooms. Set
$$
 N=1+n^2+m,\quad L=\log_2(4+X/N),\quad W=1+\log^*(2+L).
$$
Let $s_C,I_C$ count active plates and their intersecting pairs in the room. Write $K=\sum_C(s_C+I_C)$ and $D_0$ for the sum of the polygon side counts of all active plates before subdivision. Count $v_*$ triples of three active labels incident to active boundary chambers, and $t$ triples with exactly two active labels, summed over rooms. We have $v_*+t\le m$. By [536](536_triples_on_selected_chambers_of_arbitrary_convex_plates.md#english) and Hölder,
$$
                        v_*=O(m^{1-\eta} K^\eta).                  \tag{1}
$$
With $a=D_0+K+v_*+t$,
$$
       \tau_0=O\left(N+E+Z+(a+\sqrt{am})W+(K+v_*)L\right).         \tag{2}
$$
In particular when $D_0+K=O(N)$,
$$
           \tau_0=O\left(NW+E+Z+(K+m^{1-\eta}K^\eta)L\right).       \tag{3}
$$
Triples separating active folds by passive sections enter only the boundary estimate. The price is the use of all active intersecting pairs and the power in (1).

**Chamber selection.** First form an intrinsic roof of the active plates alone. At the upper end the gap immediately below a component is in the same active chamber throughout. Follow the gap locally on open faces and use the common lower side across each joined crease. Paths in the component interior can avoid the finitely many vertices. Thus the whole component is in that chamber closure. Reverse heights at the lower end.

Suppose there is a retained crossing on the component. If the active chamber $U$ is not a boundary chamber, its closure is a bounded convex polytope with facets actually covered by the active plates, as used in 536. Every vertex is interior to the supporting plates and hence in $C$. Thus $\overline U\subset C$. At the retained crossing, use the wall sector of 190 on the appropriate side of the roof. The wall gap in its slice reaches the generating original edge $e$ in closure by a path avoiding the real triangles. This is the reachability used in [462, §2](462_localizing_direct_and_lateral_switches_at_true_edges.md#slit), dropping older walls and before opening slits for the planar count. It applies also to lateral switches. The path starts in $U$ and avoids every active plate. Hence $\overline U$ meets $e$. Since $\overline U\subset C$, the edge belongs to an active triangle and the contact lies on its relative boundary, a contradiction. This argument does not require the generating edge to enter the crossing room in general.

Consequently all needed active components are incident to boundary chambers. Their interior vertices and the active triples on their closures cost $O(v_*)$, including all local sectors.

**Cutting.** On these components cut along every passive section, at both ends. Keep the whole resulting components containing a retained crossing, calling the union $Q$. The open faces and the joined banks have their original neighbourhoods on the actual roof. The passive cuts follow true intersection segments without attaching the new plates. Thus $Q$ is permitted by 463. By [537](537_cutting_an_active_roof_by_complete_plane_sections.md#english),
$$
           \sum_{U\in\pi_0(Q)}(\beta_1(U)-1)_+=O(K+v_*).          \tag{4}
$$
An elementary red edge between two retained crossings in one room stays there by convexity. Its interior belongs to a common active plate and misses every true cut. The whole edge is interior to $Q$. The special-angle budget gives $J+V=O(N+E+Z)$ in 463.

**Size.** The joined intervals used by $Q$ between consecutive events end at active pair endpoints, active triples on the chosen closures, or triples with two active labels. There are $O(\sum_C I_C+v_*+t)$ such intervals by bounded local multiplicity. Each retained component contains a joined interval, and after opening all intervals there are at most twice as many planar open faces as intervals. Distinct sectors do not join through isolated vertices.

On each active plate draw the true intersections with all other triangles. Original endpoints in the open plate total $O(\sum_C I_C)$, since passive sections have none. Interior crossings total at most $3m$ per end. Apply [466](466_selected_faces_in_a_window_by_actual_crossings.md#english) and Cauchy–Schwarz to bound the selected perimeters by $O(a+\sqrt{am})$. Triangulate along straight sides, matching the same events on paired intervals. This also bounds $H,P$ in 463. Apply [538, (2)](538_the_first_cycle_of_each_surface_component_costs_no_logarithm.md#english) with (4) to obtain (2), then use (1) for (3). $\square$

**Plane tests.** For the rooms of $D$ generic test planes activate only labels with an edge in the room. Retain the nearby crossings of 462. By [468](468_edge_rooms_and_the_triples_that_split_used_folds.md#english), $D_0=O(n(D+1))$, $Z=O(n^2)$ and $E=O(n^2\mathcal A(\min\{D,n\}))$. When $D=O(n)$ and $K=O(N/L^{1/\eta})$, (3) gives $O(NW+n^2\mathcal A(\min\{D,n\}))$. If also $(D_0+t)W^2=O(N)$ then (2) gives $O(N+E+Z)$ by $W\sqrt{am}\le(m+aW^2)/2$ and $W^2=O(L)$. For $m=O(n^2)$ the bound on $K$ follows, for example, from $O(n/D^2)$ active labels per room and $L^{1/\eta}\le D\le n/L^{1/\eta}$ since $\sum s_C=O(n(D+1))$.

This is a convex-room criterion. The existence of suitable plane tests on arbitrary input remains open. The possibly nonconvex rooms of 535 do not automatically give complete passive sections there, so its list bound does not directly apply.
