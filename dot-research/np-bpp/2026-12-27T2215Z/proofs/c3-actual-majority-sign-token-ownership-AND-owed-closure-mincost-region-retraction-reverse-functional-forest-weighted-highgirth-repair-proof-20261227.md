# Actual owner matching / AND owed closure: minimal reverse-functional repair forest and mincost region retraction

2026-12-27. Target-free all-incumbent repair structure from the universal balanced exact-five majority-sign-token ownership. Every initially good owed row (owner literal currently false) chooses one ACTUAL oldtrue witness, giving reverse flip implication witness -> owner. At most one owed row per owner means indegree<=1; majority saturation bounds true nonowner witness incoming slots by2 for every incumbent, hence implication outdegree<=2. Each initially bad row has a distinct owner root with indegree0. Least AND closure of the bad owners is EXACT minimum union of their reachable trees over all such witness choices; realize it with actual earlier-witness/outside-witness selections. A mincost full sign-token matching constrained to a current region can reassign owners, decrease actual weighted critical-owner exposure, and shrink this minimum closure without guessing target. Small root-tree flips on true high SOURCE girth preserve all old good owed rows and all owner-true multitrue rows; only actual unique-true owner rows can be lost. Explicit weighted net-gain and row-disjoint batch condition, no generic margin. Fixed same actual n78/m130 balanced carrier gives retraction active region 78->9, no critical exposure, actual D1->0 by one root-tree flip, checked despite its lowgirth. Complementary to B4 all-variable head matching and NAV/C7 actual closure/repair; this is a different mincost sign-token owner chart acquisition, not universal NP result.

Credit: earlier C3 universal majority-token matching/one-debt chart; standard bipartite mincost matching, Horn forward least closure, greedy weighted independent set. Earlier B4/NAV actual old1/bad head forest and highgirth path loss arguments are conceptual precedents (B4 independent overlap check: distinct ownership-based reverse true-witness graph). Core new pieces are actual joint sign-owner restriction retraction, EXACT minimal AND witness reach union, and resulting weighted measured margin under all incumbents.

## 1. Actual owner chart at arbitrary incumbent

Let ordinary proper balanced exact-five 3CNF, actual variables n, rows m=5n/3, sign counts3/2. Each actual row cost w_r>=0 rational (unit default). Given arbitrary incumbent word x, actual row truth values known. All notions below relative to this fixed incumbent through each retraction. Let bad rows B (all literals false), h=|B|, W_bad=sum_(r in B)w_r. Critical row means exactly ONE actual true literal at x (unique true actual root). Other satisfied rows have2/3 true.

Use universal sign-token matching: saturate all majority-sign tokens, all actual row IDs owned by unique incident sign token. Existence by earlier Hall (majority degree3, row degree3; all sign token degree<=3, row3, augment preserving majority). Each actual root owns one majority row and optionally one opposite minority row. At any phase x_i, at most ONE owned row has its owner literal false; call it owed. All other owned rows already true by owner literal. Each actual bad row necessarily owed by its unique owner; each owner has at most one bad row, so h distinct bad owner roots.

For any good owed row r owned by i, define W_r set of its actual oldtrue literal roots among other two variables, nonempty size1 or2. Choose one actual true witness j∈W_r. To preserve this row under flips, it suffices either owner flips (owner literal now true) or chosen witness stays unflipped (literal remains true). Thus introduce true directed flip implication

    flip(j) => flip(i),   arc j -> i labeled actual row ID r.

This is NOT a new constraint on arbitrary original solutions; it's a safe subdomain for repair. No implication for initially bad owed row or absent owed row, no implication for old owner-true rows. Every good owed owner is target of exactly one such arc; all others indegree0. Each bad owner indegree0 distinct. Every actual arc uses one chosen actual oldtrue occurrence in a row not owned by witness. At ANY incumbent, its witness root j has at most2 true nonowner literal occurrences:
- if majority sign true, it owns its majority occurrence, leaves2;
- if minority true and double, owns its minority occurrence, leaves1;
- if minority true and single, total minority occurrences2, both potentially nonowned.
Hence outdegree<=2 of this reverse implication graph, counting actual multiplicities. No assumption incumbent majority phase. Underlying directed graph indegree<=1 implies descendant sets of distinct indegree0 roots disjoint, each actual reachable component a directed out-tree (no directed cycle reachable from a root: would force incoming edge into already cyclic vertex). This is robust one-debt-specific forest, not a matching of oldfalse compensation heads.

