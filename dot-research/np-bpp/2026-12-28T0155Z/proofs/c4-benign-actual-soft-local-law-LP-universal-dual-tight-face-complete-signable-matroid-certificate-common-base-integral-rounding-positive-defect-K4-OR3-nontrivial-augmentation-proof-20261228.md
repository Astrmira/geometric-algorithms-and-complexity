# Actual soft local-law LP: universally dual-tight faces, complete signed matroid certificate acquisition, and exact weighted physical rounding

Frozen 2026-12-28, C4. This is a genuinely weighted/soft extension of the prior complete signable matroid-base menu recognition and compatible halfedge common-base gluing. It gives a mechanical sufficient-global-and-complete-certificate test for exact attainment of an actual local-law LP optimum, even if the original full local cost tables are not valuated matroids or even fixed-cardinality relations. The key is to acquire the **smallest universally tight menus across the optimal dual face**, not select an arbitrary dual. The algorithm uses ordinary rational LP plus ordinary (unweighted) matroid intersection for integral backfill. No generic LP integrality, generic small obstruction, arbitrary source decomposition, native cubic/high-girth or NP inclusion claim. The strict control uses 900 genuine unweighted proper OR3 clauses with positive optimal defect 25 and an actual nontrivial augmenting path.

Established attribution: Kazuo Murota's *Valuated Matroid Intersection I: Optimality Criteria*, SIAM J. Discrete Math. 9 (1996) 545–561, DOI https://doi.org/10.1137/S0895480195279994, and *Valuated Matroid Intersection II: Algorithms*, 9 (1996) 562–576, DOI https://doi.org/10.1137/S0895480195280009, provide the classical generalized weighted matroid intersection/primal-dual framework. The price-tight face corollary for genuine valuated matroids belongs to that theory, and the ordinary common-base backend is classical Edmonds matroid intersection. The contribution here is the complete **dual-face certificate acquisition for arbitrary actual finite soft cost tables**, before any matroid assumption on the full menu, with our signed-base recognition/component compatibility and physical-cost backfill. For unweighted explicit-list even delta-matroid edge CSP, Kazda–Kolmogorov–Rolínek https://arxiv.org/abs/1602.03124 is broader than the earlier unweighted base-menu glue; this note does not claim to improve their unweighted theorem.

## 1. Actual soft local profiles and exact LP lower bound

Suppose the given physical problem has a verified decomposition into local regions v. Each has actual distinct Boolean boundary port positions P_v and private labels used only within that region. Every physical objective row/term belongs to exactly one region. There are no unaccounted physical constraints outside the decomposition other than actual shared-port consistency. A local profile x in an explicit finite set R_v represents a real feasible assignment of the region's hard constraints conditioned on those ports. Its cost C_v(x) is the **exact attained minimum** of the actual sum of physical objective terms within that region under that profile, with a private backfill witness. Costs are rational, e.g. the number of physically violated clauses (soft rows). If a profile cannot satisfy region hard constraints, it is excluded. If no hard local restriction, every profile may appear. The table and witnesses can be supplied or mechanically acquired and verified by a local oracle; the complexity below includes actual table size, not arbitrary exponential table acquisition.

Each actual shared physical variable has two port incidences a,b, possibly in the same region, with known consistency x_a XOR x_b=s_e. Write this as an affine real equation on Boolean values

    alpha_{e,a} x_a + alpha_{e,b} x_b = b_e,

with (alpha_{e,a},alpha_{e,b},b_e)=(1,-1,0) for equality or (1,1,1) for complement (reversing equality sign is immaterial). Treat all physical incidences distinctly, even same-region two ports. Then an actual globally consistent choice of profiles has exact true objective sum_v C_v(x_v) after local backfill: independent private labels ensure no hidden overlaps. Conversely any true physical assignment gives such a consistent family with actual cost at least the corresponding exact minimum table sum. Thus optimizing these true profile tables with the original consistency is equivalent to optimizing the stated physical objective.

For each region introduce nonnegative local law variables lambda_{v,x}, x in R_v. Consider the explicit rational LP

    minimize  sum_{v,x} C_v(x) lambda_{v,x}
    subject to
      sum_{x in R_v} lambda_{v,x}=1              for every v,
      sum_{a incident to e} alpha_{e,a}
              sum_{x in R_{v(a)}} x_a lambda_{v(a),x}=b_e
                                                  for every shared e,
      lambda>=0.                                               (LP)

