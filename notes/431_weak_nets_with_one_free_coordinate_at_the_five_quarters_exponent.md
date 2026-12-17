# 431　一个坐标可以任意取值时，平面凸集弱网的 $5/4$ 指数上界

2026-12-18 · [English proof](#english) · [手册第 2 问](https://arxiv.org/pdf/1702.03676#page=21) · [先前上界](427_planar_weak_nets_with_one_free_coordinate_via_line_blocks.md#main) · [末步抽样](429_time_slabs_for_the_last_step_of_a_recovery_tree.md#main) · [指数计算](430_four_leaves_for_large_blocks_and_the_quarter_threshold.md#main)

<a id="main"></a>

## 1　结论

令 $R=1/\varepsilon\to\infty$。沿用 [427](427_planar_weak_nets_with_one_free_coordinate_via_line_blocks.md#main) 的短表示。全部受限坐标是同一批 $R^{o(1)}$ 个任意实参数的有理函数，分子分母次数有固定上界，每个整数系数用 $R^{o(1)}$ 位，分母实际非零。

**定理 1。** 平面上，若在某组仿射坐标中横坐标有短表示，纵坐标任意，则对有限支撑概率测度和全部凸集，有大小至多
$$
                     \boxed{R^{5/4+o(1)}}                          \tag{1}
$$
的弱 $1/R$ 网。在固定维数 $d\ge2$，若 $d-1$ 个坐标合在一起有短表示，剩余一个任意，上界为 $R^{d-1+1/4+o(1)}$。

这里不限制横坐标的间距比。本篇把 427 的 $24/19$ 改进到 $5/4$。手册第 2 问对任意实点集的紧阶仍开放。没有给出 $O(R^{5/4})$ 的端点常数界。

<a id="setup"></a>

## 2　从大弱网到有三个位置的表

固定 $1/4<a<1/2$，$p=1+a$，固定充分小的 $\eta>0$。假设等权表沿一列 $R\to\infty$ 需要超过 $R^{p+3\eta}$ 个刺点。重作 [427 第 2 节](427_planar_weak_nets_with_one_free_coordinate_via_line_blocks.md#inverse) 的两次选表。这里仅用到其中的提取部分。先在 [378](378_many_long_rows_with_separated_directions_on_arbitrary_inputs.md#main) 取 $a+\eta<1/2$、$\eta$、$A=1$，再在 [354](354_density_selection_and_spread_over_recovery_blocks.md#main) 取本篇的 $a,p$。两个步骤都不要求 $a=5/19$。记 $L=\log(2R)$，归纳所得条件如下。

* $N=rm$ 个标号，$J=rD$ 行，每行 $m\ge L^{20}r^a$ 项，$R^{c_\eta}\le r\le R^{1+o(1)}$，各规模至多 $r^{O(1)}$。有 [428 式 (1)](428_squared_intersections_with_earlier_interpolated_labels.md#main) 及带宽条件，$D/T\ge r^a R^{\eta/4}$。
* [423](423_weighted_transitions_across_a_geometric_incidence_table.md#main) 两条假设成立，分别由 354 和 [397](397_ordering_parallel_chains_for_unbalanced_incidence_bounds.md#main) 给出。各行在 $0\le x\le1$ 内，所有割线斜率与本行方向相差至多 $10H_i$，共标号行的这些斜率区间不交。故不同行至多共用一个标号。

令 $\tau=H_{\lfloor J/2\rfloor}$。如 [427 第 3 节](427_planar_weak_nets_with_one_free_coordinate_via_line_blocks.md#heights)，用 [371](371_common_distance_scales_from_local_bins_and_rank_quantiles.md#main) 和 [300 第 2 节](300_two_horizontal_scales_for_stable_interpolation.md#patch) 在前半行中除 $o(J)$ 行外选取三个位置，按两个横距尺度分成 $r^{o(1)}$ 组。每个位置含 $mr^{-o(1)}$ 项，中段含 $(1-o(1))m$ 项。

**对任一截止行都可传递精度。** 在组内，只用截止行及以前的行激活时，每个种子行付两个真实高度。以截止高度 $\tau'$ 代替 $\tau$，用 [300 第 3 节](300_two_horizontal_scales_for_stable_interpolation.md#precision) 的双尺度计算。由行跨度至多一，可取斜率误差参数 $10\tau'$。每一固定轮数后，各位置和中段的所有估计误差至多 $C_*\tau'$，其中近距的两个位置保留所需的额外精度。常数只取决于轮数。下文先在每块的截止行使用这条性质，最后在整个前半行使用一次。

<a id="activate"></a>

## 3　先在任意足够大的余表恢复一批行

选固定 $V$ 使 $J\le r^V$，按 [430](430_four_leaves_for_large_blocks_and_the_quarter_threshold.md#main) 选 $H,\delta$，再取 [429](429_time_slabs_for_the_last_step_of_a_recovery_tree.md#main) 的固定递推参数。对任一组内大小为 $Jr^{-o(1)}$ 的任意子族 $\mathcal F$ 使用 429，得到 $\mathcal W$、相对块大小指数 $v$ 和相应清单。取 430 所给树高，入根分别用第一、第二位置。

逐块验证 [428 引理 2](428_squared_intersections_with_earlier_interpolated_labels.md#kernel) 的新条件。能通向此块的中间标号在块内至少一条行上有匹配位置。用块的固定种子和段内推导，在每个这样的标号上固定一份普通精度估计。上节保证精度可用本块的截止高度。只有固定个种子高度，插值深度有固定上界，横坐标的共同仿射变换至多增加两个参数。故 [427 第 4 节](427_planar_weak_nets_with_one_free_coordinate_via_line_blocks.md#short) 给出 $B(W_\gamma)=r^{o(1)}$，对所有块一致。429 保证抽到该块的父行晚于块截止，且选叶行时不再读取父行。这就允许使用 428。在内部结点按 429 的无时间限制上界计数。

现在 430 式 (1) 对全部掩码成立。对两个入根位置各按 [424 第 3 节](424_partial_leaf_prescriptions_in_binary_recovery_trees.md#sample) 独立抽块。共同输入中除 $o(1)$ 比例外，两棵树删后都保留至少一半质量。对每个这样的输入，两份推导均可找到的概率趋于一。期望选块数合计至多 $2^{H+1}r^{a-\delta}$。每块只需常数个种子。由平均和 Markov 不等式，有一次选择用至多 $r^{a-\delta/2}$ 个种子行同时激活 $Jr^{-o(1)}$ 个输入。确实先激活块，再由叶到根激活，两棵根行提供两个不同位置。总轮数至多 $t_1+H+1$，与子族无关。**这里得到的是亚幂比例，未要求达到 $\mathcal F$ 的一半。**

<a id="finish"></a>

## 4　合并后从后半行导出矛盾

对每一组分别至多作 $\lfloor r^{\delta/8}\rfloor$ 次选择。每次在上述种子预算、轮数内选择能激活最多尚未覆盖行的一批种子。若沿子序列仍剩至少固定正比例的 $J$ 行，则其中某组的最终余表有 $Jr^{-o(1)}$ 行。用第 3 节处理这一余表，能激活其中 $Jr^{-o(1)}$ 行。它们在每次选择前均尚未覆盖，故每一次最优选择至少新覆盖这么多行。次数乘此下界超过 $J$，矛盾。

把各次种子合并，轮数不必相加。组数为亚幂，按每个种子行两个真实高度，合计
$$
             s\le r^{a-\delta/2+\delta/8+o(1)}\le r^{a-\delta/4}.
$$
用共同的 $\tau$ 作误差尺度。在已激活的前半行的中段并集 $U$ 上，每个标号只留一份普通精度估计。用 354 的密度不等式，有 $|U|/N\ge 2^{-1/p}-o(1)$。再对补集使用同一估计，因为 $2\cdot2^{-1/p}>1$，后半行中至少有固定比例的行在 $U$ 中有固定比例的项。

由 [373 定理 1](373_multiple_matchings_at_separated_scales_of_affine_error.md#main)，估计表上至少有 $\Omega(D/(TL^7))$ 个非空分离误差区间。由短表示和 427 的整数计数，估计的正三点误差至多占 $s R^{o(1)}$ 个二进档。这两式与 $D/T\ge r^a R^{\eta/4}$ 矛盾。

先任取小 $\eta$，再让 $a$ 下降到 $1/4$。对权重作总变差小于 $1/(2R)$ 的有理逼近并按分母复制，以 $2R$ 作网。固定高维使用 [302 第 3 节](302_weak_nets_over_finitely_many_real_parameters.md#transfer)，只需把根节点的平面上界乘 $O_d(R^{d-2}\log(2R))$。这就证明定理 1。$\square$

**两个算术使用点。** 第 3 节对每块的常数个种子使用一次，控制来自未来行的大交。第 4 节对合并后的种子再使用一次，限制可出现的误差区间。若推广到任意横坐标，这两处都需要另行论证。

<a id="english"></a>

## English proof

### 1. Statement

Put $R=1/\varepsilon\to\infty$. A joint short representation as in Note 427 uses bounded-degree rational functions of the same $R^{o(1)}$ real parameters, with $R^{o(1)}$ bits per integer coefficient and no vanishing evaluated denominators.

**Theorem 1.** In affine coordinates with short abscissae and arbitrary ordinates, every finitely supported probability measure in the plane has a weak $1/R$ net for convex sets of size at most
$$
                            R^{5/4+o(1)} .                          \tag{1}
$$
In fixed dimension $d\ge2$, if $d-1$ coordinates are jointly short and the remaining one is unrestricted, the bound is $R^{d-1+1/4+o(1)}$.

Horizontal spread is unrestricted. This improves $24/19$ in Note 427 to $5/4$. The tight order for arbitrary real inputs in Handbook Problem 2 remains open. No constant-factor endpoint bound is claimed.

### 2. Obtain the three positions

Fix $1/4<a<1/2$, $p=1+a$ and sufficiently small fixed $\eta>0$. Suppose that equal-weight tables along a sequence $R\to\infty$ require more than $R^{p+3\eta}$ piercing points. Repeat only the two selections in Note 427, Section 2. Use $a+\eta<1/2$, $\eta$, $A=1$ in Note 378, then the present $a,p$ in Note 354. Neither step needs $a=5/19$. Write $L=\log(2R)$. We obtain the following.

* There are $N=rm$ labels and $J=rD$ rows of size $m\ge L^{20}r^a$ with $R^{c_\eta}\le r\le R^{1+o(1)}$ and all sizes polynomial in $r$. The strip hypotheses and (1) of Note 428 hold and $D/T\ge r^a R^{\eta/4}$.
* Notes 354 and 397 give the two hypotheses of Note 423. Row entries have $0\le x\le1$ with all secant slopes within $10H_i$ of the row direction. These intervals are disjoint for rows sharing a label, so distinct rows share at most one label.

Set $\tau=H_{\lfloor J/2\rfloor}$. As in Note 427, Section 3, apply Note 371 and Note 300, Section 2, to choose three positions in all but $o(J)$ first-half rows. Group by the two horizontal scales into $r^{o(1)}$ groups. Position sizes are $mr^{-o(1)}$ and each middle has size $(1-o(1))m$.

**Any cutoff works.** For activation within a group using only rows at or before a cutoff of height $\tau'$, pay two true ordinates per seed row. Use Note 300, Section 3, with tolerance parameter $10\tau'$ since row spans are at most one. After any fixed number of rounds the errors on the positions and the middle are at most $C_*\tau'$, with the required extra precision on the two close positions. The constant depends only on the round bound. We use this first at each block cutoff and later throughout the first half.

### 3. Cover a subpower fraction of any sufficiently large remainder

Fix $V$ with $J\le r^V$. Choose $H,\delta$ from Note 430 and the fixed recursive parameters from Note 429. For any subfamily $\mathcal F$ of $Jr^{-o(1)}$ rows in one group, use Note 429 to obtain $\mathcal W$, the block exponent $v$ and the lists. Choose the tree height from Note 430 with input positions one and two in separate experiments.

Verify Note 428, Lemma 2, block by block. Each intermediate label leading to the block occurs in a matching position in some row of that block. Use the fixed seeds of the block and its within-slab activation, fixing one ordinary estimate per such label. Section 2 allows precision measured at the block cutoff. We have a bounded number of seed ordinates, bounded interpolation depth, and at most two extra parameters for the common affine change of horizontal variable. Thus Note 427, Section 4, gives $B(W_\gamma)=r^{o(1)}$ uniformly. Note 429 ensures the parent is later than the cutoff whenever this block is drawn, with no access to the parent needed in sampling from the intermediate label. This proves the extra conditions of Note 428. At internal nodes use the unrestricted support cap of Note 429.

Now (1) of Note 430 holds for every mask. Sample blocks independently for each input position by Note 424, Section 3. All but an $o(1)$ fraction of common inputs retain at least half the mass in both experiments. For each of them both proofs exist with probability tending to one. The combined expected number of selected blocks is at most $2^{H+1}r^{a-\delta}$. Each needs only a constant number of seeds. By averaging and Markov's inequality, at most $r^{a-\delta/2}$ seed rows suffice to activate $Jr^{-o(1)}$ inputs together. Activate the blocks, then the two trees from the bottom up. Their root rows supply two distinct positions. The round bound $t_1+H+1$ is independent of the subfamily. We only need a subpower fraction here.

### 4. Combine and use the second half

Within each group perform at most $\lfloor r^{\delta/8}\rfloor$ selections, each maximizing the number of newly activated rows under the given budget and round bound. If a fixed positive fraction of $J$ rows remained along a subsequence, some group's final remainder would have $Jr^{-o(1)}$ rows. Section 3 would cover $Jr^{-o(1)}$ of that remainder. These rows were available at every choice, so the same lower bound holds on every increment, exceeding $J$ in total.

Combine all seeds without adding the round counts. With a subpower number of groups and two ordinates per seed row, the total is
$$
                   s\le r^{a-\delta/2+\delta/8+o(1)}
                     \le r^{a-\delta/4}.
$$
Use the common height $\tau$. Fix one ordinary estimate on each label of the union $U$ of the middles of activated first-half rows. Note 354 gives $|U|/N\ge2^{-1/p}-o(1)$. The same bound on rows concentrated in the complement, and $2\cdot2^{-1/p}>1$, show that a positive fraction of second-half rows have a fixed positive fraction of entries in $U$.

Note 373, Theorem 1, gives at least $\Omega(D/(TL^7))$ occupied separated intervals in the estimates. By short representation and the integer count of Note 427, the positive estimated three-point errors occupy at most $s R^{o(1)}$ dyadic bins. These bounds contradict $D/T\ge r^aR^{\eta/4}$.

Let $\eta$ be arbitrarily small and then decrease $a$ to $1/4$. For weights approximate in total variation within $1/(2R)$ by rational weights, replicate and use $2R$. In fixed higher dimensions Note 302, Section 3, multiplies the root planar estimate by $O_d(R^{d-2}\log(2R))$. This proves Theorem 1. $\square$

The arithmetic input enters twice. Section 3 uses a constant number of seeds per block to limit large intersections with later rows. Section 4 bounds the error intervals for the combined seeds. Both steps require further arguments for unrestricted abscissae.
