# Explicit entropy-budget constant for weighted logarithmic-rank covers

## Theorem and distinction from matching

Let n→∞, L=log n. Fix a>0 and C<∞. For each n take any finite r_n-uniform weighted hypergraph with N_n≤n^C vertices, all weighted degrees in [1−n^-a,1+n^-a] and all distinct-vertex weighted pair codegrees ≤n^-a. Weights nonnegative; edges distinct after merging duplicates. Allow cover choices to be original hyperedges (overlap permitted) and singleton fallback vertices. No assumption on number of edges or algorithmic efficiency.

Suppose r_n/L→ρ∈(0,∞). Then for every β∈(0,a/2) its minimum integer cover T_n satisfies

    limsup (L T_n/N_n) ≤ J(ρ,β),

    J(ρ,β) = 4/β                              if β≤2ρ,
           = (1+exp(2−β/ρ))/ρ                 if β≥2ρ.        (1)

The equality at β=2ρ is 2/ρ. By taking β↑a/2 the same upper holds with limiting β=a/2. If instead r_n=o(L), including bounded ranks ≥2, then T_n=(1+o(1))N_n/r_n. The latter is sharp since every cover choice has at most r_n vertices. These are uniform deterministic asymptotic existence bounds over all such hypergraphs, not a near-perfect disjoint matching assertion. For logarithmic rank they need not be sharp; J is the optimum of the explicit degree-preserving rescale budget used here, not claimed optimal among all covering algorithms.

This strengthens the earlier logarithmic-rank weighted O(N/r) cover theorem (c4_log_rank_epoch_sharp_all_scale_local_final §§1–2) in two ways: any fixed logarithmic-rank constant ρ is admissible (one may immediately refine the rank if budget small), and explicit leading upper factor replaces absolute unspecified constant. No application to a physical shape bank is included in this abstract packet; that requires genuine codegree bounds and normalization.

Mechanism: keep independent covering rounds and exact uniform subset refinements, but use cumulative survival hazard s and total weight-rescale budget ∑ θ(m−1)≤β L. The sharp linearized degree error grows like exp((1+o(1)) budget), and initial noise scale n^-a/2, hence β<a/2 is safe. Choose rank schedule m(s)=min(r_n,c e^-s/2), optimizing ∫e^-s/m(s) given ∫m(s)≤β L; unlike a fixed rank, ranks decrease continuously as demands are already covered. This yields (1).

## 1. Exact degree-preserving rank refinement

For any current m-uniform weighted edge bank with m≥2, and desired integer 2≤k≤m, replace each m-edge e of weight w by all k-subsets, each weight

    (m/k) w / binom(m,k).

Merge identical derived subsets. Each vertex originally in e is included in fraction k/m of these subsets, so its weighted-degree contribution preserved exactly. Each pair fraction k(k−1)/(m(m−1)), so codegree multiplied by (k−1)/(m−1)≤1. No new demanded vertices or paid cover choices appear. Every derived edge has an original ancestor containing it; any selected derived edge can be replaced at cost one by an original edge serving all those same vertices (possibly extra). Recursively all later rank refinements and edge removals retain this ancestry. This exact algebra holds for any nonnegative real weights; computational enumeration may be enormous, not asserted efficient.

## 2. Accurate one-round degree and error estimates

Current rank m≥2, weighted degrees in [1−ε,1+ε] for ε≤1/2, pair codegrees≤τ. Every current edge weight≤τ because it contains some distinct pair. Use small coin parameter θ= L^-3 throughout all rounds in this proof (m≤O(L), so θ m²=O(1/L)). Independently select each edge e with probability θ w_e, which ≤1/2 in applications. These selected edges are paid cover choices even if overlapping. Remove all vertices touched by any selected edge, keep only wholly surviving edges, multiply every remaining weight by exp(b), b=θ(m−1). If degree bound later fails, abort and pay all remaining vertices singly. This is the same covering round as earlier rank-halving theorem, but we now keep the precise main coefficient of degree error amplification.

