# Exact minimum mismatch of true tight profiles, two parity targets, and physical reduced-slack recourse

Frozen 2026-12-28, C4. Continues the actual universally dual-tight soft local-law LP and compact parity-even-delta edge-CSP interface. Unlike the preceding exact LP optimum-attainment test, this theorem remains useful when the true tight menus cannot be reconciled exactly. It exactly minimizes the number of inconsistent **actual physical shared edges** among those menus by two existing KKR optimization calls, then gives true cost lower and upper bounds in terms of measured local retraction and reduced-slack slopes. No generic small constants, no assertion of arbitrary LP integrality, no native cubic/exact5/high-girth or NP inclusion. Strict true soft odd-cycle source control has positive true optimum1 above LP0 and exact recourse; the two auxiliary parity targets are demonstrably necessary to eliminate artificial chain penalty.

Established primary backend: Kazda, Kolmogorov, Rolínek, *Even Delta-Matroids and the Complexity of Planar Boolean CSPs*, arXiv:1602.03124v6, https://arxiv.org/pdf/1602.03124. Definition 20 (valid edge labeling), Section 5.1, and **Theorem 21** give polynomial optimization of the minimum number of inconsistent variables among valid edge labelings of explicit-list even delta-matroid edge-CSP instances. This is stronger than their feasibility Theorem 8. Here a valid labeling assigns a bit separately at each variable-constraint incidence, each individual constraint's tuple must be in its actual relation, and a variable is inconsistent iff its two incidence bits differ. We use that published optimization theorem, not invent or independently re-prove its blossom algorithm. The new reduction is the exact two-target physical mismatch equivalence and local physical soft-cost recourse after acquiring true tight menus.

## 1. Actual soft table, exact LP lower bound, and canonical tight relations

Use the previous exact local-region soft objective framework. There are regions v with actual distinct real port labels P_v and disjoint private internal labels, true exact cost table C_v(x) for their physical local objective, with verified private backfills. The only global coupling is actual shared Boolean equality/complement. Every physical shared variable e has exactly two port incidences a,b and known relation

    x_a XOR x_b = s_e.

Treat incidence labels separately even when two ports lie within the same region. The real affine form is alpha_{e,a}x_a+alpha_{e,b}x_b=b_e, where coefficients/right-hand side are (1,-1,0) for equality and (1,1,1) for complement. All physical objective rows are accounted for exactly once in the true tables. For the **physical recourse** theorem below, assume the full soft-domain condition: each region table contains every one of its Boolean port profiles, with finite exact attained min-cost/private witness. In particular no hard local constraint can be broken by changing a port without a genuine local fallback witness. Exact minimum mismatch of tight menus in §§2–3 itself only needs nonempty tight menus and not this full-domain assumption.

The exact local-law LP optimizes over probability distributions lambda_v on the actual local profiles, enforcing the expectation version of each actual shared consistency equation. Its optimum L is a true lower bound. Acquire an optimal dual d=(mu,p) with the **universally tight menus** T_v by the previous rational dual-face averaging theorem: these are precisely the profiles tight at every optimal dual, and the selected d has zero slack exactly on them. Each T_v is nonempty because any positive optimal primal law profile is tight at every optimum dual. Define the actual reduced slacks for all local profiles

    r_v(x)= C_v(x) - mu_v
                - sum_{a in P_v} alpha_{e(a),a} p_{e(a)} x_a >=0.

Here all price/slack arithmetic is exact rational. Then T_v={x:r_v(x)=0}. For any physically consistent family of real local profiles x_v, the objective after true private min-witness backfill is

    sum_v C_v(x_v) = L + sum_v r_v(x_v),                       (1)

because all actual shared edge price terms sum to the right-hand side b_e and the dual value is L. A true optimal physical assignment can be taken to achieve the true C_v minima simultaneously (private labels disjoint), so its excess over L is exactly the sum of local reduced slacks. This accounting is important: inconsistent local profiles do not themselves have a globally meaningful summed dual objective; we use (1) only once physical consistency is restored.

For each T_v use its actual compact parity extension

    E_v={(x,d_v):x in T_v, d_v = parity(x)}.

Verify that E_v is an explicit-list even delta-matroid (direct exchange tests from the previous note). The generalized-base signable condition is sufficient by the prior composition proof, but not necessary. If a required relation fails this verified condition, this backend is UNKNOWN; no exact infeasibility inference. The whole analysis is conditional on this acquired structure.

