# Reciprocal-midpoint slope and folded-sign coupling in C4

## Scope and coordinate convention

The source angular construction (05-seven-lower.tex, "The linear comparisons") explicitly uses geometric mean coordinates with endpoint maps multiplying a coordinate by sqrt(g) and its reciprocal, up to scale. Normalize determinants, so in the middle Euclidean frame the two endpoint quadratic forms are Q and Q^{-1}. This also follows from the positive-definite geometric mean identity. Rotate the middle frame so the common projection-cut chord lies vertically downwards. The endpoint Euclidean frames are similarly rotated to align the same cut and its rightward half-plane. Write

    Q=[[a,b],[b,c]],   ac-b²=1,  a,c>0.
    Q^{-1}=[[c,-b],[-b,a]].

Rightward projective direction angles theta_0,theta_+,theta_- in (0,1) are measured from negative vertical in units of pi. Write their slopes m=-cot(pi theta_0), p=-cot(pi theta_+), q=-cot(pi theta_-). An orientation-preserving endpoint map with its second column vertical and determinant one is the unique lower-triangular Cholesky-type factor L with L^T L=Q; hence

    L_+=[[1/sqrt(c),0],[b/sqrt(c),sqrt(c)]],
    L_-=[[1/sqrt(a),0],[-b/sqrt(a),sqrt(a)]].

(The remaining common endpoint scale has no effect on directions.) Consequently the exact simultaneous slope relations are

    p = c m+b,    q = a m-b,
    p+q=(a+c)m,  a+c>=2.

This extra coupling is specific to reciprocal endpoint forms in the middle frame, not merely to arbitrary three pairwise projective-compatible angular frames.

## Two cheap sign disjunctions

Since theta=1/2+atan(m)/pi and atan is odd increasing, sign(atan(p)+atan(q))=sign(p+q). Thus sign(theta_++theta_--1)=sign(theta_0-1/2), including zero. For a candidate with opposite signs and s indicating the side of theta_0, the following two rows give a covering disjunction:

    s*(theta_0-1/2)<=0  OR  -s*(theta_++theta_--1)<=0.

Likewise if m>0 then p+q>=2m, so p,q cannot both be below m; for m<0 they cannot both be above m. Thus a covering three-row disjunction is

    s*(theta_0-1/2)<=0 OR -s*(theta_+-theta_0)<=0 OR -s*(theta_--theta_0)<=0.

Vertical directions have all three coordinates equal to the cut value (0 or 1), so no special strict branch is required there.

## Folded half-period sign law

Let H=theta_++theta_--2 theta_0. For any nonvertical direction, H is strictly between -1 and 1: if theta_0<1/2, the preceding sum law gives 0<theta_++theta_-<1, and if theta_0>1/2 the sum is in (1,2); the horizontal case theta_0=1/2 gives H=0. The imaginary coefficient of

    (1+i p)(1+i q)(1-i m)^2

therefore has the same sign as H, including zero. On substituting the reciprocal slope relations and ac-b²=1 this coefficient is precisely

    T(m)=m [ A(1-m²)+ B m ],
    A=a+c-2-2b²,   B=2b(a-c).

This follows by expanding (p+q)(1-m²)-2m(1-pq). In particular

    T(-1/m)=T(m)/m^4

for m!=0. Orthogonal midpoint directions correspond to theta_0 shifted by 1/2 modulo 1 and slope -1/m. Their H signs are identical (not necessarily magnitudes). The horizontal and cut directions have H=0. On the first half (negative slopes, theta_0 in (0,1/2)) the bracket A+B m-A m² has at most one negative root: when A!=0 its two real roots have product -1, when A=0 it is linear or identically zero. Thus after folding theta_0 modulo 1/2 the nonzero signs of H can change at most once, in both halves with the same sequence. The identity is exact even if A=B=0 (all H vanish).

In particular, for three known-increasing middle directions i,j,k, if all occupy the same open half, an alternating sign pattern sH_i>0, sH_j<0, sH_k>0 is impossible. Choose side t=+1 for the upper half and -1 for lower. If the actual directions fail to all occupy that half, then t*(theta_e-1/2)<=0 where e=i for t=+1 and e=k for t=-1, by their order. Therefore the following four-child linear disjunction is valid:

    t*(theta_e-1/2)<=0 OR s*H_i<=0 OR -s*H_j<=0 OR s*H_k<=0.

Use prefix partitions identically to the other angular cuts. Mixed-half folded order constraints are possible as further disjunctions, but are not required for this four-way form. Every row is affine rational in the three angular frames, with no numerical trigonometry or contrast estimate.

## Independent exact controls

The sign polynomial is checked against rational alternating-series arctangent intervals for 96 actual reciprocal metric pairs. The replay verifies 3,578 strictly nonzero H signs (150 with |H|<1/1000), 110 zero H cases, 3,688 sum/side comparisons, 3,592 folded polynomial identities, and 710,056 ordered folded triples, all exact.

For an independence control use actual triangular linear maps with p=m+1, q=4m-1. These preserve the same projective cut and all direction orders; every pairwise projective cross-ratio and displacement-order lemma holds. They also satisfy p+q=5m and hence the simple sum/side laws. But they are not reciprocal: ac-b²=3. At slopes m=-3,-1,-1/10 all in the same open half, the exact sign of H is -,+,-, as verified with the general imaginary-coefficient polynomial and rigorous arctangent intervals. This shows the folded restriction is genuine additional middle-frame information beyond the pairwise projective constraints and simple slope-sum sign rules.

Numerical pilot (not an exclusion proof): in 12 base class-3 angular solutions at G=11, 12 violate the simple sign law, 11 the both-shift law, and 10 a same-half folded triple. In 54 positive-margin solutions from 160 re-opened old G=10 leaf regions at G=11, 16 violate simple sign, 25 both-shift, and all 54 violate the same-half folded law. No new global contrast bound is asserted; full exact certificate coverage is required.

