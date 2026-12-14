# C1: the sparse line roster itself obstructs bounded-degree fibre lifts

For the local table in [75, §§1–2](../../../notes/75_strips_and_four_dimensional_scales.md), not a generic strip family, consider **only** the integer lines, with just one fixed word per occupied base site. No varying strip widths, multiple prefix lengths or six-site complement table are needed. The following lower bound permits arbitrary coefficients, different parametrizations at every column and even arbitrary choices between a bounded number of curves within one column.

**Theorem.** Take k→∞, M/k→∞ (in 75, M=2^(ak)), A=⌊M/(4k)⌋. Retain an arbitrary D⊆[0,k)×[0,M) of grid sites. For each of the A⌊M/2⌋ line queries j=bi+c, 0≤b<A, 0≤c<⌊M/2⌋, require its exact trace on D. Fix η>0. If at least an η fraction of the queries are required and have ≥ηk retained hits each, there is no realization for large k by open three-dimensional balls with the following point rule:

* On each column i, a site is placed by any of B rational maps of j into three-space of numerator and denominator degrees ≤d, where B,d are fixed. Require only that its own chosen map be defined there. Coefficients, maps and the assignment can vary arbitrarily with i and the instance; there need be no continuity or algebraic dependence on i.

Equivalently at fixed format only o(AM) heavy lines can be kept. In particular the random half-set step of 75 can have the obstruction at the same time as its good-set property: for a fixed line the chance of fewer than k/4 hits is exponentially small under uniform exact-half sampling (hypergeometric tail, or elementary variance O(k) and Chebyshev suffice for o(1)). By expectation and Markov, all but o(1) of the lines have enough hits with probability tending to one. Selecting one fixed prefix word per occupied site does not change line membership for the empty-prefix test. At the other extreme the four-dimensional lift in 75 is affine in j at every fixed i. Thus four is sharp here even for **sign-only** transfer in this fibre model.

This differs from [the six-point obstruction](../c1-strip-sign-rank/README.md): that one forbids unrestricted point placement but uses arbitrary strips. Here the queries are narrower and the representation assumption is essential. This does not disprove C1 for free points, preclude a much sparser choice of lines, address unbounded-degree reparameterizations or improve the simultaneous Ω((N/r) ln ln N) polynomial-window lower bound.

## 1. Extract 211 separated columns and dense query parameters

Normalize x=i/k, y=j/M, slope u=bk/M and intercept v=c/M. A hit in a given column is called interior if there are sites assigned to the same map strictly above and below it, each within M^(−1/2) in y. In one column each assignment loses at most 2(1+√M) sites by charging either an endpoint or a large successive gap. A lost site lies on at most A lines. Hence the total lost hit count is o(kAM); a fixed positive fraction of all queries still have ≥ηk/2 interior hits.

Each such line contains Ω_η(k^211) ordered tuples of 211 interior hits with pairwise x separations ≥η/4000: greedily deleting the short intervals around the previously selected columns removes at most 210(2ηk/4000+1). Pigeonhole over tuples of column indices and the B^211 choices of labels. For each instance there are 211 fixed separated columns and one map per column on which a common family of Ω(AM) lines has all these interior hits.

Pass to a subsequence so the 211 x values have distinct limits. The limit points of the good (u,v) grids along this subsequence fill a set of positive planar measure: thicken each grid point by its disjoint mesh cell of area k/M². These bounded unions have area bounded below; their limsup does also by reverse Fatou, and mesh diameters tend to zero. This remains true on every later subsequence (take the limsup after all extractions).

## 2. Normalize the five-feature space without losing fibres

A ball score is a linear combination of 1, the three point coordinates and the squared norm. Clear each column's denominators by the squared product of its three denominators; this is positive at every tested site in that label and gives five polynomial features of degree ≤6d in y. Hence all score tuples belong to a common space of dimension ≤5 in a direct sum of 211 polynomial coefficient blocks. Strict signs hold for hits, and misses can be made strict by shrinking radii if desired.

A naive coefficient limit can lose all but one column. Here is a balancing argument preventing that. At current rank r, greedily find a basis of r coefficient rows of the feature matrix, temporarily put aside all site columns used by its rows, and repeat until obtaining 15 block-disjoint bases or failing. On success restore all 15 bases and retain the current space. On failure drop only the at most 14r used columns permanently and restart on the lower-rank restriction. This deletes at most 14(5+4+3+2+1)=210 columns; a surviving column has a nonzero cleared constant feature. Thus success is inevitable. Pass to a subsequence with fixed retained indices and rank.

