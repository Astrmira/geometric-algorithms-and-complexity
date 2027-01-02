# Straddled split-B module: arbitrary downset plane compensation

## Macro and masks

Start with the positive cyclic motif A,B,C; split B into consecutive centers P,Q, both with incoming role2 from A and outgoing role0 to C. The internal edge is Q->P in role1. The motif median sums T_P=a(P)+c(C)+d(A) and T_Q=a(Q)+c(C)+d(A) satisfy T_P<T_Q because Q->P in role1 decreases a. Suppose T_P<0<T_Q.

Own child compact coordinatewise downsets K_A,K_P,K_Q,K_C may be arbitrary, with their axis maxima denoted by the corresponding lowercase letters. Use actual pair projections and fiber maxima, with a height zero outside the projection domain.

The maximal plane-admitted proper mixed masks in (A,P,Q,C) order are

  (0,6,3,0),
  (6,0,5,2), (6,5,0,1),
  (2,5,0,3), (4,0,5,3),
  (6,4,1,3).

In words these give the internal pair P_yz+Q_xy; positive AB with Q_xz and C_y offset; negative AB with P_xz and C_x offset; negative BC with P_xz and A_y offset; positive BC with Q_xz and A_z offset; and one CA mixed set A_yz+C_xy+[0,q_x]e_x+[0,p_z]e_z having BOTH offsets from the split children. The last corresponds to the compatible macro triple Q,C in role0; C,A in role1; A,P in role2, and has strict lower T_P<0 and upper T_Q>0. This mixed body crossing the two sign branches is the essential resource.

**Theorem.** For arbitrary compact coordinatewise downsets, the union H of these sets and the four own bodies has volume at least the sum of the four own volumes.

## Allocate P and Q, repair their overlap exactly

For every own P point (x,y,z), if y<=a_y translate x to x+c_x and leave y,z. The translated point belongs to the negative AB mixed set A_yz+P_xz+[0,c_x]e_x, choosing the A y-axis coordinate y and the P xz point. If y>a_y leave own P unchanged. Call the allocated set R_P. The translation preserves y and z and preserves volume because the two y ranges are disjoint.

For every own Q point, if y<=c_y translate z to z+a_z, retaining x,y. This lies in the positive BC mixed set Q_xz+C_xy+[0,a_z]e_z, using C's y-axis coordinate y. If y>c_y leave own Q unchanged. Call this R_Q. It preserves volume and preserves x,y.

The two allocated sets may overlap. At fixed x,z let delta(x,z) be the length of their overlapping y fiber. Since R_P retains y,z, any R_P y value is <=P_y(z) (actual yz projection height), and since R_Q retains x,y any R_Q y value is <=Q_y(x). Thus delta<=min(P_y(z),Q_y(x)). Add the rightmost interval

  P_y(z)+Q_y(x)-delta(x,z) < y <= P_y(z)+Q_y(x)

at that fixed x,z. This repair belongs to the internal pair Minkowski body P_yz+Q_xy (mask 0,6,3,0). It lies beyond the larger projected y height, hence disjoint from both R_P and R_Q, and pays exactly their overlapping volume by integrating delta. Define this repair region R.

Whenever delta>0, the overlap lies within x<=q_x (retained by Q) and z<=p_z (retained by P). The repair also retains those fixed x,z bounds. We will allocate A and C elsewhere.

## A and C outside the central joint rectangle

Put I=c_x+max(p_x,q_x), K=a_z+max(p_z,q_z).

Allocate A's actual own fibers in the following disjoint x ranges.

1. For x<=q_x, translate
   y'=y+c_y, z'=z+max(p_z,Q_z(x)).
   If p_z is the larger shift, this lies in the joint CA set with Q_x axis x, P_z axis p_z, and C_y axis c_y. Otherwise it lies in positive AB Q, using (x,Q_z(x)) from Q_xz and C_y offset.
   It avoids R_P because R_P retains z<=p_z. It avoids R_Q in its low-y range by y'>c_y, and in its high-y own range by z'>Q_z(x). It avoids repair by z'>p_z.

2. For q_x<x<=q_x+c_x, defer to the joint central allocation below, retaining x and shifting z by p_z.

3. For q_x+c_x<x<=I, write xi=x-c_x. This nonempty range requires p_x>q_x, and q_x<xi<=p_x. Translate
   z'=z+P_z(xi), y'=y
   in negative AB P with c_x offset. It avoids R_Q by x>q_x, avoids low-y shifted R_P because at this x its original x was xi and its z<=P_z(xi), and avoids high-y own R_P because y<=a_y. Repair absent by x>q_x.

4. For x>I leave own A, beyond R_P's possible shifted extent c_x+p_x, R_Q's extent q_x, and repair.

