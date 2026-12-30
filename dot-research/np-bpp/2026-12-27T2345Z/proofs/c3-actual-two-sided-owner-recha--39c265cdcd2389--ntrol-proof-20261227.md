# Two-sided actual owner rechart: physical-reference-tight escape and derivation-break matching majorizer, true descent and sampled CE

2026-12-27. Substantial strengthening of soft retraction conservative upper. For any fixed actual owner-chart reference and selected ACTUAL bad-row labels X, record one producing row per activated root in reference least Horn derivation. Under another allowed owner matching, EXTRA flips outside reference reach covered by possible outside reach from selected actual escape edges; MISSING formerly active roots covered by inside reference derivation-DAG reach from changed producer owner edges (breaks). Thus disappearance of each actual reference-true literal bounded by nonnegative linear count of chosen owner edges causing appropriate plus/minus reach. Choose one currently true literal charge per true physical row (or another tight valid option), and for a reference-false row choose valid guaranteed repair charge or constant. Result linear matching majorizer dominates TRUE physical defect of any candidate chart and TIGHT to actual reference defect for every seed context, not conservative initial upper. Per-edge costs <=W because one charge per actual row and distinct producer IDs; context constant feature<=W. Exact mincost at fixed X gives true defect nonincrease; accepting strict real improvements at most m rounds unit weights. Fixed seed product law dynamic sampled rematching CE now guarantees actual defect <= TRUE expected reference defect + epsilon W, no dual-boundary acquisition/containment/unique-head requirement. SAME fixed K3 raw stock measured once: reference true D6 and tight bound6, recorded18 distinct producers,30 potential escape edges,36 break edges; deterministic linear policy yields zero-cost actual assignment, bound0 and actual D0 on all640 source rows, six extra flips no missing. No break option chosen in this particular control, honest. No generic strict improvement/useful reference law or NP inclusion.

Credit: preceding C3 soft outside escape upper, actual owner closure and sampled dynamic rematching CE; standard least derivation DAG, reachability and matching. New inside BREAK proof and true-reference literal-by-literal majorization, strengthens conservative U/J.

## 1. Fixed actual reference chart and producer derivation

Ordinary proper balanced exact-five OR3, n actual roots, m actual physical signed rows, nonnegative rational weights w_s, W=sum weights. Same actual incumbent x fixed for this stage. B actual initially bad ROW IDs, h=|B| immutable seed labels. Valid owner chart: every actual row owned by one incident sign token, token capacities specified (1 or2 etc), optional mandatory majority lower usage. Mcal fixed feasible owner b-matching family from allowed physical edges/quotas, containing reference M0. NO hard context containment restriction required. Min cost ordinary bipartite integral assignment/flow. For selected bad label set X, chart M seeds actual roots owning rows X, then for each good owed row (chosen owner literal FALSE at incumbent) Horn rule ALL incumbent-true witness roots T_s flipped => flip owner. Least closure C_M(X), even multiple rules per head and repeated seed owners. Physical word incumbent XOR closure. All good owed rows protected; every selected bad label's row repaired. Good ownertrue row may lose, other bad may repair. 

Fix actual context X for pointwise proof. Compute OLD R=C_M0(X) and reference physical word x XOR R. Record one producing actual row r(v) for EVERY root v∈R:
- seeded root choose one actual selected bad row owning it;
- nonseed choose actual good owed producer row used in first activation, record all actual body T_{r(v)} already included earlier.
Use deterministic forward order. Producer rows pairwise DISTINCT across roots: each actual row assigned just one owner/head under M0, may be one of several rows of same root but we select one for each activated root; bad seed and good producer rows disjoint types. Let e_v actual reference owner edge of producer row r(v) to oldfalse token of v. Inside reference derivation DAG K_X uses arcs from EVERY recorded body root j to its produced head v (no incoming producer arcs to seeds), acyclic in recorded activation time even if full rule graph cyclic. L_X(v) reachable set from v in this inside DAG incl itself. Actual root/row IDs, polynomial forward closure and BFS.

## 2. Extra and missing flipped roots covered by selected owner-edge events

