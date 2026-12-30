# Universal actual balanced exact-five phase-relaxed owner chart: automatic log-depth contraction, true mismatch bound and functional majorizer

2026-12-27. This is a universal SOURCE chart, not a recognition assumption of NAE pairs, planar support or a favorable low-rank structure. Every proper balanced exact-five ordinary 3CNF has an actual matching assigning all rows to distinct literal-sign tokens and saturating every majority-sign token. Each variable owns at most two rows, opposite owner signs; at every actual truth phase it owes at most one row. Its exact witness options prescribe both source phase and successor bit. Relax these two absolute pins to their genuine XOR relation while retaining actual phase labels. This gives the earlier functional XOR policy laws on EVERY such source, with measured actual mistake/paid upper bound on real row defects and exact existence of a zero-mismatch compatible policy iff SAT. Most importantly, using unit ordinary choices and weight2 on the single-owner no-debt terminal gives UNIVERSAL logarithmic successor stopping: precise row/column multiplicity counts prove a strict two-step Euclidean contraction of its substochastic matrix. Thus the previous repaired-product joint moment CE has automatic log-depth on this entire source class; no signability, SCC or small paid assumption for depth. A useful low-defect tail remains unproved, and a strict fixed law counterfamily below shows such tail not universally automatic. A separate target-free functional binary majorizer gives exact nonlocal DP updates (no universal strict descent); verified actual 78-variable balanced carrier escapes every strict single-flip gain stall and reaches D0 in one update. No NP inclusion.

Credit: ordinary sign-token Hall matching mother from C7/NAV; standard exact functional pseudoforest pair-cost DP. Earlier C3 actual XOR policy partition/sampler/moment/odd-cycle repair theorems and B4 signed threshold moment LP are dependencies. This new universal phase-specific-to-XOR relaxation, exact label-mismatch transfer and automatic two-step stopping, plus actual functional majorizer, do not assume source NAE columns already present.

## 1. Actual majority-token saturation and phase-specific one-debt chart

Let source be ANY actual proper ordinary 3CNF on n variables, m rows, each variable appears exactly five times with sign counts (3 positive,2 negative) or (2 positive,3 negative). Proper means each real row uses three distinct variable IDs; actual signed row IDs retained. Distinct rows may be required by input, not needed for matching proof. n active, m=5n/3. For each variable create two actual sign tokens (+ and -), joined to every actual row in which its literal of that sign appears. Its majority token has degree3, minority degree2. Each row has degree3 to distinct tokens.

First match all majority tokens to distinct actual rows: any subset T of majority tokens has 3|T| incidences, every row contains at most3 of them, so |N(T)|>=|T|. Ordinary bipartite Hall matching saturates them. Separately all row IDs can be matched to distinct sign tokens: any row subset R has 3|R| incidences, each token degree<=3, giving |N(R)|>=|R|. Starting from majority-saturating matching, augment to row-saturating matching. Standard augmenting paths from an unmatched row to an unmatched token preserve matched status of all already matched endpoints (internal matched tokens remain matched); if an unmatched row remains, larger matching exists by Hall hence augment possible. Thus a single deterministic polynomial matching algorithm (e.g. fixed lex tie order) returns all rows owned by distinct SIGN tokens and EVERY majority sign token owned. No known target needed.

A variable owns exactly one majority-sign row and possibly one minority-sign row, never two of same sign. There are n majority-owned rows and m-n=2n/3 minority-owned rows. Hence n/3 SINGLE owners and 2n/3 DOUBLE owners. These are actual counts. For a root i at truth phase b in {0,1}, every owned row whose owner literal is true is already satisfied. At most ONE owned row has its owner literal false, because opposite signs if double. Call that actual row r_i(b) the debt/owed row; it may be absent (single owner with its majority literal true). Every actual source row belongs to one unique owner. Thus for any actual word x,

    D(x)=#false physical source rows
         = sum_i D_i(x),

