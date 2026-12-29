# Free scale assignments on compact shape sets: exact rectifiable-cover characterization

This extends the finite ordering formula and continuous one-scale classification in `c4-ellipse-palette-scale.md` and `c4-ellipse-continuous-arc.md`. It permits arbitrary (possibly discontinuous) assignment of a single scale to each distinct shape, and still requires universal pairwise pseudodisk compatibility under all translates. It concerns this geometric mechanism only, not the exact strong-net complexity.

Let X be a nonempty compact set of determinant-one SPD two-by-two shapes. Use the complete shape distance d(S,T)=log lambda_max(S^(-1/2) T S^(-1/2)). Denote by L(X) the infimum of lengths of continuous rectifiable paths in the shape space whose images contain all of X; paths may visit other shapes and repeat. If no such path exists, set L(X)=infinity. For a finite nonempty subset F let H(F) be the least sum of consecutive distances over all orderings of F (zero for a singleton).

**Theorem.** The smallest possible span of the log-area assignment ell with universally compatible all-translates ellipses is exactly

    span_min(X) = 3 L(X) = 3 sup_{finite F subset X} H(F).

If finite, the minimum span is attainable. In particular a bounded scale spread exists exactly when X is contained in the trace of some finite-length rectifiable shape-space path. This does not require continuity of ell on X; the earlier continuous one-scale theorem remains strictly stronger (for connected X it requires a simple rectifiable arc).

## Metric facts

The previous result proved the exact compatibility constraint |ell(S)−ell(T)|≥3 d(S,T) for every distinct pair, with the Loewner order determined by their scalar scale ordering. The shape metric is proper (each closed ball about I consists of SPD matrices with determinant one and eigenvalues in [exp(−R),exp(R)], hence is compact; congruence transfers this to general centers). In particular it is complete. It has explicit constant-speed geodesics

    C(t)=S^(1/2) [S^(-1/2) T S^(-1/2)]^t S^(1/2), 0≤t≤1.

Congruence invariance of Loewner relative-order bounds, and then the two fixed eigenvalues of the central matrix, show d(C(t),C(u))=|t−u|d(S,T). No general hyperbolic-geodesic result is needed.

## Proof of the free-assignment/cover equivalence

First suppose a compatible ell has finite span M. Translate its values into [0,M]. Compatibility implies it is injective, and its inverse F on Y=ell(X) satisfies

    d(F(u),F(v))≤|u−v|/3.

Extend this inverse continuously, with the same Lipschitz constant, to the closure of Y in [0,M] (by metric completeness). Since X was compact, those extension values still lie in X. On each complementary open interval between consecutive boundary points of the closed domain, fill in by the explicit constant-speed geodesic between its endpoint shapes. The endpoint distance is at most one third the interval length. This extension is globally 1/3-Lipschitz: if two times lie in different gaps, compare each to the nearest intervening closed-domain endpoint and apply the original inverse bound between those endpoints. The infimum and supremum of the assigned values lie in the closure, so no unbounded gaps are needed. The resulting path on a length-M parameter interval contains X and has length at most M/3. Therefore 3L(X)≤every compatible span.

Conversely, let a rectifiable path contain X and parameterize it by cumulative arc length on [0,L], so it is 1-Lipschitz (constant parts can be collapsed). For each shape S in X use its first visit time t(S), which exists by continuity and compactness of its preimage. Set ell(S)=3t(S). Distinct shapes have distinct times, and for every pair |t(S)−t(T)|≥d(S,T). Compatibility follows, with span at most 3L. Taking the infimum gives the first equality.

## Finite subpalette formula and attainment

Any covering path visits every finite subset and hence gives an ordering of that subset by first visit, with sum of consecutive distances at most its length. Thus L(X)≥sup_F H(F). Conversely suppose the latter supremum is a finite L. Choose finite epsilon_n-net subsets F_n of X, epsilon_n→0. For each take its minimum-distance ordering path, concatenate the explicit shape geodesics between successive members, and parameterize the result 1-Lipschitz on the common interval [0,L], staying constant after its end if necessary. Their start points lie in X and their images remain inside a fixed compact metric ball. These paths are equicontinuous. A uniformly convergent subsequence exists by the elementary Arzelà–Ascoli compactness theorem, and its limit is 1-Lipschitz. For any S in X choose S_n in F_n approaching S and corresponding visit times; a further convergent subsequence of those times shows the limit path visits S. Thus it covers X and has length at most L. This proves the second equality, and also produces a minimum covering path. Its first-visit assignment attains the minimum compatible span. If L is infinite, finite-span compatibility would contradict the first inequality.

## Geometric consequences

* Every finite palette recovers the earlier exact shortest-ordering formula. A closed orientation circle is an attainable free-assignment case despite its impossibility for continuous assignments. The necessary seam discontinuity comes from the first-visit construction when the path closes.
* A compact shape patch with nonempty two-dimensional interior cannot admit any bounded compatible scale assignment, even discontinuous. Indeed a sufficiently small two-dimensional smooth chart away from singular coordinates contains epsilon-separated subsets of size Omega(epsilon^(-2)), whereas any finite-length covering path of length L visits an epsilon-separated set in temporal order with at most 1+L/epsilon members. Equivalently the finite-ordering supremum is infinite.
* More quantitatively take a fixed small rectangle of aspect and orientation parameters away from isotropy and orientation wrap, and sample an m-by-m regular grid. In that compact smooth chart the intrinsic metric is bi-Lipschitz to the ordinary Euclidean parameter distance (this follows from the uniformly positive differential speed metric proved in `c4-ellipse-continuous-arc.md`, or from direct eigenvalue comparison on the chart). Thus the m² distinct samples have pairwise minimum distance Omega(1/m). Every ordering has length Omega(m), while a serpentine traversal of the grid uses O(1/m)-length consecutive steps and total O(m). The optimal compatible log-area span is therefore Theta(m), i.e. Theta(sqrt(N)) for a quasi-uniform N-point two-dimensional shape palette. This is a required log-scale cost for universal pseudodisk compatibility, not a bound on general epsilon-net sizes.

These results give a geometric measure of why one-dimensional ordered shape laws are special, while arbitrary two-dimensional ranges of aspect and orientation cannot be converted into a bounded-scale pseudodisk family by merely choosing a clever scale schedule.
