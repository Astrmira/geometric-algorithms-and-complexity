# C5 — Sparse alternating conflict core and exact single-deletion boundary

This is a continuation of the quartic-safe-five theorem (the sixteen ordered site alternating-triple obstruction). It strengthens the finite combinatorial condition substantially; it does not resolve arbitrary H(16,3). All geometric traces are ordinary strict Euclidean ball traces.

## 1. A 965-clause obstruction instead of 8,680 clauses

Recall the abstract system on sixteen cyclically ordered labels:
* one variable per separated triple (no neighboring cyclic labels), 352 variables;
* 672 ten-literal clauses requiring every separated five-set to contain a selected triple;
* 8,008 binary conflict clauses forbidding simultaneous selection of the alternating triples of each sorted six-set.

Two disjoint exact physical ball traces are strictly separated by the affine difference of their ball scores. Thus the binary conflict is a necessary geometric constraint whenever the convex hulls of the two alternating physical triangles intersect. The quartic theorem makes all 8,008 conflicts true, but the following sparse subsystem suffices.

The literal list CORE in verify.py gives a specific ordered subset of the original base clauses: **130 coverage clauses and only 835 alternating conflicts**, 965 clauses total. Base order is precisely the earlier packet's lexicographic triple/five-set/six-set ordering; CORE indices are zero-based in the 8,680-clause list.

This subsystem is UNSAT, independently certified by 6,347 reverse-unit-propagation additions, with 126,423 literals in the proof, ending in the empty clause. The six proof64-XX.txt parts in numeric order form the 91,876-character ASCII base64 encoding of zlib-compressed JSON integer clauses. SHA-256 of the joined ASCII certificate:
```
69e69547db7696657a53e2856df5796c8f0f94e6dd8521abe7c09ccdc124670f
```
Run `python3 verify.py` in this package directory. It recreates all coverage and conflict clauses from scratch, restricts them by the explicit CORE list, checks every learned clause using complete occurrence-based unit propagation, checks the final empty clause, and confirms the SHA-256. The actual archived bytes were independently replayed to completion; verification.txt records the result. generate.py supplies a separate watched-literal RUP extraction/replay pipeline (libz3 only generates candidate proof lemmas; the verifier trusts no solver status).

Consequently, **a real 16-site stock in any proposed order is guaranteed a safe five whenever its alternating triangles intersect on these 835 specified six-sets**, without requiring the other 7,173 alternating intersections or any exact polynomial parametrization. In fact one of the specific 130 five-sets in the CORE must be safe. This is a true weakening of the sufficient geometric predicate, not just a faster proof with identical assumptions.

## 2. Exact critical conflicts for deleting one binary clause

Under cyclic rotations and reflections, the full 16-label formula is invariant: separated triples/five-sets stay separated, and every alternating pair of triples stays alternating even if the starting rank changes, since interlacement is cyclic. The 8,008 six-sets form 280 dihedral orbits.

The sparse core above has an additional useful property: **every orbit except the orbit of a cyclically consecutive six-set has at least one binary conflict missing from CORE**. This is checked by direct enumeration of the 280 orbits in verify.py. The orbit of mask 63=(1<<0)|...|(1<<5), a run of six consecutive labels, has sixteen members and is fully retained.

We claim that deleting one binary conflict from the *full* formula makes it satisfiable iff that six-set is cyclically consecutive.

* Nonconsecutive case: in the orbit of its six-set select a representative missing from CORE. Some rotation/reflection maps that omitted representative to the deleted six-set. The same permutation maps the certified UNSAT core to another UNSAT subformula of the original full formula, and that subformula does **not** contain the deleted clause. Thus the formula stays UNSAT.
* Consecutive case: verify.py supplies a concrete list of 59 selected separated triple masks. This abstract inventory satisfies all 672 five-set clauses and all 8,007 conflicts except the one at six-set mask 63. Direct exhaustive evaluation checks exactly one violated clause. Rotating/reflection transfers this witness to any of the sixteen consecutive six-sets.

This is an exact single-deletion classification, not a claim about several simultaneous missing clauses. In particular the all-conflict abstraction cannot tolerate even one arbitrary missing conflict; its sharp failure is precisely a consecutive six-set. The 59-triple witness is **abstract**; it is not asserted to be actual ball data or actual spatial coordinates. It can be extended to cover nonseparated five-sets by selecting all triples having a cyclic neighboring pair, which introduces no alternating conflicts. The earlier abstract 15-label control remains separate.