where D_i=1 exactly if its actual owed row exists and false under x; else0. Each D_i<=1. This exact unit count is important: changing one phase changes its one owed row, but actual defect per owner remains at most1. Other literal occurrences of a row remain actual true/false, not discarded.

Phase-specific exact option menu at owner i:
- if phase b has no owed row, a terminal option labeled b, compatible precisely x_i=b;
- if phase b owes actual proper row r_i(b), for each of its other TWO actual literals on root j!=i, let t in {0,1} be the bit making that literal true. Add one actual witness option labeled (b,j,t), compatible precisely x_i=b AND x_j=t. Keep actual row/literal/option ID, including if two phases happen to use same successor root.

Double owner has 4 ordinary options (2 per phase), single 2 ordinary plus one terminal. Give each ordinary option unit weight, and terminal weight2 (positive actual multiplicity chosen for convenient baseline; doesn't alter existence). All allowed weights rational. No paid option initially. For ANY exact source satisfying word, choose its actual phase at each owner and one actual true witness if owed; possible because row true. Conversely, if complete selected options' absolute pins all compatible with one word, every owed row true, so all actual source rows true. Each option fixes its owner's source phase, so pins from a complete policy specify at most one actual truth word (and no unowned roots). Thus existence of compatible exact phase-specific policy iff original SAT. Unlike earlier NAE chart, incoming witness pins may conflict at a root even if all functional graph XOR cycles even: do NOT claim a simple cycle determinant solves this exact pin model.

Extra actual incidence property: ordinary incoming option slots at root j are exactly its nonowner literal occurrences. Every row owned by another variable supplies j as one witness option at that owner's exact debt phase, once per occurrence. Every owned occurrence of j omitted from incoming. Thus in ANY compatible labeled policy, all selected incoming witness requests consistent with x_j and hence same true literal sign. If j majority literal true, it owns one majority row, leaving at most 2 other majority occurrences. If minority true and double, at most1 other minority; if minority true and single, its 2 minority occurrences both nonowned. Therefore every PIN-compatible selected policy has indegree<=2 and outdegree<=1 at actual roots. This does not remove incoming pin consistency, nor does it bound indegree2 in arbitrary incompatible policies. Potential incoming slots counted next are larger.

## 2. Universal actual XOR relaxation, mismatch and direct conflict certificates

Relax each exact ordinary option (source phase b, successor j true witness bit t) to just

    x_i XOR x_j = b XOR t,

keeping its ACTUAL labels b,j,t and option weight/row provenance. This admits both simultaneous original-pinned phase pair and its complement. Keep terminal option x_i=b fixed exactly. Option IDs/weights distinct, even if two choices have same XOR endpoints. This is now precisely a true functional XOR option law of earlier C3 results. Every owner chooses one allowed ordinary/terminal option; a complete relaxed policy is compatible iff every selected directed cycle actual XOR parity even (terminal phases handled as before). No arbitrary NAE representation of source rows assumed. The original physical OR3 rows are evaluated separately and give objective actual D.

For any compatible relaxed policy/word (pi,x), define mismatch count M=#owners with x_i!=b_i (where b_i actual selected option's source-phase label). Terminal choices have mismatch0. If an ordinary option at i has x_i=b_i, its XOR enforces x_j=t_i; therefore its actual owed row witness is true, and any other owned row satisfied by owner literal. Thus D_i(x)=0. If mismatch, at most one actual owned row false. Consequently

    D(x) <= M(pi,x).

Optional soft paid choices: add for either phase b a paid fixed-bit option with source label b and positive weight lambda_b (split symmetric as usual). They impose no obligation on owed row, and D_i<=1. Let P=#paid chosen. Paid/terminal source label still fixed, so

    D(x) <= M(pi,x) + P(pi).

A positive paid token need not make any actual row false; this is only upper bound. For any true exact source word there exists an actual NONPAID compatible relaxed policy with M=0 (choose its exact owed witnesses). Conversely any relaxed compatible pair with M=0 and P=0 has every source row true. This is existence equivalence, not claim every source exact word has zero mismatch under every arbitrary policy.

The exact phase-specific pin-law unnormalized partition counts compatible selected policies with product of original option weights, because each prescribes all source bits. The relaxed compatible joint partition counts the same weight times its number of compatible phase assignments (terminals fixed, cycles free). Among relaxed compatible words of a given selected policy, at most one has all source-phase labels matched; it exists exactly when the original absolute pin options compatible. Therefore

    Pr_rel[M=0 and P=0] = Z_pin_nonpaid / Z_rel.

In zero-paid law P=0 automatic. This event positive iff original source SAT; it can be exponentially rare even on SAT (see strict family later). We do NOT claim that the relaxed partition alone solves source SAT, or that full true relaxed law always has useful low-defect tail.

Direct label-word conflict certificate, even for an incompatible relaxed policy: take actual word xhat_i=b_i for each selected option. Define C(pi)=#selected ordinary edges i->j with b_j!=t_i (actual source label of its target mismatches the actual requested witness value). Every nonpaid ordinary owner without such conflict has its actual owed row true; terminal owns no owed row; each conflicting/paid owner loses at most one. Thus

    D(xhat)<=C(pi)+P(pi).

No XOR cycle test needed for this direct certificate. In zero-paid model min over all selected option profiles of C equals exact source OPT: for any word choose its actual source phase, true witness if owed row satisfies, any actual other literal if it is false. Then C exactly D (every false owed row's possible witness requests conflict, every true owed row can choose nonconflicting); reverse inequality above. This is a precise reparameterization, not tractability: selecting jointly compatible labeled options remains hard.

For FIXED compatible relaxed policy each owner bit is actual anchor phase XOR offset (or fixed). Minimizing M over its free phases is elementary exact component aggregation: each owner's desired label determines a single desired anchor value. Choose majority desired anchor in each independent cycle/anchor component; disagreement count min of two preferences, plus fixed-anchor mismatches. P constant for this policy. Gives real physical D bound. Actual full row D may be even smaller, and prior joint moment/phase CE evaluates it directly.

## 3. Universal zero-paid ordinary transition contraction and logarithmic exploration depth

Use the exact zero-paid menu weights just defined: each ordinary actual witness option weight1, terminal no-debt choice at each single owner weight2. Thus EVERY owner has total option weight4. Baseline law independently samples actual options with probability weight/4, exactly as in prior repaired-law theorem. Define substochastic ordinary endpoint matrix

    Q_ij = (number of actual ordinary witness options from i to j)/4.

Keep multiplicities: two debt rows might both involve j, contributing two distinct options to Q_ij, never discard. Proper OR3 gives no loop i->i. Every double owner has 4 ordinary options, row sum r_i=1. Every single owner has 2 ordinary options, row sum r_i=1/2 (terminal escape mass1/2). Every DOUBLE target root j owns2 actual rows, so its nonowned literal occurrences count 5-2=3, hence incoming column sum c_j=3/4. Every SINGLE root owns1 row, nonowned occurrences 4, c_j=1. These counts exact because each other-owner row contributes j once as witness in the phase owing that row. All row/column sums <=1. There are no missing nonowner actual roots: majority saturation included every variable.

For any real vector z, row weighted Cauchy gives

    (Qz)_i^2 <= r_i sum_j Q_ij z_j^2.

Therefore

    ||Qz||_2^2 <= sum_j c_j z_j^2 <= ||z||_2^2.

Apply this first bound with input Qz:

    ||Q^2 z||_2^2
       <= sum_i c_i (Qz)_i^2
       <= sum_i c_i r_i sum_j Q_ij z_j^2.

Here c_i r_i=3/4 for double owners, =1/2 for singles, so

    ||Q^2 z||_2^2 <= (3/4) sum_j c_j z_j^2 <= (3/4)||z||_2^2.

Consequently ||Q||_2<=1 and ||Q^2||_2<=sqrt(3)/2=:alpha<1. This is uniform over ALL balanced proper exact-five sources and ALL matching choices satisfying above majority saturation; not an average/random graph statement. Thus

    theta_L := ||Q^L||_infty
              = max_i e_i^T Q^L 1
              <= sqrt(n) ||Q^L||_2
              <= sqrt(n) alpha^floor(L/2).                        (1)

Equivalently theta_L^2<=n (3/4)^floor(L/2), exact rational bound. For any desired inverse-polynomial tolerance, L=O(log N) suffices. We do not need det signability, arbitrary SCC structural recognition, positive paid ratio or high girth to obtain this contraction. Many double owners have ordinary survival1 so per-owner uniform payment stopping could not have proved it.

Also spectral radius(Q)<1 (rho(Q)^2<=||Q^2||_2<1), so det(I-Q)>0. By prior exact independent acyclic probability identity p0=det(I-Q), some acyclic baseline policies always exist. They yield compatible relaxed words (terminals fixed, finite actual paths), thus relaxed zero-paid true law positive on EVERY source, including NO. Hence its normalized expectations always well-defined. This is not source satisfiability. p0 may be exponentially small; spectral contraction alone not inverse-polynomial acyclic probability.

Actual SOURCE girth extra bound, not required for (1). Each ordinary directed SIMPLE cycle of Q of length l uses distinct actual owner roots. Its chosen ordinary arc at each vertex arises from an actual row owned by that root; different owner vertices have distinct owned row IDs (each actual row has one owner). Each row contains the two adjacent actual variable IDs of cycle. Thus this is an actual Berge cycle of same length l in original source incidence hypergraph. If source Berge girth g, ordinary directed girth>=g. No use of native compiled highgirth as if it were original source girth. Earlier trace-log formula then yields

    -log p0 = sum_(l>=g) tr(Q^l)/l
             <= (n/g) sum_(l>=g) alpha^floor(l/2)
             <= 2n alpha^floor(g/2) / [g(1-alpha)].

Trace nonnegative, trace<=n||Q^l||_2. At growing g gives o(n), in particular repaired independent policy's expected number odd cycle cuts <=this via cycle activity; actual mismatches may still be large. High SOURCE girth alone does not imply RHS O(log n) or p0 inverse-poly, and arbitrary balanced source may have small g. Keep the universal depth theorem distinct from a true-law acyclic-mass/tail certificate.

## 4. Universal applicability of repaired-product moment CE, conditional signal

For any independent actual option profile (including odd selected XOR cycles), canonical prior repair cuts one outgoing witness at min actual owner ID of each odd cycle, assigns one independent fair phase per cut owner and each even cycle, honors terminal bits, reconstructs actual word. On compatible policy this matches original relaxed conditional phase law exactly. Odd cut at owner may invalidate its selected witness even if phase label agrees, so the bound D<=M+P for fully compatible relaxed words becomes D<=M+P+#odd cuts for repaired words (or evaluate D directly, safest). No actual source rows removed. The earlier repaired product-law bounded joint successor tree algorithm evaluates all actual OR false events by tracing queried roots to actual shared anchors. Revealed odd cycles determine canonical cut and offsets exactly. Source degree/arity bounded, max actual option count H<=4 in zero-paid menu, ordinary terminal probs as above. Initial unresolved mass for a j-row tuple <=3j theta_L, with theta_L decaying universally by (1). Thus logarithmic depth to any inverse-polynomial interval width is AUTOMATIC for every such source. Fixed joint product-leaf signed moment CE, actual phase CE and actual physical defect verification as in prior proof apply directly.

This gives deterministic N^{O(log N)} actual near acquisition on ANY balanced exact5 source IF its repaired independent option law has an inverse-polynomial probability of defect <=r-Delta for desired relative threshold r and fixed Delta>=epsilon m. No separate NAE pair extraction or signability, small SCC, planar, paid or path-depth hypothesis. The sole remaining favorable law signal here is true useful tail, not guaranteed. If instead can prove inverse-poly tail under original compatible relaxed law AND measured p0 inverse-poly, earlier cycle-tilt transfer gives repaired tail. Universal p0>0 insufficient for that transfer bound. Could use earlier randomized true-law or exact moment samplers on measured structures; this note's universal point is the actual chart and depth.

Mismatch surrogate can also be an objective: each owner event x_i differs from actual selected label b_i depends on observing its own option ID and its true repaired/compatible readout. Joint tree already queries that option (or can query directly); actual label carried to leaf. Count paid/cut events explicitly if using such surrogate, or simply true D. No fake source truth assumption. Signed moment polynomial certifying actual D used in prior theorem. We do not derive useful inverse-polynomial tail from mere satisfiability; indeed §7 supplies a strict fixed-law boundary.

## 5. Deterministic functional successor majorizer (separate exact local update)

Use the same majority ownership, regardless of probability law. For each actual owner i choose one actual successor root j_i from the union of the nonowner literals in its two possible owed rows (single owner only one owed phase). This union nonempty. Define pair-cost table on actual source bits:

    G_i(x_i,x_j)=0 if r_i(x_i) absent;
                 0 if owed row r_i(x_i) contains an actual literal on j_i
                       that is true at x_j;
                 1 otherwise.

This is an exact finite binary table (no dependence on other unchosen root). It is always a NONNEGATIVE upper bound on actual D_i: if table0, owed row true or absent; otherwise D_i<=1. For any fixed whole word, one can choose j_i making equality G_i=D_i: if owed row true pick any actual true other witness, if false any choice, if absent any. Thus

    D(x) = min_(one chosen successor per owner) sum_i G_i(x_i,x_j_i)

pointwise. A common successor that serves both possible debt phases can make table less restrictive than a single fixed labeled option, but we do NOT assume it captures all source satisfaction just because it occurs in both rows. The source may satisfy owed rows by other witnesses.

For fixed successor choices, actual directed graph outdegree1, underlying functional pseudoforest, each term unary/local binary, arbitrary signs and pair-table energies. Exact minimization of sum_i G_i over all actual root bits by ordinary tree-to-cycle dynamic programming (standard backend): remove indegree-zero leaves; with accumulated unary A_i(b), send to successor j two-value message min_b [A_i(b)+G_i(b,y)], keep argmin for each y. At remaining directed cycles (including opposite 2cycles), pin first bit0 or1, ordinary path DP around cycle with final closing cost, choose better. Recover every tree bit backwards via argmins. No need submodular gauge or bipartiteness; opposite parallel cycle edges both counted. Runtime polynomial (linear number of constant-size updates for selected graph). If terminal/unary-only graph choice included, root minimized directly. Evaluate actual original D on resulting word.

At any actual incumbent w, select j_i TIGHT mechanically: if its owed row true (owner literal false but row satisfied), choose a true actual nonowner literal; if owed row false choose any other; if no debt choose any candidate. Then G(w)=D(w). Minimize fixed G exactly by functional DP, obtain x with D(x)<=G(x)<=G(w)=D(w). This update may strictly improve by nonlocal state changes; if strict, reconfigure and repeat until no further improvement with the specified rule (at most m strict rounds). It can stall, no guarantee universal small defect. No hidden target used in choosing tight successors. If G optimum0 real D0 exact. This is distinct from per-row submodular cut majorization: actual owner groups two opposite owned rows and only one actual owed row per phase; fixed dependency graph functional with arbitrary signed binary tables. Standard DP credited, new exact source majorizer and acquisition control here.

## 6. Strict actual balanced exact-five control escaping every single-flip stall

Construct h>=4 actual core variables x_i,a_i,b_i (i mod h). Real row list

    C_i+ = (x_i OR NOT x_(i+1) OR a_i),
    C_i- = (NOT x_i OR x_(i+1) OR b_i),
    R    = (x_1 OR x_2 OR x_3).

All proper distinct. Core n0=3h, M=2h+1. Each x_i has 2+/2- from cycle; first3 add positive R occurrence giving3+/2-. Each auxiliary appears one positive. Choose all old majority budgets3+/2-. Prescribe actual core ownership:
- C_i+ owned by x_i positive except i=1 owned by a_1 positive;
- every C_i- owned by x_i negative;
- R owned by x_1 positive.
Thus every x owns both opposite signs, a_1 owns its majority sign, other auxiliaries initially not owner.

Complete to balanced exact5 using earlier audited padding: for every missing old signed occurrence ell, append actual pad row (ell, NOT f, NOT g) with its own two fresh variables. Missing slots q=5n0-3M=9h-3 divisible3. For each old auxiliary except a_1, assign its majority token to its first actual missing positive pad row (one exists). This leaves all old majority tokens matched. In each block of 3 pad pairs group all three first f's into one filler triple and all three second g's into another. For any pad not already owned by old auxiliary, choose fresh negative owner f for first pair, g for second and third. Hence first triple has at most1 preused negative token, second at most2. Every filler triple (u,v,w) has at least one unused negative token. Its four real filler rows are

    (u,v,NOT w), (NOT u,v,w), (u,NOT v,NOT w), (NOT u,NOT v,w).

Each fresh root previously had one negative pad occurrence and now 2+/2- filler occurrences, so exact fresh majority negative3/minority positive2. Complete actual sign ownership of filler rows with all remaining usable fresh neg tokens saturated. Hall: each neg token has two filler neighbor rows, all three union4, so simultaneously match any subset of unused neg tokens. The four rows have three available positive tokens u,v,w; every one/two/three subset of rows has at least that many distinct positive neighbors (single positive sets {u,v},{v,w},{u},{w}; direct), all four rows see all3 plus at least one unused neg, so Hall saturates rows using available tokens. Augment preserving matched unused neg tokens. With fixed lex matching this gives every fresh majority neg matched, no repeated token. No target information used. All row owners of original, pad and filler rows specified by actual construction and simple matching. Physical source n=n0+2q=21h-6, m=5n/3=35h-10, proper distinct actual signed rows all variable occurrences exactly5 with intended sign counts. h4 gives n78,m130.

Baseline all bits zero: all C_i± true, R false, every pad true by fresh negatives and all filler rows true. So D=1. Flip any single x_i to1: C_i- false (given x_(i+1)=0,b_i=0) and predecessor C_(i-1)+ false (given x_(i-1)=0,a_(i-1)=0), loses two actual good rows, may repair R at most1. Any non-x single flip cannot repair R at all, so no possibility strict net gain. All physical single flips verified in replay.

Choose tight successors by deterministic smallest actual root ID among true witnesses of current owed row; if none true smallest other root; if no current debt smallest candidate of alternate phase. Index x_1,...,x_h first, then a's, b's, then pad fresh IDs. At allzero:
- x_i for i>1 owes C_i+, only true other literal NOT x_(i+1), choose x_(i+1). At phase1 it owes C_i-, same chosen successor x_(i+1) can satisfy.
- x_1 owes false R, choose x_2 (smallest other); phase1 owes C_1-, same successor x_2.
- a_1 owes C_1+ with true witness NOT x_2; chooses x_2. Its other phase1 has no owed row.
- other old auxiliaries owe actual majority+ pad row, choose a fresh negative witness; fresh variables staying zero make such witness true. Any fresh owner with positive owed row can choose actual currently true negative fresh witness in its filler row; all fresh remain zero. If only majority negative owner and no current debt, table terminal0 regardless chosen successor.
Therefore the comparator word setting all x's and a_1 to1, every other actual old/fresh root0 has fixed G=0 (all owned owed rows either served by chosen successor or absent), hence actual D=0. Comparator only proves optimum; algorithm builds successor graph solely from baseline and exact DP finds G0 without comparator input.

Predeclared h=4 actual replay (standalone companion): real n78,m130,pads33, all proper distinct row/signed degrees and unique owner tokens including every majority checked. Baseline actual D=G=1. All78 single flips tested, minimum actual D=1, zero strict gains. Fixed functional graph 23 directed cycles. Exact tree/cycle DP optimum G=0, actual original D=0, returned flips actual IDs [0,1,2,3,4] (all four x and a_1). Direct verification all130 physical rows. This is genuine strict nonlocal functional majorizer improvement from a single-flip stalled baseline, not claim all bounded-radius moves stall or arbitrary source behavior. Lowgirth constructed carrier, no highgirth claim.

## 7. Fixed-law tail boundary on disjoint repetitions of the same actual SAT carrier

The strict h4 source has actual exact word as above, baseline allzero D1. Its SAME verified majority-token chart and unit ordinary/weight2 terminal zero-paid relaxation admits a compatible selected policy with allzero reconstructed word and therefore D1 positive probability. Explicit choices: for x_1 choose the ordinary option of SOURCE PHASE1 owing C_1- with x_2 true target bit1, whose relaxed XOR b XOR t=0. For every other owner choose its actual allzero phase label and a true current owed witness if debt, or actual no-debt terminal (all other owned debts are true because sole false row R belongs x1). For x_i remaining, selected equality successors give XOR0; every other ordinary witness chosen true in allzero phase has XOR0. Thus all selected relations compatible with allzero, every cycle even XOR, terminals fixed0. The source-phase label of x1 mismatches that word, demonstrating relaxed law can produce false source row despite no odd cycles. Positive option weights and one compatible phase profile give it positive joint true relaxed probability p_rel>0.

Similarly repaired INDEPENDENT baseline law has allzero positive probability: choose every owner its actual allzero-phase labels; x1 must owe R, choose x2 positive true target1 (relaxed XOR1), others choose same actual true baseline witnesses/terminals. Selected x-cycle has sole odd XOR on x1->x2, canonical min owner x1 cut, all remaining selected relations XOR0 and terminals0. Choose all free phases0; actual allzero word produced, positive p_rep>0. This same strict source is exact YES but each fixed chart law has positive probability of actual positive defect.

Take T disjoint actual copies (n=78T,m=130T), same verified matching/chart in each. Proper balanced exact5 preserved, all source SAT via component exact words. Both fixed relaxed compatible law and repaired independent law factor across disjoint copies, with phase bits independent; actual component positive-defect indicators i.i.d with some fixed probabilities p>0 (respective law). Total D at least sum of these indicators. Thus with fixed epsilon=p/(260)>0, event D<=epsilon*m=(p/2)T has probability <=exp(-p T/8) by standard independent Bernoulli lower-tail Chernoff bound (or elementary exponential moment). True exact optimum0 yet this fixed law's arbitrarily small positive relative near-target tail can be exponentially rare. This does NOT rule out different matching, adaptive weights/charts, nonlocal algorithm, or original connected highgirth promise. It is an honest boundary against inferring inverse-poly useful signal from universal logarithmic stopping and SAT alone. In particular one cannot conclude NP⊆BPTIME/BPP from the universal chart.

## 8. Summary

Every balanced proper exact-five ordinary source now has an actual majority-token one-debt owner chart, exact pin feasibility equivalence, relaxed functional XOR law with real mismatch/conflict certificates, and a universal two-step spectral stopping bound despite arbitrary SCCs. Thus earlier repaired-law deterministic joint moments have automatic bounded option arity and logarithmic depth on this whole class; genuine low-defect tail remains the hard unresolved acquisition. Functional successor majorizer yields a real polynomial nonlocal update with strict verified 78-variable carrier. Scope and strict fixed-law tail obstruction explicit. No NP inclusion proved. Independent audit requested.
