# Joint two-color affine objective / minorant on true matching patterns, with optimal disjoint-pair acquisition

NAV addendum, 2026-12-28. Improves the previous polynomial actual color-pattern linearization: a color whose individual parity objective is nonaffine can participate in a JOINT two-color affine sum on the TRUE correlated matching patterns. Mechanically acquire the best additive joint affine-minorant improvement by standard maximum-weight matching on the color owners. This is a new deterministic grouping of actual certified local objectives, not a generic low nonlinearity claim. Strict actual proper cubic connected carrier below has linearly many failed singleton affine fits and zero individual odd-minorant guarantees, yet pair sum certificates recover exact total objective. No new raw highgirth/NP inclusion.

Mother:
B2-native-actual-matching-face-true-local-color-selection-pattern-affine-parity-linearization-weighted-perfect-matching-exact-objective-paid-nonaffine-and-affine-minorant-near-guarantee-high-support-core-pin-strict-carrier-proof-NAV-C7-20261228.md.
Previous signed lower estimates C7 adjacent; current grouping uses actual joint matching selection menu, ordinary affine edge cost and color-level matching of guaranteed gains.

## 1. Actual matching objective and joint pattern acquisition

Assume actual native L,R,U row partition, each C=N/3 row owners, every material connects one L row, one R row and one U color. We consider a verified allowed graph face (possibly known fixed disjoint edges) and fixed desired matching size s≤C, in particular full PM for exact rainbow. For any actual matching let g_c=parity (0/1) of selected edge count of color c. Odd-color score Q=Σ_c g_c. Choose one actual edge per odd color; selected material triples then pairwise disjoint in ALL original rows, so legal physical packing W=Q and D=N-3Q. For s=C, Q=C is actual rainbow perfect matching, hence exact native target. A true target outside the current supplied face is not covered; absence of exact target from this face is not generally original NO.

For each color collect its at most three allowed actual material IDs. For a pair of DISTINCT colors c,d there are at most six actual edges (disjoint ID sets), so at most 64 possible joint binary selection patterns. Acquire the TRUE joint menu T_cd by the same ordinary matching test as for singleton colors: for each pattern force its one-bit material IDs, forbid its zero-bit IDs, include any previously fixed choices, reject conflicting forced endpoints or counts, remove forced endpoints and forbidden IDs, compute maximum residual matching size. Pattern is attainable exactly when residual max≥required remaining size. This is ordinary deterministic matching feasibility, not an affine matching-syndrome approximation. Retain an actual positive witness if desired. Even though these colors' material IDs distinct, they may share graph endpoints (e.g. competing edges); force/disjointness test accounts for all actual conflicts. All other global constraints outside allowed graph and forced material set are not assumed; if additional parity pins exist they require different feasibility oracle as in regional conditional theorem. Main direct algorithm no such pins.

Write g_cd(x)=g_c(x)+g_d(x), ordinary integer 0,1,2 on the actual joint menu. Seek an affine rational function f_cd in these at most six **actual edge indicators** equal to g_cd on EVERY point of T_cd. Exact Gaussian linear equations of constant size; inconsistency just means no such fit, not no target. Even if both singleton parity objectives nonaffine on their marginal menus, their SUM can have an affine fit on the true correlated joint menu. This is the cancellation mechanism below. For a known DISJOINT partition into singleton/pair blocks (or other small verified groups), exact fits for each block sum to an exact linear cost on actual matchings, since each material belongs to one color and one group. Solve ordinary weighted size-s/ perfect matching to maximize Q exactly. We do not claim the separate local menus determine all global matchings; their identities hold on every genuine one.

## 2. Pairwise optimized affine-minorant gains, mechanical choice by color matching

The direct singleton mother computes for each color an affine minorant f_c≤g_c on T_c maximizing uniform lower t_c on its attainable odd patterns, t_c∈[0,1]. For each pair c,d solve the analogous constant-size LP:

    maximize t_cd
    f_cd(x) ≤ g_c(x)+g_d(x)                  all x∈T_cd
    f_cd(x) ≥ t_cd                           all x∈T_cd with BOTH g_c=g_d=1
    0 ≤ t_cd ≤ 2.                            (2.1)

