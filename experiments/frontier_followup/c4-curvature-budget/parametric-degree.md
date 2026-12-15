# A cubic/quartic transition for polynomially parametrized ellipse laws

A polynomial graph and a polynomially parametrized graph have very
different behavior here. The first parametric degrees supporting the
full critical loss are **(2,4) and (4,2)**. Even two cubic coordinates
are insufficient. For the upper bound there is **no lower bound on
the speed of the log-aspect parameter**, even at the endpoints.
For the lower bound there is no shrinking-domain qualification.

## Result

Use [the critical-rate note](critical-rate.md). In particular, fix
0<λ<3, m=6−2λ²/3, 0≤γ≤m, 0≤L≤∞, R≥2. The semiaxes are
exp(g(s)±s) on an interval of length at most one, with
|g′|≤λ, |g″|≤m−γ and Lip(g″)≤L. For L=∞ only C^{1,1} with the
second derivative constraint almost everywhere is needed. Consider
translates with at most S distinct aspect ratios and centers on at
most T axis-parallel lines (both caps optional, otherwise ∞). Use the
same primal and dual strong 1/R-nets: select input points hitting all
heavy ellipses, or select input ellipses covering all deep planar
points. Set

    B = 1+min{1/γ,L},     V = min{B,R,S,T},     1/0 = ∞.

Impose that the graph (s,g(s)) has a polynomial parametrization
(P(u),Q(u)) of coordinate degrees at most (a,b), a,b positive
integers. The parameter runs over an interval with P strictly
monotone onto the s-interval. This allows stationary parameter
values. The two worst minimum sizes are

    Θ_λ(R [1+α(X)]) primal,      Θ_λ(R log(2+α(X))) dual,

where α is the inverse Ackermann function in the linked note and

    min(a,b)=1:                        X = min{V,1+max(a,b)};
    min(a,b)≥2 and max(a,b)≤3:          X = 1;
    min(a,b)≥2 and max(a,b)≥4:          X = V.

The orders hold also on the single fixed interval
[0,b₀], b₀=min{1/2,λ/(2m)}. In the last line the lower examples are
real analytic on a neighborhood of this interval and have an
**implicit equation of total degree four**. This improves the
fixed-interval degree eight in [the algebraic note](algebraic-rate.md).
For finite B a single law per degree and regularity budget works at
all R,S,T. We take a supremum over laws, not a superlinear limit
for one fixed analytic law.

We also show that implicit **conics** have uniform linear nets.
This does *not* classify implicit cubics; a polynomial parametrization
of degree three is more restrictive than an implicit cubic.

## 1. Detecting a near-parabola without dividing by the speed

As in [the curvature-budget argument](README.md), put

    h = 6−2(g′)²/3−g″ = (m−g″)+(2/3)(λ²−g′²).

This nonnegative function is bounded by 12. On each subinterval I
of positive length consider the inequality

    ess sup_I h ≤ D mean_I h.                                  (1)

With D≥1, (1) gives both intrinsic secant weights ≥c_λ/D. Indeed,
discarding the first and last fractions 1/(4D) removes at most
half the integral of h. For the intrinsic variable U, −U′ is h times
a factor bounded above and below, and its averaging density A′
has the same comparability on the normalized chart. Each unit of
drop in the retained part therefore contributes at least c_λ/D
of its size to each endpoint-to-average gap. If h vanishes almost
everywhere, split the weights evenly. Estimates on all intervals
shorter than a fixed λ-dependent length suffice. Swapping axes
just reflects the law and h. By §§1–3 of the critical-rate note,
constant D gives linear nets and D polynomial in d≥1 allows
replacing V in the upper bounds by min{V,1+d}.

Assume a,b≤3. Restrict the parameter to the preimage of I=[s₀,s₀+l]
and rescale it affinely to [0,1], reversing it if necessary. Set

    X(u) = (P(u)−s₀)/l,
    Y(u) = [Q(u)−g(s₀)−g′(s₀)l X(u)]/(m l²),
    e = mean_I h / m.

