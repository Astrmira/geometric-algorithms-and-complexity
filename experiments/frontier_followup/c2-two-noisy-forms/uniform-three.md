# The uniform critical residual power for two Darboux equations is three

Use the [two-equation model](README.md). On the unit S³ take N
labels with affine signs of linear norm ≤1 and absolute margin ≥γ
at every label (0<γ≤1). Let τ be the minimum strong-net size at
threshold N/R, R≥2. Let F,G be arbitrary orthonormal quadratic
restrictions for any fixed Euclidean coefficient convention, and δ
the largest absolute residual on either equation over those labels.

**Theorem.** For each fixed K,

    δ ≤ K γ³    ⇒    τ ≤ C_K min(N,R),

**uniformly over moving pairs**. In particular a nonnegative
residual budget b(γ) guarantees uniform linear cost if and only
if b(γ)=O(γ³) at zero. Necessity is the
[fixed rotating example](guarded-scroll.md), even with bounded
open balls in a single chart. Sufficiency for γ bounded below
uses a fixed sphere mesh. The [singular-value split](README.md)
now gives linear cost for s₁₃=O(γ³/√ln R).

Thus the [sharp fixed power](fixed-power-three.md) suffers
**no loss from motion of the pair**. This is the critical power
for the linear-net conclusion, not for covering by a bounded
number of fixed slabs and curves alone. No general logarithmic-bit
C2 bound or classification of superlinear budgets is claimed.

We use [the five-scale argument](uniform-seven-halves.md), hereafter
A. Its geometry already gives the needed relative accuracy. The
last loss in A is from freezing a single coordinate on each tile:
a score on a nondegenerate curve can have contact order four,
whereas a single coordinate may vary to first order. Instead freeze
the **osculating hyperplane**. The issue is not just matching
orders. One must ensure the physical normal of that hyperplane
does not collapse when undoing the five very different scalings.

## 1. The stronger variable-slab rule

Use A §1's chart p=(t,y,z), L=|p|², H=(1,t,L,y,z), |p|≤1, t>0,
its invertible basis Z_i of linear rows on H, its nonzero C⁴
semialgebraic functions h_i(t), all of bounded format, and its
matrix

    V_ai(t) = (D^a h_i)(t)/h_i(t),     0≤a,i≤4,    D=t d/dt.

As there Z₀=h₀=1, Z₁=h₁=t, and V and its inverse have norms
≤B with B fixed. For some j≥2 take M=‖Z_j‖ in the chart and
λ(t)=γ M/|h_j(t)|, again positive and sufficiently small throughout.
Replace the normal requirement of A with this one: for every
parameter t₀, writing e₄ for the last coordinate vector, let

    c=V(t₀)⁻¹ e₄,        P=Σ c_i Z_i/h_i(t₀).

Require the spatial normal of the affine form P(H)/(1+L) on
the sphere to have norm at least

    M/(B |h_j(t₀)|).                                                 (1)

Here P is a fixed row once t₀ has been chosen. Then labels satisfying

    |Z_i(H)−h_i(t)| ≤ λ(t) |h_i(t)|       for all i                    (2)

cost O(R) at threshold N/R, with constants depending on B and
the format. Importantly this uses λ, not λ⁴.

Indeed in the r=log t coordinate of A, for a score with coefficient
row a in the Z basis use uncertainty

    |a·h(t)| ≤ λ(t) Σ |a_i h_i(t)|.

By the same divided-difference argument as A §1 each connected
component through r₀ has length O(λ(t₀)^(1/4)), where t₀=exp(r₀).
In detail: on a small fixed neighborhood normalize by the sum
on the right without λ at the center. By the inverse bound and
bounded logarithmic derivatives some derivative through order four
is bounded below in absolute value at every point. Semialgebraic
finiteness in t gives a fixed fraction of any uncertain segment
there on which a single signed derivative is bounded below.
Order zero is excluded for small λ. Order d gives a length bound
O(λ(t₀)^(1/d)) by divided differences; use truncation to the
neighborhood first. The number of uncertain components and
definite-positive intervals is uniformly bounded.

Tile the parameter interval in the coordinate with differential
dr/λ^(1/4), using unit intervals. Every uncertain component meets
boundedly many tiles by the length estimate and the logarithmic
derivative bound. On a tile through r₀ all r differ from r₀ by
O(λ(t₀)^(1/4)), and each |h_i(t)| and λ(t) are comparable to
their values at t₀. Indeed a tile has length ≤1 in r, which
first gives comparability and then the sharper length bound.

On this tile

    f(r)=Σ c_i h_i(exp(r))/h_i(t₀)

