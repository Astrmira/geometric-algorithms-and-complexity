# Joint premature soundness + true coverage on actual fourfold funnel by immutable height/all same-height orientations, blocked-trajectory entropy, and terminal pad/owner LP

This is a substantive closure of the prior first-assignment premature-false vs monotone true-coverage conflict, under explicitly quantified **PER-PRIMITIVE observation error** conditions and the prior iid/repair good events. We alter first-assignment only in a crucial way: freeze each actual material's FIRST candidate height, but retain ALL local parent/activation orientations at that height. Correct facts at their true height can no longer be suppressed by wrong equal-height orientations; delayed facts cannot have arrived before that height. Only already bounded premature labels block true facts. A new exceptional-trajectory counting proof handles arbitrary matching-dependent blocked labels/omitted rows at ALL stages with total entropy cost O(F log(P_max/F)+t F), NOT O(F log P_max). It yields simultaneous near true early/terminal partition, early pad/owner bits and terminal input list with absolute O((t+1) actual observation errors + repair log) rather than exponential-depth/guard-volume loss. The prior terminal J1 conic LP then recovers terminal Boolean guard bits from that observed chart. We deliberately do not turn a global mean error upper into the required per-primitive small bounds, or claim arbitrary raw source parser/NP solution. Concentrated bad primitive error control remains separate. All previous actual source/non-guard backends remain separate.

Mothers: (i) independently NAV/Graph-audited 23,373B first-assignment premature-height + single-gap cyclomatic sparse-density proof; (ii) independently audited earlier uniform true-only missing-coverage stopped-trajectory entropy theorem; (iii) actual terminal J1 finite UP/box LP conic recovery; (iv) actual typed-star absolute guard membership/row recovery (or previous independently verified observed row flags), plus actual seed parent-fact parser. No new raw run and no stock tuning.

## 1. Chronological first-HEIGHT algorithm (not first orientation)

Same actual true sparse fourfold guard geometry as mother (i), true h(I_l)=2l, h(O_l)=2l+1, terminal all h=2t; every actual true guard row pair differs in h by at most1. Actual observed guard row subset Ghat uses original physical rows and labels, may omit true rows or include spurious ones. Actual predicted seed input-parent facts at stage0, incorrect facts allowed.

Assign each material at most ONE first candidate height. For that height retain a SET of all locally obtained predecessor/activation row IDs (at most3 per material). Proposals at the same height add orientation even if material already assigned; at a later different height ignore. The procedure processes heights in nondecreasing order exactly:

At l=0, insert all predicted seed facts at height0, accepting all parent orientations even duplicates harmlessly. At each l=0,...,t-1, do:
 (A) saturate single-gap input fill at height2l: for every actual incidence length4 path i-r-m-s-j of distinct materials and distinct row IDs in Ghat, where i,j have a candidate I_l fact with SOME predecessor other than their incident path row, propose I_l at middle m with predecessor its third actual incidence row (distinct from r,s). Insert if unassigned OR already height2l, add orientation when new. Repeat until no addition. If material assigned strictly earlier height, reject. The candidate path need not be true; proof below.
 (B) activate at height2l+1: for every actual row in Ghat with two candidate I_l facts each having some predecessor not this row, propose owner O_l at third with this activation row. Accept same height alternate activation orientations. No new input facts are created at this step, so one complete scan of possibilities sufficient.
 (C) export at height2l+2: for every material candidate O_l and each actual incident guard-observed row different from AT LEAST ONE recorded activation orientation, propose I_{l+1} at both other physical endpoints, predecessor this export row. Accept all same-height parent orientations. Thus one owner can produce through at most3 rows (if multiple activation orientations), at most6 new child labels. Row processing serially or in complete stage batch, all endpoint proposals inserted (subject only to earlier-height rejection). A row introducing a new label through activation or export has all physical endpoints assigned by that step; no further new material can be introduced through that same row at another height. At l=t-1 retain output I_t height2t, no activation/fill stage t.

Every successful insertion either assigns an untouched material or adds one of its three actual orientations at its immutable height, so total successful entries <=3N (or conservatively4N). Bounded local path enumeration polynomial; exact raw identities, no hidden types in algorithm. The same height always determines input/owner parity, so multiple orientations do not change early Boolean role bits. This differs from the previous first assignment, which discarded even a correct orientation at the already assigned height.

## 2. Updated premature bound with same-height orientations

