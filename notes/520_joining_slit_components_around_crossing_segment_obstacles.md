# 520　在互相穿越的障碍段之间连通裂缝，费用与交点数无关

2026-12-18 · [English proof](#english) · [平面片上的孔](390_slits_and_the_graph_of_true_folds_without_triple_points.md#main) · [用于两种分割次数](521_two_polynomial_partitions_and_permanent_cuts_through_slits.md#main)

<a id="main"></a>

## 1　从自由路径变成不横穿原图的直段

设 $T$ 为闭三角形，$B$ 是含其边界的有限平面直线图，各交点已分开。$K$ 是 $k$ 条闭直段的并，允许这些段任意相交、经过 $B$，也允许部分重合。给定 $q$ 个不同的端点，位于 $B\cap\operatorname{int}T$ 且不在 $K$。按它们所在的 $\operatorname{int}T\setminus K$ 的路径分支分组。设 $b$ 为 $B$ 的连通分支数。

**定理 1。** 可以给 $B$ 加入总共 $O(b+k+q)$ 条直段，使同组端点在新图中连通。新加部分与 $K$ 不相交，开边不碰 $B$，在 $B$ 上的新增分点也只有 $O(b+k+q)$ 个。不要求输入端点以外的旧分支留在原来的分组中，允许借道它们。

<a id="forest"></a>

## 2　自由连接图的折点只需数障碍端部

先在每个有端点的开分支内选有限条折线路径连起指定点。这一步只用开连通域内的折线连通性，暂不计费。这些路径的并紧，离 $K$ 及 $\partial T$ 有正距离。将 $T$ 略缩，在每条障碍外套一个充分窄的闭矩形，严格包含原段，所有选定路径仍在缩小的三角形内并与矩形分离。可以微动矩形，使边界相交只有横穿，无三线共点。

看缩小三角形去掉矩形并后各开分支的闭包。它们的反角顶点合计 $O(k)$ 个。两个矩形边在内点横穿时，自由一侧只可能是两个外半平面的交，在该处成凸角。与外框的横穿同理。反角只能来自单个矩形的角。各闭包为可带孔的多边形域，不同分支闭包间没有点接触。

在每个有指定点的闭包里取一点为根，连到其余指定点的最短路可只在反角拐弯。确实，紧域内有最短路，可取等速的有界长度近优路列的一致收敛子列，用折线和的上确界得到长度下半连续。最短路没有回头环，在有局部凸邻域处只能走直线，故只有有限个可能拐点。

在根、指定点与反角之间可直达的线段图上取欧氏长度的最短路树，只留到指定点的路径。每条仍是域内最短路，且所有树边合计 $O(k+q)$。两条路不能在开边内部横穿。到交点的前缀同为最短，把一条前缀接上另一条后缀，会得到在局部凸邻域内拐弯的最短路。若同时经过反角，先在该点分开。具体可在建图时只连开部不含其他图点的可见对，任何被略过的直边都能按中间图点拆开，长度不变。这也排除了开部重合。得到无横穿的折线森林 $C$。

整个 $C$ 离原障碍和原三角形边界都有正距离。先把终点在 $B$ 的普通开边上的情形按需要分点。树边若在指定点附近与 $B$ 相切，可在树边内添一两个分点，再一般微动非指定顶点，保持树的平面嵌入并避开所有旧顶点和沿边重合。指定点若为旧顶点仍允许作为接头。保留的折点和树边总数仍为 $O(k+q)$。

<a id="trim"></a>

## 3　先允许遇到任意多条裂缝，再只取有用的部分

沿 $C$ 在每次遇到 $B$ 处分开，所需次数暂不设界。把 $B$ 的每个连通分支缩成一个终端，$C$ 的交点都并到对应终端。其余节点只来自 $C$ 的原树顶点，总数 $O(k+q)$。在缩并图里去掉环，逐连通分支只留一棵生成树，再剪去无需连接的枝条。由此全部需连通的旧分支仍连通。

选中的边数至多为终端数和其余节点数之和，即 $O(b+k+q)$。把这些边原样放回，每条开边不遇 $B$，在 $B$ 上只需给留下的边端分点。原先过多的交点已不必写入。得到定理。$\square$

尤其，若每个不通外框的旧分支或者有一个指定点，或者含另行标记的一类点，则新图中不通外框的分支数至多为**有指定点的开分支数加上另行标记的点数**。多个指定点的连通路径可借道已经画出的其他旧分支。

<a id="english"></a>

## English proof

### Connecting old components without paying for all intermediate intersections

Let $B$ be a finite plane straight-line graph in a closed triangle $T$ containing its boundary, with $b$ connected components. Let $K$ be the union of $k$ closed segments, allowed to cross one another and $B$. Take $q$ terminals on $B$ in the interior of $T$ outside $K$. Group them by path component of $\operatorname{int}T\setminus K$.

**Theorem.** One can add $O(b+k+q)$ straight edges disjoint from $K$, with open edges avoiding $B$, so that terminals of each group are connected in the enlarged graph. Only $O(b+k+q)$ subdivisions of $B$ are needed. Other old components may be used along the way.

**Proof.** Choose arbitrary polygonal connections in the free open sets between terminals of each group. Their compact union has positive clearance from $K$ and the outer boundary. Shrink the triangle slightly and surround each obstacle by a thin closed rectangle containing it in its interior, retaining the connections in the free interior. Perturb the rectangles generically with clearance.

The closures of the free components are polygonal domains with disjoint closures and possibly holes. Altogether they have only $O(k)$ reflex corners. At a transverse crossing of rectangle sides the free sector is locally the intersection of two halfplanes. The same holds at the frame. Only individual rectangle corners can be reflex.

Choose a root terminal per occupied domain. Shortest paths in the closed domain exist by compactness, using uniformly Lipschitz parametrizations of a minimizing sequence and lower semicontinuity of length as a supremum of polygonal sums. They have no loops and can turn only at reflex vertices, since elsewhere a local shortcut is available. Use the visibility graph of the terminals and reflex vertices, omitting an edge if its open part contains another graph vertex. Subdivision at such vertices preserves distances. Take a shortest-path tree and retain only paths to terminals. These trees have $O(k+q)$ edges in total. Two open tree edges cannot cross properly. The two prefixes to a crossing are shortest and have equal length, so splicing one to the other suffix produces a shortest path turning in a locally convex neighborhood. Open collinear overlaps were excluded by subdivision.

This forest $C$ has positive clearance from the original obstacles and frame. With a constant number of subdivisions per edge, perturb the nonterminal vertices to preserve the embedding and avoid old vertices and overlaps with old edges, except for required terminal contacts. Split old edges at terminals if necessary.

Temporarily split $C$ at every contact with $B$, without bounding this count. Contract each component of $B$, identifying every contact with the corresponding contracted vertex. There are at most $b$ such vertices, and all other vertices come from the $O(k+q)$ vertices of $C$. Keep a spanning forest in this graph, discarding loops. Lift its edges back to their original locations. Only the endpoints of retained edges and the original terminals need to subdivide $B$. Each retained open edge misses $B$ and all desired connections hold. $\square$

If every old component disjoint from the frame contains a terminal or a separately marked point, the number of enlarged components missing the frame is at most the number of occupied free components plus the number of separate marks.
