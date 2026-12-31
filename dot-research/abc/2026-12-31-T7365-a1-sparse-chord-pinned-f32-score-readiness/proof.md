# A1 — Safe exact binary32 score certification from sparse chord-metric metadata

## Pinned kernel and scope

Combine the earlier sparse metric interval closure, monotone precision and rank-readiness packets. Pinned primary source independently re-read: TriviumDB commit dd2e8b4ddfb2d4762c13f75609f1b30cb918fee5,
 - [src/vector.rs lines 48–146](https://github.com/Astrmira/TriviumDB/blob/dd2e8b4ddfb2d4762c13f75609f1b30cb918fee5/src/vector.rs#L48-L146): CompensatedDot, magnitude-ordered split, tail accumulation, cosine_components. Result clamps to [-1,1], casts to f32, explicitly canonicalizes either signed zero to +0 (lines 143–145).
 - [src/index/exact.rs lines 1–49](https://github.com/Astrmira/TriviumDB/blob/dd2e8b4ddfb2d4762c13f75609f1b30cb918fee5/src/index/exact.rs#L1-L49) and [98–130](https://github.com/Astrmira/TriviumDB/blob/dd2e8b4ddfb2d4762c13f75609f1b30cb918fee5/src/index/exact.rs#L98-L130): exact executor shares scoring between full library, GraphFirst and explicit candidates; Candidate comparator is descending score, then ascending ID for numerically equal scores. QueryScorer caches the binary64 square-root query norm and invokes cosine_components for f32.

Restrict to this ordinary exact f32 QueryScorer lane, equal dimensions, finite raw coordinates, and guarded IEEE round-nearest-even operations with correctly rounded sqrt and no altered fast-math/flush semantics. No claim about approximate kernels, unrelated data types, custom scorers, hooks/rerank semantics or deployed binaries. This is a **safe sufficient** ranking/output certificate. Necessity for all possible real-metric completions does NOT silently transfer to floating-point ranking.

An actual zero raw query gives canonical score zero against all finite vectors under this kernel; handle directly by ID order. A certainly zero raw stock vector has canonical score zero; keep it as exactly known outside the normalized chord metric. Do not treat an unverified row as zero. Nonfinite inputs or failed arithmetic guards take supported exact fallback rather than this certificate. Nonzero normalized directions may coincide for different labels; use their valid chord pseudometric, with zero separation baseline if needed. All interval propagation remains safe for true distances, and no distinct-point necessity lemma is needed.

## 1. Guarded real-to-actual score error

For nonzero finite raw vectors in D≥1 coordinates, let c be their exact normalized real cosine. Let u=2^-53, γ_m=mu/(1−mu), and
 H=2D+(D+1)(D+2)/2,
 E_dot=γ_{D+2}/(1−2uH),
 d_min=(1−u)^3(1−γ_D), d_max=(1+u)^3(1+γ_D),
 r_min=(1−u)/d_max, r_max=(1+u)/d_min,
 E64=r_max E_dot+max(1−r_min,r_max−1).
Require 2uH<1 and all indicated gamma/denominator guards positive. This is the earlier analytical pre-RN32 bound; we recall its calculation for the pinned code.

Each raw binary32 product is exactly representable in binary64 and a multiple of 2^-298. Magnitude-ordered split_sum is an error-free two-sum decomposition under these guard assumptions. Replacing a,b by their rounded sum and exact remainder increases total absolute mass by at most factor 1+2u, since remainder is at most u|a+b|. Count at most D main splits, D secondary splits, D(D−1)/2 earlier tail accumulation splits and 2D+1 final tail merging splits: total H. Before the final sum, total component absolute mass is at most (1+2u)^H times sum of absolute raw products, bounded by the latter divided by 1−2uH (binomial expansion). At most D+2 final rounded additions give dot error at most E_dot times the sum of absolute products. Cauchy bounds that sum by the product of exact norms.

There is no hidden extreme-exponent problem within the stated guards: nonzero products and representable partial sums/remainders stay on the 2^-298 lattice. Raw products have magnitude <2^256, guard implies D<2^27, and 1/(1−2uH)≤2^52, yielding absolute component bound <2^335, ample binary64 room also for intermediate sums/subtractions. This gives the error-free decomposition inductively; a nonzero lattice value cannot underflow. Positive norm-squared sums have relative error ≤γ_D. Correctly rounded sqrt of each followed by one correctly rounded multiplication gives relative denominator interval [d_min,d_max] (the product of norm sqrt error factors lies in [1−γ_D,1+γ_D]). The nonzero final computed dot is still on the 2^-298 lattice; denominator bounds far below 2^300 ensure its nonzero quotient is normal and finite. A zero quotient is handled directly. One division rounding gives factors [r_min,r_max]. Triangle inequality on the normalized dot error yields E64 for the pre-clamp/pre-cast cosine. This is an absolute bound, including severe cancellation.

## 2. Exact score maps from chord intervals

Let r≥0 be the true normalized chord distance; c=1−r²/2 with r∈[0,2]. Define nonincreasing functions, clamping any outlying distance bound to [0,2]:
 low(r)=canonical RN32(clamp(1−r²/2−E64, −1,1)),
 up(r)=canonical RN32(clamp(1−r²/2+E64, −1,1)).
RN32 here is exact mathematical round-to-nearest-even binary32 and canonical zero matches the pinned kernel. At rational dyadic r, these endpoint roundings are computable by integer significand/exponent arithmetic and exact ties-even division; a host-double approximation of a midpoint is not substituted. Alternatively use outward conservative endpoints with explicitly allowed slack; the proof only needs safety and monotonicity.

Clamp, RN32 and numeric-zero canonicalization are monotonic. Therefore a valid true chord bound L≤r≤U gives the **actual kernel** f32 score bound
                           low(U)≤s≤up(L).
This applies RN32 itself to the analytical error endpoints, rather than adding another half ULP before a second rounding. Failed arithmetic guard means this interval is not used.

The sparse metric closure tracks the Euclidean chord, not 1−cosine (the latter need not be metric). A raw vector evaluation returns the actual kernel score, and the raw coordinates can separately refine the ideal real chord interval. These are different facts. For raw finite binary32 components in units 2^-149, exact cosine is P/sqrt N where P is the integer dot and N the product of exact integer squared norms, N>0. Compare a rational nonnegative r0 to true chord by comparing P/sqrt N to 1−r0²/2, signs first then exact squares. Binary search on a dyadic grid gives adjacent valid chord endpoints including exact equalities. This makes no false assumption that observed f32 score determines the real chord exactly. Monotone query interval and stock edge refinement follows the previous sparse-update theorem. Computing these ideal brackets may itself cost arithmetic and raw access; nothing is asserted free.

## 3. Convert the sparse chord baseline into a lazy score-key floor

Use increasing key numeric component k=−s (descending score), then increasing ID. Pinned score comparator and canonical zero justify this. For an unread eligible nonzero row, the sparse true-chord intervals are U_i and L_i=max(L_i^s,b_i), with b_i=b_0 except exceptional stock label a where b_i=b_1, from separation and the two stock upper minima. Its safe actual key interval is
 K_i^+=−low(U_i),
 K_i^−=−up(L_i)=max(−up(L_i^s),−up(b_i)).
The identity is exact because −up is nondecreasing, including flat binary32 steps. Thus the global chord floor remains a global key floor and at most one exceptional label for unread scores.

Maintain a balanced tree of all remaining eligible labels keyed by (K_i^+,id_i). For unread rows use a base lower-key tree (−up(L_i^s),id_i) with three smallest IDs in each subtree, as in the previous lazy-ranked proof. Directly known actual-score labels (kernel reads or proven zero vectors) have singleton exact key intervals placed in a separate known lower-key tree, not altered by the unread floor. The least possible other lower key is the minimum of the unread nonexception prefix query, the unread exceptional label if applicable, and the known exact-tree minimum; exclude the candidate. Cost O(log n), no bulk rebuild when the global lower floor changes.

A kernel read moves that row from unread to exact membership and updates its upper key. The actual known score is authoritative. If a newly tightened geometric interval ever contradicts a directly known score, treat this as inconsistent bounds or unsupported kernel and use a supported exact fallback; the guarded proof excludes such contradiction with valid evidence.

Take the least upper-key row and certify it only if its upper key is strictly smaller than every other eligible lower key (or no others remain). This is sufficient, with actual f32 ties and ID, to prove it truly first. Failure is NOT asserted necessary here: actual coordinates/rounding correlations may give stronger guarantees. Remove a certified row from remaining eligibility only, preserving stock evidence for later refinements. Repeat for the ordered prefix of k labels.

## 4. Scored-output readiness and cost

For scored output an unread returned row is numerically exact if both actual key endpoints coincide. A real chord interval need not be singleton, since RN32 may map the entire interval to one value. Directly known rows are automatically score-ready, and zero is canonical.

Maintain the prior pending-winner tree for unread returned labels whose base lower key is less than upper key. A nonexception such pending row is singleton exactly when upper key equals transformed floor −up(b_0); all its upper keys are at least that floor by safety. Therefore the maximum upper key among these rows excluding a equals that floor (or set empty) iff all are exact. Separately check any unread pending exceptional label against its own transformed floor. Directly known pending rows need not enter this tree. This gives O(log n) repeated readiness checks, then O(k) exact score materialization. Never infer a score if the interval spans multiple binary32 values.

Only changed sparse U or L^s values require associated mapped row updates, each O(log n) balanced-tree work plus endpoint rounding arithmetic. Global-floor changes are lazy. Raw kernel read state changes cost O(log n). If no separation succeeds, perform another legitimate exact read or fallback. Reading all remaining eligible vectors ultimately makes every key known for this supported finite score lane, proving exact termination. No universal sublinear behavior or optimal probe choice is established. Initial graph construction, real edge/coordinate bounds, filter creation and actual vector reads remain separate costs.

## 5. Native controls

Self-contained replay uses finite binary32 bit patterns (extreme/subnormal, repeated directions) and exact integer-scaled dot/norm ratios for real geometry; literal emulation of pinned compensated cosine_components and canonical numeric zero; exact rational E64 and exact ties-even binary32 endpoint rounding. It builds sparse chord interval tables (coarse dyadic stock edge/query prior bounds, positive and zero separation baselines), propagates metadata envelopes by independent shortest-path computations, tests actual score intervals at every state. A raw kernel score is marked known separately from a refined ideal chord interval; stock edge brackets are tightened during the same run. The unknown lower-floor, known exact, all-upper and pending trees are actual augmented AVL structures. Every emitted ID and each asserted ready score is checked directly against exhaustive actual kernel ranking with ID ties.

100 nonzero-query physical raw binary32 stocks, including duplicate directions, 25 zero stock rows, 27 equal-score banks and 28 canonical-zero scores; plus 12 all-zero-query controls returning exact canonical zero. Native checks: 84,136 exact chord comparisons, 5,219 real endpoint checks and actual f32 interval checks each, 521 actual raw reads, 521 edge refinements accompanying reads, 520 lazy mapped lower-key checks, 621 scored-readiness checks, 3,140 AVL updates. Exactly 311 labels emitted, 275 before all raw reads; 64 complete scored outputs certified before all reads, 17 with zero actual kernel reads in the given precise-initial-chord fixture. That is a high-precision metadata control, NOT a claim such bounds are free or available in a production ANN index.

Neither replay nor proof changes production TriviumDB, promises an actual speedup, or infers necessary floating-ranking certificate size from the metadata-only possible-real-metric model.
