# Exact one-rare flexible-primary coefficient at every reciprocal degree

Within the finite-mesoscopic-rare flexible-primary architecture of the established exact short-row variational theorem, specialize to **one rare type** (arbitrary low types, arbitrary short patterns, arbitrary actual tail placement and near-packed primary shifts, actual q dedicated pure rows). Then the sharp 3/2 coefficient is exactly the optimum of the genuine maximal rare-primary short-row family.

For each n≥2, put j=n−1, S=sqrt(1−1/n), and let D_n be the UNIQUE root in (0,1/2) of

    2n−1 − 2(n²+n+1)D + 3(2n+1)D² − 4D³ = 0.

Define B_n=1−D_n, A_j=B_n(B_n+2j), F_j=(j+B_n)^2−j. The exact architecture coefficient is

    G_n^(one) = S sqrt[4 D_n A_j−4 D_n² F_j].

In particular n=2,

    D_2=(11−sqrt(73))/8,
    G_2^(one)=sqrt[(827−73 sqrt(73))/256] ≈0.89111878108325.

This is stronger than the prior 8/9 true lower at n=2; its physical attainability follows from the existing strict real maximal short-primary construction with optimized budget. This does NOT prove that multiple rare types, arbitrary scale spectra, or fully unrestricted nonpure columns cannot achieve larger fixed-n coefficient.

## 1. Scalar reduction of exact one-rare model

Write rare mesoscopic proportion P, height h>0, budget m=P h∈(0,1), low budget D=1−m and normalized height a=h/S. For the actual short pattern mixture use the earlier virtual missing-slot lower bound (only a necessary moment bound, not a physical row transformation). Each slot has integer count k∈{0,...,n−1} of rare primaries and rare tail units ρ∈[0,1]. Define

    θ=E k∈[0,n−1],  E ρ=m,
    Φ=E[(k+ρ)^2−k].

The true short interaction (normalized by n) is at least Φ, via nonnegative virtual splitting and the exact missing-slot budget. The earlier one-rare pointwise and Jensen controls give

    Φ ≥ F(m,θ)=
       m²/(1−θ),               if θ≤1−m;
       (m+θ)^2−θ,               if θ≥1−m.             (1)

Both agree at boundary θ=1−m. In the first branch use R=m/(1−θ)≤1 and (k+ρ)^2−k≥2Rρ+R²(k−1); for k=0 it is a square, for k≥1 follows by k integer and R≤1. In second use Jensen. At θ=n−1 integer the second bound is exactly realizable in the maximal-short construction; no equality of the relaxation is assumed at intermediate noninteger θ.

Let v=G/S. One-rare source cap in exact model gives v≤a(m+2θ), because rare raw-tail source≤P h² and positive short source≤2a0 h Σ s j; writing θ=Σ s j/n yields normalized cap. There is no nontrivial rare-pair transport for one type, so same-type full collision costs may be dropped and its low delivery g equals total G.

Its actual 2×2 covariance condition, scale low score by sqrt(n)/S and high by sqrt(n)a, has low diagonal D², rare diagonal bounded above by m²−a² F, and mixed entry Dm−n a L/S, where low sink g≤2nL. PSD thus gives

    a² F≤m²,
    v ≤ (2Dm/a)[1+sqrt(1−a² F/m²)].                    (2)

The second follows |Dm−n a L/S|≤D sqrt(m²−a²F) and g/S≤2n L/S. If actual short cost larger than (1), using the smaller F only weakens this correct upper.

## 2. Optimize normalized height a for fixed m,θ

Set A=m+2θ, F as above, and t0=1−2D F/(m A). On admissible 0<a≤m/sqrt F the source bound aA strictly increases, while the sink bound of (2) decreases. If they intersect with t=sqrt(1−a² F/m²)∈[0,1), their equality is a² A=2Dm(1+t), equivalently t=t0. If t0≥0, appropriate intersection gives optimum squared upper

    V1=4Dm A−4D² F.

If t0<0, at the largest admissible a the source bound is still smaller than the sink bound (m A<2D F), so optimum squared upper is

    V2=m² A²/F.

At t0=0 the two formulas agree. On the second branch θ≥D, both are smooth in m,θ and

    V2−V1=(m A−2D F)^2/F.

Thus their first derivatives also agree across the switch surface t0=0. We maximize this valid relaxation, and show its global maximum lies in a region in which it is physically achieved.

## 3. No maximum on small-θ or interior height/pattern branches

If θ≤D, (1),(2) imply a≤sqrt(1−θ), so v²≤(m+2θ)^2(1−θ)≤(1+θ)^2(1−θ)≤32/27. The last follows elementary cubic maximization on θ∈[0,1], maximum at θ=1/3. This includes boundary θ=D. Thus such patterns cannot maximize (see a larger true construction below).

