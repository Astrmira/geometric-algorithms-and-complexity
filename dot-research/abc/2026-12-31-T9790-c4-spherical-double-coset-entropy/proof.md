# Spherical bi-invariant singular convolution has the exact quotient dimension

## Theorem

Let d≥2, G=SO(d+1), K=SO(d) embedded as the stabilizer of the pole n∈S^d, and N=N_G(K) the subgroup preserving the unoriented pole axis (two components, dimension dim K and codimension d). Haar G is probability Haar. Suppose at least one of the nonnegative integrable input profiles f_j,g_j is bi-K-invariant, meaning invariant by left and right K translation. The other generally need not enjoy the same invariance.

1. For any fixed interior forward Young exponents 1<p,q,r<∞, if min{||f_j||_1/||f_j||_p,||g_j||_1/||g_j||_q}→0 then

       limsup ||f_j*g_j||_r/(||f_j||_p||g_j||_q) ≤ Y^d.

   The exact constant Y^d is achieved in the limit by bi-K-invariant radial Gaussian normal profiles.

2. For independent probability densities of finite entropy, if min{h(f_j),h(g_j)}→−∞ then the sharp entropy-power law is

       liminf exp(2h(f_j*g_j)/d) /
                   [exp(2h(f_j)/d)+exp(2h(g_j)/d)] ≥1.

3. For reverse 0<p,q,r<1 and min{||f_j||_p/||f_j||_1,||g_j||_q/||g_j||_1}→0, along every subsequence of bounded normalized output the invariant input's corresponding p/q-power escort measure must concentrate in shrinking N tubes. In general this yields the previous full-codimension nonsharp reverse lower exp[(d c/2)H_binary(λ)] with a=1/p−1,b=1/q−1,c=a+b,λ=a/c. If **both** inputs are bi-K-invariant, the exact sharp reverse constant holds globally:

       liminf ||f_j*g_j||_r/(||f_j||_p||g_j||_q) ≥ Y^d.

Here Y=B_p B_q/B_r is the sharp one-dimensional real constant for the indicated range. This is a true global singular theorem in the zonal spherical symmetry class, with no initial support localization. It does not claim unrestricted minimal proper subgroup codimension for all orthogonal groups; the exact dimension here is codim N = d. In particular for SO(3)/SO(2) the constant coincides with the minimum subgroup codimension conjectured globally. The proof also includes an all-profile sharp reverse/forward local bound for two bi-K-invariant profiles in shrinking N tubes.

## 1. Uniform spherical spectral smoothing away from the pole normalizer

Every bi-K-invariant kernel F(g) depends on the polar angle θ(g)=arccos(n·gn); two group elements with the same angle are in the same K double coset (K acts transitively on every latitude). The normalizer N is exactly θ∈{0,π}: preserving the pole axis is equivalent to normalizing its stabilizer (the common fixed point subspace of K in R^(d+1) is the pole line for d≥2).

By the classical spherical harmonic decomposition of L²(S^d), the irreducible G representations with a K-fixed vector are the spherical harmonic representations of degree l≥0. They have a one-dimensional K-fixed line and dimension D_l=binom(l+d,d)−binom(l+d−2,d) (the second term understood zero when l<2), in particular D_l=O_d((l+1)^(d−1)). These facts follow from the standard spherical harmonic irreducibility and decomposition together with the map of right-K-invariant functions on G onto functions on the sphere (Peter–Weyl or Frobenius reciprocity). All other representations have no K-fixed vectors.

For the normalized zonal spherical matrix coefficient P_l(cos θ) of degree l we can use the following exact elementary formula, avoiding any regularity assumption near singular latitudes:

    P_l(cos θ) = ∫_(v∈S^(d−1)⊂n⊥)
                     (cos θ+i sin θ v_1)^l dσ(v).

Indeed for each such unit v the complex vector n+i v has bilinear squared length zero, so the polynomial (x·(n+i v))^l is harmonic on R^(d+1). Averaging over v gives a K-invariant harmonic of degree l whose value at n is one, hence the normalized zonal harmonic (the K-fixed line is one dimensional). Evaluating at angle θ gives the displayed formula by rotational symmetry. The first coordinate v_1 of uniform S^(d−1) has density C_d(1−t²)^((d−3)/2) on (−1,1), including d=2 where it is the integrable arcsine density.

