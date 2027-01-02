# Exact interval-Hall characterization of the anchored-column ledger, and a true obstruction

Status: exact finite-stock sufficient certificate and exact characterization of this particular certificate model; its universal validity is disproved even with a tight offset-zero point in every nonempty regular row. The original arbitrary-fee weighted no-four-cap inequality is not disproved.

## 1. From actual geometry to fixed job intervals

Use the already established baseline beta_d=2^(-d-1) at every offset d=e-lambda, actual row y=lambda. Every positive bonus is an exact tight point of amount beta_d, and every other point or vacancy provides its exact nonnegative slack. Let s_y be the sum of these slacks in regular row y. This is one minus the occupied baseline plus occupied non-bonus differences.

For each exact bonus start a distinct fractional job of size beta_d released in its origin row. Give it a counterfactual path, computed independently of whether the job is prepaid. At the present row r and slot offset a, stop at r if a=0, the row is top, or the point lacks an earlier same-row tight anchor h with e_h<=r+1. Otherwise inspect offsets 0,...,a-1 of row r+1. If any vacant, its natural deadline is r+1. If all occupied, the established one-step transfer lemma gives target E>=e+1 at offset a-1. If target fee >=a+1, the point has sufficient actual slack, and deadline is r+1. Otherwise the target is a tight one-gap point of fee a, with zero new bonus; continue from it in row r+1. The path can never pass its absolute e row. It has a well-defined natural deadline b.

The original job amount stays at most the current slot baseline (after each transfer the new baseline doubles). A carried exact job never meets a fresh exact bonus because continuation occurs only into a one-gap point. Therefore same-column job paths are disjoint over their active ranges and all counterfactual point visits across jobs are disjoint. A job may be paid in any fraction over the rows of its closed interval [release,b], including prepayment or arbitrary redistribution across slack within that interval. This *does not* require taking exclusively the particular terminating vacancy; such a choice is merely one natural local allocation. The model is deliberately maximally permissive within these actual anchored path intervals.

Once all jobs are paid from disjoint actual row slack, exact regular row mass conservation gives W_regular<=D; the tail comb gives W_tail<=1, hence W<=D+1.

## 2. Exact Hall and EDF

There exists a fractional assignment of all jobs to permissible rows with capacity s_y if and only if for every contiguous row interval [a,b],

    sum{job.amount : job.release>=a, job.deadline<=b} <= sum_{y=a}^b s_y.

Necessity is immediate. For sufficiency, form the ordinary fractional bipartite flow from jobs to their allowed row intervals and row capacities. For any subset of jobs, its union of allowable rows decomposes into disjoint contiguous components. Each selected job is contained entirely in one component, and the displayed inequality bounds its component's total selected demand by the component capacity. Summation gives the complete fractional Hall inequalities, hence a feasible flow. Equivalently, earliest-deadline-first (EDF), using the true natural deadline rather than only absolute e, is complete: in any feasible assignment, if capacity at a current row was used by a later-deadline available job while an earlier-deadline job had work assigned later, swapping equal amounts respects release/deadline constraints and improves its agreement with EDF. Iterating proves a feasible schedule can be converted into EDF. Partial dyadic work is allowed.

Given the true backward states and labels, path construction and the capacities require O(n) total visited vertices after building sparse row/slot lookup and first-vacancy indices; each one-gap continuation uses a distinct point. The exact EDF test needs an event queue ordered by release and a min-heap by natural deadline, O(n log n) operations. Empty rows need only be represented when a job can end there (the first empty successor always terminates); all other empty row capacity is irrelevant because no job interval reaches it. This complexity is postprocessing, not the separate cost of extracting the actual geometric ranks/states. The independent replay also brute-checks every interval for its small controls, rather than trusting EDF alone.

## 3. Explicit actual 11-point Hall obstruction with tight zero anchors

Take the following GP points in increasing x:

    (0,1977),(4,1501),(8,1397),(12,490),(16,581),(18,1783),
    (19,11613),(20,206),(24,2010),(28,100000),(32,10000000).

Legal labels:

    E=(1,1,2,2,3,3,4,3,4,5,5)
    t=(1,1,2,1,2,3,4,1,1,1,1)
    D=5; F_i=D+t_i-E_i.

True backward states (recomputed from integer determinants and recurrence):

    lambda=(0,0,0,1,1,1,1,2,3,4,5)
    e=(0,1,2,1,2,3,4,2,3,4,5).

Every nonempty regular row y=0,...,4 contains a tight offset-zero point. All cup/cap rank and pair inequalities hold and there is no four-cap.

Row zero contains exactly two bonuses: offset one 1/4 and offset two 1/8. The first transfers to row-one offset-zero tight one-gap point; its natural deadline is row one. The second transfers to row-one offset-one tight one-gap and then row-two offset-zero tight one-gap; deadline row two. Row-zero slack is 1/8; row-one has one-gap slots zero and one, plus nonexact baseline-saturated offset-two fee-three and offset-three fee-four points. Its slack is 1/16. In interval [0,1] the first job alone demands 1/4>1/8+1/16=3/16, a strict Hall obstruction of 1/16. No possible prepayments, EDF order, or redistribution within allowable intervals can overcome this. The actual total stock mass is 67/16=4.1875<6=D+1. Thus the **ledger model** fails as a universal method, not the weighted equality conjecture.

This shows that some zero-offset head debt must be allowed to be paid after its natural column deadline. Full-transfer-only failure was previously known; this larger real fixture defeats even the optimal fractional interval scheduler.

## 4. Exact controls

The native-compatible verify.js recomputes all determinant signs, cup/cap endpoint ranks, legal conditions, full backward states and job intervals. It uses exact integer scaled dyadic amounts. It independently evaluates all interval inequalities and runs EDF; both decisions must match. Across 2,881 GP/no4cap integer random stocks and three fee/label modes plus four fixtures (8,647 tables, maximum fee 12), there are 3,095 jobs, 3,106 disjoint path visits and 31,810 interval checks. Hall and EDF both certify 8,645 tables and reject two (the earlier no-anchor fixture and the new true eleven-point obstruction). Of 1,684 tables with tight offset-zero anchors in every nonempty regular row, 1,683 pass and exactly the explicit eleven-point fixture fails. These are exact controls, not a prevalence claim. verified.json gives all coordinates, ranks' state outputs, exact capacities and witnesses. Run `node verify.js` independently.
