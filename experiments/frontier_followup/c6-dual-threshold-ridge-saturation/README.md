# C6: the dual threshold budget and its exact saturation range

Let W_q(k) be the maximum number of cofacial vertex pairs of a
k-vertex three-polytope all of whose polygonal faces have at most
q vertices. Call W the count of cofacial pairs of a particular
polytope. The corresponding minimum missing-pair count is
binom(k,2)−W_q(k), used as a local charge in the
[four-polytope budget](../c6-ridge-defect-facet-budget/).
This strengthens the [bounded-ridge phase transition](../c6-ridge-length-phase-transition/)
for q≥13.

**Theorem.** The limit a_q=lim_(k→∞) W_q(k)/k exists for all q≥3.
For q≥4,

    (q+3)/2 ≤ a_q ≤ (q+9)/2.

The upper coefficient is attained **exactly** when q is one of
12,14,16,18,20,22,24. In all these cases
W_q(k)=(q+9)k/2+O_q(1) for every large k. For odd q≥13 or
even q≥26 the upper bound is strictly separated by a positive
constant depending on q. The exact coefficients for those cases
are not identified. In particular the large-q growth is q/2+O(1),
not 3q/4+O(1) as the naive degree bound could suggest.

## 1. A dual threshold inequality

Work with the graph H of the polar three-polytope. Let v,e be
its vertex and edge counts; its number of faces is the primal
vertex count k. Thus H is simple, planar, and 3-connected.
A dual vertex of degree d corresponds to a primal face with
d vertices. Set S=∑_x(d(x)−2)=2(k−2) and write
E=3v−e−6≥0 for the total face excess ∑_f(|f|−3) in H
(equivalently the primal quantity 2e−3k).
Counting edges and diagonals of polygonal faces once each gives

    W = (1/2) ∑_x d(x)(d(x)−2).

For a set U of h high vertices, let L=V(H) minus U, l=|L|,
and let c count components of H[L]. If h≥3, each component
has at least three distinct neighbors in U by 3-connectivity.
Contract components, erase edges within U and deduplicate.
The resulting simple bipartite planar graph has at most
2(h+c)−4 edges and at least 3c, thus c≤2h−4.
Consequently e(L)≥l−c and e(U)≤3h−6. With S_U,S_L the
sums of (d−2) on the indicated sets this yields

    S_U−S_L = 2(e(U)−h−e(L)+l) ≤ 8h.

For h≤2 the same bound follows from connectivity of H[L]
and e(U)≤1 (for h=0 it is immediate). An empty L causes
no difficulty, using e(U)≤3h−6 directly.

For j=4,...,q let U_j={d≥j}, h_j=|U_j| and define the
nonnegative slack δ_j=8h_j−(S_(U_j)−S_(L_j)). Then

    2W = 3S + ∑_(j=4)^q S_(U_j),
    ∑_(j=4)^q h_j = ∑_x (d(x)−3) = S−v.

These identities and S=2e−2v give the exact certificate

    (q+9)(k−2)/2 − 6 − W = E + (1/4) ∑_(j=4)^q δ_j.              (1)

In particular W≤(q+9)(k−2)/2−6 universally, independent of
whether the original F is cubic. The important saving over
maximum-degree estimates comes from summing over thresholds
*before* bounding each threshold's mass by the total mass.

## 2. Achievability and existence of the limit

If we truncate every vertex of a cubic three-polytope with m
vertices, the new count is 3m. Each old s-face becomes a 2s-face,
and m new triangles appear. From the formula counting cofacial
pairs, the new W is

    W_new = 4 W_old + (15/2)m.

For r in 6,...,12 use the cubic fixed-width cylinder families
with max face size r from the [bounded-ridge construction](../c6-ridge-length-phase-transition/).
Their W_old=(3/2+3r/4)m+O_r(1). Full truncation gives the
upper coefficient for q=2r. The available values of m have
bounded gaps at fixed r, so the full truncations also have
bounded gaps. Inserting a star of triangles in a polygon face
fills the remaining constant number of vertices at O_q(1) cost.
This operation preserves planarity, 3-connectivity and the
face size bound.

