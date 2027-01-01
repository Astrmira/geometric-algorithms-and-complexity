# B5 signed double-cover topology: sharp branch/run budget, and exact unbounded minimum cover genus of windmill demands

**PROVED.** The genus in this packet is the genus of a canonical orientable **branched double cover of a signed physical SCC condensation**, not the genus of the original comparison graph, which is planar throughout. A linear old-root budget controls both odd face monodromy and the excess number of alternating SCC port runs. Moreover the topology is not always reducible to a sphere by choosing a different feasible physical witness: a natural windmill demand family forces genus growing linearly in its number of wedges, for *every* actual feasible signed witness. We compute that family's exact minimum signed-cover genus and give two different attaining physical witnesses. This does not settle general B5 exact paid price.

## 1. Setup and intrinsic Z2 edge voltage

Take an actual productive no-self disk B5 comparison witness. Contract its literal SCC mate-orbits physically as in the preceding universal signed face theorem, remove harmless internal comparison loops, and use the inherited departure state labels at each physical port. The physical condensation is an actual embedded plane multigraph, and its two-state directed literal graph is a DAG. It preserves the entire old reach relation. Every hidden macro has both departure labels 0 and 1 by productivity; all old ports depart the old source, which we label 0. State1 at an old root is its sink mate, with no transit. The connected components of this physical graph have old boundary roots. We work on one nontrivial connected component at a time (isolated unused old roots are excluded). Regard its embedding in the sphere by adding the point at infinity.

For a physical comparison edge e between vertices u,v whose departure labels at its two ports are α_e,β_e ∈ Z2, define its voltage

    ω(e) = 1 XOR α_e XOR β_e.

This is symmetric in the two endpoints, since arrival at the other port is its mate state. The two directed literal arcs of this physical comparison, when considered as undirected edges, are precisely the two lifts in the voltage graph:

    (u,t) — (v,t XOR ω(e)),  for t=0,1.

One lift's direction is from the first port's departure state α_e to the opposite port's mate, and the other is its mate reverse. Renaming the two states at any vertex adds a coboundary to the voltages and gives an isomorphic covering graph. Parity of any closed physical walk is thus intrinsic to the signed graph. For any actual directed literal walk from u at state t to v at state t', the XOR of edge voltages along its physical projection is t XOR t'. In particular the voltage of an old demand walk from source x to sink y* is 1, since all old source names are 0. These facts hold for the physical signed SCC graph even with parallel comparison edges; they do not assume the ordinary plane graph itself carries any nonzero genus.

For a face boundary walk F, oriented arbitrarily, call a vertex occurrence a defect if its consecutive incoming/outgoing **departure labels** measured at that vertex are equal (as in the previous theorem). Write d(F) for the number of those occurrences, counting multiplicity. Its voltage is exactly

    XOR_{e occurrence on F} ω(e) = d(F) mod 2.

To see this, sum modulo 2 the constant 1 for each edge occurrence, plus both incident port labels. The latter sum regroups into the XOR of the two labels at every corner, equal to 1 at a nondefect and 0 at a defect. Thus the parity is length plus number of nondefects = number of defects modulo 2. Bridges repeated on a boundary are included twice and cancel correctly.

Call F odd if its boundary voltage is 1; its terminology is independent of the clockwise choice of orientation, old port degree, state gauge, or ordinary crossing signs used before the SCC contraction.

## 2. Actual topological double cover and Riemann–Hurwitz by Euler

The voltage construction gives an ordinary two-sheet graph covering of the connected physical macro graph. Every lifted vertex inherits the cyclic rotation of its base vertex, in the same orientation on both sheets. Thus it thickens to an orientable regular-neighborhood covering of the base embedded graph. Because the base graph is connected in the sphere, its sufficiently small regular neighborhood R is a compact genus-zero surface with one boundary component for each face. This construction uses the regular-neighborhood boundary circles even if face-boundary walks repeat bridges or cut vertices. Its complement consists of disks, one per face; the winding walk of each boundary circle corresponds to that face's physical boundary walk. In the ordinary graph cover, the monodromy around this circle is its voltage.

