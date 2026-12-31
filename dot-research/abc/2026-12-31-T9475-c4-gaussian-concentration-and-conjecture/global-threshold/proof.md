# Sharp Gaussian concentration threshold for arbitrary circular density sequences

## Physical-circle theorem

For probability densities f on the circle T=R/Z with f∈L³, define the actual iid SPD palette density functional

    C(f)=∫_T [(f³*f³)(s)]^(1/5) ds.

The earlier exact leading-constant theorem gives c_* C(f) for each fixed f at the n^(6/5) scale. Write δ(f)=TV(f,1)=1/2∫|f−1|. Then, **with no support-shape or frequency restrictions**,

    C(f) ≥ G_* [(1+δ(f))/2]^(6/5),
    G_*=2^(2/5) sqrt(5)/3^(3/5) ≈1.5262449768102753.

In particular, for *every* sequence of such densities f_j with δ(f_j)→1,

    liminf_j C(f_j) ≥ G_*,

and the bound is attained in the limit by a sequence of truncated, normalized, increasingly localized Gaussians. Thus G_* is the exact global concentration threshold, even if supports are unions of many small arcs distributed at arbitrary angular locations, or if their structure changes with j. It is not merely the single-arc result. The same sharp value is attained by arbitrary varying integer-circle pullbacks of localized Gaussian profiles.

The displayed finite-δ estimate is not asserted optimal; it can be combined with the previously proved bounds C≥1 and C−1≥δ²/240. The asymptotic concentration threshold **is** sharp.

The physical claim here is about the density functional as an exact leading constant for each fixed density (first n→∞). It does not assert a triangular-array limit for stocks with density f_j depending on sample size.

## 1. Primary analytic inputs (explicitly attributed)

We use two established inequalities, not new versions of either.

1. Circular Riesz–Sobolev rearrangement for three indicator sets (and, by layer cake, nonnegative functions), due to Baernstein for the circle. A primary statement that also extends to arbitrary compact connected Abelian groups is M. Christ and M. Iliopoulou, *Inequalities of Riesz-Sobolev type for compact connected Abelian groups*, Theorem 1.1 and its displayed general-function consequence (1.8), https://arxiv.org/pdf/1808.08368. Their right-side symmetrizations live on the circle, with centered intervals of equal measure; in the special case G=T they explicitly attribute the circle result to Baernstein. See also A. Baernstein II, *Convolution and rearrangement on circle*, DOI 10.1080/17476938908814351.
2. Sharp reverse Young on R, with all convolution exponents below one, due to Brascamp–Lieb; F. Barthe, *Optimal Young’s inequality and its converse: a simple proof*, Theorem 1 (sharp constants with Gaussian attainment), https://arxiv.org/pdf/math/9704210. The original paper is H.J. Brascamp and E.H. Lieb, Advances in Mathematics 20 (1976), 151–173, DOI 10.1016/0001-8708(76)90184-5.

We spell out every intermediate rearrangement and normalization step; the lower threshold is their consequence for the actual circular physical functional, not a claim that Gaussian extremizers solve a new version of Young.

## 2. Concave convolution functional decreases under symmetric rearrangement

Let f^* be the circle symmetric nonincreasing rearrangement of f, obtained by assigning each superlevel set its centered arc of the same Haar measure. It is equimeasurable with f and hence a probability density in L³; its TV distance from one is unchanged. Let v=f³ and v^*=(f^*)³ (rearrangement commutes with this increasing power). Put

    w=v*v,          W=v^**v^*.

Here the second expression means ordinary convolution of v^* with itself. Both nonnegative functions are L¹ with equal integrals (∫v)^2. By the Riesz–Sobolev set inequality and two layer-cake integrals in the nonnegative v, for any measurable target E⊂T we have

    ∫_E w ≤ ∫_(E^*) W,

where E^* is the centered arc of length |E|. This holds for arbitrary L¹ v by Tonelli or monotone bounded truncation; neither v nor w needs to be bounded.

For each τ>0, use the exact variational identity

    ∫(w−τ)_+ = sup_E [∫_E w−τ|E|]

(the positive level set achieves it). Therefore

    ∫(w−τ)_+ ≤ sup_(centered E^*) [∫_(E^*) W−τ|E^*|]
                  ≤ ∫(W−τ)_+.

Subtract these inequalities from the equal integrals of w,W to obtain ∫min(w,τ)≥∫min(W,τ). For 0<r<1 the elementary identity

    x^r = r(1−r) ∫_0^∞ min(x,τ) τ^(r−2)dτ

is obtained by splitting the integral at τ=x. Multiply the min inequalities by this positive weight and integrate in τ by Tonelli. For r=1/5, this proves

    C(f) ≥ C(f^*).

Thus no assumption about rearrangement of the actual convex request geometry is being made: this is a monotonicity of the already identified convolution density functional, not of a finite circular stock.

## 3. Retain top half-mass and apply reverse Young on the line

Let I⊂T be the centered arc of length 1/2. Set M=∫_I f^*, g=f^*1_I. Since g≤f^*, we have g³*g³≤(f^*)³*(f^*)³, so C(f^*)≥C(g) with the same convolution formula for this unnormalized g. Its support arc has length 1/2; translate and lift by zero to R. The ordinary line convolution of g³ with itself is then supported in an interval of length one and exactly equals the circle convolution almost everywhere after a fundamental-domain translation. There is no aliasing overlap except possibly an endpoint of measure zero.

For the line function u=g³, take convolution exponents p=q=1/3 and r=1/5, satisfying 1/p+1/q=6=1+1/r. The quasi-norm of u in L^(1/3) is M³. The sharp reverse Young inequality therefore gives the 1/5-power integral

    ∫_R (g³*g³)^(1/5) ≥ G_* M^(6/5).

