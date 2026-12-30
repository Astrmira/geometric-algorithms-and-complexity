# Actual bipartite private OR-exact-one row regions: exact physical L1 projection, compact cut/path menu inequalities, robust unique-boundary recourse, and fixed N40320 paired-region real-alias stall

**Scope.** This is a genuine arbitrary-physical-word local-to-global method, not an assumption of exact parity, repeated lift word, or hidden source. It is conditional on mechanically verified private bipartite regions. Global exterior optimization need not be easy. We prove an exact local objective oracle and a boundary menu characterization, then report a fixed hard-stock exact real-alias negative diagnostic. No fixed-gap certificate for that stock, no NP inclusion. Exact graph-cut/minimax backend is standard.

## 1. Verified region and oriented gauge

Consider proper actual ternary rows (p_u,p_v,z_e) with both private endpoints in a verified bipartite graph G=(U,V,E). The third bit z_e is an actual exterior material, potentially shared among many edges or multiple regions. Distinct actual rows remain distinct edges, parallel edges allowed. Every private material occurs only in its owned region's actual rows; disjoint regions use disjoint private labels and disjoint physical rows. Exterior materials are shared by their genuine IDs, never cloned and independently assigned. Row weights c_e≥0 rational are allowed for this local oracle.

Gauge p_u=t_u for u∈U, p_v=1−t_v for v∈V, and orient each edge u→v. D is edge×vertex incidence, (Dt)_e=t_v−t_u. Then literal physical row count minus one is exactly e_e=z_e−(Dt)_e. For binary boundary assignment z, the exact minimum weighted L1 row residual over private bits is

`f_G(z)=min_{t∈{0,1}^{V(G)}} sum_e c_e |z_e−(Dt)_e|.`

All occurrences of a boundary material use the same fixed bit z_e; computation preserves those actual labels.

## 2. Exact min-cut and continuous box LP, explicit dual

For actual fixed binary z_e=0, the objective term is c_e|t_u−t_v|. For z_e=1 and all t∈[0,1]^V, the expression is c_e(1+t_u−t_v) since t_v−t_u≤1. Hence for fixed exterior *binary* word the private binary optimization is a graph cut: sum Potts undirected edges from z=0 and linear vertex unaries from z=1, plus constant. A positive unary a t_v is an arc from source to v under convention t=0 source side; for negative a rewrite a t_v=a+(-a)(1−t_v), an arc from v to sink. Rational nonnegative capacities, exact flow/cut, recover true private bits by gauge.

There is also exact LP integrality for this fixed z without any assumption that z values themselves have been relaxed. From arbitrary t∈[0,1]^V draw a shared uniform theta and set t'_v=1[t_v≥theta]. Then for z_e=0 E|t'_u−t'_v|=|t_u−t_v|, and for z_e=1 expectation of 1+t'_u−t'_v equals the same continuous term. Sum over all edges. At least one finite threshold between actual coordinates achieves no larger cost. Thus the continuous box minimum equals the true private binary minimum, and deterministic exact finite threshold choice also backfills. This is a real coarea identity, not a pseudo law on exterior labels.

For any real z, the *continuous* box optimum has exact linear programming/minimax dual

```
f_box(z) = min_{0≤t≤1} max_{|y_e|≤c_e} y^T (z−Dt)
         = max_{|y_e|≤c_e} [ y^T z − sum_v ((D^T y)_v)_+ ].
```

Compact convex polytopes permit swapping min/max (equivalently ordinary LP duality). At any actual binary z this equals f_G(z). A feasible exact rational dual y gives a global linear lower bound in the *actual physical* exterior bits; if a boundary label occurs many times combine coefficients by its real ID. Min-cut gives exact values for binary z; the box LP supplies exact rational dual cuts. This is an exact recourse separation oracle for binary exterior optimization; not a generic integral exterior LP. For nonbinary z the box optimum may be lower than true discrete private cost, which is why equality was asserted only on binary boundary.

For multiple region-owned graphs the private optimizations independent for fixed full exterior word, even when exterior labels shared. Summing f_G plus original L1 cost on all unowned actual rows gives exactly the minimum full physical L1 objective conditional on this exterior assignment. Backfill every graph independently and copy unchanged exterior word. All physical row owners counted once. This is a true nonlocal objective projection, not simply deletion of troublesome rows.

For unit physical rows define ordinary counts q_i and Q=q0+q2+q3, D_par=q0+q2, W selected size. L1=q0+q2+2q3, so Q≤L1≤2Q. If legal W≤N/3 in square cubic stock, q0≥q2+2q3 hence L1≤2D_par. For any word with W>N/3, remove exactly W−N/3 selected labels; parity residual increases by at most3 per removed label, so D'_par≤D_par+3(W−N/3)=2(q2+q3)≤2L1. If already legal D_par≤L1. Therefore any reduced exterior assignment plus complete min-cut backfill, evaluated and legally trimmed, yields actual legal parity defect at most 2 times its projected L1 cost. If the exterior objective can be solved exactly, comparison to legal optimal parity word gives factor4 legal parity approximation, and exact zero remains exact (without trim). No proof that exterior optimizer is generally tractable or that it yields fixed-gap separation.

