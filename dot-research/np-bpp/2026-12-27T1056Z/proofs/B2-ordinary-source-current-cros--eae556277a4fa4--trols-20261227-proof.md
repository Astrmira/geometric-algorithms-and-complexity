# Re-pair current sign tokens, prioritize old-one coverage, and mechanically improve true phase-segment batches

A new actual source repair mechanism following the balanced exact5 high-SOURCE-girth sign-token 1/20 approximation theorem. It allows nonmonotone changes of individual formerly satisfied clauses but proves/measures strict NET actual error progress. Two FIXED controls: natural GQ g4 source from prior theorem, and one deterministic larger connected balanced exact5 source of Berge girth6. Both actual net gains despite the conservative sufficient margin being negative; no retuning or repeated phase search. This is not a generic guarantee of reaching arbitrary epsilon, nor a transfer of physical native B2 girth to source. Standard bipartite matching, interval DP and greedy independent sets are primitives; specific actual owner-priority and aggregate gain are the relevant mechanisms.

## 1. Current cross-token matching and exact old-one owner coverage

Fix any actual proper OR3 source word w, P number of currently bad clauses. In each actual row, T_r,F_r denote its true/false literal-variable slots; c(v) number of old-one rows whose sole true literal belongs to v. Write q1 total old-one rows, h=number of variables with c(v)>=1, f(v)=number of actual false literal occurrences at v, e(v)=(f(v)-2)_+, E=sum e(v). For maxocc5 majority word E=0.

Use two actual sign tokens per variable. One is currently true, the other false. Build the BIPARTITE graph of actual cross pairs (one true token and one false token from the SAME genuine row). Give each pair actual row owner; if multiple owner rows, keep a highest-priority actual owner as specified below. A clause with both truth types has exactly three token positions; any two pairs of its triangle share a token. Thus a matching cannot assign two selected pair edges the same actual owner row. No additional global row-label budget. Current word already satisfies EVERY selected row via its one true pair token, independent of other literal(s).

Lex optimize ordinary cross-token matching: PRIMARY maximize number of paired old-one rows; SECONDARY maximize total paired rows. Weight old-one edge by K+1, other cross edge by1, K=n+1 exceeds total matching size n, choose actual best-priority owner for parallel pair edges. Ordinary integer weighted bipartite matching with optional unmatched nodes, e.g. one private dummy per true token, realizes this EXACT choice. There may be actual variables with both/one/neither of their sign tokens selected; variable-row-pair support graph is degree<=2 (each token used at most1), and every chosen real row has two selected variable slots with opposite CURRENT truth. This is re-pairing of actual source clauses without changing w.

Let U1 be number of old-one rows NOT paired. At most one such row per sole true owner can be paired, since they all use that variable's same true token. Choose one representative old-one row per owner (h rows), each has two distinct actual false-token candidates. These h left nodes have Hall deficiency at most floor(E/2): for any subset A of them, count its 2|A| actual false incidences into unique false token neighbor set N(A). Each such token belongs to variable v and occurs in at most f(v)<=2+e(v) false slots, so
                   2|A| <= 2|N(A)|+E.
Thus a matching of at least h-floor(E/2) left owners to distinct false tokens exists, and gives the corresponding distinct actual old-one cross pairs. Global primary optimum attains at least that coverage. Consequently
                      U1 <= q1-h+floor(E/2).
At any actual majority word of maxocc5, E=0, so U1 EXACTLY equals q1-h, the surplus unique-true obligation count beyond one per variable. This is not a claim that multi-critical variables can generally flip while preserving all oldgood; below permits measured net gain even if some paired boundary/unpaired rows lose.

This old-one priority may sacrifice total pair cardinality relative to an unrestricted cross max matching. Our algorithm deliberately chooses the stated lex priority and uses its actual found graph. No hidden guarantee that both objectives simultaneously attain their separate optima.

## 2. Actual phase segments and aggregate true net-gain criterion

The selected cross pairing induces an actual undirected multigraph on variables, each selected actual row gives an edge between its paired variables. Proper clause gives distinct endpoints. Degree<=2, so components paths/cycles (isolated variables included; parallel pair rows possible in non-linear source, traced by actual row IDs). Orient along components; partition into consecutive segments of at most L VARIABLES, L integer. For paths pay attention to final shorter interval; for cycles either keep whole if <=L or split and count wrap. Number of paired boundary rows joining distinct segments <=2n/L, as usual path ceil(q/L)-1, cycle <=ceil(q/L)<=2q/L if split. This is simply a partition of variable IDs, not simultaneous flipping yet.

