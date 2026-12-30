# Exact source optimum acquisition by measured zero-temperature block influence; true exact-five control on arbitrary cubic quotient

2026-12-27, NAV. Pure finite combinatorics/probability. This is a target-free conditional constructive solver, not a guarantee that arbitrary inputs satisfy the influence condition. The central backend is the standard Dobrushin coupling/contraction idea, with a self-contained zero-temperature argument. In particular no low-temperature approximation, unknown global target supplied to an algorithm, or generic irreducibility assumption is needed. Actual finite original rows are the objective throughout.

## 1. Mechanical local minimum-state laws

Take any ordinary proper signed OR3 source F on n actual Boolean variable IDs and m actual clause IDs, with nonnegative rational row weights w_r (unit weights in the exact-five control). For x in {0,1}^n define U(x) as the sum of weights of actual false rows. Each row is charged once globally.

Partition the actual variables into nonempty disjoint blocks B_i, i=1,...,b. Let E_i be the set of actual EXTERIOR variable IDs in rows touching B_i, excluding B_i itself. For each exterior bit context z on E_i, consider the true local objective C_i(s;z), the sum of weights of all false original clauses touching B_i, on an inside word s. The clauses entirely outside B_i are unchanged by this update, so

    U(x_{-i},s)-U(x_{-i},s') = C_i(s;z)-C_i(s';z).

It is harmless that one physical row belongs to multiple local objectives for different updates: each update computes its own exact CHANGE in U; do not sum local costs as global U.

Let S_i(z) be the nonempty set of all minimizers of C_i over actual inside bits. Let Q_i(z) be UNIFORM on S_i(z). All contexts are admitted, including those that may not extend to an exact source word. The finite conditional table is computed by actual enumeration of 2^{|B_i|} inside states for each of 2^{|E_i|} exterior contexts; or an independently verified exact local table/count/sampling mechanism may replace enumeration. In particular no local law is inferred merely from affine projections.

For i != j define the actual influence

    a_ij = max_{z,z' agreeing on E_i minus B_j} TV(Q_i(z), Q_i(z')),

where the maximum also permits z=z'. Set a_ii=0; an empty interface gives influence zero. This is exact finite rational arithmetic from the local tables. Uniform laws on finite nonempty sets S,T have

    TV(U_S,U_T)=1-|S intersect T|/max(|S|,|T|).

Indeed their common mass is sum_s min(1_S(s)/|S|,1_T(s)/|T|). Enumerating all context pairs costs at most 4^{|E_i|}; a pair differing in several outside blocks has TV at most the SUM of the respective a_ij by telescoping across those blocks, since each intermediate exterior context is allowed. Thus this is a verified influence certificate on arbitrary assignments, not a statement only about known feasible target contexts.

Suppose we mechanically certify positive rational weights v_i, a rational delta>0, and

    sum_j a_ij v_j <= (1-delta) v_i     for every i.                 (1)

For a fixed candidate delta this is a linear feasibility test, scaling min v_i>=1 and optionally bounding max v_i. The unweighted special case is the simpler check that every row sum of the measured matrix is <=1-delta. We do NOT assert such weights or a good partition always exist. Let R=max_i v_i/min_i v_i.

## 2. Zero-temperature random scan: exact global optimum without knowing an optimum

Algorithm: start at any actual word (e.g. all zero). At each time choose a block uniformly from {1,...,b}; replace its inside bits by a UNIFORM random word from S_i(z) for the currently observed actual exterior context z. This never increases U, but it may make a neutral change. All cost and sampling decisions use the original physical rows. Sampling a uniform index of a finite minimizer list is exact (uniform random bits with rejection of out-of-range indices); expected bit use O(log list size+1). If desired a polynomial rejection cap per step with union failure <=rho preserves bounded-time randomized guarantees by returning UNKNOWN on that exceedingly rare failure. Same for uniform block index. No arbitrary local tie is chosen.

Let Omega_* be the nonempty set of all GLOBAL minimizers of U, and pi_* its uniform law. This law is STATIONARY for each individual block update. To see it, condition on any outside assignment with positive pi_* mass. Untouched row cost is fixed; all inside words that minimize the true touched-row cost yield a global optimum, and conversely. Thus pi_* conditional inside law is exactly Q_i(z). Each block update preserves pi_*, hence so does random scan. This does not assume irreducibility of the full chain, hard constraints, an ability to sample pi_*, or even that OPT=0. The unknown law is only a proof reference.

