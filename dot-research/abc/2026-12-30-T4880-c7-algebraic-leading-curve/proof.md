# C7: generic linear equal-width mark bounds on irreducible algebraic leading curves

This extends the rational leading-curve theorem to a
genuinely multivalued algebraic leading coefficient
curve. It uses an irreducible planar norm image and
its scaling symmetries, rather than requiring the
quadratic and linear comparison coefficients to
be rational functions of the leading value.

The argument also explains why apparent extra donor
branches at the same leading value do not spoil the
reflection test: their centered norms have a pole
unless they are the same coefficient branch.

## 1. Statement

Let \(\Gamma\subset\mathbb A^3_{A,B,C}\) be a fixed
real algebraic curve whose complex projective closure
is irreducible of degree \(d\), not contained in the
plane at infinity. Assume the coordinate \(A\) is
nonconstant on \(\Gamma\).
Choose any \(N\) real leading coefficient points
\(P_i=(A_i,B_i,C_i)\) of \(\Gamma\), with the \(A_i\)
pairwise distinct, and form

\[
p_i(x)=A_i x^3+B_i x^2+C_i x+D_i .
\]

Use the C7 equal-width, overlapping, strictly
forward translated marked strict runs with disjoint
closed spans.

There is an exceptional leading owner count
\(e\le12d^2+3d\), defined by the finite tests below,
such that the generic old-constant mark bound is

\[
\boxed{
M_{\rm pair}\le
\left(2+\log_3 11+\frac e2+\frac{243}{4}d^2\right)(N-1)
}.
\]

The only case where those finite tests do not apply
is a specific global leading identity; in that
case \(B\) is quadratic (or affine) in \(A\) and
\(C\) satisfies the even-norm derivative relation.
This is exactly the preceding fixed-quartic
translate or affine-leading family, whose entire
upper envelope length is \(O(N)\) for **all**
old constants.

Thus for every fixed irreducible algebraic leading
curve of bounded degree the marked count is generically
linear, including polynomial parametric curves and
leading curves genuinely multivalued in \(A\).
It is not a theorem for arbitrary leading stocks,
nor for all exceptional old constants outside the
specified special family.

## 2. Norm image of a fixed owner

Fix a real owner \(P_i=(a,b,c)\) on \(\Gamma\).
For any donor point \((A,B,C)\) of the leading curve
with \(A\ne a\), let

\[
X=A-a,\qquad
Y=\frac23\frac{(B-b)^2}{(A-a)^2}
 -2\frac{C-c}{A-a}.
\]

The quantity \(Y\) is exactly the monic comparison
cubic's centered root norm \(\nu\). Let
\(F_i(X,Y)=0\) be the irreducible affine plane
curve obtained as the closure of this rational
image of \(\Gamma\).
It has degree at most \(3d\).

Indeed, in homogeneous coordinates
\([T:A:B:C]\), put
\(u=A-aT,\ v=B-bT,\ w=C-cT\).
The rational plane map is given by the
three homogeneous cubics

\[
[\,3u^3:\ T(2v^2-6uw):\ 3Tu^2\,].
\]

Their affine ratios are exactly \(X,Y\).
The image is not a point since \(A\) is nonconstant.
A generic line in its projective image pulls back
to a cubic, whose intersection with \(\Gamma\)
has at most \(3d\) points by Bézout (base points
and multiplicities can only decrease the count
of distinct generic image points).
The closure is irreducible since the source
curve is irreducible.
The degree assertion follows.

In one independent-field transfer edge, as
defined in the preceding mark packets, let
the old donor leading difference be \(X\).
The new donor leading difference is \(\rho X\),
where \(\rho=\sigma\lambda\), \(\sigma=+1\)
for translation or \(-1\) for swapped reflection,
and \(\lambda>0\) is the positive incidence ratio.
The root norm is preserved, so the old donor
satisfies

\[
F_i(X,Y)=F_i(\rho X,Y)=0.
\]

If the two irreducible curves are distinct,
Bézout bounds this intersection by \(9d^2\).
Since the selected leading values are distinct,
this bounds the number of possible old donor
labels for a fixed ratio and sign by \(9d^2\).

If the two curves coincide, their irreducible
polynomials are proportional:

\[
F_i(\rho X,Y)=c_\rho F_i(X,Y).
\]

If \(|\rho|\ne1\), every nonzero monomial of
\(F_i\) must have the same power of \(X\),
because different powers of \(\rho\) have
different magnitudes. Irreducibility then
forces either \(F_i=X\) (impossible since
\(A\) varies) or \(F_i\) to depend only on
\(Y\), a horizontal line over \(\mathbb C\).
The latter means the owner norm is constant
along the donor curve.
For \(\rho=+1\) the old and new donor leading
values coincide, thus the donors are identical,
a forbidden genuine translation.
The only other possibility is reflection
symmetry \(\rho=-1\).

