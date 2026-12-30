# C6: one straight planar graph for separated small clusters, at arbitrary perturbation order

This replaces the generic second-order lift hypothesis of
the earlier one-lift packet by a geometric argument in the
actual support parameters. In particular it is not a formal
Taylor-jet induction. Different exterior points may become
active at arbitrarily many successive orders. The result
applies equally to ordinary empty spheres, empty-exterior
spheres, planes, and non-simplex inscribed facets.

## 1. Theorem

In stereographic coordinates translate the local cluster
center to zero. Let the fixed, distinct finite reference
stock \(A=(a_i)\subset\mathbb R^3\) have full-dimensional
convex hull \(K\). We now allow reference labels on the
interiors of angular polygon faces, and also in the
interior of \(K\). Assume only that among the reference
labels lying on any single two-dimensional face of
\(K\), no three are collinear. Thus there are no extra
labels in the interior of an angular hull edge.

Let the actual local projected labels be

\[
p_i(\varepsilon)=\varepsilon a_i+o(\varepsilon).
\]

The remainders are uniform on this fixed finite local
inventory. Let the exterior projected inventory be any
nonempty finite set \(W_\varepsilon\), possibly moving
and changing size arbitrarily with \(\varepsilon\), with

\[
H_\varepsilon=\min_{w\in W_\varepsilon}\|w\|,
\qquad \varepsilon/H_\varepsilon\longrightarrow0.
\]

No exterior point need have a limit or specified jet.
Assume all actual labels are distinct. We work with
the true supporting facets of their inverse stereographic
inscribed four-dimensional hull (when full-dimensional).

For all sufficiently small \(\varepsilon>0\), there is
a **single planar graph on the local labels** such that:

* Every actual facet with at least two local contacts
  and at least one exterior contact contains an edge
  of that graph whose two endpoints are local.
* If such a facet is a simplex, every pair of its
  local contacts is an edge of that graph.
* The graph is realized as noncrossing straight edges
  within the appropriate faces of the reference convex
  hull \(K\), plus the angular hull skeleton. Interior
  reference labels of \(K\) can be isolated.

Therefore planar four-colorability gives an independent
local stock of at least one quarter of the local labels,
or one quarter of any prescribed nonnegative local
weights, for **all the indicated crossing facets**.
The crossing-facet condition is essential: the statement
does not bound facets completely inside the local cluster.

The preceding theorem requires no second-order
genericity, no spherical/angular shell, no fixed exterior
limit, and no bound on the number of competing exterior
contacts. Its maintained limitations are a separated
local cluster with distinct first-order positions and
no collinear triple within a reference hull face. It
does not prove a general four-dimensional inscribed
independence lower bound.

## 2. All supported local pairs have a reference face

A real support of an inscribed hull, written in projected
coordinates, is the maximization of an expression

\[
S(x)=v\cdot x+\kappa\|x\|^2
\]

up to a common additive level. This follows just by
multiplying the inverse stereographic hyperplane equation
by its strictly positive denominator. Both orientations
of a real sphere and a real plane are included.
If a support ties a local point \(p_i\) with an exterior
\(w\), its linear coefficient \(v\) cannot be zero:
their norms are different for sufficiently small
\(\varepsilon/H_\varepsilon\).

Normalize \(\|v\|=1\). Put \(M_\varepsilon=\max_i\|p_i\|
=O(\varepsilon)\). The equality of the two contact
scores gives

\[
|\kappa|\le
\frac{\|w-p_i\|}{\|w\|^2-\|p_i\|^2}
\le\frac1{H_\varepsilon-M_\varepsilon}.
\]

In particular \(\varepsilon|\kappa|\to0\), irrespective
of the exterior position or orientation of the sphere.
Uniformly over all local labels,

\[
S(p_i)/\varepsilon=v\cdot a_i+o(1).
\]

Consequently, along a subsequence of any proposed
violating supports, compactness of unit directions
would make the two reference contact labels simultaneous
maximizers of a nonzero linear functional on \(K\).
They must lie on a common proper angular face.
Since there are finitely many local pairs, for all
sufficiently small \(\varepsilon\) every actual pair of
local contacts of a crossing facet is cofacial.

If that pair is not an ordinary angular hull edge,
its midpoint is in the relative interior of a unique
two-dimensional angular face \(F\). There are no extra
reference labels on angular edges by the no-three-
collinear hypothesis. An exposing unit direction for
such a pair is necessarily the outward unit normal
\(n_F\) of \(F\). The same compactness argument shows
that the actual normalized support direction tends
uniformly to \(n_F\) among supports of that fixed
pair. In particular \(v\cdot n_F>0\) for all such
supports at sufficiently small scales. All other local
contacts of those supports lie in the reference face
\(F\), because a reference label outside \(F\) has a
strict leading angular deficit. These statements are
uniform for the fixed finite local pair inventory,
even though the exterior inventory may vary.

