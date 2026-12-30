# Dense weighted actual categorical mode coordination: zero-target filtering and variance-controlled median estimates

Two conditional additive-near solvers for the actual finite local mode/pair-cost structure established in the preceding cross-field pure-component menu theorem. They complement its measured planar paid-strip backend: no planarity/low treewidth required here, but a quantified weighted sampling density is required. The first exploits an exact zero-defect target hypothesis and uses only sampled zero-compatibility filters and an LP. The second handles nonzero optimum additive approximation with categorical maximum-over-states median-of-means estimates and exact LP. C7 confirms distinct from prior binary signed higher-degree parity/tensor sampling; credit that general sampling/linearization/conditional-expectation method and the previous C4 actual odd functional/physical row ownership theorem. No raw stock or physical lift.

## 1. True actual pair costs and physical odd output

Use any verified instance of the earlier actual cheap direct-sum component menus, each finite nonempty M_i (i=1,…,m) of genuine cheap GF2 local functionals on its component space. Every intended true exact target is represented by a choice in this product (the same common existence-equivalent canonical scope required there). Every arbitrary choice of local modes glues to a single actual cheap-chart point and hence binary actual ODD physical material word. All actual scope0/1 row constraints have already been checked/filtered; all remaining actual owner rows have union of component supports exactly an unordered pair {i,j} (verified). For each pair define f_ij(a,b) to be the NUMBER of actual physical original rows owned by this pair whose true integer count is3 under the mode pair a∈M_i,b∈M_j, evaluated with the actual cheap global origin and normal component functionals. All these rows odd, so this is their exact defect count. Their cost table is nonnegative integer. Let w_ij≥max_{a,b} f_ij(a,b), for example number of its actual owner rows capable of defect, as in prior theorem. Take absent pairs and i=j cost and weight zero, and use symmetric ordered notation f_ji(b,a)=f_ij(a,b), w_ji=w_ij. Owner row multiplicities are not estimated; every physical row charged once.

For any complete categorical state x=(x_i),

	Q(x)= (1/2)∑_{i,j} f_ij(x_i,x_j)

is EXACTLY the true actual number Q_3 of all-three rows. In particular ∑_{i<j}w_ij≤N, where N actual physical row/material count. There are no fractional independent readout inconsistencies in the eventual chosen modes. Set q=max_i |M_i| (if q=1 simply evaluate the unique assignment). Remove from the sampled active index bank isolated zero-weight vertices, choosing any mode there; m below may count active vertices only. If every pair weight zero, any mode assignment is exact. Structural failure, empty required menu, or invalid scope must follow the earlier exact/UNKNOWN checks; neither dense algorithm assumes these menus exist generically.

After finding a mode assignment with true Q, backfill using the verified cheap functional direct sum, all physical readouts binary and odd. By actual cubic identity 3W=N+2Q remove exactly W−floor(N/3) selected bits to legal weight; actual parity-even count D afterwards at most 2Q+(N mod3), because each removed material toggles at most its three incident original row parities. In particular N divisible3 ⇒ D≤2Q. Verify all original physical material values, parity and weight after output. The approximation below concerns Q, not an abstract energy mistaken for actual D or W.

## 2. Strong exact-YES backend: zero-cost sample filters and a measured importance cap

Suppose a true mode tuple x* has Q(x*)=0 (on an exact YES shared scope). All actual pair costs along it are zero by nonnegativity. Let π be a known rational full-support distribution on active mode indices (columns with all weights zero can be excluded). Define rational upper importance bounds

	B_i = max_{j:π_j>0} w_ij/π_j,
	B_tot=∑_i B_i.

No universal bound on B_tot/N. Uniform π, or π proportional to positive column maximum max_i w_ij, or the variance distribution in §4 are valid choices; measure the actual ratio. Each B_i is exact nonnegative rational, B_i=0 means all its pair costs zero. For uniform weights on a dense complete pair bank B_tot is of order total owner weight, but sparse graphs can have much larger ratio.

Draw r≥1 independent indices j from π. Enumerate all possible mode label guesses at the DISTINCT sampled indices (at most q^r guesses, with consistent repeats). For each such guess keep at vertex i only modes a satisfying f_ij(a,guessed_j)=0 for EVERY sampled j. If any menu becomes empty skip this guess. The actual true-target guess is included in this exhaustive enumeration for every sampled sequence; we analyze that guess only. Its filters always retain the mode x_i*. It is unnecessary to know which guess is correct. Guess enumeration may optionally pin the sampled states themselves; the guarantee still holds because correct true modes retained, and extra filtering helps the surviving maxima. We use the zero filters alone.

