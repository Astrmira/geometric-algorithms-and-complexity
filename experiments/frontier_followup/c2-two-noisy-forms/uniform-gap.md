# A strict improvement below six, uniform over varying Darboux pairs

Use the [two-equation model](README.md). The N labelled sites on S³
have strict affine tests with linear norm at most one and absolute
score ≥γ on every label, 0<γ≤1. For two orthonormal quadratic
restrictions F,G in a fixed Euclidean coefficient norm, write δ for
the maximum absolute residual over the sites and equations. At
threshold N/R, R≥2, let τ be the minimum size of a strong net.

**Theorem.** There is an absolute ε>0 such that, **even when the pair
varies with the data**,

    δ ≤ γ^(6−ε)    ⇒    τ ≤ C min(N,R).

The improvement over [uniform power six](secants.md) is strict but
**non-numerical**. We neither give a useful value of ε nor identify
the optimum; the [fixed rotating example](guarded-scroll.md) rules
out every power below three. There is no precision restriction and no
claim about general logarithmic-bit C2. The [public unrestricted
ball result](https://arxiv.org/abs/2612.15139v2) does not prove this
restricted theorem.

The key is to prove a *qualitative* statement at scale γ⁶ with
**arbitrary fixed prefactors**, using the limiting cut polynomial of
a degenerating pencil. Semialgebraicity then improves both the residual
and a spatial scale by powers at once. This avoids estimating the
rate of approach to a fourth-power circle in a moving singular frame.

## 1. Only the failure set has to be described semialgebraically

Write X=(x,1), L=‖x‖²−w² and D(P,Q)=Res(L,F,G,P,Q) as in
[the secant proof §§1–3](secants.md). For bounded rows of norm ≤1 put

    e_j(X) = sup |[z^j]D(P,U+zQ)|,     P X = U X = 0,
    h(X)   = max_{0≤j≤4} γ^j e_j(X).

When D is nonzero take coefficient norm one. Neither scaling D nor
changing the basis of the pencil affects the following failure test.
Fix a small absolute η>0 so that the fixed-frame projection argument
in that proof moves each successful site by <γ/2 onto a bounded number
of bounded-format one-parameter graphs. A site **fails** if

    h(X)=0   or   e_0(X)>η h(X).

Thus all sites fail when D is identically zero. Successes cost O(R)
by strides on the graphs. A slab (distance ≤γ/4 from a real affine
3-flat in ℝ⁴) also costs O(R), by projection and
[linear halfspace nets](https://arxiv.org/abs/1410.3154).

For later use recall two estimates in the proof there:

* For D nonzero, at sites X,Y with chord distance d>0,

      max(h(X),h(Y)) ≥ c min(d⁸, γ⁴ d⁴).                            (1)

* Suppose the pairs converge to an independent pair. If it has no
  common factor then D stays nonzero and e₀=O(δ) on residual-δ
  sites. With a common factor, the normalization recalled below gives
  e₀=O(δ/T) for 0<T and δ≤T, along the extracted subsequence.

We prove there is **one fixed integer M** with the following property:
for every fixed 0<λ≤1, for all sufficiently small γ (depending on λ)
and **all** orthonormal pairs, every failing site on S³ satisfying

    max(|F(X)|, |G(X)|) ≤ γ⁶/λ

belongs to the union of at most M slabs and M chord balls of radius
λ centered on S³. The covering is simultaneous for the continuum of
such sites, not just for a finite sample.

Work along any sequence γ→0 for fixed λ, passing to subsequences
throughout. All O constants in this qualitative argument may depend
on λ and the subsequence; M may not. Without a common factor in the
limit, (1) gives failure diameter tending to zero: at a failure
h≤e₀/η=O(γ⁶). So one ball suffices.

## 2. The shared-factor normalization and two easy scales

Use [the conditioning argument, §3](README.md). In the quotient by
L, after uniformly bounded nonsingular basis changes along the
subsequence, write the actual generators

    F=H(κH+U)+f,     G=HB+g,
    T=max(‖f‖, ‖U‖ ‖g‖, ‖g‖²).

Here H,B,U are linear forms, H of norm one, U perpendicular to H,B,
and f,g quadratic restrictions tending to zero. H,B,κH+U converge
to H₀,B₀,A₀ respectively with H₀,B₀ independent and A₀,B₀
independent. κ has a finite limit. Also f is perpendicular to the
linear multiples of H and g to the sum of the spaces of linear
multiples of H and B. Recall why the residual estimate applies:
the quartic

    K = B²F − (κBH+BU−κg)G = B²f − BUg + κg²                    (2)

has norm O(T); for T>0 any subsequential limit K₀ of K/T is
nonzero modulo (L,H₀), by the two domain arguments in that proof.
The unnormalized D has norm at least a constant times T², and
changing the generators by O(δ) for δ≤T changes it by O(δ T).
Subtracting their values at X times w² gives the stated e₀ estimate.

If T/γ²→∞ then h=o(γ⁴) on failures, so (1) again gives one ball.
If T/γ²→0 (including T=0), the first equation puts every site in
two slabs: the smaller absolute factor of H(κH+U) is o(γ). Here and
below a form with coefficient norm bounded below and bounded above
has linear part in x bounded below whenever its absolute value tends
to zero somewhere on the real unit sphere.

Thus assume T comparable to γ² and put r=√T. The normalized D now
has the following property on **all** failures:

    e_j = O(γ^(4−j))  for 0≤j≤3.                                  (3)

Also |H(κH+U)|=O(r²). If ‖U‖/r→∞, use the slabs for H and κH+U
first. Outside them both absolute values are at least a constant
times γ, hence both are O(r). There G implies |B|=o(1), since
‖g‖≤r²/‖U‖=o(r). In the limit such sites annihilate H₀, B₀ and
a unit limit of U/‖U‖. These three forms are independent; their
common real spherical section has at most two points. Indeed the
affine slice is at most a line if nonempty. Two balls suffice.

It remains to treat ‖U‖=O(r). Pass to limits

    κ→a≠0,    U/r→V,    g/r→p,    f/r²→q.

Now H=O(r) uniformly by F, and

    K₀ = B₀² q − B₀ V p + a p².                                  (4)

If H₀=0 cuts the real sphere in at most one point we are done. Else
its section S is a round two-sphere.

## 3. The limiting cut polynomial, including cuts meeting B₀=0

Up to one nonzero scalar the limit of the normalized D is

    D₀(P,Q)=Res(L,H₀,K₀,P,Q).                                      (5)

Here are details because the behavior **at** B₀=0 is important.
For generic cuts P,Q the plane conic L=P=Q=0 is smooth. Parametrize
it over ℂ by homogeneous binary quadratics. On it write h,b for
the restrictions of H₀,B₀, and k for that of K₀. The binary degrees
are 2,2,8. Use an affine chart where h,b have four distinct finite
roots in total. The restrictions of F,G tend to a h²,hb. If z
is a root of G tending to a root of h then F(z)/T→k(z₀)/b(z₀)²
by (2); at a root tending to one of b we have F(z)→a h(z₀)².
Writing lc for leading coefficient, the ordinary binary resultant
of F,G divided by T² tends to

    (lc(h) lc(b))⁴ ∏_{h=0}(k/b²) ∏_{b=0}(a h²)
       = a² lc(h)⁸ ∏_{h=0} k = a² Res_binary(h,k).

The equality uses reciprocity for h,b; there is **no** remaining
cut-dependent B₀ factor.

For clarity the conversion from a binary resultant to the ambient
one costs the same scalar in these two formats up to fixed
normalization. For each fixed generic cut, restrictions of ambient
forms of degree j onto the conic surject onto binary forms of degree
2j (use the three quadratic monomials). The common-root criterion
and matching degrees therefore give proportionality, by irreducibility
of the binary resultant. Calibrate the two proportionality constants
on ambient pairs (J²,W²) and (J,W⁴) for generic linear J,W. Both
ambient values are the fourth power of Res(L,J,W,P,Q), up to fixed
scalars, and both binary ones the respective fourth power too, by
multiplicativity. These are the usual homogeneous resultant and
[Poisson product identities](https://arxiv.org/abs/1310.6617).
This proves (5) first for generic cuts, then for all cuts by
interpolation in bounded degree. The right side is not identically
zero since K₀ is nonzero modulo (L,H₀).

Let X be any limit of failing sites. Then X∈S and the restriction
of K₀ to S vanishes to order **at least four** at X. Indeed (3)
implies the first four Taylor coefficients (orders zero through
three) vanish for D₀(P,U+zQ) for every P,U through X and arbitrary
Q: approximate rows by rows through the converging sites and use
homogeneity. If the first nonzero local term of K₀ had degree
m≤3, cut S by a plane P through X giving a circle with tangent
where that term is nonzero. On the circle choose another point Y
with K₀(Y)≠0, and choose U cutting the circle at X,Y transversely.
Take Q=w. The X intersection moves with nonzero speed and the Y
factor stays nonzero. Locally (5) is a nonvanishing analytic factor
times the product of K₀ at those two moving intersections. This
follows also by evaluating the two linear evaluation factors of
the resultant in the quartic coefficients and calibrating on w⁴.
Its order would be m, a contradiction.

## 4. Fourth-order loci and the recovered slab

On a round S², the order-at-least-four locus of a nonzero restricted
quartic is contained in a bounded number of circles and isolated
points, with a uniform bound. To see this use stereographic (u,v)
coordinates, clearing the denominator to power four. The resulting
polynomial has degree ≤8; if of degree eight, its leading form is
a nonzero multiple of (u²+v²)⁴. Factor over ℝ. An irreducible factor
with multiplicity ≥4 has degree ≤2, and in degree two has leading
form proportional to u²+v². Its real zeros thus give a circle, a
point or nothing on the sphere (a line maps into a circle as well).
All remaining order-four points are singular points of the squarefree
part or intersections of distinct factors. There are at most 8·7 of
these by intersecting the squarefree part with a generic directional
derivative, using Bézout. Add the omitted pole. In particular the
number of circles is at most two. We use only circles where K₀
vanishes identically.

For any such limiting circle C consider a sequence of failures with
X→X₀∈C and H(X)/r→s, always possible by boundedness. The residuals
give

    s(a s+V(X₀))+q(X₀)=0,      s B₀(X₀)+p(X₀)=0.                 (6)

* If B₀ is not identically zero on C, the ratio p/B₀ **on the
  circle** is the restriction of a linear form J, wherever the
  ratio is defined. Indeed parametrize the projective conic C by
  binary quadratics over ℝ. By (4) and K₀=0 on C, the binary
  quadratic B₀ divides p as a binary quartic: if its irreducible
  factor has valuation b>0 and the valuation d of p were <b, the
  term a p² would have uniquely lowest valuation 2d. Thus the
  quotient is binary quadratic, lifting to a real linear J.
  Away from the at most two exceptional zeros of B₀, (6) now gives
  s+J(X₀)=0. Use the **moving** slab H+rJ, whose value is o(γ)
  along any such sequence since r is comparable to γ. Cover the
  exceptional points with balls.
* If B₀ vanishes on C then p does too, by (4). Thus p=0 as a
  quadratic restriction: the section H₀=B₀=0 is an ordinary
  circle, so a quadratic vanishing on it lies in the span of
  linear multiples of H₀ and B₀ modulo L (restrict to its plane
  and use the irreducible conic). By construction p is perpendicular
  to that span. Now K₀=B₀²q on S and B₀ has a simple zero there
  along C. At an order-four point on C it follows q(X₀)=0.
  Then (6) gives s=0 or a s+V(X₀)=0. Use the two slabs H,κH+U.

These claims about limiting sequences give simultaneous coverings:
otherwise select an uncovered point at each of infinitely many
indices and pass to limits. A point tending to a listed exceptional
point lies inside its fixed λ-ball eventually. Every other limit
forces the distance to one of the indicated flats divided by γ
to tend to zero, also impossible. For instance M=100 suffices
throughout. This proves the qualitative assertion of §1.

## 5. Convert shrinking into a uniform power, then zoom just once

For 0<γ,λ≤1 let A(γ,λ) mean the covering assertion in §1 for all
pairs at these parameters. It is monotone increasing in λ: balls
enlarge and the residual set shrinks. It is also **semialgebraic**.
It uses only fixed-dimensional quantified variables: generators,
rows in e_j (suprema are maxima), sites, M normalized slab equations
and M sphere centers. Resultant coefficients are polynomial, and
normalization can be dropped in the failure test. Apply real
quantifier elimination. No sample sizes, graph descriptions or net
sizes enter this predicate.

For small γ define v(γ) as the infimum of the admissible λ. This
semialgebraic function tends to zero by §1. Consequently
v(γ)=O(γ^b) for some b>0. An elementary explanation: on a finite
sign description of its graph some nonzero polynomial must vanish
at each graph point, else the graph contains an open set. Multiply
these polynomials and cancel the maximal common power of γ. The
remaining polynomial P has P(0,y) nonzero as a polynomial and
P(0,0)=0. If its order at zero in y is m, then
v(γ)^m=O(|P(0,v(γ))|)=O(γ). This uses only the elementary
one-variable power phenomenon, not an effective
[Łojasiewicz bound](https://arxiv.org/abs/2211.10034).

Choose 0<ε<min(b,1/4). Then A(γ,γ^ε) holds for all sufficiently
small γ by monotonicity, whether or not the infimum is attained.
This is exactly residual γ^(6−ε). Pay for successes and slabs as
in §1. For each remaining ball use the spherical magnification
[of the secant proof §4](secants.md) at scale s=2γ^ε. In that
frame the orthonormalized residual is ≤Kδ/s⁴ and the signed margin
is ≥γ/(4s), with constant traces taken separately. Hence the ratio
of residual to the **sixth** power of the new margin is at most

    K 4⁶ δ s² / γ⁶ = O(γ^ε),

which tends to zero. The existing uniform power-six theorem applies
inside each ball. Use original labels and divide the absolute
threshold by the bounded number of groups, assigning overlaps
arbitrarily. Since γ bounded below is trivial by a fixed sphere
mesh, the result follows.

The same outlier split as in [the rank formulation](README.md)
shows that for the second-smallest normalized singular value s₁₃
of the evaluation matrix it suffices to have
s₁₃=O(γ^(6−ε)/√ln R) for a linear net. This is not a converse.

Run `python3 -B uniform_gap.py | diff -u UNIFORM-GAP-CHECK.txt -`
for exact cut, jet, conic-divisibility and scale checks. These
checks are regressions, not formal verification of the proof.
