# Exact signed circular feasibility through eight old ports

This extends the exact seven-port theorem b5-circular-nonbipartite-seven-port-exact-feasibility-proof under precisely the same actual matched-polar disk model, arbitrary old graph H, arbitrary hidden comparison depth, and arbitrary direct permission D. The universal local crossing disjunction and forbidden five-/six-port templates are as previously defined and proved. No new universal condition is assumed. The result is exact through eight labels only.

## 1. Statement

For any graph on at most eight prescribed cyclic old labels, exact physical signed disk feasibility is equivalent to

* the local disjunctive crossing-rectangle condition, with
* neither the five-port (F5) nor six-port (F6) forbidden selected-label pattern from the earlier theorem.

Equivalently the ordered-meeting compatibility condition passes. This does not claim that these conditions are sufficient for n>=9. For n=8 there are exactly 1,545,936 feasible labeled graphs among the 2^28=268,435,456 possible demand inventories.

The finite sufficiency proof combines two previously proved local expansion principles (adjacent twins and safe component polygon gluing) with exact straight-switch witnesses. It does not equate failure of a straight-switch search with impossibility.

## 2. Hereditary finite enumeration is exhaustive

The previous seven-port result verified that exactly 97,079 labeled seven-vertex graphs satisfy the complete necessary local/F5/F6 test, and all of those are actually feasible. The local rectangle condition involves four distinct labels and F5,F6 involve five and six respectively; all these conditions are inherited by restricting to an ordered subset. Therefore an eight-port graph satisfies the proposed necessary condition iff **every one of its eight seven-label induced restrictions** satisfies it. Indeed any violating pattern of size <=6 is visible in at least one seven-label restriction, and the reverse implication is immediate from heredity.

Generate all graphs whose restriction to the first seven labels is in the 97,079 list, and all 2^7 possible adjacencies to the eighth label. This gives exactly 12,426,112 distinct candidates; all other eight-label graphs already fail a necessary seven-label restriction. For each generated candidate, test the remaining seven possible vertex deletions against the full seven-port truth table. The implementation precomputes bit-extraction tables on two 14-bit halves of the full 28-bit upper-triangle edge mask. For each deletion the surviving edge positions map in their inherited order to the corresponding relabeled seven-port edge list; the two table outputs OR together give exactly that induced demand mask. No geometric approximation enters the test.

Exactly 1,545,936 candidates pass all eight induced tests. They are precisely the possible graphs under the earlier universal necessary condition. Every other graph is impossible by that condition; no reliance on straight-switch search or the unknown larger-n feasibility problem is placed on those negative cases.

## 3. Actual witnesses for the candidates with adjacent twins

A consecutive twin pair has the same neighborhood outside the pair, either false (their mutual edge absent) or true (present). By the exact consecutive-twin expansion theorem in the prior seven-port proof, if the graph after deleting one twin is feasible, so is the expanded graph. In brief, one local paid copy represents the maximum of the twins' two values and transfers all external wires from the old representative, while the two old ports attach to its negative mate. The true twin case adds one adjacent-pair direct wire or a tiny degenerate matched pair. This preserves actual geometry near that boundary port, and every remaining demand is exactly the required external or within-pair inequality. Direct permissions can be restored by paid local old copies if needed.

Among the eight-port candidates, 1,034,606 have at least one consecutive twin pair (the deterministic first choice is true in 517,303 cases and false in 517,303). Every deletion of one such twin yields an actually feasible seven-port graph by the preceding hereditary test and the seven-port theorem. This gives a complete constructive sufficiency proof for these labeled candidates, not a mere statistical pattern.

## 4. Actual straight-switch certificates on the twin-free candidates

The remaining 511,330 candidates have no consecutive twin. For each, independently build the earlier relative-crossing-sign clause system with its forced ordered-meeting compatibility tests. There are zero clause-infeasible cases, and zero cases with a strictly cyclic precedence requirement in the first found assignment.

The straight-split-switch search checks the exact full signed projection, including no old self-reach and no extra/missing demand. For each successful orientation assignment, the actual paid-pair split rotation is built using a fixed generic rational circle and exact chord intersection parameter order. The augmented exterior old boundary cycle and sphere Euler check confirm actual physical planarity rather than merely a planar literal graph. Exactly 511,289 twin-free graphs are thereby positively certified, with 10,591,423 physical edges and 8,240,039 face counts across these realizers.