Here X,Y are cubics or lower, X increasing from 0 to 1. Integrating
0≤m−g″≤h twice, **in s**, gives

    sup_[0,1] |2Y−X²| ≤ 2e.                                    (2)

For e≥2^(−64), (1) holds with D=12·2^64/m. Otherwise (2) forces
X′ between 9/10 and 11/10, as follows. For a polynomial of degree
≤d on [0,1], each coefficient is bounded by the supremum norm
times (2d)^d 2^d/d!, by Lagrange interpolation at j/d: the cardinal
numerators are products of d factors du−k, each of coefficient
one-norm ≤2d, and the absolute denominators are j!(d−j)!.

Write X=A u+C u²+F u³. Thus |A|≤288. Reading degrees six and four
of 2Y−X² gives

    F² ≤ 2^20 e,      |C²+2AF| ≤ 2^20 e.

Hence |F|≤2^(−22), |C|≤1/64, and |X′−1|≤3|C|+4|F|<1/10 by
A+C+F=1. This is where a quartic coordinate could absorb the
degree-four coefficient and invalidate the inference.

Now, and only now, divide by the speed. In this parameter,

    h(P) (P′)³ = 6(P′)³ − (2/3)(Q′)² P′ − (Q″P′−Q′P″)

is a nonnegative polynomial of degree at most six. The ratio of
maximum to mean of any nonnegative degree-n polynomial on [0,1]
is O((1+n)³), by the derivative bound in
[the algebraic note §1](algebraic-rate.md) and a one-sided interval
at a maximum. Since P′/l=X′ is bounded above and below, removing the
factor and changing measure from du to ds/l costs a constant. This
proves (1) even as the original interval and speed degenerate.

### One linear coordinate

If a=1 this is [the polynomial-graph theorem](algebraic-rate.md).
Suppose b=1, a=d. A constant g is harmless; otherwise s=p(g) for
a polynomial p of degree ≤d. Work on intervals of length at most
λ/(4m). If |g′|≤3λ/4 throughout, then h≥(2/3)(7λ²/16). Otherwise
|g′|≥λ/2 everywhere by the Lipschitz bound m. In the latter case
1/λ≤|p′|≤2/λ, and

    h(p(y)) p′(y)³ = 6p′(y)³ − (2/3)p′(y) + p″(y),     y=g(s).

After the common sign adjustment this is a nonnegative polynomial
of degree ≤3d. The same maximum-to-mean argument gives (1) with
D=O_λ((1+d)³). This proves the remaining nontrivial upper bound.

## 2. Implicit conics also have uniform balance

Suppose the graph lies on a nonzero real polynomial equation of
total degree at most two. Affine graphs are immediate. A union
of lines cannot give a nonaffine C¹ graph. Otherwise, away from
endpoints, the graph is a quadratic polynomial, an affine function
plus a constant over a linear function, or an affine function plus
a signed square root of a quadratic, by solving the equation in g.
A simple discriminant zero is incompatible with bounded slope,
and a double one reduces to lines. Linear denominators cannot
vanish on the graph without reducibility.

Thus either g″≤0, giving h≥m, or

    g″ = m D(s)^(−3/2),      D≥1 a polynomial of degree ≤2.

Indeed the second derivative of a square root of a quadratic has
constant numerator over its three-halves power, and for a linear
denominator use its square. Positive constants can be absorbed in D.
Let Z=max_I(D−1). A constant fraction of I has D−1≥Z/2 by the
same polynomial derivative estimate. Therefore

    mean_I h ≥ c m min(Z,1),      sup_I (m−g″) ≤ C m min(Z,1).

If Z≥1 this suffices. Otherwise g″≥m/3. Write q=λ−|g′|. On
the middle half of I, q≥m|I|/12 by integrating toward both
ends of I, and q≥min_I q. Also max_I q≤min_I q+m|I|. Since the
other term of h is between (2/3)λ q and (4/3)λ q, its supremum
is controlled by the mean too. This proves (1).

## 3. Two quartic laws on a fixed interval

