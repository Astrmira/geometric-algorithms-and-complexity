# C6: square-root-order mixed local-part independence with generic exterior and no local jet hypotheses

The preceding generic separated line theorem proved the natural
\(\sqrt m\) loss for mixed local-part independence, using
second-order local upper chains. Here we show those chains
can instead be obtained by an **exact two-step projective
map of the actual stock**. This yields an order-sharp theorem
for arbitrary distinct first-order angular stocks, including
all collinear and higher-order local degeneracies.
Only the limiting exterior stock is required to be generic.

## 1. Setting and result

Let \(A=(a_i)\) be a fixed finite distinct stock with
full-dimensional convex hull \(K\subset\mathbb R^3\).
Let the local labels in stereographic coordinates be

\[
p_i(\varepsilon)=\varepsilon a_i+o(\varepsilon).
\]

There are no further assumptions on their perturbation order,
reference face collinearities, shell geometry, or local jets.
Let the \(m\ge4\) actual exterior positions tend to fixed
distinct nonzero positions \(w_j^0\). Put

\[
q_j=w_j^0/\|w_j^0\|^2 .
\]

Assume the inverted exterior stock \(q_j\) is generic in
the following sufficient sense: any four labels are affinely
independent. Its convex hull is full-dimensional, simplicial,
and has no extra labels on its edges or facets.

Consider true simplex facets of the complete inscribed
four-dimensional hull under inverse stereographic lifting.
For any such crossing facet with at least two local labels,
record its **complete local portion**, of size two or three.
A mixed-part independent local set contains none of those
local portions. In particular, for a simplicial inscribed
four-polytope this records every relevant crossing facet,
although it does not record facets entirely within the
local cluster or with only one local contact.

**Theorem.** For sufficiently small \(\varepsilon\), every
nonnegative local weight assignment of total weight \(W\)
has a mixed-part independent stock of weight at least

\[
\boxed{\frac{W}{50\sqrt m}}.
\]

The order is attained by the preceding explicit separated
2+2 clique-block construction, after an extra generic
exterior modification given below. In particular this
bound does not require that the second-order planar
upper-stock of any reference line be generic, or even
nonflat.

This is an order result for the mixed **local-portions**
hypergraph of a separated stock. It does not assert a
sublinear independent number for the complete four-polytope.

## 2. Possible exterior pairs at a local line

A supporting score in projected coordinates has form
\(v\cdot x+\kappa\|x\|^2\), after subtracting an unimportant
constant and normalizing \(\|v\|=1\). A local/exterior
contact equality bounds \(\kappa\) uniformly, since all
limiting exterior labels are nonzero. Along any subsequence
with a unit-direction limit \(v_0\) and \(\kappa\to\kappa_0\),
the exterior score inequalities at the limit give

\[
v_0\cdot q_j+\kappa_0\le0
\]

after division by their nonzero squared norms, and equality
for every exterior contact of the chosen support. Thus
a possible exterior contact pair must belong to a
common exposed face of the inverted exterior hull.
Under the no-four-coplanar assumption this pair is an
ordinary hull edge. There are at most \(L=3m-6\)
such pairs by planarity of the three-dimensional hull
skeleton (an upper estimate suffices).

Fix a line in the reference local stock, parametrized
as \(a_i=a_*+s_i d\) with unit direction \(d\) and
distinct parameters \(s_i\) in increasing order.
For a crossing 2+2 support tying two such local labels,
their contact equality divided by \(\varepsilon\)
implies \(v_0\cdot d=0\).
For the fixed exterior pair \(w_1,w_2\) also
\(v_0\cdot(q_1-q_2)=0\), with
\(\kappa_0=-v_0\cdot q_1\).

If \(q_1-q_2\) is not parallel to \(d\), the two
orthogonality conditions determine \(v_0\) up to sign.
At most one of the signs exposes the selected exterior
edge: if both did, their entire exterior hull would
be contained in one plane, contradicting full dimension.
Thus, for every fixed such line and exterior pair,
all actual 2+2 support directions have a single limit
\(v_0\). Uniformity across the finite pair inventory
follows by the usual contradiction and compactness
argument.

If \(q_1-q_2\) is parallel to \(d\), do not impose this
unique limit. Under the generic exterior hypothesis
there is at most one unordered exterior pair in any
given parallel direction: two with a shared endpoint
would give three collinear labels, and two disjoint
parallel segments are always coplanar, giving four
coplanar labels. Both are forbidden.

## 3. Exact double projection and the actual upper chain

Fix an actual exterior pair \(w_1,w_2\) with its
distinct limits. In this section all formulas using
\(w_j\) are at the **actual** scale, not a truncated
expansion.

Invert centrally at \(w_1\):

