# Joint automatic actual pin-span and paid low-rank region acquisition: witness-metric LP, rank threshold and deterministic partition

NAV, 2026-12-28. This combines the independently audited exact nonlinear coefficient-bucket conditional-interaction witness bank with the preceding rank-spreading metric LP/deterministic priority-radius rounding. It removes a major additional supplied input: the initial useful pin span need not be given or enumerated. A measured rank-k pin/paid rank-r region comparator yields one polynomially acquired affine pin span of rank O(k log N) for bounded literal factor scopes and fixed gap, then deterministic low-rank regions with true actual paid-owner accounting. No universal favorable comparator, raw rerun or NP inclusion.

## 1. Actual input and comparator, fixed witness bank before choosing pins

Use a verified target-covering actual remaining binary affine-label chart with nonzero actual GF(2) normal vectors ell_v on label IDs v∈V, n=|V|. Any prior fixed chart restrictions have already been included; constant labels substituted. Distinct IDs may share normals (parallel in their actual linear matroid), but keep their original ID semantics, and do not assume future global alias merges preserve factor scopes. A true phase pin span H fixes exactly all actual labels whose normals lie in H, with their actual affine offsets. Branching on that span costs at most 2^{dim H} true phase restrictions. More restrictive target-only canonical choices need their independent verified existence/coverage as in prior proofs.

There is a bank of explicit actual local factor tables f with disjoint ORIGINAL physical row owner groups, whole owner weight w_f equal to the count of owned physical row IDs, so Σ_f w_f≤N (N physical inventory size). Automatic rows/known constants can be accounted separately and need no interaction edges; unary constraints are retained. Use the already-proved categorical mixed-log coefficient-bucket theorem on each explicit table, before selecting any new pin span. For optional additive recorded SINGLE private witness cost vectors use the verified bounded-count weighted polynomial version. The theorem provides a polynomial-size bank of edge-labeled supports

(f, i,j,W),

where i,j are actual distinct label IDs in f's scope and W is a set of those actual scope label IDs including both endpoints. For ANY later conditioned set C, edge ij is active in f's exact all-observed-fiber interaction graph iff SOME original f-labeled witness W misses C. This exact equivalence was proved by restoring the two derivative category factors, reading each coefficient bucket's fixed tuple-pair category multisets, all-or-none survival at its common conditional profile, and no coefficient collision after removing doubled conditioned variables. The graph is precisely the common conditional Cartesian product partition (and additive recorded costs if weighted). We use this bank literally, not guessed witness supports or postpin numerical correlations.

Let h be the maximum cardinality of a stored W, and A an upper bound on the number of edges in a spanning forest of any one factor's interaction graph after any future pins; for example max_f (|scope(f)|−1) over nontrivial scopes. Both are actual measured positive integers (if no witnesses/nontrivial coupling exists, no structural pin/pay needed for this theorem). For literal ternary factor banks h≤3,A≤2 even if actual normals or their counts are large. Larger explicit macro tables have measured h,A; no constant bound asserted for them.

The comparator is stated precisely. Suppose there exist:
* a phase subspace H_* of rank at most k;
* a whole original owner paid set J_* of total actual cost P_*;

such that the union of the observed-fiber interaction graphs of all RETAINED factors f outside J_* after conditioning the actual labels C(H_*)={v:ell_v∈H_*} has connected components of quotient normal rank at most r modulo H_*. This is the LOCAL-table-product comparator from the bucket theorem, on the given fixed explicit bank without speculative extra alias merges. It allows virtual pin directions not corresponding to an actual label. The parameters k,r are measured integers, not assumed generically small. No H_* or owner set is supplied to the algorithm. We acquire one new H of bounded rank and a paid partition into low-rank regions.

## 2. Joint fractional pin and owner metric LP

On the n original remaining actual labels introduce:
* y_v∈[0,1], fractional pin scores;
* x_f∈[0,1], fractional whole-owner payments;
* symmetric pseudometric d_{uv}∈[0,1], d_{uu}=0, all triangle inequalities.

Let I range over independent sets of the actual ORIGINAL normal matroid on these labels (not an unknown quotient). Add the pin-rank budget inequalities

Σ_{v∈I} y_v ≤ k    for EVERY independent I.

Add the ambient rank-spreading inequalities

