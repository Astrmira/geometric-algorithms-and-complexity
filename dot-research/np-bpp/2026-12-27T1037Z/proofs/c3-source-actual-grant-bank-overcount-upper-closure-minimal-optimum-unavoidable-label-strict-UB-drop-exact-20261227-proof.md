# Actual grant bank exact upper-bound search: minimal optimum cut exposes unavoidable overcount and every child strictly drops
C3, 2026-12-27. Parent-approved independent upper mechanism. Complementary to LOWER unique-witness policy optimum-face/score-gap edit search. Credits ordinary maximum-weight closure/mincut and residual minimum source-side cut; C4 confirms no identical actual grant-label overcount upper-drop mechanism in its prior mincut face results. One independent fixed finite actual source control, no hard raw stock or retune. Exact finite verified bank optimization under a measured integer upper/lower gap, not unrestricted source objective or generic polynomial bank solver.

## 1. Actual true bank and overcount closure upper bound

Fix the actual signed source incumbent and eligibility/protector/allowed-paid domain from the prior actual grant-bank results. G actual originally good paid row IDs; B distinct originally bad physical label IDs. Every recorded witness W in finite family 𝒲_b is a TRUE grant for its label b: releasing W, the restricted greatest model really repairs b. Thus any paid set containing W repairs b, all such labels can be rewarded simultaneously once, and actual original source unsatisfied count decreases by at least

    f(P)=|{b : some W∈𝒲_b, W⊆P}|−|P|.

Each distinct actual original bad ID counted once. The actual output word is verified on every original row including paid rows. The bank may not contain every possible wider grant and f conservatively charges every paid row even if it remains actually good. Thus f is a verified lower gain, not an assertion of exact unrestricted source cost. Empty genuine grants can be taken first or treated as fixed rewards; no-witness labels omitted from this bank optimization while still actual rows on output verification.

At any branch maintain allowed witness subfamilies 𝒜_b⊆𝒲_b, nonempty for included labels. Its TRUE branch objective is

    f_𝒜(P)=|{b:some W∈𝒜_b, W⊆P}|−|P|.

The root has 𝒜=𝒲. Define overcount relaxation

    h_𝒜(P)=Σ_b #{W∈𝒜_b : W⊆P} − |P|.

This upper bounds f_𝒜(P) for each P (every granted label contributes ≥1, possibly multiple). It need not upper bound original full f on a restricted branch; upper bounds are used for that branch's true subbank objective only.

Compute H_𝒜=max_P h_𝒜(P) by ordinary maximum-weight closure:
- one reward node (b,W) weight +1 for every current allowed actual witness ID, even alternatives of the same b;
- one pay node g weight −1 per actual good-row release ID;
- arc (b,W)→g for every actual g in W.

Source→reward capacity1, pay→sink1, implication arc INF larger than all finite reward/pay capacities. The trivial no-pay cut ensures an optimum never crosses INF. A closed selected set with paid P and chosen witness reward nodes S has score |S|−|P|. At an unconstrained max closure, all available witness nodes with W⊆P MUST be selected (otherwise adding that node obeys implications and strictly increases its unit positive score). Thus this network exactly optimizes overcount h_𝒜. It deliberately overcounts alternatives for UPPER analysis, not actual payoff.

Safe initial bank simplifications: deduplicate identical actual witness sets within a label (avoids artificial upper overcount), and delete any witness containing another witness of the same label (dominated superset). Both preserve original true bank f, since any P containing such a witness already grants via the smaller/equal one. DISTINCT bad labels having identical families are still two actual labels on physical output; optionally merge as a class of summed positive integer reward with appropriate weighted closure accounting, but do not delete one reward or treat equal set across labels as duplicate. This proof uses unit original bad-label counts and keeps them separate. Actual pay aliases possible under earlier safe bank rule (identical usage columns across all allowed witnesses), but not needed here.

## 2. Canonical minimal optimum source side and unavoidable overcount

Given any maximum flow in the overcount network, consider its directed residual graph with positive residual arcs. For any s-t cut, original capacity equals maxflow value plus total outgoing residual capacity (ordinary flow/cut identity). Therefore an optimum cut has NO positive residual crossing; its source side is closed under those arcs, includes source and excludes sink. The set R reachable from source in residual graph is itself such an optimum source side (sink not reachable at maxflow). Every optimum source side contains R by closure. Thus R is the unique inclusion-minimal optimum source side, independent of which maximum flow produced the residual. Other optimum cuts may be much larger.

Write P_min for its selected pays and S_min for selected witness reward nodes. Integer optimum H_𝒜=|S_min|−|P_min|. Group selected rewards by ACTUAL original bad label IDs. If every label occurs at most once among S_min, every selected node corresponds to a true contained witness for a distinct label, so f_𝒜(P_min)≥H_𝒜. Reverse inequality from relaxation for all P yields equality and exact branch optimum.

