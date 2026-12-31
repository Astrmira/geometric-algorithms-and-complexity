# A1: linear implicit storage for quantitative shared portal descent, robust to approximate row minima

## 1. Statement and relationship to earlier explicit-graph lower bounds

Fix Euclidean dimension d≥2 and λ>1. Write α=1−λ^{-2}, Δ for the minimum site separation of an n-label stock, D for its diameter, and (mathcal A=D/Δ) (n≥2; n=1 is trivial). There is a **factored implicit** actual-label navigation graph with
    O_d(n α^{-d} log(2+1/α))
stored portal records, plus O(n) parent-tree words, and the following property. At each real query q and bad current x (d_x=||q−x||>λr with r=dist(q,P)), one can use only O(log(2+1/(λ−1))) relevant scale keys determined by d_x and λ, not by r. Use shared portal sets at x's ancestors at these scales, and let v be the closest candidate among their union. It obeys
    d_x²−||q−v||² > γ(d_x²−r²),     γ=1/5.              (1)
The row minimum need not even be exact: any candidate whose squared distance is at most
    (1+γα/2) times the true scanned minimum squared distance
obeys uniform true-excess contraction with fraction γ/2=1/10 at every bad source. Per step, scanning all these shared sets costs O_{d,λ}(1) actual distance evaluations and O_{d,λ}(log(n+1)) scale/ancestor lookup operations in the real-arithmetic model. The storage is linear in n for fixed d and λ, independent of coordinate aspect. Using strict improvements, a known aspect bound gives O_{d,λ}(1+log (mathcal A)) worst steps to a λ-good label; as usual the finite strict-path cap is n−1. We do NOT claim aspect-independent O(log n) hops from this quantitative construction.

This complements three previous results: (i) the one-step progress theorem and its sharp TOTAL **explicit-arc** lower Θ(n min{n,1+log aspect}) for fixed parameters; (ii) the shared earliest-portal graph, whose constant outdegree gives true λ-sinks and hereditary separators, but no constant fractional progress; (iii) the directed separator closure, whose exact best-row choice gives aspect-free logarithmic hops and near-linear implicit storage, but whose path proof is NOT valid for approximate row minima. Here we intentionally retain ALL appropriate ancestor portals in a factored row; this may encode many explicit arcs, so there is no contradiction with the explicit-arc lower. We sacrifice the earlier earliest-scale property of the separator graph, and do not infer its hereditary separators for the new full implicit graph.

## 2. Use the certified portal construction, but keep the shared sets at all scales

Use α as above, choose the specific integer A=ceil(1024/α), and ε=α/128. (This A is a PORTAL PARAMETER, not the data aspect (mathcal A).) Use the nested true scale nets N_j, fixed parent maps and ancestor centers c_j(x) from the rigorous portal-sink packet:
    N_{j+1}⊆N_j, pairwise strict separation in N_j >2^j,
    ||x−c_j(x)|| < 2^{j+1}.
Use globally shared ε-separated unit direction centers Z whose caps cover the candidate directions; sphere packing gives |Z|=O_d(ε^{−(d−1)}). For each (c,j,z), its portal is the closest actual b∈N_j whose displacement direction falls in cap z and whose length lies in the closed band
    (A−4)2^j ≤ ||b−c|| ≤ (2A+4)2^j.
The portal is absent if the cap-band contains no label, and ties use a fixed choice. This is exactly the per-node portal construction of the previous packet, but in the implicit graph the row of x is now the **union of the portal sets at every (c_j(x),j)**, without discarding later portals per direction. Any retained target y of an ancestor node is distinct from x, and its physical length from x lies within
    (A−6)2^j < ||y−x|| < (2A+6)2^j.                 (2)
This follows by subtracting/adding the ancestor error <2·2^j. Both nonemptiness and shared identity of these sets are independent of future q. In query processing we will only look up a narrow range of scales, not enumerate the full implied row.

## 3. Charge ALL nonempty records to unique drop events