If a base face voltage is even, its boundary circle has two distinct lifts each mapping with degree1; cap them by two disks with unbranched maps to the corresponding base complementary disk. If its voltage is odd, the boundary circle has a single lift mapping with degree2. Attach one disk extending that degree2 circle cover by a simple two-fold branch at the disk center. The boundary gluing is well-defined using a homeomorphism of the covering circle to the usual circle doubling; fill by the elementary oriented disk map z↦z² in coordinates. It is unbranched away from its center. This yields an actual orientable closed surface (possibly disconnected) mapping to the sphere, a branched double cover with one simple branch point per odd face, no other branch points. It is not an embedding of the physical plane graph on a surface of nonzero genus: the physical graph remains in the base sphere, and the lifted literal graph lives in the constructed cover.

Let V,E,F be the numbers of vertices, physical edges and faces in the connected base; V−E+F=2. Let b be the number of odd faces including the exterior face. The lifted cell decomposition has 2V vertices, 2E edges and 2F−b faces, giving

    χ_cover = 2V−2E+2F−b = 4−b.

Also b is even, since the sum mod2 of all face boundary voltages vanishes (each physical edge appears twice across the facial walks). If b>0, an odd facial walk has nontrivial monodromy, so the two lifts of one of its vertices are connected by a lifted path. Connectivity of the base then implies all lifted vertices are in one connected component. The filled cover is an orientable connected closed surface of genus

    g = (b−2)/2.

If b=0, all facial walks have trivial monodromy. These walks generate the cycle space of the plane graph (or use the fundamental group of its planar regular neighborhood, generated by its boundary circles). All graph closed walks then have even voltage. The lifted graph has the two globally balanced sheets, disconnected from each other, and capping gives two spheres. We say its signed-cover genus is zero in this balanced case, with the explicit convention of two connected components rather than a connected genus-zero branched cover. The actual unbalanced two-branch-point case is a connected sphere and also g=0. These conclusions follow directly from Euler and elementary graph covering, not from any imported genus estimate.

## 3. The sharp linear branch/run resource law

Let n be the number of old roots in this nontrivial connected component. Let r_v at a hidden macro vertex mean half the number of 0↔1 changes in its cyclic departure-label list, so r_v≥1 by productivity. Put

    e = Σ_{hidden v} (r_v−1).

At an old root all departure labels equal 0, so set r_x=0. The sum of face defects over **all** faces of the connected plane graph equals

    Σ_F d(F) = Σ_v (deg(v)−2r_v) = 2E−2Σ_v r_v.

The signed macro literal graph is a DAG and the actual old reach is no-self. Therefore no face has zero or one defects: a zero-defect facial walk would be a directed literal closed walk, impossible in this DAG; a one-defect facial walk is a physical directed route from a state to its mate, giving old self by productivity or directly if the defective vertex is old. This reasoning also applies to the exterior facial walk, which is nonempty for the connected nontrivial component. Thus all d(F)≥2. Put h=number of hidden macro vertices, so V=n+h and Σ_v r_v=h+e. Euler yields the exact total excess

    Σ_all faces [d(F)−2] = 2V−4−2Σ_v r_v
                         = 2n−4−2e.                 (1)

Let d_out be the exterior face defect count. Every old root is on the disk boundary, with at least one sector of its physical rotation adjacent to the exterior of the disk. This sector occurs on the exterior facial walk. Its two incident ports have the same old source label, so it contributes a defect, including when the same port occurs twice at a boundary leaf. Each old root contributes at least one such occurrence, so d_out≥n. Let b_int be the number of odd bounded faces. Each contributes at least 1 to its excess d(F)−2; every bounded face contributes nonnegatively. Subtract the outer excess from (1), obtaining the branch/run resource inequality

    b_int + 2e <= 2n − 2 − d_out <= n−2.                (2)