## 3. Compact exact binary boundary menu without enumeration, robust path/cycle charges

For each connected private graph select an actual spanning tree and orient all edges U→V as above. Root its potential at 0. For each vertex v define h_v(z) to be signed sum of exterior bits along the actual tree path from root to v; traversing oriented edge forward gives +z_e and backward −z_e. Exact real feasibility of Dt=z is equivalent to every actual fundamental-cycle equation z_e−h_v+h_u=0 for a non-tree edge u→v. This is true signed telescoping and works with parallel edges.

On binary z, each h_v is integer. Exact binary private recourse exists iff these cycle equations hold and h_v−h_u lies in [−1,1] for all vertex pairs in each component. Necessity follows from any actual t∈{0,1}; sufficiency shifts each component's h by minus its minimum, producing values in {0,1} and checking every actual row via Dt=z. Thus the exact binary local menu has a compact O(|E|+|V|²) linear description over true binary exterior variables. These path inequalities are essential in addition to real cut-space membership; real potentials can span more than one.

For ANY physical private bits and exterior bits, write epsilon_e=z_e−Dt. The absolute cycle sum equals absolute signed sum of the actual residuals epsilon on this actual fundamental cycle. For oriented tree path P(u,v), signed sum z =t_v−t_u+signed sum epsilon. Its distance outside [−1,1] is at most sum_{e∈P}|epsilon_e|. Hence each violation amount is a true physical residual charge with provenance restricted to its actual path/cycle. Any nonnegative weighting of such certificate functions whose total load on each physical row is ≤1 gives a lower bound on actual L1 deficit; load≤1/2 gives bound on actual non-onehot row count Q. We do not infer global consistency from merely small average certificate error. This provides mechanically acquired physical lower cuts even for arbitrary nonodd words.

In particular let H be the common real cut space on distinct exterior coordinates for multiple graphs (use repeated exterior label incidence map if needed). An actual boundary equality z_i−z_j=0 on H is equivalent to equality of those two linear coordinate normals in the quotient by the cycle rowspace. Recover exact rational combination lambda of actual cycle equations, expand to the actual owned row coefficients. Since a cycle combination cancels private coefficients, lambda certifies z_i−z_j=sum_r lambda_r epsilon_r. For binary labels,

`1[z_i≠z_j] ≤ sum_r |lambda_r| |epsilon_r|.`

A weighted bank of such edges is a submodular graph-cut lower bound on local physical cost if per-row weighted absolute proof load≤1 (or ≤1/2 for Q). A spanning tree of each acquired equality class suffices to enforce exact class coherence; all edges chosen from actual boundary IDs. No assumption that typical H has many equalities or that the resulting lower bound is tight.

## 4. Robust recourse: unique boundary vs repeated-label obstruction

Single graph, every boundary label occurs on only one owned edge of this graph, and private graph maximum degree d. For any boundary binary vector z choose actual min-L1 private word p. Each edge with both private endpoints true is a failed row of L1 cost at least one. Choose one endpoint per such edge and flip the union of those chosen private labels to false. At most f_G(z) labels changed for unit weights. After these removals private selected labels are independent. Set the new boundary bit on each edge to z'_e=1−p'_u−p'_v; unique boundary labels ensure this is one coherent actual mask, now local exact. A changed exterior bit must lie on an originally failed row or a row whose private endpoint changed, so

`dist_H(z, exact local menu) ≤ (d+1) f_G(z).`

This local repair is mechanical, but outside owned rows may incur loss from exterior changes. It is not valid when boundary labels repeated across multiple owned rows/graphs, since individual corrections may disagree.

**Strict general paired-bank limitation, even full proper connected cubic physical inventory.** Take even t≥4, distinct boundary labels e_i,f_i,g_i for i∈Z_t. Private graph A has t components each two distinct private endpoints and three parallel owned edges labelled (e_i,f_i,g_i). Private graph B has t other components with edge triples (e_i,f_i,g_{i−1}). Each actual row is a distinct proper triple of two private endpoints and one named boundary label. Each private material degree3, each boundary label occurs twice among owned rows, one A and one B. Complete the third boundary occurrences by any partition of the 3t distinct boundary labels into t exterior proper triples. Full inventory has 7t materials, 7t rows, cubic, proper, distinct rows. Connectedness follows from actual e/f linking components A_i,B_i and actual g_i linking A_i,B_{i+1}; exterior rows do not disconnect. Short physical cycles are allowed; no loggirth claim.

