# A1 practical ANN: adaptive witness-rank competitiveness for semantic joint residual certificates

## 1. Scope

This is the positive counterpart to the fixed-six-dimensional, all-unit-read impossibility of a universal joint-certificate competitive constant. It identifies the exact geometric reason why *local/sparse* residual metric tables can nonetheless support a provable adaptive policy.

Consider one query and a finite set of station residual score scalars r_v. The stored lower/upper intervals (including all accumulated precision reads) and fixed pair-difference constraints define a nonempty **scalar polytope**
    l_v^0 ≤ r_v ≤ u_v^0,    |r_v−r_w|≤d_{vw} for stored edges.
Edges are symmetric, with nonnegative bounds. Let D be their shortest-path pseudometric, allowing ∞ between disconnected components. Each station's known score part b_v is fixed. Total score is b_v+r_v (the common ||q||² can be omitted). Ties use one fixed strict total label priority. A semantic request asks for the argmin of a specified finite candidate set C in this score order (argmax by reversing the score and priority). The exact semantic trace of a stipulated greedy/accepted-result-heap search consists of such requests and their true answers. Requests may be adaptive after earlier answers.

Each station may have a sequence of nested reliable interval-refinement levels of positive incremental cost. A read buys its next level; the final one is exact. Different queries may use their own score parts, intervals, difference graphs, and candidate sets, but shared vector-level reads are cached and can reveal levels across queries. We assume all such revealed intervals are reliable and nested for the corresponding query. The benchmark is the offline minimum total **union-prefix read cost** that makes every true semantic request answer unique in its scalar difference-constraint polytope. This is a stronger benchmark than independent boxes, but not an unrestricted geometric-oracle certificate that uses additional nonlinear vector constraints unavailable to the scalar polytope. The lower-bound packet remains stronger than this benchmark; this positive theorem does not conflict with it.

## 2. Exact closure and simultaneous possible-winner witness

Write the closed scalar bounds
    l_v = max_w(l_w^0−D_wv),   u_v = min_w(u_w^0+D_wv)
where only finite-distance terms matter. They are the actual individual residual extrema: the lower vector l and upper vector u themselves obey every pair difference bound, by D's triangle inequality, and lie inside the input intervals. Feasibility ensures l≤u. Replacing all individual intervals by their closures is therefore exact.

For any specified candidate i, the SINGLE vector
    r^(i)_v = min(u_v, l_i+D_iv)
(with the second term ∞ if disconnected)
is feasible in this polytope. On each component it is the pointwise min of two D-Lipschitz functions (or just u); min preserves the Lipschitz property. It is at most u and at least l because l_v≤l_i+D_iv and l_v≤u_v. At i it equals l_i. Consequently, simultaneously for every j,
    min_P[(b_i+r_i)−(b_j+r_j)]
        = b_i−b_j + max(l_i−u_j, −D_ij).            (1)
The lower bound follows from the individual intervals and pair difference constraint; the displayed single vector attains all these lower bounds at once, not separate possibly incompatible witnesses.

It follows that candidate i is a POSSIBLE semantic winner precisely when (1) is ≤0 against each lower-priority j and <0 against each higher-priority j. If these conditions all hold, r^(i) realizes i as winner. Conversely any possible winning vector implies them. Equivalently i is impossible exactly when at least one other candidate is a universally better competitor; no disjunction of different competitors is needed. A nonempty feasible polytope has at least one possible winner, and the actual answer is certified iff the possible-winner set has size one. This characterization is specific to the symmetric scalar difference bounds and the common score order; it is not claimed for arbitrary joint geometric sets.

## 3. Small hitting witnesses for a possible winner's elimination

Fix the current query polytope and a possible winner i. For each j∈C\{i}, set
    Δ_ij = −(b_i−b_j+l_i−u_j) ≥0.