In particular e≤floor(n/2)−1. This is an excess run count, not a bound on the number of one-run hidden macro vertices. Existing B5 circular run accounting already implies various excess bounds in subfamilies; the new structural point here is the exact **joint resource budget for odd-cover branches and excess runs**.

The total number of odd faces includes the exterior's parity: b=b_int+(d_out mod2). Hence from (2),

    b + 2e <= 2n−2−d_out+(d_out mod2)
             = 2n−2−2 floor(d_out/2)
             <= 2 ceil(n/2)−2.

For a connected unbalanced cover (b>0), combining with Section 2 gives the sharp upper bound

    g + e <= ceil(n/2)−2.                               (3)

For a balanced cover (two spheres) equation (2) still applies; the genus formula (b−2)/2 is deliberately not used when b=0.

The budget is sharp at both extremes. For even n=2r, place a single physical SCC orbit with r alternating incoming/outgoing old-root runs, e.g. r matching pairs in a directed cycle on one sheet, attach the r origins to one state and the r sinks to the mate state in alternating boundary order. This is a genuine plane realization of K_(r,r) with no-self. After SCC contraction it is a single r-run macro vertex of a star: e=r−1, d_out=2r=n, b_int=0. Thus equality holds in (2), and in the excess bound (no branch).

In the other extreme, place n≥3 old roots on a circle, choose any maximal outerplanar triangulation on them, and realize each demand edge by a private thin matching bank along the edge (no direct old-old comparison). No carrier crossings or hidden-to-hidden comparisons are needed, so H is exactly that outerplanar triangulation, with no self. Each hidden bank is its own one-run SCC orbit, e=0. There are n−2 bounded triangular faces of the original old-edge graph, with the subdivisions by thin pairs not changing their face voltage; each has d=3 and is odd. The exterior has d_out=n. Then b_int=n−2, b=(n−2)+(n mod2)=2 ceil(n/2)−2, and g=ceil(n/2)−2 for the connected cover. This attains both (2) and (3). It is an upper bound attained by some actual signed witnesses; we have **not** asserted this is the minimum genus of every triangulation H over its possible witnesses. The next family has an exact minimum.

## 4. Windmill demands force genus in every actual witness

For r≥1, let H_r have old roots x,a_1,b_1,...,a_r,b_r in this circular order. Its demanded edges are the r triangles {x,a_i,b_i}, namely x-a_i, x-b_i, a_i-b_i for every i. There are no edges joining any two private roots in different wings. This is an ordinary feasible fixed-circle graph (it is outerplanar). We prove that **every actual no-self witness realizing exactly H_r has at least r distinct odd bounded faces in its physical signed SCC condensation**, and therefore its connected branched literal double cover has genus at least ceil(r/2)−1.

Take any such actual witness, prune nonproductive parts, and contract SCC mate-orbits retaining all rotations as above. All old roots are connected in H_r, and every productive physical component meets an old root, so the resulting physical graph is connected. Choose an embedding in the disk with comparison edge interiors and hidden vertices in its open interior (small boundary-neighborhood perturbations can always achieve this while preserving plane rotations and old root order). The old roots are distinct boundary vertices.

### 4.1 One plane common shortest-path tree from the center

Assign distinct positive powers of two to the physical intermacro comparison edges, equal weights on each edge's two mate-reversed arcs. The literal condensation is a DAG. A directed path from x cannot reach both states of any physical vertex, since that would give old self by mate reversal and concatenation. Hence every such path is physically simple as well as directed-literal simple. For fixed reachable states the unique shortest path is well-defined: distinct physically simple paths with the same physical edge subset and fixed ordered endpoints have the same order and same literal states, while different edge subsets have distinct power-of-two sums. Subpaths of an x-reachable shortest path are unique too.

