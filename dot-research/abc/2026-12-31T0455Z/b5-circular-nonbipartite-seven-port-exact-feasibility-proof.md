# Exact arbitrary signed circular feasibility through seven old ports

This extends b5-circular-nonbipartite-ordered-meeting-obstruction-and-six-port-classification-proof by one old port, in the identical actual disk matched-pair model with arbitrary hidden comparison depth, arbitrary simple old demand H, and any direct permission D. It does not claim a complete classification for n>=8.

## 1. Statement

For every old demand graph on at most seven specified circularly ordered labels, the following are equivalent:

1. H has an actual plane disk signed realization of its exact continuous old pair-sum projection.
2. The ordered-meeting compatibility condition of the six-port theorem passes.
3. H satisfies the local disjunctive crossing-rectangle condition and contains neither of the five-port and six-port forbidden selected-label templates of the preceding theorem in the indicated cyclic orders.

The local disjunction and forbidden templates are exactly those defined and analytically proved necessary in the prior six-port theorem. We reuse those universal proofs; no new necessity assumption is inferred from this finite search. The new seven-port sufficiency is exact by exhaustive certified constructions, rather than a conjecture based on sampling.

The straight-chord split-switch construction alone is still not sufficient for all feasible seven-port graphs. The remaining stocks have a simple additional local construction: **adjacent twins**.

## 2. Consecutive twin expansion lemma (arbitrary number of ports)

Two consecutive original old labels a,b are twins here when they have the same demanded neighborhood outside {a,b}. Call them false twins if a-b is absent and true twins if it is demanded. Deleting b gives the smaller demand H' in its inherited restricted boundary order, with the representative a retaining the common external neighbors.

If H' has any actual boundary realization, then H has one using at most one extra paid pair for false twins and at most two for true twins (only one for true twins when the within-twin direct wire is permitted, apart from any cost to restore other direct permissions).

Proof: make one new copy pair, whose positive copy pole z replaces the entire original old a fan, with its negative mate at the local attachment side of the boundary. Attach both new consecutive old a,b to the negative mate, imposing y_a<=z,y_b<=z. The local geometry is the ordinary boundary old-copy operation, expanded into two adjacent old fans. It can be confined to a tiny half-disk at the old representative; the old exterior boundary segment is replaced by two consecutive old ports. Transfer all original incident wires to the positive copy pole in their cyclic fan order, with no crossings. The negative mate reaches the two adjacent old ports in the small outer sector and is matched to the positive copy pole. If the twins are true, additionally draw their direct demand along a small arc inside the disk between these two adjacent ports, in the sector between their two contacts and the boundary. If this direct link is forbidden, use one extra paid pair on that arc. It has no other contacts. In all cases the small half-disk is wholly interior except at the original and new old boundary points; a cyclic-order-preserving boundary homeomorphism restores the specified actual old positions. No outside graph edge is disturbed.

The old semantics are exact. Every lift of the new graph gives z satisfying H' external inequalities and both twin values <=z, so each has exactly the common external inequalities, plus their own independent pair inequality if true. Conversely if an old vector satisfies H, set z=max(y_a,y_b), which is in the same symmetric range. This gives an admissible H' old vector since the twins have the same external neighbors. Lift it through the original H' realization and use the small copy fan; in the true case the stipulated additional independent pair inequality already holds. Thus no extra constraint has been introduced. This proof uses an actual paired copy and actual local fan rather than identifying adjacent old boundary terminals as a permanent geomtric operation.

The lemma extends independently to an iterative deletion of adjacent true/false twins in larger feasible circular stocks. It makes no assertion about nonconsecutive twin groups, which may not admit the same local boundary fan.

## 3. Full finite seven-port replay

The companion standalone Node replay enumerates every one of the 2^21=2,097,152 simple old demand graphs on the fixed cyclic 7-label order.

* It computes every proper crossing and the local sign alternatives. Exactly 111,409 pass the local disjunction.
* It independently tests the previous universal open-pattern forbidden templates. Among local-pass graphs, exactly 14,330 contain at least one.
* For each local passing graph, construct the pairwise ordered-meeting compatibility clauses on relative crossing signs. The exact Boolean clause solver rejects precisely the 14,330 above, with zero new clause-infeasible examples. Every one of the 97,079 remaining graphs also has no forced strict-order cycle in its first found assignment, checked separately.
* For these 97,079 graphs the replay seeks an exact straight split-switch realization, not only clause satisfiability. It checks the full signed old reachability, no self reaches, and the actual split pole rotations after adding an auxiliary untouched old boundary cycle; the genus-zero Euler condition and a boundary exterior face are explicitly verified. The initial assignments realize 95,301 graphs; alternative assignments realize another 1,673. Thus there are 96,974 actual straight realizations, independently checking 1,827,081 actual wire incidences counted as physical edges across the stocks and 1,390,441 faces.
* The remaining 105 graphs all have at least one consecutive twin pair. This is checked for each individual labeled graph, not simply inferred from its canonical shape. Deleting one twin yields a six-port graph. The replay constructs its exact actual witness from the already verified six-port straight cases or the separate selector-triangle exception. It checks that local witness's reachability and rotation. It then explicitly inserts the new copy pair and (when true twins) the adjacent old link and checks the **expanded seven-port** witness's exact full old projection and actual augmented-sphere rotation. All 105 pass, with 72 false and 33 true twin expansions, 88 distinct cached six-port witnesses, 3,801 physical edges and 2,235 faces across those expanded cases. No residual unresolved stock remains.

For graphs with many flexible crossing signs, the search of straight assignments uses a bounded deterministic set of different exact clause-solver orderings, not all possible signs; accordingly the 105 remaining graphs are called **not certified by this straight search**, not necessarily impossible in the straight model. Their actual twin realizations close the sufficiency independently. A graph rejected by local crossing, forbidden template or necessary ordered compatibility has already been ruled out by prior analytic necessity, not by failure to find a straight witness.

The canonical dihedral list of the 105 remaining labels has 25 representative graph masks, each with its actual twin deletion certificate. The results file includes these exact masks, not merely counts. The replay records the resulting smaller graph mask, true/false flag, new paid number and physical edge/face counts. It exits 0 with the following final count:

    2,097,152 all
    111,409 local-pass
      14,330 universal-pattern forbidden (exactly clause-fail)
      97,079 ordered-compatible and actually feasible
        96,974 straight-certified
           105 twin-certified
             0 unresolved.

The feasibility statements are independent of D because any actual direct links in a construction may be eliminated by the standard local paid old-copy restoration (already geometrically and semantically proved); feasibility alone, not the minimum number of paid pairs, is asserted here.

Together with the previous exact classification for n<=6, this finishes the exact classification through n=7. It does not imply the forbidden template list is complete for larger n.
