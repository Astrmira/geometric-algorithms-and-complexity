# C6: angular polygon shell degeneracies have first/second radial-jet graphs

This extends the radial-shell local planarity theorem beyond
angularly simplicial reference hulls and includes actual
osculating sphere contacts, without excluding the delicate
quadratic-scale case. The result is a finite-parameter
asymptotic obstruction for a specified multiscale geometry,
not an unrestricted 4D facet coloring.

## 1. Setting and theorem

Use stereographic coordinates in R³, so true facets of the
inscribed four-polytope correspond exactly to nearest (empty
interior) support spheres, farthest (empty exterior) support
spheres, or support planes, with all other points strict
outside the complete contact set.

Fix a local angular stock of distinct points a_i on the sphere
of radius R centered at zero, with full-dimensional
convex hull K in R³. Angular facets may be arbitrary convex
polygons. Take fixed real radial heights z_i, |z_i|≤1,
and local perturbed labels

$$p_i(\varepsilon)=(1+\varepsilon z_i/R)a_i,\qquad
\varepsilon\downarrow0.$$

Fix a finite list of exterior witness labels with first-order
expansions

$$w(\varepsilon)=w_0+\varepsilon v+o(\varepsilon),\qquad
\|w_0\|\ne R.$$

In particular fixed exterior witnesses, or witnesses moving
by o(ε), are allowed with v=0. There is a positive uniform
radial separation between their finitely many limit radii
and R.

For each nontriangular angular facet F write its supporting
plane n·a=λ with unit outward normal n. Write its angular
vertices as a_i=u_i+λn with u_i∈R² in orthonormal
planar coordinates. Include its **first radial lift**

$$B_1(F)=\{(u_i,z_i):a_i\in F\}.$$

If λ≠0 put c_0=R²/λ. A witness w can produce the
osculating second scaling at this face only if

$$
c_0\,n\cdot w_0-\|w_0\|^2/2=R^2/2 .
$$

For each such witness define

$$
\beta_{F,w}
=-\frac{(c_0 n-w_0)\cdot v}{n\cdot w_0-\lambda},
\qquad
\theta_{F,w}=\lambda\beta_{F,w}/R .
$$

The denominator is nonzero in this case:
the osculating equality implies
2c_0(n·w_0−λ)=||w_0||²−R²≠0.
For each distinct such θ, include the **second radial lift**

$$B_{2,\theta}(F)=\{(u_i,z_i^2-2\theta z_i):a_i\in F\}.$$

If λ=0 there is no such second branch.
Suppose each indicated lift for polygon facets with at least
five vertices is full-dimensional with triangular facets
(the four-vertex case may simply use K4, which is planar).
This is a finite generic condition on the radial heights
for fixed angular stock and fixed exterior first jets:
the planar u_i are distinct convex-polygon vertices, so
each triple is noncollinear, and four-vertex coplanarity
in each lifted 3D set is a nonzero polynomial in the
independent radial height variables. For the second lift
the squared leading coefficients in the determinant
are nonzero by the same planar triples.

Then for all sufficiently small ε>0 the following graph
contains an edge in the **local set of every true facet
with at least two local contacts and at least one such
exterior contact**:

* the 1-skeleton of K;
* the planar hull graphs of B_1(F) and all indicated
  B_{2,θ}(F), each on its own angular polygon labels.

In fact every such local pair is an edge of the union for
true simplex facets. There is one harmless plane-supported
whole-face case for nonsimplicial facets, where the
angular polygon already supplies an edge without
requiring every pair to be selected.

If each angular polygon admits at most B distinct
osculating θ values, this supporting graph has proper
chromatic number at most 18+12B. For fixed or o(ε)
exterior witnesses there is at most one, θ=0,
giving at most 30 colors, **independent of polygon size
and number of exterior labels**. A homogeneous
fraction at least its reciprocal is independent
of the supported local facet family, also for arbitrary
nonnegative label weights.

The construction of the graph and bound are local to
this shell hierarchy, not an all-stock statement. In
particular exterior limit witnesses with norm R are
not covered, and allowing an unbounded number of
different first-jet θ values would lose the constant.

## 2. First reduce a nonedge pair to a unique angular face

