# Coupled mean-chart displacement magnitude, using the established global lower ratio

A further necessary geometric condition for the prospective global 2.17 proof. It does **not** itself determine that threshold or provide a globally verified 2.17 certificate. Its novelty is that the individual and summed endpoint deformations must come from one common principal direction and a ratio in a narrow, already bounded interval, rather than any arbitrary independently Lipschitz deformation.

Assume a putative configuration with 107/50<g≤217/100. The strict lower exclusion at 107/50 is already established by the complete 2.14 certificate. In mean coordinates put b=√g, k=(b−b⁻¹)/2, gamma=(b+b⁻¹)/2. Let Rlo=14628/10000 and Rhi=(floor(10^6√(217/100))+1)/10^6, with squared strict inequalities bounding b. All monotone calculations below use rational bounds from these numbers.

As in the common-axis proof, set A=2φ/π for the ratio-maximizing principal axis and let x be a chord's direction in the mean chart. Let D=(Dplus−Dminus)/π and S=(Dplus+Dminus)/π be its normalized endpoint displacement difference and sum in the restored pre-alignment coordinates. For any integer j with q=2x−A−j in [0,1], direct products of the complex stretched vectors give

    D = atan(k (-1)^j sin(πq))/π,
    tan(πS) = (gamma−1) sin(πq) cos(πq) / [1+(gamma−1) sin²(πq)].

The real part in the latter formula is strictly positive, so the arctangent gives the actual small continuous displacement, not a phase-shifted value. These identities enforce sign(D)=(-1)^j and sign(S)=positive for q<1/2, negative for q>1/2, allowing zero at endpoints. They refer to the same A for every chord.

The established nonzero lower bound on g matters: k_lo=(Rlo−1/Rlo)/2>0, k_hi=(Rhi−1/Rhi)/2. Let gamma_lo, gamma_hi be their corresponding gamma bounds. Put

    s_lo=(gamma_lo−1)/(2 gamma_hi),
    s_hi=(gamma_hi−1)/2.

For u=min(q,1−q) and v the distance of 2q to the nearest integer, both u,v in [0,1/2]. Then

    (23/100) u ≤ |D| ≤ k_hi u,
    (2/100) v ≤ |S| ≤ s_hi v.

For D, use exact formula and 2 atan(k_lo)/π>23/100. For S, the displayed tangent denominator lies in [1,gamma_hi], so atan(s_lo |sin 2πq|)/π ≤ |S| ≤ atan(s_hi |sin 2πq|)/π. The inequalities then follow by concavity of atan(c sin(πt)) for t∈[0,1/2], bounding below by its endpoint chord and above by cπt. The lower endpoint coefficients follow from the strict rational estimates

    2 (k_lo−k_lo³/3)/(355/113)>23/100,
    2 (s_lo−s_lo³/3)/(355/113)>2/100.

These can be checked by direct Fraction arithmetic. No estimate uses a numerical value of g below the already excluded threshold, and all ratios remain necessary if the actual g is closer to the lower end.

## Finite quarter-phase linear branches

For q in [h/4,(h+1)/4], h=0,1,2,3, the two distance variables are affine:

    u=q for h=0,1; u=1−q for h=2,3.
    v=2q, 1−2q, 2q−1, 2−2q for h=0,1,2,3 respectively.

Use the sign-adjusted d=(-1)^j D≥0 and s=S if h<2, otherwise s=−S≥0. Then

    d/k_hi≤u≤100d/23,
    s/s_hi≤v≤50s.

Together with the quarter bounds they give several linear lower and upper constraints on q, hence several linear lower and upper constraints on the shared A=2x−j−q. A convenient implementation is to append A as a 68th nonnegative coordinate and constrain A≤2; the earlier interval-intersection elimination to 67 coordinates is equivalent. Each chord has sixteen exhaustive choices j∈{-2,-1,0,1}, h∈{0,1,2,3}. No trigonometric branch is left unaccounted for. The rows use only exact rational coefficients and the earlier strict positive angle-order margin does not affect their weak inequalities.

This makes the real midpoint-to-endpoint angle mapping approximately two-sided without requiring floating trig values in a proof. It also couples the *sum* and *difference* of the two displacements to the same principal direction, absent from earlier per-chord estimates. Final proof still needs exact infeasibility certificates for all remaining branches and physical residual cases. Independent approximation is not proof of a larger global lower bound.
