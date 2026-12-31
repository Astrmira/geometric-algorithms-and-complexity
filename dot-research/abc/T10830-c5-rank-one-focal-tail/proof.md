# Negative rank-one + positive definite exact convex no-safe-five, and continuous far-contrast PD+ND tail

**Theorem.** For any positive definite planar quadratic form A and negative rank-one form −B (B positive semidefinite of rank1, nonzero), there is a strictly convex ten-label stock on which the strict affine-quadratic triple traces of those two fixed forms cover all252 five-subsets. Thus no safe five exists. This settles the local fixed-radius obstruction existence on the entire smaller-positive-principal focal line α1=Rk1>1, α2=Rk2=1 (and the normal-flipped analogue). Moreover for positive-definite A,B, the opposite-definite PD+ND regime admits such a stock for all generalized-eigenvalue contrasts
  r > 6708868832511973447585718067929999/60511775385623363563982884033417
(approximately 110.9). This is a strict open far-contrast ray, with a separate exact rank-one endpoint. It complements the earlier continuous near-proportional interval; it does not by itself bridge all intermediate contrasts or solve unrestricted free H16.

## 1. Exact rational rank-one stock and trace families

Use the ten coordinates P integers in input.json divided by10^10. They form a strictly convex polygon in the listed counterclockwise order. The two forms are q_A=x²+y² and q_B=−x². The explicit rational point set was obtained by continuing the already certified near-proportional two22-triple family to increasingly large contrasts, then solving its limiting strict forced-circuit inequalities with the negative rank-one form and rationalizing the result. The existence proof uses exclusively the following exact checks.

Every ordered planar three-minor and every branch four-minor is nonzero. The exact strict affine-circuit feasibility test and the independent affine-parameter arrangement vertex enumeration agree on all45 pair masks and120 triple masks in each branch. The two exact triple families each contain22 triples. Their union covers all252 five masks (cover-map.json), hence zero safe fives. Both lists are exactly the same two families used in the prior near-proportional theorem; they are included in certificate.json. All affine witnesses for pairs/triples are explicit short rationals in the certificate, independently checked sign by sign. A positive definite pair A and negative rank-one B is congruent to (I,−c x²) for some c>0, followed by positive rescaling of the negative branch; affine coefficients remain free. Thus this one stock suffices for the general rank-one pair existence.

## 2. Exact continuous negative-definite contrast tail

Keep the planar stock fixed and replace the negative branch by q_eta=−x²−η y², η≥0. On every relevant ordered convex four-set Q, let λ_i be the alternating affine cofactor relation (+,-,+,-), and let s be the sign required of the circuit sum by the known22 negative-branch triple family. Exactly142 four-sets have a forced sign. Write
  v = s Σ λ_i (−x_i²),   u = s Σ λ_i (−y_i²).
Every exact v>0 is verified at η=0. For eta≥0 the required value is v+ηu. If u≥0 it stays positive automatically. If u<0 it stays strictly positive for η<v/(-u). Taking the exact minimum gives
  η_* = 60511775385623363563982884033417/6708868832511973447585718067929999.
Thus the same22 strict negative-form triples exist for every 0≤η<η_*; A stays unchanged, so all252 five-sets remain covered. At η=η_*/2 the verifier's conservative closed bound has every margin still positive, giving the recorded closed tail as well. After positive branch scaling, for η>0 this negative form is equivalent to −r x²−y² with r=1/η. Whitening the positive form and diagonalizing the negative magnitude proves the claimed entire open ray r>1/η_*. No claim is made at its finite boundary or for intermediate ratios not covered by a companion packet. Unforced four-minors may vanish at some η without affecting the strict trace existence; the forced circuit criterion is sufficient.

## 3. True physical radius-1 stock at the focal line

Choose physical tangent scaling Sx=1/2, Sy=1, principal normalized curvature K=(7,1). Define
  f_i=[7(Sx X_i)²+Y_i²]/2,
  p_i(h)=(h Sx X_i,h Y_i,h² f_i),
with h=10^-14 in certificate.json. The physical normal-sign negative and positive branch limiting forms are exactly
  (Sx X)²+Y²+2f = 2 q_A,
  (Sx X)²+Y²−2f = (3/2) q_B
respectively. Thus these are the actual limiting ball powers for the focal case, not arbitrary forms disconnected from ordinary geometry.

For each exact affine witness of the physical limiting form, write ell=(ell_x,ell_y), gamma, let a=(−ell_x/(2 Sx),−ell_y/2), delta=(gamma−||a||²)/2. For the actual ordinary ball of radius exactly1 take center
  c=(h a_x,h a_y,sigma(1+h² delta)).
The true normalized squared-distance power is identically the limiting affine quadratic witness PLUS h²(f_i−sigma delta)². The verifier rounds the rational affine coefficients only after directly rechecking every strict sign and selects one common h satisfying all witness-margin bounds. It recomputes the actual Euclidean powers of all78 real radius1 balls, 39 in each normal branch (17 pairs,22 triples). Every declared sign is strict and every one of the 252 physical five-masks is covered by an actual listed sphere triple. Physical coordinates and rational centers/radii/labels are in physical.json; cover-map.json maps each five-mask to a real strict branch triple. All spatial four-point and ordinary sphere-lift five-point GP determinants are nonzero.

In addition, the independent all-center finite stability proof of the previous known LD/PD packets verifies that every actual radius1 pair/triple belongs to its corresponding limiting branch (using positive affine circuits to bound normalized transverse coefficients and preserve all augmented determinant signs about ±1). The verifier checks all45 pair and120 triple masks, with its exact nonaffine and error bounds; the strict witness bank alone already suffices for the zero safe-five claim. Closed trace convention cannot restore safe fives.

For any C² surface point with α1>1, α2=1 (normalize by the prescribed positive radius R), physical normal forms are I+RK positive definite and I−RK negative rank1. They are congruent to the prescribed planar pair; finite strict witnesses transfer via the standard local ball-power limit to actual radius R on sufficiently small tangent scale. Thus the whole smaller-principal focal line admits local ten-point strict obstruction. For both positive supercritical α1>α2>1 the ratio ((α1−1)(α2+1))/((α1+1)(α2−1)) gives the negative/positive generalized eigenvalue contrast; use the tail above when it is sufficiently large, and the earlier near-proportional interval when close to1. Flip normal for negative same-sign curvatures.

**Scope:** actual local ten-point common-radius no-safe-five, no general all-contrast assertion yet; no extension to unrestricted16 H16 is inferred.