vanishes with its first three derivatives at r₀. Its fourth
derivative is bounded on the tile by the bound on V, comparability
and ‖c‖≤B. Thus f=O(λ(t₀)) there. By (2) we have P(H)=O(λ(t₀))
on all labels of the tile. Dividing by 1+L and applying (1)
now gives distance O(γ) to one affine 3-flat. Finish exactly
as in A: strides for definite intervals, and 3D halfspace nets
after bounded common-error grouping on tiles large enough to
matter. A heavy trace either has a long definite run or a
constant fraction of the threshold on one tile. The sum of the
local costs is linear in R regardless of the number of tiles.

## 2. Reusing the geometry at the endpoint

In A §2 replace the third kind of covering piece by §1 here.
The new requirements, including (1), are first-order for fixed
format and constants. The real tiling is not part of the
definition. Assume this cover fails, and take the same Hahn
extension l over k, escaping point and k-rows 1,t,L,Y,Z.
Retain the notation s,u,v,m of A:

    X=(1,t/s,L/s²,Y/u,Z/v),
    u≥v>0,      m=min(u/‖Y‖,v/‖Z‖),       s²,u,v,m≫γ.

Here ≫ means larger by an infinite factor; all estimates are
unchanged by bounded real factors. In particular m=O(u) since
the normal two by two row change is uniformly invertible.

We spell out the checks for applying A §§2–5, **not** A §6,
with the new residual allowance δ=Kγ³, taking K>0.

* The initial residual in bounded normalized quadrics is
  O(δ(1/s⁴+1/m²))=o(1). The same five-character orbit, sum-table
  classification, rank alternatives and minor deformation apply.
* The only smallness required for local root or critical-point
  extraction in A §§4–5 is h=o(1), where h²=A₀/E in A (7).
  Indeed the first solve costs O(A₀), and after restricting to
  those solutions the third residual divided by E is O(h²),
  with generically a first or second derivative a unit.
  By A (8) one has

      m² h² ≤ C γ³ [ m²/(s²u²) + m/u² + s/u ]
             ≤ C' γ³ [ 1/s² + 1/u ] = o(γ²).                        (3)

  Hence h=o(γ/m)=o(1), including all possible hierarchies of
  the last two coordinates. There is no need for A (10)–(11).

We thus have a generic escaping conjugate with a k-semialgebraic
graph at fixed actual t, of error O(h) in all five X coordinates.
Use as h_i(t) the graph values in the **unscaled** rows
Z_i=1,t,L,Y,Z, respectively. The orbit coordinates all have nonzero
residue after scaling, so the relative errors are O(h). Choose j
attaining m. Then λ is comparable to γ/m, and (3) proves (2).

## 3. Why the osculating normal survives

As at the end of A, the graph is smooth near the transcendental
parameter t. In residue V is the Vandermonde matrix on the five
distinct real numbers θ_i=0,1,2,P,Q of the character orbit.
Indeed the k-derivation multiplying each Hahn coefficient by
the character of its exponent agrees, after multiplying by
t/∂t of residue 1, with D on the algebraic graph coordinates.
The leading terms of the graph entries agree with those of
the original rows. Thus every entry of c=V⁻¹e₄ has nonzero
residue:

    c_i mod infinitesimals = 1 / ∏_(n≠i) (θ_i−θ_n),

by degree-four interpolation.

Now the five positive magnitudes

    ‖Z_i‖ / |h_i(t)|

have pairwise distinct leading exponents, **even modulo the
base value group**. Indeed the nonzero row norms are in k, and
the leading exponents of the five graph entries are in the five
distinct cosets secured by A §2. Hence one summand of P strictly
dominates all the others in coefficient norm, by an infinite
factor. In particular

    ‖P‖ ≥ c_* M/|h_j(t)|

for some positive real c_*. This argument uses both the nonzero
cofactors and the distinct cosets: mere invertibility of the
frame would not suffice.

The chart row P vanishes exactly on the graph point, by the
zeroth row of V. That point is on the sphere in the chart since
the chart relation was among the solved equations. For any
chart row a+b·p+c'L the affine form after division by 1+L has
constant (a+c')/2 and spatial normal (b/2,(a−c')/2). Vanishing
at a spherical point bounds the constant by the normal norm,
so the normal norm is bounded below by a fixed multiple of
the chart norm. This proves (1) for a sufficiently large standard
B, also bounding V and its inverse.

Restrict the graph domain by these semialgebraic bounds and
any sufficiently small fixed upper bound on λ, and use the
interval containing t, as in A §6. All row and graph data are
over k; the osculating plane itself is allowed to vary with the
parameter. The point belongs to a forbidden covering piece of
§1, the final contradiction.

Run the finite tests of A and also
`python3 -B uniform_three.py | diff -u UNIFORM-THREE-CHECK.txt -`.
They test the interpolation identity, normalization, local error
order and endpoint scale estimate; they are not formal verification.
