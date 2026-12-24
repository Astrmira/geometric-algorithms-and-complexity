# 1347　平面弱网临界表的射影投影与加法能量，完整英文证明

2026-12-24 UTC · 手册第 2 问 · [English article](#english)

<a id="main"></a>

## 读法与边界

本文给出一个抽象命题。早期有一张近似点线关联表，稍后同一批标号又多次用于更宽的带。若过去的带中不能塞入太多重复使用的标号，则早期表违反若干常见的算术结构。早期各行可以有非零误差。三个主要结论为：

1. 几乎每个同行或共点的指定四元组，其交比都避开低次数短系数多项式的实根。两种方向各自成立。
2. 每条行、每个线束可自行选择射影坐标。分别计算各自的近似加法能量后求和，比按局部最大值相加少一个固定幂。
3. 固定任意 $\beta\in(0,1]$。在标号至多 $m^{1+2\beta}$ 个、行至多 $m^{2+\beta}$ 条的任一临界块内，对所有标号作共同射影投影，再逐行任取原点与单位。即使允许任意重数，把不同的行混在一起，两个独立取值之和的碰撞概率也比单个取值低一个固定幂。

第 1 节列明全部输入条件。由平面凸集弱网没有固定主幂改进的反设取得这些条件，沿用 [历史带界](951_a_common_horizontal_scale_for_many_late_determinants.md#main)、[指定出现](953_a_light_child_at_every_prescribed_rank_in_a_true_row.md#thresholds)、[双向分散](954_simultaneous_power_spread_in_rows_and_pencils.md#main)、[共同标号](975_eliminating_the_extra_real_parameter_in_all_diffuse_limits.md#critical) 与 [两次增长](1311_the_global_height_window_in_the_planar_weak_net_obstruction.md#growth)。下文在这些条件下从头证明三条结论，不依赖把近似表改为精确构型。分项证明见 [子集弓高](1336_separated_chord_errors_in_every_large_subset_of_early_labels.md#main)、[整束读取](1337_a_single_asymmetric_cut_reads_almost_the_full_exponent_from_a_few_complete_stars.md#block)、[局部实参数](1338_a_power_saving_for_independent_local_lists_on_either_side_of_the_early_table.md#main)、[交比](1339_almost_all_row_and_pencil_cross_ratios_separately_avoid_low_complexity_algebraic_numbers.md#main)、[整系数化](1340_large_local_linear_systems_and_field_coefficients_in_independent_charts.md#bands)、[小差集](1341_low_doubling_sets_and_their_projective_quotients_cannot_cover_the_early_stars.md#span)、[能量](1342_a_power_saving_in_additive_energy_after_independent_projective_changes_on_all_stars.md#main)、[定长插值](1343_fixed_length_interpolation_from_random_single_anchors_in_unbalanced_tables.md#main)、[单块插值系数](1344_a_power_saving_for_shared_interpolation_coefficients_in_every_extremal_unbalanced_block.md#main)、[换图](1345_uniform_projective_projections_of_unbalanced_blocks_and_arbitrary_row_origins_and_units.md#main)、[带重数的比较](1346_additive_energy_of_every_projected_block_with_arbitrary_multiplicities.md#main)。

**第 2 问的紧阶仍开放。** 要由这里得到平面主幂的改进，还应证明上述三条中至少有一条不能与真实几何条件并存。单独列出加法能量上界，不会自动给出矛盾。

<a id="english"></a>

# Projective projections and additive energy in near-incidence tables

**Abstract.** Consider a near-extremal point-line table with small errors, followed by wider strips that reuse its sites subject to a bound on past concentration. We prove three restrictions on the first table. Almost all collinear or concurrent cross-ratios avoid short algebraic descriptions. Individually chosen projective coordinates on the lines or on the pencils have a power saving in total additive energy. For every large unbalanced block we also prove growth of collision entropy under addition after an arbitrary common projective projection and independent affine changes on the rows. Repetitions are allowed. A reconstruction argument samples individual anchors and gives interpolation paths of bounded length. Their dependence on the anchor coordinates stays linear. These conclusions are necessary conditions for a planar weak-net obstruction. They do not determine the weak-net exponent.

## 1. Two tables and three conclusions

All assertions concern sequences with $m\to\infty$. Factors $m^{o(1)}$ in size and degree estimates are uniform. A statement with a power saving means that there exists a fixed positive exponent working for all sufficiently large indices. A flag is an edge of a simple bipartite graph.

The early table has $m^{3+o(1)}$ sites $(x_v,y_v)$ and $m^{3+o(1)}$ rows $(s_i,q_i)$. All degrees on both sides are $m^{1+o(1)}$. Write $n$ for their total number. We have $0\le x_v,s_i\le1$, $|y_v|,|q_i|\le B$ and
$$
                   |y_v-s_i x_v-q_i|\le\tau
$$
on the flags. On any row, each closed interval of length $\omega$ contains at most $g=m^{o(1)}$ designated abscissae. In any pencil the same holds for the designated slopes. Take $0<\omega\le1$, $B=2n/\omega$.

The later table has at most $m^{3+o(1)}$ rows of at most $m$ entries from the same sites. A site occurs at most once per row and at least $m^{1-o(1)}$ times in total. The same abscissa window bound holds on these rows. They have nondecreasing positive heights $H_i$ with minimum $H_-$ and maximum $H_+$. Their entries lie in vertical bands of half-width $H_i/100$ about affine functions. We require the following history bound. Among the entries of a row with at least $t$ earlier occurrences at heights at least $16w$, every vertical band of half-width $w$ about an affine function contains at most
$$
                        m^{o(1)}(m/t+1)                              \tag{1}
$$
of those entries. We need this for positive $w$ and integers $1\le t\le m$. Finally assume
$$
        \tau\le H_-B^{-\log^3(2m)},\qquad H_+\le B^{-\log^3(2m)}.
$$
Put $\eta=H_-B^{-\log^2(2m)}$, $\rho=H_-B^{-10}$. All logs are natural unless a base is specified.

The early table may be transposed by using sites $(s_i,q_i)$, rows $(-x_v,y_v)$ and the same flags. We call either choice an orientation. Write $(t_v,y_v)$ for site coordinates in the chosen orientation, reusing the second-coordinate symbol. All first coordinates are in $[0,1]$. The later table is always in the original coordinates.

**Theorem 1 (cross-ratios).** Fix $0<\gamma<1$. In either orientation, on each early row take all ordered quadruples of distinct flags with first coordinates $a,b,c,x$. Except for at most $m^{7-\sigma}$ quadruples in total, for some $\sigma>0$, the four coordinates have pairwise gaps at least $\omega$, and
$$
                       \frac{(x-b)(c-a)}{(x-a)(c-b)}
$$
has distance greater than $\eta B^{-10}$ from every real root of a nonzero integer polynomial of degree at most $m^\sigma$ and coefficient magnitudes at most $\exp(m^{1-\gamma})$.

**Theorem 2 (separate projectivities).** In either orientation each row may separately apply a real projectivity $\phi_i$ to its designated first coordinates. Normalize the representing matrix to have maximum entry magnitude one and write $D_i>0$ for its absolute determinant. Omit poles. For arbitrary $0\le\delta_i\le D_i\eta/16$, count ordered quadruples of images with two pair sums differing by at most $\delta_i$. Repetitions are allowed. The sum over all rows is at most $m^{6-\sigma}$ for some $\sigma>0$.

**Theorem 3 (one block, arbitrary multiplicities).** Fix $0<\beta\le1$ and let $b=m^\beta$. In either orientation take at most $mb^2$ sites and $m^2 b$ rows, and any $L$ flags between them. Choose orthonormal vectors $c,d\in\mathbb R^3$, let $X_v=(t_v,y_v,1)$, and take
$$
        U_{iv}= A_i\frac{c\cdot X_v}{d\cdot X_v}+C_i,
                    \qquad A_i\ne0,                                  \tag{2}
$$
on flags with defined projection. Count only such flags in $L$. This allows any projective projection, with the final affine scales and offsets chosen independently on each row. For $0\le\delta\le\eta\min_i |A_i|$ on the used rows, take independent uniform flags and let $U_1,\ldots,U_4$ be their values. For some $\sigma>0$, whenever $L\ge m^{2-\sigma}b^2$,
$$
 \Pr(|U_1+U_2-U_3-U_4|\le\delta)
                \le m^{-\sigma}\Pr(|U_1-U_2|\le\delta).              \tag{3}
$$
In particular the collision entropy of a sum of two independent copies at zero tolerance exceeds that of a single copy by at least $\sigma\log m$. For nonuniform row units the guaranteed tolerance uses the smallest absolute unit. At zero tolerance there is no conditioning restriction.

The weak-net application takes $m$ to be the row length parameter. A common constant shortening of the windows is harmless since the available scale gaps dominate every fixed logarithmic power of $m$ in the exponent of $B$. The reduction from failure of any fixed improvement $O(R^{3/2-\xi})$ for weak $1/R$-nets of arbitrary planar convex sets to the input conditions is given separately in the notes cited with the source. We prove the statements under the displayed conditions here.

## 2. A hereditary separation of chord errors

**Lemma 4.** Fix $0<\lambda<1$. In every subset of at least $m^{3-\lambda}$ original sites, even after moving each by at most $\rho$ in maximum norm, there are $m^{1-\lambda-o(1)}$ triples with nonzero absolute chord errors successively increasing by factors at least two. A chord error is the middle ordinate minus the affine interpolation between the two extremes in abscissa order.

**Proof.** Write $N$ for the subset size. Take $0<\nu<1-\lambda$ and put $t=\lceil m^{\lambda+\nu}\rceil$. Among at least $Nm^{1-o(1)}$ later uses discard rows with fewer than $M=m^{1-\lambda-\nu/2}$ selected entries. Their contribution is negligible. Make successive blocks of the remaining rows, stopping each at the first count of at least $2Nt$ entries. Discard the last incomplete block. Each complete block has at most $3Nt$ entries, giving at least $m^{1-\lambda-\nu-o(1)}$ blocks.

In each block omit the first $t$ occurrences of each selected site, retaining them in the history. Some row keeps at least half its selected entries. With $h_0,h_1$ the first and last heights of the block, take the chord of the two horizontal extremes remaining on this row. At most $m^{1-\lambda-\nu+o(1)}=o(M)$ of the entries lie in the band of half-width $h_0/16$ about that chord by (1). At most $2g$ positions are within $\omega$ of the ends. Choose a third entry outside both exclusions. Its absolute chord error belongs to
$$
                           (h_0/16,h_1/50].
$$
The upper bound uses the row's own band. Successive choices therefore increase by factors exceeding $50/16$. Motion by $\rho$ changes any of these errors by $O(n\rho/\omega)=o(H_-)$. The triples were fixed before moving the sites. Letting the arbitrary fixed $\nu$ decrease proves the claim. $\square$

We give two elementary bounds on the possible scales of polynomial evaluations.

**Lemma 5.** For any $Y\in\mathbb R^q$ and integer rows $z$ of entry bound $H\ge2$, the nonzero $|zY|$ lie in at most $q$ intervals of endpoint ratio $2q\,q! H^q$. Consequently any sequence of nonzero absolute quotients of two such evaluations increasing by factors of at least two has length at most
$$
                         O(q^3(\log(2q)+\log H)).                     \tag{4}
$$

**Proof.** Scan in increasing magnitude and select only when exceeding the last selected value by more than the endpoint ratio. A row in the span of previously selected independent rows has coefficients bounded by $q!H^q$ by Cramer's rule using a nonzero integer minor. Hence each selection increases the rank. Taking quotients of the covering intervals gives (4). $\square$

We also use a variant for fixed $q$ in which each row entry is a bounded-degree integer polynomial of bounded coefficient one-norm in boundedly many algebraic numbers. They may differ from row to row and each satisfies its own nonzero integer equation of degree at most $d$ and coefficient bound $H$. Then the number of doubling quotient values is at most
$$
                              C d^C (1+\log H),                     \tag{5}
$$
with $C$ depending on the fixed bounds. Indeed the minors used at any one scan step involve only boundedly many roots. Their common field has degree at most $d^{O(1)}$. Every conjugate of each root has magnitude at most $1+H$ by its equation and multiplication by the leading coefficient makes the root integral. A bounded power of the product of the leading coefficients therefore makes each minor integral over the integers. Its norm, if nonzero, has magnitude at least one. Bounding all other conjugates gives a lower bound $\exp(-C d^C(1+\log H))$ on its nonzero magnitude. The upper bound and Cramer's rule now give (5) by the same scan.

## 3. Cutting a separated table

We record the geometric facts used below to make explicit the incidence inputs. Color any set of early flags with at most $4g+1$ colors so that on each row in a color the first coordinates are separated by at least $\omega$, and so are slopes in each pencil. Greedy coloring works by the window bounds. In a color the secant slopes of a row lie in its slope interval of radius $2\tau/\omega$. The intervals of rows sharing a site are disjoint, since $4\tau<\omega^2$. The transposed intervals also have this property. Two sites occur together on at most one row in a color.

Consider more generally $N$ sites, $J$ rows and $I$ flags with distinct first coordinates within each row and closed bounded secant intervals disjoint on rows sharing a site. For $1\le r\le N$ and $K\ge1$ we can delete
$$
                     O(rI/N+rN+e^{-K/2}I)                            \tag{6}
$$
flags and group the remaining rows into $O(r^2)$ blocks of at most $\lceil J/r^2\rceil$ rows each, each block using at most $KN/r$ sites. Sites may appear in different blocks.

To prove this, slightly enlarge the intervals preserving the required disjointness, and perturb sites into general position for grouping only. Dualize $(x,y)$ to the line of height $y-xt$ at parameter $t$. Fix one $t_i$ inside each row interval away from all intersection abscissae, and a query on each designated line there. Sample lines independently with probability $p=r/N$ and use the vertical decomposition of their arrangement into open gaps between consecutive lines with fixed boundary identities. There are $O(r^2)$ cells in expectation, counting intersections and allowing unbounded gaps.

For any fixed query the probability of membership in an open cell meeting more than $K/p$ original lines in its interior is at most $16e^{-K/2}$. Indeed thin the sample by half. A specified initial cell survives with conditional probability at least $1/16$ by keeping the two boundary lines and at most one additional witness at each finite end. Given the thinned sample, at most one open cell contains the query. Each omitted line independently belonged to the initial sample with probability $p/(2-p)\ge p/2$, and all conflicting lines must have missed that sample for the cell to survive. This proves the estimate.

Remove a flag when its line was sampled or when another sampled line crosses it within the row interval. Each ordered pair is charged at most once by disjointness, giving expected cost at most $rI/N+rN$. All surviving same-row segments intersect pairwise and avoid the sample on the interval. Their queries lie in a single cell. Drop rows whose cells have too many conflicts, summing the fixed-query bound over the designated flags. Control both total loss and cell count by Markov's inequality, and subdivide by row count. This proves (6).

We obtain the bound
$$
                     I=O(N+J+(NJ)^{2/3}).                             \tag{7}
$$
If $J\ge N^2$, count pairs on rows. If $N\ge J^2$, sum squared site degrees using pair uniqueness. Otherwise take $r=(J^2/N)^{1/3}$ and large constant $K$ in (6). The term $rI/N$ is $O(rN)$ by pair uniqueness and $J\le N^2$. In a block of $j$ rows on $n'$ sites, Cauchy–Schwarz and pair uniqueness give at most $n'+j\sqrt{n'}$ flags. Summing gives $O(rN+J\sqrt{N/r})$, proving (7) after absorption. In particular rows with degree above $k$ for sufficiently large $k$ carry $O(N+N^2/k^2)$ flags, by substituting their number bounded by their flag count divided by $k$. The transpose is identical. For the full early graph, (7) holds on every subtable with an additional $m^{o(1)}$ factor by coloring.

## 4. One asymmetric block

Suppose a block of at most $mb^2$ sites and $m^2 b$ rows, $b=m^\beta$, has $m^{2-o(1)}b^2$ marked flags in either orientation. An upper or lower scale with exponent $o(1)$ here and below allows subpower factors in either direction. Fix any $0<\alpha<\beta$ and set $a=m^\alpha$. Keep a largest color and apply (6) with sites as the rows of the cut, $r=b/a$ and $K=10\log(2m)$. The loss is negligible, since the number of original rows is at most $m^2 b$ and their degrees are at most $m^{1+o(1)}$. The count is large enough for $r$ by the degree bound. By averaging, one block contains at least $m^2a^2m^{-o(1)}$ marked flags, using at most $ma^2m^{o(1)}$ sites and $m^2am^{o(1)}$ rows.

After pruning we can assume
$$
 \begin{array}{ll}
 \text{sites} & ma^2m^{o(1)}\quad\text{of degrees }m^{1+o(1)},\\
 \text{rows} & m^2am^{o(1)}\quad\text{of degrees }am^{o(1)}.
 \end{array}                                                       \tag{8}
$$
Indeed let $h=m^{o(1)}\to\infty$ bound the losses in the size and flag estimates. By (7) the mass above degree $mh^4$ on sites is $O(m^2ah+(m^2ah)^2/(mh^4)^2)$, negligible. The mass above degree $ah^4$ on rows is negligible by the symmetric estimate. Iteratively prune below a quarter of the original average on each side. At least a constant fraction of the flags remain, giving (8). This reasoning also allows $m^{o(1)}$ factors on the two input sizes, in particular the full graph for $\beta=1$.

Once $j\ge m^{2+\theta}$ vertices on one side are known, with any fixed $\theta>0$, the full early graph allows rapid propagation. The opposite vertices missing two known neighbors at admissible gap see at most $g$ known neighbors each. They cost at most $m^{3+o(1)}$ flags. If $k$ other vertices remain, (7) with the coloring loss gives
$$
                         k\ge m^{3/2-o(1)}\sqrt j .
$$
Indeed $jm^{1-o(1)}$ dominates both linear terms. Each vertex counted by $k$ can be obtained by joining or intersecting two known neighbors. Hence, for fixed $0<\lambda<1$, after at most $2+\lceil\log_2(1/\lambda)\rceil$ further steps we have at least $m^{3-\lambda}$ vertices in both classes, independently of $\theta$.

In these operations use the true incidence graph for choosing inputs. With exact inputs a join or meet incurs at most $B^{O(1)}\tau$ coordinate error. The rational formulas have derivatives bounded by fixed powers of $B$ near the true inputs, since the true denominator has magnitude at least $\omega$. Thus any fixed number of layers starting with errors $B^{O(1)}(\eta+\tau)$ gives final errors at most $\rho$. The constant in the exponent of $B$ may depend on every fixed auxiliary parameter.

## 5. Separate lists at individual centers

Choose either class as centers. At each center retain its coordinates and a list of the first coordinates of its marked neighbors, called its data. For a point center the latter are slopes. For a line center they are abscissae. Suppose there are $m^{4-o(1)}$ marked flags. We can recover at least $m^{3-\lambda}$ original points from the data of at most $m^{\alpha+o(1)}$ centers, with a number of operations per expression depending only on $\lambda$, for every fixed $0<\alpha<1$.

Indeed take centers as sites in (8) with $\beta=1$. At each center split its neighboring rows as evenly as possible into two groups. For each group there are at least $ma m^{-o(1)}$ other centers on its rows, because different rows through the center share no other site. A uniform center hits any one list of other centers with probability at least $a^{-1}m^{-o(1)}$. Independent sampling and the union bound over all lists show that $a m^{o(1)}$ centers suffice to hit every list.

At the sampled centers recover their marked neighbors directly by the incidence equation. For example a point center gives the intercept from its coordinates and the neighbor's slope. At each center two of the newly known rows from the two different groups recover the center. Two known centers then give each remaining row in (8). We have $m^2 a m^{o(1)}$ known rows. Apply Section 4 to the full graph. The operation count even after unfolding a single expression is bounded in terms of $\lambda$ alone. An initial error of $\eta$ on the marked data is allowed. The sampled centers themselves are taken exactly.

**Lemma 6.** Fix a positive integer $p$ and $0<\gamma<1$. At each center separately choose at most $m^\sigma$ real parameters. A flag is explained if its neighbor's first coordinate is approximated within $\eta$ by a quotient of integer polynomials of degrees and coefficient one-norms at most $p$ in at most $p$ of the parameters and at most $p$ real roots of the type in Theorem 1. The roots can vary with each flag. For some $\sigma>0$ the number of explained flags is at most $m^{4-\sigma}$.

**Proof.** If this fails, take counterexamples for $\sigma\downarrow0$ at growing scales. We have $m^{4-o(1)}$ explained flags, with local list sizes and root degrees $m^{o(1)}$. Fix $\lambda=\gamma/4$ and recover the points as above. Combine the lists and coordinates at just the sampled centers into a list of at most $m^{\alpha+o(1)}$ real parameters. Each recovered coordinate is within $\rho$ of its target. An arbitrarily small denominator in its initial description causes no problem as the accuracy is imposed on the value.

Each chord error from Lemma 4 after motion is a rational expression of bounded complexity, depending only on $p,\lambda$, using at most $h=h(p,\lambda)$ entries of the combined real list and a bounded number of individually varying algebraic roots. Record the list indices, padding if necessary. For any given record the numerator and denominator are linear combinations of one fixed finite vector of monomials in those parameters. Their coefficients are bounded-complexity integer polynomials in the roots. Apply (5) and sum over the at most $m^{h\alpha+o(1)}$ records. This yields
$$
                 m^{1-\lambda-o(1)}\le m^{h\alpha+1-\gamma+o(1)} .
$$
Taking $\alpha<(\gamma-\lambda)/(2h)$ is impossible. $\square$

**Proof of Theorem 1.** Fix three separated anchors $a,b,c$ at a row. From a candidate cross-ratio $z$ read
$$
                  x'=\frac{az(c-b)-b(c-a)}{z(c-b)-(c-a)} .
$$
At the true ratio $Z$ the denominator equals $(a-b)(c-a)/(x-a)$, of magnitude at least $\omega^2$. For $|z-Z|\le\eta B^{-10}$ it stays at least $\omega^2/2$ in magnitude. The numerator minus $x$ times the denominator is $(a-x)(c-b)(z-Z)$, so $|x'-x|\le\eta$. At each row store the three anchors with most successful completions. By Lemma 6 the sum of the numbers of such completions is at most $m^{4-\sigma_0}$ for some $\sigma_0>0$. There are at most $m^{3+o(1)}$ ordered anchor triples on any row. Tuples with an insufficient gap contribute at most $m^{6+o(1)}$ by the window bound. Take a smaller exponent $\sigma$. $\square$

We need a second version of Lemma 6. Each quotient may now involve the entire local list, with polynomials of fixed degree at most $p$ and integer coefficient one-norms at most $\exp(m^{1-\gamma})$. No added algebraic roots are required here. The same power saving holds. To see this, repeat the proof through reconstruction. Each chord error has polynomials of degree at most $h=h(p,\lambda)$ and coefficient one-norms at most $\exp(m^{1-\gamma+o(1)})$. All required monomials on the combined list give a single vector of dimension at most $m^{h\alpha+o(1)}$. Apply (4), obtaining the previous contradiction with $3h$ in place of $h$.

## 6. From approximate sums to a short list

Here are two additive facts we will use twice. For a finite nonempty real set $Z$ put $K=|Z-Z|/|Z|$. There is a subset $D$ with distinct subset sums that generates every element of $Z$ as a sum with coefficients in $\{-1,0,1\}$, and
$$
                       |D|\le h K |Z|^{1/h}+h                        \tag{9}
$$
for each positive integer $h$. In particular if $|Z|\le m^{O(1)}$ and $K=m^{o(1)}$, then $|D|\le m^{o(1)}$.

For the proof minimize $k=|X+Z|/|X|$ over nonempty $X\subseteq -Z$. We have $k\le K$. The minimal growth argument of [Petridis](https://arxiv.org/abs/1101.3507) gives $|X+Z+Y|\le k|X+Y|$ for every finite $Y$. Insert each $y$ in turn. If $X'$ is the subset whose translate by $y$ is already covered in $X+Y$, the triple sum grows by at most $|X+Z|-|X'+Z|\le k(|X|-|X'|)$. Consequently $|hZ|\le K^h|Z|$. For $D$ maximal with distinct subset sums, adding an element outside $D$ gives the required signed representation. Use $\binom{|D|}{h}\le |hZ|$ if $|D|\ge h$ to obtain (9).

We also use the [Balog–Szemerédi–Gowers theorem of Reiher and Schoen](https://arxiv.org/abs/2308.10245). If the additive energy $E(Z)$, counting ordered quadruples with equal pair sums, is at least $|Z|^3/K'$, then $Z$ has a subset of size at least $|Z|/(2\sqrt{K'})$ with difference ratio $O((K')^4)$. Only polynomial dependence is needed.

**Proof of Theorem 2.** For a positive row tolerance $\delta_i$ round each image $u$ to $u'=\delta_i z$, where $z$ is the nearest integer to $u/\delta_i$. For zero tolerance take $u'=z=u$. Writing $\phi_i(t)=(a t+b)/(c t+d)$, the absolute inverse denominator at $u$ is $D_i/|ct+d|\ge D_i/2$. It stays at least $D_i/4$ at $u'$, so
$$
                         |\phi_i^{-1}(u')-t|\le8|u'-u|/D_i\le\eta/4 .
$$
The multiplicity of any $z$ is at most $g$ by the window bound. Write $Z_i$ for their set. In any counted quadruple the difference of the two rounded pair sums in the $z$ coordinates is an integer of magnitude at most three. Cauchy–Schwarz applied to the sum representation function at each of these shifts bounds the row count by
$$
                           7g^4 E(Z_i)\le 7g^4|Z_i|^3 .
$$
If the target bound fails for exponents tending to zero, $m^{3-o(1)}$ rows each contribute at least $m^{3-o(1)}$ quadruples, since there are $m^{3+o(1)}$ rows and each contributes at most $m^{3+o(1)}$. Thus $|Z_i|=m^{1+o(1)}$ and $E(Z_i)\ge m^{-o(1)}|Z_i|^3$ on these rows. By the preceding facts a subset of $m^{1-o(1)}$ entries per row has signed representations from a list of $m^{o(1)}$ generators. Include the inverse map coefficients and scale in the local list. The rescaled inverse applied to these sums has fixed degree and integer coefficient one-norm at most $m^{o(1)}$. The second version of Lemma 6 rules out $m^{4-o(1)}$ such flags. $\square$

## 7. Short interpolation paths from single anchors

To pass to a whole block we need a different reconstruction. On the graph (8), a move from site $u$ to another site $v$ uses one known anchor $z$ distinct from both on a common row. Put $N=ma^2,\ J=m^2a$ and let $N'=Nm^{o(1)}$ be the actual site count.

**Lemma 7.** There is a set of at most $\lceil a^3\rceil$ anchors from which every starting site reaches at least $N'a^{-1/2}$ sites in paths of at most $1+\lceil8\log N'/\log a\rceil$ moves.

**Proof.** For a uniformly sampled site $z$ let $M_z$ be the sum of the all-ones blocks, including diagonals, on $L\setminus\{z\}$ for all rows $L$ through $z$. Their supports are disjoint. Thus $M_z$ is positive semidefinite with norm at most $a m^{o(1)}$. The expectation $M$ has row sums
$$
                    \frac1{N'}\sum_{L\ni v}(|L|-1)^2=m^{o(1)}
$$
uniformly above and below, and norm at most $m^{o(1)}$. From $M_z^2\preceq \|M_z\|M_z$ the centered second moment has norm at most $a m^{o(1)}$. Take the average $\widehat M$ of $s=\lceil a^3\rceil$ independent samples. The expectation form of [matrix Bernstein, Theorem 6.1.1 in Tropp](https://tropp.caltech.edu/books/Tro14-Introduction-Matrix-FnTML-rev.pdf#page=82), gives
$$
 \mathbb E\|\widehat M-M\|\le
 m^{o(1)}\left(\sqrt{a\log(2N')/s}+a\log(2N')/s\right)
 \le a^{-1+o(1)} .
$$
Each sampled row sum is between zero and $a m^{o(1)}$. Scalar Bernstein and a union bound give simultaneous lower bounds of half their expectations with probability tending to one. Fix a sample with minimum average row sum at least $m^{-o(1)}$ and norm error at most $a^{-1/2}$.

For nonempty $S$ let $V$ be the union of $S$ and all its neighbors in $\widehat M$. Suppose
$$
                   u=|S|/N'\le a^{-1/2},\qquad v=|V|/N'\le a^{1/8}u .
$$
The norm error gives
$$
  \mathbf1_S^{\mathsf T}M\mathbf1_V
        \ge |S|m^{-o(1)}-a^{-1/2}\sqrt{|S||V|}\ge |S|m^{-o(1)} .
$$
Each row contributes at most $|L||L\cap S||L\cap V|/N'$, and hence
$$
                    \sum_L |L\cap S||L\cap V|\ge ma|S|m^{-o(1)} .
$$
Rows with $|L\cap V|<a^{31/32}$ contribute negligibly by the site degree bound. The other rows carry at least $m^{1-o(1)}|S|$ flags from $S$. By the rich-row bound after (7) on $V$, their number divided by $J$ satisfies
$$
                 w\le m^{o(1)}(v^2 a^{3/32}+v a^{1/32}/m)
                       \le u\, a^{-5/32+o(1)} .
$$
But (7) on $S$ and these rows, divided by $m|S|$, then gives
$$
            m^{-o(1)}\le m^{o(1)}\left(1/m+w/(au)+(w^2/u)^{1/3}\right),
$$
a contradiction for fixed $\alpha>0$. Therefore the balls grow by factors at least $a^{1/8}$ up to the target size. Every off-diagonal edge has a sampled anchor distinct from its ends. $\square$

## 8. A common list for a block

**Lemma 8.** In a block as in Theorem 3 choose a common list of at most $m^\sigma$ arbitrary reals. For any fixed positive integer $p$ and $0<\gamma<1$, call a flag explained when its value (2) can be approximated within $|A_i|\eta$ by a quotient of integer polynomials on this list of degree at most $p$ and coefficient one-norm at most $\exp(m^{1-\gamma})$. Then for some $\sigma>0$ at most $m^{2-\sigma} b^2$ flags are explained, even counting undefined projections as explained.

**Proof.** First we may delete $O(g(mb^2+m^2 b))$ flags to control all projection denominators and gaps. Discard sites with $|d\cdot X_v|<B^{-10}$. If a row has two such sites at first-coordinate gap at least $\omega$, subtraction gives $|d_1+d_2s_i|\le4B^{-9}$. We must have $|d_2|\ge B^{-3}$, since otherwise $d_1$ is also small and one of the site equations gives $|d_3|=O(B^{-2})$. All such slopes therefore belong to one interval of length at most $\omega$. These rows altogether contribute at most $gmb^2$ flags. Each other row loses at most $g$ flags.

Write $e=c\times d$, $\ell_i=(-s_i,1,-q_i)$, and discard rows with $|e\cdot\ell_i|<B^{-30}$. Two such rows at one retained site with slopes separated by at least $\omega$ would imply
$$
         |(e_2-e_3 y_v)-s_i(e_1-e_3 t_v)|\le B^{-30}+\tau
$$
on both. This gives $e=e_3 X_v+O(B^{-29})$, hence $|e_3|\ge1/(4B)$. Using $e\cdot d=0$ gives $|d\cdot X_v|=O(B^{-28})$, impossible. Thus at most $g$ flags are lost per remaining site. The total loss saves a fixed power relative to $m^2 b^2$.

Let $Q_v=X_v/(d\cdot X_v)$ and use stars to denote vertical motion of a site onto an incident row before this normalization. We have $Q_{iv}^*=Q_v+O(B^{O(1)}\tau)$. On each row the starred vectors are collinear in the plane $d\cdot Q=1$. Their affine coordinate $u_{iv}^*=c\cdot Q_{iv}^*$ satisfies, on separated pairs,
$$
 |u^*_{iv}-u^*_{iw}|
  =\frac{|e\cdot\ell_i|\,|t_v-t_w|}
          {|d\cdot X^*_{iv}|\,|d\cdot X^*_{iw}|}\ge B^{-35}.
$$
This follows by taking the cross product of the two starred homogeneous representatives.

Suppose the lemma fails for exponents tending to zero. Apply Section 4 to the remaining $m^{2-o(1)}b^2$ explained flags for any sufficiently small fixed $\alpha>0$. In (8) take the anchors of Lemma 7 and one start. Store their true $Q_v$ vectors as a first group of variables. The list in the lemma, of size $m^{o(1)}$, forms the second group.

For a move from $u$ with anchor $z$ to $v$ on row $i$, form
$$
              r=\frac{\widehat U_{iv}-\widehat U_{iz}}
                         {\widehat U_{iu}-\widehat U_{iz}}
$$
from the proposed approximations. The shifts and scales cancel on the true values. After dividing the approximation errors by $|A_i|$ they are at most $\eta$. The gap estimate and the starred comparison show that $r$ differs from the correct starred interpolation coefficient by at most $B^{O(1)}(\eta+\tau)$. Use $rQ_u+(1-r)Q_z$ to read $Q_v$. Every step increases errors by at most a fixed power of $B$ plus the stated additive error. The paths have length bounded in terms of $\alpha$ only. At the end divide by the third coordinate, whose true magnitude is at least $1/(3B)$.

At least $ma^{3/2}m^{-o(1)}$ sites have now been read. They carry at least $m^2a^{3/2}m^{-o(1)}$ flags. Rows with only one readable entry contribute at most $m^2am^{o(1)}$. The maximum row degree in (8) leaves at least $m^2 a^{1/2}m^{-o(1)}$ rows with two readable sites. Read these rows, then return to the full graph and use Section 4 with $\lambda=\gamma/4$. This gives at least $m^{3-\lambda}$ original sites within $\rho$ of their targets.

During the paths all three homogeneous components remain linear in the first group of variables, with denominators independent of this group. Dehomogenization, row recovery, full propagation and forming the chord errors of Lemma 4 use only boundedly many further operations depending on $\lambda$ alone per unfolded expression. Thus their numerators and denominators have total degree at most $h_\lambda$ in the first group, independently of $\alpha$. The degree in the second group may depend on $\alpha,\lambda,p$ and remains fixed. Integer coefficient one-norms are bounded by $\exp(m^{1-\gamma+o(1)})$. There are at most $m^{3\alpha h_\lambda+o(1)}$ required monomials since the first group has $O(a^3)$ entries. From Lemmas 4 and 5 we get
$$
                  m^{1-\lambda-o(1)}\le m^{9\alpha h_\lambda+1-\gamma+o(1)} .
$$
Choose $\alpha<\min(\beta,(\gamma-\lambda)/(18h_\lambda))$, a contradiction. $\square$

## 9. Comparing collision probabilities

**Proof of Theorem 3.** Write $Q_\delta=L^2\Pr(|U_1-U_2|\le\delta)$ and $E_\delta=L^4\Pr(|U_1+U_2-U_3-U_4|\le\delta)$. If the theorem fails for exponents tending to zero then $L\ge m^{2-o(1)}b^2$ and $E_\delta\ge m^{-o(1)}L^2 Q_\delta$.

Round each $U_{iv}/\delta$ to the nearest integer if $\delta>0$, and use the values themselves if $\delta=0$. Write $f$ for their multiplicity function with finite support in the discrete additive group of reals. Then $Q=\|f\|_2^2\le Q_\delta$. As in Section 6, at most seven integer shifts need consideration, so
$$
                       7\|f*f\|_2^2\ge E_\delta\ge m^{-o(1)}L^2 Q .
$$
Split $f$ into $O(\log m)$ dyadic levels $f_j$ according to the multiplicities. Writing $\widetilde f(x)=f(-x)$, we have
$$
 \|f_i*f_j\|_2^2
       =\langle f_i*\widetilde f_i,f_j*\widetilde f_j\rangle
       \le\|f_i*f_i\|_2\|f_j*f_j\|_2 .
$$
The triangle inequality on the expansion of $f*f$ gives a level with
$$
     \|f_j\|_1^2\|f_j\|_2^2\ge\|f_j*f_j\|_2^2\ge m^{-o(1)}L^2 Q .
$$
It carries at least $m^{-o(1)}L$ mass. Let $Z$ be this level's support, with multiplicities in $[r,2r)$. Then
$$
                      (2r)^4 E(Z)\ge m^{-o(1)}L^2Q
                                          \ge m^{-o(1)}r^4|Z|^3 .
$$
The facts in Section 6 give a subset of size at least $m^{-o(1)}|Z|$ consisting of signed sums of $m^{o(1)}$ generators. Include $\delta$ for the final scaling if positive. This is a common list with degree at most two and integer coefficient one-norm at most $m^{o(1)}$. Its error is at most $\delta/2$ on $m^{-o(1)}L$ flags. This contradicts Lemma 8 with $\gamma=1/2$. $\square$

**Corollary 9.** In a block with $mb^2m^{o(1)}$ sites all of degree $m^{1+o(1)}$, use $A_i=1$ and $C_i=0$ in (2). For any subset of $mb^2m^{-o(1)}$ sites with defined projection, (3) holds for independently sampled uniform sites, possibly with a smaller positive exponent. Indeed each pair gives $m^{2+o(1)}$ flag pairs and each quadruple gives $m^{4+o(1)}$ flag quadruples. The same power saving survives these factors.

The last assertion does not require distinct projected coordinates or equidistribution of their multiplicities. An input with large energy localized on very few sites would not by itself contradict (3). To exclude the early and later tables by this route one still needs a lower bound at the scale of the single-sample collision probability, or a different incompatibility with the geometric input.
