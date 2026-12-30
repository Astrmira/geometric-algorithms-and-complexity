# Basis-sized rank-one covariance relaxation: exact small-dimensional geometric premiums

## 1. Model, exact reduction, and results

Take d linearly independent true normalized query-comparison normals u_1,...,u_d in R^d. The true covariance spectrum is rank one (1,0,...,0); scaling its nonzero eigenvalue has no effect on ratios. The orbit consists of vv^T with |v|=1, and the covariance convex hull consists of positive semidefinite Sigma of trace one. Minimize max_i u_i^T Sigma u_i on these two domains (C_orb and C_mix, respectively). Their ratio is a squared geometric radius premium, not a failure-probability premium.

Let U have columns u_i and M=U^{-1}U^{-T}, which is positive definite. Then the ratio has the exact elementary geometric form
 C_orb/C_mix =
  max{trace(M B): B positive semidefinite, B_ii=1} /
  max{sign^T M sign: sign in {-1,1}^d}.                                  (1)
Equivalently it is the maximum trace of a centered ellipsoid inscribed in a parallelepiped, divided by the maximum squared norm of a corner of that parallelepiped. In particular:
* For d=1 or 2 the ratio is one.
* For d=3,4,5 the sharp supremum over actual basis stocks is precisely
                 K_d = (d^2/2) sin^2(pi/(2d)).                            (2)
  These values are 9/8, 4-2 sqrt(2), and 25(3-sqrt(5))/16, respectively.
  For each fixed positive-definite M and d=3,4,5 the inequality is strict; the values in (2) are limiting suprema.
* In any dimension, if the numerator in (1) admits a Gram matrix of rank at most two as an optimizer, (2) is a sharp bound. For any d>=2 it is also a genuine lower bound on the unrestricted supremum.
* The unrestricted ratio is at most pi/2 in every d, and the supremum tends to pi/2 as d tends to infinity. In fact a rank-r numerator optimizer gives the stronger bound 1/(r mu_r^2), where mu_r is the mean absolute first coordinate of a uniform unit direction in R^r. These statements are for independent basis-sized stocks; with many more than d normals the earlier general spectral bound can approach d, and the present pi/2 factor does not apply.

Proof of (1): substitute z=U^T v, so |v|^2=z^T M z. The reciprocal of C_orb is the maximum of that convex quadratic form on [-1,1]^d, attained at a corner. For the mixed covariance substitute A=U^T Sigma U. Then trace(M A)=1, A is PSD and the objective is max A_ii. By scaling, the reciprocal is the maximum of trace(M B) on PSD matrices with B_ii<=1. Adding the missing diagonal to such a matrix preserves PSD and increases the trace form (since M_ii>0), so B_ii=1 may be imposed. This is (1). The abstract matrix identity follows exactly from actual basis geometry, not from a change in the model.

## 2. Rank-two geometric bound: a sine-weighted cancellation

We prove a statement for any m>=2, any Gram matrix M of vectors p_1,...,p_m in any finite real dimension, and any Gram B of unit vectors b_i in R^2 (not necessarily a maximizing B). Set
 L=sum_i p_i b_i^T, R=max_sign |sum_i sign_i p_i|.
Then trace(M B)=||L||_F^2, and the denominator of (1) is R^2. We show
                  ||L||_F^2 <= K_m R^2,                          (3)
with K_m as in (2).

We may simultaneously change signs of p_i and b_i and reorder so their b_i directions are in one half circle in increasing order. Equal b_i directions can be combined by replacing the corresponding p_i by their sum; the resulting sign maximum only decreases and the original L is unchanged. If only one direction remains, ||L||_F<=R is immediate. Otherwise let k<=m be the number of distinct directions and write them b_1,...,b_k, b_{k+1}=-b_1. The positive successive angular gaps delta_i lie in (0,pi) and sum to pi. Define sign sums s_i=sum_{j<=i} p_j - sum_{j>i}p_j; s_0=-s_k. Telescoping gives
                 L=(1/2) sum_{i=1}^k s_i(b_i-b_{i+1})^T.
If L=0 there is nothing to prove. Otherwise put H=L^T L/||L||_F^2 (PSD, trace one). Frobenius duality with L/||L||_F and |s_i|<=R gives
        ||L||_F <= (R/2) sum_i |H^{1/2}(b_i-b_{i+1})|.               (4)

Put x_i=delta_i/2, and let t_i be the unit direction of the corresponding chord. The sign of t_i does not matter. The chord length is 2 sin x_i. The exact matrix identity
         sum_i sin(delta_i) t_i t_i^T = (sum_i sin(delta_i)/2) I_2       (5)
follows by integrating the double-angle sine and cosine around the half circle: for angular endpoints theta_i and theta_{i+1}, the integral of exp(2 i theta) over this interval is exp(i(theta_i+theta_{i+1})) sin(delta_i). The sum of these integrals over length pi is zero. The chord directions are perpendicular to these midpoint directions, so their double-angle nonconstant matrix parts also sum to zero. This proves (5).