If η≤θ≤π−η then

    |cos θ+i sin θ t|^l
       = (1−sin²θ(1−t²))^(l/2)
       ≤ exp[−(l/2) sin²η (1−t²)].

Integrating with that coordinate density gives

    |P_l(cos θ)| ≤ C_(η,d) (l+1)^(-(d−1)/2).

For example split at t=0; up to fixed factors 1−t² is comparable to 1−|t| in [0,1], even for the negative half exponent when d=2. Integrating e^(−c l u) u^((d−3)/2) for 0<u<1 yields the stated power. The case l=0 is immediate.

For F bi-K-invariant its Fourier transform on a spherical component is a_l times the orthogonal projection onto the K-fixed line, since multiplying on both sides by Haar K fixes the transform. Its scalar is the integral of F against the zonal harmonic, and all nonspherical components vanish. Thus for F supported away from N (θ in [η,π−η]),

    |a_l| ≤ C_(η,d)||F||_1 (l+1)^(-(d−1)/2).

Pick S>max(2,2d/(d−1)); then Σ_l D_l |a_l|^S ≤ C||F||_1^S by the harmonic dimension count. The Schatten S norm of the rank-one multiplier is exactly |a_l|. With p_0=S/(S−1), q_0=2S/(S+2), compact-group Plancherel/Hausdorff–Young and Schatten Hölder give the uniform away-normalizer smoothing

    ||F*D||_2 ≤ C_(η,d,S)||F||_1 ||D||_(q_0).

One may prove the first step by the general matrix Schatten product Hölder at each representation, then ordinary sequence Hölder with multiplicity D_l; 1/2=1/S+1/q_0'. The last step is ordinary compact-group Hausdorff–Young. D is entirely arbitrary. There is no pointwise regularity requirement on the input kernel F.

## 2. Global forward, entropy and localization via the earlier smoothing transfer

The preceding estimate is precisely the base uniform smoothing of central_simple_singular_young_entropy_final/proof.md §§2–3, with bi-K-invariant away-normalizer F in place of central away-center F. The support restrictions and powers used in that proof preserve bi-K invariance. For completeness the transfer is as follows.

For F of small support m, Hölder supplies ||F||_1≤m^(1−1/p_0)||F||_(p_0). For D of small support m instead, choose a0'∈(1/p_0,1), b0'=1/q_0−(a0'−1/p_0)>0; then ||D||_(q_0)≤m^(1/q_0−b0')||D||_(1/b0') while ||F||_1≤||F||_(1/a0'). Together with the base bound these give small-support positive-power estimates at two interior reciprocal trilinear exponent triples summing to two. For any target interior triple, take it as a small positive convex multiple of the relevant base triple plus a residual interior triple. Positive Hölder interpolation of the trilinear integrals with ordinary Young at the residual triple transfers a strictly positive small-support power to the target. With normalized singular effective ratios, truncate the singular input at threshold t→∞ so that t^(p−1)||f||_1→0 (or q on the other input). The low-valued part is negligible in the input norm, the high-valued part has support measure tending to zero. Thus the far-from-N bi-K-invariant kernel's normalized convolution tends to zero if either input is singular.

For the invariant input split into near-N and away-N parts at any fixed angular cutoff η. The former lies in the metric η tube of N for a suitably scaled invariant metric (or in a tube whose radius tends to zero with η by compactness). Apply the one-sided tube theorem nonabelian_one_sided_tube_young_final/proof.md with H=N; the other input is arbitrary. The latter vanishes by the smoothing transfer. First j→∞ then η→0 proves the forward Y^d upper. If only the second input is invariant, inversion/reversal interchanges sides. Sharp Gaussian radial profiles near K are supplied by the local construction in §3 or the fixed normal radial Gaussian contraction.

For entropy, any normalized bi-K-invariant probability kernel F supported away-N has uniform L^{q_0}→L² operator norm C≥1 and Markov L¹→L¹ norm one. Interpolating with parameter t at the endpoint1 and differentiating log norms for bounded probabilities g yields

    h(F*g) ≥ (2/p_0−1) h(g) − 2log C,