## 2. Exact minimum reachable union by least AND closure

Fix this actual owner matching, let S be all h actual bad owner roots (or any chosen subset; here all). For each good owed row r introduce Horn forward rule

    if EVERY j in W_r belongs to R, then add owner i to R.

Start with R=S and repeatedly apply actual rules until closed. This is finite monotone least closure (antecedent width1/2), mechanically compute by occurrence counters. Let R_min result.

Claim: R_min is EXACT minimum possible union of all vertices reachable from S over every admissible choice of one true witness per good owed row, in the sense R_min is contained in every such reachable union and is itself attained.

For any witness design, its reachable union contains S. If an actual rule's all true witnesses belong to union, its chosen witness belongs, so arc reaches its owner. Thus union closed under AND rules, contains least closure. Conversely construct actual choices attaining R_min:
- process closure additions in a recorded true order. For each newly added owner (not seed), its rule's true witness set nonempty and all already in earlier R. Choose one such earlier witness (deterministic actual ID tie). Its implication arc reaches new owner from a seed. The selected edges on R_min always point from earlier to later (except seeds no incoming good-owed rule), so directed forest.
- each good owed owner outside R_min has at least one actual true witness outside R_min, else closure would include it. Choose one such outside witness. Thus no selected arc leaving R_min to outside. Outside cycles possible but irrelevant.
- bad roots no good owed arc into them, and every added vertex one incoming actual selected edge. Therefore reachable union exactly R_min with h disjoint rooted actual trees T_a, one per bad owner a. Sum tree sizes |R_min|. Every arcs labeled distinct actual owed row (one per owner; distinct actual row ownership). Outdegree<=2 as §1.

This is a minimum of reachable owner IDs over witness selection, not minimum true repair support: a general actual flip move could satisfy an owed row by changing some oldfalse witness to true even if all oldtrue witnesses flip and owner stays; our AND closure is sufficient to preserve by retained oldtrue/owner, and exactly characterized for this witness implication scheme only. No exclusion of arbitrary original targets asserted.

Let K_R be sum of weights of actual critical rows whose owner token is its unique oldtrue literal and its owner root belongs to R_min. Since a root has at most ONE owner-true row at incumbent (opposite signs), at most one such charge per root. These actual rows distinct from all owed implication rows. This is the count/weight of potential losses not automatically protected by reverse closure on small highgirth trees. Minimizing R_min minimizes hit vertices for fixed chart, not necessarily their actual future losses.

## 3. Mincost sign-owner region retraction (target-free joint improvement)

The owner chart itself can now be recomputed to reduce K and shrink reachable R. Given current R containing every current bad owner and closed under its AND rules (e.g. R_min previously computed), impose the following restrictions on actual row-token matching:

- for every initially BAD row, allowed owner root must belong to R (it remains a seed in next chart).
- for every initially GOOD row and candidate token whose literal is FALSE at incumbent and whose root i lies OUTSIDE R, disallow this owner exactly if all the row's actual true literal roots lie inside R. If some oldtrue literal outside R, allow (new owed rule can remain outside). Candidate false owner inside R unrestricted.
- actual oldtrue candidate owners unrestricted; row would not be owed in this chart.

All restrictions depend only on current actual incumbent, region and actual row literal labels. Previous matching is feasible: bad owners already inside; any outside good owed owner has actual true witness outside by R closure, so no forbidden candidate. Still require all actual row IDs matched to distinct sign tokens and EVERY majority token saturated. Assign rational cost w_r to a candidate edge if r is an actual critical row, candidate token is its unique oldtrue literal, and its root belongs to R; cost0 otherwise. Solve exact mincost bipartite matching under these restrictions. Enforce majority saturation by matching lower-bound token requirement, or lex reward with strict constant exceeding total nonnegative row costs, e.g. subtract (1+sum_r w_r) for every majority token used while matching all rows. Existing feasible chart saturates all majority, so optimum of such scalarized problem does too and minimizes stated cost. Standard integral mincost flow/matching polynomial with rational weights, verify actual token capacities and saturation. Fixed deterministic tie order for reproducibility.

