# Joint LOCAL spectral-budget mark acquisition: relative covariance, output factor split, no block-count tail loss

2026-12-28 NAV. Companion to joint global spectral-budget mark selection and local marked-net/residual signed SDP response-factor DP. New convex acquisition for FIXED actual material blocks with measured existential joint local low-rank mark cover: relative covariance trace budgets and rational output factor split preserve JOINT tail without summing per-block norm bounds. No supplied mark sets or local subspaces required. Actual factor width measured after selection (mandatory marks give optional preverified width cap). No generic favorable blocks/width, no raw sampling or NP inclusion.

## 1. Actual block covariances and existential local certificate

Actual proper square cubic A on N, K=ker_R A, rational orthogonal projector M. Normal v_i=M e_i. Fix disjoint actual candidate material blocks J_j (may omit materials never marked). Optional fixed mandatory mark subset Z of candidate labels. No hidden labels assumed; actual block IDs supplied/mechanically chosen, not universally useful. For each block define rational

    C_j = sum_{i∈J_j} v_i v_i^T,
    C_j(x)=sum_{i∈J_j} x_i v_i v_i^T,
    S_j=im C_j, d_j=rank C_j.

Sum C_j<=M, disjoint actual label ownership. Fractional mark variables x_i∈[0,1], fixed1 on Z; row paid p_r∈[0,1]; coverage uses only candidate slots. Row without candidates paid p=1 fixed. Actual singleton extraction E_{X_j} h from marked subset X_j of J_j has adjoint Gram C_j(1_X) on K.

Good hidden premise: there is actual marked set X⊆union J incl Z, uncovered rows≤πN; local output subspaces U_j for E_{X_j}|_K of dim≤R_j (cap integer R_j<=d_j), with JOINT tail

    sum_j ||(I-P_{U_j}) E_{X_j} h||² <= mu ||h||² for all h∈K.

No individually-small-only guarantee; it's one PSD joint bound. This premise also follows from prior local disjoint marked GROUP net certificate within blocks: decompose selected singleton coords orthogonally into within-group variance and repeated weighted means, rank≤R_j output projection, joint tail≤sigma²+rho². Groups need not supplied to new acquisition.

Set for good witness (on K)
    B_j=E_j^T P_{U_j} E_j,
    Z_j=E_j^T(I-P_{U_j}) E_j.
Then C_j(1_X)=B_j+Z_j, 0<=B_j<=C_j, both supported S_j, rank B_j<=R_j, sum Z_j<=mu M. Moreover normalized relative trace tr(C_j^+ B_j)<=R_j: on S_j eigenvalues of C_j^{-1/2} B_j C_j^{-1/2} between0,1, rank≤R_j. C^+ Moore--Penrose inverse rational (inverse on rational image, zero orthogonal).

## 2. Convex measured acquisition, rational slack

SDP actual coverage and paid budget:
    sum_{i candidate∩row r} x_i + p_r >=1;
    sum_r p_r <= π N.
Matrix variables B_j,Z_j symmetric supported S_j, constraints
    0<=B_j<=C_j, Z_j>=0,
    tr(C_j^+ B_j)<=R_j,
    C_j(x)<=B_j+Z_j,
    sum_j Z_j<=mu M.
Zero C_j skipped (B,Z fixed zero; normals there0). Good hidden witness makes feasible exactly. Relative trace, not ordinary trace with unscaled coordinates, crucial to truncate each block without block-count loss.

