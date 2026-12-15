# Below power five for arbitrary moving Darboux pairs

On the unit S³ take N labels and any family of strict affine signs
whose linear parts have Euclidean norm ≤1 and whose absolute scores
at all labels are ≥γ, with 0<γ≤1. Let F,G be orthonormal in the
14-dimensional space of quadratic restrictions, with any fixed
Euclidean coefficient norm. They may depend on the data. Write δ
for the largest absolute residual over both equations and all labels.

**Theorem.** There is an absolute ε>0 such that, for each fixed K,

    δ ≤ K γ^(5−ε)    ⇒    τ ≤ C_K min(N,R),

where τ is the minimum strong-net size at threshold N/R, R≥2.
In particular **power five** works uniformly. The extra saving ε
is non-effective here. This improves the [earlier gap below six](uniform-gap.md);
[three is sharp for fixed pairs](fixed-power-three.md) and the
uniform optimum is still open. No logarithmic-bit hypothesis or
general C2 conclusion is involved. The theorem concerns restricted
data, not the unrestricted order proved in the
[public ball-net paper](https://arxiv.org/abs/2612.15139v2).

The issue is a moving pencil whose normalized limit cut consists of
a quadruple circle. A nearby cut can have **four different complex
points** at distances much larger than γ from a site. We prove that
in a suitable *normal coordinate* they agree to o(γ). A polynomial
trace argument on all eight points of a cut then recovers a moving
affine slab. Merely projecting to the limiting circle would not
suffice at this accuracy.

## 1. Reduction to a coarse covering statement

Use homogeneous sites X=(x,1), last coordinate w, and L=‖x‖²−w².
Use the [secant proof §§1–3](secants.md) with

    D(P,Q)=Res(L,F,G,P,Q),
    e_j(X)=sup |[z^j] D(P,U+zQ)|,      PX=UX=0,  ‖P‖,‖U‖,‖Q‖≤1,
    h(X)=max_{0≤j≤4} γ^j e_j(X).

Normalize D to coefficient norm one when nonzero. Fix a sufficiently
small absolute η>0. A site fails if h=0 or e₀>η h. We use three
facts from that proof:

* Successes can be paid for with O(R) labels by strides on a
  bounded number of one-parameter graphs. A slab of width γ/4
  (maximum distance from an affine 3-flat) also costs O(R), by
  projection and [3D halfspace nets](https://arxiv.org/abs/1410.3154).
* For nonzero D the larger h at two sites of distance d is at
  least c min(d⁸,γ⁴d⁴).
* A normalized limiting D inherits the following secant property:
  for distinct real sites X,Y some P through both has D(P,·)
  nonzero. Indeed for Q in a timelike open ball with D(·,Q)
  nonzero, the linear factors of D(·,Q) evaluate at complex
  points of L=Q=0, also in the limit by compactness. None lies
  in the complex span of X,Y, as explained in that proof.

Here is the assertion we will prove, **uniform in the number of
pieces**. For each fixed λ in (0,1], all sufficiently small γ
(depending on λ) and all pairs, the failing real sites satisfying

    max(|F(X)|,|G(X)|) ≤ γ⁵/λ

can be covered by at most 200 slabs and 200 chord balls of radius
λ with centers on S³. This is simultaneous for all such sites, not
just for given finite samples.

Argue along an arbitrary sequence γ→0 for fixed λ. Pass freely
to subsequences, with O constants allowed to depend on λ and the
subsequence. Where we speak of limits of groups of sites, one
can take Hausdorff limits of their closures on the compact sphere,
discarding empty groups. In particular finitely many distinct limit
points can be approximated simultaneously by sites. A group with
at most m limit points is eventually covered by m balls of radius λ.

Take limits of the orthonormal pairs. Without a common factor in
the limit, D stays nonzero and e₀=O(γ⁵) at residual sites by the
[conditioning proof](README.md). Since h≤e₀/η at failures, the
two-point bound gives at most one limit point. In the shared-factor
case use the actual generators from §3 of that proof, still denoted
F,G after bounded nonsingular changes:

    F=HA+f,     A=κH+U,     G=HB+g,
    T=r²=max(‖f‖, ‖U‖ ‖g‖, ‖g‖²),       u=‖U‖.

Here H,B,A have limits H₀,B₀,A₀ with H₀,B₀ and A₀,B₀ independent,
U is perpendicular to H,B, and f,g→0. We retain the orthogonality
of g to all linear multiples of H and B. Residuals are O(γ⁵).
For T>0 the unnormalized resultant has norm at least c T², and

    K₄=B² f−B U g+κ g² = B² F−(κBH+BU−κg)G

has K₄/T converging, on a subsequence, to a quartic K₀ nonzero
modulo (L,H₀). At residual sites e₀=O(γ⁵/T) when γ⁵=o(T).

If r=o(γ) the smaller absolute factor of HA is o(γ), giving two
slabs. If T/γ→∞ then e₀=o(γ⁴) and failures have one limit point.
We may thus assume

    c γ ≤ r ≤ C √γ.

## 2. Limiting cuts and possible circles

When U→0 we have κ→a≠0. The limit of normalized D is proportional
to

    Res(L,H₀,K₀,P,Q).                                               (1)

This follows from the binary conic computation of
[uniform-gap §3](uniform-gap.md), **even if u/r is unbounded**:
on a generic cutting conic the roots of G approaching H₀ give
F/T→K₀/B₀² and the roots approaching B₀ give F→aH₀². Only
U→0 is needed. As there, multiplicativity calibrates binary versus
ambient resultants. All proportionalities here are by nonzero
scalars independent of the cuts.

We record also the other limit. If U→U₀≠0, then g=O(T) in
coefficient norm, K₀=B₀ K₃ with K₃ a cubic, and the limit is
proportional to

    Res(L,H₀,K₃,P,Q) Res(L,B₀,A₀,P,Q).                              (2)

Indeed on a generic cutting conic write h,b for the binary
quadratics H₀,B₀ there, and k₃ for K₃ restricted there. Dividing
the binary resultant by T² gives in the limit

    (lc(h) lc(b))⁴ ∏_{h=0}(k₃/b) ∏_{b=0}(h A₀)
       = Res_binary(h,k₃) Res_binary(b,A₀)

by reciprocity for h,b. To convert the scalar to ambient format
calibrate the three formats (2,2), (1,3), (1,1) on pairs of powers
of the same two generic linear forms: the exponents of the basic
resultant are 4,3,1. The binary-to-ambient proportionality for a
fixed smooth conic follows as in the cited argument. These generic
identities suffice by bounded-degree interpolation. The resultant
products used here are the classical homogeneous
[Poisson formula](https://arxiv.org/abs/1310.6617).

At failures with r/γ→∞ we have e_j→0 for 0≤j≤3; for r comparable
to γ we still have e_j→0 for 0≤j≤2. Thus, for every limiting failure
X and P through X, the limiting polynomial D(P,Q) is divisible by
Q(X)^m as a polynomial in Q, with m=4 or 3 respectively. Indeed
pass to the limit in those Taylor coefficients on the annihilating
row spaces. In (1) this implies X belongs to the section
S={H₀=0} on S³ (also immediate from F). If S is not an ordinary
two-sphere it contributes at most one point. Otherwise K₀ restricted
to S vanishes to order ≥m at X: cut by a circle through X in
a tangent direction testing the first nonzero jet, then by a
transverse chord through X and another point with K₀ nonzero.
Moving the chord tests that order in (1), by the two-evaluation
formula of [uniform-gap §3](uniform-gap.md).

For m≥3 this locus on S consists of at most two circles and at
most 57 further points. In stereographic coordinates the polynomial
after clearing the fourth denominator power has degree ≤8, so a
factor of multiplicity ≥3 has degree ≤2. A quadratic such factor
must have leading form proportional to the squared radius: a
degree-8 leading form is proportional to the fourth power of that
radius squared, degree 7 has a factor of the third power times
a linear form, and degree 6 has a factor of the second power times
a quadratic. These assertions follow by expanding the stereographic
numerators of degree ≤2 (their degree-two terms are multiples of
the squared radius). Thus a quadratic cubed cannot have a different
leading form. Lines and these quadratics give circles, points or
nothing. Count all isolated contributions, including possible
zero-radius quadratics, as singular points of the squarefree part
or the omitted pole: at most 8·7+1 by Bézout with a generic
directional derivative. For m=4 an ordinary circle of order four
forces **K₀ proportional on S to its defining linear form to
power four**: choose the omitted pole off that circle, whose
quadratic fourth power already uses degree eight.

### The two easier regimes

If U₀≠0 and m=4, at most three limit points occur. Indeed, at
X outside A₀=B₀=0 the second factor of (2) does not vanish identically
on cuts through X: a generic projective 2-plane through X misses
the conic. Hence the first factor must be divisible by Q(X)⁴
for every P through X, first for generic such P then by continuity.
Two distinct such sites contradict its degree six in Q, using
the secant property to get a common P on which neither factor
is identically zero. At X on A₀=B₀=0 but outside H₀=0 the same
argument would require a fourth power in the degree-two factor.
The intersection H₀=A₀=B₀=0 has at most two real sites since the
three forms are independent.

If r is comparable to γ and u/r→∞, take the slabs H,A first.
Elsewhere |H| and |A| are Ω(γ) and therefore O(γ). Thus B=o(1)
since ‖g‖≤r²/u, and U/u=o(1) at the sites. The limits annihilate
three independent forms H₀,B₀,lim U/u; two balls suffice.

If r is comparable to γ with u/r bounded, (1) applies with m=3.
Use exactly the circle recovery of [uniform-gap §4](uniform-gap.md):
write V=lim U/r, p=lim g/r, q=lim f/r². On each listed circle

    K₀=B₀² q−B₀ V p+a p²=0.

If B₀ is nonzero there as a polynomial, then p/B₀ is the restriction
of a linear form J away from at most two zeros of B₀. In binary
conic coordinates B₀ divides p, since otherwise the uniquely
lowest valuation at an offending factor would be that of a p².
Use the moving slab H+rJ by G, covering the exceptional points
by balls. If B₀ vanishes identically, so does p on the circle.
Orthogonality gives p=0 modulo L as in the cited proof. Then
K₀=B₀² q and order **three** already forces q=0 on the circle
since B₀ cuts S transversely there. Hence F gives H or A of
size o(γ) along such limiting sequences. These slabs cover
simultaneously away from the listed balls by compactness.

Only the case U→0, r/γ→∞ remains. By (1) with m=4 we may assume
a single ordinary quadruple circle C; otherwise the finite points
suffice. The limit D is the fourth power, up to scale, of the
degree-two cut polynomial of C. All limiting failures belong to C,
since K₀ is a fourth power on S.

## 3. A local residual gain at a collapsing pair of roots

At a failure X tending to C put

    W=max(r,|H(X)|,|A(X)|,|B(X)|).

We claim

    e₀(X) = O(γ⁵ W²/r²).                                             (3)

The earlier estimate suffices unless W→0. In that case use a
generic cut P,Q through X converging to a generic cut through the
limit X₀. On this conic, subtract F(X)w²,G(X)w² from the equations
to give corrected equations F*,G* vanishing at X. We estimate the
**first derivative of the unnormalized resultant** at the corrected
pair in the two directions F*↦F*+z w² with G*+c F* held fixed,
using two distinct generic real c. The shear leaves the resultant
unchanged. The directions (1,−c) span the changes needed.

On the limiting conic H₀ and B₀+c a H₀ have simple zeros at X₀
and distinct other simple zeros. Indeed H₀ is transverse on
the sphere there; the shear permits the second form to be transverse
even if B₀ was tangent. Choose generic circle tangents testing both,
and avoid a second common zero by a generic cut through X₀
(the common section is cut by two independent planes).
The binary quartic G*+c F* has a root at X and its paired root
is at distance O(W): the first derivative at X is O(W), and after
dividing out the known root the remaining limiting root there is
simple. Use smoothly varying conic charts, for example orthonormal
coordinates in the real circle planes near the limiting circle
with the first axis pointing toward X. All the following evaluations
can be taken on bounded representatives near the limiting roots.

At the paired root F*=O(W²), since H,A there are O(W). At the
far root approaching the other zero of H₀, the factor B+c A
is bounded away from zero; hence H=O(‖g‖+T) and F*=O(T) by
u‖g‖≤T and ‖g‖²≤T. The final evaluation is bounded. Differentiating
the four-evaluation product at z=0 therefore gives O(T W²),
including an exact repeated root (the derivative is then zero).
The scalar stays bounded by continuity, or calibration on an
equation not meeting any of the four limiting roots.

The estimate holds for all bounded cuts through X by interpolating
in a finite unisolvent set of such generic cuts on the limiting
annihilators, transported to the actual annihilators. The second
derivatives are bounded on bounded data since the unnormalized
resultant is polynomial. Undoing the correction costs
O(γ⁵ T W²+γ¹⁰)=O(γ⁵ T W²) since T W²≥r⁴ and r≥c γ.
Divide by the norm Ω(T²) to get (3).

## 4. The four roots have a common normal coordinate up to o(γ)

Fix affine coordinates t,y mapping C to t²+y²=1 in its plane,
extended affinely to the ambient space. Write t(X),y(X) for
their values. For a failure X tending to an non-endpoint
point of this parametrization (meaning |t(X₀)|<1), cut by the
row P=t−t(X)w. On every such cut we have the product rule

    D(P,Q)/D(t,w) = ∏_{i=1}^8 Q(Z_i),       w(Z_i)=1.                  (4)

Here Z_i are complex points of L=F=G=P=0, counted with repetitions.
The denominator is independent of the cut parameter by row shear
and stays bounded away from zero because the limiting circle has
no point at w=t=0. One may first prove (4) for generic data and
pass to limits; no points can escape to infinity by the same
nonvanishing. The two limiting points on C each have four roots
converging to them, by the limit D and uniqueness of polynomial
factorization.

Write Z for any of the four roots near X₀. Put

    M=γ W²/r²,       z=γ max(M,M^(1/4)).

Then

    ‖Z−X‖=O(z).                                                        (5)

Indeed choose a bounded real linear row separating the two limiting
points, center it at X by subtracting its value times w and vary
by a multiple of w. The resulting monic degree-eight polynomial
in that multiple has coefficients of orders j=0,…,3 bounded by
O(γ^(4−j) M) by failure and (3). Divide the Taylor series by the
four far factors, whose constant product is bounded away from
zero. The same bounds hold through order three in the near monic
quartic. Each coefficient is O(z^(4−j)), hence every near root is
O(z) by scaling. Four separating spatial rows forming a basis
give (5) without having to match roots between different cuts.

Partition failures into two groups: use the normal N=H when
|H(X)|≤r and N=A otherwise. In both groups |N(X)|=O(r) by F.
We claim

    N(Z)−N(X)=o(γ),             r z=o(γ).                              (6)

The second follows at once since W is bounded and γ/r→0.
For M→0, (5) already gives the first. Otherwise pass to a
subsequence M bounded below. Then W/r→∞ and

    z=O(γ² W²/r²)=o(W).

In the H group one of |A(X)|,|B(X)| equals W. Subtract F or G
at Z and X and divide by that factor at Z, still of order W.
This costs O((γ⁵+r z)/W)=o(γ), since ‖f‖≤r², ‖g‖≤r and
|H(X)|≤r. In the A group the same estimate applies by subtracting
F if |H(X)|=W. Otherwise |B(X)|=W, and subtracting G gives

    |A(Z)−A(X)| ≤ C[(γ⁵+(r+|H(X)|)z)/W + u z].

Here |H(X)| W=O(‖g‖+γ⁵)=O(r), and u W=O(r) by multiplying
that inequality by u, using u‖g‖≤r² and |H(X)|>r.
The extra terms are O(γ²/r)=o(γ), proving (6).
All these estimates apply to any converging sequence in a group
away from the two endpoint limits.

## 5. Rigidity from seventeen samples of a scaled trace

Work in one of the two groups. If it has ≤16 distinct limit
points, balls suffice. Otherwise select seventeen failures tending
to distinct points of C and choose the axes t,y so none of them
is at an endpoint t=±1. Subtract from N the linear combination
J of w,t,y agreeing with N on the first three selected sites.
Since three distinct points of a circle are not collinear,
‖J‖=O(r). Set E=N−J. Equations (5),(6) imply

    E(Z)−E(X)=o(γ)                                                      (7)

on all four near roots, for any sequence of failures in this
group with non-endpoint limit. The spatial normal of E stays
bounded below since N tends to H₀ or a H₀.

Let s be the maximum of |E| over the eight complex cut points
of (4) for real cut parameters v in [−2,2], with P=t−vw.
Equivalently take all roots of the monic polynomial given by
Q=b w−E in (4). The maximum exists by continuity of the root
multiset and boundedness. We will show s=o(γ). Otherwise pass to
a subsequence s≥c γ and let l=E/s. Form the product in (4) for

    Q=b w+d y+e l.

Its coefficients, as polynomials in v,b,d,e, are bounded, since
for each real v in the interval all |l(Z_i)|≤1, all y(Z_i)
are bounded, and the degrees are bounded. The coefficient of
b^(8−j) has degree ≤j in v: in that term replace each w in
the second row by t/v by shearing with P, for v≠0, and use
degree eight in the first row. Equivalently the coefficient
grows like O(|v|^j) at infinity for each fixed data set. By
Newton identities the sums

    M_k(v)=Σ l(Z_i)^k,        Y_k(v)=Σ y(Z_i) l(Z_i)^k

are polynomials of degrees ≤k and ≤k+1 respectively (polarize the
power sums of d y+e l). Take coefficient limits throughout. At
each v in (−1,1) the limiting pairs (y_i,l_i) have four y_i
at each of ±√(1−v²), with the l_i bounded. This holds also
along parameters converging to v, by taking convergent subtuples
and using the limiting product. Use M_k,Y_k for the limiting sums.

On the unit circle v²+y²=1 with y≠0 the sum of k-th powers on
the branch y is

    S_k(v,y)=(y M_k(v)+Y_k(v))/(2y).

At the seventeen selected limits all four l_i on the corresponding
branch are equal by (7) and s≥c γ. Therefore

    4^(k−1) S_k = S_1^k,       k=2,3,4

at those points. After clearing (2y)^k the degrees are at most
2k≤8. A polynomial of degree ≤8 vanishing at seventeen distinct
unit circle points vanishes everywhere there, by trigonometric
interpolation. Hence the identities hold on both open branches.
By Newton identities all four l_i are equal on each, even for
complex values (using only the variance would not suffice).

At v=±1 every y_i is zero and every l_i bounded, so Y₁(v)=0.
As deg Y₁≤2 we have Y₁=c'(1−v²). The common l_i value on a
branch is therefore

    (M₁(v)+c' y)/8,

an affine function on the circle. It vanishes at the three pinned
limits by (7). Consequently it is identically zero. Thus all
limiting M_k, 1≤k≤8, vanish throughout (−1,1), hence as
polynomials on [−2,2]. All eight limiting l_i are zero even
along a sequence of maximizing parameters, contradicting the
definition of s.

It follows from (7) and s=o(γ) that width γ/4 about E=0 covers
this group except for two balls about the endpoint limits, for
all sufficiently large indices. Repeating for both groups proves
the asserted coarse cover with the fixed counts in §1.

## 6. From coarse covers to a uniform exponent

The predicate in §1 is semialgebraic in γ,λ and monotone in λ.
Indeed one quantifies only over the fixed number of rows, pairs,
sites, slab equations and ball centers, and normalization of D
may be omitted from the failure test. By the one-variable
semialgebraic argument of [uniform-gap §5](uniform-gap.md) there
exists 0<b<1/4 such that the cover holds with λ=γ^b for all small
γ. Thus its residual tolerance is γ^(5−b).

Start at power p=5−b/2 with arbitrary fixed prefactor. Pay for the
successes and slabs. Inside each remaining ball apply the spherical
magnification of [secants §4](secants.md) at scale 2γ^b. In that
frame the orthonormalized equations have residual O(γ^(p−4b))
and the signs have margin at least γ^(1−b)/8, treating constant
traces separately. The new power is

    p'=(p−4b)/(1−b),          p'−4=(p−4)/(1−b).

Thus after a **bounded** number of iterations the power exceeds
six and the uniform [power-six theorem](secants.md) applies.
At each stage fixed prefactors fit at sufficiently small margin
by the slack b/2 or the final strict power gain. Margins bounded
below are trivial by a fixed sphere mesh. Assign overlaps arbitrarily,
divide the absolute threshold by the bounded number of pieces at
each stage, and use original labels. This proves the theorem
with ε=b/2. The [singular-value outlier split](README.md) likewise
gives a linear net if s₁₃=O(γ^(5−ε)/√ln R).

Run `python3 -B uniform_trace.py | diff -u TRACE-CHECK.txt -` here.
The exact regressions exercise the two limiting cut formats, local
root collision, four-branch moments, interpolation and zoom
accounting. They are not a formal verification.
