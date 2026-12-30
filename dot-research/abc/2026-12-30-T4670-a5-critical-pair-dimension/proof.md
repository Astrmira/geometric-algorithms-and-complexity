# A5: exact critical-margin dimension jump for a smaller two-site part amid equal largest parts

## 1. Model and exact result

Use a single genuine equal-radius stock of unit vectors, simultaneously candidates and targets, at source zero in Euclidean R^d. The directed strict cover condition for two distinct labels is inner product >1/2, so an actual complete multipartite association table with angular margin γ has distinct unit vectors satisfying
    within a part: inner product ≤1/2−γ,
    across parts:  inner product ≥1/2+γ.
The positive margin makes all associated cover/miss comparisons strict at their true threshold. Self cover is automatic.

Consider r≥2 equal largest parts each of cardinality m≥3, and ONE further part of cardinality two. Put
    γ*=1/(4m−2), H=1/2+γ*=m/(2m−1),
    L=1/2−γ*=(m−1)/(2m−1), A=(1+L)/2,
    D0=1+r(m−1).
The full-table largest possible margin in unrestricted dimension is γ*. At this exact maximum margin, the least dimension to realize the entire specified association table is

    d_min(m,r) = D0 + 1_{r<r_*(m)},   r≥2,

with the exact threshold
    m       3   4   5   6   7   8  ≥9
    r_*    29   9   6   4   3   3   2.

Thus the smaller pair may or may not require an extra dimension depending on the number of largest parts already present. This is a new full-table critical-margin dimension transition, not the earlier two-part margin threshold or an optimizer-only association compression. The exact maximal-margin endpoint is essential to the rigid structure used below.

## 2. Rigidity of the r largest equal parts

For any two largest parts, their centroids c_j satisfy
    ||c_j||² ≤ [1+(m−1)(1/2−γ)]/m,
    c_j·c_k ≥ 1/2+γ (j≠k).
By Cauchy this requires γ≤1/(4m−2). At γ=γ* each centroid has norm≤√H, and all pairwise centroid inner products are≥H. Cauchy now forces all centroids to be the SAME vector c=√H e0. Each within-part average saturates its bound, so every distinct within-part product is exactly L. Each cross-part average also saturates, so all cross-largest-part products are exactly H.

Write the sites of largest part j as c+q_{j,i}, i=1,…,m. The q_{j,i} form a regular centered (m−1)-simplex with
    ||q_{j,i}||²=L,  q_{j,i}·q_{j,k}=−L/(m−1) for i≠k.
Every deviation is orthogonal to c and all different part-deviation subspaces E_j are mutually orthogonal. They are true (m−1)-dimensional spaces; their frame identity is
    Σ_i q_{j,i} q_{j,i}^T = (m L/(m−1)) I_{E_j}.
Thus the largest parts alone have exact span dimension D0. They can be realized in this orthogonal direct sum. For the extra pair, take the additional orthogonal direction e_new and vectors √A e0±√(H/2)e_new. Their norms are one and pair product is A−H/2=L. Their products with all largest-part sites are √(HA)>H since m>2. Hence γ* is attained, and D0+1 always suffices.

We need determine when the extra pair fits inside the existing D0-dimensional span.

## 3. Necessary general threshold by simplex-polar geometry

Let the two new vectors u,v be unit in that span, with axial coordinates t1,t2 along e0 and projections x_j,y_j onto E_j. Averaging their required cross-products with a largest part yields t_i≥√H. If t_i=√H, all deviations have nonnegative products with every centered simplex vertex and hence vanish, contradicting unit norm. So t_i>√H.

Put s_i=t_i√H−H>0. For each j, all q_{j,k}·x_j≥−s_1 and all q_{j,k}·y_j≥−s_2. The feasible deviation polytope at fixed s is the polar simplex with vertices ((m−1)s/L)q_{j,k}. Indeed the nonnegative barycentric coefficients
    a_k = (q_{j,k}·x+s)/(m s)
sum to one and reconstruct x from these vertices by the frame identity. Conversely these simplex vertices satisfy the stated inequalities. Put
    M_i=(m−1)s_i/√L.
