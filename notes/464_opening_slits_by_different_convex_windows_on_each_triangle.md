# 464　每张三角形可以另选凸窗口，留下的裂缝才计入回路

2026-12-18 · [English proof](#english) · [整面上的裂缝](390_slits_and_the_graph_of_true_folds_without_triple_points.md#main) · [极端接触点](463_extreme_contacts_for_many_permanent_cuts_on_actual_roofs.md#main)

<a id="main"></a>

## 1　选择普通横穿和窗口

三维一般位置，$m=0$。固定 [190](190_extrema_and_the_projected_size_of_sliced_cells.md#result) 的方向及原边次序，取两张完整端点曲面。令 $N=1+n^2$，$X$ 为普通横穿数，
$$
           L=\log_2(4+X/N),\qquad W=1+\log^*(2+L).
$$
以下计数先分上端、下端，再相加。每个普通横穿位于真实折棱上，涉及墙的原边 $e$ 和两张真三角形。任选其中一部分保留，遗漏数记为 $E$。对每张三角形 $T$，在其平面内选一批内点不交、包含于 $T$ 的闭凸多边形。每个保留横穿须在涉及的两张三角形上各自落在一个窗口的开内部。不要求覆盖其他位置。可让窗口边沿 $T$ 的原边走，其余边避开交段端点及普通横穿，不沿交段走。邻接窗口之间也先切开。

对固定 $e,T$，将涉及它们的保留横穿沿直线 $P_e\cap T$ 排序，只读在 $T$ 上的窗口名。允许两次出现之间经过未保留横穿。各表中相邻异名次数之和记为 $Z$。每个窗口占一个区间，所以也可按各表中用到的窗口数减一计，空表给零。

<a id="pieces"></a>

## 2　只保留用到的折棱和片

对每个有保留横穿的真实交段，在两张三角形上同时看所选窗口。对每一对窗口，只在两开窗口与交段的公共开区间含保留横穿时，留下该区间的拼合。它在每张端点曲面上仍只用 [337](337_the_intrinsic_surface_of_actual_triangle_intersections.md#glue) 所定的两岸。区间总数记为 $g$。

在每个窗口内沿所有真实交段切开，包含没有留下拼合的交段。取实际参加上述拼合的平面片，最多 $2g$ 片。以这些片作顶点，所留区间作边，得到多重图 $G$。定义

* $h$ 为所取片中两端都在窗口内部的裂缝数，$s$ 为其中一切内部裂缝尖端数，包括只从边界切入的尖端；
* $d$ 为用到的窗口的边数之和，每个窗口只计一次，$b(G)=|E(G)|-|V(G)|+c(G)$，空图取零。

**定理 1。** 以上任何选择都给出
$$
       \boxed{\tau_0=O\big(N+E+Z+(d+g+s)W+(h+b(G))L\big).}          \tag{1}
$$
特别是原来整张三角形内的裂缝，若被窗口边界横截，所得部分至多给 $s$ 贡献尖端。原来有 $h_0$ 道裂缝时，这里的 $h$ 可以远小于 $h_0$。不同窗口的选择只约束所需分割的上界，不强制输出四面体的面沿这些窗口铺满。

<a id="shape"></a>

## 3　窗口内可能有许多没有用到的弦

固定一只 $k$ 边窗口。先沿两端在窗口边界上的交段切开。所有这些弦互不相遇，得到凸多边形。各小多边形边数减四的和是 $k-4$，因为每刀增加一片并给边数总和增加四。若端点恰逢旧角，改用不等号即可。每个三角形小片至少用到一只原角，因为已有弦互不相遇，三条边中至多一条是弦。这样的片至多 $k$ 个。故选任意 $t$ 片，总边数至多 $4t+2k$。余下从边界切入的交段及两端内部的裂缝均不增加分支数，每条的必要边角增量为常数。

因此在所有选中平面片上，计入所留区间在岸上的额外分点，真正周界和相容剖分规模均为 $O(d+g+s)$。即使有很多从未被选中、横穿窗口的全弦，仍有这个估计。按区间拼合，端点按所靠近的扇区分开，得 [463](463_extreme_contacts_for_many_permanent_cuts_on_actual_roofs.md#main) 的子曲面 $Q$。如 [390](390_slits_and_the_graph_of_true_folds_without_triple_points.md#main)，
$$
                              \beta_1(Q)=h+b(G).                   \tag{2}
$$
确实，每片在拼合前是圆盘加上两端内部裂缝造成的孔。只沿互不相交的区间内部拼合，每次给欧拉示性数减一。相邻区间若在同一投影端点结束，可以只看曲面内部，把每条接缝的开部加厚成一个带，片的内部和这些带给出同一个图的粘合。没有绕端点一周的额外识别，因为没有三重交且窗口之间切开。带边界曲面和其内部同伦等价。每个分支都有边界，也可由投影线性函数的极大值看出。

<a id="red"></a>

## 4　红边上的换窗只计相邻异名

所有保留横穿都在 $Q^\circ$ 中。故 463 的 $V=O(N+E)$。红小段若有任一端为特殊点或遗漏横穿，其数亦为 $O(N+E)$。考虑两端都是保留横穿的小段。在其开部屋面属于同一真面 $T$，投影直线来自同一条墙 $P_e$。两个横穿在这个 $e,T$ 表上相邻，因为开段内没有另一个折棱横穿。对上端，在 $T$ 的普通内点下方只有一个紧邻间隙，故别处重复投影不产生另一张副本。下端同理。

若两端同窗，整条小段在开窗口内，开部没有真实交段通过，因而属于同一选中片。两端也都在拼合开部。这条闭段不遇 $S\setminus Q^\circ$。异窗时由 $Z$ 付一次，按墙两岸记也至多常数次。因此 463 中 $J=O(N+E+Z)$。代入该篇定理 1 和 (2) 得 (1)。$\square$

**一个无须计 $Z$ 的选择。** 若对每个 $e,T$，保留横穿所在的窗口各含完整截段 $P_e\cap T$ 的至少一个端点，且端点只属于一个这样的窗口，则每张表至多两个窗口，$Z=O(N)$。这正是在 [462](462_localizing_direct_and_lateral_switches_at_true_edges.md#main) 中开室测试可提供的条件。

<a id="english"></a>

## English proof

Take the actual ordered walls in general position with $m=0$, $N=1+n^2$, $L=\log_2(4+X/N)$ and $W=1+\log^*(2+L)$, where $X$ counts ordinary crossings. Work on both endpoint surfaces separately and sum. Select any ordinary crossings, omitting $E$ of them. On each triangle $T$ choose convex polygonal windows in $T$ with disjoint interiors. Each selected crossing must be interior to a window on each of its two sheets. Apart from original triangle edges use generic boundaries avoiding tips and ordinary crossings. Cut between adjacent windows. For each original edge $e$ and sheet $T$, read the selected crossings involving them along $P_e\cap T$. Let $Z$ count changes between consecutive window names on $T$ over these lists.

Keep a fold gluing precisely on the open intersection of the true segment with the interiors of a pair of windows containing a selected crossing there. Each such intersection is an interval. Count these intervals by $g$. Inside each window cut along all true segments, including those with no gluing. Keep the planar pieces incident to the retained gluings, at most $2g$. Use these pieces and intervals as the vertices and edges of a multigraph $G$. Count slits with both tips internal to the window on retained pieces by $h$ and all internal tips there by $s$, including tips of cuts entering from the boundary. Let $d$ be the sum of the numbers of sides of used windows, counted once each, and $b(G)=|E(G)|-|V(G)|+c(G)$. Then
$$
                 \tau_0=O(N+E+Z+(d+g+s)W+(h+b(G))L).
$$

In a $k$-gon cut first along all full chords. They are disjoint. The sum of the numbers of sides minus four per piece is at most $k-4$ since each split adds at most four sides. A triangular piece needs an original corner since at most one of its sides is a chord. There are at most $k$ such pieces. Any $t$ pieces therefore have at most $4t+2k$ sides in total. The remaining cuts do not disconnect pieces and add constant complexity per internal tip. Adding split points for the retained intervals gives total genuine boundary and triangulation size $O(d+g+s)$.

Glue the specified banks as in [337](337_the_intrinsic_surface_of_actual_triangle_intersections.md#glue), keeping sectors separate at cuts. The resulting surface $Q$ satisfies $\beta_1(Q)=h+b(G)$ by the same argument as [390](390_slits_and_the_graph_of_true_folds_without_triple_points.md#main). Each planar piece contributes its internal slits. The open gluings can be thickened to strips between the interiors of pieces. Even when adjacent intervals end over the same point there is no additional identification around a full link, since there is no triple point and windows remain cut apart. Passing to the interior preserves the homotopy type. Thus the added rank is the cycle rank of $G$.

Use [463](463_extreme_contacts_for_many_permanent_cuts_on_actual_roofs.md#main). Every selected crossing is interior to $Q$. The excluded overlay corners and the small red edges with at least one special or omitted endpoint cost $O(N+E)$. Any remaining small red edge joins two consecutive selected crossings on one list for $e,T$. Indeed the open edge follows one true sheet and the wall plane, without a fold in between. At an ordinary point on that sheet there is only one incident gap immediately below, or above for the other surface. Equal window names force the whole open edge to be inside the same retained planar piece by convexity and absence of a true crossing. Both endpoints are internal to retained gluings. A change of names costs at most constant multiplicity. This yields $J=O(N+E+Z)$ and proves the estimate.

If every used window on each list contains one endpoint of the full section and that endpoint determines a unique window, there are at most two names per list. Thus $Z=O(N)$, as provided by [462](462_localizing_direct_and_lateral_switches_at_true_edges.md#main).
