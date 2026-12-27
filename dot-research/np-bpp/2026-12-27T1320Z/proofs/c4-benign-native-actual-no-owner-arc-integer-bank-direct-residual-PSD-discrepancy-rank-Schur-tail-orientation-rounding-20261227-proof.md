# Actual no-owner orientation: direct residual PSD discrepancy rounding and rational Schur top/tail acquisition

2026-12-27, C4. Companion to the exact PSD MaxQP orientation-energy theorem. This is a direct residual-energy algorithm rather than a constant-factor maximization of captured energy. Still measured/conditional, no universal small rank or tail.

## 1. The actual residual is a positive semidefinite sign quadratic

Use the actual integer homogeneous direction bank h_i, unit weights for eventual lattice rounding (optional nonnegative rational weights otherwise), canonical row order a,b,c and physical orientation signs epsilon from the main theorem. Let D be the signed gradient matrix of ALL canonical directed row pairs a→b,b→c,c→a, so D^T D=L, the actual co-row multigraph Laplacian. For each h define a matrix P(h) of 3N physical arc occurrences by N actual rows; in row r's three canonical arc slots the only nonzero column is r, with entries (h_c,h_a,h_b). The previous exact forward/reverse formulas imply, for sign epsilon, after multiplying each physical residual by its own harmless sign if necessary, the total squared quotient residual is

        q_{2,epsilon}(h)^2 = min_t ||D t + (1/2) P(h)epsilon||_2².

Indeed forward residuals are -h_third/2-d and reverse -h_third/2+d, so the signs only change the residual's overall sign and the selected row epsilon. The matrix D is fixed independent of orientation. Orthogonal projection away from im D yields

        K = sum_i w_i P(h_i)^T (I-D L^+ D^T) P(h_i) >=PSD 0,
        E(epsilon) = (1/4) epsilon^T K epsilon.

All actual matrices rational, true orthogonal projection can be computed by anchored Gaussian elimination just as in the main theorem. Let D_load be the diagonal matrix whose row r entry is sum_i w_i sum_{v in r} h_i,v². Then P(h) has disjoint column supports, P(h)^T P(h) diagonal, and D^T P(h)=B(h). Thus K=D_load-M, precisely equivalent to the previous E=C-1/4 epsilon^T M epsilon because epsilon_r²=1 and tr(D_load)=4C. In particular the residual SDP minimum is nonnegative; it is not an arbitrary MaxQP offset. The PSD expression holds for arbitrary REAL eps too as the relaxed least-square energy, but only a sign vector chooses a valid actual row orientation.

## 2. Deterministic rank discrepancy rounding

For any rational PSD K, set u=0 in the cube [-1,1]^N with Ku=0. Mechanically move u along a nonzero rational kernel direction supported on its currently strictly fractional coordinates, choosing either endpoint of the feasible step interval to fix at least one coordinate to ±1. This preserves Ku=0 and all coordinates already at cube boundary. Repeat until no such direction exists (at most N steps). The result is an extreme point of the affine cube intersection; more directly the columns of K on the free set F are independent, since any dependency would supply another such direction. Therefore

        |F| <= rank K.

Each step uses exact rational elimination in a submatrix of the original K and boundary ratios; the direction can be chosen with polynomial bit size in original K, and N additions/scalings have polynomial cumulative bit size. This is ordinary cube-face elimination, not a hidden target search.

Round each free u_r independently to +/-1 with mean u_r (probability (1+u_r)/2 for +1), keeping fixed coordinates unchanged. For any symmetric matrix the exact quadratic expectation is

        E_rand[eps^T K eps] = u^T K u + sum_{r in F} (1-u_r²) K_rr.

Here u^T K u=0. Standard conditional expectation fixes signs one at a time to the option of no larger conditional expected quadratic value, computed exactly rationally; no random sampling or optimal SDP is needed. This yields a deterministic actual orientation with

        E(eps) <= (1/4) sum_{r in F} (1-u_r²) K_rr
                <= (1/4) sum_{rank K largest actual diagonal entries} K_rr.

Every entry is nonnegative because K PSD. This is a measured residual bound, possibly much smaller than the generic (1-2/pi)C residual permitted by PSD MaxQP approximation. It is most useful only when the rank and/or actual residual diagonal load is small. No such smallness is asserted for arbitrary integer direction banks.