This is a relaxation, requiring only actual shared expectation consistency. A true solution maps to dirac local laws, so LP optimum <=true physical optimum; no generic equality assumed. If LP infeasible, there is no true hard-feasible global assignment in this verified decomposition, since any would give feasible dirac laws. If feasible, the finite product of simplex constraints gives compact primal feasible set and objective bounded/attained. Ordinary exact rational LP gives value L, optimal primal lambda*, and an optimal dual.

The dual uses one normalization price mu_v per region and one unconstrained real edge price p_e per actual shared consistency equation:

    maximize sum_v mu_v + sum_e b_e p_e
    subject to
      mu_v + sum_{a in P_v} alpha_{e(a),a} p_{e(a)} x_a
                                     <= C_v(x)  for all v,x.   (D)

If the same edge has two ports in one region, both actual terms occur. The slack of profile x at an optimal dual d=(mu,p) is

    s_d(v,x)=C_v(x)-mu_v
                   -sum_{a in P_v} alpha_{e(a),a} p_{e(a)} x_a >=0.     (1)

Complementary slackness holds with any optimal primal and any optimal dual. Explicitly the duality gap is the sum of nonnegative lambda_{v,x} s_d(v,x); optimality makes it zero, so every positive primal law coordinate is tight at every optimal dual. In particular every region has at least one universally tight profile because its primal law sums to one.

## 2. Mechanical canonical universally tight menu acquisition

For an optimal dual d, its tight region menu is

    T_v(d)={x in R_v : s_d(v,x)=0}.

Different optimal duals can give different tight menus, and merely testing an arbitrary one need not be complete for the desired certificate. The canonical menu is the intersection across the **entire optimal dual polyhedron**:

    T_v^{min} = intersection_{d dual optimal} T_v(d).           (2)

This contains all profiles with positive weight in any optimal primal law, by (1). We construct one actual rational optimal dual d_min whose tight menus are exactly (2).

Let D* be (D) with the additional equality of its objective to the exact primal optimal rational value L. It is a nonempty rational polyhedron, possibly unbounded. For each actual profile (v,x), maximize its slack (1) over D* by LP.

* If the maximum is zero, or equivalently no point has positive slack, the profile is universally tight.
* If the finite maximum is positive, acquire one rational optimizing witness with positive slack.
* If the maximum is unbounded, acquire a rational point in D* with slack at least one (solve that additional feasible rational linear system); it has strictly positive slack.

There is no precision-threshold substitution here: decisions and witnesses are exact rational. Standard finite rational LP basic solution/bit bounds give polynomial encoding for a feasible rational witness of each solved system, even if D* has unbounded directions. Each LP has the explicit actual-table constraint size. A polynomial number of such LPs (one per profile, with at most one extra feasibility query for unbounded cases) suffices.

Take any one rational optimal dual d_0 and, for every nonuniversal profile, one witness as above. Average those finitely many optimal dual points with strictly positive equal rational weights. The average d_min stays feasible and optimal because D* is convex, and every profile slack is affine-linear in d. A universally tight profile has zero slack at every averaged point. A nonuniversal profile has nonnegative slack throughout and positive at least at its own witness, hence positive average slack. Therefore

    T_v(d_min)=T_v^{min} for all v.                            (3)

The average has polynomial rational bit encoding: each input point has polynomial encoding and a polynomial number of denominators; a common denominator obtained by multiplication has bit length at most their sum, and averaging adds only logarithmic factor for the number of witnesses. The output menus are nonempty because at least one positive optimal primal profile is universally tight, as established in §1. They are the smallest tight menus for all optimal duals, acquired without guessing a dual gauge or hidden target.

This is a finite exact face acquisition, not a claim that a random or relative-interior dual solver automatically finds it. A relative interior dual point would have the same active constraints, but the averaging construction explicitly proves and attains that property without relying on a black-box choice.

## 3. Signed matroid certificate, integral recovery, and exact physical value

Run the immediately prior complete signable matroid-base recognition on each actual menu T_v^{min}. Recall: all pairs of profiles differing in exactly two port bits impose an XOR relation on complement gauges, solve it, check common base cardinality and the true basis exchange axiom. If any gauge makes a matroid base family, every solution of those exchange equations does, and valid gauges differ only by complementing whole exchange components (direct-sum dualizations). This gives all local gauge freedoms. Next solve the global XOR component constraints which make all actual two-port physical consistency equations complementary after gauge, as in the previous common-base theorem.

