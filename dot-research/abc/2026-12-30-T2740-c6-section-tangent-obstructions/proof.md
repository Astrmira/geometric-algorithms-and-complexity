# Two exact obstacles to compressing the first-divergence pair tree

The published C6 tree in 13-facets.tex realizes one selected local pair at each first-divergence level. Two tempting ways to compress its \(\binom{k}{2}\) levels are ruled out by independent elementary facts below. No general obstruction to polynomial independent-number improvement is asserted.

## 1. The same-pair graph across two separated physical clouds is planar

Let Q be any full-dimensional convex four-polytope. Let A,B be two disjoint sets of its vertices strictly separated by an affine hyperplane H. Additional vertices elsewhere are allowed. Fix an injection between a common family of labels i and vertices \(a_i\in A,b_i\in B\). Put an edge ij in a graph if the four points \(a_i,a_j,b_i,b_j\) form a strictly exposed tetrahedral facet of Q.

The intersection P=Q∩H is a three-dimensional polytope: H crosses the interior since both strict open sides contain vertices of a full-dimensional convex Q. Each designated tetrahedron intersects H in a two-dimensional convex quadrilateral, with four distinct corners
\[
 x_{ii}=[a_i,b_i]\cap H,\quad x_{ij},\quad x_{ji},\quad x_{jj}.
\]
Every cross segment here is an edge of its containing tetrahedron and hence a true edge of Q; its intersection is a section vertex. Distinct such edges have disjoint relative interiors, so distinct cross-edge labels give distinct vertices. The quadrilateral is a facet of P: the original supporting hyperplane restricts to a supporting plane on H, and its zero set is exactly this quadrilateral because the old tetrahedral facet is exactly the strict exposed face. Distinct old tetrahedral facets give distinct quadrilateral facets: otherwise their intersection contains a two-dimensional section, so their intersection as old faces has dimension at most 2 and must be contained in H, yet H contains no vertex of either old facet. Equivalently, the relative interior of each quadrilateral lies in the relative interior of its original tetrahedron; these interiors are pairwise disjoint.

The corners \(x_{ii}\) and \(x_{jj}\) are opposite, because they lie on disjoint edges of the original tetrahedron, and the quadrilateral sides connect corners whose cross edges share one endpoint. Draw the quadrilateral diagonal \(x_{ii}x_{jj}\) as the graph edge ij. The open diagonal is entirely in the relative interior of its own section facet; no other edge enters it. Diagonals from different faces therefore meet only at shared endpoints. This gives a genuine planar graph on the boundary 2-sphere of P, with vertex i located at \(x_{ii}\) whenever i is incident. Isolated labels may be placed arbitrarily on this sphere. In particular, for k≥3, it has at most \(3k-6\) edges. A complete same-pair catalogue across two fixed clouds is impossible for k≥5, for **arbitrarily small or nonhierarchical perturbations**, independent of rank assumptions or inscribedness.

More generally, the graph on all cross-edge vertices formed by both diagonals of every true 2+2 tetrahedral facet has a one-crossing-per-edge drawing on this sphere: the only crossings are the paired diagonals within their own quadrilateral. For any chosen C4-free bipartite subgraph M of cross-edge labels, the induced diagonal graph is planar (a crossing would require all four corners of one bipartite rectangle). In particular every single matching yields the planar same-pair graph above, even if no global common labelling was stipulated. This does not imply that a general nonidentity bijection between the pair catalogues is impossible.

## 2. Rank-deficient tangent contacts are sparse on a neighborly macro stock

Let \(U_i\in S^3\), i=1,...,m, be distinct macro points with the property that every pair is a strict exposed edge of their convex hull. Give each point a nonzero tangent direction \(T_i\perp U_i\). Define the rank-deficiency graph G by ij∈G iff
\[
\operatorname{rank}(T_i,T_j,U_j-U_i)\le2.
\]
Then every two vertices have at most three common neighbors, and
\[
 |E(G)|\le \frac{m}{4}\left(1+\sqrt{12m-11}\right)=O(m^{3/2}).
\]
The common-neighbor bound three is attained physically.

