# Blind hidden rank-k orthogonal core recovery from three disjoint anchor readout sets

2026-12-28 NAV. Companion to actual residual-projector packet solver/strict highgirth mark-rank escape. New mechanical exact acquisition of a latent rank-k core without supplied core direction, coordinate-normal basis or multiplicity marker, under measured existence of three mutually residual-disjoint full-rank anchor sets. Rational matrix cross-completion + vector majority; direct exact component solver even when core not spanned by actual coordinate normals. Conditional N^{O(k)}2^{O(k d_max+d_max)} poly, QP if k,d_max=O(log N). No generic hidden core/spanning sets or B2/NP solver. Fixed analytic controls, no new raw sampling.

## 1. Actual hidden projector premise

Actual proper square cubic A on N physical materials/rows, real kernel K and exact rational orthogonal projector M=P_K. Suppose there exists a core orthogonal projector P of rank k with im P⊂K, so R=M-P true residual orthogonal projector. Hidden material partition into blocks C_j with R block diagonal. Choose (for algebra only) real orthonormal column matrix U of core, P=U U^T, row vectors U_i. Thus if i,j in DIFFERENT hidden residual blocks,

    M_{ij} = U_i U_j^T.

Premise for blind acquisition: three sets A_*,B_*,C_* of k actual material labels each, such that the SETS OF HIDDEN RESIDUAL BLOCKS INTERSECTED by the three anchor sets are pairwise disjoint (within one anchor set multiple blocks allowed), and core readout matrices U_A,U_B,U_C (k rows each) all nonsingular. In particular every material i belongs to blocks of at most one anchor set, hence outside at least two. No actual anchor labels supplied. k known trial parameter; enumerate k up to measured cap. This three-way spanning condition not universal, and no approximate recovery asserted here.

## 2. Exact rational cross completion and rowwise vector majority

For ordered anchor sets write actual k×k offdiagonal matrices M_AB etc. Under premise M_AB=U_A U_B^T, M_CB=U_C U_B^T, M_CA=U_C U_A^T, all nonsingular. Recover rational positive definite

    G_A = M_AB (M_CB)^(-1) M_CA = U_A U_A^T.

Ordering of middle inverse essential: (U_C U_B^T)^-1=(U_B^T)^-1 U_C^-1. Define true normalized core row matrix W=U U_A^-1 (so W_A=I and P=W G_A W^T). Recover actual W_B=M_BA G_A^-1 and W_C=M_CA G_A^-1 via outside cross-entries, nonsingular. For any actual material i compute three candidate row vectors

    w_i^A = M_iA G_A^-1,
    w_i^B = M_iB (G_A W_B^T)^-1,
    w_i^C = M_iC (G_A W_C^T)^-1.

Indeed for i outside residual blocks touched by given anchor set D, M_iD=U_i U_D^T=W_i G_A W_D^T, so corresponding formula exactly W_i. At least TWO sets outside i's block, thus at least two complete rational vectors agree with true W_i. Choose exact vector majority (not approximate or per-coordinate unless desired equivalent); may all three agree. This includes i itself anchor, where self estimate could contaminated and other two correct; zero core row also fine. Recover entire W and P=W G_A W^T exactly rational despite U possibly irrational. No access beyond actual M.

Mechanical algorithm enumerate all ordered triples of disjoint k-sets from actual labels (<=N^{3k} times constant indexing; choose canonical within-set order, invertibility invariant). Check necessary invertibilities and G_A symmetric PD, compute W_B,W_C and estimates, reject if no two matching anywhere. Construct candidate P. Verify exact P symmetric, idempotent, rank k, M P=P (image contained in K). Then true orthogonal residual R=M-P, compute actual graph on materials with offdiagonal edge iff R_{ij}!=0, zero diagonal vertices isolated. These components are exact block-diagonal support decomposition (may refine hidden blocks). Verify actual component ranks. Accept useful candidate by measured rank/solver checks below, otherwise continue. On premise one enumerated anchor triple recovers TRUE hidden P; no guarantee arbitrary P admits anchor sets. Polynomial rational arithmetic per triple (actual inversion bit bounds, exact comparisons). For k fixed polynomial, for k=O(logN) quasipolynomial N^{O(logN)}. k=0 directly decompose M support graph. No guaranteed generic low k.

## 3. Actual exact component scopes independent after core

For any verified such P, residual normals R e_i supported in connected components of support graph; distinct component spaces orthogonal. For each actual physical row (i,j,l), sum of residual normals zero because R A^T=0 (im R⊂ker A). If its NONZERO residual normals occur in multiple components, zero sum decomposes orthogonally, every participating component needs at least two nonzero summands (single cannot cancel). Row only three distinct material slots; hence at most ONE nonzero residual component per actual row. Other labels have residual normal zero (core-only). Thus conditional on any global core assignment, actual local rows depend on at most one residual component; block-diagonal independence not hidden semantic grouping. Actual exact solver below works regardless core coordinate basis; previous direct core-bit enumeration special when core spans coordinate normals, and previous approximate global/local net near backend applies as well.

## 4. Exact arbitrary core parameter enumeration by affine form basis

Let actual rational core basis U0 be N×k matrix (not necessarily containing actual-coordinate normals). Let residual graph components with nonzero residual rank d_j, rational basis B_j on each physical component, chosen d_j independent actual coordinate row indices I_j (Gaussian; square B_{I_j} invertible). Zero-rank material coordinates handled as component with d_j=0. Exact real row-system solutions are precisely

    x = 1/3 + U0 a + sum_j B_j z_j

for real a in R^k, local z_j∈R^{d_j}, as orthogonal direct sum K. Rows exact automatically for all such real vectors, no target-only reduction.