Here f_cd affine on the six or fewer actual material indicators, not on parity variables. There are at most 64 menu inequalities of each kind and seven affine coefficients, rational constant-size LP. If the BOTH-odd sub-menu is empty, NO exact rainbow matching in the current face can exist (an exact one would have that true pattern). This is an exact local necessary-condition certificate for the FACE only, not a general near optimum lower bound or original gap-NO. For the conditional exact YES vs gap-NO near solver one may report the face exact obstruction, or omit such a gain and try physically verified near packing separately; do not use an empty target sub-menu to assert any near bound. In all guaranteed YES applications the singleton odd and pair both-odd menus are nonempty. Same caveat applies if a single odd menu empty.

For both-odd nonempty the LP is feasible (zero minorant and t=0) and bounded objective. Exact singleton fits/minorants remain valid on marginal restrictions of T_cd by genuine pattern acquisition. Thus the SUM of optimal singleton minorants is a feasible pair minorant with uniform both-odd lower ≥t_c+t_d, giving

    t_cd ≥ t_c+t_d,   gain_cd := t_cd - t_c-t_d ≥0.     (2.2)

Every value is exact rational and coefficients of polynomial bit size (constant arity/finite menus, as in mother). Fit of the sum, when exact and both-odd attainable, has t_cd=2. Converse not required: a lower minorant can guarantee full odd target value2 without equality on every other pattern.

Construct auxiliary graph whose VERTICES are original actual color row owners. Edge {c,d} has weight gain_cd (computed by the above LP, omit unavailable both-odd pairs if using heuristic near work outside exact-target comparator). Choose an ordinary maximum-weight matching of this COLOR graph, allowing unmatched vertices. This selects disjoint pairs; all other colors are singleton. Sum the chosen pair actual-edge affine minorants and remaining singleton minorants into one ordinary edge-weighted actual matching objective, plus constants. No color overlap, each material belongs to one block. If t_singlecase=Σ t_c, the resulting certified uniform lower for any true rainbow is

    B = Σ_c t_c + Σ_{chosen pairs} gain_cd,

which is the largest lower bound among all partitions into singletons/pairs using these individual optimal min-target affine LPs. Proof: additive lower for a block partition has exactly this gain sum; disjoint pairs are precisely graph matchings. Standard maximum-weight graph matching is polynomial (Edmonds), no nonlinear group search over larger groups. Primary reference: Jack Edmonds, *Maximum Matching and a Polyhedron With 0,1-Vertices*, J. Research National Bureau of Standards B 69B (1965), 125–130, official PDF https://nvlpubs.nist.gov/nistpubs/jres/69B/jresv69Bn1-2p125_A1b.pdf (general graph weighted matching algorithm). We do not assert polynomial exact optimal partition into larger hyperedge groups. One may use any supplied disjoint group cover and verify its finite margins; optimization of three-or-more group partition is a different problem.

For global theorem let F(M) denote the summed selected-block affine objective on actual matchings. For every actual M,

    Q(M) ≥ F(M)

by all block minorants. If true rainbow M* in face, every block target sub-menu both/all odd, so F(M*)≥B. Compute actual ordinary weighted size-s (for rainbow s=C) matching M optimizing F. Then Q(M)≥F(M)≥F(M*)≥B. Therefore actual odd-color packing

    W ≥ B,  D = N-3W ≤ 3(C-B).                        (2.3)

This is the exact same physical defect accounting as singleton minorants; no L/R defect from a matching packing. Final rows and legal weight explicitly verified; select threshold strictly below known promised gap for acceptance. It is deterministic polynomial given this actual allowed matching family: O(C²) pairs, at most64 feasibility tests each, constant-size LPs, one polynomial weighted matching on color graph and one on actual graph. No generic bound B close to C. If B=C, target existence in retained face implies exact rainbow recovered, but if some chosen minorants not equal to actual objective, no claim of solving max-Q in arbitrary no-target face. If all chosen GROUP fits are exact, full actual Q objective is linear and weighted solution exact optimum even for no-target near applications. Distinguish these conclusions.