For new chart compute least AND closure R' of ALL actual bad owners. They lie in R by restriction. Outside good owed owner has at least one oldtrue witness outside R, so no AND rule can first add a vertex outside R in closure process started subset R. Thus

    R' subseteq R.

The new chart's critical-owner cost counted in OLD R at most old chart cost K_R by mincost and its feasibility. Restrict to R'⊂R with nonnegative weights, obtaining new

    K_(R') <= K_R.

This proves exact monotone repair-region retraction; it is not deleting actual variables/rows from source SAT, all actual original constraints remain and evaluated in future flip word.

Mechanical iteration: begin with R=all actual roots (all edge restrictions vacuous) and mincost match, then compute R_min. Recompute mincost in new region, closure, repeat while R strictly shrinks; when R'=R, the current matching already optimal for this same fixed restricted region cost (and fixed deterministic tie if used), stop. Each strict shrink removes at least one actual root, so at most n strict iterations plus final step, independent of rational weight precision. Even if weights decrease by tiny real value without shrink, optimization in that fixed region already done, no need iterative strict cost updates. At a fixed chart closure minimal as §2; retraction algorithm not claimed globally best region among all possible matchings or order-independent under alternate ties. It maintains actual verified chart and containment/cost monotonicity at each step. Can stop earlier if direct actual repair word already good. No source solution knowledge.

## 4. Weighted actual gain from small rooted trees on high SOURCE girth

Use final or any verified chart and its realized reverse functional forest on R. For one actual root-tree T_a (nonempty, bad root a), flip every actual root bit in T_a and no others. EVERY old-good owed row preserved:
- if owner i in T_a, its oldfalse owner literal becomes true;
- if owner i outside, chosen witness j cannot be in T_a (arc j->i would reach i), so its actual oldtrue literal remains true.
Bad row owned by a becomes true (owner flips); no other bad owner within same tree because all bad roots distinct indegree0. Other bad rows may also become true, bonus.

Consider any old owner-TRUE row r. If owner not flipped, row stays true. If initially at least2 true and now false, another distinct oldtrue variable v besides its owner i must also be flipped (in T_a). The unique actual tree path between i and v has distinct actual variable vertices and distinct selected implication-row labels, because it's a tree with one owed row per nonseed owner. The actual row r is NOT any of those labels, since r owner-true and implication labels only good owed owner-false rows of fixed chart. Add r containing i and v to close an actual Berge cycle, of length number path edges+1 <= |T_a|. This uses original proper actual source rows, not symbolic graph alias or native compiled girth. Thus if |T_a|<g (actual SOURCE Berge girth), no such initially multitrue owner-true row can become false. Extra variables of a path row do not matter for Berge cycle: chosen consecutive distinct variables/rows valid, even if additional incidences exist. Only potential old-good losses are actual critical rows whose owner is their unique oldtrue literal and lies in T_a. Some of those can still stay true via flipped oldfalse head, so charge upper bound.

Define

    k(T_a)= sum weights of those actual critical-owner rows in T_a,
    gain_lb(T_a)= w_(actual bad row owned by a) - k(T_a).

For |T_a|<g actual weighted net defect reduction of flip T_a at least gain_lb(T_a). Thus any positive bound a certified strict real repair. For arbitrary girth/size, can still directly evaluate actual full word and use measured gain, but do not invoke highgirth proof when |T_a|>=g. Since same tree families partition R, sum k(T)=K_R exactly.

Batch. Fix integer L<g and consider small trees |T|<=L. Let W_large be total weights of bad rows whose root trees are larger than L (actually measurable). Then sum of small trees' lower gains at least

    B_L = W_bad - W_large - K_R.

Even if some gains negative, sum of positive gains >=B_L. For unit weights W_large<=|R|/(L+1), because large disjoint trees size>=L+1. For weighted row costs W_large<=w_max |R|/(L+1) but exact W_large sharper.

Construct actual conflict graph on small positive-gain trees, edge if they both touch any actual source row (a variable in each lies on row). Each tree touches <=5L actual rows, each row touches at most three disjoint trees, so max degree<=10L. Greedy repeatedly pick remaining tree with largest positive certified gain, remove its adjacent trees. Sum selected gains >= sum_all_positive/(10L+1), because each removal group contains at most 10L+1 entries and no larger weight than selected. Flip all selected actual trees simultaneously. Row-disjoint touch guarantees real defect changes additive exactly (any row affected by at most one chosen tree, row's bit pattern change same as its single-tree trial). So actual gain at least

    B_L/(10L+1)   if B_L>0.

All original physical rows directly verify; if any actual single-tree measured gain stronger, can use these measured values in same safe row-disjoint batch (no need rely only on lower bound). No hidden simultaneous losses.

In unit case B=h-K_R>0 and choose L=ceil(2|R|/B), if actual g>L, then B_L>=B/2, gain >=B/[2(10L+1)]. If B>=delta n fixed and g sufficiently large, constant L=O(1/delta) and actual gain Omega(delta² n). On any class where at EVERY reached incumbent with defect≥epsilon m this mechanically computed positive margin B (or weighted B_L) remains adequate, repeat strict source repair to desired near; that is a conditional progress theorem. We do NOT prove margin universally: critical-owned exposure may remain large, ample oldbad roots doesn't imply enough small positive trees. No inference of source NO on stall. Source highgirth not native compiled girth, keep chart assumptions.

## 5. Fixed actual h4 physical control (same prior 78-variable source, direct exact gain)

Use exactly earlier universally relaxed chart/functional majorizer strict actual source h=4 (the cycle rows C_i±, one R all-positive, audited balanced padding). Its explicit raw construction and previous assigned chart are in companion file

    c3-actual-balanced-exact5-h4-phase-functional-majorizer-raw-DP-single-flip-stall-control-20261227.js.

n78,m130 proper distinct, signed exact-five verified. Baseline allzero has physical defect1, all78 single-root flips previously checked no strict gain. We DO NOT reuse previous chart ownership to force desired repair. New algorithm builds actual mincost sign-token matching from full physical rows/actual incumbent, saturating all majority tokens. Use cost1 for unique-oldtrue owner in region, subtract m+1 for every majority token used, lex deterministic graph order. Start R all78, compute least AND closure and realize witness forest exactly as §§2–3; recompute restricted matching once at smaller closure, no retune or target.

Exact independent JS replay results:
- baseline h=1.
- first mincost chart R input78 -> least closure R'=9, K_R'=0, one actual bad-root tree size9.
- direct actual flip of these9 variable IDs [0,1,2,3,4,5,6,7,11] produces real original D0 (all130 rows checked; gain1).
- next restricted mincost chart R9 -> R'=9, K=0, one tree size9, same actual flip word D0. Stop by equality.
- all majority token uniqueness and every actual row owner match, every rule witness real oldtrue, closure/forest equality and containment verified.

This is strict target-free actual matching/closure retraction 78->9 and real whole-word repair D1->0 despite single-flip stall. Source lowgirth (equality rows share scopes), tree size9 not claimed below g; actual direct check yields result. Highgirth weighted guarantee above is theorem separate, not inferred from this lowgirth control. No random seed/retuning or fabricated target. Fixed standalone reconstruction script companion uses earlier h4 base script output to recover actual signed rows (base previously independently verified); actual mincost/closure algorithm new.

## 6. Scope

The new acquisition is owner-chart retraction constrained by actual AND owed closure rather than pure false-head matching or given witness policies. For every incumbent actual majority-token chart provides reverse functional true-witness forest with distinct bad roots and exact minimum reachable union over witness designs. Mincost retraction monotonically reduces a concrete weighted critical-owner exposure in a shrinking actual region. Verified positive small-tree weighted margin yields nonlocal actual repair, preserving all old-good owed rows and old owner-true multitrue under true source girth. Actual strict lowgirth raw control direct. No universal low K, small region or positive margin; no generic highgirth/NP near algorithm or hardness.
