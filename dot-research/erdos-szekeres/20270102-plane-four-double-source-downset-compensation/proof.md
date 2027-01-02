# Positive cyclic four-macro type 1: arbitrary downset compensation for both actual signs

## Macro pattern and allowed sets

A,B,C have the positive cyclic motif, with B->C role0, C->A role1, A->B role2. Add D with D->A role1 and D->B,D->C role2. This is the first of the three prime positive-motif four-root types. Its median score T=a(B)+c(C)+d(A) can have either strict sign in actual realizations. It has just the one positive motif.

Let K_A,K_B,K_C,K_D be arbitrary compact coordinatewise downsets in R^3_+, possibly with zero widths. Write a_x,a_y,a_z etc for their coordinate maxima. For this proof use P_A=pi_yz K_A, P_D=pi_yz K_D, P_B=pi_xz K_B, P_C=pi_xz K_C. Also use C_xy=pi_xy K_C and D_xy=pi_xy K_D. Coordinate-plane projections are embedded with missing coordinate zero, and sums are Minkowski sums.

The complete maximal proper mixed masks for the negative sign, in (A,B,C,D) order and role bits (1,2,4), are

  (6,0,0,3), (0,0,5,6), (6,4,3,0), (0,5,1,6),
  (6,5,1,2), (2,5,3,0).

For the positive sign they are

  (6,0,0,3), (6,5,0,2), (6,5,2,0), (0,0,5,6),
  (4,5,1,2), (0,5,1,6), (6,1,1,2), (4,5,3,0), (6,1,3,0).

A mask means the Minkowski sum of the cited child role projections, and one-axis terms are closed coordinate intervals. Each allocation below belongs to one of those masks or a mask subset. The masks arise by enumerating proper compatible macro chain triples and applying the strict positive-motif median sign criterion. In particular all base motif negative or positive patterns appropriate to the sign are included. Own child bodies are included separately.

**Theorem.** For either sign the actual permitted abstract union has volume at least the sum of the four original downset volumes. The arbitrary downset proof below uses explicit allocations, not the prior weighted box ray calculation.

## Common two lower slabs

Put I=b_x+c_x. Both signs permit

  P_C + P_D                         (mask 0,0,5,6)
  P_B + P_D + [0,c_x] e_x           (mask 0,5,1,6).

In the first set take x in [0,c_x], y in [0,d_y], z from 0 to C_z(x)+D_z(y), where C_z(x) is the z fiber maximum in P_C and D_z(y) in P_D. Its volume is c_x area(P_D)+d_y area(P_C).

In the second take x=c_x+xi with 0<xi<=b_x, y in [0,d_y], z from 0 to B_z(xi)+D_z(y). Its volume is b_x area(P_D)+d_y area(P_B).

The slabs are disjoint in x. Every point is in the indicated Minkowski sum by splitting its z between its two projected fibers. Together they pay

  I area(P_D)+d_y area(P_B)+d_y area(P_C).

They lie in x<=I,y<=d_y.

## Positive sign: upper slabs and one extra prism

Put Y=max(c_y,d_y), J=Y+a_y. The two allowed AB sets P_A+P_B+[0,c_y]e_y and P_A+P_B+[0,d_y]e_y correspond to masks (6,5,2,0) and (6,5,0,2). Use the larger offset and take the upper AB slab:

  x in [0,b_x], y=Y+eta for 0<eta<=a_y,
  z in [0,A_z(eta)+B_z(x)].

Its volume pays b_x area(P_A)+a_y area(P_B), and it is disjoint from both lower slabs by y>Y>=d_y.

For extra A, use x=b_x+xi with 0<xi<=c_x, z in [0,a_z], and

  max(d_y,C_y(xi)) < y <= max(d_y,C_y(xi))+A_y(z),

where C_y(xi) is the actual y fiber in C_xy. If d_y is the larger offset, this lies in P_A+[0,b_x]e_x+[0,c_x]e_x+[0,d_y]e_y (mask 6,1,1,2), taking the C x-axis coordinate xi. Otherwise it lies in P_A+C_xy+[0,b_x]e_x (mask 6,1,3,0), taking (xi,C_y(xi),0) from C_xy. The prism pays c_x area(P_A). It avoids the lower slabs by y>d_y and the AB slab by x>b_x. Also it avoids the actual own C body: if x>c_x, C has no such x; if x<=c_x, the downset projection implies C_y(x)<=C_y(xi), while the prism's y>C_y(xi). The original C body can be arbitrary, since this uses its genuine projection maximum. The whole prism lies in x<=I,y<=J.

If c_y>d_y, take an extra B prism in P_B+C_xy (subset of mask 4,5,3,0):

  d_y<y<=c_y, 0<=z<=b_z,
  C_x(y)<x<=C_x(y)+B_x(z),

where C_x(y) is the horizontal height in C_xy and B_x(z) is the x height in P_B. Its volume is (c_y-d_y) area(P_B). It avoids C own by x>C_x(y), the lower slabs by y>d_y, and AB by y<=c_y<=Y. To see disjointness from the A prism, a hypothetical common point has x=b_x+xi (xi>0) but x<=C_x(y)+B_x(z)<=C_x(y)+b_x. Hence xi<=C_x(y), so (xi,y) belongs to the downset C_xy and y<=C_y(xi), contradicting the strict A-prism y inequality. This includes the case of projection boundaries; all equal edges are zero-volume. This B prism is in x<=I,y<=J. If c_y<=d_y it is empty.