If j has higher tie priority than i, Δ_ij is strictly positive (by (1)'s strict requirement). An additional set F of refinement reads changes the closed bounds to l'_v≥l_v and u'_v≤u_v while D stays fixed. By (1), eliminating i from possible winners requires for some j
    (l'_i−l_i)+(u_j−u'_j) > Δ_ij,  if i wins ties against j;
    (l'_i−l_i)+(u_j−u'_j) ≥ Δ_ij,  if j wins ties against i.      (2)
Indeed the fixed alternative term −D_ij in the max already obeyed the needed compatibility condition when i was possible, so it cannot be the cause of crossing it.

For each not-yet-exact station h, consider the **next** level action and define its full attainable ultimate anchor potentials
    A_h(i) = max(0,u_h−D_hi−l_i),
    B_h(j) = max(0,u_j−l_h−D_hj).
These are zero across disconnected graph components. Even if the eventual next or later actual level interval is not exact, no improved propagated lower bound from h can exceed u_h−D_hi, and no improved propagated upper can fall below l_h+D_hj. The exact update formula is a max/min over new anchors (old closures already included). Thus if (2) holds after further reads, there is an actually refined station h whose next action was bought and whose potential is at least the requisite share of one of the two improvements. There is no hidden synergy through chains of new anchors: D is fixed, and propagation always reduces to one new anchor endpoint per extremum.

Choose any split 0<λ_ij<1. For Δ_ij>0 define the witness set
    W_ij = {next(h): A_h(i)≥λ_ij Δ_ij
                         OR B_h(j)≥(1−λ_ij)Δ_ij}.
For Δ_ij=0 define W_ij by positive potential (>0) in either term. This zero case is only the strict-elimination case of (2), so actual elimination needs positive improvement. For Δ>0 both split thresholds are positive. Equation (2) implies at least one gain meets its respective threshold; since each nonzero propagated gain is achieved by an actual new anchor, every set of further reads eliminating i must buy at least one next action in
    W_i = ⋃_{j∈C\{i}} W_ij.

When the request is ambiguous, choose ANY two distinct possible labels i,h. Every certificate of a unique answer must eliminate at least one of them. Therefore
    W = W_i ∪ W_h
intersects every further-read prefix certificate of this request. The witness is nonempty because buying all exact levels always certifies it. We can choose a pair with smallest |W| among all possible pairs. Each λ may be optimized independently for a small W_ij or even jointly for W_i; for an easy finite procedure per pair, possible set changes occur only at A_v(i)/Δ and 1−B_v(j)/Δ (clipped to (0,1)); each open interval between sorted breakpoints has constant memberships, and at a breakpoint equality can only add labels. Testing rational middle points therefore finds a minimum W_ij, in O(n log n) by a sweep with union counts. Half-splits suffice for all correctness and bounds below.

## 4. Online charged witness policy

Keep one nonnegative credit load per refinement action, initially zero, with load≤its positive action cost. A station's next action is the one immediately following its cached level. At an ambiguous semantic request construct W as above for its CURRENT polytope. Increase every action load in W by
    z = min_{a∈W}(cost(a)−load(a)),
and buy one now-saturated action in W. If z=0, buy a saturated action immediately without waiting or recharging. A purchased action is never included in a later W (only next actions are eligible), and if not yet exact its successor action enters with its own stored load (initially zero). Recompute closure, possible winners and witnesses until the unique answer is known. Then perform the same semantic update as the exact search and continue. Finite levels guarantee progress; zero-increment repetitions always buy another action.

Let z_t be the charge for the t-th ambiguous witness W_t. Let F* be any valid offline joint union-prefix certificate for the true trace (all actual requests eventually produced by the exact online replay). Every W_t intersects F*: give the current state all remaining refinements of F*, which can only shrink its polytope, so the request gets unique answer, hence one of its two current possible labels is eliminated. The witness proof identifies a station refined beyond its current level, so its next action lies in the offline prefix F*. This argument is still valid if F* and past online reads are not nested or if queries differ, because giving their union refinement costs no doubt about the information.

Every bought action has exactly its full cost credited, with no action ever charged past its cost. Thus
    C_online ≤ Σ_t |W_t| z_t,
    Σ_t z_t ≤ Σ_{a∈F*} cost(a) = OPT_joint.
The second inequality is the covering dual: each W_t meets F*, and a fixed offline action's total credits are at most its cost. Consequently the online policy is competitive with factor
    R = max_{t:z_t>0} |W_t|,
and its a posteriori factor is the charge-weighted mean Σ|W_t|z_t/Σz_t when the denominator is positive. If all answers are certified free, both costs can be zero; otherwise some positive charge exists. The proof applies to the whole batch with shared vector-prefix cache, as well as one request, and to any actual valid semantic trace where each step is a certified argmin/argmax operation. It is not a claim the full graph succeeds as nearest-neighbor search.

## 5. Local geometric bound and implementation interpretation

If the current query's initial score-residual bounds all lie inside [−E,E], every contributing next-action label for W_ij has D_hi<2E or D_hj<2E: at positive Δ its potential must meet a positive threshold, and at Δ=0 it must be strictly positive. More precisely for Δ>0,
    D_hi ≤ 2E−λ_ijΔ_ij, or D_hj ≤ 2E−(1−λ_ij)Δ_ij,
respectively. These inequalities can be evaluated from the actual closure to get tighter balls if ranges differ.

Let B be a bound on the number of not-yet-exact labels in each relevant open D-ball of radius 2E. A semantic candidate set C contributes W only from the union of these balls around labels in C, so |W|≤|C|B; an ordinary two-candidate comparison has |W|≤2B. Low-outdegree greedy or bounded-size accepted-heap requests and sparse local anchor balls therefore give meaningful competitive bounds, while a high-degree dense shared-anchor case is accurately disclosed by its large witness rank. No universal constant independent of useful anchor density is claimed; the unit-cost fixed-dimensional lower construction gives a genuine obstruction.

For a quantized Euclidean vector p, with coarse code c, use b_v=||p||²−2q·c and r_v=−2q·(p−c). The initial scalar interval is computed using the coarse residual infinity norm, and the fixed edge bound is 2||q||_1||r_vec(v)−r_vec(w)||_∞ where r_vec is the coarse vector residual. A finer code c' gives center −2q·(c'−c) and error radius 2||q||_1||p−c'||_∞; intersect with prior intervals to keep nesting. These are actual scores and edge bounds, not an abstract independent-box surrogate. The policy can use cached finer vector levels across arbitrary query requests with their own actual D. Reading the entire vector provides exact residual score for every query.

