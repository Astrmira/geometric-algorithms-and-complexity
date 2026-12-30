# A1: provable randomized hierarchical ANN hops, with sparse rank-growth and unconditional contraction guarantees

## 1. Two graph-search constructions and exact scope

Use the original true Euclidean external-query model on a finite n-site stock P⊂R^d, fixed d, λ>1. A real query q may be inside or outside the stock; ties are permitted in query distances, but performed moves always strictly decrease them. The preceding results give two different directed graph primitives at every actual source on any substock:
- **Sparse sink primitive:** per-source degree B_λ=O_d(α^{−(d−1)/2}), α=1−λ⁻², so every actual strict greedy sink is a λ-NN. This degree is independent of distance aspect.
- **Contraction primitive:** for every truly λ-bad source, some actual outgoing neighbor reduces squared query distance by a fraction >α/544. Its degree is O_d(B_λ (1+log Λ)) where Λ is the actual distance aspect ratio of the stock (or the source), from the preceding radius-band theorem.

We show how independent random half-sampling layers turn these structural primitives into quantitative hierarchical search bounds:

**Sparse version.** Define for a fixed true query q, order the ORIGINAL site distances r_1≤…≤r_n by fixed label tie-break and let
    C_λ(q)=max_{1≤j≤n} #{p∈P:||q−p||≤λ r_j}/j .
The hierarchy using the sparse primitive has expected O(C_λ(q) log(2+n)) actual moves for a fixed q independent of the hierarchy, and expected O(n B_λ) directed layer arcs. No distance-aspect ratio appears. The growth coefficient is actual rank growth around that particular query; it can be as large as n even on a line (dense neighboring shell after one nearest point), so it is an explicit condition, not automatic from fixed dimension.

**Unconditional contraction version.** Using the aspect-dependent primitive and a locally checkable sufficient-progress stopping rule, the hierarchy has expected O(log(2+n)) actual moves for ANY fixed query independent of hierarchy, with an absolute hop constant if we use factor λ0=min(λ,2) internally. It has expected O_d(n B_{λ0}(1+log Λ)) directed layer arcs, with Λ the full stock's ratio of largest to smallest positive intersite distance. This storage dependence is essential for the chosen uniform per-step contraction primitive; no unconditional aspect-free sparse-hop theorem is claimed.

Both constructions always return a true λ-approximate nearest station for EVERY query, independent of random outcome. Further, in fixed Euclidean dimension there is a simultaneous high-probability all-query move bound: O_d(C_λ(q) log²(2+n/δ)) for sparse and O_d(log²(2+n/δ)) for contraction, with probability ≥1−δ over the hierarchy, simultaneously for all q (including queries chosen after the index is built, using their actual C_λ(q) in the sparse bound). The expectations above are for fixed q independent of sampling, not claimed for such adaptive adversarial queries. We explicitly prove the stronger probability statement using the finite true Euclidean distance-order arrangement.

## 2. Layer sampling, graph construction, and search policies

Give each actual station p an independent geometric height H_p≥0 with
    Pr(H_p≥k)=2^{−k},   k=0,1,…
Equivalently, conditionally on each layer S_k, the next layer S_{k+1} is obtained by independent Bernoulli-1/2 retention of its members. Let S_k={p:H_p≥k}; they are nested, S_0=P, and all sufficiently high layers are empty almost surely. Set H_max=max_p H_p. Assume n≥1 (n=1 is immediate).

For each nonempty layer build the specified primitive on its ACTUAL substock, with no invented vertices. A one-site layer has an empty outgoing list. Start anywhere in the highest nonempty layer, search that layer, take the final station as the entry to the next lower layer (it exists there by nesting), and repeat down to S_0. This is a graph search, not a promise of a particular production index implementation.

- Sparse policy: move along an outgoing edge with smallest true query distance if it strictly improves; otherwise stop the current layer. Ties between equally best improving neighbors can be resolved by the fixed label order; ties with the current station do not constitute progress. By the sparse primitive, the current layer's final station has distance ≤λ times its exact nearest distance.
- Contraction policy: put λ0=min(λ,2), α0=1−λ0⁻², κ=1−α0/544∈(0,1). At a current station x with squared query distance r²>0, move to its closest actual outgoing neighbor ONLY IF its squared distance is ≤κ r²; otherwise stop the current layer. If r=0 stop immediately. A move is strict and contracts squared distance by κ. If the policy stops while truly λ0-bad in this layer, the contraction primitive would give a neighbor strictly satisfying this threshold, contradiction. Thus the end station is λ0-approximate within the actual layer, even though the policy may stop before an ordinary strict-greedy sink. This is a LOCAL stopping certificate from the proven graph property, not from unknown actual nearest distance.

