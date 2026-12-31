# Seventeen further exact five-low mask-orbit exclusions by pure unit propagation

Scope: the previous full five-low raw inventory has 185 symmetry orbits representing 451 surviving labelled masks. Prior independent geometric propagation excluded 86 orbits/226 masks; case63 was subsequently excluded by two independently checked certificates (one orbit/two masks). This packet tests exactly the remaining 98 orbits/223 masks. The newly certified conflicts cover seventeen orbits and thirty-four raw masks. After all these scoped exclusions, 104/185 orbits and 262/451 masks are excluded; 81/185 orbits and 189/451 raw masks remain open under this particular approach. This is NOT unrestricted free H(16,3) closure, nor a statement any of the remaining masks is geometrically realizable.

## 1. Important audited degree correction

The earlier case63 explicitly had each low label degree seven; this does not generalize to all five-low orbits. The common necessary CNF here only imposes 5≤deg(v)≤7 on low labels 0..4, and deg(v)≥8 on the other labels. Every case adds its exact 65 raw row units (10 low-low pairs, 55 low-high pairs), which fix all actual low degrees. The 98 representatives have 490 low-degree entries, of which 8 have degree six and 482 degree seven (none degree five in this residual, but no artificial equality is imposed). An initial discovery attempt reused the case63 degree=7 for all cases; its five apparent zero-decision conflicts were invalid and are not included here. All five show no conflict after the correct common degree bounds. The previously checked case63 itself is unaffected.

Input high-masks.b64 and low-reps.json reproduce the previous raw five-low inventory, not an injected list of derived facts. Canonical grouping is first by the low-graph representative, then by the minimum sorted multiset of high-label adjacency signatures over all automorphisms of that representative. Every high-label permutation is captured by the multiset, and only these symmetry operations are used. The independent verifier reconstructs all 185 keys in deterministic input insertion order, checks exactly 98 intended distinct case IDs, confirms each representative's raw rows and orbit size, and computes its exact low degrees. No prior propagated per-mask facts, candidate partition prunings, or oriented-matroid realization assumptions are imported.

## 2. Fixed necessary common CNF

The variables and clauses are the independent full25 generator of the earlier case63 packet, with the corrected low-degree bounds, no raw-mask units built in, and no lazy GP constraints. All are necessary for a hypothetical convex affine-GP norm-lift no-generalized-safe-five stock, as follows:

- E is the actual generalized separated pair / true exposed edge. A is an exact generalized triple cap. T is an actual triangular face. Q is an actual tetrahedral facet. Every five-set must contain a cap triple under the no-safe-five hypothesis, and no five-set can contain all ten true triangular faces under the already established actual prime reduction. A triple cap has at least two true edges, and T iff A and all three true edges.
- Actual triangular face stars have exactly two tetrahedral facets. The encoded at-most-two Q extension constraint and every T implying at least two of its Q extensions are exact necessary conditions. Prime Q iff all four T triangles real.
- A missing pair has at most three indispensable repair middles, exactly the cap triples A(e+x). The core is a true exposed face; two middles form true E, and three form true T plus the two corresponding actual Q facets. A true edge has at least three incident real triangles. Every pair's common-nonneighbor indicators are exactly conjunctions of its two absent edges; at most five such labels and any three of them must be cap (the no-safe-five set consisting of those labels and the two original endpoints). The indicator/cardinality encodings are exact.
- The true vertex link is a triangulated 2-sphere, so incident T and Q counts equal 3deg(v)−6 and 2deg(v)−4 respectively. This is encoded by adding respectively three/two copies of each negated E and equating total to 39/26; copies are constrained to be precisely those negations. Guarded sequential counters are used only as existential extensions of the indicated cardinalities.
- Every six-set has unique affine Radon dependence because rank-five minors never vanish. Convexity rules out 1+5 sides. Enumerate all 15 2+4 and 10 unordered 3+3 partitions, without pruning. Under a selected partition the relative determinant signs are precisely the cofactor signs XOR omission parity. The 25 selector possibilities cover every actual partition; their implications force the actual pair-side E false, every triple A containing that pair plus a label outside the six-set false, or both 3+3 side A false. A candidate Q is excluded whenever its complementary pair in the six-set is on the same side of the Radon dependence. These implications are necessary by convex hull intersection and signed height balance respectively.
- Reverse witnesses for noncaps/pairs/facets are necessary as well. For a pair or triple not separable, an intersecting convex-hull representation has a conformal minimal dependent signed support, whose one side lies in the pair/triple and the other in its complement. Convexity eliminates singleton sides and GP makes the support size six. Hence every false E requires some selected 2+4 pair-side circuit, and false A requires at least one selected conformal pair-side circuit or 3+3 side witness (not necessarily a unique witness). A false Q means there are two outside points on strictly opposite sides of its affine hyperplane, as all rank-five determinants are nonzero. For that pair plus Q, the affine cofactor signs of those two points are the same; hence one of the enumerated Q-forbidding partitions must exist.