## 2. Exact minimum number of actual shared mismatches

For any arbitrary family of true local tight profiles y_v in T_v, not necessarily globally consistent, let

    b(y)= #{actual shared e=(a,b): y_a XOR y_b != s_e}.

Define the true optimum disagreement count

    B*= min_{y_v in T_v for all v} b(y).

This objective counts actual shared physical variables whose two ports mismatch; it does not count artificial parity constraints, copy variables, or local slack. We now compute it exactly with two calls to published KKR Theorem 21.

For each endpoint parity target tau in {0,1}, construct the following explicit edge-CSP I_tau:

* For every actual local port incidence a create a distinct occurrence variable (two incidences of one physical material remain distinct labels in this proof backend). Each region has local relation E_v on its occurrence variables plus its auxiliary d_v. This relation allows precisely actual tight profiles with their unique parity bit.
* For actual shared edge e=(a,b), include the binary factor F_e={(u,v):u XOR v=s_e} on its two occurrence variables. These two-row equality/complement factors are constant-parity even delta-matroids.
* Add a carry chain through all auxiliary d_v, with c_0=0,c_t=tau and ternary even-parity factors (c_{j-1},d_{v_j},c_j) of XOR zero. Singletons fixing endpoint carries are even delta-matroids. All parity-chain factors have constant small explicit tables.
* Each occurrence variable now belongs exactly to its one region factor and one consistency factor. Each d_v belongs to its region and one chain factor. Each carry occurs twice, with endpoints belonging to unary pins. All factor scopes use distinct labels. Thus I_tau is exactly an explicit-list even delta edge-CSP, as required by KKR Theorem21. The even-delta convention means constant feasible-set parity, including odd unary and complement factors; this is their definition.

Consider a **valid edge labeling**, not necessarily an edge-CSP solution: each factor has its own local tuple in its actual relation, with independent incidence bits, and a variable counts inconsistent if its two factor-side copies differ. Let J_tau be its minimum inconsistent-variable count by KKR optimization.

**Upper bound by a physical profile disagreement.** Take any tight profile family y, with b actual physical mismatches. At each local region factor, assign its true tuple (y_v,parity(y_v)). At each actual consistency factor F_e, if the two local region port bits satisfy the required sign, choose exactly those values, creating zero inconsistent occurrence variables for this edge. If they do not, choose a satisfying F_e tuple matching either one of its two given local values (flip the other). Exactly one of the two distinct occurrence variables is then inconsistent between its region and consistency factor. This works for original equality and original complement. Hence the contribution from all occurrence variables is exactly b.

Set every parity chain carry consistently following the local d_v bits; this finishes at tau_y=XOR_v parity(y_v). Choose I_{tau_y}, one of our two targets. Its carry and unary endpoint factors now agree with all local parity bits, hence no auxiliary inconsistent variables. The resulting full valid edge labeling has exactly b total inconsistent variables. In particular

    min(J_0,J_1) <= B*.                                       (2)

No need to guess which parity target arises from an optimal population of mismatched true local profiles: run both finite targets. The physical consistency parity S=XOR_e s_e is required when real mismatches are zero, but may be the wrong target at nonzero mismatch count. Fixing it would insert artificial chain penalty, as the strict control below shows.

**Lower bound by extracting actual mismatch.** Conversely take any valid edge labeling of I_tau. Its region-factor tuples directly give actual true tight profiles y_v, regardless of auxiliary incidences being inconsistent. For any physical shared edge whose two *region-factor* port values violate the actual sign equation, the F_e factor tuple itself satisfies that equation. Its two port incidence values thus cannot both equal their region-factor counterparts. At least one of the two corresponding occurrence variables is an inconsistent variable of the full edge labeling. Distinct actual physical edges have disjoint occurrence variable IDs, so these witnesses are disjoint. Therefore

    b(y) <= # all inconsistent variables of the labeling.

Auxiliary parity/carry inconsistencies may add more but cannot conceal any actual mismatch. Since B* is the minimum b among all true tight profile families, B*<=J_tau for either tau. Combine with (2):

    B* = min(J_0,J_1).                                       (3)

Moreover an optimum labeling from the smaller target, when we extract only its genuine region tuples, has **exactly** B* actual physical mismatches. Indeed its actual mismatch count is at most J_tau=B*, and at least B* by definition. This is an exact physical objective equality, not an approximate factor encoding or one-sided count.

