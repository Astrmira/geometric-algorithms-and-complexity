# Pairwise contractible relative realization spaces can have exponentially many full components

For a fixed old general-position planar embedding and a prescribed realizable full uniform order type on old and new labels, the relative realization space consists of all new coordinate tuples with precisely that order type and with old coordinates held fixed. We prove:

**Theorem.** There are 27 fixed old rational points and three labeled new points, with a realizable full order type, for which every one-new realization space is convex, every two-new space is nonempty and contractible, but the three-new space is disconnected. Its two exhibited components are separated by a strict forbidden affine parameter value. In fact for each k>=1 there is a rational fixed old stock of 27k labels and a target on 3k new labels whose every two-new restriction is nonempty and contractible, while its full relative realization space has at least 2^k connected components. The construction keeps every new label strictly inside the old convex hull. This is a relative realization-space theorem, not an Erdős–Szekeres counterexample or a result about all single-label complexes.

## Exact stock and guards

The accompanying stock.json gives 27 old rational points, two distinct actual three-new coordinate tuples W0,W1, and twelve old-pair guard lines. The supplied independent standard-library verifier checks all 2*binom(30,3)=8120 strict determinants, including all old labels, both new states, and all mixed triples: they are nonzero and the signs of the complete 30-point order type agree. Hence define T to be this actual common order type, and fix precisely the 27 old points. Every one-new row is an intersection of open halfplanes, hence convex and nonempty. Every supplied new point in either state is strictly inside an explicit old triangle, also checked by exact determinants. Therefore the old mask sides of each new-pair line are both nonempty. The preceding two-anchor/contractibility theorem applies to every two-new restriction (the masks are the full actual ones, not just the three distinguished anchor constraints).

Use coordinates x_i(u,v)=B_i+u E_i+v N_i, where N_i is the counterclockwise right angle of E_i, and
    B0=(0,0), E0=(1,0);
    B1=(10,-10), E1=(0,1);
    B2=(26,-30), E2=(-4/5,2).
The guard lines are exactly v=±w and u=3/10,7/10 for each of the three affine coordinate charts, with w=10^(-11). For every guard line the data contains two distinct old labels whose coordinates belong to that line and determine it. Both exhibited new points in its chart are strictly inside the chosen rectangle. Since T fixes each old-pair/new-one determinant, every actual realization of the entire T must satisfy
    lo=3/10 < u_i < 7/10=hi,    |v_i|<w
for all three labels. The rectangle is only a necessary region; we do not assume every point therein has the required complete old row.

The two exhibited states have v_i=0 and u_i=t+i/10^6, respectively t=2/5 and t=3/5. They obey all the actual order-type inequalities, independently of the estimates used below.

## Three anchor projectivities and off-line robustness

Let the three distinguished old anchors be p0,p1,p2, the first three entries of stock.json. For i=0,1,2 the anchor p_i defines a perspectivity from the line x_i(u,0) to x_(i+1 mod 3)(z,0), given by z=f_i(u) where
    e=10^(-10), A0=10, A1=20,
    f_i(u)=((1-2 e A_i)u+e A_i²)/(1-e u), i=0,1;
    a=9/20, b=11/20,
    c=1/((15-a)(15-b)-15),
    f_2(u)=((1+c(a+b))u-c a b)/(1+c u).
All denominators are positive on [lo,hi]. The exact identity
    det(p_i, x_i(u,0), x_j(f_i(u),0))=0,  j=i+1 mod 3,
is verified by substitution at u=0,1/2,1: after multiplying by the denominator the expression is a polynomial of degree at most two, so the three roots imply the full identity. Denote
    K_i(u)=det(x_i(u,0)-p_i,E_j).
The sign of this affine function is fixed nonzero on [lo,hi], verified by its two endpoints; write M_i=min(|K_i(lo)|,|K_i(hi)|)>0. For any point on the respective central lines, the exact orientation is K_i(u)(z-f_i(u)). In each exhibited state z>f_i(u), verified by the given rational values. Thus T demands sign K_i for these three actual old/new/new orientations.

For a general allowed pair with signed transverse parameters v_i,v_j of absolute value <w, expand the determinant:
    D = K_i(u_i)(u_j-f_i(u_i))
        + v_i det(N_i,x_j(u_j,0)-p_i)
        + v_j det(x_i(u_i,0)-p_i,N_j)
        + v_i v_j det(N_i,N_j).