Take the union of the unique literal shortest paths from x to every private sink a_i* and b_i*. If any two paths meet at a state, their prefixes from x are the same unique shortest path. Every non-root vertex in this union thus has exactly one predecessor on the union; there is no directed cycle. It is a directed arborescence, and its physical projection is injective on literal states since x cannot reach both mates. Call the resulting actual embedded ordinary plane tree T, rooted at x. Each private old root is a leaf, since no old root other than x is transit; every non-root tree edge leads to some private leaf because the tree is a union of these paths. The root x may have arbitrary tree degree on the disk boundary. There are no extra hidden leaves and no old roots in the interior of any T edge.

The undirected physical tree path T_i between a_i and b_i has voltage 0. Indeed each of the two rooted paths from x to their sinks has voltage1 by Section 1; their common prefix cancels modulo 2, so their symmetric difference (the tree path T_i) has voltage 1 XOR 1=0.

For each wing additionally choose any physically simple literal carrier P_i for a_i→b_i*. Such a path exists by the demand and can be chosen shortest in the condensation; its physical simplicity follows as above. Its voltage is 1. Its only old vertices are its two endpoints, since old roots are nontransit.

### 4.2 Forbidden cross-wing meetings, with explicit literal paths

For different i,j the path P_i and any rooted path from x to c_j*, where c_j is a_j or b_j, are physically disjoint. Suppose they meet at a physical macro vertex. Orient P_i from a_i to b_i*, meeting in state u. If the rooted path meets in the same state u, concatenate the P_i prefix from a_i to u with the rooted suffix from u to c_j*, learning a_i→c_j*, a forbidden cross-wing edge. If it meets in the mate u*, reverse the rooted path by mates. The reversed path starts at c_j and ends at x*, and meets in state u. Concatenate its prefix from c_j to u with the P_i suffix from u to b_i*, learning c_j→b_i*, also forbidden. These are directed paths in the true literal condensation and lift to actual old paths; neither uses an old root as transit. Therefore no such intersection exists at any physical macro vertex (and sharing an edge would share its endpoints).

Similarly P_i and P_j are physically disjoint: an aligned meeting gives a_i→b_j*, a forbidden edge, while an opposed meeting allows the mate-reversed P_j prefix from b_j to the P_i state and then the P_i suffix to b_i*, again forbidden. These arguments use four distinct private roots for the latter pair and three distinct private roots plus x for the former. Thus P_i is disjoint from all other private carriers and all other wings' rooted tree paths. In particular it is disjoint from T_j when j≠i, since the tree path T_j is contained in the union of the two rooted paths from x to that wing.

Two rooted paths from x might and often do share prefixes (the second native attaining example below uses a star). We do **not** assume those rooted paths are disjoint or that their physical prefix components have disjoint interiors. It is specifically the private carrier P_i which cannot meet some other wing's rooted witness.

### 4.3 Pairwise disjoint modulo-two regions

Let γ_i be the short circular boundary arc from a_i to b_i, containing no other old roots. These arcs are pairwise disjoint and avoid x. Each P_i is a simple boundary-to-boundary path with no other boundary contacts. Its union with γ_i is a simple Jordan curve; let D_i be the open cap region it bounds inside the disk. Likewise the simple tree path T_i together with γ_i is a Jordan polygon (T_i may visit the old root x as an intermediate *undirected* tree vertex, which is still a boundary point, not literal transit). Let D'_i be its interior region inside the disk.

We need three pairwise disjointness assertions, all at the level of ordinary geometric open interiors.

1. D_i and D_j, i≠j, have disjoint interiors. Their boundary curves are disjoint because P_i,P_j are physically disjoint, meet the disk boundary only at their own endpoints, and the γ arcs are disjoint. Two disjoint Jordan curves have disjoint interiors or one is enclosed by the other. Nesting here is impossible: each curve contains its own short open arc on the original disk boundary, whereas the interior of a bounded Jordan curve lying in the disk contains no disk-boundary point. Thus their interiors are disjoint.