Weighted Cauchy-Schwarz and (5) show
 (sum_i 2 sin x_i sqrt(t_i^T H t_i))^2
  <= (sum_i 4 sin^2 x_i/sin(2x_i))(sum_i sin(2x_i) t_i^T H t_i)
   = 2 (sum_i tan x_i)(sum_i sin x_i cos x_i).                         (6)

### Exact trigonometric inequality

For any positive x_i with sum pi/2,
       (sum tan x_i)(sum sin x_i cos x_i) <= k^2 sin^2(pi/(2k)).         (7)
Here k>=2. A self-contained proof uses pair equalization or deletion. For fixed two positive angles x,y of sum s<pi/2, let a=sin s, c=cos s, t=cos(x-y), so c<t<=1. Write A0,B0 for the two sums over all remaining angles. The product in (7), as a function of t with all other angles fixed, is
 (A0+2a/(c+t))(B0+a t)
 = A0 B0+2a^2+A0 a t+2a(B0-ac)/(c+t).
The remaining angles sum to pi/2-s, hence B0>=ac from sin(v)+sin(w)>=sin(v+w) for nonnegative v,w with sum<=pi. This inequality is strict if at least two of the remaining angles are positive. The displayed function is therefore convex in t in [c,1], strictly so if there are at least two other positive angles. If there is exactly one other positive angle, B0=ac and the function is strictly increasing. In either case an unequal positive pair cannot occur at a maximum with at least three positive angles: one can reach a strictly larger value by replacing it with two equal angles (t=1) or by setting one angle to zero (t=c).

To justify maximization on the closed simplex, the product is continuous at zero coordinates unless one angle equals pi/2; as one approaches that corner, write that angle pi/2-epsilon. The tangent sum is 1/epsilon+O(epsilon), and the sine-cosine sum is 2 epsilon+O(epsilon^3), uniformly over the other nonnegative angles of total epsilon, so the continuous limiting product is 2. With exactly two positive angles the product is identically 2. Thus a maximum must occur either at this value or with all k' positive angles equal, for some 3<=k'<=k. The number k' sin(pi/(2k')) is increasing for k'>=2 (sin y/y decreases on 0<y<=pi/2). The largest value is at k'=k, proving (7).

Combining (4),(6),(7) gives ||L||_F^2 <= R^2 k^2 sin^2(pi/(2k))/2 <= K_m R^2. This proves (3) in arbitrary output dimension. The proof uses the real half-circle ordering, not an arbitrary approximation of a correlation matrix or a numerical rotation search.

## 3. Why d<=5 has an unconditional exact bound

The compact convex set of PSD d-by-d matrices with unit diagonal has an extreme optimum for any linear trace objective. If B is such an extreme matrix of rank r, write B=V V^T with V having full column rank r and rows b_i. If r(r+1)/2>d, there is a nonzero symmetric r-by-r matrix H with b_i^T H b_i=0 for every i. Then V(I+epsilon H)V^T and V(I-epsilon H)V^T are distinct PSD unit-diagonal matrices for sufficiently small epsilon>0, with midpoint B, contradicting extremality. Hence r(r+1)/2<=d. For d<=5 this means rank at most two, so Section 2 applies (rank one is itself a sign matrix). The d=2 optimum is necessarily rank one and gives equality.

For d>=3 and positive definite M, the rank-two bound is strict whenever K_d>1. If repeated directions are combined to k<d, monotonicity of K_k already gives strictness (rank one gives factor one). Otherwise all d directions are distinct. Equality in (4) requires every sign sum s_i to be parallel to (L/||L||_F)(b_i-b_{i+1}), which lies in the at-most-two-dimensional column space of L. If any chord image vanishes, equality in (6) with strictly positive sine factors is impossible, because H has trace one and the sine-weighted sum of its quadratic forms is positive. Hence equality throughout requires all s_i in this same column space. But the p_i are linearly independent (M positive definite) and they are recovered by p_i=(s_i-s_{i-1})/2, s_0=-s_d; their span has dimension d>2. Contradiction.

## 4. Sharpness of the rank-two constant and full geometric realization

For m>=2 take b_i equally spaced on a half circle, with angular increments pi/m, and G their Gram matrix. Its two nonzero eigenvalues are both m/2, since sum_i b_i b_i^T=(m/2)I. Take M_epsilon=G+epsilon I, epsilon>0. It is positive definite. In (1), the numerator is exactly m^2/2+epsilon m: the largest-eigenvalue upper bound follows from the PSD B with trace m, and B=G attains it.

The sign sums of the b_i are the corners of their planar zonotope (Minkowski sum of the unit segments [-b_i,b_i]). Its successive boundary edges have length 2 in the equally spaced directions; rotational symmetry and equal edge turns give a regular 2m-gon centered at zero. Its circumradius is 1/sin(pi/(2m)). A maximum norm is attained at a vertex because the norm is convex, and each vertex is a sign sum. Therefore the denominator of (1) is 1/sin^2(pi/(2m))+epsilon m. The ratio tends exactly to K_m as epsilon decreases to zero. For m<=5 the upper bound from Section 3 proves sharpness without any rank condition. For all m this same family has a rank-two numerator maximizer.

