# Full clustered-literal Hall theorem via a planar colored-map lemma

## Theorem

In the actual planar free-placement B5 polar network, with arbitrary paid budget and arbitrary signs/depth of hidden comparison wires, and no direct old-old wires, take a subset X of a projected old clique with at least two terminals. Let q be the number of distinct actual physical poles contacted by X and let F be the incompatibility graph on their required negative literals. Assume F is a disjoint union of cliques: the contacted literals are partitioned into mutually exclusive groups, and every cross-group pair of required signs is feasible.

Then

    |X| <= q.

There is **no restriction on the degree of old words**. Because induced subgraphs of F remain unions of cliques, the theorem proves the full Hall condition for the entire cluster-incompatibility subclass: every old site can be injectively assigned one of its directly contacted actual physical poles (a nontrivial old clique has no zero-contact site). Consequently in this subclass n<=q<=2t. This consolidates and strictly extends the preceding two uniform-degree clustered Hall results. It also proves a more general graph-embedding lemma for planar bipartite colored-hub cliques with contiguous color blocks.

The full Hall property for arbitrary incompatibility graphs, and thus the unrestricted conjectural c(t)=2t, is **not** asserted. In a pure poset sign bank the literal incompatibility graph is bipartite by sign type, so the cluster case specializes to a matching plus isolated literals, not general posets.

## 1. From the actual physical comparison network to a colored plane witness

As in b5-hall-six, F has precisely the incompatible negative literal pairs. Majority closure gives pair consistency: if every pair from a finite set of individually feasible sign requirements is compatible, their entire conjunction is feasible, by induction using the coordinatewise majority of three all-but-one witnesses. Therefore every old word is independent in F, and two nonempty old traces are disjoint precisely when the union of their literal requirements contains an incompatible pair. Under the cluster hypothesis, an old word contains at most one literal from each exclusivity group, and every pair of old vertices has some common group in which they require distinct literals.

For each exclusivity group of k>=2 poles, choose one of its poles as root, and choose an exact actual hidden conflict path from it to every other pole of that group. The signed implication path criterion and avoidance/intersection lemmas were proved in b5-hall-six. In particular each such path:
- begins and ends along the **matching edge of its endpoint pole** (if the endpoints are opposite mates it is that matching edge alone);
- visits no other contacted pole's coordinate: every other literal is incompatible with both endpoints (same group) or compatible with both (other group), so fails the exclusive-neighbor necessary condition;
- is coordinate-disjoint from every conflict path selected for a different group, since equal-sign or opposite-sign concatenation at an intersection would contradict a feasible cross-group pair.

The union for one group is a connected plane subgraph, disjoint from every other group's union. Each of its k contacted poles has degree one within that union, because all selected routes incident to the pole use its same mandatory matching edge, and no other selected route visits the pole. Take a spanning tree of the union, retaining these k leaf poles. A singleton group is represented by its actual pole alone. All remaining vertices of these trees are uncontacted hidden poles. Keep the original old contact edges and the disjoint trees in the actual plane drawing; delete everything else.

Contract each tree to one hub h. Its k group literal poles define the colors 1,...,k at h, and each old contact edge inherits the color of the leaf pole it had contacted. **Every color is a consecutive block in the cyclic rotation at h.** Indeed when contracting a leaf's unique tree edge, its other incident darts are exactly its old contact spokes, which splice into one consecutive block of the neighbor's rotation. Subsequent tree-edge contractions cannot interleave this block, since no tree dart lies within it. A group of two poles connected directly by their match has the same block property, and singleton groups have it trivially.