\[
Z(p)=\frac{p-w_1}{\|p-w_1\|^2},\qquad
Z_0=Z(0),\qquad Z_2=Z(w_2),\qquad
\ell=Z_0-Z_2 .
\]

The scale limit of \(\ell\) is nonzero since the exterior
positions have different limits and neither is zero.
Centrally project the inverted local labels with apex
\(Z_2\) to an affine plane:

\[
Y(p)=\frac{Z(p)-Z_2}{\ell\cdot(Z(p)-Z_2)} .
\]

For every sufficiently small local scale the denominators
are positive, because at the cluster center they equal
\(\|\ell\|^2>0\), and the local stock tends uniformly to
zero. The projected positions satisfy \(\ell\cdot Y=1\).

The actual support through \(w_1\) becomes a plane
through the inverted exterior \(Z_2\) when the second
exterior label is also a contact. Its inequality,
after subtracting the contact score at \(w_1\)
and dividing by \(\|p-w_1\|^2\), is

\[
N\cdot (Z(p)-Z_2)\le0,\qquad N=v+2\kappa w_1.
\]

After the second projection and its positive
denominator, this is the planar inequality
\(N\cdot Y(p)\le0\). Exactly the two actual local
contacts tie, all other local labels being strict.
Thus their projected positions are the endpoints
of a strict edge of the convex hull of the planar
images of the local line inventory.

Here two local contact images cannot coincide:
if they did, their inverted difference vectors
from \(Z_2\) would be proportional. The three
inverted points for these two locals and \(w_2\)
would be collinear, implying dependence of the
four original inscribed homogeneous contact rows.
Indeed translating projected coordinates by \(w_1\)
gives lifted rows \((1,y,\|y\|^2)\);
subtract the \(w_1\) row and divide each remaining
row by its positive norm squared, obtaining
\((0,Z,1)\). Three collinear inverted points
would make those rows dependent, contrary to
the actual simplex contact rank. This is the same
homogeneous-row argument used for actual triple
counting in the preceding packet.

An inactive coincident planar image cannot create
an extra strict edge, because an exact strict pair
support would tie every label at the same image.
Consequently for any fixed exterior pair, the
local pair graph is a subset of a convex polygon's
edge graph and has degree at most two. Even if the
projected hull is a line segment, an exact two-label
edge can contribute at most this elementary count.

### Nonparallel exterior pair: first-order order cannot collapse

Let \(R_{w_1}x=x-2w_1(w_1\cdot x)/\|w_1\|^2\)
be reflection perpendicular to \(w_1\).
The differential of the inversion at zero is

\[
DZ(0)d=R_{w_1}d/\|w_1\|^2 .
\]

A direct multiplication gives the useful identity

\[
R_{w_1}\ell
=\frac{\|w_2\|^2}{\|w_2-w_1\|^2}
 \left(\frac{w_1}{\|w_1\|^2}
       -\frac{w_2}{\|w_2\|^2}\right).
\]

For completeness, multiply the left reflection of
\(Z_0-Z_2\) by \(\|w_2-w_1\|^2\).
Its terms combine to
\(\|w_2\|^2 w_1/\|w_1\|^2-w_2\), proving the
identity.

The differential of the second map at zero is

\[
DY(0)d=
\frac1{\|\ell\|^2}
 P_{\ell^\perp}\big(DZ(0)d\big),
\]

where \(P_{\ell^\perp}\) is orthogonal projection
onto the indicated linear plane. Its limiting
value is nonzero exactly when
\(q_1-q_2\) is not parallel to \(d\), by the
reflection identity. In the nonparallel case
let \(e_0\) be the limiting nonzero derivative.

Take the first chart coordinate along the direction
of \(e_0\) projected onto the actual chart tangent
plane \(\ell^\perp\) and normalized to unit length.
By continuity of these differentiable maps as the
actual exterior positions converge,

\[
Y(p_i)-Y(p_j)
=\varepsilon(s_i-s_j)DY(0)d+o(\varepsilon),
\]

uniformly in the fixed finite local line inventory.
Thus the first chart coordinates are distinct and
ordered exactly by the reference \(s_i\), for all
sufficiently small scales. This uses no second-order
local expansion.

### The correct side is always the same upper chain

For the nonparallel pair, the previous unit-support
limit gives

\[
N\longrightarrow N_0
=v_0-2(v_0\cdot q_1)w_1^0
=R_{w_1^0}v_0 .
\]