where 0<2/p_0−1<1. Truncating arbitrary finite-entropy g and using entropy lower semicontinuity as proved in the central-simple packet extends this bound. On any subsequence violating the full-d EPI, entropy monotonicity forces bounded input entropy differences and also bounded output increment over the arbitrary input entropy. A bi-K-invariant input mass b outside a fixed η tube of N would give increment at least b[(1−(2/p_0−1))(−h(g))−2log C] by splitting into inner and outer normalized components and using entropy concavity. This diverges unless b→0. Diagonalize η→0, then the one-sided approximate tube entropy theorem gives the claimed d-dimensional EPI. Radial normal Gaussian profiles yield sharpness.

The reverse escort localization also transfers exactly: bounded normalized reverse output and one singular ratio imply both rearranged escorts concentrate in small circle intervals by the global rank-one reverse argument. Hence for every 0<v<q, ∫g^v→0 (normalize ||g||_q=1, split arranged small central interval and its complement using concavity). If the bi-K-invariant f's p-power has fixed positive mass away from N, truncate to that part and normalize its p quasi-norm. Apply the positive Hölder transfer with fixed 0<θ<r, so the forward trilinear inputs are F^((p−θ)/(1−θ)), g^((q−θ)/(1−θ)) and the negative dual test to a negative power. The first is bi-K-invariant away-N, the second is singular in its effective forward ratio by the just-proved low-power integral, and all forward norms are one. Thus the forward bracket tends uniformly to zero by the suppression result, forcing the original reverse norm to diverge, a contradiction. Hence the invariant escort concentrates in shrinking N tubes. The arbitrary-profile one-sided tube reverse lower yields the nonsharp codimension bound. If both inputs invariant, the same conclusion applies to both. To finish their exact reverse theorem requires the following independent geometric comparison.

## 3. Exact uniform radial kernel comparison between a small spherical region and R^d

Let f,g be nonnegative bi-K-invariant inputs supported in θ≤ε, where 2ε<π. Their Haar radial density measures are

    c_d f(a) sin^(d−1)(a) da,    c_d g(b) sin^(d−1)(b) db,

with c_d the probability normalizer on [0,π]. Conditional on angles a,b, uniform Haar K double-coset representatives have product angle r distributed through

    cos r=cos a cos b + sin a sin b t,

with t the first coordinate of a uniform tangent S^(d−1). This follows by writing the two representatives as k_1 R_a k_2 and k_3 R_b k_4, with independent Haar K factors; the intermediate k_2 k_3 is Haar K. Its random tangent orientation is uniform, and the elementary pole-dot-product identity gives the expression above up to an irrelevant sign of t. The orbit pushforwards are the unique invariant probabilities on the double cosets, so radial density disintegration applies also to arbitrary integrable bi-K-invariant profiles.

By the coordinate density of t, for a,b>0 and |a−b|<r<a+b the conditional spherical radial density is

    p_S(r|a,b)= C_d sin r/(sin a sin b)
               [1−((cos r−cos a cos b)/(sin a sin b))²]^((d−3)/2).

The Euclidean radial density for convolution of independent directions on spheres of radii a,b in R^d is

    p_E(r|a,b)= C_d r/(a b)
               [1−((r²−a²−b²)/(2 a b))²]^((d−3)/2).

Both vanish outside the same interval (no wrap as a+b<π). We compare them **uniformly even arbitrarily close to triangle degeneracies**. Let the four nonnegative half-lengths be

    L_1=(a+b+r)/2, L_2=(a+b−r)/2,
    L_3=(r+a−b)/2, L_4=(r−a+b)/2.

The Euclidean Heron-like factor ((a+b)²−r²)(r²−(a−b)²) equals 16∏L_i, while the spherical cosine factor (cos(a−b)−cos r)(cos r−cos(a+b)) equals 4∏ sin L_i. Consequently the ratio of the bracketed expressions 1−t² in p_S/p_E is precisely

    R=∏ sinc(L_i) / [sinc(a)² sinc(b)²],

where sinc(x)=sin x/x, extended by one at zero. The derivative prefactor ratio is sinc(r)/(sinc(a)sinc(b)). Hence

    p_S/p_E = sinc(r)/(sinc(a)sinc(b)) * R^((d−3)/2)
             = 1+O_d(ε²)

