# Signed SDP gauge rounding for measured near-balanced curvature graphs

2026-12-28 C7. Follows actual equality-penalty curvature correction. Uses STANDARD Goemans–Williamson hyperplane rounding (M. X. Goemans, D. P. Williamson, JACM 1995, primary author PDF https://www-math.mit.edu/~goemans/PAPERS/maxcut-jacm.pdf ; also prior NAV rational Gaussian rounding co-credit). Goal here is near-zero signed frustration with expected square-root error, and exact physical near guarantee when measured derivative-weight/optimum favorable; not new MaxCut SDP or generic favorable graph. Finite rational implementation and high-probability verified gauge included. No raw.

## 1. Actual curvature graph, baseline and residual signed frustration

On verified actual target-covering affine odd chart, independent parameters b, all original physical rows odd. F=Q3 true count3 actual rows, W=N/3+2F/3. For each interacting parameter pair obtain VERIFIED nonnegative derivative range bounds

    lambda^+_ij ≥ max(0,max_context D_ijF),
    lambda^−_ij ≥ max(0,−min_context D_ijF),

where D mixed finite difference. Measured exact derivative scopes/oracles or conservative explicit bounds; no general efficient exact extrema. If some actual parameters U pinned with ALL assignments considered, use these bounds uniformly on surviving pairs; U=empty allowed. Under gauge signs epsilon_i=(-1)^g_i, mixed positive bound is lambda^+ for same epsilon, lambda^− for opposite. Thus actual curvature correction (previous proof) uses

    Lambda(g,U)=sum_{ij outside U} [ lambda^+ if same, lambda^− if opposite ].

Per pair define baseline b_ij=min(lambda^+,lambda^−), residual weight w_ij=|lambda^+−lambda^−|, preferred sign product sigma_ij=+1 if same cheaper, −1 if opposite cheaper (ties w=0 ignore). Let

    B0=sum b_ij,   M=sum w_ij,
    C(epsilon)=sum w_ij 1[epsilon_i epsilon_j≠sigma_ij].

Then exactly Lambda=B0+C, all rational nonnegative. Baseline unavoidable for fixed pin set. Let C*=min_epsilon C. If M=0 arbitrary gauge exact residual optimum0; or signed DSU can find exact zero residual if preferred signs coherent. Otherwise optimize approximately as below, no density/width/OCT assumption required (near-small optimum measured/certified separately).

## 2. Standard signed Gram relaxation, ideal Gaussian square-root loss

On n active survivor coords (those in residual edges), minimize

    Phi(G) = sum_{ij} w_ij (1−sigma_ij G_ij)/2
    over real symmetric G PSD, G_ii=1.

Rank-one signs feasible, each term equals indicator loss w, so SDP optimum S≤C*. For any feasible G, choose unit vectors v_i with inner products G_ij (dimension ≤n). Standard normal Gaussian vector Z isotropic, epsilon_i=sign(v_i·Z). For desired product sigma, violation iff signs of v_i·Z and sigma v_j·Z differ; angle theta between v_i and sigma v_j∈[0,pi]. By rotational invariance in their span, violation probability theta/pi (also exact at degenerate parallel/antiparallel angles). This is standard GW hyperplane formula. For near-zero disagreement, simple inequality

    theta/pi ≤ sin(theta/2) = sqrt((1−cos theta)/2),

by sine concavity on [0,pi/2]. Hence weighted ideal expected violation

    E C ≤ sum w_ij sqrt((1−sigma G_ij)/2)
        ≤ sqrt( M Phi(G) )                                      (1)

by Cauchy–Schwarz. This is not constant-factor approximation to minimum frustration; deliberately useful near zero. We only use standard GW formula, no new approximation theorem claim.

## 3. Rational feasible near-optimum SDP and stable unit vectors

Let rational 0<alpha≤1 be accuracy parameter, M>0. Compute exact rational PSD diag1 G with Phi(G)≤S+alpha² M/4, via standard weak convex optimization of elliptope (ellipsoid). Clarify rational feasibility: work in offdiagonal affine space, bounded |G_ij|≤1, identity matrix has full relative ball of Frobenius radius say1/2 within PSD. Strong linear PSD separation polynomial-bit: if rational symmetric matrix not PSD, symmetric Gaussian/LDL elimination gives rational v with v^T G v<0, violated linear inequality. For example negative diagonal gives unit witness; zero diagonal with nonzero cross entry gives two-coordinate negative by choosing its coefficient with suitable rational large sign; positive pivot reduces to Schur complement and lifts witness. Fraction-free/determinant bit bounds ensure rational elimination polynomial. With rational linear objective, bounded set and explicit interior ball yield feasible rational additive optimization by standard ellipsoid weak-optimization machinery. For robust threshold search, mixing optimum with small identity fraction creates ball of radius proportional to fraction and costs at most M times fraction; rational ellipsoid feasibility finds feasible points within such slack. Thus no exact SDP optimum rationality assumed and no accepting a non-PSD approximate matrix. Check returned G exactly.

For stable rational vector approximation, put tau=alpha²/4, G'=(1−tau)G+tau I. Then G' rational SPD, diag1, eigenvalues ≥tau, objective

    P := Phi(G') ≤ S+alpha² M/4+tau M/2 ≤ S+alpha² M.

Take exact rational LDL^T decomposition G'=L D L^T (positive pivots since SPD); actual unit vectors v_i rows of L sqrt(D). Rational elimination coefficients have polynomial bit lengths by determinant bounds. Approximate each positive sqrt(D_jj) by rational binary bisection to sufficient precision, yielding rational vectors tilde v_i with individually certified Euclidean error≤delta_v (can use max entry of L and n times per-root absolute errors). No need exact irrational factor. G' exact PSD and P exact rational measured.

## 4. Finite rational hyperplane sampling, explicit coupling and success probability

For completeness, ideal Gaussian rounding replaced by a finite rational sampler with total sign-error probability<alpha under a coupling. This is standard numeric discretization, prior NAV finite Gaussian rounding credited.

Let R positive integer ≥sqrt(8n/alpha) (coarse ceil(8n/alpha) sufficient), dyadic h≤alpha/(64 n²) within factor2 of that upper bound, and delta_v≤alpha/(64 n² R). R integer multiple of dyadic grid h. Partition [-R,R] into K=2R/h equal cells, use their rational midpoints. K polynomial in n,1/alpha. For each coordinate, sample approximate truncated Gaussian midpoint law; exact target cell weights proportional

    a_cell = integral_cell exp(−x²/2) dx.

These positive integrals computable to rational absolute error ≤alpha/(64 n K) in polynomial bit time: expand Taylor of exp(−z) on z=x²/2≤R²/2. Taylor remainder at nonnegative z ≤ z^{m+1}/(m+1)! (Lagrange derivative exp(−xi)≤1). Choose m+1 sufficiently larger than R² (e.g. ≥6R²) and required log inverse error, so factorial bound gives uniformly exponentially small absolute error (integration cell length≤1). Integrate finite polynomial exactly over dyadic rational endpoints by rational arithmetic; degree and coefficient/intermediate bits polynomial in R²,log inverse error,log grid denominator. Clamp any tiny negative approximated cell integral to0, not worsening absolute error. True sum weights ∫_{−R}^R exp(−x²/2) dx≥1 for R≥1 (already integrate [−1,1], lower 2 exp(−1/2)>1). Thus total abs weight error ≤alpha/(64n), normalization stable and normalized law TV ≤alpha/(32n) (in fact ≤error/true sum). Approximate this probability vector by dyadic multiples of 2^(−Bbits) with total TV≤alpha/(32n) (round down and place remaining mass in one cell, choose 2^Bbits≥64 n K/alpha). Sample with Bbits uniform fair bits and rational cumulative integer bins. So per-coordinate TV ≤alpha/(16n) <alpha/(8n). Independent coordinates from this finite law produce rational tilde Z.

Couple to ideal iid standard Gaussian Z. By Chebyshev union, probability some |Z_j|>R is ≤n/R²≤alpha/8. Conditional on all inside, law is independent truncated Gaussian coordinates. Round to cell midpoints, and use maximal coupling to the sampled approximated midpoint coordinates; product mismatch prob ≤n times per-coordinate TV ≤alpha/8. On good event all original coordinates bounded R and each midpoint error≤h (even h/2). Consequently ||Z||≤R sqrt(n), ||tilde Z−Z||≤h sqrt(n), and for any i,

    | tilde v_i·tilde Z − v_i·Z |
        ≤ delta_v R sqrt(n)+(1+delta_v) h sqrt(n)
        ≤ 3alpha/(64 n^(3/2)) ≤ alpha/(8n) = kappa.

Ideal score v_i·Z standard normal (unit v_i). Probability |score|≤kappa ≤2kappa/sqrt(2pi)≤kappa; union over n ≤alpha/8. Therefore with total probability at least1−alpha (conservative total three alpha/8 bounds), every sign of rational tilde v_i·tilde Z matches ideal Gaussian sign. Ties choose deterministically (do not occur on good event). This coupling is only a proof of distributional closeness, not need ideal Gaussian generation in algorithm. Algorithm itself finite rational sampling and exact rational score sign. Every gauge cost C evaluated exactly.

On mismatch event cost at most M, ideal bound (1) with G' yields

    E finite-sampler C ≤ sqrt(M P)+alpha M
                      ≤ sqrt(M S)+2alpha M
                      ≤ sqrt(M C*)+2alpha M.                   (2)

First expression uses measured feasible P, second sqrt(a+b)≤sqrt a+sqrt b. Markov for nonnegative cost: each independent sample achieves cost≤2[sqrt(M P)+alpha M] with probability ≥1/2 (positive since alpha,M>0). Repeat ceil(log2(1/delta)) independent samples for 0<delta<1/2 (or at least1), take lowest EXACT measured C. With probability≥1−delta output satisfies

    C_out ≤ 2 sqrt(M C*) + 4alpha M,                            (3)
    Lambda_out ≤ B0+2 sqrt(M C*)+4alpha M.

Measured alternative bound 2[sqrt(M P)+alpha M] valid with same success probability. No reliance on unknown C* for output checking: actual achieved Lambda computed exactly. Runtime polynomial in explicit graph/weight bit length, n, 1/alpha, log(1/delta), all finite sampling/approximation as above; SDP optimization only weak accuracy needed. Randomized measured solver, no claim deterministic hyperplane derandomization here.

## 5. Actual derivative total weight bound from physical support cap, and fixed-gap criterion

In actual odd chart, F=Q3=(3W−N)/2 exactly by incidence. Group original physical material readouts into same actual normal labels and offset counts, net residual actual integer weights w_S^mat with sum ≤N, signed spin coefficient W has magnitude w_S^mat/2. Therefore F coefficient has magnitude 3 w_S^mat/4. Its pair mixed derivative on any context is 4 times the sum of containing coefficients times other context spins, so exact absolute range bounded

    |D_ijF| ≤ A_ij := 3 sum_{S⊇{i,j}} w_S^mat.

Different notation w_ij above denotes signed curvature residual edge weight, not physical material count. Clamp both VERIFIED derivative range bounds lambda^+,lambda^- to min(their current value,A_ij); this remains safe. If measured original parameter support size≤r for every nonzero physical net label, then

    M = sum |lambda^+−lambda^−|
      ≤ sum_ij A_ij
      = 3 sum_S binom(|S|,2) w_S^mat
      ≤ 3 binom(r,2) N = C_r N.                                 (4)

Even if r large, actual A sum measured; no favorable generic basis assumption. Same bound applies surviving pairs after optional pin set U. Baseline B0 also ≤sum A, but need actual small B0 for near criterion. This count uses actual net material weights and exact physical Q3 relation, not arbitrary row coefficient scaling.

Earlier positive-curvature equality penalty correction: for chosen gauge, F minus sum_{surviving pairs} lambda(g,U)/2·1[equal gauge bits] is submodular in each actual pin branch; pointwise removed nonnegative correction ≤Lambda/2. Exact rational SFM all 2^|U| pins, true best F yields on genuine YES Q3≤Lambda/2, and arbitrary odd weight trim deletes W−N/3 actual IDs ⇒ legal D≤2Q3≤Lambda. All original physical rows and legal W checked. Here no pins needed if gauge criterion itself small; optional measured |U| factor. No physical labels or constraints dropped.

Thus sufficient measured condition for fixedgap epsilon: e.g. if M>0,

    B0 ≤ epsilon N/4,
    C* ≤ epsilon² N²/(64 M),
    alpha ≤ min(1, epsilon N/(16 M)),

then bound (3) gives Lambda≤3epsilon N/4<epsilon N with probability≥1−delta. With measured cap r and C_r>0, sufficient C*≤epsilon² N/(64 C_r), alpha≤epsilon/(16 C_r) (or smaller), plus B0 small. For r fixed and epsilon fixed this is polynomial. M=0 handle baseline exactly. One can similarly use actual feasible SDP P bound from §4; no need know or certify C* precisely if achieved curvature already verified.

Crucial output protocol: evaluate actual rational Lambda of chosen gauge. If Lambda<epsilon N and chart coverage verified, perform exact correction-SFM rounding and actual legal result. On true YES guaranteed D<epsilon N; if actual result fails gap threshold, exact YES impossible under verified bound, so promise NO. If legal D<epsilon N, exclude gap NO. If random gauge search fails to find small measured Lambda, report mechanism UNKNOWN or try another verified backend; failure not NO. Therefore no false decision from failed random approximation, only conditional success probability under measured small-frustration assumption. No generic small baseline, frustration, support cap or target-safe chart acquisition.

No new raw stock, no generic near-balanced signed graph assertion. Standard GW primary and earlier NAV rational-grid rounding credited.
