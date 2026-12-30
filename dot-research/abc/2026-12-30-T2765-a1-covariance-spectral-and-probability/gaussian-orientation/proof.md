# Rotating covariance for actual Gaussian transcript success is not maximin margin rotation

## 1. Uniform linkage and its exact limitation

For a fixed finite actual strict comparison transcript, write its correct perturbation region as u_i dot X<1 for nonzero normalized gradient/slack vectors u_i, i=1,...,m. This is a single transcript cell, not a claim about a final retrieval error after a diverging/reuniting path. With fixed positive covariance eigenvalues and Gaussian perturbation X distributed as N(0,sigma^2 Sigma), define
 r(Sigma)=min_i 1/sqrt(u_i^T Sigma u_i).
Let r_* be the maximum of r over the prescribed orthogonal covariance orbit, and r_sigma the radius of any covariance maximizing its **true** success probability at noise scale sigma. If Phi_bar denotes the standard Gaussian upper tail, the fail probability F satisfies
      Phi_bar(r/sigma) <= F <= m Phi_bar(r/sigma).
The lower is one nearest violated facet, the upper is the union bound. Comparison of a probability-optimal orientation with a radius-optimal one gives Phi_bar(r_sigma/sigma)<=m Phi_bar(r_*/sigma). The elementary Mills inequalities t phi(t)/(1+t^2)<=Phi_bar(t)<=phi(t)/t imply
     0<=r_*^2-r_sigma^2 <= 2 sigma^2 log(m(1+sigma^2/r_sigma^2)).        (1)
Indeed exponentiating their ratio gives exp((r_*^2-r_sigma^2)/(2 sigma^2)) <= m(1+t_sigma^2)/(t_sigma t_*), where t_*=r_*/sigma>=t_sigma. The latter fraction is at most 1+1/t_sigma^2. Positive definiteness and fixed normals bound r_sigma uniformly below by (lambda_max max_i||u_i||^2)^(-1/2). This yields a uniform O(sigma^2 log m) squared-margin loss and forces any accumulation point of probability-optimal orientations at small noise to be maximin-optimal. It does **not** make the two orientations identical at any nonzero scale.

## 2. A four-facet true-query counterexample

The perturbation correct cell is the open rectangle (-1,1) x (-3/2,3/2). Such a cell is literally realized by a nearest-neighbor expansion with fixed policy: set w=(0,0), q0=(1/100,0), and desired normalized normals u=(+/-1,0),(0,+/-2/3). Put p=t u, t=(2+2 q0 dot u)/||u||^2. Then the positive squared-distance slack against w is g=2t and gradient 2p, so the actual normalized comparisons are exactly u. At a far source (100,0), test w first and then all p in incumbent order, and leave w terminal; the comparison against the source has normalized normal (200/9998,0) and its halfspace contains the entire rectangle, hence is redundant. The query q0 is not a library site; there are no score ties with the winner. The four strict facets are the actual correct transcript event, not artificial Cartesian score errors. Reflection of perturbation coordinates is thus an actual symmetry of that event.

Fix covariance eigenvalues 4,1. Any orbit matrix has x=Sigma_11 in [1,4], Sigma_22=5-x and Sigma_12^2=x(5-x)-4. The sign of the off-diagonal does not change rectangle probability. The squared facet radii are
          r_x^2=1/x,       r_y^2=(9/4)/(5-x).
The unique maximin value of x is x_*=20/13, with r_*^2=13/20. It is not axis alignment (x=1). There are two symmetric covariance matrices at x_*, with equal probability.

## 3. Strict finite-noise probability reversal

For any of these covariances, with the common normalizing factor and rectangle area removed, its Gaussian success probability is
          E_U exp[-alpha U^T Sigma^{-1} U],   alpha=1/(2 sigma^2),
where U is uniform on the rectangle. At x=1 the mean quadratic form is 25/48; at x_*=20/13 it is 15/26. Their difference (balanced minus aligned) is delta=35/624>0. This is direct diagonal moment integration: E U_x^2=1/3, E U_y^2=3/4 and E U_x U_y=0. The inverse covariance has eigenvalues 1,1/4, so U^T Sigma^{-1}U<=13/4. For t>=0, 1-t<=e^{-t}<=1-t+t^2/2. Therefore normalized success at x=1 minus success at x_* is at least
             alpha[delta-alpha*(169/32)].
