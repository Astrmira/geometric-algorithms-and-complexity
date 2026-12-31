# A3 unicyclic directed coverage is a nested chain, one real edge per direction

This is a structural refinement of the earlier a3-unicyclic-tax and a3-unicyclic-tax-short-wedge repairs. Let the finite distinct planar stock have no three collinear, nearest or other distance ties allowed. Suppose G is strict station navigation and cycle rank beta=1. Let C be its unique simple cycle, Q its non-strong-Gabriel cycle edges. Let M~2.19606131416 be the previously proved sharp ratio diam(C)/|e| for e in Q. Then there is a plane strict navigating graph J retaining all original bridge cuts and all strong-Gabriel cycle edges with

length(J)-W_0 <= W(R_b)+W(R_C minus Q)+2M W(Q).

In particular residual multiplier 2M~4.39212, improving the recent 2(1+M)~6.39212. It also deletes at most |Q| and inserts at most 2|Q| actual edges. The key exact nested coverage law, not a cost inequality, is the reason.

## 1. Every genuine target has exactly one possible minimum on the original cycle

Fix any true station target t in P. If t belongs to C, set g=t. Otherwise removing the original bridges partitions P into blocks, and the unique path in the bridge tree from C to t exits C along one bridge, with inward endpoint g. The earlier bridge-cut rigidity theorem proves g is uniquely closest to t among all members of C.

For any vertex v in C with v!=g, every bridge incident to v lies on a cut whose outside side does NOT contain t (when t in C, all do). By the same cut rigidity, going from v to the outward endpoint of such a bridge cannot strictly improve to t: v is closer to t than the outward endpoint. Since the original G is strictly navigating, v must therefore have some improving adjacent neighbor on the cycle. In the case v=g there may be a bridge step toward t, but g minimizes all distances within C. Thus the function d_t(v)=|v-t| along the abstract cycle has only one possible weak local minimum, g. This statement is for every true target, including arbitrary outside stations, even though their navigation cannot be inferred from just the internal cycle rows.

It follows that for any threshold h the strict sublevel S={v in C:d_t(v)<h}, if nonempty, is connected along the cycle. Proof: if S disconnected, each proper connected component is an interval in the cycle, and its minimum-distance vertex has no strictly improving cycle neighbor (neighbors within the component have >= value and outside have distance>=h). Only g can lack one, so two components impossible. This proof handles all ties and omits any reliance on strict circle seriation.

## 2. Directed edge coverage is a literal chain of terminal suffixes

Fix a directed cycle edge s->u. Remove this undirected edge temporarily, obtaining complementary path s=v_0,v_1,...,v_k=u. For every genuine target t where u strictly improves s, the set

S_t={v in C: |v-t|<|s-t|}

contains u and excludes s. It is connected in the original cycle by Section 1. Since it excludes s it is also connected in the complementary path, and since u is the final endpoint it is exactly a nonempty terminal suffix {v_j,...,v_k} with j>=1. In particular all these improving vertex sets (for the entire original directed edge coverage, not just previously unpaid rows) are linearly ordered by inclusion, independent of how many targets and exterior branches there are.

There exists a genuine target t* for which the suffix is smallest (maximal first index j), since the set of targets is finite and nonempty (u itself is a target). Then ANY cycle neighbor that improves s toward t* automatically improves s toward EVERY original target covered by this directed edge. This is a very strong common-coverage statement; arbitrary noncycle graphs need not have it.

## 3. One real-edge replacement within common CDT

Use the simultaneous bridge-cut completion already proven: constrain outgoing bridge rays of C extending to far auxiliary endpoints, with auxiliaries never improving true targets. A true-edge subgraph of this constrained Delaunay triangulation supplies navigation whenever source and target have a true helper inside C, including outside targets whose genuine inward gate is a strict improvement. In particular for the target t* of Section2 (u improves s), the earlier protected-triangle descent and local wedge inheritance give at least one actual cycle neighbor w in this same CDT that improves s toward t*. (Equivalently, the prior repair of the directed edge produced at most two true candidates covering all its targets; select one improving t*.) All auxiliaries are discarded. By nestedness w covers every target of the original s->u direction. Purchase just this single undirected edge sw, whose length <=D=diam(C).

Retain all original bridges and all original strong-Gabriel cycle edges (they already appear in this true CDT and every nearest-forced edge is strong Gabriel). For each defective undirected e=su apply the preceding choice at both endpoints. All new edges lie in the one common true CDT, so the repair is plane and respects all bridge cuts. Every original directed row is paid by some retained edge or a corresponding replacement. Each defective edge costs at most2D<=2M|e| by the previously proved sharp geometric diameter ratio. All defects are residual; deduplication or using originally retained edges only lowers cost. Summing yields the asserted inequality and insertion count.

For beta=0 original tree is already plane. The new constant and edge count are unconditional for beta1 and ordinary Euclidean geometry, assuming only the stated no-three-collinear condition plus prior proven bridge/diameter/CDT facts. We do NOT prove a general beta>=2 nestedness or an upper2 matching the new lower2; branched core functions may have many disjoint sublevel components along individual walks, so the proof is genuinely unicyclic.

## 4. Exact native independent controls

check.js uses the same 806 integer stocks /4806 graph attempts /1266 trees-unicyclic accepted bank as the earlier construction, but now for every directed defective edge explicitly walks the complementary cycle path, checks every target's improving set is a suffix by exact squared distances, selects the hardest target by its first suffix index, and picks the shortest true CDT neighbor improving that target. Every one is checked to improve ALL previously covered rows before purchasing one edge. No numerical cost estimates are used in the proof; squared-length and exact orientation controls check the earlier diameter<=3L and all cut/plane invariants. Results: 1292 directed replacements all single-edge,3828 nested sets and16179 vertex/target suffix membership comparisons, 1292 hardest-target membership comparisons,39056 true rows,18113 pairwise sparse crossing checks,20455 original bridge cut comparisons. Of these single shortest successful neighbors,1287 length <= original edge, 5 slightly longer (all had 2 residual edges, max squared length ratio ~1.0622). The exact one-edge repair theorem uses D, not an empirical short-distance claim.

As an additional exploratory control included in the same checker, compare the sum of the two selected lengths to2|e| exactly by squaring (subtract charges already-retained edges and deduplicate same edge). Across646 actual defective edge directions-pairs, none exceeded this threshold; maximum numeric ratio was <1.981. This finite sample suggests but does not prove a sharper **pairwise cost2** phenomenon, and remains open; in particular an individual direction may need length >|e| as the five actual exact examples show. The proven bound is 2M.
