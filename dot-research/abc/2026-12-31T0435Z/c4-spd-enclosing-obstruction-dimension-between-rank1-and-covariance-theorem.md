# The true enclosing-obstruction dimension sits strictly between rank-one and PSD exposure

Let Q be any nonempty palette of real positive-definite symmetric d×d matrices, representing actual translated ellipsoids {x:x^T A x≤1}. For each finite subpalette define three kinds of independence, and take κ_R(Q), κ_E(Q), κ_P(Q) to be the suprema of the corresponding independent finite subset sizes.

* Rank-one independence: for every A_i there is v_i with v_i^T A_i v_i=1 and v_i^T A_j v_i<1 for every j≠i.
* Enclosing-obstruction independence: for every A_i there is a finite stock T_i which cannot be contained at that metric even with closed boundary, but is strictly containable at each of the other actual metrics (each may use a different center).
* PSD independence: for every A_i there is a positive-semidefinite matrix M_i with tr(A_i M_i)=1 and tr(A_j M_i)<1 for every j≠i. Positive-definite M_i gives the same finite subsets by a small strict perturbation and normalization.

The second definition does not require a priori robust margins: if own metric fails closed while others fit closed, scaling all sites uniformly by a factor slightly below 1 preserves own strict failure while making all others strictly fit. If own metric fails open while others fit open, scaling slightly above 1 gives the same robust version. This uses finite actual shape set, the homogeneity of minimum enclosing radius, and strict original margin on the side where it is needed. At most d+1 sites in each T_i suffice, by the own minimum enclosing ball support. Thus κ_E refers to true finite geometric tests, not arbitrary high-complexity stocks.

**Theorem.** For both open and closed conventions,

    (d+1) κ_R(Q) ≤ sup_{nonempty S⊆Q} h(S) ≤ (d+1) κ_E(Q)
                      ≤ (d+1) κ_P(Q).

For any fixed S also h(S)≤(d+1)κ_E(S). Moreover κ_R≤κ_E≤κ_P and each inequality can be strict already for four rational planar ellipses.

## Bounds

Rank-one independence gives a two-site separating test: choose a diameter ±v_i, enlarge it slightly; the own metric strictly fails and all others strictly fit. Thus κ_R≤κ_E. For an enclosing-obstruction T_i, take its own metric A_i minimum enclosing support with positive weight and center equal to their convex combination. Its covariance L_i≥0 satisfies m_{T_i}(A_i)=tr(A_i L_i)>1, and tr(A_j L_i)≤m_{T_i}(A_j)<1 at every other metric, via the weighted variance identity. Normalize by the own value to obtain a strict PSD exposer, giving κ_E≤κ_P.

For the stronger Helly upper, let P be minimally infeasible at S and let each deletion i have an actual witness metric A_i∈S (repetitions allowed). For each i choose a ≤d+1 maximum-radius support T_i of P at A_i, which fails that metric. On the indexed deletion nodes say support T_i covers j when T_i fails metric A_j; failure is for the actual open or closed convention. Always j∈T_i if covered, since otherwise T_i⊆P\j, which fits by assumption. The supports cover all indices, and any inclusion-minimal subcover has a private deletion node for each selected support. Those private nodes have distinct metric matrices and every selected support fails its own private metric while fitting each of the other private metrics. Scaling as above converts these conditions to the strict enclosing-obstruction definition. Hence at most κ_E(S) supports are selected, and their union contains every deletion index. This proves |P|≤(d+1)κ_E(S).

For the lower, for every finite k-element rank-one independent subset use an isolating diameter ±v_i. In its own inner product, choose a flat simplex with one site tending to −v_i and d sites tending to v_i whose unit-boundary gradients have a strictly positive dependence, all d-subsets independent. For instance transform to Euclidean coordinates and use one −e_1 and d unit points with small transverse centered regular (d−1)-simplex offsets around +e_1. Every deletion leaves active gradients in a strict halfspace and a tiny center shift puts all retained points in an open ball. Slightly enlarge the full simplex to fail the own metric while preserving the finitely many deletion inequalities. All vertices and center shifts tend respectively to the isolating diameter and zero. Strict other-metric diameter margins therefore hold simultaneously for the finite groups; the union is an actual (d+1)k minimally infeasible stock for both conventions. See the companion diagonal-metric proof, whose local simplex argument extends to each fixed SPD metric by a linear isometry. Take suprema to prove lower.

## Rational bank A: κ_R=κ_E=3 < κ_P=4

Use
    A_0=I, A_j=19/20 I+9/10 B_j,
    B_j=[[a_j,b_j],[b_j,−a_j]],
    (a_j,b_j)=(1,0), (−3/5,4/5), (−3/5,−4/5).

The three nonidentity shapes are rank-one independently exposed in their own large-eigenvalue directions, also dominating the identity in that direction. The identity has a strict PSD exposer I/2, and the other three have normalized rank-one projectors, hence κ_P=4. But the triangle of (a_j,b_j) contains the origin disk of radius 4/9, by walls x±2y≤1 and −x≤3/5. This implies

    max_j x^T A_j x≥27/20 ||x||².

No rank-one exposer for A_0 exists. More strongly, any stock fitting all three nonidentity ellipses has Euclidean diameter²≤80/27, hence by planar Jung radius²≤80/81<1. It cannot obstruct the identity while fitting the other shapes. Thus κ_E=κ_R=3. The uniform Helly number for this bank is exactly 9 by the theorem, agreeing with the prior direct counting proof.

## Rational bank B: κ_R=3 < κ_E=κ_P=4

Keep B_j but put A_j=7/8 I+1/2 B_j and A_0=I. Again all three nonidentity matrices are independently rank-one exposed by directions (1,0),(1,2),(1,−2); the identity has strict PSD exposer I/2. The same triangle disk gives max_j x^T A_j x≥79/72||x||²>||x||² for x≠0, so the identity has no isolating diameter, and κ_R=3.

However the following literal rational stock is a robust enclosing-obstruction for the identity:

    T={(101/100,0), (−101/200,7/8), (−101/200,−7/8)}.

Its exact circumcenters in the four metrics and squared radii are listed below. All centers have strictly positive barycentric coordinates against T, so these are its true minimum enclosing radii, not merely upper bounds.

    A_0: c=(−11/60600,0);              R²=3747521089/3672360000 >1.
    A_1: c=(40793/222200,0);           R²=33719609641/35907520000 <1.
    A_2: c=(−859093/4545000,−61112/568125); R²=10393775396437/11017080000000 <1.
    A_3: reflected A_2;               same exact R² <1.

The other shapes each have two-site robust tests, for example ±(7/8)(1,0) for A_1 and ±(7/16)(1,±2) for A_2,A_3. The companion replay checks every physical norm sign, exact circumcenter solution, equality of all three radius values and strictly positive barycentric coordinates. Hence all four shapes are enclosing-obstruction independent, κ_E=4; κ_R=3 nonetheless. The Helly inequality for this *second* bank is 9≤sup h≤12; no equality claimed.

These two banks demonstrate precisely that covariance exposure is only a relaxation of actual enclosing-test independence, and diameter witnesses alone are not equivalent to actual enclosing-test independence. The middle parameter offers a stronger upper bound for general rotated ellipse portfolios but its universal sharpness is deliberately left open.
