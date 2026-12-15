# How much radius variation destroys the linear strong-net regime?

Let N labelled sites in Euclidean 3-space have diameter ≤D, and
the centers of the allowed open balls have diameter ≤A. Assume
0<D,A≤1, 0<η≤1/64. On *every* site and test require clearance

    | ‖x−c‖ − r | ≥ η.

Radii belong to a prescribed nonempty palette S⊂[1,2]. Write τ for
the minimum number of original labels hitting every trace of size
≥N/R, R≥2. D,A,S can all vary with η. Write

    P = DA,        h = η/D²,
    K = max cardinality of an h-separated subset of S of diameter ≤A.

Here separation is additive, not multiplicative. At fixed parameters
the worst τ satisfies

    c (1+min{R,P/η}) ≤ sup τ
      ≤ C min{1+P/η, R log(2R), R log(2+P²/η+K)}.                   (1)

These bounds agree through linear cost, not at every superlinear
ratio. The first upper bound hits even all **nonempty** traces.
The last charges local palette packing at resolution **η/D²**,
which can be much coarser than η.

## Sharp consequences

Take the supremum over clearances and inputs at each R. For either
a whole interval of width L in [1,2] or a finite arithmetic progression
of m≥1 radii of spacing Δ>0 in [1,2], the first applicable row gives
the exact order. Big-O conditions are at zero.

| condition | worst τ |
|---|---|
| P=O(η) | Θ(1) |
| P²=O(η) and K=O(1) | Θ(R) |
| otherwise | Θ(R log R) |

* **Intervals:** the linear guarantee is precisely

      D² [A² + min{A,L}] = O(η).                                    (2)

  For D=η^p, A=η^s, L=η^u with nonnegative exponents, the two
  conditions are p+s≥1 for constant cost, and
  2p+min{2s,max{s,u}}≥1 for at most linear cost. In particular
  at D=1, A=√η, a single radius gives linear cost; width √η gives
  full logarithmic cost. The width threshold here is η.

* **Arithmetic palettes:** K is comparable to

      1 + min{m−1, A/Δ, A/h, (m−1)Δ/h}.                             (3)

  Thus a fixed number of separated radii need not behave like
  their convex hull. Nor do many radii help if too far apart to
  fit in one center window. The same order classification applies
  to finite sorted palettes with adjacent gaps between Δ and C₀Δ
  for a fixed C₀, with constants allowed to depend on C₀.

