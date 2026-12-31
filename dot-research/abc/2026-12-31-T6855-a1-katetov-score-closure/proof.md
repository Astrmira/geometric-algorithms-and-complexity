# A1: tight coordinate closure for metric-correlated scores, exact certificate characterization and an unbounded greedy-read gap even in doubling metrics

## 1. Model and distinction

The previous exact interval-score read optimality theorem assumes independent feasible scores inside their supplied intervals. True opaque metric query distances need not have that independence: if one actual query score is read, triangle inequalities constrain all the rest. This package characterizes exactly the coordinate uncertainty in the **all possible one-point metric extensions** of a fixed finite data metric, derives an exact scored-output certificate criterion for any set of read labels, and gives a strong obstruction to transferring the independent interval greedy optimum into this correlated model.

Let P={p_1,...,p_n} have known genuine finite data metric d_ij. Let f_i=d(q,p_i) be the score of an unknown opaque query allowed to be a point of ANY metric extension of P, including an original stock point. Exact metric extension conditions are
    f_i≥0,   |f_i−f_j|≤d_ij≤f_i+f_j.
If one f_i=0, these conditions force f_j=d_ij for every j; q is identified with p_i, not introduced as a distinct zero-distance label. In the usual terminology such vectors are Katětov functions (one-point metric extensions). If q must lie in a smaller known ambient space, e.g. an actual coordinate-visible Euclidean space, its feasible score functions can be fewer; our exact extrema then give valid outer bounds rather than necessarily attainable alternatives within that ambient space.

Suppose given genuine closed nonnegative score bounds l_i≤f_i≤u_i (with l_i≤u_i), and at least one feasible completion unless checking feasibility explicitly. A known score is represented by l_i=u_i. The bounds and actual score comparisons are real metric quantities, not an assumed exact f32 similarity implementation. No actual product code or input vector kernel is changed.

## 2. Exact upper vector and individually attainable lower endpoints

Define
    U_i*=min_j (u_j+d_ij),
    L_i*=max(0, max_j(l_j−d_ij), max_j(d_ij−u_j)).        (1)
Then U_i* is the exact greatest feasible value of the ith coordinate, and all coordinates attain their maxima simultaneously in the same feasible vector U*. Each L_i* is the exact least feasible value of coordinate i and is individually attained by a genuine feasible vector (different i may require different minimizing completions). Thus these are the tight coordinate bounds induced by ALL metric constraints and input intervals, not just one pass of informal triangle tightening.

**Upper.** For every feasible f, the Lipschitz inequality gives f_i≤u_j+d_ij for every j, so f≤U* coordinatewise. The min of the functions u_j+d_ij is 1-Lipschitz on P: for each i,k each of those functions at i is at most its value at k plus d_ik, hence their minimum is too; reverse the pair for the other direction. Also U_i*≤u_i by j=i. Given any feasible f, U_i*≥f_i≥l_i and U_i*+U_j*≥f_i+f_j≥d_ij. So U* itself is feasible. This also yields an exact initial feasibility test even without a promised completion: construct U*, check U_i*≥l_i and U_i*+U_j*≥d_ij for every pair (nonnegativity and Lipschitz hold automatically since all u_i≥0), and if satisfied use U* as feasible completion; otherwise no completion exists.

**Lower necessity.** Every feasible f_i≥0, f_i≥l_j−d_ij by Lipschitz, and f_i≥d_ij−u_j by the metric sum inequality. Thus L_i*≤f_i and in particular L_i*≤U_i*. We can also express its last term in relation to the exact upper vector:
    max_j(d_ij−U_j*) = max_j max_s(d_ij−u_s−d_js)
                     = max_s(d_is−u_s).
The inequality ≤ uses triangle d_ij≤d_is+d_sj; equality is achieved in the max by j=s.

**Lower attainability.** Fix i and set z=L_i*. Define an actual candidate score vector
    V_j=min(U_j*, z+d_ij).                               (2)
It is 1-Lipschitz (minimum of the two 1-Lipschitz functions); V_j≤u_j; V_j≥l_j because both U_j*≥l_j and z≥l_j−d_ij. Nonnegativity is immediate. To check V_j+V_k≥d_jk, expand the minimum into its four possible pairs:
* U_j*+U_k*≥d_jk by the feasible upper vector;
* 2z+d_ij+d_ik≥d_jk by triangle and z≥0;
* U_j*+z+d_ik≥d_ij+d_ik≥d_jk since z≥d_ij−U_j*, as proved by the equivalent max bound;
* the other mixed pair symmetrically.
Thus V is a genuine metric-compatible completion in the original score intervals. At coordinate i its value is min(U_i*,z)=z, attaining the required lower endpoint. This shows exact extrema even in the presence of correlated triangle constraints. It also handles zero score: (2) then forces identification with the corresponding stock point automatically.

