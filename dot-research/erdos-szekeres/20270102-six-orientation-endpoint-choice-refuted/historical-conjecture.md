# Status update: REFUTED — see proof.md for the actual counterexample.

# Conjecture: one of six true endpoint-chain transports always admits the nested partner allocation

## Precise conjecture (unproved)

For every finite actual planar stock with strict additive stage scores (a,c,d), a+c+d=0, give each root unit weight in all three roles. Form the three exact critical arc sets M_r from the weighted chain-max mixed differences (for unit weights each nonzero entry equals one and each role is a partial permutation).

Cyclically relabel the stages in any of the three ways, or first perform the real reversal (a,c,d)→(-a,-d,-c) and then cyclically relabel. These six orientations preserve the actual plane degree body up to permuting its coordinates: negate/reorder the shared cuts and reverse each selected increasing chain. The zero-sum condition and interval compatibility are preserved. In the selected orientation refer to role2 as the endpoint role.

For each critical arc e=(D,A) of role2=(d,a), let its actual output root be v_e (a_{v_e}=A) and input root u_e (d_{u_e}=D). Seek an assignment φ of all actual roots to these arc labels with:

1. **Output endpoint domination:** if φ(x)=e then d_x≤d(v_e), a_x≥A. This is actual opposite-role2 comparison to the output root, not necessarily activation at the arc's input D.
2. **Role2 antichain groups:** for each e, G_e=φ^{-1}(e) has no two distinct roots comparable in increasing (d,a) order. Equivalently it is a chain in role2's opposite order.
3. **Nested partner capacity:** for each x∈G_e let H_e(x) be the longest role1=(c,d) increasing chain in G_e starting at x. Define

       c'_e(x)=max(c_x,-a_x-D),
       d'_e(x)=min(D,-A-c'_e(x)).

   Require

       H_e(x) ≤ L_1(c'_e(x),d'_e(x)).

**Conjecture (six-orientation endpoint choice).** At least one orientation admits an assignment satisfying all three conditions, for every actual unit-weight stock.

This is a structural existence conjecture, not the assertion that the direct count is true merely because a solver found many witnesses. Both conditions 1 and 2 alone always admit an assignment by the proved general output endpoint rank transport. The new content is that the assignments can be chosen, in some orientation, to simultaneously satisfy condition 3 without requiring every nonloop to be active at each root's own cut point.

A strictly stronger weighted conjecture uses arbitrary nonnegative real role weights: distribute each root's w2 mass measurably over output-dominating arc mass slots, requiring every slot group to be a role2-antichain and the weighted longest role1 chain starting at each member bounded by the corresponding actual weighted L1(c',d'). A finite piecewise-constant assignment would suffice. This stronger variant has not been established or tested by the unit census below.

## Why this would prove the full unit direct plane count

For every candidate pair of critical arcs e_1=(c_1,d_1) in role1 and e=(D,A) in role2 with d_1≤D, the exact compatible role0 capacity is

    L_0(a_0,c_out),  a_0=max(A,-c_1-D),  c_out=min(c_1,-A-d_1).

For fixed e and any root x with a_x≥A, eligibility in this canonical pair rectangle is exactly c_1≥c'_e(x), d_1≤d'_e(x). Sort the retained role1 arc labels (d_1≤D) by decreasing κ=min(c_1,-A-d_1). Every root's eligible labels form a nested prefix of length L1(c',d'). Along an increasing role1 chain x→y these prefix lengths are nonincreasing, since c and d strictly increase, a=-c-d decreases, and c'=max(c,-a-D) increases. Thus condition 3 is NECESSARY for distinct partner labels along each such chain in a fixed group (all chain members' labels lie in its starting root's prefix).

It is also SUFFICIENT: assign x to the partner label at integer rank H_e(x) within the prefix order. If x→y in role1 then H_e(x)≥H_e(y)+1, so their labels differ. Thus roots in any joint (role2 arc label,role1 partner label) slot are both role2- and role1-incomparable, hence pairwise role0-comparable by the actual strict zero-sum score geometry. They form a single eligible role0 chain within that pair's canonical rectangle. Its cardinality is at most the exact L0 capacity. Consequently summing over all assigned slots and using the proved exact plane critical rainbow volume formula gives n≤Vol D_Π. This is not a perfect-graph assumption or an injection into triples at each root's own cut, the latter already known false.

