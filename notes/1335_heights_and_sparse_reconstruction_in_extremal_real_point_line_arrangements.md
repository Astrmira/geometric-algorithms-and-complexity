# 1335　实点线极值构型中的数域高度与稀疏重建

2026-12-24 UTC · 手册第 2 问 · [English article](#english) · [有限核验](../experiments/handbook_20261223/projective_heights.py)

<a id="main"></a>

## 结论与依赖

实点线构型有 $N$ 个点、$J$ 条线、至少 $\Delta I$ 个指定关联，$I=(NJ)^{2/3}$，$\Delta>0$ 固定。两个度标度的较小值 $a$ 与较大值 $m$ 满足 $a\ge(\log(2m))^{2500}$。按图选取正比例两侧和关联后，每一份实单射实现均可在仅依赖 $\Delta$ 的公共数域中用同一个标架实现，按度数加权的平均对数高度至多 $(\log(2m))^{59000}$。若 $a\ge m^\kappa$、$\kappa>0$ 固定，可把每个顶点的高度控制在 $(\log(2m))^{60000}$ 以内。

* [单行高度](1324_a_height_contraction_for_the_relative_scales_on_one_projective_line.md#proof) 与 [扩张及共同缩放](1325_stable_critical_subgraphs_expansion_and_arithmetic_edge_rescaling.md#gauge) 给出按所有位置同时计费的齐次参数估计。
* [随机抽行](1326_sublinear_many_anchor_rows_generate_almost_all_points_by_linear_interpolation.md#main)、[共同分母](1327_linear_interpolation_with_a_single_denominator_for_the_whole_kernel.md#linear)、[高度收缩](1328_from_average_line_cross_ratio_height_to_a_common_low_height_projective_frame.md#proof)、[分块再插值](1329_polylogarithmic_linear_reads_by_sampling_point_blocks_with_whole_row_pieces.md#cut) 与 [可调尺度](1330_polylogarithmic_height_amplification_from_a_single_orientation_of_cross_ratios.md#main) 把一侧交比高度传到全图。
* [固定密度](1331_polylogarithmic_logarithmic_height_in_extremal_real_point_line_arrangements.md#recur) 与 [变化密度](1332_simultaneous_degree_and_height_bounds_with_a_vanishing_density.md#bounds) 引用 [公共域证明](1323_cross_ratios_and_common_fields_in_extremal_point_line_arrangements.md#english)、[实正则模型](1308_subpower_logarithmic_counts_of_real_projective_realizations_and_approximate_models.md#rank)。实微分刚性及局部模型的证明沿用这些前置结果。
* [早期点的七点障碍](1333_a_hereditary_height_obstruction_and_exact_incidence_saving_near_the_early_points.md#height) 与 [多表的标架转移](1334_gluing_approximate_local_charts_over_paths_by_well_separated_four_point_frames.md#proof) 为弱网反设下的应用。下文最后一节列出所需的早期点列性质，直接证明七点障碍及其对精确关联的推论。仍未得到一般弱网上界的固定幂次改进。

<a id="english"></a>

# Heights and sparse reconstruction in extremal real point-line arrangements

**Abstract.** We bound the arithmetic complexity of prescribed real incidences at positive density on the Szemerédi–Trotter scale. When the smaller degree scale exceeds a fixed power of the logarithm of the larger one, a graph-selected subconfiguration retaining positive fractions of the two classes and the incidence scale admits coordinates of polylogarithmic mean logarithmic height. A single number field depending only on the density works for every real realization of the subgraph. To control heights we first compare homogeneous factors on a row using its cross-ratios. We then sample whole rows to obtain short linear interpolation expressions and use a common denominator for a kernel basis. A two-direction partition transfers the height bound between scales. We also give a version at decreasing density and an application to exact incidences near point sets arising in a planar weak-net obstruction.

## 1. Main theorem and inputs

Let $E$ prescribe incidences of $N$ points with $J$ lines. Assume a real projective realization, with distinct points and distinct lines. We allow additional incidences. Write
$$
 I=(NJ)^{2/3},\qquad
 a=\min(I/N,I/J),\qquad m=\max(I/N,I/J).
$$
The two side sizes in increasing order are $a^2m,am^2$. Throughout, $\log$ denotes the natural logarithm. For projective heights $h$ defined in Section 3, use the sum of the two endpoint means
$$
 \mathcal H=\frac{1}{|E|}\left(\sum_v d_v h(P_v)+\sum_i d_i h(L_i)\right),
$$
where $d$ denotes prescribed degree.

**Theorem 1.** Fix $\Delta>0$. Suppose $|E|\ge\Delta I$, $a\ge(\log(2m))^{2500}$, and $m$ is sufficiently large. There is an induced subgraph $G$ retaining fractions at least $c_\Delta>0$ of $N,J,I$ such that every real realization of $G$ can be put by a common projectivity over a real number field $K_\Delta$, with
$$
                         \mathcal H(G)\le(\log(2m))^{59000}.
$$
The field depends only on $\Delta$. If also $a\ge m^\kappa$ for fixed $\kappa>0$, the maximum height in the same frame is at most $(\log(2m))^{60000}$ for $m$ sufficiently large depending on $\Delta,\kappa$.

The exponents are chosen for convenience. In the first statement, removing vertices above four times the bound costs at most one quarter of the edges. Since the field degree is bounded, the primitive minimal polynomials of the normalized coordinates on this further subgraph have polylogarithmic coefficient bit lengths. This last choice of vertices may depend on the realization.

**Theorem 2.** Let $T=\lceil\log\log(2m)\rceil$. Under the same size hypothesis, $|E|\ge I T^{-\gamma}$ for an absolute $\gamma>0$ suffices for the mean bound in Theorem 1 with retained fractions at least $1/T$ and a common field $K_T$ of degree at most $\exp(\exp(\sqrt T))$.

We specify our earlier inputs. For the inverse incidence problem see [Katz and Silier](https://arxiv.org/abs/2303.17186) and [Currier, Solymosi and Yu](https://arxiv.org/abs/2409.06115). We use the following results from [Cross-ratios and common fields](https://github.com/Astrmira/geometric-algorithms-and-complexity/blob/main/notes/1323_cross_ratios_and_common_fields_in_extremal_point_line_arrangements.md#english) and its supporting notes.

1. Section 5 there proves the cutting bounds recalled in Section 7 below. Sections 2–4 and 9 give the single-orientation field descent and scalar extension used in Section 2 below. These arguments allow complex realizations of the selected graph.
2. Theorem 2 there puts a positive fraction over a common field for fixed density. It uses [real infinitesimal rigidity](https://github.com/Astrmira/geometric-algorithms-and-complexity/blob/main/notes/982_eight_dimensional_rigidity_in_real_extremal_point_line_arrangements.md#main). At density at least $T^{-c}$ and smaller degree scale at least $T$, [Note 1317](https://github.com/Astrmira/geometric-algorithms-and-complexity/blob/main/notes/1317_one_graph_and_one_field_simultaneously_for_all_real_realizations.md#main) gives fractions at least $T^{-1/10}$ in a field of degree at most $\exp(\exp(\sqrt T))$ for some absolute $c>0$.
3. In a real table with side sizes at most $u^{3+o(1)}$ and at least $u^{4-o(1)}$ flags, [Notes 1307](https://github.com/Astrmira/geometric-algorithms-and-complexity/blob/main/notes/1307_a_common_critical_subgraph_for_all_projective_realizations.md#main) and [1308](https://github.com/Astrmira/geometric-algorithms-and-complexity/blob/main/notes/1308_subpower_logarithmic_counts_of_real_projective_realizations_and_approximate_models.md#main) give a subtable with $u^{4-o(1)}$ flags whose given real coordinates in a suitable frame have defining polynomials of log coefficient height at most $\exp(u^{o(1)})$. This uses regular incidence bases, with repeated joining and intersecting from $u^{o(1)}$ seeds.

We give the height argument below. The final application to weak nets uses a separate geometric input stated in Section 10.

## 2. Selection, expansion and two linear facts

Use the smaller class as points unless stated otherwise. Put $N=a^2m$, $J=am^2$ in this orientation. We work along sequences and allow $S^{o(1)}$ losses with $S\to\infty$, $S\le a$. Start with at least $I S^{-o(1)}$ edges. The incidence theorem gives the following bound in parent fractions for every rectangle of vertices, with $e$ denoting its edge count divided by $I$.
$$
              e\le C((xy)^{2/3}+x/m+y/a).
$$
Trim degrees above $Bm,Ba$ on the two sides. The cost is $O(I/B^2+I/a)$ by the same bound applied to the high vertices. Take $B=S^{o(1)}$ sufficiently large to keep half the edges. Maximize $e/(xy)^{3/5}$ over the remaining rectangles with $xy\ge a^{-1/8}$. The objective is at most $C'(xy)^{1/15}$, so the maximizing $x,y,e$ are all at least $S^{-o(1)}$. For fixed density take fixed $B$ and obtain fixed positive fractions. Single-vertex deletion is admissible and gives minimum degrees at least $3/5$ of the respective averages.

In this graph the point and row degrees are $m S^{o(1)}$ and $a S^{o(1)}$ uniformly. For internal side fractions $u,v$ and edge fraction $f$,
$$
       f\le(uv)^{3/5}+o(1),\qquad f=o(u+v)\quad (0<u+v=o(1)).     \tag{1}
$$
Indeed above the cutoff use maximality. Below it use $(uv)^{2/3}\le (u+v)(uv)^{1/6}/2$ in the incidence bound. Call graphs satisfying the side and edge bounds, the uniform degrees, a fixed minimum-to-average ratio and (1) admissible. Parameters refer to the parent scales. They are preserved after deleting $o(1)$ of the edges and pruning vertices below half the initial minimum-to-average ratio times their original side average. Otherwise stop when the two removed side fractions first sum to a vanishing quantity dominating the initial edge loss and both single-vertex fractions. The removed rectangle contains at least a fixed multiple of its summed fractions in edge mass, up to the initial loss. This contradicts (1). Summing degrees at removal also bounds total lost edge mass by $o(1)$.

Conductance is bounded below by a constant $\phi>0$. In a cut of vanishing relative boundary, each side has internal edge count asymptotic to half its volume. Thus each rectangle carries a fixed multiple of its summed side fractions. By (1) neither fraction can vanish. Passing to a limit would yield
$$
             1\le(uv)^{3/5}+((1-u)(1-v))^{3/5}<1
$$
by Cauchy–Schwarz. This also proves the usual propagation statement. If every unmarked vertex has at most one marked neighbor and the marked volume fraction is at least $S^{-o(1)}$, all vertices are marked for sufficiently large indices. Indeed crossing edges have fraction at most $(N+J)/|E|\le S^{-1+o(1)}$, and once the unmarked fraction tends to zero (1) excludes a nonempty remainder. The same argument applies to starting volumes much larger than the displayed crossing bound.

We use two facts for any admissible graph. In a fixed ordered four-point frame all coordinates are in the field of the ordered row cross-ratios. Also, for homogeneous vectors $p_v=B_i w_{iv}$ on each row, with $B_i$ of rank two and $w_{iv}$ two-dimensional, the scalar assignments
$$
                     z_v=\ell_i w_{iv}
$$
with a linear form $\ell_i$ per row are precisely global linear functionals of $p_v$. For clarity, the cited proofs apply after pruning as follows. In the rank estimate of Section 3 of the earlier article, take $r=\lfloor a^{2/3}\rfloor$, minimum degrees $k\ge m a^{-o(1)}$ and $l\ge a^{1-o(1)}$. For projectively matched rows the joint evaluation rank is at most
$$
                  J(2r+1)/(k^2(1-(2r+1)/l)^2)\le a^{5/3+o(1)} .
$$
This is smaller than the cubic monomial count required in Section 4 there. The same estimate with $r+1$ applies to the degree-one extension in Section 9. In both arguments the first matching rectangle has linear internal mass by minimum degrees, so (1) gives positive fractions, the two-block inequality forces full limiting fractions, and (1) then excludes any residual nonmatches. Thus neither argument requires renewed maximality. For the field statement apply this agreement to embeddings fixing the cross-ratios. For scalar extension divide each vector and its scalar by a common linear functional evaluated at that vector, nonzero on all points. In the resulting affine chart the scalar is affine on each row. Apply degree-one extension and homogenize. The three independent point coordinates give dimension exactly three.

## 3. Cross-ratios and homogeneous weights

Normalize places of a number field $K$ by the usual moduli at infinity, $|p|_\nu=p^{-1}$ above a prime $p$, and weights $w_\nu$ given by the local degree divided by $[K:\mathbb Q]$. Use the Euclidean norm at infinity and maximum norm elsewhere. Set
$$
 h([p])=\sum_\nu w_\nu\log\|p\|_\nu,\qquad
 h_0(z)=\sum_\nu w_\nu\log\max(1,|z|_\nu).
$$
By the product formula these are absolute heights and $\sum w_\nu|\log|z|_\nu|=2h_0(z)$ for nonzero $z$. See also [Notes on Heights](https://www.math.columbia.edu/~dejong/courses/heights.pdf#page=3).

Consider a row with $b\ge4$ entries. Expectations over indices are uniform on ordered distinct choices. At each place put
$$
 D_{ij}=-\log\frac{\|p_i\wedge p_j\|}{\|p_i\|\,\|p_j\|},\quad
 M=\mathbb E D_{ij},\quad
 A=\mathbb E|D_{ij}+D_{kl}-D_{ik}-D_{jl}|.
$$
These distances in logarithmic form are nonnegative and satisfy $D_{ij}\ge\min(D_{ik},D_{jk})-c$, with $c=\log 2$ at infinity and zero elsewhere. At infinity the distance before taking negative logs is the operator norm of the difference of the rank-one orthogonal projections. At a finite place, normalize all vectors to maximum norm one and use a unit entry of $p_k$ as pivot. Removing the corresponding multiple of $p_k$ from each of $p_i,p_j$ leaves errors bounded by their wedge norms with $p_k$. Expand the wedge and apply the ultrametric inequality.

For $1\le q\le b$ we claim
$$
          \mathbb E|D_{ij}-D_{ik}|\le C(M/q+q(A+c)).              \tag{2}
$$
Let $u_i=(\sum_{j\ne i}D_{ij}-bM/2)/(b-2)$, $E_{ij}=D_{ij}-u_i-u_j$. Then $\sum u_i=bM/2$, $u_i\ge-M$, and the residual row sums vanish. Given $i,j$, the conditional signed four-point difference has mean $(b-1)E_{ij}/(b-3)$, because the three remaining means are $2E_{ij}/((b-2)(b-3))$ and twice $-E_{ij}/(b-2)$. Hence $\mathbb E|E_{ij}|\le A$. Sort the $u$'s. For positions $i<j<k$,
$$
                 u_k-u_j\le c+|E_{ij}|+|E_{ik}|+|E_{jk}|.
$$
The mean top gap for triples is at most $c+3A$. In the pair sum for $j<k$, the bottom $\lceil b/q\rceil$ choices of $j$ cost $O(M/q)$ after averaging since $u_k+M$ is nonnegative with sum $3bM/2$. Each remaining pair is counted at least $b/q$ times in the triple sum. Comparing the binomial coefficients bounds their contribution by $O(q(c+A))$. Adding the two residuals proves (2).

For the mean point height $H_i$ on this row and the mean scalar height $Z_i$ of its ordered cross-ratios, summing over places gives $\sum w_\nu M_\nu\le2H_i$ and $\sum w_\nu A_\nu=2Z_i$. Indeed the wedges represent one fixed projective vector and the four-point differences are signed logarithms of cross-ratios. Choose ordered anchors $a',b',c'$ and write $p_v=A_v p_{a'}+B_v p_{b'}$. In
$$
             p_v=\lambda_v B t_v,\qquad
             B=[A_{c'}p_{a'}, B_{c'}p_{b'}],
$$
use $\lambda_v=B_v/B_{c'}$, $t_v=((A_v/A_{c'})/\lambda_v,1)^\top$ except at $a'$, where $\lambda_{a'}=1/A_{c'}$, $t_{a'}=(1,0)^\top$. The nontrivial first entries are ordered cross-ratios. For $v\ne a'$,
$$
       \log|\lambda_v|_\nu-\log\|p_v\|_\nu+\log\|p_{c'}\|_\nu
                         =D_{a'c'}-D_{a'v}.
$$
For $v=a'$ use $D_{b'c'}-D_{b'a'}$. Averaging over anchors and entries and using (2) shows that the mean cost consisting of the two parameter heights and the weighted absolute values of these defects is at most
$$
                        C(H_i/q+q(1+Z_i))
$$
for some anchor choice. Importantly, the cost of the arbitrary point heights is divided by $q$.

## 4. Removing the local potentials

For nonnegative edge costs $c_e$ on an admissible graph we can choose paths from a common root to all vertices with
$$
         \sum_v\frac{d_v}{2|E|}\sum_{e\in P_v}c_e
                \le O(\log(2m))\,\frac{\sum_e c_e}{|E|}.          \tag{3}
$$
Here vertices include both classes. To see this, integrate the boundary estimate on the superlevel sets of $g^2$ for $g\ge0$ supported on at most half the volume. Cauchy–Schwarz gives
$$
 \phi\sum d_v g_v^2\le
 \left(\sum_{uv\in E}(g_u-g_v)^2\right)^{1/2}
 \left(2\sum d_vg_v^2\right)^{1/2}.
$$
Subtract a weighted median and apply the inequality to the positive and negative parts. The lazy random walk has nonconstant eigenvalues in $[0,1-\phi^2/4]$. With stationary masses $\pi_v=d_v/(2|E|)$, conjugation to a symmetric matrix gives transition probabilities after $L$ steps within $\sqrt{\pi_v/\pi_u}(1-\phi^2/4)^L$ of $\pi_v$ from $u$ to $v$. Take $L=O(\log(2m))$ so each probability is at least $\pi_v/2$. Choose the root from stationarity. For each endpoint sample a walk conditioned on reaching it at time $L$. In the weighted average, conditioning costs a factor at most two over the stationary unconditioned walk. Remove loops and fix a choice.

Use the sum of the absolute local defects of Section 3, with place weights, as edge cost. Starting at one, multiply by $\lambda_{iv}^{-1}$ from row to point and by $\lambda_{iv}$ in reverse along each path. The endpoint factors $s_v,s_i$ belong to $K^\times$. Replace $p_v,B_i$ by $s_vp_v,s_i B_i$. The new scalar $\mu_{iv}=s_v\lambda_{iv}/s_i$ has logarithms equal to the signed sum of defects on both paths and this edge, since all point and row potentials cancel. The two endpoint costs occur with exactly the multiplicities in (3). Denote by $h_{\rm aff}$ the height formed by adjoining one and using maximum norms at every place. For $w_{iv}=\mu_{iv}t_{iv}$ we have therefore obtained
$$
      \frac1{|E|}\sum_{iv} h_{\rm aff}(w_{iv})
              \le C\log(2m)(\mathcal H/q+q(1+Z)),                 \tag{4}
$$
where $Z$ is the row-degree weighted mean of $Z_i$ and $q$ is at most the minimum row length. All constants are independent of field degree.

## 5. Sampling whole rows for linear interpolation

A row read uses two known point vectors to obtain a third by the corresponding linear combination of the $w$'s. This operation uses more information than just the geometric line through the two inputs. First suppose $\log(2m)\le a^{1/1000}$. We can read all but an $a^{-1/20}$ fraction of points using at most $2\lceil a^{19/32}\rceil+1$ seeds. Every output uses at most $a^{o(1)}\log(2m)$ binary operations with repeated occurrences counted separately.

Write $n,j$ for actual point and row counts. Sample a uniform row $R$. If another row $L$ meets $R$ at a designated point $x$, put a unit-weight clique on $L\setminus\{x\}$. Once $R$ is read from two seeds, each edge permits a read in either direction using $x$. For a pair $u,v$ on $L$ the probability of this edge is
$$
                  j^{-1}\sum_{x\in L\setminus\{u,v\}}(d_x-1)
                                =m^{-1}a^{o(1)}
$$
with uniform bounds in both directions. Distinct rows share at most one point. For the sampled Laplacian $A_R$, the expected Laplacian satisfies $\|\mathbb E A_R\|\le a^{1+o(1)}$, since each point has at most $ma^{1+o(1)}$ original same-row neighbors. Also
$$
 z^\top\mathbb E A_R z\ge a^{1-o(1)}\sum_v(z_v-\bar z)^2.          \tag{5}
$$
Indeed extend $z$ to the incidence graph using the means $\bar z_L$ at row vertices. The energy bound from Section 4 gives
$$
    \sum_L\sum_{v\in L}(z_v-\bar z_L)^2\ge
        c\min_b\sum_v d_v(z_v-b)^2\ge ma^{-o(1)}\sum_v(z_v-\bar z)^2.
$$
Within each row pair differences contribute its length times its centered sum of squares. Apply the probability estimate.

Let $\Gamma(v)$ be the original same-row neighbors and $X_R(v)=|R\cap\Gamma(v)|$. The sampled degree at $v$ is at most $a^{1+o(1)} X_R(v)$. Drop edges touching any vertex with $X_R(v)>t=a^{9/16}$ and write $B_R$ for the new Laplacian. Then $0\preceq B_R\preceq A_R$, $\|B_R\|\le a^{1+9/16+o(1)}$. The incidence theorem on $\Gamma(v)$ and the rows rich in this set gives
$$
 \mathbb E X_R(v){\bf1}_{X_R(v)>t}\le
       C j^{-1}(|\Gamma(v)|^2/t^2+|\Gamma(v)|)\le a^{-1/8+o(1)}.
$$
Thus the expected total lost weight is at most $n a^{1-1/8+o(1)}$. We need no spectral gap for the truncated expectation.

Average $s=\lceil a^{19/32}\rceil$ independent copies of $B_R$ to form $B_*$. The variance norm per summand is at most $\|\mathbb E B_R^2\|\le a^{2+9/16+o(1)}$. By [Tropp, Theorem 6.1.1](https://tropp.caltech.edu/books/Tro14-Introduction-Matrix-FnTML-rev.pdf#page=82),
$$
 \mathbb E\|B_*-\mathbb E B_R\|
 \le a^{1+o(1)}
    \left(\sqrt{a^{9/16}\log(2n)/s}+a^{9/16}\log(2n)/s\right)
 \le a^{1-1/100}.
$$
Fix such a sample. Maximum weighted degree is at most $a^{1+o(1)}$. For each set of size between $\beta n$ and $3n/4$, $\beta=a^{-1/20}$, (5) gives boundary at least $b$ times its size with $b=a^{1-o(1)}$ after subtracting the expected total loss and the norm error times the set size.

Iteratively delete sets of at most half the remaining vertices and current boundary below $b/2$ times their size. The first union reaching $\beta n$ would have size at most $(1/2+\beta)n$ and too little original boundary. Thus the remaining graph contains at least $(1-\beta)n$ vertices. Balls expand by a factor at least $1+b/(2a^{1+o(1)})$ until exceeding half, giving diameter at most $a^{o(1)}\log(2m)$. Use one additional seed there. Each path step uses the previous value and an anchor read directly from a sampled row. This proves the unfolded expression bound.

## 6. A common denominator and the cost of the tail

Suppose $h_{\rm aff}(w_{iv})\le U$ on every edge used, $U\ge1$. Let $s$ seed points read a set $V_0$ with at most $L$ operations per unfolded expression. Assume on a subgraph supported on $V_0$ the three-dimensional scalar extension property of Section 2. Reads may use outside vertices. There is one $A\in{\rm GL}_3(K)$ with
$$
               \max_{v\in V_0} h([Ap_v])
                     \le C s((1+L)U+\log(2s)).                    \tag{6}
$$
For a read the coefficient pair has joint affine height at most $3U+\log 2$, by the three minors with one denominator. Each output is a row $R_v$ on the seeds with $h_{\rm aff}(R_v)\le C(1+L)U$. The bound adds at each binary operation. Impose the row constraints on these linear outputs by choosing two entries per row and expressing the others in terms of them. Take a maximal independent list of $b$ constraints. Each constraint row has joint affine height at most $C'(1+L)U$.

Choose one nonzero $b$-column minor. The kernel basis $Z_0$ obtained by setting the free coordinates successively to unit vectors has a single denominator. All entries are signed minors divided by that minor, zero or one. At every finite place the maximum minor is at most the product of the constraint row norms with one adjoined. At infinity add a factor $b!$. The denominator cancels in the sum over places. Hence
$$
                     h_{\rm aff}(Z_0)\le C'b(1+L)U+\log(b!).
$$
Use the identity when $b=0$. The image under the matrix of the $R_v$ has dimension exactly three by scalar extension and the actual three independent coordinate columns. Three image columns give one common invertible change of coordinates over $K$. Each output height is bounded by the heights of $R_v,Z_0$ plus $\log s+O(1)$, proving (6).

We record two ways to bound the resulting mean. The height of a join or meet is at most the sum of input heights by the wedge norm inequality. If all but a vanishing point fraction have height at most $W\ge1$, the mean on the entire graph is $O(W)$. Indeed by (1) the high points carry a vanishing edge fraction. Every row above $2W$ has at most one neighbor below or at $W$. Thus the volume of the tail above $2W$, divided by $|E|$, tends to zero. Denote this volume ratio above $t$ by $V(t)$. For all $t\ge2W$,
$$
                 V(2t)\le4 f_t=o(V(t)),
$$
where $f_t$ is the edge fraction between vertices above $t$ on both sides. This follows by charging all but one edge per vertex above $2t$, then using (1) and minimum degrees. The estimate is uniform by subsequence selection. A dyadic sum now suffices.

If instead vertices below or at $W$ have volume fraction at least $S^{-o(1)}$, generate from two known neighbors on both sides simultaneously. From a known volume fraction $z$ the gain is at least
$$
                 \phi\min(z,1-z)-(N+J)/(2|E|).
$$
Each unavailable receiver costs at most one edge. After $o(\log S)$ steps the missed fraction is at most $1/\log(2S)$. Heights at most double per step. Thus $\mathcal H\le S^{o(1)}W$. At fixed starting fraction the loss is constant. Indeed by (1) and a diagonal argument the dyadic tail contracts by a factor at least four already below a sufficiently small fixed mass. It takes a bounded number of steps to get there.

## 7. Reducing a large degree scale by a cut

Suppose $(\log(2m))^{2048}\le S\le a$ and the admissibility losses are $S^{o(1)}$. Assume first that $a\ge S^8$. We can use at most $S^{4.7}$ seeds, with at most $S^{o(1)}(\log(2m))^2$ operations per expression, to read all but a vanishing point fraction.

Use the point partition in Section 5 of the earlier article with sample parameter $a/S$ and conflict parameter $10\log(2S)$. More explicitly, at parameter $r$ the partition has $O(r^2)$ blocks, with at most $\lceil N/r^2\rceil$ points and $KJ/r$ rows per block. A point belongs to one block and the cost is $O(N+rJ+e^{-K/2}|E|)$ flags. Unused labels can be added to meet the parent sizes. With the indicated parameters the cost is $o(|E|)$. Each block has at most $2S^2m$ points and $10\log(2S)Sm^2$ rows. Keep blocks above half the surviving average. Each has $S^2m^2 S^{o(1)}$ flags by the incidence bound and the block count. With the indicated upper sizes their degree scales are $S^{1+o(1)},m S^{o(1)}$. Select by Section 2 and apply Section 5, since the logarithm condition holds with room. Each block now uses at most $S^{19/32+o(1)}$ seeds and $S^{o(1)}\log(2m)$ operations per output. Drop missed vertices and row pieces with fewer than two readable entries. There remain at least $I S^{-o(1)}$ flags in total. Each piece has at most $S^{1+o(1)}$ entries.

At least $J S^{-o(1)}$ rows have at least $aS^{-o(1)}$ surviving entries by the original maximum degree. Each is therefore readable in at least $a/S^{1+o(1)}$ blocks. Sample $\lceil S^4\rceil$ blocks independently. Each such row is read with probability at least $c\min(1,S^{5-o(1)}/a)$. Some choice gives at least $JS^4/a$ rows and uses fewer than $S^{4.7}$ seeds.

In the original graph a readable row supplies all its point values. Two known points on a row make it readable. In either direction a known fraction $\alpha\ge S^3/a$ on one side supplies at least $\beta\ge S^{-o(1)}\sqrt\alpha$ on the other. Indeed the source carries at least $\alpha I S^{-o(1)}$ flags, unavailable receivers cost at most $N+J$, and the incidence bound on the rest has negligible linear terms. The threshold persists since $a\ge S^8$. The successive losses sum geometrically in logarithms. After at most $\lceil\log_2\log(2m)\rceil+2$ alternating steps we reach volume fraction $S^{-o(1)}$. Use the expansion calculation in Section 6 for another $o(\log S)$ steps. Storing a row by two readable entries and charging an operation only when reading a point doubles the leaf count at most once per step. This proves the assertion.

We also record the two cuts used below. Orient the larger class as points, with sizes $M^2 b,M b^2$, $M\ge b$. For $u\le b$ use $r=M/u$ in this plane, then $r'=b/u$ in the dual within each block. We obtain $O((M/u)^2)$ first blocks with at most $2u^2 b, K u b^2$ vertices and in all $O(M^2b^2/u^4)$ small tables with side sizes at most $2K u^3$. At the second cut each row within a first block has a unique destination. The total loss is
$$
                    O(K M^2b^2/u+e^{-K/2}|E|).
$$
This follows by summing the first-block point counts, at most $M^2b$, and first-block row counts, at most $O(K M^2 b^2/u)$. In blocks where the sample parameter exceeds the number of objects sampled, discard the flags using the bound by the number of vertices on one side plus the square of the other side.

## 8. A height bound from just one orientation

**Lemma 3.** Under the size and admissibility hypotheses of Section 7, orient the smaller side as points. In any complex realization with row cross-ratios in a number field $K$, one common frame over $K$ gives
$$
                         \mathcal H\le 2 S^{12}(1+Z).             \tag{7}
$$

By Section 2 we may begin over $K$. Take a frame within one of the infimum $H_*$ of $\mathcal H$ under transformations over $K$. Apply (4) and denote its right side with $H_*+1$ in place of $\mathcal H$ by $V$.

For $a\le S^8$ use $q=a^{3/4}$. Delete edges above weight height $U=a^{1/32}V$ and prune by Section 2. Use Section 5. Remove the missed points and prune again, continuing to use the same expressions. All these losses are vanishing fractions by (1) and the minimum degrees. On the resulting target the scalar extension holds. By (6) all but a vanishing fraction of original points in the new frame have height bounded by
$$
          a^{5/8+2/1000+o(1)}
          \big((H_*+1)a^{-3/4}+a^{3/4}(1+Z)\big).
$$
Apply the tail estimate to the full original graph. The coefficient of $H_*+1$ tends to zero. Absorption gives a frame with $\mathcal H\le a^{3/2}(1+Z)\le S^{12}(1+Z)$ for sufficiently large scales.

For $a>S^8$, take $q=S^6$, $U=S^{1/8}V$ with the new $V$. Again remove the excessive edges and prune. This time use Section 7 and the same final pruning. Equation (6) and the tail bound give
$$
  H_*\le S^{4.7+1/8+3/2048+o(1)}
            \big((H_*+1)S^{-6}+S^6(1+Z)\big).
$$
The leading exponent is less than five. Absorb the first term and take a frame within one of the infimum. This proves (7).

## 9. Two changes of orientation and the proofs of the theorems

Select $G$ by Section 2, using fixed losses for Theorem 1. For Theorem 2 fix the fields of the second input in Section 1 and argue by contradiction. Failure would give a sequence of densities at least $T^{-o(1)}$, so all initial losses can be $T^{o(1)}$. The retained fractions in that case are at least $T^{-o(1)}$.

Fix any real realization of $G$. The second input in Section 1, applied inside $G$, puts a positive fraction in $K_\Delta$ in the first case, or vertices of volume fraction at least $T^{-1/10-o(1)}$ in $K_T$ in the second. The actual smaller scale is at least $a T^{-o(1)}$ in the latter case and hence exceeds $T$. Every vertex with two represented neighbors is represented in this frame by the cross product. The propagation argument after (1) thus puts all of $G$ over the indicated field. Retain this representation. Heights of cross-ratios computed in any other algebraic frame are intrinsic. We may also return to the original field at a constant height cost by fixing four actual points in general position in any low-height subconfiguration containing such a frame.

Set $u=\lceil(\log(2m))^{2400}\rceil$. Take the two cuts of Section 7 on $G$, orienting the larger side as points. Its actual scales $M,b$ differ from $m,a$ by fixed factors or by $T^{o(1)}$. We have $u\le b$. Take a large absolute constant $K$ so the exponential term costs at most a quarter of the actual edges. The other losses are negligible. Discard tables with fewer than half the average surviving count. In the fixed-density case each retained table has sizes comparable to $u^3$ and count comparable to $u^4$. In the varying case these estimates allow factors $T^{o(1)}$. The lower bounds on both sizes follow from the incidence theorem.

Suppose one subtable of each retained table has heights at most $W\ge1$ in some local frame with at least $c u^4$ edges in the first case or $u^4 T^{-o(1)}$ in the second. Cross-ratios on all its retained rows have heights $O(W)$ by two-by-two minors. Discard first blocks below half the new average count, retaining at least $c' u^2 b^2$ edges per remaining block or $u^2 b^2 T^{-o(1)}$ in the second case. The upper bound per block is $O(u^2 b^2)$ by the incidence theorem.

Pad first blocks to constant multiples of $u^2 b, u b^2$ with the smaller class as points. In a first block every surviving row comes entirely from one small table. Select by Section 2 and apply Lemma 3 with $S=u^{9/10}$. Indeed the smaller degree scale is comparable to $u$ and $2400\cdot9/10>2048$. This gives a mean at most $C u^{12} W$ per selected block. Discard vertices above four times the bound. All surviving pencil cross-ratios now have height at most $C' u^{12}W$, because each original point belongs to just one first block. The total retained count is at least a fixed fraction of $M^2b^2$ or at least $M^2b^2 T^{-o(1)}$, respectively.

Transpose, using the original side bounds of $G$, and select by Section 2 again. Apply Lemma 3 with the same $S$ and discard the upper tail as before. Undo duality by inverse transpose. We now have low heights on vertices of fixed positive volume fraction or at least $T^{-o(1)}$, respectively. Section 6 gives
$$
              \mathcal H(G)\le C_\Delta u^{24} W
                  \quad\text{or}\quad
              \mathcal H(G)\le u^{24+o(1)} W .                     \tag{8}
$$
This is one reduction in scale. All statements used on multiple blocks are uniform, since otherwise selecting a failing block at each exceptional index would contradict the corresponding sequence result.

For Theorem 1 apply (8) three times, selecting by Section 2 in each small table and converting means to individual bounds by a factor four when passing back. With $m_0=m$, $u_j=\lceil(\log(2m_j))^{2400}\rceil$, each successive parent has both degree scales comparable to $u_j$. These satisfy the size hypotheses anew. Constants depend on the starting density only. End with $m_3=O_\Delta((\log\log\log m)^{2400})$. In each terminal selected graph apply the real rigidity input of Section 1 to a positive fraction. Fix an ordered four-point frame and a nonzero coordinate at each remaining vertex. The eight projective velocities are removed by this choice, so there is a regular square system of incidence equations in $O_\Delta(m_3^3)$ variables of bounded degree and coefficient norm. By the elementary deformation bound of [Note 1306](https://github.com/Astrmira/geometric-algorithms-and-complexity/blob/main/notes/1306_an_elementary_height_bound_at_regular_roots_of_sparse_chart_equations.md#proof), the log coefficient heights of defining polynomials are at most $\exp(O_\Delta(m_3^3))$. The same bound holds for absolute log heights after changing the constant. Indeed a root of an integer polynomial of coefficient bound $H$ has modulus at most $1+H$ at infinity and at most the inverse modulus of its leading coefficient at finite places. Propagate from this fraction by Section 6. Taking the worst child at every stage gives
$$
 \mathcal H(G)\le C_\Delta (u_0u_1u_2)^{24}\exp(C_\Delta m_3^3)
                     \le (\log(2m))^{57600+o(1)} ,
$$
since $(\log\log\log m)^{7200}=o(\log\log m)$.

For Theorem 2 only two reductions are needed. The intermediate scales equal $u_0 T^{o(1)}$, with logarithms asymptotic to $2400\log\log(2m)$. Thus $u_1=T^{2400+o(1)}$. In each terminal table use the third input of Section 1 at scale $u_1$ to get $u_1^{4-o(1)}$ flags with heights at most $\exp(T^{o(1)})$. The relative loss here is at most a factor $T^{o(1)}$. The two applications of (8) give $(\log(2m))^{57600+o(1)}$ as an upper bound, a contradiction to failure. Using an absolute conflict constant in the first cut preserves the required control of the second input density.

To finish Theorem 1, let $z(t)$ be the maximum of the two fractions with heights above $t$. Each vertex above $2t$ has at most one neighbor of height at most $t$. Apply the incidence theorem to this high set and its neighbors above $t$. For example, for point tail fraction $x$ above $2t$ we obtain
$$
      c_\Delta x\le C((x z(t))^{2/3}+x/a+z(t)/a).
$$
Absorb $x/a$ and consider the two other terms separately. The same reasoning on both sides yields
$$
                z(2t)\le C_\Delta(z(t)^2+z(t)/a).
$$
Start at a sufficiently large fixed multiple of the mean bound, using the minimum degrees to give $z\le1/(4C_\Delta)$. While $z\ge1/a$, the new value of $2C_\Delta z$ is at most the square of its old value. It falls below the threshold in $\log_2\log(2m)+O_\Delta(1)$ steps. Each further step multiplies the fraction by at most $2C_\Delta/a$. When $a\ge m^\kappa$, another $O_\kappa(1)$ steps leave fewer than one vertex. This gives the maximum bound.

For a normalized coordinate $\theta$ of degree $d$, the primitive minimal polynomial has coefficients of modulus at most $2^d\exp(d h_0(\theta))$. At infinity use elementary symmetric functions. At finite places the maximum coefficient modulus of the primitive polynomial is one and the Gauss norm is multiplicative, as seen by reducing two primitive factors modulo the maximal ideal. Together these estimates give the displayed bound. This proves the bit assertion.

## 10. An application near a planar weak-net obstruction

Let $R=1/\varepsilon$ and let $f_2(R)$ be the worst minimum size of a weak net meeting every convex set containing at least an $\varepsilon$ fraction of a finite planar point set. We state precisely the earlier input to this application. Under the assumption that no fixed $\xi>0$ gives $f_2(R)=O(R^{3/2-\xi})$, [Note 1311](https://github.com/Astrmira/geometric-algorithms-and-complexity/blob/main/notes/1311_the_global_height_window_in_the_planar_weak_net_obstruction.md#growth) and its inputs [951](https://github.com/Astrmira/geometric-algorithms-and-complexity/blob/main/notes/951_a_common_horizontal_scale_for_many_late_determinants.md#main), [953](https://github.com/Astrmira/geometric-algorithms-and-complexity/blob/main/notes/953_a_light_child_at_every_prescribed_rank_in_a_true_row.md#main), [954](https://github.com/Astrmira/geometric-algorithms-and-complexity/blob/main/notes/954_simultaneous_power_spread_in_rows_and_pencils.md#main) and [975](https://github.com/Astrmira/geometric-algorithms-and-complexity/blob/main/notes/975_eliminating_the_extra_real_parameter_in_all_diffuse_limits.md#critical) supply the following data along a sequence. Use $k$ for the row length parameter there to distinguish it from the degree scales here.

* There are $k^{3+o(1)}$ labels at points $(x_v,Y_v)$ with $x_v\in[0,1]$ and $|Y_v|=O(n)$, $n=k^{3+o(1)}$. Each has at least $k^{1-o(1)}$ prescribed uses both in the early table and in a later interval $W$, each having at most $k^{3+o(1)}$ rows.
* Early rows have vertical error at most $\tau$ from given lines. In each early pencil an interval of length $\omega$ contains at most $k^{o(1)}$ slopes. In either interval an abscissa window of that length on a row contains at most $k^{o(1)}$ prescribed entries. We shrink the length by a fixed factor if necessary.
* Rows of $W$ lie in vertical affine bands of half-width $H_i/100$, $0<H_-\le H_i\le H_+$. Among entries with at least $t=k^{1-o(1)}$ prior uses in $W$, every affine band of half-width $H_-/16$ contains at most $k^{o(1)}$ on the current row, by the history bound of 951. For $B=2n/\omega$ and every fixed $C$ we have $B^C\tau=o(H_-)$ and $B^C H_+\le 2^{-k^{1-o(1)}}$.

**Corollary 4.** Take any $N\ge k^{2+\delta}$ of these labels for fixed $\delta>0$ and move their points by at most $H_-B^{-10}$ in maximum norm to distinct real points. With any $J$ distinct real lines, define $I,a,m$ as in Section 1. If $a\ge(\log(2m))^{2500}$, the number of exact incidences is less than $I\lceil\log\log(2m)\rceil^{-\gamma}$, with $\gamma$ from Theorem 2.

First, on any such subset, discard the first $t$ uses per label in $W$, taking half the minimum such degree rounded down. A row retains at least $k^{\delta-o(1)}$ entries by averaging. The two horizontal extremes are separated by at least $\omega$. Take an entry outside the narrow band about their chord, which exists by the history bound. The affine determinant of these three points has magnitude between $\omega H_-/16$ and $H_+/50$.

Next keep the same labels in the early table. Discard rows shorter than $k^{\delta/2}$. This costs at most $k^{3+\delta/2+o(1)}$ uses out of at least $N k^{1-o(1)}$. Some label still meets $k^{1-o(1)}$ rows. Choose two with slope gap at least $\omega$ and on each choose two other points with abscissae separated from one another and the center by at least $\omega$. Moving them vertically onto the two lines through the center with those slopes costs at most $2\tau$. Each of their four triple determinants has magnitude at least $\omega^3$, the product of three gaps. All determinant errors from these replacements and the allowed perturbations are $O(n(\tau+H_- B^{-10}))=o(\min(\omega^3,\omega H_-))$.

Normalize the resulting four actual perturbed points to the three coordinate points and $(1,1,1)$. For first three columns $V$ and fourth column $p$ the matrix is $\operatorname{diag}(V^{-1}p)^{-1}V^{-1}$. Both matrix and inverse have norms bounded by fixed powers of $B$. After applying it to the other triple and dividing each vector by a largest component, its determinant $z$ satisfies
$$
                  0<|z|\le B^{O(1)}H_+\le 2^{-k^{1-o(1)}} .
$$
This number is unchanged under any prior common projectivity, keeping the same normalizing indices. If the at most seven points involved admit a common frame over a degree-$D$ field with heights at most $h$, then $h_0(z)=O(1+h)$ by a bounded number of rational operations. At the chosen embedding $-\log|z|\le D h_0(z)$ by the product formula. Thus $D(1+h)\ge k^{1-o(1)}$.

If the corollary failed, apply Theorem 2 and drop vertices above four times its mean bound. At least $3I/(4T)$ incidences remain. The incidence bound uses at least $cNT^{-3/2}$ points since $1/a=o(1/T)$. As $m\le N\le m^3$, at least $k^{2+\delta/2}$ points remain. Applying the seven-point argument on this subset gives a contradiction since both field degree and height are $k^{o(1)}$.

The corollary concerns exact point-line incidences, even allowing the lines to be chosen anew. It gives no upper bound for incidences counted within vertical error $\tau$. The original density can also be smaller than the threshold of the corollary. The growth order of general planar weak nets remains open.
