# Canonical simply-connected cross-edge-cycle filling of a saturated C5 overlap graph

Exact structural strengthening for actual full saturated balanced d4 repair overlaps. It applies to the true simplicial convex boundary with both colors in every tetrahedron and triangular links of all monochrome core edges, as established in the saturated-star theorem. It is not a claim about a general abstract cubic graph, near-saturation, or arbitrary free H16.

## 1. Cross-edge cycles and unavoidable short-cycle density

Let n be the actual vertex count and p the number of same-color core edges in either color. These two counts are equal because every actual facet has exactly one edge of each color and each such edge is in exactly three facets. Therefore the true facet count is 3p, and the maximal-star overlap graph G has 2p vertices (one per core edge), 3p edges (one per genuine tetrahedral facet) and is connected cubic bipartite. The actual edge graph of the simplicial 4-polytope has n+f3=n+3p edges, so n+p are bichromatic.

For each actual cross edge ab with a in A and b in B, its full actual link is a simplicial circle. Every link edge connects u∈A and v∈B because the tetrahedron abuv has 2+2 colors. The link vertices alternate colors. Send its A vertex u to the G node for core au, and its B vertex v to the G node for core bv. Its link edges are sent to the G edge for genuine facet abuv, so this is an injective simple cycle in G. It has even length at least six by the general star-overlap girth theorem. Two distinct cross edges yield distinct cycles: if cycles coincide, all their A core edges have a unique common vertex a (at least three distinct A edges, each contains a); similarly the common B vertex b is unique. Thus the cross edge is recovered from its cycle.

Each G edge represents a tetrahedron with four cross edges and lies in exactly their four cross-edge cycles. It follows that if L_e denotes cross-edge link length,
  sum_e L_e=4 f3=12p,
  sum_e (12-L_e)=12(n+p)-12p=12n.
All lengths are even≥6, hence each positive contribution 12-L_e is ≤6 and arises only for length6,8,10. Consequently at least 2n distinct cross-edge cycles have length 6,8 or10. In particular no saturated real d4 overlap graph can have girth greater than 10. This is an exact linear lower bound on short-cycle abundance, not only the existential small-girth constraint. Some additional cycles of G need not come from cross edges.

For the established symmetric m-gon product family, these particular cycles have an explicit analytic spectrum: 8m² cycles of length8 and 4m cycles of length2m. In its A/B incidence table a product P_ij has six B-neighbors, x_i,y_j and the four adjacent Q-product corners. Each occurs in exactly four of its incident A-core triples (two of the PP/axis-P types), so every such cross edge has link length8. An A axis X_i has B axis neighbors x_i,x_{i+1} and m B product neighbors Q_ij; each axis-axis incidence is in m A-core triples (one per product neighbor in the corresponding row), and each axis-product incidence in four. The Y case is symmetric. Thus the 4m axis-axis cross edges have length2m, all others length8. At m4 this recovers F4's 144 length8 cycles.

## 2. Canonical CW filling and actual homotopy type

For every cross edge glue a topological disk to G along its corresponding simple cycle, using the cyclic order in the true link. Call the resulting regular two-dimensional CW complex X. We show X is homotopy equivalent to the two-skeleton of the dual regular CW cell decomposition of the actual boundary K≈S³.

Use the usual barycentric dual cellulation of a simplicial closed 3-manifold: its 0-cells correspond to tetrahedral facets of K, 1-cells to triangular ridges, 2-cells to true edges, and 3-cells to true vertices. The 2-cell dual to a true edge is a polygon whose boundary is the cyclic list of incident facets and triangular ridges. A monochrome core edge has triangular link, so its dual 2-cell is a triangular disk. Two different such disks meet only at actual facet dual 0-cells: their primal cores are complementary if contained in the same facet; no triangular ridge can contain two monochrome edges because it has 2+1 colors. Each actual triangular ridge contains exactly one monochrome edge, so every dual 1-cell lies in exactly one of these disks. All dual 0-cells lie in two of them.