We next show that constant norm or reflection
symmetry requires evenness of a local analytic
norm germ, away from finitely many owners.

## 3. A finite projection exceptional set and unique finite norm germ

We work over \(\mathbb C\) for this part.
The function field of \(\Gamma\) is
\(K=\mathbb C(A,B,C)\), a finite separable
extension of \(\mathbb C(A)\).
By the primitive element theorem there is
a constant \(\theta\) such that
\(E=B+\theta C\) generates \(K\) over
\(\mathbb C(A)\). One can take a real
constant outside a finite set: among the
finitely many distinct field embeddings,
failure to separate two embedded pairs
\(B,C\) is at most one value of \(\theta\)
per pair, unless they already coincide
on both generators (then they are the
same embedding).
Thus \(B,C\) are rational functions of
\(A,E\).

Let \(P_E(A,E)=0\) be the irreducible
projected plane curve relation, and define
similarly \(P_B(A,B),P_C(A,C)\).
All have degree at most \(d\), since
they are images of linear projective
projections of \(\Gamma\); the generic
line pullback/Bézout argument is the
degree-one version of Section 2.
Each relation depends on its second
coordinate (the first is nonconstant).

Exclude the following values/points:

* A-values where the leading coefficient
  of \(P_E\) in \(E\) vanishes, or
  \(\operatorname{Res}_E(P_E,\partial_E P_E)\)
  vanishes. The resultant is nonzero by
  irreducibility and characteristic zero.
  Its degree in \(A\) is at most \(2d^2\)
  by the Sylvester determinant count, and
  the leading coefficient degree is at
  most \(d\).
* A-values where the leading second-coordinate
  coefficient of \(P_B\) or \(P_C\)
  vanishes, at most another \(2d\) values.
* Owner points on \(\Gamma\) where
  the polynomial \(\partial_B P_B(A,B)\)
  or \(\partial_C P_C(A,C)\) vanishes,
  at most \(2d(d-1)\) points by Bézout.
  These polynomials do not vanish identically
  on the curve: the projected relations
  are separable. This last exclusion is for
  the later derivative formulas.

There are at most \(4d^2+3d\) selected
owners in this preliminary exceptional set,
since their A-values are distinct.

At any other A-value \(a\), the roots
of \(P_E(x,E)\) are simple and finite
at \(x=a\); each gives an analytic branch
\(E_\ell(x)\) near \(a\) by the implicit
function theorem over the complex numbers.
Since \(B,C\) are rational functions of
\(A,E\), they are meromorphic on these
branches. They are in fact bounded and
analytic near \(a\): they satisfy the
coordinate relations \(P_B,P_C\), whose
leading coefficients are nonzero at \(a\),
so the roots of each such polynomial in its
second variable are uniformly bounded
near \(a\). Any possible meromorphic pole
is removable.

The branch with the owner's value
\(E_i=b+\theta c\) gives the owner's
values \(B=b,C=c\). More generally any
coefficient point of \(\Gamma\) with
that same \(A,E\) has these same analytic
\(B,C\) values: on the dense open set
where the function-field rational
expressions hold, this is immediate,
and they extend analytically along
the unique simple \(E\) branch. Every
point of an irreducible algebraic curve
is a limit of points of its dense open
set (equivalently, use a local complex
curve branch at that point), so the
analytic values agree at the owner's
point as well.

Consider now the plane norm curve
of Section 2 at \(X=0\). On an analytic
coefficient branch near \(A=a+X\),
if its limiting \(B\) value differs
from \(b\), then \(Y\) has a
second-order pole. Indeed \(B-b\)
has nonzero limit, whereas the
\(C\) difference is bounded.
If the limiting \(B=b\) but \(C\ne c\),
then \(B-b=O(X)\) by analyticity,
and \(Y\) has a first-order pole.
If both limiting values agree with
the owner, its \(E\) value agrees,
and simplicity of the \(E\) branch
forces precisely the same analytic
\(B,C\) germ as the owner's own
branch.

Thus the norm curve has just one
finite-valued local analytic germ
over \(X=0\), namely the owner branch

\[
G_a(X)=\frac23
 \left(\frac{B(a+X)-B(a)}{X}\right)^2
 -2\frac{C(a+X)-C(a)}{X},
\]