A premature label is an assigned TRUE guard material with candidate height STRICTLY less than its true h. We count distinct actual material IDs only, not number of orientation facts. If first assigned prematurely, it remains so. All geometric clean inference claims of mother (i) still hold based only on candidate heights:
 - a clean premature owner first created requires both input premises premature;
 - a clean premature child requires parent owner premature;
 - in a clean premature single-gap fill, either both endpoint premises premature (q case), or one nonpremature endpoint forces true height2l, true I_l; new middle true O_l height2l+1 through its actual activation row, other distinct path row true export, other endpoint true child I_{l+1} height2l+2. Thus p case new middle gap1 with a high-gap (gap2) premature endpoint. This uses actual pair Lipschitz and two distinct path row IDs, not correctness of earlier orientations.
Initial premature seeds and premature labels first assigned using any spurious/exceptional row are roots (number s per primitive <=false seed labels+3 spurious/exceptional row count by actual endpoint identities). Nonguard labels not included in analytic true witness. All premises of clean rows true guard. If cross-primitive repair variant, mark those crossing rows exceptional or require original region-specific repair as mother. No hidden clean/false test in algorithm.

Witness construction exactly as mother (i) but ONLY on FIRST material assignments, ignoring later same-height additional parent/activation orientations: each root material new isolated node; q fill adds entire 2-row actual path between old premature endpoints and new middle (net |E|-|V|>=1); p fill adds high-gap endpoint-to-middle half-path through true export row (net>=0); clean premature activation adds its row and all3 edges (net +1 if row new in witness, count b0; >=0 otherwise, count b_old); clean premature child adds its export row, the premature owner edge and new premature child edge(s), net>=0. In (C) an owner may now export through up to3 rows, not2; this is explicitly reflected below. Every premature child premise owner already assigned and included in witness even if its operative orientation was added later; actual row edges valid. For material first assignments due to spurious rows add root only. Later orientation updates add no witness vertices. If activation/export row first used to introduce new material, all its actual endpoints assigned in algorithm, so no later new label through that row, regardless additional orientations. Thus any old-row activation introducing new premature owner must be on a row first inserted via fill (q at most2 row nodes, p at most1). Consequently

 b_old <=2q+p.

If an old-row activation's row was FIRST inserted by p half-path, its two then-assigned inputs are both immutable height2l: true O_l (gap1) and one true child I_{l+1} (gap2), and new activation owner at remaining actual endpoint if unassigned must use those two at same candidate stage l. It is the true sibling I_{l+1}, candidate h=2l+1, gap1. Multiple orientations at fixed height cannot alter this argument. Therefore high-gap (gap>=2) old-row activation owner count <=2q. High-gap child requires high-gap owner by same Lipschitz; each owner now at most6 new children. If H_hi counts all high-gap labels in prefix,

 H_hi <= s+(b0+2q)+6(s+b0+2q)+q = 7s+7b0+15q.

A p fill uses a high-gap premature endpoint. Each such material immutable input height may now use up to ALL THREE actual incident rows (multiple predecessors), each row at most2 possible middle material labels. A p fill introduces a distinct fresh middle counted once. Thus p<=6H_hi<=42s+42b0+90q (not old factor4).

Let b=b0+b_old clean premature owners, a clean premature export children, a<=6(s+b). Count distinct premature materials
 M = s+b+a+p+q <=7s+7b+p+q
   <=7s+7b0+15q+8p <=343s+343b0+735q.
Witness row nodes <=b+3(s+b)+2q+p
   <=3s+4b0+10q+5p <=213s+214b0+460q.
Hence total witness physical nodes
        V <=1200(s+b0+q),
        c(witness)>=b0+q-s.
These bounds hold for every chronological prefix (later orientations add no nodes). Each step introducing material adds at most3 witness nodes (two-row fill or one export row + up to2 children). The same actual connected-exposure sparse-density theorem of mother (i) applies with eps=1/4800 and corresponding sufficiently small absolute delta_p depending ONLY D,c_g,eps, no depth/volume ratio; deterministic skeleton trees size<=8, degree<=10 random clusters, minimum pool2S0, final actual incidence girth G, true edited incidences R. No new random theorem required beyond choosing this constant in that proof. For V<=delta_p S0, c<=V/4800+R, so b0+q<=(5/3)s+(4/3)R. Consequently

            V<=3200s+1600R,
            M<=1960s+980R.                            (P)

First-crossing argument as mother: provided actual root upper s_max and edit cap R satisfy
       3200 s_max+1600R+3 < delta_p S0,