Let U be the union of all monochrome dual triangular disks, including their boundaries. Retract each triangular disk onto its tripod connecting the three vertices to a chosen center, fixing the three vertices. This is a strong deformation retraction: subdivide the triangle into three triangular sectors; in barycentric coordinates (lambda_o,lambda_u,lambda_v) of each sector, transfer equal amounts min(lambda_u,lambda_v) from the two outside coefficients to the center, continuously over the homotopy parameter. The sector boundary radial edges stay fixed. All disks intersect only at their fixed vertices, so these retractions fit together. The retracted graph G' has one trivalent center per monochrome edge and one degree-two old facet vertex joining its two core centers. Suppressing those degree-two vertices gives exactly G.

The original dual two-skeleton is U with the remaining cross-edge dual polygonal 2-cells attached. Each attaching map into U is homotopic in U to the composition with its tripod retraction. Replacing attaching maps by homotopic maps does not change homotopy type (equivalently attach mapping cylinders during the homotopy). The resulting complex strongly retracts U onto G' while fixing the new attaching loops. After suppressing its degree-two subdivisions, each cross-edge attaching loop is precisely the link cycle in G constructed in Section 1: a ridge ab+u contains core au or bu depending on u's color, so each corresponding boundary dual 1-cell is replaced by the two radial arms of its unique monochrome disk. This proves the homotopy equivalence, with actual loop attaching maps, not merely counting the same Euler characteristic.

The dual two-skeleton of S³ is simply connected (attaching 3-cells does not change the fundamental group). The Euler characteristic of X is
  #G vertices - #G edges + #cross-edge disks
  =2p-3p+(n+p)=n.
As a finite simply connected two-dimensional CW complex, H2(X;Z) is free abelian of rank n-1, and its only other homology is H0=Z. By Hurewicz choose maps of 2-spheres representing an integral H2 basis; their wedge map is a homology equivalence between simply connected CW complexes, hence a homotopy equivalence by the homological Whitehead theorem. Thus
  X ≃ wedge of (n-1) copies of S².
In particular these canonical cross-edge cycles generate the integral cycle lattice of G (not only its mod-2 cycle space), with exactly n-1 independent relations.

## 3. Exact physical controls and integral chain replay

Reuse the actual rational GP saturated stocks n10 signed simplex, n48 F4, and symmetric polygonal m3,5,6 (n30,70,96). The previous independent exact GP certificates are unchanged. The new verifier reconstructs all proposed true facets from integer-label incidence and independently checks every strict support sign and all ridge counts on the original physical coordinates. It reconstructs each cross edge's link, checks links are genuine simple alternating cycles, checks injectivity of the cycle map, each graph edge belongs to exactly four cycles, and verifies the Euler and short-cycle identities. It computes the GF(2) cycle boundary rank and also the integral cycle lattice: choose an ordinary spanning tree; use chord coordinates for integral graph cycles; reduce the cross-edge-cycle columns to an identity basis using only exact unimodular row and column operations with ±1 pivots. All controls have unit pivots throughout with peak coefficient 1.

Actual controls:
- n10: G=(20,30), 20 link cycles length6, integral rank11, beta2=9.
- n48 F4: G=(192,288), 144 cycles length8, rank97, beta2=47.
- m3 n30: G=(108,162), 12 cycles length6 +72 length8, rank55, beta2=29.
- m5 n70: G=(300,450), 200 length8 +20 length10, rank151, beta2=69.
- m6 n96: G=(432,648), 288 length8 +24 length12, rank217, beta2=95.
The canonical replay is 923 bytes, SHA256 14997e30f4422c7ed6b682564167b36beeb6e9dc6616dedd84fd1ea8d518f64d. These exact controls confirm the explicit integral filling property on genuine GP examples; the general simply-connectedness is the topological proof above and is not inferred from homology alone.