One may also acquire an exact-fit cover specifically: mark colors not having singleton exact fits, put an auxiliary edge when pair sum admits an exact affine fit, and seek disjoint such pairs covering every failed singleton (other colors may remain fitted singles; edge weights can count number of failed endpoints covered). This is another weighted matching query. If cover exists, all blocks exact, no LP uniform lower loss whatsoever. A pair with one fitted singleton can still be allowed when fit sum uses actual variables of both; do not assume independence of their true joint patterns. The strict carrier below has the simpler case where failed-singleton exact-fit graph is itself a disjoint matching.

## 3. Strict actual proper cubic connected control with genuine pair cancellation

Use m divisible by 4 (fixed controls 8,16,32), q=m/4 groups. Start with directed main ring r_i, m hubs, and a private local 3-cycle at each hub r_i→A_i→B_i→r_i as in earlier main/local matching carrier. Every simple directed cycle is main or a single local; disjoint cycles either main alone or subset of locals. Subdivide each macro arc u→v into u→a_e→b_e→v with fresh private nodes, translate into actual nonmatching L_u→R_v edges between original diagonal PM vertices, default path arc colors b_e,v,a_e. Default parity response along a macro path is e_u+e_v and telescopes around a cycle. Initially 11m contracted vertices, 23m edge materials (diagonal plus arcs). Original diagonal colors own vertex IDs.

Designate 2q distinct local hubs as q disjoint ordered pairs of local cycles x_j,y_j. Choose q other distinct main-hub colors e_j=r_i at hubs outside these paired local groups, possible since 3q≤m. Introduce two NEW contracted vertices per group (no nonmatching arcs) with fresh colors c_j,d_j. Their diagonal reference edges are forced in every allowed PM: assign color c_j to c_j's own diagonal, but recolor the diagonal of d_j from d_j to old root color e_j. Thus reference global parity has precisely d_j and e_j even for each group (d_j absent and e_j duplicate), c_j odd. Make these actual color edits:
- Recolor the middle nonmatching arc of main incoming macro path ending at e_j from e_j to d_j.
- In each of the group's two designated LOCAL cycles x_j,y_j, choose its first macro path f from local root. Recolor its FIRST nonmatching arc (old b_f color) to c_j, and THIRD nonmatching arc (old a_f color) to d_j. Leave middle color as default. The removed old b_f,a_f are distinct private subdivision colors of that local path, each keeps its own diagonal and now no default nonmatching occurrence.
- For every other local cycle (m−2q of them), apply the standard neutral-to-active local edit of the mother: first middle A_i color to q_i=b_g of its second macro path. Its response is the pair of its own two colors. There are no other main edits.

Check proper material triples/degrees. c_j has own diagonal plus two recolored first arcs from distinct local cycles (distinct root left endpoints and private right endpoints, none forced c vertex). d_j has no own diagonal color; it has two recolored third local arcs (distinct private left endpoints and distinct local A_i right endpoints), and one recolored main middle edge (two distinct private main endpoints). All are disjoint same-color graph endpoints. e_j has its own diagonal, default local-return middle occurrence ending at e_j, plus forced d_j diagonal; main-incoming e_j occurrence removed, so degree three, distinct endpoints. Every lost b_f,a_f label still has its own diagonal. Other local active q_i edits proper as earlier proof (private node gets one additional occurrence, default incidence disjoint). No graph endpoint degrees change with recoloring; main/local contracted vertices had indegree/outdegree≤2 plus diagonal. Forced vertices degree one. All color degrees≤3, no repeated row-owner pair. The allowed colored native incidence is connected: main/local L/R graph weakly connected with diagonal+arcs, forced c_j diagonal connected to it by its recolored local U color occurrences, forced d_j diagonal connected by shared e_j color; every row belongs. The L/R allowed graph has these forced standalone diagonals, whose parity effects are genuine fixed actual selections.

Now

    C = 11m+2q = 23m/2,
    N = 3C = 69m/2,
    retained partial materials = 23m+2q,
    residual slots per class =10m+4q>36.