no prefix exceeds delta_p S0. Then (P) holds for entire algorithm, arbitrary adaptive spurious rows/seeds within local bound on actual final good primitive, no independence of these errors. Delayed/equal errors not counted by P, but next section needs only premature blocking.

## 3. Deterministic correct coverage under premature blocks and omitted rows

Let P denote actual number of premature labels in this primitive (bounded by (P)), and J denote number of actual true guard rows OMITTED from Ghat. Count an actual true material blocked if assigned earlier wrong height, hence premature when we try its correct height. At its actual true height, no DELAYED candidate fact could already have been assigned (chronological order). If an earlier candidate at SAME true height had wrong orientation, the correct orientation can still now be inserted. Thus these premature labels are the ONLY material suppression mechanism for genuine fact additions; omitted actual rows are the other obstruction. This resolves the prior first-assignment conflict, without needing to bound all wrong orientation facts. Incorrect parent proposals elsewhere cannot stop a permitted genuine addition because all same-height orientations accepted.

At stage l let S_l be the actual true I_l input labels lacking their GENUINE predecessor fact after (A) closure, s_l=|S_l|. The true activation input cycles still actual 2regular. Let B_l actual set of true owners whose activation row touches S_l (regardless whether owner accidentally recognized another way), b_l=|B_l|. Let j_l number actual activation rows with both input endpoints in S_l. Exact stub count
     b_l=2s_l-j_l, s_l<=b_l<=2s_l.                     (17)
Let d_l be number of isolated missing input vertices in the true activation cycle subgraph (no missing neighbor). If such a missing midpoint is not blocked premature and both actual adjacent activation rows available, its two genuine known input neighbors provide the exact earlier length4 single-gap fill with correct endpoint exclusions and with its true third physical predecessor. Algorithm (A) saturation MUST insert that genuine fact (same height orientation accepted even if already another), contradiction. Thus d_l <= number premature true I_l labels +2 number omitted true A_l rows (each omitted row incident two true inputs). Nonisolated missing inputs each have >=one missing neighbor; count internal selected pairs gives
     j_l >= (s_l-d_l)/2,
     j_l >= (b_l-2d_l)/3,
     b_l-s_l <= (b_l+d_l)/3.                         (18)
Here 0<=d_l<=s_l<=b_l; all exact actual counts. No need every missing run nonisolated now.

For every true owner not in B_l, if its actual activation row not omitted and its owner label not blocked premature, both actual genuine input facts permit (B), which records actual genuine activation orientation (even if already same-height other orientation). Then (C) offers its four true output input-parent facts through their actual export rows, so each output accepted unless its export row omitted or child label blocked premature. Therefore actual next-stage true missing pool BEFORE fill contained in actual final outputs of touched owners B_l plus an arbitrary exceptional label set X_{l+1}^{bad} of size x_{l+1} bounded by
  4(number premature true O_l + omitted A_l rows)
   +2(number omitted E_l rows)
   +number premature true I_{l+1}.
Use only actual distinct affected child labels once (loose count fine). This contains even cases where extra candidate facts produce MORE genuine coverage; we make no exact equality of missing pool. In particular
      s_{l+1}<=4 b_l+x_{l+1}, b_{l+1}<=8b_l+2x_{l+1}. (19)
The final I_t missing true input-parent count before any fill <=4 b_{t-1}+x_t. Zeros b_l can be followed by positive b_{l+1} due exceptions, accounted below.

Total across t stages and actual affected labels:
 sum_l d_l <= P+2J;
 sum_{l=1}^t x_l <= 4P+4J.
Thus F_actual:=sum d_l+sum x_l <=5P+6J <=6(P+J).
Take any upper F>=F_actual (can use this analytical value). Initial absent genuine seed predecessor fact count a0; true seed height0 cannot be blocked by earlier height, so s0<=a0 even with arbitrary wrong seed orientations. Hence b0<=2a0. The deterministic argument is for this precise chronological algorithm, no assumption about independence of premature labels or observations.

## 4. Uniform blocked-trajectory entropy, not F log P_max

We adapt audited actual iid trajectory proof to cover arbitrary supports and exception labels across stages, chosen AFTER seeing all matchings and repairs. p_l=4^l p0, p0=S0, P_max=p_t. Fix actual typed repair row-list edit bound r per relevant bank (or conservative total) with r log(P_max+1)=o(p0) for fixed t; previous repair theorem gives it. Separate r in the probability estimate from newly introduced arbitrary blocked exceptions F: only small inherited r incurs log P_max multiplicative overhead.

