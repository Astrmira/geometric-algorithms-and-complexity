# C5 — Delaunay deletion cavities, link degree and completion price

This note treats finite distinct points in generic position in physical Euclidean three-space: no four coplanar and no five cospherical. A trace is the set of input points in one closed Euclidean ball. Because the stock is finite, a trace of a closed ball can always be made strict by slightly increasing its radius, without admitting any outside point.

## 1. Trace graph and actual Delaunay triangles

Let G(P) have edge ab exactly when {a,b} is an exact two-point ball trace. An exact trace T with at least two elements induces a connected subgraph G[T].

Indeed, write ball scores as s_x(a,b)=a·x+b−||x||² (inside means positive). Given a strict trace T and r in T, join its parameter to a strict singleton-{r} parameter by a segment. The region requiring r positive and P\T negative is convex and open. Its endpoints can be perturbed, preserving signs, so different score-zero events along the segment are distinct: equal event times are a proper algebraic condition because distinct sites have linearly independent augmented rows (x,1) in pairs. The segment deletes the other elements of T one at a time. Any intermediate nonempty positive set is a physical ball, since completing the square gives a positive squared radius when some score is positive. In particular at least two distinct one-point deletions of T are exact when |T|≥2: if every such first deletion removed w, the chain retaining w would be impossible. Induct on |T|; for |T|≥3 two connected one-point deletions overlap and cover T. The |T|=2 assertion is definitional.

More generally, if |T|≥2, all subsets of T are exact traces iff T is affinely independent and admits a strict empty-contact sphere through T (no other site on or inside). To see necessity, choose one score vector on T in each strict orthant, always keeping every other site's score strictly negative. The convex hull of these finitely many vectors has 0 in its full-dimensional interior: any nonzero linear functional takes both signs, by choosing opposite coordinate signs. Hence the affine image of the score parameters on T is full-dimensional, which is precisely affine independence. A convex combination attaining 0 yields a strict empty-contact sphere. Its radius is positive because it contains at least two distinct contacts. Conversely, interpolate any sufficiently small signed scores on T as an affine score perturbation; outside signs remain strict and the radius stays positive. In generic position this identifies T with a face of the ordinary Delaunay complex.

Consequently exact pairs are Delaunay edges; every exact triple is either a Delaunay triangle (three graph edges) or an induced length-two path (two). Write n=|P|, h the hull vertex count, m the exact pair count. The number of clique triples is exactly 2m−2n−h+4. Derivation: the triangulated hull has 2h−4 faces; if F and T denote all triangular faces and tetrahedra, then 4T=2F−(2h−4), while n−m+F−T=1. The rest of the exact triples are induced paths, not arbitrary graph paths.

## 2. Deleting one interior vertex

Delete any interior site v. Write d for its degree in G, L for its Delaunay link sphere and c for the number of exact pairs newly created by deletion. These are **exactly** the missing end pairs ab of exact path triples avb centered at v: a sphere for a newly created pair must have contained v before deletion, otherwise the pair was old; the reverse implication is immediate.

Every old tetrahedron not incident to v remains in the new Delaunay triangulation by its strict empty sphere. Thus the new tetrahedra fill just the closed old star of v, a topological 3-ball with triangulated boundary L and exactly d vertices, all on its boundary. This is a genuine simplicial filling, never an abstract arbitrary contact graph. Old edges not incident to v survive (use their empty-contact sphere); the c new edges are precisely the interior edges of the filling. Indeed every old edge in the cavity is either incident to v or in L, and the latter remain boundary edges. New edges cannot be exterior as all exterior tetrahedra are unchanged.

Write T for new tetrahedra and F_i for interior triangular faces. The boundary has 3d−6 edges and 2d−4 triangles. Euler and triangle incidences give
```
d−(3d−6+c)+(2d−4+F_i)−T=1,
4T=(2d−4)+2F_i,
T=d−3+c,   F_i=d−4+2c.
```
The tetrahedron dual graph, with one adjacency per internal triangle, is connected (path through the ball interior avoiding lower-dimensional faces). Its cycle rank is F_i−T+1=c. These basic counts are standard triangulated-ball Euler identities; the new consequence below is to control exact pair completions using link structure.

## 3. Low completion price forces a low-degree link vertex

