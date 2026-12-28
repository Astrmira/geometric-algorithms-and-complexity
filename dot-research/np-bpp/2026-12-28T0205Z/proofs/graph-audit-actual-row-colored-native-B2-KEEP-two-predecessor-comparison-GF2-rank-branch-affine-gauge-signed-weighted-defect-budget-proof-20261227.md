# Predecessor comparison rank: exact signed weighted defect branches beyond indegree one

A conditional exact budget algorithm for the actual row-colored native KEEP C-exact family with two incoming candidate exchanges allowed. It extends the previous weighted signed-edge path/cycle theorem. Exact zero-defect feasibility itself is already Gaussian by the standalone scope correction; this is a weighted/positive-defect optimization mechanism. No generic small comparison rank or defect budget.

## 1. Actual rowwise branching

Retain actual integral unconstrained baseline, HALF set H, fixed initially even values. Each actual C half pair chooses opposite sender roles, hence all C rows exact and legal W=N/3. Each half t with sender bit s_t changes precisely one A/B occurrence: adds at missing row if s_t=1, removes selected row if s_t=0. Let each actual A/B row r have positive rational weight w_r. If its old selected material is FULL, no removal possible, so absolute defect equals sum of sender bits among its at most two other half occurrences. These are unary costs on actual phase variables.

Otherwise old selected material is a HALF u (receiver-removal indicator r_u=1−s_u). Its actual candidate predecessors are the other half materials in this row that may add missing occurrences; at most two actual IDs. The true final count is 1+s_1+s_2−r_u, omitting missing predecessors. Thus cost w_r |s_1+s_2−r_u|. For zero or one predecessor this is ordinary unary or signed pair mismatch as before. For TWO predecessors branch only on their Boolean comparison

    d_r = s_1 XOR s_2.

If d_r=0, the two sender bits agree, call common bit s. Exact identity on Boolean bits

    |2s−r_u| = |s−r_u| + s

gives a nonnegative signed pair disagreement penalty plus unary, both cost w_r. If d_r=1, their integer sum is precisely1, so the cost is |1−r_u|=1−r_u, unary. All of these equalities are exact on the chosen branch, not approximations or row deletions. Renders no additional hidden matching constraint.

## 2. Mechanical comparison rank and branch consistency

Represent one independent Boolean phase bit z_i per actual C half pair; each sender role is an actual z_i or its complement, partner opposite. For each two-predecessor row compute its affine GF2 comparison d_r=a_r+ell_r·z (nonzero normal ell_r is sum of the two phase-coordinate units if distinct pair IDs, else zero). Let W be span of these actual nonzero comparison normals, rank r_cmp. Compute by Gaussian elimination.

Enumerate 2^{r_cmp} evaluations on a basis of W. Each occurs on the full phase cube (basis independent) and fixes all d_r exactly with their affine offsets. The induced actual comparison equations are only pair XOR relations z_i+z_j=constant (and valid constant self comparisons), so their solution space can be represented directly by parity DSU: within each connected comparison component, every original phase z_i equals one representative phase bit or its complement. All branches are consistent by construction, verified by actual XOR equations. No higher-rank hidden affine mixing. Substituting these signed representative bits into the rowwise objectives yields only constants, nonnegative signed edge disagreement penalties and unary penalties, with actual rational row weights. Terms on repeated representative labels simplify to fixed costs or unary, and parallel edges retain exact actual weights. Encode unary relative to an anchor fixed0 (global complement wlog as in earlier theorem).

## 3. Exact positive weighted budget

For every branch solve the exact signed weighted frustration budget by the previous self-contained iterative compression, after paying its true fixed costs. The remaining edge weights are the actual w_r (a two-term d_r=0 row contributes two such weights on its signed terms); all positive. With measured target cost B and w_min=min physical row weight>0, parameter k=floor(B/w_min) bounds the violating edge cardinality in any feasible branch (subtract constants may improve it). Weighted iterative compression processes edges, maintains deletion witness size<=k, provisional size<=k+1, enumerates intersection/kept endpoint bits, gauges balanced outside set and optimizes via weighted pin mincut. Work 2^{3(k+1)} poly. Branch total

    2^{r_cmp+3(k+1)} poly(actual graph and binary weight encoding).

