# Sharp unrestricted third-order reciprocal asymptotic by centered-score PSD and optimized physical construction

For the original fully unrestricted dominated-fair invariant, put

    C^-_(q,n)=liminf_(δ↓0) [D(q+1/n+δ)−E(q+1/n+δ)]/δ^(3/2),
    C^+_(q,n)=limsup_(δ↓0) [D(q+1/n+δ)−E(q+1/n+δ)]/δ^(3/2),
    S_n=sqrt(1−1/n).

We now obtain the exact three-term high-degree expansion for BOTH coefficient extrema:

    C^±_(q,n) = 2 − 3/n + 3/n² + o(n^-2).

Equivalently C^±_(q,n)/S_n = 2−2/n+(9/4)n^-2+o(n^-2). This holds uniformly along arbitrary integer q=q(n)≥1, with δ→0 (all original finite-bank and cutoff limits first) at each fixed n,q. The fixed-n exact coefficient and the fourth term remain open.

Two separate new ingredients meet exactly: a centered signed score refines the mixed PSD covariance upper using the already proved margin-budget rigidity, and a better choice of the low budget parameter in the existing *true physical* maximal short-primary construction attains the refined coefficient. No virtual row model is presumed realizable.

## 1. Sharpen the mixed covariance upper using a centered signed score

Use the original unrestricted cleaning/cutoff, source-flow, and mixed-score arguments proved in the preceding packets, including T12485. In particular at fixed n,q the ordered limits yield positive measures M,T,V on w∈[0,1] for retained medium excess budget, utilized short-primary gain, and actually used tail energy, with V≤wM. Set

    θ=T([0,1]), ψ=∫ w dT,
    μ=∫ w dM, h=V([0,1]), ν=∫w dV, z=θ+μ,
    v=G/S_n, for any attainable asymptotic gain coefficient G.

We retain the exact established inequalities

    v≤h+2θ≤2z−μ, h≤μ, ν≥h²,
    z²+ψ+ν≤1, ψ≥θ²/(n−1).

The mixed physical score lower for u=w², v_score=w, at the end of the ordered cutoffs is

    normalized n Cross(u,v_score)/ε² ≥ z³/n.          (1)

Here ε=sqrtδ. The true full covariance deficit F is bilinear and PSD, with normalized comparator approximately S_n²/A² times the product of resource-weighted score factors, where A=S_n/sqrt(1−κ)+η before cutoff limits. For exact clarity, for a signed real type score r supported on retained types (all d_i≤Lε), write

    F(r,r)=(Σ p_i(q+a0+d_i)r_i)^2/(q+a0+δ)
                  −(q+e)(Σ p_i r_i)^2−Cross(r,r),
    a0=1/n.

The comparator term equals Σ p_i p_j r_i r_j C_ij, with C_ij=C0+o(1) uniformly over retained types at fixed L (C0=a0(1−a0)). Its absolute value is at most (C0+o(1))(Σ p_i |r_i|)^2. The physical ordered Cross(r,r) may be signed, but its absolute value is bounded by **actual** Cross(|r|,|r|), since every real cell product is nonnegative and |Σ signed pairs|≤Σ absolute pairs. The same exact comparator bound for the nonnegative score |r| gives at most (C0+o(1))(Σ p_i |r_i|)^2. Hence

    0≤F(r,r)≤2(C0+o(1))(Σ p_i |r_i|)^2.                (2)

This uses PSD for arbitrary signed scores, but does not incorrectly assert signed Cross is nonnegative or that signed row contributions can be dropped. It uses both the real nonnegative Cross and signed quadratic comparator upper in the already established full covariance.

Now choose the centered score

    r_i=w_i²−w_i/n=w_i(w_i−1/n)

on all retained types (including the low ones), and zero elsewhere. At fixed cutoffs let m_tot=ε^-2Σ_retained p_i d_i≤1. Its normalized mean absolute score has EXACT budget expression

    ε^-1 Σ p_i |r_i|
       = A^-1 ε^-2 Σ_retained p_i d_i |w_i−1/n|.

