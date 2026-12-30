# C6: a single planar face lift for generic second-order small clusters

This generalizes the far-separated cluster obstruction to
near-degenerate polygon faces without an a priori finite
midpoint margin. It requires neither a radial shell nor
thin-plane reference shape. Its main restriction is the
fixed convex first-order cluster stock and generic
second-order face-height lifts. Arbitrary exterior motions
converging to fixed noncentral witnesses are allowed.

## 1. Setting and theorem

Use stereographic coordinates in R³ for an inscribed
four-polytope, so true supporting facets correspond to
empty-interior (nearest) spheres, empty-exterior (farthest)
spheres, or support planes. The exact full contact set
and strict outsider inequalities are preserved.

Translate the reference cluster center to zero. Fix a
full-dimensional convex three-polytope K with distinct
vertex stock a_i, and consider local labels

$$p_i(\varepsilon)=\varepsilon a_i+
 \varepsilon^2 b_i+o(\varepsilon^2),\qquad
\varepsilon\downarrow0.$$

The remainders are uniform on this fixed finite stock.
Exterior labels have arbitrary convergent motions

$$w(\varepsilon)\longrightarrow w_0\ne0,$$

again a fixed finite list. Their limits may repeat and
no first derivative is required. We consider actual
facets with at least two local contacts and at least
one such exterior contact.

For every nontriangular polygon facet F of K, let n
be its unit outward normal, with n·a_i=λ on F.
Write its vertex positions as a_i=u_i+λn, expressed
by orthonormal planar coordinates u_i.
Examine the signs of n·w_0 over ALL exterior labels.

There are exactly the following three mutually
exclusive candidate spherical/plane regimes for a
crossing support of this angular face:

* If some n·w_0>0, define
  r=min_{n·w_0>0} ||w_0||²/(2n·w_0).
  The only possible finite/infinite branch near
  that exposed direction is finite nearest
  support with limit center r n.
  Set σ=+1.
* If all n·w_0<0, define
  r=max_w ||w_0||²/(-2n·w_0).
  Only finite farthest support with limit
  center −r n is possible.
  Set σ=−1.
* If all n·w_0≤0 and at least one equals zero,
  only infinite-center or plane supports can
  occur at that direction.

In the finite cases attach to F the **single
second-order face lift**

$$
(u_i,H_i),\qquad
H_i=n\cdot b_i-\sigma\frac{\|a_i\|^2}{2r}.
$$

In the infinite/plane case attach instead the
single lift H_i=n·b_i.
If a polygon has four vertices we may use K4
instead. For every larger polygon assume its
indicated lift is full-dimensional with
triangular facets. This is a generic condition
on fixed b_i: the in-plane polygon vertices
are in strictly convex position (no three
collinear), and varying n·b_i independently
makes each four-point degeneracy determinant
a nonzero polynomial. The finitely many
face determinants can all be avoided
simultaneously.

For sufficiently small ε>0, **every pair of
local contacts of every true crossing
facet is in one of the following graphs**:

* the ordinary 1-skeleton of K;
* the planar hull graph of the one
  indicated lift attached to its polygon
  face F.

Their union on the local labels has
proper chromatic number at most 18.
Thus each such facet contains a
local supported pair, with an
independent fraction at least 1/18
in this supported family, also for
arbitrary nonnegative label weights.

This is an asymptotic theorem for the
specified fixed first/second-order
geometry. It is not an arbitrary
all-orders perturbation theorem or
an unrestricted 4D independence
bound. Its value is that exterior
witness count or different exterior
first jets do NOT increase the number
of necessary polygon lifts, and an
actual positive radial-shell-type
midpoint margin is no longer needed
at the near-degenerate first-order
polygon face.

## 2. First-order support face and the unique center branch

Let a true support sphere with local contacts
and exterior witness have center c(ε).
Use σ=+1 if it is nearest support (maximize
L=c·p−||p||²/2) and σ=−1 if farthest
(then maximize −L). Plane supports can
directly use their oriented unit normal.