To verify the sharp constant in exactly this normalization, let f_std be the normalized real-line Gaussian of standard deviation σ. Its cubed self-convolution is

    (f_std³*f_std³)(s)
       = (2πσ²)^(−3) sqrt(πσ²/3) exp(−3s²/(4σ²)).

Its fifth-root integral is G_* independent of σ, and sharp reverse Young has Gaussian equality. Multiplying a probability density by M multiplies its cube convolution by M^6, hence its fifth-root integral by M^(6/5). This justifies the mass exponent without an implicit unit-mass assumption.

Finally M≥(1+δ)/2. To prove this let A={f>1}, a=|A|, so ∫_A f=a+δ. If a≤1/2, the top half-mass contains all rearranged mass of A, and the top fraction (1/2−a)/(1−a) of the remaining support has an average at least its overall average, by monotonicity. Thus

    M ≥ a+δ + (1/2−a)(1−a−δ)/(1−a)
      = 1/2 + δ/[2(1−a)] ≥ (1+δ)/2.

If a≥1/2, the top half of Haar measure is within the rearranged A; its average is at least the average on A, giving

    M ≥ (a+δ)/(2a) = 1/2+δ/(2a) ≥ (1+δ)/2.

When δ=0 the bound is also immediate; a=1 is impossible with f>1 a.e. and mean one. Plateaus at 1 do not change the argument. Combining these three inequalities proves the physical-circle estimate for every f.

## 4. Sharp threshold, not only a lower bound

Let ϕ be a normalized real Gaussian and ϕ_R its truncation to [−R,R], renormalized. The unnormalized truncated cube convolutions increase pointwise to ϕ³*ϕ³, and monotone convergence with the renormalization constants shows C_R(ϕ_R)→G_* (C_R denotes the real-line fifth-root integral). Compress each profile by an arbitrary positive linear coordinate dilation so its support lies in a circular arc of length tending to zero (all lengths≤1/2). The line functional is exactly invariant under probability-density dilation: for g_b(x)=b^(−1)g(x/b), the cube convolution equals b^(−5)(g³*g³)(x/b); the fifth root followed by integration cancels b. Thus the actual circular functional of these localized profiles tends to G_*.

Their TV distances tend to one, since support measure tends to zero and TV≥1−|support|. This proves sharpness of the threshold for arbitrary high-TV sequences. Moreover for f_m(x)=f(mx−t) mod1, integer m≥1 and any t, Haar pushforward gives same TV and C: the convolution is (f³*f³)(ms−2t). Hence the same bound is achieved by Gaussian bump arrays of growing period count and no fixed small macroscopic localization arc. This is why the theorem is genuinely stronger than simply the support-arc inequality.

## 5. Analytic extension (separate from physical geometry)

In fact the argument gives an exact family of analytic concentration thresholds on every nontrivial compact connected Abelian group G, normalized Haar measure, for every real p>1. Define, for probability f∈L^p(G),

    C_(G,p)(f)=∫_G (f^p*f^p)^[1/(2p−1)] dμ,
    G_p=2^[(p−1)/(2p−1)] sqrt(2p−1) / p^[p/(2p−1)].

Then

    C_(G,p)(f) ≥ G_p [(1+TV(f,1))/2]^[2p/(2p−1)],

and infimum of liminf over sequences TV→1 is exactly G_p. This extension is an analytic result about convolution functionals, with **no** physical Voronoi-sum assertion on higher-dimensional groups. For p=3, G=T it is precisely the above theorem.

Proof: use Theorem 1.1 of Christ–Iliopoulou for sets on G and their circle rearrangements of equal measure; by layer cake, for v=f^p and circle rearranged v^* it gives ∫_E v*v≤∫_(E^*)v^**v^*. The variational min argument of §2 works across these two probability measure spaces with equal total convolution integrals: choose E from G, then bound by the supremum over all subsets of the circle. Its concave-power integration works for every r=1/(2p−1)∈(0,1). Retain the top half of f^* on the circle and lift it to the line as in §3, with unchanged half-mass bound. Take reverse Young exponents 1/p,1/p,1/(2p−1), satisfying the required relation. Compute the Gaussian constant directly: for a normalized line Gaussian σ,

    f_std^p*f_std^p(s)=(2πσ²)^(−p) sqrt(πσ²/p) exp(−p s²/(4σ²)).

Integrating its 1/(2p−1) power gives G_p (the powers of π and σ cancel). Mass M scales by M^[2p/(2p−1)]. This proves the lower statement.

For sharpness, choose a nontrivial continuous character χ:G→T, which is surjective: characters separate points in a compact Abelian group by Pontryagin duality, and a nontrivial connected compact subgroup of T is all of T. On tori one can just use a coordinate projection. Haar measure pushes forward to normalized Haar under a surjective homomorphism. Thus pullbacks of the localized circle Gaussian examples along χ have exactly the same TV and convolution functional (integrate the pullback product through χ). The same dilation and truncation proof works for every p>1, with cube scaling replaced by power p, and attains G_p in the limit. The trivial one-point group has no sequences with TV→1 and is excluded. No restriction on the dimension of G is needed for this analytic proof.

## Dependencies

- c4_circle_l3_density_constant_final/proof.md: identifies the physical circular leading density functional.
- c4_l3_functional_quantitative_structure_final/proof.md: quantitative variation bounds, localized Gaussian result and finite common-profile bump examples.
- Primary Riesz–Sobolev and reverse Young results precisely listed in §1.

The exact global threshold is proved. Classification or stability of *all* threshold-attaining sequences under moving characters and Gaussian dilation is **not** proved here; it is a separate natural concentration-rigidity conjecture.