The quantitative radial-shell lemma from the preceding
packet applies without requiring triangular angular
faces for its **cofacial** conclusion. Any angular
pair not sharing an exposed face has a midpoint in the
interior of K and a positive uniform boundary margin.
The finitely many such margins are fixed and independent
of ε. A true support sphere containing a local label
and an exterior w with separated radial norm has center
norm bounded below uniformly by the radial witness
triangle-inequality estimate. Thus its local support
scores differ from the angular linear support by
O(ε), uniformly. Support planes have the same estimate.
For sufficiently small ε, any two local contacts must
share an angular exposed face.

If their pair is an angular hull edge, it is already
in the chosen graph. Otherwise they are nonadjacent
vertices of a nontriangular angular face F. Such a
pair belongs to a unique 2-face: the intersection of
two distinct facets of a 3D polytope has dimension at
most one, and a segment between distinct extreme
vertices in that intersection would be an edge.
Its midpoint is in the relative interior of the
polygon F. We need only prove this pair is an edge
of one of the indicated lifted planar hull graphs,
or the harmless whole-face support case.

## 3. Sphere support: first and second jet dichotomy

Use the unnormalized score

$$L_c(p)=c\cdot p-\|p\|^2/2,$$

where c is the actual support sphere center.
Nearest-sphere contacts maximize it and farthest
contacts minimize it. For a facet with a fixed
outside witness, local pair contacts compare
against every point in F, even if other actual
contacts are not from F.

Write c=c_parallel+c_n n relative to F.
Substituting p_i=(1+ε z_i/R)(u_i+λn) into L_c
and subtracting the common value λc_n−R²/2
gives the exact score on F:

$$
c_{\parallel}\cdot u_i+\varepsilon\kappa z_i
+\frac{\varepsilon}{R}z_i(c_{\parallel}\cdot u_i)
-\frac{\varepsilon^2}{2}z_i^2,\qquad
\kappa=\lambda c_n/R-R.
$$

We argue by contradiction along any sequence
ε→0 with the same local pair not in the chosen
graph and the same exterior witness label, possible
by finiteness of the inventory. Cases where the
true facet changes do not alter the argument.
Let

$$W=(c_{\parallel},\varepsilon\kappa).$$

### First scaling

If ||W||/ε² is unbounded, pass to a subsequence
where it tends to infinity. The first two terms
are the linear score of (u_i,z_i) with coefficient
vector W. The last two terms have magnitude
bounded by Cε||c_parallel||+ε²/2, with fixed
C from the angular face stock. Relative to
||W|| this tends to zero. After dividing by
||W|| and passing to a unit-direction subsequence,
the actual contact pair is a co-maximizer (or
co-minimizer for farthest support) of a nonzero
linear score on B_1(F). Since its hull is
simplicial, the pair is a hull edge, contradiction.

This includes unbounded sphere centers, and
also all cases not in the delicate regime of
vanishing first-order radial coefficient.

### Bounded first-jet scale: forced osculation

Otherwise pass to a subsequence with
||W||=O(ε²). Then c_parallel=O(ε²) and
κ=O(ε). The possibility λ=0 is excluded because
then κ=-R is nonzero. Thus
c=c_0 n+Δc with c_0=R²/λ,
Δc_parallel=O(ε²), Δc_n=O(ε).

At ε=0 every angular vertex of F has
L_{c_0 n}(a_i)=R²/2. The equality with the
outside witness forces its limit w_0 to
meet the osculating sphere, precisely the
condition of section 1. Since ||w_0||≠R,
its normal coordinate differs from λ.

The crucial exact cancellation on local
radial perturbations is

$$L_{c_0 n}(p_i)=R^2/2-\varepsilon^2 z_i^2/2.$$

There is **no** first-order radial term.
For the exterior witness expansion,

$$
L_{c_0 n}(w(\varepsilon))
=R^2/2+\varepsilon(c_0n-w_0)\cdot v+o(\varepsilon).
$$

At a true contact equality between p_i
and w, subtract the two base scores:

$$
\Delta c\cdot(w(\varepsilon)-p_i)
=-\varepsilon(c_0n-w_0)\cdot v+o(\varepsilon)
-\varepsilon^2 z_i^2/2.
$$

Divide by ε. As Δc_parallel/ε→0, and
the normal component of w−p_i tends to
n·w_0−λ≠0, this yields

