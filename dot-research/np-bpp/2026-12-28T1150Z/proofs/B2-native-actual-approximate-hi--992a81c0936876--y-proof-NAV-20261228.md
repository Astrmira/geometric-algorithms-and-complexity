# Approximate hidden orthogonal core: conditioned cross completion and residual threshold recovery

2026-12-28 NAV. Robust extension of exact three-anchor latent rank-k projector completion and prior approximate residual-packet spectral nets. Explicit numerical stability without ambient sqrt(N) error (use offblock operator and only k anchor columns). Measured anchor conditioning and internal residual connectivity gap; no universal existence. No new raw control.

## 1. Actual projector and approximate residual blocks premise

Actual M=P_K rational orthogonal kernel projector. Assume (existence premise) an EXACT rank-k orthogonal core projector P=U U^T with U real orthonormal columns, im P⊂K. (The core projector rational need not be supplied; here U may irrational.) True residual R=M-P orthogonal projector. Hidden coordinate partition into blocks, D=blockdiag R_CC, Delta=R-D, ||Delta||_op<=delta. So residual approximate block diagonal, core exact rank k. Assume three size-k anchor sets A,B,C touch mutually disjoint collections of hidden residual blocks, and each k×k core row submatrix U_A,U_B,U_C has smallest singular value >=s>0 (s<=1 since submatrix of orthonormal-column U). At least two anchor sets outside block of each physical material. No hidden anchor locations, conditioning or partition known by algorithm; bounds prove success if premise and constants.

For distinct anchor sets cross M_AB=U_A U_B^T+Delta_AB, likewise others. Perturb matrix op norm <=delta since submatrices. Exact hidden U_A,U_B,U_C each norm<=1, cross true min singular>=s². Assume

    delta <= s^6/18,     xi:=24 sqrt(k) delta/s^8 <=1/4.

These imply delta<=s²/2 (k>=1 and s<=1). Let true G=U_A U_A^T positive definite min >=s², true normalized W=U U_A^-1 (singular min>=1, norm<=1/s, W_A=I). Need approximate its range only.

## 2. Cross inverse/Gram bounds, actual rational estimates

For any cross matrix true K0 and observed K=K0+E, ||E||<=delta, ||K0^-1||<=1/s². Neumann or inverse difference gives

    ||K^-1||<=2/s², ||K^-1-K0^-1||<=2delta/s^4.

Form observed G_raw=M_AB M_CB^-1 M_CA, take symmetric G'=(G_raw+G_raw^T)/2. True product G (as exact proof). With true cross factors norm<=1, observed<=2, split product error into first factor, middle inverse, last factor:
    ||G'-G|| <=4delta/s² +4delta/s^4 +delta/s² <=9delta/s^4.
By delta<=s^6/18, G' SPD min>=s²/2, inverse norm<=2/s², inverse error <=18delta/s^8.

