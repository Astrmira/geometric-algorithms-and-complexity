# Positive cyclic four-macro type 3: exact fiber overlap repair for both signs

## Macro and permitted mixed sets

A,B,C have the positive motif B->C role0, C->A role1, A->B role2. Add D with D->A and D->B in role1, C->D in role2. This is the third prime four-root positive-motif type, with a unique positive motif and both signs of its median sum possible for actual centers.

Let K_A,K_B,K_C,K_D be arbitrary compact coordinatewise downsets in R^3_+. Denote axis maxima a_x,a_y,a_z etc. Write P_A^{yz}, P_B^{xz} etc for their genuine coordinate-pair projections, with absent coordinate zero.

The maximal proper mixed role masks in (A,B,C,D) order, bits 1,2,4, are the same four extras for both signs plus the relevant three base motif patterns:

Both signs extras:
  (0,0,6,5), (6,4,2,1), (6,4,0,3), (0,6,0,3).

Negative base:
  (6,4,3,0), (6,5,1,0), (2,5,3,0).

Positive base:
  (6,5,2,0), (4,5,3,0), (6,1,3,0).

They are obtained by enumerating compatible macro chain triples and applying the unique motif sign criterion. A mask means its Minkowski sum of projections. Let H be their union together with all own bodies.

**Theorem.** Vol H >= sum_V Vol K_V for either sign. The proof is a shape-adaptive injection/volume allocation with exact repair of the only allowed overlap, rather than a slab quota estimate that assumes full coordinate boxes.

## Projection heights and B,C,D allocation

For each fixed x, denote by D_y(x) the maximum y in the xy projection of K_D and D_z(x) the maximum z in the xz projection; both are nonincreasing functions of x on [0,d_x]. Similar notation is used for other actual projection fibers, with the value zero outside the appropriate width if needed. Downset fibers are measurable origin intervals.

Keep K_D itself.

For x<=d_x, take every point (x,y,z) of the ACTUAL own B body and translate y to y+D_y(x), retaining x,z. This lies in P_B^{yz}+P_D^{xy} (mask 0,6,0,3), by selecting (x,D_y(x),0) from D_xy and the actual B pair projection point (0,y,z). This fiberwise translation preserves the volume of B on x<=d_x. For x>d_x leave B's own points unchanged. Denote this allocated B set by R_B.

For x<=d_x, translate every point of actual C by shifting z to z+D_z(x), retaining x,y. This lies in P_C^{yz}+P_D^{xz} (mask 0,0,6,5), and preserves its volume. For x>d_x leave C own. Denote it R_C.

These allocations are disjoint from K_D in volume: for x<=d_x their respective shifted y or z lies strictly above the actual corresponding D projection height for positive original coordinates; for x>d_x D is absent. We may ignore zero-coordinate boundaries, which have zero three-dimensional measure.

They may overlap each other, so we must pay the duplicate measure, not assume disjointness.

At every fixed y,z, the x coordinates of R_B lie in [0,B_x(z)], because the transformation retains x,z (including for the unshifted x-tail). Similarly R_C's x coordinates lie in [0,C_x(y)] because it retains x,y. Let delta(y,z) be the one-dimensional measure of the intersection of these two allocated x fibers. It is nonnegative and <=min(B_x(z),C_x(y)), and measurable by Fubini.

Repair the duplicate measure by adding the rightmost interval

  B_x(z)+C_x(y)-delta(y,z) < x <= B_x(z)+C_x(y)

at that y,z whenever delta>0. This entire added interval is in the allowed mixed pair P_B^{xz}+P_C^{xy} (subset of mask 2,5,3,0 for negative, or 4,5,3,0 for positive). That mixed set supplies x from the sum of the two projected x fibers at fixed z,y, respectively. The repaired interval lies strictly beyond max(B_x(z),C_x(y)) up to null endpoints, hence outside both R_B and R_C. Integrating its length pays exactly the overlap volume.

It is also disjoint from K_D. If delta>0, select an x from the overlapping fiber off measure-zero boundaries. If that x>d_x, every repaired x is still larger and D is absent. Otherwise the overlapping allocated point has y>D_y(x) and z>D_z(x). Every repaired x' is strictly greater than max(B_x(z),C_x(y))>=x. If x'<=d_x at all, the nonincreasing D projection heights remain <=the old ones, so D is absent there. Thus even nonrectangular D bodies cannot meet the repair.

Every repaired point has y<=c_y (retained by R_C) and z<=b_z (retained by R_B). The repair x upper endpoint is at most I=b_x+c_x. These two bounds are important for the remaining A allocation.

Consequently K_D, R_B union R_C, and their overlap-repair region pay exactly the three own volumes B,C,D, with no overlapping interiors between those three allocated pieces.

## Allocation of A where x<=d_x (both signs)

For each actual own A point (x,y,z) with x<=d_x, transform it to

  (x, y+max(D_y(x),c_y), z+b_z).

