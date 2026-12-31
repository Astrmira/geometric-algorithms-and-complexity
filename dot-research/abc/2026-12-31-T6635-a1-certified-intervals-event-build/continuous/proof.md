# A1: continuous event-scale weight-balanced ANN with aspect-free preprocessing and one interval per candidate pair

## 1. Result

For every finite distinct Euclidean stock P of n labels in fixed dimension d≥2 and every fixed λ>1, let α=1−λ^{−2}. We construct, in O_{d,λ}(n³) worst real-arithmetic time by an explicit naive algorithm, a shared implicit navigation graph with O_d(n α^{−d}) actual candidate interval records plus O(n) weighted-parent metadata. All bounds are independent of coordinate aspect and do not depend on how many powers-of-two scales separate the closest pair and the diameter.

For any real query q and any original starting label, the query rule below needs O(log(n+2)) strict moves to a true λ-nearest label, even when each scan's returned candidate is only an actual multiplicative approximate minimum of ordinary distance by factor κ=sqrt(1+α/10). Each move scans O_d(α^{−d}[1+log((λ+1)/(λ−1))]) actual candidate distances, and uses O_{d,λ}(log(n+1)) interval/ancestor index comparisons. Thus for fixed d,λ the full route has O(log n) true candidate-distance evaluations and O(log² n) metadata/predicate operations in a real-arithmetic model, as in the prior weight-balanced dyadic full-band theorem. All scores, moves and ties are physical original labels. In addition, this version has **continuous event radii, at most n−1 nonidentity net events, one live interval per ordered candidate pair, no global dyadic exponent extraction, and a completely aspect-independent finite preprocessing algorithm**. The sharper record bound removes the prior logarithmic λ-dependent charging factor.

This complements the dyadic weight-balanced full-band graph and its direct-row-after-first optimization; this continuous version uses query-local scales, so we do not inherit the dyadic direct-row lemma about EVERY subsequent scan level being ≤the preceding generating level. We retain the genuine logarithmic bad-route charge by the same fixed nearest label's compressed ancestor chain. No product benchmark, growing-dimension bound, bit-complexity bound, high-dimensional practicality guarantee, or claim of literature-wide novelty is made. The explicit O(n³) build is an existence/straightforward algorithmic bound, not a production-quality implementation time.

## 2. Continuous net event hierarchy

Use A=64/α (or any A≥64/α, including its integer ceiling); κ=sqrt(1+α/10). Let t_0=0, N_0=P, and assign original label weights 1. At each positive event step, provided |N_i|≥2, let
    δ_i=min{||u−v||:u,v∈N_i, u≠v},
    t_{i+1}=max{2t_i,δ_i}.                              (1)
The current net has pair separation strictly greater than t_i, so δ_i>t_i. Form N_{i+1} by scanning N_i in nonincreasing order of its CURRENT pre-stage cluster weights (fixed label order for ties). Include a label iff its distance from every previously included label is strictly greater than t_{i+1}; otherwise omit it and assign as parent an earlier included label within t_{i+1}. Retained labels use the identity parent. Update parent weights simultaneously after the stage by the sum of all assigned old weights. This is exactly the priority mechanism of the prior weighted net construction.

Every event removes at least one label: t_{i+1}≥δ_i makes at least one distinct pair conflict, and if all labels were retained the selected set would not be separated by >t_{i+1}. Hence after at most n−1 events there is a singleton root, and all positive event scales grow by a factor at least two. Weights count exactly original leaf clusters; a dropped label had pre-event weight m, its assigned earlier selected parent pre-event weight ≥m, and the updated parent receives at least 2m. While a label survives, it never loses cluster mass. Consequently the nonidentity parent chain of any original leaf has at most floor(log_2 n) edges, as proved in the dyadic weighted theorem by mass doubling at every actual drop. Record one parent and real radius T_drop for each nonroot label, with strict parent drop increase; the root has T_drop=+∞. There are n original labels and n−1 compressed edges.

For EVERY continuous real scale s>0, define its live net N(s)=N_i when
    t_i≤s<t_{i+1},
and the root singleton from the final event onward. In particular EVENT EQUALITY uses the NEW net, not the one just removed. Then a label is live exactly when s<T_drop (root always live). Define c_s(x) to be the first compressed parent ancestor of original leaf x whose drop radius exceeds s. Thus x itself is its ancestor if still live. This is exactly composition of actual parent maps through all events up to scale s.

