# Constructive effective average-rank net backend for weighted approximate quotients

2026-12-28 NAV. Prior actual effective anchor spectral net (rational inertia/sign filter, constant-base lattice net), weighted row-scope quotient, approximate marked variance/imbalance common-threshold proof credited. New: removes need for external weighted min-U oracle on measured low effective dimension of the ACTUAL averaged kernel. Construct actual net/threshold words and physical legal trim, not unknown target averaging algorithm. Conditional deterministic C_epsilon^r poly fixedgap promise solver on measured certificate. No generic small average rank, lambda/kappa or quotient, no NP inclusion. No new raw.

## 1. Verified actual quotient certificates and averaged target geometry

Actual proper square cubic physical inventory A on N. Material cells C cardinal m_C, row owner groups R with identical actual cell-slot counts a_RC, weights n_R. No full deck/equitable assumption needed. All physical incidence scope/counts checked, weighted y repeat backfill actual W,U,D identities as previous.

Use prior measured common-threshold proof:
- fixed cell signs d_C;
- actual owner proof-option mixture with paid P, marked weights w_C/m_C mean-removal matrix M_var, verified rational lambda PSD on K;
- actual column imbalance L with rational kappa PSD on K, zero for kernel-balanced quotient.
For ANY hypothetical exact raw target x, h=x-1/3 in actual real K=ker A, let p_C mean of its bits on cell C. Prior threshold proof for these averages:

    E_t U(round_d(p,t)) / N <= B,
    B = P/N + (8/9)lambda + (2 sqrt(2)/3)kappa.

Actual weighted U is non-one row count (includes count3). This formula allows non-equitable averaged row errors; exact coherent balanced case B=0. All constants measured verified from actual matrix, no hidden h.

Define actual rational mean map E: physical N coordinates -> k cell coordinates, (E h)_C=(1/m_C) sum_{v∈C} h_v. Weighted norm on cells W=diag(m_C), ||z||_w²=z^T W z. Then E^T W E=P_H physical orthogonal averaging projector. Thus E|_K has operator norm <=1. Actual target p=1/3 + E h, ||h||²=2N/9 by cubic exact Boolean count, so weighted ||E h||²<=2N/9 (also coordinate range [-1/3,2/3] gives <=4N/9). Importantly averaged readout rank/spectrum can be far smaller than full K: private contrast modes can average out even when noncoherent cells.

Choose rational rho>0 and actual rational subspace U of cell coordinate space, dim r, weighted orthogonal projection P_U, with VERIFIED tail

    ||(I-P_U) E h||_w <=rho ||h||   for every h in K.

Exact rational PSD: with P_K actual rational kernel projector and basis U_0 of U,

    rho² P_K -
      P_K E^T [W-W U_0 (U_0^T W U_0)^-1 U_0^T W] E P_K >=0.

Omit subspace term for U=0. This is actual mean readout, not a supplied target. Mechanical acquisition by previous exact rational inertia/sign-polynomial/weighted pivot theorem: apply to selfadjoint C=E P_K E^T W, now eigenvalues in [0,1]. Find rational spectrum-free threshold in [rho²/4,rho²/2] of inverse-poly gap via k+1 windows/inertia, rational sign polynomial filter, greedy exact weighted-independent columns, high-precision subspace perturbation bound and final rational PSD verification. Previously C3/Graph independently audited proof applies verbatim with actual E (used only algebraic map and norm upper; now bound1 instead of N). Result rank r<=#eigenvalues>rho²/4, polynomial bit/time for fixed rho; supplied verified subspace also fine. No universal small r.

## 2. Rational constant-base net and clipping error

Unknown target projection u*=P_U E h lies in weighted ball radius (2/3)sqrt(N) in U. Construct exact rational weighted orthogonal grid as prior net lemma: r=0 just zero; otherwise rational weighted Gram-Schmidt gives orthogonal basis, scale each by dyadic rational so step lengths between eta sqrt(N/r)/2 and eta sqrt(N/r) (exact squared comparisons), enumerate integer coefficient vectors with weighted norm<=2sqrt(N) via remaining squared-radius recursion. For fixed eta>0 rational <=1. Some grid u within eta sqrt(N)/2 of u* by coordinate-wise nearest rounding (inside larger radius). Number grid points <=(C/eta)^r by disjoint boxes centered at lattice points, volume each >=(eta sqrt(N/r)/2)^r, all inside radius(2+eta/2)sqrt(N), unit r-ball volume <=(C0/sqrt(r))^r via Gaussian integral; sqrt(r) factors cancel. Prefix recursion at most r+1 times full count (zero extend). Exact integer/rational comparisons, bit lengths polynomial. No r^{r/2} penalty.

