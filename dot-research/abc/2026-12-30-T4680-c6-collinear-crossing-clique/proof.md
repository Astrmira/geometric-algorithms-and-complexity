# C6: arbitrary collinear face stocks, a 3ℓ-color crossing graph, and a genuine linear-size clique obstruction to all-pair coloring

This extends the preceding separated-cluster arbitrary-order theorem
to completely arbitrary distinct first-order stocks, removing the
no-three-collinear hypothesis. It also gives an explicit actual
inscribed construction showing why the resulting dependence on
collinearity cannot in general be removed from the **all local pairs**
part of that theorem.

## 1. General weak drawing theorem

Keep the notation of
the separated-cluster arbitrary-order planar crossing theorem:
a fixed finite distinct reference stock \(A=(a_i)\) with
full-dimensional convex hull \(K\subset\mathbb R^3\), local
\(p_i=\varepsilon a_i+o(\varepsilon)\) and an exterior finite
inventory \(W_\varepsilon\) with
\(H_\varepsilon=\min_{w\in W_\varepsilon}\|w\|\) and
\(\varepsilon/H_\varepsilon\to0\).
The exterior inventory can move and change size arbitrarily.

Let \(\ell\) be the largest number of reference labels on
one line contained in any two-dimensional face of \(K\).
There is no longer any restriction on \(\ell\); in
particular, labels may be interior to angular hull edges
or polygon faces.

For sufficiently small scales there exists a graph on the
local labels, properly colorable with **\(3\ell\) colors**,
such that every true crossing facet with at least two local
contacts and at least one exterior contact contains a
local graph edge. If the facet is a simplex, every pair of
its local contacts is in the graph. For \(\ell=2\) the
preceding four-color planar result remains valid.

This gives a crossing-family independent local fraction
at least \(1/(3\ell)\), also in the weighted version.
It makes no claim about facets entirely inside the local
cluster, nor about general unrestricted C6.

### All relevant pairs lie on reference faces

The first-order support proof needs no genericity:
write the actual supporting score
\(v\cdot x+\kappa\|x\|^2\), normalize \(\|v\|=1\),
and use the local/exterior contact equality to get
\(|\kappa|\le1/(H_\varepsilon-\max_i\|p_i\|)\).
The normalized scaled local scores tend uniformly to
\(v\cdot a_i\) along any unit-direction limit.
Hence every local pair of a crossing facet is
cofacial in \(K\) at sufficiently small scales.

Include immediately the complete graph on all reference
labels lying on each angular hull edge (not only its
endpoints). These boundary-line graphs cause no proper
crossings. Any remaining cofacial pair has its
midpoint in the relative interior of its unique
two-dimensional face \(F\), so its support direction
tends to the outward unit normal of \(F\), and all
local contacts of such a support belong to \(F\).
This is the same compactness argument as in the
prior proof, without its condition on the number
of labels along an angular edge.

### One actual exterior function per face

Use orthonormal planar/normal coordinates \(x=(u,z)\)
for a fixed angular face \(F\). Put \(q_i=\|p_i\|^2\).
For the reference face's full local inventory \(I_F\)
define

\[
f(t)=
\max_{i\in I_F}\min_{w\in W_\varepsilon}
\frac{z_i-w_z+t\cdot(u_i-w_u)}{\|w\|^2-q_i}.
\]

Exactly as before, on a mixed support normalized to
\(z+t\cdot u+k\|x\|^2\), the local and exterior
maxima agree if and only if \(k=f(t)\).
The function \(f\) has global Lipschitz constant
at most \(L=1/(H_\varepsilon-\max_i\|p_i\|)\).
The local winners are the maximizers of

\[
g_i(t)=z_i+t\cdot u_i+q_i f(t), \qquad i\in I_F.
\]

Thus \(L|q_i-q_j|=o(\varepsilon)\) for every pair.
These facts were proved explicitly in Sections 2 and 3
of the preceding packet, and do not depend on any
collinearity assumption.

### Weak pairs instead of exact two-winner pairs

For each different complete maximizing tie set
\(J=\operatorname{argmax}_{I_F}g_i(t)\) of size at
least two which actually occurs at some real parameter,
choose graph edges as follows. If \(|J|=2\) or 3,
choose all its pairs. If \(|J|\ge4\), choose one
canonical pair, for example the smallest label pair.
Thus within any one tie set the chosen edges have
no proper crossing (three labels give at most a
triangle, possibly collinear). This rule does not
need to refine a collinear tie to strict two-winner
events, and it is identical at every parameter
with the same complete maximizing set.

Suppose two disjoint chosen pairs \(A_0,B_0\) have
parameters \(t,s\). If \(t=s\), they were chosen
inside the same complete tie set and cannot
properly cross. If \(t\ne s\), the local winning
inequalities need not be strict, but for all
\(a\in A_0,b\in B_0\) still give