We obtain a simple planar bipartite witness B whose vertices are old sites and group hubs. There is at most one incidence between an old and a given hub (the old's word cannot require two incompatible literals from one group). Every hub h uses exactly k_h colors (all these poles were in the union of contacts of X), and the total of these color counts is q. Every pair of old sites has a common hub at which their edge colors differ. Thus the unsigned half-square of B on the old sites is a clique. The actual routing and rotations, not an arbitrary unsigned group contraction, justify the additional crucial colored-block property.

## 2. Abstract colored-hub planar clique lemma

Consider any simple plane bipartite graph with old vertices T and hubs. Each incidence has a color local to its hub; each hub h has k_h>=1 used colors, each color a consecutive block in its cyclic order. Every two old vertices are incident to some common hub with different colors. Then

    |T| <= sum_h k_h.

We prove this below. For |T|<=4 it is elementary: if the total number of colors q were smaller than |T|, then q<=3, and the old contact-color sets would be an inclusion antichain of nonempty subsets of a q-element set (containment makes different-color conflict impossible). Its size is at most q for q<=3. A nonempty old contact word is understood; this holds automatically in a clique of at least two.

For |T|>=5, use the published actual-witness map-graph clique classification of Chen, Grigni and Papadimitriou, *Map Graphs*, JACM 49(2), 127–138 (2002), Theorem 3.1, DOI https://doi.org/10.1145/506147.506148; also arXiv https://arxiv.org/abs/cs/9910013 Theorem 2.7 and author STOC PDF https://www.cs.emory.edu/~mic/papers/13.pdf Theorem 3. For this actual unsigned bipartite half-square clique, the theorem provides one of:
1. a hub incident to every old site;
2. a hub incident to all but one old site;
3. three hubs such that every old site touches at least two of them, with at most two old sites touching all three.

The classification concerns this actual witness embedding, not a different unsigned witness. We use only its three alternatives and elementary plane geometry plus the consecutive color-block condition.

## 3. Case 1: a common hub

Let h see all n old vertices. The cyclic order of its old spokes forms k_h consecutive color blocks. Choose the consecutive pairs within each block, omitting the wrap gap when there is just one block. There are exactly n−k_h such **same-color boundary gaps**. None can be served at h, so choose one different hub with different-colored incidence spokes for each gap.

Delete h and take a small regular neighborhood of its incident star, with each old neighbor exposed once on the boundary. The complementary sphere disk has all n old sites on its boundary in the original cyclic order of h, and all other hubs and contact edges in the disk. For each auxiliary hub g, the cyclic order of its spokes to these boundary old vertices agrees with their induced cyclic boundary order (up to reflection), by the noncrossing star embedding. If g serves one of the selected boundary gaps, its endpoints are consecutive in the global boundary order, hence consecutive among g's spokes on that boundary (in the corresponding orientation). Their colors differ, so the gap uses a color transition in g's rotation. Distinct selected gaps assigned to g use distinct transitions. A cyclic block rotation has at most k_g transitions (zero if k_g=1). Thus g can be assigned at most k_g gaps.

Summing gives n−k_h<=sum_{g≠h} k_g, hence n<=sum_h k_h.

## 4. Case 2: one outsider and the spare-transition argument

Let h see n−1 boundary old vertices B and miss just one old vertex x. Delete its star as before, obtaining a disk with B on the boundary and x inside. Choose the (n−1)−k_h same-color consecutive B gaps and assign each to a different-colored auxiliary hub. For any auxiliary hub g, its cyclic order of boundary spokes still agrees with their boundary order after omitting the one possible spoke to interior x. Deleting an incidence cannot disconnect a color block in cyclic order, and the pruned boundary rotation has at most k_g color transitions. Thus the chosen gaps consume at most k_g per auxiliary hub.

We need one additional color unit for the outsider x. Suppose there is no spare, i.e. all auxiliary hubs are **saturated** with exactly k_g assigned gaps. (Otherwise their total color count is at least the number of gaps plus one, proving the desired inequality.) Saturation implies:
- every distinct color at g must appear among its boundary neighbors (if x were its only occurrence, the pruned boundary rotation has fewer than k_g transitions);
- every transition between consecutive boundary spokes of g is charged by the corresponding global same-h-color boundary gap; in particular the oriented boundary arc for that transition contains no other B vertex.

Any g incident to x has at least two boundary neighbors if saturated: it has at least one used color, and zero or one boundary neighbor gives no assigned boundary gap. Its boundary star divides the disk into sectors between successive boundary neighbors. Let a,b denote the ends of the cyclic boundary arc I of its sector containing x. The spoke to x lies between the boundary spokes to a,b in g's full rotation.

If a,b have distinct g-colors, their transition is charged in the saturated boundary rotation, so I contains no other boundary old. Block contiguity and saturation force the x color to equal the color of a or b: a different color inserted strictly between two different-colored consecutive boundary spokes would be a separate color block occurring only at x, impossible under saturation. Thus x cannot get its required conflict with at least one of a,b from g. It must use another hub g' strictly inside this sector; the two-edge path from x to that endpoint cannot cross g's boundary spokes or use g as a nonincident intermediate. Every boundary neighbor of g' is on the closed arc I, hence at most a,b. Since it serves x to one boundary old with distinct colors, k_{g'}>=2, but it can be assigned at most the one boundary gap between a,b. This contradicts saturation.