All four/five allocated lower/upper sets are thus mutually disjoint and have total volume

  I area(P_A)+I area(P_D)+J area(P_B)+d_y area(P_C).

This pays the truncated own volumes of A,D along x<=I, B along y<=J, and C along y<=d_y.

Keep C's entire own tail y>d_y: the lower slabs have y<=d_y, AB y>Y>=c_y, and both extra prisms were proved outside C. Keep B's own tail y>J; all allocated sets have y<=J, and C cannot reach beyond J>=c_y. These tails have x<=c_x or b_x, hence x<=I.

It remains to pay A and D's own tails x>I, which may overlap one another. At each fixed x>I,z let a(x,z),d(x,z) be their actual y-fiber lengths (zero if empty). If both positive, x<=d_x,z<=a_z. The mixed set P_A+D_xy (mask 6,0,0,3) then supports all y up to A_y(z)+D_y(x)>=a(x,z)+d(x,z). If only one is positive, the corresponding own body supplies that length. Thus the union, restricted to x>I, contains at each (x,z) the interval of length a(x,z)+d(x,z), paying the two actual tail volumes exactly by Fubini. This region is disjoint from every previously allocated set and B,C tails, all x<=I.

This proves the positive-sign theorem.

## Negative sign: crossed upper placement

Put J=d_y+a_y (no max with c_y). Keep the same two lower slabs.

Use the negative allowed mask (6,5,1,2) to place the upper AB slab WITH BOTH offsets:

  x=c_x+xi, 0<xi<=b_x;
  y=d_y+eta, 0<eta<=a_y;
  z in [0,A_z(eta)+B_z(xi)].

This is P_A+P_B+[0,c_x]e_x+[0,d_y]e_y. Its volume is b_x area(P_A)+a_y area(P_B); it avoids lower slabs by y>d_y and C own by x>c_x.

The extra A prism is now crossed:

  x in [0,c_x];
  z=b_z+zeta, 0<zeta<=a_z;
  max(d_y,C_y(x)) < y <= max(d_y,C_y(x))+A_y(zeta).

If C_y(x) is the larger offset, use P_A+C_xy+[0,b_z] e_z (mask 6,4,3,0). Otherwise use P_A+[0,c_x]e_x+[0,d_y]e_y+[0,b_z]e_z (mask subset of 6,5,1,2). It pays c_x area(P_A). It avoids the lower slabs by y>d_y, AB by x<=c_x, C own by y>C_y(x), and B own by z>b_z. It need not remain at y<=J: the z inequality ensures it does not overlap B's exterior own tail even if its y extends higher.

The four disjoint sets pay

  I area(P_A)+I area(P_D)+J area(P_B)+d_y area(P_C),

the same truncation quotas with J=d_y+a_y. Keep the portion of C own with d_y<y<=J directly, which is disjoint from all four (by the C-own nonoverlap above). For y>J, both B and C may have exterior own tails. At fixed y,z, their actual x-fiber lengths b(y,z),c(y,z) can be paid by a single interval from x=0 to their sum: if both positive the allowed mixed set P_B+C_xy (subset of mask 2,5,3,0) has x height B_x(z)+C_x(y)>=b(y,z)+c(y,z); if only one is positive use its own. This region at y>J is disjoint from lower and AB slabs (which have y<=J), and from A extra whenever B/C both positive, since their common z must satisfy z<=b_z while A extra z>b_z. If a lone C tail has z>b_z it is still disjoint from A extra by the already proved C-own projection condition. A lone B tail never has z>b_z. All this allocation has x<=b_x+c_x=I.

Finally the far-x A/D tails x>I are paid together by P_A+D_xy exactly as in the positive case, disjoint from all other pieces. Summing volumes proves the negative-sign theorem.

## Scope and geometric transfer

The theorem works for arbitrary compact downsets; projection fiber inequalities and integrals remain valid for zero-width/zero-area pieces. Tail-fiber lengths and all translations are measurable; strict inequalities at boundaries can be changed on zero-volume slices. Every use of a shifted height is a genuine projection of a specified child; two independent axis maxima from the same child are never assumed where a projection is required.

The macro has a unique positive motif. For actual strict centers with its T nonzero, all proper mixed endpoint sums are nonzero unless the pattern is not mixed; thus exact generic plane composition applies to sufficiently small actual clusters of these centers. Their K_i are the actual plane bodies, with pair projections equal to unrestricted pair capacities by the proved plane pair lemma. The abstract packing therefore proves the corresponding physical four-child plane-volume transfer for arbitrary child plane shapes. At T=0 atomic centers include either strict-sign pattern subset and the abstract inequality still bounds their plane volume; arbitrary thick clusters at exactly T=0 do not automatically obey the strict-margin transfer.

## Controls

The checker constructs both sign allocations for 2,500 independent quadruples of finite integer downsets. It explicitly tests exact membership of every allocated cell in the allowed macro Minkowski union, absence of allocation overlaps, exact projection slab quotas, and the final count. It reconstructs the far-x and high-y overlapping own tail fibers and pays their sums as in the proof. This checks arbitrary nonrectangular shapes, not only full boxes.