EXTRA: use preceding soft escape theorem, recap. Build possible dependency G of ALL allowed actual good row oldfalse-owner edges: for candidate head i and every actual incumbent-true witness j of its good row, arc j→i. Contains all actual candidate closure rules, independent of matching. For context X, R old closure, potential escape e if owner root i OUTSIDE R and either:
- actual bad row r∈X (would seed outside);
- initially good row, oldfalse candidate owner, all its actual true witnesses T_r INSIDE R (could activate outside from inside).
Candidate oldtrue owner never escape. Selected escape edges among matching M. For each outside i, H_X(i) reachable in G induced by outside roots (includes i). Then every new extra root in C_M(X)\R lies in union H_X(i) of selected escape heads. Proof actual NEW forward derivation: outside seed direct escape; outside rule with all witnesses inside old region direct escape; otherwise some earlier active outside witness j, allowed arc j→i, induction gives outside path. Finite least derivation, multiple head rules okay. Potential escape counted even if rule not triggered new, conservative. Define for each v outside R integer linear count
    qplus_v(M,X)=sum_(potential escape e with v∈H_X(head(e))) x_e
where x_e binary selected actual row-token edge. Extra activation implies count≥1. At M0 all escape counts0 since original region closed and original seeds inside.

MISSING: for v∈R, BREAK indicator of original producer changed
    br_v(M)=1−x_(e_v)
           = sum_(allowed alternative owner edges e of same physical row r(v)) x_e,
exact because every actual row chooses one owner. Does not claim root v necessarily lost when producer changed (could activate another way). At reference all breaks0. Every missing old root in R\C_M(X) lies in union L_X(t) over broken producer roots t. Proof by induction in OLD recorded derivation:
- missing old seed whose producer owner edge retained impossible, because same selected actual bad label seeds v NEW;
- missing nonseed with producer retained: same physical good row still oldfalse owner v under fixed incumbent, hence same AND body rule new. If all body roots active new, v must activate, contradiction. Some earlier old-body predecessor missing, induction gives inside path from a break, append actual derivation arc.
- if producer changed, direct break.
No assumption all other owners retained, C⊆R, or unique heads. Actual least closure rule OR alternative irrelevant. Define for each v∈R
    qminus_v(M,X)=sum_(t∈R with v∈L_X(t)) br_t(M).
If v missing new, count≥1. Each br sum of alternatives of a distinct actual producer row; thus for a fixed v any candidate owner-edge x_e occurs at most ONCE in this qminus count (distinct producer row IDs). qplus also subset of actual edges. At reference all qminus0. Reach can overestimate losses, not equality.

Thus any reftrue incumbent-true literal (root outside R, unflipped old) can become false NEW only if corresponding qplus≥1. Any reftrue incumbent-false literal (root in R, flipped old) can disappear only if qminus≥1. This uses exact actual reference word, not merely incumbent exposures; contraction and expansion traced both directions.

## 3. One linear physical charge per row, tight to reference actual defect

For every physical row s evaluate exact truth on REFERENCE x XOR R. Pick ONE linear charge among valid options below. Each valid choice upper-bounds true NEW row defect times w_s, and is TIGHT at M0 for this context.

A. Row TRUE on reference:
- Choose any actual refTRUE literal with root v. If its literal was true at INCUMBENT, v outside R; NEW row false implies this literal false (extra root), qplus_v≥1. Charge w_s qplus_v, reference0. If literal was false at incumbent, v inside R; disappearance means missing old activation, qminus_v≥1, charge w_s qminus_v, reference0. At least one true literal exists; any such choice valid, no need charge all (row false requires EACH previously true literal lost).
- If row initially good and reference ownerfalse, optional charge w_s o_s(M), o_s Boolean actual ownertrue indicator = sum x_e over its initially true owner candidates. Any NEW ownerfalse good row protected by current rule, so defect≤o_s; reference o=0, tight. If reference ownertrue but actual ref row true, this owner option NOT tight; exclude unless no equality requirement.
- If bad row label s∈X, row repaired under ANY matching, charge zero constant.
These can coexist; choose one valid tight option. For initially bad unselected but reftrue repair by another flip, literal disappearance charge works; no generic ownertrue option for initially bad.