where here \(B,C\) denote the
owner's local analytic functions of A.
The displayed quotient singularities
are removable at zero.

For rigor on possible other algebraic
norm branches: \(Y\) belongs to the
finite separable field \(K/\mathbb C(A)\).
Its minimal polynomial over
\(\mathbb C(A)\) is precisely the
irreducible relation \(F_i\) after
monic normalization and \(X=A-a\).
Every conjugate of \(Y\) comes from
an embedding of \(K\), hence from
one of the simple analytic \(E\)
branches described above. At nearby
generic \(A\)-values these give all
roots of \(F_i\) (with possible
repetitions in the norm of \(Y\)
from \(K\)); exclude any isolated
coefficient denominator zeros.
Therefore there is no extra
finite branch omitted by the
local description. This also
covers curves with multiple
parameter preimages; if they
represent the same coefficient
point/primitive branch they give
the same finite germ.

If the norm curve is invariant
under \((X,Y)\mapsto(-X,Y)\), the
reflection of this finite analytic
germ must be another finite germ
at the same point, and the above
uniqueness gives

\[
G_a(-X)=G_a(X).
\]

One can equivalently check this on
a sequence of nearby generic
values using the field conjugates,
then use analytic identity.
The horizontal norm curve also
implies this evenness.

This is the finite-germ reflection
obstruction behind the theorem.

## 4. There are only finitely many even owner germs, or a global translate identity

Let \(D_A\) be the derivation
on the function field \(K\)
extending ordinary \(d/dA\).
It exists uniquely because the
extension over \(\mathbb C(A)\)
is finite separable; for instance
differentiate the primitive plane
equation to determine \(D_AE\)
and then all rational expressions.
On each good analytic branch it
is its ordinary derivative in A.

The first odd coefficient of
the local norm germ at a good
owner is the value of

\[
g_1=\tfrac23 (D_AB)(D_A^2B)-D_A^2C .
\]

If this rational function on
\(\Gamma\) is not identically
zero, there are only \(O(d^2)\)
owners where it vanishes, with
an explicit bound below.
Else \(D_A[(D_AC)-(D_AB)^2/3]=0\),
so in the function field

\[
D_AC=(D_AB)^2/3+\gamma .
\]

Here the constants of the derivation
are exactly \(\mathbb C\): if
an element algebraic over
\(\mathbb C(A)\) has derivative
zero, differentiate its monic
minimal polynomial. The resulting
polynomial of smaller degree
vanishes at that element, hence
all derivative coefficients vanish.
Its minimal polynomial then has
constant coefficients and the
element lies in the algebraically
closed constant field. For a
real leading curve the resulting
constants in these real identities
are real.

On a good analytic branch use
the same variance identity as
in the preceding leading-curve
packet, now with \(f=D_AB\).
The third odd coefficient once
\(g_1\) is an identity is

\[
g_3=- (D_A^2B)(D_A^3B)/18 .
\]

If \(g_3\) is not identically zero,
again there are only \(O(d^2)\)
owners at which an even germ is
possible.

If both identities hold, the
function field integral-domain
property gives \(D_A^2B=0\) or
\(D_A^3B=0\).
Integrating within the field
using its constant field
and \(D_AA=1\) gives

\[
B=uA^2+vA+w,\qquad
C=\tfrac{4u^2}{9}A^3+
  \tfrac{2uv}{3}A^2+
  (v^2/3+\gamma)A+n_0.
\]

Here \(u=0\) is permitted.
These are exactly the globally
even affine-leading or fixed
quartic translate families
classified in the preceding
packet. Their whole-axis
upper-envelope length is \(O(N)\)
for **all** old constants
by that packet's translate
lemma. This is the stated
global special case.

### Explicit exceptional count

For completeness the numerator
degrees of \(g_1,g_3\) on
\(\Gamma\) are bounded
independently of the stock.

Use \(P_B(A,B)=0\).
Its implicit derivative
\(D_AB=-P_{B,A}/P_{B,B}\)
has numerator and denominator
degree at most \(d-1\). Denote
the latter by \(T_B\).
For a polynomial of degree \(r\)
in \((A,B)\), its \(D_A\)
derivative has denominator
\(T_B\) and numerator degree
at most \(r+d-2\), via the
chain rule. Applying the quotient
rule gives \(D_A^2B\) with
denominator \(T_B^3\) and
numerator degree at most \(3d\),
and \(D_A^3B\) with denominator
\(T_B^5\) and numerator degree
at most \(5d\) (the sharper
bounds are \(3d-4,5d-7\),
but are unnecessary).
The analogous statements hold
for \(C\). Hence \(g_1\)
has a numerator of degree
at most \(7d\) in \((A,B,C)\)
after clearing its two
coordinate denominators,
and \(g_3\) a numerator of
degree at most \(8d\).

