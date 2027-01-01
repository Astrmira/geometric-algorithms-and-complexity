# Exact common-metric palettes on parabolas and one hyperbola branch

## 1. Main theorem

Let n>=4 distinct planar sites lie on a nondegenerate parabola, or on one branch of a nondegenerate hyperbola. A metric layer is one common symmetric positive definite quadratic part Q, allowed a different affine correction for each ordinary strict empty-ellipse pair. The palette size is the least number of such metrics whose strict pair traces cover all binom(n,2) pairs.

**Theorem.** For either noncompact conic type, every n-site stock needs at least n-2 shared SPD metrics. This bound is sharp over stocks: equally spaced affine parabola parameters, or geometrically spaced positive hyperbola parameters, attain n-2. For arbitrary stocks the exact optimum is the transversal/packing number of explicit open intervals on one real parameter line. In particular worst-case palette size can be quadratic in n; a linear claim for every stock would be false. This contrasts with the best-case compact ellipse/circle palette size ceil(n/2), where periodic projection paths attain the usual convex-polygon diagonal lower bound.

The conic types are invariant under invertible affine coordinate changes, which also transport SPD quadratic parts by congruence and preserve all endpoint and outsider signs. It suffices to use the standard parabola and positive hyperbola branch below. The theorem does not assume a bounded aspect ratio; the lower applies to every ordinary SPD metric.

## 2. Parabola: exact quartic reduction

Write the sites as p_i=(t_i,t_i²), t_1<...<t_n. Let Q=[[q11,q12],[q12,q22]] be SPD, so q22>0. A quadratic support with arbitrary affine correction, restricted to this parabola and divided by q22, is precisely a monic quartic of the form

    F(t)=t⁴ + beta t³ + A t² + B t + C,
    beta=2q12/q22,

where A,B,C are arbitrary: the q11 t² term and the affine coefficient of the second coordinate combine into A. The parameter beta alone determines all strict pair incidences for Q. Conversely every beta is supplied by an actual SPD matrix, for example

    Q(beta)=[[1+beta²/4, beta/2],[beta/2,1]],

whose determinant is one.

For a pair of indices i<j the endpoint equalities factor the polynomial as

    F(t)=(t-t_i)(t-t_j) [t² + (beta+t_i+t_j)t + gamma],

where gamma is freely chosen. For an adjacent pair j=i+1 there is no stock parameter strictly between the two endpoints; choose the bracket positive everywhere (sufficiently large gamma). Thus every metric serves all adjacent pairs. For the extreme pair (i,j)=(1,n), choose gamma sufficiently negative to make the bracket negative on all intermediate sites; every metric serves this pair as well. These are exactly the convex polygon boundary edges on the parabola.

For every other nonadjacent pair at least one intermediate stock parameter exists. The product (t-t_i)(t-t_j) is negative at these intermediate sites and positive at the outside sites. Hence the monic quadratic bracket must be strictly negative at all intermediates and strictly positive at all outside sites. Equivalently it has two distinct roots r<s with

    t_{i-1} < r < t_{i+1},
    t_{j-1} < s < t_{j+1},                         (1)

where t_0=-infinity and t_{n+1}=+infinity when an outside side is absent. These conditions are necessary by the sign of a monic real quadratic and nearest available strict test sites; they are sufficient by the same signs at every stock point. They force r<s automatically since j>=i+2.

The coefficient of t in the bracket is -(r+s), so -(beta+t_i+t_j)=r+s. The set of sums of the two nonempty open intervals (1) is exactly their open Minkowski-sum interval. Define s_k=t_k+t_{k+1}, k=1,...,n-1, and write z=-beta. The exact feasible parameter interval for this pair is

    J_{ij}=(s_{i-1}+s_{j-1}, s_i+s_j),             (2)

using -infinity for the lower end when i=1 and +infinity for the upper end when j=n. For all finite endpoints the formula is literal. Adjacent and extreme pairs have the whole line as window. Strict endpoints are excluded, not rounded or identified with nearby feasible metrics.

Thus the ordinary physical pair-cover palette on this stock equals the least number of real parameter points piercing the finite family of open intervals (2). Every selected parameter corresponds to a genuine SPD metric, and every incidence in its window has a true affine support with all full-stock outsiders strict by the preceding factorization.

## 3. Hyperbola branch: exact product windows and logarithmic equivalence