\[
(t-s)\cdot(u_a-u_b)+(q_a-q_b)(f(t)-f(s))\ge0.
\]

Normalize \(d=(t-s)/\|t-s\|\) and
\(r=(f(t)-f(s))/\|t-s\|\), so \(\|d\|=1\),
\(|r|\le L\). If the reference segments properly
cross (both relative interiors meet and their
directions are nonparallel), their interior
intersection implies, just as before, the uniform
strict separation deficit

\[
\min_{a\in A_0}d\cdot u_a^0
-\max_{b\in B_0}d\cdot u_b^0\le-c,\qquad c>0.
\]

The statement requires only this particular proper
crossing, not general position of other labels.
With \(u_i=\varepsilon u_i^0+o(\varepsilon)\)
and \(|r(q_a-q_b)|=o(\varepsilon)\), the nonstrict
winning inequalities contradict that deficit at
small scales. Uniformity holds because there
are finitely many reference pairs.

Consequently each of the chosen face graphs has no
proper crossing in its reference straight drawing.
Edges may overlap along collinear lines, or go
through another label, or meet the interior
of an edge at their endpoint. The graph is thus
a weak straight drawing, not necessarily a
planar graph.

Add all these weak face graphs to the boundary-line
graphs of angular edges. Different angular face
interiors are disjoint on the boundary sphere of
\(K\). For a crossing facet either it has a local
pair on an angular hull edge, or all local
contacts lie in a unique face \(F\) and are a
complete maximizing tie set there. Hence our
selected graph contains an edge of that facet.
A crossing simplex has at most three local
contacts, so then every local pair is selected:
pairs on an angular hull edge were already
included, and the other pairs belong to a
complete tie set of size at most three.
Reference labels strictly inside \(K\) remain
isolated.

### Subdivide the weak drawing and count its lines

For any induced subgraph on a selected stock of \(s\)
labels, take the union of its drawn reference segments
on the angular hull boundary. Subdivide every edge at
every *selected* label lying on it, and remove
duplicate collinear elementary segments.

There are no proper crossings. Every remaining
improper noncollinear intersection of two edges
is an endpoint of one of them, hence a selected
label at which subdivision was performed.
Likewise overlap of collinear edges is resolved
by their selected endpoints. Thus the elementary
edges form a simple planar graph on at most \(s\)
labels, with \(B<3s\) elementary edges.

Partition elementary segments by their three-dimensional
supporting line. On each such line, split them into
connected runs. A run with \(r\) distinct labels
has exactly \(r-1\) elementary edges. Every original
edge lying on that line belongs wholly to one run.
All labels on the run belong to an angular face
containing that segment: a line carrying a
nontrivial segment of the convex hull boundary
lies in its supporting plane, and its entire
intersection with the hull lies in that plane.
If it belongs to two angular faces it is on their
common boundary edge. In either case \(r\le\ell\).
There can be at most

\[
\binom r2\le\frac{\ell}{2}(r-1)
\]

distinct original edges in this run. An elementary
segment belongs to just one supporting line and run,
so summing over runs bounds the induced graph's
edge count by

\[
|E|\le\frac{\ell}{2}B<\frac{3\ell}{2}s.
\]

Every nonempty induced subgraph therefore has a
vertex of degree at most \(3\ell-1\). The usual
greedy degeneracy argument proves proper
\(3\ell\)-colorability. A largest color class
has at least a \(1/(3\ell)\) fraction of the
labels or weight. When \(\ell=2\), all the
weak-drawing defects were impossible in the
first place, and the graph is actually planar,
so four colors suffice.

## 2. A true all-pair clique from one collinear reference edge

The following explicit parametric family demonstrates
a substantial distinction between the generic
\(\ell=2\) and collinear-degenerate cases. It
realizes a complete local pair cooccurrence graph
on \(n\) labels with only \(n-1\) exterior witnesses,
even under arbitrarily strong scale separation.

It proves a lower bound for a graph required to
include **every** local pair of every crossing
simplex facet. It does **not** prove the same
lower bound for a graph required to contain just
one local pair per facet, and does not by itself
yield small independence for the complete
four-polytope.

Fix \(n\ge5\) and real distinct positive parameters
\(s_i=16^i\), \(0\le i<n\). Use the local labels

\[
p_i=(\varepsilon s_i,\varepsilon^2 s_i^3,
                    \varepsilon^2 s_i^4).
\]

Add two local guards \((0,-\varepsilon,0)\) and
\((0,0,\varepsilon)\). The fixed distinct
first-order angular stock has a full-dimensional
tetrahedral convex hull, with all \(n\) line
labels on one angular edge and its two endpoint
labels included. Its maximum line multiplicity
is \(n\).