If either relevant rational
function is nonzero, its
numerator does not vanish
identically on the irreducible
curve. Bézout between the
curve and that hypersurface
then bounds its zero owner
points by \(8d^2\).
Together with the preliminary
\(4d^2+3d\) projection/
derivative exceptional count
of Section 3, this bounds the
discarded exceptional owner
count by

\[
e\le12d^2+3d.
\]

At all other selected owners,
the finite local norm germ is
not even. Its norm image is
therefore neither horizontal
nor reflection invariant,
by Section 3.

## 5. Mark count

Apply the precise field/sample
and transfer reduction of the
preceding polynomial-leading
packet. Discard at most
\(2(N-1)\) old endpoint-charged
marks; the remaining old color
pairs are globally disjoint.
Discard at most \(e(N-1)/2\)
marks at the exceptional owners.
The coefficient-sparse sample
argument leaves at most
\((N-1)\log_3 11\) selected or
field-dependent marks to dispose
of, and all other marks supply
two true independent-field
transfer edges of positive
ratio, with globally distinct
old and new colors.

At a nonexceptional owner, for
each fixed positive ratio and
either sign, the norm image
intersection argument of Section 2
has at most \(9d^2\) distinct
old donor labels. Indeed the
two scaled curves must differ:
nonunit scaling could only
preserve a horizontal norm curve,
unit reflection would require
an even finite germ, and the
identity scaling would be a
same-donor transfer.
Thus at a fixed owner and fixed
positive ratio there are at
most \(18d^2\) transfer edges.

As before, retain individual
transfer edges with owner black
(probability \(1/3\)), both old
and new donor labels white.
Expect to retain \(4/27\)
of all edges. If \(I\) independent
marks survive the field step,
some partition retains at least
\(8I/27\) edges. The resulting
simple bipartite new-edge graph
has the same constant-transfer
equations over the independent
old constants. Cycle summation
forces equal positive ratios at
any owner within one biconnected
block, since its owner coefficient
cannot be contributed by the
other old donors, which are
white. Thus that owner has
block degree at most \(18d^2\).

Summing owner incidences over
blocks gives at most \(N-1\),
as every block contains a white
vertex and the block-cut graph
is a forest. There are at most
\(18d^2(N-1)\) retained edges.
It follows that \(I\le
(243d^2/4)(N-1)\).
Together with the three
earlier disposals this proves
the theorem for algebraically
independent old constants.
The same semialgebraic and
density argument as in the
previous packet transfers it
outside a proper algebraic
exceptional old-constant locus.

## 6. Independent algebraic controls

The first native checker uses seven
explicit polynomial parameter curves,
including genuine multivalued
\(B(A)\) and/or \(C(A)\), a nodal
projection, a double cover of
an identical coefficient branch,
a cubic \(A(t)\), the special
quartic translate family composed
with \(A=t^2\), and the isolated
even-owner example.

For each it gives an explicit
primitive \(E=B+C\) projection
and rational reconstruction of
\(B,C\) from \(A,E\), verifies the
plane relation and its discriminant,
and forms the owner norm image
by polynomial resultant elimination
and exact factor identification.
There are 49 exact owner norm
images, with 41 good projection
owners and 10 reflection-invariant
images. Every good reflection
image satisfies the requisite odd
derivative tests. The checker
independently verifies 28 other
parameter preimage pole/nonpole
conditions: different leading
coefficient tuples produce a pole,
while the same tuple double cover
has the same finite branch.
It checks degree bounds and
nonunit scaling symmetry against
the actual irreducible norm
polynomials. The nodal same-tuple
owners are correctly excluded by
the primitive projection discriminant.

The second exact checker uses
genuinely nonparametric algebraic
curves built on the elliptic relation
\(b^2=a^3-a+1\), first with
\((A,B,C)=(a,b,ab)\), then with
\((A,B,C)=(a,a,b)\).
It gives their primitive plane
projection polynomials and finite
bad values, exact owner norm
relations by resultant and
reduction in the elliptic function
field, derivative tests, and
reflection tests. Fourteen exact
owner/branch norm images are
checked, thirteen at good projection
owners. All fourteen other-preimage
leading pole coefficients are
verified exactly (order two for
different B, order one for
equal B but different C).
These are real algebraic curve
controls, not merely rational
parameter graph examples.

The proof is independent of those
finite replays and covers the
arbitrary irreducible degree-d
space-leading curve as stated.
