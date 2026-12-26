# 1701　用互不相交的稠密子图和到达各顶点的编号生成割线图

2026-12-26 UTC · 手册第 2 问 · [切分](1686_a_cubic_seed_bound_for_two_sided_secant_incidence_graphs.md#main) · [此前的全图估计](1692_quadratic_inverse_degree_cost_without_logarithms_in_secant_graphs.md#main) · [应用](1702_fast_partial_generation_or_a_smaller_dense_subgraph.md#main) · [有限核验](../experiments/handbook_20261223/closure_labels_and_slow_growth.py) · [English proof](#english)

<a id="main"></a>

已知一些顶点，每轮同时加入至少有两个已知邻居的顶点。最初已知的称为种子。只考虑 [1652](1652_simultaneous_secant_partitions_with_additive_cost_on_common_refinements.md#main) 的简单双向割线二分图。

**定理。** $n$ 个顶点、最小度至少 $d\ge2$ 的全图可由 $S$ 个种子在 $h$ 轮内生成，以下三组界各自成立。常数绝对，最后一组可依赖固定的 $\epsilon>0$。
$$
\begin{array}{c|cc}
    & S & h\\ \hline
  1 & C(n/d^3)(\log(2d))^C & C d\log(2d)\\
  2 & (n/d^3)\exp(C\sqrt{\log(2d)}) & \exp(C\sqrt{\log(2d)})\\
  3 & C_\epsilon n/d^{3-\epsilon} & C_\epsilon(\log(2d))^2
\end{array}                                                        \tag{1}
$$
这里生成所有顶点，次数界中的对数只依赖度数。无需预设割边下界。

## 1　小编号集不能支持很多边

先在最小度取整数 $d$、最大度至多 $2d$ 的图中工作。取参数 $r_0\le r\le d^{1/3}$，$r_0$ 充分大。设
$$
               D=\lfloor c_0 d/r\rfloor,\qquad
               K=\lfloor c_1 r^3\rfloor,\qquad 8\le K\le d/10000 ,
$$
取充分小的固定正常数 $c_0,c_1$。

若一个顶点集 $W$ 有至少 $d|W|/32$ 条内部边，则它含有超过 $K$ 个顶点互不相交、最小度至少 $D$ 的非空诱导子图。事实上按 [1686 开头的切分](1686_a_cubic_seed_bound_for_two_sided_secant_incidence_graphs.md#main)，对还剩至少 $d|W|/64$ 条的边集以 $|W|$ 为容量切分。由割线界 $|W|\gtrsim d^3$，故 $r$ 可用。损失至多 $Cr|W|$ 加余边八分之一。至多 $Cr^4$ 块中有一块含至少 $c d|W|/r^4$ 条边，顶点数至多 $C|W|/r^3$。剥去度低于 $D$ 的顶点仍不空。删掉得到的子图再做，每次至多去掉 $2Cd|W|/r^3$ 条边，故可做所需次数。

现在取任一未知顶点集 $U$，$u=|U|$，内部边数至少 $du/8$。在其中选**个数最多**的两两顶点不交的非空子图，每个子图最小度至少 $D$，依次编号 $P_i$。在 $U$ 内，任何只与至多 $K$ 个 $P_i$ 相交的非空顶点集，内部边数必小于其大小乘 $d/32$，否则可用刚得到的子图替换所碰的全部 $P_i$。

## 2　只让编号传播有限轮

在 $U$ 中，从每个 $P_i$ 独立按两邻居规则传播，$I_t(v)$ 记到第 $t$ 轮能到 $v$ 的所有编号。选 $0\le t<10000K$，使
$$
       \#\{v:|I_t(v)|<K,\ I_{t+1}(v)\ne I_t(v)\}\le u/10000.
$$
这样的轮次存在，因为一个顶点在未达 $K$ 前至多变化 $K$ 次。称达到 $K$ 的顶点为大点，未达到且不变化的称为稳定点。

按 $I_t$ 相等将非大点分组。每组只可能遇到该编号集内的那些 $P_i$，故全部组内边至多 $du/32$。若大点至少有 $u/10000$ 个，可直接用它们。否则去掉大点和不稳定点的相接边，仍有至少 $du/16$ 条跨组边，两端均稳定。

对跨组边，指向有邻居编号不在自己集合内的端点。两向都可以时任选。为每条入边选这样一个缺少的编号。同一顶点的所有入边所选编号**两两不同**，因为若两个邻居都已得到该编号，则它会在下一轮到达该顶点，与稳定性矛盾。由最大度和 $K\le d/10000$，至少 $u/10000$ 个顶点各有至少 $K$ 个这样的入边。

独立以概率 $4/K$ 选取各个 $P_i$。若先知道所有选中子图，在至多 $t+1$ 轮后，上述大点或多入边点各以至少 $1/2$ 的概率已知。前者只需命中一个编号，后者只需命中对应于不同邻居的两个编号，直接用二项分布。故期望至少生成 $u/20000$ 个顶点，选中子图的期望总大小至多 $4u/K$。存在一次选择，生成至少 $c u$ 个顶点且总大小至多 $C u/K$。例如对总大小用 Markov 不等式，令超限结果对生成数期望的贡献不超过 $u/40000$。

## 3　递归只按度数下降

一般最小度 $d$ 的图先保留每个顶点任选的 $d$ 条边的并集。把每个顶点的邻边划为大小在 $[d,2d)$ 的组，每组用一个副本，副本总数至多 $2n$。每条边仅有一份。两份割线表示可以沿用同一坐标与区间，因为同一原顶点的副本没有公共邻居，且一行内或一束内不会重复出现同一个原标号。若要求各坐标点互异，可先略扩区间再微扰。生成清单投回仍有两个不同的邻居。非整数度数下界取整只影响绝对常数。

在副本图上分批进行。若当前未知集 $U$ 有至少一半的顶点已能在下一轮加入，直接做一轮。否则超过一半的顶点在 $U$ 中至少有 $d-1$ 个邻居，内部边数至少 $du/8$，用第 2 节。每批后未知数都下降一个固定比例，做 $O(\log(2d))$ 批后剩余至多 $2n/d^3$ 个，直接取为种子。各批所选的子图大小之和至多 $Cn/K$。选取时可以先当各批选中的子图已知来确定后续批次。最终从第零轮起并行生成它们，所需清单全在各自子图内部。然后依次执行各批即可。故递归轮数只加一次。

以 $F(d)$ 表示相对 $n/d^3$ 的种子费用上界，$H(d)$ 表示轮数上界。上述论证允许取
$$
       F(d)\le 2+C F(D),\qquad H(d)\le H(D)+C r^3\log(2d).            \tag{2}
$$
第一式用到 $d^3/(KD^3)=O(1)$。有界度数全取。

* 取 $r=d^{1/3}$，递归深度 $O(1+\log\log(2d))$，各级轮数的和为 $O(d\log(2d))$。
* 取 $r=\exp\sqrt{\log d}$，到一固定门槛为止。每步 $\sqrt{\log d}$ 至少减少一个固定常数，故深度 $O(\sqrt{\log d})$。两项成本均如 (1)。
* 取充分大的固定 $r$ 使 $Cr^{-\epsilon}<1/2$，则 $F(d)\lesssim_\epsilon d^\epsilon$，轮数对 $O_\epsilon(\log d)$ 级求和即可。$\square$

<a id="english"></a>

# Disjoint dense subgraphs and the labels reaching each vertex

In a simple bipartite graph with two secant representations as in [1652](1652_simultaneous_secant_partitions_with_additive_cost_on_common_refinements.md#main), start with the seeds and add every vertex with at least two known neighbors in each round. For $n$ vertices and minimum degree at least $d\ge2$, each pair of bounds (1) holds for generating the entire graph. No expansion hypothesis is needed.

**Proof.** First suppose the degrees are between $d$ and $2d$ for integral $d$. Take $r_0\le r\le d^{1/3}$ and $D,K$ as in Section 1. The two constants are sufficiently small, then $r_0$ is sufficiently large.

Any nonempty $W$ spanning at least $d|W|/32$ edges contains more than $K$ vertex-disjoint nonempty induced subgraphs of minimum degree at least $D$. While at least $d|W|/64$ edges remain, use the [single-scale cut](1686_a_cubic_seed_bound_for_two_sided_secant_incidence_graphs.md#main) at capacity $|W|$. The incidence bound gives $|W|\gtrsim d^3$. The cut loses at most $Cr|W|$ edges plus one eighth of the remainder. Some block among at most $Cr^4$ has at least $cd|W|/r^4$ edges and at most $C|W|/r^3$ vertices. Peeling below $D$ leaves a nonempty subgraph. Removing it costs at most $2Cd|W|/r^3$ edges, so enough iterations are possible.

For an unknown set $U$ of size $u$ spanning at least $du/8$ edges choose a maximum-cardinality family of disjoint nonempty subgraphs $P_i$ of minimum degree at least $D$ in $U$. Any subset of $U$ meeting at most $K$ of them spans at most $d/32$ times its size in edges, by replacing the subgraphs met.

Within $U$, propagate separately from each $P_i$. Let $I_t(v)$ collect the indices reaching $v$ by round $t$. There is $0\le t<10000K$ when at most $u/10000$ vertices have fewer than $K$ indices and gain any in the next round. Each vertex contributes at most $K$ times. Call vertices with at least $K$ indices large, and the remaining vertices stable if they gain none.

Group the nonlarge vertices by equality of $I_t$. Each group meets only subgraphs whose indices occur in the common set. All internal edges of the groups therefore total at most $du/32$. If fewer than $u/10000$ vertices are large, at least $du/16$ edges run between different groups with both ends stable, by the degree cap. Direct each such edge toward an endpoint missing some index present at the other, and assign the edge such an index. All incoming indices at a vertex are distinct. A repeated one would arrive in the next round, contrary to stability. At least $u/10000$ vertices now have at least $K$ incoming indices by the degree cap and $K\le d/10000$.

Select each $P_i$ with probability $4/K$ independently. Given all selected subgraphs, each large vertex or vertex with at least $K$ incoming indices is reached by round $t+1$ with probability at least $1/2$. In the second case it suffices to hit two indices on different incoming edges. Thus the expected number reached is at least $u/20000$, and the expected total selected size at most $4u/K$. Markov's inequality gives an outcome reaching at least $c u$ vertices at total size at most $C u/K$.

For a general minimum degree bound use its integer part. Keep the union of $d$ edges per vertex. Split each vertex into copies by groups of incident edges of sizes in $[d,2d)$, creating at most $2n$ copies altogether. Each edge is used once. Copies of the same vertex never have a common neighbor. No neighborhood repeats an original label, so both secant representations persist and the lists project back. If necessary enlarge intervals slightly and perturb coordinates.

In the split graph, if at least half the unknown vertices can be added in one round, do so. Otherwise their induced graph has at least $du/8$ edges, since over half have at least $d-1$ unknown neighbors. Apply the selection above. Each batch reduces the unknown count by a constant fraction. After $O(\log(2d))$ batches include at most $2n/d^3$ remaining vertices as seeds. The selected subgraphs over all batches have total size $O(n/K)$. Plan batches as if each selected subgraph were made known on demand. In the final schedule generate all these subgraphs simultaneously from the start, using only their respective internal lists. Then run the batches in order.

This proves recurrence (2) for the seed cost relative to $n/d^3$ and the round count, since $d^3/(KD^3)=O(1)$. With $r=d^{1/3}$ the depth is $O(1+\log\log(2d))$. With $r=\exp\sqrt{\log d}$ the square root of the log degree decreases by at least a constant per level. With sufficiently large fixed $r$, $Cr^{-\epsilon}<1/2$. Stopping at bounded degree and taking all vertices there gives the three respective bounds. $\square$