2. D'_i and D'_j have disjoint interiors. The plane tree T plus the original boundary circle decomposes the disk into faces, each adjacent to exactly one open arc between consecutive old roots. This can be seen by Euler or directly: a tree has no internal cycles; its complement inside the disk has one face per boundary gap because every tree branch ends at a boundary old root. The unique tree path between consecutive roots together with their gap arc is the boundary of the corresponding face. More explicitly a tree branch inside its cap D'_i could not return to that tree path (that would make a cycle); it would have to end at an old leaf inside that region or along its open γ_i, impossible since all other old roots are on the boundary and γ_i contains none. Thus no extra tree edges lie in that cap's interior. T_i+γ_i is the boundary of that face of T+circle. Distinct γ_i gaps yield distinct faces. This handles T_i paths sharing some tree edges: their corresponding face interiors are nevertheless disjoint. It also handles the possibility x lies on a boundary tree path (no branch can terminate there unless already on that path).

3. D_i and D'_j for i≠j have disjoint interiors. By Section 4.2 P_i is physically disjoint from T_j; the original short boundary arcs γ_i,γ_j are disjoint, P_i has no other boundary contacts, and T_j cannot use a_i or b_i (they are other leaves of T). If T_j visits x, P_i and γ_i also avoid x. Thus their two boundary Jordan curves are disjoint. The same boundary-arc nesting exclusion as in item 1 applies, proving disjoint interiors.

It follows that the modulo-two regions R_i=D_i symmetric-difference D'_i have pairwise disjoint interiors, up to their graph boundaries, even if P_i meets its own tree paths in many places. There is no claim that P_i and T_i are disjoint; taking the symmetric difference deliberately handles all repeated intersections and shared physical segments.

The boundary modulo 2 of R_i is the physical 1-cycle P_i+T_i (shared graph edges cancel, and the two γ_i arcs cancel). Its edge voltage is the XOR of their two voltages, equal to 1. Because the modulo-two boundary is supported entirely on physical graph edges, the indicator of R_i is constant on the interior of each physical face. The exterior face has indicator 0: the two cap regions lie inside the disk, and after cancellation of their boundary arc there is no boundary segment outside the physical graph. Equivalently take the two cap 2-chains after adding the boundary circle; their sum has no boundary-circle edges, so it projects to a sum of original bounded physical face 2-chains. All chosen faces lie in the symmetric difference modulo their boundaries. Summing the voltages of the boundaries of these faces cancels every internal edge modulo 2 (also any repeated bridge occurrence). Their sum therefore equals the voltage of P_i+T_i, which is 1. At least one of these bounded faces is odd. The pairwise interior disjointness of R_i implies the choices of odd faces for all i are necessarily distinct. Thus b_int≥r.

This is a lower bound on the **actual signed SCC condensation of any feasible witness**, not merely on one straight rendering, an abstract prescribed sign assignment, or a chosen minimum-price witness. No old vertex has been contracted with any other old root in this argument. The voltage and the cover genus refer to the lifted two-state graph as in Section 2.

### 4.4 Exact minimum and two attaining witnesses

Since all odd faces include these b_int≥r and their total b is even, b≥2 ceil(r/2). The cover is connected because b>0. Therefore

    g >= ceil(r/2) − 1.

This is attained. Draw the r outerplanar triangle wings noncrossingly on the prescribed circle, and use one private thin hidden matching pair per demanded edge. There are no hidden-hidden switches and no old transit, so H_r is realized exactly. The SCC macro graph is the subdivision of the windmill H_r, all states productive. Its r bounded faces are the triangle wings, each of boundary voltage 1 (three old demand paths, each voltage1). The exterior is odd iff r is odd. Thus b=r+(r mod2) and g=ceil(r/2)−1.