Σ_{v∈I} (1−d_{uv}) ≤ k+r    for EVERY actual u and every independent I.

The ambient cap k+r is intentional: the comparator's hidden H_* quotient rank r may allow its original ambient component ranks to be larger, and we never assume independent original normals outside H_* stay independent modulo H_*. Finally for EVERY precomputed actual witness (f,i,j,W) require

d_{ij} ≤ x_f + Σ_{v∈W} y_v.

This permits an edge to be metrically separated if its factor is paid, or its particular witness is hit by pins. Since the witness bank tests edge activity by at least one surviving witness, the inequality is imposed for EVERY witness individually, not just a union or an arbitrary one guessed before pin acquisition. Minimize Σ_f w_f x_f.

This is an exact rational LP with polynomial variables and explicit witness/metric rows. The two matroid inequality families have polynomial exact separation: for each family compute a maximum-weight independent set of the actual original linear matroid by ordinary deterministic greedy with GF(2) Gaussian rank oracle, weights y_v for the first and 1−d_{uv} for the second (for every u). We first check the simple box bounds, so these weights are nonnegative exact rationals. If the maximum exceeds the stated cap, return the actual violating independent-set row. Otherwise that family is satisfied. All row coefficients/RHS have polynomial bit size; the bounded well-described rational polytope therefore admits exact polynomial-bit-time LP optimization by the standard rational strong separation–optimization equivalence (Grötschel–Lovász–Schrijver, as used in the preceding rank-spreading proof). No symbolic rank heuristic or floating SDP threshold. If k+r≥1 the trivial metric d=1 on distinct labels, y=0,x=1 is feasible; if no labels remain the problem is trivial, and a zero total rank cap with unpinned nonzero normals has no nonempty ambient region. One may also use any independently verified rational feasible point and its known objective instead of optimizing; we use the exact optimum L in the bound.

### Integral comparator feasibility, with ambient rank and pins accounted correctly

Use the unknown comparator H_*, J_* only in the proof. Set y_v=1 if ell_v∈H_*, else 0, and x_f=1 for paid original owners J_*, else 0. For any independent ORIGINAL normal set I, its members lying in H_* have size at most dim H_*≤k. Thus the pin-rank inequalities hold.

Partition the unpinned actual labels into connected components of the retained comparator witness graph. Their quotient ranks modulo H_* are≤r by assumption, so EACH such component's ORIGINAL ambient normal span has dimension at most k+r: if U is its original span, dim U = dim(U∩H_*)+dim image(U modulo H_*)≤k+r. This is valid even when several original independent representatives become identical/dependent modulo H_*. Put all comparator-pinned actual labels in one further part (or omit empty part); its ambient rank≤k because all normals lie in H_*. Define d as zero within each of these parts and one across parts. It is a pseudometric. For every u and independent ORIGINAL set I, the spread sum is just |I intersect u's part|, bounded by that part's actual ambient rank≤k+r. Hence all the rank-spreading rows hold INCLUDING those centered at pinned labels.

For any original witness (f,i,j,W), if f paid its x_f=1 makes the metric inequality trivial. If W contains any comparator-pinned label, its sum y≥1 makes it trivial as well (whether or not another witness keeps the edge active). Otherwise the owner is retained and this exact witness survives C(H_*). Both its endpoints are unpinned, and the edge is active by the exact bucket theorem, so i,j lie in the SAME comparator component and d_{ij}=0. This proves every metric-witness inequality. It also explicitly accounts for virtual H_* directions: they influence the actual set of pinned readouts and quotient ranks, but no assumption that H_* is generated by actual labels is needed.

This comparator yields an exactly feasible LP point of objective P_*. Thus optimum L≤P_*. It is a structural relaxation; no claim that fractional y already represents actual pins or that LP zero proves global target feasibility.

## 3. Deterministic actual pin span by threshold, and surviving interaction edge bounds

Choose any rational threshold 0<τ≤1. From the exact feasible LP optimum set

H = span_GF2 {ell_v : y_v≥τ}.

This span is mechanically computed from actual normal IDs and may also contain other actual labels with small y. Pin ALL labels C(H), not just those at threshold. Its rank is bounded by k/τ: choose an actual independent basis of the high-y generating normals, each basis member has y≥τ, and the original independent-set pin-rank inequality gives τ·dim H≤k. This argument is exact; fractional pin scores are not asserted integral (a rank-one budget on the three nonzero normals of GF(2)^2 permits all y=1/2, whose span has rank two at this threshold, consistent with the factor k/τ).