B. Row FALSE on reference:
- Constant w_s always valid, exact at reference.
- If initially good, ref owner MUST true (otherwise its rule would preserve row). Use w_s o_s(M) as above, reference1, valid. Encourages assigning actual oldfalse owner for guaranteed repair.
- If initially bad, label s not selected X (selected guaranteed repaired). If any allowed candidate edge e of another actual selected bad label r∈X has owner root i whose literal occurs in physical s (incumbent both false sign, same actual sign), selecting e NEW seeds i and repairs s. Use w_s(1−x_e), valid: e chosen ⇒row true, not chosen⇒upper w. At reference s false so e cannot selected, equality. Expand complement into sum actual alternative choices of SAME selected seed row r (exactly one owned). If no such guarantee choose constant. No hypothetical external bad label.
- Optional extra valid TRUE-repair upper for initially good false reference row: choose any incumbent-true root v in s. If actual false token of v UNUSED in new chart, root cannot be chosen bad seed or rule head, so never activates, its incumbent-true literal stays true. Upper w_s * usage(false token v)=sum its incident actual chosen owner edges w_s, valid even cap>1 (overpays >1). For ref false row, v active old, false token used≥1; option TIGHT if reference usage exactly1 (automatically capacity1). Exclude if reference usage>1 to retain equality. This does NOT assert usage implies flip. Optional, not needed replay.

Policy pi(X) selects ONE valid tight charge for every actual physical row, as deterministic function of X and FIXED reference M0/derivation/possible G. E.g. choose fewest potential charged owner-edge IDs among available tight options (measured heuristic; correctness any). Some options constant/zero; others linear subsets. Keep policy function fixed across candidate matching optimization, can compute at actual X without source target. 

Thus
    L_pi(M,X)=c0(X)+sum_(actual candidate edges e) c_e(X) x_e,
    D_M(X)<=L_pi(M,X) for every M,X,
    L_pi(M0,X)=D_M0(X) EXACT for every X.
This is TRUE physical reference equality, not conservative old-support U or prior J. All row types included, no other charge. Nonnegative linear coefficient construction:
- qplus count each actual potential escape edge at most once;
- qminus count each alternative edge at most once because producer rows distinct;
- owner indicator/token usage/direct seed repair complement all sums of distinct allowed edges;
- each physical row picks exactly one of these charges or constant, so for any candidate edge e that row contributes at most w_s to c_e, no duplicate charge from both escape and break.
Hence each 0<=c_e(X)<=W, and 0<=c0(X)<=W (sum weights of constant-paid reference-false rows; zero constants irrelevant). There are <=3m actual physical owner candidate edges. Nonnegative coefficients after expanding producer/guarantee complements by exact row ownership. Costs rational, polynomial compute both reach graphs and actual reference truth at any X. Although total majorizer may overestimate broadly, per-feature bound W essential to sampling. 

## 4. Exact true chart descent in deterministic seed context

For fixed X compute all linear costs and constant. Solve exact mincost actual full owner b-matching over Mcal (row incidence, token capacities and fixed quotas), polynomial. Let M' minimizing. Reference feasible so
    D_M'(X) <= L_pi(M',X) <= L_pi(M0,X)=D_M0(X).
TRUE physical defect nonincrease for same selected bad label IDs despite possible outside flips or suppressed old flips, no hard containment. If upper optimum strictly lower than actual ref defect, certified strict gain. Even if tie, directly evaluate NEW actual Horn closure and all physical rows: accept actual strict drop if occurs. Recompute reference chart/derivation/policy at same X, repeat. Exact each step true nonincrease, require strict actual improvement to ensure finite practical iteration (unit weights ≤m strict steps; arbitrary rational after scale may many, no bit-polynomial iteration bound). Stop on no accepted strict gain, not source NO or proof global matching optimum. Ties could allow future improvement, no claim. Actual incumbent remains fixed through stage; moving incumbent changes label universe, proof reinit. This is target-free actual chart-level nonlocal descent via mincost, not local Hamming step. No generic strict improvement.