Actual rational row estimates for every i:

    w_i^A=M_iA (G')^-1,
    w_i^B=M_iB (M_AB)^-1,
    w_i^C=M_iC (M_AC)^-1.

Last two are same exact-normalized formula as prior (for exact case G W_B^T=M_AB etc); direct cross inverse avoids error amplification through separately estimated W_B. On GOOD rows i outside all hidden blocks touched by anchor set A, M_iA=U_i U_A^T+Delta_iA; true expression U_i U_A^T G^-1=U_i U_A^-1=W_i. Similarly B,C with cross inverse outside their anchor blocks. Each material has ≥2 good estimates.

Quantify globally over each good row set, NOT independent per-row bound summed N times. Anchor-restricted Delta columns have Frobenius <=sqrt(k) delta (each column norm<=delta; subset rows doesn't increase). On good rows exactly these offblock errors. True cross stack U_good U_D^T Frobenius<=sqrt(k) (U orthonormal columns and U_D norm<=1). Thus

    ||w^A-W||_{F,good A} <=2 sqrt(k)delta/s² +18 sqrt(k)delta/s^8
                         <=20 sqrt(k)delta/s^8;
    ||w^B-W||_{F,good B}, ||w^C-W||_{F,good C}
                         <=2 sqrt(k)delta/s² +2 sqrt(k)delta/s^4
                         <=4 sqrt(k)delta/s^4.

Take COORDINATEWISE median of the three rational estimated row vectors (unlike exact vector-majority equality). At each material i and each core coordinate, at least two estimates good, median lies between those two numbers (or within if third also good); its squared error from true entry <=sum squared errors of the good estimates. Sum over all coordinates/materials:

    ||W_est-W||_F² <= (20²+4²+4²) k delta²/s^16,
    ||W_est-W||_F <=24 sqrt(k)delta/s^8=xi.

No sqrt(N) loss; uses offblock operator on k anchor columns. All computed W_est entries rational.

Project into actual kernel: W_hat=M W_est, true W in K, norm error <=xi. True min singular W>=1, hence W_hat full rank k since xi<=1/4. Rational actual orthogonal projector P_hat=W_hat(W_hat^T W_hat)^-1 W_hat^T inside K. Bound core projector error: for unit y in im W_hat, represent with coefficient norm<=1/(1-xi), distance to im W <=xi/(1-xi); for unit in im W, coefficient norm<=1, distance to im W_hat<=xi. Using P-P_hat=(I-P_hat)P - P_hat(I-P) and directional distances,

    ||P_hat-P|| <=xi+xi/(1-xi) <=3xi =: E0.

No guarantee P_hat equals hidden true core; it is actual exact orthogonal core in K near it. Verification of projector/range and actual downstream residual done rationally.

## 3. Residual block threshold recovery and actual certificate

Actual residual \hat R=M-P_hat orthogonal projector. ||\hat R-R||<=E0. For original hidden partition, offblock op now

    ||\hat R-blockdiag(\hat R_CC)|| <=delta+2E0

because difference plus its block diagonal each op<=E0 (principal block norm<=full). To recover hidden partition mechanically assume each hidden residual block has spanning tree using actual true internal entries |R_ij|>=beta (singleton vacuous), with STRICT beta>delta+2E0. Across blocks |R_ij|<=delta, so observed cross entries <=delta+E0. On those internal spanning edges observed abs >=beta-E0. Threshold t strictly between delta+E0 and beta-E0 recovers EXACT hidden blocks as connected components: no cross edge, spanning connectivity inside. Sweep all distinct exact rational offdiagonal abs entries/midpoint thresholds of \hat R, compute actual components; includes this separation interval without knowing delta,beta. Even if premise fails, any candidate partition may be tested by actual offblock PSD norm bound and downstream width; no hidden recovery inferred from threshold alone.

Mechanical search enumerate ordered disjoint k anchor sets A,B,C (<=N^{3k}), compute cross inverses/symmetric G', reject singular/non-PD, median estimates, actual kernel-projected rank-k check. For each candidate core sweep thresholds, verify actual offblock op via rational PSD ±bound and actual local spectral spaces/row factor width as previous approximate packet solver. On premise at least true anchor triple + threshold yields above certified small offblock <=delta+2E0 and hidden partition. No anchors/conditioning input needed to try; bound analysis conditional on their existence. Runtime N^{O(k)} times polynomial exact rational arithmetic and threshold candidate evaluation; if k=O(logN) QP search. Prior approximate global-core/local-net promise solver can consume passing actual core/partition (measured local ranks and bag width additionally needed); no automatic width from approximate projector (unlike exact zero residual where rows touch at most one component).

No guarantee approximate latent block decomposition, anchor conditioning, strong spanning-edge gap, sufficiently small delta or low ranks, no generic NP inclusion. Exact hidden-core case delta0 recovered by preceding vector-majority proof; this extension quantifies stability and exact actual rational construction, no sampled raw.
