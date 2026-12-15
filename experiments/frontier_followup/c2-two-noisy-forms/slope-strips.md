# A ruling coordinate for moving Darboux pairs: every p > 7/3

Use exactly [the moving-pair setting](uniform-strips.md) on S³. For
two arbitrary orthonormal quadratic restrictions in a fixed coefficient
convention, N labels, affine tests of linear norm at most one with
absolute margin at least γ on all labels, and maximum residual δ,
we obtain for fixed K and **every fixed p > 7/3**

    δ ≤ K γ^p    ⇒    τ ≤ C_{K,p} min(N, R [1+α(R)])

at threshold N/R, R≥2. This includes 12/5 and improves
[the effective-strip result](effective-strips.md). In this range
of power upper bounds, a budget not O(γ³) gives worst order
Θ(R α(R)) over margins, pairs and finite lists by
[the fixed scroll](guarded-scroll.md). This is not the endpoint
7/3, a classification through power two, or general C2.

We fix a **different coordinate on the curved surface**, without
changing either equation used to reach it. At fixed normalized
chart coordinate T a fiber can have curvature of order e, the
square root of the distance to fitted minors. At fixed projective
slope of the near-minors the curvature is only O(e²). This doubles
the exponent available for the exceptional-set width. A linear
syzygy solve recovers the slope over the base field, even though
the nearest matrix and the analytic normalizations are not over
that field.

We use [the five-scale proof](uniform-seven-halves.md) (A),
[the first strip proof](uniform-strips.md) (P), and
[its strip payment rule](exceptional-strips.md). All powers below
refer to P's cuts relative to γ. A strict power gap gives an
infinite ratio; an equality of powers alone gives no big-O bound.

## 1. Scale budget

It suffices to take p=2+ρ with 1/3<ρ<1/2 rational. Use the same
first-order covering menu, escaping point and conjugates as P §1.
In P's notation

    a=[s], b=[m], c=[u], q=[v], f=[e], r=max(2a,b),
    D=max(4a,2a+b,2b−f),    [A₀]=2+ρ−D,
    0≤a≤1/2,    a+f≤c≤q≤b≤1,    q≥b−a,   f≥0.

Everything through P (3) only requires p>2. We are in cone C
or scroll S, and escape requires

    2f+D−2r ≥ ρ,      D+f−c ≥ 1+ρ.                                  (1)

In particular f≥ρ/2. First check that the move to the surface
S=F₁=0 at fixed T and free coordinate w, costing O(u A₀), is
o(γ); here S in an equation denotes the sphere chart.

* For D=4a, c+2+ρ−D ≥ 2+3ρ/2−3a ≥ 1/2+3ρ/2.
* For D=2a+b, f≥ρ/2−a+b/2, so c+2+ρ−D ≥
  2+3ρ/2−2a−b/2 ≥ 1/2+3ρ/2.
* Otherwise D=2b−f. Then f≥ρ by (1), and c+2+ρ−D ≥ 3ρ.

All three bounds exceed one. Thus as in P (2) the tangent-line
alternative gives c+f≤1.

**I.** If D=4a or D=2a+b we have

    2a+f>1,       3(1/2−a)<2f.

Indeed in the first case 3a≥1+ρ, f≥ρ/2. In the second,
a+b≥1+ρ, so a≥ρ and f≥1/2+ρ−3a/2. Choose rational
1/2−a<j<2f/3.

**II.** Otherwise 2b−c≥1+ρ, f≥ρ, a≤1−2ρ. Thus
b≥1/2+ρ+a/2 and b−a≥2ρ. In particular c+a<b since c≤1−ρ.
Consequently the row attaining m must be Z:

    [u/‖Y‖] ≤ c+a < b,      m=v/‖Z‖.

Use P §3 **before changing the parameter**. Its required gaps are

    1−c−f ≤ 1−2ρ < f,      c+2f>1,     q+f>1.

