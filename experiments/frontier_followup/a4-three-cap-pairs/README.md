# A4: sharp three-cap pair counting, and a weighted segment-depth improvement

For a finite probability measure on points in three dimensions there is a pair
whose every containing closed halfspace has mass at least **β**, where

    (1−β)^13 (1+13β) = 13/20,    0.087505673352437212 < β < 0.087505673352437213.

Use the unique root in (0,1). With only one support point the assertion is
about that point. In the native A4 cover problem with **integer optimum K=3**,
the gap is at most **3(1−β) < 2.737482979943**, improving the
[good-triples bound](../a4-segment-depth-good-triples/README.md) of 2.76954.
No convex-position restriction, external Turán estimate or numerical solver
is needed. This is neither the exact weighted threshold nor an all-K result.

## The finite statement and the distinction from plane depth

For a set P of n≥11 points in general position in R³ (no four coplanar),
write M₃ for the number of unordered pairs contained in some closed halfspace
containing at most three labels. Then

    M₃ ≤ 6n−18.

This bound is tight. It extends a count for a different depth notion:
[Edelsbrunner, Garber, Saghafian and Welzl, §§6.2–6.3, Lemmas 6.1–6.2](https://arxiv.org/html/2611.19600v1)
count D₁, the pairs spanning a hull edge after at most one other point is
removed. These are contained in M₃, so their convex examples give tightness.
But M₃ can be larger: two *interior* points can share a three-point cap
while one of them remains interior after every single deletion. For example,
take the tetrahedron with vertices 0 and the three coordinate vectors scaled
by 100, add p=(1,1,1) and q=(3,2,2), then two nearby interior substitutes for each
nonzero axis vertex, all of coordinate sum >8. The halfspace of sum ≤8
contains just 0,p,q. Even without 0, q is strictly interior to the tetrahedron
using p instead; when deleting a nonzero axis vertex use a nearby substitute
so the other three original vertices and that substitute still enclose p,q
strictly. Deleting any substitute changes neither status. Perturb the data
to general position preserving these strict properties. Thus pq contributes
to M₃ but not D₁.

The proof below uses the one-deletion hull bookkeeping of §6.2, but also
counts pairs whose endpoints need not be tied on a supporting plane after
that deletion. These require **two-deletion exposure graphs**.

## 1. The graph budget at an interior point

A strict cap means an affine halfspace trace with no label on the boundary.
Every closed trace here can be made strict by a small outward shift.
Fix an interior p. Let A be the labels whose individual deletion makes p
extreme, a=|A|. They are hull vertices. Form a simple graph D on the labels
incident with minimal two-deletions: xy is an edge when neither x nor y is in
A but deleting both makes p extreme. Neither deletion involves p.

Every tetrahedron of other points containing p includes A and meets every
edge of D. Otherwise the corresponding deletion would leave p non-extreme.
Also, whenever p is still interior, we may insist on a **specified** other
surviving point z in such a tetrahedron: in the hull of the others extend
the ray from z through p to the boundary and take a triangular facet there.
General position forces four distinct vertices and strictly positive
barycentric coordinates. This works even when z is not a hull vertex.

Here is the needed graph fact. Suppose a graph without isolates has, for
each vertex, a vertex cover of size ≤k avoiding that vertex. If C is a
minimum cover of size t, its complement I is independent and

    |I| ≤ t(k−t+1),       |V| ≤ t(k−t+2) ≤ floor((k+2)^2/4).

Indeed, for each i in C choose such a cover excluding i. Its omissions S
from C form an independent set containing i, with at most k−t+|S|
neighbors in I. Each subset R of S has at least |R| neighbors in I, since
otherwise replacing R in C by these neighbors improves C. Grow a union of
the omission sets until it covers C, using only sets adding new vertices.
At each step the intersection of S with the old union already has at least
its size in old neighbors. Thus the increment of neighbors is at most k−t
plus the increment in union size. Use at most t steps, and all I is reached.
The empty graph has both counts zero.

For each vertex x of D, remove x: p remains interior. An enclosing
tetrahedron with A stripped off gives the required cover avoiding x with
k=4−a. Here a≤4 by existence of an enclosing tetrahedron. Hence |A∪V(D)|
is ≤9 (for a=4 the graph is empty). There are at least ten other points,
so choose z outside A∪V(D), different from p. Insisting on z first gives
a≤3, and doing so also after each deletion x improves to k=3−a. We obtain:

| a | 0 | 1 | 2 | 3 |
|---|---:|---:|---:|---:|
| maximum allowed number of graph vertices | 6 | 4 | 2 | 0 |
| maximum allowed independent set | 4 | 2 | 1 | 0 |

## 2. The hull count and the remaining charges

Let H be the hull vertices, h=|H|, and use subscripts p on A,a,D. A strict
two-set (trace of size two) with both endpoints extreme is a hull edge:
perturb the objective to have distinct scores, then the second vertex must
have an improving incident edge, necessarily to the first. An interior
endpoint p of a two-set has a partner in A_p, and conversely every such
partner forms a two-set with p, by strict exposure after its deletion.

Start a multiset with all two-sets, numbering 3h−6+Σ a_p. For each i in H,
add all edges of the hull of P minus i which are **not** original two-sets.
Deleting i exposes t_i new vertices (the p with i in A_p). There are
3(h−1+t_i)−6 edges, of which 3h−6−deg(i) are surviving old hull edges.
Furthermore for each p newly exposed, its a_p−1 other critical partners
form edges with it: the two-set survives with both endpoints now extreme.
These are exactly the further exclusions. Summing using Σ deg(i)=6h−12
gives total multiset size

    6h−18 + Σ_p (5a_p−a_p²),    with coefficients 0,4,6,6 for a_p=0,1,2,3.

All entries count towards M₃, possibly with repeats. For a missing pair,
delete the third point w of a witnessing cap. It is now a two-set. If both
endpoints are extreme it was already counted (deleting an interior w does
not alter the hull). Otherwise one endpoint p is still interior and the
other x exposes it on further deletion. Since the original pair was not a
two-set, x did not expose p by itself. Thus xw is in D_p. Charge the missing
pair to p; bounding all possible charges suffices.

* For a_p=0 there are at most six possible partners; for a_p=3 none.
* For any i in A_p and any xy in D_p, expose p after deleting x,y. Both
  have to be strictly higher than p in a generic such direction, by
  minimality. On the hull after deleting i, p is a vertex with an improving
  incident edge, so at least one of px,py is an edge there. Thus uncounted
  partners are independent in D_p, at most two when a_p=1.
* For a_p=2 write A_p={i,j}. There is at most one graph edge xy. If py is
  missing then px occurs in **both** deletion hulls, and is not an original
  two-set since x is noncritical for p. Use one duplicate slot to pay for py.
  A duplicate px cannot be spent twice: the only other claimant could be x,
  also interior with A_x={i,j} (both i and j exposed it), and with an edge
  pw in D_x. Pick z outside {i,j,p,x,y,w}. In P minus y, insist on z in a
  tetrahedron containing p. Both i,j are compulsory, and x is compulsory
  because removing it as well exposes p. Thus p is strictly inside ijxz.
  Similarly, removing w gives x strictly inside ijpz. Impossible: relative
  to the plane ijz each would have strictly smaller absolute distance than
  the other.

Each interior point therefore costs at most six after repeats, giving
6h−18+6(n−h) as claimed.

## 3. Sampling and the LP

In a generic uniform N-point set, suppose each pair has a specified cap of
size ≤j. Sample s=16 distinct points uniformly. Conditional on survival of
any particular pair, a sufficient condition to count it in M₃ is that at
most one of the remaining s−2 samples hits its cap. Consequently

    C(s,2) [C(N−j,s−2) + (j−2) C(N−j,s−3)] / C(N−2,s−2) ≤ 6s−18.

Here C denotes a binomial coefficient; the probability is decreasing in j.
As N grows and j/N tends to b, this requires
(1−b)^13(1+13b) ≤ 78/120 = 13/20. The left side decreases strictly on
(0,1), giving the stated root.

For a weighted finite support, suppose all pairs have witnesses of mass
strictly below β. For a repeated label use any witness involving it and a
distinct partner. Choose strictly representative caps for these finitely
many witnesses. Approximate the weights by multiplicities with total N
and perturb the clones to general position preserving the chosen traces.
The maximum chosen cap fraction converges to a value b<β, contradicting
the sampling inequality. This argument also covers degenerate positions.

Normalize an optimal fractional cover of cost W. If K=3, a certified pair
misses a native open halfspace test. Its closed complement has normalized
mass ≥β, yet the test needs mass ≥1/W, proving 3/W≤3(1−β). This uses
segment depth, not [depth of the whole line](../a4-native-deepest-line-obstruction/README.md).

## Replay

Run 'python -B check.py | diff - CHECK.txt' and 'sha256sum -c SHA256SUMS'.
The checker enumerates halfspace traces by integer orientations. A strict
affine separator defines a full-dimensional pointed cone of coefficients
in dimension four; an extreme ray has three tied labels by general position,
and the ties may be perturbed independently. It separately computes hull
edges from supporting triangles and checks the accounting, including the
duplicate charge, on 600 deterministic clouds plus moment curves. It also
checks equality for n=9 through 16 via a stacking construction starting at
EGSW Table 4, and brackets β using rationals. Finite checks are not the proof.
