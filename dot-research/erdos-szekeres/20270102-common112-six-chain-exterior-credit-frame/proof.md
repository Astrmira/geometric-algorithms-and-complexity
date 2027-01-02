# Six-chain endpoint-credit route to W(b): finite physical frame criterion (conditional)

This is a new candidate route to the exact full common-(1,1,2) count W(b)=6b-5 for the real GP stock with third angular-direction maximum b and true maximum convex cardinality b+2. It is **not a completed W upper bound**. The counting/finite-frame reduction below is proven. Its boundary-credit inequality is conjectural; the supplemental controls encourage it but do not prove it.

## 1. Exterior count and internal chain width

Write H for strict dominance in the real affine (x,t=y-hx) coordinates. Let I be the set of actual H-internal vertices, those having both an H predecessor and an H successor. Let M be actual H-minimal vertices with an H successor; T actual H-maximal vertices with an H predecessor; Z actual H-isolated vertices. These four sets partition the stock. Put O=|M|+|T|+|Z|, the number of noninternal vertices.

Both M and T are H-antichains, so all their increasing-x comparisons are LM, not H. Any ordinary LM cup of length three in M would append an H edge from its last vertex, giving ordinary cup length four; impossible. Its LM cap length is at most three by the second angular-direction bound. Therefore |M|<=binomial(5,2)=10. For T the cap length is at most two (an H edge into its last endpoint followed by the reversed three LM-cap edges would violate the actual second-direction bound three), cup length at most three, hence |T|<=10. Each of M union Z and T union Z is H-antichain, on which ordinary cup and cap lengths <=3 imply size <=binomial(6,3)=20. Thus with Z used also for its cardinality,

    O <= 20+|Z|,    O <= 40-|Z|,
    O <=30.

Every H-antichain in I has ordinary LM cup AND cap length <=2 by the same two directional extensions (its rightmost endpoint has both an H predecessor and successor). Hence width(I)<=6. Any H-chain of internal vertices may be extended by one actual predecessor of its first point and one actual successor of its last; if it contains L vertices its total extended H length is L+1<=b, giving L<=b-1. By Dilworth's theorem I is a union of k disjoint H chains with k=width(I). If k<=5, we obtain

    n=|I|+O <= 5(b-1)+30 =5b+25 <=6b-5  for b>=30.

This is an unconditional W upper bound for the internal-width<=5 subclass at b>=30. Empty I is harmless. Thus only k=6 needs attention for large b.

## 2. Exact charge inequality for any chosen six-chain cover

For actual weak H comparable s<=_H t define the full direct short reward

    E(s,t)=max(c_s+m_t,Q(s,t)-2,0).

For a zero H prefix s=t the Q witness is just ordinary lower cup and LM upper tail with common endpoints; if they degenerate to two identical one-edge sides, their contributed size two is still within b+2. More generally any strict upper cap and lower cup with common endpoints form the genuine convex polygon; a zero-edge prefix cannot create a forbidden fictitious object. The rank witness when s=t has the reversed M cap into s followed by the L cup out of s, valid in the third angular window. Hence the usual physical score inequalities H(s,t)+E(s,t)<=b are valid also for equality (or one may restrict propagated witness maximizers to strict outer H pairs and use the valid weak score as an auxiliary lower bound).

Define the actual propagated short credit on a weak H pair p<=_H q by

    Ehat_P(p,q)=max_{r<=_H p,q<=_H s}
        (H_P(r,p)+H_P(q,s)+E_P(r,s)).

The full range includes weak equality extensions. By actual concatenation through H_P(p,q) and rank/polygon bounds at r,s,

    H_P(p,q)+Ehat_P(p,q)<=b.

Take a partition of I into six actual H chains. Let p_i,q_i be the first and last physical vertices of chain i, L_i its vertex count (possibly L_i=1, p_i=q_i). Since L_i-1<=H_P(p_i,q_i),

    sum_i L_i + sum_i Ehat_P(p_i,q_i) <=6(b+1).

Consequently the following is sufficient for the desired exact n upper bound:

    EXISTENCE of a six-chain cover with
    sum_i Ehat_P(p_i,q_i) >= O+11.                 (C)

Indeed n=O+sum L_i <=6(b+1)+O-(O+11)=6b-5. This is a direct counting route, independent of an adaptive six-vertex deletion.

We do NOT currently claim (C) for every stock or every minimum chain cover. The existence quantifier suffices; one arbitrary cover whose propagated credit sum is too small would not disprove (C). A stock with n>6b-5 would necessarily have credit sum <O+11 on EVERY six-chain cover, by the preceding proven inequality. That contrapositive is useful in searching for a finite necessary obstruction.

## 3. Genuine short physical boundary frame on at most 48 vertices

Suppose k=6 and take any six-chain cover. Choose an actual H-antichain A of six internal vertices (exists by the definition of width). Every chain of the cover contains exactly one a_i in A since it can contain at most one and the cover has exactly six chains. For each chain retain the original physical labels p_i,a_i,q_i, identifying equalities rather than copying points. Retain ALL the O exterior physical points M union T union Z. Let B be the induced real GP stock of these at most O+18<=48 distinct vertices.

