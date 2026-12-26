# 1692　割线图按度数平方反比生成时可以去掉对数因子

2026-12-26 UTC · 手册第 2 问 · [指定叶](1689_prescribed_leaves_in_binary_trees_without_four_cycles.md#main) · [跨层切割](1690_a_single_logarithm_in_the_cubic_seed_bound_up_to_iterated_logs.md#main) · [有限核验](../experiments/handbook_20261223/compressed_witnesses_and_rank_blocks.py) · [English proof](#english)

<a id="main"></a>

## 1　三步路不集中和二叉树重叠

**定理 1。** 简单无四圈二分图最小度至少 $d\ge2$，顶点数 $n$，任意两侧子集大小 $u,v$ 之间边数至多 $C((uv)^{2/3}+u+v)$。则至多 $O_C(n/d^2)$ 个种子在 $O_C(\log(2d)(1+\log\log(4d)))$ 轮内用两邻居规则生成全图。由 1303，单向割线图已满足条件。此处用到了额外的关联上界。

可取 $d$ 为充分大的整数。先为每个顶点保留任意 $d$ 条边，取并。每个顶点把留下的邻边分成大小在 $[d,2d)$ 的组，每组使用一个副本，边不复制。副本总数至多 $2n$，仍无四圈且继承关联上界，因副本集投回的顶点数只会减少，边单射。生成清单也可投回，每个顶点的两个邻居原像必不同。以下在度数均在 $[d,2d)$ 的图中工作。

令 $M=2^k\in[\log_2 d,2\log_2 d)$。从根出发嵌入深 $k$ 的有序满二叉树，每条父子边独立按简单随机游走转移，暂允许重复。称一次结果合格，若

1. 嵌入单射；
2. 在同一深度，不是兄弟的不同位置的像没有公共邻居；
3. 每段沿树向下的三条边，两端之间在图中至多有 $d^{1-\epsilon}$ 条简单三步路，取 $\epsilon=1/8$。

按度数正比取根，失败概率为 $O_C(M^2 d^{-1/3})$。事实上，单射失败概率至多 $4M^2/d$。由可逆性，树上任何定向简单路径的像服从平稳随机游走。给定起点和大小为 $b$ 的终点集，简单三步路的条数至多
$$
                 C'((d^2b)^{2/3}+d^2+b).                            \tag{1}
$$
前两步的终点集大小至多 $4d^2$，且由无四圈，前两步由该终点决定，再计最后一条边即可。对第二项禁例，路径长至少四，先走到余三步，最终只许落在与原起点有共同邻居的至多 $4d^2$ 个顶点。用 (1) 除以 $d^3$ 即得 $O_C(d^{-1/3})$，已另计非单射。对第三项，固定三步起点后，超过门槛的终点总数由 (1) 至多 $O_C(d^{1+3\epsilon})$，代回 (1) 给出 $O_C(d^{2+2\epsilon})$ 条路。求和得证。因此除 $O_C(n d^{-1/4})$ 个根外，条件于任一根合格概率至少一半。

## 2　压成完整子树，再按链计数

固定这样的根和第一份合格嵌入，叶像集为 $F$。取第二份独立嵌入，条件于合格，叶像集为 $F'$。我们证明对每个 $1\le l\le M$ 有
$$
                  \mathbb E { |F\cap F'| \choose l}
                             \le (C_1/d^2)^l .                       \tag{2}
$$
选定第二棵树中要求落入 $F$ 的 $l$ 个叶。将这些位置分为 $t$ 棵极大完整子树，允许单叶。由第一份的条件 2 及无四圈，从底向上每一对兄弟必须落到第一棵树的一对兄弟上，且父也落到第一棵树的相应父位置。因此含 $a$ 个叶的完整子树只有至多 $M 2^{a-1}$ 种指定像，因各内节点可换左右。指定位置集本身可由这 $t$ 个子树根给出。故对固定的 $l,t$，合计至多
$$
                              (2M^2)^t\,2^l                          \tag{3}
$$
种情况。

若指定了整棵树，有 $2M-2$ 次唯一选择。否则沿 1689 给每个完整子树内的边、进入其根的边、以及进入其父的边收费，原树根没有进入边。合计至少 $2l-1$ 条边，若子树根都在第二层或更深则有 $2l$ 条。把这 $t$ 个互异的父位置看成原树的诱导森林。每个父位置至多有一个孩子还在其中，因为另一个孩子已经是完整子树的根。故森林是若干条链，每条至多 $k$ 个位置。

对每条链的顶端父位置 $P$，若它的深度至少二，可多用进入其父的一条边。两条链顶若争用同一条边，保留一个。所用附加边原来未收费，因链顶的父不在森林内，也不在完整子树中。所得 $q$ 条互异附加边满足 $q\ge t/(2k)-2$。若所有链顶深度至少二，则 $q\ge t/(2k)$。否则至少有一棵完整子树含 $M/4$ 或更多叶。

每条附加边与紧接着进入 $P$ 及其指定孩子的两条边组成三步。首点已知，末点指定，合格结果至多有 $d^{1-\epsilon}$ 种走法，故相对于原来两次唯一选择的上界 $d^{-2}$ 再省 $d^{-\epsilon}$。各三步边不重，可在起点已知时一次暴露这三步，侧枝留待以后。其余双步仍按已知祖父、指定孩子和无四圈作唯一选择，完整子树内部逐条暴露。未收费边无须限制。条件于合格至多再乘二。

因此每个指定的概率至多 $2 d^{-2l} d^{-\epsilon t/(2k)}$，容许在 $l\ge M/4$ 时再乘 $d^{2+2\epsilon}$，整树情形也包括在内。因为 $k=O(\log\log d)$，$(2M^2)d^{-\epsilon/(2k)}\le 1/2$ 对充分大的 $d$ 成立。对 (3) 求和，在 $l\ge M/4$ 时用 $d^{2+2\epsilon}\le 2^{(8+8\epsilon)l}$，得到 (2)。

## 3　用小概率生成

独立以 $p=4C_1/d^2$ 取点。仍用 1689 的二阶矩，但只用合格嵌入。由 (2)，二阶矩比至多 $\sum_{l=0}^M(C_1/(pd^2))^l\le4/3$。故每个合格率达半的根在 $k$ 轮内生成的概率至少 $3/4$。每批只抽未知顶点，作 $\lceil 2\log_2 d\rceil$ 批，种子期望为
$$
          O_C\big(p n(1+d^{-1/4}\log d)\big)=O_C(n/d^2).
$$
剩余未知顶点期望至多 $O_C(nd^{-1/4})$。从此刻起仍只抽未知顶点，对全图使用 1689 第 2 节的逐批论证，不限制根。条件于现有未知集 $U$，期望成本 $O(|U|\log^2 d/d^2)$，包括末尾全取。合计仍满足要求。把一次实现的全部种子移到第零轮即可。$\square$

## 4　所有层共用一份割边费用

沿用 1690 的符号和假设。其式 (1)、(2) 可分别改成
$$
\begin{array}{ll}
        S\le C(v/d^3) Z,& h\le C ZY^2,\\[2mm]
        S\le C\Delta^{-3}D_0,& h\le C(D_0Y_0^2+\ell).
\end{array}                                                         \tag{4}
$$
在度数下界小于 $2t_0$ 的基本情形和可用链底层用定理 1，去掉种子费用的 $Y^2$。其余归纳仍用 1690 式 (6)。

在同一次调用的每个层上统一取 $\lambda_j=\epsilon_0/Z$，$\epsilon_0$ 为 1690 式 (5) 的小常数。每条边在每级只有一个块名，沿自顶向下的分组和切割，它所在的边集一直嵌套。故第 1690 篇第 1 节的体积对数收费直接沿**所有层**望远镜求和，每个边端合计至多 $2\epsilon_0$。剥离费用和根的估计不变，门槛只会更小。

沿任一递归路径，在编号 $j$ 的父块因小子块重启时，传入 $d'=a_{j-1}/4<t_{j-1}$。所有调用共用初始的 $Z$ 和同一数列 $t_i$。因此下一次调用中要生成的非底层最高编号严格小于 $j$。同一次调用中只在所走的链上生成，故全路径实际经过的非底层总数为 $O(Y)$。每层依第 1690 篇第 1 节只用 $O(ZY)$ 轮，基本情形的轮数也足够。并行取最慢路径得到 (4) 第一行，第二行再按该篇定理 2 得到。$\square$

<a id="english"></a>

## Inverse-square seed cost without logarithms for secant graphs

**Theorem 1.** Let a simple bipartite graph be four-cycle free, of minimum degree at least $d\ge2$, with at most $C((uv)^{2/3}+u+v)$ edges between any two sets of sizes $u,v$ on opposite sides. Some $O_C(n/d^2)$ seeds generate all vertices under the two-neighbor rule in $O_C(\log(2d)(1+\log\log(4d)))$ rounds. One secant representation suffices by 1303.

**Proof.** Take $d$ a large integer. Keep the union of $d$ chosen edges per vertex. Split each vertex into copies grouping its edges into sizes in $[d,2d)$. This gives at most $2n$ vertices. Edges project injectively, preserving the incidence bound and exclusion of four-cycles. A generating list projects back since two neighbors of a copy have different images.

Use a perfect ordered binary tree with $M=2^k\in[\log_2 d,2\log_2 d)$ leaves. Independently along each edge from parent to child use simple random walk, allowing repetitions. Require injectivity, no common neighbor between nonsiblings at the same depth, and at most $d^{1-\epsilon}$ simple three-step paths between the ends of each downward three-edge segment, with $\epsilon=1/8$.

With a degree-biased root these requirements fail with probability $O_C(M^2 d^{-1/3})$. Indeed noninjectivity costs at most $4M^2/d$. Each oriented simple path of the tree has the stationary walk law by reversibility. From a given start to a set of $b$ endpoints, simple three-step paths satisfy (1), since the first two steps have at most $4d^2$ distinct endpoints and each is determined by its endpoint. Apply the incidence bound to the final edge. For nonsiblings the tree distance is at least four. Condition up to the last three steps and require the endpoint to be among at most $4d^2$ vertices sharing a neighbor with the start. By (1) the probability for simple paths is $O_C(d^{-1/3})$. For the last requirement, from each start the number of endpoints above threshold is at most $O_C(d^{1+3\epsilon})$ by (1), hence at most $O_C(d^{2+2\epsilon})$ simple paths in total to them. This proves the estimate. All except $O_C(nd^{-1/4})$ roots have success probability at least one half.

Fix one such root and a successful first embedding with leaf images $F$. For a second independent embedding conditioned on success, with leaf images $F'$, we claim (2). Prescribe $l$ positions of its leaves to land in $F$. They split into $t$ maximal complete subtrees, singletons allowed. By the first embedding's nonsibling condition and absence of four-cycles, each pair of children maps to a sibling pair in the first tree, forcing their parent's image there. Inducting upwards, a subtree on $a$ leaves has at most $M 2^{a-1}$ possible assignments, allowing child swaps. Its position is specified by its root. Over all choices the count is bounded by (3).

If all leaves are specified, $2M-2$ choices are forced. Otherwise charge the edges inside complete subtrees and the incoming edges of their roots and of the parents of these roots as in 1689. There are at least $2l-1$ charges, and $2l$ unless a complete subtree starts at depth one. Those $t$ distinct parents form an induced forest of chains of length at most $k$ in vertices. Each has at most one child in the forest. For a chain top $P$ at depth at least two, add the edge entering its parent. Keep just one when two chain tops request the same edge. These edges were uncharged. Their number $q$ is at least $t/(2k)-2$, and at least $t/(2k)$ if every chain top is at depth at least two. Otherwise some subtree contains at least $M/4$ leaves.

Expose each added edge together with the following two edges entering $P$ and its specified child. Given the start and prescribed end, at most $d^{1-\epsilon}$ simple paths are permitted in a successful embedding. This saves $d^{-\epsilon}$ beyond the two unique choices. The three-step segments are edge disjoint. Expose each from its known start before its side branches. Other charged pairs use the prescribed child and known grandparent, and internal prescribed edges are forced. Conditioning on success costs at most two. Thus each assignment costs at most $2 d^{-2l}d^{-\epsilon t/(2k)}$, allowing a factor $d^{2+2\epsilon}$ when $l\ge M/4$, which includes the full tree. Now $(2M^2)d^{-\epsilon/(2k)}\le1/2$ for large $d$, and $d^{2+2\epsilon}\le2^{(8+8\epsilon)l}$ in the exceptional range. Summing (3) proves (2).

At sampling rate $p=4C_1/d^2$, use Section 2 of 1689 on successful embeddings only. The second moment ratio is at most $\sum_{l=0}^M(C_1/(pd^2))^l\le4/3$ by (2). Each nonexceptional root is generated with probability at least $3/4$ in $k$ rounds. Sample only unknown vertices for $\lceil2\log_2 d\rceil$ batches. This costs $O_C(p n(1+d^{-1/4}\log d))$ in expectation and leaves expected size $O_C(nd^{-1/4})$. For the remaining set $U$, run the unrestricted batches of 1689 on the whole graph, again sampling only unknown vertices. The additional conditional expectation is $O(|U|\log^2 d/d^2)$ including the final remainder. Move all seeds to time zero. $\square$

**Improved bounds (4).** Use Theorem 1 at both base cases of 1690, removing $Y^2$ from the seed count. In each invocation take $\lambda_j=\epsilon_0/Z$ at every level, with the same small constant $\epsilon_0$ as in (5) of 1690. The edge sets containing a surviving edge remain nested across levels, so the logarithmic charges of Section 1 of 1690 telescope across all levels together to at most $2\epsilon_0$ per edge end. Peeling is unchanged and thresholds only decrease.

On a recursive path, restarting at a parent of index $j$ passes $d'=a_{j-1}/4<t_{j-1}$. All calls use the same initial $Z$ and scale sequence. The largest nonbottom index in the next call is strictly below $j$. Hence the total number of nonbottom levels actually ascended on a path is $O(Y)$. Each takes $O(ZY)$ rounds, with the terminal call within the bound. This proves the first line of (4). Apply Theorem 2 of 1690 as before for the second. $\square$