Use the size and replication inputs of
[the critical-rate note §4](critical-rate.md). For large B<∞ put

    i=floor((B−1)^(1/12)),   t=i^(−8),    δ=i^(−4),   ε=i^(−2),
    μ=m−γ,    γ≤i^(−12),    L≥i^12.

For B=∞ take i sufficiently large after choosing the finite table.
For 0≤v≤b₀ define

    K(v)=μv²/2 + δ t² [sqrt(v/t+ε)−sqrt(ε)−iv/(2t)].
    (s,g)=(v,−λv+K(v))                    direct,
    (s,g)=(v+K(v)/λ,−λv)                  inverse.

Use each graph up to s=b₀. The square-root singularity is
**outside** the fixed interval, on its left. Both laws admit
polynomial parameters r=sqrt(v/t+ε), v=t(r²−ε). Their degree
pairs are (2,4) and (4,2), respectively. Isolating the radical
and squaring gives an implicit quartic in (s,g), since v and K
are linear combinations of s,g. Both laws are analytic by positive
speed and the analytic inverse function theorem.

Here K(0)=K′(0)=0 and

    m/2 ≤ K″(v) = μ−δ/[4(v/t+ε)^(3/2)] ≤ μ,
    |K‴| ≤ 3 δ ε^(−5/2)/(8t) = 3i⁹/8

for large i. Directly, −λ≤g′≤−λ/2 and g″=K″. In the inverse
case p(v)=v+K(v)/λ has 1≤p′≤3/2; hence p(b₀)≥b₀, and

    g′=−λ/p′,    g″=K″/(p′)³,    |g‴|≤3i⁹/8+3m²/λ.

Both meet all budgets, including L. It remains to check the
orientation: using the positive contact slope of the earlier note
with this new left-end singularity would give the wrong cubic sign.

## 4. Transfer with a negative contact slope

Use the strict table

    Y < −β_j² X³ + β_j X² + c_j X + d_j,        0<β_j<1.

As in [the dyadic note §2](endpoint-dyadic.md) and the critical-rate
note §4, take M bounding the magnitudes, reciprocal strict gaps,
reciprocals 1/β_j, column count and eight times the selectable
vertex count N. For sufficiently large α(V) we may take M^100≤i
and M≤V, reaching table length parameter l of order α(V) primal
or log(2+α(V)) dual. This follows there by choosing the recursion
depth a fixed number of Ackermann levels below α(V). We use the
full table before half-sampling.

For M^(−2)≤z≤1 put v=t(z−ε), so v≥0 and the square-root term
is **exactly** F(z)=sqrt(z). Let s=s(v), and let s_* denote the
shape at z=1. Uniformly in both constructions,

    s=O(t),   ds/dv=1+O_λ(t),   d²s/dv²=O_λ(1),
    g′=−λ+O_λ(t),    h=δ[−F″(z)+O_λ(i^(−4))].                  (3)

Indeed changing K″ to K″/(p′)³ costs O_λ(t), and
(t+γ)/δ=O(i^(−4)). Use the intrinsic A,Z,U and arc coefficients
of [the endpoint note §4](endpoint-dichotomy.md), with Z denoting
its B variable:

    A=exp(2s−2g/3),    Z=exp(−2s−2g/3),    U=−Z′/A′,
    L_w=A w²+Z,    G=−L_w^(3/2)/2,    J=w A L_w²/2,
    D=(3/4)sqrt(L_w) A′,    E=6U/(9−g′²).

The slope w₀=−sqrt(U(0)) is now **negative**. At (0,w₀) let
C₀=D₀ E₀ and H=−J_s(0,w₀)=−w₀ A′(0) L₀²/2, both positive.
Use a common negative w with

    w²=U(s_*)−E₀δt/2.

Here w=w₀+O_λ(t), and at fixed slope G_s=−D(w²−U), U′=−Eh.
By (3), |w²−U|=O_λ(δ t M³); D_s is bounded. Since D,E are
within O_λ(t) of their initial values, the chain rule gives

    G_v(v_*,w)=C₀ δ t [1/2+O_λ(t)],
    G_vv=C₀ δ [F″(z)+O_λ(i^(−4)+t M³)],    J_v=−H+O_λ(t).