Solve relaxed limits π+delta, mu+delta with rational delta>0, exact final feasibility checks. Justify known weak SDP polynomial precision: use rational support basis F_j for each S_j, B_j=F_j B'_j F_j^T etc, matrix inequalities restricted to S_j (sum Z on full K rational basis), trace rational. For R_j=0 fix B_j=0, otherwise 1<=R_j<=d_j. Mix good real feasible point with deterministic trial:
- nonmandatory x=.75, mandatory x=1 fixed; p=.75 for rows with ≥1 candidate, p=1 fixed no candidate;
- B0_j=(R_j/(2d_j)) C_j for R_j>0, zero if R_j0;
- Z0_j=2 C_j.
All nontrivial coverage constraints trial strict (at least .75+.75>1), fixed no-candidate row equality omitted from interior. Trial C_j(x)<=C_j, hence local C<=B+Z slack ≥C_j positive on S_j. Trace relative R_j/2, B strictly between0,C_j on S_j if R_j>0, Z positive on S_j. Trial sum Z<=2M, paid<=N, may exceed desired budgets. Mix weight t∈(0,min(.25,delta/4)]; relaxed global budgets slack at least delta/2 (matrix on K and paid N). Local matrix slack >=t C_j on support, trace slack tR_j/2 when positive, x,p box strict on nonfixed coordinates. Thus relative interior after affine fixed constraints with polynomial-log bit radius (rational support/kernel bases' min singular bounded using determinant/coefficient bits; t,delta precision explicit). Outer bounds B<=C_j, total PSD Z<=relaxed mu M ensure all bounded in these rational coordinates. Standard exact rational PSD separation and previously audited weak SDP with strict slack yields rational feasible certificate polynomial for fixed/inverse-poly precisions (reserve half delta if using weak tolerance, verify full constraints). Not claiming exact irrational optimum or generic SDP boundary solve. If d=0 exact Boolean YES impossible; otherwise all stated checks. On infeasible/no verified rational candidate report no acquisition, not general raw NO.

Round actual marks x_i>=1/4 (mandatory retained), any uncovered row has p_r>1/4, so actual P<=4(π+delta)N. For each selected X'_j, actual covariance
    E_j^T E_j=C_j(1_X')<=4 C_j(x)<=4(B_j+Z_j),
where E_j actual singleton coordinate readout on true K (represent E_j = actual row-selector times M on full physical space). No repeated mark count, paid actual owners once.

## 3. Rational GENERALIZED high rank truncation with joint low tail

For each nonzero C=C_j, B=B_j on S=im C, with rational basis F, bilinear matrices C^flat=F^T C F positive definite, B^flat=F^T B F PSD. Generalized operator D=(C^flat)^-1 B^flat self-adjoint in C^flat-metric, spectrum [0,1], trace=tr(C^+B)<=R_j (same generalized eigenvalues as C^{-1/2} B C^{-1/2} on orthonormal support). Choose rational tau∈(0,1/4]. Acquire high generalized subspace V_j⊂S dim r_j<=R_j/tau with exact rational C-metric complement inequality

    q^T B q <=2tau q^T C q  for every q in S, q C-orthogonal to V_j.

Procedure previously audited rational spectral sign filter/inertia/pivot on weighted space: use rational C-metric Gram-Schmidt to orthogonal coordinate basis (thus positive rational diagonal metric, prior weighted algorithm), find spectrum-free interval within [tau,1.5tau], true rank <=R_j/tau by normalized trace, approximate high projector via rational polynomial and pivot to sufficiently small C-metric subspace error (true spectrum bound1, threshold≤1.5tau), verify final rational complement PSD. Polynomial fixed/inversepoly tau. No exact square roots/eigenbasis needed. R=0 => B=0,V=0.

Let Q be rational projection to V_j in C metric on S, and P_S ordinary orthogonal projection to S. Define physical rational PSD rank-r_j

    H_j=(Q P_S)^T C (Q P_S).

For h∈S split p=Qh,q=h-p C-orthogonal. PSD Cauchy:
    h^T B h <=2 p^T B p+2 q^T B q
             <=2 p^T C p +4tau q^T C q
             <=2 h^T H_j h +4tau h^T C h.
Outside support everything zero. Thus B_j<=2H_j+4tau C_j. Unlike ordinary absolute eigen threshold, discarded term bounded RELATIVE to each actual local covariance, so summed C_j<=M controls all blocks without factor #blocks.

Set G_j=8H_j+T_j where T_j=16tau C_j+4 Z_j. Actual selected E_j^T E_j<=G_j by rounding. Aggregate T_j <=(16tau+4(mu+delta)) M. Need output subspaces whose JOINT error controlled by these T_j, not project each domain differently (which could rotate/accumulate Z_j). Next exact factor split.

## 4. Rational pseudoinverse split gives actual OUTPUT subspace and true joint tail

General elementary lemma: actual rational linear E with E^T E<=G=H+T, H,T PSD. ker G⊂ker E. Let U=im(E G^+ H), rational output subspace rank<=rank H. For any h,

    E h = E G^+ G h = E G^+ H h + E G^+ T h.

First term in U. Low term satisfies
    ||E G^+ T h||²
      <= h^T T G^+ G G^+ T h = h^T T G^+ T h
      <= h^T T h.

Last inequality from T<=G: on image G, write T=G^{1/2} D G^{1/2}, 0<=D<=I, then T G^+ T=G^{1/2}D²G^{1/2}<=T (square roots proof only). Thus Euclidean orthogonal projection onto U yields squared error <=h^T T h for every h, exact no rotating tail. G^+ rational computable: rational basis F of im G, G^+=F(F^T G F)^-1 F^T, verified inverse on image, zero on orthogonal complement. Output basis of im(E G^+ H) exact Gaussian. No numerical assumption about small eigenvalues.

Apply lemma with high term 8H_j, low T_j. Obtain actual rational local output space U_j=im(E_j G_j^+ 8H_j) dim<=r_j. Then

    sum_j ||(I-P_Uj) E_j h||² <= sum_j h^T T_j h
      <= (16tau+4(mu+delta))||h||²  for h∈K.

This is genuine JOINT tail independent of number of blocks; all selected marks and subspaces constructed, not supplied. Can verify aggregate rational PSD directly after construction. Mark groups singleton, so within variance sigma0. If original good premise used grouped marks, already included their variance in mu. Rank factor constant1/tau for fixed precision, not sum blowup.

## 5. Actual local net solver and width caveat / optional prior scope cap

Feed actual acquired marks and local output subspaces into previous local marked-net/residual signed-XOR SDP component response DP. Blocks material J_j, each mark singleton assigned to its actual original block, local net radius sqrt(number marked block) weights. Joint tail rho² <=16tau+4(mu+delta). Good comparator H/N<=xi=4(2rho²/9+eta²) (sigma0). Actual uncovered P/N<=4(π+delta). Actual potential free graph (two unmarked labels in covered row) and actual component factor scopes computed AFTER mark selection, verify decomposition. With bag rank b=max sum actual output ranks per bag, b <= (1/tau) max sum R_j on those bags. Prior local solver gives actual legal D/N <=2[P/N+6xi+gamma+2sqrt(2(6xi+gamma))+4zeta] with constant probability/amplification. For fixed epsilon choose π=epsilon/100, mu=delta=tau=gamma=epsilon²/10^6, rho=epsilon/200 (rho²=25eps²/10^6>=24eps²/10^6), eta=zeta=epsilon/1000; strict bound <epsilon by direct constants. Runtime C_epsilon^b poly, plus polynomial local spectral SDP acquisition; QP if measured b=O(log²N), not assumed.

Important caveat: chosen mark set may differ from hidden good one; low interaction width of hidden marks NOT necessarily preserved. State measured width AFTER actual selection. Optional supplied mandatory marks Z give an independent scope cap:
Construct baseline graph on all materials not in Z, add edge between every pair of nonmandatory labels cooccurring in an actual row (clique if three). Components fixed before SDP. Every later potential free graph edge within baseline component (additional marks delete vertices, no new cooccurrences). Every original row with nonmandatory labels touches only one baseline component. For each baseline component T define scope of ALL candidate mark block IDs appearing in any actual row touching T (including mandatory labels and internal labels that could later marked). Add scope for any all-mandatory actual row. Then every actual later residual-component factor scope contained in one baseline component scope, and any all-marked row either original all-mandatory or lies under one such T. Paid rows ignored. A verified tree decomposition of baseline scope cliques with maximum sum R_j on bags therefore upper bounds ANY later factor bag rank by that /tau. The good hidden witness must include mandatory Z. This is measured useful width cap, not universal small baseline graph; if Z empty baseline often huge.

No generic favorable local blocks, existential low joint tail, or low width proved. This extends acquisition beyond supplied local spectral spaces while preserving measured blockwise rank and actual joint physical Hamming bound. No NP/QP/BPP inclusion.
