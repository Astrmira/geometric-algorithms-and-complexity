# C6: sharp bounded-ridge defect coefficients through twelve, and a barrier beyond

For a three-polytope F on k vertices, let b(F) be the number of
vertex pairs in no common proper face. This is the local deficit in
the [four-dimensional rich-facet budget](../c6-ridge-defect-facet-budget/).
Write b_q(k) for its minimum subject to every face having at most
q vertices. The [previous packet](../c6-small-ridge-exact-defect/)
closed q≤4 exactly. The results here concern local deficits of
three-dimensional facets, not constructions of extremal four-polytopes.

**Theorem.** For any fixed indicated q and all sufficiently large k,

    b₅(k) = binom(k,2) − 5k + O(1),

    b_q(k) = binom(k,2) − (3/2+3q/4)k + O_q(1)    (6≤q≤12).

For every q≥13 and k≥6 the coefficient 3/2+3q/4 is no longer
asymptotically attainable. In particular

    b_q(k) ≥ binom(k,2)
             − [3/2+3q/4 − (q−2)(q−12)/(4(7q−24))] k + 3q.

This is a strict improvement on the elementary degree bound.
We do not claim the new coefficient is sharp for any q≥13.

## 1. Counting cofacial pairs

Let W=binom(k,2)−b(F), let e count edges and f_s count the s-gons.
An adjacent pair is counted once, as is every diagonal of a
polygonal face: a nonedge cannot be in two different polygonal
faces of a three-polytope. Hence W=e+∑_s f_s s(s−3)/2. Euler
and edge/face incidences give

    ∑_s f_s(s−3) = 3k−6−e,
    W = 3k−6 + (1/2)∑_s f_s (s−2)(s−3).

Set E=2e−3k≥0 and D=∑_s f_s(s−3)=(3k−12−E)/2. Thus

    W ≤ (3/2+3q/4) k − 3q − (q−2) E/4.                           (1)

For q=5 a stronger bound follows from the number of triangles,
because ∑_s(s−2)f_s=2k−4. The augmentation term in W is f₄+3f₅≤2k−4,
giving W≤5k−10. Equality holds for every pentagon-only polytope.
Start with a dodecahedron and glue more dodecahedra along one
pentagonal face at a time. This yields every k=20 mod 15, k≥20:
the two planar disks left by removing the faces are glued along
their boundary cycles, and the union graph is 3-connected since
both graphs remain connected after deleting any two vertices
and their common cycle still contains a vertex. Steinitz gives
realizability with that embedding and all faces pentagons.
To reach an arbitrary sufficiently large k, add at most fourteen
vertices using stars inside pentagonal faces. A planar star
joins the new label to every boundary vertex, has only triangular
new faces, and preserves 3-connectivity. Its change in W has
bounded magnitude (there are only five boundary vertices);
the number of steps is bounded independently of k.

## 2. Fixed-width six-color cylinder: sharp q=6,...,12

Use a triangulated sphere built from t+1 horizontal rings of six
labels (i,j), with i modulo six and j=0,...,t, and a cone apex
at each end. Over strip j→j+1 take the triangles

    up(i,j)   = {(i,j),(i+1,j),(i,j+1)},
    down(i,j) = {(i+1,j),(i,j+1),(i+1,j+1)}.

These are two triangles in each quadrilateral cell of the
cylinder, so this is a simple sphere triangulation. Its graph
is polyhedral (maximal planar, hence 3-connected). Its dual is
a cubic three-polytope, with 12(t+1) vertices. A dual face at
an interior ring label has six sides, at an end-ring label five,
and at either apex six.

Color each dual vertex coming from a cylinder triangle by
its up/down type and i+2j modulo three. This is well defined
under i modulo six. Every interior ring label is incident
to exactly one triangle of each of the six colors: the upward
anchors at (i,j) are (i,j),(i−1,j),(i,j−1), with all three
different residues; downward anchors are (i−1,j),(i,j−1),
(i−1,j−1), again with all residues. Each strip contains
exactly two vertices of each color.