If this fails, return UNKNOWN with true LP lower bound L (or use another backend). Do not infer source infeasibility or a strict integrality gap merely from a failed certificate. Assume it succeeds. Fix the chosen actual gauge g_a for all ports. Let z_a=x_a XOR g_a. Every transformed tight menu is the base family of a genuine local matroid M_v, and every actual consistent edge equation becomes z_a+z_b=1 (as Boolean equality of real bits). This also transforms any consistent **expectations**: a coordinate complement is the affine real map z_a=g_a+(1-2g_a)x_a, and the chosen gauges make the transformed expectation equation exactly E z_a+E z_b=1.

Use optimal primal lambda*. Its positive profiles all lie in T_v^{min}. Let q_a be the expected transformed selection bit at port a:

    q_a=sum_x lambda*_{v(a),x} (x_a XOR g_a).

Then for each region the local vector q is a convex combination of genuine transformed bases. Consequently it lies in the base polytope of their direct-sum matroid M_loc on actual halfedge labels: for any set U of ports,

    q(U) <= rank_{M_loc}(U),
    q(P)=rank(M_loc).

This needs only the fact every actual selected base satisfies its subset rank inequalities, followed by taking the expectation; no polytope representation theorem is required for this direction. Likewise for the partition matroid M_part with one capacity-one block per shared edge, q_a,q_b>=0 and q_a+q_b=1 by the exact expectation transformations. Thus q(U)<=rank_{M_part}(U) for every U, and q(P)=number E of actual edges. In particular rank M_loc=rank M_part=E.

By the ordinary matroid intersection maximum-size theorem (or our explicit augmenting-path/rank-certificate proof in the previous note), there exists a common independent set of size E. To see directly from its rank certificate, if an optimal common independent set had smaller size, the certificate would give a partition of the actual port ground into U and P minus U with

    rank_{M_loc}(U)+rank_{M_part}(P minus U) < E.

But the left side is at least q(U)+q(P minus U)=E, contradiction. Hence a common base exists. Obtain one by ordinary matroid intersection with the explicit actual base-table oracles; no numerical LP rounding or random sampling. Every local selected subset is a full tight-menu base and every shared edge contains exactly one selected halfedge. Invert the gauges, obtaining actual physical consistency and actual profiles x_v in T_v^{min}. Retrieve each true private min-cost witness.

Every selected profile is tight at d_min. Summing its exact equality in (1) gives

    sum_v C_v(x_v)
      = sum_v mu_v + sum_e p_e
                      [sum_{a incident e} alpha_{e,a} x_a]
      = sum_v mu_v + sum_e p_e b_e
      = L.                                                     (4)

All physical costs are attained by the actual backfills, with no double-accounted rows. Because L was a lower bound on any true global assignment, (4) proves exact global optimum, even if positive. Verify every original physical hard constraint and the actual objective at the returned word. This theorem can therefore solve true soft row minimization, not merely detect zero defect, when the exact measured certificate is present.

### 3.1 Completeness for a compatible dual-tight matroid certificate

The canonical minimum menu acquisition is complete relative to the following natural hypothesis: **some** optimal dual d_* has nonempty tight menus T_v(d_*) that admit signable matroid-base gauges compatible with all the actual global complement equations. It does not require that the full original menus have a matroid structure, nor that every optimal dual's entire tight menus are matroid bases.

Proof: T_v^{min} is nonempty and is contained in T_v(d_*). On T_v(d_*), the original cost function is exactly the affine-linear dual equality for d_*. Therefore the slack under d_min restricted to T_v(d_*) is the affine-linear function

    s_{d_min}(v,x)= mu_{*,v}-mu_{min,v}
             +sum_{a in P_v} alpha_{e(a),a}(p_{*,e(a)}-p_{min,e(a)})x_a.