Compute each factor's exact residual observed-fiber interaction graph via the precomputed witness bank after removing C(H). For any active residual edge ij of factor f, choose one of its surviving original witnesses W with W∩C(H)=empty. Every coordinate v∈W then has ell_v outside H and hence y_v<τ, by the definition of H (if y≥τ its normal would lie in H). The original LP row gives

d_{ij} ≤ x_f+Σ_{v∈W} y_v ≤ x_f+h τ.

This bound holds on every residual active interaction edge, regardless of which observed pin profile is later chosen. It does not assume inactive edges remain, or that quotient alias merges preserve the bank; original IDs were kept. Pinning additional small-y labels due to span closure can only deactivate more witness supports and cannot invalidate the argument.

For each f choose actual spanning trees of all its residual interaction components, collecting an edge forest T_f. Let e_f=|T_f|≤A (singleton vertices contribute none). Every actual residual interaction component is wholly within one final region iff every edge of its chosen spanning tree has both endpoints in one region, so it suffices to charge the split events on these literal forest edges. This avoids multiplying by all pairs in a possibly larger component or paying each independent component as a separate owner.

## 4. Deterministic rank-spreading ball partition and exact paid owner union

Restrict the ORIGINAL LP pseudometric to remaining unpinned label IDs V minus C(H). The ambient rank-spreading inequalities still hold for all independent subsets of this restricted ORIGINAL normal bank, with cap k+r. (Removing vertices only removes possible inequalities.) Apply the preceding deterministic radius/priority partition rounding, with centers all these remaining labels, radius R∈[1/4,1/2], each label assigned to earliest preceding-permutation center whose ball covers it. If no labels remain the structure is already trivial.

Every cluster lies in a radius≤1/2 pseudometric ball around its designated center (even if that center belongs to another cluster). For any independent ORIGINAL normal subset I of the cluster, each spread summand ≥1/2, so its size≤2(k+r). Hence actual ambient rank of that cluster≤2(k+r), and its quotient rank modulo the newly acquired H is no larger (compute the actual rank if sharper). This holds for every such radius/permutation. No use of comparator-specific quotient coordinates in the LP was needed.

For owner acquisition pay f exactly when some edge in its chosen residual spanning forest T_f is split across different clusters. Then every retained factor's residual conditional-interaction components lie in individual clusters (tree edge connectivity), hence its exact observed-fiber relation is a product across clusters, with additive recorded cost when its weighted graph was used. If f is paid we pay its WHOLE actual row owner group only once; no separate physical payment is inferred for its tree edges. All actual original row IDs are tracked.

The previous exact radius probability bound for a set of diameter δ applies to the two endpoints of each actual forest edge. At fixed radius first center whose ball meets the two endpoints causes their split iff it only partially covers them; integrating R uniformly over [1/4,1/2] and sorting centers by minimum distance to that pair gives split probability ≤4H_n δ (use original n as an upper bound if some centers removed). Here δ=d_{ij}≤x_f+hτ. Consequently the expected sum-over-tree-edge surrogate cost is at most

4H_n Σ_f w_f e_f (x_f+h τ).

The ACTUAL total owner payment P (deduplicated original IDs) is ≤this surrogate per realization, because one owner costs w_f once if ANY of its tree edges splits. Thus its realized bound follows by derandomizing the same surrogate, not by summing actual owners twice. Since e_f≤A, Σ_f w_f≤N and LP objective L≤P_*, the expected surrogate is at most

4 H_n A (L+h τ N) ≤ 4 H_n A (P_*+h τ N).

One may retain the stronger measured sum over e_f and actual LP x_f, or even use each actual forest edge's measured d_{ij}, rather than only these worst-case constants.

Derandomization is exact and unchanged from the previous rank-spreading theorem. Enumerate midpoints of all positive intervals between the actual rational remaining d-distance breakpoints in [1/4,1/2]. For each such midpoint compute the sum of w_f times the exact earliest-intersecting-partial probability for each chosen forest edge's endpoint pair (number partial centers divided by number intersecting centers). Choose a minimizing midpoint; its expectation is at most the integral average bound. At this radius build the center permutation greedily by exact conditional expectation of that SAME finite surrogate: if a prefix already has a first intersecting center for a pair, its split indicator fixed; otherwise it is the fraction of remaining intersecting centers that are partial. Choose next center minimizing the conditional sum, possible by averaging over all remaining choices. The complete actual permutation's surrogate is at most the initial expectation, hence the actual paid owner UNION count obeys

