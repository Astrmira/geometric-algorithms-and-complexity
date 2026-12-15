# Sharp radius-count dependence for selecting points

Keep [radius-window](radius-window.md): N labelled points of
diameter ≤D, open 3D ball tests with center diameter ≤A, radii
in S⊂[1,2], all-pairs distance clearance ≥η and strong threshold
N/R, R≥2. Write K for the largest η/D²-separated subset of S of
diameter ≤A. Under (AD)²≤η, taking the supremum over budgets
and palettes with **K≤k**, k≥1 integral, the exact worst order is

    Θ(R log(2+min{k,R})).

The same order holds if |S|≤k is imposed instead. The lower uses
dyadic coordinates and radii with

    O(log R + log²(2+min{k,R}))

bits per number, (AD)²=η, and balls with a common interior
point. Compare [dual-short-grid](dual-short-grid.md) for selecting
balls, where the answer is Θ(R min{k,log(2R)}). This separates
the orders even at K=Θ(log R). The upper here follows directly
from [radius-window (1)](radius-window.md). The new part is
implementing the lower while satisfying the **curvature budget**
(AD)²≤η and keeping few distinct radii. It does not give O(log R)
bits at full logarithmic cost.

## 1. Normalized scores

Use the horizontal shift from [Note 48](../../../notes/48_short_integer_ball_grid.md),
now giving the center of each test an independent vertical
correction. Let d≥1, n=2^d. Read [s]_B as the integer with
the d binary digits of s read in base B. Put

    H=4^d,     B=4096 H²,       x_s=[s]_B/B^d,      y_t=1+[t]_4/H.

Consider any dyadic block with first cell (u,w), side lengths
2^i,2^(d−i), and put

    V=4^(d−i),      b=B^(i−d)/16,
    m=⌊256 H² √(y_w²−V²/(4H²))⌋/(256 H²),
    X=x_u+b m,      Y=b² y_w.

For a cell (s,t) write x=x_s,y=y_t. The score

    F=(x−X)² + b² (y²−2 y y_w)

is negative inside the block and positive outside, with
|F|≥β=B^(−2d)/(4096 H²). Indeed |m²−(y_w²−V²/(4H²))|≤1/(64H²)
since 1≤y_w<4/3. With e=(x−x_u)/b, the score divided by b² is

    (y−y_w)²−V²/(4H²) + [m²−y_w²+V²/(4H²)] + e²−2em.

In the correct horizontal block 0≤e≤16/(B−1)≤1/(128H²), so
the last two terms e²−2em have magnitude ≤3/(128H²).
Vertical membership gives |y−y_w|≤V/(3H); nonmembership gives
|y−y_w|≥2V/(3H). Both signs have gap ≥1/(16H²). Outside the
horizontal block |e|≥16(1−1/(B−1))>15 and the original expression
divided by b² is ≥(e−m)²−y_w²>1. These digit bounds just sum
the base-four or base-B suffix after the first disagreement.
Since b²≥B^(−2d)/256 this proves the claim.

## 2. One prescribed radius for each vertical index

Let M≥1 be a power of two, to allow up to M separate copies. Set

    σ=β/(2^30 M^4),     D=A=16Mσ,      η=(AD)²,      r₀=3/2.

Use point and test coordinates

    p=(σX, σ²Y, Z),      Z=√(r₀²−σ²X²−σ⁴Y²+σ³b²),
    λ=σ/y²,              r_t=r₀(1−λ),
    c=(σλ x, σ/y, z),    z=r₀−√(r_t²−σ²λ²x²−σ²/y²+σ²λ x²).

The point's norm correction is independent of the query. Expansion
gives

    (‖p−c‖²−r_t²)/σ² =
      σ b²−2λ x X−2σ Y/y+λ x²
      + [2z/(r₀+Z)] (X²+σ²Y²−σ b²).

All of x,X,Y,b are in [0,1], and σ/2≤λ≤σ. Rationalization gives
|Z−r₀|≤3σ² and |z−r₀λ|≤3σ². Thus the last term differs from
λX² by ≤16σ². Replacing it by λX² leaves **exactly λF**, since
λy²=σ, λy=σ/y. Therefore absolute power is at least σ³β/4
and at most 8σ³. The sum of radius and distance is ≤4, giving
physical clearance ≥σ³β/16≥2η.

Translate points and centers in successive copies together by
16σ along the first coordinate. Their original first-coordinate
differences are ≤σ in absolute value. Every cross-copy comparison
therefore adds ≥224σ² to squared distance, so these are misses
with clearance ≥2η as well. All centers remain within 1/2 of
zero and the diameters fit (each patch fits within radius 4σ of
its translated pole or origin). Round each coordinate and radius
down to a multiple of η/8. Each pair loses at most
(2√3+1)η/8 of clearance. The diameter and common-interior bounds
still hold. Successive unrounded radii differ by ≥σ/H by the
derivative of r₀(1−σ/y²) and y-spacing ≥1/H. Thus the n rounded
radii still lie in [1,2], span less than A and are separated
by at least η/D²=(16Mσ)². All numbers after rounding take
O(d²+log M) bits; integer square roots after clearing denominators
suffice for the floors. Distinct blocks in a copy have different
traces on the cells, so their points remain distinct.

## 3. Hitting cost for arbitrary k and R

For k=1 take ⌊R⌋ isolated points (jδ,0,0) and paired unit-ball
centers (jδ,0,1−η), 0≤j<⌊R⌋. With M the least power of two
≥R, use δ=1/(8M²), A=D=Mδ, η=(AD)²; then δ²≥4η.

For k≥2 let d be the lesser of ⌊log₂ k⌋ and the unique depth
d₀ with 2^(d₀−1)≤2R/3<2^d₀. Set r=max{2,3·2^d/4}, l=⌊R/r⌋
and M the least power of two ≥l. Then 2≤r≤R, lr≥R/2 and
2^(d−1)≤2r/3<2^d. In each of l translated copies keep the
even-indexed blocks of [Cao–Xiao–Zhao v2, §2](https://arxiv.org/html/2612.15139v2#S2).
The same n≤k radii work in all copies. If each copy has N₀
retained points then each cell containing more than N₀/r of
them is globally heavy since N₀/r≥lN₀/R. By Proposition 2.3
each copy requires at least r log₂(r)/9 hits, and no other
copy can supply them. This proves the order since log r is
comparable to log(2+min{k,R}).

Run `python3 -B primal_cap.py | diff -u PRIMAL-CAP-CHECK.txt -`
for integer checks of all blocks and all signed copy offsets at
small depths before parity filtering.