$$\Delta c_n/\varepsilon\longrightarrow
 \beta_{F,w}.$$

In particular for a fixed or o(ε)-moving
exterior witness, β=0 and the linear
radial coefficient disappears also
at this second scale.

Now divide the exact local score by ε².
The in-plane vector c_parallel/ε² is
bounded; pass to a subsequence with
limit ξ. The coefficient of z_i is
κ/ε = λ Δc_n/(Rε)→θ_{F,w}.
The small mixed term tends to zero.
Thus the limiting score is

$$
\xi\cdot u_i+\theta_{F,w}z_i-z_i^2/2
=\xi\cdot u_i-\tfrac12(z_i^2-2\theta_{F,w}z_i).
$$

This nonzero linear functional supports
the pair on B_{2,θ}(F), with reversed
orientation for farthest support.
The assumed triangular lift hull again
makes the pair a hull edge, contradiction.

Every sequence admits one of these
subsequences. Since all angular pairs
and exterior witness labels are finite,
this proves a single sufficiently small
positive ε threshold for the whole fixed
geometry, not a separate choice depending
on an eventual actual support facet.

### Plane supports

For a support plane with linear normal v,
the corresponding local score, after
subtracting a common term, is

$$
v_{\parallel}\cdot u_i+
\varepsilon(\lambda v_n/R)z_i+
(\varepsilon/R)z_i(v_{\parallel}\cdot u_i).
$$

Let W=(v_parallel,ε λv_n/R).
If W≠0, the last term relative to ||W||
is O(ε), so the same normalized
first-lift argument proves the pair
is an edge for sufficiently small ε.
If W=0, the nonzero plane normal is
perpendicular to F and λ=0. Every
radially perturbed label of F then
has the same plane score exactly.
If the pair consists of contacts,
the entire angular face label set
is included in the actual contact
set, which therefore contains an
angular hull edge. For a simplex
4D facet also containing an exterior
witness, this case is impossible on
a nontriangular polygon (four or
more labels of F plus exterior).
It is harmless for selecting one
local edge in nonsimplicial facets.

This completes the uniform local
graph inclusion and selection theorem.

## 4. Why the union has only linearly many edges per induced subset

It is not necessary to bound how many
polygon faces meet any one angular
vertex. Consider any selected subset
S of s angular labels and let s_F be
the number in polygon facet F.

For every face with s_F≤1 there is
no local graph edge. For every face
with s_F=2, the union of all its
lift graphs can contribute at most
the one pair. Draw that pair within
the angular polygon face on the
sphere boundary of K, and draw
ordinary angular edges along their
true boundary edges. These jointly
form a simple planar graph: each
face interior has at most one new
arc and distinct face interiors do
not overlap. Duplicates can be
discarded. It has fewer than 3s
edges for nonempty S.

For faces with s_F≥3, each attached
3D hull graph induced on the selected
labels is planar and has at most
3s_F−6=3(s_F−2) edges. The angular
face-vertex incidence graph between
these faces' centers and all selected
vertices is simple bipartite planar.
Draw each facial star within its
own convex face on the boundary
sphere. The graph has s+f vertices
and sum s_F edges, at most 2(s+f)
by bipartite planar Euler counts.
Thus

$$\sum_{F:s_F\ge3}(s_F-2)\le2s.$$

At most 1+B lift graphs are attached
to each such angular polygon.
Their total induced edges are at
most 6(1+B)s. Together with the
previous planar graph there are
fewer than (9+6B)s edges.

Every nonempty induced set therefore
has a vertex of degree at most
17+12B, and reverse degeneracy
deletion yields a proper coloring
with 18+12B colors, as claimed.
For fixed exterior witnesses B≤1,
the bound is 30. Combined along
a bounded-branch cluster hierarchy
where the same off-radial witness
and radial-jet hypotheses hold
at each first-divergence cluster,
one obtains the corresponding
O(h(1+B)) coloring, by summing
these induced edge capacities
at the h disjoint-cluster levels.
Such application requires the
actual first-jet hypotheses at
each cluster; no unrestricted
hierarchy existence is claimed.

## 5. Positive second-jet transfer: all lower triangles

The second lift is not a technical
artifact. There is a concrete
physical construction where it
controls exact transferred facets
and the first lift graph alone
is insufficient.

