# 1462　临界行长达到 $R^{1/2-o(1)}$，使用原输入的互异点

2026-12-24 UTC · 手册第 2 问 · [原参数比](405_a_subsquare_root_parameter_reduction_for_planar_weak_nets.md#scale) · [密度选取](354_density_selection_and_spread_over_recovery_blocks.md#main) · [不平衡关联](397_ordering_parallel_chains_for_unbalanced_incidence_bounds.md#main) · [English proof](#english)

<a id="main"></a>

## 1　选表的两个指数可以不同

设一列平面有限支撑概率在 $R=1/\varepsilon\to\infty$ 时需要至少 $R^{3/2-o(1)}$ 个弱网点。此前得到临界表时只用到了 $r\ge R^{1/24}$，其中 $r$ 是标号数与行长之比。现在可取
$$
             r=R^{1+o(1)},\qquad m=R^{1/2+o(1)},\qquad
                        N,J=R^{3/2+o(1)}.
$$
这里 $m,N,J$ 分别是最终行长、标号数和行数。可以让标号来自互异的原输入点，保留严格凹性、窄带、割线、历史条件以及共点行的方向间隔。即使事先声明质量至多 $R^{-\delta}$ 的点集不得作为标号，仍可抽出这样的表，$\delta>0$ 任意固定。

行长下限继续使用指数 $a\to1/2$。在[最大化的目标](354_density_selection_and_spread_over_recovery_blocks.md#main)中另取固定指数 $p=5/4$。这样既保住共同横区间的选取，又让有效行数下界含有 $R^{1/4-o(1)}r^{5/4}$。与关联上界 $r^{3/2+o(1)}$ 比较，立即迫使 $r=R^{1+o(1)}$。不必再进行第二轮标号抽样。

## 2　对子集的后果

将[共同标号](953_a_light_child_at_every_prescribed_rank_in_a_true_row.md#thresholds)和[双向分散](954_simultaneous_power_spread_in_rows_and_pencils.md#main)用于所取表。[组内割线估计](1461_a_hereditary_lower_bound_on_projective_dimension_from_secants_in_ordered_rows.md#main)给出 $R^{3/2+o(1)}$ 个真实点，其中任意 $R^{3/2+o(1)}$ 个若能在规定的小扰动后由多项式高度的整数向量作射影表示，则维数至少为 $R^{1/5-o(1)}$。这个指数与[受限输入上界](1460_extending_a_same_class_secant_to_a_distant_group.md#main)相对应，但仍未确定一般平面弱网的阶。

<a id="english"></a>

# Full-scale extraction of ordered rows from the original planar input

**Abstract.** Suppose planar inputs require weak nets of size at least $R^{3/2-o(1)}$ for convex sets of mass $1/R$. We obtain ordered rows of length $R^{1/2+o(1)}$ on $R^{3/2+o(1)}$ distinct original sites. The number of rows is $R^{3/2+o(1)}$. The proof separates the exponent in the minimum row length from the exponent in a density maximization. This preserves the input scale in subsequent necessary conditions.

## 1. Statement

Let $R\to\infty$ and let $\mu$ be a finitely supported planar probability. Assume the minimum weak $1/R$-net size is at least $R^{3/2-o(1)}$. Fix a nonconstant affine coordinate $x$ and a constant $A\ge1$. A set of sites of total mass at most $R^{-\delta}$ can be declared unavailable, for any fixed $\delta>0$.

**Theorem 1.** There is a table on $N$ distinct available sites with $J$ ordered rows of length $m$ satisfying
$$
             m=R^{1/2+o(1)},\qquad N,J=R^{3/2+o(1)}.                \tag{1}
$$
After a common positive affine change of $x$ and possibly a common vertical reflection, the sites have $0\le x\le1$. In each row the sites have distinct abscissae and form a strictly concave chain. There are nondecreasing heights $H_i>0$ and graphs $\ell_i(x)=s_i x+b_i$ with
$$
   |y_p-\ell_i(x_p)|\le H_i/100,\qquad
        \left|\frac{y_p-y_q}{x_p-x_q}-s_i\right|\le10H_i
                                  \quad(p,q\text{ distinct in row }i).
$$
Rows sharing a site have
$$
                  |s_i-s_j|>\exp((\log(2R))^A)\max(H_i,H_j).
$$
For any affine graph and $v\ge0$, among entries of a row with at least $t$ prior uses at heights at least $16v$, at most $m^{o(1)}(m/t+1)$ lie within vertical distance $v$ of the graph, uniformly in the graph, $v$ and positive integer $t$.

## 2. Initial sampling and repetitions

Rationalize the weights at total variation cost less than $1/(4R)$, use repeated labels and increase $R$ by a factor two, rounding up. A net for the new problem suffices for the old. A forbidden set has new mass at most $R^{-\delta'}$ for some fixed $\delta'>0$, using the new parameter which we again call $R$.

Let $L=\log(2R)$ and $E=\exp\sqrt L$. Use the [ordered row extraction](370_ordered_rows_for_arbitrary_planar_tables_and_all_sampled_centers.md#english) with its [strict concavity refinement](421_strictly_concave_rows_and_rank_separated_chords.md#main). Take $a\in[1/3,1/2)$ approaching $1/2$ sufficiently slowly. We can take $M=R^{3/2-o(1)}$ rows. Indeed for each fixed $a$ take $M=\lceil R^{1+a}\rceil$. The alternative net has size $R^{1+a+o(1)}$, impossible for sufficiently large $R$. Increase $a$ to $1/2$ by a diagonal choice. This yields $M$ rows of length $K$ on $n_0$ sampled labels, with
$$
       R_0=R^{1+o(1)},\qquad K=\lceil L^{20}R_0^a\rceil,\qquad
                     n_0\le R_0 K .
$$
At this stage the history bound is $C(KL^2/t+L)$, and the [signed horizontal distance lists](370_ordered_rows_for_arbitrary_planar_tables_and_all_sampled_centers.md#main) hold with $E^{O(1)}$ bins and exceptions. Slopes differ from their row slope by at most $5H_i$ divided by the span of that row.

Two additional events hold with probability tending to one in the same sample. The number of unavailable sample positions is at most $R^{3/2-\delta'/2}$ by Markov's inequality. Also, each location used in any row has at most $O(L)$ sample copies. Indeed with $n$ original labels and initial candidate length $m_0$ in the sampling lemma, every such location has original mass below $m_0/(n K L^2)$ by the preliminary triangle net, including singletons. As $R_0=5nL^2/m_0$, conditional on any one sample position at such a location, the expected number of other copies is at most five. A binomial tail and a union bound over sample positions suffice. We use both events only after completing the density selection.

## 3. Different powers for density and row length

Among restrictions to $N_0$ labels and $J_0$ rows with $u$ retained entries per row, set $r=N_0/u$ and maximize
$$
               J_0 u r^{-p},\qquad p=5/4,\qquad u\ge L^{20} r^a .
$$
The original table is feasible. With $T=K/u$, comparison gives
$$
              J_0/T\ge M(r/R_0)^p\ge R^{1/4-o(1)} r^{5/4}.         \tag{2}
$$
The [density argument](354_density_selection_and_spread_over_recovery_blocks.md#english) works with these two exponents. Indeed for a nonempty subset of label fraction $w$, count rows with at least $\lambda u$ entries in it, $0<\lambda\le1$. If $\lambda^{1+a}\ge w^a$, restricting to these rows with $\lceil\lambda u\rceil$ entries remains feasible. Writing $z=\lceil\lambda u\rceil/u$, the new ratio is $wr/z$. By optimality their count is at most $J_0 w^p z^{-1-p}$. Otherwise $w^p\lambda^{-5}\ge1$ since $p(1+a)/a\le5$. Thus in both cases the count is at most
$$
                              J_0 w^p\lambda^{-5}.                  \tag{3}
$$

Before finding a common horizontal interval we need $u$ at least a fixed power of $R$. The [matching count, Theorem 1](373_multiple_matchings_at_separated_scales_of_affine_error.md#main) applies to all these rows, using the original history bound with $K=Tu$, since $J_0/(rT)\ge R^{1/4-o(1)}$. Its two bounds on the number of intervals give
$$
                         J_0/(rT)=O(r^3 L^{13}).
$$
In particular $r\ge R^{1/11-o(1)}$ by (2), and the claim on $u$ follows.

## 4. Comparison at full scale

Use [the common horizontal list lemma](371_common_distance_scales_from_local_bins_and_rank_quantiles.md#main) with (3) and the inherited signed distance lists. The [common interval step](378_many_long_rows_with_separated_directions_on_arbitrary_inputs.md#proof) now applies. In detail, on all but a vanishing fraction of the rows, choose a pair in the first and last quarters approximated at both ends to within their distance divided by $E$, by two members of a common list of size $E^{O(1)}$. Fix the most frequent two members. Enlarging their interval on both sides by a quarter of its length includes the pair, and its length is at most twice the span of any participating initial row. Keep the entries between the pair and rescale this interval to $[0,1]$. This gives the asserted bound $10H_i$ and preserves at least a constant fraction of $u$ entries on each of at least $J_0/E^{O(1)}$ rows.

Apply the [row sampling and slope selection lemmas](377_row_sampling_and_separated_slopes_at_each_label.md#english) with the original $T$ and with $F=\exp(L^A)$. The first lemma retains order, yields a history bound $C'(uL^2/t+L)$, and loses a factor $O(T)$ in row count. The second gives the claimed separation. Truncate to equal length $u_*$, obtaining $J_*$ rows, with
$$
                u_*\ge u/L^{O_A(1)},\qquad
                J_*\ge (J_0/T) R^{-o(1)} .
$$
By [the incidence bound for disjoint slope intervals](397_ordering_parallel_chains_for_unbalanced_incidence_bounds.md#english),
$$
          J_* u_*\ll J_*+N_0 L+(N_0 J_*)^{2/3} L^{1/3}.
$$
The first term is negligible since $u_*$ is polynomially large. The second is negligible by $N_0=ru$ and (2), as $J_*/r\ge R^{1/4-o(1)}$. Consequently
$$
       R^{1/4-o(1)}r^{5/4}\le J_*
           \le R^{o(1)}r^2/u\le R^{o(1)} r^{2-a}.                   \tag{4}
$$
Since $a=1/2-o(1)$, this forces $r\ge R^{1-o(1)}$. The length constraint and $u\le K$ give $r\le R_0$. Thus $u,u_*=R^{1/2+o(1)}$, $N_0,J_*=R^{3/2+o(1)}$. In particular no second thinning of the labels is needed.

## 5. Returning to distinct sites

There are $R^{2+o(1)}$ occurrences. Deleting all unavailable sample positions costs at most
$$
      J_*+O\left(R^{3/2-\delta'/2}L+
                 (J_* R^{3/2-\delta'/2})^{2/3} L^{1/3}\right)
                   =o(J_*u_*)
$$
by the same incidence bound with the actual number of unavailable positions. For each remaining location keep the one label of highest degree, losing a factor at most $O(L)$. If there are $I$ occurrences left, retain rows of length at least $I/(2J_*)$ and truncate these to $m=\lfloor I/(2J_*)\rfloor$. There are at least $I/(2u_*)$ such rows. The number of participating sites is at least $R^{3/2-o(1)}$ by the incidence bound once more. This proves (1). The history bound survives all deletions with $u=m^{1+o(1)}$ and $L=m^{o(1)}$. Concavity and separation are inherited. $\square$

**Corollary 2.** There are $R^{3/2+o(1)}$ distinct original sites with the following property. In the common normalized coordinates there is $\rho>0$ such that, on every nonempty subset $S$ of these sites, representation after movements of maximum norm at most $\rho$ as a projective image of integer vectors of dimension $q$ and height at most $H$ requires
$$
                       |S|\le R^{1+o(1)}q^{5/2}\log(2qH).           \tag{5}
$$
In particular $|S|=R^{3/2+o(1)}$ and polynomial $H$ require $q\ge R^{1/5-o(1)}$.

*Proof.* The table meets the [input hypotheses for selecting common labels](951_a_common_horizontal_scale_for_many_late_determinants.md#main). Use the [five ordered sets of rows](953_a_light_child_at_every_prescribed_rank_in_a_true_row.md#thresholds) and the [simultaneous spread theorem](954_simultaneous_power_spread_in_rows_and_pencils.md#main) to obtain the common labels of high degree in the early and middle rows. In the middle rows the horizontal window count is $m^{o(1)}$ by taking the first rank exponent tending to zero sufficiently slowly. Indeed the indicated windows have width strictly less than the corresponding rank scale. The common vertical shear and positive scaling carry the heights and preserve both the slope widths relative to the heights and the history bound. A further common positive vertical contraction may be made to ensure minimum height $H_-\le1$. Fix $B$ satisfying the position and window bounds of [the hereditary estimate](1461_a_hereditary_lower_bound_on_projective_dimension_from_secants_in_ordered_rows.md#english), and take $\rho=H_-B^{-10}$. That estimate applied to the middle rows gives (5) by (1). Common affine changes can always be absorbed into the real matrix of the representation. $\square$

The conclusion sharpens the [earlier scale comparison](405_a_subsquare_root_parameter_reduction_for_planar_weak_nets.md#scale) in the necessary conditions for [Handbook Problem 2](https://arxiv.org/pdf/1702.03676#page=21). It does not presuppose the existence of a sequence requiring $R^{3/2-o(1)}$ net points.
