# 1934　三分之二的分组门槛在真实平面点线图上已经最优

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [覆盖上界](1933_two_neighbor_generation_from_groups_below_two_thirds.md#main) · [同一图的通常生成](1709_sharp_simultaneous_seed_and_round_bounds_for_two_sided_secant_graphs.md#main) · [有限核验](../experiments/handbook_20261223/grouped_closures_and_coordinate_assignments.py) · [English proof](#english)

<a id="main"></a>

## 1　每个小组可以有接近行长那么多点

**定理。** 给 $0<\delta<1$。有真实整数点线关联图，两侧各 $\Theta(m^3)$ 个顶点，各度均为 $\Theta(m)$。其点可分成至多 $\lceil m^{2+\delta}\rceil$ 组。对任意固定正整数 $C,t$，从任意 $C$ 组点出发，按 [1933](1933_two_neighbor_generation_from_groups_below_two_thirds.md#main) 规则更新 $t$ 轮后，两侧已知顶点总数至多
$$
                               m^{1-\delta+o(1)} .                  \tag{1}
$$
同一列划分可供所有固定 $C,t$ 使用。故在平衡图上，即使原点、线真的关联，按主幂也不能提高 1933 的覆盖门槛。这个例子只检验分组引理，没有弱网问题要求的后来弯曲。

取整数点 $1\le x\le m,\ 1\le y\le3m^2$，整数直线 $y=sx+b$，$1\le s\le m,\ 1\le b\le m^2$。共有 $m^4$ 次关联，最大度至多 $m$。反复删度低于 $m/8$ 的点或线，因两侧顶点总数 $4m^3$，保留至少半数关联，得到所需度数与规模。关联上界 (1) 见 [1933](1933_two_neighbor_generation_from_groups_below_two_thirds.md#main) 中的假设，在此由 [397](397_ordering_parallel_chains_for_unbalanced_incidence_bounds.md#main) 给出。

<a id="merges"></a>

## 2　固定个起点能合并的方式

令 $W_R$ 为整数窗口内全关联图，点满足 $|x|\le Rm,\ |y|\le Rm^2$，线满足 $|s|\le Rm,\ |b|\le Rm^2$。记 $D_t(A)$ 为点集 $A$ 在当前图中更新 $t$ 轮后的两侧顶点。任意两个同侧顶点至多有一个共同邻居，故 $|A|\le k$ 时有 $|D_t(A)|\le C_{k,t}$。从初值 $k$ 迭代 $u\mapsto u+u^2$ 即可。

在当前窗口中，称一个点集可以合并，若它是单点集，或能分成两个可以合并的非空集 $A,B$，并有 $D_t(A)$ 和 $D_t(B)$ 中的一对顶点在图中距离至多二。此定义及可达关系对扩大窗口单调。

**引理。** 固定 $k,t,R$，在 $W_R$ 内可以合并的 $k$ 点集有 $O_{k,t,R}(m^{2k+1})$ 个。再给任意一个点或线 $v$，要求 $v\in D_t(A)$ 时，至多有 $O_{k,t,R}(m^{2k-2})$ 个。

**证明。** 对 $k$ 归纳，每次先证无指定顶点的界，允许所有固定 $R$。$k=1$ 时由总点数即可。设最后一次合并两边大小为 $l$ 和 $k-l$。先取第一边，有 $O(m^{2l+1})$ 种。其更新集大小有界，到它距离不超过二的顶点至多 $O_R(m^2)$ 个。选一个作为第二边更新集内的指定顶点，归纳假设给 $O(m^{2(k-l)-2})$ 种第二边。三者相乘并对 $l$ 求和即得第一界。

现在将所给顶点平移到 $\Omega(m^3)$ 个不同位置。对点用
$$
              (x,y)\mapsto(x+u,y+v_0),
           \qquad (s,b)\mapsto(s,b+v_0-su).
$$
对线用
$$
              (x,y)\mapsto(x,y+ux+v_0),
           \qquad (s,b)\mapsto(s+u,b+v_0).
$$
均取整数 $1\le u\le m,\ 1\le v_0\le m^2$，窗口至多扩大到 $W_{2R+2}$，全部旧的关联与更新保留。由刚证的第一界及更新集大小上界，扩大窗口内的点集与其指定可达顶点的对数为 $O(m^{2k+1})$。原来每个带给定顶点的集合贡献 $m^3$ 对且无重数，由像顶点可恢复所用变换。由此得第二界，也完成 $k=1$ 的指定顶点情形。$\square$

<a id="random"></a>

## 3　随机分组同时管所有选择

在剥完的图上给各点独立均匀取 $\lceil m^{2+\delta}\rceil$ 种颜色之一。固定 $C,t$，以概率趋于一，各色至多 $O(m^{1-\delta})$ 点。并且存在常数 $K$，使任何至多 $C$ 种颜色中都没有大小在 $[K,2K]$ 的可合并点集。确实，剥后能合并的集合在 $W_3$ 中仍能合并，故坏事件概率至多
$$
          O_{K,C,t}\left(m^{(2+\delta)C}
                       \sum_{k=K}^{2K}m^{2k+1}m^{-(2+\delta)k}\right)
            =o(1)
$$
只要 $\delta K>1+(2+\delta)C$。

从所选颜色的各点各成一组，依第 2 节的规则能合并就合并。若曾到达大小 $K$，第一次到达时至多 $2K$，已排除。故最后各组大小有界，且不同组各自的 $t$ 轮更新集之间距离大于二。全体起点在 $t$ 轮内得到的顶点均在这些更新集的并中。逐轮归纳即可，若两个已知邻居来自不同组的更新集，距离至多二，违反停止条件。同一组提供的两个邻居按相应轮数即可更新。总数至多初始点数乘 $C_{K,t}$，得到 (1)。对 $C,t$ 使用对角选择即可。$\square$

---

<a id="english"></a>

## The two-thirds covering threshold is optimal on actual planar incidence graphs

**Theorem.** For $0<\delta<1$ there are integer point-line incidence graphs with $\Theta(m^3)$ vertices on either side, all degrees $\Theta(m)$, whose points can be partitioned into at most $\lceil m^{2+\delta}\rceil$ groups as follows. For every fixed pair of positive integers $C,t$, starting with any $C$ groups and applying the rule of [1933](1933_two_neighbor_generation_from_groups_below_two_thirds.md#english) for $t$ rounds gives at most $m^{1-\delta+o(1)}$ known vertices in total. One sequence of partitions works for all fixed $C,t$. This proves sharpness in the balanced case at the level of powers. The example is for the covering lemma alone and lacks the later bending needed for weak nets.

Take integer points $1\le x\le m,\ 1\le y\le3m^2$ and lines $y=sx+b$ with integer $1\le s\le m,\ 1\le b\le m^2$. There are $m^4$ edges and maximum degree at most $m$. Peel below $m/8$. Since there were $4m^3$ vertices, at least half the edges remain. The incidence upper bound in 1933 follows by [397](397_ordering_parallel_chains_for_unbalanced_incidence_bounds.md#english).

### Merging bounded sets

Write $W_R$ for the full integer incidence graph in $|x|,|s|\le Rm,\ |y|,|b|\le Rm^2$. Let $D_t(A)$ be the vertices on both sides known after $t$ rounds from point set $A$ in the current graph. Since two same-side vertices have at most one common neighbor, $|A|\le k$ implies $|D_t(A)|\le C_{k,t}$ by iterating $u\mapsto u+u^2$ from $k$.

A point set is mergeable if it is a singleton or partitions into two nonempty mergeable sets $A,B$ with some vertex of $D_t(A)$ within graph distance two of $D_t(B)$. Mergeability and reachability persist under enlarging the window.

**Lemma.** For fixed $k,t,R$ there are $O_{k,t,R}(m^{2k+1})$ mergeable $k$-point sets $A$ in $W_R$. Requiring $v\in D_t(A)$ for a prescribed point or line $v$ leaves at most $O_{k,t,R}(m^{2k-2})$ such sets.

**Proof.** Induct on $k$, proving the unpinned bound first at each step for all fixed windows. For $k=1$ use the point count. For a last merge of sizes $l,k-l$, choose the first set in $O(m^{2l+1})$ ways. Its reachable set is bounded and has $O_R(m^2)$ vertices within distance two. Pin one of these in the reachable set of the other part and use the inductive bound $O(m^{2(k-l)-2})$. Multiply and sum over $l$.

Move the prescribed vertex to $m^3$ positions. For a point use translation $(x,y)\mapsto(x+u,y+v_0)$, inducing $(s,b)\mapsto(s,b+v_0-su)$. For a line use the shear and translation $(x,y)\mapsto(x,y+ux+v_0)$, inducing $(s,b)\mapsto(s+u,b+v_0)$. Use integers $1\le u\le m,\ 1\le v_0\le m^2$. The image fits inside $W_{2R+2}$ and retains all previous incidences and derivations. In that enlarged window the number of pairs of a mergeable set and a reachable vertex is $O(m^{2k+1})$ by the unpinned bound just proved. Each original pinned set gives $m^3$ such pairs without multiplicity since the image of the fixed vertex determines the transformation. This gives the pinned bound, including its base case. $\square$

### Random grouping

Independently color each remaining point uniformly with one of $\lceil m^{2+\delta}\rceil$ colors. For fixed $C,t$, with probability tending to one every color has $O(m^{1-\delta})$ points. Also with probability tending to one, no choice of at most $C$ colors contains a mergeable set of size in $[K,2K]$ for a sufficiently large constant $K$. A set mergeable after peeling is mergeable in $W_3$. The bad probability is at most
$$
 O_{K,C,t}\left(m^{(2+\delta)C}\sum_{k=K}^{2K}m^{2k+1-(2+\delta)k}\right)=o(1)
$$
if $\delta K>1+(2+\delta)C$.

Start the points of the chosen colors as singleton pieces and merge while possible. The first piece to reach size $K$ would have at most $2K$ points, which was excluded. The final pieces thus have bounded size and their individual $t$-round reachable sets are at pairwise distance greater than two. At each round the joint process is contained in the union of the individual processes at the same round. Indeed two neighbors used in an update cannot come from different pieces' reachable sets. The total is at most the initial point count times $C_{K,t}$. Diagonalize over $C,t$ to conclude. $\square$