Take R=1, an angular top polygon
F on the circle in plane z=3/5
of radius 4/5, and any finite set
of other angular vertices strictly
below that plane, chosen so the
angular stock is full-dimensional.
Perturb their radii by the fixed
heights z_i as before. Put

$$w(\varepsilon)=(0,0,3+3\theta\varepsilon).$$

With outward n=(0,0,1), λ=3/5,
the osculating sphere has center
c_0 n=(0,0,5/3) and radius 4/3.
Its tangent point along the
positive normal axis is w_0=(0,0,3),
off the angular radius. The exterior
first jet v=(0,0,3θ) gives

$$
\beta=-\frac{(5/3-3)3\theta}{3-3/5}
=\frac53\theta,\qquad
\lambda\beta/R=\theta.
$$

Thus this single explicit witness
realizes any chosen real second
height parameter θ (fixed w for θ=0).

Let T be any actual lower triangular
facet of the 3D lifted polygon
B_{2,θ}(F), with all outsider lift
values strict. Its three angular
u_i are noncollinear by convex
polygon position. At ε=0 the
three angular points and w_0 form
an affinely independent tetrahedron
in R³, whose unique circumcenter
is c_0 n. For small ε their
circumcenter is the solution of
a nonsingular three-by-three linear
system, analytic in ε. Differentiate
the equality between two local
contacts at ε=0: the base score
has zero first-order term by
radial osculation, so the first
center displacement is orthogonal
to both independent in-plane
differences. Thus its tangential
derivative vanishes,
c_parallel=O(ε²).
The exterior equality gives
the normal derivative β as just
computed.

Consequently the rescaled score
differences on the top polygon
converge to
ξ·u_i−(z_i²−2θz_i)/2,
where ξ is determined by equality
on the three noncollinear
points of T. This is exactly the
strict lower-facet supporting
functional of B_{2,θ}(F).
All other top labels therefore
have strictly smaller sphere
score for sufficiently small
positive ε. Every original angular
label below F already had a
strictly smaller c_0 sphere
score at ε=0, which persists.
The only exterior witness w is
one of the prescribed ties.
Thus T+w is a genuine strict
empty-interior sphere tetrahedron
in the full projected stock, and
a true simplex supporting facet
of its inverse-stereographic
inscribed 4-polytope. Its four
contact points are affinely
independent in R³, as at ε=0;
on their support sphere the
inverse stereographic map is
projective by its affine norm
identity, so their inverse
images are also affinely
independent.

There are finitely many lower
triangles, giving a uniform
sufficiently small ε for all.
If some lower triangle of this
second lift contains an angular
diagonal absent as an edge of
the first lift hull, that pair
is a true new local facet pair
missed by both previous graphs.
Such examples are supplied below,
including θ=0 with a genuinely
fixed exterior witness.

## 6. Independent exact physical replay

The checker uses rational stereographic
inverse coordinates and exact integer
homogeneous cofactor support tests for
all actual facets.

It takes a seven-label top polygon
and five-label bottom polygon on
the two circles z=±3/5 of the
unit sphere. Their only angular
polygon facets are those two
polygons. It constructs fixed
rational radial heights, verifies
full triangular hulls of the
first lifts and the top second
lift, enumerates every actual
lower triangle of the second lift,
and constructs the physical near-
shell stock with the exact witness
(0,0,3+3θε).

Across 16 physical inscribed 4-hulls
at θ=0,1/3,−2/5,3/4 it checks
646 true simplex facets and all
80 designated transferred lower
triangles (each exactly a strict
empty-interior tetrahedron with
the witness). It independently
checks all 320 actual crossing
facets, 960 local contact pairs
and verifies inclusion in the
angular edge, first lift edge,
or appropriate second lift edge
graph. There are 46 actual
local pair occurrences absent
from the angular and first lift
graphs but present in the
second lift graph. The maximum
required radial perturbation
denominator power among these
controls is 6. Actual complete
rational angular coordinates,
radial heights, ε, second-only
edge, corresponding true facet
and exact support cofactor are
recorded for four representative
stocks, including the fixed
witness θ=0.

This establishes the actual
second-order geometric mechanism,
not only the asymptotic obstruction.
It offers a new constant-color
bound for qualifying shell
hierarchies despite large angular
polygon faces, but does not
claim a universal C6 polynomial
lower or construction.