For each segment I, independently TRIAL flip all its variables relative to the SAME incumbent w. Define actual gain Delta(I)=B(w)-B(w xor I) by original clause check. These are not applied cumulatively in measuring gains.

If ACTUAL SOURCE Berge girth g_B satisfies L+1<g_B (conservative strict), every UNPAIRED row contains at most one variable in any given segment: two such variables connected by its interior selected-row path, at most L-1 actual paired rows, plus separate unpaired row closes genuine incidence cycle with Berge length<=L. Hence in unpaired actual rows, contributions to SUM of all individual trial gains are EXACT:
 * each bad row has three false literals in three different segments, so flipping any one of them makes it true -> +3 total;
 * each unpaired old-one row loses truth when sole true literal's segment flips, other two variables unaffected -> -1 total;
 * each unpaired row with >=2 true cannot become false under individual segment trial -> 0.
All bad rows are unpaired (no cross true/false pair), so total unpaired aggregate gain exactly 3P-U1.

Any selected paired row with both endpoints in same segment stays true even under that segment's flip (two paired opposite current literals swap truth); under other segment trials its pair unchanged. Any boundary paired row with endpoints in DIFFERENT segments can lose truth under at most ONE trial: the segment of its currently true paired endpoint. The segment of false endpoint does not turn that true endpoint off; any trial touching only third literal also leaves the matched pair witness. Additional third-literal compensation may prevent loss even in adverse endpoint trial. Thus aggregate paired losses at most actual distinct boundary rows bnd. We obtain
       sum_I Delta(I) >= 3P-U1-bnd >= 3P-U1-2n/L.
Every positive lower bound guarantees some real strict net repair, allowing compensated loss of oldgood rows. It can be combined with U1<=q1-h+floor(E/2), but direct measured U1 usually stronger. The sufficient lower bound can be NEGATIVE even when several individual trials yield positive gains; all actual trials checked. This is a stricter actual net criterion, not arbitrary SAT.

More generally with no source girth assumption, exact identity for any segment partition:
 sum_I Delta(I) =
   sum_(r bad) number of DISTINCT segments meeting r
   - number of oldgood r whose ALL oldtrue vars lie in one segment and oldfalse vars ALL outside that segment.
Proof rowwise: for an oldbad row any touched segment flips at least one false literal true; for oldgood loss possible iff all currently true slots flip and no currently false slot flips under that same trial, unique such segment. Internal paired rows never lose, boundary at most1, as above. Define measured collisions C_bad=sum over bad rows (3-number distinct segments) and C_multi=number unpaired oldgood rows with >=2 oldtrue vars all in one segment and no oldfalse var there. Then irrespective of girth
                sum_I Delta(I) >= 3P-U1-C_bad-C_multi-bnd.
Both collision terms actual finite counts; high source girth short enough makes both zero.

## 3. Verified large batch and exact interval optimization

Take all positive-gain trial segments. Build an actual conflict graph between segments if ANY original row (paired or unpaired) contains variables of both. Segments disjoint variable sets, each at most L, max occurrence d (d=5 in source). Each segment has at most dL actual incidence slots/neighbor rows and each such row touches at most two OTHER segments, so degree <=2dL. Greedy repeatedly select currently largest ACTUAL gain weight, remove it and all conflicts. Each step removes at most2dL+1 current weights each no larger than selected; therefore retained gain sum >= all positive gains/(2dL+1). Their row neighborhoods disjoint, so flipping all selected segments simultaneously has EXACT gain equal to their separate gains (every actual row sees at most one chosen segment). Verify all original source rows; no approximation in accepted actual improvement. In particular
 actual batch gain >= max(0,(3P-U1-bnd)/(2dL+1))
 under short SOURCE girth, with actual measured positive trials often stronger even if formula nonpositive. Every verified true strict batch can be accepted, then recompute all signs, cross-token matching, segments and trials independently at new incumbent. Unit integer B strictly decreases, at most original m strict steps, not an assertion of success every step. If hereditary margin 3P-U1 >= eta n>0 till a target threshold, choose constant integer L>=4/eta (and actual g_B>L+1); each batch lowers B by at least eta n/[2*(2dL+1)] = Omega_eta(n), so polynomial and constant number of such stages to threshold. This is a conditional measured-margin claim, not generic fixed epsilon progress.

