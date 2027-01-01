# Two global endpoint-class occupancy cuts for the actual six-hull-vertex opposite-gate problem

In the full arbitrary-padding label universe of 54 four-horizontal/four-vertical paths, let B be the 28 paths whose first and last steps differ; let P be the 27 paths whose first step is vertical. In every real stock of convexity at most six whose inner pair lines separate the two opposite outer vertices, in every legal arbitrary-padding label assignment,

    |Q_labels ∩ B| ≤ 24,
    |Q_labels ∩ P| ≤ 22.

By the previously established actual gate symmetry exchanging step colors and reversing the long word, each of the two first-step classes and each of the two last-step classes satisfies the second cut. The first cut is invariant under those symmetries. Restriction to any subset of occupied labels preserves the arbitrary-label event constraints. These are global cuts valid even if many omitted labels outside B or P are present. They are not universal ≤26 or improvements of the current total upper38. At the level of these particular rank-only relaxations, 24 and 22 are feasible respectively (discovery controls, not physical lower witnesses).

## Exact necessary model

For each label z=(z_1,...,z_4) count vertical steps before each horizontal step. All paths stay in the band 1≤Y−X≤5 from (0,3) to (4,7). For any true forward pair x→y, the actual pair event has (i,j)=(X_x+1,Y_y−2) satisfying z_y,i<j≤z_x,i. Enumerate both directions and all these rank cells. This is the correct necessary condition, not an assumed equivalence. Convexity and the property that the two gates separate every inner pair remain true after restricting the stock.

The Boolean formula allows a label to be live or absent. For any two live labels select exactly one rank cell/direction option. Each option implies both endpoints live and its direction. Conversely each direction requires some option of that direction, thus a missing label cannot be incident to a selected edge. For each directed edge and each rank axis use nested threshold variables, setting thresholds 1 and not 5 and identifying the selected rank i or j by the corresponding adjacent positive/negative thresholds.

True forward edges have one common positive projection and form a strict total order on every live stock. Therefore two consecutive true forward edges x→y→z require x→z. For a left-turn triple, i strictly increases from first to second edge; for a right-turn triple, j strictly decreases. These follow from the actual increasing-angle scan: along a left turn the target of the earlier edge has X≥i_earlier, and the later outgoing edge has i_later=X_source+1; the right-turn statement follows by reversing angular chronology and applying the analogous Y update. Direction-guarded threshold implications encode exactly these necessary inequalities; the triple-sign variable is the actual alternating orientation sign.

In actual forward projection order, a left-turn chain lies strictly below its end chord and a right-turn chain strictly above it, sharing only common endpoints. A three-edge chain and a four-edge opposite-turn chain with the same endpoints would give a convex seven-gon. The builder explicitly enumerates all potential chain prefixes of these lengths, with step t rank in [t,4−m+t] on the increasing rank (i or 5−j), retaining prefixes extendable to an endpoint pair with the opposite possible chain length. For every actual path, all its prefixes survive this pruning because its ranks meet the interval and its actual opposite chain witnesses the endpoint condition. Forward-guarded clauses propagate every actual chain to its endpoint flags. Both forbidden opposite flags cannot hold simultaneously. This is the same geometric necessity as the prior complete arbitrary-label rank-only certificates, now with optional live vertices.

## Cardinality implications

For a class A of size N, let b=N−target. Introduce flags F(i,k), 0≤i≤N, 0≤k≤b+1. Set F(i,0) true, F(0,k) false for k>0; impose

    F(i−1,k) → F(i,k),
    F(i−1,k−1) ∧ ¬live(x_i) → F(i,k).

Finally require ¬F(N,b+1). In any real assignment choose each F exactly as the Boolean statement that at least k absent labels occur in the first i entries. All implications hold whenever there are at most b holes. Conversely the implications force F(N,b+1) if more than b holes occur. Thus the two formulas are necessary for ≥25 live (b=3 in B) and ≥23 live (b=4 in P).

The included exact RUP proofs independently derive the empty clause in both formulas. All steps have reverse-unit-propagation witnesses, no non-RUP RAT additions. Run python check.py, requiring only Python standard library and C++17. It regenerates each CNF, checks its SHA-256, unpacks and verifies the raw RUP proof independently, and compares exact proof-record totals. It never trusts an optimizer result.

The gate-label identities, actual color/reversal symmetries and geometric chain necessities are as in the independently audited 38-upper and h1-stability proofs; no new canonical-padding assumptions are introduced.
