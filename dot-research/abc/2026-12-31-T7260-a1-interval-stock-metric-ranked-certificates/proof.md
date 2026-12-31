# A1 — Exact score and ranked-read certificates with interval-valued stock distances

## Scope

This extends the exact metric-oracle certificate of A1-metric-joint-extensions-ranked-certificates to a different, explicitly unknown-stock-metric model. A compact metadata table may hold conservative lower/upper bounds for stock distances rather than a true complete distance matrix. We consider **all metrics and external query extensions compatible with those stored bounds**. This is a robustness/information model: a certificate valid for all completions is safe for the actual stock metric if its bounds are valid. Necessity applies only to this uncertainty model, not when additional fixed Euclidean coordinates or other true constraints are known. No assertion about production floating-point cosine semantics or performance is made.

Let n distinct stock labels have symmetric finite distance bounds A_ij≤B_ij, zero on the diagonal and 0<A_ij≤B_ij off the diagonal. Assume a true stock metric consistent with the bounds exists. (If zero lower bounds are used in a broader implementation, the analogous statements hold as pseudometrics with zero-distance quotient; the primary proof keeps stock points distinct.) For an unknown query x (possibly coinciding with a stock point), genuine score distances f_i≥0 also have optional finite closed prior intervals l_i≤f_i≤u_i, assumed jointly feasible. The desired ranking sorts increasing distance and then a fixed unique ID. Eligible labels can be a subset F; probes may include outside labels.

## 1. Close the uncertain stock metadata

Let D_ij be all-pairs shortest-path distances in the complete weighted graph with upper bounds B_ij as edge weights. D is a genuine metric. It is the largest possible metric consistent with the upper bounds: any allowed metric d≤B and the triangle inequalities imply d≤D. Feasibility implies A≤D, so D itself meets the lower bounds and is an admissible stock metric.

Define a second symmetric stock matrix
 M_ab=max(0, max_{j,k}(A_jk−D_aj−D_bk)).
It has diagonal zero, A_ab≤M_ab≤D_ab by triangle inequality and A≤D. It is not asserted to be a metric. It is 1-Lipschitz in each argument relative to D, since each maximized term and the constant zero have that property.

**Exact feasible score projection.** Scores f occur in some stock+query metric consistent with the metadata exactly when they meet prior intervals and
 |f_a−f_b|≤D_ab,   f_a+f_b≥M_ab  for all a,b.
Necessity: actual triangle inequalities imply the first using d≤D and f_j+f_k≥A_jk. Moreover |f_a−f_j|≤D_aj and |f_b−f_k|≤D_bk imply the second by maximization.

Sufficiency: construct an ordinary augmented graph with stock-stock edges D_ij and query-stock edges f_i. Its shortest-path distances yield query distance exactly f_i because every trip via a different stock label is at least f_i by Lipschitz. Its stock distances are exactly
 d'_ij=min(D_ij,f_i+f_j).
Indeed a shortest path either bypasses the query (at least D_ij) or goes through it (at least f_i+f_j); both candidate lengths can be attained by direct edges (for diagonal zero use D_ii=0). They meet A_ij≤d'_ij≤B_ij, since D≥A and f_i+f_j≥M_ij≥A_ij. Distinct stock distances stay positive. If f_i=0 for a stock point, identify the fresh query with that point, yielding a genuine metric. This establishes an actual full metric completion, not merely isolated score inequalities.

## 2. Coordinate closure and arbitrary joint assignments

Define
 U_i=min_j(u_j+D_ij),
 L_i=max(0, max_j(l_j−D_ij), max_j(M_ij−U_j)).
Every feasible score satisfies L_i≤f_i≤U_i. The vector U itself is feasible: it is nonnegative, D-Lipschitz, lies below u and dominates some feasible f by the upper formula, so meets the lower intervals and all M sum bounds.

For a subset S and assigned values z_a, the following conditions are necessary and sufficient to extend to a full feasible score:
 z_a∈[L_a,U_a] for a∈S,
 |z_a−z_b|≤D_ab and z_a+z_b≥M_ab for a,b∈S.
For sufficiency use
 V_i=min(U_i, min_{a∈S}(z_a+D_ai)).
This is D-Lipschitz, nonnegative, meets both old intervals and prescribed coordinates exactly by the same elementary arguments as for a true fixed metric. For clarity, the lower interval follows z_a≥l_i−D_ai; equality at assigned a follows the prescribed Lipschitz and z_a≤U_a. The sum tests are checked by the minimum types. Both U terms work by its feasibility. Mixed z_a+D_ai and U_j satisfy M_ij because z_a≥M_aj−U_j and M_ij≤M_aj+D_ai. Both assigned a,b terms satisfy it because M_ij≤M_ab+D_ai+D_bj by the separate Lipschitz property, also for a=b since M_aa=0. The exact score projection in Section 1 then supplies a full stock+query metric. This is a joint extension theorem for all finite subsets, not just independent intervals.

In particular the lower endpoint L_i is attained by taking S={i}, z_i=L_i, and upper endpoint U_i by U itself.

After actual reads S reveal f_a, the exact tightened upper and lower endpoints are
 U_i^S=min(U_i,min_{a∈S}(f_a+D_ai)),
 L_i^S=max(L_i,max_{a∈S}(f_a−D_ai),max_{a∈S}(M_ia−f_a)).
