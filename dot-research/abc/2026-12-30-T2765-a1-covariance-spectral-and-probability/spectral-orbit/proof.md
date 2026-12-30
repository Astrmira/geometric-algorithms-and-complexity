# Sharp spectral price of relaxing covariance rotations for actual query-path margins

## Theorem

Fix a finite collection of normalized real comparison normals u_i in R^d. For a correct strict transcript with base query q0, margin g_i>0 and comparison gradient a_i, use u_i=a_i/g_i (with signs chosen so the correct halfspace is u_i dot (q-q0)<1). The correct transcript region is the intersection of these executed strict tests, under the fixed policy. The robustness statement concerns this transcript, not final recall after a possibly different path. For a covariance matrix Sigma the sharp open radius of the actual query q=q0+Sigma^{1/2}v in v-coordinates is R=1/sqrt(C), where C=max_i u_i^T Sigma u_i (infinite if C=0).

Let the prescribed nonnegative covariance spectrum be lambda_1>=...>=lambda_d>=0, not all zero. Minimize C over actual rotations Q Lambda Q^T (call the optimum C_orb), or over their convex hull (C_mix). The latter is a mathematical relaxation of the covariance; it is NOT the failure probability of a random mixture of Gaussian orientations.

For all finite normal stocks,
              C_mix <= C_orb <= C_star C_mix,
 C_star = max_{k:lambda_k>0} (d-k+1) lambda_k / (sum_{j=k}^d lambda_j).       (1)
The constant is **sharp** as a supremum on finite normal stocks, even normals arising from actual nearest-distance query comparisons. Thus the relative overestimate of the optimal robustness radius from convex relaxation is at most sqrt(C_star), and this factor is sharp. If C_mix=0, the theorem implies C_orb=0; ratios are taken only at positive optimum.

In particular for d=2 the sharp ratio of inverse squared radii is 2 lambda_1/(lambda_1+lambda_2); for (10,10,1,1) the sharp spectral ratio is 5/2, from the three-dimensional *tail*, not 20/11 from averaging the entire spectrum. For (9,0,0) it is 3; for isotropic spectra it is exactly 1. Nothing assumes a trace of dimension equal to that of the covariance: the rank refinement below gives the correct factor on lower-dimensional actual transcript normal spans.

## 1. Upper bound by sorted tail dominance

Take any relaxed covariance Sigma in the convex hull, with eigenvalues mu_1>=...>=mu_d>=0. For any rank-r orthogonal projection P, trace(P Q Lambda Q^T)>=sum of the r smallest lambda, by the elementary variational principle (in the eigenbasis, diagonal entries of P lie in [0,1] and sum to r). The same holds under convex combinations. Taking P onto Sigma's r smallest eigenvectors yields
              sum_{j=k}^d mu_j >= sum_{j=k}^d lambda_j,
              mu_k >= (sum_{j=k}^d lambda_j)/(d-k+1).
Hence lambda_k<=C_star mu_k for every k (trivial when lambda_k=0, including mu_k=0). Put the prescribed ordered lambda spectrum into Sigma's ordered eigenbasis, obtaining an actual orbit element Sigma' with Sigma' <= C_star Sigma in Loewner order. Every normalized comparison variance is at most C_star times its relaxed variance. Applying this to an optimal relaxed covariance proves (1). No randomization, probability approximation or numerical eigenvector search is needed for the inequality.

## 2. Sharpness with actual finite rational normal inventories

For a suffix attaining C_star let r=d-k+1 and L be a fixed coordinate subspace of dimension r. For an integer K>sqrt(r), take all nonzero rational vectors u supported in L with coordinates a_j/K, integer a_j and Euclidean norm <=1. Every unit v in L has such a u obtained by rounding each K v_j toward zero, with ||u-v||<=sqrt(r)/K. Therefore u dot v >=1-sqrt(r)/K.

For any orbit covariance, its compression to L has largest eigenvalue >=lambda_k: the top k-dimensional eigenspace intersects L nontrivially (dimensions sum to d+1). Take a unit largest-eigenvector v of the compression. Because the compression is PSD, this grid contains an actual u with covariance quadratic form >=lambda_k(1-sqrt(r)/K)^2. Thus C_orb has this lower bound, and it is at most lambda_k by aligning L with the smallest r eigenvalues.

Averaging permutations of that aligned covariance **inside L** gives a feasible relaxed covariance with constant tail average lambda_bar=(sum_{j=k}^d lambda_j)/r on L, and the maximum grid variance is exactly lambda_bar (unit coordinate grid vectors are included). Conversely for any relaxed covariance the trace on L is >=sum of those smallest eigenvalues; the coordinate grid normals force its maximum comparison variance >=that trace divided by r. Hence C_mix=lambda_bar **exactly**. The ratio for these finite stocks lies between C_star(1-sqrt(r)/K)^2 and C_star, proving sharpness as K grows.

