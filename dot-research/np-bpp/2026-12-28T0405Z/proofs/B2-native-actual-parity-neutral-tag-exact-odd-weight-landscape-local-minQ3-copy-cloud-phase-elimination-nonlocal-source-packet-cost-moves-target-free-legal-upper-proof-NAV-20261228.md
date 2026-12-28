# Exact odd-weight landscape of parity-neutral tagged images: local minimum weight, source packet cost table and actual nonlocal moves

NAV, 2026-12-28. A new exact quantitative objective result on our neutral-tag, occurrence-cloud, full IID exact-rank raw image. Previous gap transfer charged up to 43 bad neutral rows per original failed logical row; here show the minimum number of weight-three rows among ODD neutralized assignments with fixed original logical bits is EXACTLY the original count-one failed-row number. Eliminate private tag and copy phases by explicit small tables, and optimize each true cubic equality cloud's two private bits exactly. Thus actual full physical odd-word weight excess above N/3 equals a fixed constant times the original logical defect objective after private phase minimization, including raw repetition. Finite packet private cost tables further give exact MinCostCSP over source category indicator patterns (can include invalid onehot). This exposes a genuinely NONLOCAL parity-preserving target-free move: change an original semantic label or source category, reoptimize only affected local packets, neutral gadgets and clouds, with exact odd-weight delta and physical moves O(L) for fixed finite language. Explicit polynomial target-free baseline and strict-improvement descent on the actual recovered cost table, then actual legal trim with much sharper upper bound. No guarantee finds near optimum on arbitrary source; fixed finite MinCostCSP can still carry arbitrary source difficulty. Exact minimum ODD WEIGHT not same as minimum legal parity D. No generic local mixing, source hard claim, or NP inclusion. Small fixed tag/copy/central exhaustive table control only, no new raw stock.

Mothers:
- B2-native-actual-parity-neutral-forcedzero-sixrow-tag-unique-logical-normals-occurrence-cloud-cubic-exact-rank-fixedgap-lift-blind-exact-source-inverse-legal-backfill-proof-NAV-C3-B4-20261228.md (38,478 bytes, independent Graph/C3/B4 PASS).
- B2-native-actual-ninefold-simple-cloud-pair-injective-clone-fibers-blind-full-typed-cover-exact-rank-odd-width-real-mod4-SOS-SA-profile-transfer-addendum-NAV-C3-B4-20261228.md (27,017 bytes, independent PASS), exact actual full cover dictionary, optional.
- universal positive finite relation degree/state-marker templates and exact source inverse, actual base cubic and C3 exact full-iid repeated odd chart.
- low-temperature Gibbs basin method boundary on local raw flips. Here moves may change entire actual L-copy fibers and many cloud labels at once; no assertion local-chain conductance bound applies.
Earlier target-free legal retractions needed near input. This proof can produce an actual legal word from ANY chosen recovered source patterns with explicit measured objective and local weight minimization, without a source solver oracle; does NOT bound that measured objective small uniformly.

## 1. Exact ODD minimum Q3 of six-row forced-zero tag

Recall tag gadget actual rows
    (f,a_1,b_1),(f,a_2,b_2),(f,a_3,b_3),
    (a_1,a_2,e),(b_2,a_3,g),(e,g,h).
All bits Boolean. ODD means every actual row has parity1, so actual integer count either1 or3. Let Q3 count weight-three actual rows. (On an odd word count-one failed rows exactly Q3.) Given fixed tag f, minimize Q3 over other nine labels subject to all six parity equations.

- f=0: there is true exact completion (a_i=0,b_i=1,e=1,g=0,h=0), so min Q3=0.
- f=1: if Q3=0 all six odd rows count1, forcing a_i=b_i=0, e=g=1, last row fails, contradiction. Therefore min Q3>=1. Feasible odd completion all six a_i,b_i=0,e=g=h=1 gives first five actual rows count1 and last count3, Q3=1. Thus EXACT min Q3=f, for tag Boolean0 or1. No inference all odd completions of f1 have same cost or f0 necessarily exact; only minimum.