Derive this by replacing the prior intervals of each read coordinate by its singleton. Upper closure immediately gives the first expression. The lower interval-propagation term adds f_a−D_ai; the lower sum term using tightened U adds M_ij−f_a−D_aj. Its maximum over j is M_ia−f_a, because separate Lipschitz gives the upper bound and j=a attains equality. Thus the formulas are exact, and no repeated propagation is needed once D,M are available.

## 3. Exact pair maximization and ranked-output certificates

For distinct stock labels i,j after any readings (write current U,L for simplicity),
 max feasible (f_i−f_j) = min(D_ij,U_i−L_j).
The upper bound is immediate. Choose z_i=U_i and z_j=max(L_j,U_i−D_ij). We have z_j≤U_j by U Lipschitz, z_j≤U_i+D_ij from feasibility, and z_j≥M_ij−U_i since L_j has the mixed-sum lower term. The pair assignment is therefore feasible and the joint extension theorem supplies a full completion. Its difference is the stated bound. Since D_ij>0, this implies that i precedes j under **every** completion exactly when the lexicographic key (U_i,id_i)<(L_j,id_j). Equality must honor the fixed ID.

The previous exact ranked-read certificate now transfers verbatim with these new endpoint contributions. For an offline fixed actual query and true scored winner list W of length k, cutoff Θ=(f_{w_k},id_{w_k}), a read set S is a scored-output certificate iff every winner's two tight endpoints equal its actual f_i and every loser's lower key exceeds Θ strictly. Sufficiency is direct; necessity follows by actual endpoint attainment using metric completions. For every winner whose lower or upper endpoint was initially not fixed to its actual value, introduce a respective lower or upper demand; every not-already-excluded loser introduces an exclusion demand. Probe a supplies the lower witness
 b_a(i)=max(f_a−D_ia, M_ia−f_a)
and upper witness t_a(i)=f_a+D_ia.
The updated lower endpoint is max of the old and all b witnesses, and upper min of old and t witnesses. A probe covers a lower demand of winner i iff b_a(i)=f_i, an upper demand iff t_a(i)=f_i, and an exclusion demand iff (b_a(i),id_i)>Θ. Choosing valid minimum-cost probes is exactly the resulting weighted set-cover certificate for scored output. It does not compute the best online strategy using unknown scores as known. Sorted-ID-only certificates are precisely the list of adjacent winner comparisons and kth-to-loser comparisons, each certified by a pair of upper/lower witnesses (old endpoints free), as in the fixed-metric certificate proof. Thus there is an exact, tie-aware offline witness characterization even with uncertain stock metadata.

Actual fixed stock distances are the special case A=B=d: D=M=d, and b_a(i)=|f_a−d_ia|. When only upper estimates are known, treating their closure D as the true distance in an absolute-pivot formula is UNSAFE. Here D is valid as a Lipschitz upper bound only; the sum lower bound must be M.

## 4. Explicit mechanisms and replay

Derived lower example: three stock labels with upper bounds
 D=B=((0,2,5),(2,0,4),(5,4,0))
and lower bounds A_01=A_12=1,A_02=5. The closed lower matrix M has M_12=3, stronger than A_12=1, forced by A_02−D_10. This nontrivial constraint is accounted for automatically by the joint projection formula. The bounds genuinely admit a stock metric.

Unsafe-upper-as-true example: two stock points with possible distance in [1,10] and a probe revealing f_0=2. Prior f_1∈[0,10]. The actual model permits f_1=0 by choosing stock distance 2 and query at point 1. Using closed upper D_01=10 as if it were an exact stock distance would falsely infer f_1≥|10−2|=8. Our exact metadata lower is zero, correctly avoiding that exclusion.

The replay enumerates all integer stock-metric completions in independently generated finite tables of positive integer pair bounds (2–4 labels), and all integer query score vectors with their own intervals for each stock metric. It compares their union with the closed score projection, checks explicit d'=min(D,f_i+f_j) completion for every resulting vector, all subset assignment projections and reconstruction envelopes, all read subsets and exact endpoint/difference attainment, and both ranked-output certificate conditions. Because all given bounds and calculations are integral, the continuous extrema and constructions in the proof have integer witnesses when appropriate; the replay is an independent finite check, not a replacement for those continuous quantifiers. It includes the two explicit examples above.

Counts: 142 banks, 7,484 stock-metric completions, 150,899 full query extensions across stocks, 4,140 distinct score-vector completions, 14,333 subset assignments, 1,444 read subsets, 18,640 pair extrema, 1,444 certificate checks per output contract. Positive score lower bounds, zero query scores (identified stock), mixed interval uncertainty and deterministic label ties are covered.

## 5. Limitations and intended bridge

If pair metadata is a sparse spanner or quantized distance table, rigorous upper and lower stock bounds can be extracted; this construction remains safe once finite connected upper bounds and compatible lower bounds are supplied. Missing pairs may use known global bounds (or a separate zero-distance quotient convention). Computing and storing all D,M matrices can be quadratic or cost cubic arithmetic. This packet does not claim such preprocessing is compact, nor that a lazy implementation with sublinear probe overhead is already established. Additional Euclidean coordinate constraints can only tighten the actual feasible query set, and this relaxed metric-completion necessity cannot be attributed to the coordinate-constrained model. Prior sharp metric pivoting belongs to Hetland, arXiv:2008.09607 (2020); the new explicit interval-stock closure, completion and witness adaptation here is separate. No product changes or benchmark.
