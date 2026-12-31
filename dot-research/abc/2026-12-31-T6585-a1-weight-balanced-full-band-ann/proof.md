# A1: linear implicit shared-band ANN with aspect-free logarithmic actual greedy hops

## 1. Result

For every finite distinct n-point Euclidean stock P in fixed dimension d≥2 and λ>1, there is an **implicit actual-label directed navigation graph** and a query-dependent subrow selection rule with:
* O_d(n α^{−d} log(2+1/α)) stored shared candidate records plus O(n) parent-tree metadata, where α=1−λ^{−2};
* O_d(α^{−d}(1+log((λ+1)/(λ−1)))) actual candidate distance evaluations per step when scanning the selected subrow;
* O_{d,λ}(log(n+1)) worst strict greedy moves to a λ-nearest answer from ANY start for EVERY actual real query, even when the selected candidate is only a multiplicative approximate minimum of the scanned row, rather than a true best neighbor.

The permitted approximation is **true squared distance ≤(1+α/10) times the scanned minimum true squared distance**. All choices within this factor, including ties, satisfy the analysis. At each bad source the returned candidate in fact strictly removes more than 3/4 of true squared excess. The stronger aspect-free hop proof, however, uses a distinct potential: changes of the TRUE nearest label's ancestor along a weight-balanced net tree. No knowledge of the true nearest label or distance is needed by the actual search.

For fixed d and λ, this gives linear implicit storage, O(log(n+1)) actual candidate distance evaluations over a query route, and O(log²(n+2)) scale/ancestor/pointer comparisons when each queried shared set is directly scanned. All constants can be large (not a claim for increasing dimension or λ approaching one at implementation-scale costs). These are real-arithmetic/graph complexity statements, not an empirical ANN benchmark. The graph's implied explicit edges may be much more numerous than its shared records; it does not contradict the previous sharp total explicit-edge lower for uniform one-step progress.

This improves the earlier linear implicit quantitative-portal result's O(log data aspect) hop statement by changing TWO parts of that construction: retain **ALL** radial-band net candidates instead of one directional closest portal, and use **weight-biased maximal nets** whose compressed parent chains have logarithmic length. We do not claim that the earlier arbitrary-parent or earliest-portal graph has this stronger path property, nor that this full-band graph inherits the earlier hereditary separator theorem. No ordinary spanner is used.

## 2. Weight-balanced nested nets

Set A=ceil(64/α); this notation is a portal parameter, not the geometric aspect of P. At sufficiently small integer j start with N_j=P and each label representing itself with integer weight 1. We construct nested N_{j+1}⊆N_j that are maximal subsets separated by strictly more than 2^{j+1}, with the following explicit priority. Sort the current labels by nonincreasing CURRENT weight (break ties by a fixed label order). Process in this order: select a label if it is farther than 2^{j+1} from all previously selected labels; otherwise omit it and assign its parent to one earlier selected label within 2^{j+1}. A selected surviving label is its own parent between these levels. This produces a maximal separated subset with the standard covering radius, and the chosen parent of an omitted label had weight at least that of the omitted label at the START of this stage. Weights are then updated SIMULTANEOUSLY: each surviving label receives its own old weight plus the old weights of all omitted labels assigned to it. It is important that comparisons at this selection stage use the same pre-update weights, not independently or retroactively changed cluster sizes.

For an original source x let c_j(x) be its ancestor label at level j under these fixed parent maps. It follows by induction that a label's weight is exactly the number of original leaves whose level-j ancestor it is; the clusters partition all n labels at every level. Surviving weights never decrease, and as usual the geometric covering bound is
    ||x−c_j(x)|| < 2^{j+1}.                             (1)
This is the telescoping sum of move lengths at levels up to j. Continue until the net is a singleton root (at a scale 2^j≥diam(P) this must happen), and extend its identity parent above that level and the full original net below the bottom.

For each label u that ultimately drops, record its first excluded level j_drop(u) and its actual selected parent p(u). Each such nonidentity parent edge occurs once only, and parent drop level is strictly larger because p(u) belongs to N_{j_drop(u)} while u does not. The surviving ultimate root has +∞ drop level. These n−1 edges form a rooted tree. The exact c_j(x) is its first ancestor (including x itself) with j_drop>j, as follows by composing the identity stages and then the nonidentity drop edge each time.

