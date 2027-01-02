# Complete exterior-product six-chain credit theorem

## 1. Scope and result

Keep the genuine common-(1,1,2) GP geometry, H strict dominance, directional bounds ordinary cup<=3, second angular window<=3, L/H-only cup<=1, M cap<=2, rank maximum b and convex maximum b+2.

Use the partition into noninternal H-minimal sources M (with successors), noninternal H-maximal terminals T (with predecessors), internal I and isolated Z. Assume the special **exterior-product** case:

* Z is empty, and I has width six.
* There is a partition of I into six actual H chains with first labels p_i and last labels q_i. The six p_i form an H-antichain, and the six q_i form an H-antichain. The same lane may have p_i=q_i.
* Every r in M is strictly H before every p_i, and every z in T is strictly H after every q_i. (Thus every r in M is H before every z in T and each internal chain.) These are FULL actual comparisons, not merely a matching or partial cone.

Then for these six chains,

    sum_i Ehat(p_i,q_i) >= |M|+|T|+11,

where Ehat is the actual propagated short reward in the six-chain credit theorem. Consequently the exact original upper bound n<=6b-5 holds for this subclass, for all b at which the hypotheses make sense. No general exterior-product representation is claimed for arbitrary stock or arbitrary six-chain cover. This proves a nontrivial first scope of the proposed exterior-credit inequality. The last section records a tempting but false stronger direct-outer-only assertion.

## 2. Two boundary extremal tools

The antichains M and T are genuine LM-only stocks. M has ordinary cup length <=2 (any 3-edge cup would append an H outgoing edge from its last source), cap<=3 (second angular bound). T has cap<=2 (an H edge into the final terminal of a 3-edge cap followed by that reversed cap would violate second angular bound), cup<=3. Both inherit L cup<=1 and M cap<=2. The ordinary cup-cap theorem gives |T|<=10; we need the slightly sharper |M|<=9. This follows from a complete independently certified finite proof, given below.

### Certified nine bound

No actual ten-point stock with only LM comparisons has simultaneously ordinary cup<=2, ordinary cap<=3, L cup<=1 and M cap<=2. A deterministic Boolean necessary model on ten increasing-x points uses one L/H sector threshold bit per ordered pair (M the remaining sector), and one turn sign C per ordered triple. H is forced absent. It enforces the genuine threshold and complement transitivity (the long slope is a positive weighted average of consecutive slopes), cross-sector forced turns, the sector cup/cap prohibitions, ordinary four-edge cup and LM four-edge cap prohibitions, and the extra ordinary three-edge cup prohibition. It also uses the necessary three-signotope rule: among the four triple signs C123,C124,C134,C234 of any increasing-x quadruple, there is at most one sign change. If consecutive slopes a,b,c are monotone, all signs agree; if a<b>c, the forbidden intermediate reversal C124=cap,C134=cup would force respectively c<a and a<c through the two positive weighted slope averages; the reverse bend is symmetric. This is a necessary actual GP rule, not an assumption of realizability of every abstract model. Every other redundant constraint in the generator is a true directional bound as used in the prior short-boundary theorem; in particular no cap3 ending at an H predecessor is vacuous here because H is absent.

The attached exact CNF has 1,221 variables and 7,415 clauses, SHA db553fe2fce7f036eb52e268395c3ef7b13ba66139610736ab7aad63aae10b92. Glucose4 produced an UNSAT proof, independently fully verified by the existing monotone RUP checker. A compact proof using only 185 canonical original row indices and 32 RUP additions was independently verified again by that checker, and the portable Python verifier attached here independently reconstructs the canonical CNF and performs every unit-propagation test on just those rows plus additions, finally reaching empty-clause contradiction. No external solver is necessary for the compact replay. The full proof log hash and core hash are in the exact native summary. Therefore no actual ten-point stock satisfies the required bounds, proving |M|<=9. This proof of nine is computer-assisted; all remaining case estimates in this packet are human.

### Suffix monotone lemma (human)

On any LM-only stock with L-cup<=1 and M-cap<=1, a triple's turn sign is determined entirely by whether its SECOND edge is M (cup) or L (cap). If both consecutive comparisons are M, a cap there would violate M cap<=1; if both L, a cup there would violate L cup<=1; for mixed sectors the strict slope order fixes the turn in the same manner.

