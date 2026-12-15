# At the curvature threshold, even a logarithmic loss of regularity can be fatal

We settle the endpoint left open in the [curvature-budget note](README.md).
The [two-column obstruction](endpoint-obstruction/endpoint-obstruction.md) only rules out
one coloring. Here **one fixed law realizes the hard incidence tables**,
including the copies needed for every threshold. The essential observation
is to read the old cubic construction backwards, in the reciprocal
abscissa. Its lower two coefficients become a concave constraint on
the upper two. The curvature inequality permits just this sign.

## 1. The dichotomy

Fix 0 < λ < 3, m = 6 − 2λ²/3 and a continuous nondecreasing concave
modulus ω on [0,1] with ω(0)=0, positive off zero. On a compact
interval of length at most one use all translates of the axis-parallel
ellipses with semiaxes

    exp(g(s)+s), exp(g(s)−s),     |g′| ≤ λ, |g″| ≤ m.

For the statement "every such fixed g in C^{2,ω} has O(R) strong
1/R-nets", **the necessary and sufficient condition is ω(t)=O(t)**.
This holds separately for selecting points (primal) and for selecting
ellipses to cover every deep point of the plane (dual), R≥2.

* In fact on the linear side it suffices that g is C² and
  m−g″(s)=O(|s−e|) at every endpoint e with |g′(e)|=λ and g″(e)=m.
  No modulus in the interior is needed.
* If ω(t)/t→∞,
  there is one g on a short interval [0,b] giving both full
  bounded-bucket orders Θ(R α(R)) primal and Θ(R log(2+α(R))) dual,
  with the inverse Ackermann convention of [38jn](../../../notes/38jn_formal_proof_and_second_moment_for_full_2b.md).
  Witnesses are strict, can use only s arbitrarily close to 0,
  and all their ellipses can have a common interior point. The
  finite inputs can depend on R.

The counterexample has g′(0)=−λ, g″(0)=m, g″ strictly decreasing and
positive, and is real analytic away from 0. Its third weak derivative
is in every finite L^p, p≥1. Even the ω-seminorm of g″ can be prescribed
arbitrarily small. For example one can take ω(t)=t log(e/t).
In particular the universal linear conclusion at equality fails
already in C², hence also in C^{1,1}. No claim of a necessary
condition for an individual g is intended.

**Linear side.** Use §§1–4 of the [curvature-budget note](README.md).
In its notation h = (m−g″)+(2/3)(λ+|g′|)(λ−|g′|) is continuous and
nonnegative. It cannot vanish in the interior: an interior extremum
of g′ has g″=0. At a zero endpoint e one has λ−|g′(s)| asymptotic to
m|s−e| by the one-sided derivative, so the stated condition gives
h comparable to |s−e|. Near each such endpoint the middle half of
every interval carries a fixed fraction of its h-integral, by
comparison with a linear function. Elsewhere use compactness and
positivity. This supplies the local secant balance required there,
also after swapping axes. Concavity of ω makes ω(t)/t nonincreasing
in t, so the two alternatives exhaust the moduli.

## 2. Exactly which cubics suffice?

Consider the strict tests Y < Q_j(X) with

    Q_j(X) = −β_j² X³ + β_j X² + c_j X + d_j,    0 < β_j < 1.    (1)

All coefficients c_j,d_j and finite row sites are free. We need
only this **single fixed coefficient restriction**
(the pair of leading coefficients lies on a parabola).
Indeed the hard columns in [38jl](../../../notes/38jl_recursive_realization_by_full_cubics.md)
and [38jn §2](../../../notes/38jn_formal_proof_and_second_moment_for_full_2b.md)
are P_j(x)=−C_j x³−a_j x²+b_j x−κ b_j² with all b_j,κ positive,
κ common, and x>0. For any B_* > max b_j put

    z = 1/x,    X = κ B_* z,    Y = κ² B_* z³ y.

Now y<P_j(x) is exactly (1), with β_j=b_j/B_*,
c_j=−κ a_j and d_j=−κ² B_* C_j. The row map is injective.
Crucially, subtracting x³ from all columns and heights, then
making isolated copies via P(x) ↦ r² P(x/r) as in 38jn §5,
keeps the **same κ**: b_j becomes r b_j, the constant becomes
−κ(r b_j)². Normalize once after all copies are made.
This also applies to [38jo §§2–3](../../../notes/38jo_transposed_tables_and_sharp_dual_nets.md),
which uses the same tables before transposition. Small-parameter
singletons, if needed, are supplied by copies of the one-point
table x=1, y=−2, P(x)=−x³−x²+x−1/2. Thus realizing arbitrary
finite strict (1) suffices for both lower bounds. This step does
not assume all free cubic tables can be realized by (1).

