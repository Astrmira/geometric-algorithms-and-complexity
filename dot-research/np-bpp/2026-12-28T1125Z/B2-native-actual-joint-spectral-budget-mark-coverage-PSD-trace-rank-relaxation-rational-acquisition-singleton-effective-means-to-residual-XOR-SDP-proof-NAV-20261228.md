# Joint spectral-budget acquisition of marked row cover and low effective mean rank

2026-12-28 NAV. Companion to actual approximate marked-group net + signed residual XOR/unary SDP solver. New convex certificate eliminates BOTH supplied mark set and supplied effective subspace (also subsumes favorable approximate group marks). A measured existence of small-effective-rank mark cover gives randomized C_epsilon^{O(R)} poly actual near promise solver via fractional cover/trace PSD, exact threshold rounding and rational spectral subspace. No universal favorable cover or rank R, no general NP inclusion. No new raw.

## 1. Actual singleton mark covariance and measured sufficient existence premise

Actual proper square cubic A on N, real K=ker A, exact rational orthogonal projector M=P_K, d=dim K. Canonical normal v_i=M e_i for each actual material i. For any material subset X, covariance on K

    C_X = sum_{i in X} v_i v_i^T,

and weighted singleton coordinate readout E_X has E_X^T E_X compressed to K = C_X. Always 0<=C_X<=M because sum_i v_i v_i^T=M. For fractional weights x_i∈[0,1], C(x)=sum x_i v_i v_i^T likewise.

Measured good-witness premise: some actual material set X (unknown) covers all but πN physical rows (row covered means at least one marked material), and the singleton readout E_X|_K has squared tail <=mu after rank R approximation (R integer0..d). Equivalently (R+1)-st eigenvalue of C_X on K <=mu by singular values/minmax (if R=d tail0). Can also phrase existence of dimension≤R physical subspace V⊂K with energy of E_X on K∩V^orth <=mu||h||². No generic such set.

This subsumes prior approximate marked GROUP certificate: take X union of its disjoint groups. Singleton selected-coordinate space splits orthogonally into within-group mean-zero part (norm²≤sigma²||h||²) and repeated group means (weighted effective rank R, tail≤rho²||h||²). Compose group-mean output rank-R approximation with actual repetition, within component ignored. Orthogonality yields total singleton map rank-R approximation squared tail <=sigma²+rho². Thus if ANY favorable group mark certificate exists, sufficient covariance premise with mu=sigma²+rho²; no need know grouping. Coverage unchanged. No claim all favorable exact targets admit it.

## 2. Convex fractional cover + spectral trace budget

Variables actual material x_i∈[0,1], actual row paid p_r∈[0,1]; symmetric B supported on K (B=M B M). SDP constraints with measured target parameters π,mu,R:

    sum_{i incident r} x_i + p_r >=1   (every actual row)
    sum_r p_r <= π N
    0 <= B <= M,     trace B <= R
    C(x) <= B + mu M.

If good premise holds, take x characteristic of X, p characteristic of uncovered rows, B=(C_X-mu M)_+ on K (positive spectral excess). At most R positive eigenvalues (others <=mu), each <=1, trace<=R, PSD bounds and inequality exact. Thus real feasible. B need not rational, but weak acquisition with relaxed parameters below.

