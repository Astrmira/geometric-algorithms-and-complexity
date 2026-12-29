# A5: Arbitrarily near-equal prices can force linear dimension; exact minimum m

## Result and scope
This settles the bounded-spread question left in A5-bounded-both-price-dimension.md and A5-both-price-margin-grid.md. The earlier bounded-spread identity-only table eventually required dimension >=4; adding a second natural family of target traces gives an exact unbounded dimension obstruction, indeed linear. This concerns designated candidate-target strict improvement tables at a single origin, with both source-to-candidate and source-to-target distances prescribed. It does not assert a global navigation graph realization.

For each integer m>=3 and every 0<lambda<=1 there is a strict-incidence inventory with m candidates and 2m targets, with unconstrained realization dimension exactly 2 but prescribed radius realization dimension exactly m (for real coordinates). It can be rational throughout when lambda is rational. Within each side the maximum/minimum prescribed length ratio is less than exp(lambda); the combined length spread across both sides is less than 2 exp(lambda). Thus both individual side spreads can be arbitrarily close to 1, even tending to 1 with m. There is no upper bound on the prescribed two-sided dimension depending only on unconstrained incidence dimension and bounded price spread. Squared-price spreads are the squares of the stated ratios.

Put a_i=(1+lambda/m)^i, rho=m/(m+lambda), epsilon=lambda²/(32m⁴). Prescribe candidate lengths r_i=2a_i and, for each j, two target lengths s_j^+=s_j^-=a_j/(1-epsilon). The positive rows are:
- wide target j (+): candidates {1,...,j};
- narrow target j (-): only candidate {j}.
All other pairs are negative. Both kinds of target at a given j have EXACTLY the same prescribed length, but are distinct labels.

For unit directions u_i and w_j^±, the physical comparison ||r_i u_i - s_j w_j^±|| < ||s_j w_j^±|| is equivalent to
  u_i dot w_j^± > theta_ij=(1-epsilon)rho^(j-i).
For i>j this threshold exceeds 1: epsilon<lambda/(m+lambda), hence (1-epsilon)/rho>1. Such pairs are already prescribed negative, so there are no radius-impossible positives.

## 1. Unconstrained dimension two
Take m distinct unit vectors v_i in their cyclic order on a short circular arc of angular extent less than pi/2, and candidate positions 2v_i. Inverted comparison is v_i dot t>1 for a target t. Every singleton is obtainable by a target along its own radial direction, scaled to put the dot threshold strictly between its self projection and largest other projection. Every prefix is obtainable by a target along v_1, because v_1 dot v_i decreases strictly and remains positive along the arc; choose a threshold strictly between consecutive projections, or below the final positive projection for the full prefix. Choose different scalings for the two singleton-{1} targets. All candidates and targets can be made distinct through choices inside these open intervals. For example a rational short arc v_i=((1-p_i²)/(1+p_i²),2p_i/(1+p_i²)) with p_i=i/(2m) works, including candidates of norm 2 and target lengths below 2. All signs strict.

No one-dimensional realization can have m>=3 different singleton positive target sets: among candidates on each same side of origin, improvement sets toward targets are nested by distance. At most one candidate per side can be selected as a singleton. Thus unconstrained dimension is exactly 2.

## 2. Lower dimension m forced by the two same-length target types
Let any realization have unit directions u_i,w_j^+,w_j^-. Both matched positive entries yield
  u_j dot w_j^± > 1-epsilon,
  ||u_j-w_j^±|| < sqrt(2epsilon)=lambda/(4m²).
For i<j, the wide positive and narrow negative impose
  u_i dot w_j^+ > (1-epsilon)rho^(j-i),
  u_i dot w_j^- <= (1-epsilon)rho^(j-i).
Therefore the candidate Gram matrix G=(u_i dot u_j) satisfies
  |G_ij-rho^|i-j|| <= sqrt(2epsilon)+epsilon   (i≠j),
  G_ii=1.
The same bound for i>j follows from symmetry. It holds even if negatives are allowed to equal the threshold.

Let K_ij=rho^|i-j|. This is the positive definite exponential-level Gram matrix: start with e_1 and recursively append a new orthogonal coordinate, K's unit row vectors satisfying g_i=rho g_(i-1)+sqrt(1-rho²)e_i. In particular K is nonsingular. Its inverse is the tridiagonal matrix
  (1/(1-rho²))* tridiag(-rho, d_i, -rho),
where interior diagonal d_i=1+rho² and first/last d_i=1. Direct matrix multiplication verifies it. The maximum absolute row sum is at most (1+rho)/(1-rho), so, by symmetry, the spectral norm is at most that quantity. Hence
  lambda_min(K) >= (1-rho)/(1+rho)=lambda/(2m+lambda).
The perturbation G-K has spectral norm at most its maximum absolute row sum,
  <= (m-1)(lambda/(4m²)+lambda²/(32m⁴))
  < lambda/(2m+lambda).