We need two bounds that hold for arbitrary s, INCLUDING intervals with very large jumps:

**Separation:** For any non-singleton N(s)=N_i and s∈[t_i,t_{i+1}), we have pair separation >s/2. If t_{i+1}=δ_i≥2t_i, then δ_i=t_{i+1}>s, stronger. Otherwise t_{i+1}=2t_i and δ_i>t_i>s/2. At an event equality s=t_i>0 the NEW net is separated strictly by >t_i, also stronger. For 0<s<t_1=δ_0, the original stock has separation δ_0>s. Thus the bound holds throughout the gap, not just at event scales. In particular it remains valid when consecutive events differ by an arbitrarily huge factor.

**Ancestor covering:** If s<t_1 the ancestor is x itself. Otherwise, for t_i≤s<t_{i+1}, all nonidentity ancestor displacements up to this point have length ≤their positive event radii, whose finite geometric sum is <2t_i≤2s. Therefore
    ||x−c_s(x)|| <2s.                                (2)
At exact event equality this includes the new event edge and still remains a strict bound by the finite doubling series. With the final singleton, the same finite sum works for all larger s. We do not require point counts or radii to shrink in a uniform coordinate hierarchy, only event separation and the mass-biased priority.

## 3. Shared continuous radial-band intervals and sharper record count

For source net label c at any scale s>0, its shared target set is
    T(c,s)={b∈N(s)\{c}: (A−4)s ≤||b−c||≤(2A+4)s}.
Both c and b must be live at s. For each unordered pair of distinct original labels c,b with L=||c−b||, define:
    I(c,b)=[L/(2A+4), L/(A−4)] ∩ {s>0:s<min(T_drop(c),T_drop(b))}.
This is either empty or a SINGLE interval with a closed lower endpoint and a closed or open upper endpoint. If the upper endpoint equals either earlier drop, it is open, because the dropped label is not live at that event; if the untruncated band ends strictly before that drop, it is closed. Store the nonempty interval once in each ordered source's interval list (or share its endpoint record with two source pointers). This represents all continuous scales simultaneously. No interval is fragmented by other net events because live status is monotone and tested only for these two original labels.

There is a simpler, sharper charging bound than the previous per-drop-scale accounting. For each unordered pair with I(c,b) nonempty, charge it to the earlier-drop endpoint u (fixed label order if both drop at the same event) and put T=T_drop(u)>0. The charged other endpoint w also survives every scale s<T. Since both were live at some admissible s<T,
    L ≤ (2A+4)s < (2A+4)T.
Now for a FIXED dropping u, consider **all** partners w charged to it, no matter at which scales the pair was actually admissible. All are live in the SAME N(T/2) (because T/2<T), which by §2 has pairwise separation > (T/2)/2=T/4. This uses the continuous gap separation lemma; it does not assume there was an actual event near T/2. All charged partners lie in B(u,(2A+4)T). Packing disjoint radius-T/8 balls about them shows at most
    (8(2A+4)+1)^d
partners. Charge each unordered pair once only, multiply by two for ordered interval records, and sum over the n−1 finite drops. Thus total interval volume is O_d(n A^d)=O_d(n α^{−d}), with NO additional log(1/α) factor or aspect factor. A pair between two infinite-drop roots is impossible (there is exactly one root).

At each fixed live scale s, the same separation >s/2 in N(s) and band maximum (2A+4)s imply |T(c,s)|=O_d(A^d), by constant-radius packing after rescaling. This controls the actual number of target scores evaluated, even if a label's full interval list contains far more records across all scales.

### Independent sharpened bound for the earlier dyadic construction

The previous weight-balanced dyadic full-band theorem also admits O_d(n A^d) records, replacing its conservative O_d(n A^d log(A+2)) accounting. Charge each unordered pair c,b that is admissible at ANY integer j to its earlier finite drop index k=T_drop(u) (integer level). Both labels survive the SAME N_{k−1}, whose separation is >2^{k−1}; candidate scale always satisfies j<k, so the partner distance L≤(2A+4)2^j≤(2A+4)2^{k−1}. All charged partners of one label thus lie in a radius-(2A+4)2^{k−1} ball in this ONE net, giving O_d(A^d) partners. For the same pair, admissible 2^j lie in [L/(2A+4),L/(A−4)], whose endpoint ratio (2A+4)/(A−4)<4 for A≥64. Hence at most TWO dyadic levels can satisfy the band, even with both endpoints closed. There are therefore at most four ordered node-scale records per unordered pair; the O_d(n A^d) bound follows, without changing any geometric progress/hop proof. For the earlier directional portal variant, choose ε-separated global cap centers as in its proof: each actual candidate direction occurs in ≤3^d caps, multiplying by only a dimension constant. This sharper record estimate consequently applies there as well. It is distinct from the max outdegree exponent of the earliest-portal λ-sink graph.