For each local component, if its basis coordinate desired Boolean values b_j∈{0,1}^{d_j}, then uniquely

    z_j = (B_{I_j})^-1 (b_j - (1/3)1 - (U0)_{I_j} a).

Therefore for each material i in component j,

    x_i = ell_i(a) + c_i(b_j),
    ell_i(a) = ((U0)_i - (B_j)_i (B_{I_j})^-1 (U0)_{I_j}) a,
    c_i(b) = 1/3 + (B_j)_i (B_{I_j})^-1 (b - (1/3)1).

Key: linear ell_i depends on core a but NOT on the chosen local bit vector b. For d_j=0 simply ell_i=(U0)_i a, constant1/3. All forms rational. For ANY exact Boolean target, ell_i(a) must belong to finite set

    L_i={ -c_i(b), 1-c_i(b) : b∈{0,1}^{d_j} },

at most 2^{d_j+1} distinct rational values. Basis coordinates themselves may have ell_i=0; harmless.

Select independent basis of ALL linear forms ell_i (rank k'<=k) by rational elimination, each basis form actual material index i. Compute its finite set L_i by local b enumeration. Enumerate assignments of one candidate value per basis form (<=2^{k'(d_max+1)}), solve corresponding linear equations for a, reject inconsistent if any, choose ANY rational solution (free choices harmless). Indeed for each material, ell_i linear combination of basis forms, so every ell_i(a) fully determined, even if core parameters not unique. For each component independently enumerate b_j (<=2^{d_j}), test all its actual material values ell_i(a)+c_i(b_j) in {0,1}, retain a passing state; zero components check Boolean. If all pass, assemble actual x, all exact real equations because in displayed affine space, verify original rows count1 and legal W. If any fails reject basis tuple. Completeness: true target's exact basis form values enumerated; chosen a solution has identical all ell_i values, so every true local b_j still passes. No hidden target or p oracle. This is exact decision, not just near.

Runtime per verified core <=2^{k'(d_max+1)} (sum_j 2^{d_j}) poly(N, rational input bits), including finite value menus and actual checks. Rational coefficients bit polynomial by exact linear solves, finite Boolean values. Combined with blind enumeration N^{3k}. Therefore if hidden k,d_max=O(log N) with three-way spanning, deterministic quasipolynomial exact solver on this measured family; no generic low shared core or local rank. For coordinate-spanned core prior 2^k direct basis bits may stronger; this handles arbitrary rational core. Exact residual support component decomposition, no need row-factor width in exact case.

## 5. Fixed algebraic finite control (rank2 inverse orientation)

Abstract rational orthogonal projector control (not a new native inventory): three residual blocks of 3 coordinates. Let a repeat (1,-1,0) in each, b repeat (1,1,-2), disjoint block f_j=(1,1,1). All five vectors mutually orthogonal except no overlap of f, and core a,b orthogonal to each f. Define M=aa^T/6+bb^T/18+sum f_j f_j^T/3. Exact rank5 projector, core2, residual blocks rank1. Choose first two coords of each block as A,B,C. Cross matrices all G_A=[[2/9,-1/9],[-1/9,2/9]], nonsingular; normalized W repeats rows (1,0),(0,1),(-1,-1). Recovery formulas above give this exactly (two outside anchor estimates per row); within-block anchor estimates are contaminated by f response, majority rejects them. Constructed P=W G_A W^T=aa^T/6+bb^T/18 and residual exactly three f-block projections. This checks rank2 orientation algebra; no native source or highgirth claim from abstract control.

## 6. Actual fixed native control on earlier module-chain barrier (rank1)

Previously frozen 12-base-module chain t=5 (fixed analytic rows, not sampled stock), swap small U0 left row1/right row2 for adjacent modules. Full kernel already independently derived: common c, local a_j,b_j; d=2t+1=11. Local a_j mode on module: anchors1, small V=-1, big V=-1, others0. Local b_j mode: big U1,big V-1, others0. c_shared: each module small U1,V-1, others0. Gram per local pair [[8,3],[3,6]], c inner with a_j=1,b_j=0. Orthogonal core vector k_c=c_shared-sum_j[(2/13)a_j-(1/13)b_j], norms per module24/13; core values anchors -2/13, small U=1,V=-11/13,big U/V=1/13. Normalize w dividing by anchor value -2/13: w_i values anchors1, small U=-13/2,V=11/2,big U/V=-1/2. ||w||²=78t. True P_core=ww^T/(78t). Residual local projectors from local a,b Gram inverse (1/39)[[6,-3],[-3,8]]. Actual anchor A0 in each of three different modules has w=1 and lies in distinct residual block; arbitrary rank1 blind formula gives s=1/(78t) and exact w. This strict control doesn't rely on highest normal class identification.

Exact finite replay using integer-scaled M for t=5 denominator1560=312t and W2=2w integer. Build actual physical rows and verify degree3/distinct, A M_scaled=0, M_scaled²=1560 M_scaled, trace=11*1560; rank_GF2=49 and real >=49, so M true full real kernel projector. For each i, three candidate estimates M_scaled[i,anchor]/4 (s=1/390, anchor w1), at least two equal W2_i/2. Recover core and R local ranks. Reproducible pseudocode/code in companion replay note or these explicit integer formulas; no actual highgirth generation. This actual finite module family already has accepted analytic highgirth continuation and exact rank repetition, so three anchor sets exist there too (choose copies of A0_j in three actual residual components); scale multiplicities don't invalidate formulas. No need rely on finite control for asymptotic.

## 7. Scope

A blind exact low-rank core separator finder under hidden orthogonal block + three-way spanning hypothesis. Exact component solver conditional measured dimensions, approximate offblock net companion available for measured perturbative locality. No universal latent core, full spanning, or low component rank. No general native fixedgap/QP/BPP inclusion.