The weighted variant follows by the same finite interval placement (H_e(x)-w1(x),H_e(x)] and integration of joint slot masses.

## Exact executable formulation and audit scope

For each orientation:

- compute the three weighted increasing-chain rank tables from actual coordinates, and critical mixed differences;
- enumerate each root's permissible output endpoint labels from condition 1;
- assign one label per root;
- reject any group containing a role2-comparable pair;
- for every current group, compute longest role1 chains starting at each root and reject if any condition 3 fails.

These are necessary and sufficient constraints for the endpoint-choice conjecture's finite unit formulation. The last two are hereditary under deleting members of a group; therefore a backtracking labeling search may prune immediately on any violation, with no relaxation error. Conversely a full feasible labeling explicitly supplies every needed partner assignment, by the proof above. A search timeout or cap is an UNKNOWN, not a negative certificate.

The checker uses exact integer coordinates and strict stage comparisons, unit longest-chain dynamic programs, and root bit masks (the sampled n≤23 and fixed n22 banks fit those masks). It tries available labels for a most-constrained unassigned root and tests each group's exact constraints, caching failed/successful group subsets. Loop groups need no repeated partner test: endpoint domination is full activation for a loop and the previously proved all-loop second-stage argument ensures it. A hard 100,000-node bound reports unknown instead of claiming infeasible. It stops at the first feasible orientation, so the census is of existential success, not numbers of feasible orientations. No abstract chirotope or unrealizable rank order is used.

First bank: 30,000 actual unit stocks, sizes 3..23. The first three cyclic directions all fail on 37 of these sampled stocks; at least one of the reversed orientation directions succeeds on each such bank. No cap was reached, no six-direction exhaustive negative occurred, and the maximum explored nodes in one orientation was 10,847. These are finite controls only. The conjecture is chosen for its direct structural implication to the full original count, not its sample success rate.

## Crucial distinction: the corresponding six FIXED-rank assignments already fail

The general endpoint assignment from the previous theorem can be obtained by output-sorted critical arcs and longest ending-chain ranks. Substituting that particular coloring into condition 3 is a convenient sufficient class, but even allowing all six orientations it is not universally successful.

A concrete actual 22-root strict unit bank is

    (a,b)=(21322,96844),(46682,60154),(91959,25777),(34143,87526),
    (38161,42834),(43743,99284),(6474,21425),(57829,37976),
    (60823,88503),(89500,63145),(29397,65152),(72113,45303),
    (98233,25334),(86102,35668),(29698,11526),(76139,25933),
    (37170,13982),(41507,69103),(4941,23502),(74762,46543),
    (38121,80764),(9346,2709).

The original cyclic directions each have at least one exact (slot,root,required H,available L) failure:

    (2,3,4,3), (2,16,2,1), (5,19,3,2).

The reversed directions' failures are:

    role0: (4,1,2,1), (4,8,3,1);
    role1: (3,12,4,3);
    role2: (1,7,3,2), (3,21,3,2).

These rows are independently replayable in the negative control of the preceding endpoint proxy theorem. In contrast, the general assignment checker in THIS packet finds feasible nonfixed assignments for original endpoint role0 (22 nodes) and reversed endpoint role1 (26 nodes). The other four orientations are exactly infeasible in that stronger endpoint-choice model for this stock. Thus the new conjecture is genuinely sharper than the already refuted fixed-rank condition, and flexibility of the output-terminal assignment is essential, not a notation change.

A true six-direction negative would be a new obstruction to this structural route but would NOT itself refute the direct plane-count conjecture: other joint slot assignments could still cover, and the actual plane volume may exceed the number of roots. Conversely a universal proof of the conjecture would give the direct count without any a priori decomposition into rank blocks, forest models, or finite macro types.

## Priority research questions

- Seek an actual stock with minimum size for which all six exact assignment systems are infeasible, not merely one prescribed labeling. Preserve exhaustive negative certificates and exact coordinate banks.
- Understand the exchange structure between possible output-terminal F-chain covers: two covers differ by path rerouting, and nested partner deficits might force comparable terminal shifts in another role.
- Attempt a role-symmetric obstruction argument: if every orientation has an unavoidable violated partner chain, could their witness chains force an impossible cyclic score order or strict zero-sum comparison?
- Generalize from unit to arbitrary positive real widths only with a justified measurable transport, not by assuming integral rounding or copy constructions.

These are genuine new mathematical tasks; the conjecture itself is unproved.