
# Mechanical actual primary-label acquisition for real affine row-cancellation tails: ternary reward identity, rational LP and deterministic 2-approx certificate with true legal D≤4 LP

2026-12-28. B4, root. Pure native exact-one promise mathematics, fixed proposed partition of actual free variables; no generic favorable partition or small tail. This is a constructive strengthening of
`b4-native-actual-real-affine-primary-block-small-cross-readout-interval-tolerance-row-cancellation-legal-fixedgap-near-factor3-attenuation-highgirth-accepted-control-20261228-proof.md`.
That theorem takes primary block choices/tolerances as measured and gives a near algorithm using exact row-level cancellation. New observation: for ACTUAL ternary rows, signed tails' row cancellation bound has exact pairwise same-primary reward decomposition plus unary tolerance costs. This allows polynomial LP acquisition and deterministic conditional-expectation rounding within factor2 of the best total row-bound certificate for a fixed free-coordinate block partition and tolerances. Consequently a measured LP threshold gives true legal D bound and conditional deterministic fixedgap decision. Standard label-reward LP / conditional expectation and two-label coarea are credited; no general new LP theorem or NP inclusion. Strict actual attenuation controls verify pair identity and acquisition, including an assignment improvement over largest-coefficient primary rule. No raw stock rerun or new lift.

## 1. Actual real-affine primary readouts and tolerances

Use previous exact real affine chart x_i=a_i+n_i·y of actual proper cubic inventory A x=1, y chosen as actual free Boolean materials (or independently verified projected logical readouts with exact real row equations). Proposed partition cal B into independent free-coordinate blocks fixed for this theorem. Each actual readout i may choose a primary label b_i∈cal B, possibly from a supplied nonempty allowed set (e.g. force actual free-coordinate readout to its own block). For each i, block b, define exact local approximation and cross-tail:
    f_(i,b)(y_b)= a_i + Σ_(j∈b) n_ij y_j
                       + (1/2)Σ_(j∉b) n_ij,
    ε_(i,b)=(1/2)Σ_(j∉b)|n_ij|.                             (1)
Choose predetermined rational tolerance δ_(i,b)≥ε_(i,b) for every allowed label, and define nonnegative extra e_(i,b)=δ_(i,b)−ε_(i,b). One may choose zero extras, or enlarge tolerances for easy local feasibility (e.g. singleton max nearest distance over both bit phases as in prior attenuation proof). These costs are fixed BEFORE optimizing primary labels, not postselected to hide a bad LP. For general prospective large blocks, measured local solver needed; optional finite enumeration to define tolerances can be charged.

For a chosen primary vector g=(b_i), local region b must find Boolean y_b satisfying union of intervals
    f_(i,b_i)(y_(b_i)) ∈ [−δ_(i,b_i),δ_(i,b_i)]
                          ∪ [1−δ_(i,b_i),1+δ_(i,b_i)]       (2)
for its assigned readouts. Because every true exact target has |actual bit−local approximation|≤ε, it projects to a feasible solution of every such local domain, for ANY primary labels. Thus mechanical label selection cannot destroy exact YES through (2). A proved local infeasibility excludes exact YES (conditional promise NO only), not a separate fixedgap bound. Exact local constraints solved by measured finite enumeration, unary/binary menus or other verified solver; no generic tractability. In particular for singleton nearest-max tolerances every local bit state is allowed, so local assignments trivial.

From previous theorem, combine independently chosen free-block bits, real x=a+Ny still solves EVERY actual real row. Round each readout to nearest bit of its local approximation (exact rational comparison). For each original ACTUAL ternary row r with material incidences i, define the real row-cancellation bound
    β_r(g)= Σ_(i∈r) δ_(i,b_i)
            +(1/2) Σ_j | Σ_(i∈r : b_i≠block(j)) n_ij |.     (3)