** P ≤ 4 H_n A (P_*+h τ N). **

All distances, counts, conditional probabilities and comparisons are exact rationals; cluster rank and original paid row counts are verified afterwards. The preceding independently replayed six-label/two-interval control of the radius/priority formula (1,440 exact permutation checks) applies identically to this pair-set surrogate. No continuous random sampling, unverified approximation or random optimizer acceptance is required.

Thus the LP plus threshold plus deterministic partition ACQUIRES a pin span of rank ≤k/τ, clusters of quotient rank≤2(k+r), and an actual paid whole-owner set with the displayed quantitative bound. These are conditional comparator-relative guarantees, not an exact optimum pin/pay promise.

## 5. Fixedgap scaling and actual local target solving

Let a stipulated native fixedgap threshold be rational εN, 0<ε≤1 (or use any known smaller positive rational constant). For h,A,H_n positive choose

τ = ε / (16 H_n A h).

This lies in (0,1] and is exact rational. The additive contribution in the preceding paid bound is then εN/4. If a comparator exists with

P_* < ε N / (8 H_n A),

the acquired actual paid count is <3εN/4, hence strictly <εN. The pin rank is at most

dim H ≤ 16 H_n A h k / ε,

and each cluster quotient rank ≤2(k+r). For literal arity-three actual factor scopes h≤3,A≤2, fixed ε and H_n=O(log N), a measured comparator k=O(log N), r=O(log²N), and the stated small paid count yields acquired pin rank O(log²N), local region quotient rank O(log²N). This is stronger than the older standalone coset greedy k=O(loglog N) acquisition threshold: the new algorithm finds a suitable span by one polynomial LP and threshold, without enumerating candidate rank-k spans or requiring H_* supplied. Larger macro scopes have explicit measured h,A and the formulas must be used rather than those constant-arity asymptotics.

Actual target solving uses the exact bucket semantics after C(H), as in the previous witness/rank and metric LP proofs. Enumerate all at most 2^{dim H} true phase restrictions on H. For each retained f require its actual pinned local profile to have an observed fiber; then replace its retained condition by the exact product projections on the acquired clusters, all of its residual interaction components lying wholly inside corresponding clusters. For binary affine labels a cluster's actual quotient normal span has rank≤2(k+r), so enumerate all its finite local linear extension phases on H plus that span consistent with the guessed H restriction. This lists every genuine target's regional assignment. Check all retained projected tables and minimize actual physical selected weight using the unary label/material costs or verified additive recorded macro witness costs, as appropriate. Independent regional solves combine by sum of their minimum costs, not the product of their branch counts, with original full factor tuple assembly/witness lookup. Constants and actual material ownership counted once. If a general recorded resource target is used, the prior exact independent resource convolution handles it, not an assumption that independent optima automatically meet a global quota.

As emphasized in the earlier quotient-rank theorem, independent regional affine extensions need not glue to a single global extension of an arbitrarily guessed virtual H phase. We make no such claim; the actual physical word and original constraints are the acceptance authority. For an exact target-covering model enforcing all original physical rows, any assembled word satisfying them is already a true original exact word. If some owners are paid or dependencies relaxed, the word may be outside globally odd parity, so legal W and full native D must be checked directly. Additional unmodeled hard/phase constraints require their independently verified backend; absence of one region's valid local target restriction excludes that branch, not an unrelated chart. Macro private witnesses/defaults for paid groups and original row ownership must already be valid under the actual chart; the LP does not invent such semantics.

On true covered YES some branch contains a true physical target of weight W=N/3. Regional minimum weight over its measured local target-containing models is therefore no greater than that true weight. The assembled actual Boolean word is legal W≤N/3, every RETAINED actual owner row count one by explicit table semantics, and its full native complement-parity defect D≤P by actual original row counting. This is verified directly (a paid owner may contribute at most its actual row count, with no duplicate charge). No need to trim or assume the paid word remains odd. Thus the displayed strict P<εN yields a true promise algorithm on the conditional measured class; conversely on fixedgap NO no such verified legal low-defect word can be output. If all phase branches/regional optimizations are infeasible or overweight under target coverage, that is exact target exclusion, not a generic LP lower gap.

