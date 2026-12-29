# A4 — Metric realization of directed coverage tables and exact finite-size K=2 bound

This is a separate extension of A4-single-sphere-opt2-finite-gap.md, whose geometric construction and symmetric star proof are unchanged. The new upper bound holds for arbitrary differing source distances in **every metric space**. The result is not about NP decision/construction or arbitrary graph algorithms; it is a characterization and LP lower bound for a single-source metric incidence relation.

## 1. Exact metric-table realization

Let \(A\) be any finite reflexive Boolean directed coverage table: the row for candidate \(u\), column for target \(v\), records whether \(u\) strictly improves from a separate source \(s\) toward \(v\). Reflexivity is necessary for distinct non-source sites. Define missing arcs \(u\to v\) for distinct labels with \(A_{uv}=0\). Let \(D\) consist of those missing arcs whose reverse is *not* missing, i.e. the asymmetric missing-arc digraph.

**Theorem.** \(A\) is realizable as the exact shared-site directed coverage relation in some finite metric space if and only if \(D\) contains no directed cycle. This is an arbitrary metric characterization, not an assertion of realization in fixed-dimensional Euclidean or other prescribed geometric spaces.

Necessity: if \(u\to v\) is missing while \(v\to u\) is covered, symmetry of the metric gives
\[
 d(s,v)\le d(u,v)<d(s,u).
\]
Thus every arc of \(D\) strictly decreases source distance, and no directed cycle is possible.

Sufficiency: order the \(N\) labels so each arc of the acyclic \(D\) goes from larger to smaller label (a reversed topological order). Give label \(i\in\{1,\ldots,N\}\) a rational source distance \(r_i=1+i/(N+1)\in(1,2)\). For a distinct pair \(u,v\) set their symmetric distance by:
* both directions covered: \(d(u,v)=1\);
* both directions missing: \(d(u,v)=2\);
* one direction missing: \(d(u,v)=(r_u+r_v)/2\).

Set all diagonal distances zero and \(d(s,u)=r_u\). Every nonzero distance belongs to \([1,2]\), so every triangle inequality (including the source) holds, and distinct points have positive symmetric distance. The first and second cases give both coverage directions exactly; in the last case, the missing-arc direction goes from the larger source distance toward the smaller. The midpoint lies strictly between them, so it is missing from the larger to the smaller and covered in reverse. All compared distances are strict, including exact noncoverage. Scaling the distances by \(2(N+1)\) gives integer distances of order \(N\) if desired.

## 2. Exact universal finite-size fractional lower bound at K=2

Let \(N\ge2\) be the number of distinct non-source sites of a single-source shared-site strict navigation instance in any metric. If its integer optimum is greater than one, every candidate misses at least one target. Let \(x_u\ge0\) be a feasible unit-cost fractional cover, \(W=\sum_u x_u\). At every target, the total weight of missing incoming arcs is at most \(W-1\). Since every candidate appears among some target's missed arcs, \(x_u\le W-1\), giving
\[
 W\le N(W-1),\qquad W\ge N/(N-1).
\]
For even \(N\), this is the desired bound.

If \(N\) is odd, some target must have at least two distinct missing incoming arcs. Otherwise every vertex has outdegree at least one (no universal candidate) and indegree at most one in the full missing-arc digraph. Count arcs: exactly \(N\) arcs, indegrees and outdegrees all one, no missing self-loops. Consequently this digraph is a permutation decomposed into cycles of length at least two. A cycle of length at least three has no reverse arcs at any edge (outdegrees one), and thus is a directed cycle in the asymmetric missing-arc graph \(D\), impossible by §1. All cycles must have length two, contradicting odd \(N\).

Therefore a pair of distinct candidate weights satisfies \(x_u+x_v\le W-1\) from a common missed target. Sum this with the remaining \(N-2\) singleton bounds to obtain
\[
 W\le (N-1)(W-1),\quad W\ge (N-1)/(N-2).
\]
Writing \(m=\lfloor N/2\rfloor\), both bounds are exactly
\[
 W\ge \frac{2m}{2m-1}.
\]
In particular at \(K=2\),
\[
 \frac{K}{W}\le 2-\frac1m. \tag{1}
\]
This upper ratio is exact over all finite metrics, over \(\mathbb R^3\), and over every higher-dimensional Euclidean space: the independently established rational unit-sphere construction in the companion sphere package attains equality for *each* \(N\ge2\) (matching on even sizes, one edge replaced by a three-vertex star on odd sizes), with genuine integer and LP certificates. No radial restriction is needed for the upper bound. In arbitrary metric spaces the same matching/star complement also follows directly from the realization theorem in §1. For the plane, (1) is a universal upper bound; this note does not assert a plane realization attaining it for every \(N\).

The lower bound on \(W\) holds whenever \(K>1\); its exact worst-gap conclusion is for \(K=2\), not for larger \(K\). The finite-size parity improvement does not hold for arbitrary nonsymmetric matrices: the reflexive Boolean table of three labels whose missing arcs form a one-way 3-cycle has \(K=2\) and \(W=3/2\), as uniform primal and dual weights \(1/2\) certify. This exceeds the metric upper ratio 1 at \(N=3\), and §1 explains precisely why it is unphysical.

## 3. Independent finite controls

A standalone integer replay enumerates all three allowed missing states for each unordered distinct pair under one fixed strict source-distance order (both covered, both missing, larger-to-smaller-only missing), for \(N=2,3,4,5\). These are all tables compatible with this order; every compatible order is equivalent up to relabeling, and equal radii can only delete asymmetric opportunities. For each enumerated table it builds the explicit scaled metric from §1, verifies every triangle inequality including the source and repeated indices, and independently computes every directed comparison. For each no-universal table it verifies the odd-size common-missed-row property. For the no-universal cases with indegrees at most one, it verifies that every component is a reciprocal pair. The nonmetric three-cycle control is also checked.

Exact counts: 59,808 tables, 594,948 pair distance assignments, 12,847,518 triangle checks, 1,488,144 coverage comparisons, 40,628 no-universal tables including 40,212 odd-size ones, four permutation cases, and the literal three-cycle negation. The finite control does not replace the all-size construction or inequality proofs.

This package deliberately does not repeat the rational unit-sphere coordinate replay already in the companion package.