Use the affine-standard branch p_i=(t_i,1/t_i), 0<t_1<...<t_n. Restrict the quadratic support to the branch and multiply by t²/q11, which is positive at every site. This gives precisely

    F(t)=t⁴+A t³+B t²+C t+alpha,
    alpha=q22/q11>0,

with A,B,C arbitrary through the affine terms. The off-diagonal term of Q only contributes to B and is absorbed there. Conversely every alpha>0 is supplied by the SPD diagonal metric diag(1,alpha).

For pair p=t_i,q=t_j, factor

    F(t)=(t-p)(t-q)(t²+gamma t+delta),
    delta=alpha/(pq)>0.

For adjacent pairs, choose gamma>=0 so the second bracket is positive at all positive stock parameters. For a nonadjacent pair there is an intermediate positive parameter where the bracket must be negative, so its two real roots r<s are both positive (their product is positive). The exact sign constraints require

    t_{i-1}<r<t_{i+1},
    t_{j-1}<s<t_{j+1},

now with t_0=0 and t_{n+1}=+infinity where appropriate. As on the parabola these strict bounds are also sufficient. Therefore the exact feasible parameter interval in alpha is

    (t_i t_j t_{i-1} t_{j-1}, t_i t_j t_{i+1} t_{j+1}), (3)

with zero and positive infinity as the possible end conventions. The extreme pair is again served for every alpha>0: choose r small and positive, s large with rs=alpha/(t_1t_n), so every intermediate t lies strictly between the roots. This gives all boundary edges free.

Let u_i=log t_i and s_i=u_i+u_{i+1}. Taking logarithms of the positive parameter alpha, (3) becomes exactly (2) with u in place of t and z=log alpha. Hence the two noncompact conic families have the same complete one-dimensional palette structure after their appropriate parameterizations.

The interval formulation concerns a single branch with all parameters of the same positive sign; the two-branch hyperbola problem is not covered.

## 4. Exact optimum for any stock, and sharp minimum n-2

For a finite family of nonempty open intervals on the line, the minimum piercing number equals the maximum number of pairwise disjoint intervals, including intervals touching only at their excluded endpoints. One standard greedy proof sorts finite right endpoints. At the first uncovered interval with right endpoint b, choose a point x<b strictly above every finite left or right endpoint smaller than b (possible since there are finitely many). This hits that interval and every still-uncovered interval whose left endpoint is <b and whose right endpoint is >=b. The next uncovered interval therefore starts at or after b and is disjoint from the chosen one. Continue; after all finite right endpoints, if needed choose a point sufficiently far right to hit the remaining right-unbounded intervals. The chosen disjoint intervals give a lower bound matching the hits. This also handles left-unbounded intervals and a positive-parameter line after logarithm.

The special requests (i,i+2), i=1,...,n-2, give n-2 pairwise disjoint open windows. In fact by (2), their consecutive endpoint relation is

    upper J_{i,i+2}=s_i+s_{i+2}
                   =lower J_{i+1,i+3}.

The first is left-unbounded, the last right-unbounded; all touch only at excluded endpoints. No single metric can serve two such requests. Thus every stock requires at least n-2 distinct common metrics. This geometric lower is stronger than the usual convex-polygon page lower ceil(n/2).

For equally spaced parabola parameters t_i=t_0+(i-1)Delta, Delta>0, the finite interval endpoints depend only on the index sum. In zero-based indices i,j, each finite window is centered at 4t_0+2Delta(i+j) with open half-width 2Delta. Use the n-2 parameter points

    z_k = 4t_0+4Delta(k+1)+Delta,  k=0,...,n-3.

If i+j is even, the corresponding centered grid point lies one Delta above its center; if odd, the preceding grid point lies one Delta above its lower endpoint. In both cases an available z_k lies strictly in the window. The left-/right-unbounded boundary cases also contain the first or last required point. Thus exactly n-2 metrics suffice. For a hyperbola geometric progression t_i=exp(u_0+(i-1)Delta) use the same log-parameter construction, then exponentiate to alpha. For instance powers of two and log sample offsets Delta=log 2 give exact rational alpha powers of two.

This proves the sharp best-case minimum over stocks in both conic types. It is not claimed that the optimum equals n-2 on every stock.

## 5. Quadratic worst-case behavior (not a sharp coefficient claim)

