# Shared-factor pencils: a complete 1, 3/2, 2 trichotomy

On S³ suppose two fixed independent equations split as

    F=HA,     G=HB

with H,A,B real affine forms in ℝ⁴. Assume they have a common real
zero; otherwise sufficiently small residual is impossible. Use the
[main notation](README.md), δ=max_i max(|F(x_i)|,|G(x_i)|).
Let Z be the real **triple** zero set H=A=B=0 on S³. Write J_x for
the differential of (H,A,B) on the three-dimensional tangent space.

| Condition | Sharp power p |
|---|---:|
| Z empty | 1 |
| Z nonempty and J_x invertible at every x∈Z | 3/2 |
| Some x∈Z with J_x singular | 2 |

Specifically, δ≤c_{F,G}γ^p gives τ=O(min{N,R}) at every threshold.
For every β<p there are bounded-ball examples with δ=o(γ^β),
log(1/γ)=O_{F,G,β}(log² R), yet τ=Ω(R ln R). Thus here the thresholds
for linear cost and for excluding the full logarithm agree, with or
without the stated margin restriction. Orthogonalizing the equations
or taking another fixed invertible combination has no effect on the
exponents. Only this shared-factor case is classified by the table.

## 1. Upper bounds

A slab |H|≤εγ costs a linear net by [§1](README.md) when ε is
sufficiently small for this form, as do the analogous A or B slabs.
For a nonzero constant form such a slab is simply empty. A cap of
chord radius ε√γ around a fixed spherical point also costs a linear
net: it lies within ε²γ/2 of its affine tangent 3-flat. We may combine
constantly many groups by reducing each threshold by that count and
summing costs proportional to group sizes.

Power 2 always suffices by |HA|≤δ, giving |H| or |A|≤√δ.

If Z is empty, some one of |H|, |A|, |B| exceeds a fixed positive
lower bound at every site, by compactness. Thus |H| or |A| is O(δ),
giving power one.

Otherwise suppose all triple zeros are transverse. They are isolated
and hence finite by compactness. By the inverse function theorem at
each zero and compactness off the corresponding neighborhoods, for all
sufficiently small t

    max(|H(x)|, |A(x)|, |B(x)|) ≤ t    implies    dist(x,Z) ≤ C t.

Fix small η>0 and suppose δ≤η² γ^(3/2). If |H|≤ηγ use the H slab;
if |H|≥η√γ use |A|≤ηγ. In the remaining interval all three
absolute values are ≤η√γ, so the indicated caps of radius Cη√γ
suffice. This proves power 3/2.

## 2. Matching lower bounds in actual bounded balls

We recall a useful local consequence of
[the anisotropic table](../c2-robust-darboux-rank/fixed-form.md).
At any prescribed x₀∈S³ and any unit tangent direction e, there are
hard samples with

    x_i = x₀ + σ s_i e + O(σ²),          |s_i|=O(1),
    R=2^d,    N=(d+3)R/4,    τ≥N/2,      γ≥σ² 2^(−O(d²)).

The O(σ²) is uniform in d: rotate the chart's north pole and first
tangent axis to x₀,e, and use the chart formula on the sites
(σu,σ²v,σ²w) of the cited table. We take σ=2^(−K d²) with K a
sufficiently large fixed integer. Here and below γ is a guaranteed
margin, not an optimized one.

To ensure bounded balls from **any fixed omitted pole**, even when
it is x₀, one may first translate all sites and centers of that table
in the first Cartesian coordinate by 2σ. This leaves powers unchanged,
and merely replaces the first center component c'₁ by c'₁+2σ in
the affine score there: the squared radius still equals the sum of
the squares of the other two components. The linear norm stays
bounded; the denominator 1+‖p'‖² stays bounded too. In particular
the north pole, p'=0, now has strictly negative inside power
−(c'₁+2σ)²≤−σ². If the omitted pole differs from x₀, increase the
table's normalizer W by a sufficiently large constant factor depending
on their distance. Its original unshifted centers and radii are then
bounded by the reciprocal of that factor, and the extra shift tends
to zero. The entire cap thus misses the omitted pole. Both adjustments
preserve the asserted orders and the indicated tangent direction.

For the first row choose any common zero x₀ of F,G. There is a unit
tangent vector e annihilating both differentials since the tangent
dimension is three. Both residuals are O(σ²) by Taylor's formula.
For the middle row take x₀∈Z and a tangent unit vector annihilating
dH. Then H=O(σ²), A,B=O(σ) and both products are O(σ³).
For the last row choose e in the kernel of J at a witnessing triple
zero. All three factors are O(σ²), giving O(σ⁴) for the products.

In every case δ=O(σ^(2p)). For β<p choosing K large enough makes
this o((σ² 2^(−O(d²)))^β) when β is nonnegative; negative β are
immediate. The log-margin bound follows from the same formula.

The lower bound is not relying on exact irrational rotations. If
desired, one may round the final Cartesian data to O_{F,G,β}(d²)
bits. Indeed when the chosen zero is the omitted pole its spherical
distance to each site is Ω(σ) by the horizontal shift; in the other
case it is bounded below. Hence the Cartesian coordinates are
O(1/σ) in either case. The inverse stereographic map is globally
2-Lipschitz by the chord distance identity, and F,G are Lipschitz
on S³. Round on a dyadic mesh much finer than γ and σ⁴ so the
margin and residual orders are unchanged. Repeated sites can be
avoided since distinct table labels have different sign patterns.
No bounded bit length is required of the given coefficients F,G.

## 3. A margin-dependent distinction for the rotating pair

For comparison, the [rotating pair](scroll.md) is **not** in this
table. Its 3/2 cutoff for excluding a full logarithm has no relation
assumed between γ and R. If instead log(1/γ)≤C log² R, the exact
cutoff for excluding a full logarithm for that pair is **1**.

More generally this last statement holds for any two fixed quadratic
restrictions with a nonempty common real zero set and with no point
there singular for both. The lower construction of the first row
already works unchanged, with exp(−O_β(log² R)) margin. For the
upper bound at δ≤cγ use the level/flat argument of
[the one-equation proof](../c2-robust-darboux-rank/README.md)
separately for F and G. Normalize each nonzero equation by its
fixed sup norm; a zero polynomial can simply be ignored. Each
nonflat class has cost O(R[1+ln(1+ln(1/γ))]) after a constant
threshold adjustment. A site flat for both would satisfy

    |F|+|G|+‖∇_{S³}F‖+‖∇_{S³}G‖ ≤ C' c,

by the flat-cap derivative bound. Compactness and the hypothesis
give a strictly positive minimum, impossible for small c. For the
rotating pair the real common zeros are H=B=0 and the transverse
Jacobian there has rank one, so this applies. In particular this
short-margin regime is not a counterexample to the other, precision-
independent threshold: §2 of the scroll note allows arbitrarily
tiny margins as a function of R.

Run `python3 -B factors.py | diff -u FACTOR-CHECK.txt -` for the
rational models and translated power checks.
