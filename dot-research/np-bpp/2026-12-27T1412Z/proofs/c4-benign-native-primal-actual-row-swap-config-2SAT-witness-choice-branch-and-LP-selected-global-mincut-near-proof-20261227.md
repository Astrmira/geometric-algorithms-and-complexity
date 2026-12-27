# Ordinary native primal: actual row swap configurations, exact 2SAT change witnesses, and raw LP-selected global mincut near

2026-12-27, C4. Direct primal native exact-one problem (not the dual, not recovered OR3 source). Novel conditional parameter is mismatch of an actual row configuration chart to an exact target, supporting nonlocal simultaneous swaps even at large material Hamming distance. The good-row cut term is the prior C3 opposite-pair F_abs majorizer; here it is paired with a complete row choice chart, actual UNSAT witness acquisition, and mechanical LP-based choice. No universal small mismatch, LP mass, or fixed-gap solver proved.

## 1. Exact actual row configuration chart

Let A be the proper 3-uniform 3-regular native incidence with N=3m actual rows and materials, and x ANY binary incumbent (not necessarily weight-legal or a packing). Use flip variables z, new physical selected bit y=x xor z. Define actual absolute defect F(y)=sum_r |k_r(y)-1|, k_r count selected material bits in the original row.

If row r has exactly one selected incumbent material a and two unselected b,c, its two possible SWAP configurations are:
- choose partner b: impose z_a=z_b and z_c=0;
- choose partner c: impose z_a=z_c and z_b=0.

Either is a real 2CNF (two implications for equality and a unit). Its allowed physical exact-one states on that row are precisely unchanged incumbent, or its single swap to chosen partner. Their union is ALL three onehot states of that actual row. If row is initially bad (counts0,2,3), define three configurations, one per chosen target onehot material t in that row, fixing all three flip bits to the exact pattern x restricted to that row xor onehot(t). These are three actual units. Every such row configuration guarantees physical row exact-one, and all three jointly cover every possible exact-one target tuple. All material bits remain actual shared physical coordinates across all rows, not occurrence copies.

Select a deterministic initial configuration per original row (e.g. for good row first partner by ID; for bad row any closest onehot target, specified below). For ANY fixed choice vector the conjunction of all row configurations is ordinary actual 2SAT, polynomial solvable. A satisfying solution is a genuine primal exact cover of all actual rows; by degree counting its weight is m. No extra legal condition needed on exact output.

For a true exact target y*, call a row a mismatch if its physical target tuple is not admitted by the initial chosen configuration. On good rows, unchanged always compatible, chosen-partner swap compatible, other swap incompatible. On bad rows only the chosen onehot admitted. Thus if the target has h mismatched actual row owners, there is a configuration vector differing from initial on exactly those h owners and whose 2CNF contains its true flip word. Conversely a satisfiable configuration vector gives actual exact cover. This parameter is chart disagreement, not number of changed physical materials: many compatible swaps can collectively flip a huge actual component.

## 2. Mechanical exact configuration change search with actual SCC witnesses

At a node fix a configuration choice on each row, with a marked set of rows already changed away from their INITIAL choice. Compute actual 2SAT SCCs. If satisfiable, verify every original physical row and return exact cover. Otherwise an actual variable and its negation are mutually reachable in the implication graph. Retain actual row owner label on every implication, including duplicate origins (if multiple rows produce the same edge, retain a chosen origin when using it). Take two actual implication paths giving the contradiction, and union their distinct owner IDs.

Every compatible comparator configuration vector must differ from the current choice on at least one witness owner; otherwise all these implication edges persist with identical actual bit meanings and same contradiction. Along a branch consistent with a comparator differing from initial on <=h rows, any owner already changed was set to its comparator choice, so some UNCHANGED witness owner must differ. Branch on each such actual original row owner and choose any OTHER configuration than its initial one (at most two). Mark it changed; do not change it again on that branch. Stop at h-budget; if witness contains no unmodified owners, this branch has no compatible comparator extension. By induction a comparator of <=h changes is found, regardless of unknown target.