We actually solve with mu+delta and π+delta for chosen rational slack delta>0, trace budget R unchanged (R=0 separate). Find rational feasible variables and verify all actual original row inequalities, PSD and trace exactly; if none certified report no candidate/UNKNOWN (doesn't prove original raw NO). Existence of favorable original witness ensures strict feasible interior of relaxed problem, as follows.

If d=0, full exact affine solution uniform1/3 only, Boolean exact absent (under YES-vs-gap promise may answer NO but not assert fixedgap). Otherwise 1<=R<=d: known trial point x_i=p_r=1/2, B0=(R/(2d)) M; all actual row cover LHS2, trace R/2, B0 strictly between0 and M on K, C(x0)=M/2. Mix good feasible original solution with this point weight t∈(0,min(1/2,delta/2)] rational. Relaxed row cover slack >=t, all x,p in [t/2,1-t/2]. Paid sum <=πN+tN/2, slack>= (delta-t/2)N. Trace <=R-tR/2. B on K eigen min>=t R/(2d), max<=1-t/2. Relaxed matrix inequality has slack on K >=(delta -t/2) M, since at trial point B0+mu M-C(x0)>=-M/2. Thus strict positive margin in all nonredundant constraints. For R=0, B=0 identically (restrict affine variable away); same x,p mix gives matrix/row/budget strict slack without B interior constraints. good witness rank0 requires C_X<=mu M. If R larger than d cap d.

Precise rational acquisition: express B=F S F^T for rational kernel basis F and free symmetric S, inequalities restricting to K via congruence F^T (...) F, trace via tr(F^T F S). Rational coefficients polynomial bit length; invertible Gram min singular lower in bit sense by determinant bound, so physical strict margins above translate to positive relative feasible-ball radius 2^-poly(input bits,n,log1/delta) in free coordinates. Outer bounds from 0<=B<=M and same rational conditioning. Exact separation for linear constraints and rational PSD negative-vector witness (LDL/elimination). Use standard rational ellipsoid/weak SDP strict-feasibility with explicit slack as prior audited Gram acquisition proofs; produce rational feasible point within RELAXED limits or bounded approximation with still-verified rational inequalities (can reserve half delta during search and verify full delta). No exact optimization of arbitrary semidefinite boundary asserted. Polynomial for fixed/inverse-poly delta, bit bounds as usual. All actual checks required before using; no generic favorable feasible instance. This is search of convex certificate, not underlying Boolean solution.

## 3. Actual discrete rounding and low-rank readout recovery

Given verified fractional certificate, mark actual singleton i if x_i>=1/4. If row uncovered by these marks, all three x_i<1/4, so p_r>1/4 by covering inequality. Thus number P actual uncovered rows <=4 sum_r p_r <=4(π+delta)N. Actual covariance C_X' for selected marks satisfies

    C_X' <=4 C(x) <=4 B +4(mu+delta) M

by termwise PSD scaling. Check coverage/actual covariance again if desired.

For rational tau∈(0,1/4], acquire actual rational physical subspace V⊂K dim r'<= R/tau with verified

    z^T B z <=2 tau ||z||²   for all z∈K perpendicular V.

Use prior audited rational weighted spectral filter: restrict B to K with rational basis/metric, find threshold gap via inertia in [tau,1.5tau], choose true high subspace rank ≤R/tau (trace B<=R), approximate by rational sign polynomial and weighted greedy independent pivots with sufficiently small subspace error; since B<=I, projection mismatch norm small enough gives numerical tail <=2tau (e.g. true threshold<=1.5tau, squared leakage<=tau/2). Exact rational final check on complement via projectors. Polynomial for fixed/inverse-poly tau, no hidden irrational coefficients. For R0 take V0, B=0. Only actual verified V usable; no generic small true covariance rank assumed beyond measured budget.

For h∈K,

    ||E_X' (I-P_V)h||²
      = ((I-P_V)h)^T C_X' ((I-P_V)h)
      <=4(mu+delta+2tau)||h||².

Thus output subspace U=E_X'(V) of marked singleton mean coordinates has dim≤r'; orthogonal projection onto this U gives tail no worse than approximation E_X'P_V h. Exact rational readout tail certificate verify directly. All groups singleton so within-group variance sigma=0. This jointly acquired actual mark set + effective mean subspace without any supplied V, X, grouping, target, or guess of their identities.

## 4. Instantiate direct near solver, measured complexity

Use previous approximate marked net + actual residual signed-XOR/unary SDP theorem (same actual physical rows, coverage P, sigma0, tail rho² bounded as above). It enumerates rational mean e-net, fixes marked guesses, exact residual signed clauses, verified rational Gram and finite common Gaussian rounding, physical legal trim. With

    xi =4(2rho²/9+eta²),
    D/N <=2[P/N+3xi+2sqrt(12xi+2gamma)+4zeta]

on good target net candidate and constant probability, where eta grid step, gamma graph SDP slack/N, zeta finite sign-law error. Amplify and full actual row parity/weight verify. No approximate target means optimizer needed. Under exact YES vs true fixedgap NO epsilon, choose fixed rational parameters tiny so displayed bound <epsilon. Explicit conservative example for 0<epsilon<=1 (rational lower bound if needed):

    π=epsilon/100,
    mu=delta=tau=gamma=epsilon²/10^6,
    rho=epsilon/200   (rho²=25 epsilon²/10^6 >=4(mu+delta+2tau)),
    eta=zeta=epsilon/1000.

Then P/N<=.04 epsilon +.000004 epsilon²,
xi<.000027 epsilon², sqrt(12xi+2gamma)<.019 epsilon, and final bound <.17 epsilon (certainly <epsilon). Use actual verified tail and counts if tighter. N divisible3 for exact YES; otherwise exact YES absent under promise (generic physical trim +2 as previous).

Feasibility/acquisition polynomial for fixed epsilon, spectral rank r'<=R/tau, so direct net runtime randomized C_epsilon^{O(R)} poly(N), with constant factor1/tau in exponent (fixed gap). Polynomial for measured R=O(log N), QP for R=O(log²N). Can try increasing R within desired resource cap, no known hidden R needed for conditional existence; actual output always verified. Under promise and verified good-witness existence this gives decision, otherwise failure no universal conclusion. Good feasible witness premise is existential property of actual input, NOT supplied X or V and not established for arbitrary true YES. Prior approximate groups also reduced to this premise. No generic small R or π,mu guarantee; separate strict YES family barrier proves not universal. No NP/BPP inclusion.
