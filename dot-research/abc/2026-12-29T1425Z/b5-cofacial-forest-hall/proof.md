# Cofacial old cliques with conflict-tree route unions satisfy full Hall

## Statement

In the actual planar free-placement signed B5 polar network (arbitrary comparison signs, no direct old-old wires), suppose all old vertices of a clique lie on a common face, in the sense that the relevant drawing can be taken in a closed disk with these old sites on its boundary and all hidden poles in the interior. For a connected physical drawing with cofacial old vertices this is the usual equivalent disk representation: take a regular neighborhood of the chosen face and choose one accessible boundary sector per designated old vertex, moving other vertices into the disk interior. Any components irrelevant to the clique's serving paths may be discarded.

For each subset X of the old clique, let q count its directly contacted actual physical poles, and F its incompatibility graph on the negative requirements of those poles. For every F edge choose an actual hidden-only conflict path using comparison and matching edges. Assume their union within each connected component of F is a tree. This holds in particular when the whole physical hidden graph (matching and comparison edges) is a forest, and passes to every old subfamily by taking the corresponding subcollection of selected paths.

Then for every nonempty old subset of a nontrivial clique,

    |X| <= q.

Consequently Hall's theorem gives an injective assignment of old vertices to directly contacted actual physical poles, and n<=2t.

Crucially **there is no one-contact-per-F-component condition on old words here**. The cofacial geometry replaces that condition from b5-forest-blocks. The general forest result with arbitrary noncofacial multicontact old vertices is still unresolved; the present proof explicitly uses boundary adjacency of all old sites.

## 1. Exact conflict routes and component trees

An old's positive trace requires its contacted poles negative. Every required literal is individually feasible; majority pair consistency makes two disjoint old traces incompatible through some pair of their directly required literals. Hence each old pair in the clique has some F edge between its contact sets. For every such edge p-q there is an exact hidden-only physical conflict path: take a signed implication path bar(p)→q, lift it to the actual alternating comparison/matching path from p to q, beginning and ending with the matching edge of its corresponding endpoint pair. If the two contact poles are already mates, this path may be a single matching edge. Such a path visits no old vertices, and can be chosen simple by feasibility of its starting literal.

For a connected component of F, the union of its selected conflict paths is connected. By hypothesis it is a tree T; every selected conflict path between its incompatible poles is the unique simple path in T. Distinct F components' hidden route trees are vertex-disjoint: a common signed coordinate in two paths gives by same-sign or opposite-sign reverse-complement concatenation an incompatibility between components, contradicting their definition. The paths also avoid actual contact poles of other F components (each such literal is compatible with both endpoints). Single isolated literals are treated as one-pole trees without conflict paths.

For any subset X, these properties persist: restrict F to its contacted literal set, and for each connected component keep the original chosen paths for its F edges. Their connected union is a subtree of the previous tree; newly separate components are disjoint by the same incompatibility criterion.

Keep the contact spokes of X and the disjoint conflict trees in the disk drawing, and discard other edges. Contract each conflict tree to one hub while retaining all old spokes; equivalently traverse a regular-neighborhood boundary of that tree. Every tree edge has precisely two contour darts, and the cyclic sequence of all contact spoke occurrences is the resulting hub rotation. The contour sequence may include the same physical pole in several corners, as in the real multicontact example from b5-forest-blocks.

## 2. Boundary old atoms in each tree contour

The contracted witness now has all old vertices on the boundary of the same disk and hubs inside. An old may have multiple direct spokes to the same hub. We **do not** select one representative color or one literal.

For each particular hub h, however, all its spokes to the same boundary old vertex U occupy one consecutive interval of its cyclic rotation (call this interval the U *atom* of that hub). This follows from planarity of parallel arcs between h and U. If there are at least two such arcs, their union is a simple lens curve. All other boundary vertices of the disk lie on the same side of that curve, because the curve touches the disk boundary only at U. Hence every spoke from h to a different boundary old lies in the one intervening sector that reaches the rest of the disk boundary. Applying this to the multiple parallel arcs shows that no different old's spokes can occur in two separated U-arc gaps: the U spokes are consecutive in the cyclic rotation, apart from the single gap occupied by the other old neighbors. Equivalently, choose one spoke for each old; their noncrossing star has the same cyclic order as the induced disk-boundary order of the corresponding olds; all extra parallel spokes to a given old fit within its block. This argument concerns just the plane graph after tree contraction and remains valid with other hubs and spokes present.

Thus in the contour of every conflict tree, an old appears in at most one contiguous atom, possibly with several different literal poles and several independent-block colors as in the earlier counterexample. Importantly, atoms of consecutive old neighbors occur in the induced cyclic order of the boundary old sites. We do not require literal color blocks to coincide with atom boundaries.

## 3. Assign demands to the cyclic adjacent boundary gaps

If |X|=1 in a nontrivial old clique, its word has at least one contact, so the inequality is trivial. If |X|=2, their nonempty incompatible words must use at least two distinct required literals (two identical sole literal sets would intersect), so q>=2. We now assume n=|X|>=3.

List its n old sites in their cyclic disk-boundary order, and take the n cyclic adjacent boundary gaps (the ordered pair from each old to the next cyclically; n>=3 ensures distinct unordered pairs). For each such gap choose one actual incompatible pair of its old contact literals p,q, one in each adjacent word. Assign the gap to the connected F component whose selected route joins these literals, equivalently to its conflict tree T. Both old endpoints are neighbors of this hub, and because they are consecutive globally along the boundary they are consecutive neighbors in the induced hub order.

