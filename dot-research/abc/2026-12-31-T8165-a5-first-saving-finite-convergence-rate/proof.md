# A5: explicit convergence rate for the exact all-fixed-gap first-saving threshold

## Theorem

Continue the true sharp spherical geometry with c≥2 dominant M=K+h parts, one smaller K-part, fixed positive integer h, and first free-dimension saving to total d₀+K−2. Put

    α_h=h+4+2√(2h+4), B_h=α_h/4,
    q_h=1/[B_h+√(h B_h)],
    C_h=2+5h+h²/2+(B_h+1)/q_h.

Then, for every K≥3 for which the smaller-part geometry is defined,

    c_min(K,h) h²/K ≥ α_h [1−64√(C_h) K^(−1/4)].

A negative right side is of course trivial. In the other direction for each fixed h,

    c_min(K,h) h²/K ≤ α_h+O_h(1/K).

Thus the integer minimum is between α_h K/h²−O_h(K^(3/4)) and α_h K/h²+O_h(1). The constants in the displayed lower bound are deliberately conservative and the result does not assert a useful bound at small K or any exact finite formula. The upper bound is a genuine unit-sphere construction, not a relaxation.

## 1. Keep the finite comparator corrections

Use the true affine dependence and finite necessary inequalities of the all-fixed-gap theorem. Notation there: p≤q, p+q≤1, θ∈[0,1], α=c h²/K, A=α θ²/4, ρ=1+h/K, z=Z/(Kδ), d_K=max(0,Apq−z−e_K), e_K=(1+h/2+h²/4)/K. If α≥α_h the sought lower bound is immediate; assume α≤α_h, so A≤B_h.

The first necessary inequality gives a positive parameter-independent (for fixed h) floor on q:

    1 ≤ F1_K ≤ A q+sqrt(hA) q ≤ (B_h+sqrt(h B_h)) q.

Here the middle square root bound uses z≤Apq≤Aq²; Hence q≥q_h>0. In sorted N weights choose the top k=ceil(sqrt(K)), padding with zero as needed. Let σ=m_k be their summed probability, τ=w_{k+1}, X_k their unweighted relative height. Then σ≥w_1≥q and τ≤1/(k+1). Define

    s = min(1, σ+τ/q_h).

The tail probability-square bound gives N₂≤σ²+τ(1−σ)≤s²: if s<1 its squared increase over σ² is at least 2σ τ/q_h≥2τ, and if s=1 the bound is automatic. Since q≤w_1(1−p)≤s(1−p), the ideal comparator domain holds. Also

    X_k ≥ q/σ−τ(1−p)/σ ≥ q/s−τ/q_h,
    1−σ ≤ 1−s+τ/q_h.

Set the ideal free norm cap z₀=min(Apq,s²/(1+s²)). The actual cap z≤min(Apq,ρ N₂/(1+N₂)) implies

    z ≤ z₀+Δ, Δ=h/(2K).

Using d_K≥Apq−z−e_K, bound the two finite necessary inequalities above by their respective ideal forms F1 and F∞ at (p,q,θ,s,z₀), with d=Apq−z₀, plus additive errors. The square-root difference is bounded by sqrt(hΔ) because sqrt(x+y)≤sqrt(x)+sqrt(y). Explicitly the F1 error is at most

    E1=2e_K+2Δ+sqrt(hΔ).

The selected-comparator inequality had correction k h/(2K), remaining diagonal ρ(1−σ), and term −A(q−p)X_k. The displayed bounds give error at most

    E2=e_K+Δ+sqrt(hΔ)+(B_h+1)τ/q_h+h/K+kh/(2K).

Thus both ideal expressions are ≥1−E with E=2e_K+2Δ+sqrt(hΔ)+(B_h+1)τ/q_h+h/K+kh/(2K). Since τ≤1/sqrt(K), k≤2sqrt(K), and 1/K≤1/sqrt(K), the explicit bound is

    E ≤ C_h/sqrt(K).

No limiting-probability extraction is used in this finite estimate, and the selected comparator's positive height correction is charged.

## 2. A uniform quantitative gap in the ideal inequalities

Let λ=α/α_h∈[0,1], η=1−λ. Use the same t=θ/θ_h, x=t p, y=t q as in the analytic fixed-gap theorem; these use α_h, not α. The actual A=2λ t², and ideal z_λ=min(2λxy,s²/(1+s²)); put z₁=min(2xy,s²/(1+s²)).

The earlier expanded F1,F∞ have nonnegative coefficients in A when z is fixed, because p+q≤1 and q≤s(1−p). Increase A to its α_h value while retaining z_λ (do not replace it by z₁). The two-dimensional Cauchy bound applies since z_λ≤2xy. Exactly the earlier cancellation yields

    (F1+F∞)/2 ≤ H_s(x,y) − (3/2)(z₁−z_λ),

where H_s is the explicit envelope previously maximized analytically:

    H_s(x,y)=2y−y(2x+y+(y−x)/s)+(1−s)/2+3z₁/2.

