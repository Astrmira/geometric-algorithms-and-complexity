# Overlapping actual block heat-bath acquisition: exact transport LP for update bank and path-coupling optimum extraction

2026-12-27, NAV. Strong constructive extension of the independently C7-audited zero-temperature block influence theorem (B2-native-source-actual-block-zero-temperature-minimum-law-Dobrushin-measured-influence-global-optimum-exact5-arbitrary-cubic-quotient-proof-20261227.md). It no longer requires choosing a favorable disjoint partition of updates. A linear program chooses the entire mixture of overlapping genuine local update blocks and verifies a contraction certificate. Standard finite path-coupling and transport backend, self-contained proof below. Not a universal small-block/margin theorem or a general NP inclusion.

## 1. Actual finite update bank and mechanically computed minimum laws

Take a finite ordinary proper signed Boolean source F with actual row IDs and nonnegative rational weights, actual objective U(x)=total weight of false rows. For each candidate update block B of actual variables, let E_B be all actual exterior variables in rows touching B. A local word minimizing the sum of weighted failures of ALL actual rows touching B makes a nonincreasing update of U when exterior fixed. Its true conditional minimum menu S_B(z) for each actual exterior bit context z is nonempty; Q_B(z) denotes its uniform law. Compute all actual minimum menus by full finite enumeration of inside bits for every exterior context, or a separately verified exact count/uniform-sample/table backend. Conditional contexts are arbitrary words, not inferred feasible exact interfaces. Each local cost change equals actual U change, since rows untouched by B are constant; no local objective is summed across blocks as a global cost.

The state metric uses disjoint actual ATOMS A_j (nonempty groups of actual variables, covering all variables) with fixed positive rational weights w_j. Their state space is the Cartesian product of all atom bit words (or verified Cartesian per-atom domains after genuine fixed restrictions). Distance d(x,y) is sum of w_j over atoms in which their words differ. A single-bit atom partition is the default. Every candidate block B is a union of atoms; they may otherwise overlap arbitrarily. If a block boundary meets only some variables of an exterior atom, the local context contains exactly the actual interface bits; when that atom changes, allow every pair of context readouts on those bits. All states considered must admit the metric geodesic of replacing one whole differing atom at a time. Thus do NOT apply this version directly to a non-Cartesian latent global chart.

The candidate bank is target-free and finite. On an actual max-occurrence-five OR3 source, variable co-occurrence graph degree <=10, so one can mechanically enumerate ALL connected variable sets of size at most k in n*10^{O(k)} time: enumerate depth-first traversal walks of length up to 2(k-1) from every root, take the visited vertex sets of size<=k and deduplicate. Every connected set has a spanning tree with such a walk. Sufficient extra exterior size <=10k. Consequently naive actual table acquisition and all context-pair comparisons for this entire bank require n*2^{O(k)} time (constant in exponent from bounded degree). This does not assume the bank contains a successful update mixture. Other actual mechanically recognized large regions with compact exact local menus may be added only when their relevant laws and coupling cost constraints are exactly computable.

## 2. One exact finite LP jointly chooses overlapping update probabilities and transports

Fix the atom weights w_j>0. Let p_B>=0 be unknown probability of updating each candidate B, with sum_B p_B=1. For each pair B,j such that outside atom A_j is not contained in B but has actual boundary bits in E_B, enumerate every pair of exterior contexts z,z' agreeing on all bits except possibly those of A_j. For each such pair add nonnegative matrix variables

    M_(B,j,z,z')(s,t),    s in S_B(z), t in S_B(z').