**Doubling lemma.** At the moment u drops, let m be its pre-stage weight. Its selected parent has pre-stage weight ≥m by weight ordering, and its updated weight after the stage is at least 2m, since it receives all u's represented leaves. That mass cannot be lost before the next parent drop: a surviving label's represented set only grows. Along the nonidentity compressed parent chain of ANY fixed original leaf x, each jump therefore at least doubles the mass carrying that leaf (the next drop pre-weight is at least the previous receiving weight). Starting at mass one and never exceeding the total n, this chain has at most floor(log_2 n) parent jumps. This is independent of the count of identity stages or the huge scale aspect. We may compute c_j(x) simply by walking this chain while the current label's drop level is ≤j, quoting O(log(n+1)) worst metadata operations and O(n) total drop-index/parent storage, even without a heavy-light data structure.

## 3. All-band shared target sets and linear implicit storage

For each actual node label c∈N_j, define the shared target record set
    T(c,j)={b∈N_j: (A−4)2^j≤||b−c||≤(2A+4)2^j}.
Retain **all** such labels, no angular cap or representative-nearest choice. The parameter satisfies A≥64>6. For any leaf x with c=c_j(x), every such b is distinct from x, because its distance from c exceeds the covering error (1). The implicit full row of x is the union of the shared T(c_j(x),j) over j; duplicates are ignored. We do not explicitly instantiate this graph. The query below examines just a small band-determined subset of these shared lists.

The storage charge is the same geometric drop accounting as the earlier quantitative shared-record theorem, but simpler without directional memberships. Let K=ceil(log_2(2A+4)). For any unordered pair of actual labels c,b that belongs to N_j and is a candidate at this level, its distance is ≤(2A+4)2^j≤2^{j+K}. They cannot both still belong to N_{j+K}, whose strict separation between different labels exceeds 2^{j+K}. Therefore at least one of them has finite drop time in [j+1,j+K]. Charge BOTH directed candidate records for this unordered pair at **this** scale to the earlier-drop endpoint (fixed tie order if both drop together). Each dropping label can be charged only at the K levels immediately before its drop. At a fixed j, each charged label's candidate partners lie in a ball of radius (2A+4)2^j, mutually separated by >2^j. Disjoint radius-2^{j−1} balls about the partners fit within a ball of radius (2A+4+1/2)2^j, giving at most (2(2A+4)+1)^d partners and at most twice that many directed records. Thus over all scales (including pairs admissible at more than one scale and all closed-band equalities),
    sum_{c,j}|T(c,j)| ≤ 2(n−1)K(2(2A+4)+1)^d
                     = O_d(n α^{−d} log(2+1/α)).
There is no dependence on the number of input-coordinate scale levels. The number of nonempty node-scale keys and nonempty global scale keys is bounded by this record count. Store only those nonempty keys and lists, and the compressed parent tree.

The conceptual construction can contain many empty/identity levels; the final representation never stores them. One can also logically skip all levels until the current net's minimum intersite distance first meets a new dyadic threshold (below it every node would survive identically); each such event removes at least one label. After the compressed nets have been chosen, a pair of original labels of fixed true length can satisfy the band at only a bounded number of consecutive dyadic levels, and its survival at any j is determined by its drop times. These facts make event-driven construction possible in principle, but we do NOT assert a particular efficient preprocessing bit-time or implement such skipping in the finite replay. Coordinate/scale words are counted in a fixed-dimensional real-arithmetic model.

## 4. Query rule uses only actual current distance, never unknown optimum

At query q, current x has actual distance d_x=||q−x||. If d_x=0, return x immediately. Otherwise form the closed interval
    [a,b]=[d_x(1−1/λ), d_x(1+1/λ)].