The same local scheme can optimize segments rather than fix arbitrary cut positions. Given actual paired paths/cycles (as above) and any support cap L, compute TRUE gain of every contiguous interval of length<=L along each component by evaluating its actual affected source rows. Maximum sum of positive-gain pairwise disjoint intervals in a path is ordinary weighted interval scheduling DP (uncovered vars allowed). In a cycle try a cut position to avoid crossing intervals; any family not covering full cycle has an inter-interval gap, and even a full partition has a boundary cut unless it is single whole cycle interval, test that separately if length<=L. Thus exact best such packing polynomial, no source girth condition. The selected intervals still disjoint, size<=L, so same original-row conflict greedy gives certified true combined gain with factor2dL+1. It dominates in SUM positive trial gains any previously fixed length-L partition of component (keep just its positive intervals), including the highgirth threshold certificate. This is genuine mechanical local interval acquisition; no claim optimize globally overlapping arbitrary flips. No interval optimization or repeated tuning was used in the fixed controls below, which use the original predetermined simple cuts.

Persistent support observation: the initial balanced token half-phase segmentation word has a cross pair matching of size at least its uncut originally full pair rows (all have one true selected token), i.e. n-O(n/g). Flipping a single whole segment changes pair truth jointly on internal selected edges, so makes at most its TWO boundary selected edges cease to be cross. Deleting them leaves a real cross pair matching under new word, and after b disjoint interval flips, at most 2b of prior pairs need lost. Hence separately MAXIMIZING total cross cardinality can preserve its prior high coverage up to accumulated boundaries. Our old-one-priority matching policy may trade cardinality, so do not assert this cardinality bound for that specific lex optimum without checking. Current word/sign graph measurement suffices for all earlier gain claims.

Independent C3 mathematical audit PASS of actual triangle owner uniqueness, Hall false degree debt bound, short-girth unpaired distinctness, one-boundary-loss per trial sum, and row conflict greedy weight proof; no raw rerun by auditor. Parent also reviewed. Not external peer review.

## 4. Fixed actual GQ g4 source: one L=2 re-pair batch solves

Take EXACT prior natural balanced exact5 source Q^-(5,2) control n27,m45,Berge girth4, previous 1/20 initial canonical token-segment word with true B3. No new stock, seed, parameter or target; L=2 retained. Weighted cross-token bip matching with old-one priority then total cardinality, actual deterministic path/cycle ordering, fixed segmentation and true trial gains. Exact mincost (small integer Bellman-Ford successive augmentation) with dummy unmatched options. Counts:
   P=3, q1=19, h=17, E=12.
   22 actual paired rows, 17 of them old-one, U1=2.
   Actual boundary rows10; coarse lower gain 3P-U1-2n/L=-20,
   measured-boundary lower gain -3.
   15 actual segments, sum individual true gains0.
   Five positive trials each gain1:
      segment2 vars [24], segment6 [3,11], segment8 [1,5],
      segment10 [4,2], segment12 [14].
   Deterministic highest-gain, then segment-ID greedy with actual row-neighborhood conflicts selected 2,10,12. Distinct touched row inventories, true gain3 exactly. All45 original clauses rechecked, final B0.
This is genuinely strict real net progress despite the sufficient aggregate bound being NEGATIVE; no guarantee other stocks. Exactly one same-L batch, not retuned.

Public replay and result:
 B2-ordinary-source-GQ-g4-repair-cross-token-matching-phase-segment-fixed-L2-batch-20261227-replay.js
 B2-ordinary-source-GQ-g4-repair-cross-token-matching-phase-segment-fixed-L2-batch-20261227-result.json
Replay takes earlier public GQ raw.json and initial result.json (word, not a supplied satisfying target). No private input paths. Positive-gain choice and output word in result.

## 5. One larger real high-SOURCE-girth fixed control, n6009

Deterministic constructive balanced exact5 cyclic lift of actual base K_(3,5) with prime Q=2003. This is a genuine SOURCE incidence generator, NOT a gap-preserving reduction from arbitrary source and does not assert constructed source SAT/NO. Base variable type i=0,1,2, base row type j=0..4, lift fibers modQ. Each actual variable v=iQ+x occurs in row r=jQ+(x+shift_(ij) modQ) for each j. Need no source cycle shorter than incidence length12.

