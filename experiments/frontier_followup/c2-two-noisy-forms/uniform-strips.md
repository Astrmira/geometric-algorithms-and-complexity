# Past power 5/2: curved strips for moving Darboux pairs

In the [two-equation model](README.md) take N labels on the unit
S³, affine tests with linear norm ≤1 and absolute margin ≥γ at all
labels, 0<γ≤1, and two orthonormal quadratic restrictions (any fixed
Euclidean coefficient convention). Write δ for the maximum absolute
residual of either equation on the labels.

**Theorem.** For each fixed p>17/7 and K>0, uniformly over moving
pairs and all thresholds N/R, R≥2, the minimum strong-net cost obeys

    δ ≤ K γ^p    ⇒    τ ≤ C_{K,p} min(N, R [1+α(R)]).

Here α is the inverse Ackermann function as in the
[ruled-surface theorem](ruled-surfaces.md). In particular p=2.44
works. This improves [the previous exponent 5/2](uniform-middle.md).
For an arbitrary nonnegative budget b(γ) that is O(γ^p) for some
such fixed p but not O(γ³), the worst order over all margins and
finite inputs is therefore Θ(R α(R)), by the
[fixed scroll](guarded-scroll.md). The [uniform cubic](uniform-three.md)
and [rank-one lower example](rank-one-normal.md) still give respectively
linear order for O(γ³) and full logarithmic order for budgets not
O(γ²). No conclusion at the new endpoint 17/7, optimality of that
exponent, or general short-coordinate C2 is claimed.

In the two remaining scale regimes, approximating the *whole*
surface by tangent lines is too expensive in the previous argument.
Instead, the parameter values where a test can both cut a fiber
and fail vertical monotonicity lie in boundedly many short intervals.
Each short strip can be projected onto its **own** 3-flat. The
[exceptional-strip criterion](exceptional-strips.md) explains why
this suffices even if these strips contain many labels.

## 1. Imported geometry and the two scale regimes

It suffices to use rational p=5/2−ε with 0<ε<1/14, by monotonicity
and density. We use [uniform-middle](uniform-middle.md), denoted M,
and its sources [A](uniform-seven-halves.md) and
[B](uniform-three.md). To the covering pieces of M §1 add the
patches of [exceptional-strips §§1,4](exceptional-strips.md) with
O(γ) errors. This is still a first-order menu for fixed formats
and bounds. In particular it is enough to require positive parameters
B₀≥1, κ,σ and 0<l≤1, the uniform derivative bounds of that note with
B₀ in place of B and κ B₀²/σ≤l³/100, and a K'γ slab for **every**
subinterval of length ≤l. No tiling, sample or net is quantified.
Diameters, derivatives, graph conditions and slabs are all field
formulas. A bounded cover implies the theorem by applying the stated
payment rules with the absolute threshold divided by the bounded
number of pieces.

If the cover fails take the escaping point in the same relative
Hahn extension as in A §2, over a base k containing γ and the
actual equations. Use M §1 notation with m the smaller effective
normal scale, but write m₀=min(s²,m), e=√E and Δ=Kγ^p. Thus in
the chart H=(1,t,L,y,z), L=t²+y²+z², the normalized variables are

    X=(1,t/s,L/s²,Y/u,Z/v),   s²,u,v,m≫γ,   v≤u=o(s),   s=o(1),
    m=min(u/‖Y‖,v/‖Z‖),       (y,z)=a₀+b₀ t+c₀ L+T(Y,Z).

The rows Y,Z and inverse substitution are over k, T and T⁻¹ are
bounded, |c₀|=o(1/s), ‖Y‖,‖Z‖=O(1/s). We use ≫ for infinite
ratio. The k-conjugates in A have residues
(1,b,b²,b^P,b^Q), with five distinct exponents, for b in a real
open neighborhood of 1. They all escape.

The normalized residual Δ/m₀² is infinitesimal since p>2. Thus the
rank alternatives and fitted-minor estimates of A §§3–4 apply,
including the bounds of M (2) **before** requiring h small:

    u/s=O(e),    e=O(1),      h²=A₀/e²,
    A₀=Δ [ s^(−4) + 1/(s²m) + e/m² ] = o(1).                       (1)

Here A₀ bounds the residuals in the normalized equations up to
constants. If m₀ h=O(γ), then h=o(1), and the graph extraction
of A §5 and variable-slab rule of B as in M §2 contradict escape.
In particular e=1 is excluded. We are in cone C or scroll S.
At fixed normalized parameter T₁=t/s use w for the free one of
the last two coordinates and d for the dependent one, as in M §3.
Solving the chart and first extra equation for L/s²,d at fixed
T₁,w costs O(u A₀) in physical position. Along that branch the
physical second w derivative is O(u e). Hence, if u A₀=O(γ),
we must have

    u e ≫ γ,       u A₀/e ≫ γ.                                      (2)

