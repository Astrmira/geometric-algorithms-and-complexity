# Split shadows force large independent sets in all alternating-order tetra geometries

## Main theorem

Let P=(p_1,...,p_N) be a finite ordered point stock in R^3, N≥4, with every determinant on four increasing labels nonzero and of the same sign. Equivalently P has the alternating affine order type of the three-dimensional moment curve. Let H be any family of four-element subsets whose actual tetrahedra intersect exactly in their common-label convex hulls for every distinct pair. This includes all proper straight tetrahedral complexes, not necessarily triangulations or coherent complexes. Let L=ceil(log_2 N). Then H has a weak coloring with at most 4L colors and a facet-independent set of at least N/(4L) labels.

More generally, a union of t such families on the same ordered stock has a common weak coloring with at most 4tL colors and independence number at least N/(4tL). In particular, if a simplicial convex 4-polytope with N vertices has a linear projection to R^3 with alternating affine order type, its tetrahedral facet hypergraph satisfies alpha≥N/(8L). This excludes every fixed-exponent alpha=O(N^(1-delta)) construction in this whole projected-order architecture, independent of lift heights or regularity of the upper/lower triangulations. It also applies to inverse-stereographic inscribed stocks whose actual R^3 preimages have alternating order type. It is NOT an unrestricted C6 lower bound.

## 1. Five labels and forbidden interlacing

For increasing distinct labels i_1<...<i_5, the four-dimensional homogeneous columns (1,p_i) have a unique dependence up to scale. Its cofactor coefficients alternate signs because all increasing four-minors have the same nonzero sign. The positive and negative supports have sizes three and two. Normalizing the positive and negative coefficients by the common sum produces a common point in the relative interiors of their two complementary simplexes.

Suppose distinct tetrahedra A,B contain these five labels in alternating roles A,B,A,B,A (or the reverse). The common point just constructed lies in conv(A)∩conv(B). At least one of the five labels is not shared by A,B, since the distinct tetrahedra have at most three common labels. On the side containing that exclusive label, its barycentric coefficient in the corresponding tetrahedron is strictly positive. Since the tetrahedron is affinely independent, this point cannot belong to the shared-label face. Thus no such alternating five-label witness exists. This argument handles shared labels with no restriction that they be disjoint outside the five witness positions.

The well-known moment-curve interlacing criterion for general k-uniform families is Lemma 2.1 of Seunghun Lee and Eran Nevo, On colorings of hypergraphs embeddable in R^d, arXiv:2307.14195v3, https://arxiv.org/html/2307.14195v3 . We only need the straightforward forbidden-five direction above. The new ingredient here is its split-shadow sparsification for four-element families. Their Problem 1.2 asks, among other things, whether the weak chromatic numbers of linearly embedded top-dimensional simplices are globally unbounded; our logarithmic finite-stock upper bound neither answers this question nor applies to arbitrary affine order types.

## 2. Crossing split and planar pair shadows

Fix any cut between consecutive labels, with left interval I and right interval J. For a family of tetrahedra that each meet both I and J and are contained in I∪J, let G_I be the graph with an edge {a,b} whenever a,b∈I belong to one such tetrahedron. Define G_J similarly.

Claim: both graphs are noncrossing when drawn with vertices in order on a strictly convex polygon in R^2.

Indeed, if edges ab and cd alternate as a<c<b<d in I, choose containing tetrahedra A and B respectively. They cannot be the same tetrahedron: that would already contain four left labels and thus could not meet J. Choose e∈A∩J. Then a,c,b,d,e is a forbidden five-label pattern A,B,A,B,A. If the interlacing instead occurs entirely in J, choose an earlier left label e in B, producing B,A,B,A,B. The other alternation ordering follows by relabeling the two edges. Hence each graph is outerplanar, and every induced subgraph on s≥1 of its vertices has at most 2(s−1) edges (indeed at most 2s−3 for s≥2).