Because original actual row sum is identically1 in real chart and the rounded bit's error from its local approximation ≤δ, an actual row with β_r<1 is exactly one (integer count). Thus the number R of possibly nonexact actual rows bounded by Σ_r β_r (each paid β≥1). If base row already deliberately omitted from local treatment, charge separately and exclude it from this objective; below all considered rows satisfy assumptions. For projected verified high-only source rows, count ACTUAL raw row IDs/multiplicities in the objective, and canonical low-private pair backfill keeps all low cloud rows exactly one. Use original native physical row count and weights after backfill, no claim dedup preserves raw gap.

Native proper cubic trim yields true legal D≤2R by earlier identity: Boolean q0,q1,q2,q3 row counts, t=W−N/3>0 implies D_before+3t=2(q2+q3)≤2Q_bad, any t selected removals toggle at most3 each; already legal D≤Q_bad. Thus total row-bound objective is a safe quantitative acquisition target. No use of raw real magnitude to bound Hamming.

## 2. Exact ternary row cancellation as pairwise primary reward

Fix an ACTUAL row r and a single actual parameter coordinate j. The homogeneous affine identity of the row is
    Σ_(i∈r) n_ij = 0.                                      (4)
Let P/N sign classes of these three incidence coefficients (ignore zeros), with total positive mass T and equal total negative absolute mass T. Write b=block(j). A coefficient is "kept" precisely when its material's chosen primary label equals b, otherwise "omitted". Let P_keep,M_keep denote kept positive/negative absolute sums. Then omitted masses P_omit=T−P_keep, M_omit=T−M_keep.

The contribution to β from THIS coordinate of the ε portions and the canceled-sum term in (3) is
    (1/2) Σ_(i omitted at j)|n_ij|
        +(1/2)|Σ_(i omitted at j)n_ij|
       = max(P_omit,M_omit)
       = T − min(P_keep,M_keep).                           (5)
Since an actual row has only THREE incidences and signed sum zero, if nonzero at least one sign side is a SINGLE incidence (if two nonzero, both sides singleton). Its magnitude is T, at least each magnitude on opposing side. If that singleton is not kept, min(P_keep,M_keep)=0. If kept, the min equals precisely the kept sum on the other sign side. Therefore exact identity
    min(P_keep,M_keep)
       = Σ_{opposite-sign incidence pairs i,l}
           min(|n_ij|,|n_lj|) · 1[b_i=b_l=b].              (6)
Sum over each positive-negative unordered pair once. Zero coefficients do not contribute. The pair weights sum to T (singleton magnitude T dominates the opposing magnitudes), so (5) is precisely a sum of **missing same-label pair rewards**:
    Σ_{opposite i,l} min(|n_ij|,|n_lj|)
                                 (1−1[b_i=b_l=b]).         (7)
Three-incidence property matters. If there were two positive and two negative nonzero incidence coefficients the simple min-pair sum generally would overcount; no such generic higher-arity reward identity claimed.

If an actual projected row has repeated material class IDs, treat its three original incidences with multiplicity in (4)–(7). Two copies of SAME readout have identical coefficient sign, so they cannot constitute opposite-sign pair for coordinate j. Opposite pairs always involve distinct actual projected readout IDs, and if an edge arises twice in a repeated multiset, add both rewards. When summing over original physical rows mapped to a logical source row, repeat its weight by its actual multiplicity. There is no pair reward invented between two copies of the same primary-label variable. Exact row identities unaffected by signature alias merging.

Aggregate all nonnegative rational weights over actual r,j by readout pair and block b=block(j), defining W_(il,b). Aggregate unary extras from (3):
    u_(i,b) = d_i · e_(i,b),
where d_i is number of occurrences of readout i among considered ACTUAL rows, including class/row multiplicity; raw proper cubic d_i=3 per physical material (or measured high-row incidence counts after projection). The total β objective is now EXACTLY
    F(g)=Σ_r β_r(g)
        = Σ_(il,b) W_(il,b)(1−1[b_i=b_l=b])
                     + Σ_i u_(i,b_i).                     (8)
All coefficients nonnegative. No global constant ignored; baseline equals sum pair weights by (7). This is a label-specific attractive pair reward/cut loss plus unary tolerance cost, derived from ACTUAL real row signs. It is not W the selected material weight, not an approximate graph objective detached from the physical bound. Even when every material has tails in many blocks and signed normals not separable, objective (8) still exact. Arithmetic and number weights polynomial in explicit row/readout/block data.