Require scaled marginal constraints

    sum_t M(s,t) = p_B / |S_B(z)|     for every s,
    sum_s M(s,t) = p_B / |S_B(z')|   for every t.

Let d_B(s,t) be sum of w_i over the INSIDE atoms in B whose two real bit words differ. One nonnegative t_(B,j) caps the transfer cost for ALL of those context pairs:

    sum_(s,t) d_B(s,t) M_(B,j,z,z')(s,t) <= t_(B,j)   for EACH z,z'.

This is a maximum-context cost bound, not a sum over separate contexts. If A_j is exterior and disjoint from E_B, set t_(B,j)=0 (conditional laws identical). No transport needed when A_j is inside B. With p_B>0 the matrix divided by p_B is a true coupling of the two actual uniform local minimum laws. If p_B=0 all corresponding matrix entries have zero marginals and are zero. The p-scaled constraints keep the whole acquisition linear in the unknown probabilities and transport matrices. There are finitely many, and all coefficients rational exactly.

Finally impose for every actual atom j

    w_j sum_(B containing A_j) p_B
       - sum_(B not containing A_j) t_(B,j) >= delta w_j.             (1)

Maximize delta, or test any fixed desired positive margin. This is ordinary rational LP for the fixed chosen weights. All required probability tables, transfer costs and constraints are on actual bit assignments. The LP can be solved and its positive feasible witness checked exactly; if infeasible or no strictly positive margin, this method reports UNKNOWN. It is not necessary to store the transports in the subsequent Markov update; they certify a measured inequality.

For fixed weights and candidate probabilities this LP represents the sufficient condition of bounding each block's single-exterior-atom influence by its own worst actual context transport cost (individually minimized over couplings above). The separate maxima can of course be conservative because the simultaneous global adjacent contexts may be related. We do NOT claim necessity for contraction or for any arbitrary update strategy, and we do not optimize the atom weights jointly with probabilities in this LP.

## 3. Path-coupling proof and actual optimum extraction

Given a verified positive solution of (1), the algorithm at each step samples one block B with probability p_B and replaces its actual state by a UNIFORM genuinely minimizing local word from S_B(z) at the current observed context. This is an actual nonincreasing U update and neutral moves are allowed. Return the final actual word, compute U on the original rows, accept a SAT query only on U=0.

For any two words x,y differing in just one actual atom j, use the same random block B in both runs.
- If B contains A_j, outside assignments identical, so choose the same inside minimizing word and erase the entire discrepancy.
- Otherwise the outside discrepancy w_j persists. If exterior context of B does not change, choose identical inside word. Otherwise use the true coupling M/p_B for the actual context pair; its expected inside distance is <=t_(B,j)/p_B.

Averaging over block choice gives a coupling of the next states with expected distance

    <= w_j (1-sum_{B containing A_j} p_B)
          + sum_{B not containing A_j} t_(B,j)
    <= (1-delta) w_j.

All probability-zero choices may be ignored. For arbitrary x,y take a shortest metric path through intermediate actual words, replacing the differing atoms one by one. Each adjacent pair admits the previous next-step coupling. These couplings can be glued sequentially along the path since the one-step marginal on each intermediate word is the same actual transition law in both adjacent couplings: finite conditional disintegration gives a joint law of all successors with those adjacent marginals. By the metric triangle inequality, the first/last successors then have expected distance at most the sum of adjacent expectations, namely (1-delta)d(x,y). This finite path-coupling argument proves contraction for every pair of initial states.

As in the earlier zero-temperature theorem, let pi_* be the uniform law over GLOBAL minimizers of the actual U. It is stationary for each candidate B, even when candidates overlap: for any exterior setting in the support of a global optimum, the inside minimum cost states are EXACTLY the conditional fiber of global optimum words, because untouched-row cost is fixed. Thus the conditional update is its uniform fiber law. A mixture of these stationary-law-preserving updates preserves pi_* too. Existence of this mathematical law, not knowledge of any optimum or sampling its law, suffices for the proof.

Iteratively couple a run from arbitrary start to a proof-only run from pi_* using the preceding one-step contraction. Let W=sum_j w_j and w_min=min_j w_j. After t steps,

    P(X_t differs from Y_t) <= E d(X_t,Y_t)/w_min
              <= (W/w_min) (1-delta)^t
              <= (W/w_min) exp(-delta t).

As Y_t globally optimum with probability one, T=ceil(delta^-1 ln(W/(rho w_min))) updates suffice to obtain an actual optimum with probability >=1-rho. An integer conservative upper bound using rational weight bit lengths is equally good. No generic irreducibility assumption, no finite-temperature approximation, and no exponential Gibbs normalization used.

Exact sampling of rational p_B and uniform finite minimizer indices is possible by ordinary unbiased bits/rejection after clearing denominators (bit lengths polynomial in the explicit rational LP/table sizes). Expected sampling time polynomial; cap per-step sampling failures at a suitable logarithmic number of rejection attempts and return UNKNOWN on failure for bounded-time RP semantics. A source NO never falsely accepted since final actual rows verified. With the explicit connected-block bank k=O(log n) and polynomial inverse margin, LP/table and extraction are polynomial time; k=O(log² n) and quasipolynomial inverse margin give quasipolynomial. Weight bit lengths and all exact menu backend costs are included. These are conditions on a MEASURED successful LP, not claims the required positive margin always exists. At a rank-light compiler output whose recovered source meets them, the separately proved compiler backfill yields an exact physical solution in the satisfiable case.

Relation to the old partition certificate: suppose a given disjoint partition into atoms i had a row-influence matrix A=(a_ij) with A v <= (1-eta)v for positive v (eta>0), as in the mother theorem. For any rational eta' strictly between 0 and eta, rho(A)<1-eta' by diagonal scaling and row norm. Then positive rational column weights

    u^T = 1^T (I - A/(1-eta'))^{-1}

exist, since the Neumann series converges and has nonnegative entries. They satisfy u^T A=(1-eta')(u^T-1^T) <= (1-eta')u^T. Using these u as atom weights and uniform p over the singleton-atom update blocks realizes (1) with margin eta'/b: maximal TV coupling costs at most u_i a_ij, scaled by p_i=1/b. Thus the former row-contraction certificate is included (after the stated linear weight conversion), while the current mechanism can choose overlapping updates and more refined actual Hamming transports. It does not assume that the original row weights v automatically work as column metric weights.

## 4. Strict overlap acquisition on a connected actual proper exact-five control

Take t>=9 divisible by three, real core variables x_0,...,x_(t-1) on a cyclic order (indices modulo t). For each neighboring pair the intended residual row is the negative OR2 clause (NOT x_i OR NOT x_(i+1)); its false indicator is x_i x_(i+1). Realize it by an ACTUAL proper OR3 row

    (NOT x_i OR NOT x_(i+1) OR z_i)

with private z_i. Force each z_i=0 by the four actual rows (NOT z_i OR ±u_i OR ±v_i) covering all four helper sign choices. Thus each z_i has five occurrences (1 positive, 4 negative), and its two helpers four occurrences each. Every core x_i has two negative occurrences, so fill three missing slots of each via three private padding groups from the mother theorem: each adds (x_i OR g OR h) and the four guard rows forcing g=1 on its own two helpers, likewise h with distinct helpers. Every padding guard then exactly5 occurrences, every new helper four. Group all distinct helpers (2t from z guards plus12t from padding guards =14t divisible by3) into disjoint triples and add one actual all-positive row per triple. Then every helper exactly fifth occurrence, proper distinct signed clauses, actual connected inventory with 22t variables and 110t/3 rows:

     core t + private z t + positive pad guards 6t + helpers 14t;
     t edge rows +4t zero-guard rows +27t pad/guard rows +14t/3 helper rows.

All gadgets attach to the core cycle. This is proper exact-five, not balanced signs or high girth.

The actual four-sign guard patterns mechanically certify z_i=0 and padding guards=1 in every exact source word. Fix them to these respective values, and choose all helpers=1 (all added helper triples true regardless of core, all guard clauses true). For EVERY core word x, this explicit physical backfill has actual original failure count exactly

    U_core(x) = sum_i x_i x_(i+1).

The resulting restriction is existence-safe and has global optimum zero, since allzero core is itself exact. We only claim this pinned source residual control, not that arbitrary source assignments respect the pins or that the guard-restriction always preserves arbitrary weighted nonzero optima on unrelated stocks. The metric atoms below are the remaining actual core bits, and final physical source rows verified by this genuine backfill.

### Previous connected size-two partition TV criterion fails

Partition the actual core cycle into any connected contiguous blocks of size one or two. Since t>=9, each block has two distinct neighboring blocks. For a singleton block, varying one exterior neighbor while the other is fixed zero changes its uniform minimum menu {0,1} to {0}; TV=1/2. For an adjacent pair block, fix the OTHER exterior boundary bit to 1. It forces its adjacent inside bit zero, and varying the first exterior boundary bit then changes a two-state uniform local menu to one state, again TV=1/2. Both contexts valid actual assignments; both local minima have zero cost. Thus every row of the earlier block-TV A matrix has sum at least 1. Even weighted row condition A v <=(1-eta)v for positive v and eta>0 is impossible: choose an index minimizing v_i. This comparison is specifically to the PRIOR block-TV criterion on connected partitions of max size2, not all disjoint-block couplings, noncontiguous groupings or algorithms.

### Overlapping adjacent-pair bank passes actual transport LP

Use candidate update blocks B_i={x_i,x_(i+1)} for every cyclic i, uniform p_B=1/t, unit bit weights. For any such pair, if neither exterior boundary bit is 1, the exact uniform minimum menu is {00,10,01}; if one is 1, the adjacent inside bit must be zero, leaving its two allowed states; if both1, only 00. These are full actual local minima since choosing inside00 always satisfies all touched residual rows. Changing one outside boundary bit with other zero changes uniform {00,10,01} to uniform {00,01} (or its mirror). Couple the shared states with mass 1/3 each, and split the removed state's mass 1/3 as 1/6 to 00 and 1/6 to 01, total unit-Hamming cost 1/6+2/6=1/2. If other boundary1, the change is uniform {00,10} to {00}, with cost1/2; inverse direction by transposition, mirrored case by symmetry. Same context cost zero. Thus all actual single-boundary-bit transport costs <=1/2, with explicit rational couplings.

Each actual atom j belongs to exactly two candidate blocks. It is exterior boundary to exactly two other blocks (t>=9), and irrelevant to all the rest. Therefore the LP constraint (1) holds for every j with

    w_j=1,   sum_{B containing j} p_B=2/t,
    sum_{B not containing j} t_(B,j) <= 2*(1/(2t))=1/t,
    delta=1/t.

This is an explicit feasible exact rational overlap-mixture certificate. The theorem yields O(t log(t/rho)) actual updates for exact optimum acquisition. No hidden target, all actual physical rows backfilled. The control is easy (allzero satisfies) and not a near-hard formula, but proves overlapping-bank acquisition and Hamming transport are strictly more flexible than the stated prior connected size-two partition TV test. The previous equality-cycle phase obstruction remains a genuine limit if no candidate update contains the whole core equality phase: each transition preserves the phase of any exact word, so two disjoint optimum stationary classes forbid positive whole-space contraction. No universal margin or solver lower bound follows.

Conclusion: an exact finite LP can mechanically select both overlapping update frequencies and actual local transport certificates from a target-free candidate bank, yielding randomized exact global optimum via neutral uniform-minimizing moves. This removes the old need to guess a fixed partition and directly tests measured global contractivity; whether a poly/QP-sized candidate bank has a useful margin on every actual reduction output remains open.