Finite stocks make every layer search terminate by strict reduction. The final S_0 answer is λ-approximate in sparse case and λ0≤λ approximate in contraction case, for every query and every hierarchy. We use exact best-neighbor distance comparisons; approximate per-edge scores would require extra robustness assumptions.

Let D denote an upper bound on primitive degree (same D across layers for counting), and Λ≥1 be full stock's max/min positive intersite distance for contraction. Any actual substock has aspect ratio at most Λ. Hence D=B_λ for sparse, D=O_d(B_{λ0}(1+log Λ)) for contraction. The number of stored directed layer arcs (counting the same arc separately if in different layers) is at most
    D Σ_{k≥0}|S_k| = D Σ_{p∈P}(H_p+1).
Each H_p+1 has mean two, so expected storage ≤2Dn. If H_max<K, every actual site's total outgoing across its layers is≤D K. A stronger total-storage probability bound follows since E[(4/3)^(H_p+1)]=2; by independence and Markov,
    Pr(Σ_p(H_p+1) ≥ [n log 2+log(1/η)]/log(4/3))≤η.
So high-probability total storage is O(D(n+log(1/η))). Singleton layers and both empty-upper and tie cases require no extra labels.

## 3. Expected moves in the unconditional contraction version

Fix a query independent of the hierarchy. For a nonempty current layer S_k with nonempty upper layer S_{k+1}, write r_+=min_{p∈S_{k+1}}||q−p|| for the ACTUAL exact upper-layer nearest distance. It need not be known by the algorithm. The current entry station has distance r_entry≤λ0 r_+ because it was certified λ0-approximate in the upper layer. This is the only upper-level search property used; we do not replace its entry by an exact neighbor.

If r_+=0, entry distance is zero and no progress occurs. Otherwise, while the current distance is at least r_+, each performed contraction move reduces squared distance by κ. Thus the number of moves whose starting distance is at least r_+ is bounded by the deterministic integer
    B=1+floor(log(λ0²)/[-log κ]).
Indeed after B such moves, the squared distance is strictly below r_+², unless search already stopped. This handles equality of entry or subsequent distance to r_+. For λ0≤2, α0≤3/4 and
    log λ0² = −log(1−α0)≤4α0,
    −log κ≥α0/544,
so B≤2177 uniformly over λ>1 (including λ very close to one).

Any subsequent move starts at a lower-layer station whose distance is STRICTLY below r_+. It is necessarily absent from the upper layer. The number of such moves is at most the number of lower-layer labels strictly closer than the first retained upper-layer nearest, because distances strictly decrease and no station repeats. Conditionally on S_k, order that layer by true query distance with the fixed tie-break. The first independently retained label has an initial geometric number of failures, truncated if no retention. The count of lower sites strictly before r_+ is at most the first retained rank minus one, even if there are equal-distance sites in that layer. The expectation of this count times the indicator of nonempty upper layer is at most the mean failures before a Bernoulli-1/2 success, namely one. No assumption about the distribution of distances or local density is involved. Consequently for each k the expected number of moves on runs with nonempty upper layer is at most B+1, by conditioning on S_k. This conditional rank argument does not require the entry station to be the first retained label.

When S_k is the topmost nonempty layer (so S_{k+1} is empty), we start anywhere, and its moves are at most |S_k|. Conditionally on |S_k|=m, the upper layer is empty with probability 2^{-m}, hence this contribution to the unconditional expectation at a particular k is at most m 2^{-m}≤1/2, also valid for m=0.

Let K0=ceil(log₂ n). For k≤K0 use the preceding bounds, and for k>K0 simply bound moves by |S_k| whose expectation is n 2^{-k}. The sum over that tail is ≤1. Thus total expected actual moves are bounded by
    (B+3/2)(K0+1)+1,
giving O(log(2+n)) with a universal constant under λ0≤2. Distance evaluations of a straightforward implementation that scans the current outgoing list once per visited state are O(D) per move or layer stop. Expected number of visited levels is O(log(2+n)) as well (union bound on H_max tail), so expected distance evaluations are O(D log(2+n)). Storage degree D still includes the aspect dependence above.