Enumerate ALL cyclically nonbacktracking closed base walks of lengths4,6,8,10, and form signed edge voltage coefficient vectors (variable->row positive, reverse negative). Each is nonzero: a balanced identically-zero walk would traverse each support edge in both directions, so support at most5 distinct edges and connected min degree>=2 (closed nonbacktracking), hence a simple cycle (bipartite length>=4, <=5), where a nonbacktracking walk cannot reverse direction and balance. Normalize coefficient vector up to sign and divide by integer gcd; gcd<prime and invertible modQ, so zero/nonzero condition equivalent, dedup loses no forbidden constraint. Independent actual enumeration counts:
  length4:120 closed walks, 30 cumulative distinct constraints;
  length6:360 walks, 90 cumulative;
  length8:4680 walks, 615 cumulative;
  length10:30600 walks, 1875 cumulative.
All zero-vector counts0. Sequentially assign 15 actual shifts in base-index order, smallest modQ residue avoiding each equation whose last nonzero coefficient is current variable. Each such equation forbids at most one residue; <=1875<Q, so attainable. Result shifts
       [0,0,0,0,0, 0,1,3,7,12, 0,20,47,84,150].
All actual normalized constraints checked nonzero modQ. Any actual short lifted cycle would project to such closed walk with voltage0, impossible. Independently construct actual graph; truncated incidence BFS from EVERY actual vertex examined23,555,280 adjacency arcs and verified no cycle<12. Actual simple12-cycle witness:
 [0,6009,2003,8013,1,10016,4004,8010,2001,10013,4003,10015,0]
(variable vertex IDs0..n-1, row vertices n+r). Hence actual incidence girth EXACT12, source Berge g=6. Verify actual connected graph by BFS, n=6009,m=10015, each clause has three distinct variables, each variable five incidences. Actual signs choose two positive ports per variable using a predetermined uint32 integer hash of actual variable ID v+1 (public replay/recipe exact multiplication and xor shifts), others negative. Each variable actual sign split2/3 independently checked. No selected seed or parameter based on quality.

Initial token-pair/segment round fixed L=4 (strict L+1<6): token maximum matching perfect6009, delta0,mixed0, full6009, zero4006, 1507 segments and 1507 paid boundaries, true B279 of which zero-row failures63. Actual initial q1=4745, E=2632. Also E_c=764 variables with EXACTLY three false occurrences, ALL in old-one rows (separate statistic for comparison to other source critical-edge mechanisms). This is real source B/m≈0.02786, not implied asymptotic bound at small g.

Exactly ONE current cross re-pair and segment batch, SAME L=4, no retuning:
 * actual old-one q1=4745,h=3784 owners,E=2632. Lex bipartite matching 5813 paired rows incl3784 old-one, U1=961. Exact integer primal-dual mincost full augmented matching (private unmatched dummies), three shortest-path admissible zero-reduced-cost blocking-flow stages; independent global residual reduced cost nonnegative check certifies fixed flow-value objective optimum.
 * 1581 generated actual variable segments, 1385 paired boundary rows. Coarse formula 3P-U1-2n/L=-3128.5, actual-boundary formula−1509; actual summed individual trial gains−1060. No guaranteed positive from these aggregate criteria.
 * Nevertheless 223 individual trials had ACTUAL positive gain. Greedy actual row-neighborhood conflict selection accepts76 disjoint segments, sum predicted additive gain114. Apply simultaneously, check all original10015 rows; actual B165 (114 improvement, 40.86% reduction). Final q1=4957,E=2601,E_c=858. No repeat or policy revision. Comparison C3 criterion 3P > E_c/2 + n/g + n/L is also false initially (837 vs 2885.75), so this is measured positive local batch rather than satisfaction of a sufficient universal-like margin.

Public deterministic replay and recipe:
 B2-ordinary-balanced-exact5-cyclic-K35-Q2003-source-g6-control-20261227-replay.js
 B2-ordinary-balanced-exact5-cyclic-K35-Q2003-source-g6-control-20261227-recipe-initial-and-repair-words.json
Standalone JS regenerates exact actual rows, voltage and girth cert, initial token matching/phase round, exactly one re-pair with faster exact mincost flow backend, and both true words/metrics. Recipe includes exact voltage/sign generator, actual initial word and bad IDs and repaired word/bad IDs, enabling independent local row replay without any target. No private paths. The two source controls are actual fixed examples, not random distribution evidence and not generic progress or arbitrary fixed epsilon theorem.

This proof provides a verified local+global re-pair phase batch with actual net gain in two fixed controls, and precise sufficient margin/interval bounds. It still lacks proof that repeated progress can always reach an arbitrarily small fixed error, even on balanced high-SOURCE-girth, and the original fixed-gap native B2/NP bridge remains separate.
