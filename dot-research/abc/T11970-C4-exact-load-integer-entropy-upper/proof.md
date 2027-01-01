# Actual integer local shape-cover coefficient from exact-load entropy and explicit rank budget

## Statement and scope

Use physical local regular strong-contact annulus of c4_physical_entropy_weighted_fractional_upper_final: f fixed comparable measurable angular density, L=log n, M=n^(6/5)L^(-1/5), H=θ/M fixed θ>0. Actual SPD bank Ω in bounded effective affine shape coordinates B=(t,u), genuine full-stock strict pair selection (or tangent model), complete load Z_B across its separated strong chart I×J of all actual pairs with four guard sum≤H. Uniform Δ≠0, strong root support, fixed separated arcs, Λ(B)>0 continuous:

    μ_B/L→Λ(B)=θ^5/120 ∫_{I:φ_B(p)∈J}
                     f(p)^3 f(φ_B(p))^3 (1+|φ_B'|) dp,

where μ_B exact Poisson mean. Target patch P=I_0×J_0 inside I×J with exact compatibility lines u=ℓ(t;p,q) interior of bank for t∈T. Shrink patch further so slope/intercept pair map is bi-Lipschitz (possible by Δ≠0). Target marks m actual four nearest guard gaps/H, a≤|m|_1≤1 for fixed a∈(0,1). Let E_ann be minimum INTEGER actual physical shape palette covering all such true target pairs against every full-stock outsider, allowing all SPD shapes (not only grid). We construct with bounded bank + individual fallback, thus an upper on unrestricted E_ann.

Choose any entropy parameter r∈(0,6/5), the FULL fractional entropy range. Define w(B)>1 by Λ(B)(w logw−w+1)=r, z_r(B)=Λ(B)w(B), Z_*=max_{B∈Ω} z_r(B)>0. Let g continuous nonnegative satisfying the same entropy-weighted physical strip constraints as fractional theorem:

    ∫_T g(B_t) w(B_t) ω(t;p,q,m) dt ≥1   all target pairs/marks,

where B_t=(t,ℓ), ω is exact first-order TWO-SIDED actual u-width from that theorem. Then let

    β_* = (1/2) min(6/5−r, 3/5),
    A(ρ,β)=ρ J(ρ,β)
       = 4ρ/β                   if β≤2ρ,
       = 1+exp(2−β/ρ)           if β≥2ρ,

with J from c4_explicit_entropy_budget_rank_cover_final. We prove

    limsup E[E_ann]/M ≤ A(Z_*,β_*) (1/θ) ∫_Ω g(B) dB,
    Pr{ E_ann/M ≤ A(Z_*,β_*) θ^-1∫g + ξ } →1  (each ξ>0).    (1)

The limit parameters in (1) are taken with strict margins then approached, not run at equality of probabilistic budgets. One may optimize over continuous feasible g, bank, r and local θ subject to assumptions. This is a real INTEGER upper coefficient of local guard annulus, not an exact leading constant or proof global mean converges. It does not assert factor arbitrarily near1 for physical logarithmic loads, and does not rely on near-perfect matching.

New mechanisms versus earlier unspecified-O(log-rank) upper: select shapes with EXACT deterministic high load k_B (not merely ≥k_B), so rank cap Z_* is actual selected entropy level rather than global extreme max over all grid cells. A Palm-contained true request shifts exact Poisson mass by one, insertion bias k/μ. To ensure exact equality of full actual other loads, impose a void in two tiny target neighborhoods of width H log² n; conditional probability 1−poly-small, only target remains locally, all other actual selected pairs computed from residual stock. This transfers previous entropy-weighted fractional cover to exact-load bank. Then genuine geometric slope/intercept near-line discard costs o(M), and fixed-order multishape decorrelation bounds the packing of selected high shapes in every thin joint incidence window; actual pair weighted codegrees polynomially small. Exact weighted subset thinning and dummy padding give near-unit uniform-rank hypergraph, and explicit budget cover lemma provides (1). All individually repaired/deleted requests are true selectable pairs.

## 1. Exact-load fixed-order mod-Poisson point comparisons and deterministic threshold

The previous c4_physical_two_shape_modpoisson_high_load_final gives, for one or two strongly separated (distance≥H^γ, fixed γ<1) physical shapes, uniform complex transforms within relative O(n^-c) of independent Poisson with exact means μ_B. Its exponential tilt Fourier inversion (§6) directly gives the corresponding multiplicative POINT mass comparison whenever target integer k_B/μ_B in fixed compact subset of (1,∞):

    Pr{Z_B=k_B} = Pr{Pois(μ_B)=k_B}(1+O(n^-c)),
    Pr{Z_B=k_B,Z_C=k_C}
        = Pr{Pois(μ_B)=k_B}Pr{Pois(μ_C)=k_C}(1+O(n^-c)).

Indeed tilt each by τ_B=log(k_B/μ_B); under tilted law point probability at target k-vector differs from independent Pois(k_B) vector by O(n^-c L^-m/2), m=1 or2, by integral of modulus of Poisson characteristic function, and the independent central mass is ≥c L^-m/2. Undo tilt gives relative error. Same proof with k_B−1 in range. No union bound over polynomially tiny absolute errors is used. It holds for fixed n by already-proved complex intensity Fourier smoothing, also conditional residual stocks as below. Bounded affine B coordinates bi-Lipschitz to homogeneous shape sphere, so separation constant factors irrelevant.

We also need the identical point comparison for ANY FIXED integer m≥2 shapes pairwise separated by ≥H^γ (constants may depend m, not n). This follows by the same exact connected-component proof, with the following explicit changes. Collect bulk+cut local variables from all m shapes; uniform degree graph now D=O(m) fixed, support count O(m/(HL²)). If a nontrivial connected cluster all nonzero has only six distinct sample points in its union, at least two different shapes counted the same unique middle-middle guarded pair. Mark bad p regions where ANY two root graphs satisfy |φ_i−φ_j|≤CH; by dual great-circle sublevel proof each pair contributes O(1) intervals of total length O(H/d_n), and m fixed gives same order O_m(H/d_n) and O_m(1+H/(d_n HL²)) exceptional block vertices. Connected weight sum over all sizes retains O_m(n^7(HL²)^6 + L^11 H/d_n) polynomially small (choose large-cluster cutoff depending D=O(m)); every singleton expansion and complex independent-edge factorization unchanged. Outside complement remains positive fixed mass since all shapes in same compact arc chart. Thus complex relative transform exp(Σ μ_i(e^{t_i}−1))(1+O(n^-c_m)) uniformly for bounded complex m-vector and pairwise separated shapes, also fixed-n Fourier conditioning (m fixed). Tilt to each integer k_i; characteristic inversion central mass error O(n^-c_m L^-m/2), independent mass itself ≳L^-m/2, so multiplicative joint point probabilities for all m shapes. We never let m grow with n. Thinning independently preserves joint relative comparison.

Take grid in Ω of mesh δH in t,u (fixed δ>0 small). For entropy p_n=n^-r, choose k_B maximal integer with Poisson mass m_B(k_B)=Pr(Pois μ_B=k_B)≥p_n. This exists for all large n uniformly because mass at floor μ_B is ~1/√L≫p_n. The Poisson LD single-mass Stirling formula and strict monotonicity beyond mean imply uniform

    k_B/L→z_r(B),    k_B/μ_B→w(B)

on compact bank, w>1 uniformly. As in fractional packet, sandwich fixed ratio shifts via uniform exponent margins; no convergence rate of μ_B/L needed. k_B is beyond mean and mass decreases, so maximality gives m_B(k_B+1)<p_n and

    m_B(k_B) = ((k_B+1)/μ_B) m_B(k_B+1) ≤C p_n.

Independently thin each grid shape with probability p_n/m_B(k_B) in [c,1], and select it iff thinned-in and **actual true Z_B=k_B** (exact equality). Let I_B indicator. Uniform marginal Pr(I_B=1)=p_n(1+O(n^-c)); far pairs above separation threshold have joint prob equal product to relative O(n^-c). Thus weight construction of fractional theorem can use exact-load events if contained-target conditional bias is retained. Importantly every selected shape's complete actual pair load is deterministic ≤(Z_*+o(1))L, so any designated subset of target demands it serves has size at most that. This holds pointwise for every stock/thinning outcome, no max-load exceptional-event fallback needed.

## 2. Conditional true void gives exact target insertion shift, not only a lower tail

Fix actual target pair p,q in P with four true guards pinned at p−Ha_p,p+Hb_p,q−Ha_q,q+Hb_q, and no other point in intervening guard gaps, under fixed-size iid. This standard six-point Palm conditioning gives residual n−6 independent positions with f normalized outside the forbidden guard intervals of mass O(H). Let w_0=H L². Further require void event V: there is NO other residual point in the two angular neighborhoods of radius C w_0 around p and q (six pinned positions remain). These arcs fit in fixed separated neighborhoods for large n. Conditional probability of V is (1−O(w_0))^(n−6)=1−O(n w_0), uniformly; n w_0=n^-1/5 polylog→0. Conditional on V as well, residual sample iid density f normalized outside these two void arcs (subsuming guard exclusions). The original pinned six points remain unchanged.

Use only grid shapes in the target's physically sufficient strip of fractional theorem §1. They truly select target and their root φ_B satisfies φ_B(p)=q+O(H) uniformly. On void V, their FULL load Z_B decomposes exactly into

    Z_B = 1 + Z_B^rest.                                     (2)

Proof: any qualifying first endpoint p' inside p's void arc must be one of its three pinned points, since no additional residual points there. The two outer guards are NOT active tight endpoints: one angular neighboring point on outer side lies outside void at distance ≳w_0≫H. Only p itself has both nearest gaps ≤H. For p'=p, qualifying second endpoint q' lies within C H of φ_B(p) and hence inside q void arc; only q itself active by same reason. Actual target is counted (inside sufficient physical band). Thus precisely one qualifying load pair with first endpoint inside p void. Any qualifying first endpoint p' outside p void is separated by ≳w_0 from all pinned p coordinates; its q' within CH of φ_B(p'), and since φ_B decreasing diffeo lower derivative and φ_B(p)=q+O(H), |φ_B(p')−q|≥c|p'−p|−CH≫H. Hence q' and both endpoint guard windows avoid all pinned q coordinates, even if some window intersects empty arc boundaries. Such actual qualifying pair determined solely by residual stock; its selected and four-guard coordinates unpinned and their guards/selector local test unchanged by removing pinned six. Conversely any qualifying residual pair with p' outside p void has the same root-band distance and its four guards unchanged by reinserting the pinned six, and strong-chart guard sufficiency ensures it is physically selected in full stock. Count these with p' outside p void under residual law; exactly rest term in (2). No deletion of additional p blocks beyond void is needed, so equality holds, not merely lower count. For local block decomposition, restrict counting regions by excluding p void; support may overlap empty arcs but residual density there zero and any retained qualifying pair has no deterministic pin guards, as just proved. All bounded-degree support-intersection and linear load estimates remain valid. Outer endpoint margins prevent cyclic seam ambiguity; local coordinates and true cyclic nearest neighbors same.

The residual conditional Poisson reference uses mean n−6 on f normalized outside void arcs. Its exact mean μ'_B for rest count differs from original μ_B by O(L w_0+L/n)=O(n^-c0) uniformly. Indeed original six-point mean contribution for pairs with first endpoint within O(w_0) of p or whose endpoint/guard coordinate intersects q/p void is O(L w_0), by bounded density and root-band width O(H), inverse root derivative lower (q-near-void preimage O(w_0)). For all six coordinates outside void, intervening true-guard intervals of length≤H cannot cross any void interval of width≫H without an endpoint inside it, so their excluded mass only changes by normalization. The other integrands multiplied by intensity normalization (1+O(w_0+1/n)) and exp exclusion change O(nH(w_0+1/n)), of smaller order because nH→0. Thus total O(L(w_0+1/n)). Conditional construction with residual density zero on void does not invalidate two-shape complex mod-Poisson proof: local block estimates only used uniform intensity upper, separation geometry, exact local six-point integral, while Fourier deconditioning needs a positive-mass complementary outside arc (unchanged by tiny void). Mean μ'_B≈L by this perturbation. Restricting p regions does not increase marked duplicate cluster counts; graph overlap degree same. Hence joint point probabilities for rest on V compare multiplicatively to independent Pois(μ'_B), and μ'_B can be replaced by μ_B to relative O(n^-c0): derivative log Poisson mass at k is k/μ−1 bounded for k/μ in compact range. Fixed-size residual conditioning N=n−6 via same Fourier proof.

For target-contained usable shape, on V event actual exact-load selection iff rest count=k_B−1 and thinned-in, by (2). Define lower success S_{B,d} as V AND this exact rest event AND thinning (does not need evaluate I_B outside V). Then S_{B,d}≤I_B pointwise. Uniform conditional probability, given six guards,

    Pr(S_{B,d}=1 | six guards)
       = Pr(V | six guards) · [p_n/m_B(k_B)] m_B(k_B−1)(1+O(n^-c))
       = p_n (k_B/μ_B)(1+O(n^-c')).

Exact single-mass ratio m(k−1)/m(k)=k/μ, no asymptotic tail-ratio estimate needed. Void probability 1−poly-small absorbed. For two target-usable far separated shapes, common void event same; conditional on V their point probabilities multiplicative to independent. Thus joint lower success probability equals product of the conditional-on-six-guards marginal lower probabilities to relative O(n^-c'), despite common void: dividing out marginal product introduces 1/Pr(V)=1+O(n w_0). Near candidates only use marginal upper ≤C p_n. This is rigorous exact-load Palm bias w(B)+o(1) against same full physical stock.

## 3. Exact-load fractional bank with small individual repair

We can now repeat the proven strip integral construction of c4_physical_entropy_weighted_fractional_upper_final §§4–6; record details to fix normalization. First multiply g by 1+ε for any fixed ε>0 to get strict uniform constraint slack, later ε→0. Each selected exact-load shape B receives weight

    a_B=δ² H g(B)/p_n,

and unselected zero. Let W=∑ a_B I_B. For target d, restrict bank incidences to its sufficient physical strip (so every incidence actual). Lower covered weight ∑_{B usable} a_B S_{B,d} has conditional expectation δ² H ∑_{usable} g(B) w(B)+o(1), uniformly. Usable strip width in u at t fixed equals Hω(t;p,q,m)+O(H²), lies inside Ω, all actual guarded shapes true; closed mark annulus uniform. t-row grid counts approximate width/(δH) to O(1); g,w continuous and line map smooth so Riemann sum tends ∫_T g(B_t)w(B_t)ω dt with additive O(δ)+o(1). Choose δ sufficiently small for strict slack, conditional mean≥1+ε/2.

Take far-shape exponent γ<1 with r<6γ/5. For one target, usable grid count O_δ(H^-1); within distance d_n=C H^γ each candidate has O_δ(d_n/H) usable neighbors (graph width O(H), t rows count). Far covariance relative O(n^-c') by §2; near joint prob≤C p_n and weights O(H/p_n). Conditional variance ≤O(n^-c') + O((d_n+H)/p_n)=O(n^-c'') polynomially small. Thus conditional probability actual sufficient-strip received weight<1 ≤O(n^-c''), uniformly. Integrating over factorial six-guard target density gives expected failed target count O(n⁶ H⁴ n^-c'')=o(M); Markov same o_p(M). Individually pay failed demands and remove them from real bank vertices (each true individually selectable).

Unconditional W uses exact load single/pair comparisons §1. E W=(1+O(n^-c)) δ² H∑_grid g, so H E W→∫ g. Full grid close pairs count O_δ(d_n²/H⁴) plus diagonal; far covariance small relative. Thus H² Var W≤O(n^-c)(H EW)²+O((d_n²+H²)/p_n)→0. Hence W/M→θ^-1∫g in probability and mean. W deterministically at most O_δ(H^-1/p_n), polynomial. All selected shapes actual complete load exactly k_B≤(Z_*+o(1))L; actual sufficient-strip incidence degree of every remaining demand≥1. No unconditional density of selected shapes, no integer rounding claim in this section.

## 4. Geometric discard of rare near-duplicate target lines; actual weighted codegrees

Require extra isolation at each target selected endpoint: within angular radius C_iso H (fixed C_iso>4) only itself and its two true nearest guard points. Any target violating has an extra seventh distinct label in one such window (two arcs separated, four guards distinct). Overcount via seven-point factorial integral n^7 and measure O(H^5) for four guards and extra coordinate; target p,q unconstrained across P. Expected violations O(n^7 H^5)=O(n L)=o(M). Pay each of these individually and remove. All remaining isolated centers separated by >C_iso H, as before: if another within radius it must be one guard, and its own outer nearest guard within H would be an impermissible fourth point within 2H. Thus distinct retained centers and their two guards use disjoint labels and angular windows.

Write Ψ(p,q)=(slope,intercept) of exact compatibility line u=ℓ(t;p,q), affine in t since residual affine-linear in shape. Transverse S_u bounded below, and projective relation Jacobian det DΨ proportional to det(L_row,L_p,L_q)/S_u³ (standard differentiate line slope/intercept normalized by u coefficient), nonzero uniformly on compact good patch. Shrink target rectangle P until derivative is within half least singular value of base derivative matrix over convex coordinate rectangle; integrating difference along segment gives global lower Lipschitz

    ||Ψ(p,q)−Ψ(p',q')||≥c ||(p,q)−(p',q')||.

Upper Lipschitz also by smoothness. No global one-to-one assumption outside this local chart.

Choose any fixed γ_0∈(1/2,1), and line distance d_0=H^(γ_0). Discard ALL isolated target demands participating in any pair of distinct demand lines with Ψ-distance<d_0. Expected number of such pairs lower order:
- Four distinct centers p,p',q,q', four triples of center+two guards disjoint by isolation. Closeness implies p' within C d_0 of p and q' within C d_0 of q. Integrating twelve distinct ordered coordinates, centers p,q free in fixed arcs, other center pair volume O(d_0²), eight guard coordinates O(H^8), density bounded. Expected count ≤C n^12 H^8 d_0²=O(M² L² d_0²)=o(M) because γ_0>1/2.
- Three centers, shared p or shared q. Three triples disjoint, other same-arc center difference O(d_0), six guards H^6. Expected ≤C n^9 H^6 d_0=O(M^(3/2)L^(3/2)d_0)=o(M), same γ_0>1/2.
- Both endpoints shared means identical demand, not counted. No cross-role overlap because arcs separated.

These integral overcounts do not assume independent active centers. No guard-label coincidences missing because isolation explicit. Pay both involved demands singly, total expected and in probability o(M). Retained real vertices now all pairwise line separated by ≥d_0. Their sufficient physical strips lie within C H of their compatibility line in u at each t∈T (§1 fractional proof); necessity also true if using all physical incidences. If two such bands intersect at any B, difference in intercept and slope obeys |Δb+t Δs|≤C H for t bounded. Since ||(Δs,Δb)||≥d_0≫H, must |Δs|≥c d_0. Consequently intersection t-projection length O(H/d_0), containing O_δ(1/d_0) t grid rows, each with O_δ(1) common u-grid points (width O(H)). This is deterministic actual grid-pair intersection bound; no reliance on rare selection correlations for codegrees.

A deterministic all-grid count times a_B would give only entropy r<3/5. We now use physical FIXED-ORDER high-load decorrelation to bound the actual selected subset in every possible intersection window, without conditioning on actual demand locations.

Put ell=H/d_0=H^(1−γ_0). Approximate slope and intercept of one line by deterministic mesh H in their bounded ranges. On bounded t, approximation error O(H); enlarge band to fixed width C'H around approximate line. Cover every possible t interval of length O(ell) by some interval from a deterministic grid of starts at spacing comparable ell and fixed larger interval length C''ell. This gives a deterministic catalog of O(H^-2 ell^-1) thin windows (bounded t span intersection Ω), each containing at most K_n=C_δ ell/H=C_δ H^-γ_0 original 2D grid points, by O(1) u points per t row. Every actual pair-strip intersection for retained lines is contained in one such window. Grid slope/intercept approximation is only for counting; no fictitious shape selection.

Choose γ∈(max(γ_0,5r/6),1), separation d_n=C_0 H^γ in affine coordinates ensuring homogeneous separation≥H^γ. Fix η>0 small. For one catalog window, let X_m count unordered m-tuples of selected grid shapes all mutually separated by ≥d_n, for a fixed integer m (chosen large below). The fixed-order exact-load joint probabilities of §1, including independent thinning, give

    E X_m ≤ C_m (K_n p_n)^m.

If a window contains a pairwise-separated selected packing of size at least T_n=n^η max(1,K_n p_n), it contains at least binom(floor(T_n),m) such tuples (and if T_n exceeds the entire grid count, event impossible). For large n T_n≫m, Markov yields probability ≤C_m n^(-mη). Catalog cardinal polynomial O(H^-(3−γ_0)), so choosing m sufficiently large FIXED for any desired failure exponent J gives good event with failure O(n^-J), on which every catalog window's maximum separated packing ≤T_n+1. Constants and polynomial decorrelation error may depend on that m, fine since n→∞ with m fixed. No independence between different windows and no conditioning on random demand pairs needed.

In any good window choose maximal separated subset of its selected shapes. Their radius d_n balls cover all selected shapes in window, at most T_n+1 balls. Each ball has t extent O(d_n), and thin window width O(H) gives O_δ(1) u points per row, so contains at most C_δ d_n/H original grid shapes. Therefore actual selected count in any window ≤C_δ n^η(1+K_n p_n) H^γ/H. For each selected shape a_B≤C_δ H/p_n, so sum of weights of ALL selected shapes in any window bounded by

    C n^η [ H^γ/p_n + H^(γ−γ_0) ].

This controls actual weighted pair codegree of any two retained physical demands simultaneously. Choose any exponent a_0 satisfying

    0<a_0< min( (6/5)γ−r, (6/5)(γ−γ_0) )−η.

Then good-event real-real codegree ≤n^-a_0 for all large n (polylog factors absorbed). Since γ can approach1, γ_0 approach1/2 from above, η approach0 from above, we may approach exponent min(6/5−r,3/5) for EVERY r<6/5. On the exceptional window event, pay all target demands individually (≤n²), negligible mean by choosing J>4. This is where high-order fixed-m exact-load comparisons genuinely improve the deterministic codegree cap. Removing failed/excess/near-line vertices cannot reduce remaining real vertex degrees because each edge becomes its intersection with surviving vertices and keeps weight; their original degree in selected sufficient-strip family≥1. Pair codegree nonincrease. Every selected edge's real cardinality still ≤k_B, deterministic exact load cap. Keep all selected weights including empty real edges if convenient.

## 5. Exact degree normalization and rank padding with real ancestry

Work on the good simultaneous-window event from §4. Let V be number of remaining real demand vertices. If V≤M^.9, pay all individually, cost o(M) (already paid removed requests separately). Otherwise V>M^.9. Weighted edge bank from §3–4 has total W, each vertex deg d_v≥1, all real-real codegrees≤n^-a_0, edges of size ≤(Z_*+o(1))L. We perform two exact finite transformations (not algorithmic complexity claim).

First for each original real edge e of weight w distribute it over all subsets s⊂e with weights

    w ∏_{v∈s}(1/d_v) ∏_{v∈e\s}(1−1/d_v).

Thus total weight preserved (including empty subset), per v kept with fraction 1/d_v in every incident edge, new weighted degree exactly1. Pair codegree divided by d_u d_v≤ original. Every derived real subset retains an original genuine shape serving it. Merge identical subsets if desired (keep at least one ancestor with positive contribution).

Choose fixed σ>0 and uniform padding rank R=ceil((1+σ) Z_* L), so all real subsets have size <R eventually. Weighted real degree sum V≤(Z_*+o(1))L W (before or after thinning using original max cardinal). Let N_D=ceil(R W−V). Since R≥(1+σ/2)(Z_*+o(1))L eventually, N_D≥(σ/2)V≫R. Introduce N_D distinct dummy vertices. For each real subset s size k≤R, append all uniformly chosen (R−k)-subsets of dummy labels, distributing weight w_s/binom(N_D,R−k) equally. Preserve total weight W; resulting uniform R-hypergraph has V+N_D=R W+O(1) vertices and ancestry of actual original shapes for all real subsets. Real degrees remain exactly1. Each dummy degree exactly (R W−V)/N_D ∈[1−1/N_D,1]. Real-dummy codegree ≤R/N_D (condition real v retained, pad containing specific dummy fraction (R−k)/N_D, real degree1). Dummy-dummy codegree ≤R/(N_D−1) times first dummy degree ≤R/(N_D−1) (condition one dummy chosen, fraction second (R−k−1)/(N_D−1)). Since N_D≥c M^.9=n^1.08/polylog and a_0<3/5, all dummy/mixed codegrees and degree deviations ≤n^-a_0 eventually, real-real already so. N_tot≤n^C for fixed C (e.g. 4), as R=O(L), W≤O(H^-1/p_n), r<6/5. No assumptions of integer degrees, each padding weight real nonnegative.

Thus exactly the abstract explicit entropy-budget cover theorem applies: rank R/L→ρ=(1+σ)Z_*>0, near-unit weighted degrees/codegrees n^-a_0, any β<a_0/2. It guarantees deterministic cover of all real+dummy vertices by original padded hyperedges and singleton fallback, at most

    (J(ρ,β)+o(1)) (V+N_D)/L
       ≤ (ρ J(ρ,β)+o(1)) W + O(1/L),

uniform over realized stock and thinning (all fixed hypotheses with margins). Replace each chosen padded edge by its genuine original ancestor SPD shape, serving all its real vertices, ignore dummies; dummy singleton costs zero, real singleton individually choose compatible true SPD selector. Derived edge ancestry under budget theorem subset refinements is transitive, so every real demand covered against full original stock. Payment possibly overcovers but never undercovers. Thus actual integer palette on real vertices ≤(A(ρ,β)+o(1))W+o(M). No matching claim and no application of fixed-rank matching theorem to growing rank.

## 6. Limits and exact constants

On the good window event, combining individually paid failed/nonisolated/near-line demands (random count B_n with expectation o(M)), possible small remaining family cost M^.9=o(M), and abstract cover bound, yields E_ann ≤(A(ρ,β)+o(1))W+B_n+o(M), with deterministic uniform o(1) factor. On bad window event pay ≤n² individuals as noted, probability O(n^-J) for arbitrary fixed J>4, negligible mean. There is no rare-bad fallback for maximum selected load because exact-load threshold deterministic. W mean and concentration in §3, B_n=o(M) in expectation and probability; hence corresponding mean limsup and high-probability upper with coefficient A(ρ,β) θ^-1 ∫g (with initial slack scaling). Minimum E_ann independent of thinning, so joint random construction existence bounds its probability/expectation on stock alone, as in fractional theorem.

Let slack ε→0, then choose γ→1, γ_0↓1/2, η↓0, a_0↑min(6/5−r,3/5) and β↑a_0/2 while all strict; overall β→min(6/5−r,3/5)/2 from below. Let σ↓0 so ρ→Z_*. A continuous at β=2ρ and elsewhere for positive inputs, so limit gives (1). These parameter limits are after n→∞ for each fixed selection; no use of exact equality in codegree/probability exponents. The physical bank and all individual repairs maintain strict full-stock selectors; no fractional-to-integer transfer outside the actual normalized hypergraph proved here.

This is the first explicit integer pressure upper in this local exact-load entropy construction. It may be quantitatively conservative, especially β budget and line discard; no claim better than the lower or exact asymptotic coefficient. It is possible to choose θ,r,g to minimize the displayed upper, and summing guard annuli with previous uniform integer small/large-scale tail controls is a separate extension. The independent Bernoulli exact gap benchmark is not used anywhere in proof, only as warning that a fractional coefficient alone is not enough.


## 7. Fine-guard annulus double-limit sharp coefficient order

A separate genuine consequence of (1) plus local all-SPD lower packet: for any fixed such patch and mark annulus a≤sum≤1,

    liminf_(θ↓0) liminf_(n→∞) E[E_ann]/[M θ⁴ log(1/θ)] ≥ (25/6) d_a >0,
    limsup_(θ↓0) limsup_(n→∞) E[E_ann]/[M θ⁴ log(1/θ)] ≤ (25/6) ∫_Ω g_0(B) K_B dB <∞,   (3)

where d_a=(1−a⁴)(∫_{I_0} f³)(∫_{J_0} f³)/24, K_B=Λ(B)/θ⁵ (independent of θ), and g_0 any fixed continuous nonnegative unweighted strip density with ∫_T g_0(B_t)ω dt≥1 for all target marks. Such g_0 exists by uniform positive ω on annulus. This is sharp θ⁴ log(1/θ) dependence in **iterated limits** (n→∞ for each fixed θ, then θ↓0), not uniform simultaneous θ_n→0 and not equality of the two constants.

Lower: in c4_physical_log_load_ld_shared_lower_final §§4–6 use target P and retain only isolated marks in annulus a≤sum≤1. Its exact abundance constant becomes d_a (simplex volume difference (1−a⁴)/24, boundary null). Every all-SPD selector still satisfies same enlarged necessary gate, and the gate upper counts may include all smaller marks as before. The same high-cell exclusion threshold I_(θ⁵K_all)(z)=6/5 holds, K_all>0 finite independent θ from its compact all-SPD ray chart. Thus normalized integer liminf ≥d_a θ⁴/z. As λ=θ⁵K_all→0, solution z>λ tends0, and z log(1/λ)→6/5: by defining equation z log(1/λ)+z log z−z+λ=6/5, z bounded and forced to zero, so last three terms vanish. Since log(1/λ)=5 log(1/θ)+O(1), z∼(6/25)/log(1/θ). This proves lower (3), also corresponding iterated high-probability bound from the lower packet.

Upper: choose fixed r<6/5, g=g_0/w(B). Then g satisfies entropy-weighted constraints. Uniform across compact Ω, positive K_B bounded above/below and z_r(B)=Λ(B)w(B) solves I_(θ⁵K_B)(z)=r, so z_r(B)∼r/[5 log(1/θ)] by same argument. Hence

    1/w(B) = θ⁵ K_B/z_r(B) ∼ (5/r) θ⁵ log(1/θ) K_B

uniformly. Z_*=max z_r(B)→0, β_*>0 fixed for this r, so A(Z_*,β_*)=1+exp(2−β_*/Z_*)→1. Applying (1) and dividing by θ⁴ log(1/θ) gives upper (5/r)∫g_0 K_B. Finally r↑6/5 after the θ-limit gives upper (3). This uses the full entropy range granted by the actual multishape thin-window codegree estimate; stopping at r<3/5 would unnecessarily weaken the constant by factor two. Fine annulus rank coefficient goes to zero relative to fixed entropy budget, which is why integer rounding becomes asymptotically unit-factor within this construction despite logarithmic-in-n loads for each θ. We do not claim every fractional optimum attained or integer/fractional ratio exactly1, since upper and lower geometric integrals may differ.