Hence if w is the cheap coordinate Z/v, at a generic conjugate
we have on a fixed real neighborhood at w=0

    |d_w| ≍ G,     |d_{Tw}| = O(G),     g=[G] ≤ 1−c−f,

with d the dependent coordinate and G=1 in the scroll. If d is
cheap set G=1, g=0 and use only derivative upper bounds. In each
case 0≤g<f. Choose rational 1/2−ρ<j<2f/3. The needed gaps are

    b+j>1,       b−g+3j>1,     b−g+2f>1,
    b−g−c−a>0,   b−g−2a>0.                                        (2)

For the second use b+j>1 and 2j>1−2ρ≥g. For the fourth use
b−a+f−1≥3ρ−1>0. The others follow immediately.

## 2. A slope that descends to k

Use coordinates X=(1,T,H,d,w), where T=t/s, H=L/s² and the last
two are Y/u,Z/v in the appropriate order. Write the actual ordered
triple Q=(S,F₁,F₂) as in A §§3–4: within O(E), E=e², of minors
12,13,23 of a two-row matrix of linear forms. The model is

    [ X_i   T    C₀ ]       i=0, h=2 normally; i=2, h=0 on reversal,
    [ T     X_h  d  ]       C₀=X_h in the cone, w in the scroll,

where X₀ stands for the homogenizing coordinate and X₂ for H.
Signs are fixed as in A. The first two columns on d,w have
coefficients O(e) by A §4(ii).

Consider the linear map on triples of linear forms

    (B₁,B₂,B₃) ↦ B₁ F₂ − B₂ F₁ + B₃ S.

At the model it has rank 13, kernel the two matrix rows, by A §4.
After deleting the two unknowns of B₁ multiplying X_i,T the
remaining 13 columns are independent: those two coordinates
distinguish the two kernel vectors. Fix 13 coefficient equations
giving a nonsingular square block on them. Solve just those equations
twice for the actual triple, anchoring the deleted coordinates
to (1,0) and (0,1) respectively. Call the resulting first forms
P₁,P₂.

Normalize the fitted matrix rows to these same anchors by a common
left two-by-two transformation tending to the identity. Its rows
solve the 13 equations to O(E), by the exact minor syzygies before
transformation and coefficient proximity. The inverse block is
bounded. Hence P₁,P₂ differ from the transformed first-column
entries by O(E) coefficientwise. Complete them with the remaining
transformed entries and, **only in the reversed case**, swap the
two rows. Write (A₁,A₂,A₃) and (B₁,B₂,B₃) for these new rows.
For a common scalar β tending to 1 or −1 we have

    A₁ B₂−B₁ A₂ = β S  + R₂,       ‖R₂‖=O(E),
    A₁ B₃−B₁ A₃ = β F₁ + R₃,       ‖R₃‖=O(E).                      (3)

The first two columns still have d,w coefficients O(e). Define

    θ = B₁(X)/A₁(X).

In residue θ=T normally and H/T=T on the reversed model surface.
Both denominators are units near the chosen conjugate.

Crucially **s θ is a ratio of k-rows in the unscaled chart**.
Indeed the 13 selected vanishing coefficients stay the very same
coefficient conditions under diagonal changes of variables and
individual rescaling of the three equations, with each multiplier
form rescaled inversely to its paired equation. For clarity, in
unscaled coordinates U_m=r_m X_m, r₀=1,r₁=s,r₂=s², an anchor at
index n in the first form gives the unscaled unit-anchor first
form r_n P(U/r). All individual equation factors cancel from this
first form when restoring the anchor. The other forms can absorb
their own factors. By uniqueness this first form is over k: solve
the same nonsingular system in unscaled variables with the three
k-equations supplied by A §3. For normal orientation the ratio of
these unscaled forms is s P₂/P₁; for reversed orientation it is
s² P₁/(s P₂). Both equal s θ. We need no descent of the rest of
the fitted matrix.

## 3. Curvature at fixed slope