For exact law μ when expectation of costs computable (e.g. finite explicit seed subset list), best matching minimizes expected L with old reference policy fixed, E D_new <= min E L <= E TRUE D_ref. This is true expectation nonincrease for fixed law and exact costs, in contrast to older conservative upper U/J. Does not imply each context improves under mean-optimized M. With sampled means allow error below. 

## 5. Joint sampled conditional expectation with true-reference mean guarantee

Choose product rational seed inclusion probabilities p_b in [0,1], fixed ref M0 and deterministic policy pi(X) tight to actual reference for every X. Define 
    Ψ(p)=min_(M∈Mcal) E_prod(p) L_pi(M,X).
For each fixed matching, L fixed set function of X, because reference/policy rule fixed, so product expectation separately affine in each p_i. Minimum across feasible matchings coordinate-concave:
    Ψ(p) >= (1−p_i) Ψ(p with p_i=0) + p_i Ψ(p with p_i=1).
Hence exact endpoint mincost CE if expectations computable. Initial Ψ(p)<=E TRUE D_M0(X) by exact reference equality pointwise; unlike prior soft J, no conservative initial gap. No useful p guarantee or SAT-target assumption.

Approximate expectations by fresh sampling of actual reference context terms, no closure boundary enumeration, no candidate matching enumeration. For each evaluated endpoint p' (prefix bits fixed) draw K independent original seed subsets. Compute exact reference closure/producer graph, escape G/outside reach, break DAG reach, actual reference truth and chosen policy at each, deriving c0(X) and all c_e(X). Sample-average each bounded feature. Unlike older escape-only bound, context constant may depend on reference row truth, so SAMPLE constant too. Each in [0,W]. Minimize empirical edge means via actual integral mincost bmatching (constant independent). Denote estimate Ψhat. 

For desired additive εW, failure η, h>=1,m>=1,W>0, 0<ε≤1, choose δ=ε/(2h), per-feature additive tolerance δW/(m+1). Number features D_edges+1 <=3m+1 (one constant). Hoeffding union:
   Pr[any feature error exceeds δW/(m+1)] <= 2(D_edges+1) exp(−2 K δ²/(m+1)²).
On this event hold simultaneously for EVERY feasible chart matching because selects exactly m actual physical owner edges plus constant, total objective empirical error<=δW, including multiowner capacity. Min value error |Ψhat−Ψ|≤δW (no exponential matching union needed). For each coordinate evaluate BOTH endpoints with fresh independent samples, choose lower estimated mincost value. On good estimates, true Ψ(new)≤min true endpoints+2δW≤Ψ(old)+2δW. After h rounds additive at most εW. Final binary X compute exact costs and constant (no sample), exact mincost M_f, derive new actual physical closure and evaluate all rows. Then with probability≥1−η,
    D_Mf(X) <= L_pi(M_f,X)=Ψ(final)
               <= Ψ(initial p)+εW
               <= E TRUE D_M0(X)+εW.
This is strong universal conditional-mean ROUNDING acquisition without context-output restrictions, but no guarantee true reference mean low on arbitrary source. Can return incumbent/reference actual better word if candidate worse. Positive actual score not NO. 

Confidence: ≤2h endpoint estimate calls (+ optional initial estimate to report numeric upper). Conditional on previous adaptive prefix choices, fresh independent samples valid current product, same failure cap. Take
    K=ceil((m+1)^2/(2δ²) * log(4(D_edges+1)(2h+1)/η)).
Union estimation failure≤η/2. Rational Bernoulli a/b by exact uniform integer [0,b-1] via power-of-two random bit rejection, success>=1/2, p0/1 fixed. Cap each draw at ceil(log2(2 max(1,(2h+1)Kh)/η)) attempts, total cap fail≤η/2, UNKNOWN if any cap rather than biased sample. Couple ideal unlimited draws, combine. K=O((m+1)^2 h² ε^-2 log(mh/η)), polynomial input bit size/1ε/log1η, context feature computations polynomial old/new graph reach, O(h) exact matching calls. h0 incumbent SAT trivial, W0 weighted trivial. Any final word physically checked exactly independent of random error; confidence only quality bound, never probabilistic false SAT. If known exact conditional means for fixed other law, same parent min >= weighted min branches law of total expectation, exact CE; no general sampler claims. 