Allocate C in the following disjoint z ranges.

1. For z<=p_z translate
   y'=y+a_y, x'=x+max(q_x,P_x(z)).
   If q_x is larger, use joint CA with P_z axis z, Q_x offset q_x and A_y axis a_y. Otherwise use negative BC P with its A_y offset and P_xz projected height. This avoids R_Q because R_Q retains x<=q_x; it avoids low-y shifted R_P by y'>a_y and high-y own R_P by x'>P_x(z). It avoids repair by x'>q_x.

2. For p_z<z<=p_z+a_z, defer to the joint central allocation, shifting x by q_x.

3. For p_z+a_z<z<=K write zeta=z-a_z, so p_z<zeta<=q_z. Translate
   x'=x+Q_x(zeta), y'=y
   in positive BC Q with a_z offset. It avoids R_P by z>p_z; avoids low-y shifted R_Q at this z because that Q's original z was zeta and x<=Q_x(zeta), and avoids high-y own R_Q because y<=c_y. Repair absent by z>p_z.

4. For z>K leave own C, beyond R_Q's shifted extent a_z+q_z, R_P's extent p_z, and repair.

Each nondeferred transformation is a measurable fiber translation in its coordinate range, preserving exact own volume.

## Joint central rectangle

A's deferred part has q_x<x<=q_x+c_x and its original z coordinate shifted by p_z. C's deferred part has p_z<z<=p_z+a_z and its original x shifted by q_x. Thus both lie over the common (x,z) rectangle

  q_x<x<=q_x+c_x,   p_z<z<=p_z+a_z.

At fixed x=q_x+xi,z=p_z+zeta in this rectangle, let h_A be the actual own y-fiber length of A at (x,zeta), and h_C that of C at (xi,z). They are respectively <=A_y(zeta) and <=C_y(xi). Allocate the single interval 0<=y<=h_A+h_C. It lies in the joint CA set A_yz+C_xy+[0,q_x]e_x+[0,p_z]e_z, which has y capacity A_y(zeta)+C_y(xi) here. Integrating the sum pays both actual deferred volumes. This entire rectangle is disjoint from R_P (z>p_z), R_Q (x>q_x), and the repair (both opposite bounds). It is disjoint from all other A allocations by its x range and from other C allocations by its z range.

## Pairwise disjointness of remaining A and C allocations

For transparency check all region pairs. Call the nondeferred A regions A1,A3,A4 and C analogues C1,C3,C4.

A1 has x<=q_x,y>c_y,z>p_z. It avoids C1 (z<=p_z), C3 (y<=c_y), and C4 (A1 z<=a_z+max(p_z,q_z)=K). The joint rectangle has x>q_x and so misses A1.

A3 has x>q_x+c_x, y<=a_y, z<=p_z+a_z. It avoids C1 (y>a_y), the joint rectangle (x<=q_x+c_x), C3 (z>p_z+a_z), and C4 (z>K).

A4 has x>I. Every allocated C point has x<=I: C1 x<=c_x+max(q_x,p_x)=I, joint x<=q_x+c_x, C3 x<=q_x+c_x, C4 own x<=c_x. So A4 is disjoint from all.

C1 has z<=p_z, hence misses the joint rectangle. C3 and C4 are beyond p_z+a_z and hence also miss it. All A regions are mutually disjoint by x ranges; all C regions by z ranges. The joint rectangle replaces the two deferred parts by their exact summed y fibers.

Every allocated A/C region was separately shown disjoint from R_P,R_Q and their repair. Thus the sum of their volumes can be included with the repaired P/Q allocation.

## Conclusion and scope

The total disjoint volume is exactly Vol K_A+Vol K_P+Vol K_Q+Vol K_C, because every own piece was translated measure-preservingly, the overlapping P/Q duplication was compensated by exactly its measure, and the deferred A/C fibers by exactly their sum. All lies in the allowed mixed/own union H. This proves the arbitrary downset inequality.

Zero-coordinate and equality-boundary slices have zero three-dimensional volume; if an extent is zero, corresponding ranges are empty or null, and the same formulas apply. Projection height functions are genuine downset fiber maxima, measurable and nonincreasing in their fixed coordinate. The repair length is measurable by Fubini over two measurable translated sets. No independent use of two unrelated maximal coordinates from one child is assumed.

The two nonzero opposite signs give strict plane-cut margins for the proper mixed macro patterns; actual sufficiently small clusters with this macro inherit the theorem via exact generic plane composition of their actual plane bodies. If a motif median is exactly zero, using any compatible strict-sign subfamily is valid for the unthickened macro; arbitrary exact-zero thick clusters need separate sign control.
