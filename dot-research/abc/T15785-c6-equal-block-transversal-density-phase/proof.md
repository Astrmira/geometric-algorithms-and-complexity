# Equal-block simplex-arm capacity: full phase m>k and near-complete density at m=k

## Setting

Use the previously proved exact general convex realization equivalence. The core has d=mk labels; each arm is a partition P into k blocks of size m (m≥2) with a disjoint outside m-label atom X_P; the marked simplex facets are T and (T minus a block of P) union X_P. A family of distinct partitions is genuinely convex realizable precisely when there are d total orders of the arms such that each arm P precedes any other arm Q at least once in each block of P. By the explicit exponential-rank and kernel-direction construction, any such order profile gives actual rational convex facets. All statements here concern this actual model, not inscribed or Delaunay equivalence or an arbitrary-polytope independence bound.

The total number of different partitions is H=(mk)!/((m!)^k k!).

## 1. A general transversal insertion principle and the full-capacity phase

Let C be any collection of k-element coordinate sets. Keep those partitions P that satisfy both:
 (i) some L∈C is a transversal of P (one coordinate from each block);
 (ii) no block of P is contained in any member L∈C.
Then the entire retained family is compatible.

Indeed insert its arms in any sequence into the d coordinate total orders. When inserting P, select a transversal L∈C of P; in every coordinate of L put the new arm before all previously inserted arms (first); in every other coordinate put it after them all (last). The new arm wins at least one comparison coordinate in each of its blocks against every old arm, by transversal coverage. Conversely every old block has a coordinate outside the chosen L by (ii), so the old arm wins against the new arm on that block. Old-old comparisons are unchanged. This inductively gives the entire compatible order system. In particular whenever m>k, no m-block can possibly be contained in a k-set. Taking C as all k-sets proves:
 **For every m>k, the complete family of all H different equal-block partitions is simultaneously actual convex realizable in dimension mk.**
This is exact capacity (obvious upper bound H), and includes the prior two-block m≥3 sharp result. No special coordinate realization of each individual arm is needed beyond the proved uniform constructive equivalence.

The same pure extreme-insertion mechanism cannot realize the complete family if m≤k (with m≥2). More precisely, no compatible order profile of the complete partition family can have a single arm P which is on one extreme (first or last) of every coordinate order. Let L be the set of coordinates where P is first. To satisfy all its block conditions against other arms, L hits each of its k disjoint blocks, so |L|≥k≥m. Choose an m-element subset S of L using one coordinate from each of m distinct blocks of P, so S is not one of its own blocks. It can be completed to a different partition Q (partition the remaining m(k−1) coordinates arbitrarily). Since P is first in every coordinate of S, the required Q-before-P comparison in its block S fails. In particular the last inserted arm in any sequential first/last insertion scheme would be such an extreme arm, so the complete family cannot arise by this scheme when m≤k. This is a precise architecture no-go, **not** a proof of full geometric nonrealizability with middle-order insertions.

## 2. An exact optimized density lower bound in all parameters

For a fixed partition P, define
 T = m^k,
the number of its k-coordinate transversals. Define
 B = sum_(l=1,...,min(k,floor(k/m))) (-1)^(l+1) binom(k,l) binom(mk-lm,k-lm),
the number of k-coordinate sets containing at least one whole block of P. This is inclusion-exclusion: the k blocks are disjoint, and after prescribing l entire blocks there are k−lm remaining coordinates to choose from mk−lm. Both T and B are constant across partitions. The two classes of coordinate sets are disjoint because m≥2 (a transversal meets each block exactly once).

Independently select each of the binom(mk,k) k-coordinate sets into C with probability p. Retain P exactly under the two conditions in Section 1. Since its T good sets and B bad sets are disjoint, its retention probability is exactly
 rho(p) = (1−p)^B [1−(1−p)^T].
Thus the expected compatible retained family size is H*rho(p); some deterministic C attains at least this size. This uses the explicit geometric realization of compatible orders, so the resulting lower bound is for genuine convex facets, not only a hypergraph test.

For B>0 put u=1−p. The unique interior maximum of u^B(1−u^T) occurs at u^T=B/(B+T), by direct differentiation (zero boundary values, derivative changes from positive to negative as u increases). Therefore the capacity is at least
 ceil( H * T/(B+T) * (B/(B+T))^(B/T) ).
If B=0 the full family is realizable, as already proved. The displayed expectation is the exact optimized value within this particular independent forbidden-set selection scheme; it is not asserted to be the exact global capacity for m≤k.

### Critical diagonal m=k: almost every partition is actual-compatible even though full extreme insertion fails

When m=k≥2, a k-set contains an entire m-block exactly when it equals that block, hence B=k and T=k^k. Put R=k^(k−1). The proved fraction simplifies to
 rho = R/(1+R) * (1+R)^(−1/R).
Using ln(1+R)=ln R+O(1/R) and exp(−x)=1−x+O(x²) at x=ln(1+R)/R, the deficit has the asymptotic form
 1−rho = [1+ln R]/R + O((ln R)^2/R²)
       = O(k² ln k / k^k).
Thus along the diagonal m=k tending to infinity, an arbitrarily close to complete fraction of all equal-block partition types can simultaneously occur around the same actual core facet. This is a substantive density law at the boundary of the full-capacity regime. It coexists with the exact impossibility of realizing **every** type by the pure extreme insertion strategy at this boundary. The logarithmic/factorial asymptotics pertain to counts of distinct arms; for each retained arm its k selected marked facets plus the core are real by the exact earlier construction.

## 3. Exact improved small control on the first unresolved diagonal

In the case m=k=3 there are 280 different partitions of nine coordinates into unordered triples. Take the fixed collection C of six coordinate triples
 023, 035, 038, 146, 147, 167.
The two retention criteria keep exactly 222 of all 280 partition types. The checker exhaustively enumerates all 280 partitions, verifies this exact count and both criteria (selects a concrete transversal for each retained partition), and constructs all nine total orders by deterministic extreme insertion. It checks every required ordered distinct-arm/block comparison exactly: 222*221*3=147,186 comparisons. The established algebraic order-to-geometry map then supplies a true rational convex stock in dimension 9 with 9+3*222=675 distinct vertices and 1+3*222=667 strict marked simplex facets. No coordinate optimization or heuristic validation is required to infer this actual geometric existence: the executable order certificate and the exact theorem supply the construction. This witness is not a claim that 222 is the true maximal size.

The checker also computes the inclusion-exclusion B counts for several parameters via exact integer binomials and independently counts k-subsets for small d, confirming disjointness and T=m^k. For the diagonal m=k=3, the optimized expectation gives approximately 195.1 retained types (hence at least 196); the literal 222-type witness is a stronger deterministic lower bound.

## 4. Broader open direction

The full-capacity threshold m>k is proved sufficient; m=2 is sharply solved by the earlier matching theorem; for m≥3 and m≤k the exact capacity and whether all types can be achieved via more general order profiles remain open. A natural sharp conjecture to test is that the **complete** partition family is compatible exactly when m>k (excluding the trivial k=1, which already lies within m>k), even though at m=k almost all types are compatible as just proved. This is explicitly an unproved necessity prediction for m≥3≤k. A counterexample for m=k=3 would force an actual new comparison mechanism using non-extreme insertions. A proof would establish a strong qualitative sharp phase transition between the pairing factorial regime, an intermediate near-complete density regime, and the exactly full regime. The present proof of extreme-insertion failure is not by itself enough to prove this conjecture. None of these local simplex-arm capacity results is the general original C6 independence theorem.
