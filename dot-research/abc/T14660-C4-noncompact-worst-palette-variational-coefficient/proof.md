# Effective finite-block variational law for the sharp quadratic noncompact-conic palette coefficient

This is a companion to the exact open-interval palette theorem for parabola/one positive hyperbola branch (manifest SHA-256 1cb9c21fe2bfd7629480825d257f63fc6a14b4ab62691f332c5e4705698dd82c). It resolves existence and effective approximation of the worst quadratic leading coefficient; it does not assert a closed-form numerical value.

## 1. The sharp asymptotic coefficient is a well-defined computable real

For n strictly ordered real parameters T=(t_1<...<t_n), write B(T) for the minimum metric palette size in the parabolic model (equivalently hyperbola in log-parameters). By the previous physical quartic theorem it is exactly the maximum number of pairwise disjoint open windows J_{ij}=(s_{i-1}+s_{j-1},s_i+s_j) of nonadjacent non-extreme pairs, with the natural infinite endpoint conventions, and s_i=t_i+t_{i+1}. Let B_n=max_{|T|=n} B(T). This is a maximum of a bounded integer-valued function and is therefore well defined.

**Theorem.** The limit

    C = lim_{n→infinity} B_n/n²

exists. It is characterized and can be approximated to arbitrary prescribed absolute precision by finite rational gap-pattern linear feasibility problems, as follows.

Fix k>=3. A k-site block pattern U is a sequence 0=u_1<...<u_k, or its k-1 positive gaps. Its interior guard intervals are

    A_i(U)=(u_{i-1}+u_i, u_i+u_{i+1}),  i=2,...,k-1.

For two patterns U,V let b(U,V) be the maximum number of pairwise disjoint intervals in the (k-2)² multiset

    A_i(U)+A_j(V),  2<=i,j<=k-1.

These are the exact cross-block metric parameter windows between interior sites, with neighboring guards lying in their respective blocks. The kernel b is symmetric, finite integer-valued, and 0<=b<=(k-2)².

For any finite probability mixture mu of k-site patterns, define

    C(mu) = E_{U,V independently distributed as mu} b(U,V) / (2 k²),
    C_k = sup over finite mixtures mu of C(mu).

Then

    (1-2/k)^2 C <= C_k <= C                       (1)

(and also the simpler additive C<=C_k+2/k).

for every k>=3, so C=lim_{k→infinity} C_k.

For integer r>=1 define the equal-weight r-pattern optimization

    C_{k,r} = max over U_1,...,U_r
              [sum_{a,b=1}^r b(U_a,U_b)] / (2 k² r²),

allowing repeated patterns. It is finite and exactly computable through rational linear constraints. Moreover

    C_{k,r} <= C <= C_{k,r} + 2/k + 1/(2r),
    C_{k,r} <= C <= C_{k,r}/[(1-1/r)(1-2/k)^2]     (2)

where the sharper multiplicative bound uses r>=2.

Consequently these finite motif optimizations and explicit error bounds approximate the actual global extremal coefficient uniformly. No assertion of practical polynomial runtime is made; the finite enumeration is large. The result is a computability and finite-block variational theorem, not a hardness claim.

## 2. Block decomposition upper bound

Take any n-site ordered parameter stock and a maximum disjoint interval packing. Divide its ordered sites into q=floor(n/k) full consecutive blocks of k sites, and leave fewer than k residual sites. Discard packed requests incident to the first or last point of any block or to a residual site. There are at most 2q+k such excluded sites, so we lose at most n(2q+k) requests. Also discard requests whose two endpoints lie in the same full block; there are at most q*binom(k,2) such pairs.

All remaining packed requests are between interior sites of two distinct blocks; their immediate previous/next neighbors are inside those blocks. Let U_a be the pattern obtained by translating block a so its first parameter is zero, and let z_a be its actual translation. A cross-block window between blocks a,b is precisely the local window A_i(U_a)+A_j(U_b), translated by 2(z_a+z_b). Thus the number of disjoint packed requests belonging to this distinct block pair is at most b(U_a,U_b). This bound remains valid even though some windows from different block pairs may overlap: we only use the upper bound within each pair.

The empirical distribution on the q patterns is a finite mixture. Using symmetry and nonnegativity of b,

    sum_{a<b} b(U_a,U_b)
       <= (1/2) sum_{a,b} b(U_a,U_b)
       <= q² k² C_k.

Therefore for every stock,

    B(T) <= q² k² C_k + n(2q+k) + q*binom(k,2).