The contact tie with any exterior w gives

$$
2c\cdot(w-p_i)=\|w\|^2-\|p_i\|^2 .
$$

Since p_i→0 and w→w_0≠0, it bounds
||c|| below by a positive constant,
uniformly for the finite exterior stock.
For sphere supports put
v=σ c/||c||; it has unit norm.
Divide the signed local score by
ε||c||. The leading term is v·a_i.
By compactness any converging direction
subsequence therefore has the
corresponding first-order local labels
as co-maximizers of a nonzero linear
functional on K. For a plane support
divide its oriented linear score by ε
and get the same conclusion.

A pair not already an ordinary hull
edge must, in such a limit, share a
proper exposed face of K. Its midpoint
is in the relative interior of a
unique angular polygon facet F (the
pair is a diagonal, not an edge).
Hence its limiting signed direction
is necessarily F's outward unit
normal n. All subsequent analysis is
for this fixed face and pair.

Pass, if needed, to a subsequence
with fixed exterior witness label
and fixed sphere orientation σ
(finite choices). If the center norm
has a finite limit r>0, its limiting
center is σ r n. The local sphere
scores tend to zero because p_i→0.
For a nearest sphere the limiting
exterior comparisons are

$$r\,n\cdot w_0-\|w_0\|^2/2\le0,$$

with equality for the selected
exterior witness. Such equality
requires n·w_0>0. The inequalities
force r at most the ratio for
every positive projection, and
equality forces it equal their
minimum. Thus the specified
finite nearest limit is unique.

For a farthest sphere the
exterior comparisons must be

$$-r\, n\cdot w_0-\|w_0\|^2/2\ge0,$$

with equality for the witness.
Every exterior projection must
be strictly negative. These
inequalities force r at least
every corresponding ratio, and
equality forces their maximum.
Again this finite branch is unique.

If ||c||→∞, divide the exterior
inequalities and witness equality
by ||c|| and use the limiting
signed direction n. The
inequalities require n·w_0≤0
for every exterior label, and
at least one equals zero (the
selected exterior witness).
Exactly the same condition holds
for an oriented support plane,
whose level through a local p_i
tends to zero. Thus an infinite
or plane branch requires no
positive and at least one zero
projection.

These possibilities are mutually
exclusive solely by the signs of
the fixed limit projections. In
particular the nearest/farthest
curvature sign and finite value
cannot vary among actual
crossing facets approaching the
same diagonal angular face.
The exterior witnesses need
not have fixed first jets for
this conclusion.

## 3. Second-order local support

For sphere supports, expand the
normalized signed score at a
local label:

$$
\frac{\sigma L_c(p_i)}{\varepsilon\|c\|}
=v\cdot a_i+
 \varepsilon\left(v\cdot b_i
 -\frac{\sigma\|a_i\|^2}{2\|c\|}\right)
 +o(\varepsilon).
$$

The error is uniform on the fixed
finite local stock: the centers'
norms are bounded below, and all
local remainder terms are o(ε²).
For plane support the analogous
formula has no curvature term.

Along the preceding face limit,
v→n and the coefficient in
parentheses tends to the fixed
H_i of the face, because the
finite center branch has its
unique fixed r,σ or the center
norm tends to infinity. On F
remove the common normal
coordinate λ(v·n). In planar
coordinates there remains

$$
v_{\parallel}\cdot u_i+
\varepsilon H_i+o(\varepsilon).
$$

If ||v_parallel||/ε is unbounded,
pass to a subsequence where it
tends to infinity and normalize
by ||v_parallel||. A unit
tangential linear score then
co-maximizes the pair on the
strict convex angular polygon.
Any pair on an exposed face of
a convex polygon with no collinear
vertices is a polygon boundary
edge, contradicting its being
a diagonal of F.

Otherwise pass to a bounded
subsequence v_parallel/ε→ξ.
Divide by ε. The contact pair
co-maximizes the nonzero
linear score

$$\xi\cdot u_i+H_i$$

