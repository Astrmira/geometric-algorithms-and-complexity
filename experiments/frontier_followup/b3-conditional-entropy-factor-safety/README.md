# B3: sharp entropy-to-factor coarsening safety and an endpoint guard

Same actual conditional B3 model, p=13/25, q=12/25, τ=q/p.
Write t=P(true bit=1 | report), X=t/p−1. An unconditional
posterior law μ is on [−1,τ], centered. The actual independent
two-child affinity is F(μ)=E φ(XY),
φ(z)=sqrt((1−z)(1+τz)); ordinary report affinity is
G(μ)=E sqrt(t(1−t))/sqrt(pq).
A possibly stochastic coarsening of the report to Z gives
t'=E[t|Z], X'=t'/p−1 and law ν. The exact entropy loss is

    ℓ=I(bit;report)−I(bit;Z)
      =E D(Ber(t)||Ber(t')) = E[h(t')−h(t)],

where h is binary Shannon entropy in nats. This is not the entropy
of the output report and does not condition on a hidden fitter's
true label. Affinity increase denotes lost diagnostic strength.

## Universal square-root bound, and sharpity in actual positive channels

For every such coarsening

    0≤F(ν)−F(μ)
      ≤ [sqrt(τ)(E X²+E (X')²)/sqrt(pq)] sqrt(ℓ)
      ≤ [2τ^(3/2)/sqrt(pq)] sqrt(ℓ).

The earlier exact curvature comparison gives
ΔF≤sqrt(τ)(E X²+E (X')²) ΔG. The function
sqrt(t(1−t)) is the product of coordinates of
v(t)=(sqrt t,sqrt(1−t)). The product is 1-Lipschitz
between such vectors: its gradient norm is the Euclidean norm of
the position, ≤1 on a segment of the unit disk. Also
|v(t)−v(t')|²≤D(Ber(t)||Ber(t')) by Jensen on the
log and −log z≥1−z for the usual Hellinger overlap.
Cauchy–Schwarz then gives ΔG≤sqrt(ℓ)/sqrt(pq).
The endpoint t'∈{0,1} is harmless because t=t' there almost surely.

The exponent 1/2 is **optimal uniformly**, even if every report
conditional probability is strictly positive. Fix a=1/4.
Assign unconditional mass a/2 each to t=ε and t=3ε, and
mass 1−a to b=(p−2aε)/(1−a), which is interior for small ε.
These are physical row distributions: the t-report has
type-1 mass its unconditional mass times t/p, and type-0 mass
times (1−t)/q. Merge the first two reports to t'=2ε.
Expansion of binary entropy gives

    ℓ = a[(3/2)log 3−2 log 2] ε + O(ε²).

For both children in the merged rare region,
φ((t/p−1)(s/p−1))=sqrt((1+τ)/p) sqrt(t+s)+O(ε^(3/2)).
Before merging, the four rare pair weights are equal;
afterwards all have t+s=4ε. Rare/ordinary combinations
are smooth, and their first-order shifts cancel by the exact
mean. Therefore

    ΔF = a² sqrt((1+τ)/p)
          [2−(sqrt 2+4+sqrt 6)/4] sqrt ε + O(ε^(3/2)),

with strictly positive bracket by strict concavity of square root.
The b/b pair does not change. Allowing t=0 gives the simpler
rare pair (0,ε), ℓ~(a/2)log 2 ε and
ΔF~a²sqrt((1+τ)/p)(2−sqrt 2) sqrt ε/4.
These are exact B3 posterior channel models; neither a fitted
likelihood surrogate nor a stipulated nonphysical report law is
used. A small entropy loss alone cannot certify linear small
factor loss, so a near-critical basin based on it must pay at
least the square-root modulus without extra hypotheses.

## An attainable endpoint condition restores linear safety

For τ<1, put Aτ=(1−τ²)(1+τ³)/2 and
Bτ=(1+τ)²/[6 sqrt(3) p² Aτ^(3/2)]. For x=t/p−1,
y=s/p−1, one has φ(xy)²≥Aτ(t+s). If both x,y are
nonpositive, write u=t/p,v=s/p in [0,1]; 1−xy=u+v−uv
is at least (u+v)/2, and 1+τxy≥1. Otherwise
xy∈[−τ,τ²] and minimize the positive concave quadratic
φ² at those endpoints, then use t+s≤2.

For fixed other-child s>0, compare negative second derivatives
in t with h''(t)=−1/[t(1−t)]. The ratio is at most

    [(1+τ)²/(4p² Aτ^(3/2))] y² t(1−t)/(t+s)^(3/2)
       ≤ Bτ y²/sqrt(s),

using the exact maximum of r/(1+r)^(3/2), attained at r=2.
Thus a one-child Jensen loss at fixed s is at most
Bτ y² ℓ/sqrt(s). Compare also the universal one-child bound
sqrt(τ)y² sqrt(ℓ)/sqrt(pq); both extend to boundary by continuity
where applicable. Sum the two successive child coarsenings,
whose opposing laws are respectively raw and coarsened. If
E[t^−1/2] is finite, then coarsening preserves that moment
bound by conditional Jensen for convex t^−1/2. Consequently

    ΔF ≤ 2 Bτ E[t^−1/2] ℓ.

In particular a fixed positive lower posterior bound for every
report is sufficient, but not necessary. This uses the endpoint
actually singular for p>.5; near t=1 alone no extra condition is
needed. The square-root universal result does not require τ<1.

A more flexible symmetric accounting of the two child passes
gives an intermediate upper if P(t≤u)≤C u^α (uniform C) near
zero. The coarsened law obeys P(t'≤u)≤2P(t≤2u): on each
such bin at least half the mass has t≤2u by Markov. For each
pass integrate min(const·ℓ/sqrt(s), const·sqrt(ℓ)),
split at s=ℓ, and use integration by parts. This yields
O(ℓ^(α+1/2)) for 0<α<1/2, O(ℓ log(1/ℓ)) for α=1/2,
and O(ℓ) for α>1/2, with constants for the stated tail family
and τ. These intermediate upper rates are not claimed sharp.
This result is a local exact quantization safety criterion, not
a claim that stagewise errors do not amplify, that a density
thinning theorem holds, or a license to replace the exact
FIT/REACH/INVARIANT checks in a B3 density proof.

Run python3 check.py for exact intervals (rational radicals and
outward atanh logs) and true conditional-row normalization in
the endpoint counterexample. Controlled mathematical reports only.