It is nonnegative and has minimum zero, since the nonempty T_v^{min} is contained in T_v(d_*). Its zero/minimizing set there is exactly T_v^{min}. In the supplied hypothetical valid gauge on T_v(d_*), this function remains affine-linear in transformed Boolean base incidence bits (coordinate complement is affine). The minimizers of a linear cost over a matroid base family form another matroid base family on the same labeled ground. An elementary proof uses the standard symmetric basis exchange theorem: given two minimizing bases and any e in the first minus the second, a symmetric exchange preserves their total linear cost; both exchanged bases have cost at least optimum, so both attain optimum, proving the base exchange axiom for the minimizing family. Thus the same actual gauge makes T_v^{min} a matroid base menu. The same gauges still meet the physical global complement equations, since the port positions and physical consistency signs did not change. Some coordinates may become loops or coloops or exchange components may split, but this does not invalidate the same gauges.

Our local signed-base recognition is complete for the minimum actual menus, and its global component XOR compatibility test represents all valid local gauges. It must therefore find some compatible set under this hypothesis. Then the integral recovery above succeeds. This proves that the canonical acquisition loses no case certifiable by **any optimal dual with compatible signable matroid tight menus**, rather than being an arbitrary-dual heuristic.

The hypothesis is still a genuine structural restriction. There may be an integral optimum attained by profiles whose tight menu does not admit such a gauge; the theorem does not claim a converse to all exact LP integrality. A failed canonical test only rules out this particular compatible signed-base certificate, not all integral solutions or broader methods. A positive tight solution via another exact edge-CSP backend would also attain L by the same dual equality without needing this matroid polytope argument; for example KKR applies to appropriate even delta-matroid relations, and our binary parity backend can solve arbitrary signed binary tight base menus. Those alternatives are different conditions; our certificate specifically guarantees existence from fractional LP feasibility alone through the rank argument.

## 4. Relation to valuated matroids and complete signed-valued recognition

For a full finite base menu B with integer/rational cost c(B), the minimum-cost valuated matroid exchange axiom is

    for every B,C and e in B\C there exists f in C\B
       with both B-e+f, C-f+e bases and
       c(B)+c(C) >= c(B-e+f)+c(C-f+e).                         (5)

This is the standard min-sign version of Dress–Wenzel/Murota valuated matroid exchange. Check it directly on the explicit actual table in O(|B|^2 a^2) membership and rational cost comparisons, with no generic assertion it holds. Under (5), adding any linear price to the cost preserves the inequality, and the set of minimizing bases is itself a matroid base family: for two minimizing bases, the exchanged total cost cannot be greater and neither base can have less than minimum cost, so both are minimizing. This is precisely why the classical valuated matroid intersection price-optimality theory applies.

In particular, if every true original local cost table can be signed into a valuated matroid base relation, and those gauges are globally complementary-compatible, then all dual-tight sets admit the same valid matroid gauges. When LP is feasible, the certificate theorem therefore automatically succeeds. This recovers the relevant classical weighted/valuated structure; it is not claimed as a new VMI complexity theorem.

For completeness, our prior signed-base recognition also gives a complete local recognition of signable **valuated** base menus, not merely a guessed sign gauge. If some sign gauge g_* makes support and cost a genuine valuated matroid, its support decomposes by exchange components as in the earlier theorem, a Cartesian product of component base families. Its valuation also separates additively across those components up to a common constant. To prove this, take adjacent component bases A,B differing in a single swap e/f and arbitrary outside choices s,t. Apply (5) to combined bases (A,s),(B,t) for e. A feasible exchange within that component must use f (the only difference in this component), and cannot use another component because all base counts per component are fixed. Thus

    c(A,s)+c(B,t) >= c(B,s)+c(A,t).

Apply the same inequality to (A,t),(B,s) to obtain the reverse. Hence c(A,s)-c(B,s) is independent of outside choices. Connectivity of each component's basis exchange graph extends this difference equality to every pair of its bases. Fix one reference tuple of component bases and telescope coordinate replacements, obtaining additive separation. Each component valuation obeys (5) by fixing all outside choices. Dualizing a whole component complements its bases and preserves (5) for its induced cost (apply the original inequality with the two original complement bases interchanged). Therefore any valid support gauge, differing only by componentwise dualizations, still gives a valuated matroid if one does. One can take the arbitrary support-gauge solution, check (5), and conclude complete signable-valuated recognition. This is a local finite algebraic bridge, not needed for the more general canonical tight-certificate theorem; the latter may solve instances for which even the original support has no base gauge.

## 5. Strict unweighted physical soft OR3 construction with positive optimum