Consequently in every saturated g incident to x its x-sector endpoints a,b have the same g-color. The x color must equal that color as well: if a different x color occurred between two same-colored consecutive boundary spokes, it would again be the sole occurrence of its different block in the full cyclic order. Neither endpoint has its conflict with x served by g.

Choose any such g (there is at least one because x must have a conflict with every boundary old). Let a be the left endpoint of its sector arc I in a linear traversal from a to b. The conflict x--a must use another hub g' in this sector, with boundary neighbors contained in the closed arc I and including a. All these boundary neighbors have the order induced from I. If g' has at most one boundary neighbor it cannot be saturated, already impossible. Otherwise examine its sector containing x. By saturation its endpoints must have g'-color equal to x, as proved above. Since g' serves x--a with distinct colors, a cannot be either of these sector endpoints. The unique cyclic wrap arc from the last g' neighbor in the linear arc I back to the first a necessarily has a as an endpoint, so it cannot be the x-sector. The x-sector is therefore a genuine subarc of I, completely inside the linear traversal, with fewer boundary vertices because it excludes a. Repeat the same argument with this sector and g'. Each step strictly decreases a positive integer number of boundary vertices. Since every chosen sector has two distinct boundary endpoints, infinite descent is impossible. This contradicts the supposition of total saturation.

Thus at least one auxiliary hub has an unused color slot in the gap count. We obtain

    (n−1)−k_h + 1 <= sum_{g≠h} k_g,

which proves n<=sum_h k_h.

The proof uses cyclic block contiguity even for the x spoke. Without that property, inserting a color between two other spokes could reuse a nonlocal block and the spare argument would not follow.

## 5. Case 3: three main hubs and two outer hexagons

Suppose neither prior case holds. Use hubs h1,h2,h3 from the map classification. Let A,B,C be the pair-only old groups touching respectively 12,23,31; let D denote old vertices touching all three, d=|D|<=2. Every pair-only group has at least two vertices, since otherwise the omitted main hub would touch all or all but one old, a case already handled.

Keep only the incidences of the pair-only groups to the three main hubs. The planar base is a subdivided triangle with three bundles of paths. Each bundle of m paths gives m−1 quadrangular lenses between consecutive paths on its side away from the third hub. There are exactly two other faces, hexagons containing one exterior representative old from each bundle and the three main hubs. This holds for every embedded base: suppressing the degree-two pair-only olds gives a triangle multigraph with parallel edge bundles; the third hub lies on one side of any pair of parallel paths, the other lenses contain no other base vertex, and Euler leaves two length-three faces in the suppressed graph. Unsuppressing gives the stated faces. Because every bundle has at least two members, its two exterior representatives are distinct, and different-bundle old vertices share a face only when they are the corresponding exterior representatives in one hexagon. The only common face of consecutive olds in the same bundle is their lens.

A D vertex can lie only in one of the two hexagons, because it must touch all three hubs (no lens contains the third). Moreover at most one D lies in each hexagon: its three spokes partition the hexagon disk into three quadrangles each incident to just two main hubs, so another D cannot reach all three. Thus D inserts one extra spoke between the two outer bundle blocks at each main hub for its corresponding hexagon.

For each bundle choose its linear order of old paths. There are in total

    (|A|−1)+(|B|−1)+(|C|−1) = n−d−3

adjacent within-bundle gaps. If the colors at at least one of its two main hubs differ across a gap, charge that gap to one such color transition at a main hub. Different gaps use different transitions. If both main colors agree, the required conflict must use some auxiliary hub in the corresponding unique lens; no other main hub touches both olds. Call these the bad gaps and let L count them. Different bad gaps lie in distinct lenses and each needs an auxiliary hub using at least two colors.

Write T_int for the number of all color transitions on the main hubs along their two linear bundle sequences (within a bundle), and T_ext for all the remaining transitions around the three main hubs (between the exterior bundle ends, with the D spokes inserted if present). These sum to at most the total main color count, by the contiguous block property. Thus

    n−d−3 <= T_int + L,
    T_int + T_ext <= k_1+k_2+k_3.

Let C_lens be the total number of colors of auxiliary hubs in base lenses, C_hex the total number of colors of auxiliary hubs in the two base hexagons. All auxiliary hubs lie in one of these base faces. We have C_lens>=2L and in particular C_lens>=L.

