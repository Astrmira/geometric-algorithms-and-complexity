# Effective weighted anchor spectral rank: deterministic constant-base net solver for native fixedgap

2026-12-28 NAV, credit Graph exact arbitrary-anchor real rank quotient and NAV native direct anchor forest balancing/true row propagation. New: use APPROXIMATE weighted root readout dimension, not exact root normal rank or supplied nearly-integral LP solution. Mechanically certified rational effective spectral subspace, constant-base-in-r net of possible target root coordinates, actual physical near recovery. Conditional deterministic C_epsilon^r poly fixedgap solver, polynomial if r=O(log N), QP if r=O(log^2 N). NO generic small effective r; this is a measured acquisition route. No raw sample or NP inclusion.

## 1. Actual weighted root operator and certificate

Input actual proper square cubic positive matrix A on N physical materials/rows (exactly three distinct material IDs per row and degree3). Native exact target x in {0,1}^N with Ax=1, legal W<=N/3 and parity defect measured D. N divisible3 required for exact. Compute maximum graphic parity anchor forest F and fully balance with all owners unfixed (prior verified procedure). Every selected physical row r has root material a_r connected to synthetic H and ordinary pair edge b_r--c_r, hence true row equation x_b+x_c=1-x_a. Distinct actual root materials, k of them. Removing H leaves rooted anchored branches A_r (root a_r), free material trees. Let s_r=|A_r| actual material size, sum s_r<=N, all positive. All owner pair-edge descendant subtree sizes <=s_r in any rooted free tree or original anchored tree under full balance (previous exact swap theorem). Residual rows involve at most one free component.

Let real K=ker A and exact orthogonal projector P_K (rational via actual Gaussian kernel basis B_K, P_K=B_K(B_K^T B_K)^(-1) B_K^T). Uniform particular p0=1/3. Let E select the actual k root coordinates a_r. On R^k use weighted norm ||z||_w^2=z^T W z with W=diag(s_r). Root readout linear map R=E restricted K, domain Euclidean. Want subspace U of root space of dimension r_eff with VERIFIED approximation

    ||(I-P_U) E h||_w <= sigma ||h||_2    for all h in K,

where P_U orthogonal projection for W and sigma>0 chosen depending desired gap. For rational basis U_0 of U, this has exact rational PSD certificate:

    sigma^2 P_K - P_K E^T [W-W U_0(U_0^T W U_0)^(-1)U_0^T W] E P_K >= 0.

For U=0 omit subspace term. Check by exact rational elimination; no reliance on approximate eigennumbers. Any actual verified U works. Sigma and rank are measured, not universally bounded favorably. Unlike previous exact anchor rank quotient, root matrix may have high FULL rank with small singular tail; here approximate suffices for promised near distinction.

## 2. Mechanical rational spectral subspace acquisition with effective threshold rank

Provide one deterministic acquisition algorithm from actual matrices (a simpler measured PSD-witness construction also possible). Let

    C = E P_K E^T W

on weighted root space. It is W-self-adjoint PSD, equals R R^* for weighted adjoint R^*=P_K E^T W. Eigenvalues lambda are squared singular values of R, in [0,N] (E row selection of distinct roots norm<=1, max s<=N). For rational sigma in (0,1], find rational theta in [sigma^2/4, sigma^2/2] with spectrum-free radius delta>=sigma^2/[16(k+1)]. Divide band into k+1 cells, choose each middle-half closed window. These disjoint windows cannot all meet k eigenvalues; test endpoints by exact rational inertia of symmetric W(C-theta_endpoint I), congruent to Euclidean symmetric weighted conjugate minus threshold. A window with no zero endpoint and same eigenvalue counts on both ends is spectrum-free. Choose its center theta and radius delta. Exact rank r=#eigenvalues>theta, in particular <=#eigenvalues>sigma^2/4. If r=0, U=0 already verifies tail norm <=sqrt(theta)<sigma.