Every originally exterior point remains exterior under restriction: no new H comparisons can arise. Every retained original internal point is still H-internal in B. Indeed take a real H-minimal ancestor and real H-maximal successor in the original finite H order (both are exterior and retained); transitivity gives their direct strict H comparisons to this internal point. Hence B has exactly O exterior points. Its remaining labels form six disjoint H chains of sizes one, two or three, with the six a_i still a true antichain. All short directional bounds (ordinary cup<=3, second direction<=3, H/L cup<=1,M cap<=2) are inherited. The restricted frame can have a DIFFERENT b and convex maximum, so one must not demand that its own convex maximum equal its own rank plus two.

Compute H, c,m,Q,Ehat on the actual restricted B stock. By restriction monotonicity of every actual longest-chain and short-witness quantity,

    Ehat_B(p_i,q_i)<=Ehat_P(p_i,q_i).

In particular if this compressed frame satisfies

    sum_i Ehat_B(p_i,q_i) >= O+11,                 (F)

then the original cover already proves n<=6b-5 by (C). Thus a universal theorem proving (F) on all eligible finite frames would prove W for b>=30. More generally it suffices to prove (F) on the frame of one suitable cover of each possible stock, rather than every arbitrary cover. A hypothetical original oversized stock makes EVERY such induced frame of every cover fail (F), since even the original full Ehat sum would be deficient. This direction is rigorous; a frame failing (F) would NOT establish a real oversized stock or disprove W, because discarded interior vertices might strengthen the full propagated rewards or another cover may work.

The frame inequality is wholly finite in the sense of the geometric orientation model: at most 48 points, known six path-membership roles and true H comparisons, exact short rank/convex rewards on the frame. There is no remaining long b-dependent path length. One could encode necessary sector/triple signs as in the previous two-pair certificates and eliminate all relevant cases, but the size and assumptions need investigation; mere satisfiability would not be physical realizability.

## 4. Optional noncrossing-cover restriction

There always exists a six-chain cover whose actual H polygonal paths are pairwise geometrically disjoint. Choose a six-chain cover minimizing the sum of Euclidean lengths of its consecutive-edge segments (finite choice set). If two segments p->p', q->q' in different chains have a proper crossing c, both are strictly H comparisons. Hence p<_H q' and q<_H p' by coordinatewise comparison via c, and exchanging their suffixes using these two actual H edges gives another six-chain partition of exactly the same internal vertices. The total Euclidean length strictly decreases by triangle inequalities through c: the strictness holds since crossing segments are noncollinear, and each new chord replaces its two legs through c. GP and pairwise distinct physical chain labels exclude endpoint-in-edge contacts and collinear overlaps. A zero-segment singleton can only meet another chain at a forbidden interior collinearity or shared label. Thus no physical meeting is possible in the minimizing cover.

If useful, choose this cover in Section 3. For incomparable starts p_i,p_j, their increasing-x order agrees with that of the antichain points a_i,a_j, otherwise the two x-increasing dominance paths between the two antichain endpoints intersect. The same holds for incomparable terminal labels q_i,q_j. These are genuine necessary conditions on the finite frame. We do NOT infer that the straight chords obtained by replacing intermediate original paths with direct retained frame edges are themselves noncrossing when their immediate endpoints are comparable; the original noncrossing paths may bend. Nor do we claim that a rearrangement of abstract frame path roles can automatically extend to a cover of all discarded physical vertices.

A proof of (F) for the finite-frame hypotheses with these necessary endpoint-order restrictions would be sufficient for W, because this min-length cover is always available. The optimum-credit cover and minimum-Euclidean-length cover need not be the same; if a future proof uses a special optimum it must retain those exact hypotheses instead.

## 5. Boundary-credit conjecture and evidence status

**Conjecture (six-lane exterior credit).** Among suitable six-chain covers of a genuine stock, at least one obeys (C) (and preferably (F) already for its short physical frame). Stronger finite versions with every noncrossing frame are natural falsifiable candidates. This is a specific cross-domain geometric boundary-transport question, not merely a restatement of the original open count. It decouples the arbitrarily long interior into six H-chain capacities and asks how the actual exterior vertices force enough total rank/polygon reward across these lanes.

Controls on actual canonical/hybrid equality families yield O+11 exactly; actual phase family has credit excess five in the best found covers, although simple direct exterior-endpoint promotions frequently already give equality. The large actual substock search retained 12,000 deterministic masks of canonical/hybrid/phase families, with 4,029 resulting internal-width-six stocks (3,147 have their own convex maximum equal to their own rank plus two). A successful cover sum >=O+11 was found for each. One initial choice of cover failed by one on a stock whose own convex maximum was rank plus THREE; reselecting yielded credit surplus one. Thus unqualified all-cover statements are not established, and a general theorem must handle correct selection/scope. An independent 12,000-mask short-frame control found 3,740 strictly smaller frames, all meeting (F), including exact gap-zero frames. These are authentic stock controls, not exhaustive geometric frame proof.

The key next work is either a genuine finite counterframe/stock with every available choice deficient (not just one poorly chosen cover), or an actual exterior charging theorem. Rank endpoint credits alone do not always suffice (the canonical equality family can miss three), so the polygon short common-endpoint reward is essential. The previous general common-offset breakthrough and at-most-twelve deletion are independent proven results; the present route may reach the original count without the remaining six-deletion theorem.
