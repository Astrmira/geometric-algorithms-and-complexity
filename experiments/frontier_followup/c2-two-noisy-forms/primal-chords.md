# A mixed-scale primal criterion: use all n radii, also across huge jumps

Use [primal-gates](primal-gates.md), with n=2^d, d≥1 and
h=η/D². The same table of **all** horizontal binary prefixes
times arbitrary vertical intervals can use exactly the n supplied
radii

    r_t = R₀ − e u_t ∈ S,   R₀∈[1,2],   e∈{1,−1},   0≤t<n,

under the following conditions. For 0<δ≤1 assume

    0 < u_0 < … < u_(n−1) ≤ A/128,      u_t / u_(t+1) ≤ 1−δ.

Set ξ=δ/32, μ=ξ²/(4n), B=4096/μ, θ_* = B^(−d)/16.
It suffices that

    u_0 / h ≥ 2^16 θ_*^(−4) μ^(−3).                                 (1)

In particular for δ≥n^(−C) the cost relative to the **smallest**
offset is 2^O_C(d²); there is no upper ratio condition. This
works for an entire list with polynomial relative gaps as well
as for one alternating arbitrarily tight polynomial clusters and
supergeometric jumps. The constant-ratio result in the linked
note has better explicit constants for sparse lists.

For example, let n supplied radii of span L≤A/256 have minimum
gap ≥L/n^C and L/h≥2^(C' d²), for sufficiently large C' depending
only on C. Take the pivot L beyond one end, staying in [1,2],
so L≤u_t≤2L and δ=1/(2n^C) works. Thus **n values alone suffice**
without the candidate pool and synchronized subprofile of
[radius-packing](radius-packing.md) when the clearance permits.
The earlier packing theorem starts with a different hypothesis
and remains useful to find a sublist. Neither this result nor
the example settles poly(n) packing for arbitrary S at fixed h.

The strong-net consequence is exactly as in
[primal-gates](primal-gates.md): restrict to the even-indexed
complementary blocks and apply
[Cao–Xiao–Zhao v2, Proposition 2.3](https://arxiv.org/html/2612.15139v2#S2).
The new step is a concave polygonal curve built **after** the
nonlinear radius-to-slope conversion. Its chord implements both
vertical endpoints at once, even when the locations of the gaps
are completely irregular.

## 1. Coupled slopes

Use the center equation (2) of [primal-gates](primal-gates.md)
with the new B and σ=D θ_* μ/16. As there, a=a_s is the base-B
fraction of the horizontal bits. For fixed orientation e write
λ(u,W,a) for the solution in [u/16,u], 4≤W≤5, and put
z(u,W)=1/λ(u,W,0). These definitions are for the actual radii,
not a first-order expansion.

Two elementary estimates will be used. On 0≤λ≤u the derivative
of the left side of the center equation with respect to λ has
sign −e and magnitude between 4R₀² and 14R₀² by the same bounds
as in that proof. For a=0 the derivative with respect to W is

    −2e R₀² (1−(1+eW)λ) λ + W λ²/2,

also of sign −e at the root. Thus z increases with W, and at
fixed W, λ(u,W,0) has derivative in u at least 2/(14R₀²)≥1/32
on the admissible interval of u. Consequently

    z(u_(t+1),W)/z(u_t,W) ≤ 1−ξ.                                    (2)

Indeed λ increases by at least (u_(t+1)−u_t)/32 while the larger
value is at most u_(t+1). Also, writing λ for the actual solution
at a, the change from the a=0 solution is ≤σ²λ by the mean
value theorem (the extra term is σ²a² λ(λ−1)). Hence

    |1/λ − z(u,W)| ≤ σ² z(u,W).                                     (3)

Set W_(n−1)=4. Working backwards choose W_t∈[W_(t+1),W_(t+1)+1/n]
so that, with z_t=z(u_t,W_t),

    W_t−W_(t+1) = (1−z_(t+1)/z_t)/n.

At the lower endpoint the left side is smaller, by (2); at the
upper endpoint it is larger. Continuity suffices. Every W_t is
in [4,5], and z_(t+1)≤(1−ξ)z_t by (2) and monotonicity in W.
The slope from vertex (z_t,W_t) to the next is **exactly**

    β_t=1/(n z_t).

Use the same definition also for the final β. These slopes
increase as t increases (i.e. moving left), giving a concave
graph, with β_(t−1)≤(1−ξ)β_t.

## 2. Reading an interval by a chord

For J=[w,l] with w<l use the chord W=g z+c through its endpoints;
for a singleton take g=(1−ξ/2)β_w and c=W_w−g z_w.
In either case 0<g≤β_l, 3≤c≤5, and

    c+g z_t−W_t ≤ 0             for t in J,
    c+g z_t−W_t ≥ 2μ            for t outside J.

The first assertion about signs is concavity. On the left index
boundary, when present, g−β_(w−1)≥ξ β_w/2 and
z_(w−1)−z_w≥ξ z_w. On the right index boundary
β_l−g≥ξ β_l/2 and z_l−z_(l+1)≥ξ z_l. Here a nonsingleton
chord has β_w≤g≤β_(l−1). These inequalities give the second
assertion at both neighbors, and the gap only grows farther out.

Use the point construction of [primal-gates §3](primal-gates.md)
with θ=B^(−j)/16, Y=θ², and the following replacements:

    m = √(c+g−μ),      X=a_v+θm,     G=Y g.

Since g≤u_l/n≤1/128 and m<√6, all bounds on T, X, G and both
diameters there still hold. In its normalized power formula (4)
the norm term now reads (1−λ)g/λ = g/λ−g. This explains the
**+g** under the radical. The whole expression is

    c + g/λ − W_t − μ + [(m−y)²−m²] + σ² H(T)/Y.                     (4)

For a wrong horizontal prefix |y|>15 gives a positive gap above
one, directly from the original squared term and (1−λ)g/λ≥0.
For a correct prefix |y|≤16/(B−1)≤μ/255, so the last two errors
in (4) total ≤μ/16 in magnitude. If g z_t≤8, replacing g/λ
by g z_t costs at most 8σ²≤μ/16 by (3). Otherwise we necessarily
have a miss by the chord test, and g/λ≥8(1−σ²) gives a positive
gap above one directly. Thus in all cases the sign is correct
and the absolute normalized gap ≥μ/2. Dividing by distance plus
radius (≤6), physical clearance is at least

    σ² θ_*² u_0 μ /192 ≥ D² θ_*^4 u_0 μ³ /2^16 ≥ η.

The signs and inequalities concern the exact real solutions.
For finite integer checks on rounded coordinates with both signs,
including a mixed-scale palette, run
`python3 -B primal_chords.py | diff -u PRIMAL-CHORDS-CHECK.txt -`.
The script imports the arithmetic helpers from `primal_gates.py`.