Any leaf tetrahedron in the dual graph has a single neighboring tetrahedron across one face; its apex opposite that face occurs nowhere else, since the tetrahedra incident to any given boundary vertex are connected through triangular faces containing that vertex (their link is a disk). The apex has degree 3 in L.

If c=0, the dual graph is a tree. It either has leaves or consists of one tetrahedron, giving a degree-3 boundary vertex in either case; iterated leaf removal explains the stacked sphere.

If c=1 and L has no degree-3 vertex, the dual graph has cycle rank one, no leaves, and hence is a single cycle. Around its unique interior edge e, all incident tetrahedra form a cycle in the dual graph, so this is the whole filling: the tetrahedra are e joined to the edges of its cyclic link. L is the suspension of this cycle. Every ring vertex has degree 4.

If c=2, and there is no degree-3 vertex, the dual graph is a connected simple graph of rank two without leaves. The two interior edges' dual star cycles are distinct (otherwise their common tetrahedra would all contain the union of the two edges; for disjoint endpoints at most one tetrahedron, for shared endpoint at most two tetrahedra incident to the union triangle). Their possible intersections are:
* Disjoint cycles: they are connected by exactly one path (the dumbbell); otherwise rank increases or a leaf exists. Each cycle has one attachment face. That face contains at most two of its ring vertices; its ring has at least three.
* One shared tetrahedron (the figure-eight): the two edges have disjoint endpoints (if adjacent and co-present at all, union is an interior triangle with two incident tetrahedra). Each cycle shares just that tetrahedron, which covers only two of its ring vertices.
* Two shared tetrahedra and their adjacency (the theta): edges share an endpoint, and their union is an interior triangular face. For either star, its two shared tetrahedra contain at most three ring vertices. If either ring has length at least four there is an uncovered ring vertex. Otherwise both rings have length three, their union contains only five distinct vertices, and all cavity tetrahedra are in the two cycles; then L has at most five vertices and has a degree ≤4 vertex.

In the first two cases and in the length-at-least-four theta case, choose an uncovered ring vertex x. It cannot occur in any tetrahedron outside its star cycle because the tetrahedron star of x must be face-connected through faces containing x, and no star/outside interface contains x. So x lies only in the two consecutive tetrahedra of that edge star. Its boundary neighbors are precisely the two edge endpoints and the two adjacent ring vertices. It has degree 4.

Thus c≤2 forces minimum link degree ≤4, and a minimum degree of at least five forces at least three exact pair completions on deleting v. This is a statement about each actual generic Delaunay interior cavity, not about arbitrary triangle inventories.

## 4. Quantitative valence bound for each newly created pair

Let n_j count degree-j vertices of L. For each new interior edge e, let k_e be its tetrahedron-star length and A_e the number of triangular interfaces between that star and the remaining filling. Each such face contains at most two ring vertices. Any ring vertex not on any interface lies only in this star by the same connected-vertex-star argument and has link degree 4. Hence
```
k_e ≤ 2A_e+n_4.
```
Contract the dual star cycle for e. This introduces no loops except the collapsed cycle itself: any two tetrahedra containing e which share a face must share a face containing e. The connected remaining multigraph has rank c−1, and the contracted vertex has degree A_e. Every other degree-one vertex corresponds to an original dual leaf, with a distinct degree-three link apex. If A_e≥1, summing degree minus two in the contracted graph gives A_e−2 ≤ 2(c−1)−2+n_3, or A_e≤2c−2+n_3. If A_e=0 this same inequality is automatic for c≥1. Therefore
```
k_e ≤ 4c−4+2n_3+n_4.
```
For a minimum-degree-five link the simpler bound is k_e≤4c−4. It limits how many tetrahedra of a large cavity can be incident to any one completion pair.

## 5. A stronger count from separator triangles and endpoints

