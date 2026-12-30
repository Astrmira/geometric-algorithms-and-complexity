# A1: near-rational rotation crossover at exactly the quantizer-spacing scale

## 1. Model and principal limit
Keep the fixed finite actual physical comparison arrangement, base Gaussian and deterministic grid rounding of A1-undithered-grid-phase-law. Now the orthogonal quantizer frame R_σ may depend on its spacing σ and converge to R_0. Work in its rotated coordinates; an individual fixed physical facet becomes F_σ on H_σ={x:n_σ·x=b}, n_σ=R_σᵀ n_phys, b fixed. Its rotated normal converges to n_0. The corresponding F_0, f_0 are in R_0 coordinates. Assume initially that for this facet, its tie label equals an incident label when the two labels differ, and equals the common label when they coincide (ordinary nonanomalous deterministic ties); its open-side activity is fixed. The exceptional tie case is specified below. Grid phase τ_σ is arbitrary.

If n_0 is proportional to a primitive integer m, put n_0=m/||m|| and
ρ_σ=m·τ_σ+||m|| b/σ mod 1.
Suppose, along a sequence,
 (n_σ−n_0)/σ → v, and ρ_σ→ρ modulo one.
Here v⊥n_0 because the normals have unit norm. Let
 A_m(ρ)= (1/||m||)∑_{j∈Z} Pr[m·U>|j−ρ|]
be its ordinary periodic phase coefficient (U uniform unit box). Then for an active facet its leading contribution to actual deterministic quantized feature disagreement is
        σ ∫_{F_0} f_0(p) A_m(ρ−||m|| v·p) dS(p) + o(σ).            (1)
An inactive ordinary facet contributes zero. Thus the exact critical scale of near-rational rotation is angle drift proportional to the cell spacing: the phase along the boundary now drifts linearly in tangent position. For v=0 this is the coherent rational phase law. If n_σ→n_0 rational but |n_σ−n_0|/σ→∞, or if n_0 is irrational, the leading term instead is the full dithered value
                    σ(∫_{F_0} f_0) E|n_0·U| + o(σ),              (2)
uniform in grid phase. These statements hold facetwise and finite sums give the full feature loss. In particular along any bounded-ratio subsequence one can take phase accumulation subsequences, and a fixed common first-order rotation gives compatible v across the facets. The theorem does not assert that minimizing the independent facet terms is feasible simultaneously, nor a uniform rate over arbitrary moving geometries.

## 2. Reduction and bounded-ratio resonant layer proof
The preceding exact cell reduction has uniform O(σ²) error for rotating a fixed arrangement: plane separation, independent-normal inverse constants and Gaussian envelope bounds are invariant or uniformly bounded under orthogonal rotation. With centers c_k=σ(k−τ_σ) and projection p_{k,σ} onto H_σ, the active ordinary facet's normalized leading sum is
σ^{d−1}∑_{k:p_{k,σ}∈F_σ} f_σ(p_{k,σ}) w_{n_σ}(s_{k,σ}),
s_{k,σ}=n_σ·(k−τ_σ)−b/σ,
w_n(s)=Pr[n·U>|s|].
All these kernels are supported in a fixed bounded offset range. The map (n,s)→w_n(s) is uniformly continuous on unit normals and bounded s: the projection of U has a density bounded by √d, since some |n_i|≥1/√d and independent convolution preserves that upper bound. Changing n shifts the projected value by at most √d |n−n'|/2. Thus the tail changes by at most a constant times change of n,s.

Write v_σ=(n_σ−n_0)/σ. Split integer centers by n_0 layers m·k=j. Let k-phase ρ_σ initially unwrapped, subtract its integer part from j, and let p^0_k be orthogonal projection to H_0. Exact identity:
 s_{k,σ}=(j−ρ_σ)/||m|| + v_σ·c_k,
 c_k=p^0_k+σ[(j−ρ_σ)/||m||] n_0 .