Couple one run X_t from the chosen arbitrary start to a proof-only run Y_t from pi_*. At each step choose the same uniform update block; couple its two conditional distributions maximally. Let p_i(t)=P(X_t|B_i != Y_t|B_i). If update i, conditional mismatch probability is the TV of the two local laws, at most sum_j a_ij 1[X_t|B_j != Y_t|B_j] by the telescoping observation in §1. If update a different block, the discrepancy at i stays fixed. Taking expectations,

    p_i(t+1) <= (1-1/b) p_i(t) + (1/b) sum_j a_ij p_j(t).

Therefore (1) gives

    max_i p_i(t+1)/v_i <= (1-delta/b) max_i p_i(t)/v_i.

Since p_i(0)<=1, union over block discrepancies gives

    P(X_t != Y_t) <= b R (1-delta/b)^t <= b R exp(-delta t/b).       (2)

Y_t is still globally optimal with probability one. Hence after

    T = ceil((b/delta) ln(b R/rho))

updates (or an integer conservative upper bound using bit lengths), X_T is a global optimum with probability >=1-rho. Return X_T, compute its actual U directly and in the SAT decision application accept ONLY when U=0. No false YES possible. This is an actual source optimum acquisition method: the verification of (1), local tables and run are all target-free. The convergence argument allows arbitrarily many neutral moves and does not infer global progress merely from existence of one local improving exchange.

If maximum |B_i|+|E_i| is O(log n) and delta^-1, log R are polynomially bounded, the table acquisition and run take randomized polynomial time (arithmetic on rational weights and counts of polynomial bit length). O(log² n) widths and quasipolynomially bounded delta^-1 and log R give randomized quasipolynomial time. More generally use the actual measured table/count/sampling and influence-computation cost. No global graph treewidth bound is required. The condition may fail even for easy YES sources; failure of (1) is UNKNOWN, not an original NO. For an accepted rank-light native Feige compiler stock with this criterion on the recovered actual source, source SAT witness backfills exactly to all original physical rows by the separately audited compiler proof. That conditional implication does not prove NP inclusion.

For completeness, a finite-temperature version also follows. With integer nonnegative weights and rational lambda=2^{-q}, define local Q_i^lambda proportional to lambda^{C_i}. Its TV from Q_i^0 is <=2^{|B_i|} lambda, because every nonminimizer has at least one more unit cost and at least one minimizer exists. Its finite influence changes by at most 2^{|B_i|+1} lambda for adjacent blocks. Taking lambda <=delta/(2^{max |B_i|+2} b R) preserves a half-margin in (1). The full Gibbs law proportional to lambda^{U(x)} is stationary by the same conditional-fiber argument. Its nonoptimum mass is <=2^n lambda, taking lambda also <=2^{-(n+s)} for desired failure 2^{-s}. Coupling imposes the same mixing bound with delta/2. q need only have order n+max|B_i|+log(b R/delta)+s; exact rational probabilities have polynomial bit lengths in q times integer row-weight sum, for unit weights. This variant is unnecessary for the zero-temperature theorem; the latter also avoids scaling arbitrary rational weights to integers.

## 3. A strict actual connected exact-five source family with arbitrary cubic quotient

We give an analytic genuine positive control, not a hard distribution or a universal sign-balance/high-girth result. Let J be any simple connected cubic graph on b vertices. Orient every edge so each vertex has indegree/outdegree (1,2) or (2,1). Such orientation is mechanically available: pair the even number of odd-degree vertices arbitrarily by additional distinguished matching edges, orient an Euler tour of the resulting degree-four multigraph, then delete the added edges.

At vertex i introduce four actual core variables a_i,b_i,c_i,d_i (b_i is a variable label distinct from the number of blocks). Local proper clauses are

    (a_i OR b_i OR c_i),
    (a_i OR d_i OR NOT c_i),
    (b_i OR d_i OR c_i).                                         (3)

For each true directed edge i->j of J, add one actual cross clause

    (b_i OR d_i OR L_j(a_j)),                                    (4)

where L_j(a_j)=NOT a_j if indegree(j)=1 (type I), and L_j(a_j)=a_j if indegree(j)=2 (type II). All are proper distinct signed clauses, because J is simple and all variable IDs in different blocks distinct. Internal c_i has both signs. Type I a_i also has both signs. This is not an all-unate control, though it is easily satisfiable (take b_i=d_i=1 everywhere). J may have arbitrarily large treewidth or be an expanding cubic quotient. We claim no high girth of the actual padded source.

Every peripheral context imposes on (3) only the following optional constraints: P=(b_i OR d_i) if some outgoing neighbor's L is false; A=(L_i(a_i)) if some incoming neighbor's pair is false. All incoming constraints have the same polarity, all outgoing constraints the same pair, so for any exterior assignment all local clauses can be satisfied simultaneously (take b_i=d_i=1, a_i with the requested sign if A is required). The zero-temperature local menu is exactly uniform on the states satisfying (3) and these optional constraints.