## 3. Rational top/tail decomposition; spectral or actual mean-aware charge

More generally verify any rational PSD decomposition K=K_top+K_tail with rank K_top=k, and a certified rational lambda>=0 satisfying K_tail <= lambda I (e.g. verify lambda I-K_tail PSD by exact rational elimination, or use lambda=tr(K_tail), or a row-absolute-sum bound). Run the cube elimination preserving K_top u=0, so |F|<=k. Round by conditional expectation for K_top alone. Then

        eps^T K_top eps <= sum_{r in F}(1-u_r²)(K_top)rr,
        eps^T K_tail eps <= lambda N,

hence

        E(eps) <= (1/4)[sum_{r in F}(1-u_r²)(K_top)rr + lambda N].

There is also a different, exact mean-aware bound: round by conditional expectation for the FULL K instead, starting at the same u. Then

        E(eps) <= (1/4)[u^T K_tail u + sum_{r in F}(1-u_r²)K_rr].

Either policy can be executed and the smaller verified actual residual chosen; the two conditional expectations need not attain both inequalities simultaneously. The second exploits the specific fractional extreme point and actual tail covariance, rather than a worst-case spectral estimate. Neither assumes a real eigendecomposition or an exact SDP solution.

A completely rational mechanical way to acquire K_top,K_tail is principal Schur capture. Choose actual row index set S with nonsingular principal minor K_SS,

        K_top=K_{:S} K_SS^{-1} K_{S:},
        K_tail=K-K_top.

Then rank K_top=|S| and K_tail PSD by the Schur complement (permuting S first, the residual blocks on S vanish and the remaining block is the usual Schur complement). Both have exact rational entries, and K_top<=K. One can grow S by selecting a positive residual diagonal pivot. For current residual R>=PSD0, adding pivot j with R_jj>0 removes rank-one R_{:j}R_{j:}/R_jj and decreases trace by ||R_{:j}||²/R_jj. Select the largest such actual decrease; weighted averaging with weights R_jj/tr R gives maximum decrease at least tr(R²)/tr R. If tr R=0, positivity gives R=0. Thus the measured tail trace can guide how many actual pivots to retain; exact spectral norm upper bounds or actual mean-aware bound remain available. Compute each final decomposition from the original K_SS inverse to maintain standard polynomial bit bounds. This is not a proof of uniformly rapid trace reduction in every instance; it is a verifiable rank/energy budget. Any given rank cap can be stopped honestly.

## 4. Transfer to actual lattice and physical near recovery

For the resulting chosen physical orientation, reconstruct actual quotient lattice vectors v_i=YHh_i from the same verified integral bank (unit weights). Remove dependent/zero images, choose minimum-energy independent subset if desired, and use the saturated prefix flag lemma from the prior C4 theorem. Sum of squared Gram-Schmidt lengths of captured prefix <= the actual unweighted E (or a verified separate bound if orientation weights differ). Exact affine cycle lattice offset and any residual integer suffix are computed by the existing SNF/mixed-feasibility backend. For a full actual integer kernel basis the images span the whole cohomology space, so no residual suffix integrality remains; for partial bank the independently measured residual dimension must be tractable.

The no-owner common-circle cyclic-anchor estimate and physical weight-legal trim then give

        D <= (4/3) sqrt(3N E),

where all actual raw rows are checked. Thus either of the explicit residual bounds in §§2–3, below (3/16)epsilon² N, is a sufficient near-recovery criterion with full bank, or with the stated tractable measured suffix. No assumption about sparse representatives, inherited orientations, or source labels is used for this acquisition. Integer lattice integrality is essential; an orthonormal real kernel basis would falsely understate the rounding budget.

No generic low top rank, small Schur tail, or small fractional load bound is established on general highgirth B2 YES. This gives a polynomial measured orientation-selection alternative, not a universal gap solver. Existing exact orientation-energy algebra was independently checked by root on 39 exact rational evaluations (fixed earlier m4/6/8 rings, 13 predeclared orientations each); those controls verify the mathematical identity only, not the residual rounding quality or an SDP run. No new raw run.

Main theorem: c4-benign-native-actual-no-owner-arc-orientation-shared-integer-bank-exact-PSD-MaxQP-quotient-energy-HNF-near-20261227-proof.md.
