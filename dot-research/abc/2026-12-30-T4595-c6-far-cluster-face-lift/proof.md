# C6: arbitrary far-separated clusters have planar face-lift supporting graphs

This is a general small-cluster/far-witness obstruction for
stereographic stocks in R³. Unlike the thin-planar and
radial-angular-shell constructions, it needs no planar
projection stability or co-spherical reference shape.
The cluster may be full-dimensional and contain interior
or nonextreme boundary labels.

## 1. Finite local condition

Use stereographic coordinates of an inscribed four-polytope,
so each true supporting facet corresponds to an
empty-interior sphere, empty-exterior sphere, or supporting
plane, with the complete actual contact set. The inverse
projection and sphere/plane score identity are stated in
the preceding radial-shell theorem.

Let S be a finite cluster of the projected stock. Translate
any chosen reference center m to zero and define its radial
interval and squared radial spread by

$$r_-=\min_{p\in S}\|p\|,\qquad
  r_+=\max_{p\in S}\|p\|,\qquad
  \Omega=r_+^2-r_-^2.$$

Assume first its convex hull K is full-dimensional in R³.
Call a pair of cluster labels **cofacial** if both belong
to a common proper supporting face of K; the labels
need not be hull vertices. Otherwise their midpoint is
strictly interior to K, since a support at the midpoint
would include both endpoints. Define the positive finite
margin

$$
\gamma=\min_{\{i,j\}\ {\rm not\ cofacial}}
  \operatorname{dist}\bigl((p_i+p_j)/2,\partial K\bigr).
$$

If there are no noncofacial pairs, the margin condition
below is vacuous.

Suppose an actual support sphere contains at least two
local contacts and an exterior contact w whose radius
relative to m is separated from the entire local radial
interval by at least H>0:

$$\operatorname{dist}(\|w\|,[r_-,r_+])\ge H.$$

If

$$\Omega/H<\gamma,$$

every local contact pair is cofacial in K. For plane
supports this conclusion holds automatically without a
radial witness restriction.

Moreover there is a fixed graph on the cluster labels,
defined from K alone, of proper chromatic number at most
18, that contains an edge wholly in the local contact
set of every true supporting facet meeting this
condition. For true simplex facets crossing the cluster
(with at least one exterior contact), every local pair
lies in the graph. The more general nonsimplicial case
requires only one supported pair, which always exists.

If K is simplicial and has no extra boundary labels
besides its hull vertices, its ordinary planar
1-skeleton alone suffices, giving four colors.
If S has affine dimension at most two, a planar
parabolic lift graph on its entire label set supplies
the same local support without any far-witness
restriction, as described below.

## 2. Far witness implies ordinary hull cofaces

Let c be the support sphere center relative to the
reference center m. A local contact p_i tied to w gives

$$
2c\cdot(w-p_i)=\|w\|^2-\|p_i\|^2.
$$

By Cauchy-Schwarz and triangle inequality,

$$
\|c\|\ge
\frac{|\|w\|^2-\|p_i\|^2|}{2\|w-p_i\|}
\ge\frac{|\|w\|-\|p_i\||}{2}\ge H/2.
$$

The nearest-sphere score can be normalized by 2||c||
to maximize

$$u\cdot p-\|p\|^2/(2\|c\|),\qquad u=c/\|c\|.$$

For any local contact p_i and any cluster label p_j,
the maximum-score inequality directly gives

$$
u\cdot p_j-u\cdot p_i
\le(\|p_j\|^2-\|p_i\|^2)/(2\|c\|)
\le\Omega/H.
$$

Thus its deficit from the linear support function
h_K(u) is at most Ω/H. This uses the squared radial
RANGE, not the squared outer radius, and does not
double the comparison error. For farthest support
maximize the negative score, use −u, and the same
range estimate holds.

If two labels are actual contacts, their midpoint's
deficit from the corresponding linear support is at
most Ω/H. For a noncofacial midpoint interior to K,
the ball centered there of radius dist(midpoint,∂K)
is contained in K. The deficit in every unit
direction is therefore at least that radius, at least
γ. The stated inequality contradicts a noncofacial
pair. Plane supports are already linear.

For a finite rational three-dimensional cluster, the
gamma margin can be checked exactly by its hull facet
inequalities. For every noncofacial midpoint x and
every supporting inequality a_F+n_F·p≥0, compute

$$
\frac{(a_F+n_F\cdot x)^2}{\|n_F\|^2}.
$$

The numerator has positive sign and the minimum of
these rational squared values is γ². Thus the
condition can be tested without numerical root
approximations. The radius-gap H can be any valid
positive lower bound; it need not be the exact gap.

## 3. Planar face-lift support graph, including boundary nonvertices

For each two-dimensional polygon facet F of K, use
ALL cluster labels lying in that facet, including
points on edges or in its relative interior.
Write their planar coordinates as u_i and form
the parabolic lift