After maximizing and dividing by n² with fixed k,

    limsup_{n→infinity} B_n/n² <= C_k + 2/k.       (3)

No regularity, bounded aspect, or probability hypothesis on the input gaps is used.

### Guard-padded cores give the sharper multiplicative upper

A stronger version of the same decomposition avoids losing all boundary endpoints. Partition the indices other than the first and last into consecutive full cores of k-2 sites, with fewer than k-2 residual sites. For each core append its immediate predecessor and successor in the original sorted stock, making one k-site pattern. Neighboring padded patterns overlap at their guards, which is harmless for an upper bound; their interior cores remain disjoint. Discard requests incident to the first/last or residual sites, and requests within a single core, losing only O(nk) pairs in total.

Every remaining packed request connects different cores and uses precisely the guards present in its two padded patterns. Adjacent or extreme pairs, whose physical window is the whole line, cannot belong to a maximum disjoint packing of size >=2 (for n>=4 the skip-one lower provides this). Thus the local sum window formula holds for every retained request. If q is the number of full cores, their empirical pattern distribution gives the same bound q² k² C_k on the sum over distinct core pairs. Now q~n/(k-2), so

    limsup B_n/n² <= [k/(k-2)]² C_k.              (3')

This stronger upper holds for every k>=3 and uses actual immediate-neighbor padding, not an independence assumption among neighboring patterns.


## 3. Exact separated-block realization of any finite mixture

Conversely fix a finite mixture mu of patterns of size k. For a large q use q blocks whose type frequencies converge to mu. Every local pattern is bounded and begins at zero; let W be the largest local parameter among all of them.

Choose actual block translations z_l=L*2^l for l=1,...,q, with rational or real L>4W. The blocks are strictly separated in the parameter order. For any two different blocks their translation sum z_a+z_b is unique: distinct unordered pairs of powers of two have distinct binary sums, with gap at least L. Every interior cross-block window lies in a translate of [0,4W] by 2(z_a+z_b). Thus windows corresponding to different unordered block pairs lie in strictly disjoint regions of the metric-parameter line.

In each block pair, retain an optimal packing of b(U_a,U_b) local windows; this realizes that many literal disjoint pair requests of the full stock because all their guards remain within their own blocks. The global union of these independently packed windows is disjoint by the translation separation. Its count is

    sum_{a<b} b(U_a,U_b)
      = (1/2)(sum_{a,b} b(U_a,U_b)-sum_a b(U_a,U_a)).

The diagonal correction is O(q k²). Divide by (qk)² and let the frequencies converge: the limiting lower is exactly C(mu). For arbitrary n, pad fewer than k additional parameters above all blocks. Interior guard windows already counted are unchanged. Therefore

    liminf_{n→infinity} B_n/n² >= C(mu),

and taking the finite-mixture supremum proves

    liminf B_n/n² >= C_k.                         (4)

The construction is on actual conic stocks via the previous exact window theorem, not an abstract independent-interval model; for the hyperbola use these real parameters as logs of positive branch parameters.

Equations (3)–(4) hold for every k. Since limsup-liminf <=2/k and k is arbitrary, the limit C exists. Together with the padded-core upper (3') they prove the sharper multiplicative (1) and C_k→C.

## 4. Equal-weight finite approximation and exact computation

For any finite mixture mu, sample r patterns independently. Use their empirical equal-weight mixture. The expectation of its double-average kernel value is

    (1-1/r) E_{mu×mu} b + (1/r) E_mu b(U,U).

The second term is nonnegative, so some equal-weight sample achieves at least (1-1/r) times the original average. Taking suprema gives

    (1-1/r) C_k <= C_{k,r} <= C_k.

Since C_k<=1/2 by b<=(k-2)², we have C_k-C_{k,r}<=1/(2r). Combine with (1) for both the additive and sharper multiplicative guarantees in (2). This avoids any assumption that a maximizing probability law exists; finite mixtures suffice, and repeated patterns are allowed.

For fixed k,r the maximum defining C_{k,r} is an exact finite rational optimization:

1. Introduce the r(k-1) positive gap variables of the r patterns. Every endpoint of every local interval A_i(U_a)+A_j(U_b) is a homogeneous integer linear form in these gaps.
2. For each unordered pattern pair (including a=b), enumerate a list of distinct interior requests in the order of their proposed disjoint windows. A list is feasible precisely when every preceding upper endpoint is <= the next lower endpoint. Open windows may touch at endpoints; the weak comparison is exact.
3. For a simultaneous choice of such lists for all pattern pairs, test the resulting finite rational linear system. Require every gap >=1, rather than >0, without loss: if any positive assignment satisfies all homogeneous interval comparisons, multiplying all r patterns' gaps by one sufficiently large common scalar satisfies these lower bounds. Rational LP feasibility is exact, and a feasible rational linear system has a rational solution.
4. Maximize the integer weighted sum of list lengths (weight two for distinct pattern types and one for a repeated type). Enumeration is finite because each list has length at most (k-2)². The optimum is exactly the maximum sum of b values: any particular patterns admit a choice of their maximizing packs, and any simultaneously feasible lists give those many disjoint intervals in their realizing patterns.

Thus C_{k,r} is a rational number realized by rational motifs. Choosing k and r with 2/k+1/(2r) below any prescribed tolerance gives certified lower and upper rational approximations of the genuine global coefficient C. This is a fully effective asymptotic characterization. It does not claim that small blocks optimize the exact coefficient, nor that the upper bound 1/6 from the prior triangular-lattice count is sharp.

For example small equal-size motifs give exact C_3=1/18 and C_4=1/16: their one or two interior guard intervals have cross packing at most one or two, respectively, the latter two attained by the diagonal two-pair list. Also C_5=3/50 exactly. To see the last upper, a 3-by-3 interior request index grid has no independent set of four except its four corners, under the unavoidable overlaps of horizontal, vertical and anti-diagonal adjacent windows. This small combinatorial fact is independently enumerated in the checker. Let the three consecutive guard widths in the two patterns be a_0,a_1,a_2 and b_0,b_1,b_2. Each is the sum of two consecutive gaps, so a_1<a_0+a_2 and b_1<b_0+b_2. For all four corner windows to be disjoint, comparison with the first and last corner gives b_1>=a_0,a_2 and a_1>=b_0,b_2. Disjointness of the two mixed corners would then require either a_1>=b_0+b_1+b_2 or b_1>=a_0+a_1+a_2. The first contradicts a_1<a_0+a_2<=2b_1<b_0+b_1+b_2, and the second is symmetric. Thus at most three can be packed, and the consecutive main-diagonal windows attain three.

These examples are only illustrations: the optimum mixture can improve on the best small identical block, as the following exact motif does.

## 5. Improved explicit rational lower coefficient 11/162

Use k=9, with two literal types A and B having the following positive successive parameter gaps:

    A = (3, 1/100, 2, 2000, 3/500, 30, 3/1000, 3/10),
    B = (3/10, 2/25, 100, 7/100, 20, 600, 7/100, 1/25).

The exact local interval packing counts are

    b(A,A)=9,  b(B,B)=9,  b(A,B)=b(B,A)=13.

These are independently computed by the literal greedy open-interval packing/hitting rule; the checker retains the actual chosen requests and checks each upper<=next lower comparison. The equal mixture therefore gives

    C >= (9+9+2*13)/(8*9²) = 11/162
       = 0.067901234567901...

This improves both the preceding 1/18 tight-triple construction and the simple 1/16 equal four-site-block construction. For a finite explicit bank use m blocks of each type separated as in Section 3. The number of sites is 18m, and the disjoint window packing count is exactly

    9*binom(m,2)+9*binom(m,2)+13*m²
      = 22m²-9m.

The rational parabola stock and the corresponding hyperbola log-parameter stock are both legitimate applications of the previous exact physical interval theorem. The checker additionally renders each packed window midpoint as an actual parabolic SPD metric parameter and verifies the requested pair's strict support feasibility against every full-stock outsider, at four finite sizes through 90 sites. This checks the geometric content of the lower construction, not just its abstract intervals.

Thus the rigorous coefficient interval is now 11/162<=C<=1/6, with the computable finite-block approximation law (2) potentially tightening it to any desired accuracy. The value is not asserted to equal either displayed bound.

## 6. Replay and scope

The standard-library checker reproduces the mixed-gap exact local packing counts, the separated-block global packs and chosen physical strict pairs, and the 3-by-3 small-lattice lemma. Run `python3 check.py`. The proof relies on the earlier exact quartic interval characterization, and concerns the best possible disjoint-window pack in the worst stock. It does not claim a corresponding numerical coefficient for circle stocks without separately proving their appropriate cyclic window model and separation details. No literature-priority claim is made.
