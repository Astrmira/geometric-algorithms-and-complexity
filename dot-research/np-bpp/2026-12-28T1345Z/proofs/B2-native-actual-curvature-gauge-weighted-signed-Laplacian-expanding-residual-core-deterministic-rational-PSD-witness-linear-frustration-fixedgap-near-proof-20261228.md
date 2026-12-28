# Deterministic weighted signed Laplacian rounding on measured expanding curvature cores

2026-12-28 C7. Complement to signed GW square-root curvature rounding. On a measured unsigned spectral-expanding weighted residual signed graph, deterministic scalar sign rounding gives frustration linear in true minimum (up to inverse measured gap), rather than square-root. This is standard spectral synchronization in O(1), explicitly credit Bandeira–Singer–Spielman, *A Cheeger Inequality for the Graph Connection Laplacian*, SIAM J. Matrix Anal. Appl. 34 (2013), arXiv:1204.3873 https://arxiv.org/abs/1204.3873 (their full synchronization bound relates spectral graph gap and frustration). Self-contained scalar proof with exact rational PSD Rayleigh witness; contribution is actual curvature graph integration/verified physical gap. No novel general synchronization algorithm, generic gap/frustration or raw claim.

## 1. Actual gauge residual graph and measured gap certificate

Use verified actual target-covering affine odd chart, original F=Q3 physical count3 objective, W=N/3+2Q3/3. For a measured set U of pinned coordinates (all assignments considered, or U empty), and fixed uniform verified derivative positive ranges lambda^+,lambda^− on surviving pairs as in previous curvature correction proof. Relative gauge objective

    Lambda(g,U)=B0+C(epsilon),  epsilon_i∈{±1},
    C(epsilon)=sum_e w_e 1[epsilon_i epsilon_j≠sigma_e],
    B0=sum_{ij} min(lambda^+,lambda^−),
    w_e=|lambda^+−lambda^−|, sigma_e preferred sign product.

Edges of positive residual w_e only; zero edges ignored, global baseline still counted. All weights nonnegative rational actual derivative bound numbers, sign choices exact. Remove isolated residual graph vertices (choose their signs arbitrarily; only gauge-independent baseline there). If M=sum w_e=0, residual optimum0. Otherwise split into connected components of positive-weight undirected graph; solve independently, objective additive. Every remaining vertex weighted degree d_i>0, each component at least one edge. In one component let M_c=sum edge weights>0, volume v=sum_i d_i=2M_c. D=diag d_i, d column vector of degrees, L_u=unsigned weighted graph Laplacian, L_s=signed weighted Laplacian with diagonal d_i and offdiagonal −w_ij sigma_ij. (If graph described with parallel edges, add weights and signed offdiagonal contributions; our residual actual gauge graph has one edge per pair.)

For rational x,

    x^T L_u x = sum_e w_e (x_i−x_j)^2,
    x^T L_s x = sum_e w_e (x_i−sigma_e x_j)^2,
    x^T D x = sum_i d_i x_i^2.

Both Laplacians PSD. A verified rational normalized unsigned spectral gap lower gamma>0 is exactly the Poincaré matrix inequality

    L_u − gamma (D − d d^T/v) PSD.                               (1)

Indeed for any real y, weighted mean ybar=(sum d_i y_i)/v,

    y^T(D−d d^T/v)y=sum_i d_i (y_i−ybar)^2,

so (1) says unsigned Dirichlet energy at least gamma weighted variance. Equivalent to normalized unsigned second eigenvalue lower on subspace orthogonal to D^(1/2)1, but irrational normalization unnecessary to verify. Exact rational PSD test by symmetric elimination. Use supplied measured gamma or binary search for certified bound; not infer large gap merely from original native incidence expansion. Can take gamma≤2 (unsigned normalized max eigenvalue≤2 by (a−b)^2≤2(a²+b²); for nontrivial connected residual component true spectral gap≤2). Different components may have different verified bounds; common lower gamma gives simpler formula. If some component fails desired gap, criterion only applies to measured qualifying components; pay or other solver on rest with separate actual accounting.

## 2. Deterministic rational approximate signed Rayleigh minimizer

Let C_c^* minimum signed frustration in component. For any actual sign vector epsilon, x=epsilon has norm x^T D x=v and signed energy 4C_c(epsilon). Thus smallest generalized Rayleigh quotient

    rho = min_{x≠0} (x^T L_s x)/(x^T D x)
        ≤ 4C_c^*/v = 2C_c^*/M_c.

Also 0≤rho≤2 (each (x_i−sigma x_j)^2≤2(x_i²+x_j²)). For any rational eta>0, deterministically obtain nonzero RATIONAL x with exact quotient≤rho+eta, polynomial bit time, without irrational eigenvector comparison.