Project the escaping conjugate onto S=F₁=0 by §1 **first**, then
take its slope θ. Work on a fixed real neighborhood of that slope
in residue and |w|≤W=γ^(−4η) for sufficiently small rational η>0,
4η<f. Solve for (T,H,d) from

    B₁−θ A₁=0,     S=0,     F₁=0.                                   (4)

At bounded w these have the same model as P §2 with T=θ. Indeed
the extra row reduces to T−θ or H−θ T; on H=T² the derivative
along T is 1 or θ at the desired solution. This gives a regular
implicit graph. It extends to the enlarged box by P §2's scaling
w=W w', d=W d', F₁→F₁/W. In the slope row the two changed terms
are O(W e)=o(1). The enlarged model still has T=θ,H=θ²,
d'=0 in C or d'=θ w', w'/θ in S. The two implicit graphs agree
on the bounded overlap by local uniqueness. Derivatives of every
fixed order on bounded boxes are bounded and reduce to the model
ones. In particular the spanning frame of P §2 through order three
is unchanged.

Here are the uniform estimates on the enlarged box:

    |T_w|+|H_w| = O(e),     |d_w|=O(1),     ‖X_ww‖=O(E).            (5)

To see this, hold θ fixed and put J_i=B_i−θ A_i for i=2,3. On
(4), equations (3) give linear rows equal to small errors:

    B₁−θ A₁=0,       J_i(X)=R_i(X)/A₁(X)     (i=2,3).

The coefficient block on T,H,d has bounded inverse: in residue
the first two equations in the linear system are T−θ,H−θ T
in one order or the other; the last has d coefficient 1 or −θ.
The first two have d,w coefficients O(e). Throughout the enlarged
box A₁ is bounded away from zero, and |X|=O(W). The first
derivatives of the right sides with respect to X are O(E W²)=o(e)
if 8η<f. Differentiating once and absorbing this perturbation
gives the first bounds in (5). Now (A₁ X)_w, meaning the derivative
of the evaluated linear form, is O(e). In the second derivative
of R_i/A₁ the Hessian on the tangent is therefore

    O(E + E W e + E W² e²) = O(E).

The terms with X_ww use the same perturbed linear block, proving
(5). On bounded w intervals the mixed derivatives T_{θw},H_{θw}
are also O(e), by differentiating the first two linear equations:
their last-coordinate coefficients and their θ derivatives are
O(e), and the right sides have bounded-box derivatives O(E).

In II with w cheap, the old d_w at fixed T changes by O(e)
under this reparametrization, since d_T is bounded. At w=0 the
new |d_w| is thus comparable to G, and |d_{θw}|=O(G) by the mixed
bounds just proved and §1. Here e=o(G) is important. With d cheap
the mixed upper bound is automatic with G=1.

## 4. Local flat for every short strip

In the analytic coordinates consider **any** center θ₀ in the
neighborhood and |θ−θ₀|≤l₀, where l₀≤γ^(j−η). We allow the
whole enlarged w box. Write a star for (θ₀,0). Take η sufficiently
small compared with all the strict gaps in §1.

In I use the row

    H−H* − λ(T−T*),        λ=H_θ*/T_θ*.

Here T_θ has residue one. Multiplying by s² gives L coefficient
one in the physical chart. The total evaluation is
O(s²(l₀²+W e))=o(γ), by §1 and (5).

In II choose bounded λ,μ making

    U = d−d* − λ(T−T*) − μ(H−H*)

vanish through second order in θ at w=0. The two-by-two derivative
matrix has limiting determinant 2. Set ν=U_w* and P=U−ν w.
Since T_w,H_w=O(e), |ν|≍G when w is cheap. In either case
|ν|=O(G). By Taylor along w=0, variation of the w derivative
there, and (5), respectively,

    |P| = O(l₀³ + W G l₀ + W² E).

Multiply by v/‖Z‖ if d is cheap and by −v/(ν ‖Z‖) if w is cheap.
The resulting evaluation is o(γ), by (2) with losses at most
8η in the exponents. Its Z term is Z/‖Z‖. The terms in L and
Y cannot cancel its projection discarding 1,t: their norms are

    O((m/G)(1/s²+‖Y‖/u)) = o(1)