This vector has unit norm. It is perpendicular
to the limiting \(\ell\) by the reflection identity
and \(v_0\cdot(q_1-q_2)=0\).
It is also perpendicular to the limiting
\(DZ(0)d\), since \(v_0\cdot d=0\), and hence
to \(e_0\). Choose the second chart coordinate
in the actual tangent plane perpendicular to
the first, with limiting direction \(N_0\).
Every actual supporting inequality after the
projection has a positive coefficient of that
second coordinate at sufficiently small scales.
Thus **all** the exact two-local pairs for the
fixed exterior pair are upper convex hull
edges of the same actual planar chart stock.

Their intervals in increasing reference
\(s_i\) order have disjoint relative interiors.
In any induced substock of \(r\) labels,
the sum of index spans of these actual pairs
is at most \(r-1\). This is a single
monotone-chain bound with no generic local
second-order or higher-order hypothesis.

In the parallel exterior case the derivative
can collapse and the upper-side argument need
not hold. The earlier exact polygon edge graph
argument still bounds the number of edges of
that one pair on an induced \(r\)-label
substock by \(r\).

### Hereditary line bound

For every induced substock of \(r\ge2\)
reference line labels, across all possible
nonparallel exterior pairs, the total span
of distinct edges is at most \(L(r-1)\),
where \(L\le3m-6\). At most \(r-1\)
distinct edges can have any one positive
integer span. If \(M\) such edges exist, their
ordered span sum is greater than
\(M^2/[2(r-1)]\) for \(M>0\).
Hence \(M<\sqrt{2L}(r-1)\).
The one exceptional parallel pair can
contribute at most \(r\le2(r-1)\).
Thus the actual 2+2 graph on that induced
line substock has at most

\[
(\sqrt{6m}+2)(r-1)
\]

edges (we may use a weak inequality for this
simplified bound).

## 4. Charge all lines through the weak angular drawing

All actual mixed local pairs lie on proper faces
of the fixed angular hull \(K\) at small scales:
divide normalized local scores by \(\varepsilon\)
and pass to unit-direction limits, as in the
previous arbitrary-order separated-cluster proof.
An actual pair not lying on one angular hull
edge belongs to a unique two-dimensional face.

The earlier weak drawing argument, recalled
here, says that the actual 2+2 pair segments
have no proper crossing in each angular face,
regardless of collinearities. For face normal
normalized to positive coefficient one, write
the supporting score as
\(z+t\cdot u+k\|p\|^2\).
The local/exterior maximum equality holds
exactly at

\[
k=f(t)=\max_i\min_{w}
\frac{z_i-w_z+t\cdot(u_i-w_u)}
{\|w\|^2-\|p_i\|^2}
\]

on the face inventory. The denominators are
positive, and \(f\) has global Lipschitz
constant \(O(1/H)\), with \(H\) a lower
bound on the nonzero exterior norms.
A true 2+2 local pair is an exact two-winner
pair of \(g_i=z_i+t\cdot u_i+\|p_i\|^2f(t)\).
For two different exact winner pairs at \(t,s\),
subtracting their respective inequalities
gives strict separation between their endpoint
sets under a score \(d\cdot u_i+r\|p_i\|^2\),
where \(\|d\|=1\) and \(|r|\le\mathrm{Lip}(f)\).
For properly crossing reference segments the
separation gap in the opposite direction has
a uniform strictly positive first-order
magnitude (their common interior crossing forces
equality in both comparisons only if \(d\)
is perpendicular to two nonparallel directions).
The \(O(\varepsilon^2/H)\) correction cannot
overcome that gap of order \(\varepsilon\).
Hence proper crossings are impossible.
Collinear overlaps and improper endpoint
meetings are allowed, just as in the prior
weak drawing theorem. Boundary-edge pairs
cannot properly cross interior face pairs.

Take any induced stock of \(s\) local
labels. Subdivide its actual 2+2 segments at
every selected reference label they meet
and merge duplicate elementary segments.
There are no proper crossings, so this is
a simple planar graph on the boundary sphere
of \(K\), with \(B<3s\) elementary edges.
Group these segments by their three-dimensional
straight lines, and by connected runs on
each such line. A run on \(r\) labels
has exactly \(r-1\) elementary edges;
every original graph edge on that line is
wholly in one run. Apply the hereditary
line bound from Section 3 to the selected
run labels, and sum over runs. We get

\[
|E_2|\le (\sqrt{6m}+2)B
<3(\sqrt{6m}+2)s.
\]

This proof is valid for every induced local
substock; it avoids any bound on the number
of angular collinearities.

## 5. Triple count and weighted independence

The previous mixed-part packet proved, by
inversion about each actual exterior label,
that its 3-local/1-exterior simplex facets
give strict triangular faces of the inverse
three-dimensional convex hull of the local
stock. The same holds on every induced stock
containing the triangle. The three contact
images are noncollinear by the homogeneous-row
rank argument already used in Section 3.
Euler's planar facet count bounds the number
per exterior label by \(2s\), hence

