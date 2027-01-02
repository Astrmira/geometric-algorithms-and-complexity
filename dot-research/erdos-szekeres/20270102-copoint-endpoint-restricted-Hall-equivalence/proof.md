# Stronger fixed-role Hall equivalence using the replaced arc's own actual endpoint

## Statement

Use the actual unit-weight plane critical rainbow triples T(S) of a strict-stage planar stock. The preceding replacement-Hall theorem showed that connecting root x to a triple when replacing e0 by x's actual role0 singleton remains plane-compatible gives |N_S(X)|≥Vol D_Π(X) for every subset X, hence a universal equivalent Hall formulation of the direct count.

There is a strictly more localized graph with the same substock bound. Put F0-order x≤_F y iff a_x≤a_y,c_x≥c_y. For each compatible triple t=(e0,e1,e2), let u(e0),v(e0) be the actual in-root and out-root of the replaced role0 critical arc.

Define two separate bipartite graphs:

- **Output-restricted replacement:** root x is adjacent to t iff replacing e0 by its singleton remains plane-compatible AND x≤_F v(e0).
- **Input-restricted replacement:** use x≤_F u(e0) instead.

Then for each graph separately and EVERY subset X⊂S,

    |N_S(X)|≥Vol D_Π(X).

Consequently universal unit direct count is equivalent to universal root-to-triple injection even in either one of these fixed-role, endpoint-restricted replacement graphs. Requiring BOTH endpoint dominations at once is NOT asserted; that would require the original role0 arc active at the root's own cut and can run into the earlier nonloop obstruction.

Dropping the singleton replacement condition gives two simpler monotone endpoint graphs with the same substock lower bound as an immediate corollary.

## 1. Exact critical arc restriction to a canonical rectangle

Consider any fixed original compatible role1/role2 pair (e1,e2), with its actual canonical role0 cut rectangle R={x∈S:a_x≥a0,c_x≤c0}, as established in the preceding unit pair-cell bijection. Let L0_R be the role0 chain table of this actual restricted stock; for arbitrary s,t,

    L0_R(s,t)=L0_S(max(s,a0),min(t,c0)).

This is immediate from the identical admissible root set in each rectangle.

Every original role0 critical arc satisfying in_0≥a0 and out_0≤c0 has BOTH its actual endpoints in R: positivity implies its in-root's c score is at most out_0, and its out-root's a score is at least in_0, by the previously proved critical endpoint dominance theorem. Hence such arc labels exist as pairs of scores in the restricted stock. Their critical mixed differences in R are identical to those in S: all four inclusive/one-sided rectangle values used by the difference agree when the specified s≥a0,t≤c0 (then the corresponding stricter limits also respect these bounds). This includes a score lying on a canonical boundary. Conversely any restricted-stock critical arc uses two such labels and has the same original mixed difference. Thus its critical arc set is EXACTLY the original e0 arcs compatible with the fixed pair, with no spurious labels or loss from restriction.

## 2. Substock neighborhood theorem with endpoint dominance

Take any subset X and any positive yz degree cell of its own actual plane body, of maximal x-height H_X(y,z)>0. The discrete unit pair-cell bijection in S associates that yz cell to a unique original pair e1,e2, whose canonical rectangle dominates every full-stock plane cut supporting the cell. A role0 chain of H_X(y,z) roots from an actual X witness is therefore inside the real rectangle R of Section 1.

Apply the general output endpoint rank transport to the entire restricted actual stock R with unit weights. For any role0-comparable roots in a chain, their assigned ending-rank slots are distinct; for each assigned arc its actual out-root is above the root in F0. Apply it to the selected H_X chain (the assignment is defined on all R, we merely retain these particular members). We obtain H_X DISTINCT restricted e0 critical labels with output dominance for their respective actual X roots. By Section 1 they are original e0 labels compatible with this same (e1,e2) pair. Each selected X root is inside R, so its singleton replacement is also compatible. Thus these H_X original triple slots belong to the output-restricted neighborhood N_S(X).

The input endpoint rank transport gives the identical argument for the other version, independently (the two matchings need not be the same). Distinct yz cells again have distinct original critical pairs and therefore disjoint original triple slots. Sum the contributions:

    |N_S(X)| ≥ Σ_{y,z} H_X(y,z) = Vol D_Π(X).

No induction or assumption of the conjectured lower count is used in the derivation. Hall's theorem gives the universal equivalence if the direct count holds for all substocks; converse follows from injection cardinality.

## 3. Simpler endpoint-only graph and exact upset capacities

Consider fixed role0 and a right label triple t. In the output-only graph a root x is eligible whenever x≤_F v(e0), regardless of its singleton replacement condition. The stronger graph proved above is contained in this graph, so the same subset inequality holds. The neighborhood is now determined only by the replaced role's endpoint labels.

Each e0 critical arc has a terminal capacity K(e0), the number of plane-compatible partner pairs e1,e2, equivalently the number of right triple labels containing it. For any F0-upset U, the output-only neighborhood consists exactly of all triple labels whose e0 out-root lies in U: if x∈U and x≤_F v then v∈U; conversely if v∈U it is itself an eligible root. Hence the theorem says

    Σ_{e0: v(e0)∈U} K(e0) ≥ Vol D_Π(U)

for every actual F0-upset U. The analogous statement with in-roots is also true.

For arbitrary X, passing to the upward closure ↑_F X keeps the endpoint-only neighborhood unchanged while enlarging its cardinality. Thus Hall for this simpler graph is equivalent to the family of terminal-capacity inequalities

    Σ_{e0: out-root∈U} K(e0) ≥ |U|   for all F0-upsets U,

with a corresponding input variant. This formulation is dual in monotonicity to the pure singleton-replacement graph, whose Hall subsets may be reduced to F0-downsets. No restriction to one arc slot's assigned roots being an antichain is necessary in this endpoint-only count formulation; it merely seeks an injection into the actual K(e0) distinct triple capacities. This differs essentially from the refuted six-direction grouped transport condition.

If one could prove this terminal-upset inequality directly from actual geometry, it would prove the original unit count (and hence the weighted version by safe clone contraction), not just another sufficient class. However our established inequality's right side is Vol D_Π(U), not |U|, so the full U=S case remains the original challenge. This is an exact strengthened structural reduction, not circular proof.

## 4. Exact controls

The checker extends the preceding discrete pair/cell and subset replay by computing the actual restricted-stock critical matrix separately for every original canonical rectangle and verifying equality with its original compatible e0 labels. For every actual root and triple it constructs the output and input endpoint masks, both with and without the singleton replacement test. It then enumerates all nonempty subsets X and verifies all four corresponding neighborhood counts dominate the separately computed actual plane volume of X.

600 actual integer-coordinate unit banks, 2,758 roots, 2,907 original canonical rectangles/restricted critical matrices, 267,164 exact canonical dominance checks, 33,360 actual singleton replacement checks, 40,364 nonempty subsets, 161,456 endpoint-restricted/endpoint-only neighborhood inequalities, substock volume total 227,958, and 400 mixed zero-sum events. Every check passes. The controls do not assert the direct count beyond the proved volume-to-neighborhood comparison.