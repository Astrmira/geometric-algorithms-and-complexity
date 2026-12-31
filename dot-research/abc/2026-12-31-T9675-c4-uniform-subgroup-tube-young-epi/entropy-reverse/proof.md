# Two singular analytic consequences of the uniform subgroup-tube forward theorem

## Theorem

Let G be a fixed compact Lie group, H a fixed closed positive-codimension subgroup, k=dim G−dim H>0, and T_e(H) its shrinking metric tubes. Compatible left/right coset tubes aH,Hb may replace these tubes, by Haar translation. Let e_j→0, and allow f_j,g_j to be completely arbitrary nonnegative integrable functions supported there. No regularity, fixed profile, relative normal width, or oscillation hypothesis is made.

A. **Exact codimension Shannon entropy-power law.** If f_j,g_j are probability densities of finite differential Haar entropy, then

    liminf exp(2 h(f_j*g_j)/k) /
            [exp(2 h(f_j)/k)+exp(2 h(g_j)/k)] ≥ 1.

The lower bound is sharp, by radial Gaussian normal tube profiles. In particular, both input entropies automatically tend to −∞ because their containing tube measures tend to zero. This assertion is a consequence of the new forward tube operator norm via entropy duality with a rigorous two-stage parameter limit, not an assumed nonlinear reverse Young theorem.

B. **Explicit codimension reverse-quasi-norm lower, not claimed sharp.** For 0<p,q,r<1, 1/p+1/q=1+1/r, put a=1/p−1, b=1/q−1, c=a+b=1/r−1, λ=a/c, and binary entropy H(λ)=−λlogλ−(1−λ)log(1−λ). If f_j,g_j are nonzero, have finite L1 and their Lp,Lq quasi-norms, then

    liminf ||f_j*g_j||_r/(||f_j||_p||g_j||_q)
       ≥ exp[(k c/2) H(λ)].

This is strictly greater than 1, and captures the entire codimension k without needing regularity. It does not reach the larger conjectural exact Gaussian reverse Young ratio. For the physical symmetric reverse palette functional C_(G,P)(f)=∫(f^P*f^P)^{1/(2P−1)} with probability f, P>1, it gives under the tube support assumption

    liminf C_(G,P)(f_j) ≥ 2^[k(P−1)/(2P−1)].

The previous fixed-normal-profile theorem gives the stronger G_P^k only on its own fixed-profile class; the lower here covers completely arbitrary profiles.

## 1. Fixed-exponent uniform forward input

Use nonabelian_uniform_tube_forward_young_final/proof.md, with its attribution addendum. For every fixed α,β,γ∈(0,1) with α+β+γ=2 and shrinking e, the forward trilinear form for F,D supported in T_e(H), W arbitrary, obeys

    ∫ F(x)D(y)W(xy) ≤ C_e(α,β,γ)
          ||F||_(1/α)||D||_(1/β)||W||_(1/γ),

where lim_(e→0) C_e = [B_(1/α) B_(1/β) B_(1/γ)]^k. Here the third exponent is dual to the output Young exponent, so C_e is exactly the tube operator norm. Denote the one-dimensional factor by Y(α,β,γ). The fixed-exponent limit is all that is used below; no uniform error as exponents approach their boundary is presumed.

For λ∈(0,1) fixed, put α=1−λγ, β=1−(1−λ)γ. The elementary exact formula

    2 log B_(1/t) = −t log t +(1−t)log(1−t), 0<t<1,

gives as γ↓0

    −log Y(1−λγ,1−(1−λ)γ,γ)/γ → H(λ)/2.

Indeed the three singular logarithmic terms in γ cancel, and the first-order linear terms of the remaining logarithms cancel. Only λlog λ+(1−λ)log(1−λ) remains, multiplied by γ/2. This is the usual Euclidean entropy-power endpoint, but we explicitly take the small-support limit **first** at every fixed positive γ.

## 2. Entropy duality yields all-profile tube EPI

Write u=f*g for two probability densities. Entropy monotonicity h(u)≥max(h(f),h(g)) follows from Jensen by averaging translates (with probability Haar), while h≤0, so h(u) is finite under the stated assumptions. Use F=f^α, D=g^β, W=u^γ. Their indicated norms are all exactly one. By Jensen for logarithms under the probability measure f(x)g(y)dxdy, with Z=XY of density u,

    log ∫ f(x)^α g(y)^β u(xy)^γ dxdy
     ≥ (1−α)h(f)+(1−β)h(g)−γ h(u).

This is legitimate even with zeros: under the independent input law f(X),g(Y),u(Z)>0 a.s., their log expectations are finite by the entropy assumptions, and the forward trilinear integral is finite. The integrand outside the input law's positive support contributes zero. Combining with §1 gives

    h(u) ≥ λ h(f)+(1−λ)h(g) − log C_e(α,β,γ)/γ.

For any fixed λ and γ, let e_j→0. Subtract h(g_j), which may itself diverge, to conclude

    liminf [h(u_j)−h(g_j)−λ(h(f_j)−h(g_j))]
        ≥ −k log Y(α,β,γ)/γ.

Since this is valid for every fixed γ>0 sufficiently small, send γ↓0 to obtain the bound k H(λ)/2 for the same expression. This proves the desired limiting linear inequalities without a hidden interchange of limits.

Now to rule out a subsequence violating A, use entropy monotonicity: if |h(f_j)−h(g_j)|→∞ the power ratio is at least 1/(1+exp(−2|h(f_j)−h(g_j)|/k))→1. Thus on a violating subsequence the entropy differences are bounded; pass further to have Δ_j=h(f_j)−h(g_j)→Δ finite. For any fixed λ∈(0,1),

    liminf [h(u_j)−h(g_j)] ≥ λΔ + (k/2)H(λ).