At sigma=8, alpha=1/128 and the bracket is exactly 2369/159744>0. Equal determinants ensure the actual Gaussian probability comparison has the same strict sign. The radius-optimal orientation is therefore inferior at this explicit finite noise.

The exact replay below verifies the strict reversal also at sigma=1,1/2,1/3 (at the last noise use alternative x=5/4). These are rigorous rational Taylor enclosures, not Monte Carlo.

## 4. In fact a nonzero orientation shift at arbitrarily small noise

Let x_sigma be the variance coordinate of any probability optimizer. By (1), r_*^2-r(x_sigma)^2=O(sigma^2), uniformly. The min of the two smooth squared radii has a strict corner at x_*, with nonzero derivatives on either side, so x_sigma-x_*=O(sigma^2). Set z=(x-x_*)/sigma^2. On bounded z,
  r_x^2=r_*^2-A sigma^2 z+O(sigma^4),   A=169/400,
  r_y^2=r_*^2+B sigma^2 z+O(sigma^4),   B=169/900.

The two opposite x-facet failures together have probability 2 Phi_bar(r_x/sigma), and similarly for y. Their intersection is exponentially negligible uniformly on bounded z. Indeed the two standardized coordinate Gaussians have absolute correlation <=3/5 throughout the whole orbit (by determinant 4 and maximum x(5-x)=25/4). Each simultaneous signed violation implies their signed standardized sum exceeds (r_x+r_y)/sigma, with variance <=2(1+3/5); its exponential rate strictly exceeds r_*^2/(2 sigma^2) on this bounded z regime. A union over the four simultaneous sign choices preserves negligibility.

By the Gaussian Mills asymptotic, uniformly on bounded z, the failure probability divided by
     (2 sigma/(r_* sqrt(2 pi))) exp[-r_*^2/(2 sigma^2)]
tends to
                   f(z)=exp(A z/2)+exp(-B z/2).
The unique minimizer of this coercive function is
 z_*=2 log(B/A)/(A+B)=(7200/2197) log(4/9), which is strictly negative.
The localization above and uniform convergence on its bounded interval imply every probability optimizer has
             x_sigma=20/13+sigma^2 (7200/2197) log(4/9)+o(sigma^2).
In particular the true covariance orientation is different from the normalized-margin optimizer for **all sufficiently small positive noise**, although its limiting orientation is maximin. This explicitly identifies the finite-noise tradeoff: an O(sigma^2) radius loss balances unequal derivatives of competing facet tail probabilities. It is distinct from the previously established general single-event polyhedral small-noise prefactor.

## 5. Independently reproducible exact finite-probability comparison

A1-covariance-margin-versus-Gaussian-probability-replay.js uses exact BigInt rational arithmetic. For an orbit matrix coordinate x the inverse quadratic has coefficients
 A0=(5-x)/4, B0=x/4, and squared cross coefficient (2 C0)^2 = (x(5-x)-4)/4.
For each Taylor power k, expand its kth moment under uniform U. Symmetry kills odd cross powers. The surviving term with cross exponent 2r and remaining x-diagonal exponent j is
 binom(k,2r) binom(k-2r,j) A0^j B0^(k-2r-j) (4C0^2)^r
    * [1/(2(j+r)+1)] * [(9/4)^(k-r-j)/(2(k-r-j)+1)].
This is entirely rational even for the actual irrational off-diagonal covariance. Taylor's remainder has alternating sign for exp(-alpha q) on q>=0, so the even truncation is a rigorous upper bound and the next odd truncation is a lower bound, integrated termwise. The replay compares exact intervals before rounding outward to units 1e-12 in the JSON. Four actual noise scales have strict disjoint intervals (normalized integrals):
|sigma|balanced x=20/13 interval|alternative x|alternative interval|
|--:|--|--:|--|
|1|[.767903113743,.767903113744]|1|[.781748193906,.781748193907]|
|1/2|[.425746832385,.425746832386]|1|[.432997769383,.432997769384]|
|1/3|[.225884882415,.225884882416]|5/4|[.226502249924,.226502249925]|
|8|[.995509481353,.995509481354]|1|[.995942811695,.995942811696]|
Exact analytic large-sigma certificate and small-noise shift coefficients are also returned. Because all orbit covariances share the determinant, these strict inequalities are actual Gaussian success probability inequalities, without evaluating a stochastic estimator or confusing covariance averaging with random rotation.