uniformly in all a,b≤ε and their allowed r, because all arguments are at most 2ε. This multiplicative estimate remains valid for d=2 (negative exponent −1/2) since every sinc is positive near zero and the limiting ratios extend uniformly. Endpoint densities themselves may diverge or vanish; only the a.e. ratio is needed. Inputs a=0 or b=0 have zero radial Haar measure for integrable densities.

Let ω_(d−1) be the area of the Euclidean unit sphere in R^d and κ=c_d/ω_(d−1). Define Euclidean lifted radial functions

    F(a)=κ sinc(a)^(d−1) f(a),   D(b)=κ sinc(b)^(d−1) g(b).

Their Euclidean radial mass densities ω_(d−1)a^(d−1)F(a) da and the original sphere radial mass densities agree exactly. Let u=f*g, and lift its radial output U(r)=κ sinc(r)^(d−1)u(r). Positivity and integration of the uniform conditional density comparison with the identical input radial masses give

    U(r) = [1+O_d(ε²)] (F*D)(r)

in the two-sided multiplicative a.e. sense (the error bound is uniform over the profiles; at zeros both sides vanish). For each fixed v>0,

    ||f||_v^v = κ^(1−v) ∫_(R^d) F(x)^v sinc(|x|)^((d−1)(1−v)) dx.

This uniformly approaches κ^(1−v)||F||_v^v, and the same for g and u. The κ factors cancel in the normalized Young ratio. Thus sharp Euclidean Young and reverse Young give their respective d-dimensional bounds up to multiplicative 1+O(ε²), uniformly for arbitrary radial oscillations, no regularity assumption or fixed profiles. Gaussian radial Euclidean cutoffs transferred back through these formulas give sharpness, both forward and reverse. The analogous fixed-profile entropy scaling follows from the same radial mass transfer and bounded Gaussian approximations, or from the previous invariant normal entropy sharpness; no entropy limit for irregular functions is needed.

## 4. Both normalizer components and the global sharp reverse law

Choose t∈SO(d+1) a half-turn in the plane spanned by n and one tangent unit vector. Then t²=identity, t n=−n, it normalizes K and N=K∪tK. Conjugating by t preserves the pole angle since both occurrences of n change sign, so every bi-K-invariant function is invariant under that conjugation. Translate the input ball near the south component tK by t^(-1): it becomes a bi-K-invariant near-north kernel at angles π−θ≤ε. The two components are disjoint for small ε. Products of signs are exactly the C2 label, and translated convolution components satisfy the same radial convolution law near K; conjugation by t creates no change.

Thus for two profiles supported near N, lift the two labelled north-translated functions to C2×R^d as in §3. For each output sign the radial convolution is the sum over the corresponding input sign pairs. The uniform positive ratio comparison for each pair transfers to the sum of pairs (all errors bounded by the same multiplicative constant). The input/output norm comparisons hold across the disjoint components, with the same κ. Ordinary forward Young plus Minkowski on each Euclidean slice and discrete Young on finite C2 give the forward bound. For 0<p,q,r<1 use sharp reverse Euclidean Young, positive reverse Minkowski on the output sum, and discrete reverse Young on C2 with counting measure, constant one (the latter also follows by the positive Hölder transfer with ordinary discrete Young). Therefore arbitrary bi-K-invariant profiles in shrinking N tubes have exact limiting forward/reverse constants Y^d.

In the global reverse singular situation with both inputs bi-K-invariant, consider any bounded normalized output subsequence. Section 2's independently proved escort localization for each side gives a common tube radius tending to zero capturing 1−o(1) of both quasi-norm masses. Truncate to these tubes, still bi-K-invariant by their polar angle description. Positivity and monotonicity of output quasi-norm plus the local sharp reverse theorem yield the lower Y^d for the original full profiles. Diverging-output subsequences are trivial. Sharpness follows from the local radial Gaussian examples (one normalizer component suffices) whose effective support ratios are singular.

## Scope

The key geometric ingredient in the sharp reverse direction is a uniform sinc-ratio comparison of spherical and Euclidean radial probability kernels, independent of how irregular the radial profiles are. This is an explicit rank-one homogeneous-space instance of the broader compact symmetric-space convolution idea. The one-sided analytical localization came from spectral smoothing and does not by itself prove sharp reverse for an arbitrary non-bi-invariant second input. No unrestricted compact-group singular codimension theorem is claimed.