For a general lower bound take pyramids over q-gons, all of
whose binom(q+1,2) pairs are cofacial. Glue copies along triangular
faces, adding q−2 vertices and binom(q+1,2)−3 cofacial pairs per
copy. Faces other than the removed triangles persist; all pairs
of the removed triangles are still edges. The embedded graphs
glue along a three-cycle and are 3-connected, since an overlap
vertex survives any two deletions. Hence the limiting count
per vertex is (q+3)/2; bounded gaps again filled by stars.

For existence of a_q use the same gluing on arbitrarily large
near-limsup examples. A face star supplies a triangular
gluing face if needed, changing size and W by O_q(1).
For any fixed block with k₀ vertices and count W₀, repeating
that block and filling the bounded remainder gives
liminf W_q(k)/k ≥ (W₀−3)/(k₀−3). Send the block size to
infinity along a limsup sequence. A lower bound of zero and
upper bound (1) ensure the limsup is finite.

## 3. Why no other q reaches the dual bound

For q≤11 the elementary bound in the earlier packet has
coefficient at most 3/2+3q/4 < (q+9)/2. For all other q
suppose that W/k→(q+9)/2 along a sequence. All o(k) terms
below are along this sequence for fixed q. By (1), E=o(k)
and δ₄=o(k). At threshold 4 the vertices in L are exactly
the degree-three vertices. Write h,l,c as above. Necessarily
h→∞: since degrees are bounded, k→∞ implies v→∞, while
`3l+∑_(U)d=6v−12−2E` and E=o(k) force h linear in k.
In this case the three nonnegative terms

    D₁=3h−6−e(U),  D₂=2h−4−c,  D₃=e(L)−l+c

satisfy δ₄=20+2(D₁+D₂+D₃), so all are o(k).

An edge of H with two degree-three endpoints borders a
nontriangular face unless H is the tetrahedron: if both
faces were triangles their third vertices form a two-vertex
cut isolating the endpoints. Therefore e(L)≤∑_{|f|≥4}|f|≤4E=o(k).
It follows that l−c=o(k), hence l=2h+o(k); also
S=4v−12−2E and S=2(k−2) give k=6h+o(k).

Call a degree-three vertex good if it has no degree-three
neighbor and all its incident faces are triangles. All but
o(k) of L are good, since e(L) and total nontriangular face
incidence are o(k). Each good low vertex occupies a distinct
empty triangular face of the embedded graph H[U] after the low
vertices are removed. Its three high neighbors form the
boundary, because the three incident triangles were faces.

Augment H[U] to a simple plane triangulation G on U by
inserting edges in its faces; it costs D₁=o(k) edges and
preserves those empty triangles. The elementary planar
augmentation also works for disconnected graphs: join
components, remove articulation separations by adding
edges between successive blocks at a shared vertex, and
then add missing diagonals to every nontriangular face.
Thus all but o(k) of the 2h−4 faces of G are occupied by
good low stars. Except for o(k) high vertices, no incident
edge was added, no incident face is unoccupied, and there
is no bad low neighbor. At every remaining high vertex x,

    d_H(x)=2 d_G(x),    3≤d_G(x)≤r=floor(q/2).

Indeed there is exactly one good low neighbor per triangle
around the vertex. The exceptional vertices also have
total G-degree o(k), since the degrees in H are ≤q and
only o(k) edges were added. Their contribution to W is o(k).

Now for d∈[3,r] use d²≤(r+3)d−3r and ∑_U d_G=6h−12.
As l=2h+o(k), the weight formula for W gives

    W = (3/2)l + ∑_{good high x}(2d_G(x)²−2d_G(x)) + o(k)
      ≤ (6r+27)h+o(k)
      = (r+9/2)k+o(k).

This contradicts saturation for odd q. If q=2r is even
and saturation holds, equality in the chord bound further
forces all but o(k) of the degrees of G to belong to {3,r},
since r is fixed and every interior integer degree has strict
gap. The proportion of degree-three vertices in G must then be
(r−6)/(r−3), using average degree 6−12/h. In a large plane
triangulation its degree-three vertices are independent:
an edge between two gives a two-cut by the same opposite
vertices argument. Counting the 3 edges per degree-three
vertex in the planar bipartite graph to the rest gives
at most (2h−4)/3 such vertices. Thus (r−6)/(r−3)≤2/3,
or r≤12. This contradicts saturation for q≥26.
The limsup argument rules out approaching the universal bound,
not just attaining it on any one fixed finite graph.