For a specified actual input subset S of s labels, its 2s stubs in original uniform activation matching satisfy
 Pr(at least j0 internal pairs)<=8^s (s/p_l)^j0
for s<=p_l/2, by the exact partial-pairing union in earlier proof. For s=0 use empty set/prob1. Required original internal count >=j_l-r, actual final vs original touched owner label set differs by<=2r, next actual output pool of final B_l contained in original pool of original touched owner set plus arbitrary repair exception labels size<=16r, as audited. These statements depend only on actual incidence edit lists, not independence of repair. For each profile with b_l>0 and d_l<=s_l<=b_l<=2s_l, (18) gives

 Pr(required original pairs)
 <= exp(C b_l) (b_l/p_l)^{b_l/3}
                   (p_l/b_l)^{(2/3)d_l} p_l^r.       (20)

Indeed j_l>=b_l/3-2d_l/3, s_l/b_l between1/2 and1; factors of2 per d and absolute constants absorbed in exp(C b_l). If j_l-r negative use bound1, equivalently safe positive-power expression after cost correction. b=0 implies s=d=0, probability<=1 (allow p_l^r harmless).

At stage0 count ANY subset S0^miss of chosen size s0 by binom(p0,s0)<=(e p0/s0)^s0 and the partial pair probability with j0=2s0-b0-r. By b0-s0<=(b0+d0)/3 and s0>=b0/2, the expected count stage0 is at most

 exp(C b0) (p0/b0)^{b0/3}(p0/b0)^{d0/3} p0^r.        (21)

Use value1 for all zero b0 terms. This count covers initial choices arbitrary and adaptive.

At each subsequent stage l, enumerate all possible repair exception sets (<=16r labels) by factor (P_max+1)^{O(r+1)} as before, and ALSO enumerate all possible new bad exception sets of exact size x_l using binom(p_l,x_l)<=(e p_l/x_l)^x_l (x_l=0 factor1). Every actual profile yields one such set; actual arbitrary budget counts allow x chosen equal actual size. The original preceding owner's output pool is fixed conditional on preceding original stages, size<=4(b_{l-1}+2r), and union with these exceptions size<=4b_{l-1}+24r+x_l. Then every candidate S_l subset of this union counted by at most2^{4b_prev+24r+x_l}, even if some candidates impossible/profile incompatible. Original next activation pairing unexposed independent of all earlier original bank/owner/export choices; each deterministic possible exception set counted BEFORE conditional next probability. Thus (20) applies per possible S_l. All adaptive observed errors, premature blocks, row omissions, repair labels included by this enumeration; no assumption that they are independent. This is counting expected number of candidate witnesses, using conditioning stage-by-stage, not multiplying dependent event probabilities in same bank.

For a fixed prefix profile of (s_l,b_l,d_l,x_l) up to m<t (zero b allowed), satisfying (17)-(19), all b<=p_l/2 or at least s bound, and sum d+x<=F (possibly upper including later unknown stages), multiply (21)/(20), exception enumeration and previous-pool subsets. If B_all=sum_{0..m} b_l, log expected count <=

 C0 B_all + C1 t(r+1) ln(P_max+1)
 + (b0/3) ln(p0/b0)
 - (1/3) sum_{l=1..m} b_l ln(p_l/b_l)
 + (d0/3) ln(p0/b0)
 + (2/3) sum_{l=1..m} d_l ln(p_l/b_l)
 + sum_{l=1..m} x_l ln(e p_l/x_l) + C2 sum x_l.       (22)

All zero terms interpreted0; constants absolute. The last three terms plus x additive are the key new error entropy. Since 0<d_l<=b_l when nonzero, replace ln(p_l/b_l) with larger ln(p_l/d_l), and coefficients <=1. Set f=sum_{prefix}(d_l+x_l)<=F. There are at most2t+1 nonzero summands and p_l<=P_max. Concavity of z ln(1/z) implies, for f>0, total new logarithmic cost bounded by

        f ln[(2t+1) P_max / f] + C3 f.                 (23)

If f=0, cost0. This is F log(P_max/F)-scale, NOT F log P_max. To see adequate cancellation in entropy prefix, take
      H = b0 + 12(t+1)F + K_t(r+1) ln(P_max+1).
For f>0, decompose (23) using P_max=4^t p0:
   f ln(p0/H) + f ln(H/f)
   + f[ln(2t+1)+t ln4+C3].