For chosen u, orthogonal tail + grid error gives

    ||p-(1/3+u)||_w² <= (2 rho²/9 + eta²) N.

Define q_C=clip_{[0,1]}(1/3+u_C) rational, coordinate clipping cannot increase distance to true p_C in [0,1]. Thus weighted L1 error by Cauchy:

    sum_C m_C |p_C-q_C|
       <=sqrt(N) ||p-q||_w
       <= E0 N,     E0=sqrt(2 rho²/9+eta²).

All good-grid existence argument uses unknown target only for analysis; algorithm enumerates full net regardless.

## 3. Coupled threshold true U and concrete search

For each grid candidate q, round with SAME chosen cell signs d and common threshold t:
- plus cell selects iff p_C (or q_C) >= t,
- minus cell selects iff p_C (or q_C) >=1-t.
For each cell probability two rounded bits differ under same uniform t exactly |p_C-q_C| (interval symmetric difference). Repeating each rounded assignment to its actual material cell gives expected physical Hamming <=E0 N for good net. Actual row count-one defect indicator changes by at most one per touched actual row; each physical bit influences exactly3 row owners. Therefore (no independence needed)

    E_t U(round_d(q,t)) <= E_t U(round_d(p,t)) +3 E0 N
                       <= (B+3 E0) N.

Some threshold for this q achieves bound. To acquire mechanically, for EVERY rational grid q enumerate its actual threshold breakpoints: q_C for plus, 1-q_C for minus; sort distinct values in [0,1] with endpoints0,1. Choose rational midpoint of each nonempty consecutive open interval. There are at most k+1 such intervals, and actual rounded assignment constant on each. Endpoint-only patterns irrelevant to uniform-average existence. Evaluate true weighted U=sum n_R [row weighted count !=1] on each. Keep minimum actual candidate among all nets/thresholds, with physical material assignments. No unknown p, no weighted min-U backend required, only prior measured certificate and subspace. Polynomial evaluation (or full row checks), exact rational decisions.

Repeat chosen y on physical cells. Perform ACTUAL LEGAL physical trim (can break repetition): if W<=N/3, D<=U; otherwise for 3|N remove W-N/3 selected physical materials. Exact identity D+3(W-N/3)=2q2+2q3<=2U, degree3 parity toggles, so legal D<=2U. Verify actual output row parity and W. If N not divisible3, exact YES impossible (precheck in promise); generic trim additive2 as earlier. No weighted whole-cell legality claim, no overshoot because physical bits can be individually removed.

Thus on exact raw YES, deterministic search finds actual legal word with

    D/N <= 2(B+3 sqrt(2 rho²/9+eta²)).

For promised fixedgap-NO (all actual legal D>=epsilon N), no returned actual verified word can pass threshold. If measured certificate ensures STRICT upper <epsilon, this is a promise decision algorithm: enumerate, return YES only if actual legal D<epsilon N; otherwise NO UNDER supplied promise and this measured guarantee. For arbitrary exact decision no near witness suffices. Numeric comparisons use conservative rational upper bounds on square roots.

Choose e.g. measured B<=epsilon/4 and rho,eta positive rational <=epsilon/100 for fixed gap <=1; then strict bound <epsilon. Runtime (C/eta)^r poly(N, input bit lengths,1/rho), includes mechanical subspace/PSD proof and threshold search. For fixed epsilon C_epsilon^r poly; polynomial on r=O(log N), QP if r=O(log²N). If choose parameters based on smaller measured margin, include their dependence; no generic fixed timing. No tail, imbalance, coloring, marking or rank theorem promised on arbitrary input, but all conditions mechanically verifiable. Unlike previous weighted quotient approach, no separate weighted min-U oracle when this rank condition holds.

## 4. Strict average dimension distinction on previous actual four-cell carrier

Previous actual connected loggirth A-anchor plus small/big private component merged four-cell quotient (X0,X1,U_bulk,V_bulk) has actual full real d=1+2L with independent private contrasts on each new sheet. Kernel-balanced exact, mark anchors coherent and color U,V opposite, so P=lambda=kappa=0. Averaged homogeneous vector across four cells always

    (a,a,u,-a-u)

by common anchor a, balanced component side counts. u can vary independently of a, so average readout rank exactly2; large nonrepeat physical kernel modes disappear under averaging. Thus verified zero-tail rank2 quotient net acquisition possible independent of growing L. This carrier itself has tiny quotient and simpler exact solutions, not a claim net uniquely solves it; shows actual effective average dimension can be dramatically smaller than physical kernel even with noncoherent cells and non-equitable row weights. No new sampled stock. General algorithm useful on larger quotients if measured effective mean rank small; no universal existence.

This is a conditional actual near promise backend, not an unconditional native fixedgap solution or NP inclusion.
