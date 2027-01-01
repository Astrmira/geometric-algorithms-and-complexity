# Finite-state guillotine potential: the stronger exact coefficient upper C≤17/182

This supersedes the earlier analytic 2/21 bound, using a small independently verifiable rational potential instead of further ad hoc attachment counting. No optimizer is required to verify it.

**Theorem.** For every disjoint pack P of open sum windows on two physical consecutive-neighbor partitions of m,n≥2 cells, with padded area A=(m+2)(n+2), one has
  P ≤ (17/91) A − 1 + 18/91
    = (17/91) A − 73/91.                              (1)
Consequently the common conic and analytic microscopic generic worst pair-palette coefficient obeys
  1/12 ≤ C ≤ 17/182 = 0.093406593406...
The lower is the separately proved hierarchical triple mixture. This theorem does not determine C.

The proof uses the exact width-debt guillotine decomposition established earlier (positive physical gap expansion), together with elementary neighboring-cell conflicts and four Boolean flags. It is valid for arbitrary positive gaps and not only generic or hierarchical patterns.

## 1. Objective, decomposition and flags

For a guillotine node define A=(m+2)(n+2), S=A/5−1−P, and
  X=A−K S,    K=455/6.
The exact identities of the width-debt theorem give:
- terminal: X as defined;
- unary deletion of an empty outer row or column, reducing padded area by d: X_parent=X_child−(K/5−1)d;
- binary separator of two adjacent rows or columns with b∈{0,1} selected cells: X_parent=X_left+X_right−K(1−b).

We stop at empty-axis, one-axis, or perfect-matching nodes. The construction starts with m,n≥2 and only cuts such nodes, so no 1×1 terminal occurs; empty-axis terminals have other dimension ≥2.

Associate four *guaranteed-blocked-side* bits to a node: top=1, bottom=2, left=4, right=8. A flag means that every selected cell on the immediately adjacent outside row/column, over the corresponding side span, would conflict with some selected cell in this rectangle. Horizontally or vertically adjacent selected cells and opposite-diagonal adjacent selected cells have overlapping real sum windows. We only infer flags using these elementary local exclusions and previously inherited flags; not every actually blocked side needs to be flagged. This conservative choice is crucial: dropping a flag permits more abstract transitions, making the upper valid.

## 2. Terminal state bounds

For empty axis use no flags and P=0.

For a one-row rectangle of length n≥2, horizontal adjacency is forbidden, so P≤ceil(n/2). If below this maximum we may discard all flags and bound P by ceil(n/2)−1. If maximal and n odd, the unique maximal independent pattern is positions 1,3,...,n, and every side is blocked, so all four bits are valid. If maximal and n even, there are precisely these cases:
- starts at first odd position and alternates: top and left blocked, mask 5;
- starts at second even position and alternates: bottom and right blocked, mask 10;
- starts at the first and ends at the last position: exactly one gap of three between successive selected positions, with all other gaps two; both end sides blocked, mask 12. This last case requires n≥4.
Indeed for n=2l with l selected, total available span 2l−1 exceeds minimum gap span 2l−2 by only one. The above masks follow from the exact adjacent and opposite diagonal geometry. Transposing exchanges top↔left and bottom↔right, giving the column masks. These masks may be used even if further geometric constraints happen to block other sides.

For a perfect matching m=n=t≥2, P=t. The t=2 matching must be the main diagonal, all four sides blocked (mask 15). For t≥3 discard all flags. Even infeasible abstract matching patterns are allowed by this terminal upper.

## 3. Finite size quotient (exact, no large-size cutoff)

Reduce every actual nonnegative integer dimension d by
  q(d)=d for d≤5,
  q(d)=6 for even d≥6,
  q(d)=7 for odd d≥7.
The two large categories record parity and a lower bound, not an approximation to the length. In particular
  q(a+1)=q(q(a)+1),
  q(a+b+2)=q(q(a)+q(b)+2)
for all nonnegative dimensions. Thus the quotient state (q(m),q(n),flag mask) combines exactly under each guillotine operation, for all actual sizes with no bound on them.

For each terminal category evaluate the X upper at its smallest possible dimensions, i.e. the category representative. This is a valid upper for all actual larger representatives: with K=455/6, for an empty axis X=(1−K/5)·2(n+2)+K strictly decreases with n; for positive one-axis terminals of any fixed parity and maximal/nonmaximal status, increasing length by 2 increases A by 6 and the P upper by one, hence decreases X by K/5−6>0. For square matching t≥6, X=(1−K/5)(t+2)²+K(1+t) strictly decreases with t there (its increment over even a one-unit increase is negative). Small dimensions are represented exactly. Therefore the finite terminal list bounds every actual terminal.

For a unary row deletion, keep just the opposite outer boundary's flag from the child and discard both perpendicular flags and the newly added empty side flag. The opposite side really is unchanged. Similarly for a column deletion. The actual padded area reduction is orthogonal dimension+2; using its category representative gives a lower bound on this cost, so subtracting (K/5−1)(category+2) is an upper for the parent's X. K/5−1>0.