Indeed otherwise use the tangent line at w=0 for the first
inequality, or at the center of A §5 if h=o(1) for the second,
exactly as in M §§3–4; when h is not infinitesimal the second
estimate also implies the first tangent suffices. The choice is
a k-semialgebraic ruled family. Irrespective of u A₀, escape
implies u A₀/e ≫ γ, since e=O(1).

For positive magnitudes X write [X] for their real power relative
to γ: the cut in rational r defined by X≤γ^r, taking the supremum.
We only use finite powers (or +∞ for smaller than all powers,
including zero). Products add powers, sums of positive terms
take the smaller one, and a strict power gap implies an infinite
ratio in the opposite direction. Equality of powers need **not**
mean a bounded ratio. Set

    a=[s],  b=[m],  c=[u],  q=[v],  f=[e],
    r=max(2a,b),       D=max(4a,2a+b,2b−f).

These are distinct uses of a,b from the conjugacy parameter.
We have 0≤a≤1/2, c≤q≤b≤1, q≥b−a and 0≤f≤c−a. The two necessary
conditions m₀h≫γ and u A₀/e≫γ give

    2f+D−2r ≥ 1/2−ε,        D+f−c ≥ 3/2−ε.                          (3)

In particular f≥1/4−ε/2 since D≤2r, and c≥1/2−ε by M (3),
m₀²h²=O(Δ/u). We distinguish:

**I.** If D=4a or D=2a+b, then D+f−c≤max(3a,a+b), so
a≥1/2−ε, and c≥a+f≥3/4−3ε/2. Thus

    [u A₀]=c+p−D ≥ 5/4−5ε/2 > 1.

**II.** Otherwise D=2b−f. Then 2b−c≥3/2−ε, so b≥1−ε.
By (3) and r≥b we get f≥1/2−ε. Hence
[u A₀]≥3/2−3ε>1. We can now use both parts of (2), so c+f≤1,
a≤c−f≤2ε and

    q ≥ b−a ≥ 1−2ε.                                                  (4)

Indeed b≥(3/2−ε+c)/2 and a≤c−f give
1−b+a≤1/4+ε/2+c/2−f≤2ε. In particular v is much smaller than u.

In both cases projecting onto the two-equation branch costs o(γ).
Below we construct a patch containing that projected point, possibly
at a different generic conjugate. Choose rational z with

    ε < z < (1/4−ε/2)/3,

possible precisely for ε<1/14. Use strip powers j=z in I and j=2z
in II. Then 3j<f in both cases.

## 2. Implicit patches in the analytic scales

For this section use the normalized variables, possibly not over k.
Write D₀=L/s², write d=d(T₁,w), D₀=D₀(T₁,w) on the implicit branch,
and set X*=(1,T₁,D₀,d,w), permuting the two last coordinates as
needed. We work near a fixed positive real value of T₁ close to 1.
The limiting equations are D₀=T₁² and, with rows permuted as in A,

    C: d=T₁³ or 1/T₁,          S: d=T₁ w or w/T₁.

The actual equations are the chart and F₁ of A, each over k up to
scalar before variable scaling. In the chart D₀=T₁²+|n|² the
linear vector n=(y,z)/s has infinitesimal coefficients with final
columns of sizes O(u/s),O(v/s). In F₁ all coefficients involving
two of d,w are O(e), by A §4(ii).

The branch exists over a fixed real T₁ neighborhood and even for
|w|≤W where W=γ^(−4η), with η>0 arbitrarily small rational and
4η<f. To see this put w=W w', d=W d', divide F₁ by W and leave
the chart unchanged. On the compact limiting box |w'|≤1 the same
model holds for S with w',d'; for C the limit is d'=0. Indeed
W e=o(1). Both implicit Jacobians in D₀,d' are units throughout.
The ordinary parameter-dependent implicit function theorem, with
a finite box cover of the limiting graph and local uniqueness,
gives the branch by transfer. At bounded w it agrees with M §3
by local uniqueness in the enlarged box.

In the enlarged variables the coefficients of the last two columns
of n and the two-last-variable coefficients of F₁/W are O(W e).
The derivative argument of M §3 now gives
D₀_{w'w'}=O((W e)²), d'_{w'w'}=O(W e), D₀_{w'}=O(W e).
Thus in the original normalization

    ‖X*_{ww}‖=O(e),        |D₀_w|=O(e)                              (5)

throughout. In detail the chart first derivative absorbs its
infinitesimal D₀ coefficient. The chart Hessian on the tangent is
O((W e)²), that of the other equation O(W e); the D₀ row of the
inverse Jacobian has d' entry O(W e). Undo the scaling.

