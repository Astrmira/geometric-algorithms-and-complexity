# C6: All forest-link rectangle hypergraphs with at most ten edge labels have actual ordinary Delaunay realizations

## Statement

Let G be any finite simple bipartite graph. Its marked 4-uniform hypergraph H_4(G) has one label per graph edge and one marked quadruple per graph 4-cycle. For an edge e=(a,b), let F_e be its rooted base link: bipartite graph on N(b)\{a}, N(a)\{b} with base edge a′b′ whenever opposite corner (a′,b′)∈G. Suppose every F_e is a forest.

**Finite theorem.** If |E(G)|≤10, all the marked C₄ sets can simultaneously occur as strictly empty, nondegenerate ordinary Delaunay tetrahedra of a finite rational point stock in R³ with exactly these labels. Equivalently, for at least five labels, there is a rational inscribed simplicial four-polytope in which every marked C₄ is an actual strict tetrahedral facet. Additional ordinary Delaunay tetra / convex facets are allowed and can only reduce the independent number. For fewer than four labels there are no marked tetra; at four labels one genuine marked tetra can be realized directly (a full-dimensional four-polytope itself needs at least five labels).

This is an exact finite scope theorem, verified via a complete bounded host census and explicit actual coordinate witnesses. It is not a proof of the forest-link geometric universality conjecture for arbitrary G, nor the stronger asymptotic C6 polynomial α suppression. It advances actual straight / ordinary Delaunay realizability for this target, unlike the earlier PL theorem.

A second consequence is a sharp cyclic-order threshold: among forest-link rectangle hypergraphs, the minimum number of edge labels needed to fail all cyclic four-polytope facet orders is eight, already G=K_(3,3) minus one graph edge. That finite obstruction is overcome by actual noncyclic neighborly point stocks.

## 1. Reduction to finite 4×4 census

Call an original graph edge active if it belongs to some C₄. All others are isolated labels of the marked hypergraph. Delete all inactive graph edges and discard any empty base vertices; this leaves exactly the prescribed marked C₄s (no deletion changes an existing C₄ because all its edges were active). The forest property is hereditary upon graph-edge deletion, since each remaining F_e is a subgraph of its previous base link.

In the active bipartite graph every nonempty row and every nonempty column has degree at least two. With ≤10 edges each side therefore has at most five nonempty vertices. If some side has five, there are exactly ten active graph edges and each of those five rows (or, after swapping the original bipartition, columns) has degree exactly two. Group these rows by their unordered two-neighbor set. Since each edge is active, each group has at least two rows (any C₄ using a given row must use another row with the same two neighbors). Every C₄ consists of two such rows from the same group, with precisely their common two columns. Order the graph-edge labels by row, the two labels of each row consecutive. Thus every marked rectangle is the union of two disjoint consecutive pairs in one linear order. Section 2 realizes these by ordinary Delaunay.

Otherwise the active graph fits in a 4×4 bipartite graph with empty rows/columns padding as necessary. It is covered by the exhaustive census below. This census includes all original 4×4 host masks with at most ten edges, even if some labels happen to be inactive.

After realizing the active part, each inactive label can be added at a distinct rational point sufficiently far from all finitely many bounded selected circumspheres, and sufficiently generically to avoid the finitely many planes, lines, and spheres that would create affine or Delaunay degeneracies. A nonempty open region outside those finitely many spheres cannot be covered by finitely many proper polynomial-zero sets, and rational points are dense. Thus all selected spheres retain their strict signs and the number of labels is exactly |E(G)|. Stereographic inverse sends any such generic ordinary Delaunay stock to a simplicial rational inscribed four-polytope for N≥5, with all selected tetra facets exposed; strict empty sphere power becomes positive outsider affine score after division by the positive usual stereographic denominator.

## 2. Path-pair and cyclic-pair criteria; Delaunay transfer

In a cyclic four-polytope a tetra facet is exactly the union of two disjoint adjacent pairs in the cyclic vertex order (including the closing edge between the first and last labels). In the linear-order lower cyclic tetrahedralization of a three-dimensional moment curve stock, selected tetra are exactly unions of two disjoint consecutive pairs in the linear order.