Any exact owned-row assignment in a two-vertex component forces its three boundary labels equal since private sum is shared. Across these actual component incidences all boundary bits must be equal. Both uniform masks really extend exactly within owned rows: choose private endpoints 0 when z=1, choose one endpoint selected when z=0. Thus the local exact menu has precisely those two masks; exterior completion is not part of this local menu and no full-inventory satisfiability claim.

Let s_i be 1 on a contiguous half-cycle of indices, 0 elsewhere. Set e_i=f_i=g_i=s_i, and choose private assignment on A_i and B_i exact for phase s_i. All A-owned rows and all e/f B rows exact; only g_{i−1} edge of B_i at the two phase boundaries fails, each with absolute residual one. Hence optimal local L1≤2, but distance of this actual exterior mask to the local exact menu is 3t/2. Exact menu rounding cannot universally have a constant recourse coefficient under only disjoint-private bipartite graphs with shared boundary labels. This counterexample uses disconnected private graph on each side; it is not a statement about the particular connected paired graphs in N40320 nor all connected twin pairs.

## 5. Actual hard-stock local alias acquisition: predeclared cap then separate efficient version

Graph's independently mechanically acquired actual 48 paired regions of the fixed raw N40320 hard stock (no source). Each contains exactly 96 private materials in two connected cubic bipartite 48-vertex (24/24) graphs, and 72 actual distinct boundary materials. Each exterior label belongs to one edge of each graph (and its third actual occurrence exterior). Actual private material degrees, physical row identities, region disjointness, two bipartite components, and all row incidences are checked by both scripts. Region input is Graph's raw-derived `graph_nav40320_twin_regions.json`, not a hidden compiler map. Graph separately enumerated the exact binary menus (36 of 48 only two uniform masks); here no menu enumeration is repeated.

First predeclared exact sparse elimination of the full actual local rowspace with eager rational proof provenance, cap 3,000,000 coefficient updates / 128 bits /60s. It ended UNKNOWN after 19 complete regions, during next at 3,000,007 updates, max intermediate 14 bits, ~5.04s. This script emitted only complete-bank output, so no partial alias count was retained. No inference. Parent then explicitly authorized a distinct efficient algorithm at the SAME fixed cap and same stock, persist each completed region, no retune.

Efficient exact version leverages §3: for each 48-vertex 72-edge connected graph construct its 25 fundamental cycles, so only 50 boundary cycle equations for each paired region. For each cycle, verify the corresponding signed sum of physical owned rows cancels all private coefficients and leaves exactly its boundary equation. Rational sparse homogeneous Gaussian elimination on these 50×72 rows. Reduce each boundary coordinate unit to its unique free-coordinate normal to classify all true real aliases. Construct actual row proof provenance only if nontrivial alias exists. This is a strictly cheaper acquisition representation, not a sample or heuristic: its rowspace annihilates exactly the common real cut intersection. In each graph exact real potential integration has one gauge degree, so no other boundary affine restriction is omitted by the cycle description.

**Completed all 48.** 8,064 distinct actual materials, 6,912 distinct actual owned rows verified. Each of 48 common-cut equation matrices has exact rank48, hence boundary common real cut dimension24 (the lower generic dimension is 47+47−72=22). Every one of the 72 actual distinct exterior coordinate normals is in its own singleton class in each paired region. Thus zero nontrivial real local boundary aliases, zero pair-cut lower bank of the specific form above. This is a strong precise stall: many nonlinear binary menus have only two uniform choices, yet the actual real local chart entails no equality of any two distinct boundary labels. No generic solver or gap implication.

1,374,511 exact rational coefficient updates (below 3m), 14 max intermediate bits, all 48 prefix records retained, no cap. Compact exact data JSON SHA df14d9334dc5717e2b609eb70c75a74180033439f284214e70af55501352ff31. Both raw inputs checked against prior actual stock SHA, all signed cycle identities audited by direct physical rows. No further alias variant run.

Frozen reproducible supplements:
* `nav-fixed-N40320-paired-twin-region-rational-rowspace-alias-initial-cap-diagnostic-20261227.py`: original capped method.
* `nav-fixed-N40320-paired-twin-region-fundamental-cycle-actual-boundary-alias-rank-replay-20261227.py`: efficient exact method, CLI actual raw JSON and raw-derived twin regions JSON.
* `nav-fixed-N40320-paired-twin-region-fundamental-cycle-boundary-class-exact-data-20261227.json`: complete exact 48 records (all singleton and no proof extraction required).

## 6. Scope

The L1 oracle and path-cycle charges apply before any exact parity or repetition reduction to any true physical binary exterior word. They can thus combine with robust external coordination and legal trim. No claim that exterior cost is submodular, that all binary menus align, or that the local exact menu distance is uniformly bounded with repeated boundary labels. The affine alias diagnostic was a fixed-stock failure, not a general lower bound. We make no fixedgap inference from the existing DPLL NO result. No arbitrary solver guarantee or data/model tuning.