Any positive definite M is realized by true independent normal vectors: choose U=M^{-1/2}, so U^{-1}U^{-T}=M; its columns span R^m. A wholly rational family approaches the same ratio because arbitrary real invertible U can be approximated by rational invertible matrices and both optimum values are continuous. To realize any such finite normal family as real comparison stations, start the true greedy traversal at incumbent 0 and use a small off-library query q0. Let p_i=t_i u_i with t_i=(2+2 q0 dot u_i)/||u_i||^2. The exact positive slack is 2t_i and normalized gradient 2p_i/(2t_i)=u_i. Independence implies distinct stations. On the correct transcript all neighbors lose to incumbent and the traversal stops. Thus the construction has precisely m independent actual comparisons. In the replay, rational matrices are explicitly built by small rational diagonal perturbations of rational circle-generator matrices, inverted exactly, and their actual stations checked.

## 5. General-dimensional bound and asymptotic sharpness

This part proves an independent radius comparison, not a general solver. Let an arbitrary unit-diagonal PSD optimizer B have Gram representation b_i in R^r. For uniform V on its unit sphere let f_i(V)=sign(b_i dot V), ignoring the zero-probability boundary for r>=2 (r=1 is exact). The orthonormal linear coordinate functions are sqrt(r) V_j. Rotational symmetry gives
 E[f_i(V) V]=mu_r b_i, mu_r=E|V_1|.
The Gram matrix of the orthogonal projections of f_i onto their linear span is r mu_r^2 B. The Gram matrix of the residuals is PSD; thus
      E[f(V)f(V)^T] - r mu_r^2 B is PSD.
Taking trace against PSD M shows at least one sign sum's squared norm is >=r mu_r^2 trace(M B), giving the rank-r bound. For a standard Gaussian Z in R^r, its radial length and direction are independent, so sqrt(2/pi)=E|Z_1|=E||Z|| mu_r<=sqrt(r) mu_r by Jensen. Consequently r mu_r^2>=2/pi, proving the universal pi/2 bound.

For sharpness, fix r and let b_1,...,b_m approximate the uniform sphere measure as m grows (e.g. independent uniformly distributed directions). Set G_m their Gram matrix and M_m=G_m+I, positive definite. The numerator is at least trace(M_m G_m)=trace(G_m^2)+m; the latter divided by m^2 converges to 1/r because the empirical average of b_i b_i^T converges to I/r. The sign maximum of G_m has the exact support identity
 max_sign ||sum_i sign_i b_i|| = max_{|v|=1} sum_i |b_i dot v|.
After dividing by m, the right side converges uniformly to mu_r: a finite epsilon-net on the sphere gives uniformity from the finite pointwise law of large numbers and the summands' common Lipschitz constant one. Hence the ratio of (1) has liminf at least 1/(r mu_r^2), with the additional I term changing the numerator and denominator only by m. This supplies suitable actual basis stocks in each sufficiently large m.

Finally sqrt(r) V_1=Z_1/(||Z||/sqrt(r)) converges in distribution to Z_1 as r grows by the Gaussian squared-norm law of large numbers. Its second moment is always one, ensuring uniform integrability of the first absolute moments. Thus sqrt(r) mu_r -> sqrt(2/pi). Let r grow after m; the universal upper bound pi/2 is sharp in the limit of increasing dimension and basis-sized stocks.

The strict rank-one spectrum is the stated theorem. As a continuity observation, for each fixed finite stock both orbit and relaxed objectives converge to their rank-one values as the other prescribed eigenvalues decrease to zero, since compactness gives uniform convergence of these quadratic forms. So the exhibited gaps have arbitrarily close positive-definite-spectrum counterparts; no exact fixed positive-floor constant is asserted here.

## 6. Independent exact controls and scope

The self-contained BigInt rational replay checks 44 rational independent basis banks for m=2,...,12. It constructs rational half-circle directions, perturbs the generator matrix by an explicit rational diagonal, inverts it, and verifies 2,596 exact matrix inverse entries, 308 actual comparison slacks and normalizations. Cube-corner maxima of the corresponding geometric parallelepipeds are independently replayed at all 32,752 explicit signs, with an independent maximum-witness norm check. It checks 44 actual rank-two Gram ratios, including rational near-attainments within 1/1000 of the analytical constants for every m in that bank; for m>5 these are controls of rank-two ratios, not unrestricted optima. All 176 entries of the sine-weighted isotropy identity (5) are checked exactly from rational chord directions, and 220 independent tangent-angle partitions verify (7) with rigorous Machin/arctangent/cosine intervals for the trigonometric constants. The data-meta file gives counts; data-banks and data-angles contain the corresponding arrays. Compare the parsed JSON objects (compact stored data).

This work treats a special geometric robustness-price question for independent physical comparison normals. When m=d normals fail to span the space, both rank-one optima are zero by choosing a common orthogonal direction. For m>d the exact parallelepiped substitution does not apply; in fact the previous dense angular grid theorem shows substantially larger gaps can occur. The proof does not claim an unrestricted finite d>=6 sharp constant, a finite-noise probability result, or a result about navigation after transcript divergence.
