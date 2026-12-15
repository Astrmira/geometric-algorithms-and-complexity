# Two noisy Darboux equations give **linear** strong nets

Use the signed spherical margin of the
[one-equation theorem](../c2-robust-darboux-rank/README.md):
the data are N labels on S³, the traces are strict affine signs with
linear coefficient norm ≤1 and absolute value ≥γ on every label,
0<γ≤1. This includes any family of ball traces with such certificates
under the spherical lift. Write τ for the minimum number of labels
hitting every trace of size ≥N/R, R≥2 real. The threshold can be
chosen arbitrarily; the net itself may depend on it.

The real space of quadratic restrictions on S³ has dimension 14. Use
any one fixed Euclidean coefficient norm there (e.g. homogeneous
quadratic coefficients orthogonal to the sphere equation). Constants
below are absolute once this convention is fixed.

**Theorem.** For every orthonormal pair F,G in this space, possibly
varying with the sample, if

    max_i max{|F(x_i)|, |G(x_i)|} ≤ c γ^10,                              (1)

then **τ ≤ C min(N,R)**. No height condition on the data or on the
equations is needed.

* On any compact set of pairs avoiding pairs sharing a homogeneous
  linear factor on the sphere, exponent **8** works (with c depending
  on that set). In particular exponent 8 works for each fixed pair:
  an actual shared factor already gives a linear net at exponent 2.
* For **every β<2** the conclusion fails even for a fixed orthonormal
  pair of sign-changing forms without a common factor, with residual
  o(γ^β) and log(1/γ)=O_β(log² R). We do not identify the optimal
  uniform exponent between 2 and 10.

The [exact rank lemma](../c1-darboux-rank-obstructions/README.md)
used a curve or spheres/planes at rank ≤12. The issue here is that
nearby equations may have **no** real common zero. We use roots of
one-variable elimination polynomials, not a distance-to-the-real-zero-set
assumption. The ill-conditioned case in §3 is necessary for uniformity:
even a unit pair of equations can have arbitrarily small eliminants.
Unlike the one-equation result, the conclusion contains **no** double
logarithm. Neither result settles free logarithmic-bit C2.

## 1. Two simple ways to pay only O(R)

Write Y=(x,w) for homogeneous coordinates and work in

    A = ℝ[x₁,x₂,x₃,x₄,w] / (L),     L=‖x‖²−w²,