After dropping the first point, any increasing subsequence in y-lx of length a+1 yields an ordinary cup of a+1 edges by prepending the original first point: the last a edges are M, so each consecutive turn is cup. Likewise a decreasing subsequence of length d+1 yields a cap of d+1 edges. Thus if ordinary cup length<=a and ordinary cap length<=d, the suffix has neither increasing length a+1 nor decreasing length d+1, and its size is <=a*d by the ordinary monotone subsequence pigeonhole proof. The original stock size is <=a*d+1. Applied to T with M cap<=1, a=3,d=2, gives |T|<=7. Applied to an internal antichain of size six, a=d=2: if M cap<=1 its size would be <=5, impossible. Therefore every actual six-point internal antichain has some two-edge pure M cap (starting at one of its labels).

We also use that every six-point internal antichain has at least THREE labels starting ordinary cup length two, and at least three labels starting LM cap length two. Otherwise delete the at most two labels starting such length-two cups (respectively caps). Any length-two cup (respectively cap) in the remaining stock would start at a deleted label, contradiction. The remaining at least four points would have cup<=1, cap<=2 (respectively cup<=2,cap<=1) and ordinary cup-cap theorem gives at most binomial(3,1)=3. This argument requires neither a classification of the six-point stock nor fixed coordinate shape.

## 3. Uniform and endpoint-dependent actual propagated reward

Let a be the maximum ordinary cup edge count within M (0..2), d the maximum LM cap edge count within T (0..2), c maximum L cup-out credit within M (0..1), m maximum M cap-out credit within T (0..2). Let

    G=max(c+m,a+d-1,0),   0<=G<=3.

All are computed within the actual boundary antichains. For each lane i, all M reach p_i, and q_i reaches all T. Choose r in M and z in T attaining the rank credit c+m. Their actual rank reward is at least c+m. Alternatively choose a lower cup of length a within M starting at r, and an LM cap-tail of length d within T starting at z with final endpoint e. Append the real H edge from the last M point to e (full exterior product). The resulting ordinary increasing-slope cup has length a+1, since its previous comparisons are LM and the last edge is H. Together with the actual tail from z to e it gives Q(r,z)>=a+1+d, so E(r,z)>=a+d-1. Joining the actual predecessor extension r->p_i and actual successor extension q_i->z proves for every lane

    Ehat(p_i,q_i)>=2+G.                    (1)

We used only one H comparison for each exterior extension, even if longer actual H paths exist.

Let P0={p_i}, Q0={q_i} be the two true six-point internal antichains. Denote by u_i the maximum ordinary cup length within P0 starting at p_i, and v_i the maximum LM cap within Q0 starting at q_i. Both are <=2, each takes value two for at least three of the respective labels by Section 2. We have two stronger lane-specific inequalities

    Ehat(p_i,q_i)>=a+v_i,                    (2)
    Ehat(p_i,q_i)>=u_i+d.                    (3)

For (2), choose r and its attaining length-a lower cup within M, and a true length-v_i LM cap from q_i to e in Q0. Every M is H before every Q0 label, so append the actual H edge from the last M point to e. Thus Q(r,q_i)>=a+1+v_i. The actual predecessor extension r->p_i supplies at least one extra H unit, yielding (2). For (3), choose the true length-u_i cup within P0 starting at p_i, and a true length-d cap from some z in T to e in T. Every P0 label is H before every T label; append its final H edge to e, apply Q(p_i,z)>=u_i+1+d and the actual successor extension q_i->z. These arguments remain valid for zero-length cups/tails and even a singleton chain p_i=q_i. All rewards use actual physical points. We do not approximate them by one-lane degree or rank-only credits.

Finally if some q_i starts a genuine two-edge M cap within Q0, choose any r in M and use E(r,q_i)>=2 from its terminal rank credit, plus its actual H comparison to p_i. Then Ehat(p_i,q_i)>=3. At least one such q_i exists by the suffix monotone lemma.

## 4. Exhaust all G values

We show that the sum of these actual lane credits is at least O+11, where O=|M|+|T|.

### G=3

By the certified M bound and ordinary T bound, O<=9+10=19. Formula (1) gives total >=6*5=30>=O+11.