Scan only nonempty global scale keys j such that the closed envelope [A2^j,2A2^j] intersects [a,b]. This conservative closed test includes dyadic boundaries. Such keys number at most 2+ceil(log_2((λ+1)/(λ−1))), since only that many dyadic intervals with factor-two successive endpoints can meet a positive interval of the indicated ratio. Use two binary searches of the sorted nonempty global keys/radii; their endpoint tests are monotone. This avoids computing a real logarithm of extreme input-coordinate distances, or iterating over empty scales. For each such j, compute c_j(x) by the compressed chain and retrieve T(c_j(x),j) from the sparse records. Their union is the scanned candidate row C_x(q). Each individual set has O_d(A^d) labels by the same packing as §3, so direct scoring uses O_d(A^d [1+log((λ+1)/(λ−1))]) true distance evaluations; fixed d,λ gives a constant. Ancestor and record-key lookups cost O(log(n+1)) each at fixed parameters.

Choose any v∈C_x(q) satisfying the actual row approximation
    ||q−v|| ≤ κ min_{y∈C_x(q)}||q−y||,
    κ=sqrt(1+α/10).
An exact scan always supplies one; one can also query each shared list with this approximation factor and take the best true returned distance to obtain the same factor over the union. This permits approximate minima, rather than assuming an approximation oracle returns the exact best. Always compare the candidate's TRUE distance to d_x; move only if strictly smaller. If the scan is empty or no returned candidate strictly improves, stop at x. It will follow below that this is safe: at bad x the scanned row is nonempty and EVERY permitted approximate candidate strictly improves. To guarantee a uniform query stopping time without knowing the optimum, impose the fixed horizon of 1+floor(log_2 n) strict moves and return the current label if not stopped earlier.

## 5. True physical candidate at the correct scale; strict slack and excess contraction

Fix ANY real q and choose a true nearest label p once for the proof (arbitrary tie choice), r=||q−p||. Suppose current x is bad, d=d_x>λr. Then p≠x and L=||p−x|| is positive, with
    d(1−1/λ)<L<d(1+1/λ)<2d.
Let j=j(x,p) be the integer with A2^j≤L<2A2^j. Write c=c_j(x), b=c_j(p). By (1),
    | ||b−c||−L | <4·2^j.
Thus b≠c and b is in T(c,j), because its true distance from c lies in the specified closed band. Since L lies strictly inside the query-distance band, j is a scanned key (its target set is nonempty). Therefore
    min_{y∈C_x(q)} ||q−y|| ≤ ||q−b||
                           ≤ r+||p−b||
                           < r+2^{j+1} ≤ r+4d/A.     (2)
This bound uses the full band candidate b itself, not the earliest or nearest-direction representative. It also applies when r=0.

The constants leave a strict multiplicative slack. We have λ^{-1}=sqrt(1−α)≤1−α/2 and κ=sqrt(1+α/10)≤1+α/20<21/20. Since A≥64/α,
    κ(1/λ+4/A)
       ≤(1+α/20)(1−α/2+α/16)
       =(1+α/20)(1−7α/16) <1.                         (3)
For any permitted approximate minimum v, (2) gives ||q−v||≤κ||q−b||<κ(r+4d/A)<d by (3). Thus at a bad source every allowed candidate strictly improves; no empty or nonimproving stop can happen there. This is uniform over all ties and actual q.

Indeed there is a strong excess reduction. Write G=d²−r²>αd². By (2),
    ||q−v||² < (1+α/10)(r+4d/A)²
      ≤ (1+α/10)[r²+(8/A+16/A²)d²].
Hence
    d²−||q−v||²
     > G − [(α/10)+(1+α/10)(8/A+16/A²)] d²
     > G − (α/4)d²
     > (3/4)G.                                        (4)
For the middle strict bound, 0<α<1 and A≥64/α imply 8/A≤α/8 and 16/A²≤α/256, so the bracket divided by α is at most 1/10 + (11/10)(1/8+1/256) <1/4. This is a true uniform quantitative contraction with a robust approximation allowance. But contraction by itself might give a hop bound depending on coordinate aspect; the following charge removes that requirement.

## 6. Consecutive bad sources strictly descend the TRUE nearest label's compressed ancestor chain

Consider one permitted move x→y with BOTH sources still bad for the same fixed q and same true nearest p. Let d_x=d, d_y=||q−y||, scales j=j(x,p), j'=j(y,p). Equation (2) for the preceding move gives
    λr < d_y ≤ κ||q−c_j(p)|| < κ(r+4d_x/A).