For any prescribed 4-uniform hypergraph, a path-pair ordering exists if and only if for each quadruple one can choose one of its three partitions into two unordered pairs, so that the graph consisting of all chosen pairs has maximum degree at most two and no cycle. Necessity follows from the graph being a subgraph of the linear ordering path. Sufficiency follows by traversing the components (paths and isolated vertices) and concatenating them to a linear order. Each chosen pair is then consecutive, and two disjoint adjacent pairs form the required sorted consecutive-pair pattern. For the cyclic-order variant allow one cycle using all N labels (but no proper subcycle); if no such cycle is used, the path components can also be concatenated and their endpoints closed into a cycle. Conversely any cycle order satisfies the criterion. These are exact finite combinatorial tests; the checker backtracks over the three pair partitions, tracks the union graph, and rejects degree>2 or premature cycle formation. For every positive path test it additionally explicitly constructs the linear order and checks all marked sorted pairs.

**Actual ordinary Delaunay transfer of every path-positive hypergraph.** On this linear order take integer parameters t_i=1,2,…,N and actual sites P_i=(t_i,t_i²,t_i³)∈R³. Their affine four-point determinants are nonzero Vandermonde determinants. Their squared-norm height is f(t)=t²+t⁴+t⁶. Its fourth derivative is 24+360t²>0. For four marked roots T, let g_T be the cubic interpolant of f, corresponding to an affine function of the three spatial coordinates. At any outsider t, the interpolation remainder is a positive fourth divided difference times prod_(r∈T)(t−r) (strict by the ordinary generalized mean-value theorem). If T consists of two disjoint consecutive pairs, the only negative intervals of this quartic product are between those pairs, which contain no outsider label. Thus the actual sphere power f(t)−g_T(t) is zero on the four affinely independent contacts and strictly positive on every outsider. The sphere radius is real and positive, since its equation is Euclidean squared norm minus an affine linear function and it contains four distinct points. Also every five-point lifted determinant is nonzero by the same strictly positive divided difference. This supplies real general-position Delaunay tetra, without relying on abstract face enumeration. It covers all side-five active graphs from Section 1 and all positive path census classes.

## 3. Exact exhaustive 4×4 host census (≤10 labels)

Represent a bipartite host by its 16-bit binary incidence mask in row-major order, bits a*4+b. Empty rows or columns are allowed. Enumerate every mask, form all its C₄ marks and rooted base links, and discard those with more than ten edges, no marks (trivial), or any nonforest F_e (detected by exact union-find on base link edges). Identify host isomorphism under independent row/column permutations and swapping the original bipartition. For each of 24 column permutations and each transpose choice, encode every row as a four-bit integer and sort rows in descending row-mask order to minimize the total mask with the largest row value at the least significant row position. Take the minimum over all these transformed masks. This is exactly the minimum over all such bipartite host permutations; it does not assume hypergraph isomorphism beyond this safe host equivalence.

The exact canonical host counts and path-pair outcomes are:

| labels N | path-positive classes | path-negative classes |
|---:|---:|---:|
| 4 | 1 | 0 |
| 5 | 2 | 0 |
| 6 | 8 | 0 |
| 7 | 15 | 0 |
| 8 | 27 | 1 |
| 9 | 21 | 3 |
| 10 | 13 | 8 |

Every path-negative class listed is also cyclic-negative. The negative classes have these canonical masks, mark counts, active-label counts, and active hypergraph witness masks:
- N8 mask 887, 5 marks, 8 active, witness 887;
- N9 masks 895,1915,5870, each 5 marks and 8 active, witness 887;
- N10 masks 4991,5759,5871,6014,6126, each 5 marks and 8 active, witness 887;
- N10 mask 1023, 8 marks and 10 active, witness 1023;
- N10 mask 1983, 7 marks and 10 active, witness 1983;
- N10 mask 13727, 3 marks and 10 active, witness 13727.

These active-hypergraph isomorphisms are verified by exact label-permutation backtracking (not just mark counts). Thus only the four active negative cases require actual geometric witnesses beyond the moment-curve path family.

At N8 mask887 is K3,3 with one edge deleted, with five quadruples (labels numbered in sorted row-major occupied order)
0134, 0235, 1245, 0167, 3467.
The checker independently tests all 7!=5,040 cyclic permutations with label0 fixed, and none contains all five marks. For N≤7 every active graph fits within ≤3 rows and columns and is path-positive by this census; any inert labels may be appended after a linear order without destroying the selected consecutive pairs. Thus the minimum cyclic-order obstruction size is exactly eight globally, not just among an arbitrary sample of hosts.

## 4. Explicit actual noncyclic ordinary Delaunay certificates