The exact interval formulation also permits highly nonuniform stocks. Let m=floor(n/3). Take tight triples of parabola parameters near centers c_j=2^j (j=1,...,m), precisely c_j-eta,c_j,c_j+eta with fixed rational 0<eta<1/10. The middle parameter in each triple has both its neighbors within eta. For two distinct middle parameters c_i,c_j their interval (2) is

    (2c_i+2c_j-2eta, 2c_i+2c_j+2eta).

All unordered sums c_i+c_j with i!=j are distinct integers, by their two binary bits, so these binom(m,2) open windows are pairwise disjoint. Additional sites for padding n may be placed beyond the stock without changing those middle-neighbor windows. This proves a worst-case quadratic lower with leading coefficient at least 1/18. The hyperbola branch has the same construction in log parameters; rational stocks can be obtained using centers 2^(2^j) and fixed tight equally inverse multiplicative factors. Their log pair sums remain separated by log 2, and the guard log widths can be strictly smaller, so all the required windows are disjoint.

A simple universal quadratic upper sharper than choosing every diagonal separately follows from an index-lattice packing bound. Consider all valid diagonal index pairs i<j, j>=i+2, excluding the extreme pair. Any three valid pairs

    (i,j), (i+1,j), (i,j+1)

have pairwise overlapping parameter windows: compare endpoints in (2), using strict increase of the s_k. In particular the first two overlap in the interval (s_i+s_{j-1},s_i+s_j), and the other two overlap by the same strict endpoint comparisons. At most one of these three index pairs can belong to a disjoint packing. Counting all such triangles of the upper index lattice, every index pair except O(n) boundary indices (outer extremes and the first few diagonal bands) occurs in three triangles. There are at most n²/2+O(n) such triangles in total. Thus every disjoint packing, and hence every palette, has size at most n²/6+O(n).

Consequently the worst-case palette complexity on either noncompact conic branch is Theta(n²), with the explicit coefficient bounds just given. Neither the quadratic leading coefficient nor the additive optimum gap for general nonuniform stocks is claimed sharp. This is compatible with the linear best-case n-2 result.

## 6. A literal near-conformal degeneration to a line

The parabola interval model has a direct geometric compactification application. Replace the parabola stock by P_tau={(t_i,tau*t_i²)}, tau>0. For any finite selected parameter bank z=-beta from Section 4, use actual physical metrics

    Q_tau(z)=[[1+z² tau²/4, -z tau/2],
              [-z tau/2, 1]].

They have determinant one, are SPD, and all tend to I as tau→0. Pulling back by the stock affine map diag(1,tau) gives an effective SPD quadratic part on the uncompressed parabola with 2Q12/Q22=-z, exactly the selected metric parameter; its t² coefficient is absorbed by the affine correction. Thus every strict incidence and nonincidence of the interval model is literally preserved for all tau>0. The whole optimal finite palette can be realized by arbitrarily near-common metrics on stocks collapsing collinearly, but it still needs at least n-2 in this model. This is a concrete example and obstacle in the broader degeneration problem, not a theorem excluding all possible collinear or multiscale degenerations of other stock families.

For compact ellipse stocks, by contrast, affine transport to the unit circle and the earlier regular even polygon projection-path construction give ceil(n/2) metrics for suitable stocks, matching the convex diagonal lower. The noncompact parabola/hyperbola branch parameter is a real line rather than a circle. The n-2 disjoint skip-one family expresses a substantive geometric difference between these conic types.

## 7. Exact controls

The checker independently evaluates the actual full-stock affine-coefficient feasibility inequalities of each pair for all tested rational matrices, including interval endpoints and points between endpoints. It then compares those exact strict physical predicates to (2) or (3), computes the greedy hitting set and equal-size disjoint packing, verifies the contiguous excluded-endpoint chain of n-2 skip-one intervals, and explicitly checks full pair union of the selected metric bank. In the compressed parabola controls it verifies the same strict incidence matrix under the actual near-I metrics above at tau=10^-2,10^-4,10^-6. The Sidon-triple controls additionally verify their advertised pairwise disjoint middle windows.

Controls include equally spaced parabolas and geometrically spaced hyperbolas through n=20, several nonuniform stocks, and tight-triple stocks. All rational arithmetic uses only the standard library. Run `python3 check.py`. No literature-priority claim is made. The proof is exact ordinary ellipse geometry, with the standard one-dimensional interval piercing/packing principle applied only after the actual quartic sign reduction.
