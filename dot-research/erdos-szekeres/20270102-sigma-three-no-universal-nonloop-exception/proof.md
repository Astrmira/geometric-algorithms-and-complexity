# Sigma three without universals, when the unique exception contains a nonloop

## Theorem

Let S be a nonempty finite stage-generic pair-consistent three-order stock. Assume no role has a universal loop and sigma=J−Σg+2=3. Its three extreme lines are disjoint and exhaust all counted boxes except one B. If B contains a nonloop, then the full count inequality J≥n holds, at every n and without minimum-counterexample assumptions.

This is a proper new subcase of sigma three, not a proof of the entire sigma-three class. We also classify the possible exceptional configurations: in all no-universal sigma-three stocks each role's loop bank has exactly two roots; B contains at most one nonloop; if B is loop-only, it is one of the all-min-output or all-max-input triples. The loop-only exceptional branch is not resolved here.

## 1. Loop-bank and extra-box classification

Write I_r,O_r for maximal-input and minimal-output loops; they are distinct in each of the three roles. The three lines fixing I_{r+1},O_{r−1} and varying role r are disjoint and have Σg triples in their union. All such triples count by the actual extreme root witness proof. With sigma=3 there is exactly one further box B.

Let m_r be the loop counts. The loop-skeleton homology bounds proved earlier yield
   sigma ≥ Σ_r (m_r−1)(m_{r+1}−1) − 1
(the stronger version includes nonnegative disconnected-link and cube terms). Because nonuniversal banks have m_r≥2, if one were ≥3 the sum would be at least five, hence sigma≥4. Thus m_r=2, and the only loops are O_r,I_r.

For any nonloop there exists a same-role dominating loop, with greater/equal input and smaller/equal output, by F-maximality. Replacing the arc by that loop in a counted box preserves both witnesses and overlaps. If B had three nonloops, replacing one would give a different box with two nonloops, impossible on any extreme line. If B had exactly two nonloops, replace either by a dominating loop. The resulting box must be the line of the remaining nonloop. For example if those roles are r,r+1, the remaining fixed role r−1 must equal O_{r−1} in the first line, I_{r−1} in the second. The coordinate has not changed in either replacement, contradiction. Rotate or interchange to cover any pair. Thus B has at most one nonloop.

The six loop-only boxes on the three lines are precisely all triples of the two extreme loop labels except the all-O and all-I triples. If B is loop-only it must be one of those two. Otherwise all loop-only boxes are exactly the six nonconstant triples.

## 2. The three raw extreme memberships partition the roots

Assume henceforth B has one nonloop e in role s. For each r put
   X_r={x : I_{r+1},O_{r−1} are both raw active at x}.
Every root has an active loop in every role: choose an F-maximal dominator. Any raw loop triple at that root is counted, hence one of the six loop-only line boxes. Thus the X_r cover.

As in the no-universal sigma-two line theorem, these sets are disjoint, and the proof only needs the six loop-only boxes. Indeed suppose x∈X_r∩X_{r+1}, so O_r,I_{r+1},O_{r−1},I_{r−1} are active at x. If I_r were active then the raw all-I loop triple would be counted; if O_{r+1} were active then all-O would be counted. Therefore both are inactive. Since I_r has maximum input and O_{r+1} minimum output this requires
   x_{r+1}<out(I_r),  x_{r+1}>in(O_{r+1}).
The complete separation of consecutive loop banks proven earlier gives out(I_r)≤in(O_{r+1}); it follows directly by applying both F-maximality conditions and pair consistency to a hypothetical reverse shared-stage comparison. This contradiction proves disjointness.

## 3. Which wrong-role ordinary comparisons can occur?

Take two roots x,y∈X_r ordinarily comparable in t≠r, orient x→y in role t. Their raw active sets in each other role are nested by F-comparability, so choose common arcs. In particular use the fixed anchor in the third role supplied by X_r, and choose a common loop in role r. The spanning role-t rectangle has rank≥2; each of its arcs gives an actual counted box with the two common arcs, with source y and target x.

If t=r+1, our fixed third arc is O_{r−1}. The line t itself is excluded by this fixed coordinate; the other two lines offer at most I_t and O_t as varying arcs. O_t would occur only if the common role-r arc is I_r; since its occurrence in the spanning rectangle means it is already active at x (its output is globally minimal), this would imply x∈X_{r−1}, contradiction. Thus apart from possibly the exceptional box B, only I_t can occur. For rank≥2 we must use the extra B, whose nonloop is in varying role t, so t=s. Its fixed other coordinates require b_{s+1}=O_{s+1}; the common role-r arc is exactly B's fixed loop in that role. This reasoning works not only for any common loop, but for any common arc: if another common arc were chosen, it too would have to equal B's fixed loop since the same two-arc rank argument applies. In particular the dominating first root x has singleton role-r active set equal to that loop.

If t=r−1, symmetrically the fixed third arc is I_{r+1}; line t excluded, other lines offer O_t and I_t. The I_t occurrence would require common role-r arc O_r and be active at the later root y, giving y∈X_{r+1}, contradiction. Thus rank≥2 again requires extra B, t=s, and its fixed loop in role s−1 must be I_{s−1}. The dominating later root y has singleton role-r active set equal to B's other fixed loop.

