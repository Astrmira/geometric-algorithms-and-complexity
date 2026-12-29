# A3 | One interior site destroys every residual-length approximation constant, already on six stations

This separates the exact strictly-convex baseline theorem from its one-interior-site variant. Keep the original all-ordered strict navigation demands and undirected Euclidean edge lengths. U is the unrestricted optimum, C the noncrossing optimum, F the genuinely compulsory edges (those appearing in every feasible graph), and W0 their total length. The previously established one-interior-site result concerns the growth of the *total* ratio C/U with the number of sites. The theorem below is about the **residual** ratio (C−W0)/(U−W0), and is stronger in a different direction: it is unbounded with the number of stations fixed.

**Theorem.** There are rational planar six-site sets, with exactly one interior site and no three collinear, and some distance ties, on which the unique unrestricted optimal graph consists of F plus one chord, yet the residual plane ratio is arbitrarily large. In particular the strictly-convex residual-plane repair guarantee cannot be extended even to a single interior station, even if the nonforced part of the unrestricted optimum is already plane (here just one edge).

**Construction.** For positive ε sufficiently small take

    p0=(0,0),                 p1=(−ε,(2/5)ε²),
    p2=(ε,(2/5)ε²),           p3=(0,1),
    p4=(4/5,2/5),             p5=(ε/5,3).

The convex hull vertices in cyclic order are 0,2,4,5,1; p3 strictly inside. To verify exactly, scale positions by five, evaluate each increasing triple determinant on the listed hull order as a polynomial in ε, and read the first nonzero coefficient in increasing powers. Every sign is positive. The determinant of each oriented hull side with p3 is positive as well. All twenty unordered triple determinants are nonzero for small ε. The companion replay performs these integer-polynomial checks.

For each target, the complete increasing squared-distance order (including the target) is

    0 : 0 < (1,2) < 4 < 3 < 5
    1 : 1 < 0 < 2 < 4 < 3 < 5
    2 : 2 < 0 < 1 < 4 < 3 < 5
    3 : 3 < (0,4) < (1,2) < 5
    4 : 4 < 2 < 0 < 1 < 3 < 5
    5 : 5 < 3 < 4 < 2 < 1 < 0.

Parentheses are genuine equalities, not infinitesimal order choices. For example |03|²=|34|²=1, whereas |13|²=|23|²=1+ε²/5+4ε⁴/25, so both 03 and 34 are forced. At target 5 the squared distances to sites 1 and 2 are below the squared distance to site 0 by positive order-ε² amounts, and the squared distance to site 2 is smaller than that to site 1. These are the comparisons that make the inexpensive cluster link essential for this target.

A row s→t is a disjunction over the incident purchases su with u strictly closer to t than s. An edge is compulsory exactly if one such row is a singleton: if there is no singleton at that edge, buying every other edge still satisfies all rows. Applying this rule to the exact distance-order table gives

    F = {01, 02, 03, 24, 34, 35}.

With F purchased, the only unpaid ordered row is 1→5. Its available responder edges are exactly {12,13,14,15}. Edge 12 has length 2ε and the other three have positive limiting lengths, so the unique unrestricted optimum adds 12.

But both 12 and 14 properly cross the compulsory 03. For 12 this is immediate since it crosses the y-axis at (0,2ε²/5), strictly between 0 and 3; for 14 the same crossing height tends to zero positively, and again lies strictly on 03. Edge 13 crosses no edge of F, verified by signed determinants; F∪{13} itself is noncrossing. Of the two remaining candidates 13 and 15, the former is strictly shorter (the first target-1 distance order). Therefore the unique plane optimum adds 13 instead. It follows that, for all sufficiently small ε>0,

    U−W0 = 2ε,
    C−W0 = sqrt(1+ε²/5+4ε⁴/25),
    (C−W0)/(U−W0) ~ 1/(2ε) → ∞.

No growing-n limit is involved. In contrast, W0→4+2/√5, so the total-weight ratio C/U tends only to (5+2/√5)/(4+2/√5). This is **not** a contradiction to the finite-n upper bound on C/U or to the earlier strictly-convex upper bound.

**Independent exact controls.** The proof's convexity, noncollinearity, crossings and target orders are checked by exact polynomial signs over the integers (first nonzero coefficient at ε=0+). A separate finite checker constructs all 32,768 unordered-edge masks for each of ε=1/10, 1/100, 1/1000 after scaling coordinates by 10K² with K=1/ε. For every graph it evaluates every actual strict demand from squared integer distances and every proper crossing by orientation. It intersects all feasible masks to determine F independently of the symbolic singleton argument. Each bank has exactly 480 feasible masks, 18 plane feasible masks. Integer square-root intervals on all lengths prove strict uniqueness of both optimal masks. The total number of tested masks is 98,304. This finite check is independent of the polynomial sign table and is not substituted for the limiting argument.

**Quantifier limitation.** Ties at target 3 (and also at target 0) are deliberately present, and belong to the original strict-progress model: a tied neighbor is not improving. The long edge 34 is literally compulsory because of such a tie. The argument does not prove unbounded residual ratio under all-distinct target distance orders, nor that every one-interior instance behaves this way. The question of a uniform residual constant in the tie-free one-interior setting remains separately open. The generic all-distinct perturbation preserving a *total* premium does not automatically preserve W0, hence cannot simply be claimed to preserve this residual divergence.