On any bounded physical region (all centers there), v_σ bounded and kernel support imply only finitely many reindexed j can contribute, uniformly in σ. For each such j and limiting p in the fixed H_0,
 s_{k,σ}→(j−ρ)/||m||+v·p
uniformly on compact tangent sets. Moreover p_{k,σ}−p^0_k=O(σ) on these bounded contributing layers, and the rotated facet membership converges off the fixed lower-dimensional boundaries. f_σ similarly converges on compact sets. Each j-layer projected to H_0 is a translate of σ times the fixed primitive tangential lattice of covolume ||m||. Its Riemann sums of the limiting continuous kernel times Gaussian weight and facet indicator converge uniformly over translations (ordinary compact Riemann integrability). Uniform convergence away from the facet boundary, and the arbitrarily small volume of its bounded neighborhood, justify replacing the moving functions by their limits. Summing finitely many layers yields exactly (1) on bounded regions.

For the removed tail |c_k|>R, the normalized weighted center sum is exponentially small in R, uniformly σ and frame. Indeed the corresponding disjoint cubes lie in an O(σ) tube of H_σ outside a slightly smaller ball; compare Gaussian weights at projection to a common Gaussian envelope across cube, integrate the tube using a normal marginal, and divide by σ. The same bound controls the limiting integral since A_m is bounded. Let R→∞. This proves full (1). The formula can equivalently be displayed along any convergent phase/drift subsequence; for bounded v_σ a compactness argument gives the same integral with its current parameters and an o(1) normalized error.

## 3. Large drift and irrational limiting normal
Use T_σ=R_σᵀR_0 from H_0 tangent space to H_σ tangent space. In transported coordinates the tangential function g(y)=f_0(b n_0+y)1[b n_0+y∈F_0] is fixed exactly. For upper/lower Schwartz approximations of g and the scalar kernel, the Poisson formula of the previous phase theorem now has terms
  exp(−2π i l·θ_σ) ĝ(T_σᵀ P_{n_σ⊥}l/σ) â(n_σ·l),   l∈Z^d,
with θ_σ=τ_σ+(b/σ)n_σ. Bounds by products of Schwartz decay dominate the series absolutely uniformly in σ,frame and phase, since the normal/tangential decomposition is orthogonal. Smooth upper/lower envelopes of w_{n_0} also bound the moving w_{n_σ} for sufficiently small σ, with arbitrarily small L1 error by the uniform tail continuity stated above.

For any fixed nonzero integer l not parallel to n_0 its tangential projection length stays bounded away from zero, so divided by σ tends to infinity. If n_0 is irrational this covers all nonzero l. If rational and |n_σ−n_0|/σ→∞, then for l parallel to n_0 the projection length is |l| sin(angle(n_σ,n_0)), asymptotic to |l| |n_σ−n_0|, and again diverges after division by σ. Thus every nonzero mode tends to zero uniformly in phase; only the ordinary product integrals survive. Squeezing facet indicator and scalar kernel envelopes as before yields (2). For any fixed irrational limiting direction, no Diophantine speed requirement is needed for this changing-frame convergence result.

## 4. Exceptional exact-center ties
If an open-side feature change is absent/present but the exact facet label is anomalous, the scalar cell formula differs from the ordinary kernel only by a spike at s=0, coefficient η−a/2 as in the previous theorem. In case (2) it is negligible at leading order: bound by a smooth shrinking bump in the Poisson sandwich. In bounded-ratio case (1) with n_σ genuinely different from n_0, it is also negligible. On bounded physical regions only finitely many n_0-layers contribute as above. Within each such tangential lattice translate, the exact equality n_σ·c=b imposes a nonconstant linear equation on its d−1 integer lattice coordinates (n_σ not parallel n_0). Choose any coefficient nonzero, so each assignment of the other d−2 coordinates determines at most one possible remaining integer; hence only O(σ^{−(d−2)}) tied centers on that bounded layer, versus normalization σ^{d−1}. The count bound is independent of how small the perturbation is, since the fixed tangent lattice basis does not change. Gaussian tails are uniformly small as before. Thus the spike is o(1) normalized even when v=0 but n_σ≠n_0.