KKR Theorem21 returns optimum valid edge labeling in polynomial time in its explicit instance encoding. Two such calls add only constant factor. Every relation in our construction is nonempty and explicit, the optimization permits inconsistency by definition rather than demanding a feasible exact assignment. Thus no feasibility initialization issue arises: independently choose one tuple at each factor to obtain some valid edge labeling; KKR finds the optimum.

Zero B* is equivalent to actual LP optimum attainment by prior tight-certificate theorem. Positive B* proves L unattainable but may be small enough for useful real recourse. It does not prove original source infeasible.

## 3. Exact actual soft cost recourse and computable lower bound

Now additionally assume the verified full soft-domain condition from §1: every Boolean profile of a local region has an exact finite true min-cost/private witness. This prevents a shared bit repair from landing on a hard-infeasible local profile. A more general verified coordinate repair oracle could substitute with its own exact guarantees, but is not assumed here.

Define local distance to the true tight menu

    d_v(x)=min_{y in T_v} Hamming(x,y).

Compute it directly from the explicit actual table. Since T_v is exactly the zero-slack set, r_v(x)=0 implies d_v(x)=0. For positive-slack profiles define the measured rational ratio

    kappa = max_{v,x:r_v(x)>0} d_v(x) / r_v(x).                 (4)

Take kappa=0 when there are no positive-slack profiles. If any exists, its distance to T_v is positive, hence kappa>0. This is a measured actual profile property, not a generic bound. In particular a tiny rational slack can make it large.

For each actual local port a∈P_v, define the exact coordinate reduced-slack slope bound

    M_a=max_{x in {0,1}^{P_v}} |r_v(x XOR a)-r_v(x)|,
    M=max_a M_a.                                              (5)

All these numbers are directly computed on the explicit actual full cost table and chosen exact optimal dual. For any sequence of toggles within that region, the total slack increase is at most the sum of the M_a values along the path by telescoping. This bound applies after earlier toggles because the maximum ranges over every actual profile. It does not assume the local cost is separable or use a slope measured only at the starting tight profile.

### 3.1 Lower bound on true excess over LP

Let OPT be the true optimum after exact local private minimization. Take one optimal consistent profile family x*. For each region choose an actual nearest tight profile y_v, so the total number of changed port incidences is

    sum_v d_v(x*_v)
      <= kappa sum_v r_v(x*_v)
       = kappa (OPT-L).

Any mismatched actual physical edge among the resulting tight profiles must have at least one endpoint port flipped relative to the physically consistent x*. Distinct edges have disjoint port incidences, so

    B* <= b(y) <= sum_v d_v(x*_v) <= kappa (OPT-L).              (6)

Thus when kappa>0 the actual optimum satisfies the rigorous strengthened lower bound

    OPT >= L + B*/kappa.                                      (7)

If actual costs integral one may round this rational lower bound up to an integer. If kappa=0 then every profile is tight; under the full soft-domain assumption some consistent physical profile family exists (choose any physical shared bits satisfying their fixed signs separately), hence B*=0 and OPT=L by the previous exact-tight correspondence. Independently, whenever B*=0, true exact attainment follows by local backfill even without this degenerate full-domain reasoning. These cases avoid division by zero.

The proof of (6) requires no access to an unknown actual optimal word for the algorithm: it is a comparator argument using the exact finite profiles and measured retraction ratio. The algorithm computes B* and kappa mechanically.

### 3.2 Upper bound and actual physical repair

Take the true minimum-mismatch tight family y extracted by §2. For each of its B* actual mismatched physical edges, choose exactly one endpoint incidence to flip to restore its actual sign equation. Flipping either endpoint works for equality and complement. No other edge consumes that same occurrence label, so doing so independently for all mismatched edges does not alter previously repaired physical consistency. Leave every already matched edge unchanged. This constructs a fully consistent physical real-port family x.

If choosing at each mismatch the endpoint with smaller M_a, then by the full-domain slope path bound (5), starting from slack zero at every local y_v,

    sum_v r_v(x_v)
      <= U_y := sum_{mismatched e=(a,b)} min(M_a,M_b)
      <= M B*.                                                 (8)

