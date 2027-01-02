# Four-center cyclic motif plus a three-role source: arbitrary downset plane compensation

## Macro type and actual sign

Let A,B,C have the positive oriented cyclic motif, with roles B->C in 0, C->A in 1, A->B in 2. Add D with cross comparisons D->A in role1, D->B in role2, D->C in role0. The actual strict additive coordinates force positive motif median sign T:

  T=a(B)+c(C)+d(A) > a(D)+c(D)+d(D)=0,

using a(B)>a(D) from role2, c(C)>c(D) from role0, and d(A)>d(D) from role1. This is the source-type second of the three four-prime positive-motif classes (up to cyclic/reflection symmetry). The negative sign assignment is not actual for this representative.

It has exactly one positive motif among its four centers. Thus all its proper plane-admitted mixed patterns have strict lower-negative/upper-positive endpoint sums (generic composition theorem; a zero endpoint in a proper mixed pattern would itself require a balanced positive motif). They robustly lift to actual sufficiently small clusters. The abstract proof below uses only nine such permitted mixed patterns and own child bodies.

## Abstract downsets and allowed sets

Let K_A,K_B,K_C,K_D be arbitrary compact coordinatewise downsets in R^3_+, including the origin and allowing zero axis widths. Denote their coordinate maxima by a_x,a_y,a_z etc. Set

  P_A=pi_yz K_A,    P_B=pi_xz K_B,    P_C=pi_xy K_C,

embedded in their coordinate planes. All three pair projections of K_D will be used separately, written D_xy,D_yz,D_xz. They are the actual projections, not independent rectangles.

The three positive-motif mixed sets with alternate source offsets are
  P_A+P_B+[0,c_y] e_y,    P_A+P_B+[0,d_y] e_y;
  P_B+P_C+[0,a_z] e_z,    P_B+P_C+[0,d_z] e_z;
  P_C+P_A+[0,b_x] e_x,    P_C+P_A+[0,d_x] e_x.

The other three permitted pair sets are
  P_A+D_xy,    P_B+D_yz,    P_C+D_xz.

All are legitimate plane patterns by direct macro chain order check. In role-mask notation in the order (A,B,C,D), with bits 1,2,4 for roles0,1,2, respectively, the nine masks are

  (6,5,2,0), (6,5,0,2),
  (4,5,3,0), (0,5,3,4),
  (6,1,3,0), (6,0,3,1),
  (6,0,0,3), (0,5,0,6), (0,0,3,5).

Their simple strict cut signs follow either by direct endpoint sums or the generic composition criterion. No coordinatewise independent usage of D's three projections in one pattern is presumed; every mixed set uses at most one of these projections from D.

Let H be the union of these nine sets and all four own bodies. **Theorem:** Vol H >= Vol K_A+Vol K_B+Vol K_C+Vol K_D. This is an arbitrary compact downset result, stronger than the corresponding weighted box case.

## Shifted principal slabs

Define larger offsets

  X=max(b_x,d_x),   Y=max(c_y,d_y),   Z=max(a_z,d_z),

and expanded central box

  C=[0,X+c_x] x [0,Y+a_y] x [0,Z+b_z].

Use the permitted source or motif axis interval attaining each larger offset. For fiber maxima, write A_z(y)=max{z:(0,y,z) in P_A}, A_y(z) for the reverse fiber, and analogously for B,C. These are nonnegative measurable functions; downsets make every fiber the closed interval up to its maximum.

In one of the permitted AB sets take the slab
  0<=x<=b_x, y=Y+eta with 0<eta<=a_y,
  0<=z<=A_z(eta)+B_z(x).
It is contained by selecting the full y-axis offset Y and splitting z between the two projection fibers. Its volume is b_x area(P_A)+a_y area(P_B).

In BC take
  0<=y<=c_y, z=Z+zeta with 0<zeta<=b_z,
  0<=x<=C_x(y)+B_x(zeta).
Volume c_y area(P_B)+b_z area(P_C).

In CA take
  0<=z<=a_z, x=X+xi with 0<xi<=c_x,
  0<=y<=A_y(z)+C_y(xi).
Volume a_z area(P_C)+c_x area(P_A).

These three slabs are pairwise disjoint: AB has y>Y>=c_y while BC has y<=c_y; BC has z>Z>=a_z while CA has z<=a_z; CA has x>X>=b_x while AB has x<=b_x. They are all disjoint from the entire own D body, whose coordinate bounds are x<=d_x<=X, y<=d_y<=Y, z<=d_z<=Z. Each slab has one coordinate strictly exceeding the corresponding D bound. All slabs lie inside the expanded central box by the fiber maxima and the offset definitions.

Their sum of volumes is

  (b_x+c_x) area(P_A)+(c_y+a_y) area(P_B)+(a_z+b_z) area(P_C).    (1)

This pays the original cyclic motive's central truncations but the larger central box requires some extra thickness.