on the lifted 3D polygon stock.
The height component has
coefficient one. For the
assumed triangular full-dimensional
lift hull this makes the pair
a graph edge (or use the
complete four-label graph).

This covers every possible
sequence of hypothetical
violating pairs. The actual
exterior witness label, angular
pair and relevant face belong
to fixed finite inventories,
and the above normalization
always has an appropriate
subsequence. Thus a single
sufficiently small ε works
for the whole fixed geometry
and all its actual crossing
facets. There is no assumption
that the actual facet
combinatorics stabilize
before this argument.

## 4. Constant local color count

The selected graph has the ordinary
angular hull skeleton plus one
planar lifted graph per nontriangular
angular face. Consider any selected
set of s labels. On each angular
face F write s_F for its number of
selected vertices.

Draw all angular hull edges
on the boundary sphere of K.
For each polygon face with
exactly two selected vertices,
its lifted graph supplies at
most one pair; draw that arc
inside the polygon face, keeping
duplicates only once. Together
these give a planar graph with
fewer than 3s edges.

Faces with s_F≥3 have at most
3s_F−6 edges in their planar
lift graph induced on the
selected labels. The face-center
incidence graph of these faces
and the selected vertices
is simple bipartite planar,
drawn as one star in each
convex face interior. Its Euler
bound gives
sum_F(s_F−2)≤2s.
Thus all these lift graphs
contribute at most 6s edges
in total. The union's
induced-edge count is
strictly less than 9s, and
it is 17-degenerate and
properly 18-colorable.

The same local graph can be
used as a supporting graph
at a qualifying first-divergence
child in a ≤3-branch hierarchy,
as in the other C6 cluster
theorems. If each local
geometry meets this
first-/second-order condition,
the proper color bound is
18h for depth h. Such a
hierarchy is an additional
geometric hypothesis, not
claimed for arbitrary
inscribed stocks. In particular
reference child-label collapse
or nongeneric higher-order
cofaces is not automatically
covered by this second-order
theorem.

## 5. Actual transfer constructions in all three center regimes

The single lift per face is physically meaningful.
We give exact local template constructions making
its upper triangular faces into true crossing
tetrahedra, for each of the three regimes.

Take a top polygon facet of K in z=1, with
noncollinear convex-position planar coordinates
u_i, and all other angular vertices strictly
below it. Choose second-order perturbations
vertical, b_i=z_i e_z. Put the small local stock

$$p_i=(\varepsilon u_i,\ \varepsilon+\varepsilon^2 z_i)$$

on the top face; other local labels follow
their corresponding fixed angular positions
and vertical second-order perturbations.
There is one exterior witness in each case.

### Finite nearest center

Take witness w=(0,0,2r), r>0 fixed.
The indicated top lift has heights
H_i=z_i−||a_i||²/(2r). Let T be any
strict upper triangular face of that
lift (its planar triangle vertices are
noncollinear).

Solve the sphere center c through
the three perturbed local T labels
and w. Use the two contact differences
between T labels, divided by ε, and
the equality with w. At ε=0 these
three equations have full independent
normal/tangent rank: the local
differences span the tangent plane,
and w is nonzero normal. Thus the
center is analytic for small ε, with
limit r e_z and tangential component
O(ε). The rescaled second score
differences on the top polygon
are exactly those of the prescribed
upper lifted triangle, because the
two tie equations uniquely determine
the planar slope of that triangle.
All other top labels are strictly
below by the upper-lift margin;
all lower reference labels are
strictly below already at leading
(first-order) scale. The witness
ties by construction. Hence T+w
is a genuine strict empty-interior
sphere tetrahedron.

### Finite farthest center

Take witness w=(0,0,−2r). Use
the maximum of the signed
negative sphere score. The
indicated top lift heights
are H_i=z_i+||a_i||²/(2r).
The same nonsingular contact
equations give limiting
center −r e_z and tangential
component O(ε). The signed
second scores converge
precisely to those of the
selected strict upper lifted
triangle; all lower angular
labels have the strict
first-order signed deficit.
Thus T+w now supports a
genuine empty-exterior
sphere tetrahedron (all
other projected labels
strictly inside its sphere).