Then x_j and y_j lie in scaled copies M_1, M_2 of a regular simplex with unit vertices. Their dot product is at least −M_1 M_2/(m−1), by bilinearity between convex combinations. As u·v≤L,
    r ≥ (m−1)(t1 t2−L)/(M_1 M_2).

Write t=(t1+t2)/2, Δ=(t1−t2)/2. The pair's mean has norm²=(1+u·v)/2≤A, so t≤√A. Using t_i>√H,
    r ≥ L/[(m−1)H] · (t²−Δ²−L)/((t−√H)²−Δ²).
For fixed t the ratio is minimized at Δ=0, since the numerator minus denominator is 2t√H−H−L=2t√H−1>0. The resulting ratio (t²−L)/(t−√H)² is strictly decreasing in t>√H (differentiate; L−t√H<0). Therefore a necessary condition is
    r ≥ R_low(m) := L/[2(m−1)(√A−√H)²]
                   = 1/[2(√((3m−2)/2)−√m)²].             (1)

This proof did not assume equal axial coordinates of the two new vectors or symmetric deviations.

## 4. Sufficient general threshold and the small remaining cases

Take both axial coordinates equal t=√A, put s=t√H−H, and choose u=t e0+k, v=t e0−k, k∈⊕E_j. Prescribe the coordinates b_i=q_{j,i}·k_j in each largest-part block j as evenly split ±s, with one zero when m is odd. Their sum is zero. The inverse frame formula gives
    ||k_j||²=(m−1)/(m L) Σ_i b_i².
The total available squared norm of k is r (m−1)s²/L for even m, and r (m−1)²s²/(mL) for odd m. If this is≥H/2, rescale all b_i by one common factor≤1 to obtain exact total H/2. Then u,v are true unit sites, have inner product exactly L, and all cross-largest-part products are≥H because |b_i|≤s. So dimension D0 suffices whenever
    r ≥ R_high(m) = R_low(m)            for even m,
    r ≥ R_high(m) = m R_low(m)/(m−1)   for odd m.         (2)

Even m have equality of (1),(2). The function R_low(m) strictly decreases for m>2 because the positive difference √((3m−2)/2)−√m increases (its derivative is 3/[4√((3m−2)/2)]−1/[2√m]>0). The odd multiplier m/(m−1) also decreases. Exact squared comparisons give:
- m=4: 8<R_low<9;
- m=5: 5<R_low<6<R_high<7;
- m=6: 3<R_low<4;
- m=7: 2<R_low<3<R_high<4;
- m=8: 2<R_low<3;
- m=9: R_high<2, so every m≥9 and r≥2 is sufficient (also even m).
The general bounds thus leave only m=5,r=6, m=7,r=3, and the small m=3 branch.

If a configuration fits in D0 for r largest parts, it fits for any larger r: add each extra largest-part regular simplex in a fresh orthogonal E_j with the same centroid. Both new vectors then have zero new deviations and axial products≥H. This embedding is used in the remaining cases.

## 5. Explicit asymmetric-midpoint witnesses: (m,r)=(5,6),(7,3)

Use u=h+k, v=h−k with ||h||²=A, ||k||²=H/2, h·k=0. Both will be unit and have pair product L. Let h=t e0+Σ h_j, k=Σ k_j. For an odd m≥3 choose rational s0>0 and an even number g≤r of special largest-part blocks. Write a=(m−1)/2 and b=(m+1)/2 (counts). On each special block prescribe
    q_i·h_j = U−s0 (a entries), V−s0 (b entries),
    q_i·k_j = +U (a entries), −V (b entries),
with U=m s0/(m−1), V=m s0/(m+1). Both lists sum zero. Reverse ALL k signs (not h) in precisely half of the g special blocks, so aggregate h·k=0. On the remaining blocks h_j=0, and set k coordinates to balanced ±s0 with one zero.

All blocks satisfy q_i·h_j+s0≥|q_i·k_j|. The inverse frame formula gives the aggregate h-deviation squared norm
    E = g s0²/[L(m+1)]