Otherwise let Q true W-orthogonal spectral projector onto lambda>theta. We approximate it in rational arithmetic to tiny operator error. Set Z=(C-theta I)/(N+1). Its spectrum in [-1,1] avoids (-a,a), a=delta/(N+1)>0 inverse polynomial in N,k,1/sigma. Scalar iteration f_0(z)=z, f_{j+1}(z)=(3 f_j(z)-f_j(z)^3)/2 approximates sign. For positive argument at least a, when f<=1/2 it grows by >=5/4 each iteration and stays <=1, so O(log(1/a)) steps to >=1/2. Then error e=1-f satisfies e_new=(3/2)e^2-(1/2)e^3, so u=(3/2)e<=3/4 squares upper bound thereafter. O(log log(1/xi)) additional steps give error<=xi for desired xi>0, same by oddness on negative spectrum. All iteration counts can use exact rational conservative comparisons (grow lower bound, then square error upper). Thus rational matrix P=(I+f_j(Z))/2 has ||P-Q||_w <=xi. Degree 3^j polynomial in 1/a and log(1/xi); exact matrix polynomial computation bit polynomial too: use common rational denominator of Z and coefficients of iterated degree polynomial, denominator exponent polynomial, numerator/matrix norm bits polynomial. In particular we may choose exponentially tiny xi with polynomial-log precision. This avoids assuming exact irrational eigenbasis available.

Extract r-dimensional rational U by greedily adding actual columns P e_i with largest WEIGHT-NORMALIZED residual norm (divide squared residual by s_i; conceptual domain basis e_i/sqrt(s_i) orthonormal). Exact weighted orthogonal projection onto rational columns by Gram elimination, exact rational squared comparisons. At step j<r, projection Pi_j rank j: ||(I-Pi_j)Q||_{F,w}>=sqrt(r-j)>=1 (trace rank bound), so ||(I-Pi_j)P||_{F,w}>=1-sqrt(k)xi. If xi<=1/(2sqrt(k)), chosen normalized column residual >=1/(2sqrt(k)). Thus true independent pivot exists, exactly r columns acquired.

To bound quality, let u_i be conceptual W-orthonormalized selected residual directions; e_i'=|| (I-Q) u_i ||_w. Since ||P||_w<=2, normalized residual denominator>=1/(2sqrt(k)), and ||(I-Q)P||<=xi,

    e_j' <= 2sqrt(k) [ xi +2 sum_{i<j} e_i'].

This follows by subtracting prior orthogonal components from selected normalized P column; each prior inner product <=2. Summing recurrence yields sum_{i<=r} e_i' <= xi(1+4k)^k (loose). Set xi= sigma/[100 (N+1) (1+4k)^k], exact rational with polynomial bit length. Then ||(I-Q)P_U||_{F,w} <=sigma/[100(N+1)]. Equal ranks r imply same squared Frobenius norm for (I-P_U)Q (both r-tr(P_U Q)); thus operator bound also this small. Consequently

    ||(I-P_U)R|| <= ||(I-Q)R|| + ||(I-P_U)Q R||
                 <= sqrt(theta) + [sigma/(100(N+1))] sqrt(N)
                 < sigma.

Here weighted norms and Euclidean domain as appropriate. Verify actual rational PSD certificate of Section1 independently. Acquisition deterministic polynomial for fixed sigma (also polynomial in 1/sigma, input bits), dimension bounded by effective threshold rank. No generic bound this rank small. If prefer measured simpler construction: start U=0, while rational PSD certificate fails find negative direction h and add its readout residual to U, at most exact rank additions; verified resulting dimension may be larger than true threshold rank. This alternative does not claim truncated optimal spectral dimension. Main polynomial filter proof above gives explicit stronger choice.

## 3. Constant-base net of target weighted root vectors (no r^(r/2) loss)

If actual exact target x* exists, h=x*-p0 in K; cubic count W=N/3 gives ||h||_2^2=2N/9. Every coordinate root |h_a|<=2/3 and sum s<=N, so ||E h||_w <=(2/3)sqrt(N), sharper than naive spectral norm times h. Its projected vector u*=P_U E h also lies in this weighted ball. Tail squared <=2 sigma^2 N/9 by certificate.

Build a deterministic eta sqrt(N)-net (eta rational in (0,1]) of this radius-(2/3)sqrt(N) weighted ball in U, with size <=(C/eta)^r for absolute C. For r=0 only zero. Rational weighted Gram-Schmidt gives orthogonal (not normalized) basis b_i with exact rational positive squared norms. Scale each by dyadic rational to q_i with step lengths ell_i=||q_i||_w between h_step/2 and h_step where h_step=eta sqrt(N/r); choose by exact comparisons of squared rational quantities. Orthogonality exact. Grid points sum_i k_i q_i (integer coefficients) with squared weighted norm <=4N; enumerate by integer coefficient recursion using remaining radius squared divided by ell_i^2. Polynomial true bit arithmetic and ceil/floor integer square-root comparison. Nearest coefficient-wise rounding of u* has distance <=sqrt(r) h_step/2 =eta sqrt(N)/2 and norm<2 sqrt(N), so included.