The extra chain-rule term G_s d²s/dv² is O_λ(δ t M³).
Thus with a star meaning evaluation at (s_*,w), integrating gives

    G=G_*+C₀ δ t² [sqrt(z)−1+O_λ(i^(−4)+t M³)],
    J=J_*+H t [1−z+O_λ(t)].

Set ℓ=(C₀/H)δ t and W=H t ℓ³. At z_j=β_j² translate the
ellipse to have height Wd_j and slope w+H t ℓ² c_j at zero.
Use physical rows

    x=ℓ X,     y=w x+(G_*−H t ℓ)x²+(J_*+H t)x³+W Y.

The graph-minus-row gap divided by W equals the target cubic-minus-Y
gap up to

    O_λ((i^(−4)+t M³) M³ + ℓ M³ + ℓ² M⁴ + δ M⁴) = o(1/M).

The last three terms are the two slope perturbation errors and
the uniform fourth-order Taylor remainder, exactly as in the
critical-rate note. All contacts stay near the limiting regular
upper arc, so lower arcs are below the rows, and the absolute
implicit residual is Ω_λ(W/M) as well. This proves strict transfer
on both quartics.

Use floor(Rl/(8N)) vertically separated copies of the retained
subset as in that note, with no new ratios or center abscissae.
The missed query in one copy has ≥l/4 retained vertices against
threshold ≤l/8. This costs Ω(Rl) and respects S,T. For bounded
α(V) use ceil(R)−1 isolated translates on one center line, legal
on the same law (or use a constant law for small B).

## 5. Matching the degree rate for one affine coordinate

For a=1 use the polynomial lower bound already proved in
[the critical-rate note §5](critical-rate.md). For b=1, d=a,
make the following change to the inverse construction. Take

    i = floor(min{B−1,d−2}^(1/128)),        n=i^128

in the nontrivial regime and use the table budget min{V,1+d}.
Again M^100≤i after the same fixed Ackermann-level slack. On [0,b₀]
replace K″ by its degree-n Bernstein polynomial, integrating twice
with zero initial data to obtain K̂. Its second derivative lies
in [m/2,μ], and its third is bounded by 3i⁹/8 by the consecutive
grid difference formula. Hence all inverse-graph bounds in §3 still
hold. Now p̂=v+K̂/λ has degree ≤d, while g=−λv is affine.

The binomial variance estimate in the cited §5 gives

    sup |K̂−K| ≤ (3i⁹/8) b₀³/(4 sqrt(n)) = O_λ(i^(−55)).

Since p̂′≥1, at a **fixed physical s** in [0,b₀] the error in
−λ p̂^(−1)(s) is at most this same bound, by evaluating p̂ at
p^(−1)(s). Keep all sites, centers and s values. The common dilation
per shape therefore changes the normalized implicit threshold by
O_λ(i^(−55)), negligible against W/M since W is a positive
λ-dependent constant times i^(−44). The same strict tests and
copies give the claimed lower order.

## Evidence and scope

The [Cao–Xiao–Zhao preprint](https://arxiv.org/abs/2612.15139)
provides the geometric background and
[Nivasch](https://arxiv.org/abs/0807.0484) provides classical
order-three sequence results. The quantitative hard tables and
chart-to-net arguments are repository inputs, not ascribed to either
source. The transition here is about a *single polynomial parameter*
for the pair of **log** coordinates, not rational parameters,
piecewise curves of unbounded complexity, or unrestricted balls.

Run from this directory with assertions enabled:

    python3 -B parametric-degree-check.py | diff -u PARAMETRIC-CHECK.txt -

The check uses the interval primitives and rows from the endpoint
test but constructs both new laws independently. It verifies the
interpolation estimates, the quartic identities and full implicit
strict signs, tests the incorrect positive-slope orientation, and
checks robustness to the Bernstein error bound without generating
a gigantic polynomial. These are finite controls, not a formal
verification or a numerical estimate of inverse Ackermann growth.