## 6. Exact independent controls

The replay uses both abstract integer scalar banks and true integer Euclidean quantized stations with real absolute/finer codes across batches. It independently checks every possible winner by a difference-constraint Bellman–Ford feasibility test, rather than by the formula used by the online algorithm. All pairwise comparison strictness is represented exactly by scaling integer edge weights by n+2 and subtracting one from strict edges: a strict-positive simple-cycle integer sum stays positive after at most n+1 strict deductions, whereas a zero sum containing a strict edge correctly becomes negative. A feasible system therefore has no negative cycle after this exact strictness transformation. Each offline optimum is obtained by exhaustive prefix vectors and the independent test on every true request, and every charged witness is checked to meet the selected unread offline prefix. The replay also records actual witness ranks and charge-weighted factor. Analytical correctness does not depend on any finite bank.

Default deterministic replay: {"asserts":84879,"banks":80,"abstractBanks":40,"physicalBanks":40,"queries":322,"prefixVectors":26568,"BFcalls":50467,"possibleChecks":566,"onlineRequests":322,"witnesses":244,"zeroCharges":53,"reads":244,"splitTests":2032,"rankReduction":238,"distinctTieCases":53,"disconnectedPairs":161,"offlineIntersections":244,"totalOnline":783,"totalOffline":553,"maxWitnessRank":6,"banksOptimized":40}. Both policies use actual revealed nested levels of cost; forty banks optimize per-pair split and forty use halves. The independent Bellman–Ford oracle supplies the offline optimum, and the positive factor is a data-dependent bound, not a measured production index speedup.