All operations use the true stock distances and scalar bounds only. Evaluation of (1) costs O(n²) arithmetic/index work if those pair distances are available (or O(n²) stock-distance evaluations otherwise); no claim that a sparse approximate ANN index already stores all exact pair distances is made.

## 3. One acquired actual anchor score gives an exact no-iteration update

Suppose true score f_a=s is read at a stock label a. Replace just its original interval endpoints by l_a=u_a=s and recompute (1). Because l_a≤s≤u_a, its lower contributions only increase and its upper contribution only decreases. Formula (1) simplifies the new exact tight coordinate bounds simultaneously for every i:
    U_i^new = min(U_i*, s+d_ia),
    L_i^new = max(L_i*, s−d_ia, d_ia−s)
             = max(L_i*, |s−d_ia|).                    (3)
No additional iterative triangle propagation is needed. This update is an EXACT coordinate closure in the metric-extension model, not merely valid but possibly loose triangle intervals. Repeated discovered actual scores use the same direct update inductively. It is O(n) arithmetic if the anchor's exact distances to all stock labels are supplied. The underlying score constraints remain correlated notwithstanding these exact marginal bounds.

For an optional approximate graph integration, if the preprocessed stock-pair oracle gives only a guaranteed interval [a_ia,b_ia] containing d_ia, then the following weaker direct update remains sound using those stored certificates and no new query scores:
    U_i←min(U_i,s+b_ia),
    L_i←max(L_i,0,s−b_ia,a_ia−s).
This follows from the ordinary triangle inequalities for every actual d_ia in its interval. It is not asserted to produce the exact coordinate extrema unless the true pair distance is known. It may help tighten a loser's optimistic score bounds after an exact read, but there is metadata/stock-distance-oracle work and no universal adaptive-read benefit.

## 4. Exact scored top-k certificates in the metric-correlated model

Use distance-minimization keys (f_i,ID_i), lexicographic with distinct IDs, and require the exact returned scores as well as labels. Let W be the true k winning labels in the considered eligible universe and θ=(f_t,ID_t) the kth key (clamp k to eligible size). Read some set A of actual stock scores from the one query, then compute its tight metric coordinate intervals (1) or equivalently (3). The read set is an exact **certificate** (all metric-compatible completions yield the same scored ordered answer) iff:

1. for every i∈W, L_i=U_i=f_i;
2. for every eligible i∉W, (L_i,ID_i)≥θ.

Sufficiency holds because every winning score is fixed and every eligible loser has actual key no better than its lower key. For necessity of 1, if a true winner coordinate is not fixed, its exact min or max is attainable by an alternative metric-compatible completion, by §2. The answer then either changes winners/order or changes a score which must be output. This argument needs exact scored output; an ID-only query may differ. If 1 holds but a losing label violates 2, its tight lower value is attained by some genuine metric completion (possibly changing other loser scores). The winning scores stay fixed by 1, and this new losing key strictly beats θ, so the correct answer changes. This gives an exact certificate criterion; it does not require independent possible score variation. Equality in the lexicographic key handles numeric ties and smaller IDs appropriately.

There is also a finite exact **offline read requirement-cover characterization**, without solving an adaptive optimum. For a fixed true completion f, initialize tight intervals L*,U*. A winner missing its true lower endpoint needs a read anchor a with |f_a−d_ia|=f_i; a winner missing its upper endpoint needs a read anchor a with f_a+d_ia=f_i. If a bound is already equal to f_i, no corresponding requirement is necessary. An eligible loser i with optimistic lower key initially better than θ needs an anchor a with
    (|f_a−d_ia|,ID_i)≥θ.
The update (3) makes these requirements individually exact: a maximum lower or minimum upper reaches its required true bound iff at least one read anchor supplies it (or it was already supplied initially). A read of i itself trivially supplies its score. Thus the exact certificate condition is that the acquired anchors cover all these missing-bound requirements. This is a mathematical characterization of legal read-certificate sets in a finite known truth, not a claimed efficient optimal adaptive algorithm or general complexity-theoretic result. One may restrict allowable anchors as needed (e.g. to eligible labels, with other already known proxy scores encoded as initial singleton bounds).

Unlike independent-score intervals, one read may cover requirements of many other labels. The earlier theorem that the optimistic-key scan reads exactly its independent-model mandatory set therefore cannot be transplanted as a metric optimality theorem, even if marginal intervals are now tightened exactly after every read.