## 3. An analytic staircase away from one endpoint

Let F(u)=sqrt(1−u), 0≤u<1. We will place scaled copies of

    −F″(u) = 1/[4(1−u)^(3/2)]

into the curvature deficit. Fix an arbitrary target seminorm ε>0
(unrelated to the net threshold). For integers i≥2 and r≥0 put

    q_i(r) = 1/i + (2−r + sqrt((2−r)²+i^(−2)))/2,
    P_i(r) = [(2r)^i/(1+(2r)^i)] / [4 q_i(r)^(3/2)].

The analytic functions P_i increase from zero, are at most i^(3/2)/4,
and have Lipschitz constant ≤C i^(5/2) with an absolute C: q_i≥1/i,
|q_i′|≤1 and the gate derivative is bounded by 2i. On 0≤r≤1/4
their derivatives are O(i 2^(−i)), by the same differentiation
and q_i bounded below there. On every [1,1+u_*] with u_*<1,

    P_i(1+u) → −F″(u) uniformly.                                (2)

Choose positive t_i recursively as small as necessary, with

    t_i ≤ 2^(−i²),    t_(i+1) ≤ t_i²,
    C i^(7/2) t_i ≤ ε 2^(−i−1) ω(t_i),

enlarging C to cover both estimates above. This is possible because
ω(t)/t→∞. Set δ_i=i t_i, and on a sufficiently short interval prescribe

    g(0)=0,   g′(0)=−λ,   g″(s)=m−Σ_{i≥2} δ_i P_i(s/t_i).        (3)

The sum converges uniformly. A summand has increment at distance h
at most C i^(7/2)t_i min(1,h/t_i) ≤ ε 2^(−i−1) ω(h), by concavity
and monotonicity. This proves the modulus bound. The sum is strictly
increasing from zero. By shortening the interval, m/2≤g″≤m and
−λ≤g′<0. Each derivative of a summand (first derivative in s)
has sup norm O(i^(7/2)) and L¹ norm O(i^(5/2)t_i), by monotonicity.
Interpolation and summation place the weak derivative in L^p.

For real analyticity, near a fixed s₀>0 use the complex disk of
radius s₀/4. For all large i, r=s/t_i is uniformly large there.
In the radical use (r−2) times the power-series branch of
sqrt(1+i^(−2)/(r−2)²) at 1 (i is an integer index throughout).
Then q_i=1/i+O(i^(−2)/|r|), so the inverse power has a holomorphic
branch bounded by O(i^(3/2)); the gate is bounded too. The series
converges normally, and the finitely many other terms only require
shrinking the disk.

Write t=t_i, δ=δ_i. On s=t(1+u) with 0≤u≤u_*<1, we have

    m−g″(s) = δ (−F″(u)+o(1)),    g′(s)=−λ+O(t).               (4)

Indeed earlier indices j<i contribute O(t Σ j²2^(−j))=O(t)=o(δ),
since s/t_j≤1/4 for large i. Later indices give
O(Σ_{j>i} j^(5/2)t_j)=o(δ). This proves (4) by (2).
In particular the law is chosen **before** the finite table; every
compact subinterval of [0,1) works along the same shrinking scales.

## 4. Transfer by the second and third coefficients of an upper arc

For shape s, translate its upper arc to give it any specified height
and slope w at x=0. Define

    A=e^(2s−2g/3),   B=e^(−2s−2g/3),   U=−B′/A′,
    L=A w²+B,       G(s,w)=−L^(3/2)/2,    J(s,w)=w A L²/2.

G,J are the coefficients of x²,x³ by direct differentiation
of the ellipse graph. The following derivatives are with respect
to s at **fixed** w:

    G_s=−D(w²−U),        D=(3/4)sqrt(L) A′,
    G_ss=−D_s(w²−U)+D U′,
    U′=−E(6−2g′²/3−g″),   E=6U/(9−g′²).                       (5)