For example the left side is less than lambda/(4m)+lambda/(32m³), while the right side is at least lambda/(2m+1); the strict comparison holds for m>=3. Thus for every nonzero vector z, z^T G z >=(lambda_min(K)-||G-K||)||z||²>0. G is positive definite of rank m, so any ambient dimension is at least m.

The key is that matching positives pin *both* target types to almost the same actual candidate direction. Their opposite comparisons for earlier candidates give two-sided inner product estimates, not merely cosine upper bounds. The earlier identity-only proof lacked the lower half of this pinning and allowed constant-dimensional snowflake embeddings for bounded spread.

## 3. Exact upper dimension m
Take linearly independent unit directions U_1,...,U_m in R^m whose Gram matrix is
  G0=(1-epsilon)K+epsilon I,
which is positive definite with diagonal one. For each j let V_j be the unique vector determined by m linear equations
  U_j dot V_j=0; U_i dot V_j=1 for all i≠j.
This exists since the U_i form a basis, and V_j≠0. Define
  W_j^±=(U_j ± tau_j V_j)/sqrt(1+tau_j²||V_j||²).
For every i<j, U_i dot U_j=theta_ij. We obtain respectively the projected numerators theta_ij+tau_j and theta_ij-tau_j, with a denominator 1+O(tau_j²). For sufficiently small positive tau_j, the former strictly exceeds theta_ij after normalization and the latter strictly falls below theta_ij. More explicitly require tau_j||V_j||²≤1/4 and tau_j²||V_j||²≤epsilon/4. Then sqrt(1+tau_j²||V_j||²)-1≤tau_j/8 and theta_ij<1; the positive comparison is strict. The negative comparison is strict for all positive tau_j because theta_ij>0 and the denominator >=1. On the diagonal, both dot products are 1/sqrt(1+tau_j²||V_j||²)>1-epsilon. For i>j, the physical threshold >1 makes both negative irrespective of directions. This covers j=1 (the wide and narrow traces are identical but the directions still differ). Taking tau_j small enough also keeps W_j^± in pairwise disjoint neighborhoods of U_j, so the 3m candidate and target positions are all distinct: at a fixed j the target pair has differing directions, and the candidate radius r_j differs from both target radii; at different j the direction neighborhoods differ.

Multiply by the prescribed radii. The upper dimension m equals the lower exactly. For rational lambda, radii are rational. All physical inequalities and pairwise distinctness are strict, so approximate the unit directions sufficiently closely by rational unit directions using rational stereographic sphere retraction; no signs or prescribed radius change. Thus the exact minimum m also holds for rational coordinates.

## 4. Range and sharp contrast
Within each side the length ratio is (1+lambda/m)^(m-1)<exp(lambda). Indeed all candidates share factor 2 and all targets factor 1/(1-epsilon). The combined minimum length is s_1 and maximum r_m (since epsilon<1/2 and each same-index r_i>s_i); their ratio 2(1-epsilon)(1+lambda/m)^(m-1)<2exp(lambda). Hence for any desired side-spread bound strictly exceeding 1, choose sufficiently small fixed rational lambda. Even lambda=lambda_m tending to zero works. At exact equality of radii within one side the earlier rank-one baseline upper bound is d0+3 (provided positives are radius-feasible); the dimensional growth here is a discontinuity arbitrarily near such equality, because the positive radial slack tends to zero. This is consistent with the previous margin-sensitive upper bound.

## 5. Independent rational controls
Companion -replay.js/-data.json:
- 13 exact rank checks, m=3,4,5,8,16,32,64,128,256 at lambda=1 and several smaller lambdas down to 10^-6 at m=128. 105,138 literal rational entries of K times its stated tridiagonal inverse, plus explicit squared-direction-error and strict spectral margin checks.
- 8 m<=128 rational unconstrained arc inventories: 43,748 strict comparison pairs verified in both inverted and physical form, 98,043 distinct-label pairs.
- 12 rational coordinate realizations in the exact ambient dimension m (m<=128, lambda down to 10^-4): 44,644 strict direction and independently scaled physical comparisons, 900 exact unit norm checks plus 900 physical squared-price checks, 99,999 distinct-label comparisons. Cholesky and a triangular tangent solve were used only to *propose* directions, then rational stereographic retraction and common-denominator BigInt dot products provide the actual checks. At m=8, lambda=10^-4, the smallest checked direction-sign margin is about 6.68e-14; every comparison remains exact. The spectral proof is analytic and not based on numerical eigenvalues or finite tests.

No claim is made about the minimum dimension of the identity-only table (without wide targets), or the smallest target count needed to force linear dimension. The exact two-family construction resolves the stronger general open question: even arbitrarily nearly uniform within-side prescribed prices do not give a universal additive dimension guarantee.
