# 316　圆周叶序中最小的边负载平方和

2026-12-17 · [English proof](#english) · [圆盘的边界剖分](315_boundary_triangulations_with_quadratic_distance_cost.md#main) · [有序树上的一次费用](311_weighted_chord_routing_in_a_cyclic_leaf_order.md#main) · [两族负载](317_two_families_of_chords_and_mixed_loads.md#main)

<a id="main"></a>

## 1　固定叶序的紧阶

仍取 [311](311_weighted_chord_routing_in_a_cyclic_leaf_order.md#main) 的 $k\ge3$ 个圆周叶子、非负权 $w_{ij}$、各叶度 $d_i=\sum_jw_{ij}$ 和四端交替的无序弦对权积和 $X$。在任一保持圆周次序的平面三度树 $T$ 中，用 $f_e$ 表示路过树边 $e$ 的总权。叶边计入。

**定理 1。** 有绝对比较常数使
$$
 \boxed{\displaystyle
       \min_T\sum_{e\in T} f_e^2
                 \asymp \sum_i d_i^2 + X .}                    \tag{1}
$$
同样的紧阶适用于把每个三度内点处经过的总权平方后求和。可以给每条弦不同的权，也允许许多叶子没有任何需求。右边没有加项 $k$。

**下界。** 叶边直接给 $\sum_i d_i^2$。交替两弦的树路必须相遇。四端不同，公共点只能在内部，在三度点处两条路必有共用边。因此平方和的交叉项至少为 $2X$。内点处的负载为相邻三条边负载和的一半。每条树边有一个或两个内部端点，两种平方和彼此至多差常数倍。

**上界的几何构造。** 先设权均为非负整数。在严格凸的圆周上放 $k$ 个指定点，使其相邻的第 $i$ 段开弧对应叶 $i$。各弧内放 $d_i$ 个相异端点，在弧 $i,j$ 之间画 $w_{ij}$ 条单位弦，取一般位置。四条不同弧给出的交叉恰有 $X$ 个。使用共同弧的交叉至多 $\sum_i\binom{d_i}{2}$ 个，任意排列已够。

取所有指定点和端点的凸包，弦在交点处分开，余下各面三角化。若某条弦本身是周界边，也可直接使用。原始网格的三角形数为 $O(k+\sum d_i^2+X)$，指定弧长为 $b_i=d_i+1$。两指定点间若有 $s$ 条弦将它们分开，原图中任何连接两点的边路都与每一条这样的弦相遇。每次相遇可落在一个路顶点上，沿弦重合时也取路上的端点。每个顶点至多位于两条弦上，指定点不在任何弦上。因此
$$
                      s\le 2d_G(u_i,u_j).                     \tag{2}
$$
在两弧上各有一个端点的弦是否分开两个指定点，只由这两弧的循环位置决定。特别地，两个指定点之间的周界边测试的就是这段弧的总负载。

用 315 定理 1 得到指定点的三角剖分。取其对偶，每个周界边外再接对应的叶子。每条树边的负载恰是该剖分边在 (2) 中的 $s$。所以
$$
             \sum_e f_e^2=O(k+\sum_i d_i^2+X).
$$
为去掉 $k$ 并处理任意实权，将所有需求换成 $\lfloor t w_{ij}\rfloor$，除回 $t^2$，令 $t$ 趋于无穷。叶序固定时三度树的组合型有限，沿同一棵树的子列取极限。证毕。$\square$

<a id="metric"></a>

## 2　任意度量值的圆盘填充

(2) 其实只是 315 的一种用法。取任意度量空间 $(Z,d)$ 的一圈给定点 $x_1,\ldots,x_k$，允许不同下标给同一点。对任一抽象三角剖分圆盘，要求它的周界恰有这 $k$ 个依次给定的顶点，内部可加任意多个点，每个赋 $Z$ 中的任意值。令
$$
                      E=\sum_{ab\in E(G)} d(x_a,x_b)^2 .
$$
周界边计入。记 $E_{\rm all}$ 为允许这样任意填充的下确界，$E_{\partial}$ 为只准指定边界点的三角剖分所给的最小值。

**定理 2。** 对任意 $Z$ 一致有
$$
                         E_{\rm all}\le E_{\partial}
                                    \le C E_{\rm all}.           \tag{3}
$$
无需 $Z$ 中存在连接两点的路径。这里仅给圆盘的顶点赋值，未要求向面内连续延拓。

**证明。** 固定一份填充和正整数 $t$。每条边细分成 $a_{ij}=1+\lfloor t d(x_i,x_j)\rfloor$ 段。在每张面的细分周界内，设周长为 $p$，放 $p$ 圈各有 $p$ 边的平行内环，同序相连，四边形各沿一对角线切开，最后从内环连到一个中心点。这里只作组合三角剖分。共用边两侧取同一份细分。面数的总和为
$$
     O\left(\sum_{\rm faces}p^2\right)
                         =O\left(\sum_{\rm edges}a_{ij}^2\right).
$$
同一面细分周界两点间，若边路不经过中心点，沿环编号投到周界，边长不会增加。若经过中心点，已走至少 $2p$ 步，改走周界更短。因此旧顶点之间的最短路可只走原边的细分。按三角不等式，此距离至少为 $t$ 乘两旧顶点在 $Z$ 中的距离。

对新图只指定原来的 $k$ 个周界点。315 的各 $b_i$ 正是对应的边细分长度。应用 [315 定理 1](315_boundary_triangulations_with_quadratic_distance_cost.md#main)，得到
$$
                   t^2 E_{\partial}\le C\sum_{\rm edges}a_{ij}^2.
$$
先固定填充令 $t\to\infty$，再对填充取下确界即得 (3)。$\square$

**两个方向的差别。** (3) 压缩的是一份已经存在的离散度量填充。(1) 还给出了显式费用。只要把有序数据画成弦，端点负载和真横穿就同时给出下界和上界。对单一总路长可再用 Cauchy 得到 $O(\sqrt{k(\sum d_i^2+X)})$，也可与 311 直接给出的上界取小。

[整数核验](../experiments/verify_disk_and_window_partitions.py)对 34,040 份弦表作区间动态规划，含至多六叶的全部简单图及更大的带权例。对重建的剖分另由三角形计算三度点负载。有限输入不决定 (1) 的一致常数。

<a id="english"></a>

## Optimal squared loads in a plane tree with prescribed cyclic order

Let $k\ge3$ cyclically ordered leaves have pair demands $w_{ij}\ge0$, total incident weights $d_i$, and total weight product $X$ over unordered pairs on four alternating leaves. In a plane tree $T$ in the disk with this leaf order and internal degrees three, write $f_e$ for the weight of paths using edge $e$. Then
$$
                   \min_T\sum_e f_e^2
                             \asymp\sum_i d_i^2+X .
$$
The same holds for squared loads on internal nodes. Indeed the load at such a node is half the sum on the three incident edges. For the lower bound use the leaf edges. Also, alternating paths must meet, and at an internal degree-three node they share an edge. The cross terms therefore include at least $2X$.

For integer demands place $k$ marked vertices on a circle and use each intervening open arc for the ends at one leaf. Draw unit copies on distinct ends in general position. Crossings on four distinct arcs contribute exactly $X$ and the rest at most $\sum_i\binom{d_i}{2}$. Take the convex hull of the ends and marks, subdivide at crossings and triangulate the faces. The disk has $O(k+\sum d_i^2+X)$ triangles and marked gaps $d_i+1$. Any path between two marks must meet every chord separating them. Each meeting may be charged to a path vertex, and at most two chords pass through one vertex. The number of separating chords is at most twice the graph distance. Apply Note 315 to the marks and take the dual tree with one leaf per polygon side. Each load is precisely the separation count of the corresponding side or diagonal. Thus the sum of squares is $O(k+\sum d_i^2+X)$. Apply this to $\lfloor t w_{ij}\rfloor$ and divide by $t^2$. A subsequence uses one fixed tree, giving the result for real weights without the additive term.

### Metric disk fillings

For a cyclic list of $k$ values in any metric space $Z$, consider all finite triangulated disks with precisely these boundary vertices and arbitrary additional vertex values in $Z$ in the interior. Let $E$ be the sum of squared endpoint distances over all edges, including the boundary. Then the least cost of a triangulation using only the boundary vertices is at most an absolute constant times the infimum over the disks. The other inequality follows by inclusion. No continuous extension into $Z$ is needed.

Fix one disk and subdivide each edge into $a_{ij}=1+\lfloor t d(x_i,x_j)\rfloor$ unit steps. Inside each subdivided face of perimeter $p$, use $p$ nested cycles of length $p$, linking corresponding positions, splitting each quadrilateral by a diagonal, and coning the last cycle to a center. The total face count is $O(\sum a_{ij}^2)$ by Cauchy. A path within a face joining its boundary points without using the center projects by cycle position to a boundary walk no longer than itself. A path through the center takes at least $2p$ steps and can also be shortened to the perimeter. Thus distances between old vertices are at least $t$ times their metric distances by the triangle inequality. Mark the original boundary vertices in Note 315. Their gaps are the corresponding subdivision lengths. This gives a boundary triangulation of metric cost at most $C t^{-2}\sum a_{ij}^2$. Let $t$ tend to infinity for the fixed disk, then take the infimum. $\square$
