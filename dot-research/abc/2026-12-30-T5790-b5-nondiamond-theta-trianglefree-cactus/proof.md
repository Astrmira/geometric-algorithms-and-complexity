# Line-graph physical obstruction from every non-diamond theta; triangle-free cactus characterization

## Statements

Use the original actual signed matching-pair disk model with old edge labels on the rim, no direct old-old comparison, individually feasible old words and arbitrary finite paid budget. Let G be any finite simple graph; H=L(G) is the demand graph. An old root is an original edge of G, and two old roots demand when those original edges meet.

**Theta exclusion.** If G contains as a subgraph a theta consisting of three internally vertex-disjoint paths of positive lengths a,b,c between two distinct original vertices, and their lengths are not exactly (1,2,2) up to permutation, then L(G) has no actual realization at ANY circular order. The excluded triple is the ordinary diamond K4 minus an edge. The assertion is about a not-necessarily-induced original G subgraph; the selected old edge roots induce its line graph because incidence of those edges cannot change when other original edges are deleted.

**Corollary 1.** For arbitrary triangle-free simple G (squares now allowed), L(G) is actually realizable at some circular order iff G is a cactus. This strengthens the earlier girth≥5 some-order theorem. It does NOT assert the earlier fixed-order no-crossing-star characterization when squares are allowed (a mixed-star crossing can now be a legitimate square completion).

**Corollary 2.** For arbitrary simple G, a necessary condition for some-order actual realization of L(G) is that each nontrivial 2-connected block of G be a simple cycle, a diamond, or K4, with single bridge blocks also allowed. This block constraint is derived here analytically; sufficiency for arbitrary assemblies of diamond and K4 blocks is not yet claimed. In this setting max degree G≤4 gives max degree L(G)≤6, but the statements hold at arbitrary original degrees.

## 1. A long theta path with no small original cycle has clean internal-star chords

Restrict to a theta subgraph T of G, with original endpoints s,t and its three internally disjoint paths. As just noted, any realization would restrict to L(T). Every internal original vertex v on a path has degree two in T, with incident original edges e,f. The old demand chord joining old roots e,f at that vertex is called the internal-star chord.

Assume that neither of e,f belongs to any triangle or 4-cycle of T. Then this chord crosses no demanded chord of L(T) in any marked circular order satisfying four-root completion. Suppose instead it crosses a chord of another original vertex w, with four distinct old edge roots. It cannot cross a second chord of v's own star because v has degree two. If none of the four roots is an original shared edge vw, a full switched completion would require two distinct common neighbors of v,w, producing a 4-cycle containing e and f (as in the line-graph crossing lemma). If one of the two old roots is vw, then because v is degree two and both of its incident edges are already the endpoints of its chord, that shared edge must be e or f. It cannot also be an endpoint of the other chord, by four distinctness. Either full pairing would require the other v-edge to meet another w-edge at a common third original neighbor. This produces a triangle containing e and f. Both conclusions contradict the hypothesis. Thus the internal-star chord is globally clean. This argument does NOT claim that an endpoint-star chord containing a long-path edge is always clean if original triangles exist; only internal degree-two stars are needed.

A theta's only simple cycles are unions of two of its three s–t paths. Therefore:
- if all three path lengths are at least two, every path of length at least three has all its edges outside triangles and 4-cycles;
- if one path has length one and both others are at least three, every path of length at least four has that property;
- if one path has length one, one length two, and the remaining one at least four, that last path has the property, even though the first two paths form a triangle.
The proof follows immediately by adding the path lengths. A theta in a simple original graph has at most one length-one path.

## 2. Shorten clean old chord chains without creating a four-root or pentagon obstruction

For an original path of length ell, its ell old roots in L(T) form an old adjacency path, consecutive demands being exactly the internal-star chords. First and last old roots also participate in their endpoint-star cliques; these are retained. If we keep two or three roots in original path order, including both ends, deleting any intervening old roots and demanding each consecutive retained pair, this is exactly the line graph of the corresponding shortened original theta path of length two or three, with all other original theta paths unchanged.

When the chain of old chords being shortened is clean, each replacement chord joining two consecutive retained old roots is itself clean with respect to every retained demanded chord. Otherwise a retained demanded chord uv with four alternating distinct endpoints would be crossed by the original continuous polygonal chain between those retained endpoints, by Jordan's disk crosscut. This intersection cannot occur at another old root: the intermediate old roots of the deleted segment are distinct from u,v, and all old points lie on a strictly convex circle, so no other old point lies on uv's interior. Thus some original chain segment would cross uv, impossible by cleanliness. Similarly if we shorten several disjoint old chain segments, their new chords cannot cross one another: alternating distinct retained endpoints would force the original chains to intersect, but their clean chords do not cross and their original old labels are disjoint except for any common retained endpoint. Strict convexity excludes incidental overlap. This proves simultaneous shortening preserves the absence of crossings involving any new chord.

