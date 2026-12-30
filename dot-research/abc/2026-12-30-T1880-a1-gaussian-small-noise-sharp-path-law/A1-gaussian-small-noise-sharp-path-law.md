# A1 — true path events under small Gaussian query noise: sharp power, prefactor, and conditional geometry

## 1. Scope

Fix a finite Euclidean stock and directed best-neighbor search, with self-first fixed-priority ties, actual query in a fixed affine flat of dimension d. Every candidate comparison is affine in the query coordinates, as the common squared norm cancels. Hence the finite arrangement of comparisons has constant successor map, path and any chosen path summary on each relatively open cell. A chosen event E can be any union of these cells, including arbitrary terminal/steps/divergence/rejoin/overlap predicates. Allow a nonsingular Gaussian query X = μ + σ Σ^(1/2) Z in affine coordinates, where Σ is fixed positive definite and Z standard normal. Here σ tends to zero while stock, graph, start, reference path, μ and Σ remain fixed. This is a true correlated query perturbation, not independent site-score errors; it is not a varying-stock uniform asymptotic.

Whiten by y=Σ^(−1/2)(x−μ). We prove the result in whitened Euclidean coordinates, where the random query is Y=σZ, nominal origin 0, and each nonempty full-dimensional open cell has a full-dimensional closed convex polyhedral closure P. Suppose first we want a single such cell; closure versus interior has the same Gaussian probability. Let x* be the unique Euclidean closest point of P to the origin, and define its tangent cone T by the inequalities active at x*.

Define K=T ∩ (x*)^⊥, S=span K, k=dim S, E0=S^⊥, r=d−k. Write the active inequalities in the form a_i dot (y−x*) >= 0. Partition them into those whose restriction to S is zero and the others. Define in E0

W = {w in E0 : a_i dot w >= 0 for every active row a_i orthogonal to S}.

Let alpha(K) be the standard Gaussian probability of K within S (its solid-angle fraction, alpha=1 in dimension zero). For r>0 define the r-dimensional cap volume

V = vol_r{w in W : x* dot w <= 1}.

For r=0 put W={0}, V=1. Then

Pr(Y in P) ~ exp(−||x*||²/(2σ²)) σ^r (2π)^(−r/2) alpha(K) r! V.     (1)

All factors are finite and strictly positive for a full-dimensional cell. This is valid without a regular active set or strict complementary multipliers. The exponent is the exact squared Mahalanobis distance of the nominal query to the cell closure, divided by 2σ². The polynomial power r depends on the critical cone, not merely on the dimension of the face containing x* or the number of active inequalities. In particular, a closest vertex can have r=1, or even r=0 if nominal itself is a vertex.

There is additionally a limiting conditional law. Given Y in P,

( proj_S(Y−x*)/σ, proj_E0(Y−x*)/σ² )

converges in total variation to independent random vectors U and W0, where U is standard Gaussian in S restricted to K and W0 has density proportional to exp(−x* dot w) on W in E0. Dimension-zero factors are point masses. If r>0, the scaled radial excess x* dot W0 has Gamma(shape r, rate 1) law. This gives the actual geometry of the rare path-event queries, not only their rate.

## 2. Projection and cone geometry

P is closed nonempty convex, so the closest x* exists uniquely. First-order projection gives x* dot (y−x*) >= 0 for all y in P, and hence x* dot v >= 0 for every v in T: if v satisfies all active rows, then x*+t v belongs to P for sufficiently small positive t (all inactive constraints have fixed strict slack). Thus K is a convex cone, full-dimensional in its own span S, and x* is orthogonal to S. Every active row whose restriction to S is nonzero is strictly positive on relint K: its restriction is nonnegative on K, not identically zero as K spans S, so it cannot vanish at a relative-interior point.

We show x* dot w > 0 for every nonzero w in W. Take u in relint K and any w in W. For each active row annihilating S, a_i dot (t u+w) = a_i dot w >= 0. Every other active row is strictly positive on u, so for sufficiently large t the same inequality holds. Thus t u+w lies in T. Projection gives x* dot w = x* dot (t u+w) >= 0. If equality holds then t u+w lies in K, hence in S; since w in E0, this implies w=0. In the k=0 case u=0 and all rows annihilate S, and the same argument works directly. This proves strict positivity. For r>0, W intersects the unit sphere of E0 compactly, and so x* dot w >= c||w|| for a fixed c>0 on W. The cone W is full-dimensional in E0: choose a strictly feasible direction of T from a point strictly inside P, project it to E0, and it remains strictly positive on every row annihilating S. If there are no such rows, the assertion is automatic. Therefore V is finite and positive. If x*=0, K=T is already full-dimensional in R^d, k=d and r=0.