For each \(b=s_j\) with \(1\le j<n\), define
a rational inverted exterior vector and actual
projected exterior point

\[
Q_b=(0,2b,3b^2),\qquad
w_b=\frac{Q_b}{\|Q_b\|^2}.
\]

The \(n-1\) exterior positions are fixed,
distinct, and nonzero. For each fixed \(n\),
as \(\varepsilon\to0\) we have
\(H_\varepsilon/\varepsilon\to\infty\)
with all local labels in the above specified
small cluster.

### A lacunary quartic with two winning labels

Fix any two line parameters \(a<b\). Define

\[
u=b+\frac{a^2}{b-2a},\quad
m=2a+b+u,\quad
h=2bm-3b^2,\quad
\xi=a^2(b+u)+2ab u.
\]

Because \(a/b\le1/16\),

\[
b<u\le b(1+1/224)<16b.
\]

Thus no other stock parameter belongs to the
open interval \((b,u)\) or equals \(u\).
Direct multiplication gives

\[
-(s-a)^2(s-b)(s-u)
=-s^4+m s^3-h s^2+\xi s-a^2bu.
\]

For clarity, the coefficient of \(s^2\) is
minus \(a^2+2a(b+u)+bu\), which equals
\(-h\) exactly because
\(a^2+(u-b)(2a-b)=0\).
The quartic is zero precisely at the selected
stock parameters \(a,b\), and strictly negative
at all other stock parameters. Hence the
score \(\xi s+m s^3-s^4-hs^2\) is strictly
maximized by exactly \(a,b\), at the positive
value \(a^2bu\).

### The same larger endpoint supplies the exterior witness

The exterior support lines are \(h_c(m)=2cm-3c^2\)
for \(c=s_j,\ j\ge1\).
At our chosen \(m\),

\[
2<m/b\le 2+1/8+1/224=477/224.
\]

Thus \(h_b(m)>b^2\). If \(c<b\), then
\(c\le b/16\), and
\(h_c(m)\le 2cm\le (477/1792)b^2<b^2\).
If \(c>b\), then \(c\ge16b\), and
\(2cm-3c^2<0\). Therefore \(h_b(m)\)
is the unique strict maximum of all exterior
support lines in this group. Every pair whose
larger endpoint is \(b\) uses **one and the
same** actual exterior label \(w_b\).

### Lift the quartic to exact physical face contacts

Consider the actual projected support score

\[
S(x,y,z)=\varepsilon X x+m y-z+K(x^2+y^2+z^2),
\]

with \(m\) fixed as above and two real unknowns
\(X,K\). Impose the two contact equalities

\[
S(p_a)=S(p_b),\qquad S(p_a)=S(w_b).
\]

These are linear equations in \(X,K\).
Divide the first by \(\varepsilon^2\).
Its limit coefficient of \(X\) is \(a-b\ne0\).
For the second, at \(\varepsilon\to0\)
the local score tends to zero, and since
\(w_b=Q_b/\|Q_b\|^2\) has first coordinate
zero, its exterior score equals

\[
S(w_b)=\frac{h_b(m)+K}{\|Q_b\|^2}.
\]

The limiting second equation therefore forces
\(K=-h\), and its coefficient of \(K\) is
nonzero. The limiting system is nonsingular.
The exact solutions converge to
\(X=\xi,\ K=-h\), since the first equation
then is precisely the equality of the two
quartic scores.

For any line label \(s\),

\[
S(p_s)/\varepsilon^2
=Xs+m s^3-s^4+K s^2
+K\varepsilon^2(s^6+s^8).
\]

This tends to the associated quartic score,
so all the other line labels have strict
deficits for small \(\varepsilon\).
The two guards have scores
\(-m\varepsilon+K\varepsilon^2\) and
\(-\varepsilon+K\varepsilon^2\), strictly
below the winning local score of order
\(+\varepsilon^2\).
Every other exterior \(w_c\) has score
\((h_c(m)+K)/\|Q_c\|^2\), tending to a
strictly negative value by the above unique
maximum. The selected exterior ties
by the imposed equality.

Thus for all sufficiently small scales the
actual real support exposes exactly the
three labels \(p_a,p_b,w_b\).
Because \(K<0\), this is a nearest-sphere
support with the three distinct contacts
on its boundary and all other labels
strictly outside. Equivalently it is a
true inscribed-hull supporting face under
inverse stereographic projection.
The three projected positions are
affinely independent: the first pair's
difference has leading direction along
the first coordinate axis, while the
exterior remains nonzero in the other
coordinate plane. Their inverse
stereographic positions are also
affinely independent, as their
homogeneous inverse coordinates are
an invertible linear image of
\((1,p,\|p\|^2)\) followed by nonzero
row scaling, and independence already
holds for the projected affine rows.
Hence this is a true triangular face,
not merely a weak support tie.

