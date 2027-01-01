# Affine compactness and algebraic stability of near-common-metric complete pair coverage

## 1. Statement

Let n>=7 and let P be a planar stock of n distinct sites in affine general position. A strict common-metric layer is an SPD matrix Q serving some pairs as genuine strict empty ordinary ellipses through those two sites, with independent affine terms for different requests. A palette is complete when its union covers every pair.

For a metric bank, define a relative near-common parameter eta>=0 as follows. Choose one SPD base Q_1, and allow every metric to be multiplied by its own positive scalar, which does not change its strict pair traces. Assume that after scaling

    Q_1 <= Q_j <= (1+eta) Q_1                          (1)

in the positive semidefinite (Loewner) order. This is equivalent to bounding each metric's generalized eigenvalue ratio relative to Q_1 by 1+eta. Using a pairwise metric diameter would only change the same near-common limiting condition. Congruence by any invertible linear coordinate map preserves (1).

Normalize the shape of P by selecting a triangle of maximum absolute orientation determinant and mapping it affinely to (0,0),(1,0),(0,1). After possible relabeling, every normalized point lies in [-1,1]^2: its two coordinates are ratios of signed areas involving that maximum triangle. Let

    delta(P) = min_{distinct triples} |det(p_j-p_i,p_k-p_i)|

in these normalized coordinates. It is positive in GP; the maximum determinant is one.

**Theorem (affine order-type stability).** For fixed n>=7 and any delta_0>0, there exists eta_0(n,delta_0)>0 such that no stock with delta(P)>=delta_0 and containing no convex-position subset of n-1 sites can admit a complete palette obeying (1) with eta<eta_0. The number of metrics may be arbitrarily large. In particular any complete palette with fewer than ceil((n-1)/2) metrics has a positive relative contrast gap on this affine-compact stock class.

More quantitatively there exist c_n>0 and an integer N_n>=0 such that for all sufficiently small delta(P)>0, every such stock without an (n-1)-point convex subset and every complete metric bank obeying (1) satisfy

    eta >= c_n * delta(P)^(N_n).                       (2)

The exponent is finite but not explicitly optimized here. If N_n=0 this would be a uniform positive bound; the present theorem does not assert N_n=0. Equivalently any hypothetical sequence of near-common palettes of size <ceil((n-1)/2) must approach a genuine affine order-type degeneracy at least at a power-law rate. This conclusion includes arbitrarily ill-conditioned affine normalizations and arbitrarily singular limiting trace-normalized base metrics. It is not restricted to Euclidean shapes that stay nondegenerate before affine normalization.

## 2. Passing to a common positive semidefinite limiting lift

Suppose contrary to the first assertion that there is a sequence P_l, each with the determinant bound and no (n-1)-point convex subset, whose complete relative metric banks have eta_l→0.

Make the maximum-triangle affine normalization on each stock, transforming the metrics by the corresponding inverse congruence. Positive scaling of all matrices and the separate scales already allowed preserve the strict support signs. Normalize the transformed base Q_{1,l} to trace one. All other scaled transformed metrics then still satisfy (1). Their differences from Q_{1,l} are positive semidefinite and bounded above by eta_l Q_{1,l}, so their operator-norm differences converge uniformly to zero.

Pass to subsequences. The normalized stock lies in a fixed square, with the fixed standard triangle; its limit P_* consists of distinct sites with every orientation determinant at least delta_0 in absolute value. In particular P_* is affine GP. It still has no convex subset of n-1 vertices: the property of such a fixed subset being in convex position is open at a GP stock. Any convex subset in the limit would persist in all sufficiently near stocks.

The trace-one base matrices converge along a subsequence to Q_*, positive semidefinite of trace one, hence of rank either one or two. There is no reason to assume it is positive definite; the argument deliberately allows rank-one limits even after an ill-conditioned affine normalization.

