# 315　从圆盘的内部三角剖分到只用指定边界点的平方距离界

2026-12-17 · [English proof](#english) · [原来的有序树合并](311_weighted_chord_routing_in_a_cyclic_leaf_order.md#main) · [弦的平方负载](316_squared_edge_loads_for_ordered_chord_routes.md#main)

<a id="main"></a>

## 1　度量和结论

设 $G$ 是一个有限三角剖分圆盘的一维骨架，所有边长度为一，三角面数为 $F$。按循环次序在边界指定 $k\ge3$ 个不同顶点 $u_1,\ldots,u_k$，相邻指定点间边界弧长为 $b_1,\ldots,b_k$，下标循环。写 $d_G$ 为原图的最短路距离。

**定理 1。** 按这些点的次序画一只抽象凸 $k$ 边形。存在只用它的顶点的三角剖分 $\mathcal T$，含周界边在内有
$$
         \boxed{\displaystyle
         \sum_{ij\in E(\mathcal T)} d_G(u_i,u_j)^2
                         \le C\left(F+\sum_i b_i^2\right).}       \tag{1}
$$
常数绝对。特别地，指定全部边界顶点时只需 $O(F)$。各项距离在原图中单独度量，无须在原圆盘中同时画出互不交的最短路。证明会给出连通顶点集的收缩。邻近的两个集合各自可能很大，只须在它们的接触位置控制两个指定点的距离。

分开指定点和全部边界点是为了在一条边上可放任意多条弦的端点，剖分后仍把它们保留在同一条边上。$\sum b_i^2$ 不能普遍删去。取宽一格、长 $b$ 格的三角化矩形网格，只指定四个角，长边的平方已经是 $b^2$。

## 2　使新边界的最近指定点可预先选择

在每段长 $b$ 的旧边界弧外面粘上整数三角网格
$$
        x,y\ge0,\qquad x+y\le b ,
$$
边步为 $(1,0),(0,1),(1,-1)$ 及其反向，$y=0$ 为该段弧。此处只作拓扑粘合，允许旧弧弯折。新图记 $G'$，仍为三角剖分圆盘，面数 $F'=F+\sum b_i^2$。映射 $(x,y)\mapsto(x,0)$ 在每个网格上只把边投为边或点，故所有旧顶点间距离不变。

设 $h$ 为 $G'$ 中到最近指定点的距离。新外边界上，每条从旧端点通往网格尖点的斜边或直边均满足 $h=y$，因为要走出网格至少用 $y$ 步，沿该边走到旧端点恰用 $y$ 步。因此将边界两支分别分给各自的指定点，尖点任选一支。这是此后必须保留的边界归属。沿新周界，各指定点的名字连续出现且只出现一组。

<a id="layers"></a>

## 3　选择整数层

把 $h$ 在各三角形内作仿射插值。相邻顶点值之差至多一。对每个正整数 $t$，看等高线 $h=t-1/2$，记它经过的三角形数为 $l_t$。它由互不交的简单闭曲线和端点在外周的简单弧组成。各面至多贡献给一层，故
$$
                            \sum_t l_t\le F'.                 \tag{2}
$$
过等高线的每个三角形在高侧有一或两个高度恰为 $t$ 的顶点。沿同一条等高线分支跟踪它们，得到高侧的一条顶点游走，覆盖该分支旁全部高度 $t$ 的顶点，长度至多为所经面数的常数倍。相邻两面共用的横穿边有同一个高端，面内两个高端相邻。每个高度为 $t$ 的顶点都有高度 $t-1$ 的邻点，在至少一条这样的游走上。

每个闭等高线分支包围的圆盘全是高侧。否则圆盘内有低侧点，先在其面内走到低顶点，再沿最短路严格下降到边界指定点，必穿过此闭曲线，矛盾。因此闭分支内部没有其他等高线分支。沿该分支的一圈高顶点彼此连通。它围出的高顶点集连通，且只通过紧邻该分支的高顶点接触外部。可沿最短路下降至 $t$ 再看下一步得到这一事实。

令 $r_j=2^j$，$j=0,1,\ldots$。在 $[r_j,2r_j-1]$ 的整数中取使 $l_t$ 最小的一层 $t_j$。取到第一层超过最大高度为止，空层不必操作。于是
$$
          \sum_j r_j l_{t_j}\le F',
 \qquad   \sum_j r_j^2 \#\{i:b_i\ge t_j\}
                        \le C\sum_i b_i^2 .                    \tag{3}
$$
第二式是逐段弧求几何级数。第 $j$ 层的开弧数至多为 $\#\{i:b_i\ge t_j\}$，因为每段新增外周至多贡献两个端点。

## 4　分区及连接到较低层

先让各指定点自成一区。从 $j=0$ 向上处理。第 $j$ 次处理 $t_j\le h<t_{j+1}$ 的顶点，但已封闭的部分不再处理。

**封闭短圈。** 在尚待处理的部分，凡 $t_j-1/2$ 的闭分支经过的面数少于 $r_j$，把其内全部高顶点一次封成一区，包括比 $t_{j+1}$ 还高的顶点。它与外界的邻接只到高度 $t_j-1$。任选一处这样的邻接，把整个区分给该低端已有的指定点。所有接触处的高端沿 §3 的游走彼此距离 $O(r_j)$。这里不用估计短圈有多少，也不对其内部顶点到指定点的距离作断言。

**普通区。** 在余下的每条等高线分支上，沿高侧游走每 $r_j$ 步取一枚高顶点，开弧即使很短也取一枚。补入开弧端点旁的高端也可以。另把新外周上本层范围内属于同一支、同一指定点的连续段各作一个起始集。这些段都从高度 $t_j$ 开始，长度 $O(r_j)$。同处的单点种子只留一次，若在外周段上则只用该段。起始集互不交。所有外周顶点均按 §2 的归属，尖点只分一次。

在本层顶点诱导的图中从起始集同时按距离扩张，平局按固定顺序处理，形成连通区。确实，可用多源广度优先搜索沿父边分配。每个未封闭顶点都能在本层内下降到高度 $t_j$，再沿高侧游走至种子。下降途中不会经过已封闭的短圈，因为那样在不低于封圈高度的情况下无法从圈外进入。因此区内顶点到本区起始集的距离为 $O(r_j)$。每个起始集有一顶点可直接下降到上一层，外周起始集固定沿对应外周下降。把每区分给这样一枚低端的指定点。新旧同名顶点保持连通。

普通区数 $c_j$ 满足
$$
      c_j=O\left(l_{t_j}/r_j+\#\{i:b_i\ge t_j\}\right).        \tag{4}
$$
长圈按长度支付，开弧另付一次，外周段按原弧支付。普通区内任意顶点和所分指定点的距离是 $O(r_j)$。把各次走到低端的距离沿下降链相加，每一层的常数相同，尺度为几何级数。普通区的下降不会进入旧短圈，旧短圈只邻接其下方一层。

<a id="contract"></a>

## 5　只数不同的相邻名字

将同一指定点的连通顶点集收缩，去掉环和重边，记简单图为 $H$。按两端所分的指定点计，考虑 $G'$ 中任一异名边。

- 两端都在普通区时，以最高层下标 $j$ 计费，另一端只可能在本层或紧邻的前一层。两指定点相距 $O(r_j)$。指定点本身视作第 $-1$ 层，$c_{-1}=k$。
- 若有一端在第 $j$ 次封闭的短圈内，则另一端在前一层。两指定点都是前一层出现的名字。用短圈高侧游走，从当前接触处走到分配时所用的接触处，再加两头各一条下降边和前层距离，仍是 $O(r_j)$。两个不同的封闭区不相邻。

$H$ 平面简单，以上两类在同一 $j$ 上的**不同**边数合计至多 $3(c_j+c_{j-1})$。这是因为端点名字均来自这两层的普通区，直接取 $H$ 的相应诱导子图即可。即使多处分界产生同一条边，最后只计一次。用 (3)–(4) 得
$$
  \sum_{ij\in E(H)}d_G(u_i,u_j)^2
       \le C\sum_j r_j^2(c_j+c_{j-1})
       =O\left(k+F'+\sum_i b_i^2\right).
$$
若指定点间有直接边，按 $O(k)$ 另计即可。

把 $H$ 按边界次序画在凸 $k$ 边形上，不会有交替的两条边。否则两个互不相交的连通集各自在原圆盘中连接一对交替的边界点。周界边都在 $H$ 中。将原三角剖分的顶点送到所分名字的凸多边形顶点，逐面仿射延拓。边界恰沿凸多边形走一圈，允许停留。因此像覆盖整个凸多边形，否则关于遗漏内点的绕数在圆盘内可缩为零。每个非退化像三角形三边都在 $H$ 中。没有内部顶点且边不交叉，因而这些三角形已给出三角剖分。这里用到的是边界归属的连续次序，仅有平面图的边数上界并不能保证覆盖。证毕。$\square$

[有限核验](../experiments/verify_disk_and_window_partitions.py)在 115 个带外侧网格的圆盘（51,570 个面）上，从高侧图的分离点集出发作同半径量级的分区，用高侧接触集连通且短的条件封圈 16 次。逐例检查边界归属、同名连通、收缩后的边、距离与区间动态规划给出的最小值。此检验覆盖的是种子选取的一种变体。

<a id="english"></a>

## A quadratic distance bound for boundary-only triangulations of disks

Let $G$ be the unweighted graph of a triangulated disk with $F$ triangular faces. Mark $k\ge3$ different boundary vertices $u_i$ in cyclic order, with intervening boundary lengths $b_i$. A convex $k$-gon in this order has a triangulation using just its vertices with
$$
           \sum_{ij\in E(\mathcal T)} d_G(u_i,u_j)^2
                         =O\left(F+\sum_i b_i^2\right).
$$
The sum includes boundary edges. Distances are measured separately in the original graph. A one-square-wide strip with just its four corners marked shows the need for the gap term.

**Boundary preparation.** Along each old arc of length $b$ attach by its base the triangular lattice patch $x,y\ge0$, $x+y\le b$ with integer coordinates and steps $(1,0),(0,1),(1,-1)$ and their negatives. The new disk has $F'=F+\sum b_i^2$ faces. Projection to $(x,0)$ retracts each patch onto its base without increasing lengths, preserving all old distances. Let $h$ denote distance to the nearest mark. On either outer leg $h=y$, since leaving the patch takes at least $y$ steps and the adjacent mark is that close along the leg. Prescribe each leg to its adjacent mark, assigning the tip to just one. This is a monotone boundary assignment that traces the cyclic order once.

**Fronts.** Extend $h$ linearly over triangles. For $t\ge1$ the level $t-1/2$ consists of simple loops and arcs ending on the outer boundary. Let $l_t$ be the number of triangles traversed. Every triangle contributes at most once, so $\sum l_t\le F'$. On the high side of each component the incident vertices of height $t$ give a walk of length at most a constant times its traversed face count. Consecutive triangles share a high end of a crossing edge, and two high ends of one triangle are adjacent. All vertices at height $t$ occur by taking a descending edge.

A closed component encloses only the high side. A low point inside would connect first to a low vertex and then by descent to the outer boundary without crossing the loop. Thus no other level component is enclosed. The enclosed high vertices are connected by descent and the high-side walk. Their only contacts with the exterior are across that loop to vertices of height $t-1$.

For $r_j=2^j$, $j\ge0$, minimize $l_t$ on the integers in $[r_j,2r_j-1]$ at $t_j$, stopping with a level above the maximum. Then
$$
     \sum_j r_j l_{t_j}\le F',\qquad
     \sum_j r_j^2\#\{i:b_i\ge t_j\}=O(\sum_i b_i^2).
$$
Each old gap with $b_i\ge t_j$ contributes two outer ends at most.

**Connected assignment.** Initially the marks form $k$ singleton regions at level $-1$. At step $j$ work from $t_j$ up to but excluding $t_{j+1}$ and ignore everything previously sealed. For each closed front traversing fewer than $r_j$ faces, seal its entire inside at once, even vertices at higher levels. Assign this region to the mark already assigned to one of its exterior neighbors. Its inner contact vertices are within $O(r_j)$ of one another along the high-side walk. No distance estimate deep inside is needed.

On every remaining high-side walk, take a seed every $r_j$ steps and at least one per open arc. Also make each outer leg portion in the current band a seed set, following the prescribed boundary assignment. Each nonempty portion starts at $t_j$, has length $O(r_j)$ and descends along that leg. Count a tip once and omit redundant singleton seeds. In the remaining induced band graph grow connected regions by simultaneous breadth-first search from these sets. Every vertex can descend to $t_j$ in the band and follow a high-side walk to a seed at cost $O(r_j)$. An earlier sealed loop cannot be entered along this path because its only exterior contacts are below its sealing height. Each seed set has a descending edge to the preceding level. Assign its region to the mark at that lower end, using the prescribed descent for boundary sets.

The number of ordinary regions at step $j$ is
$$
             c_j=O(l_{t_j}/r_j+\#\{i:b_i\ge t_j\}).
$$
Charge long loops by length, and the extra seeds on arcs and legs to the boundary. All ordinary vertices are within $O(r_j)$ of their assigned marks by geometric summation along the descent. The assignments to each mark stay connected.

**Counting distinct edges.** Contract these connected sets and suppress loops and parallel edges to obtain a simple planar graph $H$. An edge between ordinary regions at highest index $j$ uses mark names present in ordinary regions at $j$ or $j-1$, and these marks have distance $O(r_j)$. The same bounds hold at a short loop sealed in step $j$. Both names are present at $j-1$, and the high-side walk joins the current contact to the contact used for assignment at cost $O(r_j)$. Distinct sealed regions cannot be adjacent. The induced simple planar graph on names from these two ordinary levels has at most $3(c_j+c_{j-1})$ edges, with $c_{-1}=k$. There is no factor for the number of short loops. The sum of squared distances is thus bounded by
$$
                 O\left(k+\sum_j r_j^2(c_j+c_{j-1})\right)
                        =O(k+F'+\sum b_i^2).
$$

In convex position $H$ has no crossing diagonals, since two disjoint connected sets cannot join alternating boundary pairs in a disk. Map each vertex to the polygon vertex of its assigned mark and extend affinely on each triangle. The boundary goes once around the polygon, so the image covers it by winding number. All nondegenerate image triangles use edges of $H$. Noncrossing and the absence of interior vertices give the required triangulation. $\square$
