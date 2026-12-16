# C6: exact large ridge-cap coefficient for cubic facets

In the [four-polytope rich-facet budget](../c6-ridge-defect-facet-budget/),
a three-dimensional facet with k vertices and ridge sizes at most q contributes
the deficit binom(k,2)−W, where W is its number of cofacial vertex pairs.
The [dual threshold packet](../c6-dual-threshold-ridge-saturation/) bounded
the universal coefficient by U_q=(q+9)/2 and gave a lower bound (q+3)/2
for arbitrary large q. The equality cases of that upper bound were caps
12,14,...,24.

**Theorem.** For every integer q≥24 define
[
 A_q=q/2+4+9/(q-6),\qquad U_q=(q+9)/2.
]
For **cubic** three-polytopes the limiting maximum W/k is exactly A_q,
with bounded error in W for every large even k. For all three-polytopes,
[
 A_q\leq a_q\leq (A_q+U_q)/2
       =q/2+17/4+9/[2(q-6)].
]
The latter bounds hold with O_q(1) additive errors in the finite
extrema. In particular, the large-q additive term is in [4,4.25]+o(1),
rather than the earlier interval [1.5,4.5]. At q=24 both sides agree
with the previous result. At q≥25, noncubic examples that improve on
the cubic limit have not been ruled out.