and total available k squared norm
    B = [g m²/(L(m+1))+(r−g)(m−1)²/(mL)] s0².
Set t=√(A−E) and rescale every k_j by √[(H/2)/B]≤1 if B≥H/2; h·k remains zero. Then every required cross inner product of u or v is at least t√H−s0. Therefore it suffices to check
    B ≥ H/2 and H(A−E) ≥ (H+s0)².                   (3)

For (5,6) use g=6, s0=71/1000. For (7,3) use g=2, s0=17/200=0.085. Both inequalities (3) hold STRICTLY by rational cross multiplication. Thus D0 suffices at these two previously missing r, and then at every larger r.

## 6. Three-site largest parts: exact threshold 29

Here H=3/5, L=2/5, A=7/10.

### 6.1 A true D0 witness for r=29

Select in each E_j one simplex unit direction q_{j,1}/√L. Use all blocks in synchrony and opposite directions:
    u=√H z1 e0+Σ_j √((1−H z1²)/r) q_{j,1}/√L,
    v=√H z2 e0−Σ_j √((1−H z2²)/r) q_{j,1}/√L,
where z1=2641/2500=1.0564 and z2=11021/10000=1.1021. Both norm squares equal one. Their worst cross-products with the largest-part sites are respectively
    H z1−sqrt[L(1−H z1²)/r]/2,
    H z2−sqrt[L(1−H z2²)/r].
These are strictly above H, as checked by rational squared comparisons. Their pair product is
    H z1 z2−sqrt[(1−H z1²)(1−H z2²)] < L
by another rational squared comparison. Thus r=29 fits the smaller pair in D0, and so do all larger r by the extension argument. The unequal axes are useful here; using only equal axes unnecessarily loses a number of parts.

### 6.2 A simplex inequality for the converse

For ANY two probability vectors a,b∈R³,
    ||a||²+||b||²+4 a·b ≥3/2.                         (4)
To prove it set S=a+b and D=a−b. Then S_i≥|D_i|, ΣS_i=2, ΣD_i=0; twice the left side is 3||S||²−||D||². For fixed S, maximize the convex squared norm ||D||² on the compact plane-box intersection. At a vertex at least two coordinate bounds are saturated (also in degenerate zero-width cases, where those bounds count as saturated). If the two bounds have the same sign, say D1=S1,D2=S2 (the simultaneous negative case is equivalent), then D3=−(S1+S2) and S3≥S1+S2, hence S3≥1. We obtain
    3||S||²−||D||²
      =2(S1²+S2²)+3S3²−(S1+S2)² ≥3S3²≥3.
If the two are opposite signs, D1=S1,D2=−S2, D3=S2−S1, then
    3||S||²−||D||²
      =(S1+S2)²+3S3²=(2−S3)²+3S3²≥3
(the quadratic has its minimum at S3=1/2). This proves (4) for all pairs, with no balance assumption.

For r blocks as in §3, denote the normalized polar-simplex barycentric coordinates by (a_j,b_j), each in the three-probability simplex. Let X,Y,Z be the sums over blocks of normalized former deviation norm², latter norm², and cross inner product:
    X=Σ_j (3||a_j||²−1)/2,
    Y=Σ_j (3||b_j||²−1)/2,
    Z=Σ_j (3 a_j·b_j−1)/2.
The frame/barycentric identities give these exact quantities; M1² X=1−t1², M2² Y=1−t2², and u·v=t1 t2+M1 M2 Z. Each X,Y∈[0,r]. From nonnegativity of overlap and (4) respectively,
    Z ≥ −r/2,  X+Y+4Z ≥ −3r/4.
Write z_i=t_i/√H>1. Then
    X=(5−3 z1²)/(18(z1−1)²),  Y=(5−3 z2²)/(18(z2−1)²),
    u·v ≥ (3/5)z1 z2 − (18/5)(z1−1)(z2−1)
                     min{r/2,(X+Y+3r/4)/4}.           (5)
If u·v≤L, the pair's mean axial bound also gives 3(z1+z2)²≤14. Unit norms give 3z_i²≤5, so z_i≤4/3. Swap u and v if necessary, so z1≤z2.

