# A5: Same physical site in both candidate and target roles — sharp even-order spread threshold for feasibility

## Model and difference from prior A5
Main paper/geometric-transversals/chapters/19-incidence.tex expressly uses a designated candidate list and disjoint target list; the A5 near-equal dimension, sharp combined spread and interval-piercing packages concern that disjoint model. Here, at a SINGLE common source 0, each of N distinct non-source physical sites p_i must serve as both candidate and target, with its prescribed radius r_i>0. Every off-diagonal ordered sign is prescribed strictly: candidate i must either improve or worsen distance to target j relative to source 0. Self comparisons are automatically positive and not counted. No other source rows or intersite lengths are specified. In this model some pairwise-locally-compatible tables cannot be realized at all, in ANY ambient dimension.

Let R=max r/min r, K=sqrt(floor(N²/4)). For an unordered pair:
- If r_i=r_j, its two ordered signs must agree.
- If radii differ and precisely one sign is positive, it must be the smaller-radius candidate.
- If both improve, the pairwise radius ratio must be strictly less than 2.

These conditions are necessary. They suffice for N=2 (for arbitrary R under the local hypotheses), but not in general.

## Theorem
For N>=2, if R<1+1/K then EVERY locally compatible table is strictly realizable in dimension at most N, using the same vector in both roles. For even N=2m>=4 the threshold is sharp: at R=1+1/m a locally compatible table can already be impossible in all dimensions. For odd N=2m+1, an obstruction occurs at R=sqrt((1+1/m)(1+1/(m+1))); we do NOT claim that this is the exact odd threshold. Distinct prescribed radii do not remove the impossibility for spreads arbitrarily slightly above the hard thresholds.

Consequently no fixed spread bound strictly greater than 1 guarantees shared-site feasibility for all sufficiently large N. This is distinct from the previous disjoint-table dimension threshold at combined spread 2 (that model is always feasible if its positives are radius-feasible).

## 1. Gram formulation and local compatibility
Write p_i=r_i u_i with unit u_i. Let g_ij=u_i dot u_j. Candidate i improves toward j iff g_ij>r_i/(2r_j); strictly worsens iff g_ij<r_i/(2r_j). For r_i<=r_j put L=r_i/(2r_j), H=r_j/(2r_i). The common symmetric Gram entry must satisfy:
  neither improves: g<L;
  smaller candidate only: L<g<H;
  both improve: g>H.
If radii coincide the middle case is impossible, and both-positive requires H<1. These observations give precisely the stated pairwise-local restrictions. For N=2, any permitted open interval intersects (-1,1), yielding a pair of distinct unit directions in R²; same prescribed radius still gives distinct sites since dot<1.

## 2. Universal sufficiency via a cut norm bound
For every pair choose g_ij=L-epsilon, 1/2, or H+epsilon respectively, symmetric in i,j and diagonal 1, with a common sufficiently small positive epsilon. The middle threshold lies strictly between L,H whenever radii differ. Let
  E=G-(I+J)/2.
Every off-diagonal magnitude |E_ij| is <=|r_i-r_j|/(2 r_min)+epsilon. This uses both
  H-1/2=(r_maxpair-r_minpair)/(2r_minpair),
  1/2-L=(r_maxpair-r_minpair)/(2r_maxpair).
The diagonal of E is zero.

Sort radii r_(1)<=...<=r_(N); the matrix D_ij=|r_i-r_j| is the sum of the crossing adjacency matrices of the successive sorted cuts, weighted by the corresponding nonnegative gaps r_(k+1)-r_(k). A cut of size k,N-k is the adjacency of complete bipartite K_(k,N-k) and has operator norm sqrt(k(N-k)): its only nonzero eigenvalues are ±sqrt(k(N-k)). By entrywise majorization and symmetric quadratic forms, for every real x,
  |x^T E x| <= |x|^T [D/(2r_min)+epsilon(J-I)] |x|.
The norm of this majorant is bounded by the sum of cut norms and epsilon(N-1). Hence
  ||E|| <= (1/(2r_min)) sum_(k=1)^(N-1) (r_(k+1)-r_(k)) sqrt(k(N-k)) +(N-1)epsilon
        <= (R-1)K/2+(N-1)epsilon.
