
# Topological rank certificate for noncoordinate Boolean source symbol queries: rainbow simplicial boundaries, closed-surface orientability, and a true no-free-edge positive source carrier

2026-12-28. B4, root. Pure abstract combinatorial topology and exact rational affine Boolean algebra. Mother:
`b4-c7-actual-affine-Boolean-third-symbol-noncoordinate-bounded-integer-sum-query-exact-contraction-rank-randomized-acquisition-conditional-QP-many-triangle-carrier-20261228-proof.md`.
There we proved exact affine-source symbol restriction by contraction and bounded integer branching, including the monomial missing-pair source class. C7 finite zero-third symbol algebra and the preceding C4-B4-C7 leading-bank modulus theorem provide exact terminal solving; standard simplicial homology and orientation are credited. This note gives a genuinely different sufficient geometric/topological acquisition condition for an injective actual all-sum query, including strict closed nonorientable examples with NO private triangle edge. It is not a general graph topology or source solver guarantee.

## 1. Monomial source and actual contraction matrix

Let G be an actual simple graph on d core labels; in the positive exact-one source introduce a distinct auxiliary z_ij and one logical row (x_i,x_j,z_ij) for every NONEDGE {i,j} of G. For the explicit growing carriers below each variable has positive degree and logical incidence connected. Real affine chart core y=x independent (actual free Boolean coords), z_ij=1−y_i−y_j. In the Boolean quotient, every such z Boolean condition is 2 y_i y_j=0; all core squares are already folded. Thus the true Boolean solutions correspond exactly to cliques of G, including empty.

The second homogeneous symbol S2 in this chart is the symmetric tensor space with independent offdiagonal coordinates indexed by edges of G and zero diagonals. The third S3 has basis of symmetric squarefree tensors indexed by triangles T of G: repeated indices zero and every pair must be an edge to support a nonzero tensor, and conversely each such triangle independent. More generally hth leading symbol basis is the squarefree tensors indexed by h-cliques, since the leading ideal in the Boolean chart is monomial given by squares and these nonedge pairs (or use the exact symmetric slice conditions). These are actual source readouts from specified positive rows, not hypothetical free labels detached from the source.

For a linear query ell(y)=Σ ell_i y_i, its contraction C_ell maps triangle coefficient tuple c_T to pair coefficients
    (C_ell c)_P = Σ_{T⊃P} ell_{T\P} c_T.
All indices here distinct; normalization of symmetric tensor entries uses common coordinate coefficient per unordered subset, so no factorial factors. If every ell_i nonzero, scale output row P by ∏_{i∈P}ell_i and column coefficient by ∏_{i∈T}ell_i: the contraction rank is exactly that of **unsigned pair-versus-triangle incidence matrix** U, U_(P,T)=1[P⊂T]. This rank is independent of all nonzero coefficient choices in this monomial symbol class. Any coefficient vector with some zeros has rank no larger than this generic rank: if a larger minor were nonzero there, that polynomial minor remains nonzero in a neighborhood containing an all-nonzero vector. Equivalently use nonzero polynomial nonvanishing on dense coordinate-complement. Thus an obstruction at the unsigned matrix is an obstruction to any one linear contraction on this class, not just the allsum query.

Use ell_i=1. If U injective, branch on actual integer sum of all d core bits in range 0,...,d. EXACT affine-slice symbol identity from the mother says all children have zero third symbol, independent of branch value. Use C7 deterministic finite algebra terminal on each; yields a deterministic polynomial exact source solver for this measured injectivity class. If U nullity r>0, every allsum child has residual third symbol dimension exactly r (when affine consistent), so one can still invoke measured small-symbol solver if r favorable. We now give a topological sufficient mechanism for both rank outcomes that needs neither generic rank search nor a private pair.

## 2. Rainbow simplicial boundary identity and orientation criterion

Let K be the 2-dimensional simplicial complex consisting of vertices, edges and triangles of G. Suppose there is a verified proper 3-coloring of G (colors 0,1,2). Then every triangle has one of each color; in particular G has no clique of size4, so its full flag clique complex is exactly K. It suffices for the rank statement that each participating edge/triangle have the indicated distinct-color orientation; isolated nontriangle edges contribute zero rows.

Orient each edge from lower to higher color, each triangle in increasing color order. Usual simplicial boundary
    ∂₂[0,1,2] = [1,2] − [0,2] + [0,1].
Thus incidence sign depends ONLY on the row edge's color pair: − for (0,2), + for others. The oriented boundary matrix is U with those fixed row signs. This is an exact invertible diagonal row gauge over Q, proving
    ker C_allsum ≅ ker ∂₂ = H₂(K;Q),                         (1)
since K has no simplicial 3-cells. This is a topological characterization of a measured actual source-symbol rank. In particular H₂=0 gives injective contraction and the polynomial source query solver. It is not valid to identify arbitrary unsigned incidence with oriented boundary without the rainbow hypothesis; signs may have no coherent row gauge in an uncolored complex.