## 3. A single actual function records the exterior envelope

Fix a two-dimensional reference face \(F\), not
necessarily with just three vertices. Use orthonormal
coordinates relative to its outward unit normal, writing
\(x=(u,z)\), with \(u\in\mathbb R^2\). Write \(I_F\) for
all local labels whose reference positions belong to
\(F\). Denote their reference planar coordinates by
\(u_i^0\). Thus

\[
u_i=\varepsilon u_i^0+o(\varepsilon),
\qquad q_i=\|p_i\|^2=O(\varepsilon^2).
\]

Every actual support considered near this face can be
normalized by its positive normal linear coefficient
to have score

\[
G(x;t,k)=z+t\cdot u+k\|x\|^2,
\qquad t\in\mathbb R^2,\quad k\in\mathbb R .
\]

The variable \(k\) may be positive, negative, or zero.
No limiting branch classification is needed.

For \(i\in I_F\), its score is at least all exterior
scores exactly when

\[
k\le f_i(t):=\min_{w\in W_\varepsilon}
\frac{z_i-w_z+t\cdot(u_i-w_u)}{\|w\|^2-q_i}.
\]

All denominators are strictly positive, and each affine
function in the minimum is Lipschitz with constant at
most

\[
L=\frac1{H_\varepsilon-M_\varepsilon}.
\]

Indeed the norm of its slope is at most
\((\|w\|+M_\varepsilon)/
(\|w\|^2-M_\varepsilon^2)\).
Define the single real piecewise-affine function

\[
f(t)=\max_{i\in I_F}f_i(t).
\]

Taking arbitrary finite minima and maxima does not
increase the uniform Lipschitz constant, irrespective of
the exterior count.

The maximized local score over \(I_F\) equals the
maximized exterior score **if and only if \(k=f(t)\)**.
For necessity, a maximizing local \(i\) at such a tie
has \(k=f_i(t)\), since an exterior label ties it and
all other exterior scores are dominated. No \(j\) can
have \(f_j(t)>k\), because that would strictly dominate
all exterior labels. Conversely, at \(k=f(t)\), an
index attaining the maximum of the \(f_i\) dominates
every exterior and ties at least one; every other local
index is at most at least one exterior score. Thus the
two maximized scores agree.

It follows that the near-\(F\) local contacts of each
actual mixed support are exactly the maximizers among
the functions

\[
g_i(t)=z_i+t\cdot u_i+q_i f(t),\qquad i\in I_F ,
\]

at its parameter \(t\). The assertion refers to
maximizers within this face inventory; indeed all actual
local contacts of a support of a nonedge reference pair
were already shown in Section 2 to be in \(F\).

The crucial smallness condition is now

\[
L\,|q_i-q_j|=O(\varepsilon^2/(H_\varepsilon-
M_\varepsilon))=o(\varepsilon).
\]

It holds globally in \(t\), not just in a bounded
parameter neighborhood. It avoids all higher-order jet
degeneracies in the individual functions \(f_i\).

## 4. Precise two-winner edges form a straight planar graph

Define \(D_F\) on the reference face labels \(I_F\):
join \(i,j\) if for some real \(t\), precisely those
two labels maximize the \(g_i(t)\). This is only a
supporting graph used for coloring; an edge's witness
need not remain a true support against the other
reference faces of the local cluster.

We prove that drawing \(ij\) as the straight reference
segment \(u_i^0u_j^0\) gives a noncrossing graph.

Suppose two edges with disjoint endpoint sets
\(A_0=\{i,j\}\), \(B_0=\{k,l\}\) are witnessed at \(t,s\),
respectively. Necessarily \(t\ne s\). For each
\(a\in A_0,\ b\in B_0\), the two strict winner
inequalities at \(t,s\) imply

\[
\begin{aligned}
0<&(g_a(t)-g_b(t))-(g_a(s)-g_b(s))\\
={}&(t-s)\cdot(u_a-u_b)
 +(q_a-q_b)(f(t)-f(s)).
\end{aligned}
\]

Writing

\[
d=(t-s)/\|t-s\|,\qquad
r=(f(t)-f(s))/\|t-s\|,\qquad |r|\le L,
\]

we obtain strict linear separation of the two endpoint
sets under the scores \(d\cdot u_i+r q_i\).

If the reference segments properly cross, let \(x\)
be their common interior intersection. For every unit
vector \(d\),

\[
\min_{a\in A_0}d\cdot u_a^0
\le d\cdot x\le
\max_{b\in B_0}d\cdot u_b^0.
\]