This is a key quantitative refinement of Boolean forcezero gadget. Odd chart can tolerate tag1 at exact cost one actual triple defect. We can always explicitly realize the min witness without any external solver. Independent fixed exhaustive control all2^10 assignments below confirms.

## 2. Exact minimum cost of one neutralized original logical ROW for fixed old bits

Use actual neutral gadget for one original positive logical row (x_1,x_2,x_3): central row (t_1,t_2,t_3) of private tilde labels. For each i copy rows (x_i,a_i,f_i),(t_i,a_i,g_i) with separate disjoint six-row forcezero tag gadgets on f_i and g_i. Here distinct labels a_i refer to copy auxiliary (not private tag A_i). Entire gadget actual 43 rows and66 fresh logical labels as parent. All old bits fixed arbitrary Boolean.

First analyze single tagged-copy block, given old x and tilde t. Its two actual copy row ODD equations imply f+g=x+t mod2, since a cancels and both row RHS1. Thus:
- If x=t, choose f=g=0,a=1-x. Both copy rows exact1, both tag gadgets min0. Total min cost0.
- If x!=t, exactly one of f,g equals1, hence disjoint tag gadgets cost at least1 total by §1. Choose a=0, f=1-x,g=1-t. Both copy rows exact1, tag min witnesses achieve total1. This assignment respects both ODD equations and all tag odd rows. So exact minimum copy-block Q3=1_{x!=t}. No other assignment can improve because tags alone force lower bound; no hidden negative row costs.

The three copy blocks private disjoint. Central ODD row requires tilde tuple parity1, either onehot or (1,1,1). Its Q3 cost is indicator of latter. Consequently exact gadget optimization given old triple x is
    min_{t∈{0,1}³, |t| odd} [ dist_H(x,t) + 1_{|t|=3} ].
For old selected count |x|:
  0: choose nearest singleton distance1, min1 (111 alternative cost4).
  1: itself singleton cost0, min0.
  2: drop one of two selected to singleton distance1, min1 (111 cost2).
  3: choose t=111 distance0 + central triple cost1, min1 (singleton distance2).
Thus precisely
    min Q3 of odd neutralized gadget with fixed original x bits
          = 1_{|x|≠1}.                                   (1)
All minima explicit by chosen tilde and min copy/tag phases. No missing RHS or source variable coherence assumption. This is an EXACT local equality for all eight possible old triples, stronger than parent bound every failed original row costs at least1 and at most43 under arbitrary binary private assignments; here every private assignment used ODD, exact min cost1 for failed original row.

For whole original logical formula F on old semantic bits s, add five taut padding rows per old variable as parent, choose padding dummy bits satisfying their row (d1=1−s,d2=0), so padding can have old failure0. Neutralized private gadgets of distinct padded rows are disjoint (only old padded bits shared), hence by (1), fixed old semantic assignment s,
    min_{odd F^n completions with old s} Q3_n
        = Q_F(s).                                        (2)
Lower: all original failed logical rows incur min1, padding contribution nonnegative. Upper: choose padding exact, each row's local odd minimum. This is a deterministic completion for ANY s (not necessarily source valid, indicator onehot, or old logical assignment satisfying any rows). It yields a genuine ODD word in whole neutral formula, never fails parity. Exact original satisfaction corresponds Q3_n=0 true count-one. Old semantic affine GF2 freedom already proved in parent; now true private energy minimization explicit, not just feasibility.

## 3. Actual physical base odd weight identity and minimum private cloud phases

Let c=3 (old occurrence completion) or c=9 (simple cloud full deck variant), divisible3. Each actual neutral logical variable v has degree d_v, c d_v actual clone materials, all equal in any actual base ODD solution (subtract its equality cloud parity equations, connected partitions). Conversely any odd neutral logical assignment extends base ODD with each clone copied and each private cloud pair satisfying
    clone_bit+a+b =1 mod2.