Each node performs polynomial graph and physical operations. If maximum measured witness owner count w, search size <=(2w)^{O(h)} (use max(1,w) for trivial cases) times poly(N). With general w<=N, h=O(logN) yields deterministic target QP; with smaller measured witnesses stronger. No generic low h. Failure exhausts only compatible charts within the requested initial-change budget, not source/native NO.

Mechanical witness shortening: choose shortest actual contradictory paths among all contradictory roots in the labeled implication multigraph; minimize additive physical edge count and then actual union owner count. Each original configuration contributes at most SIX directed implication occurrences (good equality is two binary clauses plus unit; bad three units, count twice if encoding duplicated literal). For any minimum actual owner-set contradiction witness R*, its restricted graph has simple opposite-direction paths for some literal, each using at most 6|R*| edges. Thus shortest path pair length <=12|R*| and actual union owner size no larger; constant-factor relative to minimum physical owner proof. Optionally delete redundant owners and recheck restricted 2SAT for inclusion-minimal witness. Do not count duplicate different-origin edges as one unverified universal owner.

## 3. Global fixed-chart cut majorizer and exact legal trim

For each good incumbent row a selected, b chosen alternative, c other alternative, define surrogate

        S_r(z)=|z_a-z_b|+z_c.

Indeed new row count is 1-z_a+z_b+z_c, so actual absolute defect <=S_r by triangle inequality. It is tight at incumbent z=0, and any configuration-compatible onehot has S=0; the other exact-one swap has z_a=z_c=1,z_b=0, cost2. This is the prior opposite-pair row cut upper bound, now used with explicit configurations.

For a bad row choose a closest exact onehot tuple y_r^0 to its incumbent. If count0 any onehot is closest (distance1), count2 retaining one old selected material is closest (distance1), count3 any onehot closest (distance2). Define S_r as Hamming distance of actual row y to that chosen tuple, equivalently Hamming distance of its flip tuple to the pinned configuration. Since changing one bit alters row count by at most1, S_r>=|k_r(y)-1|. Tight at incumbent for these closest choices. Any exact target equals chosen tuple (S=0) or differs by exactly two bits (S=2). For the EXACT chart search of §2 all three configurations remain permitted even if not closest; only this initial baseline-tight cut choice requires closest.

Total S=sum_r S_r is an ordinary graph-cut energy: symmetric nonnegative pair disagreement terms and nonnegative unary literal terms. Minimize exactly by standard s-t mincut (constants harmless). It globally upper bounds F, is tight on incumbent, and for a true exact target with h config mismatches has S(y*)=2h. Thus the actual cut solution y obeys

        F(y) <= min(F(x), 2h).

Neither h nor y* supplied. It is a globally simultaneous update, not local single-bit descent. To turn actual output into the original weight-legal parity promise, use the following specific greedy physical trim (not arbitrary selected-bit deletion). If W=|y|<=m, already legal, D(y)=#rows with even selected count =q0+q2 <=F. Otherwise T=W-m is a positive integer; table row sum identity gives 3T=sum_r(k_r-1)<=F_initial. While overweight, some actual row has k>=2 (sum of counts>N). Delete ONE selected material incident to such a row. On that row F decreases exactly1; on its other TWO distinct actual rows F increases by at most1 each. Thus total F increases by at most1 per deletion. There are exactly T deletions until W=m. Consequently

        D_legal <= F_final <= F_initial+T <= (4/3)F_initial.

This uses true cubic degree, distinct row IDs, and chosen overfull row, not naive deletion. For chart target mismatch h the final legal parity defect is <=8h/3. If one additionally wants a genuine conflict-free packing, deleting until no overfull row yields the weaker actual D_pack<=2F_initial by the usual excess count; that is a different legality convention. All outputs are checked on every actual original row. Exact SAT only when all counts1 (then W=m automatically).

One may iterate cut updates with new incumbents/configurations, always using closest bad choices. The untrimmed actual F never increases; accept strict measured F decreases and track best separately verified weight-legal D by the trim. Do not equate F monotonicity to D monotonicity or feed a trimmed word back under a false F guarantee. Integer F strict improvements at most O(N) on a fixed inventory. No assertion that a chart h exists with h<epsilon N or that every iteration strict.

## 4. Target-free row choice via actual local exact-one LP laws