At w=0 the bounded-w implicit box gives bounded derivatives of
any fixed order. The vectors U=X*(T₁,0), V=X*_w(T₁,0) and their
T₁ derivatives up to order 3 have a uniformly bounded right inverse
as columns spanning five-space. Indeed in C the first four scalar
functions 1,T₁,T₁²,T₁³ (or 1/T₁ last) have invertible Wronskian,
and V gives the remaining coordinate. In S the first three do so
through order two, and the remaining two come from (T₁,1) or
(1/T₁,1) and its derivative. These are limiting assertions on a
compact positive neighborhood, hence survive transfer.

## 3. When the cheap variable in II is free

In II we want to approximate the coordinate of physical scale v by
an affine function of the others. If this is d, no extra argument
is needed. If it is w, we will invert the vertical derivative
d_w(T₁,0). In S that derivative has nonzero residue. Here we
resolve C with w of scale v, d of scale u.

Let G be the norm of the three coefficients of w times a base
coordinate (1,T₁,D₀) in F₁; g=[G]≥0. On the bounded-w branch we
have

    |d_w| + |d_{T₁ w}| = O(G+e).

Indeed differentiate the two equations with respect to w, then
in T₁; their partial w-derivatives and the T₁ variation of these
along the branch are O(G+e), and the inverse Jacobian and its
derivative are bounded.

We need a better estimate for the w² coefficient: it is
**O(e(G+e))** in F₁. In the fitted matrix of A §4 let A_i be
its two-vector column i. Then F₁=det(A₁,A₃)+O(e²) coefficientwise.
On the w axis A₁ has norm O(e) by A §4(ii). The map A₁ on the
three base coordinates has rank two with a bounded right inverse,
also after base reversal. Comparing the three mixed coefficients
gives det(A₁(base), A₃(w axis))=O(G+e) for all unit base inputs,
so A₃ on that axis has norm O(G+e). Take the determinant there.

Put h₀=max(0,1−c−f)≤2ε. If g>h₀, a tangent line at w=0 suffices.
Here are the details. On a fixed compact w interval containing
0 and the projected point, set B₁=G+e+v/u. Then the chart gives
D₀_w=O((u/s)B₁). Its Hessian along the tangent is O((u/s)²B₁²).
The F₁ Hessian there is O(e B₁): terms with D₀_w cost O(e B₁),
terms involving d_w use the O(e) coefficients, and the w²
term uses the improved bound. Thus

    d_ww=O(e B₁),        D₀_ww=O((u/s)e B₁),

again by the inverse Jacobian. Returning through the inverse
normal substitution and the sphere chart gives a physical first
derivative O(u B₁) and second derivative O(u e B₁), since u=O(e).
The latter is o(γ): c+f+g>1, c+2f≥3/2−3ε>1, and q+f>1 by
(4). This contradicts escape by the k-defined tangent family of
M §4.

Thus g≤h₀≤2ε<f. At w=0, after dividing the partial derivative
F₁,w by G, its residue is a nonzero polynomial in T₁ of degree
≤2: the three base coefficients divided by G have unit norm
and D₀ reduces to T₁². All remaining terms are O(e/G)=o(1).
The chart's partial w derivative is also o(G). Choose a generic
conjugate avoiding those polynomial zeros, so on a fixed smaller
real neighborhood

    |d_w(T₁,0)| ≍ G,         |d_{T₁ w}(T₁,0)|=O(G).                  (6)

Here ≍ means bounded above and below by fixed positive multiples.
In S with w cheap we use (6) with G=1, g=0. With d cheap put
g=0 and only use the upper mixed derivative bound. In every case

    g ≤ max(0,1−c−f),       1−q+g ≤ 3ε.                             (7)

For g=0 use (4); otherwise use q≥b−a, a≤c−f to get
1−q+g≤2−b−2f≤3ε.

## 4. Definable strips and their local flats

We spell out why the analytic scales have not entered the list
of admissible pieces. Let η>0 be sufficiently small rational,
smaller than 1/100 of each positive gap in the strict inequalities
below. Replace s,u,v by k-scales S,U₀,V₀, rational powers of γ
within factors γ^(±η) of the respective scales; this is possible
by the power cut. Write ξ=t/S and ω for the rescaled free
coordinate (unscaled row divided by its new scale). Use the new
five coordinates

    X̃=(1, ξ, L/S², d̃, ω),       |ω|≤B₀=γ^(−2η),

where d̃ is the rescaled dependent coordinate. The actual free
value is interior. The entire requested ω interval lies inside
the enlarged box of §2. Set l=γ^j.

