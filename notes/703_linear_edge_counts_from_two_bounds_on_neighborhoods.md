# 703　只估两边的并邻域，就能线性控制相交图

2026-12-19 · [English proof](#english) · [可反选子集](702_a_hidden_second_scan_controls_neighborhoods_of_all_subsets.md#main)

<a id="main"></a>

## 1　小集合的邻域约束

设简单二部图的两部大小各至多 $M\ge1$。对任意一部的任意非空子集 $X$，假定
$$
              |\Gamma(X)|\le C |X|\log(\mathrm e M/|X|)+Z        \tag{1}
$$
其中 $Z\ge0$，$C\ge1$，$\Gamma$ 取另一部所有邻点的并。

**定理 1。** 图的总边数为 $O_C(M+Z^2)$。更精确地，任意 $u\ge1$ 个顶点所诱导的边数都为
$$
                 O_C\big(u\log(2\mathrm e M/u)+Z^2\big).        \tag{2}
$$

**证明。** 任一子图仍满足 (1)。设某非空子图最小度为 $d\ge1$，两部大小 $x\le y$，故 $d\le x$。在小部均匀无放回取 $k=\lceil x/d\rceil$ 个顶点。大部任一点不被覆盖的概率至多 $(1-d/x)^k\le e^{-1}$。于是
$$
 (1-e^{-1})y\le Ck\log(\mathrm e M/k)+Z
         \le (2C y/d)\log(\mathrm e M d/y)+Z .                   \tag{3}
$$
末步先用 $x/d\le k\le2x/d$，再用 $v\log(\mathrm e M d/v)$ 在 $v\le M$ 上不减。

若子图顶点数 $v=x+y>C_0 Z$，取 $C_0=4/(1-e^{-1})$，可吸收 (3) 中的 $Z$。得到
$$
             d\le C_1\log(2\mathrm e M d/v)
             \quad\Longrightarrow\quad
             d\le C_2\log(2\mathrm e M/v).
$$
因为 $C_1\log d\le d/2+O_C(1)$，且 $\log(2\mathrm e M/v)\ge1$。最小度为零时末式当然成立。

从给定的 $u$ 个顶点开始，只要剩余数 $v>C_0 Z$ 就删一个最小度顶点。被删的边总数至多
$$
                   C_2\sum_{v=1}^u\log(2\mathrm e M/v)
                       \le C_3 u\log(2\mathrm e M/u).
$$
余下的简单图至多有 $O(Z^2)$ 条边。得 (2)，取全图即得第一项结论。$\square$

<a id="directed"></a>

## 2　从两个方向报告同一条边

给一批有向边，每个有序对只用一次。将出发端和到达端分别放在二部图的两份顶点中。若一个方向上每个出发端占有 702 的一个不同失败位置，出邻域包含在相应 $N_i$ 中，另一方向上到达端和入邻域也满足同一条件，则有
$$
       \#\{\text{边}\}\le C(h+1+Z_1^2+Z_2^2)                    \tag{4}
$$
只要两次主扫描各用至多 $h$ 轮。确实两边的失败数至多 $Ch+Z_1$ 和 $Ch+Z_2$。在 (1) 取 $M$ 为这两个上界与一的最大值，$Z=Z_1+Z_2$。去掉无边的点即可用定理 1。

两次扫描可以在不同直线上，也可以查同一份随机标签。只要每次各自给出 (1)，不要求联合独立。反过来，单个点最多有 $O(\log M+Z)$ 个邻居，只用单点估计再相加会丢掉一个对数。

<a id="english"></a>

## English proof

Suppose a simple bipartite graph has at most $M\ge1$ vertices per side. For every nonempty subset $X$ of either side suppose
$$
                   |\Gamma(X)|\le C|X|\log(\mathrm e M/|X|)+Z
$$
with $Z\ge0$ and $C\ge1$. Then any $u\ge1$ vertices induce $O_C(u\log(2\mathrm e M/u)+Z^2)$ edges. In particular the graph has $O_C(M+Z^2)$ edges.

The hypothesis passes to subgraphs. In a subgraph of minimum degree $d\ge1$ with part sizes $x\le y$, choose $k=\lceil x/d\rceil$ vertices uniformly without replacement from the smaller part. Each vertex of the larger part is missed with probability at most $(1-d/x)^k\le e^{-1}$. Hence
$$
   (1-e^{-1})y\le Ck\log(\mathrm e M/k)+Z
               \le (2C y/d)\log(\mathrm e M d/y)+Z .
$$
Use $x/d\le k\le2x/d$ and monotonicity of $v\log(\mathrm e M d/v)$ for $v\le M$. When $v=x+y>4Z/(1-e^{-1})$, absorb $Z$ to get $d\le C_1\log(2\mathrm e M d/v)$. Since $C_1\log d\le d/2+O_C(1)$ this gives $d\le C_2\log(2\mathrm e M/v)$, which also holds for degree zero. Delete a minimum-degree vertex repeatedly while above the threshold. Summing over $1\le v\le u$ gives $O_C(u\log(2\mathrm e M/u))$. The remaining graph has $O(Z^2)$ edges.

For directed edges use a copy of each source on one side and a copy of each target on the other. Suppose each source is assigned a distinct main failure in one scan of Note 702 and its outgoing neighbors belong to the corresponding auxiliary list. Suppose the same holds for targets and incoming neighbors in a second scan. For at most $h$ rounds each, use $M=\max(1,Ch+Z_1,Ch+Z_2)$ and $Z=Z_1+Z_2$ after discarding isolated vertices. Thus the number of edges is $O(h+1+Z_1^2+Z_2^2)$. The scans may use different lines and the same random labels. No independence between them is needed.
