# Highgirth actual oriented triangle chart: vertex-link Moore rank and parallel-cycle fill congestion boundary

Companion to verified oriented real graphic triangle chart and fundamental cycle filling near transfer. Credit NAV actual highgirth clean-branch rational support/absolute-mass proof and prior uniform support graph Moore bounds. New here: graph vertex links are actual cubic support graphs; every rational fill of a parallel edge 2-cycle has exponentially large absolute mass, forcing any spanning forest fill load Γ large if many disjoint parallel material pairs. Exact method boundary, not a solver lower bound or arbitrary retraction obstruction.

Convention raw incidence Berge girth g = half shortest cycle length in bipartite actual row/material incidence graph. Actual proper ternary cubic inventory, verified unit-oriented graphic realization with every material an actual oriented nonloop edge ID and every row a directed triangle on three graph vertices. Parallel graph edge IDs allowed, never two in same actual directed triangle.

## 1. Actual vertex links give graphic rank upper

For each nonisolated graph vertex u, define link graph whose vertices are ALL incident actual material edge IDs (incoming and outgoing retained separately); each actual triangle through u gives edge joining its two actual incident labels. Every material incident to u belongs to exactly3 actual triangles through u, so link cubic and bipartite (incoming versus outgoing). It is exactly support graph of uniform real gradient shift from vertex indicator potential. Any link cycle of length l lifts to actual incidence cycle length2l, because distinct material and triangle row IDs appear in alternation. Thus link graph girth≥g, including no parallel link edges when g>2. For k=floor((g−2)/2), radius-k breadth-first ball from any link vertex is tree (otherwise cycle length≤2k+1<g), giving degree Moore lower d_u≥1+3(2^k−1). Here d_u counts actual incident material multiplicity. Since Σ_u d_u=2N, number of nonisolated graph vertices≤2N/[1+3(2^k−1)]. Verified full real chart dimension equals oriented graph incidence rank (nonisolated vertices minus graph components), hence

 dim ker_R A ≤ 2N/[1+3(2^k−1)] = O(N/2^{g/2})

on THIS graphic subclass. If g≥c log₂ N, rank O(N^{1−c/2}). This remains possibly polynomial-power-exponential enumeration, not generic low-rank or NP result.

## 2. Any rational fill of parallel 2-cycle has large absolute mass

Let actual distinct materials e,f have parallel unoriented graph endpoints. If same orientation set c=e−f; if opposite set c=e+f, using actual unit coordinate vectors. Then c nonzero integral graph cycle, supported exactly on e,f with absolute coefficients1. By full chart, rational A^T w=c fill exists. We bound EVERY such w∈R^{actual rows}, not just a chosen sparse certificate.

At actual material e equation Σ_{r∋e} w_r=c_e=1 over its three actual rows. Some incident root row r0 has |w_r0|≥1/3. This row cannot contain f (no directed triangle contains two parallel material edges). Root has exactly two other adjacent actual material vertices besides e. Take full incidence graph ball radius2h rooted at r0, h=floor((g−1)/2). It is a tree because any extra edge or repeated discovery yields actual cycle length≤4h+1<2g (both parities of g satisfy). Choose one of the two root branches through material other than e that does NOT contain f anywhere in this ball; at most one such branch can contain f, by tree. If f outside ball both clean. Original boundary material e lies in its separate root branch and cannot occur again within chosen tree. Thus every material within chosen branch, up to all needed depth, is nonboundary and its filling equation RHS0.

At first chosen material (depth1), exactly two other incident rows are its depth2 children, so their coefficients sum−w_r0 and their absolute mass≥|w_r0|≥1/3. For each chosen-branch row at depth2j (1≤j<h), exactly two further material children (depth2j+1), each has two row children (depth2j+2); all distinct by tree. At each such material equation child-row coefficients sum negative parent coefficient, so mass of its children≥absolute parent. Consequently total row mass at layer j+1 at least2 times layer j, even if individual coefficients vanish or cancel signs. All these row IDs distinct, so for h≥1

 ||w||_1 ≥ (1/3) Σ_{j=1}^h 2^{j−1} = (2^h−1)/3.

At h=0 bound0 trivial. Every used cancellation exact physical column equation, no assumption coefficients integer or bounded below away from zero except root estimate. This is stronger than just support count and directly controls absolute load.

## 3. Consequence for ANY spanning forest fundamental fills

Choose arbitrary actual spanning forest F of graphic multigraph; for each nonforest edge v use fundamental cycle c_v with chord coefficient+1, any rational actual row fill w_v (A^T w_v=c_v). Treat forest edge c_v=0,w_v=0. For any parallel pair e,f, their unique tree path between same endpoints agrees up to orientation, hence c_e−c_f=e−f if same orientation, c_e+c_f=e+f if opposite, including forest-edge convention (if one belongs forest, its unit chain equals its own path). At most one parallel edge can belong forest. Therefore w_e∓w_f is an actual fill of its two-edge cycle and satisfies above mass lower; its ℓ1 norm≤||w_e||_1+||w_f||_1.

If P disjoint pairs of parallel material IDs are given (no actual material appears in two chosen pairs), sum all these lower bounds. Each fundamental chord fill used at most once; tree fill zero. With Γ=max_actual_row Σ_nonforest_v|w_{v,r}|,

 P(2^h−1)/3 ≤ Σ_pairs ||w_e∓w_f||_1
             ≤ Σ_nonforest_v ||w_v||_1
             = Σ_actual_rows Σ_nonforest_v |w_{v,r}|
             ≤ N Γ.

Thus Γ ≥ (P/(3N))(2^h−1). If P≥ρN, then Γ≥(ρ/3)(2^h−1)=Ω_ρ(2^{g/2}) for growing g. This lower applies to every spanning forest and every rational filling bank, including fixed-forest minimum-load LP. On an independently verified repeated real graphic chart of uniform L≥2 fibers, each original material class has L parallel actual edge IDs; pair within each fiber to obtain P/N=floor(L/2)/L≥1/3 (no assumption of exact rank for arbitrary lift; repetition must be independently proved). In highgirth such charts force Γ growing exponentially in g, even if their phase cohomology cosystolic norm large. Hence this particular fundamental-fill absolute-congestion retraction certificate cannot provide a uniform constant near-factor there. It does NOT prove no other retraction, sharper residual-image norm, nonlinear proof or solver can succeed. No general NP lower bound.

No new raw tests. All claims pure actual incidence/graph geometry, highgirth explicit. NAV prior clean-branch argument adapted to two global parallel boundary labels (each degree3), root coefficient 1/3 and one of two branches avoids the other boundary.