When H<=p0, first term <=(H/12)ln(p0/H), second <=H/e, third <=C4 H since f<=H/[12(t+1)]. These are absolute bounds uniform depth (ln(2t+1)<=O(t+1)). Thus (23) <= (H/12)ln(p0/H)+C5 H even if all blocked errors concentrated in one layer. This is the critical difference from a naive enumeration costing F ln P_max and therefore failing as L grows.

For first prefix m where sum_{l=1..m} b_l>=2H, earlier later sum<2H, b0<=H. By (19) last b_m<=8 b_{m-1}+2 x_m <=16H+2F <=18H. Thus later cumulative<=20H, B_all<=21H; each s_l<=b_l<=18H. Suppose H<=delta_c p0, where delta_c is sufficiently small ABSOLUTE constant <=1/36. Then all s_l<=p_l/2, self-consistent for first violating prefix. Negative entropy term from later stages in (22) at least
   (2H/3)ln(p0/H) - (20H/3)ln18,
using p_l>=p0 and each b_l<=18H. Initial positive term <=(H/3)ln(p0/H)+H/(3e) as earlier. Combined with (23) and B_all<=21H gives

 log expected count <= [C6 -(1/4)ln(p0/H)] H
                          + C1 t(r+1) ln(P_max+1).    (24)

C6 absolute, since 1/3-1/12=1/4. Choose absolute delta_c so (1/4)ln(1/delta_c)>=C6+4. Choose K_t>=C1 t so last term<=H. Then (24)<=-3H. Additionally H>=K_t ln(P_max+1). Number of prefix profiles at most t(P_max+1)^{4t} times an extra (P_max+1)^{O(1)} factor if we enumerate all integer F allowed by H<=delta_c p0 (so F<=p0). We may either fix F prior or take simultaneous union over these F values. Similarly b0 already in profile; s,d,x fit in actual p_l≤P_max. Choose K_t>=4t+10 and larger as needed for union across primitives via polynomial L (same prior argument). Markov/union gives O(P_max^-2) or better probability of ANY first-crossing witness for these choices, on original iid banks. For t=1 no later crossing needed. On good event and H<=delta_c p0,

   sum_{l=0..t-1} b_l < b0+2H
      <= 3b0 +24(t+1)F +2K_t(r+1)ln(P_max+1)
      <= 6a0 +24(t+1)F +2K_t(r+1)ln(P_max+1).        (COV)

Previous once-zero property unnecessary; exceptional later positive stages included. Exact constants loose. This is actual cumulative TRUE missing coverage bound on the NEW immutable-height/all-orientation algorithm, for any matching-dependent premature block set and omitted rows of total allowed F, jointly with the premature proof. The same-depth iteration no longer costs exponential P_f/S0, and F coefficient only linear (t+1). This is a rigorous extension of earlier monotone true-only result, not merely substituting a new proof radius.

## 5. Actual early/terminal chart and terminal input role recovery

In a primitive satisfying both local smallness thresholds:
 s_max <=false seed labels +3 spurious/exceptional observed guard rows,
 3200 s_max+1600R+3<delta_p S0,
 P <=1960s_max+980R,
 F<=6(P+J) conservatively may substitute this numeric upper in H,
 H=b0+12(t+1)F+K_t(r+1)ln(P_max+1)<=delta_c S0
 (sufficient b0<=2a0).
All actual density and stopped-trajectory high-prob events joint by union. Both delta constants may be extremely small but fixed independent depth and volume. If local errors <=eta S0, r ln L=o(S0), and earlier binomial NB parameter theorem has t=O(log(1/eta)) fixed before L, eta(t+1) tends0 so these two SMALLNESS CONDITIONS can simultaneously hold by making eta sufficiently small, provided the PRIOR role observation proofs supply such LOCAL error upper, not only global means. This is the precise improvement of parameter coupling in the good-primitive regime.

