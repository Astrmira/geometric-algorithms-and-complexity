# C6 — compact special cubical complexes of neighborly minimum flips, and an actual genus-136 hyperbolic surface

## 1. Main theorem and scope

For any N=r+d+1, r≥2 and even d≥4, consider the finite set of ALL labeled uniform balanced rank-r abstract oriented-matroid chirotopes modulo one overall sign. Join states by a legal minimum flip: invert the r-basis signs contained in one (r+1)-label support U, when the outcome is uniform balanced. Attach a k-cube for every family of k initially legal, pairwise compatible supports and all their subset flips, identifying duplicates and common faces by the labeled states.

Then this is a WELL-DEFINED finite cube complex X. Every connected component is nonpositively curved (locally CAT(0)) and compact SPECIAL in the sense of Haglund–Wise. There is an explicit cubical local isometry to a right-angled Artin group Salvetti complex, whose generator graph is

    vertices: all (r+1)-subsets U of the fixed N-label set;
    edges: {U,V} when |U∩V|≤r−2.

In particular each component's fundamental group injects into this explicit RAAG, and its universal cover is a CAT(0) cube complex, embedding convexly in the universal Salvetti cover. The finite component itself need not be globally CAT(0) or simply connected.

The theorem concerns all ABSTRACT balanced chirotope states. It is ACTUAL real geometry for the rank-two family (all its states are real) and for any component already proved to consist entirely of actual states. It does not assert arbitrary real-subset cubic closure if real realizability is not known for all legal abstract moves.

There is a striking entirely ACTUAL case. For r=2,N=7,d=4 the complete labeled actual minimum flip complex is a closed CONNECTED ORIENTABLE surface of genus 136, with

    vertices 360, edges 1260, squares 630, Euler characteristic −270.

It admits an explicit constant-curvature −1 metric tiled by regular hyperbolic squares of interior angle 2π/7, with area 540π. Its surface fundamental group injects into the RAAG on the Kneser graph KG(7,3) (35 triple generators, relation exactly disjointness). This is a complete connection between a finite actual neighborly-polytope sign geometry and a high-genus hyperbolic surface; no assertion is made that genus136 is minimal among surface subgroups of that RAAG.

## 2. Compatibility, global cube gluing, and flag links

The previous minimum-star commutation theorem was proved by examining rank-two contractions. Its compatibility conclusion in this section does not require actual real coordinates at the starting state: every contraction of a uniform balanced abstract rank-r OM by r−2 labels is a realizable, balanced, uniform rank-two carousel chirotope. The exact minimum triangle lemma and three-term GP argument therefore apply verbatim. For d≥4, two currently legal supports commute legally iff they overlap in at most r−2 labels; any pairwise compatible legal family gives the exact Boolean cube of all subset XOR flips. Every corner is uniform balanced and re-centering the same family at any corner is legal. Its projective Hamming distance between corners is exactly the raw difference, because at each local prefix the changed pair edges are disjoint triangles on d+3≥7 labels. Summing local densities bounds any cube-corner symmetric-difference support by at most 1/3 of the full r-basis sign matrix.

To prove that attaching all these cubes really forms a cube complex without pathological intersections, consider two proposed cubes that share any vertex chi. Re-center each cube at chi, which is permitted by the Boolean family property. The possible generators of each cube are the fixed support labels U relative to that same state; each cube vertex is uniquely the XOR of a subset of those support sign sets.

For any such subset, its changed sign set is a disjoint union of blocks, each block consisting of all r-subsets of a single U of size r+1. Within one block, any two different r-faces intersect in r−1 labels. Between distinct compatible blocks, NO r-faces can meet in r−1 labels, since their parent supports share at most r−2 labels. Therefore the adjacency graph on the changed r-bases, connecting pairs that share r−1 labels, has connected components precisely the constituent blocks. The union of labels in each component recovers its unique parent U. This proves UNIQUE reconstruction of the set of applied compatible generators from the raw difference.

There is no hidden global orientation ambiguity: each cube vertex relative to chi has a raw changed set of weight at most one-third of the full matrix, so if two such vertices are the same projective state, their two raw differences cannot be complementary (their sizes sum at most two-thirds), and hence are identical. The block reconstruction then shows their applied generator subsets are exactly the same. Conversely a subset of the generator labels common to both cubes gives a shared vertex. It follows that the two cubes' common vertices are precisely the vertices of the face with generator set the intersection of their generator lists, centered at chi. Their shared face identifications are those unique Boolean identifications. In particular two different cubes cannot have the same vertex set, and no two cubes are glued over a disconnected collection of vertex faces. Attaching cubes along all these uniquely specified common faces gives a well-defined cubical complex with embedded characteristic cubes and links simplicial. The empty intersection when cubes have no common vertices is automatic, since any glued common face has vertices. Every face of a cube is a compatible subfamily cube re-centered at one of its corners, so down-closure is built in.