No necessity of K=O(1) for *arbitrary* palettes is claimed here.
Section 4 gives a sufficient failure condition for those palettes.
The [unit-radius result](diameter-product.md) is L=0. The [public
lower construction](https://arxiv.org/html/2612.15139v2#S5) already
has nearly equal radii; that qualitative fact alone does not imply
(2) at a prescribed clearance. Coordinate bit length is unrestricted.

## 1. Eliminate radius spread above A

Keep a witness ball for each inclusion-minimal heavy trace. Finite
labels suffice, even if the family is infinite. Their radii lie in
a common interval of length A: otherwise the larger ball contains
the smaller, contradicting incomparability. Thus a maximal
h-separated selection among these radii has size ≤K, and each
radius r can be assigned to a representative r₀ with |r−r₀|≤h.
We do **not** replace r by r₀ in the membership tests.

Partition the sites and centers into a bounded number of pieces
of diameter ≤1/16. On a given pair ignore empty traces and deal
with all-hit traces by one label. Translate a site in the piece to
zero and rotate a center of a nontrivial trace to the positive last
axis. Write x=(v,t), c=(w,z). Then ‖v‖≤D, ‖w‖≤A, both ≤1/16,
and z>1/2, since the reference center is within 1/16 of its radius
in distance to zero. In these coordinates put S_r(v)=√(r²−‖v‖²).
The true test is

    t+S_r(w−v)−S_r(w) > z−S_r(w),

with absolute gap ≥η (a vertical move to equality reaches a boundary
point). Define a common site chart for the radius group by

    B(v)=r₀ v/S_{r₀}(v),       U=t+S_{r₀}(v)−r₀.

For each test write the left side as U+B(v)·w/S_r(w)+E(v,w,r).
Uniformly in the patch,

    ‖∂_v E‖ ≤ C D (A²+|r−r₀|).                                     (4)

Indeed at r=r₀ the error and its first w-derivatives vanish at
w=0, and the error and its first v-derivatives vanish at v=0.
Integrate bounded derivatives once in v and twice in w for (4).
For general r the first v-derivatives still vanish at v=0 because
the *true* w/S_r(w) was used. Integrating ∂_r∂²_v E first in r
then in v gives the extra term. All needed derivatives are bounded
on the indicated domains. The inverse map B↦B/√(1+‖B‖²/r₀²) is
1-Lipschitz.

Partition B(v) into O((2+P²/η)²) boxes of diameter
≤η/[8 C D (A²+h)]. This count uses D²h=η. On each pair of boxes,
for each test interpolate E by a single affine function of B
using one site representative from each box. Take minimum gradient
norm, or a constant when representatives coincide. The gradient
norm is ≤C D (A²+h), and comparison with each site's own
representative bounds the error by η/4. All decisions survive.
Thus the restricted tests on this pair are ordinary affine
halfspaces in the three common coordinates (B,U).

For clarity, on any restriction to n labels in the site piece
the graph joining pairs appearing together in traces of restricted
size ≤ℓ has O_ℓ(K (2+P²/η)² n) edges. Indeed for one radius group
and box pair the [3D halfspace count](paired-projections.md#1-from-sparse-pair-graphs-to-a-logarithmic-surcharge)
is linear in their combined occupancy. Sum over all box pairs
and all groups. The shallow-packing and repair argument in that
same section applies because the true traces lift to 4D halfspaces.
It gives the last term of (1), dividing the absolute threshold
among the bounded number of site pieces and taking a union over
center pieces. Pair counts, not the costs of separate nets, were
summed over radius groups. The ordinary VC bound gives the middle
term of (1).

## 2. Pulling centers to a plane

Here the radii need not be binned. Stay in one chart of §1, and
let z₀ be the smallest last coordinate of a relevant center.
For a test with a hit x=(v,t), set

    λ = (z₀−t)/(z−t),          c' = λ c + (1−λ)x = (w',z₀).

Then λ is bounded below by an absolute positive constant, λ≤1,
1−λ=O(A), and ‖w'‖=O(A). For any miss y of the original test,

    ‖y−c'‖²−‖x−c'‖²
       = λ(‖y−c‖²−‖x−c‖²) + (1−λ)‖y−x‖² ≥ 4λη.                     (5)

The center was pulled along the segment **towards this hit**,
not just projected orthogonally to the plane.

Choose an inclusion-minimal subset hitting all nonempty traces
in this chart. Each chosen x has a test missing every other
chosen site, by minimality. Apply (5) to its test and mark

    w'_x/A + v_x/D        in a bounded two-dimensional disk.

For chosen x≠y the sum of the two gaps in (5) is
2(w'_x−w'_y)·(v_x−v_y), since the pulled centers have equal last
coordinate. Thus the squared mark distance is ≥c η/(AD), by
expansion. Packing gives O(1+P/η) chosen labels. The argument
uses only the private tests within the selected subset; it
does not assert preservation of an entire top-k order after
pulling. The same proof in fixed dimension d gives
O_d(1+(P/η)^((d−1)/2)) labels.

The lower in (1) uses any one r₀∈S. In the patch construction
of [diameter product §2](diameter-product.md) replace 1−η by
r₀−η. Its identity becomes
‖x_i−c_j‖²=(r₀−η)²+(A/D)‖x_i−x_j‖². Planar tangent spacing
2√(r₀η D/A) suffices and changes constants only. Up to ⌊R⌋
singletons can thus be made heavy. In particular P/η unbounded
near zero gives a linear lower. If P²/η is unbounded, take any
one r₀∈S and use the [fixed-radius hard table](diameter-product.md#3-losing-the-square-root-bound)
at budgets D/r₀,A/r₀ and clearance η/r₀, dilating back by r₀.
The squared ratio only changes by a factor ≤2. This proves the
full-log lower in this case.
## 3. New hard lift: move the radius together with the center

Fix R and a strict finite common-tangent hard table from
[Cao–Xiao–Zhao v2, (15) and Proposition 4.1](https://arxiv.org/html/2612.15139v2#S4).
After multiplying by s² for s=1/v>0, a query (a,s) accepts (X,Y)
exactly for

    F = s²(X−a)² + Y² − 2sY < 0.

Constants below may depend on the finite table. Suppose a
window [r*−B,r*]⊂[1,2], 0<B≤A, has palette mesh o(B), meaning
that every point of it is within o(B) of an allowed radius.
Take

    σ=c₁ D,             b=c₂ B,
    x=(σX, σ²Y, Z),
    Z=−r*+√((r*)²−σ²X²−σ⁴Y²+2σ²bY²),
    C=(2σb a s², 2b s, −r*+2r* b s²),
    r_id²=‖C‖²−2σ² b a² s².

Here c₁,c₂ are sufficiently small positive constants, fixed for
this table. Then ‖x‖²+2r*Z=2σ²bY² exactly, Z=O(σ²), and

    (‖x−C‖²−r_id²)/(2σ² b)
        = Y²−2a s² X−2sY + a²s² − 2r* s² Z/σ²
        = F + O(σ²+b).                                               (6)

In particular no requirement σ²=O(b) is needed. Moreover

    r_id² = (r*)² − 4(r*)² b s² + O(b²+σ² b),

so each ideal radius lies in the window, taking c₁,c₂ small and
using s>0 on the finite table. The site diameter is ≤D and the
ideal center diameter ≤A/2, also by shrinking these constants.

Choose r∈S within o(B) of r_id. Replace just C₃ by

    C'₃ = −√(C₃²+r²−r_id²).

This changes C₃ by o(B)=o(b) and preserves ‖C‖²−r_id² as
‖C'‖²−r². The normalized power changes only by

    −Z (C'₃−C₃)/(σ² b) = o(1).

All allowed radii are used exactly, and center diameter stays
≤A for sufficiently small mesh ratio. Merely rounding the radius
with the center fixed could instead cost o(B)/(σ² b), which need
not tend to zero. Since all signs in the finite hard table are
strict, (6) and the correction give the same signs and physical
clearance ≥c_table D² B: divide the absolute power by the bounded
sum of radius and distance. The centers are all near a common
point internal to the balls.

## 4. Which palettes give a logarithmic lower?

For arbitrary palettes the following suffices along some sequence
η→0: windows of length 0<B≤A as in §3 with mesh o(B) and
B/h→∞. Indeed, for each R use a sufficiently late window in this
sequence; §3 gives the required clearance. This proves the full
logarithmic lower for that budget. No uniform relation between
R and the required η is asserted.

For intervals take B=min{A,L}. For finite palettes with gaps
between Δ and C₀Δ the packing formula (3) follows by counting
points in a length-A interval, then taking every ⌈h/Δ⌉-th
point among the first min{m,1+⌊A/(C₀Δ)⌋} points. More explicitly,
the lower count is ≥1 and at least the number of points in
this initial segment divided by ⌈h/Δ⌉. If K→∞ choose a
maximizing h-packing and let B be the span between its endpoints.
Then B≥(K−1)max{h,Δ}, B≤A, and the mesh is ≤C₀Δ=o(B).
This proves the asserted orders for both types of palettes.
An interval need not be closed, since the argument only needs
arbitrarily accurate choices or a subwindow of half the length.

## 5. A mean-budget consequence independent of the small-cost end

Suppose S is an interval of width L or a palette with bounded
gap ratio as above. Replace pointwise diameter D by
V_q=inf_y (Σ_i ‖x_i−y‖^q/N)^(1/q) ≤ D, for any fixed q>0,
without any site bound. Then **the criterion for a uniform
linear upper is unchanged**. Failure still gives full logarithmic
order. Indeed the lower constructions have V_q≤diam(sites).
For the upper, discard sites unreachable by any query; reachable
ones have diameter ≤5. On any group of diameter ≤d use the
logarithmic upper in (1) with D replaced by min{d,1}, up to an
absolute change of constants. When d>1 this follows by a bounded
partition into unit patches. When d=0 a single label suffices
if threshold is reached.

In shells at radii 2^j D, j≥0, centered at a minimizer, the
j-th diameter is ≤2^(j+1)D, so P²/η grows by at most 4^(j+1)
and K by O(4^(j+1)): in each length-A window a maximal
h-packing covers the palette there by K intervals of length 2h.
Give the shells threshold shares proportional to 2^(−qj/2);
their fractional populations are O_q(2^(−qj)). The resulting
series is bounded by

    C_q R Σ_{j≥0} 2^(−qj/2) [log(2+P²/η+K)+j]
      ≤ C'_q R log(2+P²/η+K).

This upper works for arbitrary palettes. We do not infer a sharp
sublinear moment exponent from the private-witness argument of §2.

Run `python3 -B radius_window.py | diff -u RADIUS-WINDOW-CHECK.txt -`
for exact checks, including cases where uncompensated rounding
reverses signs and the two scale orders differ by many powers of two.