If feasible, reconstruct original actual C phases via DSU, actual FULL/EMPTY decisions, legal weight and verify all physical row counts and weighted absolute defect. If all branches deny budget, exact NO in the restricted KEEP C-exact family for this weighted objective budget. Exact opt within a known budget found by weighted minimization/decision search with rational granularity (common denominator polynomial bit lengths), without claiming arbitrary original global optimum. Positive weight needed for cost-to-cardinality parameter; constant zero terms can be discarded. No universal small r_cmp or k; if too large generic exponential.

## 4. Honest rank limitation

Each actual C phase has exactly two HALF labels, each with at most one outgoing exchange candidate. A two-predecessor comparison consumes one outgoing candidate slot at each of its two source halves. Consequently the underlying comparison multigraph on actual C phases (each nonself comparison one edge) has max degree2, multiplicities counted: every original phase has at most two such endpoint incidences. Self-comparison occurs only when the two predecessor halves belong to the SAME C pair; then they have opposite roles, d_r=1 constant. In the original raw incidence of girth>=6 this is impossible because those two distinct materials share this A/B row and their C row, forming a length4 cycle. Thus in a highgirth raw chart all comparisons nonself (no generic small number).

Let b' be count of nonself comparison edges. Their normals are precisely binary vertex-edge incidence columns transposed (one pair-difference vector each). The rank is b' minus the number of independent graph cycles: a maxdegree2 graph decomposes into paths and cycles (parallel two-cycle allowed), each cycle loses exactly one rank, path none. Hence b'/2<=r_cmp<=b', since every cycle has at least two edges. Including constant self comparisons may give larger relative savings compared to total b, but highgirth excludes them. This rank compression does not magically make a linear branching bank low-rank; the algorithm is conditional on its measured comparison count/rank and budget.

## 5. Strict actual shared comparison example

Reuse the fixed actual 12-material lowgirth submod cancellation control from the prior proof, no new stock:
A rows (x0,y0,z0),(x1,y1,z1),(w0,e0,e1),(w1,e2,e3);
B rows (y0,w0,w1),(y1,x0,e0),(z0,x1,e1),(z1,e2,e3);
C pairs (x0,x1,e0),(y0,y1,e1),(z0,z1,e2),(w0,w1,e3), same actual baseline, eight halves and four empty. Its two A receiver branching rows use predecessors (y0,z0) and (y1,z1), whose sender comparison bit is SAME phase difference y xor z (complementing both cancels). The B0 row's two predecessor senders w0,w1 are opposite actual C partners, comparison constant1. Thus three local branching rows have actual acquired comparison rank ONE. Both comparison branch assignments yield exact pair/unary objectives and agree with full physical D_abs=4+2yz on every phase profile. The previous fixed exact all16 phase control enumerates these actual costs; no additional benchmark claim. This is strict parameter scope beyond all indegree<=1 charts and blind per-receiver branching, but not highgirth or runtime separation (the whole aggregate already gauge-submodular).

Prior standalone exact-only scope correction: graph-audit-actual-row-colored-native-B2-KEEP-exact-feasibility-GF2-count-balance-scope-correction-fixed-paid-release-syndrome-hitting-addendum-20261227.md. Independent root exact Gaussian control: 24 fixed row-colored toy stocks,480 baselines,6,980 fixed-toggle cases k0/1/2 =480/2,096/4,404; 993 feasible/5,987 infeasible exactly matched exhaustive physical target filtering and actual Gaussian backfill. No highgirth sample. The present comparison-rank extension concerns positive weighted defect objectives, not novelty of exact zero feasibility.

Mother: graph-audit-actual-row-colored-native-B2-KEEP-half-path-cycle-signed-edge-frustration-weighted-iterative-compression-planar-dual-Tjoin-highgirth-nonzero-defect-proof-20261227.md
