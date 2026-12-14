# C1: logarithmic depth pricing and forced sphere contacts

This is a single-threshold obstruction for **arbitrary** finite ball witnesses in free three-space, with a sharper outside-only version for comparable radii. No bit bound, supporting variety, or prescribed uncertainty cell is needed.

Write N for the number of labels, 1≤k≤N, H=ceil(log₂(2N)). Let a finite indexed family of open balls B=B(z_B,R_B), R_B>0, have original traces T_B on points p_i and fixed chosen cores C_B⊆T_B with |C_B|≥k. We can take any k members, or the full trace. Suppose the minimum number of original labels hitting the traces is ≥cNH/k for fixed c>0. The following conclusions refer to subfamilies **still requiring logarithmically many labels**, not to all possible added witnesses. Under unrestricted balls on a finite sample one can first pick one representative per required nonempty trace. Labels may repeat.

## 1. A thick-core hitting lemma with arbitrary radii and prices

Give each label i a fixed proxy u_i in three-space. It is enough that for each test B a proxy in B implies i∈T_B. The lemma also works for a subfamily of tests for which just this implication holds. Let w_i≥1. Suppose for each test there exists a possibly different integer L≥0 with

    Σ w_i  ≥ k(L+1),      summing over ||u_i−z_B|| ≤ (1−2^(−L))R_B.

Then the original traces can be hit with O(Σw_i/k) labels. In particular m≥1 proxy labels at depth ≥δR_B in each ball suffice for cost O((N/m)(1+log(1/δ))), by using the lemma with threshold m and weights 1+ceil(log₂(1/δ)) for 0<δ≤1.

**Proof.** Set b_i=min(w_i,k). Use the ordinary half-open dyadic grid at all integer scales on the proxies. Hit every cube containing b-weight at least k/64 by O(Σb_i/k) labels: the distinct nonempty index sets of such cubes form a finite laminar family, so choose one representative of every inclusion-minimal set. Independently sample each label with probability min(1,1000 b_i/k).

For a ball with successful level L use grid side s satisfying R_B≤s<2R_B. The closed ball meets at most 64 such cubes. If any deep label has w_i≥k then we have already hit the ball. Otherwise the deep sum agrees with its b-sum, so in some one cube Q the deep b-weight is ≥k(L+1)/64. Split Q down d=L+3 levels; a descendant has diameter ≤√3·2R_B/2^(L+3)<2^(−L)R_B/2. Thus every descendant containing a deep proxy is wholly inside the open ball. If our initial net missed it, each such descendant contains b-weight <k/64.

At fixed L, call a label active in Q if Q has b-weight ≥k/64 but its depth-d descendant containing the label has b-weight <k/64. The label belongs to such active sets at most d times for fixed L: along its unique dyadic chain the threshold is crossed at most once. Consequently at most 64d Σb_i/k nodes have active weight ≥k/64.

In each such node choose one arbitrary proxy representative of every nonempty active descendant. There are at most 8^d. The traces on these representatives of open balls of *all* radii number ≤(1+8^d)^5 by the ordinary VC bound for lifted affine halfspaces in dimension four. Replace each representative in such a trace by the entire descendant's labels. For the ball above use the **inner** concentric radius (1−2^(−L)/2)R_B. Every descendant containing a deep label is represented in that trace and all labels of all selected descendants are strictly in the original ball, by the diameter bound. Thus it suffices to hit expanded traces of b-weight ≥k(L+1)/64. Each is missed with probability at most exp(−1000(L+1)/64); add one arbitrary label to each missed expanded trace. The expected total repairs cost at most

    (64 Σb_i/k) Σ_{L≥0} (L+3)(1+8^(L+3))^5 exp(−1000(L+1)/64) = O(Σb_i/k).

The series converges because 1000/64>5 log 8 (natural logarithm). This proves the claim. No independence between repair events is used.

## 2. Local mobility forces deep proxy hits

For each i call a segment starting at p_i feasible if **every point on it** stays in all B for which i∈C_B and stays outside all B for which i∉T_B. Membership in T_B outside C_B need not persist. Fix 0<η≤1/4. Consider witnesses B with at least m=⌈αk⌉ core labels admitting some feasible segment of length ≥ηR_B, for any fixed 0<α≤1. The segment directions can vary freely across labels and balls.

For each i choose just one feasible segment of length at least the largest such ηR_B among its qualifying balls, or length zero if there are none. This is possible by finiteness, without taking a supremum over an open cell. Its midpoint is a safe proxy for **all** witnesses. For any qualifying i,B both endpoints belong to B. The squared distance of the midpoint to z_B is at most R_B²−η²R_B²/4 by the parallelogram identity, so the midpoint depth is at least η²R_B/8. Section 1 hits all these witnesses at cost

    O((N/(αk))(1+log(1/η))).