### 6.3 Exact finite rational interval exclusion for r=28

We show the right-hand side of (5) is strictly >2/5 everywhere in this necessary parameter domain at r=28. The function (5−3z²)/(18(z−1)²) is strictly decreasing throughout 1<z≤√(5/3), by differentiation (equivalently the sign of (3z−5)). The replay is a small complete rational interval certificate, not an empirical sample.

Use common denominator D=3·2^24 and start rectangle [D,4·2^24]² for the numerators of z1,z2. For any box [a,b]×[c,d]:
- Discard if a>d (wrong axial order z1≤z2 is impossible).
- Discard if 3a²>5D² or 3c²>5D² (unit constraint).
- Discard if 5D²−3b²>18r(b−D)² or the same test at d (X or Y exceeds r even at the upper endpoint).
- Discard if 3(a+c)²>14D² (pair-mean axial sum).
- Otherwise compute X_max from the formula for X at a/D, clipped to [0,r], with value r if a=D. Compute Y_max analogously at c/D. These are valid upper bounds for any feasible point in the box by monotonicity and 0≤X,Y≤r. Put M=min{r/2,(X_max+Y_max+3r/4)/4}, as an exact rational.
- Then the RHS of (5) at any feasible point is ≥ [3ac−18(b−D)(d−D)M]/(5D²). Discard if 3ac−2D²>18(b−D)(d−D)M, giving strict exclusion.
- Any box not discarded is bisected along a longest side at the integer midpoint, retaining both closed subboxes (covering its endpoints). If both numerator widths were ≤1 before exclusion, record an unresolved box; there are none.

The deterministic exact native replay visits 251 nodes, with 126 terminal boxes (11 wrong-order, 12 variance, 31 axial-sum, 72 strict dot lower; zero unit-only there), maximal depth 20, zero unresolved boxes. Every leaf covers a closed part of the initial sufficient domain and is excluded by a displayed rational inequality. No approximate optimum, floating point or grid-sampling assertion is used. Hence r=28 cannot fit the pair in D0. If r<28 had fit, adding unused largest-part subspaces as in §4 would give a fit for 28, contradiction. Together with the r=29 witness this proves the exact threshold.

## 7. Conclusion and exact controls

The general rigidity lower D0, the universal construction in D0+1, (1),(2), the two explicit odd exceptional constructions, and the three-part interval exclusion establish the full table in §1.

The native replay independently constructs actual full Gram entries using the explicit orthogonal-simplex structure, with rational squared norms and outward rational square-root intervals for strict cross comparisons. It checks all within-largest-part and across-largest-part coefficients, the actual smaller pair, and every cross product to every largest-part label. It also checks the exact algebraic threshold inequalities in §4, both special odd witnesses using rational energy bookkeeping, the true unequal-axis r=29 pair, and the full exact r=28 interval subdivision. All vectors arise in the stated genuine real Euclidean direct sum, rather than testing an abstract graph without a positive semidefinite realization. The exact table concerns the particular multipartite family with one additional part of size two at its full critical margin; it does not solve arbitrary part sizes or subcritical-margin minimum dimension.


Default exact native replay: {"asserts":298403,"banks":27,"oldRows":927,"oldProducts":42977,"newProducts":1854,"newPair":27,"frameChecks":3781,"energyChecks":123,"thresholdChecks":19,"simplexProbabilityPairs":246016,"intervalNodes":251,"intervalLeaves":126,"intervalOpen":0}. The 27 concrete full Gram banks include m=3 through 20 at the exact threshold; the 6 below-threshold representatives in one extra dimension; and independent extensions of each odd exceptional witness to more largest parts. Across 927 dominant labels, all 42,977 dominant Gram coefficients and all 1,854 added-to-dominant actual comparisons are certified, plus 27 new-pair products and 123 exact energy identities. The 246,016 rational probability-pair comparisons are an independent finite check of (4), whose general proof is in §6.2. The interval certificate is exact and complete, 251 nodes / 126 terminal boxes / zero open. The data JSON includes its native stats and complete geometric bank parameters.