If some b has at least TWO selected rewards in S_min, those exact two nodes occur in EVERY optimum side since all contain R. This is a mechanically verified unavoidable-overcount certificate. We do NOT need a 2SAT conflict core of several labels: at-most-one selected reward per label is downward closed in selected reward nodes, so the minimal optimum source side suffices. In fact the minimal optimum minimizes overcount penalty Σ_b(k_b−1)_+ among all relaxed optimal cuts (every other optimum contains its selected rewards), and as each optimal cut selects all its available nodes, it maximizes true BRANCH bank profit among those old relaxed-optimal cuts. This concerns only that optimum face, not all paid choices.

## 3. Every child upper bound strictly drops by fixing one witness of the unavoidable label

Take any unavoidable repeated label b. Branch on all individual actual allowed witnesses W∈𝒜_b, child replacing only b's family by singleton {W}; all other branch families unchanged. Equivalently remove all other reward nodes of b while retaining all paid vertices.

**Coverage of true branch candidates.** For any parent paid P, if b grants, choose some contained W; in that child b still grants and other labels unchanged, so true branch score at P equals parent's. If b does not grant, choosing ANY alternative maintains that fact. Thus no "choose none" child needed. Every parent true candidate's score represented by some child and every child subbank of parent. Hence max parent true branch optimum equals max child true branch optima. This quantifier is over all parent paid P (not only old relaxed optimum, not only all-label cover).

**Strict relaxed upper drop.** Removing reward nodes cannot increase overcount max. Suppose some child achieved old H_𝒜. Take its optimal closed set (actual pays and allowed selected witnesses) and embed it in OLD network with all deleted reward nodes unselected/sink. It is still closed: implications leave only selected reward nodes and lead to their paid endpoints; deleting reward selection creates no new requirements. Score exactly child value, so this is an OLD optimum cut with at most one selected witness of b. Contradicts minimal old optimum's two mandatory witness nodes (both must be in EVERY old optimal source side). Therefore EVERY child upper strictly less than old, and integer score gives H_child≤H_parent−1.

It is not sufficient merely that the old canonical paid set loses a reward when b fixed (another optimal paid set could in principle replace it); the containment + closed-set embedding rules out EVERY child attaining OLD optimum. No asserted drop ≥r−1 if r mandatory witness nodes, only ≥1 integer unit.

## 4. Exact branch-and-bound with measured upper/lower gap

Keep a GLOBAL lower value L from explicitly evaluated ORIGINAL full-bank f(P) (initially empty score0). A verified actual source improvement might exceed f because some paid rows stay true, which is useful to return but NOT a lower bound for finite BANK optimum unless supported by f(P). Keep actual original source output and bank-score certificate distinct.

At each node:
1. Compute H and minimal optimum P_min, selected S_min. Evaluate original full-bank f(P_min), update global L and best paid set. Optionally use prior lower policy-face/edit search to raise L with any genuine bank candidate.
2. If H≤L, PRUNE THIS BRANCH for the GLOBAL maximum. Its own true restricted optimum is ≤H≤L, so cannot improve global best. This DOES NOT certify branch-local optimum was attained or equals L; global L may come from another branch.
3. Otherwise if no repeated label in canonical selected rewards, exact branch optimum H by §2; update global L with the actual scored full-bank paid set if needed, stop branch.
4. Otherwise branch on unavoidable label as §3. Every child strict upper drop, and union of child true subbanks covers all parent candidates. Continue.

Finite exact global bank optimum on exhaustion by coverage + safe global-bound pruning. The algorithm never needs to compute a branch's true optimum directly. Any actual strict source gain can be returned earlier after physical verified backfill, but bank optimum exactness only when tree exhausted.

Let Δ=H_root−L_start≥0 with L_start a verified full-bank lower. Every root-to-leaf sequence has at most Δ strict upper-drop splits until upper≤current global lower (nondecreasing). Max alternatives s gives at most 1+s+...+s^Δ nodes, s^{O(Δ)} poly including s=1 trivially unique closure exact. Each maxflow, residual reachability, grant check and actual verification polynomial in explicit bank/input size. Thus fixed bounded s≥2 and Δ=O(log² m) yields strict quasipolynomial m^{O(log m)} for polynomial bank size; s polynomial and Δ=O(log m) same; fixed s and Δ=O(log m) polynomial. No generic small Δ. The measured overcount at root canonical paid set gives immediate bound H_root−f(P_min)=Σ_b(k_b−1)_+ (k_b actual number selected reward nodes for b), since root is full bank. A better lower policy score only shrinks gap. Could combine lower policy optimum-face/near-gap upgrades and upper measured branch budget. No assertion that either must produce a useful gap on arbitrary source.