Take η=N^(−δ) with δ>0 sufficiently small depending on c and α. For large N these witnesses cost ≤cNH/(2k). Thus the complementary family still needs ≥cNH/(2k) labels and **each** of its witnesses has fewer than αk mobile core labels. The exceptional labels may differ by witness. No global deletion of an α fraction is asserted.

## 3. Contact geometry at the immobile incidences

Fix a remaining B and any nonmobile i in its core. Put p=p_i, t=ηR_B. For any witness D with i∈C_D or i∉T_D write a_D=||p−z_D||. A near contact means |a_D−R_D|≤t. At least one of the following holds:

1. There is a near contact with R_D<√η R_B.
2. Among at most four near contacts, the convex hull of the following signed unit normals has distance ≤√η from zero:
   * inside core: (p−z_D)/a_D;
   * outside: (z_D−p)/a_D.

Indeed in every unit direction v the segment of length t fails a condition at some s∈(0,t]. Only a near contact can fail by the reverse triangle inequality. If case 1 is absent, a_D≥(√η−η)R_B>0 at every such contact. For an inside failure the signed normal n satisfies

    n·v ≥ (R_D²−a_D²−s²)/(2a_D s) ≥ −t/(2a_D)
        ≥ −√η/[2(1−√η)] ≥ −√η.

For an outside failure entry into the open ball gives instead

    n·v > (a_D²−R_D²+s²)/(2a_D s) ≥ s/(2a_D) > 0.

Thus the maximum signed support in every direction is ≥−√η. For a nearest hull point q≠0, the direction −q/||q|| has maximum support −||q||, giving the claim. Carathéodory in three dimensions uses at most four normals of this finite set. If **outside failures alone** block every length-t direction, the support is positive in every direction; zero lies in the hull exactly, with no small-radius exception because a_D≥R_D>0 for outsiders. The selected four need not strictly surround zero, and the original B need not be among them. Near-contact distances are measured at p, not at a new site.

## 4. Comparable radii: approximating the actual inward direction by outsiders

There is a stronger condition tying the normal of B itself to outsiders. Suppose r≤R_D≤2r for all witnesses. Fix any constant 0<γ<1. With η=N^(−δ) for sufficiently small fixed δ depending on c,α,γ, one can retain a subfamily of cost ≥cNH/(2k) where, in **each** retained B, all but fewer than αk core labels satisfy:

* a_B≥(1−η)R_B;
* the inward unit vector d=(z_B−p)/a_B has distance ≤γ from the nonnegative cone of the outsider inward normals (z_D−p)/a_D for i∉T_D with a_D−R_D≤ηr.

The cone uses the original family, including any removed witnesses. At most three generators suffice for the nearest conic combination, but no bounded coefficient claim follows.

To see this, take a fixed γ/8-net on the unit sphere, of size O(γ^(−2)) by disjoint caps. At each label form the polar cone V of the indicated outsider generators, so v·n≤0 for each. For each net direction choose a maximizer of that direction's dot product over V intersected with the closed unit ball. The proxy p+ηr v is safe for every outsider: near ones have nondecreasing squared distance by the sign, and farther ones cannot be entered by this step. Include also the unmoved proxy. This makes O(1+γ^(−2)) fixed proxy lists, one representative per label per list.

If a_B<(1−η)R_B the original proxy is deep. Otherwise a_B≥R_B/2. Distance of d to the closed finitely generated cone equals max d·v over the indicated polar unit ball: project d to the cone, and use the normalized residual if nonzero (the residual is polar and orthogonal to the projection by the minimizing inequality). If this distance is >γ, a list from a net direction within γ/8 of d gives d·v>3γ/4 by two approximation errors. The squared-distance reduction is at least

    2a_B ηr (3γ/4)−η²r² ≥ γηr²/2

when η≤γ/4. This gives depth ≥γηR_B/16. Thus if at least ⌈αk⌉ labels fail one of the two requirements, one of the fixed lists supplies at least αk divided by the number of lists deep hits. Section 1 and summation over lists give O_γ((N/(αk))(1+log(1/η))) cost. Choosing δ small proves the claim. The standard conic facts here also follow by eliminating a linear dependence from a nonnegative representation until independent generators remain: there are finitely many resulting simplicial closed cones.

By halving removal budgets one may impose §§3 and 4 together in the comparable case, splitting the exceptional-label allowance between the two. None of these conclusions precludes a hard construction with many tightly opposed contacts.
