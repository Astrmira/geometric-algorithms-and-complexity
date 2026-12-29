# 1930　每一层的全部弦高只要亚幂个公共实数，逐项重建误差远小于层下端

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [分层整数和](1926_layerwise_recovery_from_actual_readings_by_counting_integer_sums.md#rescale) · [种子上界](1928_a_fourth_power_seed_bound_and_sparse_closures_near_equality.md#main) · [端点提取](1929_the_early_seed_exponent_at_five_quarters_for_short_abscissae.md#early) · [少量查询的代价](1931_a_power_cost_for_using_only_a_few_addresses_per_point.md#main) · [有限核验](../experiments/handbook_20261223/layer_readings_interpolation_masks_and_address_sampling.py) · [English proof](#english)

<a id="main"></a>

## 1　可以选择真实三点弦高作为公共输入

在 [1929](1929_the_early_seed_exponent_at_five_quarters_for_short_abscissae.md#main) 的 $5/4$ 假设下，存在 $m^{5+o(1)}$ 条后段行，每行保留 $m^{1+o(1)}$ 项。可分为 $m^{1+o(1)}$ 个有序层，每层有 $m^{5+o(1)}$ 次点行关联，每点每层至多 $m^{o(1)}$ 次。给任意预定 $g_0=m^{o(1)}$，可取 $g\ge g_0$，$g=m^{o(1)}$，$g/\log m\to\infty$，以及 [1929 式 (3)](1929_the_early_seed_exponent_at_five_quarters_for_short_abscissae.md#early) 的 $h_j,B_j$。每行至少有 $m^{3-o(1)}$ 个三元组满足 $|L_P(Y)|>h_j$，所有三元组满足 $|L_P(Y)|\le B_j$。$L_P$ 是中间纵坐标减去两端仿射内插值。

**定理。** 每层 $j$ 可指定本层行内至多 $m^{o(1)}$ 个三元组组成的集合 $A_j$，使本层每条行上每个三元组 $P$ 都满足
$$
 \boxed{\quad
       \left|L_P(Y)-\sum_{Q\in A_j}a_{PQ}L_Q(Y)\right|
                                  \le h_j e^{-g/3}.\quad}            \tag{1}
$$
系数 $a_{PQ}$ 模至多 $2e^{g/10}$。系数只用一份 $m^{o(1)}$ 个共同实参数的表，均为整系数有理式，次数、对数系数和及实际出现的单项式数均为 $m^{o(1)}$，分母非零。选哪些三元组和哪些式子可以看过真实值再定。若原横坐标为短有理数并以横坐标差作归一，则系数本身可取 $m^{o(1)}$ 位有理数。

特别是，逐行另付两个端点的高度后，其余点的纵坐标都可用横坐标内插和 (1) 重建。不同的行共享同一批修正量。给每层的输出包含全部保留行的全部三点弦高，近于零者也包括在内。

<a id="dimension"></a>

## 2　先控制总输入数

用 [1928 定理 1](1928_a_fourth_power_seed_bound_and_sparse_closures_near_equality.md#main) 及 [1929](1929_the_early_seed_exponent_at_five_quarters_for_short_abscissae.md#early) 选 $m^{1+o(1)}$ 条种子行，激活 $1-o(1)$ 比例的早行。对每个固定 $\epsilon>0$ 的生成，深度有固定界，故一次估计弦高所需的插值树大小及清分母后关于横坐标公共参数的次数均有固定界。先固定 $\epsilon$ 让 $m$ 增长，再对 $\epsilon$ 作充分慢的对角选择，使以下界同时成立。

* 取这些早行给出的 $m^{5+o(1)}$ 个点作 $U$，每点固定一份估计 $\widehat Y$，最大误差至多 $\tau\exp(m^{o(1)})$。
* 对 $U$ 中任一横坐标互异的三元组 $P$，有
$$
              d_P L_P(\widehat Y)=\sum_{\nu=1}^n M_{P\nu} Z_\nu,
                  \qquad n\le m^{1+o(1)}.                           \tag{2}
$$
这里 $Z_\nu$ 遍历种子纵坐标乘共同参数的单项式，$M_{P\nu}$ 是整数，对数绝对值上界为 $m^{o(1)}$。$d_P$ 是这些参数的非零整数多项式值，次数及对数系数和为 $m^{o(1)}$。用到的**全体**横坐标单项式总数也是 $m^{o(1)}$，连分母在内。确实，对任何固定轮数，$r=m^{o(1)}$ 个参数的有界次单项式总数仍是 $m^{o(1)}$。这正是对角选择还要控制的量。
* 由 [1435](1435_sharp_counts_of_doubling_values_of_integer_linear_forms_and_their_quotients.md#main)，全部 $|d_P|$ 只占 $K=m^{o(1)}$ 个二进档。短有理数情形也可直接用各式的整数公分母。

这里为一条种子行付两个真实高度，估计后只用纵坐标的线性组合。无需在所有行上分别估计同一个点。

## 3　层与层之间共用一次计数

取 $g$ 充分大，压过 $g_0$、$\log m$、矩阵系数的对数界和估计误差相对 $\tau$ 的对数界，使后三者均为 $o(g)$。应用 [1929 第 4 节](1929_the_early_seed_exponent_at_five_quarters_for_short_abscissae.md#early)，分层时用 $4g$ 代替 $g$。因 $L_P$ 系数一范数为二，估计读数与真实读数相差至多 $h_j e^{-2g}$。每层估计读数的模至多 $2 B_j$，相邻层仍有 $e^g$ 以上的所需间隔。对所有行的所有三元组使用 (2) 和 [1926 式 (4)](1926_layerwise_recovery_from_actual_readings_by_counting_integer_sums.md#rescale)。给出 (1)，且
$$
                             \sum_j |A_j|\le(1+o(1))nK
                                              \le m^{1+o(1)}.       \tag{3}
$$
系数为短整数比乘 $d_Q/d_P$，满足所列各界。每层必有一个选中项，否则模大于 $h_j$ 的读数无法满足 (1)。

最后，每层点行关联数 $I_j\le m^{5+o(1)}$，总和 $m^{6+o(1)}$。按 $I_j$ 和 $|A_j|$ 双重二进分档，选关联最多的一档。它仍有 $m^{6+o(1)}$ 次关联，故至少有 $m^{1-o(1)}$ 层。由 (3) 至多有 $m^{1+o(1)}$ 层且档内每层 $|A_j|\le m^{o(1)}$，于是每层 $I_j=m^{5+o(1)}$。删除其他层保持全部断言。$\square$

此结论只用到一列真实坐标。没有给纵坐标增加算术假设，也未把估计表当作精确仿射提升。

---

<a id="english"></a>

## Subpower many actual gaps recover all the three-point gaps in a layer

Under the $5/4$ hypothesis of [1929](1929_the_early_seed_exponent_at_five_quarters_for_short_abscissae.md#english), take $m^{5+o(1)}$ late rows of length $m^{1+o(1)}$, in $m^{1+o(1)}$ ordered layers of $m^{5+o(1)}$ incidences each, with at most $m^{o(1)}$ uses of each point per layer. For any prescribed $g_0=m^{o(1)}$ we may choose $g\ge g_0$ with $g=m^{o(1)}$ and $g/\log m\to\infty$, and thresholds $h_j,B_j$ as in (3) of 1929. For each row at least $m^{3-o(1)}$ triples have $|L_P(Y)|>h_j$, and all have $|L_P(Y)|\le B_j$. The signed gap $L_P$ is the middle ordinate minus the interpolant through the ends.

**Theorem.** In each layer $j$ choose at most $m^{o(1)}$ triples $A_j$ within its rows. They can be chosen so that (1) holds for every triple of every row in the layer. The coefficients have modulus at most $2e^{g/10}$ and are rational expressions over the integers in a single shared table of $m^{o(1)}$ real parameters. Degrees, logarithmic coefficient norms and numbers of monomials are all $m^{o(1)}$, with nonzero denominators. Choices of triples and formulas may use the actual values. For short rational abscissae normalized by horizontal differences, the coefficients themselves can be rationals of $m^{o(1)}$ bits.

Paying additionally for the two endpoint ordinates per row, one can reconstruct all other ordinates by interpolation and (1). All rows share the corrections. The estimate includes even triples of very small gap.

**Proof.** Apply [1928, Theorem 1](1928_a_fourth_power_seed_bound_and_sparse_closures_near_equality.md#english) to [1929](1929_the_early_seed_exponent_at_five_quarters_for_short_abscissae.md#english). Use $m^{1+o(1)}$ seed rows to activate a $1-o(1)$ fraction of the early family. For every fixed $\epsilon>0$ the round bound is fixed. Hence the tree size per gap and the degree in the horizontal parameters after clearing denominators are bounded at fixed $\epsilon$. Diagonalize sufficiently slowly for the following properties.

* Use the $m^{5+o(1)}$ points given by those activated early rows as $U$. Fix one estimate per point with maximum error at most $\tau\exp(m^{o(1)})$.
* For every triple of points of $U$ with distinct abscissae we have (2), with $n\le m^{1+o(1)}$. Here the $Z_\nu$ are seed ordinates times monomials in the shared parameters. The matrix is integral with logarithmic entry bound $m^{o(1)}$. The clearing factor $d_P$ is a nonzero value of an integer polynomial of degree and logarithmic coefficient norm $m^{o(1)}$. The number of distinct monomials in the horizontal parameters over all formulas, including the denominators, is $m^{o(1)}$. At every fixed round count we have bounded degree in $m^{o(1)}$ variables. Retain the bound on monomial count when diagonalizing.
* By [1435](1435_sharp_counts_of_doubling_values_of_integer_linear_forms_and_their_quotients.md#english) the absolute factors $|d_P|$ occupy only $K=m^{o(1)}$ dyadic bins. For short rational abscissae one may clear by ordinary integer denominators.

We use two true ordinates per seed row. All subsequent operations are linear in these ordinates.

Choose $g\ge g_0$ so that $\log m$, the logarithmic matrix bound and the logarithmic error bound relative to $\tau$ are $o(g)$. Use Section 4 of 1929 with $4g$ in place of $g$. Since $L_P$ has coefficient norm two in $\ell^1$, estimated and actual readings differ by at most $h_j e^{-2g}$. The estimated moduli are at most $2B_j$, leaving the required separation of at least $e^g$ between layers. Apply [1926, (4)](1926_layerwise_recovery_from_actual_readings_by_counting_integer_sums.md#english) to (2) across all triples. This proves (1) and (3). The coefficients are short integer ratios times $d_Q/d_P$. Every layer needs at least one selected triple since it contains a reading of modulus greater than $h_j$.

Finally the layer incidence counts $I_j$ are at most $m^{5+o(1)}$ and sum to $m^{6+o(1)}$. Keep a heaviest pair of dyadic bins for $I_j,|A_j|$, weighted by incidences. It retains $m^{6+o(1)}$ incidences, hence at least $m^{1-o(1)}$ layers. By (3) there are at most $m^{1+o(1)}$ layers and each retained one has $|A_j|\le m^{o(1)}$. Consequently every retained $I_j$ is $m^{5+o(1)}$. All conclusions survive the restriction. $\square$

The ordinates require no arithmetic assumption. The argument uses real errors throughout.