All \(\binom n2\) triangles coexist at
one sufficiently small scale since there
are finitely many pairs. If wished,
choose a further arbitrarily small
generic rational perturbation of all
projected positions. The two support
equalities for each pair still have
nonsingular coefficient matrix with
the same choice of \(m\) and fixed
coefficient of \(z\); solve them anew.
Strict inequalities persist in a
neighborhood. Thus finitely many
triangles all persist under some open
neighborhood of the actual stock.
Within that neighborhood choose rational
positions avoiding every five-label
homogeneous inscribed determinant zero.
Such determinant polynomials are not
identically zero, since five independently
moving points on nonempty open sphere
patches can be affinely independent.
The finite exceptional union has empty
interior and rational points are dense.
The full hull is then four-dimensional
and simplicial. Choose perturbations
also \(o(\varepsilon)\), preserving the
same first-order stock and separation.
The native controls below use merely
rational displacements of order
\(\varepsilon^3\).

Each recovered triangular face in this
simplicial four-polytope is contained in
the two actual simplex facets incident
to a codimension-two face. Those facets
have at least the two selected local
labels and the selected exterior label.
Consequently the local pair
cooccurrence graph of all crossing
simplex facets contains \(K_n\).
A graph required to include every such
pair needs at least \(n=\ell\) colors.
This matches the \(3\ell\) upper bound
in order, even with only \(n-1\)
exterior labels and arbitrarily strong
scale separation.

Again, the triangle by itself need not
extend to a facet with *exactly* two local
and two exterior contacts. A facet with
three local labels might be hit by a
different pair. This distinction is why
the clique is not a lower bound for
arbitrary one-pair-per-facet hitting
graphs or for full C6 independence.

## 3. Exact native controls for both claims

### General collinear-stock control

The first checker expands the previous
seven-vertex top angular polygon and
five-vertex bottom polygon by five top
interior labels on one horizontal line,
and two additional labels in the interior
of one top angular boundary edge.
The maximum collinear count is 5.

Using the exact same top-sphere mechanism
and six exterior sphere contacts of the
prior all-order packet, it applies
independent rational perturbations at
orders 3, 6, and 9 (two stocks each).
All 662 actual simplex facets are
enumerated, with 334 crossing facets
and 594 actual local pair occurrences.
Of these, 204 are not on an angular
hull boundary edge. The weak drawing
contains real improper meetings and
overlaps: 70 disjoint-pair improper
meet/overlap occurrences and 96
collinear overlap occurrences among
pairs with a shared endpoint.
All 959 disjoint face-pair tests
find no proper crossing.
There are 342 induced-substock
checks of the elementary segment
subdivision, with 5,072 original
and 4,809 elementary edge occurrences
across those substocks. Each check
replays the planar edge count and
the \(\ell/2\) multiplier exactly.

An additional true nonsimplex stock
leaves all five collinear interior
reference labels and all six exterior
labels on the real common sphere,
while moving the angular hull vertices
and other top labels down at order 6.
The recovered actual facet has eleven
labels, the five collinear reference
contacts and six exterior labels.
None of those five angular labels
lies on an angular boundary edge.
The checker adds one canonical local
pair from this real tie, then verifies
the entire weak drawing against the
actual simplex crossing pair graph.
The hull has 91 actual facets,
54 crossing facets, and two
nonsimplex crossing facets. There
are 409 exact disjoint face-pair
nonintersection tests and 57 more
induced-substock subdivision checks.

### All-pair clique control

An independent second checker uses
the lacunary quartic construction
for \(n=5,6,8,10\), with rational
displacements \(\varepsilon^3 v/17\)
where \(v\) is an integer vector.
It solves each physical pair/exterior
contact equality in exact fractions,
verifies every local and exterior
outsider score is strictly smaller,
and then independently enumerates
the complete actual inscribed
four-dimensional hull using
fraction-free rational homogeneous
supporting cofactors.
All four hulls are simplicial.

There are 98 recovered actual
triangle faces across the four stocks
and 196 incident actual tetrahedra
(counting the two sides of every
triangle). The complete hulls
have 378 true facets. The local
cooccurrence graph contains all 98
specified pairs in total. Only
38 of those pairs also occur in
a true facet with exactly two
line labels and two exterior
labels; this independently emphasizes
the distinction between the all-pair
clique and a two-plus-two-only
construction. The largest
\(\varepsilon\) denominator power
used is 160.

The compact result records every
rational perturbation as its integer
numerator \(v\), the exact power
of two for \(\varepsilon\), all
triangle/tetrahedron incidence
identities, and SHA-256 digests of
the complete rational coordinates,
the exact support coefficient rows,
and all true homogeneous facet
cofactors. The native verifier
deterministically reconstructs all
these full fraction tables without
rounding. The proof is independent
of those finite controls.
