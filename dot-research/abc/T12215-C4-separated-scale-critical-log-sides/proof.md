# Scale-form power staircase and logarithmic sides of critical transitions

## Theorem

Use the global unrestricted actual SPD integer pair-palette of analytic nonconic near-round oval germ (positive e or effective tangent, arbitrary e_n), fixed comparable measurable angular density f, full true outsider selection. Let H=H_n>0 be a deterministic guard-length threshold, define D=n⁶H⁴, S=n³H², μ=n⁶H⁵. For any FIXED integer k≥2 suppose ONLY

    H/μ^(k−1) →0,       μ^k/H →0.                           (1)

Then for fixed mark annulus a∈(0,1), global integer palette E_ann for all true unordered pairs with four real cyclic guard gaps sum∈[aH,H], and E_tail for sum≤H, satisfy

    E_ann/D → (1−a⁴)d_0/k,
    E_tail/D → d_0/k,                                      (2)

in probability and expectation, d_0=(∫_(S¹) f³)^2/48, uniform positive germ parameter/tangent. This strengthens c4_global_power_guard_plateau_staircase_final from fixed strict power exponents to ALL scales satisfying separated load thresholds (1), including log or arbitrarily slowly varying approaches to either boundary, no fixed polynomial exponent gap. It still excludes exact finite critical threshold H^-1 μ^j→λ∈(0,∞) and physical circle, central ordinary gap scale, all-gap palette.

In particular at transition exponent α_j=6j/(5j−1), j≥2, write

    H=n^-α_j L_n,    L_n slowly varying bounded by n^o(1) both directions.

Then H^-1 μ^j = L_n^(5j−1). If L_n→0, plateau j remains (coefficient 1/j); if L_n→∞, plateau j+1 (coefficient 1/(j+1)). Includes H=n^-α_j (log n)^λ, λ<0 versus λ>0. If L_n tends positive finite constant, genuine critical window not solved here. Also near α_1=3/2 from just-larger H such that S→∞ (e.g. H=n^-3/2 L_n, L_n→∞ and n^o(1)), condition (1) holds for k=2 because μ/H=S²→∞ and μ²/H=n^12 H^9=n^-1.5 polylog→0; thus cost half abundance there too. No result when S bounded/vanishes.