Maximizing over fixed λ (attainment at interior λ=exp(2Δ/k)/(1+exp(2Δ/k))) gives (k/2)log(1+exp(2Δ/k)). Exponentiating, dividing by 1+exp(2Δ_j/k) and passing to liminf proves A.

### Sharpness of A

For fixed compact radial continuous probability profiles F,D on the k-dimensional normal space n, take tube probabilities whose densities at h exp(εu) equal F(u)/(ε^k Z_(F,ε)), D(u)/(ε^k Z_(D,ε)), where Z_(F,ε)=∫F(u)J(εu)du→J(0) similarly D, and dµ_G=J(w)dµ_H dw in the normal chart. The rescaled Haar density times J(0) tends to the corresponding Euclidean F,D, uniformly on the fixed compact supports. The rescaled convolution density tends uniformly to F*D on its own fixed compact normal support: use the smooth motion-group limit of product and inverse in the chart as in the attributed fixed-profile contraction (Wu–Yang arXiv:2612.03250v2 Lemma 5.1). Explicitly, integration over x=h_1 exp(εu) reduces at leading order to the normal u integral of F(u)D(z−Ad_(h_2^(-1))u); radiality removes the orthogonal transformation and gives the Euclidean convolution. The compact support bound follows from bi-invariant distance, and convergence of the bounded continuous profiles follows by uniform continuity and the uniform product/inverse limits. The Haar factor is J(0)ε^k for all three densities in these variables.

Since t log t is continuous at zero and all rescaled profiles are uniformly bounded on fixed compact domains, it follows that each of the three entropies is k log ε+log J(0)+h_R(profile)+o(1). Thus the compact entropy power ratio converges to the ordinary k-dimensional Euclidean ratio for F,D. Choose smooth radial compactly supported truncations of any Gaussian pair with proportional covariance, normalized; their entropy and convolution entropy converge to the Gaussian values by dominated convergence (after truncation at large radius each density and its convolution are bounded by fixed decaying Gaussian envelopes; |t log t|≤C sqrt(t)+Ct on the relevant bounded range). The Euclidean EPI ratio tends to its exact Gaussian equality value one. First select these truncations, then let ε→0, then let truncation radii grow (or diagonalize). This gives sharpness of the limiting tube EPI. Only this sharpness argument uses fixed profiles; the lower bound in §2 is uniform.

## 3. Reverse bound via a positive forward Hölder transfer

Fix the reverse exponents of claim B and normalize ∫f^p=∫g^q=1. Let s=r/(r−1)<0 denote the negative dual exponent; choose any positive finite-a.e. measurable w with (∫w^s)^(1/s)=1. Set I=∫f(x)g(y)w(xy) dxdy, with I=∞ trivial. For any fixed 0<θ<r, ordinary Hölder gives

    1 = ∫ f(x)^p g(y)^q dxdy
      ≤ I^θ [∫ f(x)^((p−θ)/(1−θ))
                   g(y)^((q−θ)/(1−θ))
                   w(xy)^(−θ/(1−θ)) dxdy]^(1−θ).

All first factors nonnegative; on the input zeros the identity extends trivially since θ<r<min(p,q). Define α=(p−θ)/(p(1−θ)), β=(q−θ)/(q(1−θ)), γ=−θ/(s(1−θ)). They lie in (0,1), sum to 2, and the three functions in the bracket have corresponding L^(1/α),L^(1/β),L^(1/γ) norms exactly one. The first two are still supported on the required tubes. The bracket therefore is at most C_e(α,β,γ) by the positive interior forward theorem. Consequently

    I ≥ C_e(α,β,γ)^(−(1−θ)/θ).

This inequality is uniform over all admissible w. Negative-exponent duality for 0<r<1 now gives the same bound for ||f*g||_r. For clarity, the infimum over such positive tests w is exactly the quasi-norm: reverse Hölder gives one direction, and w=(u+δ)^(r−1) normalized in L^s achieves the infimum as δ↓0, by monotone convergence of ∫u(u+δ)^(r−1)→∫u^r and convergence of the normalizing integral ∫(u+δ)^r. Since u=f*g is integrable over compact Haar space, ∫u^r is finite. Thus no unbounded/zero test ambiguity obstructs the transfer.

For each fixed θ let e_j→0, using the tube forward constant. Since a=1/p−1, b=1/q−1, c=a+b=−1/s,

    α=1−λγ, β=1−(1−λ)γ, γ=c θ/(1−θ), λ=a/c.

Finally θ↓0, so γ↓0, and the exponent −(1−θ)/θ·log Y = −c log Y/γ tends to c H(λ)/2. This proves B with factor k. Again the order of limits is fixed-exponent tube first, then exponent endpoint, independently of the unknown input scales.

For the palette specialization take reverse exponents p=q=1/P, r=1/(2P−1), and f_test=g_test=f_original^P, whose L^p quasi-norm equals one. Here c=2(P−1), λ=1/2. Raise the norm bound to r to get the stated physical functional.

## Scope and relation to the main conjecture

These results establish sharp EPI and a genuinely nontrivial arbitrary-profile reverse lower on known physical subgroup tubes. The sharp reverse constant remains open on these arbitrary profiles (fixed-profile contraction gives only the candidate upper on the infimum), and the entire compact global singular law still needs subgroup localization or a fundamentally different principle. The proof does not use Wu–Yang's noncompact dimension as a substitute for proper-subgroup codimension on compact groups. It illustrates how full local forward BL control has analytical consequences beyond forward norm estimation.
