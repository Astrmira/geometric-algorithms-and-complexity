# A sharp local packing criterion for **arbitrary** prescribed radii

Use [radius-window](radius-window.md), including its physical
clearance η, site diameter D≤1, center diameter A≤1 and arbitrary
nonempty S⊂[1,2]. Put P=DA, h=η/D² and

    K = max cardinality of an h-separated subset of S of diameter ≤A.

**Theorem.** The classification there holds for **every palette**
S=S(η), not just intervals or grids. At each R≥2 take the supremum
over margins and allowed finite instances. Use the first applicable
row, with all conditions at zero:

| condition | worst minimum strong-net size |
|---|---|
| P=O(η) | Θ(1) |
| P²=O(η) and K=O(1) | Θ(R) |
| otherwise | Θ(R log R) |

The uniform linear criterion is also necessary and sufficient if
pointwise diameter D is replaced by the bound V_q≤D on the mean
deviation in [radius-window §5](radius-window.md), for any fixed
q>0. We do not transfer the constant-cost row to that setting.

Here is a finite sufficient condition, independent of the shape of S.
For d≥1, T=8^d, if

    K ≥ 2^(256 T),                                                   (1)

the full depth-d dyadic table of
[Cao–Xiao–Zhao v2 §§2–3](https://arxiv.org/html/2612.15139v2#S2)
can be realized at the given clearance, with only 2^d radii
**from S itself**. The data are distinct, the tests share a common
interior point and have VC dimension two on the data. In particular
choose d by 2^(d−1)≤2R/3<2^d. The public Proposition 2.3 then gives
at least R log₂(R)/9 required hits, even counting only traces of
size strictly greater than N/R. Since d can be fixed before choosing
η, any unbounded K suffices for the full-logarithm order. The rest
of the theorem follows from the upper and lower bounds in
[radius-window §§1–2](radius-window.md); V_q≤diam holds for the
same witnesses.

**Obstacle.** An arbitrary large packing need not have any long
piece that looks like an arithmetic grid, even after rescaling.
We extract radii whose offsets grow by *at least* a fixed factor,
with no upper ratio condition. They may all be above the pivot,
or all below. The transverse site coordinate has a signed quadratic
term which cancels the unwanted curvature in either case. A second,
row-dependent correction to the squared norm separates the vertical
block's starting index from the metric scale of the prescribed radii.
The hard combinatorial table itself is not new.

## 1. Extract a one-sided sequence without regular spacing

Start with a packing as in (1). Bisect its span, keep the half
containing at least half the points (assign ties consistently),
and iterate on the retained span for 256T steps. At step j starting
at 0 let L_j be the length of the current span. Then

    2^(256T−j−1) h ≤ L_j ≤ 2^(−j) A,        0≤j<256T,

by cardinality and bisection. Choose a final survivor r₀.
The discarded endpoint of the original span at step j lies at
distance between L_j/2 and L_j from r₀. Take every fifth step
beginning at 64T through 150T. Successive distances decrease by
a factor ≥16. At least half of these endpoints lie on the same
side of r₀, more than n=2^d. Retain n of them and reverse order.
We have, for a common sign e∈{1,−1},

    r_t = r₀ − e u_t ∈ S,       0≤t<n,
    2^(100 T) h ≤ u₀,       u_(t+1) ≥ 16 u_t,       u_(n−1) ≤ 2^(−64 T) A.

All bounds are on the actual radii. No rounding to a geometric
progression occurs.

## 2. Give each row a separate start gate

The public table has even-indexed dyadic blocks I×J as data rows,
grid cells (s,t) as queries; the hit relation is (s,t)∈I×J.
Use exactly the public (7),(12), writing the row coordinates
as X,Y₀ and the cell parameters as a=A_s,B_t. Put w=min J.
The only facts needed from
[Lemmas 3.1–3.2](https://arxiv.org/html/2612.15139v2#S3) are

    0<X,a<2,    1≤B_t≤2^(3T),    2^(−8T)≤Y₀≤B_w,
    hit             ⇒  |X−a|≤Y₀/(2B_t),
    miss and t≥w    ⇒  |X−a|≥2Y₀/B_t.

The last line uses the table in the proof of Lemma 3.2:
for t≥w the earlier vertical block is impossible, and Y₀/B_t≤1.

Put C=4(max_t B_t)² and define

    W_t=C/B_t² ≥ 4,      Y=Y₀²/C ∈ [2^(−22T−2),1/4],
    λ_t=u_t/[r₀ (W_t+e)],      q_t=W_t λ_t,     κ=−e.

Two identities/estimates drive the construction:

    λ_t=e u_t/r₀+κ q_t,       u_t/3 ≤ q_t ≤ 4u_t/3.

In particular q_(t+1)≥4 q_t. Set g=q_w/2 for this row.
The model score, negative for a hit, is

    F = λ_t (X−a)² + (g−q_t)Y.                                     (2)

* If t<w, then g≥2q_t and the score is ≥q_t Y.
* A hit has g≤q_t/2. As W_t Y=(Y₀/B_t)², the positive term
  is at most q_t Y/4, so F≤−q_t Y/4.
* A miss with t≥w has positive term ≥4q_t Y, so F≥3q_t Y.

Thus |F|≥2^(−24T) u_t uniformly, regardless of the actual ratios
u_(t+1)/u_t. The coefficient g, which may be much larger than q_t
on early misses, must be retained **exactly**, not in an error
estimated after division by u_t.

## 3. The compensated spatial lift

Write σ=2^(−32T) D, m=u_(n−1). For a data row set

    U=κ X²−Y,
    Z=√(r₀²−σ² X²−σ⁴ U²+σ² g Y),
    x=(σX, σ²U, Z).

For a query suppress the subscript t on u,q,λ,r. Use the
prescribed radius r and the center

    c=(σ λ a, −q/2, z),
    z=r₀−√(r²−σ² λ² a²−q²/4+σ² λ a²).

Both square roots are positive. Directly,

    ‖x‖²=r₀²+σ²gY,          ‖c‖²−2r₀ z+r₀²−r²=σ² λ a².

Subtract the true squared radius. Rationalizing r₀−Z gives

    (‖x−c‖²−r²)/σ²
      = gY−2λaX+qU+λa² + [2z/(r₀+Z)] (X²+σ²U²−gY).                (3)

In particular gY on the right has no approximation error.
Since |U|≤5, g≤m, λ≤u, r,r₀∈[1,2], elementary differences of
squares yield

    |Z−r₀| ≤ 6σ²,
    |z−e u| ≤ 10u(σ²+m),           |z|≤2u.

For the second bound use r₀−r=e u and denominator at least r
after rationalization. Thus |2z/(r₀+Z)−e u/r₀|≤40u(σ²+m).
Replacing the last term of (3) by (e u/r₀)X² incurs total
error ≤512u(σ²+m), less than 2^(−24T−1)u. This estimate uses
g≤m, **not** g=O(u). The resulting expression is exactly (2)
because the signed quadratic part of qU combines with e u/r₀
to give λ. These formulas also cover e=−1, when the raw
horizontal quadratic coefficient has the wrong sign.

All sites lie within 4σ of (0,0,r₀); all centers lie within
4m of zero, so the diameters fit and every query contains zero
strictly. The sum of radius and distance is ≤6. From (2)–(3)
the physical clearance is therefore at least

    σ² 2^(−24T−1) u₀/6 ≥ 2^(−100T) D² u₀ ≥ η.

This proves the finite sufficient condition and the theorem.
The price in (1) is not proposed as sharp. No logarithmic-bit
C2 witness is implied: the selected palette, Y and σ can be
extremely finely spaced or small.

Run `python3 -B arbitrary_radii.py | diff -u ARBITRARY-RADII-CHECK.txt -`
here. The checks take actual interval bounds on both radicals,
including for the adverse orientation and supergeometric gaps.
They exercise the lift on smaller parameters than (1) requires;
the bisection and asymptotic bounds are proved above.
