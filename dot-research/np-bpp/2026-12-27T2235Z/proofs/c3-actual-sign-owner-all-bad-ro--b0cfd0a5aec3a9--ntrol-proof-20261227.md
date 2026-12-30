# Actual sign-owner chart simultaneous all-bad-seed-subset retraction, probabilistic critical exposure and exact physical dominance

2026-12-27. Given an actual proper balanced exact-five OR3 formula and fixed arbitrary incumbent, bad seed IDs indexed by actual initially false ROWS rather than chosen owner roots. In the saturated-majority sign-token owner / unique-head AND chart, a mincost owner rematching can simultaneously retract every one of the 2^h actual bad-row-seed-subset least closures using only h+1 contexts: full bad row set and every leave-one-out set. The exact support monomials of surviving roots can only grow, so simultaneous containment for ALL subsets follows. Optimize actual owner-true row exposure under a fixed seed distribution by one mincost matching per step, yielding monotonic certified expected physical defect UPPER BOUND (not arbitrary true expected defect). At most n(h+1) strict context-volume shrink steps. A stronger exact rowwise dominance test can certify true physical row satisfaction nondecrease for every seed subset, or use prior signed sparse objective difference optimizer under measured tractable condition. Strict analytic actual balanced N123/M205 carrier: full reach unchanged but leave-one-out support retracts; actual polynomial changes from 2-y_b to 2-y_a-y_b+y_ay_b, giving strict real rescue on one context, no worsening on any. Both owner charts verified, no mincost tie acquisition claim for that analytic carrier, no generic useful margin or NP inclusion.

Credit: C3 actual majority sign-token owner matching, previous single-region minimization/reverse functional forest, unique-head AND support polynomial; standard integral bipartite mincost matching/Horn least closure and deterministic conditional expectation. New feature: exact all-subset order relation certified by h+1 contexts while bad owners can change, enabling actual cost retraction beyond one full region.

## 1. Same physical incumbent, invariant bad-row seed labels

Fix an ordinary proper balanced exact-five OR3 source, n actual roots, m=5n/3 actual rows, nonnegative rational row weights w_r. Fixed incumbent x throughout chart retraction. Let B be SET OF ACTUAL ROW IDs false at x, h=|B|. These labels never change while we rechart ownership, unlike their chosen owner root IDs. For a verified actual sign-token matching M, all rows owned by one incident sign token, every token at most one row, every majority token saturated. At x each root has at most one owed owner-false row because owned signs opposite. Bad row r's owner o_M(r) is oldfalse and all these owners distinct. Each good owed row r has nonempty actual oldtrue witness set T_r, contributes unique-head Horn rule

    all j in T_r flipped => flip(o_M(r)).

No good owed rule into a bad owner because its at-most-one owed row is bad. Initially ownertrue rows have no such rule. For X subseteq B, seed roots now {o_M(r): r in X}. Define C_M(X) least forward closure of those seeds under above actual rules. Physical closure word x XOR 1[C_M(X)]. Every initially good owed row preserved, every chosen bad label's row repaired by owner flip. Other rows evaluated exactly; not every arbitrary original solution need have this closure form.

Let R_M=C_M(B). All roots outside R_M never reached by any subset. By previous unique-head support proof (or rederive below), assign each v in R_M nonempty A_M(v) subseteq B such that

    v in C_M(X) iff A_M(v) subseteq X.

Seeds o_M(r) get singleton {r} (note actual row label, not root ID). Record derivation order of full R_M from all seeds. Each nonseed appears via its one rule AFTER all actual body roots, so recursively set A_M(v) = union_(j in unique body) A_M(j). Even if full rule graph has cycles outside reachable, the full derivation order on R_M entirely acyclic for these recorded dependencies; unique-head means no alternative clause could later change support. Both directions by induction on full derivation order (support contained implies actual inclusion) and on derivation from given subset (each added head union of already-contained supports). No empty body, support nonempty. If h=0 incumbent already physical SAT; all seed contexts empty, no repair needed, least closure empty. h=1 leave-one-out empty context valid (also least closure empty).

For any pair of charts M,M' on SAME incumbent, exact equivalence:

(A) C_(M')(X) subseteq C_M(X) for EVERY X subseteq B;
(B) R_(M') subseteq R_M and for every v in R_(M'), A_(M')(v) superset-eq A_M(v);
(C) only h+1 closure containments:
       C_(M')(B) subseteq C_M(B),
       C_(M')(B minus {r}) subseteq C_M(B minus {r}) for all r in B.

A=>C immediate. C=>B: first retain reach support; if r in A_M(v), then v NOT in C_M(B minus {r}), hence absent from new leave-one-out closure. For newly reachable v this means r in A_(M')(v), by exact support identity. Thus old support included new. B=>A: if new activates (A' subseteq X) then old reachable and A subseteq A' subseteq X so old also activates. Applies when owner of a physical bad row changes: seed label r fixed, new seed root may differ but its A' equals singleton {r}, so for surviving root chosen as new seed its old support necessarily same singleton under this retraction. No assumption of same bad-owner vertices; all context comparison on actual root sets.

Therefore checking ONLY h+1 contexts suffices to guarantee complete all-subset root-flip containment, i.e. for all X new closure flips subset of previous roots. NOT assertion same source truth: shrinking flip set may suppress some previously helpful oldfalse flips. §§3–4 address physical cost separately.

## 2. Simultaneous target-free sign-token rematching constraints

Given current M, let context list L={B} union {B minus {r}:r in B}, actual subsets of bad ROW IDs. Current region R_X=C_M(X) for each X in L, computable by support containment (or direct forward closure). Build actual bipartite row/token matching with following restrictions simultaneously for EACH X in L:

- For each bad row r whose ID belongs to X, every allowed owner root for this row must lie in R_X (new selected seed inside old region). Unselected bad labels within this context impose no seed constraint; even if their owners happen lie in R_X, harmless.
- For each initially good row r and candidate OWNER-FALSE token with root i OUTSIDE R_X, disallow that candidate iff ALL the row's actual oldtrue literal roots T_r lie in R_X. If at least one oldtrue outside, rule owner may remain outside without activation. Such a restriction depends entirely on real incumbent literal truth and actual root/row IDs.
- Initially ownertrue candidate tokens have no AND rule, unrestricted by these context containment conditions.
These are pure row/token edge deletions; matching still every row owned, no sign token twice, every majority token saturated.

Existing M feasible: if bad label selected its actual owner seed lies inside by definition; each old good owed rule closed under R_X, so outside owner could not have all true witnesses inside. Thus all restrictions jointly consistent, not hypothesis on arbitrary candidate comparator. Any new matching M' obeying them has C_(M')(X) subseteq R_X for each context: newly selected bad owners inside; if closure ever first added a root outside, its unique good owed rule would have all actual true witnesses previously inside, precisely forbidden owner edge. Therefore impossible. By §1 equivalence this ensures ALL 2^h actual seed subsets retract, without enumerating. Empty context no selected bad row, every good owed body nonempty, so restriction doesn't spuriously forbid all owners and empty closure persists.

Mechanically test allowed edges by at most h+1 contexts per actual literal occurrence, O(mh) root-membership checks (arity3). Exact mincost full matching with required majority tokens as preceding proof (or lower-bound capacities). Nonnegative rational costs below. Lex prioritize all majority tokens e.g. subtract 1+sum finite absolute row edge cost bound for each matched majority token while saturating all rows; since existing feasible matches all, optimum maintains. Standard integral flow/matching; actual token ownership verified. No source literal aliases or target labels. Distinguish earlier full-region restriction: that only ensured R_M' subseteq R_M but might shrink or enlarge individual subset activation; this uses complement contexts to control unique supports themselves.

## 3. Monotone certified expected upper bound, mincost and iteration

Fix ANY distribution mu on actual bad row subset X during a rematching stage, independent of the ownership chart (same row labels B). Write p_r=Pr_mu[r in X]. We need computable probabilities of containing given support union, e.g. independent rational p for each bad label (then Pr[A subseteq X]=product_(r in A)p_r), explicit finite rational law, or finite rational mixture of product laws. No need actual SAT target. For initially good actual row s, T_s nonempty actual roots whose literal oldtrue under fixed incumbent x. Define exposure

    theta_M(s) = Pr_mu[T_s subseteq C_M(X)]
              = 0 if some v in T_s outside R_M,
                otherwise Pr_mu[ union_(v in T_s) A_M(v) subseteq X ].

This event all oldtrue literals flipped is necessary (not sufficient) for s to become false. Actual oldfalse changes may still rescue. Exposure only a loss upper bound, uses correct physical signs via oldtrue set, no assumption rowwitness independence. All-subset retraction implies theta_(M')(s)<=theta_M(s) for every oldgood physical row, for ANY fixed mu, regardless of matching changes, simply event inclusion pointwise. For product distribution computable exact rational via support bitsets/multiplication, coefficient bits polynomial; explicit distributions can compute by finite containment tests. For product p in [0,1], including zeros/ones, support enlargement never increases product and unreachable sets θ0, same monotonicity.

Let OT_M be initially good rows whose chosen owner literal is true at incumbent (others good owed, always preserved). For every X:
- each selected bad label r in X repaired by its owner flip,
- other bad rows may also repair but ignore bonus for upper bound,
- initially good owed rows safe,
- initially ownertrue rows potentially false only if all actual oldtrue roots flipped.

Thus deterministic pointwise true weighted defect bound

    D_M(X)=physical weighted OR defect of closure word
       <= sum_(r in B minus X) w_r
          + sum_(s in OT_M) w_s 1[T_s subseteq C_M(X)].

Taking expectation gives certified upper bound

    E_mu D_M <= U_M(mu)
      := sum_(r in B) w_r(1-p_r) + sum_(s in OT_M) w_s theta_M(s).

Not equal in general; e.g. an owned true row saved by some oldfalse flip still charged in exposure. Good rows whose owner false preserve by closure exactly, not upper approximate.

Optimize candidate matching under §2 restrictions by cost on every actual allowed row/token edge:
- if row s initially good and candidate token actual oldtrue, cost w_s theta_M(s) (frozen OLD chart exposure);
- otherwise zero.
Existing M cost exactly its exposure sum. Exact mincost M' achieves frozen aggregate <= old. By simultaneous support retraction theta_M'(s)<=theta_M(s) for every row, so new actual ownertrue exposure sum

    sum_(s in OT_M') w_s theta_M'(s)
      <= sum_(s in OT_M') w_s theta_M(s)
      <= sum_(s in OT_M) w_s theta_M(s).

Bad term independent of ownership (actual row labels), hence U_M'(mu)<=U_M(mu). This is target-free certified expected DEFECT UPPER BOUND monotonicity. Actual expectation E D_M could rise because shrinking flips can remove helpful oldfalse rescue or bonus bad-row repairs; do NOT infer monotone true mean from U. Can compute exact actual sparse signed seed polynomial F_M from preceding method and evaluate its mean under product or explicitly supported finite mixture, then deterministic CE real word, but true mean after matching change may not improve. If upper bound U<h weight (or any chosen threshold), certified strict actual best closure word via conditional expectation when law supplies exact conditional means, or direct evaluate support list for finite distribution. Fixed product law with actual polynomial gives exact polynomial CE, so result <=E D_M<=U. No generic low U.

Iterate retraction with fixed law: recompute context closures/exposures, solve next mincost, until all h+1 contexts unchanged. Every iteration weakly shrinks each context set, so sum cardinalities <=n(h+1) nonincreasing integer; at most n(h+1) strict shrink rounds. If no shrink, context sets identical, by §1 all reachable supports identical (supports reconstructed exactly from complements). Candidate constraints identical next round, costs theta identical, current chart already optimizes same restricted frozen objective; no extra iteration needed (even if actual weighted upper dropped without context shrink). At most n(h+1)+1 mincost steps. Rational weights tiny improvements irrelevant to iteration bound. Can start from any verified initial matching. No global optimum over all possible charts, order independence or maximal support growth claimed. A fixed deterministic solver tie rule optional. Can choose different seed law to select a chart but prior U monotonic then applies only stated fixed law; not across unrelated law changes.

## 4. Exact physical rowwise dominance of a support retraction; stronger global objective test

Let old and new verified charts on same incumbent satisfy all-subset retraction (finite new supports superset old, outside new inactive). We can verify whether FOR EVERY seed subset X the new physical word preserves EVERY row that was true on old physical closure word. This is strictly stronger than upper-bound monotonic and has an exact polynomial row test.

For an actual row s let T actual oldtrue roots, F actual oldfalse roots under original incumbent x (possibly T empty for oldbad; F empty for all-oldtrue). If some v in T outside new full closure R_M', then oldtrue literal never flipped new, so row always true new, safe. Else let

    L_s = union_(v in T) A_M'(v),

empty union for T empty. All actual oldtrue literals become false new exactly when L_s subseteq X. By retraction containment, whenever they are false new they are also false old (new flipped root was already old flipped). Thus if old row true and new row false, old truth must arise from at least one oldfalse root u in F whose flip activated old (u in old R, A_M(u) subseteq X).

For EACH u in F reachable old form minimum seed set

    X_u = L_s union A_M(u).

Test if some v in F reachable NEW satisfies A_M'(v) subseteq X_u. If yes, any X containing X_u activates v new, whose oldfalse literal becomes true, so cannot be a counter with old truth by u and all new oldtrue false. If no such v, X_u itself explicit counter: all new oldtrue flipped, no new oldfalse flipped, row false new; old u flips and makes row true old. Exact proof covers oldbad T empty; all-oldtrue F empty automatically safe because new loss would also be old loss; no reachable oldfalse likewise no possible old true when all new+old oldtrue false. At most three candidate oldfalse u and three v per proper OR3 row. All bitset checks polynomial. This is NECESSARY AND SUFFICIENT for rowwise dominance of given all-subset retraction and produces actual seed-label witness if fails. Can compare weighted defects for ALL X simultaneously if every row passes, because row weights nonnegative. This preserves existence of a chart optimum or exact zero within old chart (best new no worse), but not arbitrary physical source targets outside chart, no all-target physical word equality.

If some row fails, aggregate weighted objective dominance F_M'(X)<=F_M(X) for all X can still hold via compensating true gains elsewhere. Compute exact signed sparse polynomial difference (at most16m terms before aggregation) from actual row expansions. Apply previous reward-union / union-prime / minimal coverage-class gauge / paid split optimizer to max of difference under measured solvability conditions (or exact explicit subset if h small). If certified max <=0, aggregate all-subset physical dominance even if individual row loss witness. If max>0 witness real seed subset of worsening objective but potential useful other subsets. If incomplete, do not infer dominance; retain prior chart along with new or rely only proven U bound, no false safety. Any candidate word/actual optimum evaluation checks original physical rows. A finite bank of retracted charts may choose best actual returned word; does not claim global best among all owner charts.

## 5. Strict analytic actual balanced exact-five multi-context retraction control

This proper ordinary OR3 core with two bad seeds demonstrates strict support growth that full closure ALONE cannot distinguish, plus exact true row dominance. No new empirical run; analytic counts/ownership/truth below. At allzero incumbent use five structural roots a,b,c,d,x (x here a named actual variable, not vector), four distinct private heads p,q,r,s for bad rows, private f,g for copy rows, private u,v for critical. All 13 distinct. Seven core rows:
    r_a=(a,p,q)           owner +a both charts
    r_b=(b,r,s)           owner +b both
    r_x=(not a,x,g)       owner +x both
    r_d=(not x,d,f)       owner +d both
    r_1=(not a,c,d)       OLD owner +c, NEW owner -a
    r_2=(not x,not b,c)   OLD owner -b, NEW owner +c
    r_3=(not c,u,v)       owner -c both.

Choose majority+ for a,b,c,d,x. Core sign counts:
- a one+ (bad) two- (r_x,r_1), b one+ bad one- r_2;
- c two+ r_1,r_2 and one- r_3;
- x one+ r_x two- r_d,r_2;
- d two+ r_d,r_1 and no-.
All within 3+/2- budget. Every structural majority+ owned in both charts (c changes row), no sign token reused. c minority- both r3, old b minority- r2/new a minority- r1. Each private root +1 and no-, majority-negative choice.

Add two unconstrained dummy private old roots to n0=15 divisible3, m0=7, private old count10. Complete exact proper balanced source by already verified physical pad recipe: q0=5n0-3m0=54 missing signed occurrences, one unique fresh negative pair row per deficit, every private old's first negative pad owned by it, all other pads by first fresh negative root. Mark q0-10=44 fresh negatives used, group 2q0 fresh into triples with at most2 marks, marked first; fill each four signed rows (u,v,not w), (not u,v,w), (u,not v,not w), (not u,not v,w). Owners zero marks -w,-u,-v,+w; one mark u -w,+v,-v,+w; two marks u,v -w,+v,+u,+w. All actual fresh signs 2+/3-, majority tokens all saturated, proper signed row uniqueness, same padding owners both charts. Final N=n0+2q0=123, M=m0+q0+8q0/3=205=5N/3. Every pad owner oldtrue, no good owed rule. Private old owns only negative pad at incumbent0, never activated. Any positive filler-owned good owed rule has fresh nonempty true witnesses, cannot create first fresh activation; all filler and pad true at fresh0 regardless core flips. No asserted source highgirth/connectivity beyond specified analytic carrier.

Actual initially bad row IDs r_a,r_b; abbreviate selected label bits A,B. Owners same in this control, but §1–2 proof permits changes. x copy support {r_a}, d same by unary copy, in both. OLD c owed rule r1 has only oldtrue root a (d,c oldfalse), so c support {r_a}. NEW c owed rule r2 has oldtrue x,b, giving c support {r_a,r_b}. Full least reach exactly {a,b,x,d,c} in both. Leave-out r_b (only r_a) old reach {a,x,d,c}, new {a,x,d}; leave-out r_a old/new {b}. Thus full-region size unchanged5 but all-subset strict retraction measured by h+1 contexts, exact supports increase. These two explicit matching charts satisfy simultaneous restrictions by direct containment/rule checks. This is not a claim a particular mincost tie rule finds the new chart.

Physical core evaluation under either closure: both unary copies satisfied; r1 always true (if a flips then d flips, otherwise not a true); r2 always true (if x,b both flip then c flips in both charts, else negative true). Bad rows defects1-A and1-B because private heads stay0. Critical r3 false exactly if c flips. Therefore EXACT actual unit physical polynomials

    F_old = (1-A)+(1-B)+A = 2-B,
    F_new = (1-A)+(1-B)+AB = 2-A-B+AB.

Every row true old remains true new (only critical loss may disappear), padding/filler unchanged. New subset A-only (A=1,B=0) true defect1 vs old2. All four subsets: empty2 both; a-only2→1; b-only1 both; both1 both. F_new-F_old=-A+AB<=0. Full region alone would compare both-seed word identical, miss strict one-context rescue. Actual exact rowwise dominance as §4 can certify without enumerating all subsets. This is not unrestricted SAT hardness; private bad heads can repair original easier.

Check bound in §3 with independent p_a,p_b, unit row weights. OLD ownertrue exposures among core r2 where true witnesses x,b give p_a p_b, r3 true c gives p_a. NEW ownertrue r1 gives p_a, r3 new c gives p_a p_b. Equal actual U exposure sum p_a+p_a p_b despite true strict effect. Pad/filler ownertrue exposures may involve old private/fresh roots never flip, so zero (each pad has oldtrue -f,-g; each filler oldtrue fresh, never all flipped). Thus actual U equality; frozen-old candidate cost for swapping may increase (old p_a p_b+p_a vs candidate p_a+p_a), ties when p_b=1; do not claim unit cost mincost automatically selects it. This honest geometric support retraction example shows true dominance can be stronger than conservative exposure, and all-subset context acquisition distinct from prior full-region mincost objective.

## 6. Scope

Universal h+1 context compression only within verified unique-head actual owner chart at fixed incumbent, preserving inclusion of closure supports, not arbitrary physical solution equivalence. Mechanical mincost retraction monotonically improves certified U for fixed seed law, not necessarily true objective; optional exact physical dominance has separate proof. Finite strict shrink bound. No universal small support region, sufficient upper gain, easy chart optimization or large seed law useful tail. Actual source SAT only when true physical defect zero checked, positive within chart not NO. No claimed NP⊆BPTIME(n^{O(log n)}) or NP⊆BPP.