For retained medium types this is A^-1∫|w−1/n|dM_ε. Retained low types have w≤ζ/A; their excess budget mass is m_tot−M_ε([0,1])≤1−M_ε([0,1]); thus their contribution inside the A^-1 factor is ≤(1−M_ε([0,1]))(ζ/A+1/n). Far/oversized excluded types have score identically zero even if their budget high. Consequently at the ordered fixed-n limits, with A→S_n, (2) gives the uniform normalized signed-deficit bound

    F_norm(r,r) ≤ 2 [∫|w−1/n|dM + (1−M([0,1]))/n]^2, (3)

where F_norm=n F/ε² denotes the scalar forms in the limiting covariance calculation. For all three relevant scores (w,u,r), their normalized covariance entries are uniformly bounded at fixed n, so one may take convergent subsequences along each limit if needed. The finite fixed-type covariance, all weighted mean computations and PSD Cauchy apply before limits, preserving (3). This expression uses the retained and discarded budget correctly: not all full-budget masses are assumed to have the retained medium scale.

## 2. The centered score is negligible at third-order scale

Consider any sequence n→∞, q arbitrary, and coefficients G_n near the supremum, so by the established actual lower and quantitative upper v_n=G_n/S_n=2−2/n+O(n^-2). At each fixed n use the ordered cutoff witness measures above; their quantitative moment estimates are

    ψ=1/n+O(n^-2), μ=1/n+O(n^-2),
    θ=1−3/(2n)+O(n^-2), z=1−1/(2n)+O(n^-2).

The preceding resource rigidity theorem gives the retained medium budget measure M([0,1])→1 and its push-forward under y=nw concentrates weakly at y=1. Also ∫ y dM=nμ→1. These imply actual L¹ convergence under M of the deviation from one:

    ∫ |y−1| dM = ∫ y dM + M([0,1]) − 2∫min(y,1)dM → 0.

Indeed min(y,1) is bounded continuous on the compactified [0,∞] and the first moment of this retained measure is known. This step does NOT assume first-moment convergence of the full original budget with escaped margin mass; only retained M appears in the integral. Its complement mass→0 is exactly the separate term of (3). Therefore the bracket in (3) is o(1/n), and

    F_norm(r,r)=o(n^-2).

On the equal score w, its normalized comparator is ≤1 after cutoffs, while actual Cross(w,w) is bounded below by z²+ψ+ν (the full flow diagonal charge plus actual used-tail term). Hence

    0≤F_norm(w,w)≤1−z²−ψ−ν=O(n^-2).

Use PSD Cauchy for the signed pair (r,w) to obtain

    |F_norm(r,w)|≤sqrt[F_norm(r,r)F_norm(w,w)] = o(n^-2).

The exact linear identity u=r+w/n then gives

    F_norm(u,w)=F_norm(r,w)+F_norm(w,w)/n=o(n^-2).     (4)

In the fixed-n cutoff limit the normalized comparator of (u,w) is μ times the retained full mass budget m_tot≤1 (low part of u budget vanishes as ζ↓0, A→S_n). Thus (4) implies

    normalized n Cross(u,w)/ε² ≤ μ + o(n^-2)

along the high-degree sequence. This follows directly from definition comparator−deficit even when the mixed deficit is negative, since we proved its absolute smallness. Combine with the actual mixed lower (1):

    μ ≥ z³/n − o(n^-2).                                (5)

The coarser Cauchy factor 1+sqrt(slack) in the previous third-order bracket is now replaced by a smaller error, because the signed deviation of w² from w/n carries negligible real centered covariance.

## 3. Exact sharp third-order upper

Define bounded Z_n=n²[z−1+1/(2n)] and M_n=n²[μ−1/n]. Boundedness is exactly the prior quantitative moment theorem for near-supremal sequences. Since v_n≤h+2θ and h≤μ,

    h=1/n+O(n^-2),

using the two-term value and θ above. Cauchy ν≥h² hence liminf n²ν≥1. The finite-slot primary bound gives

    ψ≥θ²/(n−1)=1/n−2/n²+O(n^-3),

because θ=z−μ=1−3/(2n)+(Z_n−M_n)/n². Expanding z²,

    z²=1−1/n+(1/4+2Z_n)/n²+O(n^-3).

