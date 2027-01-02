# One guarded exact formula proves binary pair-capacity for 22 rare-label deletion stocks

## 1. Statement

Let S be the first actual integer 32-point general-position, six-hull, opposite-gate, no-heptagon stock in the previous joint-two certificate. Its original labels are 0,...,31; its hull is 0,...,5 in positive order, and gate vertices are 0 and 3. Fix original label 28 removed, and additionally remove p from the following 22-element set:
{6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,24,25,27,29,30}.

For each p, the file cut-rows.json specifies one or more remaining old unordered pairs in original labeling. Let the color of a candidate new one-point row x be the product of its sorted old-pair orientation signs on these selected pairs. For every acyclic uniform rank-three GP abstract extension of the fixed surviving 30-label order type by two new labels, preserving the old hull and opposite gate and avoiding convex seven-subsets, those two colors differ. In particular this holds for every real planar extension, with no restriction to any fixed old representative embedding.

Consequently each of the 22 surviving fixed old order types has maximum allowable new-point count exactly two under the same hull/gate/no7 requirements, even when more than two new points could be freely chosen at once. Indeed any three-new extension would restrict to three valid pairs, whose colors would be pairwise distinct in a two-color set. The lower bound of two is the original actual stock obtained by restoring the deleted points p and 28, already an exact no7, general-position gate stock. The three further possible second deletions p=23,26,31 are not covered by this theorem; no conclusion for them is asserted.

This is fixed-stock order-type saturation, not a general bound on arbitrary 30-point stocks or ES(7).

## 2. Parametric formula construction, rather than 22 disjoint searches

Start with 31 common old labels (all originals except 28), using their inherited signed table. Index them increasingly as 0,...,30, and let the two possible new labels be 31,32. Introduce exactly-one Boolean deletion variables D_p for the 22 available second-deletion original labels (converted to common-label indices). The formula contains all orientation sign variables involving the two new labels. Once D_p is true, it is interpreted only on the 30 active old labels.

For each constraint whose old participants W must survive, guard it by the disjunction of D_i for their possible deletion labels i. Auxiliary exact sign-product truth tables and bad-quartet truth tables can remain unguarded, because once active signs have been chosen the inactive sign variables have arbitrary values and all these definitions always admit the corresponding auxiliary values.

### One-new full old rows

For any active old pivot i, we use a reference old hull label u other than i. This exists and cannot be selected for removal. The 29 remaining common old pivot rays are reoriented into a common half-plane using their chi(i,u,j) signs, and sorted by strict order of the reoriented ray comparisons (explicitly checked with all pairs). Uniform rank-two Grassmann-Plücker for the contraction requires the signs of a new ray relative to this list to be a prefix/suffix pattern, according to its side of the reference ray. The earlier joint-two theorem establishes the exact two-clause adjacent-order encoding. In the common list, the active adjacency constraints are precisely:
* originally adjacent old labels, guarded by deletion of either endpoint or pivot;
* originally two apart, activated only if the single intervening old label m is the deleted one. Then pivot and endpoints are automatically active, because all differ from m.

No active adjacency is missed, since exactly one removal occurs. The latter are the 2,536 bypass clauses; their necessity is simply the same row monotonicity after skipping the deleted label. Inactive pivot and inactive endpoints do not constrain the true active table.

### Mixed GP reference, acyclicity, and gates

For each five-set using the persistent reference old label 0 and exactly two new labels, impose the previously proved full reference-GP criterion at the four nonreference pivots, guarded by involved deletable old labels. Old-only and one-new GP are already inherited/monotone. The exact reference-GP theorem from the joint-two packet then supplies full GP on every active five-set. Every four-circuit with at least one new label is guarded by any deleted old participant; all active signed four-circuits must contain both signs. Hull boundary halfplane constraints for the two new points involve only the six fixed hull labels, and opposite gate equalities for mixed inner pairs are guarded only when a participating old inner point is absent.

### No7

For each old subset W of size 5 or 6 in convex position in the common fixed old table, and each new subset Y of size 2 or 1 respectively, require at least one nonconvex quartet of W union Y containing a new point, unless an old label of W is deleted. An active old subset is convex exactly when the same set is convex in the common order type; the deleted label outside the subset cannot alter its orientations. Any old-only nonconvex quartet already invalidates convexity, so considering only the convex W is complete. The exact deterministic four-point truth tables define nonconvexity by the signed circuit type. This is the same actual no7 constraint as previously, with activation guards.

### Color equality assertion

For selected D_p the formula additionally asserts equal binary colors for new labels 31,32; i.e. the product over all selected signs of both labels is positive. Each selected old pair survives p by construction; the exact product sign is coded with its truth table. This assertion is activated only by D_p. The file cut-rows.json indexes selected pairs in the original stock labels and the compiler converts them to the common labels.

Hence every counterexample to the theorem gives a satisfying assignment of the one common formula: choose its D_p, fill active signs with the counterexample, assign inactive signs arbitrarily, and extend all deterministic auxiliary definitions. Conversely on each selected D_p all relevant active constraints assert exactly the earlier abstract extension conditions and the corresponding color equality. No row for an inactive deleted label is used as a physical constraint.

## 3. Exact axiom/selector and certificate data

The complete formula has 13,149 variables, 156,152 clauses. Its exact SHA-256 is c67c7bb3a2573e4fe0afb63554de4bc0acbfdb1db5883244e50e5369072722b1. The exact restoration controls instantiate the known original true 32 sign table for each of the 22 deletion selectors, with arbitrary signs on inactive coincident labels and exact values of all products and four-circuit predicates. For each restoration assignment exactly the selected color-equality clause fails; every remaining clause satisfies. In particular the encoding does not reject the known physically attainable restoration for unrelated reasons.

The original pure-RUP proof stream is retained in the discovery directory (41,086,204 raw bytes; compression 9,153,809 bytes), SHA-256 of raw stream 1373fb667ca0115d383c1bde3f3ed50a732f60dc60e9dce2add44a50aeb63ea3. Exact dependency extraction verifies all 222,156 RUP additions, no RAT, and preserves 83,130 RUP additions plus 72,496 original clauses. Original clause indices are stored as a compressed bitset over the deterministic full formula and the compact proof contains no deletions. The untrusted extractor source is included but is unnecessary for the final proof: the verifier reconstructs the full formula, selects original clauses by the exact bitset, checks hashes, and independently checks every compact RUP step. An UNSAT proof from a subset of the full formula's clauses proves full UNSAT. No external SAT solver is required, no unknown formulas are counted as excluded.

Run `python check.py` with standard Python and g++ C++17, using ES_JOINT_DEP for the verified joint-two dependency if needed. The compact verification is deliberately unbounded by discovery time; resource-constrained systems should allow sufficient time. All proof and formula hashes appear in final-meta.json. The original full stream, uncompressed CNF, and dependency-extraction log are retained separately in the discovery directory.