The cubic hypothesis concerns the **three-dimensional facet**, not the
whole four-polytope. The result is a local deficit estimate and does not
settle the unsubdivided 4D simplex-free transversal problem of
[Dobbins and Lee, Question 1.6](https://arxiv.org/html/2603.16298v1).

## 1. A low-valence corner bound

Use the graph H of the polar of the three-polytope, a simple
3-connected plane graph, and write v,e,k for its numbers of vertices,
edges, and faces. Set E=3v−e−6, so E is the sum of |f|−3 over faces.
Each cofacial pair is either an edge or a diagonal in exactly one
primal face; consequently
[
 S=\sum_x(d(x)-2)=2(k-2),\qquad
 W=\frac12\sum_x d(x)(d(x)-2).
]
Partition H into U={x:d(x)≥7} and L=V(H) minus U, of sizes h and l.
Let c count the components of H[L]. For h≥3 define
[
 D_1=3h-6-e(U),\quad D_2=2h-4-c,\quad D_3=e(L)-l+c.
]
Each is nonnegative: simple planarity bounds e(U), components of H[L]
each have at least three distinct high neighbors by 3-connectivity,
and contracting and deduplicating yields a simple bipartite planar
graph with at least 3c edges and at most 2(h+c)−4. The third quantity is
the cycle rank of H[L]. Write S_X=∑_(x∈X)(d(x)−2). Elementary counting
then gives
[
 \delta :=8h-(S_U-S_L)=20+2(D_1+D_2+D_3),\qquad
 \sum_{x\in L}(d(x)-4)=-c+D_1+D_3-E.                   \tag{1}
]

For x∈L let t,w be its numbers of low and high neighbors. Let z(x)
be the number of corners at x whose two incident edges go to low
neighbors. Around x the neighbors are cyclically ordered, so t−w
equals the number of low–low corners minus the number of high–high
corners, and t−w≤z(x). Set
[
 B=\frac12\sum_{x\in L}(d(x)-4)(d(x)-2),\qquad
 X=\sum_{x\in L}(w(x)-2)_+.
]
The useful per-vertex bound is
[
 \frac12(d-4)(d-2)\ \leq\ \frac12(d-4)+3(w-2)_+
                         +\frac32 z(x).               \tag{2}
]
For d=3,4 the first term alone suffices. For d=5,6 the residual is
1,3. If w≥3 it is covered by the second term; otherwise z≥d−2w
is at least 1,2, respectively.

The bipartite subgraph with the high vertices and those low vertices
having w≥3 gives X≤2h−4. To bound the sum of z, treat each face of H
separately. An all-low face contributes its length. Each such facial
disk remains a distinct face of H[L]; as at least one complementary
region contains a high vertex, there are at most D_3 of them, by
Euler's formula for H[L], including when disconnected. A mixed face of
length r contributes at most r−3: a maximal run of s low vertices
contributes (s−2)_+ corners, and there is at least one high vertex.
A high-only face contributes zero. Thus
[
 \sum_{x\in L} z(x) \leq 3D_3+E.
]
Summing (2) and applying (1) gives the low-weight bound
[
 B\leq 5h-10+\tfrac12D_1+\tfrac12D_2+5D_3+E.       \tag{3}
]
This charges missing triangles only once, rather than counting both
sides of every bad low edge.

## 2. Upper bounds, with explicit finite slack

The exact starting identity is
[
 W=\tfrac12\sum_{x\in U}d(x)(d(x)-2)+2S_L+B.
]
Substitute S_L=S_U−8h+δ and S/2=k−2. For A=A_q this gives
[
 W-A(k-2)=\sum_{x\in U}F_q(d(x))+B-(A/2-2)\delta,
]
where F_q(d)=((d+4)/2−A)(d−2)+4A−16. The convex quadratic F_q has
F_q(q)=−5 and F_q(7)=7.5−q/2−9/(q−6)≤−5 for q≥24.
Therefore F_q(d)≤−5 for all 7≤d≤q. Applying (3) and (1) gives
[
 W\leq A(k-2)+E-(10A-30)
\]
for h≥3, because A−4≥5 absorbs each D_i coefficient. For h≤2 the
trivial W≤6(k−2)+q(q−2) suffices for the asserted asymptotics. The cubic
case has E=0. For the general case average this upper bound with
W≤U_q(k−2)−E−6 from the previous packet to eliminate E. Thus, at
h≥3, one may use the sharper of both bounds, including
[
 2W\leq (A_q+U_q)(k-2)-(10A_q-24).
]

## 3. Bounded-degree family attaining the cubic coefficient

Start from a plane triangulation G made of several cyclic rings of
length six, with a single vertex capping each end. Within each ring use
the cycle, and triangulate the annulus between adjacent rings by joining
each vertex to the vertices at the same position and its successor on
the next ring. Core degrees are six on interior rings and five or six
at the two ends. If h=|V(G)|, then G has 2h−4 triangular faces.

In every original face ABC insert a central vertex with neighbors
A,B,C. In each of the three new faces, recursively insert a vertex
into the triangle with the same original edge (AB, BC, or CA) and
the most recently inserted vertex on that branch. Each branch has
positive length. This creates a tripod of low vertices: center of
degree six, three degree-three tips, and all other vertices of degree
four. A branch vertex contributes exactly two incidences at original
vertices.

More explicitly let q=12(1+b)+r with b≥1 and 0≤r<12. Start with all
branch lengths b. A core vertex u of degree d_G then has degree
2(1+b)d_G in H. In each ring pair positions 0–1, 2–3 and 4–5, and for
each matched edge increase the branch on one arbitrarily chosen side
by r. Each ring vertex gains r and each apex gains zero. All H
degrees remain at most q; all but O(1) core vertices have degree q.
The sphere remains triangulated because these are repeated insertions
into triangular faces. A simple sphere triangulation with at least
four vertices is 3-connected, and Steinitz gives its polar cubic
three-polytope.

Let p=2h−4 denote the number of tripods and l the number of low
vertices. The total high degree is qh+O_q(1). Edges between core
vertices contribute 6h−12 to that degree; root-to-core edges contribute
3p, and all other low–high edges contribute 2(l−p). Therefore
l=(q−8)h/2+O_q(1), giving k=2(h+l)−4=(q−6)h+O_q(1).
A tripod of L vertices contributes 4L+1/2 to W because its three
tips and root contribute 3·(3/2)+12 instead of 4·4. It follows that
[
 W=(q(q-2)/2+2(q-8)+1)h+O_q(1)=A_q k+O_q(1).
]

For every large even k, omit the tripod in one chosen cap face from
the outset. This creates slack at least three at each of its hubs.
The orders of the remaining graphs have bounded gaps at fixed q
(for instance, use the same above-ring side for every horizontal
matching edge except at the final ring, where use its below side).
Inside that cap face, keep inserting a vertex and drop the oldest of
the three active corners after each insertion. Each initial corner
gains at most three neighbors, later inserted vertices have degree
at most six, and each step increases k by two. Bounded padding
therefore matches every sufficiently large even order with O_q(1)
change to W. For arbitrary, including odd, k one more primal
face-star (join a new point in a q-gon to its boundary in the
plane graph, replacing the q-gon with triangles) retains
3-connectivity and the maximum face size and changes W by O_q(1).

## Evidence and boundary

The formulas above constitute the proof; the exact-integer checker
tests the specified graphs, primal edge/diagonal counts, low-corner
accounting, and the coefficient formula for 57 caps, several sizes,
and a 73-vertex cap-pad example. It verifies the quadratic
majorant for each tested q and checks the general bound on
nontriangular dual graphs obtained by controlled edge removals.
It uses no numerical optimization or external dependencies.

    python3 -B check.py | diff -u CHECK.txt -
    sha256sum -c SHA256SUMS
