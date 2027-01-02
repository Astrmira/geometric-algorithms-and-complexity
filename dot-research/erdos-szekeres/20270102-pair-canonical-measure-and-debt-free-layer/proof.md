# Canonical pair-degree point measures and the debt-free minimum-layer staircase

Use additive three-stage scores and unit weights with distinct scores in each stage. Fix roles1,2 and view their cuts in (a,c) coordinates (d=-a-c). For each positive pair degree (p,q) attainable at any actual sum-zero cut, define its simultaneous canonical point kappa(p,q) with minimum a and maximum c among all pair-degree witnesses. The extrema are finite and attained and can be combined in one true witness, as proved in the critical trim packet. Write mu for the atomic measure assigning mass one to kappa(p,q) per degree (retain multiplicities at coincident points).

## 1. Alternative formula: one atom per compatible critical arc pair

For two critical arcs e1=(C,d1), e2=(D,A) with compatible shared-stage condition d1<=D, define
    a*=max(A,-C-D),   c*=min(C,-A-d1).
These are the simultaneous minimum a and maximum c of all cuts realizing this pair. Indeed its inequalities are c<=C, a>=A, d1<=-a-c<=D. These imply both indicated bounds. If a*=A, the resulting d=max(d1,-A-C) is in [d1,D]. If a*=-C-D>A, the displayed c*=C and d=D. Hence in both cases a true extremal common cut exists.

The measure mu is EXACTLY the multiset of these points, one per compatible critical arc pair. For any wedge W={a<=u,c>=v} with real u,v, its mass under mu is the number of positive degree cells realizable at some actual cut in W: if such a cut exists the simultaneous canonical point lies in W; conversely that point is itself a witness. The number of canonical actual arc-pair points in W likewise equals the number of compatible arc pairs whose two wedges share a cut with W. These cardinalities agree by the earlier same-center tropical Euler layercake identity restricted to W (all nonempty positive threshold and wedge intersections are compact finite polyhedral max-plus convex). Since the two finite atomic measures agree on every rectangle of that signed lower-orthant form, ordinary finite difference/inclusion-exclusion of their distribution functions identifies the complete multiset of atoms.

This exact identity is valid for all actual stocks, not only for minimum layers. In particular for disjoint root insertion, pair degree cells persist and their canonical points move in the monotone direction a nonincreasing,c nondecreasing, by rank monotonicity and extremal definitions. This gives an explicit injective monotone transport of the OLD pair-degree atoms into the NEW stock, using the same degree labels; it is not a claim that compatible arc pairs themselves admit that identity-preserving match.

## 2. The pure minimum layer has all its pair atoms in the trim debt-free zone

Let A be the full ordinary-minimal layer of a stock S in role0 (increasing a,c), sorted by increasing a and strictly decreasing c, and B=S minus A. The earlier critical trim theorem identifies the rank increment region D0+={L0_S-L0_B=1}. Inside the new loop wedge W_m, where m is the last A root, its complement consists of pairwise a-disjoint half-open shrink strips
    I_e x [v_e,+infinity),
with every I_e=(u'_e,u_e] strictly inside an open consecutive A input gap. The old arc's input root y is in B with a_y=u_e; the last A root before it is an ordinary predecessor. Therefore if I_e lies in the gap immediately after A root m_j, its output threshold satisfies v_e>=c_y>c_(m_j). All A input coordinates avoid all shrink intervals.

Consider the pair-canonical atomic measure mu_A formed using ONLY the pure layer stock A (its own roles1,2). Every canonical arc-pair atom of A is in W_m and in D0+. To see this, write its formula a*=max(Aout,-C-D), c*=min(C,-Aout-d1). If a*=Aout it is an actual A coordinate, hence no shrink interval contains it. If a*=-C-D>Aout, then c*=C is the role1 input root x's c coordinate. That actual A root has a_x=-C-d_x>=-C-D=a*, because the role1 arc is ordinary increasing or a loop and d_x<=d1<=D. If a* is in an open gap after A predecessor m_j, then x comes at or after the next A root with a>a_(m_j). Thus c*=c_x<c_(m_j), strictly below every debt output threshold of that gap. In either case no debt strip contains the atom. Membership in W_m follows directly: a*=Aout<=a_m or a*<=a_x<=a_m; and c*>=c_m because C is an A coordinate and -Aout-d1>=-Aout-D>=c_of_role2_output (its d>=D).

By Section 1 this applies to every pair DEGREE canonical atom of A, with multiplicity. This is a stronger geometric statement than only K_m(S) containing P(A): the pure pair measure lies wholly in the rank-increase zone of the actual full minimum-layer trim.

## 3. Remaining true obstruction

The measure identity does not itself prove the desired whole-layer deletion gain. For example, when A grows to the full S, its persistent degree labels' canonical corners may migrate northwest (a smaller,c larger) into a debt strip, even though their original pure-A corners are debt-free. Indeed earlier exact lost-cell overlap examples demonstrate this obstruction. The exact identity for the complete three-role count is
    V(C)=sum_{(p,q)} L0_C(kappa_C(p,q)).
For any extension C subset S, the monotone degree-label transport makes all corresponding L0 rank increments along these canonical corners nonnegative. For the minimum-layer case the actual issue is whether the newly available pair atoms and the gains in L0 along old canonical-corner paths pay for all collisions between the migrated A atoms and persistent B debt atoms. This is a discrete monotone transport problem with an explicit comb-shaped forbidden region; it remains open. No arbitrary measure-superadditivity or wedge-matching assertion is made.

## Exact replay

The script independently enumerates all role-profile threshold vertices (two stage scores fixed, third determined by sum-zero), evaluates direct chain DP tables and every pair degree, and records the minimum a and maximum c for each (p,q). It compares the exact multiset of these canonical coordinate pairs with the formula from compatible critical arcs, and checks every pure-A atom against its full-stock W_m and every actual shrink strip. Small deterministic stocks only; no external data. All coordinates and counts are integer exact.