The complete bank.json contains positive homogeneous integer rows (D,X1,X2,X3,X4), interpreted as the rational S³ point (X1,…,X4)/D. Three coordinate banks come from Moritz Firsching's public rational inscribed neighborly 4-polytope data (not from a numerical optimization for this task):
- https://github.com/mo271/polytope-data/blob/master/inscribe/neighborly/neighborly8_4inscribed.txt, data ID0, blob c070b77d60422feb085008756c1a780e945932f9;
- https://github.com/mo271/polytope-data/blob/master/inscribe/neighborly/neighborly10_4inscribed.txt, data IDs1 and7, blob edd23e79293c9fede2fa52a2e6d144c7900769bb;
- author data landing page https://firsching.ch/polys/inscribe/ .
Selected rational coordinate rows are converted to equivalent positive homogeneous integer representations, no approximate numbers and no perturbation. The repository supplies Apache License 2.0; upstream-license.txt is retained from blob d645695673349e3947e8e5ae42332d0ac3164cd7.

The physical witnesses in bank.json record for each active mask a label-to-bank-point permutation and rational homogeneous pole:
- mask887, bank 8-ID0: permutation 1,3,4,6,7,5,0,2; pole (1,0,0,1,0) homogeneous.
- mask1023, bank 10-ID1: permutation 0,6,1,3,9,5,2,4,7,8; pole (7,2,4,2,5).
- mask1983, bank 10-ID7: permutation 5,8,0,2,4,9,3,6,7,1; pole (3,0,2,2,1).
- mask13727, bank 10-ID1: permutation 0,4,6,1,2,3,7,8,5,9; pole (3,0,2,2,1).

For each bank the checker first verifies exact unit norms and every five-point affine determinant nonzero, then enumerates every four-label set and its actual facet signs (20 facets at N8 and 35 at N10, as expected for 2-neighborly four-polytopes). It verifies the selected rectangle marks by all strict outsider signs. Each homogeneous pole has positive leading coordinate and exact unit norm of its affine coordinates; for every selected facet the pole determinant is strictly on the same side as the stock outsiders, so it is outside its outward spherical cap. This suffices for stereographic Delaunay transfer, and the checker also verifies that transfer in actual rational coordinates rather than assuming it.

For a pole homogeneous row (P,P_vec), the orthogonal Householder reflection with v=P_vec−P e4, S=||v||² maps the pole to e4. Given a stock homogeneous row (D,X) with S≠0, the transformed integer coordinate numerator is Y=S X−2v(v·X) and denominator D S. If S=0 the reflection is the identity. Stereographic projection to R³ gives homogeneous spatial row
(W,Y1,Y2,Y3), W=D S−Y4
(with S replaced by 1 in the identity case). Each W>0 because all stock points differ from the pole. The integer lifted Delaunay row is (W²,WY1,WY2,WY3, Y1²+Y2²+Y3²). For each marked tetra the four-point spatial determinant is nonzero, and every fifth-row lifted determinant times the spatial determinant is strictly positive (the affine interpolation/sphere power sign identity). This certifies actual empty circumspheres. Bank sphere GP implies all stereographic five-point determinants nonzero (the transform is a projective linear equivalence of the augmented rows after positive scaling); projections of the marked tetra are explicitly full-dimensional.

No completeness of the external neighborly catalog is needed for this finite positive theorem: the selected actual banks alone suffice, and the combinatorial host census is independent. For provenance the upstream N8 and N10 data blobs were read and exact selected rows saved. The complete search over the three N8 neighborly bank types found the K3,3−edge target in IDs0 and1, not ID2; that is additional finite evidence, not used in proving the positive conclusion.

## 5. Reproduction and scope

Run node check.js in the directory alongside bank.json. It enumerates the full 4×4 host mask space under the explicit finite threshold, replays all path-positive witnesses and all active-negative isomorphisms, independently exhausts 5,040 cyclic N8 permutations, and checks exact affine, spherical support, pole, and ordinary Delaunay lifted determinants for the four active physical witnesses. The finite host census together with the active-side reduction in Section 1 is exhaustive for the stated ≤10-edge theorem. The minimum cyclic obstruction and actual noncyclic witness are genuine small geometric progress toward testing the forest-link conjecture. The large sparse random rectangle families with polynomial independence suppression are not realized by this result, and neither general straight universality nor the stronger Delaunay/convex original problem is claimed closed.