For every pair select its actual serving metric from each bank; each selected transformed metric converges to Q_*. In a continuously chosen Euclidean pair coordinate system put the two endpoints at ±e_1 after a similarity. Their affine constraints leave only one affine coefficient c transverse to the pair. Each other center has transverse coordinate bounded away from zero (GP limit). Its strict outsider constraint is a continuous lower or upper bound on c in terms of the metric and site positions. If both signs exist, their strict feasible lower<upper inequalities pass to weak lower<=upper at the limit. If one side is empty, a one-sided affine correction always exists. Thus every pair of P_* has a *weak* quadratic support with common quadratic part Q_*: endpoint zeros, all outsiders nonnegative. This reasoning uses no positivity of the limiting Hessian beyond the convergence, and does not assume that actual support centers stay bounded in the one-sided case.

## 3. Every site is a lower vertex even for the singular limit

Lift each site x in P_* to (x,x^T Q_* x). A weak pair is cofacial in the projected lower hull subdivision, because its weak support is one finite affine supporting plane of the lifted finite stock. Conversely cofacial sites have a common weak support.

If Q_* has rank two, every lifted site is a distinct strictly exposed lower vertex by its individual quadratic tangent inequality.

If Q_* has rank one, rotate coordinates and scale the positive nonzero eigenvalue so the height is t². The GP stock may have repeated first coordinates t, but every such fiber contains at most two points (three would be collinear). The tangent support (t-t_i)² exposes exactly this fiber. A one-point fiber gives one lower vertex; in a two-point fiber both are endpoints of the exposed segment and hence lower vertices. Thus in either rank every stock site is a lower subdivision vertex. The projected lower hull is a convex straight-line subdivision of the full planar stock, with all cell vertex sets cofacial and every stock vertex included. If the entire lifted set is coplanar, the same statement holds with one lower cell. Because the planar stock is GP, two distinct bounded cells share at most two vertices.

By the known cofacial clique structure of Chen–Grigni–Papadimitriou (Map Graphs, 2002, Thm3.1), specialized to convex GP subdivisions, or by the earlier self-contained Euler-budget proof, any such complete cofacial graph of size n>=7 has at least n-1 vertices on a single convex cell. The argument is independent of whether the supporting level curves are circles, parabolas, or doubled projection fibers. These n-1 sites are in strict convex position. This contradicts the limit-order-type property from Section 2.

Therefore the first uniform positive gap assertion is proved, even for banks of unbounded cardinality. Alternatively, any size m palette with m<ceil((n-1)/2) could not cover an (n-1)-point convex subset in the first place: a single same-metric strict layer contains at most s-3 diagonals on s convex sites, and all s(s-3)/2 diagonals require ceil(s/2) layers. Thus the low-palette corollary follows purely geometrically.

## 4. A finite algebraic power law (no unproved analytic assumptions)

For completeness the existence of a finite integer exponent in (2) can be obtained directly from elementary real algebraic geometry, without requiring a precise Puiseux expansion.

Fix n. Consider normalized stocks whose first three sites are (0,0),(1,0),(0,1), whose coordinates lie in [-1,1], whose every absolute orientation determinant is at least delta, and which have no convex subset of n-1 sites. The latter is a polynomial-sign condition in GP: for each such subset there exists a site strictly inside the triangle of three other sites in the subset (if a site is internal, planar Caratheodory gives such a triangle, whose boundary cannot contain the site by GP).

For each pair allow its own SPD serving matrix (there are only binom(n,2) pairs) and its own affine correction. Introduce a trace-one SPD base Q_1 and require every such metric to obey (1) for eta in [0,1]. A 2x2 positive semidefinite inequality is expressed by nonnegative principal minors, an SPD inequality by strictly positive leading minors. The support endpoint equations and strict outsider tests are polynomial in these variables. Consequently the set S of feasible pairs (delta,eta) is semialgebraic, by the standard Tarski–Seidenberg projection theorem.