The actual equal-score constraint z²+ψ+ν≤1 therefore implies

    2Z_n≤3/4+o(1).

By (5), z³=1−3/(2n)+O(n^-2) gives M_n≥−3/2+o(1). Since v_n≤2z−μ,

    limsup n²[v_n−2+2/n] ≤ 3/4+3/2=9/4.

All inequalities after the fixed-n cutoff limits and quantitative rigidity are independent q, so the conclusion holds along every q=q(n). This proves the desired unnormalized third coefficient upper 3 after multiplying by S_n.

## 4. Optimize the already established true physical lower

Recall the real maximal rare-primaries-in-short-rows construction (T12290 (actual lower proof)). Its general parameters are n≥2, j∈{1,...,n−1}, low-budget fraction D0∈(0,1), B=1−D0, and

    A_j=B(B+2j),    F_j=(j+B)^2−j=A_j+j(j−1),
    t_*=1−2 D0 F_j/A_j.

If 0<t_*<1, strict parameters t↑t_* and P→A_j/[c(1+t_*)D0] from the feasible interval, c=2(1−1/n), give **actual full dominated-fair banks** with original liminf normalized squared coefficient at least

    C^-_(q,n)^2 / S_n² ≥ 4 D0 A_j − 4 D0² F_j.          (6)

This is the previously proved complete physical construction with exact same-type primary/tail Cross and strict fairness repair. It is valid for arbitrary fixed rational D0 in this range, not solely the previously chosen D0=1/(n+1). We use its proven sufficiency rather than infer a physical candidate from the virtual moment. As in that construction, take k→∞ and verify strict interior parameters before approaching t_*; integer q≥1 does not change the resulting lower coefficient (the exact comparator tends C0 uniformly in q, and validity at each fixed q is sufficient here).

Now choose

    j=n−1,   D0=(2n−3)/(2n²)=1/n−3/(2n²),
    B=(2n²−2n+3)/(2n²).

The fraction D0 lies strictly between zero and one for every integer n≥2. A_j,F_j>0. The exact t_* is

    (8n⁶+8n⁵−32n⁴+16n³+45n²−54n+27)
       /[n²(2n²−2n+3)(4n³−2n²−2n+3)].

The denominator is positive for n≥2. Substituting u=n−2, the numerator has exact coefficients

    8u⁶+104u⁵+528u⁴+1360u³+1933u²+1470u+483,

all positive. Thus t_*>0, and t_*<1 by definition since D0 F_j/A_j>0. These are true allowed strict-construction parameters for every n≥2; no large-n heuristic feasibility.

Writing x=1/n, direct exact polynomial expansion of (6)'s right side is

    4−8x+13x²−29x³+23x⁴+24x⁵−(135/2)x⁶+54x⁷−(81/4)x⁸.

Its positive square root near x=0 therefore equals

    2−2x+(9/4)x²−5x³+O(x⁴).

For example compare squaring the displayed Taylor polynomial; its coefficients up to degree three are exact, and the denominator sum of roots remains bounded below. Multiplying by S_n=sqrt(1−x) gives true unrestricted lower

    C^-_(q,n) ≥ 2−3/n+3/n²−6/n³+O(n^-4).

The new D0 reoptimizes the existing mechanism at the order needed; for small n it need not outperform the earlier parameter choice, but its asymptotic third term is rigorously sharp.

## 5. Squeeze and scope

The upper of section 3 after multiplying by S_n is

    C^+_(q,n) ≤ 2−3/n+3/n²+o(n^-2).

Together with the actual lower of section 4 it proves the exact claimed three-term expansion for both unrestricted liminf and limsup, independent of q at this asymptotic coefficient level. Since the lower expansion is numerical and independent q and the entire upper scalar/measure argument after fixed-n,q cutoff limits is also independent q, the squeeze holds for any varying sequence q(n).

This does NOT assert a joint limit as δ→0 with n growing, nor any exact fixed-n coefficient. The signed centered-score bound only needs L¹ convergence of the **retained** weighted margin budget, already provided by the quantitative and weak rigidity results; it does not impose a first-moment condition on far escaping full-budget mass.