Since (I+J)/2 has minimum eigenvalue 1/2, the asserted strict spread condition allows epsilon sufficiently small for G positive definite with diagonal one. In particular all |g_ij|<1 (the 2x2 minors are positive), so our chosen pairs are legitimate unit directions and distinct sites (even if source lengths coincide). A Gram factor in R^N supplies the physical points p_i.

The first displayed norm bound gives the stronger instance-specific sufficient condition
  sum_(k=1)^(N-1)(r_(k+1)-r_(k)) sqrt(k(N-k)) < r_min,
which can hold even if the worst balanced-cut spread inequality fails. We do not claim this sufficient condition is necessary.

If the radii are rational, all the strict comparisons and distinctness persist under sufficiently close independent approximations of the unit directions by rational unit directions, using stereographic rational sphere retraction (N>=2). Multiplication by the rational radii gives rational physical points in the same dimension. No uniform coordinate bit bound for arbitrary near-threshold input is asserted.

## 3. Sharp even-N obstruction by group means
For N=2m, m>=2, prescribe m radii equal 1 and m equal R. Require neither improvement within either group, and both improvements across groups. This is locally compatible for 1<R<2. Let a,b be the mean unit directions of the two groups in ANY putative Euclidean realization.
Within each group all off-diagonal dots <1/2, so
  ||a||², ||b||² < (m+1)/(2m).
Across groups every dot >R/2, so a dot b>R/2. By Cauchy-Schwarz, the cross lower is impossible if R>=1+1/m. In particular the threshold equality already obstructs all dimensions. As m grows these examples have R->1 from above.

For unequal group sizes m,n the same proof uses bounds (m+1)/(2m),(n+1)/(2n), yielding the hard condition R>=sqrt((1+1/m)(1+1/n)). For an odd order choose n=m+1. If one group is a singleton, its norm bound is non-strict (exactly 1), but the other group's strict bound suffices; both groups singleton is N=2 and the ratio 2 is already locally impossible for both-positive. The even threshold is exact under the pairwise hypotheses only for m>=2; the odd gap remains.

To remove equal radii in the hard example at any strictly larger R (still <2), perturb low and high prescribed radii independently to be distinct, keeping min(high)/max(low) above the same obstruction threshold and every cross ratio below 2. Within groups the two-negative dot bound is now min(pair)/(2max(pair))<=1/2. Across groups the both-positive lower bound is at least min(high)/(2max(low)). The same group mean contradiction persists. This is robust infeasibility, not a degeneracy due to radius ties.

## 4. Independent exact controls
The originating Dreamer proof is independently reviewed against main's explicit disjoint-table definition and dot's cumulative A5 index. The companion -replay.js/-data.json runs a fresh deterministic independent control:
- 14 rational radius banks, exhaustive local tables for 7 banks through N=4, plus 120 pseudorandom compatible tables per 7 larger banks (N<=20). In total 2,007 Gram matrices, 121,684 strict ordered signs, 13,493 positive fraction-free Bareiss pivots using a common integer denominator. The positive margin epsilon is chosen as (1-v)/(8N) for v=(R-1)^2 floor(N²/4)<1; this is rational and satisfies the norm slack bound because 1-sqrt(v)>=(1-v)/2.
- For up to four tables in each bank we independently construct proposed unit directions by Cholesky, rationalize with exact sphere retraction, and check 3,802 literal ordered improvement/worsening comparisons both in Gram and in scaled physical coordinates; 378 exact unit norms and squared prescribed radii, 1,901 distinct-label pairs. Numerical Cholesky only proposes vectors; exact rational checks certify signs and lengths.
- 16 even/odd or distinct-radii hard examples, with 15,216 exact pairwise compatibility checks and squared group-mean obstruction inequalities. Even equality and strict-above perturbed distinct radii are covered. The odd finite hard controls use rational R just above the analytic radical when necessary.

The analytic theorem is universal and the replay is only independent verification. The sharp odd-order threshold, quantitative minimum dimension within the feasible region, and extending to all source rows are separate open questions. No condition on prescribed intersite distances or designated-table dimensional overhead is asserted.