The remaining 41 labeled twin-free stocks occur in eight dihedral orbits. The search of alternative signs is finite and bounded for high flexibility, so these are only **not certified by this straight search**, not asserted to be genuinely impossible as straight switches. We give an independent actual geometry construction for all of them below.

## 5. Safe convex local gluing lemma

A chord is safe if it does not cross any H demand properly. Suppose a proper subset T of old labels contains both endpoints of every demanded chord that crosses another demand, and that each consecutive hull side of T in its restricted circular order is safe. Then, if H[T] is realizable in its own disk boundary order, the full H is realizable.

Place all original old labels in strictly convex position. Use the convex polygon spanned by T as the private disk of a smaller realization of H[T], transferring its boundary ports in their restricted order. Every demand outside H[T] has at least one endpoint outside T and is globally uncrossed by the hypothesis on T. Such a chord cannot properly cross any side of the polygon; it also cannot be an interior polygon diagonal, because at least one endpoint lies outside. Thus its open straight chord stays outside the private polygon interior. These remaining chords do not properly cross one another. Draw each of them directly, or use a degenerate paid pair along its chord if direct wiring is forbidden. Open wires of the smaller realization lie strictly inside its private polygon, so the two parts are physically disjoint except for shared old ports. Their exact projections combine to H, since old sources and sinks cannot concatenate a path across two parts as intermediate labels (equivalently their hidden lifts can be chosen independently).

A global rotation certificate can be obtained explicitly: retain the smaller realization's inward fan at each T port as one consecutive block. Any outside incident residual chord at that port lies in one of its two adjacent global boundary gaps ending at the preceding/following T port, since otherwise it would properly enter the polygon via its side; insert the before/after outside darts in those sectors. At each omitted old sort its residual incident chords in the global circular fan order. This is the same geometry as the general local tiling theorem and can be checked by an augmented outer boundary sphere rotation. Unlike a convex-hull argument that ignores physical open wires, the private local realization stays strictly inside the hull.

## 6. All remaining eight-port graphs have safe smaller cores

For each of the eight uncertified orbits choose T to be the endpoint set of **all crossed demand chords**. Every such T has size six or seven. Every T hull side is safe. The residual edges are all globally uncrossed. These facts are verified explicitly for each representative and for its complete set of rotations/reflections. The smaller induced graph H[T] is feasible by the seven-port theorem. The safe gluing lemma therefore suffices analytically.

The companion independent glue replay strengthens the certificate by constructing the actual smaller six- or seven-port witness, copying it into the private polygon's boundary port order, adding all outside residual old edges, and checking the full eight-port exact signed reachability and augmented sphere rotation. It verifies all 96 distinct dihedral images of the eight orbit representatives (including the 41 labeled search-uncertified cases), using 15 cached six-port and 35 cached seven-port actual witnesses. There are 4,827 checked physical edges and 2,647 faces. The output includes each labeled graph mask, exact core endpoint set T, smaller graph mask, residual edge list, used paid count, and rotation check totals. Again no global straight-search assumption is needed.

## 7. Exact final result and replay division

The complete result is

    268,435,456 all eight-label inventories
     12,426,112 generated from feasible first-seven restriction
      1,545,936 pass all eight seven-label restrictions
        1,034,606 adjacent twins (actual expansion proof)
          511,289 actual straight-switch verified
               41 safe smaller-core glued (all 8 orbits verified)
                0 unresolved.

Thus all graphs satisfying the universal necessary condition are feasible at n=8. Necessity of ordered meeting compatibility was proved for all n in the six-port theorem; hence at n=8 it is also equivalent. The 511,330 twin-free graphs were checked independently against its clauses and order requirements, but the feasibility conclusion for twin and glued stocks already implies those conditions by the universal proof.

The companion files use an exhaustive generator/filter and actual straight rotations in exhaustive-replay.js/results.json, and fully independent smaller-witness safe-gluing rotations in glue-replay.js/glue-results.json. Both native runs exit 0. No enumeration through nine old labels is claimed. In particular the result does not establish polynomial-time recognition of arbitrary-depth arbitrary signed boundary demands; it identifies the exact finite classification through eight ports and two useful general constructive reduction principles.