$$L_F=\{(u_i,\|u_i\|^2)\}\subseteq\mathbb R^3.$$

Every distinct planar label is a true vertex of
its parabolic hull by strict convexity of the
quadratic. Its convex hull graph is planar
(whether full-dimensional or lower-dimensional).

Restrict an actual nearest or farthest support
sphere to the plane of F. Its score is an affine
function of u plus or minus the squared norm
||u||² (nonzero quadratic coefficient); a support
plane restricts to an ordinary affine function.
Thus the actual contact labels in F form an
exposed face of the parabolic hull of L_F,
including the possibility of the entire hull
when its restriction is constant. Every exposed
face with at least two labels contains a
parabolic-hull graph edge wholly among them.
If the actual global facet is simplex and also
has an exterior contact, at most three labels in
F can be contacts. Then every pair among these
is a parabolic-hull edge (the exposed face is
a segment or triangle, including the entire
lower-dimensional hull if this small).

A cofacial local contact pair in K lies in at
least one polygon facet F of K (if it is a
lower-dimensional common face, take any
incident hull facet). Select the above lifted
graph edge from its actual contact set.
Consequently the union of all the parabolic
face-hull graphs supports every facet under
the stated local condition, with the stronger
pair-by-pair assertion for crossing tetrahedra.

If K is simplicial and contains no extra
boundary labels, every cofacial pair is
already an ordinary hull edge; its planar
graph suffices. Interior S labels are
isolated in this supporting graph, as the
cofacial conclusion excludes them from any
qualifying pair.

If S has affine dimension two or less, take
its entire local parabolic lift inside dimension
three or less. Restriction of any sphere or
plane score gives an exposed face of this lift,
so the previous edge-selection argument applies
to all local contact sets of size at least two,
with no radial witness assumption needed.

### Induced-edge count of the union

Let U be an arbitrary selected subset of s
local labels. Write s_F for the number of U
labels on each polygon facet of K. Facets with
s_F<2 contribute nothing. If s_F=2 their
parabolic hull graph contributes at most the
one pair. Draw that pair in the relative
interior of its facet, with endpoints at
the original labels (perturb into the face
interior if they lie on a common edge).
Different facet interiors are disjoint;
duplicate graph edges can be kept only
once. This gives a simple planar graph on
U with fewer than 3s edges. Interior
points of a polygon facet pose no issue:
each of these faces supplies only one arc.

For facets with s_F≥3, the induced subgraph
of its planar face-lift graph has at most
3s_F−6=3(s_F−2) edges. Consider the
face-center-to-label incidence graph between
these facets and selected labels. It is
simple bipartite planar: draw each star
within its own polygon face, choosing a
face center avoiding collinearity with
each pair of selected face labels. This
works equally for relative-interior,
edge and vertex labels. Facet interiors
are disjoint on the boundary sphere,
and shared labels are just common
endpoints. With f such facets, Euler
gives at most 2(s+f) edges, so

$$\sum_{F:s_F\ge3}(s_F-2)\le2s.$$

They consequently contribute at most
6s lifted graph edges in total.
Combining gives fewer than 9s
edges on every nonempty induced subset.
Thus maximum degeneracy is at most 17,
and reverse degeneracy deletion gives
a proper 18-coloring.

This graph argument does not assume
a bound on the number of polygon
facets at a vertex, and handles
arbitrary polygon sizes.

## 4. Consequences for separated cluster hierarchies

Choose any rooted cluster partition tree
of the projected stock, with at most
three children per node, depth h,
and singleton leaves (or leaves of at
most four labels, where K4 suffices).

At the first split of a true facet's
labels among children, some child
contains at least two actual contacts,
since every 4-polytope facet has at
least four vertices, while another
child contains an exterior contact.
If one such pair-containing child has
a qualifying far witness for the
stated finite margin condition,
or is lower-dimensional, or the
facet is a plane support, select its
local supported pair. Facets wholly
in a small leaf use that leaf's
complete graph. Thus one supported
pair is present in a union of
local graphs over the tree levels
provided the qualification holds
at every first-divergence facet.

At every nonroot level the disjoint
clusters' local graphs satisfy the
same strict induced-edge bound <9s
on the whole stock. Over h levels
the combined graph is
(18h−1)-degenerate, so proper
18h-colorable. Its color classes
avoid containing any supported
complete facet. Hence

$$\alpha(Q)\ge N/(18h)$$

when all true facets meet the
condition, and likewise for
arbitrary nonnegative vertex
weights. If all qualifying full
3D cluster hulls are simplicial
without extra boundary labels,
their planar skeleton graphs
instead give 6h colors.

In particular the finite condition
can always be enforced for arbitrary
fixed child shapes in a sufficiently
separated **bottom-up** cluster
construction. If S is a uniformly
scaled copy m+κS_0 of a fixed
full-dimensional stock with margin
γ_0 and radial range Ω_0 relative
to its template center, then