The two terms' coefficients have maximum absolute value at the endpoints lo,hi since they are affine functions in the respective parameter. Hence the absolute perturbation is at most H_i, where
    H_i=w(max_(z=lo,hi)|det(N_i,x_j(z,0)-p_i)|
          +max_(z=lo,hi)|det(x_i(z,0)-p_i,N_j)|)
         +w² |det(N_i,N_j)|.
Because T demands sign K_i, every realization necessarily satisfies
    u_j > f_i(u_i) - η_i,  η_i=H_i/M_i.
The verifier calculates every η_i exactly in rational arithmetic.

Suppose u0=1/2. For i=0,1,
    f_i(u)-u=e(u-A_i)²/(1-e u)>0
on the entire guarded interval. Thus u2 > 1/2 - η0 - η1 = L. Exactly L belongs to (lo,hi). Also f2 is strictly increasing there, since its derivative has numerator 1+c(a+b)+c²ab>0 and squared positive denominator. The third necessary constraint therefore implies
    u0 > f2(u2)-η2 > f2(L)-η2.
But the exact rational difference f2(L)-η2-1/2 is positive (it is displayed in results.json, approximately 0.000012771452; the exact sign, not decimal, is checked). This is a contradiction. Thus no realization of T with the fixed old embedding has u0=1/2, even when all three points move away from their central lines. The two exhibited realizations have u0=2/5 and u0=3/5. Since u0 varies continuously, the realization space is separated by its relatively open disjoint nonempty subsets u0<1/2 and u0>1/2. It is disconnected, not merely impossible to join along the central lines.

This verifies the minimal label arity three for such a failure within the interior two-sided regime: the preceding theorem proves no analogous disconnected feasible space with only two new labels and both old sides.

## Exponentially many components by genuine geometric replication

For the original 30 total labeled point configurations (old plus either W0 or W1), the verifier also supplies a nonzero rational vector e=(1,-100) such that for every distinct internal label pair (p,q), det(q-p,e) has the same nonzero sign in both full states. This checks all binom(30,2)=435 pairs, not just selected anchor pairs. There is consequently an open cone of directions around e on which all these finite strict sign identities hold simultaneously.

For any fixed k, choose k distinct rational centers c_r near a common line of direction e, but no three collinear, and such that every ordered forward center difference c_s-c_r (r<s) belongs to that cone. For example c_r=r e+ε r² e_perp with a sufficiently small rational ε>0, r=0,...,k-1. For each r, create a scaled translated copy of the original old stock and its two possible new-coordinate states by z→c_r+δ z, with the same sufficiently small rational δ>0 for every r. Fix the 27k copied old points. For each of the 2^k state choices, include the corresponding three new points for every r.

We claim all these full states have one common strict order type. For a triple entirely within one copy this is the exact original orientation statement, invariant under translation and positive scaling. If two labels p,q occur in copy r and the third in copy s, its orientation, after ordering the first two in r, is
    δ det(q-p,c_s-c_r) + O(δ²).
The leading coefficient is nonzero and has the same sign for every state choice by the safe cone (for s<r use the opposite direction, reversing both signs). For triples in three distinct copies, the leading term is the nonzero center orientation, independent of states. Since k is fixed and there are finitely many triples and finitely many state combinations, one sufficiently small positive rational δ preserves all these nonzero leading signs simultaneously. This proves old general position and equality of full target order types for the 2^k exhibited actual configurations.

In any realization of that common target restricted to the full set of copied old labels, the local restriction to the 27 fixed copied old labels and 3 new labels of each copy satisfies its original T after the inverse affine transformation. Its local parameter u0 cannot equal 1/2 by the original forbidden-value proof, regardless of the points in other copies. Therefore the sign vector (sgn(u_(r,0)-1/2))_(r=0,...,k-1) gives a continuous map from the full realization space into the discrete set {-1,+1}^k, attaining all 2^k vectors on the exhibited states. Distinct vectors lie in different connected components. Furthermore each new label in an exhibited full state is in a strict triangle of its own copied old points, so both old sides of every new-pair mask, including pairs across copies, occur. Every two-new relative restriction is nonempty (restrict any exhibited state) and contractible by the preceding theorem. Every realization of a new label stays inside that same old triangle because its old row is fixed and the triangle's strict edge signs are part of the row.

The separate exact integer verifier checks complete mixed triple signs in two- and three-copy examples, all 4 and 8 state choices, using explicitly rational centers and scale. These are controls; the finite margin argument proves all k.

No assertion is made that the full spaces have exactly 2^k components, or that every simplicial complex can be represented by a single label per vertex. The disconnectedness mechanism demonstrates that two-anchor compression and pairwise contractibility do not eliminate higher-order geometric realization-space topology.
