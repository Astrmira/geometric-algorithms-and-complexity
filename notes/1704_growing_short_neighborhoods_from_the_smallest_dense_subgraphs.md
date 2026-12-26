# 1704　从最小稠密子图出发，短距离邻域同时扩大

2026-12-26 UTC · 手册第 2 问 · [编号传播](1701_disjoint_dense_subgraphs_and_the_labels_reaching_each_vertex.md#main) · [割线切分](1686_a_cubic_seed_bound_for_two_sided_secant_incidence_graphs.md#main) · [有限核验](../experiments/handbook_20261223/ordered_cores_and_label_growth.py) · [English proof](#english)

<a id="main"></a>

**定理。** 有 $n$ 个顶点、最小度至少 $d\ge2$ 的简单双向割线图，按两邻居规则生成全图，可同时取
$$
       S\le C(n/d^3)(\log(2d))^C,\qquad h\le C(1+\log\log(4d))^2.      \tag{1}
$$
$S$ 为种子数，$h$ 为轮数。两个对数只看度数。证明先让单个编号沿普通图距离传播，再使不同批次之间只留下少数有依赖的轮次。

## 1　给剩余图排次序

设 $d$ 充分大，$d^{5/8}/2\le a\le d$，$\theta=a/d$。设 $U$ 有 $u$ 个顶点，最大度至多 $2d$，边数至少 $au/8$。取
$$
             r=a^{1/4},\quad D=\lfloor c_0a/r\rfloor,\qquad
             K=\lfloor c_1\theta r^3\rfloor .
$$
绝对正常数 $c_0,c_1$ 充分小。这里 $\theta r^3=a^{7/4}/d\gtrsim d^{3/32}$，故 $K\to\infty$。

反复选一个当前图中**顶点数最少**的非空最小度至少 $D$ 的诱导子图 $P_i$，删掉它再继续，直到选不出。以 $U_i$ 记选 $P_i$ 之前的图。对每个 $P_i$，从整块已知开始在原来的 $U$ 上独立传播。以 $I_t(v)$ 记至第 $t$ 轮到达 $v$ 的编号集合。称从邻居 $w$ 到 $v$ 的边在第 $t$ 轮有效，若
$$
                         I_t(w)\not\subseteq I_{t+1}(v).
$$

**单次选择引理。** 取 $L=\lceil C_0(1+\log\log(4d))\rceil$，$C_0$ 充分大。下列两项至少成立一项。

* 至少 $\theta u/10000$ 个顶点有 $|I_L|\ge K$。
* 至少 $\theta u/10000$ 个顶点各自有某个 $0\le t<L$，该轮有效入边至少 $K$ 条。

先记下极小性的推论。在 $U_i$ 中，若非空 $W$ 内部边数至少 $b|W|$，$b\ge C_1D$，则
$$
                         |W|\ge c_2 (b/D)^3 |P_i| .                 \tag{2}
$$
确实，由割线界 $|W|\gtrsim b^3$。用 [1686 开头的切分](1686_a_cubic_seed_bound_for_two_sided_secant_incidence_graphs.md#main)，令切分参数 $R_0=\delta b/D$，先取充分小的固定 $\delta>0$，再取 $C_1\ge1/\delta$。可保留常数比例的边。$O(R_0^4)$ 块中有一块含 $\gtrsim b|W|/R_0^4$ 条边，顶点数至多 $C|W|/R_0^3$。剥到最小度 $D$ 后仍非空，所以 $|P_i|\le C|W|/R_0^3$。

## 2　让普通邻域也能传递编号

对每个 $v,t$，从每条有效入边的差集 $I_t(w)\setminus I_{t+1}(v)$ 中选一个编号。所选编号互异，否则该编号会从两个邻居传来，已在 $I_{t+1}(v)$ 内。这里的编号都没有在这一轮到达，须专门计入第二种情形。

若引理两项均不成立，先删去两类顶点，再删去任一方向、任一 $0\le t<L$ 时有效的边。顶点的相接边至多 $4au/10000$，另删的边至多 $LKu=o(au)$，故余图 $J$ 有至少 $au/10$ 条边。对 $J$ 的每条边，任一方向及任一 $t<L$ 都有 $I_t(w)\subseteq I_{t+1}(v)$。编号始终由原图 $U$ 的传播计算。

按原选择次序处理 $J$。每次先反复剥去当前度小于 $a/128$ 的顶点，接着拿走 $P_i$ 仍在的部分 $B_i$。记拿走前、剥离后的图为 $J_i$，它是 $U_i$ 的子图。末尾也剥一次，必为空图，因为原来未选中的余图已无最小度至少 $D$ 的非空子图，且 $D<a/128$。所有剥离合计至多删 $au/128$ 条边。其余每条边都在拿走某个 $B_i$ 时删去，由最大度得
$$
                           \sum_i |B_i|\ge\theta u/25 .             \tag{3}
$$

在 $J_i$ 内从非空 $B_i$ 取普通图距离至多 $t$ 的邻域 $W_t$，记 $w_t=|W_t|$。$W_{t+1}$ 内至少有 $a w_t/256$ 条边，令 $b=a w_t/(256w_{t+1})$。若 $b\ge C_1 D$，由 (2) 有
$$
                   w_{t+1}\ge c_3(r^3|B_i|)^{1/4}w_t^{3/4}.
$$
若 $b<C_1D$，则 $w_{t+1}\gtrsim r w_t$，也蕴含同一不等式，因为 $w_t\ge |B_i|$。以 $r^3|B_i|$ 归一，对负对数迭代，得
$$
   \log\frac{r^3 |B_i|}{w_L}
       \le 3(3/4)^L\log r+O(1)=O(1).
$$
固定 $c_1$ 充分小，即有 $w_L\ge100K|B_i|/\theta$。沿保留边每走一步，编号 $i$ 也能前进一步，所以 $W_L$ 的每个点在 $I_L$ 中含 $i$。对所有 $i$ 求和，计数至少 $100K\sum |B_i|/\theta>Ku$，但 $J$ 的各顶点均少于 $K$ 个编号，矛盾。

## 3　批次之间只保留必要的依赖

以 $4/K$ 的概率独立抽取各 $P_i$。两种情形下，至少 $\theta u/10000$ 个目标各以至少一半概率在 $L$ 轮内到达，第二种情形用不同入边的两个编号即可。设生成数为 $A$，所选子图顶点总数为 $B$。由 $\mathbb E A\ge\theta u/20000,\ \mathbb E B\le4u/K$，存在一次选择满足
$$
                         A>0,\qquad B\le C A/(\theta K) .           \tag{4}
$$
这次生成只用 $U$ 内的边。

一般图照 1701 第 3 节先按整数下界 $d$ 取边并拆分到度数介于 $d$ 和 $2d$ 之间，副本数 $N\le2n$。生成可投回。规划清单时，以 $U$ 表示当前未知集，$x=|U|/N$。若 $x\le d^{-3}$，剩下的全取作种子。否则取
$$
                              a=d x^{1/8}.
$$
* 若 $U$ 内有至少 $a|U|/8$ 条边，用引理及 (4)，将这次从所选子图独立生成的顶点移出 $U$。
* 否则执行一次通常的两邻居更新。仍未知的每个顶点在更新前的 $U$ 内至少有 $d-1$ 个邻居，故新的未知比例至多 $x^{9/8}/2$。这类更新总数为 $O(1+\log\log(4d))$。

第一类选择可以有很多批。每个所选子图都只需最小度下界 $D$ 的内部递归。先从第零轮起并行完成所有递归，再**同时执行所有第一类传播**，只花 $O(1+\log\log(4d))$ 轮，因为每批都在自己的 $U$ 内独立生成。最后按顺序执行第二类更新。由单调性，此时每一次更新都能覆盖原计划中相应的一次。

对相对 $n/d^3$ 的费用上界 $F$，考察一个第一类批次，有
$$
        \frac B{D^3}\le \frac{C A}{\theta^2 a^3}
                  =\frac{C A}{d^3}x^{-5/8}.
$$
因为 $x$ 减少 $A/N$，对各不交的减少区间积分 $t^{-5/8}$ 得 $\sum A x^{-5/8}\le 8N/3$。故对费用及轮数上界 $H$ 有
$$
 \begin{aligned}
 F(d)&\le 2+C\max_{D\le d^{3/4}}F(D),\\
 H(d)&\le C(1+\log\log(4d))+\max_{D\le d^{3/4}}H(D).
 \end{aligned}
$$
有界度数直接全取，迭代得 (1)。$\square$

<a id="english"></a>

# Growing short neighborhoods from the smallest dense subgraphs

**Theorem.** Every simple bipartite graph with two secant representations, $n$ vertices and minimum degree at least $d\ge2$ admits the simultaneous bounds (1) for generating the whole graph with two known neighbors required.

**One selection.** For large $d$ take $d^{5/8}/2\le a\le d$, $\theta=a/d$ and a graph $U$ with $u$ vertices, maximum degree at most $2d$ and at least $au/8$ edges. Set $r=a^{1/4}$, $D=\lfloor c_0a/r\rfloor$, $K=\lfloor c_1\theta r^3\rfloor$ with small positive constants. Then $\theta r^3\gtrsim d^{3/32}$. Repeatedly choose a nonempty induced subgraph $P_i$ of **minimum cardinality** subject to minimum degree at least $D$, removing it before the next choice. Stop when none remains. Let $U_i$ be the graph just before choosing $P_i$.

Propagate independently from each $P_i$ in the original $U$. Let $I_t(v)$ be the indices reaching $v$ by round $t$. Call an incoming edge from $w$ effective at $(v,t)$ if $I_t(w)\not\subseteq I_{t+1}(v)$. For $L=\lceil C_0(1+\log\log(4d))\rceil$, we claim that either at least $\theta u/10000$ vertices have at least $K$ indices at time $L$, or at least that many vertices each have some time $t<L$ with $K$ effective incoming edges.

First, any nonempty $W$ in $U_i$ spanning at least $b|W|$ edges with $b\ge C_1D$ satisfies (2). The incidence bound gives $|W|\gtrsim b^3$. The [cut of 1686](1686_a_cubic_seed_bound_for_two_sided_secant_incidence_graphs.md#main) at parameter $R_0=\delta b/D$ retains a constant fraction for sufficiently small fixed $\delta$ and large $C_1$. A block has $\gtrsim b|W|/R_0^4$ edges on at most $C|W|/R_0^3$ vertices. Peeling below $D$ leaves a nonempty graph, proving (2) by minimality.

For each fixed $(v,t)$, assign each effective incoming edge an index in the specified difference. These indices are distinct because any repeated index would reach $v$ in the next round. If both alternatives fail, delete both exceptional vertex sets, then any edge effective at any time $t<L$ in either direction. This loses at most $4au/10000+LKu$ edges. Since $LK=o(a)$, the remaining graph $J$ has at least $au/10$ edges. Along every remaining oriented edge from $w$ to $v$, $I_t(w)\subseteq I_{t+1}(v)$ for every $t<L$. These sets are still computed in $U$.

Process $J$ in the original order. Before removing what remains of $P_i$, peel below degree $a/128$ to get $J_i\subseteq U_i$, then remove $B_i=P_i\cap V(J_i)$. One final peeling leaves nothing since $D<a/128$ and the unselected remainder has no nonempty subgraph of minimum degree $D$ or more. Peeling costs at most $au/128$ edges in total. The degree cap now implies (3).

In $J_i$ take ordinary balls $W_t$ of radii $t$ around nonempty $B_i$, with sizes $w_t$. The next ball spans at least $aw_t/256$ edges. If $b=aw_t/(256w_{t+1})\ge C_1D$, apply (2) to get $w_{t+1}\gtrsim (r^3|B_i|)^{1/4}w_t^{3/4}$. Otherwise $w_{t+1}\gtrsim r w_t$, which also suffices. Iterating negative logs after dividing by $r^3|B_i|$ gives $w_L\gtrsim r^3|B_i|$, at least $100K|B_i|/\theta$ for small $c_1$. Every vertex of $W_L$ has index $i$ at time $L$ by propagation along retained edges. Summing and using (3) gives more than $Ku$ memberships, impossible in $J$. This proves the claim.

Select each $P_i$ independently with probability $4/K$. In either case at least $\theta u/10000$ vertices are each reached with probability at least one half in $L$ rounds. For effective edges it suffices to hit two distinct assigned indices. The expected number $A$ reached is at least $\theta u/20000$ and the expected total size $B$ of the selections at most $4u/K$. Hence (4) holds for some outcome.

**Full schedule.** As in [1701](1701_disjoint_dense_subgraphs_and_the_labels_reaching_each_vertex.md#main), use the integer degree bound, trim and split to degrees in $[d,2d]$, with $N\le2n$ copies and lists projecting back. Plan batches on the unknown set $U$ of fraction $x=|U|/N$. At $x\le d^{-3}$ take all remaining vertices as seeds. Otherwise use $a=dx^{1/8}$. If $U$ spans at least $a|U|/8$ edges, apply (4) inside $U$ and remove the vertices reached. Otherwise perform one ordinary update. Each vertex remaining then has at least $d-1$ neighbors in the previous $U$, so the new fraction is at most $x^{9/8}/2$. Only $O(1+\log\log(4d))$ ordinary updates occur.

All selected subgraphs over all batches have internal recursive schedules. Run them in parallel from time zero, then run all first-type propagations simultaneously, since they use only their respective unknown sets. Perform the ordinary updates at the end in order. Monotonicity guarantees everything in the plan is reached.

Each first-type batch has $B/D^3\le C A x^{-5/8}/d^3$. The disjoint intervals of length $A/N$ ending at $x$ give $\sum A x^{-5/8}\le N\int_0^1t^{-5/8}\,dt=8N/3$. This proves the final recurrences in Section 3 for the seed cost relative to $n/d^3$ and the round count. Iterating with $D\le d^{3/4}$ yields (1). $\square$