First note that any affine plane contains at most three macro points, and any affine 3-space at most four. Indeed every macro pair remains a strict exposed edge after restricting to a subset. Five points in affine dimension at most 3 cannot have graph K5 by planarity of the convex 3-polytope graph (the lower-dimensional cases are even simpler). Four points in an affine plane likewise cannot have graph K4. Every subset still consists of extreme points because unit sphere points are extreme.

Consider the pair of projective tangent lines \(L_i=\{U_i+sT_i\}\), with their points at infinity included. They are distinct (an affine tangent line to the unit sphere has exactly one sphere point). Rank deficiency is exactly that the two affine lines are coplanar, equivalently that the projective lines intersect.

If \(L_i,L_j\) are skew, their union spans a projective 3-space. Every common-neighbor line intersects both and so lies entirely in this 3-space. The affine macro points on all these lines lie in an affine 3-space; including \(U_i,U_j\), there are at most four macro points. Thus at most two common neighbors.

Otherwise let \(p=L_i\cap L_j\), possibly at infinity, and \(\Pi\) be their projective span plane. A line meeting both is either contained in \(\Pi\) or passes through p: if not contained in \(\Pi\), its only intersection point with \(\Pi\) has to lie on both lines. The first case allows at most one additional macro point by the plane bound. In the second case all tangent points on lines through p lie in one affine hyperplane. If p is a finite point, \(p=U+sT\) and \(U\cdot T=0\) give \(p\cdot U=1\); the hyperplane is nontrivial because no tangent line passes through the origin. If p is at infinity, all directions are parallel to a fixed nonzero V, and \(V\cdot U=0\). In either case the hyperplane contains \(U_i,U_j\) and at most two other macro points. Hence at most three common neighbors in their union. The graph is K_(2,4)-free. Counting length-two walks gives
\[
 \sum_i {d_i\choose2}\le3{m\choose2},\quad
 \bar d(\bar d-1)\le3(m-1),
\]
and the displayed edge bound.

For sharpness of the common-neighbor constant, take the actual inscribed four-simplex
\[
U_0=(3/5,4/5,0,0),\ U_1=(3/5,-4/5,0,0),\
U_2=(3/5,0,4/5,0),\ U_3=(3/5,0,0,4/5),\ U_4=(-1,0,0,0).
\]
The first four are affinely independent in x=3/5, and the last is outside that plane, so all pair edges are true. Let \(p=(5/3,0,0,0)\), \(T_i=p-U_i\) for i≤3, and \(T_4=(0,1,0,0)\). The first four tangent lines concur, hence induce K4. The fifth is in the x,y plane, meets L0 and L1, and is skew to L2,L3. The pair 0,1 has all three other labels as common neighbors. Exact replay verifies this graph with eight edges.

For completeness, in any dimension a family of pairwise intersecting distinct projective lines is either coplanar or concurrent: take two lines and their common plane, and if a third is out of it, their common point must be its sole intersection with the plane; every remaining line through its two intersections then passes through this point or is ruled out. On the sphere tangents, the concurrent case puts every associated macro point in one latitude hyperplane as above. Thus the strongest all-pairs deficient-tangent approach to one fixed common micro pair cannot coexist with a neighborly macro stock of more than four points. The quantitative graph bound shows the failure persists for most pairs of any large such macro stock. This concerns prescribed fixed tangent directions for each local pair; it does not rule out multiple directions per label pair or a genuinely different high-order mechanism.

## 3. Independent physical replays

section-check.py generates 15 noncoplanar rational sphere stocks with two strict clouds of size k=4,...,8, fully enumerates all strict tetrahedral facets by exact integer determinants, computes every cross segment section vertex rationally, and checks both diagonals of every 2+2 facet literally intersect internally. Across different such facets it checks exact three-dimensional segment intersection, rejecting any nonendpoint intersection. It also checks the matched graph edge count for every bijection on k labels, not just the identity. A proper shared endpoint is allowed.
 
tangent-check.py uses exact rational inscribed trigonometric neighborly macro stocks of sizes 8,12,20,28, checking true exposed macro pair normals and all tangent direction, unit-sphere, and rank-minor predicates. Three assignments per size cover generic random tangents, a true full star of deficient ranks, and independent concurrent groups of four. The independent simplex above attains three common neighbors. Results are recorded literally in the two text files. Both main theorems have self-contained proofs and do not rely on these finite controls.