For α near zero we need a quantitative lower gap between λ and κ, not a fixed numerical λ assumption. Since λ=(1−α)^{-1/2}≥1+α/2 and κ≤1+α/20,
    λ−κ ≥ 9α/20.
Rearranging the previous inequality and using A≥64/α,
    r/d_x < 4κ/[A(λ−κ)]
           ≤ (4·(21/20))/(64·9/20)=7/48 < 1/6.
Consequently
    d_y/d_x < κ(1/6+4/A)
             ≤(21/20)(1/6+1/16) =231/960 <1/4.
Thus with L_x=||p−x|| and L_y=||p−y||,
    L_y≤d_y+r <(1/4+1/6)d_x=5d_x/12,
    L_x≥d_x−r>5d_x/6.
So L_y<L_x/2 and the dyadic chosen scale satisfies j'<j. These inequalities include r=0; no division by r occurs.

Now suppose, toward contradiction, that the actual nearest label has the SAME ancestor at those two scales:
    b=c_j(p)=c_{j'}(p).
Because this b was a scanned candidate of the PRECEDING x row, the approximate best rule gives d_y≤κ||q−b||. Yet at the new smaller scale j' ancestor covering (1) gives
    ||q−b||≤r+||p−b||<r+2^{j'+1}≤r+4d_y/A.
As y is also bad, r<d_y/λ, hence
    d_y ≤ κ||q−b|| < κ(1/λ+4/A)d_y < d_y
by (3), impossible. Therefore c_{j'}(p)≠c_j(p).

This uses the true approximate factor at the first move, not a claim that y itself is a nearest ancestor or that the path follows a particular selected representative. It is valid for ANY qualifying candidate y, including arbitrary approximate-min ties. It fixes one true nearest p across the entire route, even when several labels are globally tied; the candidate existence proof applies to that same chosen p at every bad source.

As long as the path stays bad, each consecutive move strictly reduces the chosen scale and changes p's actual ancestor. In a nested hierarchy these ancestors, read in decreasing scale, can only traverse the fixed compressed parent chain of the fixed leaf p in reverse order. By §2 it has at most floor(log_2 n) nonidentity changes. Thus there can be at most floor(log_2 n) consecutive **bad-to-bad** moves; at most one further move takes the source to a good label. A path cannot have more than 1+floor(log_2 n) strict moves while retaining only bad initial sources. Once any label is λ-good, later strict improvements remain λ-good. A nonimproving/empty stop is also good by §5. The prescribed horizon therefore returns a λ-good label from an arbitrary start, with no query dependence of the horizon, and truly no coordinate-aspect factor. This is the aspect-free proof; (4) alone does not establish it.

## 7. Overall bounds and exact scope

For fixed d and λ:
* final storage O(n) actual point records, drop-parent metadata and shared candidate-list records, with explicit parameter dependence in §3; the expanded row graph may have many more arcs and need not have bounded maximum degree;
* each physical strict move needs only the query-band candidate sets and their true scores. Direct scoring gives O(1) actual label distances per move, and only O(log(n+2)) metadata comparisons (global scale keys, weighted ancestor and sparse node list lookups). Computing current score is included as one additional distance evaluation if not cached;
* the fixed horizon O(log(n+2)) yields total O(log(n+2)) evaluations of true query-to-candidate distances and O(log²(n+2)) metadata/comparison time in a fixed-dimensional real-arithmetic word/predicate model. The approximation allowance is optional; exact scoring within the constant-size lists is already a valid way to implement the stated evaluation bound. If a different approximate per-set index is used, the path proof still holds at the stated factor, but its computational cost must be accounted for separately.

Parameter dependence in λ,d includes A^d≈α^{-d} and potentially large constants. No claim of polynomial bit complexity, cheap precomputation, high-dimensional practical scalability, or empirical superiority to global ANN data structures is made. We also do not claim novelty over all navigating-net/index literature; the project contribution here is the explicit all-real-query arbitrary-start STRICT physical navigation theorem, true approximate-neighbor choices, shared actual-label storage, and the particular weight-balanced nearest-ancestor charging proof.

## 8. Independent real-geometry controls

The standalone replay constructs nine actual integer stocks in dimensions 2–5, including regular plane grid, arbitrary spread, λ²=1000001/1000000 close-to-one case, near clusters, an extremely high-aspect stock with a coordinate of scale 2^640, and a special 64-label binary hierarchical actual line stock with widely separated powers of 256. The latter is deliberately chosen to give a full SIX-drop compressed parent chain, achieving the log_2 n bound, not merely one or two trivial drops.

At every selection stage it certifies the pre-stage priority inequality for each removed label and the true post-stage mass doubling; independently recounts actual leaf membership for every stored conceptual net node and checks its weight, actual separation and parent/drop-level ordering. For every original leaf it checks the complete compressed path's consecutive mass inequalities and logarithmic jump bound, and compares direct compressed ancestor lookup against the full conceptual parent hierarchy at every represented scale. It certifies all radial-band candidate pair charges to the earlier-drop label and validates per-drop scale counts, explicit portal record counts, and actual availability of the nearest label's same-layer ancestor for every ordered distinct original pair.

For genuine rational query points and every starting original x, independently computes actual squared distances to all original labels. Its binary-search range lookup is compared against direct enumeration of all nonempty scale keys using exact squared rational radial inequalities. Every true bad source is tested for inclusion of its true nearest ancestor b in the selected candidate union and every returned-eligible label satisfying the exact squared approximation factor is tested for strict improvement >3G/4. For every qualifying **bad-to-bad** transition, it verifies actual 36r²<d_x² and 16d_y²<d_x², actual 4L_y²<L_x², j'<j, and both true score inequalities
    d_y²≤κ²||q−c_j(p)||²,
    κ²||q−c_{j'}(p)||²<d_y².
Thus a common ancestor would be impossible, and the code separately verifies the distinct ancestor and correct reversed order on p's compressed chain. It computes full dynamic-programming longest consecutive bad-path length over ALL approximate-min choices, not just one selected route, for these true-query controls. Every good source/nonimproving candidate condition used in testing is compatible with stopping; strict improvement preserves goodness.

Native exact stats:
{
  "asserts": 409883,
  "banks": 9,
  "sites": 262,
  "levels": 1074,
  "netNodes": 9044,
  "netChecks": 84707,
  "dropEdges": 253,
  "weightChecks": 253,
  "clusterMassChecks": 9044,
  "doublingChains": 262,
  "ancestorChecks": 29423,
  "ancestorJumps": 106235,
  "portalRecords": 3782,
  "portalNodes": 1125,
  "nonemptyScales": 111,
  "chargedPairs": 3782,
  "chargedScales": 893,
  "explicitArcs": 5029,
  "pairCandidateChecks": 9356,
  "queryControls": 1342,
  "queryRows": 41058,
  "bandBisections": 280458,
  "bandMatches": 40768,
  "scaleLookups": 117074,
  "probes": 276667,
  "badRows": 27703,
  "approxCandidates": 29868,
  "qualifyingBadChoices": 29868,
  "badToBad": 6846,
  "scaleDecreases": 6846,
  "ancestorChanges": 6846,
  "smallRChecks": 6846,
  "strongExcessChecks": 29868,
  "goodStops": 10402,
  "maxBadH": 3,
  "chainChargeTransitions": 6846,
  "ancestorContradictionChecks": 6846
}

In the binaryClusters stock n=64, the actual compressed chain depth reaches 6, and the sampled all-choices route bank includes 4,736 true bad-to-bad transitions with exact ancestor-change certificates; sampled longest bad route has 3 moves, within the theoretical limit 7. Its levels need not be near-uniform physically. In deepAspect the conceptual hierarchy has 654 levels but max actual drop chain only 4; in sharedLine, 183 levels and 26 nonempty scale keys encode 1,242 explicit arcs with 628 shared candidate records, and sampled bad-route length at most 2. These are finite mathematical controls, not runtime benchmark measurements. The algebraic proof handles all real queries and arbitrary untested input stocks; no claim that the finite controls sample every possible query in high dimensions is used.
