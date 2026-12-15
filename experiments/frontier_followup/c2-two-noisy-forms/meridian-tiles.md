# Anisotropic meridian tiles for the primal radius window

Use [unit aperture](unit-aperture.md). Select **points**, not balls.
D,A∈(0,1] bound the point and center diameters in three dimensions,
η∈(0,1/64] is the physical clearance for every listed pair, R≥2
and N/R the heavy threshold on N selectable labels. Radii may be
chosen in **any given interval** [r₀−B,r₀]⊂[1,2], 0≤B≤A, with
at most k distinct values, 1≤k≤∞. Write

    P=AD,    H=1+P/η,    J=1+P²/η,    W=1+BD²/η,
    Z=min{W,√(HW)/R}.

**Candidate theorem.** The worst-case minimum F satisfies

    F ≥ c min{H, R [1+min{log R,log(2+k),√log(2+Z)}]}.                  (1)

This applies in addition to the unit-aperture lower bound in J,
with no alignment of the two constructions required. At every
fixed J≤R^(2−δ) (δ>0 fixed) we also have

    F ≤ C_δ min{H, R log(2+min{R,k,Z})}.                                (2)

In particular if Z≥R^δ and J≤R^(2−δ), then for
log(2+k)=O(√log R) the answer is **Θ(R log(2+k))**.
For example D=1, A=B=R^(−1), η=R^(−3) have J≈R, H=W≈R²,
Z≈R. At k=⌈log R⌉ this gives Θ(R log log R) for selecting points,
versus Θ(R log R) for selecting balls [unit aperture Corollary (6)](unit-aperture.md).
With unlimited radii the new point lower here is Ω(R√log R),
although the one-radius cost is only Θ(R). The lower uses
O(log R) bits per number in these examples, including radii.
It does not attain the unrestricted short-coordinate single-log
target at N=Θ(R log R).

[Primal cap](primal-cap.md) already gives sharp k dependence at
suitable **chosen** budgets with J≤2. Here the budgets and interval
are given. For k unrestricted, the transition parameter Z in (1)
is the same as in the [dual span](dual-span.md) lower, but the
logarithm is under a square root. There is no claim for arbitrary
prescribed k-point palettes.

## 1. Independent longitudinal and transverse scales

Assume B>0. Use the aligned dyadic table and parameters of
[unit aperture §1](unit-aperture.md): depth d≥1, n=2^d,
m=6d²+15d+4, row parameters (g,a,T) in [0,1], column parameters
(X,y) in [0,1]×[1,2] with y depending on the vertical cell index
only. In particular

    F₀=y²(g−X)²−2ay+T,      |F₀|≥2^(−2m)/8,

with negative sign exactly for matches. For a desired number t≥1
of copies put

    λ=2^(−m−24),   b=λ² B,   α=√(bD/A),
    l=min{1,1/√(αt)},         σ=λD l.

Here 0<α≤λ. It is harmless to round l down to a power of two.
In a frame with e=(0,0,1), use the local points and centers

    p=(σg, σα a, U),        U=−r₀+√(r₀²−σ²(g²+α²a²−bT)),
    c=(bσ Xy², bσ y/α, −r₀+V),        r=r₀(1−by²),
    V=r₀−√(r²−b²σ²(X²y⁴+y²/α²)+bσ²X²y²).

All radii are in the given interval, and the **same** n values
suffice in every copy. Two identities are exact:

    ‖p+r₀e‖²−r₀²=bσ² T,       ‖c‖²−r²=bσ² X²y².                         (3)

Hence the power (‖p−c‖²−r²)/(bσ²) is

    T+X²y²−2gXy²−2ay−(2U/σ²)(V/b).

We have |U|≤2σ² and

    |−2U/σ²−g²/r₀|≤10λ²,       |V/b−r₀y²|≤32λ².                        (4)

For the first estimate rationalize U, using α²,b,σ²≤λ².
For the second subtract r₀−r and rationalize with r. The radicand
differs from r² by at most bσ²(16b+4b/α²+4), and
σ² b/α²=σ² A/D≤λ². Thus both radicals are positive and (4)
is uniform even for very small B or D/A. The power after division
differs from F₀ by ≤300λ². Every absolute power is therefore at
least bσ²2^(−2m)/16.

The transverse point coordinate has size at most λD αl, while the
transverse center coordinate is ≤2λA αl since bD/α=Aα. This is
why we can pack copies only αl apart transversely. The axial
displacement V itself need not be so small.

## 2. Frames fixed along each meridian