Count its unconditioned 11 core states:
- a=1: first two clauses automatic, third excludes exactly b=d=c=0, leaving seven.
- a=0: if c=0 then b=1, d arbitrary; if c=1 then d=1, b arbitrary. Four states. All four satisfy P.
- P fails in exactly one of all 11 states, namely (a,b,d,c)=(1,0,0,1). Thus adding P with no A removes one state, leaving ten; requiring a=1 leaves seven or six depending on P, requiring a=0 always leaves four.

Uniform menu TV for adding/removing one optional constraint is just fraction removed from the larger menu. A neighbor can change only one cross clause (J simple).
Type I, indegree1/outdegree2, A pins a=0. Each outgoing neighbor influence <=1/11: with A present P redundant, otherwise P removes its one state. The incoming neighbor's A influence is <=max(7/11,6/10)=7/11. Hence a row sum <=9/11.
Type II, indegree2/outdegree1, A pins a=1. Outgoing neighbor influence <=max(1/11,1/7)=1/7. Each incoming neighbor influence <=max(4/11,4/10)=2/5 (if another already imposed A, influence zero). Thus its row sum <=4/5+1/7=33/35.
The unweighted delta=2/35 works simultaneously for every block and every actual exterior context.

There is real cross-block interaction, not global product support. For any cross edge i->j, the local pair-failing state at i and a locally admissible state at j with L_j false can each extend SEPARATELY to a global exact satisfying word: choose all other pairs b=d=1, and if i's pair fails, set every outgoing neighbor's a to satisfy the respective L. The singleton-failing state at j may be taken with b_j=d_j=1. But these two specified states cannot occur together in an exact word because their cross clause is false. The strict influence criterion nevertheless solves all of these cyclic dependencies jointly. This control is easy YES, not a source-hardness example.

## 4. Private exact-five completion preserving the full zero-temperature menu laws

The core/cross source so far has max occurrence four: a_i occurs twice inside plus indegree(i); b_i and d_i twice inside plus outdegree(i); c_i exactly three inside. Total missing slots in block i is

    D_i = 20 - (9 + indegree(i)+2 outdegree(i)) = 8-outdegree(i),

thus six for type I, seven for type II. In type II add ONE new dummy old variable with no other occurrences, so the missing slot count becomes D'_i=12; in type I D'_i=6. Both divisible by three.

For each missing slot at an actual old/dummy variable x in this block, add a padding clause (x OR g OR h) with two brand-new guards g,h. For each guard g introduce its own two brand-new helpers u,v and the four actual clauses

    (g OR u OR v), (g OR u OR NOT v),
    (g OR NOT u OR v), (g OR NOT u OR NOT v).                       (5)

These force g=1 in every exact word, because for g=0 one of the four clauses is false under every helper assignment. Similarly for h with distinct helpers. Each guard appears exactly five times (four in (5) plus one pad). Each helper appears four times in its own guard clauses. All old/dummy variables are filled to exactly five occurrences by the designated slots. Group all 4 D'_i distinct helpers of this block into disjoint triples and add one all-positive proper clause on each triple. Every helper now has its fifth occurrence. All clauses are actual distinct proper signed OR3. The guards are not sign-balanced (all five occurrences positive); thus we claim proper exact-five, NOT balanced-sign exact-five.

In every block and every exterior context, local minimum cost is still zero, since the core menu is nonempty, all guards can be set 1, each helper triple any of its seven nonzero words, and any dummy bit arbitrary. Conversely any zero-cost state has every guard forced 1 by (5), padding clauses automatically true, helper triple condition exactly nonzero, and the core menu of §3. Therefore the padded local minimizer law is EXACTLY product of the former core menu law and one FIXED uniform law on the private guard/helper/dummy assignments, independent of the core state and all exterior contexts. Its TV influence equals the core influence (summing over the common private factor), no approximation. The counts per block are:
- type I: 4+6*6=40 variables, 3+9*6+4*6/3=65 entirely local clauses;
- type II: 5+6*12=77 variables, 3+9*12+4*12/3=127 entirely local clauses.
Cross rows as in (4) each counted only once. Exactly half the nodes have each type since indegree sum=3b/2, so the full inventory has (117/2)b variables and (195/2)b actual clauses, with 5n=3m as required. Physical incidence graph connected: each guard/helper group attaches via padding to its old variable; core blocks connected internally via (3) and across J. For each type II dummy, prescribe one helper triple using a helper from a dummy slot and a helper from a real core slot (third any unused helper), then partition remaining helpers arbitrarily into triples. It connects dummy and its pads to the real block. All such choices satisfy the degree and properness counts.

