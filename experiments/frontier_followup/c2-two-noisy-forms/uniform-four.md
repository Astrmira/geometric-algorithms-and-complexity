# Uniform power four via a monomial limit and short rulings

Use the [two-equation model](README.md). On the unit sphere in ℝ⁴ let
F,G be orthonormal quadratic restrictions in a fixed coefficient norm.
They may depend on the data and on the signed margin γ. A test is an
affine sign with linear norm ≤1 and absolute score ≥γ on every label.
Here 0<γ≤1, N labels (repetitions allowed), and R≥2.

**Theorem.** For any fixed K₀, uniformly in the pair,

    max_i max(|F(x_i)|, |G(x_i)|) ≤ K₀ γ⁴    ⇒    τ ≤ C(K₀) min(N,R).

Here τ is the smallest number of labels hitting every trace of size
at least N/R. This replaces the [non-explicit 6−ε](uniform-gap.md)
by **4**. The [fixed-pair power three](fixed-power-three.md) has
a pair-dependent constant. Its [matching lower obstruction](guarded-scroll.md)
rules out all powers below three also here; we do **not** close
the uniform interval [3,4]. No height hypothesis is imposed and
general short-coordinate C2 is not resolved. The
[public unrestricted result](https://arxiv.org/abs/2612.15139)
does not supply these approximate-rank conclusions.

The proof is non-effective. It proves a bounded-format covering of the
**whole** residual set, not a union over a growing number of scales.
We use a maximal valued field to pick scales of one hypothetical
uncovered site. Changing the scales by constant factors forces the
limit equations to contain a nondegenerate monomial variety. A curve
of this type has degree at least four: three quadrics can afford only
double contact at a general point, unless a surface intervenes. In
the latter case one additional cubic costs an inverse small singular
value. The compensating gain is geometric: the rulings of the nearby
determinantal surface are short in the original coordinates, by
strict convexity of the sphere.

## 1. A single uncovered point

It suffices to cover the set on S³ satisfying the two residual bounds
by boundedly many O(γ)-neighborhoods of

* affine hyperplanes in ℝ⁴, and
* images of semialgebraic maps from subsets of ℝ to ℝ⁴ of bounded
  format (including constant maps).

All bounds may depend on K₀ but not on the equations or γ. Indeed,
partition bounded errors in units of γ into cells of diameter <1/2
and translate the approximants by representatives. This preserves
the strict signs and keeps the formats bounded. Use original labels
from [3D halfspace nets](https://arxiv.org/abs/1410.3154) on each
hyperplane and strides in parameter order on each curve, as in
[the payment rule](fixed-power-three.md). Assign overlaps arbitrarily
and divide the threshold by the bounded number of lists. Taking all
labels instead is always an option.

Suppose there is no such bound. For every integer m there is an
instance for which m neighborhoods of radius mγ and format ≤m
do not suffice. Use any increasing exhaustive format convention for
quantifier-free formulas with coefficient slots; being a graph of a
map and covering the residual set are first-order over ordered fields.
One may allow arbitrary real coefficients. Take K₀ an integer by
enlargement, and use ordinary Euclidean coefficient coordinates
orthogonal to the homogeneous sphere equation L=|x|²−w², changing
the fixed constant if needed. More explicitly a bounded change of
norm and reorthonormalization preserve the assertion with such a
change. Here and below |x| denotes Euclidean norm.

By compactness for real closed fields these failures for all standard
m hold simultaneously for one choice of parameters in a real closed
field. Here γ is infinitesimal, since a bounded sphere needs just one
neighborhood for mγ large. Extend the field to a real closed Hahn field

    K = ℝ((t^Γ))

with divisible ordered group Γ, using the ordered-field Hahn embedding.
Real closed extensions are elementary, so all failures persist. Use
the **natural valuation** v (bounded elements are those bounded by a
standard integer); the residue field is ℝ and K is spherically
complete. These are standard field facts; see e.g.
[the Hahn embedding and maximal completeness](https://poisson.phc.dm.unipi.it/~mennuni/Mennuni_R_Mathematics_PhD_2020.pdf)
and [spherical completeness and separated bases](https://arxiv.org/abs/1702.06504).
We use no saturation of K.

By compactness once more, in a real closed extension E of K take a
site X=(1,x), writing w first, satisfying the residual bounds but at
distance >nγ from every one of the above sets defined over K, for
every standard n. Indeed any finite list is ruled out as a cover
already in K. Distance here means avoidance for **all** points of
each interpreted set in E. Use the natural valuation also on E;
its residue field is still ℝ, since K contains ℝ. Bars on bounded
objects denote standard parts, and O(1) and o(1) mean bounded and
infinitesimal in this sense. Two consequences:

1. Every K-linear homogeneous row of bounded norm with norm bounded
   away from zero takes a value of magnitude ≫γ at X, where ≫ means
   the ratio is infinite. Otherwise its spatial part has norm bounded
   away from zero and gives a forbidden hyperplane.
2. For any one scalar T in E, X cannot be within O(γ) of a point
   (1,x') over the real closure of K(T) in E. Each coordinate of x'
   is a K-semialgebraic function of T: for example use an ordered
   real root of a polynomial with coefficients rational in T. The
   joint image would be one of the forbidden curves.

## 2. Normalization and the scale orbit

Choose a bounded invertible K-row change W with bounded inverse,
keeping w as first row, such that the five coordinates z=WX have
valuations distinct modulo vK. Here is a direct construction.
Start with pivot 1. At each step optimize each remaining coordinate against the **entire span** of
previous pivots, maximizing the valuation after subtraction of a
linear combination over K. Then select the resulting coordinate of
smallest valuation as the next pivot. Here is why this works.

For a remaining value a and pivots b_i, the pivot span has the
minimum valuation rule in this basis since the cosets are distinct.
If there were no best approximation, for every approximant y the
set of y' in the span with v(a−y')≥v(a−y) is a ball about y of
that radius. In pivot coordinates it is a product of cuts
v(c'_i−c_i)≥v(a−y)−v(b_i). These cuts
need not have radii in vK. To avoid that issue, in any one
coordinate a nested family of these coset balls either has a smallest member or each
member contains an ordinary closed ball containing a strictly smaller
member. For the latter assertion take a difference of radii-subgroups,
i.e. an element in the larger subgroup not in the smaller one; use its
valuation and center at the smaller coset. All these intermediate
balls have pairwise intersection and hence meet by spherical
completeness. Taking each coordinate in the intersection proves the
maximum. The new value avoids every earlier coset by residue
cancellation: if its valuation differed from that of b_i by a
value in vK, divide by the corresponding K-multiple of b_i and
subtract the real residue to improve the approximation. One may minimize corrections to the **current**
remaining rows; their magnitudes are at most comparable to those
of every previous pivot by the choice of pivot order. The minimum
valuation rule then makes all correction coefficients bounded.
These finitely many triangular operations prove the assertion on
W and its inverse. No projected coordinate can vanish, by §1.

Let d₁,…,d_k be positive absolute values of selected z coordinates
whose valuations are a basis of the span of all v(z_j) modulo vK
over ℚ. Then k≥1 and

    s_j = b_j d^{a_j},     b_j>0 in K,     a_j in ℚ^k,
    v(s_j)=v(z_j),          s_0=1.

Use the obvious unit exponents and b_j=1 on the selected coordinates.
The five a_j are distinct. Set

    M = W⁻¹ diag(s_j),      Y = M⁻¹ X,        K' = K(d)^rc ⊂ E.

Thus M preserves the first coordinate, Y₀=1, every Y_j is a unit,
and writing l=1/‖M⁻¹‖ for the least singular value we have

    ‖M‖=O(1),           l ≫ γ,                                     (1)

by §1. We use the operator norm here. All M entries are in K'.

**Orbit rule.** For any positive real tuple c, replacing d by cd is
an ordered K-automorphism of K', since distinct monomials in d have
valuations distinct modulo vK, so the leading term decides every
sign. Extend to real closure. This automorphism fixes standard parts.
It acts on matrices and polynomials over K', **not** on X. After
replacement, the site in the new coordinates has standard part

    y(c)_j = Ȳ_j c^(−a_j).                                         (2)

Consequently any system over K' which stays infinitesimal on that
site after every such replacement has reduced equations vanishing
on the projective closure Z of (2). Over ℂ this is an irreducible
nondegenerate k-dimensional monomial variety: clear the rational
exponents by a common denominator, use linear independence of
Laurent monomials and the selected exponent basis. Positive real
parameters are Zariski dense. In particular if k=1 this is a curve
of degree at least four. Directly, its degree is the spread of the
five distinct integer exponents after translation and division by
the gcd of their differences (a generic hyperplane pulls back to
that degree and the parametrization is birational).

## 3. Contact counting for the reduced quadrics

Let q=(q₀,q₁,q₂) be an orthonormal basis over K' of the pullback by
M of the three homogeneous quadrics L,F,G, taking
q₀=(L∘M)/‖L∘M‖. The original basis is uniformly conditioned. Inverse
substitution costs O(l⁻²), so on the site

    |q(Y)| = O(e),          e=γ⁴/l²=o(γ²).                          (3)

This estimate persists after the scale replacements with the new
l; the constants in the norm inequality are uniform for fixed K₀. The three
reduced quadrics are independent and contain Z. No nonzero
combination factors into linear forms over ℂ, since Z is irreducible
and nondegenerate. Hence each pair is a proper complete intersection.
It follows that k≤2.

First suppose Z is **not** contained in a surface in the common zero
set. Then k=1. At a general point of Z the three quadrics have
transverse intersection length at most two along Z. Indeed a general
hyperplane meets Z in at least four distinct points, isolated in
the cut common zero set, and the isolated intersection multiplicities
of three quadrics in ℙ³ sum to at most eight by Bézout. This bound
holds even with excess components elsewhere: equivalently cut the
first two quadrics properly, and on their intersection cycle use
only components not contained in the third, with their multiplicities.
At isolated intersections the resulting local numbers are the
lengths by the complete-intersection formula.

Here and below transverse length is the same for **any** linear cut
transverse to the curve at a general smooth point. To recall why,
remove the other components, nilpotents retained along the curve.
There the local scheme is a complete intersection, so is
Cohen–Macaulay. The length after a transverse cut is the generic
multiplicity times the ordinary intersection number with the reduced
curve, by the associativity formula for multiplicity in dimension
one (or filter by the nilradical and restrict to the open set where
the successive coherent quotients on the curve are locally free).
The latter filtration argument works because a transverse parameter
acts injectively on each locally free quotient, so the cut lengths
add.

In the surface case we need the following specific elementary
consequences of the usual
[minimal-degree theory](https://eisenbud.github.io/papers/pdfs/2006-002.pdf).

* A surface component S containing Z is nondegenerate of degree at
  least three, and at most four by cutting the first two quadrics.
  Degree four would give the entire complete intersection reduced:
  it has generic multiplicity one and no embedded components. Then
  its quadratic ideal has dimension only two, impossible. Thus S
  has degree three; the residual component is a plane. Both are
  defined over ℝ, by uniqueness of their degrees.
* The ideal of S is generated by the three quadrics, they are the
  signed minors of a real two-by-three matrix of linear forms
  up to basis, and their space of linear syzygies has dimension two.
  For an explicit verification write the first two quadrics as
  ac+bd, ae+bf with a,b defining the residual plane. The determinant
  cf−de is nonzero on the generic plane point, since the complete
  intersection has multiplicity one there. It vanishes on S and
  is independent of the first two. These three quadrics are maximal
  minors (use columns (c,d), (e,f), (−b,a)). Their ideal has height
  two, so Hilbert–Burch gives resolution with three generators in
  degree two and two relations in degree three. Hence it is unmixed
  of degree three, equal to the prime ideal of S. This also verifies
  the assertions for the given basis of reduced quadrics.

We next cut S by an additional cubic, without assuming that its
equations before reduction were exact minors.

## 4. Recovering a cubic at the cost of one singular value

In the surface case consider the multiplication map over K'

    Φ : (linear forms)³ → cubics,            A ↦ A·q.

The reduction has rank 13 by §3. Let σ be the **larger of the two
smallest** singular values, so σ=o(1). Choose orthonormal right
singular vectors A,B for these two singular values, with A taken for
σ. The reductions are a basis of the linear syzygies. All singular
value arguments over real closed fields use ordinary polynomial
linear algebra by transfer.

Let m=A×B be the signed minors. Their reductions are a common
nonzero scalar times the reduced q. Indeed the two syzygies span
the Hilbert–Burch rows; their cross product is proportional to the
quadrics, also after a constant basis change in the generators.
More quantitatively, there is a scalar u in K', bounded and bounded
away from zero in magnitude, such that

    q = u m + O(σ)                                                   (4)

in coefficient norm. In fact q×m=A(q·B)−B(q·A) has norm O(σ).
The linear map D↦D×m on triples of quadrics has just the kernel
of scalar multiples of m after reduction, by the absence of a
common factor and equality of degrees. It kills m before reduction
too, so the restriction to the orthogonal complement has bounded
inverse on its image. This proves (4).

The first minor has quadratic-matrix rank ≤4, being a difference
of products involving four linear forms. But the smallest singular
value of the matrix of q₀ is at least a positive constant times l²,
since L has matrix diag(−1,1,1,1,1) and ‖L∘M‖=O(1).
Consequently

    σ ≥ c l² > 0.                                                   (5)

Form the unit cubic h=(A·q)/σ. Its reduction does not vanish on S:
it is orthogonal to the 13-dimensional reduced image of Φ by left
singular-vector orthogonality (the other 13 singular values are
units), and this image is the entire degree-three part of the
ideal of S. On the actual point and after every scale replacement

    |h(Y)|=O(e/σ)=o(1),                                             (6)

by (1),(3),(5). Hence h after reduction vanishes on Z by the orbit
rule, excluding Z=S and proving k=1 also in this case. The cubic
section on S has degree nine, so its generic multiplicity along
Z of degree at least four is at most two. We may work on the smooth
part of S: where an entry of the reduced matrix with rows A,B is
nonzero, the minors locally express proportionality of the two
rows. More precisely, the ratio of rows, say B=tA, is a rational
function on S. It is nonconstant on Z: a constant ratio would put
Z in a hyperplane, since the two rows are independent as triples
of forms. At generic t the three linear forms B_i−tA_i are
independent. Otherwise their common projective plane (or larger
flat) lies in S for generic t, impossible since S is an irreducible
degree-three surface. Here these statements concern the reduced
matrix. On a chart A_j≠0 the ratio is t=B_j/A_j; the three
equations with t freely varying describe a smooth family of
projective lines near generic t by linear elimination. Thus S is
smooth there, and each line is transverse to Z at general points,
since the nonconstant ratio on Z has nonzero differential generically
in characteristic zero.

## 5. A cut that uses only one scalar

All remaining cases have k=1. We are free to replace d by any
positive T with T/d a unit: it has the same ordered-field type
over K as d by the monomial argument. The ordered isomorphism
K(d)^rc → K(T)^rc taking d to T preserves standard parts. Use
subscript T for the transported objects and Y_T=M_T⁻¹X. Formula
(2) now holds with c the positive real standard part of T/d.

In the no-surface case choose any positive real c giving a general
point as in §3, and take T=cd. The selected coordinate i in §2
has (Y_T)_i=±1/c exactly. Use this affine hyperplane in w=1 as
the cut. It is transverse to Z by (2).

In the surface case choose a positive real c giving a general point
y(c) as in §4. Fix j with reduced A_j nonzero there and let t₀ be
the real ratio B_j/A_j there, computed after reduction. Use the
**moving** cut

    P_T = (B_T)_j − t₀(A_T)_j.

There is a T with standard part of T/d equal to c and with
P_T(Y_T)=0 **exactly**. To see this, as a function of T every
transported coefficient is given by a K-semialgebraic function
defined at d and continuous on the interval of all positive
unit multiples of d: any domain boundary or break point of a
one-variable function over K lies in K by real closedness and
cell decomposition, and none is in this interval. More explicitly,
use a formula selecting the chosen algebraic root at d and the
same formula at T. With X held fixed the cut evaluation therefore
varies continuously. At T=c'd for positive real c' its standard
part is the reduced cut on y(c'). This changes sign across c by
the transverse ratio property; choose two close real endpoints
straddling c with no other zero of the reduced evaluation between
them. The semialgebraic intermediate value theorem gives T, with
necessarily the prescribed standard ratio by (2). This step avoids
introducing the ruling parameter as a **second** scalar. Taking
a fixed cut merely tangent to the wanted direction up to o(1)
would not give the quantitative gain below.

Use these transported objects and suppress subscript T. In either
case the affine cut in w=1 is defined over K(T)^rc, with a unit
coefficient allowing bounded elimination. It gives three free
coordinates. Their actual values have standard parts at the
chosen general point.

## 6. Return to original coordinates

We recall two local facts to clarify the use of reductions. For
polynomials with coefficients near real ones, solving equations
with a fixed nonsingular Jacobian minor at a real base point gives
a semialgebraic implicit chart on small fixed boxes, with bounded
derivatives (also in the coefficients), after shrinking the boxes.
The error in the solved coordinates is bounded by a constant times
the residual. These are the usual real implicit-function estimates
with parameters: use a small box on which the Jacobian stays close
to its invertible value, select the unique local solution and use
implicit differentiation. The same finite derivative bounds,
including Lipschitz dependence of derivatives on coefficients on
smaller boxes, hold over E by real closed transfer. All solutions
at inputs in the real closed coefficient subfield belong to it.
Fixed real boxes here may be chosen around the standard parts.

For one remaining variable v, if the reduced scalar restriction has
order one or two at the base point, then |f(v)|≤D implies distance
O(√D) to one of at most two choices over the coefficient subfield,
for D infinitesimal. Indeed the first or second derivative stays
bounded away from zero on a small closed interval. In the second
case choose a minimizer v₁ of |f| there, then a minimizer v₂ of
the absolute divided difference at v₁, continuously extended. Its
derivative has magnitude bounded below by half the second derivative
bound, by the usual mean-value estimate for divided differences.
Hence |v−v₁| |v−v₂|≤C |f(v)|. In the first case just the first
minimizer suffices. These real inequalities for the semialgebraic
charts transfer as well. This argument requires no real root of
the perturbed restriction.

**No surface.** On the cut of §5, length at most two means the
Jacobian rank of the three reduced equations is at least two:
the local algebra has maximal ideal modulo its square of dimension
at most one. Solve two actual equations using this minor. The last
reduced restriction has order one or two by the length bound and
implicit elimination. The first move costs O(e), and the remaining
residual is O(e). The preceding rule gives a point in the cut over
K(T)^rc at distance O(√e)=O(γ) in normalized coordinates. The
bounded M suffices to return it to the original frame.

**Surface.** The cut through a general ruling from §5 leaves two
independent reduced minor equations with a rank-two Jacobian in
three variables, by the linear description in §4. Choose two
corresponding equations of q, and solve exactly with a remaining
coordinate v varying along the line. In homogeneous normalized
coordinates denote the solution by U(v), w=1. The actual Y moves
to U(v) by O(e). For the *same cut* and replacing q by u m,
the corresponding solution U_*(v) is an **affine line**: impose
the three independent equations B_i−t₀ A_i=0, one of which is
the cut, and use uniqueness of the local implicit solution. Its
reduction is the same line as for U, with a nonzero v direction.
By (4) and the local derivative bounds,

    ‖U''(v)‖ = O(σ)

uniformly on the small interval; derivatives here and below are
with respect to v. Define (1,p(v))=M U(v). Then ‖p''‖=O(σ).
Also q₀(U(v)) is O(σ) **through two derivatives**, since the
corresponding minor vanishes identically on U_*(v), and the two
charts are O(σ) apart through two derivatives. The normalization
of q₀ has ‖L∘M‖=O(1), so differentiating the original sphere
relation gives

    2 |p'|² + 2 p·p'' = (|p|²−1)'' = O(σ),
    hence                    |p'| = O(√σ).                         (7)

This is the short-ruling estimate; a mere bounded inverse chart
would lose a power in the final result.

By §4 the reduction of h on this line has order one or two at
the chosen point: it cuts S with multiplicity at most two along
Z and the ruling is transverse there. The residual h(U(v)) is
O(e/σ) by (6) and the O(e) move. Choose v' over K(T)^rc within
O(√(e/σ)) by the one-variable rule. In **original** coordinates
(7) makes the cost at most

    O(e) + O(√σ) O(√(e/σ)) = O(√e) = O(γ).

Both cases contradict §1, consequence 2. This proves the covering
and hence the uniform fourth-power theorem.

The outlier argument of [the numerical-rank formulation](README.md)
now gives the sufficient condition s₁₃=O(γ⁴/√ln R) for a linear net.
The proof is existential; it does not provide practical constants,
an algorithm for finding the covering, or a converse at exponent four.

Run `python3 -B uniform_four.py | diff -u FOUR-CHECK.txt -` for exact
regression checks on the two kinds of contact, the syzygy defect,
and the scale accounting. These checks are not a formal proof.
