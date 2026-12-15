# Using all the radii up to the center-diameter boundary

Let n=2^d, d≥1. Use [primal-chords](primal-chords.md) and
h=η/D². Suppose the n distinct supplied radii in [1,2] have
span L<A and minimum gap Δ. Set

    δ=Δ/(2L),   ξ=δ/32,   μ=ξ²/(4n),   B=4096/μ,   θ_* = B^(−d)/16.

**Theorem.** The same full prefix-times-interval table can use every
one of the supplied radii, once per vertical index, if

    min{L,A−L} / h ≥ 2^28 θ_*^(−6) μ^(−3).                            (1)

Thus if Δ≥L/n^C, it suffices that log₂(min{L,A−L}/h)≥C' d².
There is no fixed-factor slack required between L and A. In the
full table any two different cells have incomparable query traces
(use singleton rows). So by the triangle inequality any such
realization needs **A−L≥2η**, just from the smallest and largest
radii. The result is not an optimal quantitative clearance bound.

This strengthens the all-n example in the linked note, not the
general arbitrary-packing bound. The same restriction of rows gives
the same strong-net lower by
[Cao–Xiao–Zhao v2 §2](https://arxiv.org/html/2612.15139v2#S2).

## A narrow transverse direction

Let P=max r_t+L≤3. This is a reference coordinate, not a radius.
Order u_t=P−r_t increasingly. Then L≤u_t≤2L and
u_t/u_(t+1)≤1−δ. Build the concave curve of
[primal-chords §1](primal-chords.md) using simply

    λ_t=u_t/[P(1+W_t)],      z_t=1/λ_t.

Indeed z(u,W)=P(1+W)/u is increasing in W and its successive
ratio at fixed W is ≤1−δ. Thus the same backward recursion
W_(n−1)=4, W_t−W_(t+1)=(1−z_(t+1)/z_t)/n works with 4≤W_t≤5.
In particular L/18≤λ_t≤1/5. For a vertical interval use its
chord or singleton slope g and intercept c there. As proved
in that note,

    0<g≤1/(5n),   3≤c≤5,     c+g z_t−W_t ≤ 0 inside, ≥2μ outside.

Set

    k=min{1,(A−L)/L},    ρ²=k θ_*² μ/1024,    σ²=D² ρ² θ_*² μ/1024.

For a cell (s,t), let a be the horizontal base-B fraction and
abbreviate u,λ,W,r at index t. Use the center

    C=(σ λ a, −ρ W λ/2, Z),
    Z=P−√(r²−ρ² W² λ²/4 + σ² λ(1−λ)a²).

The root is real since Wλ≤1. Rationalizing gives

    |Z−u| ≤ ρ²(25λ/4+1) λ ≤ 3ρ² λ ≤ 2ρ² L.

The transverse coordinates have norm ≤2ρL by λ≤2L/5.
Thus squared center diameter is at most

    L² [(1+4ρ²)²+16ρ²] ≤ L²(1+40ρ²) ≤ A².

Any one center lies inside all balls: in fact the last inequality
is strict and A≤1. It is important here to charge the transverse
motion **quadratically**, not linearly.

## Reciprocal scaling in the point patch

For a horizontal prefix of length j starting at index v use

    θ=B^(−j)/16,   Y=θ²,   G=Y g,   m=√(c+g−μ),   X=a_v+θ m,
    T=X²−G+σ² H(T),     H(T)=(T+Y)²/ρ²+T²/(4P²),
    x=(σX, −σ²(T+Y)/ρ, P−σ²T/(2P)).

On [−1,1], H and |H'| are at most 5/ρ² and X≤1/2. Thus the
fixed-point equation is a contraction into this interval. Points
lie within 3σ of (0,0,P), and their diameter fits.

As ‖x‖²=P²+σ²G and ‖C‖²−2PZ+P²−r²=σ²λa², putting y=(a−a_v)/θ
gives exactly

    (‖x−C‖²−r²)/(σ²λY)
     = c+g z_t−W−μ + [(m−y)²−m²] + σ² H(T)/Y + (Z−u)T/(P λY).

In this identity u/P=(1+W)λ and the terms involving ρ in the
cross product cancel. The last two errors total at most
(5σ²/ρ²+3ρ²)/θ_*² ≤ μ/128. Within the prefix,
|y|≤μ/255 and m<√6 make the square-difference error ≤μ/32.
Outside it, |y|>15 gives a positive gap above one directly.
Thus signs have normalized gap ≥μ/2. Distance plus radius is ≤6
by the pole distances and the center bounds. Physical clearance
is therefore at least

    σ² θ_*² L μ /216 ≥ D² min{L,A−L} θ_*^6 μ³ /2^28,

as claimed. Run
`python3 -B primal_slack.py | diff -u PRIMAL-SLACK-CHECK.txt -`
for integer distance checks, including A−L=2^(−256).
