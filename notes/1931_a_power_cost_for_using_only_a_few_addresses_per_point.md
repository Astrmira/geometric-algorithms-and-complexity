# 1931　每点只读几个输入时，所需的公共表有一个额外幂次

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [整数读数](1435_sharp_counts_of_doubling_values_of_integer_linear_forms_and_their_quotients.md#main) · [分层匹配](373_multiple_matchings_at_separated_scales_of_affine_error.md#main) · [后段提取](1929_the_early_seed_exponent_at_five_quarters_for_short_abscissae.md#early) · [轮数](1932_the_number_of_interpolation_rounds_up_to_an_additive_constant.md#main) · [有限核验](../experiments/handbook_20261223/layer_readings_interpolation_masks_and_address_sampling.py) · [English proof](#english)

<a id="main"></a>

## 1　随机保留很少的输入，同时留下很多大小层

设有至多 $m^{a+o(1)}$ 个点，各层 $j$ 有一批点集 $P$，同层内两两不交，每个 $P$ 至多含固定的 $k$ 个点且非空。总集数至少 $m^{a+1-o(1)}$。每个 $P$ 有一个正读数 $v_P$，按层严格分开，即较后一层的任一读数至少为较早一层任一读数的两倍。

有 $s$ 个输入地址，每个点 $p$ 预先指定一个至多 $d$ 个地址的清单 $D_p$，$d\ge1$ 固定。若保留的地址集 $S$ 包含 $\bigcup_{p\in P}D_p$，称 $P$ 可读。允许读数使用共同的额外信息，只假设对每个 $S$，有可读项的层数至多
$$
                         m^{o(1)}(1+|S|)^\alpha,\qquad \alpha\ge1    \tag{1}
$$
其中 $\alpha$ 固定，误差一致。

**定理。** 所需的地址数满足
$$
            \boxed{\quad s\ge m^{(1+1/(kd))/\alpha-o(1)}.\quad}       \tag{2}
$$
只用全体地址代入 (1) 直接可见的指数为 $1/\alpha$。这里利用一个点在各层用同一份清单。实际计算时可以只读该清单的一部分。

<a id="sample"></a>

## 2　重地址一定保留

若 $a<1/\alpha$，全部点的清单之并只有 $m^{a+o(1)}$ 个地址，却需读至少 $m^{1-o(1)}$ 层，已违反 (1)。故设 $a\ge1/\alpha$。固定 $0<\theta<1/\alpha$。出现在至少 $m^{a-\theta}$ 个点的清单中的地址一律保留，共至多 $m^{\theta+o(1)}$ 个。其余各地址独立以概率 $\pi=m^{-\theta/(kd)}$ 保留。

设层 $j$ 有 $M_j$ 项。从这一层贪心取项，要求各项所用的非重地址集两两不交。因该层的点集本身两两不交，每取一项至多排除 $kd\,m^{a-\theta}$ 个其他项。所取项的可读事件独立，每项概率至少 $\pi^{kd}=m^{-\theta}$。因此
$$
 \Pr(\text{层 }j\text{ 可读})\ \ge\
           c_{k,d}\min(1,M_j/m^a).
$$
由 $M_j\le m^{a+o(1)}$ 及总项数，预期可读层数至少 $m^{1-o(1)}$。另一方面，二项变量的固定阶矩或先取整数阶矩再用幂平均，给出
$$
                \mathbb E(1+|S|)^\alpha
           \le C_\alpha(1+m^{\theta+o(1)}+s m^{-\theta/(kd)})^\alpha .
$$
代入 (1)，由 $\theta<1/\alpha$ 推出 $s\ge m^{1/\alpha+\theta/(kd)-o(1)}$。令 $\theta$ 趋近 $1/\alpha$ 即得 (2)。$\square$

<a id="linear"></a>

## 3　线性读出与有理读出

用 [1929 第 4 节](1929_the_early_seed_exponent_at_five_quarters_for_short_abscissae.md#early) 中任意 $m^{5+o(1)}$ 个早段点 $U$。给它们一份估计 $\widehat Y$，误差至多 $\tau\exp(m^{o(1)})$。取分层时的 $g$ 充分大。每行的合格三元组有 $m^{3-o(1)}$ 个，估计弦高模落在 $[h_j/2,2 B_j]$ 内。每点在同层至多使用 $m^{o(1)}$ 次，故每取一组三点至多排除 $m^{2+o(1)}$ 个同层三元组。逐层取极大不交族，总共得到 $m^{6-o(1)}$ 项。可用 $a=5,k=3$。

在共同短横坐标参数外，再给 $s$ 个地址，每地址存至多 $m^{o(1)}$ 个任意实数。每点预先选择至多 $d$ 个地址。允许 $\widehat Y_p$ 为该点所读实数的仿射函数，系数为共同参数的短表示。要求每点所有系数可用共同分母，次数有固定上界，整数系数位数 $m^{o(1)}$，各点可用不同分母。则
$$
                         s\ge m^{1+1/(3d)-o(1)}.                   \tag{3}
$$
确实，保留 $S$，对可读三元组清分母，分子的整数线性形式只用已保留实数及常数一各乘共同参数的有界次单项式，共 $(1+|S|)m^{o(1)}$ 项。分母只用 $m^{o(1)}$ 项。按 [1435](1435_sharp_counts_of_doubling_values_of_integer_linear_forms_and_their_quotients.md#main) 计非零绝对值的二进档，商只占 $(1+|S|)m^{o(1)}$ 个档。这是 (1)，$\alpha=1$。

更一般地，若三点的读数清分母后，分子、分母分别是关于所读地址实数次数至多 $D_1,D_2$ 的多项式，横坐标共同参数次数及系数位数仍如上，则可取 $\alpha=D_1+D_2\ge1$。因为两边的项数上界分别为 $m^{o(1)}(1+|S|)^{D_i}$，商的档数至多是两边档数乘积的两倍。次数条件也可改成直接给出 (1) 的读数限制。$\square$

关键是地址数按全体点计一次。若允许一个点在不同层另选完全不同的地址，逐层存一个数就能让任意多组点读同样的本层值。

---

<a id="english"></a>

## A power cost for reading only a few inputs per point

Use at most $m^{a+o(1)}$ points. Each layer $j$ contains pairwise disjoint nonempty sets $P$ of at most $k$ points, with at least $m^{a+1-o(1)}$ sets in total. Positive readings $v_P$ are separated by layer, any reading in a later layer being at least twice any in an earlier layer.

There are $s$ addresses. Each point $p$ has a fixed list $D_p$ of at most $d$ addresses, with $k,d\ge1$ fixed. Call $P$ readable from $S$ if $S$ contains the union of its points' lists. Allow additional shared information. Assume just that for every $S$ the number of layers containing a readable set satisfies (1), uniformly for a fixed $\alpha\ge1$.

**Theorem.** The number of addresses satisfies (2). Using the entire set of addresses in (1) alone would give exponent $1/\alpha$. The gain comes from using the same list for a point throughout. It is permissible to use only part of that list.

**Proof.** We may assume $a\ge1/\alpha$, since the union of all lists has size at most $m^{a+o(1)}$ and reads at least $m^{1-o(1)}$ layers. Fix $0<\theta<1/\alpha$. Retain all heavy addresses, those on the lists of at least $m^{a-\theta}$ points, numbering at most $m^{\theta+o(1)}$. Retain every other address independently with probability $\pi=m^{-\theta/(kd)}$.

In a layer of $M_j$ sets, greedily choose sets with disjoint collections of nonheavy addresses. Since the point sets in that layer are disjoint, each selection rules out at most $kd\,m^{a-\theta}$ other sets. Readability events for the selected sets are independent, each of probability at least $\pi^{kd}=m^{-\theta}$. Thus the probability of reading the layer is at least $c_{k,d}\min(1,M_j/m^a)$. As $M_j\le m^{a+o(1)}$, the expected number of layers read is at least $m^{1-o(1)}$. Binomial moments of order $\lceil\alpha\rceil$ and the power mean inequality give
$$
 \mathbb E(1+|S|)^\alpha
    \le C_\alpha(1+m^{\theta+o(1)}+s m^{-\theta/(kd)})^\alpha .
$$
By (1) and $\theta<1/\alpha$ we have $s\ge m^{1/\alpha+\theta/(kd)-o(1)}$. Let $\theta$ tend to $1/\alpha$. $\square$

### Linear and rational readings

Fix any $m^{5+o(1)}$ early points $U$ as in [1929, Section 4](1929_the_early_seed_exponent_at_five_quarters_for_short_abscissae.md#english). Suppose their estimated ordinates have error at most $\tau\exp(m^{o(1)})$. Choose $g$ sufficiently large. Every retained row supplies $m^{3-o(1)}$ triples whose estimated absolute gaps belong to $[h_j/2,2B_j]$. Each point occurs at most $m^{o(1)}$ times per layer, so selecting a triple excludes at most $m^{2+o(1)}$ triples in that layer. Taking maximal disjoint families gives $m^{6-o(1)}$ sets altogether. Use $a=5,k=3$.

In addition to the shared short horizontal parameters give $s$ addresses, each storing up to $m^{o(1)}$ arbitrary real numbers. A point selects at most $d$ addresses in advance. Its estimate may be affine in the reals read there with coefficients given by short expressions in the shared parameters. Require one common denominator per point, bounded degree and integer coefficient bit sizes $m^{o(1)}$. Different points may use different denominators. Then (3) holds. Indeed after clearing denominators, readable numerators use integer linear forms on at most $(1+|S|)m^{o(1)}$ terms, each a retained real or one times a bounded-degree monomial in the shared parameters. Denominators use only $m^{o(1)}$ terms. By [1435](1435_sharp_counts_of_doubling_values_of_integer_linear_forms_and_their_quotients.md#english) the nonzero absolute quotients occupy at most $(1+|S|)m^{o(1)}$ dyadic bins. This gives (1) with $\alpha=1$.

If instead the numerator and denominator of the triple reading have degrees at most $D_1,D_2$ in the reals at the addresses used, with the same shared degree and coefficient bounds, take $\alpha=D_1+D_2\ge1$. The respective term counts are bounded by $m^{o(1)}(1+|S|)^{D_i}$, and the quotient bin count is at most twice the product of the two bin counts. $\square$

The address count is shared across all points. If the same point could use unrelated addresses at different layers, storing one number per layer could give arbitrarily many sets the same reading at each layer.