Condition on a fixed vertex v surviving. Its incident edge coins are all unselected, and every nonincident coin remains mutually independent with original probabilities. For edge e through v, the sum W_e of weights of non-v edges meeting e\{v} satisfies

    |W_e−(m−1)| ≤ (m−1) ε + C m² τ.                         (2)

Indeed sum degrees of its m−1 other vertices; contributions of edges containing v are at most (m−1)τ by codegree; overcount of non-v edges meeting multiple of these vertices bounded by sum over pairs of them of codegree (multiplicity k−1≤binom(k,2)). Error from degrees is exactly ≤(m−1)ε. Also W_e≤C m. Conditional survival probability of e is product over those forbidden edges (1−θ w_f). Its logarithm is −θ W_e + O(θ² τ W_e), since w_f≤τ and θw_f small. Upon common rescale exp(b), probability multiplier lies between e^(−X) and e^X, where

    X = b ε + C θ m² τ.

The expected rescaled degree of surviving v is therefore in d_v [e^(−X), e^X] with |d_v−1|≤ε. For every fixed δ>0, whenever ε and X sufficiently small (uniform all m), we obtain the important accurate bound

    | E[d'_v | v survives]−1 |
       ≤ [1+(1+δ)b] ε + C_δ θ m² τ.                        (3)

This is from ε+(1+ε)(e^X−1), using (1+ε)(e^X−1)≤(1+δ)X when ε,X small. The main amplification coefficient is 1+δ, not an unspecified absolute factor. This allows a precise exponential budget almost a/2.

For concentration condition v survives and let Y_v be its new weighted degree before common rescale. Flipping the independent non-v edge coin f can change it by at most

    L_f = ∑_{u∈f} codeg(v,u) ≤ m τ,

because only incident edges meeting f can be deleted/restored. Summing sensitivities weighted by coin probabilities gives

    ∑_f θ w_f L_f ≤ θ ∑_{u≠v} codeg(v,u) d_u
                    ≤ C θ(m−1)d_v ≤ C θ m,

since sum pair codegrees over partners of v equals (m−1)d_v in an m-uniform weighted hypergraph. Hence ∑_f θ w_f L_f²≤C θ m² τ. The independent Bernoulli bounded-differences martingale inequality yields, for x>0,

    Pr{|Y_v−E[Y_v|v survives]|>x | v survives}
       ≤2 exp[−c x²/(C θ m² τ + m τ x)].                    (4)

To verify variance version directly, in the Doob martingale exposing each independent coin, the conditional increment is (X_f−p_f) times the difference of the two possible conditional future means, absolute difference≤L_f by sensitivity. Increment bounded L_f, conditional variance≤p_f L_f². The standard conditional Bernstein mgf iteration (or Freedman bounded increment inequality with deterministic variance bound) gives (4) using max L_f≤mτ and sum above. This is conditional on survival; unconditional probability of surviving AND exceptional no larger. Rescale factor e^b≤2, so a deviation x in Y_v yields at most 2x rescaled error.

Finally at any good round, number of selected edges has conditional expectation

    θ ∑ w_e = θ/m ∑_v d_v ≤ (1+ε) θ |V|/m,                (5)

and each vertex's survival probability product ≤e^(−θ d_v)≤e^(−θ(1−ε)). Overlap of choices does not affect these valid expectation bounds (we pay every selected edge, later merging duplicates only reduces cost).

## 3. Exponential budget controls degrees and pair codegrees

Consider any deterministic nonincreasing sequence of integer ranks 2≤m_i≤r_n=O(L), finitely many rounds R_n≤polylog(n), allowing exact subset refinement between any successive ranks as in §1. Let common θ=L^-3, and cumulative

    B_i = ∑_{j<i} θ(m_j−1).

Assume final budget B_R≤β L+o(L) for fixed β<a/2. (Can equivalently allow any fixed slightly larger β'<a/2 eventually.) Pair codegrees deterministically bounded at every round by

    τ_i = n^-a e^(B_i),

since removing vertices and rank refinement only decrease, rescale multiplies by exactly e^b. Even on no degree success history until abort, bound holds. Thus max τ_i≤n^(-a+β+o(1)) polynomially small.

Choose fixed small δ>0 and η>0 so

    (1+δ)β + η < a/2.

Use deterministic error recursion starting ε_0=n^-a and, in each round,

    ε_(i+1) = [1+(1+δ)b_i] ε_i + C_δ θ m_i² τ_i
                  + 2 n^η sqrt(τ_i).                       (6)

Rank refinements between rounds preserve degree exactly, so no extra error. Unwind:
∏_{j>i}(1+(1+δ)b_j)≤exp((1+δ)(B_R−B_i)); multiplying τ_i=n^-a exp(B_i) or sqrt τ_i=n^-a/2 exp(B_i/2) cancels rather than worsens their earlier exponents. In particular all envelopes, using θ m_i²=O(1), satisfy

    max_i ε_i ≤ exp((1+δ) B_R) polylog(n)
                    [n^-a + n^(-a/2+η)]
               = n^-c_0                                   (7)

up to reducing c_0>0 for all large n. This follows directly by bounding each term in unrolled sum by exp((1+δ)B_R) times corresponding initial exponent; subtraction of B_i only improves. Thus ε_i,X small enough to justify (3) inductively, and ε_i≤1/2 always on good histories.

In (4) choose x_i=n^η sqrt τ_i, polynomially vanishing uniformly since β<a/2 and η sufficiently small. Denominator ≤C τ_i because θ m_i² bounded and m_i x_i=o(1); exponent ≥c n^{2η}. Hence conditional surviving degree error exceeds (6)'s allowance prob ≤2 exp(−c n^{2η}). Iterated union bound over at most N_n≤n^C vertices, polylog rounds, conditional on good history before each round, proves abort probability smaller than every n^-J. At abort pay all remaining vertices singly, cost≤N_n, negligible relative N_n/L (or N_n/r_n), even if N_n small. This completes validity of arbitrary scheduled decreasing ranks under stated beta budget, no assumption of matching or independence of vertex survivals.

## 4. Total expected cost from cumulative hazard

Let s_i=i θ be survival hazard before round i (so s_i=∑_{j<i}θ independent of rank). Let V_i count remaining vertices on good histories (set zero if abort, paid fallback separately). By survival bound and ε_max=n^-c0, iterating conditional expectations gives

    E |V_i| ≤ N_n exp(−(1−ε_max)s_i).

If terminal s_R≤polylog(n), then ε_max s_R=o(1), so uniformly (1+o(1)) N_n e^-s_i. From (5) expected selected count over all rounds on good histories bounded by

    (1+o(1)) N_n ∑_{i<R} θ e^-s_i/m_i.

Final leftover singleton cost in expectation ≤(1+o(1)) N_n e^-s_R, plus negligible rare-abort fallback. Any selected refined edge replaced by an original ancestor (already pays at most one). Thus deterministic minimum cover ≤total construction expectation. No disjointness needed.

## 5. Optimal continuous rank schedule with explicit cost integral

Let r=r_n, budget B=β L. Ignore rounding ranks momentarily. For any nonincreasing real rank profile m(s)∈(0,r] on s≥0, want minimize

    J_int = ∫_0^∞ e^-s/m(s) ds  subject to ∫_0^∞ m(s) ds≤B.

This is the specific expected-cost upper and budget, not an optimization over all covers. It has exact continuous solution

    m*(s) = min(r, c e^(-s/2)),

with c>0 chosen to make budget equality. Proof: pointwise minimize e^-s/m+λ m over 0<m≤r for λ>0, strict convex in m, unconstrained minimizer λ^-1/2 e^-s/2, cap at r. Its integral monotone continuous from0 to∞ as c varies, choose equality. Then comparing integrated objectives and budget to any admissible m shows its minimal J_int. Profile automatically nonincreasing.

If B≤2r, c=B/2≤r, yielding integral cost 4/B. If B>2r, profile holds rank r on 0≤s≤s0=B/r−2, then r e^(-(s−s0)/2); integrals budget r s0+2r=B and cost

    (1−e^-s0)/r + 2 e^-s0/r = (1+e^{2−B/r})/r.           (8)

These are exact formulas, including equality B=2r.

For r/L→ρ>0, initial m*(0) comparable r and→∞. Implement discrete rounds at s_i=i θ, ranks m_i=floor(m*(s_i)) (always ≤r, nonincreasing, starting possibly refined). Stop before m_i falls below r^(1/3); all used ranks→∞. Since profile exponential decline after at most bounded s0, terminal s_R≥(4/3)log r−O(1), s_R=O(log r), so final singleton cost N_n e^-s_R=o(N_n/r). Number rounds O(L³ log L) polylog. Discrete budget ∑θ (m_i−1)≤∑θ m*(s_i)≤B+θ r=B+o(1), using monotone left Riemann sum over whole decreasing profile; satisfies §3 with beta margin. Exact subset refinements allow all rank decreases; no cost.

Replacing real m*(s_i) by floor creates relative 1+O(r^-1/3)=1+o(1) in 1/m. Integrand e^-s/m*(s) varies by factor 1+O(θ) on each mesh interval because its log slope −1 on plateau, −1/2 afterwards (continuous at switch); thus discrete cost sum through terminal ≤(1+o(1)) whole integral J_int. Section4 gives T_n≤(1+o(1)) N_n J_int+o(N_n/r). Multiplying by L/N_n and substituting r/L→ρ,B/L=β yields (1). This is uniform as long as fixed a,C,ρ,β with strict gaps; all error bounds independent hypergraph size beyond N≤n^C. Taking β→a/2 after n limsup gives the limiting constant (not running budget at equality).

## 6. Sublogarithmic rank: asymptotically integral cover

If r=r_n=o(L) and r→∞, then B/r→∞ and eventually B>2r. The continuous optimum (8) is (1+o(1))/r. Use same discrete schedule, but may cap terminal earlier at s_R=2 log r if plateau is very long. More precisely stop when either s_i≥2 log r or m*(s_i) falls below r^(1/3). Rank used≥r^(1/3), so Riemann/floor estimates same. In either case final e^-s_R=o(1/r): if cap s_R≈2 log r, true; if rank drop before cap, exponential part after nonnegative s0 gives s_R≥(4/3)log r−o(1). Total rounds polylog, budget ≤B+o(1), degree/error valid. Thus T_n≤(1+o(1))N_n/r; lower N_n/r immediate for any cover.

For bounded r≥2 (including arbitrary bounded subsequences), keep fixed rank r and run θ rounds until cumulative hazard s_R=√L (rounded by θ), budget r√L=o(L) hence safe, rounds polylog, final leftover e^-√L=o(1/r), expected cost N_n/r times (1+o(1)) by direct geometric hazard integral. Same proof of degree error, θ m² small. Any sequence r=o(L) has every subsequence further bounded-r or r→∞ subsequence, so the normalized upper convergence holds in general. If r=1 trivial exact N. This conclusion is about covers by original edges/singletons; no matching assertion.

## 7. Limits of application

The previous theorem used rank-halving epochs and unspecified absolute degree-amplification constants, required a sufficiently small constant times log n, and gave O(N/r). Here we can spend a quantitative budget arbitrarily close to a/2 L, keep the exact leading hazard cost, and refine to any downward sequence as needed. It also immediately proves sublog rank asymptotically unit fractional factor. The underlying high-degree/codegree hypotheses are substantive; a fractional cover with degrees only ≥1 or large shared pairs must be normalized separately (subset thinning and dummy padding are possible but need actual pair controls). No physical geometry is inferred in this independent packet, and the entropy budget may be conservative due to accumulated noise. In particular the independent Bernoulli rare-load example's logarithmic-rank integrality gap is not contradicted: fixed finite β/ρ need not make (1) approach 1/ρ.