by (2) and ‖Y‖=O(1/s). The projection of Z/‖Z‖ has norm bounded
below by the bounded 1,t coefficients and the well-conditioned
normal change in A §2. Thus the full chart norm stays bounded
below. As in P §4, a chart row with that norm and an o(γ)
evaluation at a spherical point yields an affine spatial slab
of width o(γ). This proves the local flat estimates.

## 5. Obtaining a patch over k

We detail this step since the analytic slope uses scales outside k.
Choose k-scales S₀,U₀,V₀ for s,u,v within factors γ^(±η) using
rational powers as in P §4. Use the actual coordinates

    ξ=s θ/S₀,    X̃=(1,t/S₀,L/S₀²,d̃,ω),       |ω|≤B=γ^(−2η),

where d̃,ω rescale the dependent and free rows by their new scales.
Unlike in P, t/S₀ is a **function** of ξ,ω, not ξ itself. By §2,
(4) after undoing the individual scalings is over k. Our ξ is
transcendental over k: its leading exponent class is that of s,
since the projected slope has positive real residue. At this ξ
the chosen graph contains the projected point, and the whole
box |ξ'−ξ|≤l=γ^j, |ω|≤B lies inside the analytic patch above,
since |θ'−θ|≤γ^(j−η) and |w|≤γ^(−3η).

Impose the differential criterion of [exceptional strips §4](exceptional-strips.md)
with σ=γ^(8η) and κ=γ^(2f'−8η) for rational |f'−f|<η. This works
at the chosen ξ: the frame from §3 changes by row and column
scalings with inverse losses ≤γ^(−2η),γ^(−4η) respectively,
and (5) changes by factors ≤γ^(−4η). Thus κ B²/σ=o(l³) by
3j<2f, taking η small enough.

For the flat condition one can use a **centered continuation test**
rather than translate the derivative estimates of §4 into k-scales.
At each ξ choose a regular isolated starting solution of (4) at
ω=0 by fixed lexicographic index among such solutions, as in P §4.
Require that it extend to a continuous regular solution on the
whole closed box |ξ'−ξ|≤l, |ω|≤B with positive homogeneous
coordinate and with all physical points in one slab of width γ.
This is an ordered-field condition: quantify coefficients of a
bounded-format semialgebraic graph over the box and the slab.
A fixed graph format suffices at our ξ by the enlarged implicit
box proof of §3: take the equations and a fixed small tube in
the enlarged coordinates about the limiting graph, with scalings
as parameters. Its uniqueness there follows from the uniform
implicit theorem on the compact model. The required slab exists
by §4. The witness parameters for this test need not be in k.

Regular continuation through the same start is unique wherever
two such graphs coexist over a connected box: the equality set
is relatively open by local uniqueness and closed by continuity.
Hence the central fiber is a k-definable function of the parameter,
not of witness choices. Impose also the frame and curvature tests
on that fiber using the implicit derivatives, and restrict to an
open k-interval of parameters containing our transcendental ξ on
which the tests hold and the indexed start varies continuously.
Such restriction only omits finitely many possible endpoints by
semialgebraicity. On the overlap of any centered box with this
interval the chosen starts agree with the continuation by the
same open-and-closed argument at ω=0, then on each vertical
fiber. Thus every subinterval of length ≤l lies in a single
paying slab: center at any one point of it. The resulting graph
is regular throughout, including at the fiber ends.

This supplies a k-defined patch of exactly the type allowed in
P §1 with the unchanged physical projective transform. The actual
escaping point is o(γ) from its projected copy by §1. This is the
contradiction, establishing the claimed upper bound.

Run `python3 -B slope_strips.py | diff -u SLOPE-CHECK.txt -` here.
The checks cover rational power polytope vertices, pivot ranks,
diagonal transport of the syzygy solve, and a model curvature
comparison; they are not a formal proof.
