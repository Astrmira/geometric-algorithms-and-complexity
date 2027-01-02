# Sharp local three-new orientation certificates: complete physical atlas

## 1. General cyclic-run dichotomy

Let O be at least three fixed distinct planar points in general position and in convex position. Let X be k additional labels. Prescribe a convex cyclic order on O union X extending the original boundary order of O, and the signs of every triple containing at least one O label, as in that oriented convex order. This prescription involves no signs of triples entirely within X.

**Theorem.** The prescribed signs force all O union X into convex position in every real general-position realization if and only if the prescribed cyclic order has no consecutive run of at least three X labels. If there is such a run, both convex and nonconvex realizations with precisely the same prescribed lower-arity signs exist even with the old coordinates fixed as above.

For the positive direction, each vertex in the specified order is incident to at least one boundary edge containing an old endpoint: for old vertices this is immediate, for new vertices it follows from the run-length bound. Every other vertex is strictly on the positive side of that directed edge, because all those orientation signs have been prescribed and the edge includes an old label. Thus every vertex lies on a strict supporting line of the actual stock, proving convexity.

For the negative direction choose an interior label x of a run of three consecutive new labels, with neighbors u,v both new. Construct a strictly convex realization of the specified circular order without x, retaining all old coordinates, by repeatedly inserting a new vertex just outside its designated edge. At every insertion the relative interior of that edge is strictly inside the halfplanes of all other boundary edges. A sufficiently small outward perturbation replaces the selected edge by two strict supporting edges and keeps all other vertices extreme; avoid the finite other lines through two existing points. This gives general position. For the last omitted vertex x, choose a point in the relative interior of the edge uv and take two sufficiently small opposite perturbations, one outward and one inward. Choose this interior point avoiding every line through two other existing vertices: no such distinct line is identical to uv by general position, so only finitely many points of the open edge are excluded. Both small perturbations therefore keep every triple sign except chi(u,x,v), which changes sign. The outward one gives a convex realization in the target order; the inward one lies strictly inside the old polygon without x. The changed triple is all-new, hence none of the prescribed signs change. This proves the dichotomy for fixed old coordinates. It does **not** say that every realization with a long new run admits a local flip at its current coordinates.

## 2. Seven-label specialization and exact four-orbit reduction

For four old labels 0,1,2,3 in positive convex cyclic order and three new labels 4,5,6, there are 120 target oriented convex orders, fixing 0 as the initial label: 6!/3!=120. Permuting new labels and applying old dihedral symmetries (reversing the cyclic order when reflecting, equivalently negating all orientation signs in the relabeling) gives exactly four orbits, distinguished by the multiset and relative placement of new-label counts in the four old gaps:
- all three in one gap (24 orders);
- two in one gap and one in an adjacent gap (48);
- two in one gap and one in the opposite gap (24);
- one in each of three distinct gaps (24).

Representatives respectively are (0,4,5,6,1,2,3), (0,4,5,1,6,2,3), (0,4,5,1,2,6,3), (0,4,1,5,2,6,3). The finite permutation verifier proves coverage and exact orbit sizes, not just counts. Let T be the sorted-triple signs of a target; the four old-only signs are +. The 30 variable candidate signs are those other than the four old-only triples and the all-new triple 456. A signature is a subset of these 30 signs, with the values they have in T. It is **forbidden** if no planar GP nonconvex seven-point stock with old labels in the given cyclic order has those signed values. Equivalently a forbidden signature forces a convex heptagon whenever matched by a real stock. We will show the same complete forbidden families hold in the larger abstract GP/acyclic rank-three sign model. The lower witnesses here allow the physical old quadrilateral's exact coordinates to vary; minimality for an individually fixed old quadrilateral's coordinate-dependent constraints is not claimed.

For orbit 0 there is no forbidden signature whatsoever by the run theorem. An explicit integer realization uses old square (0,0),(100,0),(100,100),(0,100), new (20,-10),(50,-11),(80,-10); changing the middle coordinate to (50,-9) preserves all 34 other triple signs and produces a nonconvex stock. All signs are checked directly.

## 3. Complete minimal difference antichains

For any nonconvex seven-label table M, define D(M) to be the subset of the 30 selected coordinates where M differs from T. Our exact local sign model consists of:
1. Alternating sorted-triple signs with the four old signs fixed positive.
2. The three-term Grassmann–Plücker sign relation at every pivot of every five-set, requiring both signs among the three products.
3. Acyclicity, forbidding the four signed circuit signs all equal.
4. An exact Boolean definition of each nonconvex quartet and the requirement that at least one quartet is nonconvex.