There is also a different attaining witness with substantial path sharing: use one central hidden bank to realize the star x×{all private roots}, and use a private thin bank for each a_i-b_i demand between adjacent leaves. Center comp incidence connects x to one pole and all private roots to the other. Place its branches in the disk in boundary order; draw each private bank along its own small consecutive-leaf boundary interval, avoiding the other star branches. No other comparisons are added. This gives exactly the windmill H_r and its signed macro graph is a plane star with the r private-edge subdivisions. It has the same number r of odd bounded faces and the same cover genus. The native replay checks both physical families independently via complete rotations, old reach and all lifted faces. This illustrates explicitly why shared x-prefixes are allowed in the lower proof.

Consequently the **minimum** signed-cover genus among all actual no-self B5 witnesses of this fixed-circle windmill is exactly

    g_min(H_r) = ceil(r/2) − 1.

It grows without bound, linearly in the number of old roots n=2r+1. In particular the tempting general statement that every feasible H admits a planar/spherical signed literal double cover is false even for simple outerplanar H. This does not mean the underlying comparison graph has nonzero genus (it is always planar), or that a minimum paid-price graph must have large physical genus. It is a restriction on the voltage lift forced by old reach.

The lower argument also works verbatim for a selected induced private matching of triangle wings about one common old root in a larger H: selected private roots have x-a_i,x-b_i,a_i-b_i demands and no cross-wing private edges, and their pair boundary arcs can be chosen disjoint containing no other selected old roots. Use T only for the selected private sinks. Additional old roots elsewhere do not affect the odd-face mod2 argument. When the selected pairs are consecutive in the original circle the statement is immediate; more general nested pairing orders are not asserted.

## 5. Native exact lift construction and structural controls

The replay is dependency-free and reconstructs the physical productive SCC macro rotations from random actual chord-based comparison graphs (including shared old roots), explicit cycle expansions and random comparison deletions, with independent original literal BFS. It first uses the previously proved local face criterion to check the macro graph. On every no-self macro component it reconstructs the plane face-boundary walks **without** auxiliary boundary-ring edges and identifies the exterior by the old-root sector. It calculates the departure-label edge voltage, r_v at each hidden vertex, d_out, b_int, both resource laws and the exact equality (1).

Independently construct the two-sheet lifted graph with inherited vertex rotation: each dart over a base port has a sheet bit, crossing its physical edge toggles by ω(e), and the successor at the other vertex follows that base rotation on the arrived sheet. Enumerate all lifted faces by dart traversal. For each base even face the replay verifies precisely two lifted walks of the same length; for each odd face precisely one twice-length lifted walk. It checks independent lifted graph connectivity, the Euler characteristic 4−b, branch parity and genus. Thus these are explicit actual orientable ribbon-cover constructions, not counts of a supposed planar double cover.

The explicit attaining stocks include maximal outerplanar fan triangulations with n=4,6,9,12,20 (at n=20, 18 odd bounded faces and g=8), windmill demands with r=1,2,3,5,9,15 in both private-edge and shared-star physical realizations (at r=15, 15 bounded odd faces and g=7), and alternating single-SCC bank families with run counts 2,3,5,8 (e=r−1, b=0), checking the sharp cases of both types. Default further tests 1,498 actual stocks, yielding 493 no-self macro graphs and 544 connected physical components. Their 1,212 base faces lift to 1,884 faces; there are 540 total odd branch faces, 397 bounded odd faces, 204 components with nontrivial monodromy, genus sum 66 and maximum genus 8. Both resource inequalities and all lifted face/parity/connectivity checks pass; 203 components attain their branch/run bounded budget, and 248 attain their excess run bound (trivial small components included). Full representative actual plane/cover records are included in the replay output. The arbitrary-witness windmill lower bound rests on the topology in Section 4, not limited to these explicit stocks.

No external open-problem solution is claimed. Riemann–Hurwitz here is derived elementary by lifted Euler; the new ordinary B5 content is the branch/run resource law and exact unavoidable nonzero signed-cover genus family.
