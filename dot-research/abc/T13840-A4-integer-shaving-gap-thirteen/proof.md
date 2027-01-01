# A4 — a genuine integrality gap for unrestricted integer polygon shaving at thirteen vertices

## Exact theorem and scope

For a strictly convex m-gon V, a shaving measure is nonnegative, supported in its convex hull K, of mass M=m−4, with ρ(H)≤|H∩V|−1 for every proper open halfplane H hitting V. The continuous version has equalities on every maximal chord cap of length L=1,…,m−3. Equivalently, it has triangle area law ρ(T)=2−e(T), where e(T) counts the original boundary edges in a vertex triangle T. See the preceding small-polygon/smoothing packet for proof.

Here is a concrete rational strict-convex 13-gon for which the continuous version is feasible, **but it is impossible to realize shaving with nine unit points, even allowing repeated points and arbitrary chord ties**. In particular the exact open-cell LP for shaving is not integer-feasible in general, despite integer capacities. The proof first excludes the tie-free integer version by exact exhaustive enumeration, then uses the integer-preserving smoothing theorem below and the fully verified genericity of this stock to exclude all chord-tied integer measures as well. This refutes the integer strengthening, not continuous or unrestricted fractional shaving.

The vertices are given in certificate.json; all coordinates are integers approximating an irregular cyclic polygon. Strict convexity is checked by all 286 ordered triple orientations. We do not depend on the points lying exactly on a circle.

## Exact positive fractional certificate

certificate.json supplies 52 strictly interior representative points, as integer homogeneous triples [X,Y,D] with D>0, and positive rational masses (strings). The verifier directly checks all hull and chord signs (7436 exact integer comparisons), sum of weights nine, and every one of the 130 chord cap equalities as Fraction computations. No chord passes through a representative. Replace each by a sufficiently small disk of its mass, contained in the same open cell, to obtain an absolutely continuous shaving measure. No numerical LP is used in this acceptance; the exploratory LP merely located a candidate and its weights were reconstructed exactly.

## Integer-preserving smoothing at simple crossings

Suppose any strictly convex polygon has no interior concurrence of three chord lines, and has an integer shaving measure (a multiset of M points, each occurrence of unit mass). Then it has a chord-null integer shaving measure. Indeed for any nonadjacent chord L, the two opposite cap capacities add to M. Both deficits are nonnegative integers, and their sum equals exactly the number A_L of unit point occurrences on L. Arbitrarily assign the necessary d_L such occurrences to its positive side, and the remaining A_L−d_L to its negative side, independently for every chord. At any actual point of the multiset, there are at most two incident chord lines. Its prescribed sign for one incident line is locally realizable, and for two, every combination of signs is locally realizable in one of the four open quadrants. The point lies in int K by the singleton-ear property, so these displacements are available. Choose a tiny strict displacement per occurrence (even if occurrences initially coincide); signs of every nonincident line remain unchanged. Thus no new violation occurs, every deficit is filled exactly, and the total number of unit occurrences stays M. This is a discrete strengthening of the previous fractional smoothing lemma, not a rounding of a fractional solution.

For the concrete stock here, all 715 alternating diagonal intersections have *distinct* reduced integer homogeneous triples; the standard-library verifier checks this using gcd normalization. Any triple concurrence inside K would involve chords with pairwise distinct endpoints (convexity excludes collinearity of three original vertices); their three pairwise intersection records would be equal, contradicting distinctness. Thus the lemma applies. It removes the need for an inequality-only enumeration allowing atoms on chord lines: if any integer solution existed, the exact equality system below would have an integer solution.

## Complete cell enumeration

The complement of singleton ears, K₂, contains all eligible points and lies inside int K; this was proved in the preceding polygon-shaving packet. Its full-dimensional arrangement cells are bounded nonempty open polygons cut by all chord lines (lengths 1 through m−3 include both sides of every nonadjacent chord) and hull inequalities. Every such cell has a closure vertex given by an actual intersection of two diagonals inside K₂. Pairwise crossings of diagonals inside convex K have alternating endpoints, so enumerate all quadruples i<j<k<l, and intersect (v_i,v_k),(v_j,v_l). Intersections of chords sharing endpoints only occur at original vertices, none in K₂.

At each candidate crossing in K₂, all incident lines are known by integer homogeneous determinant zero. Every full-dimensional local sector is immediately to one side of at least one of their oriented rays. Enumerate both rays and their two sides on every incident line. For ray tangent vector ±(b,−a) of normal (a,b), choose displacement direction that multiple of the tangent plus ±(a,b), with integer multiplier 1+max absolute incident normal product. This guarantees the signs of all incident lines equal those of a sufficiently infinitesimal rotation toward the specified side: the nonzero tangent product has absolute integer value at least one before multiplication. For each originally nonincident line, keep its sign by further multiplying the original homogeneous coordinate triple by 1+max absolute displacement products, then adding the displacement to its first two coordinates. The resulting strict signs are all checked directly; clip to int K₂ by singleton and hull inequalities. Collect unique incidence bit patterns.

Thus every eligible chord-null point has one enumerated pattern, and every enumerated pattern is physically realized. There are 715 actual alternating crossings inspected and 10452 verified sector visits, yielding 651 distinct eligible cell patterns. A point on a hull boundary, an ear cap, or a chord line is never silently treated as an eligible chord-null point.

## Exact exhaustive integer nonfeasibility

Take one column per cell, one row for every cap equality, and one count variable per cell. The required counts are integers c≥0, total 9. Delete constant-zero/constant-one rows after checking their equalities; retain unique row+rhs pairs, 104 rows. All coefficients are actual 0/1 incidence bits, right sides L−1. We prove no multiset of nine columns meets them.

The standard-library verifier exhausts the following finite recurrence with two different deterministic branch orders. At a state (d,S,k), the residual row counts are d, the allowed candidate columns are S, and k further columns including repeats are needed.

* If k=0, succeed iff every d is zero.
* If any d is negative or exceeds k, reject. If d_i=0 remove all columns in row i; if d_i=k remove columns outside it. This is exact necessity.
* If S becomes empty before k=0, reject.
* For a row with 0<d_i<k, both its allowed included and excluded column sets must be nonempty. Otherwise reject.
* If there is no such row, every surviving column meets all residual row constraints by the zero/full filtering, so repeating any one k times is a solution.
* Otherwise choose any nontrivial row. Every solution has some included column for that row. Order such columns deterministically, and branch on its first selected column j. Decrement k and each row count incident to j; retain j in the remaining allowed set to allow repetitions, but exclude all previously tried row-i branches since they were assumed absent for j to be the first. This partitions all possible multisets without losing any. Memoize only rejected states.

This recurrence covers every possible integer assignment; there is no nonnegativity relaxation, heuristic exclusion, LP bound, or floating tolerance. Two distinct branch orders visit 82143 and 61415 states respectively, with no surviving multiset. All exact counts are in replay.json. The independent positive rational certificate above establishes a true integrality gap, not infeasibility of the underlying fractional geometry.

The earlier theorem proves tie-free integer shaving for every convex m=5,…,8. Exploratory integer runs found examples through m12 feasible, but no claim that 13 is the smallest possible gap. The integer-preserving smoothing reduction proves this counterexample covers arbitrary chord atoms. The universal continuous conjecture and W≤4μ remain open.