### G=2

Here a+d<=3,c+m<=2. If d<=1, T has ordinary cup<=3 and cap<=1, so |T|<=4. Together with M<=9 give O<=13. If d=2, then a<=1. For c=0, M has no L comparisons, hence is pure M with cap<=2 and cup<=1, so |M|<=3; T<=10 gives O<=13. For c=1, m<=1; M has cup<=1, cap<=3 so |M|<=4, and the suffix monotone lemma applied to T gives |T|<=7, O<=11. In all cases (1) gives total >=24>=O+11.

### G=1

Here a+d<=2,c+m<=1. If a=2,d=0, T is a singleton and M<=9, giving O<=10. Formula (1) gives at least 3 per lane, and (2) gives at least 4 on the at least three labels with v_i=2; total >=21>=O+11.

If a=0,d=2, M is a singleton and m<=1, so T<=7 by the suffix monotone lemma, O<=8. Formula (1) gives at least 3 per lane, and (3) at least 4 on three lanes, total >=21>=O+11.

Otherwise a<=1,d<=1. Then |M|<=4, |T|<=4. If |M|=4, necessarily c=1: otherwise M has only M comparisons and cap<=2,cup<=1 giving <=3. In that case m=0, so all comparisons in T are L; L cup<=1 makes every triple a cap, and cap length<=1 gives |T|<=2. Thus O<=7 in all these remaining cases, and (1) alone gives total >=18>=O+11.

### G=0

Here a+d<=1,c=m=0. If a=d=0, each exterior group is singleton, O=2. Formula (1) gives >=12 total, and at least one two-edge M cap start in Q0 yields the extra unit above 2, total >=13=O+11.

If a=1,d=0 then M is pure M (c=0) with cap<=2,cup<=1, size<=3, and T singleton, so O<=4. By (1) each lane has at least 2; (2) gives at least 3 on three lanes with v_i=2. Total >=15>=O+11.

If a=0,d=1 then M singleton, and T is pure L (m=0) with L cup<=1 and cap<=1, hence at most two points, O<=3. Formula (1) and (3) give total >=15>=O+11.

This exhausts all integer cases (a,d nonnegative and <=2, c<=1,m<=2). Therefore the desired exterior credit holds. The six-chain counting inequality gives

    |I|+sum_i Ehat(p_i,q_i)<=6(b+1),
    n<=6(b+1)+O-(O+11)=6b-5.

This is an all-size exact upper bound in the stated complete exterior-product scope, not a claim that general frames have such product structure.

## 5. Important distinction: DIRECT exterior rewards alone fail

It would be incorrect to replace propagated Ehat by merely two extension edges plus E(r,z) maximized over original exterior predecessors/successors for each lane on arbitrary stocks. A genuine 23-point induced hybrid stock with actual b=6, convex maximum 8, internal width six, and four exterior points (three H-minimal, one H-maximal) was found where all such direct exterior pair rewards are zero. Every six-chain cover therefore has this naive total 12, below O+11=15. The full propagated reward still suffices on the tested stock due deeper extensions / other short witness possibilities. This negative evidence is separate from the product theorem and does not refute the full exterior-credit conjecture or the original count. Exact control is separately provided.

## 6. Native controls

The exact real product replay extracts actual boundary antichains from previously proved canonical and hybrid stocks, re-embeds each into a common lower threshold and puts the six-label actual internal antichain in one or three strictly H-concave, separated macro rows. The constructed points are exact integers, and the replay independently checks GP, all six directional ranks, full convex maximum, full propagated lane credits, exterior counts, and both the credit and final count inequalities. Forty-nine default products satisfy the stipulated actual b+2 model (one other combination is excluded rather than counted). Minimum observed credit gap is zero, including product cases where the direct exterior-only sum is insufficient. The same replay independently verifies the stated induced hybrid negative control: n23, exact ranks (3,3,6,1,1,2), convex8, O4, six internal chains, actual three exterior sources [0,1,8] and terminal [27], every direct outer pair reward exactly zero. Full propagated credit18 exceeds target15, while direct outer credit12 fails by three. This is a real negative control for the stronger simplifying claim, not an enumeration of all frame possibilities.
