# An exact rank-six obstruction to transferring planar strip powers to 3D balls

The [four-dimensional strip construction](../../../notes/75_strips_and_four_dimensional_scales.md)
uses a common sample at all thresholds by realizing thin
strips to arbitrarily small power error. It is natural to
ask whether merely refitting its quadratic coordinates
could achieve this in dimension three. Here is a barrier
to that specific analytic route, allowing completely
arbitrary nonlinear three-dimensional coordinates.

Use a finite planar roster `(X_i,Y_i)` unisolvent for
quadratic polynomials (the evaluation map of the six
quadratic/linear/constant monomials is injective).
For strips with real μ,ν and width W>0 in
`|Y−μX−ν|<W`, define exterior powers
```
             Q(μ,ν,W;i) = (Y_i−μX_i−ν)² − W² .
```
An exact transfer is allowed arbitrary common sites
p_i in R³, arbitrary real ball centers and positive radii
for each row, and arbitrary positive **separable**
normalizations on the rows and site labels. The premise
is that the exterior ball power matrix, after those
normalizations, equals Q. This is not just sign agreement;
nonseparable per-incidence rescalings are not assumed.

## 1. Six features are necessary even if all 3D positions are free

Any exterior ball power matrix on common 3D sites has
rank at most five: its columns factor through
(1,p_i,||p_i||²). Positive diagonal scalings preserve rank.
By unisolvence, the rank of Q is exactly the row rank
of its coefficient vectors
```
         (μ², −2μ, 1, 2μν, −2ν, ν²−W²) ,
```
in the basis (X²,XY,Y²,X,Y,1).

If there are three distinct slopes and for each slope
three distinct offsets at one fixed width for that slope,
these vectors span R⁶. Indeed any annihilating functional
gives the coefficient polynomial
```
 a μ² − 2b μ + c + 2d μν − 2e ν + f(ν²−W²).
```
For each fixed slope it is a quadratic polynomial in ν
vanishing at three distinct roots, so f=0 and dμ=e.
Two slopes give d=e=0 and the three slopes then force
a=b=c=0. Thus no exact transfer exists under these
very weak multiplicities of specified strip queries.
This applies to the parameters of note 75, even using
one prefix depth and choosing three offsets and slopes
there. Its large retained grid is unisolvent: at least
three distinct X columns have ≥3 distinct Y coordinates
each (otherwise |D|≤2M+2(k−2)<kM/2 for large k);
vanishing on their sites makes the three coefficients
as a polynomial in Y vanish identically in X.

## 2. Uniform numerical separation on a fixed subtable

Take the six planar sites
(0,0),(1,0),(−1,0),(0,1),(0,−1),(1,1),
and the nine strips with μ,ν∈{−1,0,1}, at any fixed
0<W≤1. Every matrix rank ≤5 differs entrywise from
this Q by at least **1/72** in maximum absolute error.
Consequently no sequence of arbitrarily ill-conditioned
3D placements and separable positive scalings can
converge to these normalized exterior powers.

Let V be the 6-by-6 monomial evaluation matrix, with
one row per site. Coefficients of an evaluated
quadratic are recovered by the elementary centered
differences at ±1 along the two axes and the mixed
difference on the four corner sites (0,0),(1,0),
(0,1),(1,1). In particular
|||V^{−T}|||_∞=4: the largest column sum of V^{-1}
is its (0,0) sample column, contributing one each
to X²,XY,Y² and the constant. Let C be the 9-by-6
strip coefficient matrix, so Q=C V^T. Evaluating the
coefficient polynomial above and taking centered
differences on the query grid recovers a,b,d,e,f with
absolute sizes ≤2||Cz||_∞ for coefficient vector z.
Then c=F(0,0)+W² f is at most 3||Cz||_∞. Thus
||Cz||_∞≥||z||_∞/3. If M has rank≤5, take
w≠0 in its right kernel with ||w||_∞=1. We get
```
  ||(Q−M)w||_∞ = ||C V^T w||_∞ ≥ 1/(3·4),
```
whereas it is at most 6||Q−M||_{entry,max}. This
proves the quantitative obstruction without any bound
on sites, centers, radii or the chosen normalizations.
Other finite normalized grids give related bounds by
their evaluation/finite-difference conditioning.

## 3. If exact fitting is possible, the line axes can be too sparse

Suppose instead that exact fitting is possible for
some strip family on the same kind of unisolvent
roster. Its coefficient rows then admit a nonzero
annihilating functional as above. If all widths are
one fixed W, the allowed dual points (μ,ν) lie on
the corresponding nonzero conic (possibly degenerate).
The same is true with arbitrary widths if at least
one axis (μ,ν) has two distinct tested widths:
subtracting its two rows forces f=0, so the conic
does not depend on W. No statement is made in the
case of completely varying width with only one
width per axis.

A fixed base planar point (X,Y) corresponds to a dual
line ν=Y−μX, whose intersections with a nonzero conic
number at most two unless it is fully contained. At
most two distinct dual lines can be components of the
conic (equivalently their distinct linear factors must
divide a polynomial of degree at most two). Hence,
except for at most two exceptional base points, each
site lies on at most two **exact center lines** in
the original plane. To hit all such k-heavy exact
line traces, first buy those exceptional points if
present, then one actual point per remaining heavy
line. There are at most 2N/k such lines by counting
incidences; the weighted statement follows by summing
weights of incidences as well. This would give only a
linear base net in an exact-line subconstruction like
the first step of note 75. It does not bound general
positive-width strip traces of conic-axis families.

The obstruction concerns normalized numerical
powers and their approximations. An actual ball fit
needs only preserve strict signs; it can change every
power by a highly nonuniform amount across incidences.
Neither sign rank ≥6 nor the failure of arbitrary
unrestricted three-dimensional realizations follows.
This is therefore a barrier to the direct power-lift
route, not a solution of C1.

Run `check.py` for exact scaffold rank, width variation,
and finite inverse-norm comparisons.