More generally a flag complex with compatible h-coloring and monomial h-clique symbol has all facets of size h rainbow. Allsum contraction from h-symbol to (h−1)-symbol is unsigned ridge/facet incidence, and orientation by increasing colors gives row sign (−1)^(missing color position). Thus its kernel is top simplicial homology H_(h−1) when no higher cells. If every h-symbol contraction vanishes after query, the previously proved fixed-degree-h zero-symbol terminal can be used. We focus on h=3 in strict physical carriers.

### Closed two-dimensional manifold/pseudomanifold case: an elementary graph certificate

Assume every edge participating in a triangle lies in EXACTLY TWO distinct triangles, and the triangle-dual graph D (vertices triangles, edge when sharing a ridge) is connected. Then no private pair or free-edge peeling of triangles can start: all edge rows have precisely two 1 entries. In the unsigned kernel each adjacent pair of triangle coefficients obeys
    c_T + c_T' = 0.                                         (2)
Along a dual path signs alternate. If D has an odd cycle, (2) forces one coefficient equal its negative, hence zero over Q, and connectedness forces all zero. If D bipartite, choosing one scalar on one shore and its negative on the other is both necessary and sufficient by connectedness. Thus nullity(U)=0 for connected nonbipartite dual, exactly1 for connected bipartite dual. For several dual components, nullity equals number of bipartite components. This proof only needs actual incidence and characteristic ≠2; no topological classification needed.

When the closed triangulation is rainbow as above, its coherent orientation condition amounts exactly to choosing opposite orientation signs on triangles adjacent in D: the ridge sign in the color-oriented boundary is fixed per row and the two must cancel. Thus for a connected closed surface, D bipartite corresponds to orientability, nonbipartite to nonorientability, in this color-order representation. Relation (1) is the familiar top homology distinction, now an actual contraction certificate. We use elementary dual checks below, rather than assuming orientation based on a surface's name.

These conditions are mechanically testable on explicit G: enumerate actual triangles and edge incidence (polynomial d³ finite), verify a coloring if supplied, check each edge degree2 and actual dual components and odd cycles, or simply compute U rank exactly. No assertion that arbitrary source admits such a triangulation. In particular rainbow orientation is only needed for the topological interpretation; the unsigned dual graph rank test itself remains valid for any triangle-support complex satisfying degree2.

## 3. Exact finite nonorientable and orientable controls via barycentric subdivision

Take the concrete abstract 2-complex on original vertices 1,...,6 with ten maximal faces
    123, 124, 135, 146, 156,
    236, 245, 256, 345, 346.                               (3)
Edges are all 15 unordered pairs, each in exactly two faces (direct enumeration in companion replay). Each vertex link is a 5-cycle (five vertices, five edges each degree2; with five vertices and simple 2-regular graph this is connected). Thus (3) is a closed connected triangulation, the standard six-vertex projective-plane example (Euler characteristic 6−15+10=1). We will use its directly verified odd dual cycle after subdivision, not rely on names or classification for rank.

Construct its barycentric subdivision as an actual graph G: vertices are all nonempty original faces of dimensions 0,1,2; edge iff they are strictly comparable by inclusion. Thus
    |V|=6+15+10=31;
    |E|=30 vertex-edge +30 edge-face +30 vertex-face =90;
    |triangles|=6·10=60
(the triangles are maximal chains vertex⊂edge⊂face). This graph is flag: pairwise comparable faces form a chain and every chain a simplex. It is proper 3-colored by face dimension, so (1) applies. Each edge belongs to exactly two triangles: an original vertex-edge containment extends to the two original faces incident to that edge; an edge-face containment extends to its two endpoint vertices; a vertex-face containment extends to the two original edges in that face containing the vertex. Thus no free ridge, even after subdivision.

Companion exact replay enumerates all barycentric vertices, all edges and all triangles, checks every edge has exactly2 incident triangles, builds dual graph, checks connectedness and provides this explicit odd cycle of length15 (each displayed triple is a face-containment chain):
    (6,56,156)
    (6,16,156)
    (1,16,156)
    (1,16,146)
    (1,14,146)
    (1,14,124)
    (1,12,124)
    (1,12,123)
    (2,12,123)
    (2,23,123)
    (2,23,236)
    (2,26,236)
    (2,26,256)
    (6,26,256)
    (6,56,256)
    and back to (6,56,156).
Every adjacent chain shares exactly two faces, hence a ridge; final shares 6,56 with first. Distinct chains, odd length verified. Therefore kernel0 by (2). Independent direct rational Gaussian rank of the 90×60 unsigned matrix is 60 as expected. This is a concrete no-private-edge topological injectivity certificate, not relying on presumed rank from a named topology.

Orientable comparison: original tetrahedron boundary faces 123,124,134,234, edges6 each2. Barycentric graph 4+6+4=14 vertices, edges12+12+12=36, triangles24, all edge incidences2, proper dimension coloring. Replay verifies dual connected bipartite, exact unsigned rank23/nullity1, in agreement with orientation. No one arbitrary linear query can injectively contract this monomial triangle symbol, since all nonzero-coefficient queries have rank23 and zero-coefficient specializations cannot exceed it. The allsum query still drops rank by23, leaving residual s=1, and previous exact small-symbol source solver handles that case. Thus sharp qualitative distinction between the two closed colored surfaces for **full one-query contraction**, not generic solver impossibility for the orientable case. Note the unsubdivided tetrahedron graph itself is uncolored clique4; the topological identity requires the actual rainbow complex, supplied by subdivision. No free edge in either comparison.

