# Actual packing-hole triadic augmentation via verified clean-parity cographic superchart

A positive genuine coordinated multiport repair theorem, starting from an actual physical packing (possibly outside the original full odd chart). Unlike independent clean-safe response menus, this solves a global clean-preserving problem and can combine changes that temporarily cancel on shared clean rows. It imports C4's audited exact cographic cycle solver with bounded extra binary parity equations. No generic cographic or small-repair guarantee, no fixed stock rerun.

## 1. Actual physical repair target

Let N divisible by3; ordinary proper degree-three physical incidence stock A, every physical row size3 and each material degree3. Fix a verified packing x∈{0,1}^N: row counts0 or1, weight W0≤N/3. Let G actual good rows of count1, B actual holes of count0 (b=|B|). Count incidences: 3W0=|G|=N−b, so b divisible by3. For any actual hole subset T⊂B with t=|T| positive multiple3, consider a true repair y satisfying:
- every oldgood row in G still count1;
- every hole in T becomes count1;
- every hole outside T remains count0.
Then y is a genuine packing extension in covered-row count, W(y)=W0+t/3 strictly increases, no requirement selected set inclusion. Its material differences may be global and unbounded; no assumption small number flips. For t=3 this is exactly one packing augmentation filling three holes, with no new hole.

## 2. Clean-parity SUPER-chart

Form the actual nonempty affine binary superchart
L_clean={y: A_G y=1 mod2}.
It contains x, choose x as its affine origin. It does NOT constrain parity on holes B. Optionally add actual material pins fixing values to x outside any allowed repair material pool. Compute its exact homogeneous coordinate normals on all actual materials, collapse identical nonzero normals keeping physical offsets, and zero normals fixed. The dictionary actual simultaneous line evaluation space Z_clean is computed by Gaussian elimination.

Structural hypothesis: this full clean-parity dictionary is cographic, i.e. mechanically recognize and independently verify labeled graph H with cycle space Z_clean using C4 Bixby-Wagner dual recognition. Actual line labels are exactly distinct nonzero normals of this SUPER-chart. This is a tested input condition, not given by packing/degree or high-girth assumption. If recognition fails, this particular backend is UNKNOWN. Each oldgood physical row has odd parity on the superchart by definition, so its homogeneous normal triple sums zero, and its rank≤2 plane/line/constant menu is genuine. Every rank-two such row consists of three distinct nonzero line labels forming an actual size-three graph cut in H. Distinct labels forbid bridges/two-edge cuts in graph realization as in C4; therefore these true clean plane menus are laminar odd minimum cuts. Old hole rows need not be parity-constrained or rank2 on this superchart; we will NOT assume they are cographic cut menus.

## 3. Cographic stability under actual coordinate fixes outside T

For a chosen T, force every material appearing in any hole of B\T to zero. Since reference x contains no selected material in any hole, these are actual coordinate restrictions consistent with x. Thus holes outside T remain physically count0.

Such actual coordinate pins preserve cographicness of the homogeneous dictionary of the clean-parity superchart. In origin x, fixing a material to its reference value fixes its observed homogeneous line to zero; zero normal redundant. Pin corresponding edge coordinates to zero, equivalent to graph edge DELETION (binary cycle space constrained zero on deleted edges). Remove new identically zero coordinates (bridges). New equal nonzero coordinates may be combined by retaining one representative and projecting away duplicates. Projection of binary cycle space dropping a nonloop edge is exactly cycle space after CONTRACTING it: even original assignment projects to even parity at merged endpoints and all others; conversely any even contracted assignment lifts by choosing dropped bit to fix parity at its first original endpoint, the second then fixed because their sum even. For a loop projection simply deletion of free coordinate. Hence duplicate removal via contraction preserves exact remaining evaluations. Verify exact new graph rowspace and restore alias/physical offsets. No arbitrary long linear restrictions assumed cographicity-preserving.

## 4. Few extra actual hole parity equations and true lexicographic objective

