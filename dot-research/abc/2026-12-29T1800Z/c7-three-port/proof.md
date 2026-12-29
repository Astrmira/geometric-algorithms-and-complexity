# C7: mixed triple/switch/tangency insertion of six envelope runs

## Statement

Let an old finite bank of distinct real polynomials of degree at most three have a strict whole-real-axis upper-envelope word: on every open run there is a unique maximizing label, every change is a simple two-label crossing, and there are no other maximum ties. Let (u<v<w). Suppose the old envelope switches from A to B at u, from D to E at v, and C is uniquely maximal on a neighborhood of w. Names can repeat between disjoint neighborhoods if the hypotheses permit it.

Suppose a further cubic X lies strictly below the old roof except at u,v,w, where:

1. (X-A=λ(t-u)^3), (λ>0).
2. (X(v)=D(v)=E(v)), with (D'(v)<X'(v)<E'(v)).
3. (X(w)=C(w)), (X'(w)=C'(w)), ((X-C)''(w)<0).
4. The cubic leading coefficient of X lies strictly between those of the old two eventual winners (where a polynomial of degree below three has cubic coefficient zero).

There is an arbitrarily small perturbation of the old bank and X producing exactly the six-run extension, replacing these three local windows respectively by
[
A X A X B,quad D X E,quad C X C .
]
Outside them the old word is unchanged. By reflection one can instead put the triple port at the last contact. Each strict switch in the new bank is again simple and no extra maximum ties occur.

This is a sufficient geometric mechanism, not a claim that every abstract gain-six insertion realizes its hidden-contact hypotheses.

## Proof

Put (s=(B-A)'(u)>0), choose (K>2s), and lower B by the constant (Kε), leaving all other old labels fixed. A sufficiently small constant perturbation preserves the entire old word: choose disjoint compact neighborhoods of the finitely many simple switches, use strict margin and the strictly signed derivatives there, and use a positive lower bound for each eventual winning difference on the two tails. Such a tail bound exists because every positive nonzero polynomial on a sufficiently distant tail is eventually bounded away from zero. The old labels not B are unchanged.

There is a unique cubic h with (h(u)=0, h'(u)=-λ, h(v)=h(w)=1). The homogeneous system would give roots u of multiplicity at least two and v,w, impossible for a nonzero cubic. Set (X_ε=X+ε^2 h).

At u, writing t=u+ε*y, the difference against A divided by ε cubed tends uniformly on compact y-intervals to lambda*(y^3-y). At y=-2,-1/2,+1/2,+2 the signs are respectively -,+,-,+. Thus X_ε-A has three distinct roots within that window, necessarily all simple because its degree is at most three. (A is not B.) Throughout that window the lowered B is below A, since B-A is at most ((2s+o(1))ε). All other labels are bounded below the local roof by a fixed positive gap. Take a fixed sufficiently small neighborhood of u where (B'-X') stays positive; this remains true after perturbation. The lowered B crosses X_ε exactly once there, to the right of u+2ε: B_ε-X_ε is negative at u+2ε, positive at the old neighborhood's right endpoint. The cubic's three-root signs ensure no A tie can intervene. On the left, X_ε lies below A. The exact window is A X A X B.

At v, X_ε exceeds both perturbed D and E at v, because h(v)=1 and old labels have only been lowered. Derivatives of X_ε-D_ε and X_ε-E_ε are respectively strictly positive and strictly negative throughout a sufficiently small fixed neighborhood. Both differences have their opposite signs at the relevant neighborhood ends. Consequently there are unique simple crossing times on opposite sides of v, and the window is D X E. Other labels stay below by the old strict gap. This remains true if D or E equals B.

At w, X_ε-C_ε is positive at w, strictly concave throughout a small fixed neighborhood, and negative at both neighborhood ends. Hence there are exactly two distinct simple roots, with positive sign between them. Other labels remain below. This works also if C=B, even though the lift over C can then be of order ε rather than ε squared. The window is C X C.

Remove the three chosen neighborhoods and distant tails from the real axis. The remaining compact set has a positive gap between X and the old roof; sufficiently small perturbation preserves that gap. On both tails, the strict ordering of cubic leading coefficients remains strict for all sufficiently small ε, and hence the old eventual winners uniformly dominate X_ε after increasing the finite truncation once if necessary. This proves the whole-axis claim and excludes extra maximum ties. The gain is 3+1+2=6 and X has four runs. Rational coefficients and rational contact times give rational perturbed banks for all sufficiently small positive rational ε.

## Exact example and candidate diagnostic

Take u=0,v=1,w=4, and
[
A=0, X=t^3, B=X+t(1-t), E=X+(t-1)(3-t),C=X+(t-2)(t-4)^2.
]
The old word is ABEC and X touches the old roof exactly at 0,1,4. For t<0, A dominates: B,E are negative and C-X is negative. On (0,1), B wins; on (1,2], E wins. For 2<t<8/3, C-X increases strictly while E-X decreases strictly, with opposite order at the endpoints, yielding one simple switch. From 8/3 through 3, C-X is at least 1 while E-X is at most 5/9; after 3 E-X is nonpositive and C-X positive except the unique contact w=4. The other old labels are strictly below there. At v=1 the slopes relative to X are -1,+2. At w=4, (X-C)''=-4. The cubic coefficients of the old eventual winners are 0,2; X has coefficient 1. In this bank, (h(t)=-9t^3/16+41t^2/16-t). Lower B by 3ε.

For any fixed old bank, any candidate triple port u (A→B), and tangent winner C, set F=C-A. The necessary equations at the tangent time w are
[
(w-u)F'(w)=3F(w),qquad λ=F(w)/(w-u)^3>0.
]
The first left-minus-right polynomial has degree at most two, since its cubic term cancels. It is not identically zero in a valid strict tangency: that identity would imply F is a scalar multiple of (t-u)^3, making X-C identically zero upon matching the value. Thus each choice of u,C offers at most two real w; check whether w is in a C run, the curvature sign, the switch-port equalities and slopes at v, strict hidden roof elsewhere and strict opposing tail coefficients. This extracts finite candidate ports, not an unconditional insertion algorithm.

For the displayed example the equation is (10t^2-64t+96=0), giving w=4 or 12/5. The former recovers lambda=1 and the stated bank.

## Structural obstruction: internal smooth contacts

If a cubic X is strictly below a strict whole-axis cubic envelope except at finitely many contacts, then every contact in the interior of a uniquely winning old run must be the first or last contact. In fact, suppose u<w<v are three contacts and C uniquely wins near w. The difference X-C has a root of even multiplicity at w (negative on both sides), hence multiplicity at least two. At u,v it is nonnegative, because X equals the roof. Intermediate value then gives another root on each side of w, possibly u,v themselves. This totals at least four roots counted with multiplicity, impossible for a nonzero cubic. Therefore there are at most two smooth contacts, and no internal one. The restriction is on actual contacts and exact words, not a forbidden subsequence of an arbitrary upper-envelope word. The same conclusion follows by considering a tiny upward lift and the two-label alternating-subsequence constraint.

An oriented triple port X−A=λ(t−u)^3 with λ>0 must itself be the first contact: for every t<u, X(t)<A(t), so X(t) cannot equal the roof there. The reflected triple port must be last. In particular, a hidden cubic cannot have one oriented triple port and two other smooth tangencies: the nearer tangency would be an internal smooth contact. This rules out the direct hidden-contact gain-seven construction with a triple port and two tangencies. The 3+1+2 construction avoids this by using an intermediate corner. Whether the previously tabulated extremal abstract words admit these hidden-port configurations remains open. No general C7 linear bound or geometric maximum 133/139/144 is claimed.