Use deterministic actual slot completion lemma from the sparse-fan matching mother (fill arbitrary residual triples, correct new repeated row-pairs by coordinate swap excluding at most36 degree-bounded donor IDs, strict potential decrease, never edit old retained materials). Full proper ordinary cubic square inventory connected, three exact dual row colors. The supplied allowed face forbids all completion extras. No favorable initial raw face or highgirth transfer claim.

### 3a. Exact local truth functions and pair cancellation

In local-mode PMs, choose any subset of the m disjoint local cycles, main not selected. Let x,y∈{0,1} be the two designated local-switch indicators of one group. Their two added occurrences of c_j,d_j toggle BOTH color parities by x+y modulo two. Reference c_j odd1, d_j even0, thus on all four genuine local settings

    g_cj = 1 XOR x XOR y,
    g_dj = x XOR y.

The selected edge pattern on c_j is its fixed own diagonal and the two local added edges, i.e. (1,x,y). On d_j local pattern is (x,y,0) (its third occurrence is the main middle arc, unused in local modes). These four patterns are ALL realized, since local cycles independent. Each parity of the two variable bits is nonaffine over REAL affine functions on the binary square (opposite corners equal and adjacent different). So the two individual color affine fits fail on their true menus, even before considering main. Moreover for each of these colors, the two odd local patterns and two even local patterns have the same coordinate midpoint (with the constant third bit included). Thus any affine minorant with positive uniform odd lower t would give value ≥t on the odd midpoint, ≤0 on the SAME even midpoint, impossible. Their exact singleton LP optimizers t=0 (zero function feasible). This is stronger than simply failed exact fitting.

In the main-cycle mode no locals switched. Main recolored middle gives d_j odd1 and c_j remains odd1 (its forced diagonal). Thus JOINT sum on EVERY true pattern is

    g_cj + g_dj = 1 + 1_{actual d_j main-middle edge selected}.  (3.1)

The marker is one of the actual edge variables of the d_j color, included in the six-edge joint menu. This is an exact affine function of the actual material selection bits, no abstract hidden switch variable. Both odd occurs in main mode, so t_pair=2 exact. Joint fit captures genuine XOR/XNOR cancellation; no requirement each fitted marginal individually affine.

Other color parity objectives are individually affine:
- e_j has pattern consisting of own diagonal or local-return edge plus forced diagonal of d_j in any local mode (count2 even); in main mode the first two absent and forced diagonal remains (count1 odd). Thus its indicator is 1 minus the two variable original e_j incidence bits, on true patterns.
- Original lost b_f,a_f of designated local edits each now only their own diagonal; parity equals this bit. When local switched, they each become bad; main leaves them good.
- Other active local pair colors have the earlier direct affine proof (lost A_i diagonal, extra q_i=b_g selected twice in its local switch, otherwise diag only; macro/default neutral edges maintain odd1).
- All unaffected default colors odd one throughout because selected cycles replace relevant diagonal with exactly one original corresponding arc of that color.
Thus all colors except the identified 2q singleton c_j,d_j are fitted. In particular singleton minorant guaranteed total only C-2q; its certified near defect threshold 6q=N/23 (linear) even though a true rainbow exists. This is a limitation of that uniform lower CERTIFICATE, not a claim that its actual weighted optimizer must fail (it may also choose main).

The q CORRECT joint pairs {c_j,d_j} cover all failed singletons, their block terms exactly affine by (3.1); all other singleton objectives affine. Cross-pair choices among distinct failed groups cannot give exact pair sum fit, because restricting local switch variables of the other group fixes that group's material pattern and its objective while the first group's two independent switches retain a nonaffine parity; no affine combination of the other group's constant bits supplies the missing quadratic term. Thus in the failed-color induced exact-fit pair graph these q preferred edges are disjoint with no spurious cross fit. Even if a general solver checks additional pairs, selecting these already attains universal upper B=C, so the optimized additive gain bound is exact. Mechanical pair acquisition uses actual truth-pattern queries and Gaussian fit, no source labels supplied. Solve exact weighted PM and recover a true rainbow.

