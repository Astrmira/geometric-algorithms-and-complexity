# 828　怎样挑选切口，以及只沿红接触打开的限制

2026-12-19 · [English proof](#english) · [抽薄](582_a_logarithmic_cost_for_each_independent_blue_contact.md#main) · [补线](820_extending_the_column_tree_bound_to_broken_cycles.md#main) · [实际负担](826_a_cutting_bound_by_the_actual_load_on_a_feedback_set.md#main) · [两类直线](827_the_sharp_three_dimensional_bound_with_bounded_cycle_rank_per_component.md#main)

<a id="main"></a>

## 1　各个费用阈值上剩多少独立环

固定 826 的原图 $G=(V,E)$。给每条边非负费用 $l_c$，写
$$
 G_t=(V,\{c:l_c>t\}),\qquad
 \beta(G_t)=|E(G_t)|-|V|+\#\{\text{连通分支，含孤点}\}.
$$
则
$$
 \min_{F:\,G-F\ \text{为森林}}\ \sum_{c\in F}l_c
                          =\int_0^\infty\beta(G_t)\,dt.          \tag{1}
$$
按费用从大到小保留不会成环的边，打开其余边。每一完整费用档结束时，所保留的边在该阈值子图上构成生成森林。因为被拒的边两端在拒绝时已连通，之后仍连通。因此同一份选择同时达到每一阈值必须打开的边数下界 $\beta(G_t)$。对阈值积分即得 (1)，重边及零费用均适用。

特别地用 $l_c=L(c)$，只要对原抽样有
$$
                    \int_0^\infty\mathbb E\beta(G_t)\,dt=O(N)    \tag{2}
$$
就得到 826 的目标阶。例子是 $\mathbb E\beta(G_t)\le C N(1+t)^{-1-\delta}$，固定 $\delta>0$。积分用非负性换序。

<a id="dual"></a>

## 2　如果要求每条路径的期望损失都有界

取 827 的非空路径表，或另取任意有限路径族。对路径概率分布 $\lambda$ 令 $l_c(\lambda)=\sum_{\pi\ni c}\lambda_\pi$，以此定义 $G_t(\lambda)$。有
$$
        \min_{\mathcal D}\max_\pi\mathbb E_{F\sim\mathcal D}|\pi\cap F|
          =\max_{\lambda}\int_0^1\beta(G_t(\lambda))\,dt.        \tag{3}
$$
左侧在所有可行切口集的分布中取最小值。若路径表为空，两侧约定为零。

给出证明。每个可行 $F$ 给一个向量 $(|\pi\cap F|)_\pi$，其凸包 $K$ 正是期望向量的集合。若 $K$ 与所有分量至多 $k$ 的闭下方盒不交，取最近点 $x\in K$ 及 $y_\pi=\min(k,x_\pi)$。沿 $K$ 中的线段向任一 $u\in K$ 微移，得 $(x-y)\cdot(u-x)\ge0$。用非负且非零的 $x-y$ 按分量和归一化得 $\lambda$，使 $\lambda\cdot u\ge\lambda\cdot x>k$。反向，若盒内有点，则每种 $\lambda$ 都可在该点取至多 $k$。这证明有限极小极大等式。固定 $\lambda$ 后对纯选择最小化，用 (1) 得 (3)。

(2) 只测试原费用。(3) 同时应付所有路径分布。两者都只针对这种打开方式。

<a id="limit"></a>

## 3　一排方孔已足以阻挡纯计数

用整数单位方格。取 $2k+1$ 列，高 $3k$，其中 $k\ge2$。偶数列 $0,2,\ldots,2k$ 完整。奇数列 $2i+1$ 去掉第 $k+\sigma(i)$ 行的一只方格，行从零计，$\sigma$ 为 $0,\ldots,k-1$ 的任一排列。剩余的竖直连续段是原列，长度至少 $k$。小边总周长
$$
                      P=2(2k+1+3k)+4k=14k+2 .
$$
原图有 $3k+1$ 个顶点、$4k$ 条边，恰由 $k$ 个只在相邻偶数列共用顶点的四环串成。每条接触长度至少 $k$，所以即使只取 $l_c=|c|$，(1) 也至少为 $k^2$。只看最下和最上两条完整行，其路径合起来恰将所有边分为两份，故任意随机打开至少有一条期望穿越数不小于 $k/2$。每环独立等概率开一条边，在这两条路径上恰达 $k/2$。

这是**抽象方格**的限制。它说明周长、直通性和所有简单环都只有四边，合在一起也推不出 (2) 或常数的 (3)。没有证明这样的阵列在三维抽样中频繁出现，也没有给出手册问题的反例。允许横向补线、换方向或合并处理多个环时，费用可以改变。

<a id="english"></a>

## English proof

### 1. Choosing a feedback set

For any nonnegative costs $l_c$ on the original contact graph $G$ put $G_t=(V,\{c:l_c>t\})$ and $\beta(G_t)=|E(G_t)|-|V|+\#\mathrm{components}(G_t)$ including isolated vertices. Then
$$
 \min_{F:\,G-F\ \text{acyclic}}\ \sum_{c\in F}l_c
                         =\int_0^\infty\beta(G_t)\,dt.           \tag{1}
$$
Process edges in decreasing order of cost, keeping an edge whenever it creates no cycle. After a tied group has been processed the retained edges span every component seen so far, since endpoints of rejected edges were already connected. Thus the same choice meets every threshold lower bound $\beta(G_t)$ on the number of deletions. Integrate over thresholds. Parallel edges and zero costs are allowed.

For $l_c=L(c)$ it suffices by Note 826 that
$$
                    \int_0^\infty\mathbb E\beta(G_t)\,dt=O(N).   \tag{2}
$$
For example a bound $CN(1+t)^{-1-\delta}$ on the expected cycle rank suffices for fixed $\delta>0$. Nonnegativity allows exchange of the integrals.

### 2. Expected crossings on every path

For a probability distribution $\lambda$ on the paths of Note 827 or any finite family of simple paths set $l_c(\lambda)=\sum_{\pi\ni c}\lambda_\pi$ and use the resulting $G_t(\lambda)$. Then
$$
        \min_{\mathcal D}\max_\pi\mathbb E_{F\sim\mathcal D}|\pi\cap F|
          =\max_{\lambda}\int_0^1\beta(G_t(\lambda))\,dt.        \tag{3}
$$
The minimum is over distributions on feasible feedback sets. An empty path table has value zero by convention.

Let $K$ be the convex hull of the vectors $(|\pi\cap F|)_\pi$. If it misses the closed box of vectors bounded above by $k$ in every coordinate, choose a closest pair $x\in K$, $y_\pi=\min(k,x_\pi)$ in the box. Moving along a segment towards any $u\in K$ gives $(x-y)\cdot(u-x)\ge0$. Normalize $x-y$ by its positive coordinate sum to obtain a probability distribution $\lambda$ with $\lambda\cdot u\ge\lambda\cdot x>k$. Conversely an intersection point has value at most $k$ under every $\lambda$. This proves the minimax equality. For fixed $\lambda$ minimize over pure choices and use (1). The test (2) uses the actual costs, whereas (3) takes all path distributions.

### 3. An obstruction in abstract grids

Take $2k+1$ columns of height $3k$, $k\ge2$, with zero-based indices. Keep even columns full and remove the one cell of row $k+\sigma(i)$ in column $2i+1$ for any permutation of $0,\ldots,k-1$. The remaining vertical intervals have length at least $k$. Unit perimeter is $2(2k+1+3k)+4k=14k+2$. The graph has $3k+1$ vertices and $4k$ edges, a chain of $k$ four-cycles sharing only the intervening even vertices. Every contact has length at least $k$, making (1) at least $k^2$ even for $l_c=|c|$. The bottom and top full rows partition the edges between their paths, so for any randomized feedback set one has expected crossing count at least $k/2$. Independently opening a uniform edge per cycle attains $k/2$ on each of those two paths.

Thus perimeter and straight continuation, even with every simple cycle of length four, do not imply the desired bounds for this method. This is an abstract grid. Frequency in the three-dimensional sample is a separate question, and additional transverse splits or joint treatment of cycles may change the cost. There is no counterexample here to the handbook problem.