A stronger mechanical configuration choice uses no target or hidden distribution. The actual fractional chart P0={p in [0,1]^N:Ap=1} is nonempty (uniform one-third). For each actual row, p defines a genuine local onehot law: choose exactly material v with probability p_v. Different rows' laws need NOT have a mutually realizable global joint law. We only use exact local first/pair marginals and the fact graph-cut terms can be coupled by a common threshold.

On good incumbent row a selected, choosing swap partner b leaves only exact local state c uncovered; from §3 expected S_r under its onehot law is exactly 2p_c. Therefore mechanically choose the larger p among alternatives as partner, obtaining cost 2 min(p_b,p_c). On bad incumbent row choose a closest onehot t with largest p_t among the closest set; then expected Hamming S_r under actual row onehot law is exactly 2(1-p_t), while preserving baseline tightness (on count2 we restrict closest to currently selected bits). Let L(p,cfg) be the sum of these per-row expected surrogate costs for a fixed chart. It is an actual linear form of p when configurations fixed.

Use global flip marginals q_v=p_v if incumbent x_v=0, q_v=1-p_v if x_v=1. They agree at every occurrence, even when the row laws themselves are globally inconsistent. With a common uniform theta in [0,1], set z_v=1[theta<q_v]. Each unary surrogate term has exactly its specified local expectation. For any good row pair (a,b), expected |z_a-z_b|=|q_a-q_b|, which is at most its expected pair disagreement in ANY actual local two-bit law with those same marginals (triangle/Jensen). Thus the global common-threshold law has total expected S <= L(p,cfg). Equivalently the mincut optimum <=L(p,cfg), which can even be witnessed by endpoint threshold enumeration. Therefore after exact global mincut

        F(y) <= min(F(x), L(p,cfg)),
        D_legal <= (4/3) min(F(x), L(p,cfg)).

No claim of realizing all local onehot laws jointly, no pair covariance PSD oracle, and no target needed. This is a verifiable measured mechanism to choose nonlocal row directions: acquire any actual p by rational LP; choose row configurations by the explicit masses; solve cut; verify all raw rows. One can alternate: for FIXED configurations minimize the actual linear L(p,cfg) over P0 by exact rational LP; then for that p pick the rowwise minimizing allowed closest configuration as above. L nonincreases under these alternating steps. Stop after measured cap or lack of improvement; no polynomial convergence-to-global claim or proof that L becomes small. Each actual cut/backfill result is compared to best verified legal output. If incumbent changes, rederive the surrogate and chart from the new actual bits (old p still feasible but coefficients change).

For comparison, uniform random good partner gives expected target cost1 per good row on which any swap occurs (other half cost2); uniform random closest bad target gives target cost4/3 on count0/3, cost1 on count2 if exact target keeps an initially selected material or2 if it chooses previously unselected material. Averaging these submodular cut energies explicitly is another deterministic valid upper bound with same baseline tightness. It may be useful as a fallback, but none of these guarantees bounds number of target swaps or LP minority masses universally. In particular the known coherent-distance plateau warns that even a near incumbent can be far in material Hamming from every exact target. The configuration mismatch parameter can be much smaller for coordinated swaps, but it too is not universally small.

## 5. Scope

This is direct native PRIMAL, all actual original rows retained. No use of dual exact-cover feasibility (indeed the separate graph-audit random tripartite family proves primal three-cover YES can coexist with fixed-gap dual NO), no assumed rank-safe chart or source labels. The h-conditional exact search and measured mincut/LP rounding are real constructive alternatives, but no generic reason for success at arbitrary fixed epsilon on all B2 YES. The good-row cut term credits C3 earlier opposite-pair F_abs upper-bound mother, and C3 confirmed the row-configuration 2SAT change witness is distinct. No numerical fixture rerun, no universal NP inclusion or general lower bound.

Explicit uniform LP control: p_v=1/3 gives per-good-row expected surrogate 2/3 and per-bad-row 4/3, regardless of closest-choice ties. Thus L=(2/3)N+(2/3)q_bad, potentially linear even for an exact incumbent. The bound is a sufficient measured certificate only; the mincut can be much better (zero when incumbent exact). Uniform feasibility alone does not imply a near guarantee.