## 4. Expected moves in the sparse version with actual rank growth

The entry to S_k, when S_{k+1} is nonempty, has distance ≤λ r_+ for its actual upper closest distance r_+. Strict greedy subsequent moves only visit the lower labels within the closed query ball of radius λ r_+, so the entire move count is at most that number. This deliberately includes all labels that lie between r_+ and λ r_+, where the entry may NOT be an exact nearest label.

For the fixed query sort ORIGINAL distances r_j including ties by fixed label order. Put p_k=2^{-k}. Write J for the first original rank whose height≥k+1, when such a label exists; it is the upper layer's true nearest rank (with its tie-break). For J=j, the preceding j−1 heights are conditioned only to be below k+1. Their lower-layer membership probability is
    (p_k−p_{k+1})/(1−p_{k+1}) ≤ p_k.
Later ranks have their unchanged independent probability p_k of belonging to S_k, and rank j itself is in S_k. Thus if N=N_q(λ r_j) denotes the original number of labels within radius λ r_j,
    E[|S_k∩B(q,λ r_j)| | J=j] ≤ 1+p_k N
                                       ≤1+p_k C_λ(q) j.
Equal distances cause no problem because N counts their entire closed ball and the fixed rank tie-break is included in C_λ. The (possibly truncated) original first-retained rank J is a geometric success time of parameter p_{k+1}=p_k/2, so E[J 1_{J exists}]≤1/p_{k+1}=2/p_k. Integrating yields at most 1+2 C_λ(q) expected moves at level k on runs with an upper level. The top-layer empty-upper contribution is at most 1/2 as above. Splitting at K0 and bounding tail by E|S_k| gives
    E total moves ≤ (3/2+2 C_λ(q))(K0+1)+1.
This is O(C_λ(q) log(2+n)). Here D=B_λ is aspect-independent, so expected layer arcs are O(n B_λ); expected exact query-distance evaluations are O(B_λ C_λ(q) log(2+n)).

Neither fixed dimension nor a λ-nearest condition by itself bounds C_λ(q): take q=0, a station at radius 1 and arbitrarily many distinct stations along the same ray of radii strictly between 1 and λ. At j=1 the closed growth ball already contains the full stock, so C_λ(q)=n. This example only demonstrates the rank-growth hypothesis is real, not a lower bound on every possible sparse hierarchical index's complexity.

## 5. Simultaneous high-probability bounds over all Euclidean queries

The fixed-query expectations cannot automatically be applied to an adaptively chosen q after seeing the hierarchy. We instead exploit the finite number of true distance-order types. On Euclidean sites, every pairwise squared-distance tie is an affine bisector hyperplane. Let M≤n(n−1)/2 be their number, and
    A_d(n)=(d+1)^2 (M+1)^{2d}.
This is a sufficient upper bound on the number of relatively open arrangement faces of all dimensions and hence on the number of distinct original distance-order permutations with any fixed label tie-break. Indeed an affine hull of a face is defined by at most d independent hyperplanes; there are at most (d+1)(M+1)^d such choices. Within each affine subspace the full-dimensional arrangement-cell count is at most Σ_{j=0}^d binom(M,j) ≤(d+1)(M+1)^d, by the elementary recurrence of adding a hyperplane. Every face is one of these cells for its hull. All strict signs and equalities are constant on each face. This bound includes exact query ties and arbitrary geometry. Only these original order types, not every query point, matter to the rank probability estimates.

Fix 0<δ<1 and take
    K=ceil(log₂(8n/δ)),
    m=ceil(log₂(8 A_d(n) K (n+1)/δ)).
The event H_max<K fails with probability≤n2^{-K}≤δ/8. For each of the A_d(n) order types and each k<K, impose the following sampling conditions:

(i) In the filtered S_k order, if there are at least m labels, among its first m at least one is retained in S_{k+1}. For a fixed order and k, condition on the actual S_k; failure has probability≤2^{-m}. Thus with the union bound the simultaneous failure probability is at most A_d(n)K 2^{-m}≤δ/8.

(ii) In the ORIGINAL order, if an upper-label rank J exists then J≤ceil(m/p_{k+1}), unless this bound is≥n in which case it holds trivially. The probability none of an initial prefix of that length is retained in S_{k+1} (when it has size≤n) is≤exp(−m)≤2^{-m}. The same union bound yields simultaneous failure probability≤δ/8.