For a gap assigned to T, take the oriented contour interval starting at the specified first old's p spoke and ending at the specified next old's q spoke, traveling in the order of those adjacent old atoms. This interval contains a suffix of the first atom and a prefix of the second; no atom of a different old lies between them. Orient contour traversal to agree with the global cyclic boundary order of old atoms. If a particular hub has only two neighboring old atoms, either compatible arc order can be taken consistently; there is at most one globally cyclic gap between those two old sites when n>=3, so no ambiguity affects overlap accounting.

The interval must traverse at least one dart of every edge of the tree's unique conflict path from p to q. Indeed deletion of an edge on that tree path separates its p and q into two tree components; contour movement from the p-spoke position to the q-spoke position must cross one of that edge's two darts. In particular the interval contains a dart of the compulsory matching edge M_p of p and one of M_q of q.

Two intervals for distinct assigned gaps in the same tree can overlap only if the gaps are consecutive around the global old order, sharing the intervening old V: an interval occupies only suffix/prefix portions of its two incident atoms, and different old atoms are disjoint. In the potentially overlapping case the two gaps are U→V and V→W for distinct old labels U,V,W. Their intersection lies within the V atom. The key is that such overlap nevertheless cannot double-use a matching dart when the **same endpoint literal** is counted more than once.

## 4. Endpoint matching-dart accounting despite shared old atoms

Fix a contacted pole p in a tree T. Consider any two different assigned gap intervals whose incompatible pair has p as an endpoint. If the two intervals have disjoint interiors, they clearly do not share a tree dart. Suppose their interiors overlap in the only possible way, inside the intervening atom V of U→V and V→W.

Write their chosen incompatible pairs as (a,b) and (c,d), respectively, with a contacted by U, both b,c contacted by V, and d contacted by W. Overlap means the occurrence of c precedes the occurrence of b within the atom V in the contour direction. We examine all ways p can be an endpoint of both pairs.

- p=a=c is impossible: because b,c belong to a single feasible old word V, the negative requirements of c and b are compatible, but a,b were chosen incompatible.
- p=b=d is likewise impossible, as c and b are compatible within V but c,d were chosen incompatible.
- p=b=c means precisely the same spoke at V: an old cannot have two distinct copies of an incidence to the very same actual physical pole. Thus the two intervals touch at that spoke position, so their interiors/darts do not overlap.
- The only remaining pattern is p=a=d. The cyclic contour interval positions now occur in the order

      p at U, c at V, b at V, p at W

  (use the local stretch of cyclic order containing these three consecutive atoms). The unique physical tree path from p to b and from p to c in each case uses the matching edge M_p, since both are incompatible with p. Deleting M_p therefore separates p from **both** b and c, putting them in the same other tree component. The contour segment from the first p occurrence at U to c at V must traverse a dart of M_p. The later disjoint contour segment from b at V to the second p occurrence at W must traverse a dart of M_p as well. These two segments consume the two available darts of M_p. Consequently the intervening (overlap) interval from c to b cannot contain a dart of M_p. In particular the two chosen conflict intervals have distinct matching darts for their counted common endpoint p.

This covers all possible overlaps, including when a conflict pair itself consists of matched poles (its matching edge is still used by the unique tree path and its two endpoint-literal counts are considered separately). If a tree has all three cyclic gaps between three neighboring atoms, the same local argument applies across the cyclic wrap as well; no nonadjacent gap intervals share a contour interior. Hence for this fixed literal p, intervals of all assigned gap paths having p as an endpoint use **pairwise disjoint** nonempty sets of the at most two darts of M_p. There can be at most two such endpoint incidences.

Summing over all distinct contacted poles in all conflict-tree components gives

    2n <= 2q,

because there is one chosen incompatible literal pair for each of the n cyclic boundary gaps, and each pair has two distinct endpoints. Therefore n<=q. This is the desired Hall bound for X. It uses actual literal identity and compulsory matching-edge darts, not a count of virtual colors; multiple compatible literal contacts of one old in the same hub cause no difficulty because the boundary atom overlap has been handled explicitly.

The Hall conclusion follows by applying the argument to every old subset X. The remaining old sites still lie on the disk boundary, their route-component trees are subtrees as in Section 1, and n>=3 or the small cases already checked. Hall's theorem supplies an injective matching from old sites to directly contacted physical poles, and thus n<=q<=2t.

## 5. Replay and limitations

The standalone exact control generates 5,750 arbitrary-sign hidden forests up to 24 paid pairs, computes the literal F components and their actual signed conflict routes, checks 16,312 route trees, and samples their plane contour rotations. It randomly partitions cyclic contact occurrences into contiguous old atoms with independent literal requirements, assigns available incompatibilities to adjacent atom gaps, and verifies all selected route-edge dart necessities and the common-endpoint matching-dart accounting. Across 34,724 atom trials (299,835 atoms), there are 219,580 selected adjacent gaps, 283,724 interval-dart checks, and 439,160 endpoint checks. It checks 201,634 pairs of intervals sharing an endpoint pole; 37 such checks have overlapping contour spans (rather than disjoint intervals), and these always have disjoint matching dart sets as proven. The maximum selected gap count / distinct contacted poles is exactly one. These are finite controls of the endpoint mechanism; the unbounded mathematical proof is Sections 1–4. The synthetic atom trials need not be full old cliques—only the selected adjacent incompatibilities matter to the dart argument.

**Scope.** The result is full Hall for every old degree under the common-face and conflict-tree-union hypotheses, including all cofacial actual hidden forests. It is not the unrestricted forest result: with noncofacial old sites, the contour appearances of one old may nest/interleave with other old atoms, so global adjacent old gaps and the controlled overlap property are unavailable. The two-variable multicontact counterexample to greedy color representatives from b5-forest-blocks is consistent with this theorem; it is cofacial or can be given a disk representation of its three old sites, while the new argument never chooses a single representative color.
