# C6: sharp mixed local-part independence scale in the generic separated line model

This note strengthens the interpretation of the earlier
sharp square-root-order 2+2 local-pair graph theorem.
In particular the true clique-block construction gives
a matching upper order for an actual local-part
hypergraph independence problem, rather than just
for coloring a graph containing every possible
local contact pair.

## 1. Scope and statement

Use the separated rank-one local/exterior model and
the generic \(r=2\) assumption of the previous
line 2+2 theorem: fixed distinct local line
parameters, fixed second-order local jets, exterior
labels with nonzero limits, whose transverse
inverted projections are all distinct and span
a nondegenerate polygon. Let \(n\) be the
number of line labels and \(m\) the number of
exterior labels (there are at most \(m\)
projected polygon edges). Consider a sufficiently
small-scale simplicial inscribed four-polytope
of this stock. Optional additional local guards
can be omitted from the selected bank, and in
that case we consider facets whose complete
local portion lies in the line bank.

For every true mixed simplex facet with at
least two local labels, record its **complete
local portion** as a hyperedge. Such a portion
has size two (the 2+2 facets) or three (the
3+1 facets). Define a local substock to be
mixed-part independent if it contains no
complete recorded local portion. This is
stronger than merely avoiding an original
mixed facet by omitting all exterior labels.

For every nonnegative weight distribution of
total local weight \(W\), the mixed-part
hypergraph has an independent substock of
weight at least

\[
\boxed{\frac{5\sqrt 2}{54}\frac{W}{\sqrt m}}.
\]

The order is attained by the preceding genuine
two-plus-two clique-block construction with
\(k^2\) line labels and \(\Theta(k^2)\) exterior
labels. It thus remains sharp even when all
mixed portions of size three are included.
It is not a bound for the complete four-polytope's
independence number: facets with no exterior
contacts are excluded here, and the hyperedges
are only the recorded local portions.

## 2. Hereditary two-edge count

For any induced local substock of \(q\) labels,
the generic line 2+2 theorem proves

\[
|E_2|\le q\sqrt{2g}\le q\sqrt{2m},
\]

where \(g\) is the number of edges of the
transverse exterior polygon. This is the
sum-of-spans argument for its \(g\) leading
upper chains. All exterior projections are
distinct by our assumption, so there is
no omitted duplicate-projection case.

The pair count, rather than its resulting
colorability, is the ingredient needed below.

## 3. Hereditary triple-edge count without extra jet genericity

Fix any one **actual** exterior label \(w\).
Apply central inversion about \(w\)
to the actual projected line labels:

\[
z_i=\frac{p_i-w}{\|p_i-w\|^2}.
\]

Let a true simplex facet have three local
labels and exterior contact \(w\). A
supporting score can be written in actual
projected coordinates as
\(v\cdot x+\kappa\|x\|^2\), with equality at
\(w\). For \(y=x-w\) divide the score difference
from \(w\) by the positive denominator
\(\|y\|^2\). The resulting inequality is
affine in the inverted \(z=y/\|y\|^2\):

\[
(v+2\kappa w)\cdot z+\kappa\le0.
\]

It is an equality for the three local
contacts and strict for all other local
labels. The three inverted points cannot
be collinear: translate the projected
homogeneous lifted rows to
\((1,y,\|y\|^2)\). The row of \(w\) is
\((1,0,0)\). Subtract it from each of the
three contact rows and divide the resulting
nonzero row by \(\|y\|^2\); the three rows
are \((0,z,1)\). Their dependence would
give dependence of all four projected
homogeneous lifted rows, hence of the
four inverse stereographic homogeneous
rows, contradicting the actual simplex
facet's affine independence.
The translation of lifted rows is an
invertible linear homogeneous row-coordinate
change, as is the inverse stereographic
linear map before the positive row scaling.

Consequently these three inverted local
labels form a genuine strict triangular
supporting face of the convex hull of the
local inverted stock alone. This remains
true in every induced local substock
containing them. If the latter contains
more than three labels, the strict
outsider already makes that hull
full-dimensional in \(\mathbb R^3\).
A convex three-polytope with at most \(q\)
vertices has at most \(2q-4\) facets,
by the usual planar Euler count,
so at most that many distinct triangular
faces. With \(q=3\) there is at most
one triangle, and at smaller \(q\) none.