Use an independent basis for the resulting score space with coefficient row blocks U_i. Let p_i be the combined count of rows from block i in the 15 bases divided by 15. Then Σp_i=r and p_i≤r/15≤1/3. Put

    Q(t)=Σ exp(t_i) U_iᵀ U_i,
    f(t)=log det Q(t)−Σ p_i t_i.

Cauchy–Binet bounds log det from below by the log of the term for each of our bases. Averaging these 15 bounds shows f is bounded below (the lower bound can depend on the particular matrix). Minimize f(t)+√(1+||t||²)/12; this is coercive. At a minimizer every partial derivative of f has absolute value at most 1/12. Consequently the matrix with blocks V_i=exp(t_i/2) U_i Q(t)^(−1/2) has orthonormal columns and each block has squared Frobenius norm ≤p_i+1/12≤5/12, by differentiating log det. This changes scores only by positive block factors and an invertible basis change. Take a converging subsequence. Every unit vector in the limiting column space has coefficient energy at most 5/12 per block, hence is nonzero on at least three blocks.

## 3. Three fibres give six independent jets

Fix any limit line (u,v) from §1, and along its subsequence normalize that line's rescaled score tuple to unit coefficient norm and take a further limit. On each retained fibre i, the two neighboring misses sandwich the hit at distances tending to zero. There are therefore two distinct polynomial zeros tending to y_i=u x_i+v; by Rolle and coefficient convergence the limiting polynomial and its derivative vanish there. This is also true for a zero block. The limiting score tuple is nonzero.

Write V for the limiting matrix. The linear conditions on λ that each (Vλ)_i and its first derivative vanish at y_i have entries polynomial in u,v. All r-rowed maximal minors vanish on a set of positive planar measure and hence identically (a nonzero polynomial has a null zero set by slicing). Thus over the rational function field there is a nonzero kernel vector λ(u,v); clear denominators. The tuple F=Vλ has polynomial coefficients and at least three nonzero blocks by the energy property at a generic parameter pair. Each nonzero block factors as

    F_i(y;u,v) = (y−x_i u−v)^(m_i) G_i(y;u,v),     m_i≥2,

with G_i(x_i u+v;u,v) not identically zero, by division by this monic linear factor. Fix three such blocks and a common parameter pair where all three residual factors are nonzero at their respective roots.

The six parameter derivatives of F of orders 0,1,2 at that pair all belong to the same limiting score space. They are linearly independent. Indeed for the highest order ℓ present in a dependence, take in each of the three blocks the coefficient of (y−y_i)^(m_i−ℓ) at the fixed pair. Lower orders vanish, and the derivative with j differentiations in u and ℓ−j in v gives

    (−1)^ℓ (m_i)!/(m_i−ℓ)! · G_i(y_i;u,v) · x_i^j.

After row normalization this is the Vandermonde matrix for three distinct x_i and powers 0 through ℓ≤2. Thus all top coefficients vanish, a contradiction. Six independent vectors cannot lie in dimension ≤5.

## 4. Finite exact three-rail control

For affine maps one can see the obstruction without a limit on a **39-site, nine-line** instance. Use rail labels i=−1,0,1; planar x=i+1, j=100(5+2x+y). For each (t,s)∈{−1,0,1}² keep on each rail the sites y=r_i=t+is and r_i±0.01 (merge duplicate sites). Query the line j=100(s+2)x+100(5+t−s). The target point is inside and the adjacent two are outside.

On each rail any affine realization has nonzero speed. Dividing the ball power by squared speed gives y²−2a_i y+b_i. The two roots must be within e=0.01 of r_i, so |a_i−r_i|≤e and |b_i−r_i²|≤2|r_i|e+e². The coefficient rows across the nine queries span dimension at most five by the same ball feature identity. But

    1, a_0, (a_1−a_{−1})/2, b_0, (b_1−b_{−1})/4, (b_1+b_{−1})/2−b_0

approximate the rows 1,t,s,t²,ts,s² with respective uniform errors ≤0,e,e,2e+e²,(4e+e²)/2,6e+2e². The finite-difference duals in check.py recover the six exact coefficients with absolute row sums ≤2. Applying them to the approximations gives identity plus maximum absolute row sum error ≤2407/10000<1 (sample rows, basis functions as columns), hence invertible. This contradicts dimension five.

The checker verifies these rational inequalities, all 351 physical four-dimensional ball signs with margin >1/5 in squared power, and 216 mixed-multiplicity Vandermonde controls. The asymptotic negative theorem is proved above, not inferred from those controls.

    python3 check.py | diff - CHECK.txt
    sha256sum -c SHA256SUMS