(iii) For EVERY original prefix of length j=0,…,n in each such order, the number X of labels retained in S_k is at most 2 p_k j + m. Indeed X is binomial(j,p_k), and E[2^X]=(1+p_k)^j≤e^{p_k j}. Markov and 2 log 2>1 give Pr(X>2p_k j+m)≤2^{-m}. Union over all prefixes, orders and k yields failure probability≤δ/8.

Together (i)–(iii) and the height bound hold with probability at least 1−δ (in fact the displayed sums are smaller; total directed storage can also be bounded as above with an additional δ/8 failure). These are simultaneous properties of the built hierarchy for every true Euclidean order type; no query needs to be fixed beforehand for this high-probability conclusion.

For contraction, by (i) every level with an upper level present has fewer than m lower labels strictly closer than the nearest upper label (if |S_k|<m this is automatic). The topmost level has fewer than m labels since its upper is empty. Combining the deterministic B bound on above-upper-distance movements from §3 gives at most K(B+m) moves uniformly for every query.

For sparse, (ii) bounds the first upper rank J by ceil(m/p_{k+1}), (iii) bounds the lower count in the original closed ball prefix N≤C_λ(q)J from §4 by
    2 p_k N + m ≤ 4 C_λ(q) m+2 C_λ(q)+m
               ≤ (6 C_λ(q)+1)m.
The topmost level again has fewer than m labels by (i). Thus total moves ≤K(6 C_λ(q)+1)m uniformly for all q. For fixed d, A_d(n) is polynomial in n, so K=O(log(2+n/δ)), m=O_d(log(2+n/δ)). This proves the stated high-probability global bounds. Multiplying by actual primitive degree D bounds distance evaluations, with at most K additional layer-stop scans. For adaptive queries the high-probability bound is what is justified, not the earlier pointwise expectation.

## 6. Independent exact controls

The native replay enumerates finite random-height assignments with exact dyadic probabilities, runs both policies on genuine rational query and station coordinates, verifies actual strict moves, local certified stopping thresholds and true nearest distances of every layer. For actual line stocks embedded into higher dimensions, the sparse primitive uses the nearest predecessor/successor on each real layer (these give exact external greedy sinks on a line even for off-line Euclidean queries), and the contraction primitive uses the same-radius-band nearest-direction representatives (the proved contraction primitive's one-dimensional specialization). It also uses small genuinely full-dimensional stocks with complete neighbor lists, independently safe for the same conditions. For each layer/hierarchy the replay checks the precise rank-growth and below-upper-nearest counts, including tied distances and empty-upper cases; aggregate expectations are exact integer dyadic sums. The finite height cap is explicitly handled at its last level; it is not silently treated as an unbounded hierarchy in the second-moment/rank proof. A separate exact conditional geometric-sampling enumeration checks the key first-retained rank expectation. These are controls of the probabilistic/geometric reasoning, not benchmarks of a sophisticated ANN library or empirical production recall.


Default exact native replay: {"asserts":2633274,"banks":6,"hierarchies":86016,"layerSearches":663380,"sparseMoves":123186,"contractMoves":100806,"aboveMoves":67844,"belowMoves":2310,"upperRankChecks":245674,"topLayers":86016,"tieBanks":3,"zeroNearestBanks":1,"fullDimBanks":2,"conditionalMasks":8190,"conditionalProbabilityChecks":12,"orderTypes":14,"allOrderHeightChecks":20412,"allOrderProbabilityChecks":168}. Six real rational-coordinate/query stocks (including two full-dimensional, three with distance ties, and one exact-site query) enumerate all 86,016 capped-height hierarchies with exact product dyadic weights and run 663,380 actual layer searches. Sparse performs 123,186 true strict moves; contraction performs 100,806 (67,844 above-upper-distance and 2,310 below on non-top levels, remainder top), with 245,674 independent upper rank/count checks. An independent geometric first-retained check enumerates 8,190 actual retention masks; a separate six-station line arrangement enumerates ALL 14 true distance order permutations including tie orders at its pair bisectors, verifies 20,412 exact all-order-height miss counts and 168 per-order-level probability bounds, plus max-over-orders union bounds at uncapped Bernoulli transitions. Both expected-arc counts and expected move counts are exact rationals in each finite bank. The full-dimensional controls use complete lists only as a certified primitive; the nontrivial sparse and contraction line lists explicitly use the corresponding exact geometry, as described. Nothing here is an actual HNSW throughput benchmark.