If D_y(x) is the larger offset, this point is in P_A^{yz}+P_D^{xy}+[0,b_z]e_z (mask 6,4,0,3), choosing the projected D point (x,D_y(x),0). If c_y is larger, it is in P_A^{yz}+[0,d_x]e_x+[0,c_y]e_y+[0,b_z]e_z (mask 6,4,2,1). The fiberwise translations preserve the A volume at every x.

This allocation has y>c_y and z>b_z (up to zero-coordinate boundaries). Therefore it is disjoint from R_C (retains y<=c_y), R_B (retains z<=b_z), and the repaired overlap region (both bounds). It also avoids D own, because y>D_y(x). Later A allocations keep x>d_x, so cannot collide with it.

## Remaining A tail: positive sign

Handle x>d_x by the following three disjoint x ranges, omitting empty ranges if d_x exceeds a threshold.

If x<=b_x, translate actual A's pair coordinates to

   y'=y+c_y,    z'=z+B_z(x).

This lies in P_A^{yz}+P_B^{xz}+[0,c_y]e_y (positive base AB mask 6,5,2,0). At x>d_x, B and C allocated bodies were left unshifted. The new z exceeds B_z(x), so avoids B; y exceeds c_y, so avoids C and the overlap repair. D is absent. Translation preserves the actual A fiber measure.

If b_x<x<=I=b_x+c_x, write xi=x-b_x and use

   y'=y+C_y(xi),   z'=z.

This belongs to P_A^{yz}+C_xy+[0,b_x]e_x (positive CA mask 6,1,3,0). It avoids B because x>b_x. It avoids C because, when x<=c_x, the downset height C_y(x)<=C_y(xi) and y'>C_y(xi); otherwise C is absent. For overlap repair, if y' lies in the C projection domain then y'>C_y(xi) implies C_x(y')<xi by downset fiber duality; outside that domain take C_x(y')=0, still <xi. Thus

   x=b_x+xi > b_x+C_x(y') >= B_x(z')+C_x(y'),

so the point is beyond the repair's upper x endpoint. D absent as before.

For x>I leave A own. It is outside B,C own x extents, D (x>d_x), and the repair upper bound I. Thus all A tail pieces can be included disjointly, preserving their total volume.

## Remaining A tail: negative sign

Use the exact opposite ordering of the B and C offsets.

For d_x<x<=c_x translate

   y'=y+C_y(x),   z'=z+b_z

in P_A^{yz}+C_xy+[0,b_z]e_z (negative CA mask 6,4,3,0). This avoids C by its true projection height, avoids B and repair because z'>b_z, and avoids D by x>d_x.

For x>max(d_x,c_x) and x<=I, write xi=x-c_x and translate

   z'=z+B_z(xi),   y'=y

in P_A^{yz}+P_B^{xz}+[0,c_x]e_x (negative AB mask 6,5,1,0). It avoids C because x>c_x, B by B_z(x)<=B_z(xi) when x within B's domain, and repair because z'>B_z(xi) implies B_x(z')<xi, so

   x=c_x+xi > c_x+B_x(z') >= C_x(y')+B_x(z').

The same convention applies when z' is outside B's projection domain. D is absent. For x>I leave A own.

Again all A pieces are disjoint by x, mutually disjoint from K_D, R_B union R_C, and repaired overlap, and preserve their exact own volumes.

## Conclusion and scope

The allocated regions together have total volume

  Vol K_D + Vol R_B + Vol R_C
    - Vol(R_B intersect R_C) + integral delta(y,z) dy dz
    + Vol K_A
  = sum_V Vol K_V.

They all lie in H and are pairwise disjoint after counting the R_B/R_C union only once. This proves the arbitrary compact downset inequality for both signs. Boundary slices with zero coordinates or exact height equalities have zero three-dimensional measure; zero-axis-width children contribute zero demand but may still supply permitted lower-dimensional projection pieces. No positivity of every extent is assumed. The measurable fiber translations preserve volume by Fubini, and the repaired interval family is measurable through the overlap-length function delta.

The unique positive motif has either strict sign in actual realizations. By the exact plane macro composition theorem both sign patterns lift to sufficiently small actual clusters preserving actual stage rank gaps, using actual plane child bodies and their proved unrestricted pair projections. Thus the arbitrary-child transfer is valid without assuming the children individually satisfy the count conjecture. Inductive count preservation follows when they do. Atomic T=0 permits either sign-pattern subset and the same volume inequality, but arbitrary thick T=0 requires separate endpoint sign control or a preliminary generic perturbation; no automatic thickening is claimed.

## Controls

The checker tests 3,000 arbitrary finite integer downset quadruples in both signs. It translates every own A/B/C cell exactly as described, retains D, measures the actual B/C fiber overlap, adds the exact rightmost repair intervals, checks disjointness from all previous allocations, and verifies every cell belongs to a permitted macro Minkowski set. It checks volume preservation by each fiber translation and equality of the allocated union count with the sum of all own counts. These controls test shape-dependent repair rather than rectangular box widths.