At a state chi, vertices in its cube-complex link are exactly the currently legal supports (distinct U label distinct edges). A collection spans a simplex in this link iff its moves form a compatible family, i.e. every pair is compatible. Thus each vertex link is precisely a clique/FLAG complex. Equip all cubes with the standard Euclidean unit cube metric. By Gromov's flag-link condition, this is locally CAT(0). The complex is finite for fixed N,r so its components have complete finite-dimensional piecewise Euclidean geometry. Their universal covers are CAT(0) by the cubical Cartan–Hadamard theorem. These are classical results; see Bridson–Haefliger, Metric Spaces of Non-Positive Curvature (1999), Theorem II.5.20 (cube-link criterion) and the Cartan–Hadamard theorem, not a new general cube-geometry theorem.

## 3. Explicit canonical specialness map to a RAAG

Let Γ have one vertex for every (r+1)-label set U, with adjacency exactly the state-independent compatibility rule |U∩V|≤r−2. Its right-angled Artin group is

    A_Γ = < s_U : [s_U,s_V]=1 if |U∩V|≤r−2 >.

Let S_Γ be its Salvetti cube complex: one vertex, an oriented loop for each generator, one coordinate torus cube for every clique in Γ, with all standard faces (the usual finite aspherical cubical complex).

We construct projectively invariant orientations of all edges in X labeled U which are CONSISTENT across parallel cube edges. For each possible U fix once and for all any r-basis B_U⊂U and any r-set B'_U containing exactly r−1 labels of U and one fixed outside label. Such sets exist (there are d≥4 outsiders). Choose their sorted basis sign convention. For a projective chirotope chi let

    sgn_U(chi) = chi(B_U) chi(B'_U) ∈ {+1,−1}.

This product is unchanged by a global orientation reversal. Flipping U changes chi(B_U) and does NOT change chi(B'_U), so reverses sgn_U. Orient its edge from the negative to the positive value. If V is compatible with U, neither B_U nor B'_U is contained in V: both contain at least r−1 labels of U and |U∩V|≤r−2. Thus every compatible V flip leaves sgn_U unchanged. All parallel edges of a U-direction across any cube therefore have the same orientation in Boolean coordinates.

Map each vertex of X to the Salvetti's one vertex, send each oriented U-edge to the positive s_U loop, and fill each k-cube by the standard k-generator Salvetti cube with the just-established consistent coordinate orientations. Compatibility ensures the directions form a clique in Γ, and face identifications are respected. This defines an actual cubical map (each open cube maps isometrically onto the interior of its Salvetti coordinate cube).

At a vertex chi the link map is injective on directions: at most one incident edge has any given U label (the flip is determined by the present signs), and its oriented end goes to exactly one of the two signed directions U^+,U^− in the Salvetti link. A set of such image directions spans a simplex in the target link iff their DISTINCT labels form a compatible clique. Since the source directions occur at one vertex and are therefore currently legal, the Boolean cube theorem ensures that their entire family is a cube at that vertex. So the link map's image is a FULL simplicial subcomplex, with no missing simplex between its image vertices. This is exactly the local-isometry criterion for maps of nonpositively curved cube complexes.

Therefore this explicit map is a cubical local isometry to S_Γ. By Frédéric Haglund and Daniel T. Wise, "Special cube complexes", Geometric and Functional Analysis 17 (2008), 1551–1620, DOI 10.1007/s00039-007-0629-4, Theorem 4.2 (original author version https://www.imo.universite-paris-saclay.fr/~frederic.haglund/special%28corrected%29.pdf), this characterizes compact special (Artin-special) cube complexes. In particular the induced fundamental group map is injective. Equivalently, lift the local isometry to the universal covers; CAT(0) local-isometry convex embedding gives injectivity and a closed convex embedded cover. The RAAG linearity/separability infrastructure is classical; the new part here is the explicit all-parameter local-isometric cube encoding of neighborly minimum-flip chirotopes.

Note that the B'_U construction uses FIXED r−1 members of the support U; it does NOT assume the canonical geometric core stays the same across states or that all abstract states are real. Thus the orientations and map are defined on the entire abstract component. The specialness proof also does not claim cube-complex hyperplanes are globally identified by U: multiple distinct hyperplanes may have the same generator label, no two such edges occur at the same vertex, and the full-link local isometry is the correct global statement. For the ACTUAL subset, if some abstract legal neighbors were nonrealizable, some cubes might be incomplete, and this full-link theorem cannot be inferred for that subset. Our exact earlier N7–11,d4 and N10,d6 component computations found real closure from all actual types; the rank-two model has unconditional real equivalence.

## 4. Exact actual surface at rank two, seven labels

Set r=2,N=7,d=4. Every uniform balanced rank-two chirotope is real; its projective state is exactly a labeled cyclic order modulo rotations and reflection. We proved the full minimum flip graph consists of all adjacent cyclic exchanges, with 6!/2=360 states and degree seven. It is connected. In a fixed representative circular order p_0,...,p_6 its available minimum triangles are

    T_i={p_i,p_(i+1),p_(i+4)}, i modulo 7.

The rank-two compatibility theorem for q=7 says compatibility iff label-disjoint. By the overlap classification, each T_i is compatible with exactly T_(i+2) and T_(i−2), and with no others. Thus the vertex link is the single cycle of length seven (cyclic step two modulo seven). There are no link triangles, so the entire cubical complex has dimension two. The link circle proves each vertex has a disk neighborhood; each edge lies in exactly two square faces (at a vertex the chosen edge has exactly two link neighbors), giving a disk neighborhood also at edge interiors. Squares have ordinary disk neighborhoods. Therefore X is a closed topological 2-manifold without boundary. Connectivity follows from the already-proven graph connectivity.

Counts from incident degrees and face corners:

    number of vertices V = 360,
    number of undirected edges E = 360·7/2 = 1260,
    number of squares F = 360·7/4 = 630.

Here 7 squares per vertex is the number of edges in its local 7-cycle. All characteristic squares are embedded and face intersections are the already-proven unique common faces. Thus Euler characteristic is 360−1260+630=−270.

To prove ORIENTABILITY, choose the following local circular orientation of the 7-cycle link at a state. Represent the state by an ordered labeled circular list p_0,...,p_6. Give the link the direction T_i→T_(i+2), multiplied by the parity sign of its permutation of the fixed global list 0,...,6 (if the permutation is odd, reverse the link direction). This local orientation is well-defined independently of the projective representative:
* a cyclic rotation of a seven-element list is even and just shifts the link indices;
* reversing the circular direction reverses the step-two link order, and any reflection of seven labels is a product of three transpositions, hence odd. The two reversals cancel.

Across a minimum edge exchanging adjacent labels at positions i,i+1, use the corresponding permuted list as representative at its other endpoint. The permutation sign changes by one transposition. The move T_i is still labeled by the same three-element support, in index i; its two compatible supports T_(i±2) are label-disjoint from it, so their labels remain in precisely the same positions and they are still the two incident square choices in index order. Therefore the link orientations at the two endpoints give OPPOSITE circular orderings of the same two squares incident to that edge. This is exactly the surface orientation gluing condition: the oriented tangent direction of the shared edge points in opposite directions when viewed outward from either endpoint, so the preceding/following incident sectors must switch in the two positively oriented vertex disks. Consequently the chosen vertex-disk orientations extend consistently over every edge and every square; X is orientable. This argument is also independently checked by the full square-incidence orientation equations below.

A connected closed orientable surface with chi=−270 has genus g=(2+270)/2=136.

Finally choose in the hyperbolic plane a regular geodesic square of interior angle 2π/7 (<π/2); all squares are glued along their equal-length geodesic sides by the same combinatorial side identifications. Such a square exists by the elementary regular hyperbolic polygon angle family. Every edge is incident to two squares, so there is no edge singularity; every vertex has exactly seven corners, giving total angle 7·2π/7=2π. Thus the resulting surface carries a smooth complete constant-curvature −1 hyperbolic metric. The hyperbolic area of each square is (4−2)π−4·2π/7=6π/7, hence total area is 630·6π/7=540π, also 4π(g−1) by Gauss–Bonnet. This alternative hyperbolic metric is distinct from the standard Euclidean CAT(0) cubical metric; both are valid. The finite surface is not globally CAT(0) (its universal cover is), and its fundamental group is the usual genus-136 surface group.

In this rank-two seven-label case the generator graph Γ from Section 3 is exactly KG(7,3), with vertices the 35 triples and edges for disjoint triples. The explicit local-isometry construction thus gives an embedding of this particular geometrically obtained surface group into that RAAG. No existence or minimality claim about smaller genus groups in the RAAG is made.

## 5. Additional exact finite controls

The standalone checker independently enumerates every projective cyclic-order state for N7 and N9, constructs all compatible cubes at each corner using disjoint local triangle swaps, verifies the Boolean vertex sets, checks EVERY pair of cubes at every common reference corner intersects on exactly the coordinate face indexed by their common generator directions, and verifies the projectively invariant B_U/B'_U product orientation is consistent along parallel edges and reverses in its own direction. It counts unique k-cubes by the corner incidence divisor 2^k, verifies link degrees, and for N7 separately builds all 630 squares, tests that every edge occurs in exactly two square boundaries, then solves the exact dual-face orientation equations over signs (2,520 checked incidence directions). All satisfy orientability.

| N (r=2) | vertices | edges | squares | 3-cubes | Euler characteristic |
| --- | ---: | ---: | ---: | ---: | ---: |
| 7 | 360 | 1260 | 630 | 0 | −270 |
| 9 | 20160 | 90720 | 90720 | 7560 | 12600 |

Exact cube-pair intersection corner checks total 37,800 at N7 and 9,374,400 at N9, and exact parallel/reverse orientation checks total 25,200 and 4,717,440 respectively. The all-face orientation solve for N7 is connected and consistent, yielding genus136 and hyperbolic area 540π exactly. These finite checks support the direct general proofs and the analytically exact surface theorem, not a substitute for them.

Usage: node check.js, output must equal control.json. No external coordinate data are needed: all rank-two carousel orders have actual realization by the earlier theorem. The all-rank results hold on the abstract balanced minimum-flip component complex; arbitrary higher-rank real-subset closure remains separate.