Both inequalities cannot be equalities: the intersection
is internal to both segments, so equality on both
would make \(d\) perpendicular to two nonparallel
directions. By compactness the positive difference
has a uniform positive minimum \(c_{A_0B_0}\) on the
unit circle. Therefore at least one endpoint
comparison satisfies

\[
d\cdot(u_a-u_b)\le-\tfrac12 c_{A_0B_0}\varepsilon
\]

at all sufficiently small scales. The added perturbation
\(r(q_a-q_b)\) is \(o(\varepsilon)\), contradicting the
strict separation. There are only finitely many
crossing reference pairs, so the smallness threshold
can be taken uniformly. The no-three-collinear
hypothesis rules out partial segment overlap, an
edge passing through an unrelated label, or two
segments with only an improper meeting at the interior
of one. Thus the straight drawing of \(D_F\) is planar.
This is a direct metric separation argument; it
requires neither an arrangement topology assumption
nor any connectivity assertion about winner regions.

## 5. Every multiway contact contains an edge of this graph

Consider the set \(J\subset I_F\) of all local maximizers
at some parameter \(t_0\), with \(|J|\ge2\).
If exactly two, their pair is an edge by definition.

For \(|J|\ge3\), the actual projected positions in \(J\)
have no collinear triple at sufficiently small scales:
all signs of the finite nonzero reference planar
determinants persist. Choose any edge \(ij\) of their
planar convex hull. Let \(d\) be its outward unit
normal and let

\[
e=(u_i-u_j)/\|u_i-u_j\|.
\]

Thus \(d\cdot(u_i-u_j)=0\), and for each other
\(l\in J\),

\[
d\cdot(u_i-u_l)\ge c\varepsilon
\]

for some \(c>0\) independent of the sufficiently small
scale. This follows from the fixed reference order
type and the finite choice of subsets and hull edges.

Move the parameter to \(t_0+\eta d+h e\), where
\(\eta>0\). As a function of \(h\), the difference
\(g_i-g_j\) is strictly increasing with uniform lower
increment slope

\[
\|u_i-u_j\|-|q_i-q_j|L>0.
\]

Here the affine \(t\)-term supplies the first quantity,
and the Lipschitz perturbation can decrease it by
at most the second. At \(h=0\) the magnitude of the
difference is at most \(\eta L|q_i-q_j|\), because
the two labels tied at \(t_0\) and \(d\) is perpendicular
to their planar difference. Hence this continuous
strictly increasing function has a unique zero
satisfying

\[
|h|\le
\frac{L|q_i-q_j|}
{\|u_i-u_j\|-L|q_i-q_j|}\eta=o(\eta),
\]

with the small factor tending uniformly to zero as
\(\varepsilon/H_\varepsilon\to0\).
Surjectivity follows from the positive increment
slope in both directions.

At the corrected parameter the pair still ties.
For any \(l\in J\setminus\{i,j\}\) the change of
\(g_i-g_l\) is

\[
\eta d\cdot(u_i-u_l)+h e\cdot(u_i-u_l)
 +(q_i-q_l)(f(t_0+\eta d+h e)-f(t_0)).
\]

The first term is at least \(c\eta\varepsilon\).
The other two are \(o(\eta\varepsilon)\), uniformly,
so the resulting comparison is strictly positive at
small scales. All labels outside \(J\) already have
strict deficits at \(t_0\); choose \(\eta\) sufficiently
small for the fixed actual parameter that their
deficits persist by continuity. Hence precisely \(i,j\)
maximize, proving \(ij\in D_F\).

In fact every boundary edge of the projected convex
hull of the tied labels belongs to \(D_F\). In
particular, if exactly three local labels tie, their
three pairs belong to \(D_F\). For more than three,
we need only one edge; diagonals of the whole tied
polygon need not belong to \(D_F\).

## 6. Glue the planar graphs on the angular hull

Draw the ordinary angular hull skeleton on the boundary
sphere of \(K\). In every polygon face add the
noncrossing straight graph \(D_F\) using its fixed
reference coordinates, deleting duplicate boundary
edges. All segments remain inside the convex face,
and no segment meets its boundary except at legitimate
boundary endpoints or along a boundary edge. Interior
face labels belong to this one face only. Graphs in
different face interiors therefore do not cross.
Reference labels strictly inside \(K\) can be isolated
in the graph. This is a single planar graph.

For an actual crossing facet, any local pair already
an angular edge suffices. If a nonedge local pair
occurs, Section 2 puts all local contacts in its one
reference face, and Sections 3 and 5 produce an edge
of \(D_F\) between two of those contacts. A simplex
facet in four dimensions has four vertices, so a
crossing simplex has at most three local contacts.
Every local pair of it is consequently in the graph,
either as an angular hull edge or by Section 5 (an
exact two- or three-label tie within its reference
face). This proves all statements of Section 1.
Four-colorability is the usual planar graph theorem.