Time: polynomial explicit LP/separation/threshold/partition acquisition, followed by

2^{dim H + 2(k+r)} poly(actual full table encoding, physical N),

for the stated local phase backend. With the constant-arity measured comparator parameters above this is deterministic quasipolynomial. No general existence of such comparator or universal NP⊆BPTIME(n^{O(log n)}) follows.

## 6. Strict actual coalesced-rank control and honest chart scope

Reuse the earlier positive shared-axis Fano panels. Take t rank-three binary character panels sharing a single nonzero normal z and each two private independent directions, all seven nonzero line labels per panel, six private. For every Fano triple use one positive row with one complemented literal, add complement rows through common forcezero q and its standard three force rows. Logical R=13t+4, full canonical odd phase dimension 1+2t: each panel character space is rank three and independent private directions once common z chosen. This and the proper positive 21-fold occurrence-cloud counts N_0=21R, true payload owner weight 3 per nontrivial triple, actual canonical private choices and connected exact all-zero state target were independently proved in the previous shared-panel block acquisition. We reuse that analytic carrier, no raw stock.

On the canonical actual table bank every Fano triple is irreducible: exactly three allowed local patterns, all three labels varying, so no nontrivial Cartesian partition of three coordinates. Its local interaction graph connects its entire scope. The unpinned actual union for all panels is connected through z with original rank 1+2t. A comparator chooses H_*=span(z) of rank k=1, P_*=0. Pinning that actual common label, all conditioned local interactions stay inside their own panel's private label set (or disappear); each residual panel component has quotient rank≤2 modulo H_*, hence r=2. There is an integral zero-payment LP point with y_z=1 (all actual normals in H_*), d=0 within the private panel groups (their ambient rank≤3=k+r, even though they may still span z), d=1 across, and z in the pinned part. It meets the ORIGINAL ambient spread constraints, exactly as required in Section 2. The joint LP optimum is therefore zero. One need not guess z in advance: the proved threshold and rounding acquisition gives some span of rank O(log N) (for fixed threshold gap and literal arity three) and low-rank regions with actual paid P≤εN/4 by the bound, even if the LP chooses a different fractional optimum. Supplying the integral comparator point itself would select z and pay zero, but the theorem does not require knowing it.

In contrast without ANY pin, to obtain original ambient component rank at most a fixed bound R' (e.g. 2(k+r)=6) by paying original factors, only c≤floor((R'−1)/2) whole panels can be completely untouched. Indeed all untouched panels have their connected local interaction unions including the common z, so they all lie in one residual global component of ambient rank at least 1+2c. Each other panel needs at least one distinct actual triple owner paid (no triple shared between them, only the label z). Thus any such pin-free paid rank comparator needs actual P≥3 max(0,t−floor((R'−1)/2)), a positive physical fraction as t grows. This is a strict measured coalesced-rank comparison, not an algorithm lower bound, and the source is easy YES. Additional favorable chart simplifications may solve it differently. Conditional accepted exact-rank repeated high-girth transfer is only the prior verified scope/multiplicity statement where the actual cover and canonical chart are verified; no new raw stock or arbitrary global gap claim.

The fractional pin cap itself has the simple strict arithmetic control noted in Section 3: three nonzero labels in GF(2)^2, k=1, all y=1/2 obey every independent-set pin inequality but threshold τ=1/2 selects rank 2=k/τ. This clarifies why the bicriteria threshold bound, not an unjustified integral rank-one LP claim, is essential. The deterministic pair rounding event/exact conditional expectation has the prior fixed exhaustive arithmetic control and independently verified proof.

## 7. Scope

The key new acquisition is the joint LP over actual fractional pins, witnessed edge activity and actual whole-owner payments with original-normal rank spreading. It has exact rational greedy separation, threshold rank accounting, exact surviving witness edge bounds, deterministic finite partition rounding and actual owner-union legality verification. It gives a concrete conditional route with k logarithmic and no supplied useful pin directions under small explicit witness/arity and comparator region rank/pay assumptions. No generic existence of that comparator, arbitrary owner factorization, unmodeled global phase gluing or NP inclusion.