Main global mode really is rainbow: reference d_j,e_j even are corrected by main recoloring e_j→d_j, e_j now only its forced occurrence and d_j main edge one; no local edits are selected, every other default response telescopes, c_j forced odd. All local modes have one odd color among c_j,d_j and e_j even, plus possible lost local labels, so at least 2q bad and reference local mode exactly 2q bad. Thus best local odd count C-2q, main score C. Direct weighted exact GROUP objective finds the main target (the only global mode with all colors odd), and physical D0. Ordinary matching count2^m+1. Distinct local parities all 2^m (each designated local has two unique bad default-color labels distinguishing it independent of shared c/d pairs, and every other local has its own unique local pair; all these private response labels disjoint), and main parity distinct because e_j changes only there. Hence true parity support2^m+1 and affine direction rank m+1. Full support enumeration infeasible asymptotically, but paired local pattern method polynomial. No generic small grouping guarantee, and no highgirth transfer.

## 4. Independent relabeled actual truth-pattern and weighted optimum replay

Companion:
B2-native-actual-matching-joint-color-pair-affine-sum-minorant-coupled-XOR-true-pattern-weighted-PM-relabelled-exact-control-NAV-20261228.js.

Fixed analytic m=8,16,32 (q=2,4,8), deterministically complete slots, verify every actual degree/pair uniqueness/native connectivity. Independently permute all three row-ID classes and scramble allowed/forbidden material order. Solver operates only on actual retained graph. Find ordinary reference PM and enumerate every singleton actual selection pattern by forced/forbidden matching feasibility (warm-started augmentations with incompatible edges removed). Exact rational Gaussian fit. For each failed singleton, verify the t=0 certificate mechanically by finding two feasible odd and two feasible even actual patterns with equal coordinate sums, NOT using hidden switch labels. For EVERY pair of failed colors, enumerate all actual joint selection patterns by force/forbid matching, fit sum of odd on this table over exact rationals. The discovered exact-fit pair graph consists of exactly q disjoint edges covering all failed colors, each both-odd profile feasible. Thus chosen pair lower reaches C (global upper bound), so optimum block matching gain certified without rerunning general Edmonds algorithm in small control. In general algorithm weighted general graph matching chooses optimal gain pairs as §2 proves.

Sum actual singleton and pair affine terms, scale rational coefficients to integers, solve ordinary Hungarian assignment with forbidden edge costs above any feasible matching cost, check actual primal/dual exact equality and all dual inequalities. Compare exact affine score to actual odd-color parity and verify full original physical row counts, legal W. Independent actual macro graph parser discovers odd chains, verifies main/local cycle structure and that untraced edges are exactly2q forced standalone diagonals. Computes actual local response rank and main/reference parity without enumerating exponential matching set. Exact local best score computed by independent per-hub choices in the affine linear objective, main separately, verifies C−2q and C respectively. No hidden designated pair labels used by solver; it discovers candidate true joint patterns.

Observed exact results:

    m                        8        16        32
    q                        2        4         8
    N                        276      552       1104
    completion swaps         93       189       381
    feasibility calls        792      2608      9312
    feasible pattern queries 279      826       2724
    failed singleton fits    4        8         16
    exact fitted pair count  2        4         8
    singleton lower bound    88       176       352
    paired lower bound       92       184       368
    support/ordinary PM      257      65537     4294967297
    affine rank              9        17        33
    actual local best        88       176       352
    actual main best         92       184       368
    exact weighted max odd   92       184       368
    legal W                  92       184       368
    actual D                 0        0         0

All primal-dual verifications exact and every original physical row count one. Finite controls independent relabeling, no new sampled raw highgirth stocks. These counts validate the strict joint-cancellation construction and physical solver, not a universal bound for grouping.

## 5. Scope and credit

C7 conceptual PASS exact joint feasible pattern acquisition, affine minorant of sum odd, both-odd lower constraint, singleton sum feasible, disjoint-color max-weight matching best additive certificate, physical D≤3(C-B) and exact/near distinction. Strict actual carrier independently verified by finite truth-pattern replay. Standard ordinary weighted bipartite matching and general weighted color matching LP theorem credited (Edmonds primary above); earlier NAV/C7 true singleton affine/minorant method is prerequisite. No generic small-loss bound, favorable joint affine grouping, bounded block size sufficiency, arbitrary initial face target retention, high-girth transfer or NP⊆BPP/QP conclusion.