For real general-position stocks, these conditions are necessary for nonconvexity: a non-extreme point is within a triangle of other points by planar Carathéodory, and four-point containment is determined by the four sorted-triple signs. The model allows abstract sign tables; the following exact evidence additionally proves all minimal differences have genuine integer-coordinate witnesses.

For orbits 1,2,3, the complete inclusion-minimal sets D(M) are respectively the 65,35,25 sets in minsets1.json, minsets2.json, minsets3.json. The proof has two independent halves:

* Every stored D is realized by the sign table M and the seven integer coordinates in its paired physical file. All 35 determinants per witness have exactly the claimed strict signs; every table is directly checked for old-order, all GP pivots, acyclicity, and actual nonconvexity. The D's are a strict antichain, with no duplicates or containments.
* Add to the local exact formula, for each listed D, a clause requiring at least one coordinate in D to agree with T. This forbids any candidate whose disagreement contains an entire D. The residual formula is UNSAT. Three independently replayed RUP certificates all1.gz, all2.gz, all3.gz establish that no abstract nonconvex table has disappeared from the coverage. Thus every nonconvex table in the larger abstract class has a disagreement containing a listed D, while every listed D has a physical witness. Together these facts prove exact equality of the minimal-difference families for physical and abstract tables, without assuming all abstract heptagon order types realizable and without searching all order types.

The exact proof checker reconstructs the original Boolean constraints and derived clauses, checks their SHA-256, and verifies all three compressed proof streams (1,492 RUP adds total, no RAT). The floating optimizer in realize.py was merely a discovery tool for finding integer witnesses; final proof uses only exact integer determinants and no optimization tolerance.

## 4. Complete minimal forbidden signatures and sharp nine minimum

A subset S of the candidate coordinates is forbidden exactly when it hits every minimal D. Necessity follows using the genuine physical witness for a missed D, and sufficiency using completeness for every possible abstract no7 table. Consequently the minimum number of prescribed signs forcing convexity, whenever an all-new triple-free certificate exists, is exactly the transversal number of the corresponding D-family. An inclusion-minimal forbidden signature is exactly an inclusion-minimal transversal.

The verifier enumerates all minimal transversals by an elementary induction. Start with {empty}. For each next D, keep each current transversal that hits D, and for each not hitting D insert all sets obtained by adding one element of D. Delete every strict superset of another candidate. This preserves exactly the minimal transversals at every step: any transversal of the enlarged family contains an old minimal transversal, which either already hits D or can be enlarged by one of its selected D elements. Conversely each generated candidate hits all processed edges. Subset-minimization is deterministic exact bitmask arithmetic.

The resulting distributions by signature length are:
| Type | Orders | Minimal differences | 9 | 10 | 11 | 12 | 13 | 14 | Total |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| all in one gap | 24 | empty difference | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| adjacent 2+1 | 48 | 65 | 7 | 45 | 177 | 281 | 118 | 12 | 640 |
| opposite 2+1 | 24 | 35 | 3 | 14 | 42 | 50 | 8 | 0 | 117 |
| three distinct gaps | 24 | 25 | 4 | 18 | 22 | 30 | 20 | 2 | 96 |

In particular each of the 96 nonconsecutive target orders has minimum **nine** prescribed signs (not every inclusion-minimal signature has length nine). Coverage includes all 853 minimal signatures in the three representatives, and every physical lower witness is checked. The signed clauses transfer to all target orders by label permutation and reflection. A gate solver can therefore add any of the 9-literal clauses as a locally sound semantic nogood independent of the all-new triple variable. The three-consecutive orbit demonstrates a genuine failure of inference from all pair rows alone. This is a complete seven-local result, not a bound on the unrestricted global ES(7) problem, and no claim that these local nogoods alone solve every global compatibility configuration.

## Reproduction

Set ES_JOINT_DEP to the previously frozen joint-two packet root if not at its original path, and run `python verify.py`. Python standard library plus a C++17 compiler suffices. All 125 physical witnesses, orbit coverage, three exact abstract proof streams, and the full hypergraph transversal census are verified. Discovery sources require optional open-source scipy and python-sat; they are not needed in final verification.