For a binary row split preserving common width n≥2, the parent top flag is inherited from its upper child (zero if that child is empty), and bottom flag from its lower child, discarding both other flags. If the upper child's bottom and the lower child's top are both guaranteed blocked, then both removed separator rows are blocked by them over the full width, hence b=0 necessarily. Otherwise allow b=1 even when impossible, giving the weaker upper X_parent≤X_left+X_right. Analogously for column split. Thus each quotient transition is a valid upper, with no reliance on the existence of a physical config for every permitted abstract transition.

## 4. Exact rational certificate and independent verifier

Starting with the terminal state list and closing under precisely those unary and binary rules yields 275 reachable quotient states. The supplied potential.json gives an exact rational value V(state) for every one. It satisfies every terminal lower inequality (V≥the terminal X upper), every unary inequality
  V(parent) ≥ V(child) − (K/5−1)(n_category+2),
and every binary inequality
  V(parent) ≥ V(left)+V(right)−K·forced_zero,
where forced_zero equals one precisely when both facing-child flags are present, otherwise zero.

The standard-library checker independently rebuilds the closure, verifies the supplied key set exactly matches it, checks all 52 terminal, 984 unary and 21,276 binary inequalities in fractions.Fraction, and checks max V=15. There are no floating-point predicates or optimizer dependencies in this verification. The largest denominator of the table is six. The terminal monotone formula is additionally tested on arbitrarily larger same-parity representative values; the proof in §3 establishes the whole infinite range. The certificate was discovered by linear programming then rationalized; only the final rational inequalities are used as evidence.

Induct on the actual guillotine tree, carrying its valid guaranteed mask as above. Its quotient state belongs to the closure, and X_node≤V(state) by the appropriate inequality and the exact decomposition identities. Hence X_root≤15. Since
  X=(1−K/5) A + K(1+P),
this rearranges to P≤(1/5−1/K)A−1+15/K. For K=455/6, 1/5−1/K=17/91 and 15/K=18/91, proving (1).

## 5. Why this relaxed grammar reaches exactly this barrier

This is not a proof of C's optimal value; the relaxation discards information about actual selected cells and relative interval widths. It is useful to record an exact reason why merely increasing the size-class cutoff while retaining the same coarse four flags cannot be expected to resolve the remaining gap.

For the present quotient consider terminal states
  A0=(2,1,5), B0=(2,2,15), C0=(1,5,15), D0=(5,1,15).
Their respective forced lower potentials are
  12−2K/5, 16−K/5, 21−K/5, 21−K/5.
The abstract bridge-allowed transitions (all zero penalty) include successively:
  A0+B0 -> (2,5,12);
  C0+(2,5,12) -> (5,5,1);
  (5,5,1)+D0 -> (5,6,4);
  (5,6,4)+D0 -> (5,7,12);
  twice (5,7,12) -> (6,7,0);
  twice (6,7,0) -> (6,7,0).
Here 6,7 represent even/odd large dimensions; axes are chosen as in the exact transition rules and the displayed flags verify that each bridge is abstractly allowed. The first four transitions require V(5,7,12)≥91−6K/5. The last two require V(6,7,0)≥2V(5,7,12) and simultaneously V(6,7,0)≥2V(6,7,0), so V(5,7,12)≤0. Therefore this finite grammar admits no bounded potential of this objective form for K<455/6. The supplied table attains the exact threshold. The primary scientific distinction is that **none** of this constitutes a physical stock lower bound: these abstract transitions relax bridge location and geometric compatibility. To improve the actual C upper further, one must exploit more information, such as boundary projection patterns or genuine simultaneous length inequalities, not merely insist on a better feasibility solver for the same table.

## 6. Transfer, controls, and scope

For a padded size-k motif pair m=n=k−2, equation (1) bounds b(U,V)≤(17/91)k²−73/91. Apply the proven finite motif variational formula and divide appropriately to obtain C≤17/182. Existing exact model universality and finite genericification identify the same C for circle/ellipse, parabola, single hyperbola branch and the analytic microscopic generic jet families. All these consequences use the new proof; the lower 1/12 stays independent.

The good-core constant in the global fixed-oval upper likewise improves to 17/182. The bad-core coefficient remains 1/8, whose difference is 23/728. Thus the preceding centered mass argument gives limsup E/N²≤17/182+(23/728)b with the appropriate exceptional center-pair mass b. For fixed nonellipse analytic Γ, the cut-open stationary argument bounds b≤1−1/(2D_Γ), hence the uniform worst coefficient is at most 1/8−23/(1456D_Γ). This is the exact same geometry and covering derivation with the improved quantitative good-patch bound, not a global C equality.

The checker additionally tests 320 actual rational stock pairs of several gap regimes: ordinary, heterogeneous, superincreasing, and repeated-scale gaps. It constructs exact greedy packs and actual width-debt guillotine trees. At each terminal it checks the real blocked-side mask (or a guaranteed subset), at every internal node it verifies inherited flags on the actual selected cells and any forced-zero bridge, and at all 12,280 actual tree nodes it evaluates the exact excess X against the supplied finite-state potential. Totals: 9,800 physical requests, 4,148 leaves, 4,304 unary and 3,828 binary nodes, 9,748 certified blocked sides. This provides reproducibility controls for the analytic reduction and exact certificate, not an empirical proof of the coefficient.

No external novelty claim. Exact sharp C, general arbitrary analytic-oval coefficient equality, and physical realization of the coarse grammar barrier are not proved.
