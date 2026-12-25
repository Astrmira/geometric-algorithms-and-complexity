# 1503　树的向上路径乘区间，逐点匹配约束下的紧阶

2026-12-25 UTC · 手册第 2 问的辅助问题 · [两次排序](1473_a_local_matching_bound_on_each_vertical_cut_by_two_adjacent_sorts.md#main) · [树分割](1420_from_spanning_bases_to_separating_cuts_in_a_tree.md) · [English proof](#english)

<a id="main"></a>
## 1　从一条链到一棵树

在有限有根树上放两类标号，共 $n\ge2$ 个。起点在叶上，终点在任意结点，每个标号另有一个实数。只允许从起点连向其祖先处的终点，允许同一结点。每对标号至多一条边。一条边的区域是从叶到终点的闭路径乘两实数间的闭区间。在任意结点和任意实数处，取所有覆盖此处的边的最大匹配，即两两不共用标号的最多边数。设此数处处至多 $k$。

**定理 1。** 对 $2\le k\le n$，最大边数的紧阶为
$$
         \boxed{\displaystyle
          \Theta\left(nk\,\frac{\log(2n/k)}{\log\log(4n/k)}\right)} .  \tag{1}
$$
$k=1$ 时为 $\Theta(n)$。常数绝对，对数为二进。即使实数沿每条边都严格增加，两个下界也成立。

[全序情形](1473_a_local_matching_bound_on_each_vertical_cut_by_two_adjacent_sorts.md#main)的 $O(nk)$ 不适用于这类树。故不能仅把参数树当成平面矩形的一条坐标轴，照搬[抽取匹配的论证](1474_an_elementary_density_bound_and_endpoint_moments_for_rectangle_selection.md#main)。这里的限制只涉及匹配，同一点的总覆盖权及一份选择内的相互分开要求需要另外处理。

## 2　按子树规模分层

先看实数不减的边。结点规模是下方的起点数。规模小于 $k$ 的终点每个至多收 $k$ 条边。其余结点按
$$
                          k b^j\le m< k b^{j+1}
$$
分层，$b\ge2$ 为整数。每层的每个连通分量有一个最高结点和不足 $b$ 个最底结点，因为最底结点下方的起点集不交。

从每个最底结点到分量顶部各取一条路径。将顶下每个起点只分给其中一条，要求经过该起点向上首次进入分量的结点。总有这种路径，因为该结点下方有分量内的最底结点，可以就是它自己。将起点投影到这一首次进入的结点。复制每个终点到所有经过它的路径。每条边按起点所选的路径处理一次。沿路径的投影仅缩短区域。同一路径上每个原标号至多一个副本，故逐点匹配上限不变。

每条路径上应用[相邻排序引理](1473_a_local_matching_bound_on_each_vertical_cut_by_two_adjacent_sorts.md#main)，边数至多为两倍的标号数乘 $k$。同一层各分量顶部的起点集不交，每个终点在全部层中共用不足 $b$ 次。设起终点数为 $n_1,n_2$，所得上界为
$$
               O\big(k(n_1(1+\log_b(n/k))+b n_2)\big).             \tag{2}
$$
实数下降的边反射处理。取 $b=\max(2,\lceil\sqrt{\log(2n/k)}\rceil)$ 即得 (1) 的上界。

$k=1$ 时，在不减方向对每个终点保留一条实数最小的入边。其余每个起点至多在一条未保留的边上出现。否则取同一起点的两条未保留边，在较低终点的结点和该起点的实数处，上面那条边与下面终点保留的边构成二匹配。两个终点在同一结点时任意指定先后。因此每方向至多 $n$ 条边。星形给出下界。

## 3　反向读叶序的构造

取分支数 $d\ge2$ 的满树，高 $h\ge1$，每叶一个起点，用长 $h$ 的 $d$ 进制字标识。按字从尾到头的字典序给起点依次赋连续整数。在每个深度 $r<h$ 的结点，按长 $h-r-1$ 的后缀把下方起点分组。每组有 $d$ 个起点，各连到该结点专属的一个终点，终点实数取为这个后缀在全体叶中对应的整数段右端点加 $1/3$。同长度的不同后缀对应的扩展段仍不交。起点数、终点数、边数依次为
$$
                       d^h,\qquad h d^{h-1},\qquad h d^h .
$$

固定深度 $r$ 的结点和实数 $y$。在本结点结束且覆盖这里的边，至多共用一个终点。通向严格祖先的边所用后缀长至少 $h-r$。故它们若覆盖这里，就必须来自同一个长 $h-r$ 后缀。配合本结点固定的长 $r$ 前缀，这只允许一个起点。叶上也成立，根上没有后一类。所以局部匹配数至多二。

把每个标号复制 $c=\lfloor k/2\rfloor$ 次，每条边换为副本间完全二部图。每个位置仍可用至多 $2c$ 个标号覆盖所有出场边。设 $u=n/c$，当 $u$ 充分大时取
$$
             d=\lceil\log(4u)\rceil,\qquad
             h=\left\lfloor\frac{\log u}{2\log d}\right\rfloor .
$$
单份标号数 $c d^h(1+h/d)\le 2c\sqrt u$，边数与标号数之比至少为 $ch/2$。尽量多放整份，用新根连接各树，余下标号孤立。至少一半标号被使用，给出所求下界。$u$ 有界时取两侧各 $\lfloor n/2\rfloor$ 和 $\lceil n/2\rceil$ 个标号，第一侧只从 $\min(k,\lfloor n/2\rfloor)$ 个标号连满第二侧即可。

<a id="english"></a>
# A sharp local matching bound for upward paths times intervals

**Abstract.** We determine the extremal edge count for a bipartite graph of upward paths in a rooted tree times intervals on a line. The maximum matching among the edges covering any one position is bounded. Unlike the case of two linear orders, local matching number two already permits a superlinear number of edges.

## 1. The model

Place $n\ge2$ labels of two types on a finite rooted tree. Sources lie at leaves, targets at arbitrary nodes. Give each label a real coordinate. Join sources to targets at ancestors, allowing equality of nodes and at most one edge per pair of labels. The region of an edge is the closed path between its nodes times the closed interval between its real coordinates. Bound by $k$ the maximum matching size on the edges covering each node and real coordinate.

**Theorem 1.** For $2\le k\le n$ the maximum number of edges has order
$$
                  \Theta\left(nk\,
                     \frac{\log(2n/k)}{\log\log(4n/k)}\right).       \tag{1}
$$
For $k=1$ it has order $n$. Constants are absolute and logarithms are binary. Both lower bounds hold with the real coordinate strictly increasing along every edge.

In particular the [linear bound for two orders](1473_a_local_matching_bound_on_each_vertical_cut_by_two_adjacent_sorts.md#english) does not extend to this model. A direct application of the [sampling argument for rectangles](1474_an_elementary_density_bound_and_endpoint_moments_for_rectangle_selection.md#english) with that linear input would need further structure. This result concerns matchings. The total weight of edges at a point and the separation of two members of one selection in the [marking problem](1420_from_spanning_bases_to_separating_cuts_in_a_tree.md#english) are separate issues.

## 2. Layers by subtree size

First use only pairs with nondecreasing real coordinate. The size of a node is its number of descendant sources. Targets at nodes of size less than $k$ have at most $k$ incoming edges each. Put the remaining nodes in layers
$$
                        k b^j\le m< k b^{j+1}
$$
for an integer $b\ge2$. Each component of a layer has a top node and fewer than $b$ bottom nodes, by disjointness of the source sets of the bottom nodes.

Take the path from each bottom node to the top. Assign every source under the top to just one such path through its first node in the component when going up. Such a path exists by taking a bottom node at or below its entry node. Project the source to its entry node. Give each target a copy on every path through it. Each edge to a target of the component is processed once, along the path chosen by its source. Projection only shortens its region. Within a path no label occurs twice, so the local matching bound is preserved.

The two-order lemma bounds the number of edges on a path by twice the number of labels there times $k$. In a layer the components use disjoint source sets. A target has fewer than $b$ copies in total over all layers. For $n_1$ sources and $n_2$ targets this gives
$$
               O\big(k(n_1(1+\log_b(n/k))+b n_2)\big).             \tag{2}
$$
Reflect the real axis for decreasing pairs. Take $b=\max(2,\lceil\sqrt{\log(2n/k)}\rceil)$ to get the upper bound in (1).

If $k=1$, for each target reserve one incoming edge of minimum source coordinate in the nondecreasing orientation, when present. A source cannot have two unreserved edges. Otherwise at the lower target node and the coordinate of that source, the edge to the upper target and the reserved edge at the lower target form a matching of size two. Tied nodes can be ordered arbitrarily. There are at most $n$ edges per orientation. A star gives the lower bound.

## 3. Reading the leaves in reverse digit order

Take a complete $d$-ary tree of height $h\ge1$ with $d\ge2$. Identify its leaves with words of length $h$ on $d$ digits, one source per leaf. Give the sources consecutive integers in lexicographic order of the reversed words. At a node of depth $r<h$, group its sources by their suffix of length $h-r-1$. Join each group of $d$ sources to a separate target at that node. Its coordinate is the upper end of the integer interval of this suffix among all leaves plus $1/3$. Distinct suffixes of the same length have disjoint extended intervals. The counts of sources, targets and edges are respectively
$$
                       d^h,\qquad h d^{h-1},\qquad h d^h .
$$

Fix a node at depth $r$ and a real number $y$. Edges ending there and covering this position use at most one target. Edges going to strict ancestors have suffix length at least $h-r$. To cover the position they must therefore have the same suffix of length $h-r$. With the prefix of length $r$ fixed by the node, at most one source is possible. This works at a leaf as well. At the root the second type is absent. Thus the local matching size is at most two.

Replace each label by $c=\lfloor k/2\rfloor$ copies and every edge by the complete bipartite graph between the corresponding sets of copies. At most $2c$ labels cover all edges at any position. Put $u=n/c$. For sufficiently large $u$ use
$$
             d=\lceil\log(4u)\rceil,\qquad
             h=\left\lfloor\frac{\log u}{2\log d}\right\rfloor .
$$
A copy of the construction has $c d^h(1+h/d)\le2c\sqrt u$ labels and at least $ch/2$ edges per label. Pack as many disjoint copies as possible, attach their trees under a fresh root and use isolated labels to fill the remainder. At least half the labels are used. This proves the lower bound. When $u$ is bounded, join $\min(k,\lfloor n/2\rfloor)$ sources to $\lceil n/2\rceil$ targets in a complete bipartite graph and add isolated labels as needed.
