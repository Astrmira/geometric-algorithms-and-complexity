# Actual incidence sign-cancellation budget gives a target-free robust random-order legal certificate

2026-12-28. Pure native positive exact-one mathematics. Companion to B4 ordered-kernel hierarchy/physical parity menu proof. New result: upper LP on a weighted *true-target sign-cancellation budget* gives target-free priority-order guarantee on excluded true owners, even if every selected parity menu graph may be inconsistent; ordinary near-satisfiable signed-graph SDP and legal trim then supply actual near word. No generic small budget, no NP inclusion. Prior weak SDP and hyperplane rounding credited. Fixed existing analytical cube controls re-used, no additional stocks or tuning.

## 1. Actual free-coordinate chart; true-target linear cancellation identity

Actual positive square proper cubic N rows/materials, N divisible3, exact real chart A x=1. Choose ACTUAL free coordinate basis, i.e. choose d independent material readout normals spanning real homogeneous kernel dual via Gaussian elimination and use those material coordinates as parameters. Common particular all1/3; homogeneous deviations v=3x−1 are expressed exactly as v_i=∑_t n_it c_t, where c_t=3x_free_t−1 are ACTUAL free material deviations. Thus on true Boolean target, c_t∈{−1,2}, |c_t|=1+x_free_t≥1, and |v_i|=1+x_i. This special magnitude relation is not true for an arbitrary rational basis, so do not silently generalize theorem. All actual row coefficients n sum0; if zero material normal, true YES impossible.

May apply on a verified projected logical high chart with actual considered row IDs/multiplicities and canonical physical backfill that keeps ALL omitted private rows exactly-one for ANY candidate Boolean readout assignment, not merely for exact target. The counted rows' proper ternary incidences can be repeated projected labels (treat all three slots with multiplicities). N remains full physical row count. Let N_cons be counted physical rows (N_cons=N on raw chart), d_i actual considered incidence degree of each readout, including multiplicities. All true exact targets must lie in verified chart and be Boolean; no projection assumption on arbitrary raw instances.

For a true exact target, define sign-contradicting nonzero summand (i,t) when sign(n_it c_t) differs from sign(v_i). Since sum of summands exactly v_i, simple absolute-value identity:

∑_t |n_it c_t|−|v_i| = 2 ∑_{t sign-contradicting} |n_it c_t|.

Hence incidence-weighted total cancellation

E_inc(x)=∑_t (1+x_free_t)∑_i d_i |n_it| − 4N_cons

equals twice the total sign-contradiction mass counted with actual material-incidence multiplicity: ∑_i d_i |v_i|=4N_cons because each true row one deviation2 and two deviations−1. In particular nonnegative on every true exact target. For full native degree3 E_inc=3(∑_t(1+x_free_t)||basis_col_t||_1−4N/3).

For ANY nonnegative rational material weights w_i an even more flexible identity at true target is

E_w(x)=∑_i w_i [∑_t (1+x_free_t)|n_it|−(1+x_i)]
=2∑_i w_i∑_{t contradicting}|n_it c_t|.

Both left sides extend as linear functions of actual readout variables over real feasible box chart. The identity is asserted ONLY on Boolean exact targets; fractional LP points may have negative value or different cancellation, which is harmless for upper-bounding true targets.

## 2. Excluded true owners under random row-first menu order

For each actual row r let C_r be set of basis columns t with nonzero restriction to it. (All-zero row restriction impossible if physical coordinate normals nonzero.) Menu of active column: if three nonzero, unique minority sign material; if two nonzero, both materials (column sum0 forces opposite coefficients). This is actual possible row owner menu if that column is first active in an ordered hierarchy, proved in prior note; no generation of huge hierarchy values needed here.

Fix an unknown true exact target x; a row-column pair is bad if its menu excludes the row's selected material i. Such active column must include at least one sign-contradicting summand on the row. Proof: consider its actual summands c_t n_jt on row, whose sum0; c_t≠0 and column menu unchanged by its common sign. If every nonzero summand agrees with target deviation signs (selected i positive, others negative), then i must be nonzero because otherwise negative-only nonzero cannot sum0. If support2 containing i, menu contains i; if support3, i is minority positive and singleton owner. Contradiction. This reasoning remains valid for repeated projected label slots; a true target cannot have selected repeated label yielding count two, and actual column sum still zero counting slots.

Let μ=min globally nonzero |n_it|>0. Each sign-contradicting summand magnitude≥μ since true |c_t|≥1. Charge an excluded row-column to one such incidence. Every actual material-column sign contradiction appears d_i times among row incidences, so #bad row-column pairs≤E_inc/(2μ) exactly. Under uniform random permutation of basis columns, each row sees uniform first among C_r. If b(x,order) counts actual rows whose hierarchy menu excludes true target, then