The continuous variant has an especially clean storage accounting because the pair appears in exactly one possibly empty scale interval, rather than any dyadic repetitions.

## 4. Deterministic interval stabbing structure

Use squared scale z=s²>0 throughout the implementation. Each candidate interval just described has squared endpoints
    lo=L²/(2A+4)²,
    hi=min{L²/(A−4)², earliest_drop_radius²}.
It is nonempty iff lo is strictly less than the earliest-drop-radius squared (with the upper band endpoint always strictly larger than lo before clipping). The upper endpoint is closed iff the band upper endpoint is strictly below the earliest drop; otherwise open. No square root computation is needed to compare these records. Store one such real endpoint pair and its flag/target per ordered source.

Build an ordinary centered interval tree for each c's list of k records. We give the exact tie convention to handle event equality. Choose a median m among the 2k real endpoint values. Put an interval in the center bucket if its **closed hull** spans m, including records whose upper endpoint equals m but is open. Send intervals with upper<m to the left child and those with lower>m to the right child. Each child contains at most half the intervals (its two endpoints are both strictly on one side of the median); the center is nonempty. Store the center bucket twice, once sorted by lower endpoints ascending, once by upper endpoints descending with closed endpoints before open at equality. A query z<m reports the prefix of center intervals with lower≤z (all upper endpoints are ≥m>z), then descends left. A query z>m reports the prefix with upper>z or upper=z closed, then descends right (all lower≤m<z). At z=m do the same upper test and stop, since neither child contains m. This excludes open-right equality correctly, without a potential recursion imbalance caused by a mass of open intervals ending at the median.

Every interval enters exactly one center bucket. The tree depth is O(log(k+1)), its space O(k), and query reporting is one branch of the tree plus the listed prefixes, costing O(log(k+1)+output). Naively sorting endpoints and center lists at each balanced level gives O(k log²(k+1)) real comparison preprocessing, more than sufficient here. This is a full finite-data-structure construction, including event equality; we do not need a sophisticated dynamic range-tree black box.

## 5. Aspect-free preprocessing time

Represent event radii by t_i². With a current set of m labels, calculate minimum true pair **squared** distance δ_i² by scanning all pairs (O_d(m²) arithmetic), choose t_{i+1}²=max(4 t_i²,δ_i²), sort the current weights in O(m log m), and perform the weighted maximal selection by scanning previously selected labels with actual distance squared comparisons (O_d(m²)). Update weights and record drop-parent edges for all omitted labels. There are ≤n−1 actual events, each removing at least one label, so O_d(n³) arithmetic suffices even with the simplest pairwise loops. No iteration over empty intermediate dyadic levels occurs, and no operation takes a logarithm of a coordinate distance or extracts a dyadic exponent. Keeping the current active list, weights and final parent metadata is enough; the geometric proof does not require storing all previous event nets.

After the event tree is built, enumerate all unordered original pairs once, compute L² and earliest drop², and test the interval endpoints of §4. Retain exactly the nonempty records. This costs O_d(n²) arithmetic operations and uses the just-proved O_d(n α^{-d}) final volume. Build the centered interval trees. If k_c denotes the record count for label c, ∑k_c=O_d(n α^{-d}) and ≤n(n−1) trivially; total naive tree preprocessing O(∑k_c log²(k_c+1)) fits O_{d,λ}(n³) and final stored tree space O(∑k_c). Plus O(n) compressed net metadata. Therefore the desired index has explicit aspect-independent finite construction time in a real-arithmetic model, unlike materializing an arbitrary sequence of all dyadic scales. This intentionally cubic construction is only an existence/theoretical implementation baseline; it is not offered as efficient practical preprocessing.

## 6. Query-local doubling scales (no global scale keys)

At current x with true d_x=||q−x||, if d_x=0 return it. Set a=d_x(1−1/λ)>0 and b=d_x(1+1/λ). Generate a short list of LOCAL scales
    s_i=(a/A)2^i, i≥0, included while s_i≤ b/A.