\[
|E_3|\le 2ms
\]

hereditarily. No limiting genericity of the
local data is required for this part.

For a nonnegative weighted local stock of total
weight \(W\), the integral of induced edge counts
over weight thresholds equals the sum of each
edge's minimum vertex weight. Thus the two
hereditary bounds imply

\[
\sum_{E_2}\min w_i\le3(\sqrt{6m}+2)W,\qquad
\sum_{E_3}\min w_i\le2mW.
\]

Sample every label independently with probability
\(p=1/(20\sqrt m)\) and remove one least-weight
label of every fully sampled mixed portion.
This produces a mixed-part independent set,
of expected weight at least

\[
W\big(p-3(\sqrt{6m}+2)p^2-2mp^3\big).
\]

For \(m\ge4\), \(2/\sqrt m\le1\), so the factor
is at least

\[
\frac1{\sqrt m}
\left(\frac1{20}-\frac{3(\sqrt6+1)}{400}
-\frac1{4000}\right)>\frac1{50\sqrt m}.
\]

Some outcome attains the expectation. This
proves the theorem.

## 6. Sharp example within the generic exterior assumption

In the earlier exact clique-block construction,
the inverted exterior vectors are
\(Q_j=(0,\alpha_j,-\beta_j)\), with all transverse
points extreme vertices of a convex polygon
and no three collinear. Perturb just their
first coordinates independently by arbitrarily
small fixed rational numbers. For every four
labels, their affine determinant is a nonzero
linear polynomial in these new coordinates:
the rows \((1,\alpha_j,-\beta_j)\) have rank
three since no three projected vertices
are collinear. Finite avoidance therefore makes
every four actual limiting inverted exterior
vectors affinely independent. Their transverse
projections in the main line direction are
unchanged.

The previous leading contact equations and
strict score deficits are unchanged. Actual
physical tetrahedron contact equations remain
nonsingular (the two exterior transverse
slopes still differ), and the actual exact
supports follow as before. The four contact
positions still have affine rank three because
their exterior transverse components are
linearly independent. Thus all designated
2+2 facets persist with the now fully generic
fixed exterior limiting stock. An additional
sufficiently small \(o(\varepsilon)\) actual
generic rational displacement can make the
whole four-hull simplicial while preserving
those strict facets and first-order data.

With \(k\) blocks of \(k\) local line labels,
\(m=\binom{k}{2}+1\) exterior labels, and
two optional local guards, every within-block
pair is a complete local portion of a true
2+2 facet. Any mixed-part independent stock
has at most \(k+2\) labels even including the
two guards. This matches the \(n/\sqrt m\)
lower order for comparable cardinalities.
As emphasized before, these mixed constraints
alone do not upper-bound the complete
four-polytope independence number.

## 7. Exact native replay

The first controls use fixed fully generic
exterior inverted positions (listed in the
result). In particular the first two are
\(q_1=(0,0,1)\), \(q_2=(1,0,2)\).
They expose the normal \(e_y\) at level zero;
their difference is not parallel to the
local line \(e_x\). For six local reference
line labels, local coordinates have first
transverse data only at orders \(3,6,9\).
Hence their second-order heights at this
exterior normal are **all flat**, exactly
the case the previous generic chain
theorem did not cover. The actual strict
two-exterior tetrahedra for all five
adjacent pairs are verified in each of
the three complete hulls.

Another full stock uses the third and
fourth exterior inverted positions
\((0,-1,0),(1,-1,0)\), parallel to the
local line direction. The actual local
pair is exposed together with these
two exterior labels on a genuine common
sphere by rational parametrization and
strict outsider displacements. This
produces a real parallel-case facet, not
merely a collapsed limit.

Two additional clique-block stocks
(\(k=3,4\)) have generic exterior first
coordinates as in Section 6, preserving
all 33 designated actual 2+2 facets.
The source checks every four-label
exterior affine determinant exactly.

Across these six actual stocks there
are 471 complete true hull facets.
Every actual simplex two-line/two-exterior
facet is processed by the two exact
rational projections. The checker
verifies the reflection identity,
positive projection denominators,
the strict planar edge inequalities
(125 pair-chart supports and 1,303
strict chart outsider comparisons),
and for each nonparallel exterior pair
verifies the correct first-axis order,
perpendicular upper-axis orientation,
all exact upper edge inequalities,
and chain span bound. There are
20 nonparallel exterior pair inventories
containing 124 local chart edges with
total span 159, and one actual
parallel pair with its strict chart
edge and degree bound.
The result also records the complete
exact exterior positions, perturbation
parameters, all full facet counts,
and true designated-contact counts.
The proof itself does not depend
on these finite controls.
