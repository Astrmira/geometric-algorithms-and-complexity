# 893　平面无环定向中连续出现的两路区间刻画消环费用

2026-12-19 · [English proof](#english) · [每路至多五次](892_five_cuts_per_path_in_a_planar_dag_with_unique_directed_paths.md#main) · [矩形障碍](875_ordered_obstacles_and_the_path_cost_of_opening_a_rectangle.md#main) · [三维切割](865_a_cutting_criterion_for_one_sided_stops_and_straight_paths.md#paths)

<a id="main"></a>

## 1　沿同一方向有多少次可供选择的绕行

给有限有向无环多重图 $D$。以 $a\preceq b$ 表示有从 $a$ 到 $b$ 的有向路，允许相等。若从 $a$ 到 $b$ 至少有两条不同有向路，记 $a\Rightarrow b$。可以有公共段，平行边分别计。令 $d$ 为能取到的最大 $k$，
$$
     a_1\Rightarrow b_1\preceq a_2\Rightarrow b_2
                        \preceq\cdots\preceq a_k\Rightarrow b_k .
$$
空表长度为零。要求删边集 $F$ 使底层无向图成为森林。记
$$
  c=\min_F\max_\pi |E(\pi)\cap F|,\qquad
  c_*=\inf_{\mathcal D}\max_\pi\mathbb E_{F\sim\mathcal D}|E(\pi)\cap F|,
$$
其中 $\pi$ 取所有有向路，$\mathcal D$ 是这样的删边集的分布。

**定理 1。** 有 $c\ge d$，$c_*\ge d/2$。若 $D$ 平面可嵌入，则
$$
                     \boxed{d/2\le c_*\le c\le6d+5 .}             \tag{1}
$$
若可按 892 外加汇点或源点，末项可用 $3d+2$。参数 $d$ 可由拓扑排序和取值截在二的路数计算。

**证明。** 在每一段取两条不同的路，并固定相邻两段之间的连接。任一段的两路并中有无向圈，故至少有一路遇到切口。看到 $F$ 后逐段选该路，接成有向路，给 $c\ge d$。若事先固定第一套和第二套路，两路合计至少用 $d$ 次切口。取期望再取较大者得 $c_*\ge d/2$。拼接不会重复经过顶点，因为图无有向圈。

令 $h(x)$ 为最后一个 $b_i$ 能到 $x$ 时上述序列的最大长度，允许空表。有
$$
  x\preceq y\ \Longrightarrow\ h(x)\le h(y),\qquad
  x\Rightarrow y\ \Longrightarrow\ h(x)+1\le h(y).
$$
因此每个等值诱导子图内有向路唯一。先切去高度改变的边，再在每层用 892。一路至多改变 $d$ 次高度，遇到至多 $d+1$ 层，给出 $d+5(d+1)$。

若能外加汇点，对一个高度 $j$ 的层，将所有 $h>j$ 的点连同外加汇点缩成一点。这些点在外加图中连通，因为它们的后继都在其中或是外加汇点，每个原点能到达一只原汇点。任一本层汇点都有一条边指向该缩点。故可在该层用 892 的两次版本。外加源点时反向。最后，沿拓扑序对每个起点累加到达各点的路数并截在二，即知两种关系。按顺序传递 $h$ 及其严格增量即得 $d$。$\square$

<a id="exact"></a>

## 2　什么时候恰有 $c=d$

**引理 2。** 对一般有向无环图，$c$ 正好是最小的 $k$，使可给顶点标上沿弧不降的 $0,\ldots,k$，每个等值诱导子图为森林。

**证明。** 给定标号切掉异号边即可。反向，取终点为 $x$ 的路上最多能用到的 $F$ 边数为标号。每道 $F$ 边都严格上升，故等值边集包含在余下的森林中。$\square$

**推论 3。** 若连通平面嵌入的全体源点和汇点都在外面上，且每个有界面由两条同起讫有向路围成，则 $c=d$。特别地，两极同在外面的平面双极定向满足结论。

**证明。** 用定理 1 的 $h$。若同高处有简单无向圈，则圈内每点都在一条源到汇的路上，该路进入和离开时均遇圈，故该点同高。取圈内与圈边相邻的面，该边只走一次，故两条面界路不同，与同高矛盾。用引理 2。双极定向的面界性质已在 892 第 3 节证明。$\square$

<a id="width"></a>

## 3　矩形中有序障碍的确定性等式

对 875 的原图，内部障碍的偏序宽度为 $w$，有
$$
                       \boxed{d=c=w .}                          \tag{2}
$$
确实，875 的反链给两条固定路，在每两个相继共同间隙之间，两路起讫相同且不同，故 $d\ge w$。该篇的链弧给 $c\le w$。用定理 1 的确定性下界得 (2)。不要求该图是双极定向。

在删点删边后的任意子图，可重新计算 $d$ 并使用 (1)。即使没有外接矩形和障碍次序，只要图是平面可嵌入的有向无环图，组合意义下所有有向路的统一常数费用与 $d$ 一致有界。真实三维交线能否走遍这些图路是另一件事，下界只对图上的要求成立。

<a id="english"></a>

## English proof

In a finite directed acyclic multigraph write $x\preceq y$ for reachability, including equality, and $x\Rightarrow y$ for the existence of two distinct directed paths from $x$ to $y$. Shared portions are allowed. Let $d$ be the maximum number of double steps in
$$
  a_1\Rightarrow b_1\preceq a_2\Rightarrow b_2\preceq\cdots
                                      \preceq a_k\Rightarrow b_k .
$$
Let $c$ be the minimum, over arc deletions leaving an undirected forest, of the maximum number of deleted arcs on a directed path. For $c_*$ minimize over distributions on such deletions and take the maximum expected number on any fixed directed path.

Always $c\ge d$ and $c_*\ge d/2$. In each double step choose two different routes. Their union contains a cycle. Given the deletions, use a route with a deleted edge at each step and concatenate using the intervening paths. Acyclicity precludes repetitions. Alternatively choose the two complete paths in advance, consistently taking the first and second alternatives. Their combined cost is at least $d$ for every deletion, proving the expectation bound.

For a planar graph,
$$
                         d/2\le c_*\le c\le6d+5 .
$$
Indeed, let $h(x)$ be the maximum number of double steps in a sequence ending at or before $x$, allowing the empty sequence. Heights are nondecreasing along paths and increase strictly on double steps. Each height induces a planar graph with unique directed paths. Cut the edges changing height and apply 892 in each level. The bound is $d+5(d+1)$. If a new common sink can be added preserving planarity, contract it together with all vertices above the level in question. This set is connected since it is successor closed and every vertex can reach an original sink. Every sink in the level has an edge to the contracted vertex, so 892 gives $d+2(d+1)$ instead. Reverse directions for the common source version. Counting paths from each origin in topological order with counts capped at two and then propagating the height inequalities computes $d$.

More generally $c$ is the least $k$ for which the vertices can be labelled monotonically by $0,\ldots,k$ with each level inducing a forest. Cut the edges between levels in one direction. Conversely use the maximum number of deleted edges along a path ending at each vertex. The label increases on every deleted edge.

In a connected plane graph with all sources and sinks on the outer face and each bounded facial walk formed by two directed paths with common ends, $c=d$. Indeed a cycle at one height $h$ forces all vertices inside it to the same height since each lies on a source to sink path entering and leaving through the cycle. An inside face incident with a cycle edge supplies two distinct paths at this height, a contradiction. This applies in particular to plane bipolar orientations with both poles on the outer face by 892.

In the ordered obstacle graph of 875, $d=c=w$, the width on the interior obstacles. The two paths given by the antichain are distinct between successive common gaps and so give $d\ge w$. The chain construction gives $c\le w$. This equality concerns paths in the graph. No assertion is made that either route can be followed by a straight line in space.
