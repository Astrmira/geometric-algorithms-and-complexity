# 1464　任意逐点改写方向后仍有平方根量级的割线差尺度

2026-12-24 UTC · 手册第 2 问 · [互异的原点](1462_full_scale_extraction_of_ordered_rows_from_the_original_planar_input.md#main) · [局部参数](1463_almost_constant_derivatives_on_dense_subgraphs_of_real_incidence_tables.md#main) · [凹链](421_strictly_concave_rows_and_rank_separated_chords.md#rank) · [English proof](#english)

<a id="main"></a>

## 1　来自一般平面问题的必要条件

令 $R=1/\varepsilon$。若一列平面有限支撑概率需要 $R^{3/2-o(1)}$ 大小的弱网，则在每份输入上可取 $R^{3/2+o(1)}$ 个互异原点组成 $X$。取固定 $0<\delta<1/4$，有 $\sigma>0$ 使下述结论对所有子集 $S\subseteq X$ 成立。

除至多 $R^{3/2-\sigma}$ 个中心 $p\in S$，任意从 $S\setminus\{p\}$ 禁用至多 $R^{1-\delta}$ 个端点，再给 $p$ 任取至多 $R^\sigma$ 个复杂度至多 $R^\sigma$ 的方向参数函数。可取至少 $R^{1/2-\delta}$ 对集合 $U_j,V_j$，每个集合都有至少 $R^{1/2-\delta}$ 个允许的端点。所有集合两两不交。在每对中 $U_j$ 在 $p$ 左侧，$V_j$ 在 $p$ 右侧。记 $s_{pu}$ 为割线斜率。对每个所给函数 $F$，都能取正闭区间 $[a_j,b_j]$，使
$$
   |F(s_{pu})-F(s_{pv})|\in[a_j,b_j]\quad
            (u\in U_j,\ v\in V_j),\qquad
                 a_{j+1}\ge 2^{R^{\delta/2}} b_j .
$$
这些区间随 $F$ 而变，端点集及顺序在所有函数间共用。函数包括任意非恒定分式线性函数、有理函数以及原始角度 $\arctan s$。即使每个集合对给出的端点乘积里还删去一些二元组，只要每个中心总共只删 $R^{3/2-\delta}$ 对，就仍有足够多档能留下见证，见下文。

## 2　逐条割线选函数

若事先对每个中心的端点分别染色，颜色数至多 $R^\sigma$，可以要求上面所有端点共用一种颜色，改成 $U_j,V_j$ 都在中心右侧。这也允许每条割线任意选用表中的一种函数，而非按斜率的连续区间选择。结论还允许一个依赖输入的正扰动半径。它并未给出任意点集上限，也没有证明临界实例存在。

<a id="english"></a>

# Many scales of secant differences after independent changes of direction parameters

**Abstract.** A planar input requiring $R^{3/2-o(1)}$ points in a weak $1/R$-net contains $R^{3/2+o(1)}$ distinct sites with a hereditary property. At most centers, even after independent changes of parameter in each pencil, nearly $R^{1/2}$ separated ranges of secant differences are necessary. Each is witnessed by the product of two large sets of endpoints. The assertion survives deletions, perturbations and, in a one-sided form, arbitrary colorings of the endpoints.

## 1. What is forced at a center

Fix planar affine coordinates. Write $s_{pu}$ for the slope of the secant $pu$ when the abscissae differ. Use the [function class in the derivative estimate](1463_almost_constant_derivatives_on_dense_subgraphs_of_real_incidence_tables.md#english). In particular nonconstant rational functions of degree $d$ have complexity $O(d+1)$, and the angle function $s\mapsto\arctan s$ has bounded complexity.

Suppose finite planar probabilities require weak $1/R$-nets for convex sets of size at least $R^{3/2-o(1)}$ along a sequence $R\to\infty$.

**Theorem 1.** Each support contains a set $X$ of $R^{3/2+o(1)}$ distinct sites. There is a positive radius depending on the input. For every fixed $0<\delta<1/4$ there is $\sigma>0$ such that eventually the following holds on every subset $S\subseteq X$. All but at most $R^{3/2-\sigma}$ centers $p\in S$ have both properties below, for every choice of the following data at $p$.

* Forbid up to $R^{1-\delta}$ endpoints in $S\setminus\{p\}$.
* Give a list of at most $R^\sigma$ functions of complexity at most $R^\sigma$ each.
* Color the remaining endpoints in at most $R^\sigma$ colors, with no restriction on how a color depends on the endpoint.

There are at least $R^{1/2-\delta}$ pairs of sets $U_j,V_j$ of allowed endpoints, each set of size at least $R^{1/2-\delta}$, all the sets pairwise disjoint. For each listed function $F$ there are positive closed intervals $[a_j(F),b_j(F)]$ with
$$
 \begin{gathered}
    a_{j+1}(F)\ge 2^{R^{\delta/2}} b_j(F),\\
    |F(s_{pu})-F(s_{pv})|\in[a_j(F),b_j(F)]
                         \quad(u\in U_j,\ v\in V_j).              \tag{1}
 \end{gathered}
$$
The parameters in use are defined, and the same sets and order work for all the functions. The two versions, with separate choices of sets, are as follows.

1. **Opposite sides.** In abscissa order $U_j<p<V_j$. Colors are ignored.
2. **One color.** In abscissa order $p<U_j<V_j$. All endpoints used across all $j$ have a single color.

Both the inequalities and the indicated orders hold simultaneously under arbitrary site movements of maximum norm up to the stated radius. No lower bound on this radius as a function of $R$ is claimed.

In version 2 the color can prescribe which function is used on a secant. In particular the theorem concerns arbitrary recoding at a single center even when the choice from the list varies with the other endpoint.

## 2. The ordered table and its early part

Use the [full-scale extraction theorem](1462_full_scale_extraction_of_ordered_rows_from_the_original_planar_input.md#english) with
$$
                        m=R^{1/2+o(1)} .
$$
Apply [common labels across five ordered sets of rows](953_a_light_child_at_every_prescribed_rank_in_a_true_row.md#thresholds) and [simultaneous spread, Theorem 1 and Corollary 2](954_simultaneous_power_spread_in_rows_and_pencils.md#main). Let $X$ be the point set of the resulting early table. We specify the facts used, including which of the original row hypotheses are preserved.

* Both sides have size $m^{3+o(1)}$ and all degrees are $m^{1+o(1)}$. Each pair of sites occurs together at most once by the disjoint secant intervals. The [incidence bound](397_ordering_parallel_chains_for_unbalanced_incidence_bounds.md#main) gives the hereditary rectangle estimate in the derivative theorem.
* After a common normalization the coordinates satisfy $0\le x\le1$, $0\le s_i\le1$, $|y|,|q_i|\le B$, where $s_i x+q_i$ is the endpoint chord of the retained row. In any interval of length $\omega$ the neighbor abscissae on a row and the neighbor slopes in a pencil have multiplicity at most $m^{o(1)}$. With $n$ the sum of the two vertex counts, take $B\ge2n/\omega$ as in the spread estimate, enlarging by a fixed factor if needed. The heights are at most $\tau\le B^{-\log^2(2m)}$. Indeed the spread estimate makes $\tau$ times every fixed logarithmic power in the exponent of $n/\omega$ negligible compared to the next minimum height, and that minimum is polynomially bounded by a middle chord of substantial height. The chord residuals are at most $\tau$ in magnitude.
* The early rows are still strictly concave. All secant slopes in row $i$ differ by at most $20 H_i$, since the common shear adds the same slope and the vertical scaling acts on $H_i$ as well. The original affine band of half-width $H_i/100$ and the history bound of the full-scale extraction hold on the retained rows, in their original order. They remain valid upon further deletions. The band graph need not be the endpoint chord.

All coordinate changes act by a common invertible affine change on slopes, preserving the function complexity after composition with the inverse. They preserve horizontal order. Write $H_{\min}$ for the minimum of these early heights. Choose the movement radius in the original coordinates so that in the normalized chart all movements are at most $H_{\min}B^{-500}$. For a pair of original horizontal distance at least $\omega$ the order is unchanged and a secant slope of magnitude at most two changes by $O(H_{\min}B^{-500}/\omega)=o(H_{\min})$.

## 3. Dense rows on hypothetical exceptional centers

If the theorem fails for some $\delta$, choose failures with $\sigma\downarrow0$. Take one failing version and $m^{3-o(1)}$ failing centers in $S$, fixing one offending choice at each. The list lengths, complexities and color counts are now $m^{o(1)}$. Restrict the early table to these centers. It still has $m^{4-o(1)}$ flags. Apply [Theorem 1 for simultaneous changes of parameter](1463_almost_constant_derivatives_on_dense_subgraphs_of_real_incidence_tables.md#english) with the identity on the opposite side. On the retained $m^{4-o(1)}$ flags, at each center $p$ an interval contains the radius $B^{-300}$ neighborhoods of all retained $s_i$. For each listed function on this interval,
$$
                    0<K_{p,F}\le |F'|\le 2K_{p,F} .                 \tag{2}
$$
The derivative has constant sign there. Every secant of row $i$ through such a center with horizontal gap at least $\omega$ stays in this interval even after the allowed perturbations, by the height bound and Section 2.

Group the flags as in [the age selection argument, Section 2](1461_a_hereditary_lower_bound_on_projective_dimension_from_secants_in_ordered_rows.md#english). Here we give the choices allowing subpower losses. Take $h=m^{o(1)}\to\infty$ dominating $\log(2m)$, the size, degree, history and window factors, the lists and color counts and the inverse retained density relative to $m^4$. In particular there are at most $hm^3$ vertices per side, at least $m^4/h$ flags, and history bound $h(m/t+1)$. Let $k=\lceil h^{20}\rceil$. Ignore the first $k$ retained uses of each site, losing at most $hm^3k$ flags. For each other use take the difference in row numbers to the $k$-th preceding retained use there. Keep the most frequent dyadic bin $[d,2d)$ of differences. This leaves at least $m^4/h^3$ flags eventually. Discard rows shorter than $m/h^6$ at this stage, losing at most $m^4/h^5$ flags.

Divide the original early row indices into blocks of $d$ rows numbered from zero. Put $l_j$ equal to the height at row $\max(1,(j-2)d+1)$ and $u_j$ equal to the last height of block $j$, truncating the final block. Every remaining entry has at least $k$ earlier uses at heights at least $l_j$. At most $k$ remaining uses at a site lie in one block, by the lower bound on the age difference. Also $l_{j'}\ge u_j$ if $j'\ge j+3$. A vertical band of half-width $l_j/16$ about any affine graph contains at most
$$
                        h(m/k+1)\le 2m/h^{19}                       \tag{3}
$$
entries of the retained row. Applying this to its original band graph shows that
$$
                         u_j>(100/16)l_j                            \tag{4}
$$
in every occupied block.

A flag $(p,i)$ in a retained row of size $r$ is unusable if at least $r/100$ of the other retained sites there are forbidden at $p$. For a given $p$ the other sites in different incident rows are disjoint. Thus the number of unusable flags at $p$ is at most
$$
            100 R^{1-\delta}h^6/m=m^{1-2\delta+o(1)} .
$$
Over all centers the loss is negligible. We test usability only for selecting the center, keeping the other entries in the row for witnesses.

## 4. Product sets of witnesses

For three retained entries $u<z<v$ in a row of block $j$ with both successive rank gaps at least $m/h^{11}$, the vertical distance of $z$ above the chord $uv$ exceeds $l_j/32$. Indeed subtract this chord. The resulting chain is concave and nonnegative between its two zero endpoints. If $z$ is in the left horizontal half, all entries between $u$ and $z$ have height at most twice the height at $z$, by comparison with the right zero. In the other half use the entries from $z$ to $v$. A height at most $l_j/32$ would contradict (3). This is the [rank separation argument](421_strictly_concave_rows_and_rank_separated_chords.md#rank). The two horizontal distances also exceed $\omega$ by the window count.

In the opposite-side version use any usable center in the middle fifth of each row. Take $U,V$ from the first and last fifths after excluding forbidden endpoints. These groups each have at least $r/10$ sites eventually. For $u\in U,v\in V$ the difference of slopes $s_{up}-s_{pv}$ equals the chord height at $p$ times the sum of reciprocal horizontal distances. Thus it is at least $l_j/32$ as $0\le x\le1$.

In the one-color version use any usable center in the first fifth. The last three fifths have at least $r/2$ allowed endpoints. A most frequent color among them occurs at least $r/(2h)$ times. For $U,V$ take its first and last quarters in order. Both have size at least $r/(10h)$ eventually, with the required rank gaps. For $u\in U,v\in V$ the difference $s_{pu}-s_{pv}$ is the chord height at $u$ over $pv$ divided by $x_u-x_p$. It too is at least $l_j/32$.

In either case we have at least $m^{4-o(1)}$ center flags with these witnesses. The two slope bounds and the perturbation estimate put all the corresponding absolute differences after movement in $[l_j/40,21u_j]$. By (2) and the mean value theorem, the transformed differences all lie in
$$
                   [K_{p,F} l_j/40,\ 42 K_{p,F}u_j].                 \tag{5}
$$
The choices of groups were made before any perturbation.

## 5. Separating the ranges

Some failing center has $m^{1-o(1)}$ witness flags. Keep at most one per occupied block there, retaining $m^{1-o(1)}$ blocks. For the one-color version first restrict to a most frequent chosen color, losing at most a factor $h$. Keep a most frequent block residue modulo three. Along this list, consecutive height windows have disjoint interiors in increasing order. Keep every $\lceil 4R^{\delta/2}\rceil$-th block, starting with the first. By (4), the intervening blocks more than compensate the factor $40\cdot42$ in (5), leaving a ratio at least $2^{R^{\delta/2}}$ eventually. The factor $K_{p,F}$ is fixed across these blocks for each function. All endpoint sets are disjoint across the rows of this pencil.

There remain $R^{1/2-\delta/2-o(1)}$ or more blocks, with each group of size at least $R^{1/2-o(1)}$. These meet (1), contradicting the chosen failure. This proves Theorem 1. $\square$

**Corollary 2.** In the assertion about the number of occupied ranges, even if up to $R^{3/2-\delta}$ endpoint pairs per center are declared exceptional, at least $R^{1/2-\delta}$ separated ranges still contain a nonexceptional witness each, with a possible reduction of $\sigma$.

*Proof.* Apply the theorem with $\delta/4$, allowing the smaller list and color budget it supplies. Each product contains at least $R^{1-\delta/2}$ pairs, so at most $R^{1/2-\delta/2}$ products can be erased. The remaining count suffices, with separation at least $2^{R^{\delta/8}}$. Alternatively the proof in Section 5 gives the original separation $2^{R^{\delta/2}}$ by discarding erased products before taking the final spaced subsequence. $\square$

The result extends the [slope parameter test](1458_the_nearer_endpoint_and_differences_of_opposite_secant_slopes.md#main) to independent nonlinear changes of parameter as a necessary condition at the critical exponent. It leaves the unrestricted planar order in [Handbook Problem 2](https://arxiv.org/pdf/1702.03676#page=21) open.