Every crossing tetrahedron contains at least two labels on one side because it has four labels. Thus its vertices contain a shadow edge.

## 3. Balanced order recursion

Split the entire ordered interval into two consecutive intervals with sizes differing by at most one. At this node record both shadows for all tetrahedra crossing the cut and lying in the node interval. Recurse on both children, continuing to singleton intervals. Every tetrahedron is assigned to its unique first-divergence node, where all its labels lie in the node interval and meet both children. Therefore every tetrahedron contains an edge of the graph G that is the union of these pair shadows.

At any tree depth the recorded graphs are on vertex-disjoint child intervals, each outerplanar. For any nonempty subset S of labels, the number of induced edges at that depth is at most 2(|S|−1) by summing 2(s_i−1) over the nonempty child parts. There are at most L nontrivial tree depths, so e(G[S])≤2L(|S|−1). For a union of t proper tetra families the same construction yields e(G[S])≤2tL(|S|−1). Every induced nonempty G[S] consequently has average degree strictly smaller than 4tL, hence a vertex of degree at most 4tL−1. Greedy reverse-deletion provides a graph coloring with at most 4tL colors. Since each tetra contains a G-edge, no tetra is monochromatic. The largest color class proves the independence bound. This proof does not require counting or enumerating the tetrahedra for the mathematical bound; the constructive procedure uses their explicit input list.

## 4. Facet projections and rational inscribed stock

Let Q be a full-dimensional simplicial 4-polytope and let a rank-three linear projection π have alternating affine order type on all N vertex images. Affine-coordinate change makes Q a convex hull of points (p_i,h_i) with π the first three coordinates. Every facet has exactly four vertices, and their projections are affinely independent, so its supporting plane is the graph of one affine function on R^3, not vertical. The upper and lower boundary of Q are graphs of the maximal/minimal heights over π(Q). Facets in either boundary project individually injectively. For two projected upper facets, identical projected coordinate implies identical actual height, so their intersection is the projection of their shared actual face; lower likewise. Thus each of the two projected families is a proper tetrahedral family on the same order stock. Apply t=2.

For an actual stock p_i in R^3, the paraboloid lift h_i=||p_i||^2 and inverse-stereographic sphere stock are projectively equivalent on the positive denominators 1+||p_i||^2. Indeed homogeneous points (1,p_i,h_i) are transformed linearly to (1+h_i,2p_i,h_i−1), then divided by the first entry. Every supporting hyperplane side sign is preserved by these positive scales. Thus whenever this sphere stock is a full-dimensional simplicial 4-polytope and p_i have alternating affine order type, its facet supports are the same as lower/upper paraboloid supports and the bound follows. In the alternating case projected convex position also gives every input label as a vertex, but the theorem does not rely on an arbitrary projection of unrelated dimension.

## 5. Exact controls

The standalone checker constructs five actual coherent upper/lower tetrahedron pairs on three-dimensional moment-curve integer sites, with highly asymmetric integer heights and generic quartic perturbations. It verifies every four-position affine determinant, every five-point lifted determinant, and the full exact facet predicate for each tetrahedron. It then constructs the actual split shadows, tests all within-shadow possible crossing pairs, verifies every facet is hit, verifies every depth layer is 2-degenerate, and colors the separate and union graphs with guaranteed bound. All arithmetic for geometry is fraction-free BigInt determinant arithmetic; no floating predicates. The results stored in control.json comprise N=8,12,17,24,28 examples. Run node check.js for replay.

## Consequence and limit

Even arbitrarily chosen coherent perturbations preserving an alternating R^3 projected order cannot obtain the original C6 polynomial improvement. The new ordered block implantation construction is a positive example in this architecture but does not escape this obstruction. Any strategy seeking a polynomial alpha saving must genuinely change the projected order type or leave this alternating projection architecture. Neither the sharp logarithmic order nor a uniform constant weak coloring is established here.