When common v=0, pair parity odd => precisely 01 or10, min total selected pair1, both exact phases. When common v=1, pair parity even =>00 or11, min selected0 via00. Min phases always true actual count-one on each of 3 cloud rows (if v0 one private selected, if v1 both0). Private clouds disjoint so independent phase minimization. Every nonminimal v1 cloud phase11 adds2 selected labels and yields3 true cloud rows count3. No hidden degrees omitted.

Actual counts per logical v from completion: number clones c d_v; number clouds (2c/3)d_v; two private labels per cloud. For R_n neutral logical rows, sum d_v=3R_n. Actual physical base material/rows n_0=7c R_n (c=3→21 R_n, c=9→63 R_n). Given odd neutral logical assignment v, base selected weight after all private cloud min phases is exact
   W_base,min(v)
     =sum_v [c d_v v + (2c/3)d_v(1−v)]
     =2c R_n +(c/3) sum_v d_v v.
Every neutral row odd ⇒ selected count1 or3, hence sum_v d_v v=R_n+2 Q3_n. Thus
   W_base,min(v) = n_0/3 + (2c/3) Q3_n.                  (3)
Equivalent direct actual physical degree argument: on any actual odd base word, 3W=n_0+2 Q3_base. Under private cloud phases exact all Q3_base are actual payload rows and Q3_base=c Q3_n. Either route yields exact same coefficient. Since all cloud phases minimized, no extra term. For arbitrary odd base private phases W>=formula (each violated cloud minimum adds2); no possibility reducing below local min by another choice. This verifies actual square cubic counts and distinguishes ODD energy from legal parity objective.

Combining (2),(3), for EVERY fixed original semantic bit assignment s:
   min_{actual BASE odd words yielding s} W_base
        = n_0/3+(2c/3) Q_F(s).                         (4)
There is actual odd completion for ANY s with this exact weight; no source problem needs solved to compute given s.

Use parent full IID exact-rank physical lift A_* of width L. Its entire odd chart is repeated base odd words, every physical actual raw odd word corresponds to base, all row counts repeated by typed cover even after repair, and selected weight multiplied by L. Hence on exact-rank good image, with N=n_0 L:
   min_{actual RAW odd words yielding s} W_raw
        = N/3+(2cL/3) Q_F(s).                          (5)
Taking min over all s gives global EXACT TRUE ODD-WEIGHT OPTIMUM
   min{W(x): A_* x=1 mod2, x Boolean}
        = N/3+(2cL/3) Q_F^*.
No weight legality restriction imposed in this min (odd word legal iff exactly N/3 in cubic, since all row count1or3). If original F NO then minimum odd word OVERWEIGHT. Legal minimum parity defect is a DIFFERENT optimization over possibly nonodd words, not asserted equal to this excess, nor to any constant times old optimum. True fixedgap legal lower separate IID entropy/gap theorem. This exact energy formula holds on accepted exact-rank chart even if gap event not used. No raw weight/rank conjecture.

## 4. True legal near output from arbitrary semantic state, much sharper canonical upper

Given ANY old logical Boolean assignment s (including arbitrary original indicator bits), use the actual reconstructed full neutral gadget groups (exact inverse), assign all padding exact, choose local minima from §2, set actual high class values, choose actual low cloud pair min phases. In exact-rank raw graph all chosen bits repeated normal class, so directly yields actual odd raw word realizing (5); full row parity and weight verifies on original actual rows. No hidden source solution or typed payload order needed beyond exact decoded logical/physical labels. Compute excess
     E=W_raw−N/3=(2cL/3) Q_F(s),
a nonnegative INTEGER because c divisible3 and exact counts. If E=0 the word already legal and exact. Else delete exactly E ACTUAL selected material labels by any deterministic choice (legal weight now N/3 exactly). Each physical bit flip changes parity failures of at most3 actual rows. Starting D=0 because odd word, so final actual legal parity residual
                    D_legal <=3 E=2cL Q_F(s).            (6)