Add t extra affine GF2 equations A_T y=1, desired odd parity assertions on the selected holes. These may be inconsistent (exact Gaussian check); then chosen T has no desired repair. Otherwise their independent rank on current cographic superchart is r≤t. Do NOT identify quotient final normal dictionary with cographic structure. Keep the full superchart graph-cycle line labels, include these r actual binary parity labels in solver, enforce exactly by C4's extra-parity character/Pfaffian support backend. Extra equations may make final true material normals equal or zero; the audited support proof still has verified graph-cycle variables plus genuine retained cut menus, restricting them by extra equations. No nonlinear hole menu asserted to be a cut.

Minimize
F(y)=M·Q_G(y)+W(y),    M=N+1,
where Q_G is number of oldgood physical rows now count3 (since odd), all actual physical owner multiplicities counted, and W actual selected material count, a unary objective over actual line bits with physical offsets. Both terms nonnegative integers. M>N ensures exact priority of Q_G and then weight. Every clean row contributes genuine nonnegative plane/unary/constant menu, and W true unary cost. Total numeric cost bound O(N²), acceptable for C4 parity matching backend, runtime 2^{O(t)}poly(N) with one-sided actual-word verification.

If desired clean-preserving packing repair exists for T, it has Q_G=0, all t holes count1, outside holes zero, weight W_req=W0+t/3. Thus minimum F≤W_req. Conversely any word in domain with Q_G=0 has all G count1, all T odd (1 or3), all B\T count0, hence
3W(y)=|G|+t+2Q_T(y)=3W0+t+2Q_T(y),
where Q_T counts actual count3 on T. Thus W≥W_req equality iff Q_T=0. Hence exact optimum F=W_req iff desired repair exists: F≤W_req forces Q_G=0 and lower bound forces W=W_req, Q_T=0. Accept any actual verified word satisfying this exact weight and row property. If no such witness found under randomized cap, report UNKNOWN absent exact affine/structural infeasibility or deterministic certificate; do not infer physical NO from failed chosen T.

## 5. Triple acquisition and optional all-hole correction

Mechanically recognize clean superchart once on actual x and optional material pool. If cographic, enumerate all triples T of actual hole row IDs (O(b³) polynomial), force outside-hole zeros, check/maintain cographic coordinate restriction, solve above r≤3 extra-equation problem, verify physical packing. If ANY clean-preserving augmentation filling precisely three holes exists in allowed pool, corresponding triple is tested. For that fixed triple matching support finds exact optimum with probability≥2/3 per prescribed run (amplify), and actual success gain W0→W0+1, b→b−3. No union over irrelevant triple successes needed to find one genuine candidate, and false positive impossible through actual checks. Failure remains UNKNOWN unless independently certified. More general t subset enumeration N^{O(t)}, support solving 2^{O(t)}poly(N), conditional.

This differs from independent clean-safe regional menus: no partition of repair, no requirement each individual move alone preserves clean rows, no bound on changed support size. Shared clean row cancellations may be coordinated globally in true optimization. Earlier packing-reference matching representation inequality applies to local syndrome tables exposing hole bits; here we impose three actual extra parity equations on cographic SUPER-chart and solve genuine algebraic parity-labeled matching with exact weight, not an ordinary fixed-parity boundary gadget for cheap 3-hole augmentation.

If goal is globally odd near word rather than exact monotone packing augmentation, on same clean superchart impose all B actual hole parity equations (rank r≤b or measured smaller), minimize W unary without requiring Q_G=0. All physical rows odd, C4 parity backend exact min weight support at small r, sharp physical trim D≤2(W−N/3). Optionally prioritize Q_G as above. Success depends on measured rank and true optimum.

## 6. Provenance and limits

Uses C4 c4-benign-native-actual-cographic-normal-cycle-chart-recognition-laminar-odd-three-edge-cut-matching-DP-linear-fanout-rank-separation-rank1-cubic-carrier-proof-20261227.md (independent §§1–4 audit PASS) and c4-benign-native-actual-cographic-superchart-low-codimension-extra-parity-laminar-rational-Pfaffian-coefficient-support-exact-word-paid-bound-N18-Fano-chart-proof-20261227.md (independent §§2–4 audit PASS). Coordinate deletion/projection contraction is direct binary cycle parity. New result exact packing augmentation from near actual word via cographicity of only CLEAN parity and true extra hole parity. No generic existence of cographic clean chart or augmentation filling a small number of holes, no new fixed stock reoptimization, no NP inclusion.