## 3. Exact leading asymptotic and conditional law

Make the bijective linear change of variables

y=x*+σ u+σ² w,  u in S, w in E0.

Lebesgue Jacobian is σ^k σ^{2r}=σ^{d+r}, because the subspaces are orthogonal. The normalized Gaussian density times this Jacobian is

σ^r (2π)^(−d/2) exp(−||x*||²/(2σ²))
 exp(−||u||²/2) exp(−x* dot w) exp(−σ²||w||²/2).

There is no cross term: x* and w are orthogonal to u. On the transformed feasible set, every active row annihilating S requires w in W, exactly and for all σ. The remaining active inequalities are

a_i dot u + σ a_i dot w >= 0.

For a fixed u in relint K all these hold at any fixed w for sufficiently small σ. For u outside K in S, at least one is strictly violated for sufficiently small σ: x* dot u=0 automatically, so membership in K is exactly satisfying the active rows. The boundary of K has zero measure in S (if k=0 the relative interior is the entire singleton with its zero-dimensional measure). Each inactive row has positive fixed slack at x*, and hence is satisfied for any fixed u,w eventually. Thus the transformed feasibility indicator converges almost everywhere to the indicator of K × W.

After removing the common prefactor, the integrand is dominated by

1_W(w) exp(−||u||²/2) exp(−c||w||)

for r>0 by Section 2. This is integrable on S × E0. For r=0 the w variable disappears. Dominated convergence therefore gives a finite positive product integral and even L^1 convergence of the transformed unnormalized densities, implying total-variation convergence after normalization. The two limiting factors are independent. The first integral is (2π)^(k/2) alpha(K). The second is integral_W exp(−x* dot w) dw. By homogeneity of the cone, vol{w in W:x* dot w <= t}=t^r V for t>=0. Its Stieltjes integral is r! V, and the normalized radial variable has Gamma(r,1) density t^(r−1)e^(−t)/(r−1)!. For r=0 the integral is 1. Substitution proves (1).

A useful stricter special case is k=0 (r=d). All active constraints are then retained in W=T. If x*!=0, the inactive constraints exclude only w of norm at least c'/σ²; their contribution after stripping the leading prefactor is exponentially small, since x* dot w >= c||w||. Expanding exp(−σ²||w||²/2) gives the first correction
I_0 − (σ²/2) I_2 + O(σ⁴), where I_j=integral_W ||w||^j exp(−x* dot w) dw. All moments are finite and the remainder bound follows from the elementary Taylor remainder for e^(−t) at nonnegative t. No assertion of a uniform error across varying polyhedra or degenerating covariance is made.

## 4. Finite path-event unions and tie-only exception

A nonsingular Gaussian in the affine query coordinate space gives zero probability to all lower-dimensional arrangement cells. Identical affine scores on the entire flat have already been resolved by fixed priority; persistent ties in a full-dimensional cell are not removed.

For E a union of cells, if there are no full-dimensional cells in E, the probability is exactly zero, even if a tie-only perturbation reaches E at arbitrarily small exact radius. Otherwise apply (1) to every full-dimensional cell closure. Let D² be the minimum of their squared Mahalanobis distances, let r0 be the smallest critical codimension among cells attaining D², and let c0 be the sum of the constants in (1) over cells attaining both D² and r0. The interiors are disjoint, so finite addition gives

Pr(X in E) ~ c0 σ^{r0} exp(−D²/(2σ²)).

Cells with strictly larger D² are exponentially negligible; among equal D² those with larger r are polynomially negligible. The limiting conditioned event is a mixture of the dominant cells with weights equal to their constants divided by c0; within each selected cell the rescaled conditional description of Section 3 applies. This statement includes events whose nearest closure point is excluded by the actual tie rule: boundary measure is zero. It is distinct from the exact deterministic radius/attainment question.