This is an actual integer-count weight trim guarantee. Could use more careful actual deletion optimization but not needed. Repeat structure/oddness may be broken by trim, output still actual legal checked. Compared parent's neutral arbitrary private assignment bound 2*c*43*2 etc, this uses exact local odd witness min and yields much smaller constant. No assertion trim always attains bound or globally optimal D. If s true original F exact, E=0, D0 as usual.

If s obtained from a valid source categorical assignment a via nearest allowed local tuple/backfill and common boundary indicators (parent proof), actual original logical failed-row count Q_F(s)=2 sum_e dist_H(a_e,R_e). Then
   D_legal <=4cL sum_e dist_H(a_e,R_e) <=4 c L d_max Q_src(a).
For ninefold c=9 this is 36 L sum categorical distance vs old coarse1548 L, each actual row failure and trim counted once. Or optimize packet local tables below to attain smaller Q_F for same source pattern. This is a true SOURCE→RAW near upper, not uniform physical legal lower or full near inverse. A good source approximation now gives a stronger verified physical word.

## 5. Exact source-pattern cost tables; nonlocal target-free moves and local descent

Consider original positive logical formula F built from universal fixed finite tables T_R, before neutralization/padding. Source category v has q shared original indicator variables. For this optimization allow each category variable an arbitrary Boolean indicator PATTERN a_v∈{0,1}^q (not necessarily onehot, distinct from true categorical state space). Private logical labels disjoint by source packet. For each actual source owner e of R, given its ordered local boundary patterns (a_{v_1},...,a_{v_d}), define finite COST TABLE
   C_e(local patterns)=min_{old actual PRIVATE logical bits of that packet}
                         #its failed actual original positive rows.
There are 2^{q d} local pattern choices and 2^{v_R} private assignments, fixed finite, exact exhaustive evaluation on recovered actual logical rows. Store one true minimizing private word per local pattern (deterministic tie). State-specific markers restore actual named states, but this cost table directly on actual indicator-bit positions and group keys robust to exact gauge too. A table entry zero iff boundary patterns onehot and their categorical tuple lies in actual R (template exact menu proof). Nonzero entries measured actual failed physical-template logical rows, not indicator of one abstract forbidden tuple count unless verified. Recovered exact packet IDs, layer grouping actual; no hidden source relation labels needed for computation.

Because private labels of distinct old logical packets disjoint, for any global assignment of category patterns, exact minimum original Q_F over all old private labels is precisely sum_e C_e. Thus
    Q_F^* = min_{a_v∈{0,1}^q} sum_e C_e(a_e),
and by (5) EXACT min raw odd weight is N/3+(2cL/3) times this finite-domain MinCostCSP optimum. This source **cost** problem generally differs from minimizing number of violated original categorical R, because arbitrary indicator patterns (invalid onehot allowed at positive cost) and unequal distances. Prior lower q_src^*<=Q_F^* remains (perfect packets true, invalid categories only meet bad packets); for valid categorical a, sum C_e≤2∑dist_H(a_e,R_e) by nearest allowed witness. Hence q_src^*≤Q_F^*≤2d_max q_src^*. Still arbitrary finite source can encode hard optimization; no universal submodular/algebraic tractability of these local cost tables asserted. Measured tractable subclasses could use actual verified table solver (bounded width, affine/hard exact if Q_F^*=0 etc), not a general method.