It remains to account for the outer hexagons. For a hexagon f let T_f be the transitions on its three main-hub boundary chains between the exterior representatives of the two adjacent bundles (passing through its D spoke if present). Define C_f as the colors of auxiliary hubs in this hexagon.

**No D in the hexagon.** Its three exterior old representatives belong to distinct bundles. Each pair shares precisely its one corresponding main hub. If the colors differ there, it contributes one of the T_f transitions; otherwise its demanded edge must be served by an auxiliary hub lying in this very hexagon (their unique common base face). If T_f=3, trivially T_f+C_f>=3. If T_f=1 or 2, at least one auxiliary hub serving a pair must have at least two colors, again giving >=3. If T_f=0, all three pair demands need auxiliary coverage, which needs at least three auxiliary colors in total: with fewer than three, either no hub has two colors or there is just one two-color hub, which cannot separate all pairs of three vertices. Thus always T_f+C_f>=3.

**One D in the hexagon.** Its three main spokes split the hexagon into quadrangles, each containing one exterior old and its incident two main hubs. Any two different-bundle exterior old sites are no longer cofacial in this augmented base; an auxiliary two-edge incidence path between them cannot cross the new spokes or pass through the old D. Hence their pair must use their common main hub with different colors. The corresponding chain along that hub's rotation (going through its D spoke) has at least one color transition. All three such chains give T_f>=3. Hence here too T_f+C_f>=3.

Summing both hexagons yields T_ext+C_hex>=6>=d+3. Finally

    n <= d+3+T_int+L
      <= k_1+k_2+k_3 + d+3−T_ext + L
      <= k_1+k_2+k_3 + C_hex + C_lens
      = sum_h k_h.

This closes the third alternative. In fact the inequalities give the spare bound q−n>=3−d+L>=1 in this third case; equality, if any, must occur in one of the two other structural cases. The generic lemma and thus the clustered Hall theorem are proved.

## 6. Consequences, replay, and scope

Apply the lemma to the leaf-tree contracted witness in Section 1. The total color count is exactly q, the counted distinct actual contact poles. This proves |X|<=q for every cluster literal-incompatibility graph, arbitrary old degree, arbitrary hidden comparison depth/budget, and actual planar arrangement. To obtain Hall for a whole old clique whose literal incompatibility graph is clustered, restrict to any nonempty old subset and its union of required literals. The induced incompatibility graph is still a cluster graph and the same exact sign/physical geometry applies. Every old in a nontrivial clique has at least one direct contact, so singletons also satisfy Hall. The usual marriage theorem now gives an injective assignment from old sites to actual contacted poles; n<=q<=2t.

The replay independently checks the elementary combinatorial counts:
- 3,276 arbitrary tree contractions with 2,720 labeled leaf-color blocks preserved under splice operations;
- 8,001 common-boundary cyclic-color cases (15,504 possible gap-transition charges);
- 89,118 outsider rotation/type cases, including 19,509 locally saturated cases, of which 12,776 have a differently colored sector endpoint pair and 6,733 an equal-colored pair;
- 16,398 nested sector choices for the strict-arc-decrease bookkeeping;
- all eight missing-pair masks of a three-representative outer hexagon and the minimum auxiliary color coverage, plus 22,644 three-hub arithmetic cases.

These controls test the finite local consequences of block contiguity, boundary gap counting, saturation and the hexagon argument, not a finite-size substitute for the map classification or the unbounded shrinking-sector proof. The only literature theorem invoked is the explicitly identified actual-witness map-graph clique classification, independently verified earlier in the depth-one cap packet.

**Scope and significance.** This proves a complete general Hall inequality for the cluster literal-incompatibility subclass, rather than only its degree-two or high-degree extremes. It applies to arbitrary signs (not necessarily a pure poset) whenever the semantic negative-literal conflict graph on all contacted poles is a disjoint union of cliques. It shows that the general 2t difficulty cannot arise solely from routing many mutually-exclusive independent literal groups through a plane network; a counterexample must use genuine non-cluster conflict interactions on its contacted literals. We do not claim global Hall beyond this subclass or infer the full arbitrary-signed 2t theorem. The broader structural lead is to understand whether non-cluster F can be decomposed into colored conflict trees without losing the essential old incompatibilities; in general ordinary connected F components are not cliques and the leaf avoidance/disjoint-group argument does not automatically extend.