With rational coordinates, graph, μ and rational positive-definite Σ, the squared Mahalanobis exponent and critical codimension are exact rational/algebraic-combinatorial quantities, without requiring a rational square root of Σ. Work in original query coordinates, minimize (x−μ)^T Σ^(−1)(x−μ) on the rational polyhedron, and enumerate independent active equality subspaces; the corresponding first-order minimizer and multiplier check use rational linear systems. A closest point's multiplier vector exists by the polyhedral normal-cone characterization, or directly by finite-dimensional cone separation. The critical span is the span of the rational cone consisting of active feasible directions orthogonal to Σ^(−1)(x*−μ); dimension is unchanged by whitening. The prefactor involves solid angle and a metric cap volume and is not asserted rational or a fast exact transcendental computation.

## 5. Physical examples showing why radius alone is insufficient

Any full-dimensional rational polyhedron P={q:a_i dot q>=b_i} with nonzero rows can be realized as the self-stop cell of a single source s strictly inside P: use one out-neighbor p_i=s−2(a_i dot s−b_i)a_i/||a_i||² for each row, deduplicating repeated reflections. Each perpendicular bisector is exactly the prescribed row, and self-first ties give the closed cell. The other vertices can be sinks. Thus the polyhedral phenomenon occurs even in literal Euclidean navigation, without an artificial comparison model.

For P={x>=a} with a>0, k=d−1,r=1, alpha=1,V=1/a. This is the normal Mills ratio. For P in R² given by x>=a,y>=b with both thresholds positive, r=2,V=1/(2ab), reproducing the product of two independent tails. At b=0, the closest point remains a corner but r=1 and alpha(K)=1/2. In R³, P given by x+y>=a,x−y>=a,x+z>=a,x−z>=a has x*=(a,0,0), k=0,r=3, W={u>=|v|,u>=|w|}; the nonsimplicial cap V=4/(3a³). At nominal 0 and P the nonnegative orthant, r=0, alpha=1/2^d.

A literal four-site graph gives equal radius but different powers in ONE event: start at (0,0); out-neighbors u=(2,0), t=(−6/5,0); t has sole out-neighbor v=(−6/5,8/5); u and v are sinks. The event terminal u or v consists of disjoint full-dimensional regions x>1 (terminal u) and x<−3/5,y>4/5 (terminal v), up to boundaries. Both have squared closest distance 1. The first has r=1 and leading coefficient (2π)^−1/2. The second has r=2 and coefficient 25/(24π). Thus the second contribution is lower order despite exactly equal radius; conditionally the first dominates. Both path events can have exact deterministic infimum not attained under self-first ties.

A tie-only region is also physically possible: source (0,1) with outgoing sites (−1,0),(1,0), actual query restricted to the horizontal axis. All squared scores tie only at coordinate x=0, where source self wins. At any other coordinate one neighbor is strictly better. Stopping at source is a genuine attainable event with radius zero from that nominal query but Gaussian probability zero for every σ>0 on the line.

## 6. Independent exact control

The replay certifies 21 distinct rational banks (11 named plus 10 rational orthogonal rotations), including a redundant active inequality, active zero multipliers, free critical tangent, codimensions 0,1,2,3, nominal inside/on boundary, and nonsimplicial normal cone. It independently enumerates candidate projection active subsets with nonnegative multipliers, verifies closest point Fejér conditions, proves the critical span via positive-multiplier annihilation plus independent critical vectors, and computes the cap volume by exact vertex enumeration and 1D/2D hull or 3D facet pyramid sums. It verifies every reflected actual site comparison and whole physical stop condition on a rational grid. There are 156 independent projection linear-system candidates, 56 cap vertex linear-system candidates, 184 exact targeted reflection comparisons, 23,673 rational grid checks, 3,721 direct four-site union path checks, and 61 tie-only path checks. Nine exact rational Mills-factor interval controls for scales σ from 1/2 to 1/1024 independently confirm the rectangular cases and the equal-radius vertex/halfspace contribution ratio tending to zero. The Mills interval used is a/(a²+σ²) <= sqrt(2π) exp(a²/(2σ²)) Pr[N(0,σ²)>=a]/σ <= 1/a, for a>0, obtained by integration by parts; products and ratios preserve rational bounds where used. We do not pretend these finite controls evaluate a Gaussian integral exactly. The theorem itself is proved by the change of variables and dominated convergence.

Files: A1-gaussian-small-noise-sharp-path-law-replay.js, A1-gaussian-small-noise-sharp-path-law-data.json. Running Node on the replay emits the deterministic JSON. This is a fixed-stock, fixed-covariance theorem in the A1 true-query/path-law direction, not a universal approximation of arbitrary query distributions or a finite-sample claim.