For rational q, L_s−qD is PSD iff q≤rho, since D positive definite. Exact rational PSD decision and negative quadratic witness via symmetric elimination (previous proof: negative diagonal, zero diagonal with cross entry, or recurse Schur complement with positive pivot; lift negative witness rational). Use bisection maintaining low q=0 PSD, high q=2+eta non-PSD. Once width≤eta, choose high (strictly above rho) and use actual negative vector x: x^T(L_s−high D)x<0, quotient<high≤rho+eta. Polynomial number O(log(1+1/eta)) rational tests (input rational bit lengths, fraction-free elimination/determinant bounds). Exact nonzero witness with polynomial bits, validate signed quotient directly if desired. No approximate PSD or eigenvalue sign ambiguity. Sign rounding epsilon_i=+1 if x_i≥0 else−1 uses exact rational comparisons. We normalize x by positive scalar in proof only, no irrational numerical normalization needed to output.

## 3. Linear frustration bound under verified unsigned gap

Conceptually normalize x so sum_i d_i x_i²=v. Then actual signed energy E_s≤v(rho+eta)≤4C_c^*+2M_c eta=:E. Let y_i=|x_i|≥0. For any edge, absolute value triangle

    | |x_i|−|x_j| |≤|x_i−sigma_ij x_j|

gives unsigned E_u(y)≤E_s≤E. Gap certificate (1) yields weighted variance ≤E/gamma. Weighted square mean of y exactly1, so

    ybar² = 1 − (weighted variance)/v ≥ 1−E/(gamma v).

If E/(gamma v)≤1/4, ybar²≥3/4. Mark low-magnitude vertices Bad={i:y_i<ybar/2}; every such weighted variance contribution ≥d_i ybar²/4, hence

    sum_{i∈Bad} d_i ≤4E/(gamma ybar²).

All violated edges touching a Bad vertex have total weight ≤this degree sum (multiple incidence count only helps upper). On violating edge with both endpoints not Bad, sign rounding epsilon_i epsilon_j≠sigma_e and both x nonzero, so

    |x_i−sigma_e x_j|=y_i+y_j≥ybar.

Thus total violated weight of good-good edges ≤E/ybar². Combining,

    C_c(epsilon) ≤ (E/ybar²)(1+4/gamma)
                ≤ (4/3) E(1+4/gamma)
                ≤ 8E/gamma                                  (2)

using gamma≤2. If instead E/(gamma v)>1/4, then E>gamma M_c/2, trivial C_c≤M_c<2E/gamma also implies (2). No need know C_c^* or check which case during algorithm; bound holds for actual rounded signs unconditionally given certified gap.

Therefore deterministic sign rounding gives

    C_c(epsilon) ≤ (32 C_c^* +16 M_c eta)/gamma.

For multiple components with common certified lower gamma, optimum residual frustration additive (no cross weight), sum actual rounded costs and get

    C_out≤(32 C*+16 M eta)/gamma,     Lambda_out≤B0+C_out.        (3)

Component-specific gaps eta choices can use corresponding sum of ratios if useful. Zero-cost balanced components can simply solve signed BFS exactly (optional). All actual gauge objective values rational and verified. This scalar proof is a coarse version of standard connection-Laplacian spectral synchronization guarantees, not claiming best constants. Unlike GW square-root method, (3) linear in minimum frustration given expansion; deterministic. No assumption C* small in proof (trivial case handles larger loss), but near gap requires it small.

## 4. Actual fixedgap curvature correction and measured sufficient conditions

Earlier exact curvature correction: for chosen gauge and ALL assignment branches on optional U, subtract nonnegative equality penalties lambda_ij(g)/2·1[gauge survivor bits equal] from true physical Q3; resultant submodular objective by mixed difference domination. Exact SFM per branch, pick best actual Q3. On actual YES target coverage min Q3=0, pointwise correction ≤Lambda/2 implies Q3_out≤Lambda/2. Original chart all odd, 3W=N+2Q3, delete W−N/3 actual selected materials to legal; parity toggles at most3 each, actual D≤2Q3≤Lambda. All original rows/legality physically verified. This spectral algorithm only selects gauge with smaller measured Lambda; no physical alteration or target assumption in graph construction.

From (3), if measured residual graph components have verified common gamma>0 and e.g.

    B0 ≤ epsilon N/4,
    C* ≤ gamma epsilon N/128,
    eta ≤ gamma epsilon N/(64 M),

then Lambda_out≤3epsilon N/4<epsilon N. No knowledge of true C* needed to run; computed actual Lambda checked. If M=0 baseline only. For actual physical Q3 derived from W net weights supported on size≤r, preceding bound M≤3 binom(r,2)N allows eta choose gamma epsilon/(64·3 binom(r,2)) for r≥2. More generally M measured exact; eta rational with polynomial bit length. Deterministic algorithm uses no sample probability, no density. Constant verified gamma needs C* only linear-small relative N (contrast GW sqrt route needing roughly epsilon² weighted scale). No general residual graph expansion, small frustration, small baseline, or favorable chart inferred.

For actual YES-gap promise, if output gauge verified Lambda<epsilon N and target coverage, correction returns actual legal D<epsilon N on YES; actual verified outcome distinguishes promise. If gauge bound large, mechanism UNKNOWN, not native NO. If component not verified expanding, can use previous GW, exact signed graph, or measured paid decomposition; no extrapolation of spectral bound across missing gaps. If optional pins, all 2^|U| assignments considered, residual gauge uniform from surviving context bounds; total complexity accordingly measured. This is not an arbitrary polynomial B2 solver.

No new raw stock. Standard connection-Laplacian primary credited.
