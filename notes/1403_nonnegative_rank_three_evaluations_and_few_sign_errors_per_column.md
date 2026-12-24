# 1403　普通秩至多三的非负矩阵，以及每列只有少量异号项的推广

2026-12-24 UTC · 手册第 2 问 · [乘积读数问题](1396_a_finite_matrix_condition_for_half_the_homogeneous_dimension_without_height_bounds.md#condition) · [有序列](1402_short_row_lists_for_arbitrarily_many_ordered_columns_via_interval_covers.md#main) · [English proof](#english)

<a id="main"></a>

## 1　闭锥内的全部查询

**定理 1。** 若实矩阵非负、普通实秩至多三，有 $M\ge2$ 行和任意有限列，则对每个整数 $h\ge1$，每行只需 $O(h)$ 个正数，每列只需 $O(h M^{1/h})$ 个正数，即可在固定倍数内读出每个非零项。给定行向量 $a_i$ 后，行表对满足全部 $a_i\cdot x\ge0$ 的实向量 $x$ 同时有效。这里只控制一般实分解的维数，对非负秩没有假设。

**证明。** 取行向量张成的空间。秩至多二由 [1399](1399_the_sharp_list_size_tradeoff_for_all_rank_two_matrices.md#main) 给出。对秩三，闭锥
$$
                      K=\{x:a_i\cdot x\ge0\ (1\le i\le M)\}
$$
不含直线。若只有原点，无需处理。否则用 $(\sum_i a_i)\cdot x=1$ 截出紧多面体，因为左边在非零锥向量上严格为正。截面至多二维。

若截面是点或线段，至多两个极点的取值可直接存入每行。若是多边形，其极点沿边界循环排序，任意三个依此取出的顶点定向一致且不共线，否则三点中有一个不是极点。截面不经过原点，故对应三列行列式也严格同号。用 1402 为这些极点列选表。

任一非零 $x\in K$ 是至多三个极点的非负组合。其列上取这几份列值乘相应正系数的并集。对每行取最大贡献，无相消，误差因子至多为原来的三倍。若原表只有非负分解结果而未指定分解，先作任意普通秩分解即可。$\square$

<a id="errors"></a>

## 2　允许少数反号

设给定行符号 $\sigma_i=\pm1$。对每列 $j$ 可选符号 $\tau_j=\pm1$，使 $\sigma_i\tau_j A_{ij}<0$ 至多出现 $s$ 次。这里 $0\le s\le M$。零项不占名额。

**定理 2。** 普通秩至多三时，对每个 $\xi>0$，每行 $O_\xi(1)$ 个数、每列
$$
                O_\xi\big((s+1)^{1/2}M^\xi\big)                    \tag{1}
$$
个数就够用。行表可同时适应全部这种查询。特别地，逐列异号项数为 $M^{o(1)}$ 即足以满足 1396 的表长要求。

**证明。** 先吸收给定的行符号和每次选用的列符号。$s=0$ 已证。略去零行，将非零行在一个一般坐标的首项处按正负分为两组，分别乘以正数使首项为 $1$ 或 $-1$。在每组上负行是一个开半平面在行点集上的迹，也允许全体或空集。分别处理两组并合并列值。行数不超过 $s$ 的组直接用 [1400](1400_row_lists_for_arbitrary_fixed_rank_from_a_simplicial_partition_tree.md#main) 取 $e=2$ 即可。该结果也适用于单行。

在其余组内取 Matoušek 平面浅划分，参数 $s$，见 [Mulzer 与 Werner，定理 2.1](https://arxiv.org/pdf/1201.2267#page=2)。用到的结论是每部至多 $s$ 个点，除末部外每部恰有 $s$ 个点，任意至多含 $s$ 个点的下半平面只在 $O(\log(2M))$ 个部中取到点。因为部分切入的部所配三角形必被边界穿过，完整包含的部除末部外至多一个。上半平面另作一次反射划分。确切地说，所有原始负迹只有 $O((1+M)^3)$ 种，可为每种选一条严格分开的非竖直边界，先向负侧微调以排除零项，再稍作倾斜。所有这些严格分离在一次一般位置扰动后仍保留。划分仅用来分配原标号，读数用原向量。

固定其中一份划分。对每个上述负迹，把与它相交的部称为坏部。对给定的 $\eta\in(0,\min(1/2,\xi/3))$，有 $O_\eta(1)$ 种将各部染成 $\lceil M^\eta\rceil$ 色的方法，使每个负迹的每一个好部在某次染色中都与该迹的全部坏部异色。事实上独立均匀染色一次失败的概率至多 $O(\log(2M)/M^\eta)$。对充分大的 $M$ 取 $\lceil12/\eta\rceil$ 次后对 $O((1+M)^4)$ 个要求取并界。小 $M$ 可增大常数。

每次染色的每个颜色类独立用定理 1，$h$ 取到 $1/h\le\eta$。各行每次只属于一个颜色类。对当前列，只用不含任何坏部的颜色类，此列对其中所有行非负。把这些类的列值取并，足以覆盖全部好部，费用 $O_\eta(M^{2\eta})$。

各部还预存一份 1400 的行表，$e=2$，取足够大的固定深度，使部内列长至多 $O_\eta(s^{1/2+\eta})$。对当前列只加入坏部的列值，费用 $O_\eta(s^{1/2+\eta}\log(2M))$。合并后得到 (1)，每行所属的部与颜色类数仍为常数。$\square$

同一证明把任意大小 $\le s$ 的一般秩三矩阵的列长上界 $L(s)$ 传为
$$
                     O_\eta(M^{2\eta}+L(s)\log(2M)).
$$
若所给表仅针对有限查询，就对实际查询逐部使用。这里也看出限制所在。如果一列无论取哪种整体符号都有正比例反号，(1) 没有使一般秩三的指数低于 $1/2$。

<a id="english"></a>

## English proof

**Theorem 1.** For a nonnegative real matrix of ordinary rank at most three, row lists of length $O(h)$ and column lists of length $O(hM^{1/h})$ suffice within a constant factor, for every integer $h\ge1$. No assumption on nonnegative rank is made.

Work in the row span. Ranks at most two follow from 1399. In rank three the cone of queries $K=\{x:a_i\cdot x\ge0\ \forall i\}$ contains no line. For the nontrivial cone take its compact section by $(\sum_i a_i)\cdot x=1$. At most two extreme points are immediate. Otherwise the vertices of the polygon in cyclic order have strictly same-signed increasing triple determinants, since no three vertices are collinear and the section misses the origin. Apply 1402 to these columns. Every query in the cone is a nonnegative combination of at most three such vertices. List their scaled column values, retaining a largest summand at each row at cost at most three in accuracy. This works simultaneously for the whole cone. $\square$

**Theorem 2.** After fixed sign changes on rows and individual sign changes on columns, allow at most $s$ negative entries in each column. For every $\xi>0$ we obtain constant row length and column length $O_\xi((s+1)^{1/2}M^\xi)$ at a fixed accuracy factor.

For $s=0$ use Theorem 1. Remove zero rows, normalize by positive scalars to first coordinate $1$ or $-1$ in a generic chart and treat the two groups separately. The negative set in each is an open halfplane trace. If there are at most $s$ rows apply 1400 directly with $e=2$. Otherwise use Matoušek's planar shallow partition theorem as stated in [Mulzer and Werner, Theorem 2.1](https://arxiv.org/pdf/1201.2267#page=2) with parameter $s$. For each of the $O((1+M)^3)$ traces choose a strict separating nonvertical line, shifting off all zeros and tilting slightly. These choices persist under a simultaneous perturbation to general position for the partition only. Use separate partitions for upper and lower halfplanes. Parts have size $s$ except for a possible smaller last part. At most $O(\log(2M))$ parts meet any corresponding negative set. Indeed the boundary crosses the triangles of partially met parts, and at most one full-sized part can be contained. Call the parts met by the negative set bad.

Fix $0<\eta<\min(1/2,\xi/3)$. Independently color the parts with $\lceil M^\eta\rceil$ colors. For a fixed trace and good part, collision with a bad part has probability $O(M^{-\eta}\log(2M))$. With $\lceil12/\eta\rceil$ independent colorings a union bound over all $O((1+M)^4)$ requirements gives simultaneous success for large $M$, meaning each good part avoids all bad colors in at least one coloring. Small $M$ is absorbed by constants.

Apply Theorem 1 to each color class for each coloring with $1/h\le\eta$, using the original rows. For a given query include only the lists from classes without bad parts. Together these cover the good parts at cost $O_\eta(M^{2\eta})$. For the bad parts use 1400 with $e=2$ on each part, at total cost $O_\eta(s^{1/2+\eta}\log(2M))$. Each row belongs to a bounded number of parts and color classes. This proves the bound. $\square$