Equivalently start from squared scale d_x²(1−1/λ)²/A² and multiply by FOUR until exceeding d_x²(1+1/λ)²/A². This needs only arithmetic on the current actual distance and fixed λ, not extraction of global dyadic floor or any unknown nearest radius r. Number of local scales is at most 1+floor(log_2((λ+1)/(λ−1))), with endpoint conservatism harmless. For each local s_i, find c_{s_i}(x) by the O(log n) compressed ancestor chain, and obtain T(c_{s_i}(x),s_i) by its squared interval stabbing query. The scanned row is the union of those actual target labels.

For any L with a≤L≤b, this local sequence contains some s with
    A s≤L<2A s,
since it starts at a/A and doubles until b/A (take the greatest generated scale ≤L/A). This is the required coverage without a global scale grid. Each returned portal set has O_d(A^d) actual labels; exact scan costs O_d(A^d) actual distances per local scale. Choose any candidate v whose true distance is ≤κ times the scanned minimum, κ=sqrt(1+α/10); a direct exact minimum scan is one valid implementation. Check TRUE strict improvement before moving, otherwise stop. If the scan is empty, stop. Use the same fixed horizon 1+floor(log_2 n) actual moves. The proof below shows no such stop can be bad. In particular the rule need not determine the true nearest label or true goodness to locate scales or terminate safely.

## 7. All-query progress, approximation margin and aspect-free nearest-ancestor charge

Fix any real q and a true nearest p (any tie choice, fixed throughout the proof), r=||q−p||. At bad x (d_x>λr), let L=||p−x||. Then the triangle inequalities give a<L<b<2d_x with a,b as above. Its local covering scale s_x selected by the proof satisfies A s_x≤L<2A s_x, and is queried. Let c=c_{s_x}(x), b_x=c_{s_x}(p). By (2), the true distance of b_x from c differs from L by <4s_x, so b_x≠c and b_x∈T(c,s_x). The scan includes b_x, and
    dist(q,b_x)≤r+||p−b_x|| < r+2s_x ≤ r+4d_x/A.
This repeats the actual candidate guarantee without any directional discretization. With κ=sqrt(1+α/10)≤1+α/20<21/20, λ^{-1}=sqrt(1−α)≤1−α/2, A≥64/α give
    κ(1/λ+4/A) ≤(1+α/20)(1−7α/16)<1.
Thus every qualifying approximate candidate at a bad x strictly improves. Writing G=d_x²−r²>αd_x², the same expansion as before yields
    d_x²−||q−v||²
       > G−[(α/10)+(1+α/10)(8/A+16/A²)] d_x²
       > (3/4)G,
since the bracket divided by α is ≤1/10+(11/10)(1/8+1/256)<1/4. This is genuine uniform true-excess progress even for approximate minima.

To bound the number of moves without aspect, suppose the next actual source y is ALSO bad. Since
    λr<d_y≤κ||q−b_x||<κ(r+4d_x/A)
and λ−κ≥9α/20 (use λ≥1+α/2), the same fixed-constant calculation gives
    r/d_x<7/48<1/6,   d_y/d_x<231/960<1/4.
Consequently L_y=||p−y||≤d_y+r<5d_x/12 and L_x=||p−x||≥d_x−r>5d_x/6, so L_y<L_x/2. At y, its locally chosen proof scale s_y, which need not belong to any common global scale grid with x, satisfies
    s_y≤L_y/A<L_x/(2A)<s_x.
The last inequality uses L_x<2A s_x. This is why the scale monotonicity is valid even though the two query-local doubling lists may have wholly different origins.

If c_{s_y}(p) were the SAME actual label as b_x=c_{s_x}(p), then that label was a candidate at x's scan and the true factor inequality gives d_y≤κ||q−b_x||. At s_y its covering bound is <2s_y, so
    d_y≤κ||q−b_x||<κ(r+4d_y/A)
                       <κ(1/λ+4/A)d_y<d_y,
contradiction. Therefore every bad→bad qualifying move has a strictly smaller real proof scale and a strictly different ancestor label of the fixed true p. Continuous ancestors follow a single compressed parent chain as scale varies; traversing it toward smaller scales, each such change consumes at least one nonidentity drop of p. The mass-doubling lemma in §2 bounds their number by floor(log_2 n). Thus at most 1+floor(log_2 n) actual strict moves suffice to reach a λ-good label from every start; a nonimproving/empty stop cannot be bad, and once good any strict move remains good. This also covers r=0 (exact target), arbitrary nearest-label ties, event/interval endpoint equalities, and ANY approximate candidate satisfying the factor. The actual algorithm never needed p,r,L or s_x; these are solely proof witnesses.

