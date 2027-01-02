# Complete direction criterion for signed two-edge-cup common cores

This closes the joint-anchor realization problem when **every** specified observation has ordinary cup budget two edges and its own negative-only cup restriction of one edge. The construction uses only five actual points.

Let D be a finite nonempty set of orientation-preserving rotated observations, with distinct x and y projections required in every view. Set d=pi/2. Require a real stock with no four-point cup and no negative-only two-edge cup in every view, a single lower chord in each, and a genuine three-point cup at each observation's two endpoints (joint anchor-free).

**Theorem.** Such a nonempty stock exists if and only if there are angles beta and 0<u<v<d with

    D subset [ beta+d+(0,u) ] union [ beta+3d+(v,d) ]       (mod 2pi).       (A2)

Whenever it exists, a stock of exactly five real points suffices, and five is the minimum possible number. The condition uses only two arcs, not the three arcs of the earlier positive-chord geometric classification. The proof of necessity below also holds for arbitrary endpoint cup widths >=2 (with their individual negative-only restrictions); the sufficiency construction here is for width two.

## 1. Necessity and choice of two adjacent edges

Every common signed core has positive-slope single lower chords in each view: otherwise its minimum-y endpoint would be the rightmost, forcing its full ending cup entirely negative. Therefore all its directions lie in signed J intervals of actual convex hull edges, as in signed-chord-directions-classification.md.

If its hull has >=4 vertices, there are at most two ordinary single-chord eligible edges, and if two are present they must be adjacent. This is the earlier exterior-angle sum theorem. If its hull is a triangle, using all three CCW edges as signed lower chords is impossible: by three-signed-lower-edges-interior-obstruction.md, the three resulting negative-only restrictions forbid any interior label, leaving only the triangle without the required endpoint cups. Hence in every case the directions actually use at most two adjacent signed lower edges.

If just one is used, choose its tangent as beta. Its J interval is contained in quadrant 3 with residue strictly between 0 and d; finite D permits cuts 0<u<v<d before all those residues, as required.

If two adjacent edges p->q and q->r are used, let beta be the tangent angle of p->q and theta_p,theta_q,theta_r their exterior angles. The signed interval from the first edge is

    beta+3d+(2d-theta_p,d)        (mod 2pi),

because theta_q>d for the second edge to be signed-eligible. The interval from the second is

    beta+d+(0,w),
    w=min(theta_q-d, theta_q+theta_r-2d)>0.

One has w<=2d-theta_p. Indeed if theta_r>=d, use theta_p+theta_q<=3d; otherwise use theta_p+theta_q+theta_r<=4d. These are exterior-angle sum bounds for a triangle as well as a larger hull; strict inequality holds in the respective sum if there are additional hull vertices. If equality occurs, both intervals are open, so their finite observed residues still leave a strictly positive gap between the last used early residue and the first used late residue. Choose 0<u<v<d in this available gap (or the larger empty gap when the angle inequality is strict). This gives (A2).

## 2. The acute triangle parent

Conversely assume (A2). Take the CCW acute triangle from the prior signed chord geometry theorem with directed edge cut angles

    phi_1=beta, phi_2=beta+d+u, phi_3=beta+2d+v.

Label its successive vertices A,B,C so phi_1 is edge A->B, phi_2 B->C, and phi_3 C->A. The third signed interval is unused by D: direction condition (A2) picks exactly the intervals for edges B->C (early quadrant 1) and A->B (late quadrant 3). Some of these two intervals may have no actual observation.

In every observation of A->B the projections are

    A=(0,0), B=(U,W), C=(V,Z),

up to harmless translation, with 0<V<U and 0<W<Z. The strict inequalities follow since the triangle is acute and alpha is strictly within the signed edge interval, as in the three-edge obstruction theorem. In every observation of B->C the analogous order holds cyclically: B is minimum of both x/y, C maximum x, A projected strictly between in x and highest y.

## 3. Two strict interior labels near the shared vertex B

Pick positive small numbers u0,v0,delta, and define actual barycentric points P,Q with respect to A,B,C by

    P=(u0+delta, 1-u0-v0-delta, v0),
    Q=(u0,       1-u0-v0-delta, v0+delta).

The middle barycentric coefficient is the same positive number in both points; rows sum to one. Thus Q-P=delta(C-A). The parameters can be chosen so close to B that in each of the finitely many observations of A->B both P,Q project strictly after C and before B, and in each of B->C both project strictly after B and before A. Also require:

* in every A->B observation, both points have y below B;
* in every B->C observation, both have y below C.

For the second condition choose their total off-B weight sufficiently small, since B is strict y-minimum and C strictly above. For the first, in the coordinates of section 2 a point with barycentrics (u,1-u-v,v) is below B precisely when v/u<W/(Z-W). The right bound is strictly positive in each such observation. If there are any A->B observations let sigma be the positive minimum of those bounds (otherwise choose any positive sigma). Choose v0,delta very small relative to u0, e.g. v0=delta=min(1,sigma)u0/4. Then both ratios are strictly below all applicable bounds. Now take u0 small enough to meet the preceding strict projection-distance and y bounds across the finite D; all barycentric coordinates stay positive and P,Q are distinct.

In an A->B observation Q-P is positive in both projected coordinates, because C lies strictly above and to the right of A. Thus the exact order and height comparisons are

    x order A,C,P,Q,B;
    y order A<P<Q<B<C.

In a B->C observation, C has greater x but lower y than A, hence Q-P is positive in x and negative in y. There the comparisons are

    x order B,P,Q,A,C;
    y order B<Q<P<C<A.

This directly establishes distinct x/y projections for all five labels in every applicable view.

## 4. Exact turn verification, cup bounds, and endpoint witnesses

Work first in an A->B view, numbering the five x-ordered labels 0=A,1=C,2=P,3=Q,4=B. The full strict cup triple list is

    023, 123, 124, 134.

Indeed every triple with both global x-extremes is a cap by the lower chord. Every triple with C as middle and exterior labels is a cap by C's maximal y. The turns C,P,Q; C,P,B; C,Q,B are C-B cups by the displayed y order. The remaining two relevant comparisons are A,P,Q cup and P,Q,B cap. Their determinant signs follow directly from barycentrics: writing ell=1-u0-v0-delta>0 and using the positive orienting hull determinant, det(A,P,Q) has sign ell*delta>0, while det(P,Q,B) has sign v0*u0-(u0+delta)(v0+delta)<0 in the cyclic basis C-B,A-B. These strict signs exhaust the ten triples of the five-label stock.

There is no four-point cup: the only cup triples ending before the last label have last pair 23, and the triple 234 is cap. The left endpoint cup is 023, the right endpoint cup 134. Negative edges occur only from C to one of P,Q,B, all of which have no negative successor, so there is no C-only two-edge cup.

Now in a B->C view number 0=B,1=P,2=Q,3=A,4=C. The full strict cup list is

    013, 023, 123, 124.

The triples B,P,A and B,Q,A are cups because P,Q are strict interior points below the triangle's upper chord B,A, in the indicated x order. Turns P,Q,A and P,Q,C are C-B cups. The global-endpoint triples are caps by the lower chord, B,P,Q is cap because positive then negative, and all turns with A as middle are caps because A is the y-maximum. These comparisons exhaust the ten triples. No consecutive pair of cup triples can form a four-point cup: 013 would require 134, 023 or 123 would require 234, all caps; 124 is terminal. Both endpoint cups are present (013 and 124). The only negative edges are P->Q and A->C, neither followed by another negative edge, again showing the signed restriction.

These explicit strict orientation comparisons give planar general position because every one of the ten three-label subsets is assigned a strict nonzero turn. In every direction the global hull is the original triangle with the prescribed positive-slope lower chord. The two interior labels and strict endpoint witnesses therefore make the stock jointly anchor-free. Maximum ordinary cup width is exactly two edges in each view, as required.

No nonempty two-edge-cup core on four or fewer labels can exist: with exactly four labels the two endpoint three-point cup witnesses must be the two consecutive triples unless at least one witness skips the middle point. If a left witness uses the last endpoint as its last label it contradicts the single lower chord, and likewise for a right witness using the first endpoint. Thus the only possible witnesses would be the two consecutive triples, yielding a forbidden four-point cup. For three labels the single lower chord forces their only triple to be cap (and fewer labels cannot provide cups). Hence this five-label construction is minimum-size.

## Scope

Necessity of the two-arc direction condition uses actual signed constraints in every view and the actual three-edge triangle obstruction. The sufficiency is proved only for uniform a_i=2, where the constructed five-point core attains the full two-edge cup budget. The general unsigned uniform-width angular criterion is separate. This result does not assert joint signed feasibility at arbitrary higher widths, nor alter the original sector convention when the C-only restriction is imposed in just one of two perpendicular observations.