If n_σ=n_0 exactly along a subsequence, the old rational tie spike persists precisely when the actual ρ_σ is an integer (not merely approaching an integer). Add (η−a/2)(∫F_0 f_0)/||m|| at those spacings in the normalized leading term. Mixed exactly aligned and slightly misaligned sequences can therefore have an additional discontinuity beyond ordinary linear phase drift. This distinguishes exact center ties from an arbitrarily small nonzero tilt.

## 5. Explicit Gaussian phase smoothing on a whole plane
For F_0=the whole hyperplane, conditional Gaussian distribution of p given n_0·X=b yields (1) as surface weight times E A_m(ρ−G), where G=||m|| v·p is normal with specified mean μ_G and variance s_G² (conditional covariance in tangent plane). For a primitive axis m, A_m(ρ)=1/2−dist(ρ,Z) has Fourier expansion
  A_m(ρ)=1/4+(2/π²) ∑_{l≥1 odd} cos(2πlρ)/l² .
For a planar integer m with both components nonzero, using A= max |m_i|, the previous Bernoulli formula gives
  A_m(ρ)=E|n_0·U|+ (1/(π² A||m||))∑_{l≥1} cos(2πlρ)/l².
In both formulas expectation over G replaces cos(2πlρ) by exp(−2π² l² s_G²) cos(2πl(ρ−μ_G)). This shows exactly how a linewidth drift of order σ damps the phase oscillation; at s_G=0 it is coherent, and as s_G→∞ it approaches the dither mean. These are ordinary nonanomalous tie coefficients and the absolutely convergent Fourier sums are elementary. For isotropic standard Gaussian and axis m, n_0 vertical, b=0, s_G=|v|.

## 6. Independent exact finite layer controls
Use a literal two-site normal boundary (database points on opposite sides of its normal, nearest-terminal feature) with unnormalized planar normal (1,σγ), through 0, phase (ρ,0). Consider the bounded tangent observation strip represented by j=−N,...,N−1 with σ=1/N. For each j compute actual grid center offsets k_1+σγ j−ρ; sum the exact square-cell crossing areas for unnormalized weights (1,|σγ|), and multiply by σ. This is precisely the normal-layer kernel from the proof over the finite tangent interval; compare it to the analytical chirp integral ∫_{−1}^1 A_axis(ρ−γ y)dy, computed exactly by splitting at all integer/half-integer phase breakpoints and integrating linear pieces. This independent rational control does not approximate the Gaussian weighting; it checks the geometric layer mechanism with an exact compact tangent measure (Gaussian weighting was treated analytically above).

54 fixed-drift banks: N=10,100,500; γ=0,1/8,1/2,1,3/2,5/2; phase ρ=0,1/4,1/2. Exact total layer coefficients compared to chirp integral, errors ≤σ(4+4γ), equality for γ=0. Also 10 growing-drift banks σ=1/k², γ=k (tilt→0 but angle/σ→∞), k=5,10,20,50,100, phase 0 or 1/2, exact analytical mean integral 1/2 (over tangent length 2) and actual coefficients converge to it; at k=100 both give 10001/20000, error 1/20000. All 64 banks, 73670 nonzero actual-cell kernels and 2032 exact tied centers checked in rationals; tie counts illustrate their disappearance in normalized measure under nonzero tilt (the zero tilt retains the earlier exact phase phenomenon). No floating-point comparison enters these controls.

This is a crossover theorem, not a global deterministic-quantizer rotation optimum. It describes the noncommuting limits responsible for failures of fixed-direction rate arguments and explains why optimization over changing frames can require the new near-resonance scale.
