# A1: Aspect-independent binary refinement of weighted event trees for exact filtered cosine certification without an eligible-row scan

2026-12-31. This is a mathematical index/certification theorem using the previous A1 weighted-event trees, quantized projection sidecars and pinned f32 outward adapter. It is not a claim of production TriviumDB integration, measured latency, or worst-case sublinear exact retrieval.

## 1. Inputs and binary geometric tree

Let the nonzero data directions be actual unit vectors indexed by stable distinct data IDs; the query is nonzero. Assume an already built rooted weighted event parent tree with each vertex's final weight W_v equal to its subtree label count and, for every parent v of child c, W_v≥2W_c. This is the previously proved weighted-event drop property: an active child is absorbed by a kept representative whose pre-event mass is at least its mass, and its mass is never changed afterward. All edges have known exact or conservatively outward upper bounds on true unit-direction chord distances. The original tree may have many children at one representative across disparate scales, so blindly expanding its full child list is not a bounded-degree query operation.

We replace it by a full binary tree with exactly one leaf for each original data label, O(n) nodes and depth at most 3 ceiling(log₂ n)+O(1), while retaining every original subtree as a contiguous leaf interval.

### Alphabetic weighted local grouping

At each original vertex v form an ordered block list of its own label (weight 1) and the final child subtrees (weights W_c). Any fixed child order may be used, including the previous event-arrival Euler order. Their total weight is W=W_v. For a block i of weight w_i, let p_i=(sum of preceding weights + w_i/2)/W and choose binary code length
\[
\ell_i=\lceil\log_2(W/w_i)\rceil+1.
\]
Take the binary code of the half-open dyadic interval of length 2^−ell_i containing p_i (at a dyadic boundary use its right interval). That length is at most w_i/(2W), so the interval's closure lies within the block's fractional interval. Distinct block interiors are disjoint and in order. Therefore the codes are prefix-free and alphabetic: no code interval can contain another, and their left-to-right order matches the block order. All codes can be constructed by integer arithmetic from the weights, using O(log n)-bit codewords.

Build their binary trie and suppress unary nodes. This yields an alphabetic full binary local grouping with each block at depth no greater than its code length, and with one fewer internal node than blocks. Substitute each child's recursively constructed binary subtree at its block leaf. The global leaf order is the original subtree Euler order. All original labels occur once; a finite full binary tree on n leaves has exactly 2n−1 nodes for n≥1.

For a root-to-label path through h original parent-child steps, each local code contributes at most log₂(W_parent/W_child)+2, followed by the own-label block cost at most log₂ W_last+2. The logarithms telescope to log₂ n, and h≤log₂ n by mass doubling. Hence total depth ≤3 log₂ n+2 (with integer ceilings harmless). Unary suppression can only shorten it. The final grouping is linear-sized, independent of data aspect ratio. A straightforward trie build may use O(n log n) transient code bits/arithmetic work after the given parent tree, and is distinct from the previously proved event-tree build cost.

### Real geometric radius at every group