Every crossing of retained demand chords still allows its original fourpoint completion, because completion uses the same four retained endpoints and their original demand edges are not deleted. New demand chords do not cross anything, so no new fourpoint violation can appear. Also no new pentagon obstruction can arise: each of its THREE required demanded chords (uv,xy,xz in cyclic order u,x,v,y,z) properly crosses at least one of its other required chords. A clean replacement chord cannot be one of them. If all three required edges are retained old demands, its two forbidden edges are also forbidden in the original stock among those same retained endpoints (we only add demands on retained endpoints, never delete an original demand on two retained endpoints). The same original pentagon would contradict the initial necessary condition. Therefore simultaneous shortening of these clean chains preserves both necessary tests.

This is a combinatorial marked-order contraction of necessary geometric conditions, not a claim that arbitrary signed hidden actual networks themselves can be physically contracted along old vertices.

## 3. Three finite theta bases imply all non-diamond exclusions

Take any theta not of lengths (1,2,2). Suppose a marked order of its line graph passed both necessary geometric conditions.

- If all three paths have length ≥2, shorten every longer path to length 2 as in §2. By §1 their internal-star chains are clean. The result is L(T(2,2,2))=L(K_(2,3)).
- If one path has length 1 and both others have length ≥3, shorten any path longer than 3 to length 3 (keep its first, one interior and its last old root). The result is L(T(1,3,3)).
- If one path has length 1, another length 2, and the last length ≥3, retain last path if length 3 or shorten it to 3 if longer. The result is L(T(1,2,3)).
These exhaust simple thetas other than (1,2,2). Each shortened stock inherits the two geometric necessary conditions.

Every one of these three small line-graph bases is impossible. The attached finite elementary control fixes any one old edge label at the initial circular position (the geometric necessary tests are rotation invariant) and permutes all the other labels. It evaluates every four-root crossing completion and every five-root pentagon on exact original edge incidences, with no actual sign assignment dependency or heuristic planar test. Results:
- T(2,2,2): 6 edges/old roots, 120 circular orders, zero pass fourpoint.
- T(1,3,3): 7 edges/old roots, 720 orders, zero pass fourpoint.
- T(1,2,3): 6 edges/old roots, 120 orders, exactly 2 pass fourpoint, both contain a pentagon; zero pass both tests.
The exceptional T(1,2,2) has five old roots. Of its 24 circular orders, all pass fourpoint and 16 pass the pentagon test; its latter orders are actually feasible by the preceding complete small-root physical theorem. The replay additionally enumerates larger example path lengths (including (1,2,4),(1,2,5),(2,2,3),(2,2,4),(2,2,5),(1,3,4),(1,3,5),(1,4,4),(2,3,3),(2,3,4),(3,3,3)), with zero orders passing both tests, independently controlling the general shortening argument. The all-size conclusion uses only the three tiny exhaustive bases, not the larger sample.

This contradicts every hypothesized feasible order of an original non-diamond theta subgraph.

## 4. Block consequence and the triangle-free if-and-only-if

A connected graph is a cactus iff no theta occurs as a subgraph. If G is triangle-free, it cannot contain the diamond theta, so the exclusion above forbids every theta in a realizable line graph. Conversely for ANY cactus, including squares, the earlier outer-face contour star-bank construction supplies some circular order in which the original stars do not interlace, and exact actual K_d star words glue on disjoint hidden inventories (b5-line-graphs-girth-five-cactus-physical-order-theorem-proof.md, §§2,4; its constructive sufficiency did not use girth). This establishes the complete triangle-free some-order criterion.

For general G, consider a nontrivial 2-connected block that is not a simple cycle. Such a block contains a theta: starting with any cycle, an extra chord or a path through the additional connected vertices with distinct endpoints on that cycle supplies the third path (the standard ear argument for a 2-connected graph). By the theta theorem, this theta must be a diamond D with central endpoints a,b and side vertices c,d, i.e. edges ab,ac,cb,ad,db.

If the block has another vertex outside D, 2-connectivity supplies an ear from one vertex x of D to a different vertex y of D, internally outside D and length at least two. One can take any connected component outside D with two distinct attachment neighbors; if a component had only one attachment, that attachment would disconnect it from the other diamond vertices. Take a simple path in that component linking the two attachments. For every possible endpoint pair x,y of the diamond, adding this ear forces a non-diamond theta:
- If x,y are a,b (the central pair) or c,d (the nonadjacent tip pair), D already contains two internally disjoint length-two paths between them; use these and the ear (all lengths ≥2).
- Otherwise x,y are a central vertex and a tip, say a,c. D contains the direct edge a–c and the internally disjoint length-three path a–d–b–c. These plus the new length≥2 ear form a non-diamond theta because one length is three. The ear's internal vertices lie outside D, so disjointness is exact. Other central-tip pairs are symmetric.

Both cases contradict the theta theorem. Hence any such 2-connected block has exactly D's four vertices. Its only possible added edge is c–d, so it is the diamond or K4. Together with cycles and bridges this proves the necessary block characterization. It does not assume each block is induced as an original subgraph when using the theta obstruction: incidence and induced line-graph restriction on selected edges suffice. Physically realizing arbitrary assemblies of these allowed dense blocks can require additional geometric work, so no general sufficiency for triangle-containing G is claimed in this proof.