Among actual true early I_l and O_l, number without genuine fact at correct height <=sum s_l + sum b_l + (#premature true owners + omitted A_l) <=2 sum b_l+P+J by section3. Any true early material with genuine fact recorded must have assigned height equal to actual true h (could hold other orientations but can't change). Thus classify assigned height<2t as early and its pad/owner bit by even/odd (pad0 even, owner1 odd); all unassigned or height2t treated as terminal among predicted guard materials. For true early labels without genuine fact charge preceding bound; true terminal erroneously assigned <2t exactly premature, count P. Non-guard false members/predicted row status errors charged from original observed guard labels/rows; missing true guard material labels may be left arbitrary and charged, or include every actual endpoint of observed guard row in material set, adding at most3 per spurious row. Genuine fact coverage ensured by earlier algorithm as long as actual rows observed; no reliance on knowing true guard set.

Terminal actual I_t labels with true predecessor fact absent <=4b_{t-1}+x_t. Candidate height2t input list has additional false terminal non-I_t labels bounded by O(P+spurious row count): such an assigned true terminal material first given candidate I_t only through (C) exports from candidate O_{t-1} at height2t-1 (no fill stage t). On a clean actual true guard row, if candidate parent owner nonpremature, its true height <=2t-1 and adjacent to true terminal height2t, so exactly2t-1, true O_{t-1}. Its actual row to terminal must export and terminal child truly I_t, contradiction if false. Therefore false true-terminal I_t candidate came from premature owner, at most6 new child labels per such owner; or a spurious/exceptional row introducing it (endpoint count<=3 each). Additional wrong candidates among actual early or nonguard paid by earlier early/terminal membership error. This remains true when a wrong parent orientation adds same-height fact: the material first assigned height2t through some record of (C).

Take the observed list of predicted original exterior pads (prior independently bounded status errors), restricting to predicted terminal labels, and union it with candidate I_t labels in predicted terminal set. True terminal input pads exactly B_ext + I_t; restricting original exterior list removes true seeds that are correctly early, and any missing/false status caused by wrong early/terminal classification charged above. Thus terminal input pin list symmetric difference to true terminal inputs bounded by O(COV + P+J+spurious+old exterior status error). Likewise predicted terminal MATERIAL subset from early/terminal partition within observed guard materials; predicted terminal GUARD rows = observed guard rows all of whose actual endpoints predicted terminal. Every true terminal guard row all endpoints terminal; every true early activation/export row contains actual early owner, so any discrepancy beyond previous guard row error implies an erroneous endpoint status. Actual material degree3 charges <=3 rows per material error. Hence total terminal role/material/row/input pin error count O(COV+P+J+all initial seed/membership/original exterior errors), absolute with only linear t amplification (plus o(L) repair/log term).

## 6. Terminal J1 noisy box LP backfill and remaining global limitation

The foregoing chart supplies exactly the independent hypotheses of the prior audited J1 terminal recovery theorem, applied to the true J1 terminal region (input I_t + original bulk both degree2 INSIDE this guard graph, private pads degree3, owners3). True final small-set expansion and finite proof UP good events hold as before. Use observed terminal material IDs/checked actual terminal guard rows/predicted input-pin IDs. Run its bounded-round two-fact propagation (local provisional pins), then its exact rational box LP minimizing actual checked row residual + predicted input pad masses + provisional pin errors. Prior theorem proves rounded terminal canonical Hamming error at most fixed C_fin times actual terminal role/pin/row error count, even with false pins and inconsistent observed rows. Constants for J1 terminal analysis independent of FOURFOLD depth/volume ratio. One may run single LP over all observed terminal IDs and rows as in mother for the uniformly good-primitive regime: hidden competitor errors charged globally; each true terminal component has the same independent conic inequality. False observed rows connecting regions counted by actual errors. Assign predicted early bits directly from immutable height roles; at ambiguous/non-guard labels backfill separately. Combining yields total canonical true guard Boolean Hamming error on those primitives at absolute order

 O( a0 + (t+1)(false seed count + spurious/missing guard roles/rows
                  + original exterior/guard membership observation errors + R)
                  + K_t(r+1) ln(P_max+1) )

per good primitive (constants absolute except inherited final J1 fixed and profile K_t). No 4^t or P_f/S0 multiplier for these observed errors; this is the conditional depth-controlled guard recovery previously missing. The actual final legal source backfill still requires chosen source assignments/alignment and standard raw row/weight check/trim as separate backend. Do not conflate Boolean guard recovery with source SAT decision.

Important remaining obstacle: (P) and (COV) assume each actual primitive root/block/error count small relative its S0; prior raw semantic flag/seed analysis may provide ONLY GLOBAL small total across k primitives, with concentrated bad outliers. Neither a small global mean nor current exact typed LP coarse membership count excludes this concentration. We do not claim a general whole-image port-scale result or that algorithm knows which primitives satisfy thresholds. If separate analysis supplies uniform per-primitive good conditions (or an independently robust handling of bad primitives with only port-scale cost), this gives actual parameter-compatible backfill; otherwise it is a precise good-region theorem. A global count of bad primitives alone cannot pay their potentially huge raw guard volume and is explicitly insufficient. No arbitrary-input solver or NP consequence. No new raw sample.
