# 460　局部关联有短整数表示时，种子数可降到任意固定正幂

2026-12-18 · [English proof](#english) · [变素数分组](459_sparse_covers_by_varying_the_prime_for_each_line_sample.md#main) · [两级恢复](458_a_condition_on_local_tables_for_fewer_geometric_seeds.md#main) · [手册第 2 问](https://arxiv.org/pdf/1702.03676#page=21)

<a id="main"></a>

## 1　假设只涉及组合关联

采用 [400](400_recovery_inside_cells_near_the_incidence_exponent.md#main) 的近极值表、原块和冻结的行段。参数为 $N,J=m^{3+o(1)}$，总出现次数 $I=Jm$。允许预先删去 $o(I)$ 次出现，各非空行段仍有 $\Omega(\log m)$ 至 $m^{o(1)}$ 项。

**辅助表示条件。** 各块可以独立地把各自标号单射到某个有限维整数空间，坐标各至多用 $m^{o(1)}$ 位。每个行段在本块的表示中共线，且所用的每条直线含至多 $m^{1-\delta}$ 个本块标号，其中 $\delta>0$ 固定。各表示不用相互对齐，也不要求与真实坐标相近。真实坐标仍须满足 400 的全部几何条件。

**定理 1。** 在辅助表示条件下，对每个固定 $\sigma>0$，每个原块只需至多 $m^\sigma$ 个本块真实点作种子，便有固定深度的连线、求交构造，在除 $o(I)$ 次外的出现上得到 [455 式 (1)](455_small_local_tables_at_every_power_scale.md#main) 的局部线估计。深度和误差的多项式指数可依赖 $\sigma$。

因此若满足 [419](419_simultaneous_third_power_recovery_with_exponential_accuracy.md#main) 的其余条件，可由每套至多 $m^\sigma$ 个种子得到该篇全部结论，仍有 $m^{2-o(1)}$ 套标号不交的种子。对 [420](420_the_sixth_power_matching_reduction_and_log_rank_below_cubic.md#main) 的归约，只要所用近极值表具备这些辅助表示，匹配的参数指数就可以取任意固定 $\theta>0$。

<a id="rich"></a>

## 2　让同一张图足够用很多层

**证明。** 维数可以先降到二。先投影到至多等于标号数的坐标子集，保住标号向量的列秩，即在其线性张成上单射。再用整系数线性映射到平面，保持所有原来不同的点对和不共线的三元组。每个禁忌是一个非零的一次或二次多项式的零集，取点对时用投影第一坐标之差即可。相乘后总次数至多 $m^{O(1)}$，在每轴长度超过总次数的整数格上不可能恒零。新坐标仍只有 $m^{o(1)}$ 位。

给定后面需要的固定层数 $s$，令
$$
           n_j=m^{(2/3)^j}\quad(0\le j\le s).
$$
删掉辅助图中落在含超过 $n_s$ 个点的直线上的行段。证明此项只付 $o(I)$。对一块内 $M\le m^{1+o(1)}$ 个不同点，含至少 $a\ge n_s$ 个点的直线数为
$$
              m^{o(1)}O(M^2/a^3+M/a).
$$
这是点线关联界，也可将辅助图旋转到无竖直线后，对不同支撑线的全部标号使用 [397](397_ordering_parallel_chains_for_unbalanced_incidence_bounds.md#main) 式 (2)。一条含 $z$ 点的直线承担的关联总数至多 $z(z-1)$，由不重对。按 $z$ 二进分组，单块损失至多
$$
       m^{o(1)}O(M^2/n_s+M m^{1-\delta})=O(m^{2-\delta'})
$$
其中 $\delta'>0$ 固定。对 $m^{2+o(1)}$ 个块相加即可。以后只取子集，支撑线上标号数不会增加。

<a id="down"></a>

## 3　向下分表

把原块记作第零层。对每个第 $j<s$ 层的表分别按 [459](459_sparse_covers_by_varying_the_prime_for_each_line_sample.md#main) 分到下一层，规模参数取 $n=n_j$。上一节保证每次都有足够的直线负载界，因为 $n_s\le n_{j+1}=n_j^{2/3}$。表示的位数为 $n_j^{o(1)}$。层数固定，所以所有低阶项都可统一。每行段完整地归给一个孩子，各层的行段不再变化。

每张第 $j$ 层表有至多 $n_j^{1+o(1)}$ 个标号。全体第 $j$ 层表数至多
$$
   m^{2+o(1)}\prod_{i<j}(n_i/n_{i+1})^2
                    =m^{4+o(1)}/n_j^2 .                           \tag{1}
$$
因而在这一级按表复制标号，总副本数至多 $(I/n_j)m^{o(1)}$。关键是各层都保有原来的 $J$ 条长行，标号副本的划分随层改变。

<a id="up"></a>

## 4　向上恢复

最底层的表可先把全部 $n_s^{1+o(1)}$ 个标号当作种子。用 398 的局部连线给出线估计，段端去掉 $o(1)$ 比例即可。现从第 $j+1$ 层回到第 $j$ 层。将属于同一父表的副本重新合并，按 (1) 及 [455 第 3 节](455_small_local_tables_at_every_power_scale.md#copies)，用全表方向计数给出两组各 $n_j^{1-o(1)}$ 条先前行。除 $o(I)$ 个例外外，在本步合并后的每份目标副本上可用。先前行在子表上能作的线估计已由归纳给出。每次只对有这些估计的出现排序。

按 458 的第 2、3 节，把两份选择放在大树的点叶位。父表规模 $n_j$，孩子规模 $n_j^{2/3}$，三次和由 459 控制。对每个固定 $\eta>0$，由 457，每张父表只需选 $n_j^\eta$ 张子表。几何上每层都使用同一批固定行段，近邻比例可以从底向上逐轮缓慢增大且仍趋于零。换行只在当前的同一份副本上进行。固定层数内上一步丢掉的 $o(I)$ 个出现按 455 第 4 节处理，故结论可逐层使用。一个父表若同时有许多目标，只支付一份共同选择。

每个原块总种子费用至多
$$
        n_s^{1+o(1)}\prod_{j<s} n_j^\eta
                \le m^{(2/3)^s+3\eta+o(1)}.
$$
先取 $(2/3)^s<\sigma/4$，再取 $3\eta<\sigma/4$。这是固定深度，$n_j=m^{\Omega_\sigma(1)}$，误差只放大固定次幂。尚有余量吸收 418 每套使用的 $m^{o(1)}$ 个原块。按 458 推论 2 传回 419 和 420 即得。$\square$

<a id="gap"></a>

## 5　还需要哪个条件

**推论 2。** 对满足上述表示条件的近极值表，在 419 同时保留的三点组中，真实误差的二进对数的任何 $2$-分离子组大小为 $O_\sigma(m^\sigma)$。这里的分离指不同下标子集的和相隔至少二。由 [404 定理 1](404_additive_structure_of_logs_of_bounded_rational_expressions.md#main) 直接得到，因为固定 $\sigma$ 后有理式次数和系数有固定上界，419 的相对误差远小于 $m^{-\sigma}$。

因此若某类平面输入在接近 $3/2$ 指数时总能取到上述辅助表示，[420 式 (2)](420_the_sixth_power_matching_reduction_and_log_rank_below_cubic.md#rank) 中的指数 $p$ 可以放宽为**任意固定非负数**。确实，取 $\sigma p<1$，从 $m^{1-o(1)}$ 个分离层各取一个误差，按该式计数即矛盾。

本篇未证明任意近共线表均有这样的辅助表示。即便有，定理 1 的深度随 $\sigma$ 变化，不能将固定深度的整数单项式计数直接取极限。推论 2 控制的是加法独立性，尚未控制误差本身所占的全部二进档数。

<a id="english"></a>

## English proof

### A hypothesis on incidences alone

Use the table, blocks and frozen portions of [400](400_recovery_inside_cells_near_the_incidence_exponent.md#english), with $N,J=m^{3+o(1)}$ and $I=Jm$. We may first lose $o(I)$ incidences, retaining lengths between $\Omega(\log m)$ and $m^{o(1)}$ on nonempty portions.

Suppose each block independently admits an injective auxiliary drawing in some finite-dimensional integer space, with $m^{o(1)}$ bits per coordinate. Each portion lies on a line containing at most $m^{1-\delta}$ labels of the block, for fixed $\delta>0$. Drawings need no alignment with each other or with the actual points, which still satisfy the geometric hypotheses of 400.

**Theorem 1.** For each fixed $\sigma>0$, at most $m^\sigma$ true seeds per block suffice for the local line estimates of [455](455_small_local_tables_at_every_power_scale.md#english) except at $o(I)$ incidences. Construction depth and the polynomial error exponent can depend on $\sigma$.

Under the additional hypotheses of [419](419_simultaneous_third_power_recovery_with_exponential_accuracy.md#english), its full conclusions hold with at most $m^\sigma$ seeds per copy, still with $m^{2-o(1)}$ disjoint copies. Thus for tables admitting these drawings the parameter exponent in [420](420_the_sixth_power_matching_reduction_and_log_rank_below_cubic.md#english) can be any fixed $\theta>0$.

### Reduction and rich lines

Project first to a subset of coordinates preserving rank on the span of the label vectors, using at most the number of labels as dimension. A further integer linear projection to the plane can preserve all distinct pairs and all noncollinear triples. Avoid zero first-coordinate differences for pairs and zero projected determinants for independent triples. The product is nonzero of polynomial degree in $m$, so an integer grid with more values per coordinate than its degree suffices. The bit bound is preserved.

For a fixed number $s$ of levels put $n_j=m^{(2/3)^j}$, $0\le j\le s$. Remove portions on auxiliary lines containing more than $n_s$ labels. Among $M\le m^{1+o(1)}$ points, the number of lines with at least $a\ge n_s$ points is at most $m^{o(1)}O(M^2/a^3+M/a)$ by [397](397_ordering_parallel_chains_for_unbalanced_incidence_bounds.md#english) on distinct lines after rotation. A line with $z$ labels accounts for at most $z(z-1)$ incidences by pair uniqueness. Summing over dyadic classes costs
$$
           m^{o(1)}O(M^2/n_s+M m^{1-\delta})=O(m^{2-\delta'})
$$
per block with fixed $\delta'>0$, hence $o(I)$ overall. Line loads cannot increase upon restriction.

### Downward assignment

Start at the original blocks. At each table at level $j<s$ apply [459](459_sparse_covers_by_varying_the_prime_for_each_line_sample.md#english) with $n=n_j$. We have $n_s\le n_{j+1}=n_j^{2/3}$ and bit bound $n_j^{o(1)}$. Assign whole portions to children. No further splitting of portions is needed. The bounds hold uniformly at fixed depth.

At level $j$ each table uses at most $n_j^{1+o(1)}$ labels. Table count is at most
$$
       m^{2+o(1)}\prod_{i<j}(n_i/n_{i+1})^2=m^{4+o(1)}/n_j^2 .
$$
Copying labels by table at this level gives at most $(I/n_j)m^{o(1)}$ copies. We retain the same original long rows at every level.

### Upward recovery

At the bottom use all $n_s^{1+o(1)}$ labels as seeds and form local lines as in 398, excluding a vanishing fraction at the ends. Going from level $j+1$ to $j$, reidentify copies within the same parent. The copy bound and Section 3 of 455 give two lists of $n_j^{1-o(1)}$ earlier rows at all but $o(I)$ incidences. Order only incidences with available line estimates from the children.

Use Sections 2 and 3 of [458](458_a_condition_on_local_tables_for_fewer_geometric_seeds.md#english), placing the two choices at each point leaf of a larger tree. The parent scale is $n_j$, the child scale $n_j^{2/3}$, and 459 gives the cubic sum. By 457 any fixed $\eta>0$ allows choosing only $n_j^\eta$ children per parent, simultaneously for all its targets. The frozen portions remain the same, so radius fractions can increase slowly through the fixed number of rounds and still vanish. Row changes use only the same current copy. Losses at each round are absorbed by Section 4 of 455.

The seed cost per original block is at most
$$
         n_s^{1+o(1)}\prod_{j<s} n_j^\eta
                    \le m^{(2/3)^s+3\eta+o(1)} .
$$
Choose $(2/3)^s<\sigma/4$ and $3\eta<\sigma/4$. Depth is fixed, each $n_j$ a fixed positive power of $m$, and error loss polynomial. This leaves room for the $m^{o(1)}$ blocks used in each copy of 418. Apply Corollary 2 of 458. $\square$

### Logarithmic rank

**Corollary 2.** For the triples retained simultaneously in 419 under the auxiliary hypothesis, every subset of the base-two logarithms of true error magnitudes with distinct subset sums separated by at least two has size $O_\sigma(m^\sigma)$. Apply [404](404_additive_structure_of_logs_of_bounded_rational_expressions.md#english) with fixed expression complexity at fixed $\sigma$. The relative errors of 419 are much smaller than $m^{-\sigma}$.

For classes always admitting these drawings along the near-extremal reduction, the exponent $p$ in condition (2) of 420 can therefore be any fixed nonnegative number. Take $\sigma p<1$ and one error in each of $m^{1-o(1)}$ separated intervals to get a contradiction.

General approximate incidence tables have not been shown to admit these drawings. Further, depth depends on $\sigma$, so a fixed-degree monomial count cannot simply be passed to the limit. The corollary bounds additive independence of logarithms, leaving the total number of occupied scales open.
