# Complete local cap-six formula for cofacial pairs

In the notation of Chapter 13 of the monograph, W₆(k) is the maximum number of unordered pairs of vertices contained together in some facet of a convex three-polytope with k vertices and polygonal facets of size at most six. This is the **local** 3-polytope problem, not the global four-dimensional inscribed realization or independence problem.

**Theorem.** For every k≥4,
\[
 W_6(k)=
 \begin{cases}
 26 & k=8,\\
 32 & k=9,\\
 6k-18-\delta(k) &\text{otherwise},
 \end{cases}
 \qquad
 \delta(k)=
 \begin{cases}
 0&k\equiv0\pmod4,\\
 2&k\equiv1\pmod4,\\
 3&k\equiv2,3\pmod4 .
 \end{cases}
\]
The first six values are 6,10,15,21,26,32 for k=4,…,9. The residue formula holds without exception from k=10 onward.

The proof combines the standard tetrahedral triangulation family and coloring monodromy with a one-quadrilateral disk parity argument and explicit neighboring residue operations. The classification of degree-three/four-cone triangulations is classical (see [Izmestiev et al., arXiv:1207.3605](https://arxiv.org/abs/1207.3605), discussion after Eberhard's theorem). The nonadjacency of two exceptional modulo-three vertices is also known ([Izmestiev, Color or cover, arXiv:1503.00605](https://arxiv.org/abs/1503.00605), Theorem 9). Both are proved independently in the form needed here. No claim of literature-wide priority is made for these ingredients or the isolated extremal formula.

## Polar defect identity

Use a simple 3-connected plane polar graph H with k faces, all vertex degrees d in {3,4,5,6}. Let n_d count degree-d vertices, n the total number of vertices, E the sum of the excess of every face size above three, and N=n₄+n₅. Euler and incidence give
\[
 n=(k+4+E)/2,\qquad
 3n_3+2n_4+n_5=12+2E,\qquad E\equiv k\pmod2 .
\]
The cofacial count from the monograph's polar identity is
\[
 2W=\sum_d d(d-2)n_d,\qquad
 W=6k-18-E-N.
\]
Indeed use Σ(d−2)=2(k−2), Σ(6−d)=12+2E and (6−d)(d−3)=2 for d=4,5 and zero otherwise. We must minimize E+N.

## Zero defect and its necessary residue

Zero defect means a sphere triangulation with exactly four degree-three vertices and every other vertex of degree six. Give every triangle a unit equilateral metric. The four exceptional vertices are cone points of angle π. Take the topological double branched cover of the sphere at these four vertices; it is an oriented torus by Euler characteristic (equivalently Riemann–Hurwitz), and its lifted metric is everywhere flat because each cone angle doubles to 2π. Its universal cover is the unit equilateral tiling of the plane, and its orientation-preserving fixed-point-free Euclidean deck group consists of translations by a rank-two sublattice T of the triangular lattice Λ (any nontranslational orientation-preserving plane isometry has a fixed point). The covering involution lifts to a half-turn about a lifted branch vertex; center that vertex at the lattice origin.

The four fixed points of inversion on the torus are the four points of order two, namely (T/2)/T. All are lifted branch vertices, hence lattice points. This implies T⊆2Λ. Put T=2Λ' with Λ'⊆Λ of index I. The torus has 4I vertices and 8I triangular faces; the involution has no fixed triangle because its only fixed torus points are vertices. Its quotient sphere thus has k=4I triangular faces. In particular zero defect is impossible in the other residues.

When I=2, an index-two triangular sublattice Λ' contains a unit direction e (at least one of e₁,e₂,e₂−e₁ has zero image modulo two). The torus then has two different unit edges from any vertex v to v+e≡v−e mod T. For a nonfixed vertex v these two edges cannot be identified in the involution quotient: inversion neither fixes v nor exchanges v with its neighbor (2v+e cannot belong to the even sublattice T). There is a nonfixed vertex because 4I=8>4. This gives parallel edges, contradicting simplicity. Thus equality also fails at k=8.

Conversely for every I≥3 take Λ=Z² with neighbor directions ±(1,0),±(0,1),±(1,−1), and
\[
 \Lambda'=\langle(I,0),(1,1)\rangle,\qquad T=2\Lambda'.
\]
No unit direction lies in Λ': this follows from x≡y modulo I. The torus quotient of the unit tiling by T has a simple 1-skeleton, since two unit directions with the same endpoint differ by an element of T⊆2Λ, and their equal parities then force them to be opposite, giving twice an excluded unit direction. Under inversion there are exactly four fixed vertices and no fixed edge or triangular face (an inversion fixing an edge midpoint would require an odd direction to lie in 2Λ). No edge becomes a loop since adjacent vertices cannot be inversion partners by the same parity argument.

Distinct edges do not become parallel in the inversion quotient: with one endpoint represented by v, their other endpoints must be either the same or opposite torus vertices. In the opposite case write the two edges as v+s and v+t, where s,t are unit directions. Then 2v+s+t∈T⊆2Λ, so s,t have the same parity. They are equal (the same edge), or opposite, in which case 2v∈T and the two edges are precisely identified by inversion at the fixed vertex v. Thus the quotient is a simple sphere triangulation (the quotient is an oriented closed surface, locally a disk also at fixed vertices, and has Euler characteristic two). Any duplicated triangular face on one triple in such a simple spherical embedding with more than three vertices would consume both sides of all three edges and leave only that three-vertex graph, impossible. All four branch vertices have degree three, others degree six. Distinct branch vertices cannot be adjacent because their difference lies in Λ' mod T and Λ' has no unit direction. The graph is 3-connected by the standard characterization of a simple sphere triangulation on at least four vertices. Its dual is realized by Steinitz as a convex cubic 3-polytope. This proves equality for all k=4I≥12; k=4 is the tetrahedron.

## Coloring lemma for simply connected triangulated surfaces

A useful four-coloring is more restrictive than ordinary proper coloring. Starting with three distinct vertex colors on one triangle, propagate across an edge by giving the opposite vertex on the next triangle the unique color missing from the previous triangle. Around an interior vertex the neighboring colors cycle through the other three colors, with period three. Thus a walk once around that vertex has trivial coloring monodromy precisely when its degree is divisible by three. In a triangulated sphere or disk with all *interior* degrees divisible by three, closed dual-edge walks are generated by the circuits around interior vertices (one may attach the dual cells at those vertices to a dual spine). Since the surface is simply connected, propagation is independent of path. The colors of each vertex agree across its connected star, also at the boundary. Every interior vertex of color i contributes d/3 incident triangles missing each possible color j≠i. This argument applies to triangular cellular decompositions of a surface even with parallel edges, as long as each individual triangle has three distinct vertices and the vertex links are cycles or boundary paths; those are the precise properties used for branched covers.

In a closed sphere let f_j count triangular faces missing color j. For distinct i,j, summing the contributions of all vertices colored i counts each triangle missing j exactly once. Hence f_j=Σ_{v colored i}d(v)/3, independent of j≠i. All four counts agree, so the total number of triangles is divisible by four.

## Exactly two exceptional degrees: parity and nonadjacency

If a sphere triangulation has exactly two vertices whose degrees are not divisible by three, take its cyclic triple branched cover at those vertices. It is a sphere, for example by conjugating the map z↦z³ on the Riemann sphere to the given branch points topologically. The triangulation lifts as a triangular cellulation: faces lift three times; at branch vertices the local link is repeated three times, so those degrees triple, and every other lifted vertex has its original degree. Thus all lifted degrees are divisible by three and the preceding four-coloring applies. If the original had k triangles, its cover has 3k, so 4|3k gives 4|k.

Additionally the two exceptional vertices cannot be adjacent. The deck generator acts on the propagated coloring by a single permutation of the four colors (the coloring is determined by any one colored face). At either fixed branch vertex it shifts its lifted link by the original degree, not divisible by three, and thus cyclically permutes the other three colors while fixing its own. This permutation has exactly one fixed color. Both branch lifts, being fixed vertices, therefore share that color, and cannot be joined by a lifted edge. This proves both assertions, without supposing the lifted graph simple.

## One quadrilateral, one exceptional degree-four vertex

Now suppose H has exactly one quadrilateral face and all other faces triangles; exactly one vertex w has degree four, four vertices degree three, and all others degree six. If w lies on the quadrilateral, add its diagonal to the opposite corner. Such a diagonal is available inside the face; it may also be an edge on the opposite side in the original graph, but the resulting triangular cellulation, possibly with parallel edges, has the same topological sphere property. The degrees of the two endpoints increase by one. They become the **only** two exceptional modulo-three degrees, and are adjacent on the new diagonal. This contradicts the preceding coloring-cover nonadjacency assertion. Hence w is not on the quadrilateral.

Delete the open quadrilateral face and view the remaining triangular disk. Its single interior degree not divisible by three is w. Take the cyclic triple branched cover of this disk at w, a disk (the model again z↦z³ on the unit disk), with all interior degrees now divisible by three. Its boundary is a single 12-cycle, the threefold unbranched lift of the original quadrilateral boundary. Every boundary vertex has its original degree d∈{3,6} in the lifted graph and a fan of d−1 incident triangles. Use the propagated tetrahedral four-coloring.

At such a boundary vertex v, the neighbor-color sequence on its fan cycles through the three colors other than its own, with period three. Because d≡0 mod3, the first and last neighbors (the preceding and succeeding boundary vertices) have different colors, and the second and penultimate neighbors have the same color m(v). The triangle along either of the two boundary edges at v uses this latter color as its third vertex. Consequently m(v) is the unique color missing from the three consecutive boundary vertices, and m(v) agrees for consecutive v's by their common boundary-edge triangle. Therefore the boundary uses just three colors, repeating cyclically; each occurs four times on the 12-cycle, and the fourth color m is absent.

For an interior vertex colored i the count of incident triangles missing each j≠i is d/3 as above. At a boundary vertex colored i≠m, completing the fan with the virtual triangle of v and its two boundary neighbors gives the same cyclic count d/3, but the extra triangle would miss m. Thus the actual counts are d/3−1 for m, d/3 for either of the other two j≠i,m. Let f_j count triangles missing j in the covered disk. Counting from the vertices of the absent boundary color m immediately shows that the three counts f_j for j≠m are equal, say s. Counting from any other fixed color (with four boundary vertices) now gives f_m=s−4. This also works if there are no interior vertices of some color, by the same incidence equations. The total triangle count is 4s−4, divisible by four. It equals 3(k−1), as the base disk has k−1 triangular faces. Hence
\[
                          k\equiv1\pmod4 .
\]

## Lower bounds on the minimum defect

If k≡2 mod4, E is even. Zero defect was excluded. E=0,N=1 is impossible by the curvature equation modulo three. Defect two with E=0,N=2 forces n₄=n₅=1 and n₃=3: indeed 3n₃+n₄+2=12. This triangulated sphere has exactly two exceptional modulo-three degrees, so its k must be divisible by four, contradiction. Defect two with E=2,N=0 contradicts curvature modulo three. Thus E+N≥3.

For odd k, E odd gives E≥1; E=1,N=0 contradicts curvature. Defect two necessarily has E=1,N=1, so n₄=1,n₃=4,n₅=0. There is exactly one quadrilateral face and the preceding disk lemma gives k≡1 mod4. Thus the minimum defect is at least two when k≡1, and at least three when k≡3.

## Three neighboring constructions, valid at every indicated large size

Use the explicit equality quotient with k=4I, I≥3. All neighbors of any branch vertex have degree six, as shown above.

* Residue two: remove a degree-three vertex and fill its star by the triangle on its three neighbors. The resulting simple triangulation exists on one fewer vertex (the replacement triangle cannot already be a face unless the entire graph is the tetrahedron). This reduces the face count by two, leaves E=0 and changes three neighboring degrees from six to five. Defect three at k=4I−2, every such k≥10.

* Residue three: delete the quotient edge joining the classes of (1,0) and (0,1), both nonfixed degree-six vertices. Their opposite neighbors (0,0),(1,1) are distinct fixed degree-three vertices and nonadjacent. Deleting an edge uv of a 3-connected triangulated sphere preserves 3-connectivity if the opposite neighbors a,b are nonadjacent: after deleting any two vertices not the endpoints, if either a or b survives, its two-edge uv detour survives; if both are deleted, the link cycle of a avoids b (they are nonadjacent) and contains an alternative u-to-v arc avoiding uv. Thus any original path using uv can be rerouted after the deletions. The two faces merge into a quadrilateral, and the degrees of u,v become five. Defect three at k=4I−1, every such k≥11.

* Residue one: use the **primal** cubic polytope dual to the equality triangulation. A triangular facet shares an edge ab with a hexagonal facet because the branch vertices are never adjacent. Subdivide edge ab by a new vertex v; the two facets become a quadrilateral and a heptagon. Join v to the second following vertex w of the heptagon boundary (not either original edge endpoint). This splits the seven-gon into a triangle and a hexagon. The resulting graph is 3-connected: subdividing an edge preserves connectivity of all old vertices after deleting up to two old vertices, and v retains at least one of its distinct three neighbors a,b,w. If v itself is deleted together with at most one old vertex, the original graph with at most one vertex and this edge deleted is still connected, by 3-connectivity. The embedding remains plane and all polygons have at most six vertices. The graph has one degree-four vertex w and all others degree three; facet sizes are four triangles, one quadrilateral and the remaining hexagons. In its polar this means E=1,N=1 (the unique degree-four primal vertex yields the unique quadrilateral polar face). This realizes defect two at k=4I+1, every such k≥13.

The remaining k=5,6,7 follow directly from a square pyramid, triangular prism and hexagonal pyramid respectively: every two vertices are cofacial, giving 10,15,21. The tetrahedron gives 6 at k=4.

## Small exceptions k=8 and k=9

These are the only unresolved sizes after the constructions.

For k=8, E even, defects below four have the following possibilities after the curvature identities. E=0,N=0 was already excluded; E=0,N=1 or E=2,N=0 are impossible modulo three. E=0,N=2 requires a degree-six vertex with only six polar vertices. At E=0,N=3 the profiles are either 3³5³ (three universal vertices force a K₃,₃) or one with degree six on six vertices. At E=2,N=1 the polar has seven vertices, of degrees 3⁵,5,6. Its universal vertex can be removed, leaving a 2-connected outerplane graph with degrees 2⁵,4: the remaining six vertices all lie in the face left by that vertex, and its boundary is a Hamilton cycle by 2-connectivity. The graph has seven edges, i.e. a six-cycle and one chord, which cannot give just one vertex of degree four. Contradiction. Defect at least four follows. Attainment E=0,N=4: start with the tetrahedron triangulation and stack a new vertex into each of two distinct adjacent original faces (the second remains a triangular face after the first operation). Degrees are 3²,4²,5², giving k=8 and W=26.

For k=9, defects below four: E=1,N=0 is impossible modulo three. At E=1,N=1 the polar has seven vertices of degrees 3⁴,4,6². Its two universal vertices leave five vertices with only three edges on their deletion (degrees 1⁴,2), contradicting 3-connectivity. At E=1,N=2 the profile is 3⁴,5²,6. Remove its universal vertex as above; the outer Hamilton cycle on six vertices has two extra chords but the remaining degrees are 2⁴,4². These would require two chords joining the same pair of vertices, violating simplicity. At E=3,N=0 there are eight vertices of degrees 3⁶,6². Delete the two degree-six vertices: if they are adjacent there were ten edges to the low vertices and just four edges among the six low vertices; if nonadjacent there were twelve and just three. Either way the remaining graph is disconnected. Thus defect is at least four. Attainment E=1,N=3: start with a six-cycle 0,…,5, add chords 0–2 and 0–4 inside, then place one universal apex in the exterior face, adjacent to all six cycle vertices. This is plane and 3-connected (the cycle always retains connectivity after deleting one vertex, and when the apex survives it joins every survivor). The polar faces are eight triangles and one quadrilateral, degrees 3³,4²,5,6. Hence k=9 with W=32.

All small-case graph profiles above follow directly from n=(k+4+E)/2 and the curvature equation. This completes the exact local formula.

The independent replay constructs the explicitly described lattice quotients and all three neighboring operations, checks their plane cellular maps, degree profiles, graph 3-connectivity, and cofacial-pair counts directly by intersections of polar faces. It additionally implements cyclic triple covers by cutting along paths and gluing sheets, and verifies the missing-color counts on the relevant sphere and disk examples. Neither the residue exclusions nor the all-k construction is inferred from finite enumeration.