## 5. Sharp counterexample to such a transplanted greedy optimum, at bounded doubling dimension

For arbitrary n≥2, construct a genuine ultrametric stock with label IDs 0,...,n−1 and heights
    h_0=2^(n−2), h_1=2^(n−3), ..., h_(n−2)=1, h_(n−1)=0.
For distinct data labels set d(i,j)=max(h_i,h_j); d(i,i)=0. This satisfies the ultrametric triangle inequality. Let opaque query q be the actual stock point p_(n−1), so true scores f_i=h_i; the query's identity is not separately supplied to the score algorithm. The initial real score interval of every label is [0,h_0], feasible, and exact closure leaves all lower endpoints at 0 and all upper endpoints h_0. Request exact scored top-1.

Consider the natural greedy optimistic-minimum algorithm that always queries the unresolved smallest key (tight lower bound,ID), updating exact metric closure by (3) after each read. While any far labels remain and the zero label hasn't been read, every previously read label a has greater height than every remaining one i. Thus d(a,i)=h_a=f_a and its contribution |f_a−d(a,i)| is zero; all unread lower endpoints stay 0 (even under exact global metric closure). Their upper endpoints stay positive: each observed anchor contributes 2h_a>0. They remain unresolved. Fixed IDs put the next farthest unread label ahead of the true zero winner. Every read so far revealed a strictly positive score, so there is still an unread optimistic zero threatening the exact result. Greedy therefore reads all n labels, in order 0,1,...,n−1, including the true zero query label last.

By contrast reading just the last label's actual zero score forces EVERY other score exactly from triangle: formula (3) gives equal lower and upper d(i,n−1)=h_i. One read is a correct scored-top1 certificate and zero reads are not, since the initial intervals permit other query extensions/winners and do not determine any zero score. Hence this natural metric-closed optimistic policy can be a factor n worse than the optimal independent-of-policy read certificate on a fixed truth. This is an actual metric extension counterexample, not an arbitrary inconsistent interval table. It does not contradict the independent-score read-set theorem, which explicitly allows independent interval completions. Nor does it describe the earlier arbitrary-start ANN-seeded pipeline, where finding the true zero seed may already solve the query.

The data stock has doubling constant at most 2, even though n and aspect grow: a nontrivial closed ball of radius R contains precisely the height prefix with h≤R (a ball centered at a height>R is just that singleton). The radius-R/2 ball about the height-zero point covers all labels with h≤R/2; there is at most one power-of-two positive height in (R/2,R]. Cover that single remaining label by its own radius-R/2 ball. Singleton balls are trivial. This argument works with exact closed radius endpoints and uses only centers in the stock. Thus this obstruction does not require unbounded intrinsic doubling dimension. The cardinality expansion constant, on the other hand, is NOT bounded in general: for a far positive-height center its small ball may be a singleton and doubling the radius may include a large lower-height prefix. This separation is intentional.

## 6. Independent exhaustive finite controls

All finite closure/certificate controls use explicit true integer line, tree, cycle and equilateral stocks. Enumerate ALL integral feasible opaque metric score vectors in a finite bounded box, then exact interval constraints and observed values. Since all constructed extrema (1),(2) are integral for these data, the enumeration independently tests the actual coordinate extrema and attained alternatives, not only procedural consistency. Three 3-point banks exhaust every closed interval family with endpoints in their fixed range; two 4-point banks use deterministic interval-family controls. For feasible families the replay tests simultaneous upper feasibility and every individual lower-attaining vector, reads every possible single anchor in selected true controls, and compares both exact marginal formulas and direct update (3) with all independently retained feasible score vectors. For selected true completions and all k, exhaust every read subset, test all consistent alternative completions for equality of exact scored order, and compare to both the criterion of §4 and its offline requirement-cover characterization.

Five true metric banks, 47,474 interval families (34,653 feasible, 12,821 infeasible, all exact), 108,017 coordinate extrema/lower-attaining controls, 128,293 direct-read closure checks, 354,808 actual read-subset certificate and cover-characterization controls against 1,470,558 alternative completion trials. All pass. Separately the power-of-two ultrametric chain adversary n=2,4,8,16,32,64 uses true BigInt distances including huge aspect, explicitly verifies the full greedy order and one zero-read certificate, and checks closed ball doubling covers at the tested scale states. 126 greedy reads summed over the banks, 126 one-read score-closure checks and 10,794 actual doubling-ball controls. These validate the exact metric model, not empirical vector-query performance, and do not purport to solve the general optimal adaptive metric-read policy.

Files: proof.md, replay.js, data.json.