Count volume, not naive rectangular grid. Disjoint centered orthogonal boxes around each grid point have volume product ell_i >=(h_step/2)^r and all contained in ball radius (2+eta/2)sqrt(N) (weighted Euclidean r-space). Standard Gaussian integral gives volume unit r-ball <=(C0/sqrt(r))^r: integrate exp(-r||z||^2/2), lower exp(-r/2) on unit ball. Hence # grid points <= (C1/eta)^r because factors sqrt(r) cancel. Prefix recursion visits at most r+1 times full count (each prefix satisfying radius extends by zeros to distinct full point at that level). No r^{r/2} multiplier, constant base for fixed eta. Exact rational basis/projected comparisons and integer coefficient bit sizes polynomial.

For each grid point u, form guessed actual root bits a'_r by nearest Boolean rounding of 1/3+u coordinates (threshold1/2, ties deterministic, outside [0,1] allowed then nearest). For the net point close to u*, orthogonal error decomposition gives

    || E x* - (1/3+u) ||_w^2 <= (2 sigma^2/9 + eta^2) N.

Every wrong guessed root bit has absolute coordinate error at least1/2, so weighted anchor mismatch to that target

    S_err := sum_r s_r [a'_r != x*_{a_r}]
          <= 4 (2 sigma^2/9 + eta^2) N.

We don't know target or which grid point achieves bound.

## 4. Actual propagation and uniform legal near decision

For each guessed anchor bit set, propagate integer row equations x_b+x_c=1-a'_r through actual forest exactly as arbitrary-root theorem. Anchored root known bit, free tree root symbolic t in {0,1}; actual material values integer constants/affine +/-t+integer, possibly outside box. Clamp to bits at output phase. Every original row's actual count depends on at most one free phase (selected pair endpoints in same material tree; unselected max forest residual <=1 free tree). Hence exact min U count-one defects over all these phase choices by testing two values per component and constant part, polynomial. No assumption this guessed root family contains exact target or valid unrounded bits. Then legal trim actual word D<=2U (prior cubic count proof), verify original rows and actual W.

For good net point COMPARE to unknown exact target x*: choose each actual free root's bit equal its true target value (existence comparison only, not given solver). Along each anchored branch root mismatch is [a'_r != target]; free root mismatch0. True target satisfies actual selected paired row equations with its own roots. Absolute propagation error along pair edge owned by r increases by at most root bit discrepancy. Sum over actual descendants and use full balanced subtree bound for both anchor/free edges:

    ||z-x*||_1 <= sum_roots s_A [wrong] + sum_pair_edges t_e[owner wrong]
                 <= 2 S_err.

No LP p or ambiguity premise; comparator Boolean target. Clamp to [0,1] cannot increase absolute difference to true bit coordinate, so resulting Boolean Hamming <=2 S_err. Each changed material affects at most3 actual row IDs, so U<=6 S_err (target has all exact). Our computed per-component optimum U no worse than this comparison. Actual legal trim gives D<=12 S_err. Combine net bound:

    D/N <= 48 (2 sigma^2/9 + eta^2).

Choose sigma,eta positive rational constants depending given fixed epsilon, e.g. both squared <=epsilon/200, so bound strictly <epsilon. For any true exact native target, some enumerated grid guess gives verified legal witness D<epsilon N. On promised fixedgap NO, no legal word meets threshold. Thus enumerate all grid points, optimize actual phases and trim/verify; return YES if any D<epsilon N, else NO UNDER supplied exact YES vs fixedgap NO promise (not arbitrary exact NO without promise). Correctness under rational verified effective-spectrum premise/acquisition above, no unknown target. If exact solution happens D0 stronger; otherwise near legal only.

Running time (C/eta)^r *poly(N, input bits,1/sigma) plus mechanical spectral filter acquisition; for fixedgap constants C_epsilon^r poly. Consequently if measured effective weighted root singular threshold rank r<=O(log N), deterministic polynomial on that subclass; r<=O(log^2 N), quasipolynomial. This can be smaller than exact root normal rank since singular tail controlled, but no universal separation or bound established. Even on highgirth the usual real kernel dimension d=O(N/log N) at best gives same subexponential if all singulars above threshold; this theorem alone no universal improvement. Key difference from previous fractional-anchor ambiguity rounding: no LP p selected, uses actual geometry of ALL possible target root values from real subspace and constant-size net per measured effective dimension. No source compiler/parser required (native direct forest), no raw/generic NP inclusion.