For clarity on definability, at ω=0 choose a regular isolated
solution for L/S²,d̃ by lexicographic index. Continue it as a
regular implicit graph in ω through the entire closed interval.
This is k-semialgebraic wherever it exists. One direct construction
is to quantify the coefficients of a bounded-format formula for
a continuous graph on that interval satisfying the equations and
the regularity condition, starting at the selected value. Such
a graph is unique by local implicit uniqueness and semialgebraic
connectedness of the interval. A fixed format suffices at our
parameter: in the enlarged implicit box the solution is the unique
one in a fixed small tube about the compact limiting graph in
w',d', by the proof of §2. This description over the extension
field uses only boundedly many real parameters and the rescalings,
which may serve as witnesses to the quantifier. The equations in
ξ,ω after undoing individual overall scalars are over k. The
quantified description therefore defines a graph over k; the
number of isolated start values is uniformly bounded. Locally
in ξ the branch varies smoothly by regularity and compactness,
apart from possible start-index changes. All endpoint, smoothness
and derivative requirements used below are field formulas. Our
ξ is transcendental over k by its new exponent class, hence
cannot be one of finitely many k-semialgebraic endpoints. We
may restrict to an open interval containing it after imposing
the pointwise requirements. In particular the homogeneous
coordinate 1+L is positive, and the physical map from X̃ is
invertible projective by the chart row change.

By (5) one may require κ=γ^(f'−5η), with f' rational within η
of f, for the norm bound on X̃_{ωω}. For the span condition of
[exceptional-strips §4](exceptional-strips.md#4-a-differential-sufficient-condition)
one may require σ=γ^(8η). Indeed the column matrix from §2
changes by a diagonal row scaling and diagonal column scalings;
the inverse factors are at most γ^(−2η) and γ^(−4η) respectively.
Thus κ B₀²/σ=o(l³) by 3j<f. These pointwise requirements,
including uniformity over ω, hold at our ξ. We finish by listing
pointwise inequalities ensuring the flat condition. They too
hold at ξ, and are imposed on the same open interval. Constants
such as 1 in these inequalities are harmless because all power
gaps are strict.

**I.** For the physical chart row L as a function of ξ,ω impose

    l² |L_{ξξ}(ξ,0)| ≤ γ,        B₀ sup_ω |L_ω| ≤ γ.

By §2 and (5) the powers on the left are at least
2a+2j−10η and 2a+f−10η, both >1: a≥1/2−ε, j=z>ε and
f≥1/4−ε/2>3ε. Over any interval of length l approximate L
by its affine Taylor polynomial in ξ at ω=0, with error O(γ).
The row L minus an affine function of t has norm at least one.

**II.** Choose a rational g' within η of g; set J₀=1 if d is
cheap, J₀=γ^(g'+4η) if w is cheap. In the latter case impose
|d̃_ω(ξ,0)|≥J₀, valid by (6). In both cases impose

    (V₀/J₀) l² |d̃_{ξξ}(ξ,0)|       ≤ γ,
    (V₀/J₀) l B₀ |d̃_{ξω}(ξ,0)|    ≤ γ,
    (V₀/J₀) B₀² sup_ω |d̃_{ωω}|    ≤ γ.

The left powers are bounded below, respectively, by

    q−g+2j−20η,          q+j−20η,          q−g+f−20η.

For the middle one use the mixed derivative bound in (6):
the cost of dividing by G cancels here. All three exceed one
for small enough η, by (4),(7), j=2z>2ε and f≥1/2−ε>3ε.
Taylor expand d̃ at (ξ₀,0) to first order on a strip of length
l, first in ω, then the two coefficients in ξ. The error is
O(γ J₀/V₀). If d is cheap, multiply this affine relation by V₀.
If w is cheap, solve the affine relation for ω and multiply by
V₀ instead, losing at most 1/J₀. In either case we have expressed
the cheap unscaled chart row Z to error O(γ) as an affine function
of t and the other normal row Y. The difference row has norm
bounded below by the uniform invertibility of the normal change.

Finally these chart rows, divided by 1+L, are affine spherical
forms. A row of chart norm bounded below with evaluation O(γ)
at even one sphere point has spatial normal bounded below, since
the affine coefficient change is uniformly invertible and its
constant cannot exceed the normal norm by more than O(γ).
Thus each short strip lies in an O(γ) slab in ℝ⁴. This verifies
the remaining hypothesis of the strip criterion over k. The
projected point is o(γ) from the escaping conjugate in physical
space, the final contradiction.

Run `python3 -B uniform_strips.py | diff -u STRIPS-CHECK.txt -`
here. The finite tests check the linear power bounds, limiting
frames, mixed-coefficient mechanism and strip thinning. They do
not constitute formal verification of the proof.