### Infinite-center branch

Take a fixed nonzero tangential
exterior witness w=(W,0) in
the z=0 plane through the
reference center, with W∈R².
The indicated lift heights
are simply z_i. For a strict
upper triangle T of this
lift, write its affine height
plane as z=ξ_T·u+η_T.
Choose W sufficiently small but
fixed so that
|ξ_T·W|<1/2 for every such
triangle T (finitely many).

For the actual sphere center
write c=(c_parallel,c_n), and
use the rescaled unknown
C=ε c_n. Divide the two
local contact differences by
ε. At leading order they
give

$$c_{\parallel}=-C\xi_T.$$

The equality with w has
limiting equation

$$2c_{\parallel}\cdot W-2C=\|W\|^2,$$

because the top local
normal coordinate is ε+O(ε²).
Substitution yields uniquely

$$C=-\frac{\|W\|^2}{2(1+\xi_T\cdot W)}<0.$$

The limiting linear system
in c_parallel,C is nonsingular
(two noncollinear local
tangent differences and
the nonzero denominator
above). Thus actual solutions
converge to these limits.
Consequently c_n∼C/ε
diverges negatively, while
c_parallel stays bounded.
The signed negative score
has unit direction approaching
+e_z with tangential first
coefficient −ξ_T; its
second-order lift score is
z−ξ_T·u, exactly supporting
the upper triangle.
The same strict top and
lower angular comparisons
as before persist. Thus
every such T+w is a
genuine empty-exterior
sphere tetrahedron in
the infinite-center
branch.

In all three cases the
four projected contacts
are affinely independent
for small positive ε:
the local triangle is
nondegenerate, and the
exterior point lies off
its actual plane (for
the infinite case the
determinant is the same
nonzero scaled system
just checked). The inverse
stereographic map on their
support sphere is projective
via its affine squared-norm
identity, preserving this
affine rank. Therefore
these are true simplex
facets of the complete
inscribed four-polytope.
A common sufficiently
small ε handles all
finitely many lifted
triangles in one stock.

## 6. Independent exact native controls

The checker uses the same
rational homogeneous supporting
cofactors for complete actual
inscribed 4-hull verification
as prior shell packets.

Its full-dimensional first-order
reference stock consists of
a seven-vertex top polygon on
a planar parabola (NOT a
circle; squared norms genuinely
vary), at height z=1, and
a distinct five-vertex
bottom polygon at z=−1.
These are its only polygon
facets; side facets are
triangular. Fixed rational
vertical second heights
are chosen so all three
regimes' top lifts and
corresponding bottom lifts
have triangular facets.

For each stock it constructs
all indicated upper-lift
triangles and their real
small-cluster sphere transfers,
then enumerates ALL actual
global facets. Each crossing
contact pair is checked
against the angular graph
and the one correct face
lift graph (including the
opposite regime at the
bottom angular polygon).
Actual supporting sphere
orientation is also checked
for every designated
transferred facet.

There are 24 actual physical
inscribed 4-hulls: 8 finite
nearest, 8 finite farthest,
and 8 infinite-center.
All 120 designated upper
triangles transfer to
true strict sphere facets.
Across the complete hulls
there are 1,136 actual
simplex facets, 480 crossing
facets, 1,440 local pair
checks, and 288 actual
pair occurrences present
only in the indicated lift
graph, not the angular
hull skeleton. The largest
required denominator power
is 13 (some infinite-center
cases require finer scale).
Full rational reference,
height vector, exterior
witness, actual true facet
and support coefficients
are recorded for one
representative of each
regime.

This validates the one-lift
geometric mechanism, not
a generic surrogate for
the complete actual hull.
The theorem supplies a
new restricted architecture
obstruction; arbitrary
higher-order coface
degeneracies and the
unrestricted C6 polynomial
question remain open.