using sites Y_i=(x_i,1). Equip each homogeneous piece with a fixed
Euclidean norm. Products and unit-sphere evaluations in bounded degrees
are bounded operations. A unit linear form H small on some sites,
|H(Y_i)|≤c₁γ, puts them within γ/4 of an affine 3-flat when c₁ is
small: the linear part in x has norm bounded below on a nonempty group.
Orthogonal projection preserves all signed decisions. Return the
original labels of a linear net for 3D halfspaces, by
[Har-Peled, Kaplan, Sharir and Smorodinsky](https://arxiv.org/abs/1410.3154).
The same holds with repetitions, by a tiny perturbation of labels
after fixing strict witnesses. In particular if a tested quadratic
is within o(γ²) of a product of two linear forms whose norms are
bounded above and away from zero, and its residual is o(γ²), partition
at the smaller absolute factor and use two such slabs. Sufficiently
small fixed constants also work.

The other easy case is when labels can be moved by <γ/2 in ℝ⁴ onto
boundedly many one-parameter semialgebraic graphs of bounded format.
They need not stay on the sphere. Order each list by the parameter
and take regularly spaced labels: every affine sign cuts each graph
in boundedly many intervals and points by uniform semialgebraic
finiteness, so a heavy sign contains a consecutive run of Ω(N/R)
labels on one list. Ties at one graph point are kept together in the
order. More explicitly, with at most J intervals in total, use stride
max(1,⌈N/(JR)⌉) on each list. All moved signs are the original signs.
The same fixed-format finiteness follows from real quantifier elimination:
including coefficients as parameters, the univariate quantifier-free
formula has a fixed number of polynomials of fixed degree.

## 2. A one-variable projection criterion

Let

    D(F,G;P,Q) = Res(L,F,G,P,Q)

be the homogeneous resultant in five variables, with two linear forms
P,Q. We use the classical resultant facts: it vanishes exactly for
a common complex projective point, is of degree 8 in each linear
row and 4 in each of F,G, and for fixed L,G,P,Q cutting four
distinct transverse points it is a nonzero scalar times the product
of the four evaluations of F. For references see
[D'Andrea–Dickenstein](https://arxiv.org/abs/math/0007036) and
the [Poisson formula](https://arxiv.org/abs/1310.6617). The last
fact here follows already from the zero criterion and degree four:
the four distinct evaluation hyperplanes must divide the polynomial
in the coefficients of F. With the points continuously represented
near such a cut, the scalar stays bounded above and away from zero
by evaluating at one fixed form missing all four. Adding multiples
of L to F,G or adding a multiple of Q to P does not change D.
Indeed the vanishing hypersurface is unchanged, and the possible
proportionality scalar under each shear is a polynomial in the shear
parameter with polynomial inverse, hence constant. We may therefore
use representatives in the quotient.

We argue by sequences. Suppose orthonormal pairs F_n,G_n with residual
δ_n=o(γ_n^10) have τ_n/R_n→∞. Such a sequence would exist if universal
c,C failed, taking c=1/n, C=n. Pass freely to subsequences and suppress
n. Constant bounded invertible changes of the pair, or ones converging
to such a change, only multiply the residual by a bounded factor.

The criterion we need is a scale T≤O(1), T>0, with

    δ/T = o(γ^8),
    |D(F,G;P₀,Q₀)| ≥ c₂ T²,                                              (2)
    |D(F+E,G+E';P,Q)−D(F,G;P,Q)| ≤ C₂ δ T                                 (3)

for some fixed P₀,Q₀ with Q₀ positive on the whole real unit sphere,
and all bounded P,Q and perturbations E,E' of norm O(δ). Constants
may depend on the subsequence and fixed bounds, never on its index.
The same reasoning will work directly at δ=o(γ^8) when T=1.

Complete Q₀,P₀ to a linear basis Q₀,P₀,U₁,U₂,U₃. At any site put
t=P₀/Q₀, y_j=U_j/Q₀. The polynomial in y

    d_j(t,y)=D(F,G;P₀−tQ₀, U_j−y Q₀)

has degree exactly eight and leading coefficient D(F,G;P₀,Q₀)
independent of t. At (t,y_j) it has modulus O(δ T) by (3): subtract
F(Y_i)w² and G(Y_i)w² from the equations to force an exact common
point. All site parameters stay bounded. Factoring this univariate
polynomial shows that y_j is within O((δ/T)^(1/8))=o(γ) of the real
part of a complex root. Use zero distance when δ=0.

At fixed t take the sorted distinct real parts of the roots of each
polynomial, with at most eight choices each. Every combination of
three ranks gives one semialgebraic graph over t, by expressing real
and imaginary parts and ranking the real coordinates. For each site
keep t and use its three nearest choices. Invert the fixed projective
coordinates, dividing by w to return to ℝ⁴. This is uniformly
Lipschitz on a neighborhood of the original compact chart, since
w after setting Q₀=1 is 1/Q₀(Y_i), bounded away from zero. Where
division would be undefined elsewhere simply restrict the graph
domain. The resulting ≤512 graphs have uniformly bounded format,
and every label moves by o(γ). This contradicts §1.

## 3. Uniform conditioning, including the shared-factor limit

Take independent limits F₀,G₀ by compactness. Work projectively over
ℂ when discussing zero sets. If L,F₀,G₀ have intersection of dimension
at most one, a generic projective 2-plane misses it. Thus (2) holds
with T=1; we can require Q₀ positive since this is a nonempty Euclidean
open condition on real choices, and a nonzero polynomial cannot vanish
on such an open set. Estimate (3) follows by ordinary polynomial
continuity with bounded derivatives. This proves also the compact-family
assertion.

Otherwise the pair has a common **real** linear factor on the quadric.
Here are details. Choose a real stereographic pole at which neither
quadratic vanishes. In coordinates (W,p,Z) on the cone with
WZ=p₁²+p₂²+p₃²=:q, that pole is (0,0,1). On W=1 the two equations
are quartics with leading terms nonzero multiples of q². The boundary
W=0 is irreducible over ℂ (q has rank three) and is not a shared
surface. A shared surface thus gives a common polynomial factor on
W=1. Eliminate the quartic term from one equation; the nonzero result
has degree ≤2 or leading cubic a linear form times q. Since q is
irreducible even over ℂ, neither a linear nor a cubic divides either
quartic, and the common gcd has degree exactly two. It is unique up
to scale and real after normalization. Its leading form is q, so
both it and the two quadratic cofactors are affine combinations of
1,p₁,p₂,p₃,q. Homogenizing gives the asserted factorization in A.

After a fixed change of basis write F₀=H₀A₀, G₀=H₀B₀, where A₀,B₀
are independent, and B₀ is independent of H₀ (swap or mix if needed).
Take H₀ of unit norm. The following ring observations will be used:

* A/(H₀) is a domain, also over ℂ: L restricted to the hyperplane has
  rank at least three.
* A/(H₀,B₀) is a domain over ℝ. On the three-dimensional real kernel
  of H₀,B₀ the Lorentz form has rank three, or rank two with a
  one-dimensional null radical and positive definite quotient.
  In either case the restricted quadratic is irreducible **over ℝ**.

Choose a closest product H B to G in coefficient norm, with H unit,
and put g=G−HB. Products of unit linear forms have norm bounded below
by compactness and the domain property, so a minimum exists and B
stays bounded. Up to signs and interchanging and rescaling the two
factors, H→H₀ and B→B₀: every limiting factorization agrees up to
these operations since H₀ is prime by the first observation. First
variation gives g perpendicular to H A₁+B A₁, where A₁ denotes the
space of linear forms. Normalizing H does not matter because we
minimized over all products.

Write F=HA+f by orthogonal projection onto H A₁. Subtract a bounded
multiple of G from F, if necessary, so that A=κH+U with U perpendicular
to H,B. Indeed decompose the old A along H,B and their orthogonal
complement, subtracting just the B coefficient times G. The new
remainder f stays perpendicular to H A₁ because g is. The limiting
A is still independent of B₀. We now have

    F=H(κH+U)+f,    G=HB+g,     f,g→0,
    T=max{‖f‖, ‖U‖ ‖g‖, ‖g‖²}.

If T/γ² has a subsequence tending to zero, F is within o(γ²) of
a product with both norms bounded away from zero, contrary to §1.
We may therefore take T≥c₃γ², giving δ/T=o(γ^8). Define the quartic

    K = B² F − (κBH+BU−κg) G
      = B² f − B U g + κ g².                                             (4)

Its coefficients are O(T), but, importantly, **a limit K* of K/T
is not divisible by H₀**. To see this take convergent subsequences
of the three nonnegative ratios in the maximum defining T divided
by T, and of every needed unit direction. Call the ratios a,b,d;
one equals one. Nonzero unit limits f*,g*,U* used with positive
weights have respectively nonzero images modulo (H₀), (H₀,B₀),
(H₀,B₀), by the orthogonality conditions above.

* If d>0, then ‖U‖=O(‖g‖)→0, so κ has nonzero limit. Reduce (4)
  modulo H₀,B₀: the surviving multiple of (g*)² is nonzero.
* If d=0 and K* vanished modulo H₀, cancel B₀ there to get
  a B₀ f*= b U* g* (ignore zero-weight terms). Reducing further
  modulo B₀ forces b=0 by the second domain observation. Now a=1
  gives a contradiction modulo H₀.

For a generic pair of linear cuts P,Q, the quadric L=0 in their
projective 2-plane is a smooth conic. Its intersection with
G₀=H₀B₀ consists of four distinct transverse points, two on H₀
and two on B₀. The first two avoid B₀ and K*, and the second two
avoid H₀ and the limiting A. Indeed each forbidden intersection
has dimension ≤1 in projective 4-space by the nondivisibility
and independence just proved. The H₀ and B₀ sections are irreducible
quadrics, so generic cuts give distinct smooth points even if a
section has a singular vertex. Choose real cuts in this open set.

For all large indices the four points for G near these limits vary
continuously, using fixed local projective representatives. At the
first two, F=K/B² by (4), hence its modulus is comparable to T.
At the other two F stays nonzero in the limit. The product formula
gives |D(F,G;P,Q)| comparable to T². Choose one such cut with Q
positive on the real sphere for (2).

To check (3) we need an **upper** bound even at nongeneric cuts.
At each fixed generic cut just used the upper bound O(T²) continues
to hold for F,G perturbed by arbitrary terms of norm ≤T. Indeed the
four simple points persist, and the left-hand combination in (4),
using the same multipliers, still has norm O(T). This gives the
two O(T) evaluations and two bounded ones. Interpolate D as a
polynomial in the two linear rows, using a fixed finite unisolvent
set of such generic real cuts (any open set suffices). We obtain
O(T²) for all bounded rows, uniformly over these perturbations.
Finally along any unit perturbation direction of the pair, interpolate
the polynomial in the scalar perturbation on [−T,T]. Bounded degree
and the O(T²) bound give derivative O(T) there. This gives (3).
The projection criterion finishes the proof.

## 4. Lower example and a numerical-rank consequence

Take the fixed pair x₂²−x₃², 2x₂x₃, orthonormalizing by a fixed
invertible change as needed. They have no common factor. On the
anisotropically scaled hard family of
[the fixed-form note](../c2-robust-darboux-rank/fixed-form.md)
the Cartesian sites are (σs,σ²u,σ²v) with s²+u²+v²≤1. Thus on
their spherical lifts both residuals are O(σ⁴). That note gives
actual bounded balls, R=2^d, N=(d+3)R/4, τ≥N/2 and common signed
margin γ=σ² 2^(−O(d²)). Taking σ=2^(−K d²) with K sufficiently
large for each fixed β<2 gives the stated failure. For this
particular pair the exponent two is exact: the sum of the squares
of the displayed evaluations is (x₂²+x₃²)², and the slab method
applies at sufficiently small cγ².

For a directly testable variant let s₁≥⋯≥s₁₄ be the singular values
of the N-by-14 evaluation matrix in an orthonormal basis, divided by
√N, including zeros. The last two right singular vectors give
orthonormal F,G with mean squared joint residual ≤2s₁₃². The fraction
outside (1) is at most min(1, 2s₁₃²/(c²γ²⁰)). Give the inside labels
threshold N/(2R), and the outside labels the same threshold using
ordinary VC nets. This proves

    τ ≤ O(min{N, R [1 + min{1,s₁₃²/γ²⁰} ln R]}).

In particular s₁₃=O(γ¹⁰/√ln R) suffices for linear cost. The statement
uses a normalized margin and a fixed coefficient norm; it is not a
test on raw Cartesian singular values before lifting.

## Reproduction and scope

Run `python3 -B check.py | diff -u CHECK.txt -` in this directory.
It checks the quotient-ring dimensions, products, both degenerate
conditioning regimes, elimination degrees and sphere decisions on
finite hard examples with exact arithmetic. These checks do not
replace the uniform proof. The [public ball-net preprint, v2](https://arxiv.org/abs/2612.15139v2)
gives the unrestricted order; the precision and approximate-rank
hypotheses here concern restricted data and signed traces.