## 3. A real sample where the sparse predicate is genuinely weaker

We provide a rational physical stock that satisfies all 835 retained alternating geometric constraints but violates 36 of the original 8,008 alternating convex-hull intersection requirements in the proposed rank order.

Start with the explicit mixed quartic stock from the preceding packet:
```
X(t)=(5+7t−4t²+2t³+t⁴, −3+2t+5t²−3t³+2t⁴, 1−6t+2t²+4t³−t⁴)
t=(-12,-10,-8,-7,-5,-3,-1,0,1,2,4,5,7,8,11,13).
```
Move just its zero-based vertex 9 (t=2) along physical x by **1330700/45133**; keep all other point coordinates. For an integer coordinate representation multiply the entire moved stock by 45133, a Euclidean similarity. Exact coordinates are in geometry-input.json.

The first four-point orientation audit checks no coplanarity. For two alternating triangle hulls on a six-set, intersection is equivalent (in generic R^3) to a compatible signed affine circuit on some five of the six vertices. Proof: express an intersection by two nonnegative barycentric triples, with each sum one and equality of the three coordinates. This is a nonempty bounded polytope of solutions to five linear equalities; a basic feasible solution has at most five positive coordinates. No four sites are affinely dependent, so exactly five coordinates occur. Their unique signed affine dependence has the sign pattern of the two alternating triples. Conversely any such circuit yields a convex intersection.

The independent exact audit enumerates all six possible five-circuits for each alternating six-set using BigInt 4×4 determinants. For every intersecting alternating six-set it checks all four affine dependency equations (sum and three coordinate sums) and the required strict signs on the chosen five labels. For every nonintersecting alternating six-set it constructs an explicit *strict affine separator* by Cramer enumeration of four active equalities with signed right sides ±1; all six signs are checked exactly. A strict separator exists because two compact disjoint convex hulls are strictly separable, and the feasible affine-sign polyhedron with margins ±1 is nonempty, pointed by augmented-row rank, hence has a vertex with four independent active constraints. Every rational separator is returned in geometry-results.json.

Results:
* 7,972 alternating six-sets with convex intersection, 36 with strict affine separation;
* all 835 retained CORE conflicts have convex intersection;
* 31,888 independently verified affine-dependency coordinate equations, 216 strict separator signs;
* actual ordinary Euclidean ball inventory: 56 exact pairs, 95 exact triples, 1,095 safe five-sets.

The ball inventory itself is verified independently by full Cramer four-contact sphere enumeration, strict rational sign perturbations and positive radius squared, all 29,120 raw power comparisons and 3,328 strict signs. Thus this is not an abstract witness; it is a true rational example outside the earlier all-alternating-intersections predicate in the specified order. We do not assert that it cannot be described by some differently ordered curve or that it is close to H16 extremality.

## 4. Deterministic one-coordinate-line search provenance

The rational sample was found by a complete sweep of each single coordinate line of each of the two earlier integer quartic stocks. All four-point homogeneous orientation determinants involving the moved vertex are affine in the scalar movement. Compute their exact rational roots, group coincidences, sort separately on the positive and negative rays, and flip those determinant signs at every root. An alternating six-set can change its circuit intersection status only if it contains a changed four-set; there are at most binomial(12,2)=66 such six-sets. Therefore the sweep updates all affected compatibility tests exactly and records each generic open interval between consecutive rational roots, including the infinite tail. At a root itself no general-position claim is made.

line-census.js and line-input.json reproduce the sweep. It covers both controls × sixteen vertices × three physical axes × two directions = 192 rays. There are 20,867 distinct event groups and 1,440,749 affected alternating tests for the first quartic; 21,790 event groups and 1,438,866 tests for the mixed quartic. The largest number of missing alternating intersections in a CORE-valid generic interval of these specific one-coordinate lines is zero for the first curve and 36 for the second. The chosen displacement is the exact midpoint of endpoints 10990/373 and 3570/121 of one such open interval. These are restricted line-census extrema for two fixed samples, not a global search theorem. The independent exact physical audit in Section 3 certifies the particular midpoint directly, without relying on the event sweep.

## Scope

We have strengthened the degree-four local theorem to an explicit sparse finite certificate on any sixteen spatial labels with a suitable order, classified its original full model's single binary clause deletions, and provided a concrete real sample where the weakened geometric predicate strictly adds coverage. The unrestricted extremal question H(16,3)∈{11,12} remains open; no finite geometric data here is a twelve-hit witness. 
