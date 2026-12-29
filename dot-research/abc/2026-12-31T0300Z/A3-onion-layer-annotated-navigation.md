# A3 — Exact strict plane navigation by onion layers via local triangulation annotations

This is a different parameter from the number of original interior
sites in the paid-cap FPT theorem. Let \(P\) be \(n\) rational
planar sites with no three collinear, and let \(\ell\) be the
number of nonempty onion layers (iteratively remove the convex
hull's vertices; final one/two sites form a layer). The task is
the all-ordered-pair strict Euclidean navigation model of current
main, with undirected noncrossing edges, arbitrary signed rational
edge prices, required/forbidden edges, and optional hull sides.

**Theorem.** An optimum or infeasibility can be obtained in
\(n^{O(\ell)}\) rational operations and polynomial-bit arithmetic
per operation. In particular, even if the number of interior
sites grows linearly, any constant number of convex hull layers
permits polynomial-time exact optimization. The same local
annotation gives exact counting of distinct feasible purchased
plane navigation graphs in \(n^{O(\ell)}\) operations by using a
canonical constrained Delaunay completion as explained in §5;
arbitrary original distance ties are allowed. This is not FPT in
\(\ell\) and does not replace the separate \(2^{O(k)}n^{O(1)}\)
bound by \(k\) interior sites.

The algorithmic tool is the existing annotated triangulation
framework of Dániel Marx and Tillmann Miltzow, *Peeling and
Nibbling the Cactus: Subexponential-Time Algorithms for Counting
Triangulations and Related Problems*, SoCG 2016,
https://doi.org/10.4230/LIPIcs.SoCG.2016.52, full version
https://arxiv.org/abs/1603.07340. Specifically, **Theorem 12 of
the full version**, annotated thin ring subproblems of width
\(w\), has time
\[
             N^{(5+o(1))w}|\mathcal L|^{(6+o(1))w}
\]
for \(N\) free sites and a finite polynomial-bit annotation list
\(\mathcal L\). We use the unconstrained ring with an empty inner
layer and a fixed enclosing triangle as outer layer, with
outerplanar index bounded by \(w=O(\ell+1)\).
The full version proof of Theorem 4 uses the same ring for counting
outerplanar index at most \(k\), then subtracts the count for
\(k-1\) only to get exactly \(k\). That subtraction is **not**
needed for our optimization, which allows all indices up to the
onion bound. The new contribution is the polynomial-size local
angular gap annotation, including the all-absent interior cycle
obstruction and virtual hull sentinels.

## 1. Angular rows and a triangulation supergraph

Use all ordered strict navigation demands and the angular-rows
lemma in
`paper/geometric-transversals/chapters/19-plane-caps.tex`
of main: replacing the true responder set at each source-target
pair by the entire forward short angular interval between its
extreme responder rays preserves **plane** feasible graphs.
This holds with ties under the strict improvement convention.
Thus after this replacement, navigation at a source is equivalent
to every open gap between consecutive purchased rays containing
no complete demand interval. At a hull vertex gaps use linear
rank with sentinels for absent hull sides; at an interior site
use cyclic rank. This is the only main-specific geometric
dependency.

Every purchased plane graph extends to a triangulation on the same
point set, after adding the original hull cycle virtually. Give
each edge of its triangulation a purchase bit (red if purchased,
blue otherwise). The added triangulation edges are only geometric
certificates, not responders. Our constraints below enforce the
angular gap condition using only red rays plus the two virtual
hull sentinels; arbitrarily many certificate-only rays may lie
inside a single gap. Conversely any annotated triangulation
satisfying the constraints gives a plane purchased graph that
navigates all original demands.

Order the \(d_s=n-1\) rays from a fixed original source \(s\).
For an interior source choose an arbitrary fixed start ray and
number them \(0,\ldots,d_s-1\) in CCW order modulo \(d_s\);
every demand interval is a short forward cyclic interval.
For an original hull source the linear order starts at the
original hull successor and ends at its predecessor, CCW through
the hull interior. Their ranks are \(0\) and \(d_s-1\). Each
demand interval is contained in this linear order.

For any cyclic gap of forward rank length \(g\in[1,d_s]\) or
any linear gap with endpoints in the sentinel-augmented order,
define \(J_s(l,r)\) to say that the open gap contains no complete
demand interval. Exact rank order, extreme responder tests and
gap legality table are computable in polynomial time by
determinants and squared distances. Length \(d_s\) is permitted
for a cyclic gap from a sole purchase back to itself (the open
full-turn gap omits that purchased rank at its endpoints).

## 2. The local edge annotation

An edge \(su\) of the candidate triangulation carries its one
purchase bit and **two endpoint annotations**, one for the ray
at each endpoint. Vertex annotations may all be empty strings.
We now describe the labels and the local rule at a CCW triangle
\((s,u,w)\). Since it is an empty triangular face, the two rays
\(su,sw\) are consecutive CCW in the triangulation star at \(s\).
There may be any number of original rays in their gap; their
rank difference is known from the input.

### Interior source: a forward-distance counter

The endpoint annotation \(c(s,u)\) is an integer
\(0,\ldots,d_s-1\). It is zero exactly when \(su\) is red.
It represents the number of forward full-ray rank steps since
the most recent red ray, including a red current ray as zero.
Let
\(\delta=(\operatorname{rank}_s(w)-\operatorname{rank}_s(u))
\bmod d_s\), in \(1,\ldots,d_s-1\).

* If \(sw\) is blue, require
  \(c(s,w)=c(s,u)+\delta<d_s\).
* If \(sw\) is red, require \(c(s,w)=0\), put
  \(g=c(s,u)+\delta\), require \(1\le g\le d_s\), and
  test legality of the cyclic gap from rank
  \(\operatorname{rank}_s(u)-c(s,u)\bmod d_s\) for forward
  length \(g\), ending at \(sw\).

Each rule uses only the two edge annotations in this triangle
and the fixed table of angular demands. Around a complete star
with no red ray, every transition would increase the counter
by its strictly positive \(\delta\) and return to the same
starting counter, impossible. This is why an annotation by
merely the name of the preceding red ray without a progress
counter is not sufficient. When there is a red ray, start there
with zero; all counters are then uniquely forced until the
next red ray resets, and likewise around the entire cycle.
The red transitions check exactly the complete cyclic gaps
between successive red rays, even if there are many intermediate
blue edges. Therefore the annotations are feasible if and only
if all cyclic red gaps are legal, and when feasible are unique.

### Original hull source: a linear preceding-rank annotation

The annotation \(\lambda(s,u)\) records the rank of the last
red ray in the linear order at or before the current ray, or
\(-1\) for the absent left hull side (left sentinel). It equals
the current rank exactly for a red edge, and is strictly smaller
for a blue edge. At the successor hull ray \(u\), require
\(\lambda=0\) for red and \(\lambda=-1\) for blue.

For an interior triangle at this hull source, its consecutive
rays \(su,sw\) occur in increasing rank \(r_u<r_w\).
If \(sw\) is red, require \(\lambda(s,w)=r_w\) and
\(J_s(\lambda(s,u),r_w)\). If \(sw\) is blue, require
\(\lambda(s,w)=\lambda(s,u)\). In the latter case, if \(sw\)
is the original predecessor hull side, also require
\(J_s(\lambda(s,u),d_s)\), the right sentinel test.
There is no transition through the exterior hull wedge.

Precisely as in the interior case, a red transition checks the
entire gap from the previous red ray or left sentinel; a blue
transition merely carries it along. The last absent hull side
ends the gap at the external right sentinel. All red/blue
patterns have uniquely determined linear annotations from the
first side; their feasibility is exactly legality of all
linear gaps. If the whole star is blue, the gap from \(-1\)
to \(d_s\) contains every nonempty demand interval and is
rejected. This scheme distinguishes an actual purchased hull
side from a virtual one without storing an entire hull-side
mode vector.

### Polynomial-size annotation list and objective

Take a triangle of the triangulation in CCW vertex order. For
each of its three corners impose the corresponding local rule
above; check consistency of zero/nonzero counters and purchase
bits at all edge ends. A forbidden edge never receives a red
bit. The three edge annotations each have \(O(n^2)\) choices
(two rank counters, one bit), so with \(O(n^3)\) candidate empty
triangles there are \(O(n^9)\) labelled triangle possibilities
before these tests (a conservative polynomial bound suffices).
Each label has \(O(\log n)\) bits. This is a valid annotation
system in the sense of the quoted theorem: edge strings are
shared identically by adjacent triangles, and all tests for a
triangle refer only to its own strings. One can make the list
explicitly in polynomial time.

For optimization attach the rational weight
\(\sum_{e\text{ red in triangle}}w_e/2\) for red edges not on
the original hull and the full \(w_e\) for a red original
hull edge. Only original interior triangles receive these
weights. Each red internal edge belongs to two such triangles
and each original hull edge to one, so the exact sum equals
the purchased-edge price, including negative values. Required
edges can be handled by the earlier dominating bonus
\(-M,\ M>2\sum_e|w_e|\), then checking all are red in the
optimal reconstruction. Alternatively, in a feasibility/count
annotation simply forbid any triangulation edge crossing a
required segment and require that segment red if present:
maximality then forces the noncrossing required segment to
appear. Immediately reject crossing required pairs or a
required-forbidden conflict. We use the latter for exact counting.

## 3. Fixed outer triangle and onion width

To avoid guessing labels of a long original hull, use the
standard outer-triangle extension of the annotated-triangulation
framework. Choose three fresh rational points forming a large
triangle strictly containing all original sites, preserving
no three collinear on the augmented set. This can be done
with polynomial bit length by choosing each near a sufficiently
large enclosing triangle vertex and avoiding the finitely many
lines through previously chosen/original points; a rational
grid search with quadratically many choices on a suitable
line suffices.

Fix one triangulation of the annular region between this
outer triangle and the original convex hull, with no added
vertices (ordinary polygonal-domain triangulation; it can also
be obtained by triangulating the augmented set with the original
hull sides constrained). Allow exterior triangles only from
this fixed triangulation, and all permitted interior annotated
triangles from §2. No edge joining an exterior vertex to
anything is red. Exterior edges have one fixed dummy string,
all exterior vertex strings are dummy, exterior triangles
weight zero; each original hull edge in an exterior triangle
allows the polynomially many original edge strings and imposes
no exterior angular test. Thus the original hull edge string
agrees with its adjacent interior triangle. Exterior triangles
with several original hull sides can allow the product of their
edge-string possibilities, still polynomial. The enclosing
triangle boundary strings are fixed and need not be guessed.

Every original triangulation plus the fixed annulus is an
augmented triangulation, and every augmented triangulation
using this triangle list contains exactly the fixed annulus
and restricts inside the original hull to an original
triangulation: all exterior allowed triangles lie outside the
original hull, all interior ones inside it, hence the hull
boundary must be present and the regions filled. Equivalently
one may explicitly exclude any candidate edge crossing an
original hull side, which by maximality forces their inclusion.
This construction also gives a bijection for counting after
the canonical interior completion in §5. It never treats an
exterior dummy vertex as a candidate responder.

Every triangulation of a point set with \(\ell'\) onion layers
has outerplanar (cactus) index at most \(\ell'\).
An elementary reason is that for a vertex on onion layer \(i>1\),
a strict supporting line through that vertex for the remaining
onion set has every other point of its own/deeper layers on
one side. A full triangulation star at this vertex covers a
full turn, so at least one of its incident triangles/rays goes
to the opposite open side, hence to a vertex on an earlier
onion layer. Therefore there is a path of at most \(i-1\)
triangulation edges to the original outer layer. The cactus
index is one plus the graph distance to the outer face, as
in Marx–Miltzow full version Lemma 2 with their exterior-vertex
convention. In the final one/two-site onion layer, choose a
supporting line avoiding the other remaining point except at
the given endpoint; the same argument applies. Adding the
enclosing triangle adds precisely one onion layer, so the
width of the augmented triangulation is bounded by
\(\ell+1\) (allow one additional empty end layer in the ring
parameter).

Use the thin-ring theorem with \(N=n+3\),
\(w=O(\ell+1)\) and an empty inner layer, the fixed annotated
outer triangle, and no additional layer constraints. It covers
all augmented triangulations because their outerplanar index
is at most this bound; no equality-by-subtraction step is
needed. Its \(N^{O(w)}|\mathcal L|^{O(w)}\) time is
\(n^{O(\ell)}\) as claimed.

## 4. Exact optimization in the same dynamic-programming framework

The published thin-ring algorithm counts by enumerating compatible
separator paths/annotated triangles and recursively decomposing
into disjoint free regions. The local annotations are guessed
on the bounded-size separator and carried consistently to both
child boundaries. Its recurrence is a sum over separator choices
of products of counts of independent child regions, with the
selected base triangle locally validated. In the full version, Theorem 12 and Lemma 22's
nibbled-ring recurrence are implemented explicitly by Algorithm 1
(`Nibbling`), line 11: sum over annotated separator paths and
compatible constraints of the product of the two child counts.
The single base triangle is validated by Definition 19;
Lemma 22 verifies the union of the child regions and this triangle.
The proof of Theorem 4 adds a subtraction only to recover **exactly**
a prescribed index after two separate at-most runs. We require only the
at-most run, not that subtraction.

Replace nonnegative counting operations by the min-plus
semiring: min over alternatives, sum of compatible independent
child costs, and add the cost of each selected triangle once;
empty solution is \(+\infty\), empty region cost zero. The
separation and annotation validity conditions are unchanged.
This operation is exact since the decomposed child regions
have disjoint sets of triangles, and the cost is a sum over
their labelled triangles. Even if several annotated triangulations
represent the same purchased graph, they have exactly the
same purchased cost; overlapping representations do not alter
a minimum. Negative prices are harmless in a size-decreasing
dynamic program. Equivalently the recurrence is a compact
positive arithmetic circuit enumerating valid triangulations;
assign a formal multiplicative cost monomial to each selected
triangle, then take its least exponent by min-plus throughout.
No polynomial-size bound on the numerical price magnitudes is
needed.

Store optimizing separator and triangle choices to reconstruct
a winning annotated triangulation, discard all blue and exterior
edges, and recover the requested optimal graph. Bonus/required
checks are as above. A common denominator of the input prices
has polynomial bit length; all costs are sums of at most \(O(n)\)
triangle weights. All geometry is rational orientation, incidence,
distance, and rank tests on input and polynomial-bit outer points.
This proves the rational and bit-complexity statement.

## 5. Counting distinct plane navigation graphs (canonical completion)

For counting we must remove multiple triangulation completions.
The local endpoint annotations of §2 are already **unique** for
each triangulation with a fixed feasible red subset. Add the
standard constrained Delaunay uniqueness mechanism of
Marx–Miltzow §5.1 (full version; also SoCG extended version §6).
Treat all original hull sides, red or blue, as constrained
geometric sides. For every blue non-hull original edge, annotate
the third vertex on each of its two incident sides. In each
triangle verify that the third vertex on its own side is
indeed the annotation's value. Check the locally constrained
Delaunay condition: if the two adjacent triangles form a convex
quadrilateral, the blue diagonal is locally Delaunay under
the exact incircle test; a nonflippable concave quadrilateral
satisfies the constrained condition automatically. Red interior
edges are constraints and have no Delaunay legality requirement.
The two extra labels contribute only \(O(n^2)\) choices per
edge, so the annotation list remains polynomial.

If no four original sites are cocircular, every fixed red plane
graph plus original hull cycle has a unique constrained Delaunay
triangulation, and that triangulation is exactly the one passing
the local blue legality conditions (standard constrained Delaunay
existence/uniqueness theorem used by the cited framework).
The third-vertex annotations are unique too. The fixed exterior
annulus then adds one completion only.

If original cocircularities exist, choose once a sufficiently
small rational generic perturbation of **the coordinates used
only in incircle tests**, preserving every triple orientation
of the original sites. Such a perturbation exists with polynomial
bit length: choose a positive rational radius small enough that
all finitely many nonzero original triple determinants retain
sign under moves of that size (explicit determinant expansion
and original coordinate bit lengths give a polynomial-bit
lower threshold). Move points successively inside this radius,
avoiding all lines through pairs and circles through triples
of previously moved points. A small rational horizontal interval
grid with polynomially many choices for its height avoids the
finitely many horizontal forbidden lines, and on that chosen
line polynomially many rational x-grid choices avoid all other
lines and at most two intersections per circle. Thus no three
moved points are collinear and no four are cocircular. Orientation
preservation ensures exactly the same geometric noncrossing
edge subsets and the same combinatorial triangulations and hull
indices; use the perturbed incircle predicate only to select
the unique constrained Delaunay completion in this common
family. All navigation comparisons, demand intervals, angular
ranks, and prices are still those of the original unperturbed
sites. No strict distance tie is changed or artificially removed.

Use the feasibility/count required-edge rule of §2 rather than
the optimization bonus. Each valid purchased navigation graph
has exactly one valid annotated triangulation with this enlarged
list: existence from the canonical constrained Delaunay
completion and unique angular counters; necessity/uniqueness
from the annotation tests above. Conversely each valid annotated
triangulation yields such a graph. Running the ordinary annotated
thin-ring counting algorithm, not min-plus, now gives the exact
number of distinct plane feasible graphs in \(n^{O(\ell)}\).
Counts have at most exponential-in-\(n^2\) numerical value
because there are only \(2^{\binom n2}\) edge subsets, hence
polynomial bit length. Conditioned counting with a fixed red/blue
decision on selected edges uses the same list restrictions.

## 6. Exact independent control

The accompanying finite replay checks the **new local annotation
reduction** independently from the published separator
implementation, and checks the canonical completion condition.
It enumerates actual triangulations and their red subsets, tests
the direct squared-distance all-pair strict navigation oracle,
solves every local cyclic/linear counter relation with no reliance
on that navigation oracle, and compares feasibility, uniqueness,
weighted price and constrained optimum. It also independently
checks the onion-layer versus graph-distance bound and exact
blue-edge constrained Delaunay uniqueness, including original
cocircular controls. The known annotated separator recurrence
is invoked as a theorem, not presented as an independently
implemented performance benchmark.

### Replay totals

Thirty-six general-position integer-coordinate banks (up to eight
sites) include up to three onion layers, signed and positive prices,
and hard required/forbidden sets. Nine banks have original
cocircularities (43 total original cocircular quadruples among the
repeated banks), including a seven-point integer circle; a
strict-orientation-preserving small integer-scaled perturbation is
used only for incircle tests in these banks. All geometry and
incircle calculations use BigInt.

The checker enumerates 406 complete triangulations and all
11,659,920 red subsets of them, caching independently solved
single-star counter systems only to avoid recomputing the same
local pattern. All 11,659,920 annotations agree with literal
squared-distance strict navigation. There are 47,480 local star
patterns, 50,040 cyclic starting-counter trials, 218,654 local
transition checks, and 774 explicitly rejected all-blue interior
stars; no feasible local counter system has more than one
annotation. The exact normal geometry is used for every angular
row and gap test, independently of the perturbed incircle
coordinates.

The union contains 3,052,816 distinct actual plane graphs; every
one has exactly one canonical constrained Delaunay completion in
the triangulation enumeration. In particular, 9,485 distinct
strictly navigable graphs have 27,348 ordinary triangulation
completions but exactly 9,485 canonical annotated ones. This
explicitly tests the counting-versus-optimization distinction.
There are 1,326 exact two-sided incircle consistency checks,
2,744 onion-depth-versus-triangulation-distance comparisons,
36 fixed exterior annulus embedding checks, and 347
required-segment maximality checks. All 36 signed-price constrained
optimum and counting comparisons agree (26 feasible hard
constraint banks). The data retains every actual coordinate bank,
onion labels, hard masks, prices, count, optimum, triangulation
counts, cocircular perturbation and annulus coordinates.

The \(n^{O(\ell)}\) separator implementation and asymptotic bound
are the cited general annotated thin-ring theorem. The finite
replay does **not** claim to reimplement or benchmark that external
algorithm; it independently validates the new problem-specific
annotation bridge and all its actual geometry/cost/counting
interpretations.