Positive integer weighted rewards can be handled by weighted reward nodes and weighted distinct-label bank objective, same upper embedding with strict inequality in scaled integer units. This parameter is then scaled weight gap, not automatically physical score gap. Current theorem/control use actual unit original-row rewards. All source outputs evaluated with real original signs, not upper overcount.

## 5. Independent fixed actual control, NOT the earlier policy-face bank

Parent requested one nontrivial independent finite bank. Predetermined six actual paid IDs a..f and six distinct bad labels, each two genuine minimal witness alternatives:

    label0: ab or cd
    label1: ab or cd
    label2: ab or e
    label3: ab or cd
    label4: cd or ef
    label5: cd or a

Single actual analytic source realization by established terminal/copy fanout/AND/OR gate compiler, ineligible helpers and exact5 padding; no hard-source selection, random trial or retune. Six terminal roots, 22 root leaf uses, 32 fanout copies, 12 AND gates, six OR demands: 56 eligible variables. Original ineligible helpers 12 terminal +32 copy +22 AND +12 bad=78. Prevars134, one unused ineligible dummy→135. Preclauses72. Deficit Q=5·135−3·72=459, 918 fresh ineligible fillers. Final ACTUAL N1053 variables,1755 signed clauses, all exact5 proper distinct signed and connected. Only the six physical terminal rows0..5 may be released; eligibility explicit. Allzero old bad row IDs [43,49,54,60,66,71]. Compact canonical raw row SHA-256:
`7def27499ff2b17614ab9ef28567b1927dc550b84df3bc1aff94d45d087fbc7c`.

One fixed independent Python control executed:
1. Construct and validate actual source size, degree5, each clause proper, distinct signed rows, connected physical incidence. Exhaust ALL 64 possible paid-terminal subsets; genuine greatest dual-Horn flip closure and literal truth of EVERY original physical signed row. Actual repaired distinct bad labels and formerly good failed actual terminal rows exactly equal bank profit for all64.
2. Solve overcount upper search using an exact small integer maxflow implementation and residual minimal source-side reachability. At every analyzed branch, brute enumerate all64 paid sets as INDEPENDENT control, checking upper closure optimum exactly; verify its minimal pay/reward sets are subsets of every brute optimal source-side candidate. Every repeated label in the canonical optimum confirmed to overcount in every actual brute relaxed optimum.
3. At each split restrict least-ID unavoidable repeated label to each of its two actual witnesses. Independently assert EVERY child UB strictly lower than parent, including children later pruned, and max of child true restricted optima equals parent's true restricted optimum. Independent branch true optima used only in assertions and logs, never algorithm steering. Actual global lower from evaluated full-bank paid choices only.

Observed root overcount UB6, canonical paid mask15={a,b,c,d}, full true profit2 (LB2), unavoidable labels [0,1,3,5]. Overall search 15 visited nodes,14 child edges, each strict upper drop along 6→5→4→3. Full true global optimum3 found at paid mask3={a,b}. Several pruned branch-local true optima were independently found equal2, LESS than global LB3; this correctly prunes their ability to improve global result without claiming they attained/proved local optimum3. Canonical paid sets were validated subsets of all relaxed optima on every analyzed node. No UB, cover, strict drop or actual truth mismatch.

Actual best bank word: old U6→new U3, 26 actual bit flips, paid terminal IDs0,1, repaired distinct original label indices0,1,2,3,5, failed original physical rows[0,1,66]. Actual word SHA-256 compact JSON
`1bcf15ca10cf8272af6e7c7d4217f19e512e9fe9d6e7ea40ff6581f2236c6fee`.
Exhaustive true optimum across all64 agrees bank profit3. No claim that this small analytic source needs this method instead of other exact/simple solvers; it is an independent finite validation of strict upper-drop and global-bound accounting on actual restricted bank, not a new hard benchmark.

Artifacts same exact stem:
- `-standalone-control.py`: exact single executed generator, all actual physical truth checks, independent small maxflow and exhaustive upper/branch assertions.
- `-raw-control.json`: complete actual N1053 original rows, root/paid/bad/eligible IDs, allzero incumbent, row hash.
- `-observed-control.json`: all64 actual paid cases, complete branch log incl independent local optima, global LB before/after, canonical cuts, all child upper checks.

Internal staging only, no Space. No generic small overcount gap or restricted/unrestricted NP inclusion assertion.

## 6. Canonical paid support monotonicity under ANY witness deletion; safe exact-bank retraction

New independent parent-approved support compression. This is stronger than just integer upper-value decrease and is useful before/within the search. All statements refer to the exact restricted finite bank optimum, not the original unrestricted source solution set.