$$\Omega=\kappa^2\Omega_0,\qquad
\gamma=\kappa\gamma_0.$$

Thus it suffices that the exterior
radial gap H exceed
κ Ω_0/γ_0. This can be made
arbitrarily easy by taking κ small
relative to the separated macro
centers.

More precisely, in a finite rooted
construction assemble each child
stock internally first, so all its
own positive template margins are
fixed. Place scaled copies at
separated macro centers, with
the scales so small that every
vertex of another child is radially
far (in the above sense) from
every descendant cluster of this
child. There are only finitely
many required ratios, and uniform
scaling preserves every already
established internal far-witness
inequality since both its sides
scale by κ. Repeat upward. Then
every exterior vertex at every
cluster qualifies; no assertion
that arbitrary top-down scales
automatically accomplish this
is made.

This rules out a polynomial
independent-number saving in
balanced logarithmic-depth
≤3-branch bottom-up
sufficiently-separated arbitrary
cluster substitutions, even when
child shapes are genuinely
three-dimensional. Higher
branching may be covered if all
actual facets still have a
repeated child at first divergence,
but arbitrary all-distinct-child
facets are not covered. Nor is
this a decomposition theorem
for unrestricted inscribed
four-polytope vertex stocks.

## 5. Actual far-witness transfer over a polygon with interior labels

The parabolic face lift is necessary
for this general cluster class,
because actual qualifying tetrahedra
can contain local boundary labels
which are not ordinary hull vertices,
or angular hull diagonals.

Fix a full-dimensional cluster S
with a horizontal top polygon facet
at z=z_0, containing a finite planar
label stock F (including possible
relative-interior labels).
Let T be a strict planar Delaunay
triangle of that stock, so its
ordinary empty circumcircle excludes
all other labels at height z_0.
Add w=(w_u,L) far above the top
facet, with fixed horizontal w_u
and L→∞.

The unique sphere through the
three labels of T and w has
horizontal center equal to their
planar circumcenter (all three
T labels share height z_0).
Its vertical center is determined
by tying w and tends to
L/2+O(1). Thus on F the sphere's
nearest-score differences are
exactly the fixed planar Delaunay
ones. Every other S label strictly
below the top plane has smaller
score for sufficiently large L:
its fixed vertical drop is
multiplied by the growing positive
vertical sphere center, dominating
all bounded horizontal/quadratic
terms. Therefore each strict
planar Delaunay triangle transfers
with this common far witness to
a genuine strict empty-interior
sphere tetrahedron. Finitely
many triangles give a single
large L threshold. Their inverse
stereographic images are actual
simplex facets.

This realizes the local parabolic
face graph mechanism physically,
not only through a formal support
upper bound.

## 6. Independent exact physical controls

Run python3 check.py (standard-library
rational arithmetic). It enumerates
every actual local 3D hull face by
integer cofactors (including full
coplanar label sets), computes
the planar parabolic lift hull
graphs for all faces, and checks
the actual full inverse-stereographic
S³ supported facets by exact
homogeneous determinant and outsider
sign tests.

* Explicit full-dimensional cluster
  with four top rectangle corners,
  two relative-interior face labels
  and four lower labels. Its six
  strict planar Delaunay triangles
  on the top face all transfer with
  the genuine exterior witness
  (0,0,19). There are 32 actual
  global facets, 15 crossing
  facets (14 simplex). Fourteen
  transferred local pair occurrences
  involve a relative-interior top
  label, hence could not be supported
  by the ordinary hull skeleton
  alone. The exact midpoint margin
  γ²=4/105, radial spread Ω=103/45,
  and H=16 certify the strict
  far-witness condition. All actual
  crossing contact sets are hit by
  the face graph, and every crossing
  simplex local pair belongs to it.
* Sixteen genuine random 9-label
  full-dimensional local stocks
  with three exterior far witnesses,
  chosen using their actual rational
  hull midpoint margins. All their
  global inscribed hulls are
  simplex-faceted. There are 578
  true facets, 325 qualifying
  crossing facets and 709 exact
  local pair checks (243
  empty-interior and 82
  empty-exterior crossing facets).
  All center lower bounds and
  cofacial/support-graph properties
  are verified exactly.
* A genuine nonqualifying negative
  stock with nearby exterior labels
  has true strict facet [0,1,5,10]
  and local pair [0,1] not
  cofacial in the local ordinary
  convex hull. Its complete rational
  projected coordinates and exact
  support normal are stored.
  Thus the quantitative far margin
  hypothesis cannot be ignored.

The theorem and its graph construction
are exact and uniform in their stated
class. These are not controls of a
claimed universal C6 bound; the main
unrestricted 4D/5D questions remain open.