Write q for the number of distinct endpoints of the c new edges, s for the number of unordered pairs of these edges sharing an endpoint, f_s for the number of *internal* triangular faces all three of whose edges are boundary edges, and σ for the number of three-cycles in L that are not triangular faces of L. Necessarily f_s≤σ: each such internal triangle uses one three-cycle; it is not a boundary triangle, and a simplicial complex has at most one face on a given vertex triple. We claim
```
d−n_3−n_4 ≤ q+2s+3f_s ≤ q+2s+3σ.          (★)
```
To prove it, consider any boundary vertex x of link degree ≥5 which is neither an endpoint of a new edge nor on any of the f_s internal triangles. If every tetrahedron containing x has at most one interior edge, then one of two cases applies. If some tetrahedron containing x has no interior edge, it cannot share any internal face containing x: the face would be one counted by f_s. The star of x is face-connected, so its only tetrahedron is that one and its link degree is 3, contradiction. Otherwise every tetrahedron containing x has precisely one interior edge. Adjacent tetrahedra in the connected star of x must share a face containing at least one interior edge (else x is on a counted separator); it is their common unique interior edge. Thus all tetrahedra containing x are in the same interior-edge star, and x is a ring vertex, giving degree 4, contradiction.

We conclude that x occurs in a tetrahedron with at least two interior edges. Neither touches x. They must share one endpoint because the three remaining labels cannot contain four distinct endpoints. Their union triangle is internal, hence belongs to exactly two tetrahedra; there are at most two possible x for any given adjacent pair of new edges. The new-edge endpoints contribute at most q high-degree vertices, the counted separator faces at most 3f_s, and the adjacent pairs at most 2s others. This proves (★).

For c≥1 a pure graph inequality gives q+2s≤c²+1. If q≤c+1 use s≤binom(c,2). Otherwise the graph on the q endpoints with c edges has at least q−c components. At least q−c−1 unordered edge pairs are in different components (choose one representative edge per component, compare to the first), and therefore disjoint. Hence s≤binom(c,2)−(q−c−1), giving q+2s≤c²+c+2−q≤c²+1. For c=0 use q+2s=0.

In particular, if every three-cycle in L is a triangular face and the minimum link degree is at least 5, then d≤c²+1. For d=12,...,15 this forces c≥4. More generally (★) gives a verifiable local constraint with explicit separating triangle price; it does not assume a global flag complex.

## 6. Exact real controls and scope

Six actual 16-point integer stocks are given in certificate.json. A lifted determinant routine independently constructs all Delaunay tetrahedra, exact pair/triple traces (signed five-circuit criterion), link boundaries and statistics. The second audit uses direct Cramer interpolation of actual 4-contact spheres, not the five-circuit sign test. Each strict pair/triple is verified by an explicit rational sphere obtained by an affine signed interpolation perturbation of a four-contact sphere; all 16 strict scores and positive radius squared are checked. Generic four-contact score vertices enumerate all strict nonempty traces of size 2 or 3: their score-sign polyhedron is nonempty full-dimensional and pointed (augmented rows span R^4), and has a vertex of four independent active inequalities; no fifth contact is possible. Every other site's sign is fixed at that vertex. This proves completeness of that independent inventory.

The same audit recomputes deletion tetrahedra simply by discarding the removed site's inside bit from each actual sphere, then checks the full cavity inventories, link degrees, exact completion pairs and all bounds. No geometry is approximated numerically. Notable controls:
* best16: h=4, m=81, 202 true triples =130 clique +72 path; 12 interior vertices.
* c0min3: d=8, c=0, degree-3 vertices occur; T=5, F_i=4, dual tree with three leaves.
* c1min4: d=6, c=1, true octahedral link, all degrees 4; T=4, F_i=4, pure cycle.
* c2min4: d=6, c=2, all six link degrees are 4; T=5, F_i=6, figure-eight.
* theta: d=8, c=2, no leaves; T=7, F_i=8, overlapping stars of lengths 4 and 5, four degree-4 vertices.
* dumbbell: d=9, c=2, no leaves; T=8, F_i=9, two edge-disjoint star cycles joined by one bridge; three degree-6 and six degree-4 vertices; one separator triangle.

The rank-two examples are real generic controls, not abstract triangulation existence claims. Across all six, 10,920 strict four-contact spheres, 174,720 raw power comparisons, 1,373 distinct pair/triple traces and 21,968 strict power checks, 52 actual interior cavities, 164 exact pair completions and interior-edge bounds, and 52 separator/endpoint bounds were independently checked. All controls pass.

**Scope.** These are rigorous restrictions on actual Delaunay deletion cavities and relate pair-trace completion price to link structure. They can be used to screen candidate configurations for the unrestricted H(16,3) question. They do not prove that any unrestricted real sixteen-point stock has a safe five-set; its known range remains 11≤H(16,3)≤12. In particular, a large completion price or a non-flag link is not an impossibility certificate.