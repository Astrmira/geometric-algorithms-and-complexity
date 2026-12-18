# 593　互不相交的平面凸多边形可以按总边数压缩

2026-12-18 · [English proof](#english) · [端点表](591_ordered_endpoint_lists_under_random_edge_cuts.md#main) · [单格费用](592_absorbing_full_and_short_slice_costs_by_the_growth_of_a_fixed_partition.md#local)

<a id="main"></a>

## 1　连每一点属于哪一块也记下

固定平面中 $N$ 个有标号的点。选内部两两不交的凸多边形，按开内部取迹，忽略空迹。记下所得非空点集组成的**无序族**，不只记它们的并。限制多边形的总边数至多 $s$。令 $D(N,s)$ 为可能的记录数的最大值。

**定理 1。** 存在绝对常数 $A$ 使
$$
                  D(N,s)\le\sum_{j=0}^{\min(N,3s)}\binom Nj A^j .       \tag{1}
$$
所以这些并集的 VC 维数为 $O(s)$。对 $k$ 只内部两两不交的三角形，VC 维数是 $\Theta(k)$。上界允许在看到点集后任意选择位置和形状。

证明的要点是压缩后连同分组只需指数于所存点数的辅助信息。若把所存的点任意分到有名字的盒子中，可能多出 $k!$ 甚至更多的费用。

<a id="support"></a>

## 2　每条边保存至多三个内部点

只需对无三点共线的一般位置证明。对每种记录固定一份实现，略缩每只多边形，保留其全部开迹并使其与所有未收入本块的点有正间隔。记录有限，故可同时扰动原点集而保留全部记录。重复位置也允许这样处理。

取一只非空多边形 $P$，内点集 $Y$。若 $|Y|\le2$ 就存下全组。否则令 $H=\operatorname{conv}Y$。对 $P$ 的每个约束 $a\cdot x<b$，在 $H$ 上取使 $a\cdot x$ 最大的一个顶点 $v$。记它的两个凸包邻点为 $u,w$，保存 $u,v,w$，并标记 $uv,vw$ 的含 $H$ 一侧。

这两个闭半平面的交包含 $Y$，又包含在 $a\cdot x\le a\cdot v<b$ 内。事实上从 $v$ 指向交中任意一点的向量是 $u-v,w-v$ 的非负组合，两向量与 $a$ 的点积都非正。这个论证也适用于最大值在整条边上取得的情形。取所有标记闭半平面的交，得到
$$
                         Y\subseteq H'\subset P^\circ .                \tag{2}
$$
故由它在原点集上可精确解出 $Y$。不需要知道原约束的斜率、截距或各标记对应于哪一条原边。

<a id="count"></a>

## 3　分组的费用

将所有保存点去重，共 $j\le3s$ 点。在每组内画这些点的凸包边界，二点组连一条边，单点组为孤立点。第 2 节标记的每条边仍在本组的边界上。不同组的图位于互不相交的开多边形内，故得到固定点集上的无交叉直线图，连通分支正好是各组。每条边只需三个状态，未用、取左、取右，方向按端点标号固定。

固定一般位置的 $j$ 个点上，无交叉直线图总数至多 $C^j$。这里只用标准的指数界，可用 [Sharir 与 Sheffer 的三角剖分计数及其平面图推论](https://arxiv.org/abs/0911.3352)。也可将图补成三角剖分再任选至多 $3j$ 条边的子集。加上状态仍至多 $A^j$。先选保存点再解码，得到 (1)。

若打散 $N$ 点且 $N\ge 3s>0$，则 $2^N\le(eAN/(3s))^{3s}$，所以 $N/s$ 有常数上界。反之取 $k$ 个不同点，可对任一子集在其各点附近放互不相交的小三角形。这就给出最后一项。$\square$

这个压缩只针对平面点的归属。一般线段可能穿过许多块，不能把它与每块的一处交点当作预先固定的同一个点。

<a id="english"></a>

## English proof

**Claim.** On any $N$ labeled points in the plane, the unordered collection of nonempty open traces of convex polygons with pairwise disjoint interiors and at most $s$ sides in total has at most
$$
                          \sum_{j\le\min(N,3s)}\binom Nj A^j
$$
possible values for an absolute $A$. Their unions have VC dimension $O(s)$, in particular $\Theta(k)$ for unions of up to $k$ disjoint open triangles.

For each of the finitely many records fix one realization and shrink all polygons slightly, preserving their open traces and separating their boundaries from every point. A single perturbation of the points to general position retains all records.

Store groups of one or two points in full. For a larger trace $Y$ of $P$, consider each side constraint $a\cdot x<b$. Store a maximizing vertex $v$ of the hull of $Y$ and its hull neighbors $u,w$. Mark both incident edges with the halfplanes containing the hull. Their intersection at $v$ consists of translates of nonnegative linear combinations of $u-v,w-v$. Both vectors have nonpositive scalar product with $a$. Thus the two halfplanes together imply $a\cdot x\le a\cdot v<b$, including the case of a tied maximum. Intersecting all marked halfplanes gives a set containing $Y$ inside the open polygon. This recovers the entire trace on the input.

Choose the $j\le3s$ distinct stored points and draw the hull boundary in each group, with a segment for a pair and an isolated vertex for a singleton. This is a noncrossing straight-line graph since each drawing lies inside its own open polygon. The components specify the groups. All marked edges are still hull edges, and each edge needs only three states. On fixed points in general position there are at most exponentially many such graphs by the [planar graph bound of Sharir and Sheffer](https://arxiv.org/abs/0911.3352). There are at most $3j$ edges. The auxiliary information thus costs at most $A^j$ choices, giving the claim.

For $N\ge3s>0$, shattering implies $2^N\le(eAN/(3s))^{3s}$, whence $N=O(s)$. Tiny disjoint triangles around selected points give the lower bound $k$. The encoding concerns point membership only. A segment can cross many polygons without either endpoint entering them.
