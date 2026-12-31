# Type-level exact contraction and the explicit paid cap n(m−1)

This independent refinement of the earlier T8065 fixed-circle Euler compression proves another uniform bound, complementary to the newly proved additive O(n+m²) theorem. For any feasible ordinary fixed circular B5 relation H on n old vertices with m independent false-twin types (distinct open neighborhoods),
                            t_min(H) ≤ n(m−1)
when m≥2; if m≤1 the graph has no demands and price zero. The theorem is about true physical paid pairs, for arbitrary circular order, not an unrestricted feasibility decision. For larger m the explicit coefficient is useful; for n very large at fixed m use the additive bound. No B2/NP/Q2/Q7 research.

## 1. Prior exact geometry compression and what is changed

We use the earlier analytic T8065 fixed-embedding quadratic compression. Its standard monograph-based operations contract the two complementary productive SCCs in one spatial orbit, delete redundant comparison/mate arcs, contract exact equal source-bank or sink-bank hidden arcs, absorb a degree-one hidden literal at an old endpoint without old transit, and split arbitrary sign rotations back into physical matching rings. Its final planar Euler and path charging are exact for the circular disk.

The only new reduction needed is a substantial coarsening: contract an internal productive literal arc when its projected SOURCE TYPE SETS are equal, or its SINK TYPE SETS are equal, even if the actual individual old source/sink sets differ. False-twin symmetry certifies the newly allowed reach; this is not a physical old-terminal identification. All original old labels and their positions remain fixed.

Work after productive trimming and paired SCC contraction on an abstract physical signed carrier with two literal slots at each hidden spatial site. The old reach is exactly H, and a productive literal cannot reach its mate (otherwise an old prefix and its complement reversal yield self). This carrier abstraction and the later ring restoration are identical to T8065; structural old boundary edges are not compared. Comparison wires create both complementary literal arcs.

For a productive hidden literal p let A(p) and B(p) be its actual old sources and old sinks. Let S(p),T(p) be their type projections. S,T nonempty disjoint, because A×B consists of true old demands, whereas two old labels of one type are independent and self also forbidden. Complement interchanges S,T. Along p→q we have inclusions S(p)⊆S(q), T(q)⊆T(p). Crucially, every old label of a selected type has exactly the same demanded neighbors as any other label of that type (in particular within-type demand absent).

## 2. Type-level hidden contraction is safe

Let a productive hidden-hidden arc p→q be irredundant: no alternative directed p→q path remains (delete paired redundant comparisons first, as in T8065). Suppose S(p)=S(q) or T(p)=T(q). Add conceptual reverse q→p and simultaneously its complementary reverse bar p→bar q, then contract the two orientations to one paid spatial site (equivalently contract the actual comparison arc between the two hidden spatial sites). We prove that the old projected H remains exact. Original routes clearly retained.

First no path can exist in the original carrier from either p,q to either bar p,bar q, or in the reverse direction. Any such route, possibly joined with the original arc p→q or its complementary bar q→bar p, creates productive literal-to-own-mate reach. For example p→bar q extends to bar p; q→bar p can be prefixed by p, and the other cases are direct or complementary. The same applies to paths that leave those sites and re-enter. Adding the two reverse arcs cannot introduce communication between the two opposite merged slots: in a hypothetical first transition between them the segment between visits would use only original arcs outside the two new within-slot edges, contrary to the preceding observation.

Any newly possible old reach a→bar b therefore has a simple literal-path representative that uses exactly one of the newly added reverse arcs, never both opposite branches. There is at most one use of that arc by simple-path choice, and its remaining prefix/suffix are original. If it uses q→p, then original a can reach q and original p can reach bar b.

- If S(p)=S(q), there exists an original old a' of exactly the same type as a reaching p. Original a'→bar b is a demanded pair. If b had a's type this would be within-type or self, both excluded. Thus b has a different type and, by false-twin equality, a−b is likewise demanded.
- If T(p)=T(q), there exists an original old b' of exactly b's type reachable negatively from q. Original a→bar b' is demanded, and therefore a−b is demanded by the same property.

For a new path via the complementary reverse arc, apply the same argument with p,q mates and S/T interchanged. This establishes no false old reach including self. Importantly it need not preserve the **actual internal** old source sets (they can enlarge); only the exact old graph is required. Recompute type profiles after each operation.

Because the arc was irredundant, no outside vertex lies on an alternative directed p→q route; the new SCC created by adding q→p is just the pair of corresponding slots p,q, and similarly their mates, with no connected opposite states. Contracting the comparison returns a DAG on hidden slots. We may also always run the prior SCC step again if needed. The physical comparison is contracted inside the disk; no old labels identified or boundary moved. The resulting spatial vertex may have any rotation of the two signs, precisely as in T8065. Later ring restoration makes actual paid poles; we do not silently count a contracted multiblock sign vertex as one physical pair.

## 3. Termination and irreducibility properties

Repeat the earlier exact reductions (productive prune, paired SCC merge, redundant comparisons, degree-one arcs, old-incidence absorption, duplicate removal) with the new type-set contraction instead of only equal actual bank contraction. Each step decreases comparison count or hidden spatial count. All retain true old H, including self excluded. Type profiles recomputed from actual literal reach. Final simple physical carrier has DAG literal graph; every retained hidden literal has incoming and outgoing degree at least two. Degree-one reduction is still the earlier actual-neighbor rule: if unique incoming from hidden then actual source bank equal (hence type equal too), if unique incoming from old, absorb the hidden sign into that exact old slot preserving old purity. Unique outgoing analogous. No old-old merges; a temporarily arising direct old-old comparison is rehoused by an actual paid relay at the end.