For θ≥D, put F=(m+θ)^2−θ. It is positive and ≥m (its value at θ=D, derivative≥1). Consider V2 on its t0≤0 region. Its m derivative is

    ∂V2/∂m
     =2m(m+θ)(m+2θ)[m²+2mθ+2θ²−2θ] / F² >0.

The bracket at θ=D equals m²; its θ derivative 2m+4θ−2≥2−2m>0 on θ≥D. Hence positivity for all 0<m<1, θ≥D. V2 cannot maximize at interior m, even if θ=n−1, and at t0=0 the differentiability just proved allows increasing m into either branch. (Increasing m decreases D, so the constraint θ≥D is not violated.)

For V1 on its t0≥0 region, the derivative in θ is

    ∂V1/∂θ =4D[2m²+D−2D θ].

If an interior θ solution is stationary, θ*=m²/D+1/2. Substitution gives

    V1(m,θ*) = 5m²−2m+1,
    t0(m,θ*) = −(m−1)²(2m−1)/(2m(m²+1)).

Thus for m>1/2 this stationary point is outside the valid branch (t0<0). For m≤1/2 its squared value is at most5/4, by convexity of 5m²−2m+1 on [0,1/2]. No stationary interior θ with higher value is possible.

Boundaries m→0 or m→1 do not provide a missing larger supremum. In θ≤D the universal 32/27 bound holds. In θ≥D, V1≤4Dm A→0 as m→0 or1, uniformly over bounded θ≤n−1. V2≤m²(2n−1)^2/m→0 as m→0 since F≥m. As m→1, t0>0 uniformly in this region for fixed n (A≥m and F bounded), so V2 not the applicable branch. Therefore if the global supremum exceeds5/4 it is attained away from the m endpoints, in a continuous admissible maximum region. 

Such a larger value is realized by the earlier actual short construction with j=1,D=1/3 (valid for all n≥2): t*=1−2D=1/3>0, and exact normalized squared value 4D(1−D) B(B+2)=128/81>5/4. Hence the relaxation's global maximum must have θ=n−1 and t0>0; every other case above is impossible. This proves the desired structural reduction for one rare type, despite arbitrary actual short patterns and tail allocation.

## 4. Physical attainment and unique budget root

At θ=j=n−1 integer the function is

    V(D) = 4D A_j−4D² F_j
         = 4[D(1−D)^2(2j+1−D)−j(j−1)D²],

where A_j=(1−D)(1−D+2j), F_j=A_j+j(j−1). We have just proved the relaxed optimum is attained at some D∈(0,1) with 0<t*=1−2D F_j/A_j<1, hence D<1/2 (F_j≥A_j). This is EXACTLY the parameter admissibility of the real maximal-rare-primary short-row family already proved. Its strict interior t↑t*, P→upper equality yields actual dominated-fair banks with coefficient S sqrt(V(D)); all q≥1, n≥2 and chosen fixed D rational strict approximate. If D irrational, rational approximations within the open t*>0 domain and continuous formula approach it. This meets the upper without presuming an arbitrary relaxed pattern is physical.

The derivative of V(D)/4 is

    2j+1−2(j²+3j+3)D+3(2j+3)D²−4D³.

Its second derivative is strictly negative on (0,1/2): 
−2(j²+3j+3)+6(2j+3)D−12D² is increasing there (vertex (2j+3)/4>1/2), and its value at1/2 is −2j²<0. The first derivative starts positive at0 and at1/2 equals −j²+j/2−1/4<0. Thus there is exactly one critical root D_n in (0,1/2). The previous global maximum with t*>0 is interior in D and must be this unique root; in particular its t*>0 follows without assuming it. Replace j=n−1 to obtain the stated cubic.

For n=2,j=1, factor the derivative as −(D−1)(4D²−11D+3). The unique root in (0,1/2) is (11−sqrt73)/8; the exact V=(827−73sqrt73)/128, multiplied by S²=1/2. This gives the stated physical sharp coefficient. All computations optimize the actual 3/2 leading coefficient at fixed n, not a finite δ assertion.

## 5. Scope and relation to unrestricted research

The proof resolves the complete one-rare near-packed flexible-primary architecture by first bounding all arbitrary short patterns and then showing the upper attained by real n−1 rare-primary rows. It is not merely an optimization of the earlier handpicked construction's parameters. The result does not assert one-rare structure is globally optimal against multiple mesoscopic scales; the new finite-rare full variational system includes genuine rare-pair transports and mixed short-primary patterns, which require a separate argument. The prior original unrestricted three-term large-degree expansion holds independently and does not require this one-rare hypothesis.