## 3. Deterministic factor2 LP primary-label acquisition

For each actual readout i choose probabilities p_(i,b)≥0 on allowed labels, Σ_b p_(i,b)=1 (disallowed0, required exact label probability1 if desired). For every nonzero weight W_(il,b)>0 introduce q_(il,b) with
    0≤q_(il,b)≤p_(i,b),    q_(il,b)≤p_(l,b).
Solve rational LP
    minimize Λ = Σ_(il,b) W_(il,b)(1−q_(il,b))
                              + Σ_(i,b) u_(i,b)p_(i,b).    (9)
There is always feasible choice if allowed label lists nonempty, independent of actual source satisfiability; this is only a label-bound optimization. It is polynomial explicit linear optimization with rational coefficients, exact polynomial bit algorithm standard. Every integral primary assignment yields a feasible LP point with objective exactly F(g), by setting p onehot and q flag iff both equal b. So optimal Λ* lower bounds minimal total certificate (8); this is NOT a lower bound on true legal defect or satisfiability. A small LP value is nevertheless useful because of rounding guarantee below.

Take independent random primary labels for each distinct readout according to p_i. For the pair reward iff i,l both choose b, probability is exactly p_i,b p_l,b, since distinct identifiers. Then for each nonnegative W,
    1−p_i,b p_l,b ≤ 1−q_(il,b)^2 ≤ 2(1−q_(il,b))
(using p_i,p_l≥q≥0 and q≤1). Unary extras have EXACT expectation Σ u p, which is already nonnegative and need not be doubled. Therefore
    E F(g) ≤ 2 Λ.                                          (10)
This holds for ANY feasible p,q, not just LP optimum. No independence of actual material bits assumed: these randomized variables are primary label choices, not the eventual block Boolean word.

Derandomize by elementary conditional expectation: fix readout labels in deterministic order. For each allowed b with p_i,b>0, compute exact conditional expected objective using current fixed labels (replace probabilities by onehot) and independent p for remaining variables. Each pair expected loss remains 1−product for its candidate label, each unary expectation linear. The p_i-weighted average over b equals current conditional expectation, so choose a minimum non-increasing candidate. At the end obtain deterministic g with
    F(g) ≤ E F ≤ 2 Λ*                                      (11)
if solved LP, or corresponding feasible objective bound otherwise. All comparisons exact rational. Fixed labels and zero probabilities handled automatically. Polynomial number of pairs/labels computations. No need random bits, no nonconvex label optimization oracle.

Now assign those actual primary labels and tolerances, solve actual local Boolean interval constraints as in §1 with measured exact finite-size backends. On a true YES they are feasible for ANY label choice. If all solved, combine actual word and count legal native error by (3) and prior trim. Paid actual row count
    R=# {r : β_r(g)≥1} ≤ Σ_r β_r(g)=F(g).
Thus
    D_final ≤ 2R ≤ 2 F(g) ≤ 4 Λ*.                          (12)
If some predetermined omitted rows paid R0 outside this objective, replace upper by 2R0+4Λ*, straightforward (and count physical rows once). We do not require globally small actual defect to infer LP optimum small: direction only (12), conditional solver. If candidate primary/tolerance combination leads to local solver cap UNKNOWN, no promise classification from LP alone; if true exact YES, local feasibility guaranteed but computational acquisition still measured. If local exact solver proves infeasible, true exact YES impossible irrespective of Λ*.

**Fixedgap decision.** On actual promise exact YES vs all legal words D≥εN, if all measured conditions and local solvers pass and 4Λ*<εN, deterministic legal near construction distinguishes promise. On YES outputs verified D<εN; NO cannot. If LP too high use actual smaller computed R/D if available else UNKNOWN. No generic existence of favorable partition, δ menu tolerance or LP value. The acquisition improves from supplied/heuristic primary assignment to a polynomial verified factor2 of best TOTAL β bound for given partition and allowed tolerances. It optimizes total payment bound, not exact number of thresholded bad rows or optimal global near error. A large LP value is not a solver lower or original NO certificate.

