# Best actual legal disjoint response to a supplied odd word is a cubic-graph MaxCut

2026-12-28 C7. Direct original-row theorem, distinct from nearest-Hamming odd activation/repair and from two-generator same-odd-chart support cover (here output may be nonodd). Uses an actual supplied odd word; no odd-word acquisition or generic MaxCut solver. Standard MaxCut/Edge Bipartization backends credited.

## 1. Actual complement graph and exact objective

Let x be ANY supplied actual Boolean odd word of proper square cubic native inventory, N divisible3. Verify every original actual row count odd, so count1 or3. Let S be its actual selected material IDs, T complement, q actual number of count3 rows. Selected incidence count yields

    3|S| = N+2q,      |T| = (2N−2q)/3 <= 2N/3.

Make graph G_T with vertices the actual materials of T, one edge for EVERY actual row of x having count1, joining its two DISTINCT unselected materials. Each actual count3 row has no T vertex and contributes no edge. Parallel edges allowed and retained as distinct actual row owner IDs; no loops since each actual row proper. Every material of T appears in exactly three actual rows, all necessarily count1 under odd x, so has degree3 in G_T (edge multiplicity counted). |E(G_T)|=N−q. If T empty, graph empty, formula below holds.

For ANY disjoint Boolean word y (selects only T), each count3 row of x is empty in y, contributing one actual even parity defect. Each count1 row of x counts selected y endpoints exactly from its two T vertices, so contributes even defect iff endpoints on SAME side of y's Z⊆T (both chosen or neither), i.e. corresponding graph edge uncut. Hence exact identity

    D(y)=q + #uncut actual edges of cut (Z,T\Z).                  (1)

No row omissions/weights inferred from quotient topology; every good edge corresponds to original row, and q bad originals all counted. Disjoint y need not itself odd or satisfy any affine chart. Conversely any cut gives two such disjoint candidate words with SAME actual defect count (1), selecting its two color sides. At least one side has size<=|T|/2<=N/3, therefore already physically LEGAL (no trim).

Consequently

    min_{actual Boolean y legal, support(y)∩support(x)=empty} D(y)
      = q + |E(G_T)| − MaxCut(G_T).                               (2)

Lower any legal disjoint y is a cut with at least min uncut; upper any optimal cut choose smaller side, legal. This is exact best disjoint response, NOT unrestricted legal optimum, closest Hamming repair of x, or finding initial odd x from arbitrary raw. All actual final row counts and W independently checked.

## 2. Bipartite and measured near-bipartite backend

If actual G_T bipartite, ordinary BFS finds cut with every edge crossed, so exact disjoint legal optimum D=q, improving prior arbitrary odd trim upper 2q when q>0. Nonempty cubic bipartite connected components have equal shore sizes (count edges by each shore degree3), hence both sides globally size |T|/2=N/3−q/3, both legal with D=q. If q=0 original supplied x exact, disjoint exact extension iff G_T bipartite; then x and two shores partition original materials into 3 exact words. If G_T not bipartite, any actual disjoint target from x has positive defect at least q+1; not a NO on unrestricted exact feasibility.

More generally let b=min uncut edges=minimum edge deletions to make G_T bipartite. Equality with edge bipartization is elementary: cut uncut edge set deleted yields bipartite; for optimal deletion set color remaining bipartite graph, then uncut edges subset deletion set. Thus independently verified exact MaxCut or Edge Bipartization backend immediately solves (2). Standard measured b FPT, e.g. Guo, Gramm, Hüffner, Niedermeier, *Compression-based fixed-parameter algorithms for feedback vertex set and edge bipartization*, JCSS 2006, original 2^b poly(m) algorithm, primary author PDF https://fpt.akt.tu-berlin.de/homepage-hueffner/feedback-set-jcss06.pdf ; later faster base exists but not needed. If backend requires simple graph, replace EACH edge (including parallel) by its own length-three path through two new unique internal vertices. Result simple, O(original edges) expansion. Fixed endpoint colors opposite permit crossing all path3 edges; equal force at least one uncut and exactly one attainable. Thus minimum uncut count preserved both ways, extract actual original T colors. This model-specific use is measured: small b (e.g. logarithmic) gives polynomial exact disjoint-response computation by increasing b budget; no guarantee b small for arbitrary odd x. Standard verified planar/bounded-width exact MaxCut backend also sufficient when available.

For any measured cut with b' uncut edges (optimal or not), smaller side y legal and D=q+b' exactly. Additional balanced-two-shore fact: if cut shores Y,Z, 3(|Y|−|Z|)=2(|E(Y)|−|E(Z)|), so abs size difference<=2b'/3. Larger shore <=|T|/2+b'/3=N/3+(b'−q)/3. If b'<=q, BOTH shores legal D=q+b'; otherwise an overweight larger shore can be trimmed, at most (b'−q)/3 selected positions, increasing parity defect by at most3 per removal, giving legal defect <=2b' on that side. No need use larger shore to achieve (2).

## 3. Scope boundary: supplied exact word can have arbitrary complement cubic graph

For any connected simple cubic graph G on 2m vertices, |E|=3m. Partition its actual edges arbitrarily into m triples (distinct edge IDs). Create one fresh owner material s for each triple, and for each graph edge uv in that triple make actual positive row (s,u,v). All rows proper distinct because original edges simple, each original graph vertex degree3, each owner s appears exactly3 rows. N=3m materials/rows, actual incidence connected, physical native proper square cubic (no added compiler). Selecting all fresh owners S and no graph vertices gives explicit original exact target x (W=m). Its complement graph G_T is precisely the original G. Thus even a supplied explicit exact target does not force its complement graph bipartite, and disjoint-response criterion cannot be promoted to arbitrary easy graph optimization. This is a representation calibration, not a new complexity lower bound, and not claiming any growing highgirth promise beyond whatever separate actual inventory verification provides.

No generic acquisition of a favorable supplied odd word, no arbitrary MaxCut solver, no new raw stock or NP claim.