## 8. Independent exact real controls

The standalone continuous-event replay uses nine actual integral stocks (262 original labels) in dimensions 2–5, including regular plane grids, irregular data, λ=1000001/1000000, spread scales, shared source clusters, a 2^640 aspect coordinate, and a 64-label real binary hierarchical line whose actual compressed parent chain reaches six nonidentity drops. It:
* builds actual squared event radii by equation (1), checks each removes a label, doubles radius, validates current/gap pair separation and actual parent priorities, independently recounts original cluster membership and mass, and verifies all event-equality drops, covering bounds at events and intermediate scales, and every compressed mass-doubling chain;
* constructs each true pair interval exactly from squared endpoint formulas with correct open/closed upper flag, verifies every charged pair's earlier-drop common net packing at s=T/2 (using squared separation >T²/16), and builds the centered interval tree with median partition balance checks;
* tests every stored interval's exact lower and upper endpoints (including actual open drop equality), all node lists versus brute live-and-band at event/gap states, and every ordered original source/target pair's ancestor candidate at an admissible local scale. The real query tests compare every interval-tree answer with the actual live-and-band set, not merely a procedural target count;
* for every physical integer/homogeneous rational test query and all original starting labels, constructs locally doubled squared scale lists without dyadic floors, tests true nearest ancestor inclusion and EVERY qualifying approximate-min label for true excess >3G/4. For every still-bad move, checks both score inequalities corresponding to the same-ancestor contradiction, strict true distance-scale shrink, physical smaller local scale, changed true-nearest ancestor in reverse compressed-chain order, and the DP longest bad run over all qualifying approximate choices ≤nearest-chain length.

Relevant exact native counts:
{
  "asserts": 739789,
  "banks": 9,
  "sites": 262,
  "events": 110,
  "activeNodes": 1550,
  "minPairChecks": 15124,
  "priorityChecks": 253,
  "eventMassChecks": 1550,
  "dropEdges": 253,
  "chainChecks": 262,
  "eventSeparationChecks": 15124,
  "gapSeparationChecks": 110,
  "eventAncestorChecks": 7002,
  "eventEqualityDrops": 253,
  "chargePairs": 1859,
  "sameDropPackingChecks": 11197,
  "intervalRecords": 3718,
  "intervalNodes": 1145,
  "intervalBalanceChecks": 1145,
  "intervalQueries": 256054,
  "intervalEndpointChecks": 7436,
  "intervalAllStateChecks": 6478,
  "intervalOutput": 410777,
  "explicitUnionArcs": 5063,
  "pairInclusionChecks": 9356,
  "queryControls": 1342,
  "queryRows": 41058,
  "localScales": 225348,
  "queryProbes": 283135,
  "badRows": 27514,
  "approxChoices": 30183,
  "strongProgress": 30183,
  "badToBad": 7129,
  "smallerScales": 7129,
  "ancestorChanges": 7129,
  "ancestorScoreChecks": 7129,
  "chainTransitions": 7129,
  "maxBadH": 3
}

In particular the 2^640 deepAspect stock has only 8 positive events (versus 654 represented dyadic levels in a comparable prior control), 312 shared interval records, and actual max drop chain 4; the 64-label binaryClusters stock has exactly six events and a full six-drop chain. These finite controls are exact geometry and interval checks, not performance timing benchmarks. The currently tested λ are exact rational choices, including near-one; the theorem covers arbitrary real λ>1.

The companion dyadic-charge replay independently strengthens the previous dyadic accounting: for every unordered ever-admissible pair it selects the earlier-drop endpoint, verifies BOTH labels in the SAME N_{k−1}, verifies all charged partner pair separations in that net and the common distance bound, and checks pair scale multiplicity ≤2 and total ordered records ≤4 times unique pairs. It otherwise uses the independently controlled earlier weight-balanced stocks and queries. Relevant exact additional counts:
{
  "uniqueCandidatePairs": 1825,
  "sameDropPackingChecks": 11034,
  "pairScaleMultiplicityChecks": 1825,
  "maxPairLevels": 2,
  "maxChargedPartners": 27,
  "portalRecords": 3782
}

Both complete replay sources and data are included. The continuous replay uses full conceptual lists only for independent verification; the theorem's compressed build/lookup does not retain all event ancestry, nor enumerate the empty dyadic levels.
