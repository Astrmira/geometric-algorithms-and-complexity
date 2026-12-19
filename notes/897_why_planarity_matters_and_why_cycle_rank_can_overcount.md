# 897　有向路唯一时，去掉平面性会怎样

2026-12-19 · [English proof](#english) · [唯一有向路](892_five_cuts_per_path_in_a_planar_dag_with_unique_directed_paths.md#main) · [两路区间](893_serial_pairs_of_routes_control_the_cost_of_a_planar_feedback_set.md#main) · [实际价](896_a_cutting_bound_from_serial_routes_in_the_column_graph.md#price) · [已有方孔阵](828_choosing_feedback_contacts_by_a_weighted_spanning_forest.md#limit)

<a id="main"></a>

## 1　一个每对点间至多一条有向路的例子

对 $h\ge1$ 用通常的二进制蝶形网络。共 $h+1$ 层 $0,\ldots,h$，每层顶点为长 $h$ 的所有二进制串。从第 $j-1$ 层到第 $j$ 层，每点有两条弧，保留原串或只翻转第 $j$ 位。每点入度、出度都至多二。按 893 记 $d,c,c_*$。

**命题 1。** 有
$$
                d=0,\qquad c_*\ge\frac{h-1}{2}+2^{-h-1},
                         \qquad c\le h .                          \tag{1}
$$

**证明。** 给起讫两串及两层，哪些位翻转全由这两串决定，且每位只有一次机会，故有向路唯一。底层无向图连通，因为每个起点都能走到每个终点，所有顶点都在此类路上。它有 $(h+1)2^h$ 点和 $2h\,2^h$ 边，故每份反馈集至少删 $(h-1)2^h+1$ 边。从均匀起点出发，每步独立等概率选一条出边。每层的顶点均匀，每道边的使用率都是 $2^{-h-1}$。因此对任意反馈集的分布，先对路取平均已达到 (1) 的下界。某条固定路至少达到这个数。任何路至多走 $h$ 步。$\square$

在 896 式 (2) 中若略去平面条件，即使 $k=0$ 也不能有与图无关的两项系数。确实，以这些路的概率为权，$W=1$，每边实价取其经过概率。删至有向路唯一的费用为零，删至森林的费用却无界。此处的“实价”仅指路径给出的精确边权。

<a id="many"></a>

## 2　平面情形可以有无界多圈而只切一次

取一只简单二部平面图，从第一部到第二部定向，每条边细分成任意正长度的有向路。则 $d=0$，在每条细分路上任选一条边切去就使底层成为森林。每条有向路至多付一次。若底图有圈，$c=1$。例如边长不断增加的方格图，独立环数无界，能到达的有向路长度也可随细分增长。

同一对起讫点之间的路线也可任意多，却只付一次。取两个点之间 $q\ge2$ 条内部点互不相同的平行有向路，除两端外没有其他共点。删去除一路外每路的一条边即可，$c=d=1$，独立环数 $q-1$。若各路单位长度也可直接用平行边。只有按 893 **顺次**出现的两路区间强迫多次支付。

本篇只比较图判据。例子没有实现为真实三角形抽样后的列图。

<a id="english"></a>

## English proof

In the binary butterfly on $h+1$ levels the vertices in each level are the $h$-bit strings. At step $j$ keep the string or flip exactly bit $j$. Given any two endpoints and their levels, the flips are forced, so directed paths are unique and $d=0$ in 893. The graph is connected since every initial string reaches every final string and all vertices are on such paths. Any deletion to an undirected forest has size at least
$$
                    2h\,2^h-(h+1)2^h+1=(h-1)2^h+1 .
$$
Starting uniformly and choosing each outgoing edge with probability one half uses every edge with probability $2^{-h-1}$. Against any distribution of deletions the average path therefore costs at least $(h-1)/2+2^{-h-1}$, and some fixed path costs at least that much in expectation. All paths have length at most $h$. With these path probabilities as weights, $W=1$ in 896 and the deletion cost for directed uniqueness is zero. Dropping planarity from that comparison would make a uniform bound impossible.

For planar examples orient a simple bipartite grid from one part to the other and subdivide each arc arbitrarily in its direction. There is at most one directed path for each ordered pair. Cutting once on each subdivided arc costs at most one per path, while the cycle rank and maximum path length can both grow. Alternatively take $q\ge2$ internally disjoint parallel directed routes with the same ends. Cut one edge on each route except one. Here $c=d=1$ with cycle rank $q-1$. These are abstract comparisons only and give no realization by a triangle sample.
