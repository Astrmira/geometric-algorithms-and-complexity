# 920　最小红行数等于各高度的分支数之和减去原行数

2026-12-19 · [English proof](#english) · [重边](828_choosing_feedback_contacts_by_a_weighted_spanning_forest.md#main) · [行列计数](835_sharp_cuttings_with_bounded_cycle_rank_after_short_blue_contacts_are_removed.md#graph) · [按组截短](872_a_cutting_bound_after_trimming_a_fixed_number_of_groups.md#main) · [实际费用](919_the_red_feedback_budget_equals_a_sum_of_unweighted_cycle_ranks_up_to_constants.md#main)

<a id="main"></a>

## 1　等式里可以不出现环

取 919 中任一确定的列图。当作一列的整组段只占一个行单位。$H_v$ 为列 $v$ 的行数，$h_e$ 为红接触 $e$ 的行数。$R_0$ 为极大行数，单点行也计。对每个正整数 $j$，按以下规则取图 $G[j]$。

* 只保留 $H_v\ge j$ 的列。
* 只保留 $h_e\ge j$ 的红接触。

记 $C_j$ 为该图的分支数，保留的孤点也算。令 $B$ 为删至森林的最少红行数。则
$$
  \boxed{\displaystyle R_0+B=\sum_{j\ge1} C_j.}                    \tag{1}
$$
证明只用 $h_e\le\min(H_u,H_v)$ 以及逐行的红配对是一条条路径。确实
$$
 R_0=\sum_v H_v-\sum_e h_e,\qquad
 \beta(G[j])=C_j-\#\{v:H_v\ge j\}+\#\{e:h_e\ge j\}.
$$
逐层环秩不受去掉低列孤点的影响，用 919 式 (2) 前的整数等式即得 (1)。$\square$

这里计数的不是最高能留几行，而是每一次**仍在场的不同分支**。例如 828 的方孔阵列在最低 $k$ 层只有一个分支，却有 $B\ge k^2$。再往上升，各条未截断的高列会彼此分离，直到各自消失。

<a id="life"></a>

## 2　每列只需一条最宽路的瓶颈

给列指定先后次序，按 $H$ 从大到小，平局任意。定义
$$
 d_v=\max_{w\text{ 在 }v\text{ 以前}}\quad
           \max_{\pi:v\leadsto w}\ \min_{e\in\pi} h_e ,
$$
空最大值取零。路可在原图中任取，允许经过排在 $v$ 之后的列。称 $H_v-d_v$ 为列 $v$ 的生存长度。则
$$
              \boxed{\displaystyle
           R_0+B=\sum_v(H_v-d_v).}                               \tag{2}
$$
在 $G[j]$ 的每一分支只数最靠前的一列。列 $v$ 被数恰当且仅当 $d_v<j\le H_v$。若有一条路的瓶颈至少是 $j$，所经各列自动保留，反向由连通性得到。按 $v$ 求和即证。等高列的各自生存长度可能改变，总和不变。

这是零维持久同调在整数高度上的分支计数。最高分支计到高度零。计算时按高度下降，先放入该层的全部列，再放入该层的红接触。两分支合并时留下较早列，以该层高度登记另一列的 $d_v$。结束时的各代表取零。同一高度内合并次序不影响答案。

<a id="test"></a>

## 3　一种局部可证的充分条件和反向检验

对 919 的任一规则，$\mathbb E R_0=O(M)$。所以红费用在总预算内的充要条件为
$$
                \mathbb E\sum_v(H_v-d_v)=O(M).                    \tag{3}
$$
这只对 919 的特定红开缝目标声称等价。

若对每列给出 $0\le b_v\le H_v$，使 $b_v<H_v$ 时能走到某个更早的列，且沿路每道接触都至少有 $H_v-b_v$ 行，则 $H_v-d_v\le b_v$。各路可以互相穿过或反复使用同一接触，只需 $\mathbb E\sum_v b_v=O(M)$。反向，若一个顶点集含 $v$、不含更早的列，且它的全部外出接触都至多有 $H_v-b_v$ 行，则 $H_v-d_v\ge b_v$。

也可按尺度检验。写 $U_s=\#\{v:H_v-d_v\ge s\}$。逐份样本有
$$
      \sum_v(H_v-d_v)\ \le\ \sum_{k\ge0}2^k U_{2^k}
                          \ \le\ 2\sum_v(H_v-d_v).
$$
每个正整数 $t$ 所贡献的等比和在 $[t,2t)$ 内。故若某类输入的 (3) 失败，必有归一化加权尾和无界。不能由此推出某一个尺度本身就有无界的归一费用。

<a id="english"></a>

## English proof

For any fixed column graph of 919 count a grouped segment as one column. Give vertices their column heights $H_v$ and edges their contact heights $h_e$. Write $R_0$ for the number of maximal rows including singletons and $B$ for the minimum total height deleted to obtain a forest. At level $j\ge1$ retain vertices and edges of height at least $j$. Count the components $C_j$ of this graph, including retained isolated vertices. The identity $R_0+B=\sum_j C_j$ follows by summing Euler's formula at each level. Indeed $h_e$ does not exceed either incident vertex height, deleting low isolated vertices preserves cycle rank, the sum of the ranks equals $B$ by 919, and counting vertices minus edges on each row path gives $\sum_v H_v-\sum_e h_e=R_0$.

Order vertices by decreasing height, with arbitrary tie breaking. Let $d_v$ be the maximum bottleneck edge height on a path from $v$ to any earlier vertex, zero if none. Paths may pass through later vertices. At level $j$, count just the earliest vertex of each component. Vertex $v$ is counted precisely for $d_v<j\le H_v$, since all vertices on a path of bottleneck at least $j$ also have height at least $j$. This proves (2). Equivalently, process levels downwards, inserting vertices before edges at each level. Upon a merge keep the earlier representative and give the other representative the current death height. Final representatives have death height zero. This is the integer component count of zero-dimensional persistence with surviving components counted down to zero.

As $\mathbb E R_0=O(M)$, condition (3) is equivalent to the desired red budget in 919. A path to an earlier vertex of bottleneck at least $H_v-b_v>0$ gives the upper bound $H_v-d_v\le b_v$. Such paths may reuse the same edges without restriction. A set containing $v$ and no earlier vertex with all outgoing edges of height at most $H_v-b_v$ gives the reverse bound. Both statements take $0\le b_v\le H_v$, with the upper bound automatic for $b_v=H_v$. The dyadic test in §3 follows by summing powers of two up to each positive lifetime. An unbounded normalized sum need not concentrate at a single scale.