These are only necessary constraints on actual physical GP convex norm lifts, not a sufficient characterization. Ordinary-ball no-safe-five implies generalized-cap no-safe-five, so impossibility also excludes the ordinary stock in the stated raw orbit. No SAT solver, no abstract full chirotope model, no Grassmann–Plücker clause, no learned clause, and no arbitrary orientation-gauge assumption is used for the discoveries or proof.

Common DIMACS base uses 757710 variables, 6137899 clauses, 18468879 literal occurrences. Clause body SHA-256 76d2f7c18f8ea7a4edb56fef483ef4361c7472a914ac9ecc28e62dcfe1d396a5. Including the exact header, SHA-256 18cae1b08e13ea95412eb350802cf3b85244fa32876da19c381ff14cb1c07067. All clause indexes are zero-based relative to this common body. PySAT 1.9.dev28 is used only to generate deterministic sequential counter clauses, not to solve.

## 3. Exact proof certificates and independently checked results

For each case the discovery code initializes all 65 raw E row units, then repeatedly propagates unit clauses by a complete explicit occurrence index. Once a clause is falsified, it recursively retains only predecessor unit assignments needed to falsify the conflict, and places those witnesses in original assignment order. A witness pair (lit,w) with w≥0 is an original common CNF clause index; w<0 refers to raw input unit number −1−w. Every non-input witness clause contains lit and all other literals were previously falsified. The final clause is all false. This is an exact purely elementary certificate of unsatisfiability of the necessary geometric constraints conditional on those exact rows.

The separate verifier does not run the discovery's occurrence-indexed propagation or any solver. It reads only these trimmed certificates, regenerates the entire fixed base body and exact header hashes, retains just the 652 distinct original indices appearing in proofs, independently reconstructs each orbit and raw assumptions from original data, and checks each literal and conflicting clause with sparse assignment maps. It validates all 1,985 unit witnesses for all seventeen cases. It ran filelessly in roughly 22 seconds for regeneration and exited 0.

| Case ID | Raw masks in orbit | Trimmed unit witnesses |
|---:|---:|---:|
|41|3|102|
|121|2|117|
|125|2|107|
|127|2|114|
|129|2|116|
|130|2|113|
|131|2|108|
|132|2|108|
|141|2|106|
|147|2|106|
|150|2|113|
|160|2|116|
|163|2|113|
|165|2|116|
|168|2|114|
|170|2|108|
|172|1|208|

All seventeen closed representatives in fact have five low labels each of degree seven, verified from raw rows rather than presumed. Other test cases did not close under this particular unit propagation. The result archive contains the exact certificate lists and pass summary for all 98, canonical JSON 60620 bytes SHA f8a87e905b5977c8319702022817ceeb99144368eedaae2124f2bc8f9b721a96. The proof of each closure is complete independent of any later strengthening, but a "no conflict" status is not a realizability result and does not establish all residuals are genuinely open mathematical instances.