Fix q in {6,...,12}, and truncate the vertices of any set of
q−6 colors **only** in strips j=1,...,t−2, for t≥4. Truncate
simultaneously sufficiently close to the affected vertices:
independently cutting off a small neighborhood of each cubic
vertex replaces it by a triangle and two additional vertices,
preserving cubicity. Each old face gains one side per affected
incident vertex. The caps and outermost strips are untouched.
Every old face has at most q sides, and all interior ring
faces with 2≤j≤t−2 have exactly q. There are at most 26 old
faces not accounted for by those interior rings, independent
of t. Every new face is a triangle. The exact new vertex
count, with ℓ=q−6, is

    k(t) = 12(t+1) + 4ℓ(t−2).

Consequently the right side of (1) at E=0 overcounts W by
at most O_q(1): each triangular or q-sided face reaches the
per-face equality, and at most 26 other faces contribute an
error bounded in terms of q. Consecutive k(t) differ by
12+4ℓ; to obtain every sufficiently large k, use the largest
k(t)≤k and add the bounded leftover vertices by the face-star
operation in §1. This preserves the maximum side count and
changes W by only O_q(1), as required.

This is a local asymptotic construction, not an optimal constant
error. As a point of comparison, for q=6 the [Grünbaum–Motzkin
3/6-polyhedron theorem](https://doi.org/10.4153/CJM-1963-071-3)
also gives exact equality in (1) along all sufficiently large
k divisible by four, and their fullerene theorem independently
gives a constant error at all orders.

## 3. Why twelve is a genuine breakpoint

Assume k≥6. No edge with two cubic endpoints borders two
triangular faces. If uv did, deleting the two third vertices
of those triangles would isolate {u,v} from the rest, contrary
to 3-connectivity.

Let a(v) be the number of triangles at v. For a cubic vertex,
a(v)−1 is at most the number of its incident edges bordering
two triangles (for a=2 there is one such edge, for a=3 there
are three). All such edges lead to noncubic vertices by the
previous paragraph. At a noncubic vertex v let c(v) count
these edges leading to cubic vertices. It follows that

    3 f₃−k = ∑_v (a(v)−1) ≤ ∑_{deg v≥4} (a(v)+c(v)−1).

For d=deg v≥5 this summand is at most 2d−1≤5(d−3).
For d=4, if fewer than four incident faces are triangles then
at most two of the cyclically consecutive face pairs consist
of triangles; the summand is at most 3+2−1=4.
If all four faces are triangles, the neighbors form a rim
four-cycle. At most two can be cubic: otherwise removing
v and the fourth neighbor would separate the other three
cubic neighbors from any vertex outside this wheel, and such
a vertex exists since k≥6. So the summand is at most 4+2−1=5.
This proves

    3 f₃ ≤ k+5E.                                                   (2)

Let F₊ count the nontriangular faces. Euler and (2) give
F₊=k/2+E/2+2−f₃≥k/6−7E/6+2.
For a nontriangular face let r=s−3∈[1,q−3]. The chord of the
convex function r²+r between these endpoints yields
r²+r≤(q−1)r−(q−3). Substitute in §1 to get

    W ≤ 3k−6+((q−1)D−(q−3)F₊)/2
      ≤ (5/2+2q/3) k − 4q + (q/3−3/2) E.                        (3)

For q≥13 take a convex combination of (1) and (3) cancelling
the E terms; the weight on (3) is (3q−6)/(7q−24). Then the
coefficient drops by precisely (q−2)(q−12)/(4(7q−24)), and the
constant is at most −3q. This proves the claimed universal
gap. It independently forces any asymptotic equality in (1)
to have q≤12, without taking the cubic class as an assumption.

## Use in dimension four and exact checks

For a facet of size s and ridge bound q, replace its local
charge in the preceding budget by

    s(s−3)/2 + b(F) ≥ s² − (a_q+2)s − O_q(1),

where a₅=5, a_q=3/2+3q/4 for 6≤q≤12, and for q≥13 use the
smaller coefficient proved here. The leading term and linear
correction are sharp locally for q≤12 (constant remainder at
fixed q). The budget is still global and this does not assert
that all facets can simultaneously realize their local extremes.

Run `python3 -B check.py | diff -u CHECK.txt -` and
`sha256sum -c SHA256SUMS`. The checker builds and truncates
the finite cylinder maps, verifies degree three, Euler and
incidences, and counts their cofacial pairs exactly. It also
checks the high-degree triangle charge on wheels and stacked
examples. The asymptotic statements follow from the analytic
counting, not from fitting the samples.