### Actual query realization

There is no abstract-normal loophole. Take the true incumbent winner w=0 and a small rational q0 not a data point, small enough that 2+2q0 dot u_i>0. For each distinct nonzero desired rational u_i define
             t_i=(2+2q0 dot u_i)/||u_i||^2,   p_i=t_i u_i .
The exact squared-distance comparison of p_i against w at q0 has positive slack
 g_i=||p_i-q0||^2-||q0||^2=2t_i,
 and gradient 2p_i; hence its normalized normal is exactly u_i. Distinct u give distinct sites (on each fixed ray the site magnitude is 2/||u||+2q0 dot ray_direction); by sufficiently small q0 it differs from all sites. The constructed hard grids have ||u||<=1, so candidate distances are bounded away from a small q0.

Use a fixed greedy policy beginning at a far source s, testing w first, then comparing every p_i to the current best in fixed order, and with no outgoing edges from w. On the correct transcript w wins every comparison and is the next state; the exact open comparison cell contains precisely the prescribed tests and the additional comparison against s. On the grid hard examples that extra normalized normal can be made arbitrarily weak by sending s sufficiently far. All comparison covariances have spectral norm <=lambda_1; choose s so the extra variance is <lambda_bar, a universal lower bound from the coordinate grid on both optimization problems. It is then completely irrelevant to their optima. Thus sharpness holds for this actual one-expansion transcript under an exact fixed policy with an off-library query. If a whole transcript records additional ordering comparisons not used by this policy, those are a different set of tests and must be included.

## 3. Rank reduction and dual description

If all normalized normals lie in a fixed r-dimensional subspace, both optimizations reduce exactly to the smallest r prescribed eigenvalues. For an orbit covariance, let its compression's ordered eigenvalues be beta_1>=...>=beta_r. By the dimension min-max argument beta_i>=lambda_{d-r+i}. In the compression's own eigenbasis put precisely these smallest prescribed r eigenvalues. This only decreases every form on the normal span, and extends to a full orbit covariance by placing the remaining eigenvalues on its orthogonal complement. In a convex combination apply this replacement to each summand: the compressed mix is dominated by a convex combination of r-dimensional tail orbits. Conversely those extend by common complementary eigenvalues. The two optimum values coincide with their reduced-dimensional versions. Thus the factor in (1) can be restricted to suffixes lying within the r smallest eigenvalues. Sharpness for stocks of *exact* span r (if a smaller suffix maximizes it) is obtained by adding sufficiently tiny extra normals in the other directions; their covariance contribution is below the already positive relaxed optimum.

There is also an exact variational characterization of the relaxation. For probability weights p over the normals, let B(p)=sum_i p_i u_i u_i^T have decreasing eigenvalues nu_1,...,nu_d. Bilinear minimax over the compact convex covariance hull and the probability simplex gives
        C_mix=max_p sum_{j=1}^d lambda_j nu_{d+1-j}(B(p)).
For the inner trace minimum, decompose B in its nested spectral projectors and apply the smallest-eigenvalue trace bound to each, with equality by reverse eigenvalue alignment. This is an exact dual equality for the relaxation, not for the generally nonconvex actual orbit optimization.

If all normals are multiples of mutually orthogonal axes, the two optima in fact agree: only the diagonal of Sigma in that basis matters, and by the Schur-Horn theorem any diagonal of a convex mixture of the specified spectrum is already the diagonal of some real orthogonal conjugate of that spectrum. This special exactness does not imply probability optimization agrees with radius optimization even on orthogonal tests; the separate actual rectangle Gaussian reversal theorem provides a counterexample.

## 4. Reproducible exact controls

A1-covariance-orbit-sharp-spectral-tail-gap-replay.js verifies five rational spectra (including a suffix strictly better than the full average, a singular spectrum and isotropic spectrum) with 15,052 actual rational grid normals. It computes their exact optimal relaxed values by coordinate-axis lower/average upper and their aligned orbit upper. A rational stereographic unit-direction bank verifies 600 exact grid cover checks; a conservative rational factor 1-r/K is used in the stored finite controls, while the sharper sqrt(r)/K bound is the analytic statement. For 866 actual off-library greedy comparison normals it constructs p_i by the rational formula and verifies the exact squared-distance slack, normalization and 2,598 exact Rayleigh-form comparisons under aligned, mixed and rationally rotated covariances. A separate rational Givens/reflection-averaged orbit bank checks the tail sums and diagonal domination. Each selected far-source comparison is verified below a positive bound on any hard grid optimum. No empirical rotation optimum is asserted; the lower grid and upper tail-average arguments are the rigorous witnesses.