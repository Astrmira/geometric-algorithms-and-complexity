# Same-radius obstruction for the remainder of the largest-principal focal line

**Theorem.** At any C² nonumbilic surface point with Rk1=1 and Rk2≤−1, every neighborhood contains a ten-point stock with no safe five, all its covering true triple traces witnessed by strict ordinary balls of radius exactly R. Together with the companion c5-focal-subcritical packet, this establishes the existence at **every largest principal focal point**, Rk1=1 and k2<k1 (including arbitrarily strongly negative second curvature). The orientation and principal axes may be changed. This still is not the case where the other curvature is strictly larger than the focal positive curvature.

Normalize R=1. On a single planar rational stock P=[(-60,49),(44,-11),(-17,8),(-51,-68),(-30,55),(1,-15),(7,-63),(18,-2),(-5,16),(56,1)], let U=(0,1). Two separate strict cap cover pairs are:
- U and V0=(1,0): each has 30 cap triples. A 31-triple witness subfamily covers all252 five-subsets.
- U and V1=(9056895338473/3972442694210,−1): 30 and29 cap triples. A 28-triple witness subfamily covers all252 five-subsets.

These are actual strict quadratic+affine signs, not abstract sign patterns. Explicit rational affine inequalities are in the certificate. The independent verifier divides back by branch leading scale to check the exact unscaled U, V0 or V1 witness, separately from physical stock verification.

For K=(1,−1), physical scales s1=s2=1 give leading forms Qplus=2U,Qminus=2V0, so strict witnesses transfer directly. For any real K2<−1 take t=(K2+1)/(K2−1) in (0,1), choose s1²=t V1_x/2, s2²=(1−t)/2. Then Qplus=U and Qminus=tV1, since K1=1 and K2=−(1+t)/(1−t). Each witness for V1 multiplied by t preserves the strict signs. For general C² local immersion use p_i(h)=(h s1 x_i,h s2 y_i,f(h s1 x_i,h s2 y_i)); the direct fixed-R ball-center formula from the two previous packets realizes all signs by choosing sufficiently small h. No uniformity in h across curvature ratios is asserted.

Physical rational controls in certificate.json: K=(1,−1) and K≈(1,−3), h=10^-8, all balls radius1 and rational centers (59 total), 504 five-masks covered,120 planar determinants,840 branch four-minors,420 spatial four-minors,504 spherical lift five-minors all nonzero. Minimum scaled power margin at least 0.39999999 and 0.02678 respectively. The second case uses rational scales with small rounding, preserves exact K1=1 and K2<−1, and the exact unscaled leading V1 certificate was checked independently.