## 4. Actual positive source, extensive coordinate pin separation and physical projection

For the RP² barycentric G above, use the actual positive missing-pair source of §1. Core d=31, missing edges90, triangle symbol s=60. Logical rows
    R=binom(31,2)−90=375
on each nonedge with its private z. All labels positive degree, logical incidence connected: each color class has no edges of G so is a clique of the logical pair-constraint graph; there are noncomparable face pairs across each dimension class linking these cliques. More directly the constraint graph is complement of G, and dimension classes as above connect. Each auxiliary attaches to its pair row. True core solution cliques count 1+31+90+60=182, with sum counts1/31/90/60 at values0/1/2/3. All others 0. These numbers can be read analytically from flag chain lengths, no Boolean solver run on 2^31 words.

The tensor symbol s=60 has NO private pair, yet one allsum query rank60. Each actual core bit contraction supports only incident triangles, count ≤10: for original-vertex barycenter 5 faces containing it each with2 incident edges gives10 chains; original-edge barycenter two endpoints×two faces gives4; original-face barycenter6 chains. Each auxiliary logical material has normal −e_i−e_j for a nonedge pair, so its contraction rank≤20. This bound holds even if allowing actual noncore readout pins.

For growing separation, use m disjoint copies of this barycentric G as the missing graph. Its triangle symbol direct sum size 60m, every edge still exactly2 triangles, no peeling by private pairs anywhere, every dual component nonbipartite. One allsum query simultaneously injective (block diagonal incidence rank). Every actual core contraction rank≤10, auxiliary≤20 across copies as well, so an actual-coordinate contraction stack that kills the original symbol requires at least 3m queries. This is a lower bound for purely affine pin rank coverage only, not for finding any easy source solution or combining nonlinear deductions. The one allsum query branches at most 31m+1 integer values, all affine-consistent children zero third, C7 terminal algorithm polynomial each. Logical R_m=binom(31m,2)−90m, logical graph connected (all cross-copy pairs are constrained). Actual root count 1+181m, sum counts1,31m,90m,60m. Thus one fixed polynomial-alphabet noncoordinate query handles arbitrarily many topological blocks where extensive actual coordinate rank coverage needed. This carrier is transparent and easy by clique structure; no claim it is a hard reduction. The point is the exact orientability/homology mechanism that detects collective contraction rank beyond private-edge and low-cover methods.

For proper connected square cubic physical inventory use the previously verified 21× occurrence-cloud completion and blind repeated-pair parser (full proof in low-third-symbol predecessor §5): one clone per payload occurrence, three copies of each logical row, two shifted triple partitions of label copies, each group fresh private pair and three rows (copy,a,b). Every degree3, proper and connected, N=21R_m. Logical equality components recovered by identifying multiplicity-three private pairs and their heads, collapse payload triples. Any exact physical word retracts; any source word backfills all actual clones and pairs (1−bit,0). For m=1 analytic physical N=7875. Tetra comparison similarly R=binom(14,2)−36=55,N=1155, actual positive source connected, count 1+14+36+24=75, one allsum leaves s=1. The topological solver scope is this projected actual logical chart, not assertion the full raw physical kernel including private split axes has same dimensions. Physical short-girth construction only, no new lifted/raw run, no fixed-gap inference.

## 5. Exact replay and scope

Companion code uses explicit faces (3) and tetrahedron faces, enumerates original vertices/edges, verifies each edge incident twice and original links as described; constructs actual order-comparability graph and chain triangles, all edge/triangle incidence, dual graph connectedness and coloring or the explicit odd cycle. Direct exact rational elimination of the unsigned incidence separately checks rank. Fixed results:
- (3): barycentric V31,E90,T60, all edge degree2, dual connected/nonbipartite, rank60 null0, 15-cycle as printed, max incident triangle count10; R375,N7875 analytic.
- tetrahedron: V14,E36,T24, edge degree2, connected bipartite, rank23 nullity1, max core incident count6, R55,N1155 analytic.
No physical algebra/solver exhaustive run on these large cores; source exact row formulas and query theorem give analytic conclusions. The prior noncoordinate note's tiny rational actual sum-branch experiments independently verify the solver machinery.

The exact cross-domain bridge is a row-sign identity converting actual symmetric source-symbol contraction into a simplicial boundary in the rainbow case, with orientation/top homology controlling the rank. Closed nonorientable blocks give injectivity even when every edge shared twice and no local private-pair elimination possible. Orientable closed blocks give a sharp one-dimensional obstruction on each component. Uncolored complexes and arbitrary coupled stress spaces require direct measured contraction rank; no universal orientability or structure claim, no generic source or NP solver conclusion.
