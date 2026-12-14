# Open-port C6 pockets: arbitrary large connected concurrence components

For any r≥3 and any integers b_1,…,b_r≥2, this constructs a rational
straight-line panel with r high-load incidence components of prescribed
sizes **5 b_i**, all simple and 4-regular, each a connected chain of
open K5 blocks. It has 10 Σb_i distinct line labels, five physical
quadruple sites per block, ordinary double crossings, and private
singletons. Unrestricted support dimension is exactly **four**; cyclic
support dimension is exactly **six**. Compared with the earlier
[arbitrarily many disjoint K5 pockets](../c6-spine-pockets/README.md),
every high-load component can now be made arbitrarily large and
connected. This is not a result on arbitrary 4-regular graphs or 3-edge
connectivity, nor on prescribed numerical input endpoint locations.

## Three certified reusable templates

The three P*.txt files give finite rational-constructible sewing
recipes. Each begins with eight consecutive local vertices in a cyclic
4-polytope. A left port uses the first two vertices as fixed guards;
a right port uses the last two. The end without a port still has one
fixed extreme guard. All selected sewing edges are current spine edges
between non-guard vertices; each kept tetrahedron is wholly local.
Each template specifies five selected tetrahedra. With a port, exactly
one selected tetrahedron uses each of its two guard labels; these are
distinct tetrahedra. If the two guards of a given port were identified
symbolically, their tetrahedra would recover one of the distinct pair
intersections of a K5 nerve; this symbolic identification is **only
for checking the pattern**, never a geometric vertex identification.
A two-sided template opens two distinct old K5 edges. Exact replay
checks the physical guards, exact nerve and all updates.

For one chain, put the right-only cap first, zero or more two-port
interior blocks, and the left-only cap last. Two consecutive blocks
share the same two actual boundary vertices, which are in their cyclic
spine in the same order and are guards for both. All other initial
vertices are disjoint. Different chains share no vertices; concatenate
the initial lists for all chains to form a single cyclic seed. The
finite local recipes are then applied within their own block in any
block order. Two cap pockets alone give the b_i=2 case.

## Why the overlapping recipes compose

Call a facet pure if it lies wholly within a pocket. This ownership
is unique: two distinct pockets overlap in at most two vertices.
Mixed facets are initially exactly the mixed unions of disjoint
cyclic spine edges. This is preserved, and pure facet updates are
local, by the following induction. A mixed facet containing the
chosen core edge e=uv must be e∪f for a disjoint spine edge f
with an exterior vertex: if u and v belong to different edges
of that union, both edges lie entirely in the operated pocket
(since e avoids all of its guards), so the facet is pure instead.
All these mixed e∪f facets are visible. A mixed horizon triangle
omitting one endpoint of e is in precisely one visible facet, so it
gives exactly one new mixed facet, with the newly subdivided spine edge
up or pv in place of e. A mixed triangle containing both e endpoints
and an exterior vertex has exactly two companions, from both spine
edges at that exterior vertex, neither touching u or v. It gives no
horizon. A pure horizon candidate receives any extra mixed-facet
contribution precisely if its triangle consists of e and an extreme
guard of the operated pocket; then exactly one outgoing spine edge
supplies the extra contribution. These facts are independent of distant
pockets and their sewings. Pure facets of any other pocket survive,
since they cannot contain the active edge. Thus the initial local pure
states, elementary updates and resulting local selected facets are
identical to their 3-exterior-vertex template replays. The chosen
edge's universality likewise transfers: exterior vertices are all
in mixed e∪f facets; for local vertices use the same pure or
extreme-guard mixed incidences as in the template.

The finite rational realization rule is the same as in the earlier
pocket proof. Start on a rational degree-four moment curve; when
keeping a facet uvxy, insert
u+ε(v−u)−ε²(x−u)−ε³(y−u)+ε⁴(z−u) for some old z outside that facet
and sufficiently small positive rational ε. With an old facet
normal toward the interior, the first nonzero coefficient tests
whether to keep or see it. Further reduce rational ε below all
finite old determinant root-safe thresholds. This realizes exactly
the stated rational general-position horizon update.

For clarity, **all cross-label edges are actually present**, not just
the chosen tetrahedra. Neighborliness is preserved at each step by an
elementary link argument. An old edge g distinct from e has at most one
visible incident facet if disjoint from e, and at most two if sharing
one endpoint: in the latter case its cycle link has at most two edges
at the other e endpoint. Hence it has a nonvisible incident facet;
g=e itself is retained in the kept facet. For any old vertex v off e,
the universal edge link includes v, with two incident link edges;
at least one gives a visible old tetrahedron uvwx after naming the
two e endpoints separately. Its triangle dropping one e endpoint
is uniquely extendible to a visible facet (the missing endpoint is
forced), and so is a horizon triangle containing v. The new vertex
is connected to v as well as to both endpoints (drop the other one
from a visible tetrahedron). All required pair faces therefore survive
even after restricting to the selected label vertices.

## Physical panel and dimensions

The selected facets define a graph on 5 Σb_i centers; one shared
vertex between two tetrahedra means one physical line label between
their centers. Each port contributes two shared labels between the
adjacent pockets. The two endpoints of a port edge were different
facets, so the two new cross edges are distinct, never parallel.
Every selected label occurs in exactly two facets; each facet has
four distinct labels. Each K5 piece remains connected after deleting
its one or two port edges, so each chain is exactly one connected
4-regular component. Put these abstract centers at generic rational
plane coordinates and join precisely the indicated edges. Distinct
slopes and no unintended triple concurrence are ensured by avoidance
of finitely many proper polynomials, as in the disjoint proof:
if three joining edges do not share a center, either there is a leaf
movable away from the other two lines' intersection, or the three
edges form a triangle that can be made noncollinear. Exact rational
private singleton and pair-intersection coordinates follow. All
actual required faces are exposed: the selected tetrahedra for the
quadruples, exposed host edges for the doubletons, and vertices
for singletons. Translate the selected dual hull by a rational
interior point and choose rational supporting vectors at unit level
for strict affine scores. Distinct tested sites have distinct
nonempty exposed support sets.

Let V=Σ b_i and L=10V. Observed doubletons number choose(L,2)−30V;
they alone exceed the planar bound 3L−6, hence dimension ≤3 is
impossible. The connected high-load components above are all even
and satisfy the linear-incidence condition (each two sets share at
most one label). The [cyclic Euler classifier](../c6-euler-quadruples/README.md)
therefore gives dimension six: two linear endpoint labels can hit
at most two components, while an endpoint-free all-even component
would force a cycle of linear-adjacency transitions in dimension
five. In dimension four each all-even component would need the
entire circular adjacency; different components forbid that.
The standard Euler-break construction gives the upper d6.

Replay: python -B check.py | diff - CHECK.txt. It checks the 3 finite
templates separately, a physical overlapping three-pocket host by
explicit horizon replay, and exact rational incidence for chain
sizes (2,3,4). The unbounded theorem is the spine and guard induction
above, not an extrapolation from those finite controls.