Repeated exact expected matching step on FIXED law with policies rereferenced to new chart would make true mean nonincrease (pointwise ref tight), but sampled version additive errors and no guarantee strict. Changing seed law changes comparative mean; do not claim global monotone across probability shifts. This theorem stronger than earlier soft J descent but still upper-based and cannot certify arbitrary optimum.

## 6. Fixed SAME K3 actual control (one predeclared run, no retune)

Use previously frozen actual K3 soft-expansion stock, not newly selected seed or changed source. Inputs exact earlier raw result file c3-actual-soft-owner-expansion-K3-fixed-physical-zero-matching-raw-result-20261227.json contains actual384 roots,640 signed proper rows, original valid full-majority owner matching, majority sign array, plus prior soft result (NOT used for this method). Prior hard joint upper min2, all8 original closure defects verified [3,2,2,3,2,3,3,6]. Here single deterministic X=B (all3 bad labels), no sampled endpoints. Policy predeclared choose among valid TIGHT row options one with fewest potentially charged actual owner-edge IDs (unit weights), first literal/owner option ordering ties. For ref-false initially good rows choose ownertrue charge; selected bad rows zero. No optional token-usage option or unselected-bad guarantee used. Compute original producer DAG and possible escape/break reaches, per-edge costs, verify old reference cost equals exact actual ref D. Solve ZERO-cost full majority owner matching via square completion (2n−m=128 dummy rows linked only minority tokens) deterministic augmenting paths, real actual edge costs zero filter. No supplied alternate owner matching or prior target word used. If zero found, true physical zero by bound; directly derive new closure and check all original rows.

Companion JS c3-actual-two-sided-reference-tight-K3-fixed-prior-physical-zero-matching-control-20261227.js takes original raw JSON path, uses ONLY actualRows, originalOwners, majority, N/M; output computed policy, producers, costs, matching and full word. Companion compact result c3-actual-two-sided-reference-tight-K3-fixed-prior-physical-zero-matching-result-20261227.json contains full actual physical rows, original/new owners, majority, old/new full flips, policy and per-row candidate-edge costs, summary. Node output pretty JSON, compact frozen same parsed values.

Measured once fixed result:
- N384,M640, OLD actual reference D6, exact linear reference bound6, checked tight by sum chosen reference edge costs;
- old full reach18 roots, producers18 distinct actual physical row IDs;
- potential escape candidate edges30, potential BREAK alternative edges36 (2 actual alternatives each reference producer row), actual inside/outside reach computed;
- chosen policy 3 selected-bad zero rows,21 owner-type rows,616 extra-witness rows, NO break-type option selected on this stock (important honesty; derivation computed/checked but this particular fixed policy uses extra and owner instead, not empirical contraction case);
- 1896 physical zero-cost owner edges; exact augmented matching with128 dummy rows succeeds, all physical rows owned incident, no sign token reuse, every majority physically matched;
- new linear bound0; actual NEW full reach24 (6 extra,0 missing vs old), true D0 after all640 original physical row checks. Prior soft method had same zero outcome counts, new policy derived independently from original chart and actual truth, not using prior newOwners or word. No retuning nor other context run.
Actual proper sign-balanced counts in frozen prior raw and independent root verification; this replay checks actual owner quota/cost and every original row. Strict actual reference decrease6→0 certified by exact true-tight matching linear bound on this fixed analytic easy raw SAT source. Not general hard-source result, not evidence break option needed in this particular example (break theorem mathematical). 

## 7. Scope

Two-sided derivation reach and actual-reference tight majorizer universal for verified owner chart/allowed family containing reference on fixed actual incumbent, all least closure rules represented, bounded sign capacities. No exact all-context containment or dual output needed; actual word check. Reference true per-row literal disappearance upper valid, cannot conclude actual changes exactly reach counts. One charge per row and distinct producer row IDs ensure per-edge cap. Exact fixed-context matching gives actual nonincrease (strict if upper drops), sampled CE additive guarantee wrt TRUE reference mean; no universal strict gain/useful initial law. A nonzero or stalled owner-chart defect not SAT NO. No generic NP⊆BPTIME(n^{O(log n)}) or NP⊆BPP proof.