For each delta>0 define h(delta)=inf{eta in [0,1] : (delta,eta)∈S}, assigning h=1 if there is no such eta. The graph of h is semialgebraic: the infimum definition is a first-order formula over real polynomial inequalities (lower-bound condition and arbitrary positive approximation condition), together with the empty-set case. It follows from Sections 2–3 that h(delta)>0 whenever delta>0. Also h<=1.

Here is a short algebraic reason any such positive bounded semialgebraic function on a one-dimensional interval has a polynomial lower bound at zero. Take a quantifier-free finite real-polynomial sign description of its graph. Every graph point must lie on the zero set of at least one nonzero defining polynomial, because if all such polynomials were nonzero their signs would be locally constant and a neighborhood of that point would lie in the graph, contradicting that it is the graph of a single-valued function. Thus the product of the finitely many nonzero defining polynomials is a nonzero polynomial P(delta,y) vanishing at all graph points. Factor its maximal common y-power:

    P(delta,y)=y^k [P_0(delta)+y R(delta,y)],

with P_0 a nonzero polynomial in delta. Since y=h(delta)>0, we have P_0(delta)+h(delta)R(delta,h(delta))=0. On 0<=delta,y<=1, |R| is bounded by a finite constant C. The lowest nonzero power of delta in P_0 gives |P_0(delta)|>=c delta^N for all sufficiently small positive delta, for some c>0 and integer N>=0. The relation then implies h(delta)>= (c/C) delta^N (the case R identically zero would contradict nonempty graph at all sufficiently small delta). This proves (2), allowing the case eta>1 trivially after reducing the constant.

No effective value of N is claimed. A real quantifier-elimination implementation could in principle yield an enormous explicit exponent, but this existence proof does not require such a computation. The constants depend on n only, because every pair was allowed its own possible metric; this is stronger than allowing a fixed m.

## 5. Exact finite physical controls

For a specific normalized rational GP stock lacking an (n-1)-point convex subset, the preceding gap also admits direct elementary linear certificates. Work in trace-one disk coordinates (X,Y): Q=(1/2)[[1+X,Y],[Y,1-X]]. For each pair, every choice of two opposite-side outsider guards gives a necessary affine inequality

    c+aX+bY > 0

for any strict serving metric (as in the prior exact anchored polygon lemma). If the entire metric bank lies within coordinatewise disk distance rho of a base metric (X_1,Y_1), each such inequality implies the weak expanded row

    c+aX_1+bY_1+rho(|a|+|b|) >= 0.

If all these expanded rows fail to intersect the closed PSD parameter disk, no complete near-common palette exists for this stock, regardless of its bank size. The checker constructs the all-pair full-stock guard rows exactly, clips the bounding square [-1,1]^2 by the expanded weak affine halfplanes, and if needed tests the exact minimum squared norm on the resulting convex polygon. Empty polygon or minimum squared norm >1 certifies exclusion of every PSD base. All current controls in fact give empty polygons at their tested positive radii.

The relation to (1) is conservative but explicit. If Q_1 has trace one and Q_1<=Q_j<=(1+eta)Q_1, then E=Q_j-Q_1 is PSD with tr E<=eta. Renormalizing Q_j by its trace, the difference has operator norm at most 2 eta (use E-(tr E)Q_1). Hence each of its X,Y coordinates differs by at most 4 eta. A certified disk radius rho therefore excludes even (1) for eta<=rho/4.

The exact controls include rational GP stocks with several interior sites and a sequence of eight-site stocks with two sites approaching distinct convex hull edges at scales through 10^-6, none with an (n-1)-point convex subset. Each is affinely maximum-triangle normalized and independently checked. These examples give explicit positive radii; they do not claim a uniform numerical radius across all normalized stocks or that the algebraic exponent in Section 4 is sharp.

The previous complete weak classification's abstract cofacial concentration is known map-graph structure; this note uses it as an attributed input. The PSD affine compactification, order-type stability and algebraic power gap are the conclusions here. Run `python3 check.py`.