For analysis define the nonnegative true-target neighbor cost

	T_i(a)=∑_j f_ij(a,x_j*).

For one importance sample J, f_{iJ}(a,x_J*)/π_J is nonnegative, at most B_i, with expectation T_i(a). Thus, if B_i>0,

	Pr[f_{iJ}(a,x_J*)>0] ≥ T_i(a)/B_i.

An individual mode a survives all r zero filters with probability at most (1−T_i(a)/B_i)^r ≤ exp(−r T_i(a)/B_i). Set Z_i=max of T_i(a) over modes surviving the correct guess (max of empty set convention0, though x_i* always survives). With at most q states, for u≥0 union bound shows

	Pr[Z_i>u] ≤ min(1, q exp(−r u/B_i)).

Integrating this tail, split at u_0=B_i ln q/r, gives

	E[Z_i] ≤ (B_i/r)(ln q + 1).

If B_i=0 then Z_i=0 exactly; no division needed. Summing expectation does not require independence across rows or states. Put ℓ=1+ceil(log₂ q)≥ln q+1. For a desired rational additive defect budget ηN, choose

	r=max(1, ceil(ℓ B_tot/(η N))).

Then E[∑ Z_i]≤ηN and Markov gives probability at least1/2 that ∑ Z_i≤2ηN. This is a linear-in-1/η zero-target sample bound, with logarithmic state factor and the actual importance cap ratio. It uses no derivative estimation, no assumption that sampled owners are typical, and no m-wide high-prob union bound. It is specific to a zero-cost exact target; if the optimum is positive the correct modes may themselves fail some zero filter, so use §3 instead.

### Exact LP on the surviving actual modes