Every remaining hidden-hidden arc p→q has strictly increasing S(p) and strictly decreasing T(p) in the set-inclusion order. Any directed path therefore visits at most m−1 hidden slots: the nonempty source-type set strictly grows along each interior arc and stays proper because the sink-type set is nonempty and disjoint. This replaces the preceding l−1 old-label path bound by the potentially much smaller m−1. There is no new planar assumption for this counting step.

## 4. Exact Euler and path argument with m instead of the number of old labels

For clarity recall the relevant mathematical steps from T8065. Consider one connected productive reduced carrier in the circular disk, with l≥3 old labels, h hidden spatial sites, E comparison edges. The earlier planar counting is unchanged by type labels.

At each hidden vertex v its incidence signs have an even number a(v)≥2 of cyclic sign changes; put S_extra=Σ(a(v)−2)≥0. A facial corner is a break when consecutive wires have the same pole sign. Each face has at least two breaks (zero gives a directed cycle, one gives a productive mate reach). With two breaks in a triangle one of its comparisons is redundant, so each triangle has three breaks. For the outer face all l distinct old terminals occur and each contributes a break. Summing all breaks and Euler, as in T8065, yields for X=2E−4h the circular bound
                    X≤4l−6−S_extra.
Here bridges counted twice in boundary walks, old pure incidences only, and old circle fixed. This prior exact estimate is not a new planar theorem in this packet.

Pair incoming and outgoing arcs greedily at each hidden literal, leaving a partition of all directed arcs into paths because final carrier is acyclic. Total number of paths is at most X: old starts plus hidden imbalance across each mate-pair, bounded by physical degree minus four. Each hidden site contributes at least four matched incoming/outgoing passages (two per sign). Let e0 be number of temporary direct old-old comparisons; each supplies two paths with zero hidden states. The new strict type-set path bound therefore gives
                     4h ≤ (X−2e0)(m−1).
The final physical reconstruction (ring of actual paid pairs for each sign-block pair, and one paid relay for each direct old-old comparison) uses exactly
                     t = h + S_extra/2 + e0.
It preserves all old positions and exact old reach, by the preceding T8065 proof. Consequently for m≥3
  t ≤ [(4l−6−S_extra−2e0)(m−1)]/4 + S_extra/2 + e0
    = (4l−6)(m−1)/4 + (3−m)S_extra/4 + (3−m)e0/2
    ≤ l(m−1).
The integer floor can be taken on the tighter first term. Components with l=2 reduce by the original Euler argument to one direct comparison (then one paid pair); isolated old labels cost zero. Combining disjoint component old labels proves t≤n(m−1) for m≥3. This uses the global m bound even where a component has fewer types; no unintended multiplication across components.

If m=2 and there is any demand, the active types form a full complete bipartite graph, whose previously proved exact all-order run price is ≤n/2 and in particular ≤n(m−1). If there are no demands price zero. For m≤1 no edges. Thus the stated explicit bound holds uniformly.

## 5. Combined context

Together with the newer additive O(n+m²) proof the natural scale is jointly sharp up to constants, whereas this independent n(m−1) estimate often has a better explicit coefficient for practical m comparable to n. The type-based contraction argument can also be inserted into other reductions whose retained hidden path depth was measured by old source/sink cardinality; its exact reach proof does not rely on an induced class having consecutive boundary order.

## 6. Independent exact native controls

The source is an adapted standalone rotation reduction from T8065, with the original old reachable pairs frozen, false-twin types computed from those exact old neighborhoods, and actual/typed source-sink sets separately recomputed on every iteration. The changed contraction rule uses equal type sets; native separately counts when actual source sets differ to ensure this is a genuine new reduction.

- 1,148 true input networks: 488 concrete complete-bipartite circular generic rational chord stocks, 480 independent signed tree carriers, 180 cyclic triangulated fan carriers. Original totals 14,123 contracted hidden sites, 39,799 comparisons; n≤48 old, original hidden≤62.
- 652 actual productive SCC contractions, 1,442 comparison prunes, 7,933 redundant comparisons, 782 equal-type A-bank contractions (292 of these strictly new: actual source sets not equal), 4,219 degree-old and 4,837 degree-hidden contractions, 538 duplicate/tautological deletions. Type-only contractions occur in 169 stocks. In this deterministic input/reduction order no separate B-bank-only contraction occurs; the symmetric B safety proof above is analytic.
- 21,075 intermediate exact old reach/rotation checks, 2,388,910 darts (each reciprocal and Euler-valid, boundary circle and old order checked).
- Final 2,987 contracted hidden sites, 550 extra equality-ring pairs, 3,837 temporary direct old replacements, total 7,374 actual matched pairs, 132,508 expanded physical rotation darts. All 42,052 unordered demanded reaches and every forbidden old diagonal/nonedge exactly preserved by independent literal BFS on the actual expanded poles. Verify strict type-bank growth and the refined m−1 path count for every final productive component; verify explicit price bound where m≥3 (m=2 dealt with exact previous run theorem).
- Native source includes a first stock in which one of the new type-only contractions is actually used, including its actual rotation, old labels and comparison records. Native experiments are verification of the modified constructive geometry and not evidence in place of the full proof.

All files frozen for independent root replay. Ordinary B5 only.