At first glance there can be n times the number of scales occupied node positions, and arbitrarily large aspect. The key is that almost none of these positions can have portal candidates without consuming a nearby net-drop event.

For each original label u, let j_drop(u) be the first integer level at which u no longer belongs to the nested nets. There is one ultimate surviving root, whose drop time is +∞. All other labels drop exactly once. Choose
    K = ceil(log_2(2A+4)).
Consider any UNORDERED pair c,b of distinct labels that is a candidate pair at some j, meaning both in N_j and the true length is in the band of §2. At level j+K, the two labels cannot both remain, because their distance ≤(2A+4)2^j≤2^{j+K}, whereas N_{j+K} has strict pairwise separation >2^{j+K}. Thus at least one endpoint has j<j_drop≤j+K. Charge both ordered versions of this candidate pair at level j to the endpoint with the earlier drop time (fix a label tie rule). That endpoint is never the ultimate root. Each dropping label u is charged only at the K scales
    j_drop(u)−K ≤ j < j_drop(u),
even if the actual coordinates cover arbitrarily many scales and the pair also satisfies its candidate band at some other scales. This accounting charges every pair at every admissible scale, including closed-band endpoint equalities; no one-scale nonoverlap assumption is needed.

At any fixed j, for any endpoint u∈N_j, its candidate partners are >2^j-separated actual sites in B(u,(2A+4)2^j). Disjoint open balls of radius 2^{j−1} about them lie in B(u,(2A+4+1/2)2^j), so there are at most
    (2(2A+4)+1)^d
partners (up to integer rounding). Counting both directed orientations gives at most twice that many charges at this endpoint and scale. Summing over all n−1 dropping endpoints and K scales proves
    O_d(n A^d log(A+2))
ordered node-band candidate incidences over EVERY scale.

The portal direction centers were chosen pairwise strictly ε-separated. Any candidate unit direction belongs to at most 3^d of their caps, since the radius-ε/2 disjoint balls around centers within ε of it lie in its radius-3ε/2 ball. Therefore all (candidate,cap) memberships are at most 3^d times the above count. Each nonempty portal record (c,j,z) can charge one such membership; the record chosen is an actual candidate in its cap. Storing a target label per nonempty record, dropping duplicate labels in a node set if desired, uses
    O_d(n A^d log(A+2))
= O_d(n α^{-d} log(2+1/α))
records. The number of nonempty node-scale keys and the number of nonempty scale indices are bounded by this same count. Note this is a proof about a shared record universe, not a bound on the number of arcs when records are replicated for all descendants. For fixed d,λ the storage of actual labels is also Θ(n), so the implicit representation uses linear space in the number of stored sites.

## 4. Compressed drop-parent tree and weighted ancestor lookup

It is not necessary to store all ancestor memberships explicitly. In the nested net hierarchy, choose a surviving label's parent to be itself at every level where it survives. At its first drop j_drop(u), its fixed parent is the chosen label p∈N_{j_drop(u)} within distance ≤2^{j_drop(u)}. The parent therefore survives that level: j_drop(p)>j_drop(u). Record one edge u→p and drop index for each nonroot u, with an ultimate root flag. This forms a rooted parent tree on the n original labels (drop times strictly increase on parent edges). For any original x and any integer j, the ancestor c_j(x) in the conceptual full hierarchy equals the first label on its parent chain starting at x whose drop time is strictly greater than j (the root always qualifies). Indeed every nonidentity transition of a conceptual parent chain occurs exactly at its current label's first drop; until then the chain stays at that label. This also handles scales outside the finite represented range.