This holds even if a region is incident to many mismatches and the effects interact; telescope each local sequence using the all-profile slopes. Because the domain is full with actual witnesses, backfill each x_v with its true min-cost private assignment. By consistency (1), the resulting actual physical objective is at most L+U_y. Verify all original hard constraints (none lost by the promised full domain) and actual objective counts directly. This is an actual integer/Boolean word, not inconsistent local laws or a virtual physical correction.

One can also use a second deterministic recourse option exploiting the actual finite cost tables, potentially improving the slope sum. Let each mismatched edge choose independently and fairly which endpoint incidence to flip. The expected final reduced slack can be evaluated exactly by summing local slack tables: for each region profile its probability is the product of prescribed flip-choice probabilities over its incident mismatched physical edges, provided the profile agrees with y on untouched positions and, if both incidences of the same edge lie in that region, exactly one of those two is changed. All other patterns have probability zero. A local resulting profile determines its local required choice for each incident mismatched edge, so this product computation uses the explicit table and does not enumerate all global choices. Symmetrically, after fixing some edge choices, use probability0/1 for them and the same local table calculation. Conditional expectation can choose each remaining edge endpoint with no increase in expected total slack. The resulting consistent actual word has slack at most the initial fair expected slack. Take the better verified word from this and slope-min endpoint choice if desired; (8) remains a valid certified bound even if conditional expectation is not used. The CE path does not require monotonicity of intermediate actual objective.

Combining (6)–(8) gives the true measured interval and relative-excess approximation:

    L+B*/kappa <= OPT <= actual returned cost <= L+U_y <= L+M B*,
    actual returned cost - L <= M*kappa*(OPT-L)       if kappa>0.

There is no guarantee that kappa,M,B*/N, or product M*kappa are small. This is a conditional actual near-primal route and lower-bound certificate, not a general approximation scheme or universal gap solver. The LP bound L is necessary for reduced-slack accounting; directly summing costs of mismatched tight local profiles could leave spurious dual price terms and would not justify this bound.

If hard restrictions exclude some repaired profiles, the full-domain condition fails and (8) need not give a true feasible backfill. The mismatch optimization and lower bound (when a true feasible comparator exists) still logically hold in their stated scope, but do not report a fabricated physical repair.

## 4. Strict true ordinary soft odd-cycle control: LP0, actual optimal defect1

Take an odd cycle of n actual shared physical Boolean edge variables, n>=3 odd, each region at a graph vertex seeing its two incident edge variables with physical equality along edges. Its genuine local cost table is

    C(00)=C(11)=1,       C(01)=C(10)=0.

Thus the true desired tight relation is exactly-one of its two visible bits. A uniform local law on 01,10 gives expectation1/2 at every port and total cost0. All actual costs nonnegative, so LP lower bound/optimum exactly L=0. Choose dual zero prices and zero normalization multipliers; slack equals C, with zero precisely the two local patterns. Both have positive optimal primal probability, so universally tight menu exactly {01,10}. Its parity augmentation has parity bit1 for both, a true constant-parity even delta relation (two profiles differ only in both real bits).

The true exact physical optimum is 1: satisfying every local exactly-one constraint would alternate neighboring edge bits around an odd cycle and is impossible; an alternating assignment with one equality defect achieves one. There are 2n such minimum words (choose which adjacent pair is equal and the initial bit), verified explicitly for n=5 control. The minimum number of physical shared mismatches among tight local tuples is likewise B*=1. It cannot be zero by the same odd-cycle argument, and choose local alternating tuple orientations around all but one shared edge to realize exactly one inconsistent edge. Equivalently repair an optimum physical one-defect word by adjusting an endpoint of its defective local relation to a tight pattern, causing one shared mismatch. All positive-slack profiles 00,11 are distance one from tight, slack one, so kappa=1. Every single-port flip changes reduced slack by exactly one, every M_a=M=1. Bounds (7),(8) both exactly1. This yields an actual positive-defect optimal repair despite no tight globally feasible solution.

**Strict two-target necessity.** For any chosen local tight tuple, its local parity bit is always1, hence XOR of all n parity bits equals1. All actual physical shared edges are equalities, so the parity target tied to exact consistency would be S=0. For I_0, even when actual mismatch minimum1 is realized, some auxiliary incidence must also be inconsistent: if all d and carry variables were internally consistent between their chain and local factors, that chain would be forced to final parity1, contradicting endpoint0. Thus every valid I_0 edge labeling has at least one occurrence inconsistency for a physical mismatch plus at least one auxiliary inconsistency. Both are achievable simultaneously (allow final carry endpoint contradiction as one auxiliary inconsistency), giving J_0=2. For I_1 chain can agree with all local parity bits, so J_1=B*=1. This demonstrates the artificial +1 error removed by taking both targets, in a true strict positive-defect physical setting.