We show uniformly over its entire enlarged domain 0≤x≤y,0<s≤1 that

    H_s(x,y)−(3/2)(z₁−z_λ) ≤ 1−η²/4096.

For η=0 this is the previous envelope bound. Otherwise let ε=η²/4096 and r=sqrt(ε)=η/64≤1/64. If H_s≤1−ε the claim is immediate, so suppose H_s>1−ε.

The preceding envelope maximization gives a gap at least 1/15 for s≤1/2 (its numerator polynomial ≥1/2 and denominator ≤15/2). Hence s>1/2. In that branch the maximal envelope gap is

    1−max H_s = (1−s)²(1+s+s²)/[2(1+s)(1+s²)]
                ≥ (1−s)²/8.

Therefore 1−s≤sqrt(8ε)≤3r. Let c_s=s²/(1+s²), y₀=sqrt(c_s/2), y*=s/(1+s). If y≤y₀ or y≤y* then y≤1/2. For y≥y₀ and y≥y*, the exact quadratic maximum over x has loss (1+1/s)(y−y*)², so y≤1/2+r in every case. Consequently

    2xy≤2y²≤1/2+3r.

If 2xy≥c_s, then z₁=c_s≥1/2−(1−s)≥1/2−3r. If 2xy<c_s the envelope simplifies exactly to

    H_s=2y+(1−s)/2−(1+1/s)y(y−x).

The assumed near-one value implies y≥1/2−r (since ε+1.5r≤2r), and y(y−x)≤2r (using 2y−1≤2r and denominator≥2). Thus in that branch

    z₁=2xy = 2y²−2y(y−x) ≥1/2−6r.

Finally in either branch z₁≥1/2−6r, whereas

    z_λ≤2λxy≤(1−η)(1/2+3η/64)≤1/2−29η/64.

Thus z₁−z_λ≥23η/64>η/4, giving a gap at least 3η/8≥η²/4096. This proves the quantitative gap with no unbounded-domain search.

From the finite lower bound on the ideal average and this gap, 1−E≤1−η²/4096. Hence η≤64 sqrt(E)≤64 sqrt(C_h) K^(-1/4), proving the displayed lower threshold rate.

## 3. A true bounded-integer-offset upper construction

Use the preceding actual two-special-label construction with both equal unit norms, even c, and balanced complementary old score arrays with odd M handled by opposite assignments in half the old parts. Let ζ=sqrt((h+2)/2)−1, θ_h=4ζ/h, κ_M=(r'/r+r/r')/2=1+O(K^(-2)), with r=floor(M/2),r'=M−r. Write θ_K=θ_h−T/K where, for example,

    T = 4(1+ζ)(2ζ+2+h²/8)/h.

This fixed positive T makes θ_K∈(0,1) for large K. Let c_K be the least even positive integer with

    R_K=(c_K h²/K) θ_K²/16 ≥ 1/2+(h+1)/K.

Even rounding gives R_K=1/2+L_K/K, where h+1≤L_K≤h+1+h²/8, since the R_K step is h² θ_K²/(8K)≤h²/(8K). This immediately gives c_K h²/K=α_h+O_h(1/K), using α_h θ_h²=8.

Set s_special=hδθ_K/(4sqrt(b)). With the explicit old score arrays, the two special free means share squared norm Z exactly enforcing both unit norms; the pair upper U and the remaining (K−2)-simplex lower L normalized by Kδ are

    Z/(Kδ)=1+(h−1)/K−hθ_K/(2K)−κ_M R_K−h²θ_K²/(16MK),

    U/(Kδ)=−1/K−hθ_K/(2K)+R_K−h²θ_K²/(16MK),

    L/(Kδ)=(1−2/K)(1+hθ_K/4)²/(h+2).

The upper difference is exactly (1+κ_M)R_K−(1+h/K)>0 by R_K choice. For the lower difference, using 1+hθ_h/4=1+ζ, h+2=2(1+ζ)², and κ_M−1=O(K^-2), a direct expansion gives

    (Z−L)/(Kδ) =
      [ h−2ζ−L_K + hT/(4(1+ζ)) ]/K + O_h(K^-2).

Our T choice and L_K upper bound make the bracket at least one, so Z>L for every sufficiently large K. Also Z>0 and all formulas define the true physical construction with the remaining simplex in K−3 orthogonal free dimensions. This proves the bounded integer offset upper bound.

## 4. Exact control scope

The replay independently checks the quantitative envelope gap on rational parameter banks (including a dense neighborhood of the equality tuple), selected-label tail-cap arithmetic on rational probability arrays, and the finite physical upper construction with θ_K obtained from a rigorous integer-square-root enclosure and rational T at h=1,...,32. No control is used as proof of the full inequalities. The upper offset rate is fixed-h only; lower constants are explicitly valid but conservative, and no claim of finite-K threshold equality follows.

Replay: 223,860 rational envelope-gap grid cases, 30,000 dense near-equality rational controls, 19,500 finite selected-prefix tail controls, 128 true finite physical constructions (64 each odd/even M), 312,744 exact assertions. Observed integer offsets are control values only, not finite optimality certificates.
