# Approximate equitable quotient by actual marked variance: weighted threshold proof bank and unconstrained-U physical legal near reduction

2026-12-28 NAV. Prior exact weighted equitable quotient, actual PSD proof loads and common-threshold rounding credited. New robust criterion: marked cells need only small joint real-kernel variance (not exact coherence/odd size); actual one/two-slot local threshold bounds combine fractionally and can be optimized via an explicit rational SDP. Reduces exact-YES vs fixedgap-NO promise to measured weighted UNCONSTRAINED count-one defect objective with actual legal physical trim; no unknown target averaging algorithm or generic cheap backend. Whole-cell weighted legal trim separately pays overshoot. No new raw.

## 1. Actual equitable weighted quotient and target averages

Use actual equitable row/material partition as earlier proof: material sizes m_C, row owner sizes n_R, every actual row R sees slot multiplicities a_RC (sum3), every material C has incident counts b_CR (sum3), n_R a_RC=m_C b_CR verified. Repeated quotient slot allowed. Original exact Boolean target x (hypothetical) has averages p_C in [0,1], row slot sum1 exactly by actual degree balance. Full actual real K=ker A, uniform particular1/3; h=x-1/3 in K and ||h||²=2N/9 by cubic exact count W=N/3.

For any quotient Boolean word y, repeat on all material cells, obtaining actual raw word with

    W=sum_C m_C y_C,
    U=sum_R n_R [actual row count sum_C a_RC y_C !=1],
    D=sum_R n_R [actual row count even].

All counts exact actual original owners, no weighted approximation. Note U (non-one) includes count3 whereas D even only.

## 2. Common threshold rounding and actual local proof options

Fix any actual cell coloring d_C in {+,-}. Use a common uniform t in [0,1]; round y_C=1 iff p_C>=t for +, or p_C>=1-t for -. Both marginals p_C. Endpoints irrelevant measure0. Repeated slots in a row use same actual bit. This is comparison using hypothetical target averages, not algorithm obtaining p.

Let ambiguity q_C=min(p_C,1-p_C). For each row group list finite proof options:
(i) Mark ONE slot a if the other TWO companion slots b,c have opposite colors (thus distinct cell IDs; marked slot may repeat one companion label). Then expected indicator of non-one row <=2 q_a. Proof if p_a<=1/2: companions' selection intervals at opposite ends total p_b+p_c=1-p_a<=1, disjoint, leave gap p_a. Non-one could occur only if companions not exactly one (prob p_a) or marked selected (prob p_a), union bound. If p_a>=1/2: desired marked1 and both companions0; failure probability <= (1-p_a)+p_b+p_c=2(1-p_a), independently of orientation. Works for repeated marked label, dependence irrelevant.
(ii) Mark ANY TWO DISTINCT SLOTS a,b, without orientation condition (their cell IDs may equal, count twice). For any joint rounding with marginals p, nearest integer bit r_i to slot value p_i differs from rounded bit with probability q_i. If nearest deterministic slot sum1, union bound failure<=sum q_i. If nearest sum not1, integer difference from true sum1 at least1<=sum q_i, so same upper bound valid. Moreover q_c=distance(p_c,Z)<=q_a+q_b since p_c=1-p_a-p_b and nearest integers to a,b give an integer comparison. Thus expected non-one indicator<=2(q_a+q_b). No companion coloring needed for this option.
(iii) Pay whole row owner: trivial upper bound1.

All true row count inequalities, no independent-round assumption. For actual fixed coloring, any fractional convex mixture alpha_{R,o}>=0, sum_o alpha=1 of these proof OPTIONS gives valid expected bound (the actual random rounding and its row event identical for all options; just convex combination of upper bounds, not sampling inconsistent row words). Let

    P = sum_R n_R alpha_{R,paid},
    w_C = sum_R n_R sum_o alpha_{R,o} (number of marked slots of C in option o).

Mark multiplicity per option ≤actual row slot multiplicity a_RC (distinct slot choices), hence w_C<=sum_R n_R a_RC=3m_C. Sum actual row-owner expectations:

    E U <= P + 2 sum_C w_C q_C.

If one wants simple previous marked-dictionary form, choose one slot per good row with opposite companions, pay all others; no mixing required. Coloring arbitary/measured; can try several, use bipartite graph of selected companion pairs or other heuristic; no universal favorable cut. Option(ii) ensures a finite proof menu even without useful coloring.

## 3. Actual marked variance PSD certificate and acquisition

For each actual material cell C let T_C be orthogonal projection in physical coordinate space onto mean-zero vectors supported in C (rational I-J/m_C on its block, zero elsewhere). Orthogonal disjoint blocks. For Boolean target x, within-cell variance exact:

    h^T T_C h = sum_{v in C}(x_v-p_C)^2 = m_C p_C(1-p_C).

Since q_C<=2 p_C(1-p_C), actual expected U bound becomes

    E U <= P + 4 h^T M h,
    M = sum_C (w_C/m_C) T_C.

Verify measured rational PSD on real actual kernel:

    lambda P_K - P_K M P_K >=0

where P_K actual rational Euclidean kernel projector. Equivalently with exact kernel basis B, lambda B^T B - B^T M B PSD. Because w_C/m_C<=3, M<=3I; lambda=3 always feasible but unhelpful. Actual variance bound gives for hypothetical exact target

    E U <= P +(8 lambda/9) N.

