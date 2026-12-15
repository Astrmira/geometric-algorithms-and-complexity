# Mean diameter and a shrinking center aperture

The [diameter product theorem](diameter-product.md) also gives a
dimension-three moment theorem that does **not** assume any site
bound. All unit-ball centers have diameter ≤A≤1. Keep physical
clearance η and V_q≤b as in [unit-moments](unit-moments.md). For
each fixed q>0,

    τ ≤ C_q R log(2+(A b)²/η).                                       (1)

In particular a uniform linear bound holds iff A b=O(√η) at zero
for budgets b≤1; otherwise the worst order is Θ(R log R). For
general b replace b by min{1,b} in this criterion and in (1),
with an absolute change of constants.

For A=η^s and b=Kη^p, p>0, s≥0, K>0 fixed, the worst orders are

| first applicable condition | order |
|---|---|
| s≥1 | Θ(1) |
| p+s≥1 | Θ(R^((1−s)/(1−s+pq))) |
| p+s≥1/2 | Θ(R) |
| otherwise | Θ(R log R) |

These hold also with all sites restricted to the unit ball.
For s=0 even **free** sites now obey the bounded-site exponent:
only boundedly many separated clouds can be reached by the queries.

## 1. From mixed cancellation to a logarithmic loss

Take a group of n labels within distance D of an arbitrary point.
Discard sites missed by all tests; the rest lie in a ball of radius
2 around any one center. If no tests remain there is nothing to do.
Write d=min{D,1}. Split into constantly many pieces as in
[diameter-product §1](diameter-product.md), using that the remaining
diameter is ≤4d. On any site-piece and center-piece pair the chart
there gives the comparison

    h + S(v)−1 + b_v · b_w + E(v,w) > z−S(w),    b_v=v/S(v),

with ‖v‖≤4d and ‖w‖≤A, both ≤1/16. The same mixed Taylor argument
gives **‖∂_v E‖ ≤ C d A²**, by integrating once in v and twice
in w. In the b_v coordinates the inverse map b↦b/√(1+‖b‖²)
is 1-Lipschitz. Hence for every w the error is C d A²-Lipschitz
as a function of b_v on the sites.

Set P=2+d² A²/η. Partition b_v into O(P²) boxes of diameter
≤η/(8C d A²), taking one representative per nonempty box.
For each box pair and each test separately replace E by the
affine function of b_v interpolating its two representative values
with least gradient norm (constant for coincident representatives).
The gradient norm is ≤C d A² by Lipschitz continuity. The total
error on the pair is ≤η/4 by comparison with each site's own
representative. Therefore every test restricts on the union to a
three-dimensional affine halfspace in the **same** site coordinates
(b_v,h+S(v)−1).

As in [paired-projections §§1–2](paired-projections.md), the
restricted co-occurrence graph at fixed trace size ≤L on m labels
has O_L(P² m) edges, by summing the 3D bound over box pairs.
The original tests are ball traces (lift to 4D), so the shallow
packing and local repair lemma there gives cost O((n/t) log P)
for every absolute threshold t>0. Sum over the constant number
of pieces, dividing the threshold among site pieces. D=0 takes
one site if the group reaches threshold.

For 0<b<1 use the minimizing center of V_q. Split at radii 2^j b,
j≥0, using threshold shares proportional to 2^(−qj/2).
The j-th fraction is O_q(2^(−qj)), and the logarithm above is
O(log(2+A² b²/η)+j). Summing proves (1). For b≥1 apply the
group result once, and b=0 is immediate. Necessity follows from
the pointwise diameter lower bound at D=min{b,1}, since V_q≤D.
Translate the entire instance if needed. At η bounded away from
zero a constant-site grid on the reachable region suffices.

## 2. The small-cost end

With d as above, put B=A/η. The candidate-subset proof of
[unit-moments §1](unit-moments.md) gives, for r=n/t≥1,

    O(min{1+dB, r log(2+(1+dB)/r)}).

Indeed on each chart use w=A y and divide all heights by dA,
as in [diameter-product §1](diameter-product.md). First and second
derivatives remain bounded; use arbitrary k rather than k=1 in
the mark argument. The constant number of pieces causes only a
constant multiplier by dividing the threshold among site pieces.
Discarding unreachable sites does not increase n.

Taking all reachable sites at once gives O(1+B). Also the shell
calculation of [unit-moments §2](unit-moments.md) with H(D)=DB
and D_*=(R b^q/B)^(1/(1+q)) gives

    τ ≤ C_q [1+min{B, (R (B b)^q)^(1/(1+q))}].

If s≥1 the first term suffices. For s<1 and p+s≥1, split at
η₀=R^(−1/(1−s+pq)), using B for η≥η₀ and the second bound
below it. The two powers match there.

For the lower bound use η=η₀ and the spherical patch packing of
[diameter-product §2](diameter-product.md) at fixed D=1/16.
Translate a pole site to zero so the corresponding center is at
(1−η)e for a unit vector e. Restrict the center budget used in
the packing to A/16; this changes only constants. Every such
query misses the anchor −e/2 with clearance ≥η by the triangle
inequality. Keep ⌊cB⌋ isolated sites and pad to ⌊R⌋ by that
anchor. Then V_q^q≤2c B/R≤K^q η^(pq) for sufficiently small c,
and the sites remain in the unit ball. This proves the claimed
sublinear order for large R. One site gives the constant case.
For p+s<1 the pointwise lower bounds with D=min{b,1} give the
remaining rows. This corollary uses the same mixed expansion and
support inequalities as its two parent notes.