NONLOCAL moves in actual raw odd chart:
- State representation = global old semantic assignment s (or category pattern vector with packet private min words), plus canonical parity-neutral/cloud min completion. To change a single original semantic bit, recompute incident old padded rows' local min gadgets (bounded number due fixed source/template degree), affected tag auxiliaries/cloud phases; choose padding dummies satisfying. All OTHER unaffected gadget private bits can keep min completion (for given original bits their minimum known). All actual rewritten cloud groups/physical raw fibers set consistently; resulting physical odd word exact parity all rows and weight delta exactly (2cL/3) times actual old logical failure cost delta by (5). Number changed actual base variable/clones/cloud bits bounded by a fixed constant per chosen old bit, so raw Hamming move O(L), can bypass b-local sublevel Gibbs barrier (does not imply mixing).
- Stronger packet-optimized move: change one actual source CATEGORY indicator pattern a_v among2^q options. Only its three incident packet costs change, each finite table; choose new minimizing private words there, keeping other packet choices. Compare old semantic bits in those affected finite packets (constant many). Recompute corresponding padded/neutral/clone phases as above. Cost delta exactly sum of three changed actual table values, physical odd weight delta constant factor. This is a source-aware NONLOCAL move available from exact raw inverse without supplied source IDs/target or solver oracle. All moves preserve parity0 defect but may maintain overweight odd state; they are not paths restricted to legal domain of previous Gibbs theorem. At end use actual legal trim (6). We do not infer legal-chain mixing.

Target-free acquisition procedure (weak, measured guarantee):
1. Blind exact inverse gives actual old formula and real source packet cost tables. Initialize arbitrary category pattern per variable (e.g. fixed first onehot), choose min private table witnesses. Or better deterministic conditional expectation: pick independent random category patterns uniformly (all2^q, or only q onehot states). Expected total C is exact finite sum of per-owner table averages, and condition on one variable choice at a time; choose state with minimum remaining expected total, never increase expectation. This outputs actual assignment cost at most computed product-average C_init without source oracle. No claim C_init near0 in YES.
2. Repeatedly scan all category variables and finite alternative patterns; if a strict decrease in actual global table objective exists, apply best or any deterministic improving single-category move (recompute its incident costs). Integer nonnegative objective at most R_F original logical rows, every strict step improves≥1, so ≤R_F such steps. Each scan polynomial; all table sizes fixed. Final assignment single-category-local optimum, cost <=C_init. This works on every exact recovered chart, no hidden stochastic dependence.
3. Build actual canonical repeated odd word at that measured cost, trim actual excess and verify legal D bound (6). A target-free computed legal physical word with explicit input/table-cost certificate; if measured upper falls below physical promise gap, a YES witness usable by given reduction. No universal guarantee of such measured bound, no algorithm to escape source-level local minima, no claim NP solution. In many arbitrary hard sources these costs remain linear. This is a constructive local-search reformulation separating removable neutral private phases from original semantic difficulty, not simply restating hidden exact source solver.

The exact legal D optimum could be substantially smaller than this upper, because arbitrary near legal raw words need not be repetition or obtained by odd trim. C3 independent entropy gives lower only via source gap under distribution. No equality between odd excess and legal optimum asserted. These nonlocal moves concern true odd weight objective; their usefulness for general near acquisition remains conditional on actual source cost landscape.

## 6. Fixed finite local energy control

Deterministic JS script (no numerical raw):
    B2-native-actual-parity-neutral-tag-odd-energy-sixrow-copy-minQ3-fixed-finite-control-NAV-20261228.js
(1215 bytes). Exhaust all 2^10 Boolean assignments of six-row tag, retain only actual all-six odd parity. Observed 8 odd words for each f value, min actual Q3 [0,1]. Explicit witness for f1 from script may differ from analytic all-zero a/b witness but same cost1. Then exhaust all x,t in {0,1} and all 8 choices a,f,g for two copy rows (odd only), use exact tag minima; min cost matrix [[0,1],[1,0]], optimal copy auxiliary as above. Enumerate all eight old triples and all eight central tilde triples of odd parity with copy min costs; observed exact min Q3 by |x|: 0-weight1, any singleton0, any weight2 minimal1, 111 minimal1. No fitted costs. This checks all local input cases and parity feasibility algebra. Full physical odd weight formula by actual incidence identity independently auditable, not a new raw chart run.
Scope as above: exact odd energy landscape and actual legal upper, no equality of legal optimum, no arbitrary source MinCostCSP solver or NP inclusion.
