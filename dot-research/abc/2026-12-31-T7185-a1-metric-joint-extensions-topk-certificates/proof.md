# A1 — Exact joint metric score completions and weighted top-k read certificates

## Scope and prior art

This packet concerns a finite **known genuine distance matrix** for distinct labelled stock points, an unknown query allowed to be any extension of that metric (including coincidence with a stock point), and queries that reveal a genuine distance to one chosen stock point. Initial per-point closed finite nonnegative score intervals may be present and are assumed jointly feasible. Retrieval can be restricted to a fixed nonempty eligible set F, although probes may include other stock points. The output order is increasing distance, then a fixed unique label order. The statements are not lower bounds for a fixed Euclidean query domain, where additional geometric constraints can improve certification, nor for floating-point cosine scores without a safe metric adapter.

Important existing work: Magnus Lie Hetland, *Optimal Metric Search Is Equivalent to the Minimum Dominating Set Problem*, 21 Aug 2020, [arXiv:2008.09607](https://arxiv.org/abs/2008.09607), especially Section 2, Lemma 1 and Corollary 2 on sharp pivot bounds, and Section 3, Proposition 1 on offline range certificates as directed domination. It establishes the general pivoting baseline and considers kNN and range distinctions. Do not count this prior theorem as new. The present self-contained refinement gives the exact projection of the entire interval-constrained one-point extension polytope, exact pair extremum with deterministic ties, and **weighted filtered scored-output** (including indirect inference of scores) and sorted-ID-only offline certificate contracts. It includes independent exact controls. The earlier A1 Katětov coordinate-closure packet gives the single-coordinate bound; here the arbitrary jointly assigned subset and ranked contracts are explicit.

## 1. Feasible real completions and the joint extension theorem

Let d_ij be the true stock metric. Define a feasible distance vector f by l_i≤f_i≤u_i, f_i≥0, and for all i,j
 |f_i−f_j|≤d_ij≤f_i+f_j.
These are exactly the triangle conditions for adjoining a query with distances f_i. If one f_i=0, identify the new query with that existing stock point; the constraints force f_j=d_ij. Thus no unrealizable pseudometric query is required. Distinct stock points are the primary model.

Put
 U_i=min_j(u_j+d_ij),
 L_i=max(0, max_j(l_j−d_ij), max_j(d_ij−u_j)).
Every feasible f lies in these intervals by triangle inequality. U itself is feasible: it is 1-Lipschitz as the minimum of 1-Lipschitz distance functions, U_i≤u_i, and U dominates any feasible f, hence U_i≥l_i and U_i+U_j≥d_ij.

**Joint extension.** For any subset A of stock points, an assignment z_a (a∈A) extends to a feasible distance vector if and only if each z_a∈[L_a,U_a] and the pair conditions |z_a−z_b|≤d_ab≤z_a+z_b hold on A. Necessity follows immediately. For sufficiency use the constructive envelope
 V_i=min(U_i, min_{a∈A}(z_a+d_ai)).
(The inner minimum over an empty set yields no extra term.) The envelope is 1-Lipschitz. It agrees with the prescribed z_a because U_a≥z_a, the a term equals z_a and all other terms are ≥z_a by pair Lipschitz. Also V_i≥l_i: each z_a≥L_a≥l_i−d_ai, while U_i≥l_i. Obviously V_i≤u_i.

It remains to check sums V_i+V_j≥d_ij. If both minima arise from U, use its feasibility. If they arise from assigned a and b, then
 z_a+d_ai+z_b+d_bj≥d_ab+d_ai+d_bj≥d_ij,
also for a=b since z_a≥0. For a mixed minimum choose e.g. z_a+d_ai and U_j. By the definition of L_a,
 d_aj−U_j = max_t(d_aj−u_t−d_jt)≤max_t(d_at−u_t)≤L_a≤z_a.
Hence z_a+d_ai+U_j≥d_aj+d_ai≥d_ij. All cases are covered. This proves the joint extension.

Taking a single assigned i with z_i=L_i proves exact attainment of that lower value. The full U is already feasible, so both endpoints are tight. More strongly, **there are no extra higher-arity projection constraints** beyond these individual tight intervals and the assigned subset's own triangles.

After probes S reveal actual values f_a, replace the respective intervals by singleton values and obtain exact updated bounds
 U_i^S=min(U_i,min_{a∈S}(f_a+d_ai)),
 L_i^S=max(L_i,max_{a∈S}|f_a−d_ai|).
The probes strengthen initial intervals because actual values were feasible. These formulas include all pair/remaining-coordinate metric implications; they do not require an iterative tightening. All endpoint arguments are closed and work at zero.

## 2. Pairwise exact maximum difference and tie-aware ordering

For distinct i,j the largest feasible f_i−f_j equals
 min(d_ij, U_i−L_j).
It is bounded above by both terms. The chosen value is attainable by setting z_i=U_i and
 z_j=max(L_j, U_i−d_ij, d_ij−U_i).
Here d_ij−U_i≤L_j by the mixed-bound inequality proved above, so z_j=max(L_j,U_i−d_ij) and the claimed difference follows. Also z_j≤U_j because U itself satisfies the pair constraints and L_j≤U_j, and z_j≤U_i+d_ij because any feasible vector has f_j≤f_i+d_ij≤U_i+d_ij and L_j is a lower bound. The pair is therefore feasible and the joint extension theorem gives a full completion. The same calculation applies after reads.

Since d_ij>0, the sign of the maximum difference is the sign of U_i−L_j. In particular the ordered key K_i=(f_i,id_i) strictly precedes K_j for every feasible completion exactly when (U_i,id_i)<(L_j,id_j) in lexicographic order. Equality of distance endpoints is safe only in the correct label order. This agrees with a comparison of tight intervals despite the correlations among all actual distances. It does not say all independent choices of distances are jointly possible.

If labelled stock points have zero mutual distance, quotient by the zero-distance classes: their distances always coincide and within-class order is the label order. All assertions here use distinct geometric points (or after quotienting), not a spurious strict d>0 for coincident rows.

## 3. Minimum weighted exact scored-output certificate is SET COVER

Consider a fixed actual feasible query f. Let W=(w_1,…,w_k), 1≤k≤|F|, be the exact selected eligible labels in increasing lexicographic distance order, and let Θ=(f_{w_k},id_{w_k}). In this **offline certificate** problem, the actual f, the candidate probes, and their nonnegative costs are known to the analyst. A read subset S is a valid certificate if all feasible extensions consistent with the reads have exactly this ordered output with exactly these k distances. This is not an online policy calculation that assumes unread distances already known; it measures the achievable instance-specific certificate.

Necessary and sufficient conditions:
 (i) for every w∈W, L_w^S=U_w^S=f_w;
 (ii) for every eligible loser i∈F\W, (L_i^S,id_i)>Θ lexicographically.
Sufficiency is immediate. For necessity of (i), if a winner's feasible endpoint differs from f_w, the proven endpoint attainment gives another admissible completion; it either changes the selected IDs, their order, or an explicitly returned distance. For (ii), provided (i) holds, a lower endpoint permitting the loser to precede the kth winner is also attained by a feasible completion with the winner scores fixed, so the output changes. Thus these conditions are exact.

Construct the following finite demand set:
 - one lower demand for each winner w whose initial L_w<f_w;
 - one upper demand for each winner w whose initial U_w>f_w;
 - one exclusion demand for every loser i with (L_i,id_i) not already greater than Θ.
For every allowed probe a, make one set with its prescribed cost. It contains lower demand w when |f_a−d_aw|=f_w; upper demand w when f_a+d_aw=f_w; exclusion demand i when (|f_a−d_ai|,id_i)>Θ. The formulas in Section 1 show that a selection of sets covers ALL demands exactly when the corresponding reads satisfy (i)-(ii). For example, a lower demand cannot be met by a combination of individually inadequate probes: the updated lower endpoint is the maximum of finitely many supplied functions. An analogous statement holds for upper demands and exclusions. Demand already satisfied initially need not be covered. This proves an exact cost-preserving weighted set-cover characterization for the scored top-k certificate, with at most 2k+(|F|−k) demands.

If winner distances were already known, only exclusion demands remain, closely matching the prior range elimination graph. A probe may be a filtered-out label. Reading winner w itself satisfies both its own lower and upper demands, but unlike independent intervals, an unread winner can have its score inferred exactly by other metric probes. No claim of a polynomial universal optimal online policy or any production index performance follows.

## 4. Ordered-ID-only certificate: paired witnesses

If output requires only the sorted top-k labels, not the distances, the necessary-and-sufficient comparison list consists of:
 (w_t,w_{t+1}) for 1≤t<k, and (w_k,i) for all eligible losers i.
Necessity follows because if any such ordered pair can reverse, the given output is wrong. Sufficiency follows by transitivity. Section 2 converts each comparison (i,j) exactly into (U_i^S,id_i)<(L_j^S,id_j).

For an exact offline combinatorial characterization, introduce one free base witness '*' with upper value U_i or lower value L_j, respectively. For each allowed probe a use an upper witness f_a+d_ai at i and a lower witness |f_a−d_aj| at j. A comparison is witnessed if at least one pair (a,b) of available upper/lower witnesses has
 (upper_a(i),id_i)<(lower_b(j),id_j).
The two witnesses may coincide or be the free base. Finite minima and maxima in Section 1 prove equivalence. An admissible read subset exactly satisfies every comparison by including both entries of at least one allowed witness pair for that comparison (free base always available). Thus the ordered-ID contract has an exact paired-witness selection characterization, not generally a unary covering test over comparisons. No need to declare an approximate solver.

### Two explicit distinct mechanisms

A. **Strict two-read rank synergy, even with data on a line**. Four labelled stock coordinates x=(0,8,1,9) with ordinary line metric, actual query distances f=(5,6,4,7). The f vector satisfies all triangles so it is realized by an ordinary one-point extension of this line stock's metric. We do NOT assert the hidden query is on that line. Eligible labels are 0,1, k=1, initial intervals [0,16]. After reading only label 2, U_0=5 but L_1=3. After solely reading 3, U_0=16 and L_1=6. Solely reading eligible 0 or 1 also fails to establish the comparison. Reading both filtered-out anchors 2 and 3 gives U_0=5<L_1=6 and certifies label 0 without its exact returned score. With probe costs (4,4,1,1), optimal ID certificate cost is 2. This is a genuine pair synergy: no individual probe certifies the comparison.

B. **Scored winner inferred without reading it**, actual line query. Stock coordinates (0,6,−1,1), query at −2, thus f=(2,8,1,3), eligible 0,1, k=1, initial [0,10]. Read only anchors 2 and 3: the upper bound of row 0 is 2 from anchor 2, and its lower bound is 2 from anchor 3. The loser's lower bound ≥6 excludes it. Hence label 0 and its exact score 2 are both forced, despite no direct read of it. With probe costs (10,10,1,1) the optimal scored certificate cost is 2. A zero-distance filtered-out anchor can even determine all scores by a single read: stock (0,3,7), query 3, eligible 0,2 and k=1.

## 5. Replay and limits

The replay generates finite exact integer metrics by shortest paths on connected weighted stocks with an extra actual query point. Initial integer intervals enclose its true distances; all stock coordinates are distinct metric points. It exhaustively enumerates integer completions, and checks exact tight endpoint/difference attainment, arbitrary assigned subset extension, and all candidate read subsets against both scored-output and ordered-ID conditions and weighted costs. Integer endpoints and the explicit extension formulas justify that these finite controls test the closed continuous extrema, while the mathematical proof covers all real metrics and intervals. Three independent constructed mechanism controls above are included. Counts in data.json: 183 banks, 20,059 complete vectors, 72,809 projected assignments, 3,272 read subsets, 63,736 pair extrema, 55 actual-tie banks, 156 read subsets admitting a still-unread previously nonsingleton winner inferred exactly. The replay's result is not a production benchmark.

The score-reading model grants complete exact stock-stock distances as given; materializing them can cost quadratic storage. Compact metric indexes that know only conservative bounds may lose exactness of these offline characterizations. Conversely, fixed coordinate domains or score relations may tighten them. No product changes, no general complexity-class implication, no assertion that the prior pivoting literature is novel.