It follows that the only possible ordinary comparisons in wrong roles are ordinary s comparisons within X_{s−1} or X_{s+1}. At most one of these two classes can actually have such a pair. Indeed if both did, B would have to fix I_{s−1},O_{s+1} (the reversed pattern relative to the base line s). In the first class's wrong ordinary pair x→y, the first root x is active at I_{s−1}. It cannot be active at O_s because that would put it in X_{s+1}. Thus x_s>in(O_s). The spanning nonloop e in B has in(e)≥x_s, requiring in(e)>in(O_s). In the second class's wrong pair x'→y', the later root y' is active at O_{s+1} and cannot be active at I_s, else another membership. Thus y'_{s+1}<out(I_s); the spanning e has out(e)≤y'_{s+1}, giving out(e)<out(I_s).

These two inequalities are incompatible with e being a genuine nonloop in a bank with exactly O_s,I_s as loop maxima. Its ordinary output root has input strictly larger than in(e)>in(O_s), and output out(e)<out(I_s). It is not F-dominated by either loop root, contrary to finite-poset maximality. Therefore at most one X class needs a repair.

## 4. The exceptional class costs at most one additional root

A class with no wrong-role pair is an ordinary-r chain and has size≤g_r. Suppose the sole exceptional class is X_r with r=s−1, so its pairs have only roles r and s. Write t=r−1=s+1. Its fixed anchor in role t is O_t, always active at each class member. Every ordinary s chain inside X_r has length at most two: all its role-r active sets are nested along the chain (role r F-order reverses ordinary s), so a common arc exists. With that and O_t fixed, the spanning rank counts only I_s plus e from B, as established in Section 3 (the excluded O_s would force double membership at the first chain root). Thus no spanning rank≥3.

For each x∈X_r define p_x=longest ordinary-r chain in X_r ending at x, q_x=longest ordinary-s chain in X_r starting at x. Every pair compares in one of the two roles; along an ordinary-r edge ending-rank strictly increases, along an ordinary-s edge starting-rank strictly decreases. Hence (p_x,q_x) is an injective rank code. We show q_x=2 implies p_x=1.

Take an ordinary-s successor y of x, witnessing q_x=2. Its crossing rectangle must contain e, so in(e)≥x_s, out(e)≤y_t. Take any ordinary-r chain in the class ending at x, starting at z and of length p_x. Every role-r arc f in its spanning rectangle has in(f)≥z_r and out(f)≤x_s. Fix the nonloop e in role s and the anchor O_t in role t. All these spanning arcs f yield genuinely counted boxes:

* overlap out(f)≤x_s≤in(e); out(e)≤y_t≤in(O_t) from y's raw O_t activity; out(O_t), being the global minimum at stage r, is at most in(f);
* lower source y: y_r≥out(O_t), y_s>x_s≥out(f), y_t≥out(e);
* upper target z: z_r≤in(f), z_s≤x_s≤in(e), z_t≤in(O_t) (active at z).

Since e is nonloop, the only base line accommodating it would fix I_t, not the present O_t. Thus only B is available for (e,O_t), and there is at most one spanning f arc. Its rank is at least p_x, yielding p_x=1. As rank codes are injective and q≤2, at most one root has q=2. The q=1 roots cannot contain an ordinary-s pair (its first root would have q≥2), so they form an ordinary-r chain of length≤g_r. Therefore |X_r|≤g_r+1.

For the other possible exceptional class r=s+1, use the dual code p_x=longest ordinary-r chain starting at x, q_x=longest ordinary-s chain ending at x; the common fixed third anchor is I_t for t=r+1=s−1. Again q≤2. If q_y=2 take x→y in role s, so e.in≥x_s and e.out≤y_r. For any ordinary-r chain starting at y and ending at z, each spanning arc f has in(f)≥y_r and out(f)≤z_t. With e and I_t fixed these f count: the lower source z satisfies z_r≥y_r≥e.out, z_t≥f.out, z_s≥out(I_t) by raw activity; the upper target x has x_r≤y_r≤f.in,x_t≤in(I_t) globally,x_s≤e.in. Overlaps hold by these same inequalities. As e's line requires O_t rather than I_t, only B occurs. Thus p_y=1, q2 has at most one root and q1 roots form the ordinary-r chain. The same bound follows.

The three X_r disjointly cover S. At most one is exceptional with size≤g_r+1; the others size≤g_r. Consequently n≤Σg+1=J, proving the theorem.

## 5. Replay

Run node check.js. It enumerates normalized pair-consistent total orders for n=2..6 and bounded actual/abstract stocks, constructs exact critical banks and two-sided triples, filters no-universal sigma-three stocks, and independently verifies the loop/exception classification. For the nonloop-extra branch it checks the exact partition, all ordinary pair colors within each class, at most one exceptional class, the two-color rank codes and q2⇒p1, and the predicted class-size and J bounds. It separately records loop-only extras, with no unproved general count assertion for that branch.