Therefore, for each **actual** exterior
label, on every induced \(q\)-label
local substock there are at most \(2q\)
distinct local triple portions that it
witnesses. Summing over the \(m\) exterior
labels, and ignoring duplicate triple
portions, gives

\[
|E_3|\le 2m q.
\]

Importantly, this inversion argument does
not require genericity of the limiting
three-dimensional transformed local hulls,
or any exterior derivatives. It uses only
the actual strict simplex facet.

## 4. Weighted independent stock by randomized alteration

For any weighted finite stock, the identity

\[
\sum_{e\in E}\min_{i\in e} w_i
=\int_0^\infty |E(S_\lambda)|\,d\lambda,
\qquad S_\lambda=\{i:w_i\ge\lambda\}
\]

follows by integrating the indicator that
all members of \(e\) have weight at least
\(\lambda\). The value at \(\lambda=0\)
does not affect the integral.
The hereditary edge bounds just proved
therefore imply

\[
\sum_{E_2}\min w_i\le \sqrt{2m}\,W,\qquad
\sum_{E_3}\min w_i\le 2m\,W.
\]

Select every local label independently
with probability \(p\), and for each
full selected pair or triple delete
one of its least-weight labels.
The resulting set contains no whole
recorded portion. Counting a label
more than once for its deletions only
overestimates the removed weight,
so its expectation is at least

\[
W(p-\sqrt{2m}\,p^2-2m p^3).
\]

Choose \(p=\sqrt2/(6\sqrt m)\), which
lies in \((0,1)\) for our nonempty
exterior stock. The expression equals
\(5\sqrt2\,W/(54\sqrt m)\).
Some independent outcome attains
at least this expectation. This proves
the weighted statement and its
unweighted specialization.

## 5. Attained order and interpretation

In the earlier two-plus-two clique-block
stock there are \(t\) blocks of \(k\)
local line labels and \(\Theta(k^2)\)
exterior labels. Every pair of every
block is the **complete local portion**
of one actual strict 2+2 facet, not
merely a pair inside a larger local
portion. Hence a mixed-part independent
stock contains at most one label of
each block, giving at most \(t\) labels
out of \(tk\). Taking \(t=k\) gives
at most \(k\) out of \(k^2\) local
labels, matching the order of the
lower bound with \(m=\Theta(k^2)\).
More generally it matches \(n/\sqrt m\)
in order for these \(t\)-block stocks.

The generic upper-chain condition and
the distinct exterior projected polygon
assumptions already hold in that
construction after its small fixed
second-height perturbations. Arbitrarily
small later rational perturbations
preserve each designated true 2+2
facet, while avoiding the finitely
many nonzero determinant polynomials
makes the whole hull simplicial and
can preserve the same limiting
first/second-order data.

This resolves the square-root order
for the **local-part** interpretation
of this separated model, not just
for the all-pairs graph. Exterior
selection is still one-sided in the
construction: a subset of the full
four-polytope can avoid its designated
mixed facets by excluding exterior
labels. Any unrestricted C6 claim
would require accounting for that
possibility and the facets with
entirely local contact sets.

## 6. Independent native replay

The source embeds the exact compact
coordinate reconstruction parameters
from the earlier two-plus-two
square-root-order control for its
two fully enumerated stocks \(k=3,4\).
It reconstructs the actual rational
coordinates, checks their frozen
SHA-256 identity, independently
enumerates the complete true
simplicial four-hulls, and extracts
the actual complete local pair and
triple portions.

For \(k=3\), the actual pair and triple
numbers are 11 and 10 (13 exterior
triple incidences). For \(k=4\), they
are 27 and 26 (38 exterior triple
incidences). For each exterior label
witnessing triples it independently
inverts every local position and
enumerates the complete exact
three-dimensional hull, verifying
the actual triple inventory is
contained in its triangular-face
inventory (42 and 168 inverted-hull
facets in total).

The checker enumerates every induced
local substock: \(2^9+2^{16}=66,048\)
substocks and 394,752 per-exterior
induced triple bounds. Every pair
and triple bound is exact, with the
pair square-root inequality tested
after squaring integer counts.
The exact mixed-part independence
numbers are respectively 3 and 4
on the full local banks of 9 and
16 labels, attained by explicit
stored independent subsets.
Ten deterministic nonnegative integer
weight vectors per stock are also
exhaustively optimized and checked
against the algebraic weighted bound
by exact squared comparisons.
The proof itself does not depend
on these finite controls.