Weighted ancestor lookup for these strictly increasing drop times needs only O(n) words and O(log(n+1)) worst comparisons, by a simple heavy-light decomposition:
* Root the parent tree at the survivor. Choose each heavy child to be one with largest subtree size; store its heavy paths as arrays from head toward leaves, together with each vertex's path ID/index and the heads' parents. Along each heavy path drop times strictly decrease downward. A leaf-to-root path crosses at most floor(log_2 n) light edges, since the light child's subtree is at most half the parent's.
* Starting at x, return it if its drop exceeds j. Otherwise examine the head of its heavy path. If that head has drop≤j, every vertex down to x has drop≤j; skip the whole path and jump to the head's parent (one light edge). Repeat. On the first path whose head has drop>j, binary search the head-to-current segment for the deepest label with drop>j. This is the desired first surviving ancestor, with one final logarithmic search. If the root is reached, its infinite drop flag stops the process.
Thus no explicit O(n times scale count) ancestor table or O(n log n) binary-lifting table is required. For a fixed queried nonempty level j, look up the shared portal list for (c_j(x),j) in sorted sparse records (deterministic binary search within the stored label's level keys is sufficient). Store a sorted list of globally nonempty scale keys with their numerical band radii, costing no more than the portal records. For fixed d,λ, ancestor+record lookup costs O(log(n+1)) arithmetic/index comparisons. The bounds concern final representation and queries; no claim is made that naively constructing all conceptual nets/levels in preprocessing is aspect-independent running time or bit cost.

## 5. Same-layer portal gives genuine constant squared-excess progress

Fix an actual query q and bad source x with d_x=||q−x||>λr where r=dist(q,P). Take any original nearest p; p≠x. Put u=p−x, L=||u||, G=d_x²−r²>αd_x² and L<2d_x. Choose the integer j with
    A2^j≤L<2A2^j.
For c=c_j(x), b=c_j(p), ancestor errors give ||(b−c)−u||<4·2^j. Thus b≠c is a band candidate at (c,j); choose any cap center covering (b−c)hat. Retain the SAME-layer portal y for that cap, rather than the earliest across the whole ancestor chain. Write v=y−x, l=||v||.

By closest selection in the same band, ||y−c||≤||b−c||≤L+4·2^j. Consequently
    l≤L+6·2^j≤(1+6/A)L,   η=6/A<α/16.
In contrast with the earliest portal, (2) now supplies the essential LOWER length bound at the scale of u:
    l>(A−6)2^j > (A−6)L/(2A).
The normalization inequality ||ahat−bhat||≤2||a−b||/||a|| used in the earlier portal proof gives the actual unit-direction error
    ||vhat−uhat|| ≤ 8/A + 2ε + 4/(A−4) < α/16=δ.
Here b−c is within 4·2^j of u, both portal and b−c use the same global cap, and the lower length from center c to its portal is (A−4)2^j. These estimates hold for all λ>1 (including λ arbitrarily close to one, where A increases accordingly).

Expanding the true query scores gives
    [d_x²−||q−y||²]/l = 2(q−x)·vhat−l
      ≥ G/L − 2d_xδ − ηL.
Because G/L>αd_x/2 and δ,η<α/16, the error 2d_xδ+ηL<αd_x/4<(G/L)/2. Thus
    d_x²−||q−y||² > (l/L)G/2
      > (A−6)G/(4A) > G/5.
A best candidate in a set that includes this portal also obeys (1). No probability, false distance perturbation, or infinitesimal improvement surrogate was used. The same-layer lower length, not just angular closeness, is why the result is quantitative.

## 6. Query-scale lookup without knowing the true nearest distance

Whenever x is bad, by both triangle inequalities
    d_x(1−1/λ) < L < d_x(1+1/λ).
This holds also for r=0. Let a=d_x(1−1/λ), b=d_x(1+1/λ); if d_x=0 we may return immediately. Scan only those globally nonempty scale keys j whose interval [A2^j,2A2^j] intersects [a,b] (closed endpoints, a harmless conservative test). Its two endpoint monotone inequalities can be located by binary searches in the stored list of nonempty scale keys; no need to take a real logarithm of an unbounded-coordinate query or to enumerate empty levels. There are at most
    2+ceil(log_2((λ+1)/(λ−1)))
integer levels meeting that interval, so at most that many nonempty keys. Fetch c_j(x) with the compressed tree, then its shared portal set, and join these sets. This procedure uses only the actual current distance and λ; the unknown nearest distance r is never queried. The scale of §5 lies in the range, its portal set is nonempty, and its improving target is included. Therefore the true scanned minimum has the asserted quantitative progress whenever bad. Its label selection may be arbitrary among equal minima; if no improving candidate exists, x is necessarily λ-good.

Each shared set has ≤|Z|=O_d(α^{−(d−1)}) entries before deduplication, so scanning every candidate at every relevant level costs at most
    O_d(α^{−(d−1)} (1+log((λ+1)/(λ−1))))
actual distance evaluations per step, independent of n and aspect. Fixed λ,d gives a constant albeit potentially large. The number of levels also multiplies the O(log(n+1)) ancestor/record lookup cost. We describe exact score scans or an approximate set-minimum oracle with the explicit slack below; we do not present an empirical high-dimensional distance-index implementation.

## 7. Approximate row minimum with a strict quantitative guarantee

Let M be the minimum true squared distance among the scanned candidates (finite nonempty at a bad x). By §5, M<d_x²−γG with γ=1/5. Suppose a candidate v (not necessarily minimizing) satisfies the actual multiplicative squared-distance guarantee
    ||q−v||² ≤ (1+τ) M,  τ=γα/2.
Then at a bad x,
    d_x²−||q−v||² ≥ d_x²−(1+τ)M
      > γG−τ(d_x²−γG)
      ≥ γG−τd_x²
      > γG−(τ/α)G
      = (γ/2)G.
Here G>αd_x² supplies the uniform positive margin. This is equivalent to a multiplicative ordinary-distance oracle factor sqrt(1+γα/2)>1. One can choose an approximately minimizing label with this factor separately in each shared target set, then take the best TRUE distance of the returned labels; its factor relative to the scanned union minimum holds automatically. No approximate comparison may be mistaken for true strict improvement: evaluate the returned actual candidate distance and move only if it is strictly better than current. If no such returned candidate improves, a bad x would contradict the preceding inequality, so x is good. At a good x further actual strict descent cannot spoil its quality.

This directly addresses the difference from the exact separator-closure row minimum: approximate min is allowed here because the SAME-layer portal guarantees a quantitative excess margin. It would NOT be justified merely by the earliest portal's strict witness or the closure's exact best-neighbor phase proof.

## 8. Uniform aspect-dependent hop bound, including arbitrarily small r

For exact scanned minimum use γ=1/5; for the approximate choice use γ_0=γ/2=1/10. Until the first good label, strict steps contract the true squared excess G by factor <1−γ_0. If the initial label is bad, its distance is at most r+D, so (λ−1)r<D and G_0≤D²+2rD<D²(λ+1)/(λ−1).

If r≥Δ/4, being good means G≤(λ²−1)r², and
    G_0/((λ²−1)r²) ≤ 16(mathcal A)²/(λ−1)².
If r<Δ/4, including r=0, the nearest original label is unique (any other y has ||q−y||≥Δ−r>r). Any non-nearest label has G≥(Δ−r)²−r²=Δ²−2Δr>Δ²/2. Also G_0≤D²+2rD≤(3/2)D², so G below Δ²/2 forces arrival at the **true** nearest p, not merely an unknown diminishing relative threshold. This avoids a log(1/r) dependency.

Consequently the explicit horizon
    T=1+ceil( log(max{16(mathcal A)²/(λ−1)²,3(mathcal A)²}) /
                    (−log(1−γ_0)) )
is strictly beyond either contraction threshold. From arbitrary start, run restricted greedy (approximate row min permitted) until a nonimproving result or this horizon; a nonimproving stop is good, and once good, strict improvements remain good. One can use any known upper aspect estimate in the horizon (e.g. a bound from net scale extrema); the exact unknown r is never an algorithm input. A finite strictly decreasing path also has ≤n−1 moves. This is O_{λ}(1+log (mathcal A)) steps at fixed λ (plus the separate n−1 cap), *not* O(log n) aspect-independent. The compressed directed separator closure gives a complementary aspect-free logarithmic hop theorem when using exact row minima, not this approximation margin result.

## 9. Exact independent finite controls

The self-contained replay builds 8 genuine stocks of 171 labels in dimensions 2–5, with regular grids, asymmetric coordinates, near-coincident clusters, extremely spread data and a near-one relative λ²=1000001/1000000 bank. It reuses the certified real net portal construction but independently:
* extracts the true first-drop parent tree, verifies strict increase and actual parent covering radii, builds a heavy-light decomposition, and checks the returned weighted ancestor against the full conceptual hierarchy at every original label and every represented scale plus extreme extensions;
* counts every ordered candidate pair by the earlier-drop endpoint and verifies its drop-time interval and per-endpoint distinct charged scales, never assuming only one layer per pair; checks all candidate direction cap counts and shared portal record counts against this accounting;
* exhaustively tests each original pair's same-layer portal for its true length lower and upper bounds and true unit-direction chord error using exact BigInt squared inequalities;
* at every actual test query/source, the compressed global scale-key binary lookup is compared to direct enumeration by exact rational squared radial-band tests, then each bad source's true nearest target scale is verified to be included and its actual scanned minimum must beat γ=1/5 excess;
* evaluates ALL tested candidates whose true squared distance meets the allowed approximate-row-min factor; every one at a bad source strictly beats γ/2 of its true excess. Every nonimproving approximate option is tested to be at a λ-good source. DP records maximum finite exact/approx improving path lengths across sample queries; the proof gives the uniform aspect horizon, not those sampled lengths.

Relevant native stats:
{
  "asserts": 552500,
  "banks": 8,
  "sites": 171,
  "levels": 1036,
  "netNodes": 7751,
  "netDistances": 54249,
  "ancestorChecks": 25588,
  "portalCandidates": 2680,
  "directionTests": 800384,
  "directions": 1342,
  "portalChoices": 2055,
  "earliestAssignments": 1843,
  "pairTransfers": 4194,
  "physicalArcs": 1816,
  "dropEdges": 163,
  "chargedPairs": 2680,
  "chargedScales": 749,
  "portalRecords": 2055,
  "nonemptyScaleNodes": 898,
  "nonemptyScales": 96,
  "dropAncestorChecks": 25588,
  "heavyJumps": 22791,
  "heavyBisections": 11723,
  "globalRecordDegreeChecks": 749,
  "capIncidences": 2700,
  "quantPairTransfers": 4194,
  "explicitAllArcs": 2798,
  "queries": 1131,
  "queryRows": 24885,
  "scaleLookups": 77007,
  "bandBisections": 189533,
  "bandMatches": 24696,
  "portalProbes": 151908,
  "fullSetScans": 412970,
  "badRows": 17125,
  "approxCandidates": 23698,
  "approxContractions": 18908,
  "goodStopStates": 2751,
  "approxStrictMoves": 20947,
  "exactStrictMoves": 20225
}

The sharedLine bank contains 24 true thin-cluster labels and 20 increasingly distant labels across 187 conceptual levels: only 26 nonempty portal scales and 257 shared portal records encode 888 distinct explicit row arcs. Its sampled approximate route can take 23 hops, illustrating why the aspect-dependent nature is real rather than an aspect-free guarantee. The deepAspect stock has 658 represented conceptual levels but just 8 nonempty scale keys and 146 shared portal records. Across banks, 25,588 exact weighted ancestor checks agree with the full conceptual net tree; 17,125 actual bad query/source rows and 18,908 approximate qualifying bad choices have the certified contraction. These are mathematical witness counts rather than a latency, memory-byte or production ANN benchmark. Full source and data accompany this proof.