## 4. Odd-cap lower bounds just below the universal ceiling

There are constructive lower bounds

    a₁₃ ≥ 87/8,
    a_(2s−1) ≥ (2s−1+9)/2 − 1/(4s−14)    (8≤s≤12).

Begin with the cubic s-sided cylinder construction of the previous
packet, with its first cutting pass of s−6 chosen colors. Away from
end effects the result has only old s-faces and newly cut triangles.
In the second pass truncate almost all its vertices but skip exactly
one vertex of each old s-face. Its new length then becomes
q=2s−1, rather than 2s. We explain the skip choices in the
original **primal triangular cylinder** coordinates; they are only a
convenient way to specify label incidences on the dual.

There are two elementary ways to skip a site. An intact dual vertex
coming from an uncut primal small triangle touches the three old
faces corresponding to that triangle's primal corners. Skipping it
covers those three old faces, with no first-pass triangle affected.
Or, take a primal edge one of whose incident small triangles was cut.
Skip the child of that cut vertex pointing into the dual edge across
this primal edge. It covers the two old faces corresponding to the
primal endpoints, and causes the one first-pass triangle at this
child to gain two sides instead of three when other corners are cut.
A matching of primal edges never uses two edges of a small triangle,
so this second option causes at most one skip per first-pass triangle.

* For 9≤s≤12, include all three upward types in the first pass.
  On each interior primal ring match consecutive pairs
  (0,1),(2,3),(4,5), using each edge's above, upward triangle to
  implement the skip. This covers every regular s-face exactly once.
* For s=8, cut upward color 0 and downward color 0 first. Their
  triangles come in rhombi: for an anchor (i,j) with i+2j=0 mod 3,
  the opposite corners Z=(i,j) and Z'=(i+1,j+1) have residue zero,
  and the other corners A=(i+1,j), B=(i,j+1) have residues one
  and two. Rhombi partition the A/B corners and chain at the Z
  corners under (i,j)→(i+1,j+1). In an even j rhombus match
  Z−A and Z'−B (one edge in each of its cut triangles); in an odd
  j rhombus match A−B. Then every corner is matched once away
  from the ends. The shared diagonal A−B may use either cut side.
* For s=7, cut just upward color 0 first. Its triangles partition
  primal labels. Skip the old, intact vertices from upward
  color-1 triangles with anchor j=0 mod 3. Every upward
  color-0 triangle meets exactly one of these triangles in one
  vertex: its three upward color-1 anchors have j coordinates
  j−1,j,j+1. Match its other two corners using the edge in the
  cut color-0 triangle. Thus one third of the regular old faces
  are covered by intact skips in triples, the other two thirds
  by matching skips in pairs.

Use these rules away from a constant-width end region, and for an
uncovered end face of size s skip any one of its vertices before the
second pass. This preserves the cap q and changes the count only by
O_s(1). The capped cylinder's circumference is six, so all matching
and residue rules are compatible with its wrap.

Let m be the first-pass order, L the count of regular s-faces,
and T the count of regular triangles. Then
L=3m/[2(s−3)]+O_s(1) and T=m/2−L+O_s(1). For s≥8 there are
U=L/2+O(1) skipped vertices, each of which changes a different
first-pass triangle from hexagonal to pentagonal in the second
pass. Thus k=3m−2U and

    W = 3k/2 + 9T − 4U + (2s−1)(s−2)L + O_s(1).

Substituting gives the claimed coefficient. For s=7 there are
U=4L/9+O(1) skips, of which L/3+O(1) come from a matching.
Hence all but O(1) triangles become pentagons, k=8m/3+O(1),
and W=3k/2+5T+65L+O(1)=3k/2+25m+O(1).
This gives the coefficient 87/8. The gaps between successive
available orders are bounded; face stars fill the remainder.

## Checks

Run `python3 -B check.py | diff -u CHECK.txt -` and
`sha256sum -c SHA256SUMS`. The check uses the sibling
cylinder generator, constructs the full truncations for
q=12,14,...,24 and partial ones for q=13,15,...,23, and verifies the dual threshold identity
using exact integer counts. No numerical optimization is used.