We exhibit one true small connected physical ordinary OR3 instance with all local profiles available (a full cube, thus no gauge makes the original supports equal-cardinality matroid bases), but canonical dual-tight menus that admit a compatible matroid gauge and yield exact positive optimal physical failures. It also forces a nontrivial length-three augmenting path in the deterministic common-base control, unlike the earlier Vámos torus example whose particular unweighted augmentations all had length one.

Take the simple K4 interaction graph on vertices 0,1,2,3, with six edge variables in order

    e1=01, e2=02, e3=03, e4=12, e5=13, e6=23.

Each edge is one actual physical bit x_e shared equally at its two endpoint ports. Within vertex v sort its three edge port IDs. Define alpha_{v,e}=+1 at the smaller endpoint and -1 at the larger, so every actual edge consistency is x_small-x_large=0. Let a reference compatible complement gauge at the larger endpoint flip the bit (at the smaller endpoint leave unchanged). Thus z=(x XOR g) selects exactly one endpoint of every edge. Choose genuine local cardinalities

    r_0,r_1,r_2,r_3 = 2,1,2,1.

Define actual nonnegative integer soft cost table on each local full three-bit cube by

    C_v(x)=K_v + sum_{e incident v} alpha_{v,e} p_e x_e
                    + 5 * 1[popcount(x XOR g_v) != r_v],
    p=(1,2,3,4,5,6),
    K_v=1+sum_{e with alpha_{v,e}=-1} p_e.