### 4.1 Genuine unweighted proper OR3 realization

At a region with two distinct actual incident edge variables, the two forbidden local patterns 00 and11 can be encoded as their corresponding two-literal visible clauses l_1 OR l_2 (all literals false exactly on that pattern). For each such pattern create one fresh private label z and two proper OR3 rows

    (l_1 OR l_2 OR z),    (l_1 OR l_2 OR not z).

Their exact min failed row count is one when both visible literals false, otherwise zero: in the former case they are contradictory requirements on z; in the latter both satisfied for either z. Summing the disjoint private gadgets for the two patterns gives the exact stated local soft cost table with full domain. Thus there are 4n unweighted proper signed OR3 rows, n visible and2n private variables; each visible degree8, private degree2 with opposite signs, connected physical incidence. These are not native cubic/exact5. Signed rows within a two-row copy differ by its private z sign; different copies use distinct fresh auxiliaries.

Blind table acquisition for this constructed family: identify visible labels by degree8 and private labels by degree2; group the two rows of each private label, verify proper visible scope of two labels and actual opposite private signs, compute exact four visible profiles with both private states, obtaining one cost-one pattern, then group by common visible two-label scope and sum tables. Every actual visible bit is shared in two local region menus. No planted orientation or optimum word needed for the parser.

## 5. Immutable exhaustive finite replay

Standalone file:

    c4-abstract-actual-soft-tight-parity-even-delta-KKR-two-parity-target-exact-min-inconsistency-retraction-slope-odd-cycle-positive-defect-replay-20261228.js

Fixed instance n=5, actual 20 proper OR3 rows,15 variables (5 visible,10 private), no new seed/tuning. Blind raw signed parser derives all actual local soft costs; 10 private gadgets each 4 visible x2 private states,80 exact local truth checks. True LP primal fair tight-law and zero dual are explicit. Independently enumerate all 32 physical visible words and exact parsed min-cost tables: optimum1, ten optimum words. Compute actual kappa=M=1 and brute B*=1 across all 32 families of true local tight profiles.

For each target tau=0,1 build and verify the literal explicit edge-CSP: 10 real occurrence variables,5 auxiliary parity bits,6 carries=21 variables; 5 local lift,5 physical equality,5 carry triple and2 singleton endpoint factors=17. Every factor passes direct even delta exchange, every one of the 21 variables has precisely two incidences.

Independently enumerate **factor-side tuples**, unconstrained between factors as in KKR valid labeling definition, not just physical assignments. There are 2^5 local lift choices, 2^5 actual equality-factor choices, 4^5 chain choices and fixed singleton endpoints, total 1,048,576 actual valid edge labelings per target. Evaluate inconsistency of every variable by its two factor-side values. Exact optimum results:

    tau=0: total inconsistency optimum2, actual physical mismatch1;
    tau=1: total inconsistency optimum1, actual physical mismatch1.

Thus min over targets equals the independently brute physical mismatch optimum1 exactly. Extract true region profiles from the smaller target optimum, restore each mismatched shared variable by one port flip, backfill private variables with actual exact minimum-cost witnesses. Recovered physical visible word 10010, actual original 20 rows checked, precisely one violated row. Lower/upper bound both1. This finite replay is an independent literal optimization control of the reduction, not an implementation or runtime test of the published KKR polynomial algorithm; that backend is invoked by Theorem21 under the verified explicit relation/degree conditions.

## 6. Relationship and limitations

Exact min actual shared mismatch among verified parity-even-delta true tight menus follows from two KKR optimizations and the proven physical cost projection. Full-domain actual reduced-slack retraction and slope constants then give a certified lower bound on true physical optimum and a deterministic actual consistent min-cost private backfill with measured excess above LP. The auxiliary parity chain does not introduce even a constant loss when both targets used. A true output is verified on original rows. No universal small B*, kappa or M, no general LP integrality, no claim that arbitrary tight menus lift to even delta, no general approximation guarantee for arbitrary source, no arbitrary hardness lower bound or NP inclusion, and no native cubic/exact5/high-girth transfer claim.