E_order b ≤ ∑_r (#bad active columns in r)/|C_r| ≤ E_inc(x)/(2μ).

No knowledge of x in choosing order, no independence across rows. This is the basic raw-incidence quantitative ordering guarantee.

## 3. Sharper local weights and mechanically shaped priority rates

Global tiny μ can make the conservative bound useless. Improve by local weights and arbitrary positive rational priority rates α_t. Sample exponential-clock order conceptually (independent exponential with rates α_t), or equivalently sequentially choose next column with probability α_t/sum remaining rates by exact rational finite draws. First active column of any C_r has marginal α_t/A_r where A_r=∑_{s∈C_r}α_s, by exponential minimum or sequential race identity; no independence across rows. Sampling entire permutation is polynomial in expected bit cost (common denominators polynomial length, rejection rational finite draws), can cap small probability failures. No need sample transcendental times.

For row r and t∈C_r, set μ_rt=min nonzero |n_it| over row incidences. Define for actual readout i and column t with n_it≠0:

κ_it=∑_{actual counted row incidences r∋i} α_t/(A_r μ_rt),
w_i=max_{t:n_it≠0} κ_it.

Rows repeated by actual physical multiplicity contribute each incidence. If some readout unused in counted rows set w_i=0. All exact rational computable. For a bad row-column, charge to its contradictory sign mass divided by μ_rt (sum over all contradictory incidences is ≥1), multiply by exact first-active marginal α_t/A_r, sum. Hence

E_order b ≤ ∑_{i,t contradicting} κ_it |n_it c_t|
≤ (1/2) E_w(x).

This is sharper and does not require global μ lower bound. For uniform rates w_i≤d_i/μ, so E_w≤E_inc/μ ON TRUE TARGETS by coordinatewise nonnegative cancellation. It can be significantly tighter due row-specific μ_rt and first-active denominators. Still might be large; no generic small weights/cancellation.

Mechanically choose rate bank with desired conservative per-row β_r by linear constraints (β_r fixed rational):

α_t ≤ β_r μ_rt ∑_{s∈C_r} α_s for all active row/column,
∑_t α_t=1, α_t≥q,
maximize q.

If exact optimum q>0, all rates positive and w_i≤sum of β_r over its actual counted incidences. Uniform β can be mechanically swept or binary-searched (feasible sets increase with β); arbitrary positive candidate rate vectors likewise directly evaluated. This is ordinary rational LP, not optimizing over exponential permutations. No assertion existence of favorable β. For projected multiplicities same α repeated, β charges each physical incidence appropriately. All rate/weight bits polynomial in verified chart and chosen rational precision.

## 4. Target-free upper LPs, NOT minimization of cancellation

For any fixed actual free-coordinate chart and rate bank, maximize the LINEAR extension E_w over x in verified full real affine chart intersect 0≤x_i≤1 and any additional explicitly proved necessary cuts for true exact targets. This rational LP is polynomial; let Λ be maximum or any rigorously certified upper bound. Feasible bounded box; if LP infeasible, true exact YES excluded. If optimum negative, likewise excludes exact YES since E_w≥0 on true targets (do not infer feasibility from nonnegative). For simpler uniform incidence theorem one can maximize E_inc to obtain Λ_inc and use Λ=Λ_inc/μ. These are target-free UPPER bounds for ALL true targets; low LP MINIMUM is not enough and no min-based claim. On YES choose any true target in reasoning, not algorithm; then E_order b≤Λ/2. More generally sufficient if some unknown true target known by other valid theorem with such budget, but measured LP upper is mechanical without target. If Λ high, UNKNOWN from this method; actual menu solver may still succeed. Exact real chart after arbitrary greedy pins not assumed necessary for original target.

## 5. Robust physical signed parity backend, random order need not be exactly consistent

For sampled order construct actual singleton/two-owner row menus. Encode singleton row as three pins to 1 (owner) or0 (two others). Two-owner row a,b with low c: pin c=0 and XOR a xor b=1. Pins are signed parity edges to a common zero anchor. Repeated actual projected row incumbents treated as repeated edge owners/weights; loops or conflicting pins included as standard signed edge constraints (same actual bit twice XOR=1 impossible, accounted). There are at most3N_cons≤3N actual signed constraint incidences, denote their total weight m_edge. If true target's selected owner excluded in exactly b actual rows:
- wrong singleton forces exactly two wrong pins (desired owner and actual owner);
- wrong two-owner menu has low actual selected; low pin and high-pair XOR both violated.
All other rows satisfy every menu constraint. Thus true target has EXACTLY2b violated signed constraint edges counted across physical rows. Even when menu graph inconsistent, near optimum bounded by this true-target comparator.

Use standard signed graph unit-vector SDP on all actual projected material bits plus anchor. For edge (i,j,c parity) weight w, objective contributes w ||u_i−(−1)^c u_j||². True rank-one spins with anchor+1 achieve value4 per violated constraint, so optimum E*≤8b. SDP always feasible, unit diagonal and PSD; Gram identity is positive definite rational relative interior and entries bounded [-1,1]. Standard rational weak SDP approximation with explicit interior slack (mix optimum with identity; rational PSD separation) gives rational exactly feasible Gram with E≤8b+τ for chosen rational τ>0, polynomial in input and log1/τ. This does not require solving exact SDP boundary or finding true target. Loops handled as fixed diagonal terms, weight multiplicity preserved. Same weak-SDP argument audited earlier NAV signed exact-two proof.

Round all vectors by one common standard random hyperplane, then flip all signs if necessary to make anchor zero bit. Edge relative sign unaffected by global flip. For every signed edge probability failure angle/π≤half chord. Correlations irrelevant. Cauchy weighted sum gives expected actual number of violated constraints ≤(1/2) sqrt(m_edge E). Every row with all menu constraints satisfied is exactly one, so Q_bad≤number of violated constraints. For verified projected source, low private canonical backfill exact for any readout bits, thus same true physical bound. Prior actual cubic legal trim gives D≤2Q_bad. Therefore for fixed order

E_round D ≤ sqrt(m_edge(8b+τ)).

No parity-graph feasibility assumption. For finite precision approximate rational PSD LDL factor square roots and Gaussian using bounded rational mesh as in NAV audited proof: each Gram vector unit, scalar ideal projection standard normal bounded density, union over signs; choose coupling probability of ANY changed sign ≤ε/8 for rational ε>0, polynomial 1/ε,input. Always read rounded signs as some Boolean bits (ties fixed), legal trim yields D≤N, so expectation penalty≤εN/8. Or use prior B4 clipped-product conditional expectation with two projections and anchor (normalized nonzero) for deterministic additive rounding; random order remains randomized. We only need randomized rounding here. Exact final physical all-row and legal weight verification mandatory.

Take expectation over random order on true YES. Jensen concavity yields, ignoring separate finite precision term,

E D ≤ sqrt(m_edge (8 E_order b+τ)) ≤ 2sqrt(3N Λ)+sqrt(3Nτ),

using m_edge≤3N, E b≤Λ/2. Simpler raw uniform form with Λ=Λ_inc/μ gives 2sqrt(3N Λ_inc/μ)+sqrt(3Nτ), equivalently 6sqrt(N Λ_raw/μ)+slack for unweighted raw cancellation Λ_raw=Λ_inc/3.

**Measured fixed-gap decision.** Promise exact YES versus all legal D≥εN. Suppose verified Λ≤ε²N/768. Choose τ≤ε²N/192 and coupling cost≤εN/8. Then each main expectation term≤εN/8, total≤3εN/8. Markov gives success P[D<εN]≥5/8 on YES with ideal exact rate sampling; cap rational sampler with probability≤1/16 loss, still≥1/2. On promised NO, no actual verified legal word with D<εN can be produced, independent of randomness. Repeat O(log1/δ) independent times to reduce failure on YES≤δ (or return UNKNOWN if no witness, as empirical protocol). Thus conditional BPP/RP-type polynomial-time promise distinguisher under measured Λ threshold, polynomial in representation and 1/ε; no general small Λ or complexity inclusion. If Λ above threshold, may still run and report measured legal word, not generic NO. This is a quantified robust order mechanism, not claiming exact hierarchy solvability.

## 6. Fixed exact controls and limitations

Re-use only six predeclared actual N12 cube controls from hierarchy note (seeds101,202,303,404,505,606). Sibling exact replay reconstructs proper cubic actual rows, rational actual free-coordinate chart, all actual exact words (5,3,3,3,3,5) and all20 basis orders. For each true target, exact signed summand cancellation identity, bad row-column charge, true expected exclusions over permutations, and EXACT two violated physical parity constraints per excluded row checked. All global μ=1. Exact bounded box LP max by vertex enumeration in free deviation dimensions2 or3 (not proposed general LP algorithm): 276 or2024 candidate active sets. Each control Λ_inc=24, high (N12). On each planted exact word selected bits0..3, true E_inc=0 and every random order preserves that target; other true words can have E_inc6/12/18/24 and excluded row expectation positive up to6 (max over order12). So upper LP can be conservative even when some target is excellent and all orders solve some menu; honesty: controls do not meet strict measured threshold. They verify charge and distinguish target-specific low budget from target-free upper certificate.

Weighted replayer uses same six controls and two PREDECLARED rate banks α=1 and α_t=t+1. Exact local μ_rt and κ_it,w_i, true weighted cancellation, rational Plackett–Luce probabilities for each permutation sum1, and every target E b≤κ-charge≤E_w/2≤LP upper checked. Uniform local weighted LP max12 on all controls (improves conservative Λ_inc/μ24); fixed increasing rates maxima 74/5,16,16,16,16,81/5, i.e. may WORSEN target-free upper despite helping particular targets. Not retuned. No SDP numeric run or new raw stock. All physical true parity menu backfills verified in preceding hierarchy note, this check is exact accounting/LP geometry.

## Scope

Target-free priority order from measured sign-cancellation upper is robust to inconsistent menus, permits local coefficient risk instead of global tiny μ, and supports exact-count legal near output with quantified probability. Its hypothesis is substantive and may fail (large exact LP upper, tiny local μ, unfavorable basis), as fixed controls already illustrate conservative behavior. No claim all real kernel charts admit favorable basis/rates, no true D lower from high cancellation, no arbitrary NP inclusion.