Take x,y' on a rectangular grid with spacings l/64 and αl/64,
respectively, in [0,1/64)². There are at least 1/(αl²)≥t grid
points; use any t. The notation y' is unrelated to y in §1.
Let Δ=(A−D)/r₀ and write ξ=2 arctan(Δx/2), ζ=2 arctan(Δy'/2).
At grid index i set

    n_i=(cos ζ sin ξ, sin ζ, −cos ζ cos ξ),   u_i=(n_i+e)/Δ,
    p_i=D u_i,                c_i=−r₀e+A u_i.
    E₁(i)=(cos ξ,0,sin ξ),
    E₂(i)=(−sin ζ sin ξ,cos ζ,sin ζ cos ξ).

At Δ=0 use u_i=(x,y',0). The map O_i with columns E₁,E₂,−n_i
is orthogonal, and c_i−p_i=r₀ n_i. Use the actual sites
p_i+O_i p and centers c_i+O_i(c+r₀e). As in
[unit aperture §2](unit-aperture.md),

    ‖p_i−c_j‖²−r₀²=P s²,        s=‖u_i−u_j‖,                            (5)

because 2e·u_i=Δ‖u_i‖². Also ‖u_i‖≤1/8 and

    s≥(1/2) max{|x_i−x_j|,|y'_i−y'_j|},      ‖n_i−n_j‖≤s.

For the lower estimate expand the spherical squared chord as
4 sin²((ζ_i−ζ_j)/2)+4 cos ζ_i cos ζ_j sin²((ξ_i−ξ_j)/2)
and use the angle derivatives on this small square.
The diameter limits have constant slack and all balls contain
−r₀e in their interior.

Here is the essential cross-pair check. For i≠j write a'=O_i p,
b'=O_j(c+r₀e). Their normal components have magnitudes at most
2σ² and 9b by (4), respectively. Their first tangent components
are at most σ and 4bσ, second tangent components at most σα and
2bσ/α. By (3) and (5),

    ‖p_i+a'−c_j−b'‖²−r²
      =P s² + bσ²(T+X²y²)
        + 2A (u_i−u_j)·a' − 2D (u_i−u_j)·b' − 2a'·b'.              (6)

For clarity all three dot products are small even **relative to
P s²**. Put L=l when x_i≠x_j, and L=αl otherwise. Then s≥L/128.
The chord projects onto either normal with length ≤s²/2,
by n_i−n_j=Δ(u_i−u_j) and the unit lengths (also at Δ=0).
When x_i=x_j, the first tangent is identical for both frames
and perpendicular to the chord and both other frame directions.
For bounding the chord and the tangent-normal products we can
therefore drop the first component in this case. In both cases
the remaining tangent lengths of a',b' are ≤2λD L,6λA L.
Thus the sum of the absolute values of the two chord terms in
(6) is bounded by

    16P λ L s + 11P λ² s².

The two remaining tangent parts have product ≤12λ²P L².
The dropped tangent-tangent product, if any, is ≤4bσ²≤4λ²P L²,
using bD²=Pα². For the tangent-normal products use ‖n_i−n_j‖≤s
to bound their sum by 30λ³P Ls. The normal-normal product is
≤18bσ²≤18λ²P L². With the stated λ this proves that the absolute
sum of all three error terms, with their factors in (6), is
less than P s²/2. Bounding ‖a'‖‖b'‖ without the fixed first
tangent would not justify that comparison.

All cross pairs miss. Dividing by distance plus radius (≤6),
both the local and cross estimates imply physical clearance at least

    2^(−6m−120) min{BD², √(P BD²)/t}.                                 (7)

Indeed bσ²=λ⁴ BD² l², where l²≥min{1,1/(αt)}/4 and
BD²/α=√(P BD²)/λ. For cross pairs use s≥αl/128,
Pα²=bD². All centers, radii and sites may be rounded to a
common dyadic grid with O(d²+log(2t)+log(2/(BD²))) bits per
number while retaining half (7), still using the same radius for
all copies at a given vertical index. The radius has distance
at least b from the interval ends; successive y's differ by
at least 8^(−d). The full incidences guarantee distinct sites.
The bit estimate needs no rationality of the budget endpoints.

## 3. Nets, lower and upper

Let W₀=W−1 and H₀=H−1. With t=⌊R/2^d⌋ and 2^d≤min{R,k}, it
suffices that

    min{W₀,√(H₀ W₀)/R} ≥ 2^(6m+122)

for the required clearance, by (7). For large Z the left side is
at least Z/2. Hence for large R,k,Z take d of order
min{log R,log k,√log Z}. Keep just the even-indexed complementary
blocks, and [the avoiding paths argument](https://arxiv.org/html/2612.15139v2#S2)
gives Ω(Rd) required hits as in [unit aperture §3](unit-aperture.md).
For bounded R,k or Z the single-radius singleton packing suffices.
This proves (1), including B=0. For the fixed N=⌈R log₂(2R)⌉
version in the examples one can take 2^d≤R/4, t=⌊R/(2·2^d)⌋
and split sites into nearly equal multiplicities with distinct
tiny perturbations as in unit aperture §3. This costs O(log N)
extra bits.

For (2) use [unit aperture (5) and §7](unit-aperture.md) with small
ε depending on δ. The W upper holds for selecting points, as
does the √(HW) upper: both cases of the argument for this latter
term in §7 use [bracketed depth](bracketed-depth.md), valid
in either direction. For the k term in the **primal** problem,
in unit aperture §§5–6 split the witness radii into k singleton
pieces instead of O(W) intervals, with the same q and threshold.
Their family count adds to O_ε(k(q+J^(1/2+ε))), and (13) there
costs O_δ(R log(2+k)) after summing bands. The H and ordinary
VC bounds complete (2). None of this divides the point threshold
by k, which would cost a factor k instead of a logarithm.

## Reproduction

Run `python3 -B meridian_tiles.py | diff -u MERIDIAN-TILES-CHECK.txt -`
with the sibling unit_aperture.py present. The checks use integer
square roots, rational frames and integer distances. They include
subsets of huge grids, not enumerations of those entire grids.
They are finite controls, not a formal proof.