If one separately has a hierarchy in which each first
mixed vertex split has at most three children and
each child satisfies the present separated-stock
condition relative to the other children, the same
graph method gives a depth-dependent obstruction.
At a split at least two of the four facet contacts
lie in one child; use that child's local planar graph.
The union of graphs from one depth has fewer than
\(3s\) induced edges on any \(s\)-label substock.
For depth \(h\), the total graph has fewer than
\(3hs\) induced edges and is \(6h\)-colorable by
degeneracy. This is conditional on the indicated
separation and first-order stock hypotheses at those
splits; general hierarchical degeneracy is not
automatically covered.

## 7. Native exact controls with deliberate high-order degeneracy

The Python checker uses rational inverse stereographic
coordinates and exact fraction-free homogeneous
cofactors to enumerate the complete actual
four-dimensional supporting facet inventory.

The reference family has a seven-vertex top polygon
in \(z=1\) on a planar parabola, and a five-vertex
bottom polygon at \(z=-1\). A second family adds
four generic rational top-polygon interior labels
(the checker verifies every three labels on each
reference face are noncollinear).

For top labels choose the exact rational sphere of
radius 2 centered at \((0,0,2+\varepsilon)\),
using its south-pole stereographic parameter
\(\varepsilon(u_i^0)/4\). Their first-order
positions are the specified reference top
positions, since

\[
p_{i,u}=\frac{\varepsilon u_i^0}
{1+\varepsilon^2\|u_i^0\|^2/16},
\quad
p_{i,z}=\varepsilon+
\frac{\varepsilon^2\|u_i^0\|^2/4}
{1+\varepsilon^2\|u_i^0\|^2/16}.
\]

Six distinct exterior labels are taken on that same
exact sphere, by fixed rational sphere parameters.
Before perturbation they all tie the entire top
stock on one real sphere. The limiting nearest
center is \(2e_z\); the second-order face lift
of the previous packet is **flat**, since
\(b_{i,z}=\|u_i^0\|^2/4\) and
\(\|a_i\|^2=\|u_i^0\|^2+1\).
The actual top and exterior labels are independently
perturbed vertically at order \(\varepsilon^k\)
for \(k=3,5,8\), preserving all sphere-contact
jets up to order \(k-1\).
Bottom labels have generic rational second-order
vertical perturbations. Hence these controls test
the new arbitrarily high-order mechanism, not the
old generic second-order lift.

Across the twelve complete strict simplex hulls
there are 1,012 true facets, 581 crossing facets,
963 local pair occurrences, 243 nonangular-edge
pair occurrences, 213 actual 2-local/2-exterior
facets, 250 actual 3-local/1-exterior facets,
and 118 actual 1-local/3-exterior facets.
All six exterior labels actually participate in
crossing facets of every stock. There are 87
distinct nonangular-edge pairs across stocks;
every one is cofacial, and all 47 disjoint pairs
of these face-local edges pass the exact planar
segment nonintersection test. The complete
union with each angular skeleton has an explicit
proper four-coloring. Each stock uses
\(\varepsilon=1/64\). Six of the stocks have
the four interior face labels. The output retains
a complete rational representative at every
(order, interior) combination.

The checker also contains a genuinely nonsimplex
control, with \(\varepsilon=1/1024\) and the four
top **interior** labels 7,8,9,10 all left exactly
on the common sphere, as are all six exterior
labels. All seven top angular hull vertices
are moved down by \(\varepsilon^5\), and the
bottom labels are strictly below in the support
score. The full actual supporting facet is the
ten-label set

\[
\{7,8,9,10,16,17,18,19,20,21\}.
\]

It contains no ordinary angular hull edge among
its four local contacts. Independent rational
pair-plus-exterior support equations recover the
three edges of the planar convex hull of those
four local contact labels (one is interior):
\((7,8),(7,10),(8,10)\). Each is witnessed
by a true real supporting face with exactly those
two local labels and one exterior label, using
the direct score \(z+t\cdot u+k\|p\|^2\).
Every outsider comparison is checked exactly.
The output records the full ten-label supporting
cofactor and three full rational pair witnesses.
The complete nonsimplex hull has 79 actual facets,
45 crossing facets, and two nonsimplex crossing
facets. Adding these confirmed edges to the
simplex crossing pair graph preserves the
noncrossing straight face drawing (33 disjoint
face pair comparisons) and gives an explicit
proper four-coloring.

Thus even a true nonsimplex crossing facet
whose local contacts are *all interior labels*
of an angular polygon is handled by the new
actual-support mechanism. The controls are
finite geometric replays, while the theorem
above is independent of finite replay.