The raw block partition can even be acquired without supplied motif or quotient labels in this control. On actual signed clauses, recognize a common variable g with four same-unsigned-support clauses covering all four other-variable signs as in (5), with its own sign fixed positive. These are exactly the guard families in this construction; core/cross and helper triples have no such support pattern. Identify each guard's unique remaining padding row, its two helpers, and the paired padding guard. Temporarily ignore these recognized private rows and the remaining helper-only triples. On the remaining core/cross actual rows form the overlap graph joining rows sharing two variables. The three core rows in (3) are exactly triangles with distinct pair intersections and all sharing a single variable c: their pair intersections are {a,c},{b,c},{d,c}, union four distinct IDs. Cross rows from a source i share its pair {b_i,d_i}, can meet only the third core row in two variables, and other source cross rows meet in at most one variable; any resulting triangle with two cross rows has the SAME pair intersection and is excluded. Hence the three-row core groups are mechanically recognized, disjoint and cover all core variables. Merge their actual old variables, the padding guard/helper IDs attached to each old variable, and actual helper triples by union-find; the one dummy-link triple joins its own core. Cross rows are left as literal exterior connections, not used to merge. This produces exactly the designated 40/77-vertex blocks, on this control. It is a concrete recognizable partition procedure, and on any arbitrary source its output must still be checked by the actual influence table test before invoking the theorem. Failure to recognize or verify does not imply NO.

For this control no enormous 2^77 list need be stored: sample the <=11 genuine core menu uniformly, set guards 1, sample each actual helper triple uniformly from its seven choices, and each actual dummy bit uniformly. The exact product argument certifies uniformity of the full minimizing law and the measured influence table. Ordinary enumeration also suffices as a finite constant-size proof. No numerical sweep or selected successful seed.

## 5. Genuine exact-five limiting family: common optimal phases not connected by small neutral blocks

The zero-temperature criterion is NOT universal even for connected proper exact-five YES sources. For each t>=3 divisible by three, take actual core variables x_i around a length-t cycle, and for every neighboring pair x_i,x_j place the two proper clauses

    (NOT x_i OR x_j OR z_ij),
    (x_i OR NOT x_j OR z'_ij)

with private distinct auxiliaries. Force each z or z' to zero by its own four clauses of the form (NOT z OR ±u OR ±v) with its own two fresh helpers, all four sign choices. Each z is now exactly five-occurrence (one positive in its equality row, four negatives in its guards), and its helpers four. Each core x occurs four times in equality rows. Fill its fifth slot with a fresh positive-guard pad (x OR g OR h) and the two four-clause guard groups of (5), giving four more helpers at that slot. There are 4t helpers from the 2t zero-forcing guards and 4t from the padding groups, total 8t divisible by three. Group all helpers in disjoint triples with one additional all-positive clause each. Counts: t core,2t zero auxiliaries,2t positive guards,8t helpers =13t actual variables; proper, exactly five occurrences, distinct signed rows. Every new gadget attaches to cycle, so connected. Both allzero and allone core words extend by setting pinned guards correctly and choosing any nonzero helper triple words. Every exact word has all core bits equal, since z=z'=0 enforce each actual equality edge. No actual high-girth or sign-balance claim.

Suppose a block partition has each block missing at least one of the t core variables (in particular maximum block size<t). From any exact word, a zero-temperature local update can only produce another exact word, since the current local cost zero is already minimal. It cannot change its common core phase: some old phase bit outside the block is untouched, and every exact output still has all bits equal. Thus the uniform law on exact words with core phase zero is stationary by the same conditional argument as §2 within each closed phase, and so is the distinct phase-one uniform law. If any positive weights and delta satisfied (1), coupling the two stationary laws would by (2) make their discrepancy probability arbitrarily small, contradiction since their core bits always differ. Hence no such partition can pass this influence certificate. The family is easy and the failure not a general algorithm lower: larger blocks, non-neutral moves, different solvers or algebraic equality contraction can bypass it. It does show that the measured contraction condition is substantive, not simply a consequence of satisfiability or bounded occurrences.

Conclusion: zero-temperature Dobrushin contraction of actual uniform-minimum response laws gives a new global optimum acquisition route via mechanical finite local counts, including genuine neutral recharting and arbitrary global quotient cycles. The positive exact-five carrier verifies a strict margin and an actual raw partition; the limiting family rules out a universal small-block margin. The main open issue remains obtaining such a certificate (or a different constructive global solver) on every output of an NP-promise reduction; no NP containment follows here.