We prove by exact substitutions to preceding true geometric factorial proof and an elementary fixed-rank coverage rounding lemma with codegrees merely o(1), tracking L1 degree error instead of uniform vertex-by-vertex success. The latter is a special known asymptotically integral regime (e.g. Kahn's fractional matching theorem, 1996, DOI 10.1002/(SICI)1098-2418(199603/05)8:2/3<149::AID-RSA5>3.0.CO;2-Y), not claimed as literature novelty; include self-contained cover proof to avoid requiring polynomial codegree. The new physical result is extension to separated load thresholds arbitrarily close to transition.

## 1. Scale consequences of (1)

Since μ=n⁶H⁵, conditions equivalent

    n^(6(k−1)) H^(5k−6) →∞,
    n^(6k) H^(5k−1) →0.

Thus H≫n^-α_(k−1) and H≪n^-α_k (with α_l=6l/(5l−1)). In particular H→0, nH→0 polynomially, g²=o(H) for max gap g=O(log n/n), S=n³H²→∞ (possibly slowly for k=2 at α_1 boundary), D=S²→∞, μ→0 polynomially since α_k>6/5 fixed k. Also H^-2 polynomially bounded, so choosing sufficiently large fixed K_0 ensures H^-2 μ^K0=O(n^-J) for arbitrary fixed J. These basic consequences retain all elementary error comparisons of old proof: nonisolated extra-guard count O(n^7 H^5)=o(D); near-triad count O(n^9 H^7)=o(D); adjacent/shared guard counts O(n^4H³+n^5H⁴)=o(D), since n²H→∞. Demand isolated mark LLN requires only S→∞ and nH→0 by exact second factorial proof (not polynomial growth). All geometric chart assumptions unchanged H→0 and g²=o(H).

## 2. Fixed-rank weighted covers with merely vanishing codegree (self-contained)

Lemma: let any sequence of finite fixed R-uniform weighted hypergraphs (R≥2 constant), N→∞ vertices, nonnegative weights, max weighted degree uniformly bounded, total L¹ degree error ∑_v|d_v−1|=o(N), and max weighted pair codegree τ=o(1). Then integer cover by original edges and singletons has size ≤(1+o(1))N/R. In particular nearunit uniform degrees and codegree o(1) suffice no polynomial rate. This is compatible with classical fractional matching/cover results; elementary proof for overlapping covers follows.

Fix small constant θ0>0 and integer T finite (will choose θ0→0 and T large AFTER n-limit). At each round with remaining R-uniform induced graph, independently select edge e with prob θ0 w_e (≤1/2 eventually since w_e≤τ times constant), count selected as paid cover choices, remove all touched vertices and all incident edges, rescale remaining weights by exp(θ0(R−1)). After T rounds pay remaining vertices singly. No need abort on individual bad degree. Deterministically all current degrees bounded by D_max exp(θ0(R−1)T)=fixed constant D_* and pair codegrees ≤τ exp(θ0(R−1)T)=o(1): deletion only decreases. Let A=∑_{remaining}|d_v−1| track L1 error (random), V count remaining.

Condition on fixed vertex v surviving a round. Its incident coins are all unselected, nonincident remain independent. For each edge e through v, total weight W_e of forbidden non-v edges meeting e\{v} differs from ∑_{u∈e\{v}} d_u by ≤C_R τ_cur (subtract edges through v, pair-overcount as usual). Thus

    |W_e−(R−1)| ≤ ∑_{u∈e\{v}} |d_u−1|+C_R τ_cur.

Survival probability product log=−θ0 W_e + O(θ0² τ_cur W_e), with W_e bounded. After rescale exp(θ0(R−1)), expected contribution difference from original edge weight ≤C θ0 w_e[∑_{u∈e\{v}}|d_u−1|+τ_cur] using bounded exponent differences (R,D_*,θ,T fixed constants). Therefore conditional expected new degree ḍ_v has

    |ḍ_v−1| ≤ |d_v−1| + C θ0 ∑_{e∋v} w_e∑_{u∈e\{v}} |d_u−1|
                             + C θ0 τ_cur d_v.

Conditional variance of rescaled new degree ≤C τ_cur: independent coin f sensitivity L_f≤R τ_cur, and ∑ θ0 w_f L_f≤C θ0(R−1)d_v as in explicit budget cover proof (degrees D_* bounded). Efron–Stein independent-coordinate bound gives Var≤∑ p_f(1−p_f)L_f² times constant rescale≤C τ_cur. Thus expected absolute deviation from conditional mean ≤C sqrt τ_cur. Unconditional contribution of surviving v to next A is at most its conditional error bound above +C sqrt τ_cur (survival probability≤1). Sum all v; the double sum equals
    (R−1)∑_u d_u |d_u−1| ≤C A.
Hence conditional current-history
    E A_next ≤ (1+C θ0) A + C sqrt τ_cur N.
Since T fixed and initial A=o(N), iterating gives E A_j=o(N) for each round, NO union bound over bad vertices needed.

Each vertex survival probability≤exp(−θ0 d_v)≤e^-θ0+Cθ0|d_v−1| by Lipschitz exponential on bounded degrees. Thus E V_(j+1)≤e^-θ0 E V_j + Cθ0 E A_j, giving E V_j≤e^(-θ0 j) N+o(N). Expected selected edges at round j = θ0/R ∑ d_v ≤θ0/R (V_j+A_j). Sum T rounds and singleton tail:

    E cost ≤ θ0/[R(1−e^-θ0)] · N + e^(-θ0 T) N+o(N).

Choose θ0 small to make θ0/(1−e^-θ0) close1, then T large fixed to make tail small relative N/R, then n→∞. Minimum cover at most expected construction. Thus ≤(1+o)N/R. All constants can depend fixed R,θ0,T and initial D_max, but no n rates. This is explicitly overlapping cover not near-perfect matching. Finite rounds means degree/codegree errors need only vanish, not polynomial n. Established as elementary special cover lemma; alternatively Kahn's 1996 bounded-rank small weighted pair-co-load fractional matching theorem on padded nearunit weights implies near-perfect matching plus singles. We do not claim classical integrality conclusion as new.

## 3. Global all-SPD lower under separated limits (1)

Repeat global staircase lower, which already only needed scale limits:
- finite compact regular strong-triple rectangle union K approximates full density (uniform e by finite parameter cover), isolated active centers abundance D_iso(K)/D→d_K in probability from §1 old proof using S→∞ (not polynomial).
- positive-ray gates and shared-endpoint triad lemma unchanged deterministic H→0, g²=o(H). Near-triad discarded expected O(n^9H^7)=o(D). Remaining global mesh gate matching, fixed l distinct demand factorial ≤C μ^l by disjoint guarded triples.
- Grid O(H^-2). Expected #gate with ≥k+1 load relative D is C H^-2 μ^(k+1)/D=C μ^k/H→0 by (1), Markov. All grid loads≤fixed K0 whp from (poly-small μ and polynomial grid size) as §1. Hence high union covers o_p(D) true retained K demands even if limit decay slow. Remaining actual shape covers≤k via single nearest gate (all sharing handled).
Thus liminf probability/mean≥d_K/k, let K density→full. No changes to geometry or coincidence cases; strict rate replaced by actual scale limit.

## 4. Local upper under separated limits: moving far separation and codegree threshold

Use exact same local weighted k-subset bank (3) of global power staircase, fixed regular patch P with small buffer P^+, isolated actual shape load matching order reversing, reciprocal width h, Poisson weighted mean μ_B≈μ, true expected coarea total W≤(1+o)d(P^+)D/k. All one-list conditional factorial expectations factor via disjoint triples with errors O(1/S+nH+H+1/n)=o(1), no polynomial need.

For each pinned isolated target, use helper p' outside fixed small δ neighborhood of p, exact conditional helper mean within factor1−Cδ−o to reference, as prior. Put r=k−1. Earlier chose constant γ with H^γ/μ^r→0 and H^γ≫H; not possible fixed γ at transition. Replace by geometric-mean separation

    h_far = sqrt(H μ^r).

By left limit (1), h_far/H=√(μ^r/H)→∞, h_far/μ^r=√(H/μ^r)→0, and h_far→0. For any two target-line shapes with |t−s|≥h_far, true root discrepancy of helper p' outside δ≥cδ h_far≫H, no identical helper pair, as exact dual great-circle argument before. Union two order-reversing load matchings consists only paths; nontrivial overlap ratio S^-(l−1)→0 since S→∞, finite r. Near shapes t diff<h_far contribute fraction O(h_far) times normalized factorial product ≤C μ^-r (at most r isolated repeated edges), so variance contribution O(h_far/μ^r)→0. Thus conditional target degree lower mean≥(1−Cδ−o)^r and variance o(1). Scale slack and choose δ small, failed degree fraction expected o(D).

For small real weighted pair codegrees, delete all weighted k-subsets containing any near-line pair with slope/intercept distance<d0, now choose

    d0 = sqrt(H/μ^r) →0,  with d0≫H.

Same conditional expected lower degree loss O(d0) from restricting any two helper p coordinates within O(d0) in disjoint matching factorial, and anchor-helper close excluded by δ. Thus deletion preserves degrees≥1 for all but expected o(D) target vertices after slack (Markov). On good constant-maxload event (polynomial bound from §1), remaining pair codegree ≤C H/(d0 μ^r)=C sqrt(H/μ^r)=o(1). This may be inverse-log rather than n^-a, hence previous quantitative rank budget theorem replaced by fixed-rank lemma §2. 
Trim real degrees1 by exact per-vertex subset weights, pad uniform rank R=2k with N_D=ceil(R W−V)≥V dummy labels, mixed/dummy codeg O(1/N_D), dummy degrees within1/N_D of1. If V≤D^.9 individually pay o(D) (D→∞); otherwise N_D→∞. All weighted pair codegrees o(1), max degrees bounded, L1 error o(N). Apply fixed-rank lemma §2 to obtain actual cover ≤(1+o)N/R=(1+o)W+o(D). Uniformity over allowed random banks follows lemma's constants with initial error/max codeg bounds deterministic tending0, or sequential contradiction. Translate original ancestor shapes/full outsiders, dummy ignore, singleton fallback actual. Rare max-load failure O(n^-J) fallback n² negligible D→∞. Therefore local upper d(P^+)/k times slack, limits to d(P)/k. No log/power error rate needed for relative expectation since failed fraction uniform o(1) integrated against O(D) target count.

## 5. Global sum and transition implication

Same as previous global theorem: finite regular patches covering all but small angular area η, sum local integer upper, omitted six-distinct-label pairs expected≤C η D, guard coincidences adjacent/shared labels expected o(D) §1. Let η→0; lower §3 matches, probability convergence from nonnegative + matching mean upper. Cumulative via any a>0 annulus lower then a↓0, upper pay small mark sum<aH individually O(a⁴D) plus negligible coincidence cases. Uniform positive e_n/tangent same compact parameter chart arguments. Thus (2).

At critical exponent α_j, H=n^-α_j L_n, α_j(5j−1)=6j, so μ^j/H=L_n^(5j−1). Adjacent threshold inequalities with j−1 or j+1 exponent have strict power margins for slowly varying L_n=n^o(1). Hence L_n→0 gives k=j in (1); L_n→∞ gives k=j+1. This closes log-sided boundaries (incl log power λ≠0), leaves true critical window finite positive L_n. The fixed-rank covering lemma makes this possible despite vanishing codegree rates much slower than any n-power. No exact transition finite-window coefficient asserted.