Some threshold achieves U <= this (piecewise constant finite possible words, average bound). No target averaging computed by solver; existence in actual weighted search space. Stronger than separate approximate coherence tests because joint PSD directly certified. Special case single marked slot per good owner, T=sum over marked cells T_C, ||T h||<=sigma||h|| on actual K: M<=3T ⇒lambda<=3sigma², U<=P+(8/3)sigma² N. Exact coherent mark case sigma0; approximate positive sigma permitted. Two-slot mixture may absorb non-bipartite companion graph cheaply if two cells small variance.

Constructive measured acquisition for fixed actual cell coloring: alpha variables product of finite row simplices, scalar lambda in [0,4], exact linear semidefinite inequality in B coordinates. Minimize normalized certificate P/N+(8/9)lambda. Polynomially many rational variables/constraints and exact PSD verification. If d=dim K=0, variance block void and exact YES impossible unless uniform target (not Boolean), may directly handle; otherwise B^T B rational PD. Strict relative interior exists: each row uniform positive options, lambda=7/2 gives matrix margin >=(1/2) B^T B since M<=3I. Exact rational affine elimination, determinant/coefficient eigen lower bound with polynomial bit length, bounded simplex/interval feasible body. Standard rational weak SDP approximation with this strict interior and exact PSD separation (same previously independently audited rational Gram/cone mixing routine) provides rational feasible certificate arbitrarily close to optimum within prescribed additive precision; or simply choose any rational alpha and compute/check a safe rational upper lambda by inertia. No exact irrational optimum claimed. Only actually verified PSD and strict numeric threshold used. Choosing coloring itself not universally easy; try supplied/measured colors or even constant colors (two-slot options available); no promised useful lambda/P. Actual full cover/equitable checks separate. 

## 4. Rigorous legal treatment, unconstrained weighted U backend

Assume N divisible by3 (necessary for exact YES; otherwise no exact YES in ordinary promise, and generic trim bound below has +2). From any quotient y, repeat to actual raw word. Let q_i^phys be number of actual physical rows count i, computed weighted by owner sizes. Then exact cubic identity

    3 W = q_1 +2q_2+3q_3,
    3(W-N/3) = -q_0+q_2+2q_3.
    D = q_0+q_2; U=q_0+q_2+q_3.

If W<=N/3, already legal D<=U. If overweight tau=W-N/3 integer positive, remove any tau selected PHYSICAL materials (not required whole quotient cell). Each deletion toggles parity of exactly three actual rows, so D_after<=D+3tau=2q_2+2q_3<=2U. Full actual legal word verified. If N not divisible3, use ceil(tau) removals; 3(ceil tau-tau)<=2, so D_after<=2U+2; exact target absent anyway. This is actual trim, may destroy repeated cell coherence, explicitly not a legal weighted quotient candidate in itself.

Consequently weighted quotient backend need not enforce weight: optimize U over ALL cell Boolean assignments. Raw fixedgap-NO at epsilon N implies every repeated candidate has U>=epsilon N/2 (else actual physical trim contradicts), whereas raw exact YES implies some quotient candidate U<=P+(8lambda/9)N from §§1--3. If verified bound STRICTLY <epsilon N/2, and exact or sufficiently accurate measured min-U/near backend available, solve this separated weighted UNCONSTRAINED count-one objective, repeat found word and legal PHYSICAL trim, verify actual D threshold. For approximate backend multiplicative+additive error account before using strict threshold. In exact decision under promise, min-U lower infeasible verifies NO only because exact YES implication proven; raw arbitrary nonpromise not claimed. No generic efficient weighted backend or hidden p computation. This solves the main legality issue without pretending quotient weights indivisible.

If one requires a LEGAL repeated weighted quotient word itself, weaker separate bound: given overweight repeated y, repeatedly delete selected whole cells until W<=N/3. Removed total physical weight r<tau+m_max (m_max max actual cell size; if no overweight remove none). Actual parity toggles <=3r under these grouped bit changes. Exact identity D+3tau<=2U gives LEGAL repeated result weighted

    D_weighted <=2U+3 m_max.

Whole-cell overshoot explicit, not necessarily small (coarse quotient may have giant cells). Can choose subset-sum trim to reduce overshoot mechanically, not universal improvement. Thus raw exact YES implies weighted legal near quotient D<=2[P+(8lambda/9)N]+3m_max. If strict below epsilon N, weighted legal near-vs-fixedgap backend usable with repeated backfill; otherwise no such guarantee. This version normalized gap not exact descent except successful zero-cost exact case. Distinguish optimizing weighted U + physical trim from legal-weighted quotient solution.

## 5. Scope

All actual equitable counts and PSD load checks use original inventory, no hidden deck. Approximate kernel coherence + companion coloring or two-slot options gives robust existence beyond odd-cardinality exact-coherence condition, but general small lambda/P/acquired partition not proven. Algorithm requires weighted actual min-U or legal-near backend with certified threshold, not supplied unknown p. Prior strict unequal odd carrier has exact marked coherence and companion side coloring, a sanity case lambda=P=0; this note adds general measured approximate criterion, no new raw controls. No generic native fixedgap solver or NP/QP/BPP inclusion.