On the common paid ground set G, the overcount objective h(P)=Σ_W 1[W⊆P]−|P| is supermodular, since each contained-set indicator is supermodular (if both sets contain W, intersection and union also do; if only one does, union does; otherwise the required inequality is trivial), and the cost modular. The intersection of two maximizers of a supermodular function is also a maximizer, by its defining inequality and maximality. The inclusion-minimal paid maximizer is therefore unique, the intersection of all maxima, and it equals the paid projection of the residual minimal optimum source side. Since all available witness rewards always selected at an optimum, paid minima and reward-closure minima agree here.

Delete ANY selection of actual witness nodes from the overcount family; the new objective is h_new and old h_old=h_new+g where g(P) counts the deleted witnesses contained in P, hence g is monotone nondecreasing. Let P be the old minimal paid maximizer and Q the new minimal paid maximizer. Old optimality gives h_old(P∪Q)≤h_old(P), and g(P∪Q)≥g(P), whence h_new(P∪Q)≤h_new(P). Supermodularity of h_new gives

    h_new(P∩Q)+h_new(P∪Q) ≥ h_new(P)+h_new(Q),

so h_new(P∩Q)≥h_new(Q). Thus P∩Q is another new maximizer, and minimality of Q forces P∩Q=Q. Therefore Q⊆P. This is exact for arbitrary witness deletions, including deleting all witnesses of a label, not just the unavoidable-overcount branch. It does not assert every old or new optimal paid choice nested, only the canonical inclusion-minimal choices. Nonnegative weighted rewards preserve supermodularity/monotonicity; ordinary unit row costs are intended here. A similar proof handles increasing coordinate paid costs by adding a monotone cost difference.

**Existence-safe support retraction:** For ANY finite true bank 𝒜, its exact distinct-label bank optimum is the maximum over all one-witness policies of their usual unique-bank maximum closure values (for any paid set choose a contained witness per every granted label, arbitrary for the others; converse immediate). This was proved in the companion finite policy-distance note. Take a globally optimum policy for 𝒜, not known to the algorithm. It is obtained from full overcount witness family by deleting all other witnesses per label. By the monotonicity theorem its minimal maximizing paid set Q lies inside the original overcount canonical paid set P_min. At Q the original bank grants at least that policy score, which already equals original bank optimum. Hence an exact true bank optimum is attained within P_min. We can mechanically REMOVE every paid ID outside P_min from the allowed bank domain and delete every witness touching them, preserving the exact bank optimum existentially. Any retained witness containing no removed row is still the same actual verified grant. Empty families can be omitted. This need not preserve every optimal paid word or every arbitrary actual repair; it does not pin an original source variable, only restrict the paid IDs searched in this genuine finite bank. Any later paid subset still backfills through the original allowed eligible greatest-model source rules.

This retraction retains H and its canonical paid solution (all witnesses contained in P_min survive), so it does not alter the upper bound or minimal optimal score. It can be applied at the root, and again independently inside EVERY child subbank after its new overcount maxclosure. Child canonical paid supports nested by the deletion theorem; branch-specific exact true subbank optimum remains attainable within its own Q. Some alternative families disappear or become unique, possibly reducing further branch factors. Combining with the lower unique-policy gap search to improve GLOBAL true-bank lower L and the strict-UB-decrease branching of §§2–4 is safe: coverage is only required existentially for each subbank optimum, not preserving all old comparators. If the measured canonical paid support becomes small, one can simply enumerate its subsets (2^{|Q|}) to solve that branch exactly. No universal small support or number of strict support shrinks is promised. Integer upper may drop without support shrinking; the earlier gap bound still applies.

**Independent finite support audit (no raw source rerun).** Reused the already frozen genuinely verified actual N1053 bank of §5 and its previously executed all64 physical paid cases. Additional independent logical check enumerated every one of 4^6=4096 subbanks, permitting either/both/neither of each label's two actual verified witnesses. For each subbank exhaust all64 paid subsets to compute its exact overcount maximum, intersection of all maximizing paid sets, and exact distinct-label true subbank optimum. Verify the canonical intersection is an optimum and the subbank true objective optimum is attained inside it. Then compare every adjacent single-witness deletion (all 24,576 such edges in this family): new canonical support subset of old in every case, 7680 strict shrinks. Full root canonical paid mask15 excludes e,f (UB6); previous independently verified all64 actual physical profits agree with logical full bank, actual best profit3 both globally and inside this support. This checks both monotonicity and the existential optimum retraction in every subbank of the actual fixed control bank, without additional source solver runs. Exact JS control and result are stored as extra artifacts with the same stem `-support-audit.js` and `-support-audit-result.json`. No generic optimizer proof rests on this finite check.