Let w₀=sqrt(U(0))=sqrt((3−λ)/(3+λ)). Subscript 0 on quantities
denotes (s,w)=(0,w₀). Both C₀=D₀ E₀ and H=J_s(0,w₀)=
w₀ A′(0)L₀²/2 are positive, since L_s vanishes there.
Choose a **common** positive slope w for the patch by

    w² = U(t) − E₀ δ t F′(0),    F′(0)=−1/2.

By (4), the parenthesis in U′ is δ(−F″(u)+o(1)), using t=o(δ).
Thus w²−U(s)=O(δt) and D_s stays bounded. At s=t,
G_s=C₀δt(F′(0)+o(1)); on the whole compact u-window,
G_ss=C₀δ(F″(u)+o(1)). Integrating twice and using continuity of J_s
gives, uniformly,

    G(t(1+u),w) = G(t,w) + C₀ δ t² [F(u)−1+o(1)],
    J(t(1+u),w) = J(t,w) + H t [u+o(1)].                       (6)

This slope adjustment is essential: matching the second derivative
in u alone would leave a spurious linear term in the coefficient of X².

Given any finite strict table (1), set u_j=1−β_j², so F(u_j)=β_j,
and choose u_*<1 containing all u_j in [0,u_*]. Write

    ℓ=(C₀/H) δ t,    W=H t ℓ³.

At shape s_j=t(1+u_j) prescribe height W d_j and slope
w_j=w+H t ℓ² c_j at zero. Map each row (X,Y) to

    x=ℓ X,
    y=w x + [G(t,w)−H t ℓ] x² + [J(t,w)+H t] x³ + W Y.

This map is injective. If f_j is the resulting graph, (6) gives

    [f_j(x)−y]/W = −β_j² X³ + β_j X² + c_j X + d_j − Y + o(1).

Indeed C₀δt²=H t ℓ. Changing w to w_j in G,J costs O(tℓ²)
in each coefficient, hence o(W) in value. The fourth derivative
in x is uniformly bounded near the limiting upper-circle contact;
the Taylor error O(ℓ⁴)=o(W) since ℓ/t→0. No fourth derivative
of g is needed. All signs therefore hold for large i. The lower
branches stay strictly below all sites and the centers converge
to the same point, an interior point of all the chosen ellipses
for large i. Distinct columns needed for the dual are distinct on
the unsampled table of 38jo, or can be separated by tiny translations
preserving every strict sign. This proves the transfer and the theorem,
using the bounded-bucket upper bounds of [38jv](../../../notes/38jv_formal_sharp_bound_in_every_fixed_ellipse_bucket.md)
and [38jo](../../../notes/38jo_transposed_tables_and_sharp_dual_nets.md).

## 5. Scope and checks

The public [Cao–Xiao–Zhao preprint](https://arxiv.org/abs/2612.15139)
gives background on the unrestricted ellipse and ball problems.
The hard-table and bounded-bucket inputs above are repository results,
not claims attributed to that preprint. This result concerns the
curvature-class endpoint for one prescribed scale per aspect; it does
not resolve large-palette growth or free simultaneous 3D samples.

Run `python3 -B endpoint-transfer-check.py | diff -u DICHOTOMY-CHECK.txt -`
with assertions enabled. The finite test uses a single exact model
patch of the limiting profile, not a discretization of the infinite
series (3). It checks the reciprocal/copy identities and certifies
actual signs by enclosing the implicit ellipse tests with outward
integer rounding. It is a check of the geometric transfer, not a Lean
proof or a numerical estimate of a superlinear asymptotic ratio.

In the finite model λ=21/25, t=2⁻¹²⁸, δ=2⁻⁵⁶. Replace the sum in
(3) by δ times the continuous profile r/4 for r=s/t≤1 and
1/[4(2−r)^(3/2)] for 1≤r≤2−(1/512)². Thus g″ stays between m/2
and m and all selected parameters are covered. At r=2−β² the
first and second primitives of the latter profile from 1 are
1/(2β)−1/2 and 1−β−(1−β²)/2. All these inputs are rational.
The check uses the full implicit equation, multiplying its signed
inside residual by sqrt(a²w_j²+b²)/(2W) to express the result
in table units (a,b are the actual semiaxes). It certifies all
2,412 signs and relative gap errors below 2⁻²⁰ on these examples;
omitting the common tilt flips 177 of 360 alternating-pair signs.
The three scaled blocks in the first control test coefficient
scaling and the reciprocal map, not asymptotic isolation of copies.
