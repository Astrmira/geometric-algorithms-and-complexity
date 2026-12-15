# The square-log radius budget also covers irregular polynomial spread

Keep [the radius grid model](radius-grid.md), in particular
h=η/D². Suppose S contains m≥2 radii, mutually separated by ≥h,
of span

    W ≤ min{A, h m^C},         C≥1 fixed.

There is a constant c_C such that **log₂ m ≥ c_C d²** suffices
for the entire depth-d incidence table at the given clearance.
One can use 2^d of the specified radii exactly. They need not
approximate any prescribed grid. Thus the full logarithmic lower
order at R follows for log₂ m ≥ C'₍C₎ (log₂ R)². One may apply
the result to any subpalette, ignoring outliers. The span condition
is on actual radii, not their logarithms; it does not follow for
all palettes from a large packing alone.

## 1. Find a rich window away from both resolution limits

Encode each selected radius r by floor((r−r_min)/h) as a binary
word of common length H=bit length of floor(W/h). The words are
distinct. Write x=log₂ m; H≤Cx+1 and h 2^H≤2A.

Use the synchronized profile and buffered extraction of
[C4 §1](../c4-prescribed-binary-profiles/README.md). To recall,
a profile selects decreasing bit positions. At each selected bit
all descendants of a current node agree above this bit, and both
children realize the remaining same split positions. Such a profile
of length b=Ω_C(x) exists: the families of suffix profiles in
the two root branches contribute their union when skipping the
bit and their intersection when using it. Thus the number of
profiles is m by induction, so m≤Σ_{j≤b} binom(H,j)≤(eH/b)^b.

Discard the first and last ⌊b/4⌋ splits, fixing any one branch
at the beginning. Among the remaining positions find 5d consecutive
splits **in profile order** lying in a bit span O_C(d). Indeed
group them into disjoint chunks of 5d and ignore a remainder;
there are Ω_C(x/d) chunks sharing total bit length ≤H. Here and
below choose c_C sufficiently large. Fix earlier choices. If p
is the highest of the chosen positions, all selected descendants
belong to a common interval of length L=h 2^(p+1), and

    L/h ≥ 2^(Ω_C(x)),       L/A ≤ 2^(−Ω_C(x)).                       (1)

These follow from the lower and upper discarded bit counts,
respectively. A polynomial ratio between W/h and m is used to
get both a long profile and a **short local bit span**.

In each group of five splits retain 00 or 11 at its first two
positions and fix the next three choices to 000. Choose one
radius per surviving leaf and list them increasingly as r_t.
For each aligned block of 2^j consecutive leaves, j<d, there
is a length G_j≥2^(−O_C(d)) L such that the block has span ≤G_j/6
and each neighboring outside leaf is at least G_j away. Indeed
if q is the second split in group d−j (numbering from one),
take G_j=h 2^(q+1). The 00 and 11 choices lie on opposite sides
of the first split's midpoint at distance ≥h 2^q each, including
the fractional remainder lost in taking floors. Subsequent
branching is at least four bits lower. For a singleton there
is no internal span. These are exactly the buffered gaps of
the C4 argument applied to *unlogged* radius offsets.

## 2. A reciprocal-square readout of the true radii

Set r₀* = max_t r_t + 4L (a pivot, not a query),
β=4L/r₀* and T_t=√(4L/(r₀*−r_t)). Then

    r_t=r₀*(1−β/T_t²),          √(4/5)≤T_t≤1.

The pivot is between 1 and 3 by (1). The derivative of T as
a function of r lies between 1/(12L) and 1/(8L). For
M_j=G_j/(12L) the transformed block spans are at most M_j/4
and the external gaps at least M_j. Take M_d=1 for the root;
its transformed span is also ≤1/4. Put μ=min_j M_j, so that
μ≥2^(−O_C(d)).

Use the horizontal base B=⌈4096/μ²⌉ and b'=B^(−d). For a row
of level i, starting at (v,w), put j=d−i and

    a=b'[s]_B,    θ=b' B^i/16,
    m_w=√(T_w²−M_j²/4),       X=b'[v]_B+θ m_w.

Here [s]_B is binary-digit reading as in
[Note 48](../../../notes/48_short_integer_ball_grid.md). In the
correct horizontal block |y|=|b'([s]_B−[v]_B)/θ|≤16/(B−1),
so |2m_w y−y²|≤μ²/32. Outside, |y|>15. Therefore

    J=(X−a)²+θ²(T_t²−2T_t T_w)
      =θ²[(T_t−T_w)²−M_j²/4−2m_w y+y²]

is negative exactly on hits and has absolute value ≥θ²μ²/8.
The internal vertical cost is at most M_j²/16 and the external
cost at least M_j². Thus |J|≥2^(−O_C(d²)), since log B=O_C(d).

## 3. Return to the actual spheres

Use the dense-palette formula of
[radius grid §2](radius-grid.md) with pivot r₀*, coefficient
l=β, λ=1/T_t², Y=θ²T_w, and actual r=r_t. No approximation
to a grid is needed. With σ=D 2^(−C₁ d²), C₁ sufficiently
large depending only on C, it gives

    (‖x−c‖²−r_t²)/(σ²β)=λJ+O(σ²+β).

Indeed T_t is bounded below, λ≤5/4, and the only use of the
radius-mesh error there was to deduce
z=r₀*βλ+O(β(σ²+β)), now immediate by the exact formula
r_t=r₀*(1−βλ). The estimates are uniform on pivots in [1,3].
Site diameter is O(σ) and center diameter O(β)≤A by (1).
After fixing C₁, increase c_C so (1) makes the last error smaller
than half the score margin. Physical clearance is then
≥D² L 2^(−O_C(d²)), at least η by the other side of (1) with
c_C sufficiently large. This proves the claim.

The profile step and radial lift have their own checks in the
linked notes. Run `python3 -B radius_packing.py | diff -u RADIUS-PACKING-CHECK.txt -`
for exact finite checks of the new reciprocal readout and
nonuniform vertical gaps.