Associate every new internal grouping node at original vertex v with the ACTUAL unit direction c_v of v as geometric center. The center need not be in that particular grouping subtree and need not satisfy the filter. It is a valid proxy center, not a candidate inserted into the subtree. For each child block c store a radius about c_v at most the known edge-distance upper bound d(c_v,c_c)+R_c, where R_c is a certified radius for its full child subtree about c_c. The own-label block has bound zero. A local binary grouping node takes the maximum of its constituent block bounds as R_N about c_v. For nodes substituted by child subtrees use their own centers and established radii; the parent still retains the conservative block bound computed about its center. Induction and the triangle inequality prove d(c_N,x)≤R_N for every leaf direction x below N. Radii can be safely clipped to 2 (the unit sphere's chord diameter). All such radius metadata and the center IDs use O(n) additional words; storing sidecar codes per center is a separate cost. No need to access every raw vector at query time to use a certified cluster radius.

## 2. Sharp real cap upper from a certified center cosine interval

For a unit query q and actual unit center c, suppose the query-time sidecar provides a conservative real cosine interval [l,u]⊂[-1,1] containing q·c, without reading the full center vector. In particular the earlier exact projection box, cap proxy, midpoint-plus-tail or exact tail-annulus hull gives such an interval. The corresponding metadata proxy vector need not be unit: the geometric center in the statement is still the actual hidden normalized data direction c, and the interval alone supplies information about that center.

Given every descendant direction x satisfies ||x−c||≤R≤2, put a=1−R²/2. Then c·x≥a. The maximum q·x on the full continuous unit spherical cap, for fixed s=q·c, is
\[
M_a(s)=
\begin{cases}
1,&s\ge a,\\
as+\sqrt{(1-a^2)(1-s^2)},&s<a.
\end{cases}
\]
For D≥2 this is sharp over the continuous cap, from decomposing query along c and the orthogonal complement or writing it as cos(max(0,arccos s−arccos a)). It is nondecreasing in s. It is a safe upper in D=1 as well. Therefore the real cap upper at unknown s∈[l,u] is M_a(u). Also every descendant has q·x≤q·c+R≤u+R by Cauchy-Schwarz. We may use
\[
U_{real}=\min\{1,u+R,M_a(u)\}
\]
as an inclusive cluster upper. Operations in the cap expression are evaluated exactly or outward; take the minimum of separately conservative upper bounds. If R≥2 replace the cap by the trivial 1. If R=0, all descendant directions equal the center; the bound reduces to u. No exact or approximate arithmetic on an unnormalized sidecar proxy is interpreted as the unit-center angle.

### Actual pinned f32 score guard

Use the earlier `A1-pinned-cosine-f32-outward-score-adapter` and its pinned literal source and arithmetic conditions (finite supported vectors, stated dimension/denominator guards, operation model). It proves bounded real-to-clamped-pre-cast score error E64(D). For the actual engine score at that pin, the conservative inclusive upper is
\[
U_N=RN32(\operatorname{clamp}_{[-1,1]}(U_{real}+E64(D))).
\]
Use exact ties-to-even conversion, canonical zero and any necessary outward brackets; an unsupported or stale metadata value cannot be used to reject. At a nonzero leaf, the own sidecar real lower endpoint similarly gives a certified inclusive lower score, and exact known singleton bounds do not require a full vector fetch. Actual scoring/fallback remains necessary for unresolved leaves. Nonfinite or unsupported scorer semantics are outside this theorem.

For any actual eligible descendant x with true engine score s_x,
\[
U_N-s_x\le (u-l)+2R+2E64(D)+2^{-24}.                 (1)
\]
Indeed U_real≤u+R and q·x≥q·c−R≥l−R; after widening by E64 each way and the two absolute RN32 rounding errors (≤2^−25 on [-1,1]) this gives (1). If the final arithmetic implementation uses extra outward slack beyond the displayed values, include that slack in (1). Computing the cap radical outward while also taking the exact separately safe u+R minimum can preserve the same bound; center outward slack is already included in u−l. The score bounds are about actual engine values, not a claim that real chord order and actual f32 score/ID order coincide.

## 3. Exact preindexed filter membership without scanning labels at query time

Each binary group is a contiguous Euler interval [lo_N,hi_N) of actual data labels. Assume an exact eligible set F provided by the predicate/filter layer, already represented as sorted Euler positions. This oracle is not obtained for free from an arbitrary SQL predicate.

For a fixed indexed F of size f, its sorted postings can be formed from explicit eligible IDs by mapping to stored Euler ranks and sorting in O(f log(f+1)) comparisons, or by scanning a given bitmap in O(n). Build one balanced segment tree over the f posting entries with their data IDs, storing active count and minimum active ID in each range, using O(f) build operations and words. For small f=0 handle emptiness directly. Given any Euler interval, two binary searches convert its endpoints to a posting-index subrange, and a segment range query returns the number and minimum ID of active eligible leaves, in O(log(f+1)) arithmetic/word operations. A bitmap with prefix rank is another membership-count option; a separate range-min structure is needed for exact tie keys.

If initial candidates have already been scored or the verifier later scores a leaf, exclude that eligible ID from the remaining range oracle by marking its posting inactive. Path-copying the immutable fixed-F segment tree updates count/min per removal in O(log(f+1)) operations and additional words, so the fixed base index need not be copied/scanned for each query. A query with a_0 initially known IDs and a later processed leaves uses O((a_0+a)log(f+1)) private path-copy words. Group upper keys may also use a static minimum ID over ALL group labels as a cheaper safe lower ID bound, including ineligible ones, but it is weaker on ties; exact remaining-eligible min is used below. Filter membership generation/maintenance itself is not charged as free, and geometry of excluded proxy centers need not change.

## 4. Best-first exact verification and score fetches

Order actual data keys by descending score and ascending stable ID. Begin with the root group(s) and any separately initialized exact candidate scores from the arbitrary-start graph, approximate rankwise set, or other source. Their correctness as individual scores is required; they need not be actual top-k. Keep a heap of the best k known exact keys. Use the posting oracle to skip groups with no still-unknown eligible labels. For a group N, take optimistic key (U_N, negative minimum eligible unknown ID); it is at least every one of its descendants' actual keys by inclusivity and tie order.

Repeatedly inspect the group with maximum optimistic key. If k scores are already known and that key cannot improve the known kth key, stop. Otherwise pop it. An internal group is replaced in the queue by its at most two nonempty unknown-eligible children. A leaf has its actual engine score fetched unless it already has a certified singleton score; then add that score/ID to the known exact heap. Cache each center's sidecar interval for the query, independently of group radius. The priority queue uses labels only as IDs, not physical candidate scores until required. Any upper-bound refinement by actual center fetch or other method would be optional and its separate score costs must be counted.

Correctness invariant: the open groups are disjoint Euler subtrees partitioning all still-unknown eligible labels. Initially true after excluding known IDs; replacing a group by its nonempty children preserves it, and processing a leaf removes exactly that label. Therefore at the stopping test every unknown actual key is no better than the known kth key, proving the exact sorted top-k result, including the exact output scores and ID ties. Handle k=0 and empty F trivially, and if k>f return all f exact ranked labels. This is an exact certification walk over hierarchical score upper bounds, not a claim of exact full retrieval merely from an approximate index.

## 5. Instance-sensitive metadata and raw read counts

Let theta be the true kth actual score for the nontrivial valid k, with its actual stable tie key. Every popped node has optimistic key at least the true kth key. If not all true winners are known, some unknown winner is in the open partition and has an upper key at least its true key, which is at least the kth key. The best pop is at least that good. If all winners are known, the stop test itself requires a better optimistic key for any further pop. Hence every popped node has U_N≥theta numerically.

Write
\[
\delta_N=(u_N-l_N)+2R_N+2E64(D)+2^{-24}
\]
including any extra rounding slack as in (1). Every unknown eligible leaf x in a popped node then has s_x≥theta−delta_N. At any depth the binary subtrees are disjoint, and every popped node has at least one unknown eligible leaf. Thus if delta_j is the maximum such certified error bound for the relevant nodes at depth j, the number of pops at that depth is at most the number of actual eligible labels with score at least theta−delta_j. One may use the individual node condition rather than the coarse max. This is a rigorous near-margin *node count* bound for an actual fixed tree and score intervals, not a distributional tail estimate.

If G nodes are generated for metadata upper calculations and I internal nodes are popped, then G≤1+2I for one root (add the finite number of roots for separate groups), even if a child turns out prunable. This is why binary tree refinement matters: a single unbalanced original representative with many child arrivals cannot create an unbounded metadata expansion. With a fixed preindexed filter the search has O(G log(n+1)) posting/priority queue operations plus score-upper computations; center intervals are computed once per distinct generated center (≤G), each via its chosen sidecar method, with one query norm preparation cost. Actual row-score reads are only nonsingleton popped leaves, plus the separately accounted initial or optional score fetches. The full-sidecar scan has been removed from the logical search, although in a worst case G can still be Θ(n).

As a useful conditional bound, suppose actual kth-to-next-loser score gap gamma>0 and from some depth d0 onward all nodes without a true winner have delta_N<gamma. No such node is popped below that depth. At most k disjoint nodes at each deeper level contain winners, whereas the number of shallower nodes is at most 2^{d0}−1. This gives O(2^{d0}+k log(n+1)) node generations and associated metadata work; if all losing leaf widths are smaller than the gap, no raw loser scores are fetched. This condition is on actual radius/metadata quality and actual gap, not a guarantee on arbitrary inputs or on a benchmark distribution.

The earlier independent near-cutoff read theorem also applies at leaves with their actual score intervals. A loser leaf fetched by best-first must have upper key strictly better than the true kth key (distinct IDs and the queue invariant), hence theta−s_x≤its actual inclusive score interval width. Metadata operations and exact scoring reads are different costs.

## 6. Coincident directions, zeros and scope

Distinct raw vectors can normalize to the same unit direction. Equal directions may be grouped at build with a weight equal to their label multiplicity, using one actual representative's real direction sidecar. For binary32 raw vectors, exact signed integer components on the 2^−149 lattice, divided by their common positive gcd, provide a canonical positive-ray direction representative (opposite ray signs remain distinct). The earlier weighted tree's parent mass doubling uses positive initial masses, so it applies to these nonzero direction classes. In local alphabetic grouping, the own-direction block has its label multiplicity, not weight 1; within that block use a balanced label tree of radius zero. The path logarithms telescope including the terminal multiplicity, so the same O(log n) depth and O(n) final node size follow. Distinct raw vectors' actual f32 scores are still bounded separately by the same real cosine interval and E64; coincident real directions are not assumed identical actual scores.

Actual raw zero vectors have no normalized direction. For the pinned supported zero-score convention, use a separate balanced subtree of zero labels with exact score interval [0,0], no spherical geometry. Run the same multi-root best-first queue against the nonzero direction hierarchy and that subtree; its leaf scores are known singletons. A zero query has all supported scorer outputs zero and needs only eligible ID tie order (no raw scoring); filter construction and ID order operations remain charged. Unsupported nonfinite inputs or a changed scorer convention are not silently handled by these deductions.

No product code has been changed. The hierarchy need not outperform an existing ANN on actual data; preparing, storing and maintaining the sidecar and filter indexes, computing query metadata and actual score reads all have distinct costs. The complete data geometry and predicate exactness are mandatory for claiming an exact top-k result. An incomplete external ANN candidate list by itself does not satisfy this condition.

## 7. Exact physical controls

Run `node replay.js` and compare `data.json`. The replay builds genuine weighted metric event trees from rational unit directions of actual integer raw binary32 vectors; squared chord comparisons use BigInt rationals, parent edge radii outward rational square-root bounds, and preweight drops are checked. It builds the alphabetic grouping from exact integer midpoint codes, verifies every dyadic code cell is within its block, checks final masses and every actual group ball containment, and confirms binary node count and depth. A persistent posting segment tree actually answers range count/min and deletions; direct eligible membership enumeration is only an independent audit. Query center bounds use actual quantized sidecars and the pinned widened operation sequence emulator, not a compiled Rust kernel.

116 physical banks contain 2,512 sites, 669 events, 2,396 drops, 4,908 binary nodes and 14,760 exact cluster cover checks. Maximum original parent depth 6, binary depth 8. There are 7,358 actual engine upper/tie checks, 6,658 popped-node margin controls and 630 depth-population controls. All exact filtered score/ID rankings match the exhaustive audit. The logical search generated 2,595 nonempty nodes, expanded 1,480 internal nodes, popped 807 leaves (803 nonsingleton raw reads, 4 singleton), with 61 initially known scores and 530 losing reads. There are 3,030 base-posting build nodes, 3,066 range queries, 868 removals and 4,482 persistent path copies, including empty-range queries; 28,338 binary-search rank comparisons. Ten banks had empty filters. An additional 30 mixed radius-zero duplicate-direction/zero-data banks verify 232 actual scale-varied finite f32 scores (including subnormal powers) and 91 zero-data scores, plus 66 zero-query row/ID checks.

Two adversarial families demonstrate the proper scope. With 16,32,64,128 actual distinct directions, one direction exactly +x and all others in a tight near−x planar cluster, sufficiently accurate two-coordinate boxes plus exact zero tail permit exactly 5 generated metadata nodes and zero raw score reads (winning score 1 is a certified singleton). With 12,24,48,96 distinct planar directions and an omitted-axis query, every true cosine score is zero, but the one-coordinate coarse sidecar cannot resolve them: the verifier generates 2n−1 nodes and reads all n raw scores. The bad case has fixed ambient dimension 3 and is not an opaque-score-only model; it uses actual finite raw vectors. It is a lower for the specified metadata/search, not all ANN data structures. Synthetic controls do not imply real-data throughput.

Archived assertions: 161,027. These are independent arithmetic controls, not the proof of the all-stock statements above.
