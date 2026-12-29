# 1929　短横坐标达到 $5/4$ 时，生成早段所需种子数的主幂恰为一

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [短表示上界](431_weak_nets_with_one_free_coordinate_at_the_five_quarters_exponent.md#main) · [深度表](1818_every_power_threshold_is_equivalent_to_a_sparse_table_of_concave_chains.md#main) · [四次方种子界](1928_a_fourth_power_seed_bound_and_sparse_closures_near_equality.md#main) · [同层弦高](1930_subpower_many_measured_chord_gaps_recover_a_whole_layer.md#main) · [有限核验](../experiments/handbook_20261223/layer_readings_interpolation_masks_and_address_sampling.py) · [English proof](#english)

<a id="main"></a>

## 1　受限输入的端点

取 [427](427_planar_weak_nets_with_one_free_coordinate_via_line_blocks.md#main) 的短横坐标。更明确地，在某个共同仿射坐标系中，各 $x_p$ 是 $R^{o(1)}$ 个共同实参数的有理函数，分子分母为固定有界次、整数系数位数 $R^{o(1)}$ 的多项式，实际分母非零。还要求非零横距最大最小比至多 $\exp(R^{o(1)})$。例如所有横坐标为 $R^{o(1)}$ 位有理数时自动满足。纵坐标任意。

**定理。** 如果在这样的平面有限支撑概率上，沿一列 $R\to\infty$ 需要 $R^{5/4-o(1)}$ 个刺点，则有 [1818 第 4 项](1818_every_power_threshold_is_equivalent_to_a_sparse_table_of_concave_chains.md#main) 的有序凹链表，$h=5$，仍满足上述两条横坐标条件，参数改写为 $m$。存在 $m^{5+o(1)}$ 条早行组成的 $\mathcal E$，行长 $m^{1+o(1)}$，按 [1928](1928_a_fourth_power_seed_bound_and_sparse_closures_near_equality.md#main) 的同行两点规则有以下性质。

1. 从 $m^{1+o(1)}$ 条种子行可在缓慢增长的轮数内激活 $1-o(1)$ 比例。准确地说，对每个固定 $\epsilon>0$，$m^{1+\epsilon}$ 条种子只需依赖 $\epsilon$ 的有界轮数。
2. 任意固定 $\gamma>0,t\ge1$，从至多 $m^{1-\gamma}$ 条行出发，在 $t$ 轮内至多激活 $m^{5-\sigma}$ 条早行，$\sigma=\sigma(\gamma,t)>0$。
3. 删去 $o(|\mathcal E|)$ 条行后，对剩余行计数，任何固定个数的种子在固定轮数内至多生成 $m^{o(1)}$ 行。仍可用被删早行作种子和中间步骤。特别是给定任意两条早行，在它们上面各取一点得到两个不同点，所有这些点对至多确定 $m^{o(1)}$ 条剩余早行。

这里给出达到条件上界 [431](431_weak_nets_with_one_free_coordinate_at_the_five_quarters_exponent.md#main) 的必要条件。尚未证明有这样的例子。以下把提取时所用的幂次和行长参数分开。

## 2　只在原横坐标集合上取纪录

对每份给定输入，把它的有限横坐标集固定。对正整数 $l$，记 $F_*(l)$ 为支撑在这些竖线上、纵坐标任意的有限支撑概率的最坏弱网大小。该函数在本份输入内固定。若为这一列输入选取 $l\le R^{O(1)}$ 且 $l\ge R^c$，$c>0$ 固定，则 [431](431_weak_nets_with_one_free_coordinate_at_the_five_quarters_exponent.md#main) 给出 $F_*(l)\le l^{5/4+o(1)}$，因为横坐标表示仍短。对 $l=R^{o(1)}$，一般平面上界给出 $R^{o(1)}$。

取 $1<b_0<5/4$，在 $2\le l\le\lceil R\rceil$ 最大化 $F_*(l)/l^{b_0}$。由原输入及一般上界，最大点 $R_1\ge R^c$。它满足 [1818 式 (3)](1818_every_power_threshold_is_equivalent_to_a_sparse_table_of_concave_chains.md#main)，其中 $F$ 改为本份 $F_*$，$q=5/4$，大参数改为 $R_1$。用该文第 1 至 3 节。所有用到较小参数上界的输入仅换了原支撑的标号和质量，仍用同一横坐标集。最后横向只作共同正仿射变换，短表示可添两个实参数，横距比不变。即得定理的整表。记其点数、行数为 $N,J=m^{5+o(1)}$，各点度及各行长均为 $m^{1+o(1)}$。

<a id="density"></a>

## 3　从深度得到带权转移

令 $p=5/4$。对任意点集 $U$，$w=|U|/N>0$。与 $U$ 至少交于 $\lambda m$ 点的行数 $j$ 满足
$$
                        j\le m^{5+o(1)} w^p\lambda^{-p-1}
                    \qquad(1/m\le\lambda\le1).                      \tag{1}
$$
确实，非空时用交集作行，取到 $\lceil\lambda m\rceil$ 项。全平面深度和仍至多 $m^{1+o(1)}$，由 [1816 式 (2)](1816_a_two_sided_depth_packing_test_for_planar_weak_nets.md#main) 需至少 $j\lambda m^{-o(1)}$ 个刺点。另一方面 [431](431_weak_nets_with_one_free_coordinate_at_the_five_quarters_exponent.md#main) 给出上界 $m^{o(1)}(|U|/(\lambda m))^p$，参数仅为亚幂时用一般界即可。次幂误差对所有选择一致，否则取违例子列。又由割线分离和 [397](397_ordering_parallel_chains_for_unbalanced_incidence_bounds.md#main)，任意 $u$ 点、$v$ 行间有至多 $m^{o(1)}((uv)^{2/3}+u+v)$ 次关联。

这两条给出 [1927](1927_a_gain_for_incomplete_masks_at_the_fourth_power_threshold.md#main) 的转移假设。为说明小误差的处理，取一侧占比 $m^{-x}$ 的集合 $S$，固定很小的 $\eta>0$，令 $z=\lambda_5(x)-\eta$。另一侧有超过 $m^{1-z}$ 个邻居在 $S$ 的顶点与 $S$ 间的关联共至多
$$
                            m^{6-x-c\eta+o(1)}                      \tag{2}
$$
次，$c>0$ 绝对。若 $z\le x/5-\eta$ 且 $S$ 为点集，用 (1) 从门槛向上倍增，超过 $m$ 的度另用最大度。若 $S$ 为行集，记重邻点集占比 $w\le m^{-x+z+o(1)}$，略去与重邻点少于 $m^{1-\eta/10}$ 次关联的 $S$ 行所给的贡献，其余行数由 (1) 至多为 $m^{5-x-p\eta+(p+1)\eta/10+o(1)}$。若 $2z\le x-2-2\eta$，用上述关联界，设总次数 $M$，重顶点数至多 $M m^{z-1}$，解出 (2)。负 $z$ 时可直接用最大度。至少有一种情形适用。将各函数值从上界 $b$ 起作二进分档，正如 [423 第 2 节](423_weighted_transitions_across_a_geometric_incidence_table.md#kernel) 逐档用 (2)，得带权结论。$o(1)$ 可由固定容差逐步下降得到。

<a id="early"></a>

## 4　早段的每个点在后面仍有足够多次使用

取最早 $Jm^{-\xi}$ 行，先固定小 $\xi>0$。由 (2)，去掉前缀度超过 $m^{1-\xi/10}$ 的点只损失前缀中 $o(1)$ 比例的关联。去掉损失过半的行，余下点在此前缀之后仍各有 $m^{1+o(1)}$ 次出现。令 $\xi$ 充分慢地趋零即得 $\mathcal E$，早行只保留余点。记原前缀最高宽度为 $\tau$。结论 1 来自 [1928 定理 1](1928_a_fourth_power_seed_bound_and_sparse_closures_near_equality.md#main)。

下面记录对**任何** $m^{5+o(1)}$ 个早段点组成的 $U$ 可用的事实。给定 $g=m^{o(1)}$，$g/\log m\to\infty$。可在前缀之后取 $m^{5+o(1)}$ 条行，每行保留 $m^{1+o(1)}$ 个 $U$ 点，分成有序的非空层。具体的层数暂记 $L$。每层 $j$ 有 $0<h_j\le B_j$，满足
$$
              h_1\ge e^g\tau,\qquad h_{j+1}\ge e^g B_j.             \tag{3}
$$
每一行的全部有符号竖直三点弦高绝对值至多 $B_j$，至少 $m^{3-o(1)}$ 个三元组的绝对值大于 $h_j$。同一点在同层出现至多 $m^{o(1)}$ 次，故 $L\ge m^{1-o(1)}$。

确实，只数 $U$ 在前缀后的 $m^{6+o(1)}$ 次出现。在 [373 第 2 节](373_multiple_matchings_at_separated_scales_of_affine_error.md#time) 中取 $t=m^{o(1)}$ 充分大，使丢掉每点头 $t$ 次后，依过去第 $t$ 次使用的行号差分档，选一档，再舍去该档在行内太少的部分，仍有 $m^{6+o(1)}$ 次出现。可先以总次数除以 $2J\lceil\log_2(2J)\rceil$ 规定最短长度，再取 $t$ 使 [1818 式 (2)](1818_every_power_threshold_is_equivalent_to_a_sparse_table_of_concave_chains.md#main) 的右边在 $b=t$ 时为该长度的 $o(1)$。行号按档下端 $w$ 分块，每点每块至多 $t$ 次。块号 $b$ 从零起，以前缀之后第一行为新行号一。令 $A_b$ 为第 $\max(1,(b-2)w+1)$ 行的宽度，$B_b$ 为本块末行的宽度。每个保留点已有 $t$ 次高度至少 $A_b$ 的先前使用。取前后四分之一作两端，中间一半作第三点，故除少数例外外弦高绝对值大于 $h_b=A_b/16$，每个绝对值都至多 $B_b/50$。特别是 $B_b>3A_b$。按块号模三取大类，下一非空块的 $A$ 至少为上一块的 $B$。略去头 $\lceil 4g\rceil$ 个非空块，再按剩余非空块的次序每隔 $\lceil4g\rceil$ 个取一次，选总出现最多的一类。因单块至多 $Nt$ 次，仍有 $m^{6+o(1)}$ 次，且有 (3)。

<a id="threshold"></a>

## 5　为什么少一固定幂就不行

若第 2 项失败，有 $m^{1-\gamma}$ 以内种子经固定轮可激活 $m^{5+o(1)}$ 条早行。它们覆盖 $m^{5+o(1)}$ 个点，取作 $U$。每条种子行付两个真实纵坐标。按生成步骤依次作两点仿射插值，允许外推，给每点固定一个首次估计。每一步将最大误差加 $O(\tau)$ 后至多乘以常数乘横距比，故总误差至多 $\exp(m^{o(1)})\tau$。选 (3) 中的 $g$ 充分大。每层至少有一个估计弦高落在 $[h_j/2,2B_j]$ 内，因而有 $m^{1-o(1)}$ 个依次翻倍的绝对值。

但固定轮插值后，任一弦高都是种子纵坐标的线性组合。清分母后，分子是这些纵坐标各乘共同参数中有界次单项式的整系数线性组合，维数至多 $m^{1-\gamma+o(1)}$，分母只用 $m^{o(1)}$ 个单项式，系数位数均为 $m^{o(1)}$。由 [1435](1435_sharp_counts_of_doubling_values_of_integer_linear_forms_and_their_quotients.md#main)，分母绝对值最多占 $m^{o(1)}$ 个二进档，分子绝对值最多占 $m^{1-\gamma+o(1)}$ 个档。商也至多占 $m^{1-\gamma+o(1)}$ 个档，矛盾。第 3 项遂由 [1928 定理 2](1928_a_fourth_power_seed_bound_and_sparse_closures_near_equality.md#main) 得到。$\square$

---

<a id="english"></a>

## At exponent five quarters for short abscissae, the seed exponent of the early table is one

Assume that in common affine coordinates the abscissae have the short representation of [427](427_planar_weak_nets_with_one_free_coordinate_via_line_blocks.md#english). They are rational functions of $R^{o(1)}$ shared real parameters with numerator and denominator of bounded degree, integer coefficients of bit size $R^{o(1)}$, and nonzero denominators. Also assume the ratio of maximum to minimum nonzero horizontal distance is at most $\exp(R^{o(1)})$. This holds in particular for rational abscissae of $R^{o(1)}$ bits. The ordinates are arbitrary.

**Theorem.** If planar finitely supported probabilities of this kind require $R^{5/4-o(1)}$ hits along a sequence, there are ordered concave tables as in item 4 of [1818](1818_every_power_threshold_is_equivalent_to_a_sparse_table_of_concave_chains.md#english) with $h=5$, retaining both abscissa conditions with parameter $m$. There is an early family $\mathcal E$ of $m^{5+o(1)}$ rows of length $m^{1+o(1)}$ with the following properties for the interpolation rule of [1928](1928_a_fourth_power_seed_bound_and_sparse_closures_near_equality.md#english).

1. For any fixed $\epsilon>0$, at most $m^{1+\epsilon}$ seed rows activate a $1-o(1)$ fraction in boundedly many rounds depending only on $\epsilon$. This allows $m^{1+o(1)}$ seeds with slowly growing round count.
2. For any fixed $\gamma>0$ and $t\ge1$, at most $m^{1-\gamma}$ seed rows activate at most $m^{5-\sigma}$ early rows in $t$ rounds, with $\sigma(\gamma,t)>0$.
3. After removing $o(|\mathcal E|)$ rows from the count, any fixed number of seeds activates at most $m^{o(1)}$ remaining rows in any fixed number of rounds. Removed early rows may still be seeds or intermediates. In particular, pairs of distinct points drawn one each from any two given early rows determine at most $m^{o(1)}$ remaining early rows.

This is a necessary condition for attaining the conditional upper exponent of [431](431_weak_nets_with_one_free_coordinate_at_the_five_quarters_exponent.md#english). Existence remains open.

### Restricting the record argument

For each input fix the finite set of abscissae. Let $F_*(l)$ be the worst weak net size at integer parameter $l$ on these vertical lines, allowing arbitrary ordinates and finitely supported probabilities. For $R^c\le l\le R^{O(1)}$ with fixed $c>0$, [431](431_weak_nets_with_one_free_coordinate_at_the_five_quarters_exponent.md#english) gives $F_*(l)\le l^{5/4+o(1)}$ since the representations are still short. For $l=R^{o(1)}$ the general planar bound gives $R^{o(1)}$.

Fix $1<b_0<5/4$ and maximize $F_*(l)/l^{b_0}$ over $2\le l\le\lceil R\rceil$. The input lower bound and general upper bound give a maximizer $R_1\ge R^c$. It satisfies (3) of [1818](1818_every_power_threshold_is_equivalent_to_a_sparse_table_of_concave_chains.md#english) with $F_*$ and $q=5/4$ at parameter $R_1$. In Sections 1–3 there, all uses of smaller parameters are on the same vertical lines. Final horizontal normalization is one affine map, costing at most two extra parameters and preserving the distance ratio. This gives the whole table, with $N,J=m^{5+o(1)}$ and all degrees $m^{1+o(1)}$.

### Transfers from depth

Set $p=5/4$. For a point set $U$ of proportion $w>0$, the number $j$ of rows meeting it in at least $\lambda m$ points satisfies (1) for $1/m\le\lambda\le1$. Indeed, restrict each such row to $\lceil\lambda m\rceil$ points in $U$. Total depth stays at most $m^{1+o(1)}$. By [1816, (2)](1816_a_two_sided_depth_packing_test_for_planar_weak_nets.md#english) this requires at least $j\lambda m^{-o(1)}$ hits. But [431](431_weak_nets_with_one_free_coordinate_at_the_five_quarters_exponent.md#english) gives at most $m^{o(1)}(|U|/(\lambda m))^p$, using the general bound at subpower parameters. Uniformity follows by taking a violating subsequence. Secant separation and [397](397_ordering_parallel_chains_for_unbalanced_incidence_bounds.md#english) also bound incidences of any $u$ points and $v$ rows by $m^{o(1)}((uv)^{2/3}+u+v)$.

To see the weighted transfer hypothesis of [1927](1927_a_gain_for_incomplete_masks_at_the_fourth_power_threshold.md#english), let a set $S$ on either side have proportion $m^{-x}$ and put $z=\lambda_5(x)-\eta$ for small fixed $\eta>0$. Edges from $S$ to vertices with more than $m^{1-z}$ neighbors in $S$ satisfy (2), for absolute $c>0$. If $z\le x/5-\eta$ and $S$ consists of points, sum (1) dyadically from the threshold using the maximum degree above $m$. For $S$ consisting of rows, the heavy point proportion is $w\le m^{-x+z+o(1)}$. Rows in $S$ with fewer than $m^{1-\eta/10}$ heavy neighbors have sufficiently small contribution. The others number at most $m^{5-x-p\eta+(p+1)\eta/10+o(1)}$ by (1). For $2z\le x-2-2\eta$, use the incidence bound above with at most $M m^{z-1}$ heavy vertices, where $M$ is the edge count in question, and solve for $M$. Negative $z$ is immediate by the degree cap. At least one case applies. Splitting the values of the functions dyadically down from $b$ as in [423, Section 2](423_weighted_transitions_across_a_geometric_incidence_table.md#english) gives the weighted transfer, letting fixed tolerances decrease sufficiently slowly.

### Reserving late appearances

Take the first $Jm^{-\xi}$ rows for small fixed $\xi>0$. By (2), discarding points of prefix degree above $m^{1-\xi/10}$ loses only an $o(1)$ fraction of prefix incidences. Drop rows losing over half their points. Every surviving point still has $m^{1+o(1)}$ occurrences after the prefix. Let $\xi$ tend to zero sufficiently slowly to obtain $\mathcal E$ with the retained points. Let $\tau$ be the largest width of the original prefix. Property 1 follows by [1928](1928_a_fourth_power_seed_bound_and_sparse_closures_near_equality.md#english).

For any $m^{5+o(1)}$ early points $U$ and any $g=m^{o(1)}$ with $g/\log m\to\infty$, take $m^{5+o(1)}$ later rows with $m^{1+o(1)}$ retained $U$ points each in ordered nonempty layers. They can be chosen with bounds $0<h_j\le B_j$ satisfying (3), all signed vertical three-point gaps of modulus at most $B_j$, and at least $m^{3-o(1)}$ triples per row of modulus greater than $h_j$. A point occurs at most $m^{o(1)}$ times in one layer. Thus there are at least $m^{1-o(1)}$ layers.

Indeed count the $m^{6+o(1)}$ later occurrences in $U$. Use the time differences of [373, Section 2](373_multiple_matchings_at_separated_scales_of_affine_error.md#english). Set the minimum retained length to the total count divided by $2J\lceil\log_2(2J)\rceil$. Take $t=m^{o(1)}$ large enough for (2) of 1818 at $b=t$ to be little-oh of this length. Discard the first $t$ uses of each point and sort by the dyadic interval $[w,2w)$ containing the row-index difference to the $t$-th preceding use. One interval retains $m^{6+o(1)}$ occurrences after dropping short row portions. Divide indices into blocks of length $w$. A point occurs at most $t$ times per block. Index blocks from zero and rows after the prefix from one. Set $A_b$ equal to the width at index $\max(1,(b-2)w+1)$ and $B_b$ to the width at the block end. Each retained point has $t$ earlier uses of width at least $A_b$. Use the outer quarters for endpoints and the middle half for the third point. All but a vanishing fraction of these triples have modulus greater than $h_b=A_b/16$, and every modulus is at most $B_b/50$. Thus $B_b>3A_b$. Keep a heaviest residue of block numbers modulo three, so the next occupied $A$ is at least the preceding $B$. Skip the first $\lceil4g\rceil$ occupied blocks and take a heaviest residue in the remaining occupied order modulo $\lceil4g\rceil$. Each block costs at most $Nt$ occurrences. We retain $m^{6+o(1)}$ incidences and obtain (3).

### Excluding a power saving

If property 2 fails, at most $m^{1-\gamma}$ seeds in fixed rounds activate $m^{5+o(1)}$ rows on a subsequence. Use their $m^{5+o(1)}$ points as $U$. Pay two true ordinates per seed and fix a first estimate per point by affine interpolation, allowing extrapolation. Each step adds $O(\tau)$ to the maximum error and multiplies it by at most a constant times the horizontal distance ratio. Thus the error is at most $\exp(m^{o(1)})\tau$. With $g$ sufficiently large, every layer has an estimated gap of modulus in $[h_j/2,2B_j]$, giving $m^{1-o(1)}$ successively doubling absolute values.

After fixed rounds, clearing denominators in any estimated gap gives an integer linear form in seed ordinates times bounded-degree monomials in the shared parameters, of dimension at most $m^{1-\gamma+o(1)}$. The denominator uses only $m^{o(1)}$ monomials and all coefficient bit lengths are $m^{o(1)}$. By [1435](1435_sharp_counts_of_doubling_values_of_integer_linear_forms_and_their_quotients.md#english) the absolute denominators occupy at most $m^{o(1)}$ dyadic bins and the nonzero absolute numerators at most $m^{1-\gamma+o(1)}$. The same latter bound holds for the quotients, a contradiction. Property 3 now follows by Theorem 2 of [1928](1928_a_fourth_power_seed_bound_and_sparse_closures_near_equality.md#english). $\square$