## Three additional prisms with shape-dependent translation

Write D_y(x) for the height of the y fiber in the actual xy projection of K_D at fixed x. It is not replaced by a box bound. Similarly D_z(y) is the height in D_yz and D_x(z) in D_xz.

If d_x>b_x, use the permitted mixed set P_A+D_xy to take

  b_x < x <= d_x,   0<=z<=a_z,
  D_y(x) < y <= D_y(x)+A_y(z).

This prism lies in the stated Minkowski sum by selecting the projected point (x,D_y(x),0) from D_xy and adding the appropriate vertical y fiber in P_A at z. Its volume, by Fubini, is precisely (d_x-b_x) area(P_A). It is disjoint from K_D even for a very nonrectangular K_D: any point of K_D at coordinate x has y<=D_y(x) by definition of projection, whereas the prism has strict greater y. It is disjoint from AB because x>b_x; from BC because z<=a_z<=Z; from CA because x<=d_x<=X. It lies in the expanded central box since its y<=d_y+a_y<=Y+a_y, x<=d_x<=X, z<=a_z. If d_x<=b_x take the empty prism, zero volume.

Similarly if d_y>c_y take in P_B+D_yz the prism

  c_y < y <= d_y,   0<=x<=b_x,
  D_z(y)<z<=D_z(y)+B_z(x).

It has volume (d_y-c_y) area(P_B). It lies above D's genuine yz projection height, is disjoint from BC by y>c_y, from CA by x<=b_x<=X, and from AB by y<=d_y<=Y. Its z<=d_z+b_z<=Z+b_z, so it is central. If the range is empty the prism contributes zero.

Finally if d_z>a_z take in P_C+D_xz the prism

  a_z < z <= d_z,   0<=y<=c_y,
  D_x(z)<x<=D_x(z)+C_x(y).

Volume (d_z-a_z) area(P_C). It is disjoint from D via its actual xz projection, from CA by z>a_z, from AB by y<=c_y<=Y, from BC by z<=d_z<=Z. Its x<=d_x+c_x<=X+c_x, so it is central.

The extra prisms are pairwise disjoint: the A prism has x>b_x and the B prism x<=b_x; the B prism has y>c_y and the C prism y<=c_y; the C prism has z>a_z and the A prism z<=a_z. Strict inequalities leave no interior overlaps; all shared boundaries are irrelevant to volume. If any coordinate extent is zero, the corresponding empty/zero-width intervals contribute zero volume without affecting the disjointness statements.

Their total volume is

  (d_x-b_x)_+ area(P_A)
  +(d_y-c_y)_+ area(P_B)
  +(d_z-a_z)_+ area(P_C).                                  (2)

Adding (1) and (2) yields exactly

  (X+c_x) area(P_A)+(Y+a_y) area(P_B)+(Z+b_z) area(P_C).

## Exterior own tails and conclusion

Inside the expanded central box, K_A's volume is at most (X+c_x) area(P_A), and similarly K_B and K_C are bounded by the two other displayed terms. Their truncated volume sum is therefore paid by the six disjoint slabs/prisms.

Outside the expanded central box each of A,B,C can exceed only its designated remaining coordinate: A only x (its y<=a_y and z<=a_z are within the other central extents), B only y, C only z. Their exterior own tails are pairwise disjoint and disjoint from all six central pieces. They lie in H as portions of own bodies. K_D lies entirely inside the expanded central box and was kept in full, disjoint from every allocated slab/prism and exterior tail. Adding all volumes gives

  Vol H >= Vol K_A+Vol K_B+Vol K_C+Vol K_D,

as claimed.

This is a genuine arbitrary-shape projection-fiber proof: the extra prism translations use the actual projection heights D_y(x), D_z(y), D_x(z), not the rectangular axis maxima that would create holes for non-box children.

## Actual transfer

By the independently proved exact generic macro plane composition, when this actual macro source type is replaced by sufficiently small nonempty actual clusters preserving strict intercenter rank gaps, each of the nine masks lifts to a Minkowski sum of the ACTUAL child plane-body projections. Its sole positive cyclic motif necessarily has T>0, so proper mixed endpoint sums that could be zero are excluded; all allowed mixed patterns have strict crossing margins. Thus H above is contained in the global plane body, for real nonnegative child weights and arbitrary actual child plane downsets. No lower-bound assumption on a child is used in the transfer. If children themselves satisfy the plane-count conjecture, this source-type gluing preserves it.

## Controls

Run `check.js` on 5,000 independent random quadruples of finite integer downsets. It constructs the six explicit allocated slabs/prisms from actual projection fiber maxima, verifies each exact membership in its permitted Minkowski set, checks pairwise disjointness including the full own D body and exterior tails, verifies the fiber-volume quotas, and compares the allocated total count to the original four own counts. The proof establishes general compact downsets beyond the finite controls.