Here K=(1,2,7,15), sum25. Every local cost is at least 1 because offset exceeds the possible negative term, so the following unweighted physical encoding has all patterns represented by at least one actual gadget. For any consistent physical word, signed price terms cancel per edge, leaving total cost

    25 + 5 * (# vertices whose transformed cardinality differs from r_v).  (6)

There are exactly four physical words satisfying all these genuine local cardinalities; this is verified by direct enumeration of all 64 six-bit words in the replay, and a particular one is the 1-based-bit word corresponding to mask21 (one can check its orientation directly). Thus true optimum exactly25. The construction's p and gauge are not inputs to the parser or finite price acquisition described below; they give an analytic easily checked primal/dual truth benchmark.

A dual certificate with these p and mu_v=K_v makes the tight menu exactly the three local profiles attaining transformed rank r_v. Those are twists of U_{2,3} or U_{1,3} base families. The other five local profiles have slack 5. The dual objective is sum K_v=25 (all edge right-hand sides zero). The uniform mixture over the four optimal physical words is a feasible optimal primal local law, and every one of the three tight profiles at each vertex occurs in at least one of those words. Thus **every** intended tight profile is universally tight by complementary slackness, and the given dual strictly excludes all others. The canonical universally tight menus are exactly the three intended bases per node, not merely a convenient chosen dual's menus. The original full-cube support is not a fixed-size matroid base family under any coordinate complement, so this is a strict soft tight-face acquisition case, not simply the original valuated matroid theorem.

### 5.1 Unweighted actual proper OR3 gadget for each unit of cost

For each local port pattern x, form the three visible literals l_1,l_2,l_3 on the actual three physical edge labels whose disjunction is false exactly at x. For each of the C_v(x) units of that table cost create two fresh private bits z,w and the following three actual proper unweighted OR3 rows:

    (l_1 OR l_2 OR z),
    (not z OR l_3 OR w),
    (not z OR l_3 OR not w).

For a visible assignment, their exact minimum number of violated rows is 1 iff all three visible literals are false, otherwise 0. If l_1 or l_2 true, take z=0 and satisfy all. If neither true but l_3 true, take z=1 and satisfy all. If all false, z=0 violates the first row and satisfies both last rows; z=1 satisfies the first but requires both w and not w, so at least one of the two last rows fails. Thus the minimum is exactly one, attained. Every copy has its own private pair and can be independently minimized. For any local port profile, exactly the gadget copies assigned to that visible pattern contribute one each, giving the exact desired cost C_v(x). No weighted physical clauses or duplicate original row scopes are used; every created copy has fresh private labels.

Total gadget copies

    sum_v sum_{x in {0,1}^3} C_v(x)
      = 8 sum_v K_v + 4 sum_{v,e} alpha_{v,e}p_e + 25*4
      = 200+0+100 = 300.

Here each vertex has five non-rank profiles. Thus actual physical counts: 300*3=900 proper unweighted OR3 rows, 2*300=600 private variables, six visible edge variables, 606 total. Each z occurs in three rows, w in two; every visible label has degree >3, and all degrees are bounded constants. Because of fresh private labels, distinct gadget copies have different row scopes; within a copy the last two signed rows share an unsigned scope but opposite w signs, so are distinct signed proper clauses. This is a true ordinary source objective (unweighted violated clauses), not native cubic B2/exact5 and no high-girth premise.

### 5.2 Blind physical parsing and exact finite price certificates

The replay builds the above fixed gadget instance and then parses actual signed rows without using p, ranks, reference gauge or optimum word in the parser. Identify visible labels by occurrence degree >3, private by degree2/3. Group rows through private-label incidences; each component must have exactly three rows, three distinct visible labels and two distinct private labels (verify). For every one of its eight visible profiles, enumerate all four private assignments and compute exact minimum physical defects. Verify each component cost table has exactly one cost1 profile and seven cost0 profiles. Group these genuine min-cost components by identical sorted visible three-label scope; sum their exact cost tables. This recovers the four actual local tables, all true private witnesses can be backfilled independently, and each of the six visible variables belongs to exactly two groups.

For this tiny control only, enumerate all 64 actual visible assignments using the parsed costs to acquire optimal words and their local support menus. Construct the exact feasible primal mixture on all four optimal words. Independently acquire a rational dual certificate from these true tight-support profile costs, not the planted p vector: use reference endpoint orientation from the ordered raw groups, convert local bits by complementing the latter endpoint, and differences of adjacent optimal-support bases to recover actual edge price differences p_e-p_f. Their graph is connected. Fix one reference price zero, propagate differences, derive the allowed strict interval for a common additive price shift from every off-support dual slack inequality, and choose its midpoint. Test all dual inequalities exactly using integer-denominator arithmetic, verify strict slack outside every support menu and equality on all optimal-word supports, and verify dual value equals primal mixture cost.

This is a finite explicit primal/dual witness demonstration on the constructed source, not an implementation of a general exact LP optimizer or universal-tight averaging code; the general theorem §2 relies on ordinary exact rational LP. Here exact optimal-support coverage plus strict off-support dual slack already proves the canonical universally tight menus, independently of knowing the planted formula. Run our complete signed recognition on the acquired tight menus, solve the actual global compatible-gauge equations, and run ordinary common-base matroid intersection over the actual port tables. Finally backfill every two-private-bit gadget by explicit four-state minimum enumeration and check every physical row/objective.

## 6. Immutable exact replay results

Standalone no-dependency JavaScript:

    c4-abstract-actual-soft-OR3-local-law-LP-universal-dual-tight-face-signable-matroid-commonbase-positive-optimum-K4-nontrivial-augment-replay-20261228.js

Exact predetermined one-instance results, no seed/tuning:

* raw physical 900 rows,606 variables,300 actual three-clause gadgets,6 visible labels; visible actual occurrence degrees [130,138,203,154,235,340], private2/3;
* independently checked all 300 gadgets' 8 visible x 4 private assignments (9600 local assignments), exact cost table reconstruction;
* exhaustive 64 physical visible words, true optimum25; four optimum masks [21,38,45,51];
* canonical tight menus in recovered sorted port labels [3,5,6], [0,3,5], [0,5,6], [3,5,6] as 3-bit masks (full original menus all eight, not signable fixed-cardinality);
* primal uniform mixture supports all tight profiles; mechanically propagated relative price and strict interval [-1.5,3.5] for the common shift, chosen midpoint recovers exact p=[1,2,3,4,5,6]; all 32 rational dual inequalities checked, min positive slack5, dual exact25=primal optimum;
* true common-base augmenting paths on the actual halfedge indices [0], [1], [4], [8], [9], **[5,4,7]** (last length three, requiring exchange, not a mere greedy orientation);
* recovered physical visible word 110011, private local cost witnesses chosen independently, all 900 original row truth values evaluated, exact total violated rows25.

The finite control verifies the strict positive-optimum and nontrivial augment case. It does not claim generic dual face acquisition cost from a tiny enumeration; the rigorous polynomial explicit-table acquisition and exact completeness-for-certificate theorem are in §§1–3. No generic LP integrality, arbitrary solver lower bound, NP inclusion, native cubic/exact5 or high-girth transfer claim.