## 4. Strict actual controls and exact 2-label LP calibration

### Two-label exactness (optional)

When there are exactly two primary labels globally, write p_i=P[label1]. Optimal q for each rewarded pair/label is min of the endpoint probabilities of that label (increase q only helps objective). For same shared uniform threshold θ∈[0,1], choose label1 for readout i iff p_i≥θ (label0 otherwise). Then P[both label1]=min(p_i,p_l), P[both label0]=1−max(p_i,p_l)=min(1−p_i,1−p_l), precisely the LP q terms. Unary expectation exact. Hence for two labels the LP (9) has an integral optimum attainable by threshold rounding (take best interval between sorted p's), with fixed labels also preserved. This is usual submodular two-label/coarea behavior; no novelty claim. We use it to independently calibrate the finite two-block control's EXACT LP optimum via exhaustive integral enumeration, not a numerical LP optimizer. For ≥3 labels general factor2 CE theorem above.

### Actual fixed tiny controls

Companion exact rational replay constructs actual logical ternary affine rows; computes eps/δ, reward weights from signed normal coefficients and unary extras, checks actual row identity (8) by direct rational β on proposed primary assignments, and verifies deterministic CE objective (10)–(11) from explicitly feasible fractional p,q. On tiny charts only, exhaust all allowed **primary assignments** (not raw stock) independently checking formula and optimum. These fixed controls can be transferred to proper cubic source by previous 21× projection/backfill; code here verifies logical row bound and analytic physical payload/low exact row counts. Prior factor3 physical control replay verifies full actual proper cubic row reconstruction independently.

1. Actual pair-row triangle: three free actual core bits, three distinct logical private auxiliaries z_ij=1−y_i−y_j, for each represented pair its positive ternary row. Three singleton labels, fixed primary of each free actual core to its own bit block. δ=ε (no extras). All 27 allowed primary assignments of three aux labels exact (8). Minimum total β=3: each pair reward maximum1 because core labels fixed distinct, aux can choose one endpoint; LP lower≥3 by simplex and q bounds, and explicit aux p endpoints each1/2 attains3. Independent expectation3, deterministic CE cost3 exactly. With all-zero local free choices, each aux local approximation1/2 ties to bit0, so all 3 logical rows count0; after canonical physical 21× completion N63, those nine payload rows q0=9, all clouds exact, W18≤21, D9 (bound18 from paid3 logical ×3 physical ×2). This is a declared rounding control, not true best solution (allzero original cores with aux1 exact exists).

2. Factor3 attenuation source of the preceding proof, k=1 stage, m=1 outer cross readout, after exact force pins. Actual free x,y singleton blocks, logical labels13, rows10, measured δ_(i,b)=max(ε, max nearest-dist over both local bit phases), allow both primary labels for nonbasis readouts and fix x,y own label. Enumerate ALL 2048 primary assignments exactly. Formula matches direct row β in every case. Natural max-absolute-coefficient primary rule yields total β=5; optimum integral β=11/3, strictly smaller (and exact LP optimum by two-label argument). Actual improving optimum can assign a readout to a primary block not containing its original nonzero normal, using measured tolerance and row cancellation rather than mere support-max. A predeclared rational fractional p mixture (half natural label, half uniform; actual basis labels fixed) and q=min gives feasible LP value29/6; independent expected cost127/24≤2LP; deterministic CE reaches 11/3 exactly with measured one paid logical row. Thus actual label acquisition improves natural rule on this strict finite chart. On all-zero local free choices (allowed by measured tolerances) actual rounded logical histogram q0/q1/q2/q3=1/9/0/0, analytic physical N210,W69 legal,D3, legal upper6. No full raw physical run in this replay; preceding factor3 proof supplies physical construction.

3. Factor3 attenuation k3,m30, 31 singleton blocks, logical labels83 rows51. Fixed actual free-basis primary constraints, measured δ per allowed label. Natural rule total β=257/27. Predeclared feasible fractional LP objective18647/837, independent expected603002/25947≤2LP; deterministic CE reduces total β to160/27 (strictly better than natural even without solving optimal LP in this large finite control), actual paid logical rows1. All-zero local free choices yield one logical q0, analytic physical N1071,W356 legal,D3 and legal upper6. Exact rational identity directly checked for natural and returned label assignments, expected-cost descent exact. We did NOT solve large LP optimum numerically or claim global optimum on this control; theorem permits standard exact LP which can only improve its optimal objective guarantee.

All exact computed values in companion replay; no adaptive stock choice/tuning.

### Growing actual attenuation carrier: a priori small LP certificate independent of m

Use previous verified factor3 stage construction x input, a_s=(1−x)/3^s etc, k stages, m cross rows. Force-safe pins as previously; all Boolean core y_j singleton, primary x for attenuation outputs, each y_j own, z_j primary y_j, measured δ per label (nearest max over two bits and ε). We independently bound a feasible integral primary objective:
- first attenuation stage has measured δ=1/3 for a's,u,v,B, sum of its six row bounds = 2/3+2/3+1+3·(2/3)=13/3;
- each later stage s≥2 with α_s=3^(−s), input p=B_prev δ=3α_s, others a,B α_s,u,v2α_s, total six row bounds=20 α_s;
- all force rows zero;
- each cross row bound2α_k, so sum cross≤2m α_k;
hence total logical β≤13/3+20Σ_{s≥2}3^(−s)+2m·3^(−k) =23/3+2m·3^(−k). Choose k≥max(2,ceil(log_3 m)); then ≤29/3 independent of m. This exact integral candidate gives LP optimum at most that, without having to prescribe its primary roles to the solver. The LP acquisition on the fixed actual free singleton partition therefore finds a certificate with at most twice this bound; all measured singleton domains feasible even for x0. Physical 21× projection high payload multiplicity3, low clouds exact canonical; physical LP≤29, legal D≤116 by (12) (crude compared to earlier explicit payment6; actual row threshold can do better as controls show). N=21(3+6k+m) grows linearly in m up to log term. For any fixed promise gap, eventually verified near below it. Exact support singleton separation in the fixed unpinned x/free chart would omit m weakly coupled cross readouts; here actual total cancellation certificate small and primary choices acquired by LP. A safe exact x1 pin or alternative globally larger block can solve this simple source differently; no claim global lower or difficult source.

Optional genuine accepted exactrank loggirth typed lift of these rank-equal bases as in previous attenuation proof: base logical Q/GF2 nullities equal (factor3 invertible), cloud equality/split preserve, accepted GF2 repeat forces full real repeat. Blind actual real-signature high/low projection and verified primary/free coordinate singleton basis candidate as in previous proof; now primary labels themselves chosen by LP. Actual high payload multiplicity scales L, feasible certificate physical ≤29L, low rows exact canonical, legal D≤116L with same vanishing fraction. No new raw lift or promise-classification of unrelated exact-NO outside fixed gap. Exact force pins necessary, negative near variant already proved separately.

## 5. Complexity and remaining boundary

For explicit fixed partition, candidate tolerances, actual affine chart and original row list, all W/extra weights computed by elementary rational arithmetic on actual coefficients (O(number of actual row incidences times free coordinates plus aggregation)). LP variables actual readout×allowed labels and nonzero reward terms, polynomial-size input. Exact LP and conditional expectation polynomial bit in that size and rational encodings; product of only two probabilities per pair permits exact computations without enumerating label assignments. Actual local finite solvers and physical backfill/verification cost as in previous theorem (measured polynomial/QP as appropriate). This removes the need for favorable primary labels supplied by hidden compiler when a suitable free block partition and tolerance policy are acquired. It does not acquire the partition or generically prove small total tail/LP, and total β may overpay many harmless small row bounds compared to exact threshold count. Neither LP infeasibility of other unrelated constraints nor a large optimal certificate implies NO. No uniform NP inclusion.