For each guess with nonempty surviving menus M'_i, variables p_i(a) form a probability distribution on M'_i, and δ_i≥0 is an auxiliary scalar. For every surviving actual mode a∈M'_i impose

	∑_{j,b∈M'_j} f_ij(a,b) p_j(b) ≤ δ_i,

and minimize (1/2)∑ δ_i. This is an ordinary rational LP with polynomial size in the explicit pair tables, no nonlinear product variables. It is always feasible for nonempty menus by taking large enough δ; all constraints concern actual surviving modes, not hidden true choices. The correct-target Dirac distributions are feasible with δ_i=Z_i, because their neighbor cost for every surviving a equals T_i(a). Thus the LP optimum under the correct guess is at most 1/2∑ Z_i.

For any LP solution, sample modes independently with distributions p_i. Its expected actual defect is

	E Q = (1/2)∑_{i,a}p_i(a) ∑_{j,b} f_ij(a,b)p_j(b)
	    ≤ (1/2)∑_i δ_i.

Fix modes deterministically by exact conditional expectation: at each index consider its support modes, compute remaining pair-cost expectation under all previously fixed modes and still-independent unfixed distributions, choose a mode with smallest value. The distribution-weighted average of these conditional expectations is the previous expectation, so this never increases it. Exact rational arithmetic and polynomial evaluation of the given pair tables suffice. The final actual categorical state has true Q no larger than that LP value. Thus with probability ≥1/2 over sample sequences under the correct guess, an enumerated candidate achieves Q≤ηN. Which guess was correct need never be determined: backfill/verify all candidates of interest and take one of minimum true Q (or return on verified threshold). Other guesses cannot cause a false positive promise result: their actual word and defect are checked.

## 3. General additive-near backend: importance estimates with median-of-means

Now let x* be ANY minimizing complete mode tuple with exact pair cost Q*, not necessarily zero. Define T_i(a)=∑_j f_ij(a,x_j*) as before. With the same rational π, a single sampled contribution f_{iJ}(a,x_J*)/π_J is unbiased, with variance at most

	σ_i² = ∑_{j:π_j>0} w_ij²/π_j

because its second moment is ∑ f_ij²/π_j. This upper bound holds uniformly over every state a. If σ_i=0, all relevant costs zero and estimates exact zero.

Use B an odd integer ≥max(3,ceil(log₂ q)), and r_0≥1. Draw B independent batches each of r_0 indices (all samples independent from π), R=B r_0 total. Enumerate consistent guessed mode values for every distinct sampled index as before; the actual target x* guess included. For each guess form, for every i,a, the B batch estimates of T_i(a), a batch being mean of its r_0 importance contributions. Let T̂_i(a) be their median, computed in exact rational arithmetic.

For the correct guess, a batch mean has variance ≤σ_i²/r_0. For t≥1, Chebyshev gives probability of absolute error >t σ_i/√r_0 at most t^{-2}. If the median absolute error exceeds this threshold, at least (B+1)/2 corresponding batch errors exceed it (on the relevant side, so absolute-error condition is necessary). Independence of batches, and union over subsets of bad batches, gives

	Pr[ |T̂_i(a)−T_i(a)| > t σ_i/√r_0 ]
	  ≤ 2^B t^{−(B+1)}.

No independence across different states needed. Set e_i=max_{a∈M_i}|T̂_i(a)−T_i(a)|. Union over ≤q states, then integrate for t≥4:

	E[e_i] /(σ_i/√r_0)
	 ≤ 4 + ∫_4^∞ q 2^B t^{−(B+1)} dt
	  = 4 + q 2^{−B}/B
	  ≤ 5.

If σ_i=0 set e_i=0 exactly. This is an expected maximum over all categorical states with a logarithmic number of batches, avoiding a new log m high-prob union bound. It is not an unbiasedness assertion about the median itself.

Use a rational known upper bound K≥(∑_i σ_i)² (one exact choice in §4). Choose

	r_0=max(1,ceil(100 K/(η² N²))).

Then E∑ e_i≤5√K/√r_0≤ηN/2. Markov ⇒ probability at least1/2 that aggregate error≤ηN. This suffices for the correct-guess LP certificate; no assertion that each separate estimate is simultaneously close below a deterministic known row tolerance.

### Exact LP with per-row maximum deviations

For a given guess and estimates T̂_i(a), variables p_i are distributions on the full M_i (not zero-filtered; positive optimum must be retained), δ_i≥0. For every i,a impose the two linear inequalities

	|∑_{j,b} f_ij(a,b)p_j(b) − T̂_i(a)| ≤ δ_i.

Minimize the linear objective

	L(p,δ)=(1/2)∑_{i,a} p_i(a) T̂_i(a) +(1/2)∑_i δ_i.

Exact rational LP with polynomial bit complexity in explicit tables and samples, finite because distributions and sufficiently large slacks feasible. The estimates are computed once from the guessed sample labels and are constants in this LP. For an LP solution, independent sampling gives E Q≤L: each inner neighbor sum in actual expected Q is at most estimate plus δ_i, sum each p_i to1. As in §2, exact conditional-expectation rounding gives a true actual mode tuple of cost ≤L, no additional rounding error.

For the correct target guess, the Dirac distributions at x* satisfy the constraints with δ_i=e_i. Their objective is at most

	(1/2)∑_i [T_i(x_i*)+e_i] +(1/2)∑_i e_i
	=Q*+∑_i e_i.

Thus when the good aggregate event holds, at least one enumerated guess returns a true actual categorical state with Q≤Q*+ηN. No need to know the optimum or the correct guess; choose the best verified actual Q among all guesses. This extends the exact-YES promise backend to additive near optimum within the measured local mode-domain product; it is not a general approximation of the global arbitrary legal B2 optimum outside this scope.

## 4. Exact importance weights, bounded sampling, runtime and promise scope

Everything is implemented with actual integer pair costs and rational sampling weights. One convenient variance distribution requiring no irrational arithmetic: let a_j=∑_i w_ij², remove zero-a_j columns. Choose b_j a smallest positive integer power of two with b_j²≥a_j, using exact comparisons; then √a_j≤b_j≤2√a_j. Set π_j=b_j/B_totWeight with B_totWeight=∑ b_j. This gives

	∑_i σ_i² = ∑_j a_j/π_j
	           = B_totWeight·∑_j a_j/b_j
	           ≤ 2 (∑_j √a_j)^2.

By Cauchy, choose the exact rational

	K=m B_totWeight·∑_j a_j/b_j
	 ≥ (∑_i σ_i)^2.

The real upper expression 2m(∑√a_j)^2 is only a size bound; all implemented choices and r_0 comparisons use K rational. This distribution approximately minimizes the summed variance upper bound (Lagrange/Cauchy gives minimum (∑√a_j)^2), but no optimum of individual maximum errors is asserted. For zero-filter importance caps one may use this distribution or the simple column-max distribution above and measure B_i exactly; choose whichever certified sample budget is favorable. Zero weights/isolated vertices handled before sampling.

To obtain a bounded exact-random finite algorithm, represent π by rational integer weights over their finite common denominator (the displayed choices already integer weights). Draw uniform integer below the total weight by binary rejection; each trial acceptance at least1/2 and the successful draw exactly uniform, then map the integer interval to the chosen index. For R draws, allow h=ceil(log₂(4R)) retry attempts per draw (minimum1); if any fails, abandon the current whole trial. Union bound probability of abandonment ≤1/4. Conditional on successful sampling, the indices remain independent and exactly π-distributed, since for each index draw successful capped rejection yields precisely the uniform value distribution conditional on success; independent retry streams are used. Thus good aggregate/filter event with conditional probability ≥1/2 gives total trial probability ≥3/8. Repeat independent trials O(log(1/δ)) for failure probability ≤δ under the corresponding comparator (zero target for §2, optimal target for §3). No algorithm outputs a candidate whose threshold-defect claim has not been physically verified. For deterministic acquisition, enumerate ALL sample index sequences of the relevant finite length in addition to all sample mode guesses: the good event has positive probability, hence some enumerated sequence/guess realizes the proven bound. No external sampling or approximate rational LP needed.

Let q≥2 be max local menu size; explicit table representation (or polynomial evaluation of actual rows) and Gaussian/menu preparation cost are counted separately. The zero-filter special backend draws

	R_0=O(1+ (B_tot/(ηN)) log q)

indices, and per randomized trial time q^{R_0} poly(N, sizes of actual tables, sample weights), using exact LP and CE. Median backend draws

	R_1=O((1+K/(η²N²)) log q),

and per randomized trial q^{R_1} times the analogous polynomial work. A deterministic index enumeration multiplies by at most m^{R_0} or m^{R_1}. These are explicit measured density ratios (L-infinity importance caps versus L2 variance). In dense uniform pair-owner models they can be O(1) for fixed η because total weight≤N; they can also grow with m (e.g. sparse graphs), no generic small bound. With fixed η and either appropriate ratio O(1), if q=poly(N) the randomized and deterministic stated algorithms take N^{O(log N)} (assuming local menu preparation polynomial or within same bound). If q constant and the ratio O(1), even deterministic enumeration is polynomial; if q constant and sample count O(log N), randomized enumeration may remain polynomial while deterministic is quasipoly. More generally keep the displayed size/runtime relation, not a universal QP claim.

On genuine exact YES vs fixed positive legal defect-gap NO with gap εN, N divisible3, set η<ε/2 (e.g. ε/4), use the zero-target backend if its measured cap ratio permits, or use the median backend with Q*=0 and corresponding measured variance ratio. True exact YES in the shared chart yields verified legal D≤2ηN<εN with success probability bounded as stated (or deterministically by full enumeration). Promised NO cannot yield any true verified legal word below εN, regardless of samples/guesses. Thus within the measured class and actual common existence-equivalent scope, bounded trials give one-sided randomized promise decision of the displayed complexity; outside that scope or if required density/runtime cap is unavailable, return UNKNOWN or another verified backend, not a general NO claim. For nondivisible N include the physical remainder correction or choose strict margin sufficient for it; analytic sources under discussion have N divisible3. General positive Q* median guarantee is actual Q≤Q*+ηN on this mode-product domain, not a global legal-optimum approximation. No NP inclusion follows without a general favorable comparator/source reduction, neither proved here.

## 5. Fixed pure categorical controls

c4-synthetic-categorical-dense-zero-filter-median-estimate-LP-bound-conditional-expectation-replay-20261228.js uses TWO fixed abstract three-vertex finite pair-table systems, one true zero target with 3 states, one cost3 reference tuple with 4 states. Importance distributions use denominator4; sample sequence probabilities and expectations accumulated via exact integer multiplicities; LP witness upper inequalities and independent-product/conditional-expectation comparisons use integer common denominators (no LP optimizer run). For zero-target system all sample sequences length1..4 checked: correct target modes always retained, sum-of-surviving maximum upper bound measured by exact expected numerator/denominator. For both systems all median batches of sizes r_0=1,2 and B=3 enumerated, expected max error inequality compared by exact squared integer form, true-dirac LP bound and a fixed rational distribution LP upper bound verified, and actual greedy conditional expectation never increases true cost.
Results: 120 zero sample sequences,604 surviving-state checks,1,512 median sample sequences,3,024 LP inequality checks,4,536 conditional-expectation steps PASS. First control exact expected zero-filter max per vertex decreases from (12,14,10)/4 at r=1 to (224,112,208)/256 at r=4. These are corroborating finite algebra controls only, not new actual inventory, an LP timing experiment, an empirical convergence claim, or proof of a generic favorable density.
