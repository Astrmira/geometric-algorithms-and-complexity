# Dual 3D balls: a logarithmic-bit construction with one radius per level

In the **dual** problem the selectable labels are open balls; a
query point asks for the labels containing it. This direction is
essential. The following is not a logarithmic-bit solution to the
primal problem [Note 48](../../../notes/48_short_integer_ball_grid.md),
where the selectable objects are points indexed by blocks.

For each d≥1, n=2^d, realize **all** (d+1)n dyadic blocks I×J
of side lengths 2^i and 2^(d−i), 0≤i≤d, as open balls in 3D.
There is a query point for each of the n² grid cells and membership
means exactly that the cell lies in the block. The properties are:

* The radii in [1,2] use **exactly d+1 values**, one per level.
* Radii, centers and query coordinates are dyadic with **O(d) bits**
  per number, directly computable in poly(d) bit operations.
* Center diameter ≤A, query diameter ≤D, distance clearance ≥η on
  every pair, with **η=(AD)²**. All balls contain zero strictly.
* With h=η/D² the radii are h-separated and span at most A, so
  the local packing K of [radius-window](radius-window.md) is d+1.

For R≥2 choose d by 2^(d−1)≤2R/3<2^d and keep the even-indexed
blocks of [Cao–Xiao–Zhao v2, §2](https://arxiv.org/html/2612.15139v2#S2).
Proposition 2.3 gives the same lower bound R log₂(R)/9 here: every
selection of fewer balls misses some query covered by strictly more
than N/R of the N retained balls. The finite query system on these
labels has VC dimension two. Thus in the regime (AD)²≤η the
O(KR) part of the [dual upper bound](dual-palette.md) can be sharp
even for growing K. In particular allowing only o(log R) radii
there cannot give full logarithmic cost. This is an existence
result for a designed palette, not a claim about every palette
of size d+1.

## 1. Two planar coordinates and complementary gaps

Read the d binary digits of s,t as base-eight fractions a,b
respectively. For a level i block let j=d−i and X,Y be the
fractions for its lower-left cell (suffixes of lengths i,j
are zero). Let L=8^(−d) and put

    σ=L^8 / 2^16,   A=D=8σ,      η=(8σ)^4,
    λ=σ 8^(−4i),    μ=σ+λ,       α=σ L² 8^(−2i) = λ 8^(−2j).

If s is in the horizontal block, |a−X|≤8^(−j)/7. Otherwise
|a−X|≥6·8^(−j)/7 by the first differing digit and the geometric
tail. The same holds for |b−Y| with i replacing j. Hence

    F = λ(a−X)² + L² μ(b−Y)² − α/4

is at most (3/49−1/4)α on hits, and at least (36/49−1/4)α
on misses. In particular |F|≥α/6≥σ L^4/6.

## 2. Assigning curvature to the height of a query

Let r₀=3/2. Put

    Z = √(r₀² − σ²(a²+L² b²) + σ³ L² b²),
    x = (σa, σ L b, Z).

The last term in Z² is the extra vertical curvature. For every
block use exactly r=r₀(1−λ), independent of its location, and put

    H = λX² + L² μ Y² − α/4,
    u=σ λ X,    v=σ L μ Y,
    z=r₀−√(r²−u²−v²+σ² H),        c=(u,v,z).

The normalized true power is

    (‖x−c‖²−r²)/σ²
      = σ L² b² − 2λXa − 2L² μYb + H
        + [2z/(r₀+Z)] (a²+L² b²−σ L² b²).

All fractions a,b,X,Y are in [0,1/7]. Thus |H|≤σ, u²+v²≤σ⁴,
|Z−r₀|≤σ² and |z−r₀λ|≤2σ³ by rationalizing the two roots.
The last displayed term differs from λ(a²+L² b²) by at most
8σ². Consequently the normalized power differs from F by at most
8σ²≤σ L^4/24. Its absolute value is ≥σ L^4/8. The sum of radius
and distance is ≤4, so physical clearance is ≥σ³ L^4/32≥2η.

Round each square root down to a multiple of η/8. This moves
each point and center by at most η/8, preserving all required
clearances. Points stay within 2σ of (0,0,r₀) and centers within
3σ of zero, so the diameter and common-interior claims hold.
The radius span is below 2σ and successive gaps are at least
σ L^4>h=64σ². All scales have O(d) bits and the rounded roots
require only integer square roots after dyadic scaling. Distinct
blocks have different traces on all cells, so the balls are
distinct; the first two coordinates already distinguish cells.

This construction uses the **query** height to set a common
vertical coefficient and each **ball** radius to vary the horizontal
coefficient. Swapping points and centers would put the radius on
the wrong side. For irregular prescribed palettes see
[dual-palette](dual-palette.md), which does not give short bits.

## 3. Sharp order for every finite palette-size cap

Let k≥1 be an integer, possibly depending on R. Over all budgets
and palettes satisfying (DA)²≤η and **local packing K≤k**, the
worst dual cost at each R is

    Θ(R min{k, log(2R)}).

The same holds if the constraint on K is replaced by **at most k
distinct radii**. In both cases one can use O(log R)-bit data,
(DA)²=η and a common interior point. The upper follows at once
from [dual-palette (1)](dual-palette.md). For k=1 take ⌊R⌋
singleton labels with centers at (jδ,0,0) and queries at
(jδ,0,1−η), 0≤j<⌊R⌋, using radius one. Let M be the next power
of two ≥R, δ=1/(8M²), A=D=Mδ and η=(AD)². For distinct indices
the squared distance increases by at least δ²≥4η, as required.

For k≥2 let d be the lesser of k−1 and the depth chosen for R in
the introduction. Put r=max{2,3·2^d/4}, m=⌊R/r⌋. Then r≤R,
mr≥R/2 and 2^(d−1)≤2r/3<2^d. Make m copies of the above grid,
keeping the even-indexed blocks on each. If they do not interfere,
the N₀ labels in each copy still require at least r log₂(r)/9
local choices: a query covered more than N₀/r times locally is
covered more than mN₀/R times globally. Summing proves the lower
since log r is comparable to min{k,log(2R)}.

To keep the budgets, let M be the smallest power of two ≥m,
use σ=L^8/(2^16 M^4) throughout §§1–2, take A=D=16Mσ and
η=(AD)². Translate the copies along the first coordinate by
16jσ, 0≤j<m. The radii are identical across copies. The
unrounded margin estimate σ³L^4/32≥2η still holds, since
L^4≤2^(−12). The estimates in §2 also give unrounded
|‖x−c‖²−r²|≤4σ³ for every within-copy pair, since |F|≤3σ.
A change to a different copy adds at least 224σ² to squared
distance: the original first-coordinate difference has magnitude
≤σ. Hence these cross pairs are all misses with clearance ≥2η
even before rounding, using that distance plus radius is ≤4.
Rounding as before preserves the clearance. The translations
and patch radii fit the new diameter bounds, h=(16Mσ)²<σ L^4,
and the centers are still within distance 1/2 of zero. All
parameters, including the translations and rounding precision,
cost O(d+log M)=O(log R) bits. No data-dependent perturbation or
random choice of a palette is needed.

Run `python3 -B dual_palette.py | diff -u DUAL-PALETTE-CHECK.txt -`
here; the short-grid checks use the actual rounded coordinates and
integer distance comparisons on all blocks, before parity filtering.
