# Sharp small-noise covariance rotation law: entropy balance and a sharp facet-count failure premium

## 1. General model and theorem

Let a fixed strict Euclidean-query transcript have correct region
             D = {x: u_i dot x < 1, i=1,...,m},
where x=q-q0, and u_i are nonzero normalized comparison normals (the true squared-distance comparison gradient divided by its strictly positive slack). Distinct identical inequalities are retained only once. This is a transcript event, not necessarily a final retrieval event allowing divergence and reunion.

Fix a positive covariance spectrum Lambda. An admissible covariance is Sigma in its compact real orthogonal orbit, and the actual perturbation is Gaussian N(0,sigma^2 Sigma). Define
 f_i(Sigma)=1/(u_i^T Sigma u_i),
 f(Sigma)=min_i f_i(Sigma),
 E_sigma(Sigma)=Pr[X not in D].
The maximin squared Mahalanobis radius is c=max_orbit f(Sigma).

Suppose this max is attained at a unique covariance Sigma_*, not necessarily at a unique eigenframe. Use a smooth local chart theta in R^p for the orbit near Sigma_*, theta=0 there. Write I={i:f_i(Sigma_*)=c}, and g_i=gradient_theta f_i(0). Assume 0 belongs to the interior in R^p of conv{g_i : i in I}. Thus these first-order slopes have full tangent span and strictly surround zero. For p=0 (a singleton covariance orbit) the following statement is trivial with z=0; otherwise the interior hypothesis is a genuine nondegeneracy condition.

Then every covariance Sigma_sigma minimizing actual Gaussian failure satisfies, in this chart,
 theta_sigma = sigma^2 z_* + o(sigma^2),
where z_* is the unique minimizer over R^p of
                  F(z)= sum_{i in I} exp(-g_i dot z /2).               (1)
Moreover
  E_sigma(Sigma_sigma) ~ (sigma/sqrt(2 pi c)) exp(-c/(2 sigma^2)) F(z_*),
  E_sigma(Sigma_*)     ~ (sigma/sqrt(2 pi c)) exp(-c/(2 sigma^2)) |I|.
The limiting optimal-to-maximin failure ratio is F(z_*)/|I|. It is strictly below 1 iff sum_{i in I}g_i is nonzero. The gradient sum condition does not depend on the chosen local coordinates. This identifies the first meaningful systematic rotation change missed by maximin, even when the exponential rate is already exactly right.

### Proof of localization

Compactness and positive definiteness give uniform positive lower and finite upper bounds for f_i. For any covariance, letting Phi_bar be the one-dimensional standard normal upper tail, union bounds give
 Phi_bar(sqrt(f)/sigma) <= E_sigma <= m Phi_bar(sqrt(f)/sigma).
Optimality and Mills bounds phi(t)t/(1+t^2)<=Phi_bar(t)<=phi(t)/t imply, with d=f(Sigma_sigma)<=c,
 exp((c-d)/(2 sigma^2)) <= m (d+sigma^2)/sqrt(dc)
                         <= m (1+sigma^2/d).
Thus c-d=O(sigma^2) uniformly, and uniqueness plus compactness implies Sigma_sigma->Sigma_*. In the local chart, the interior assumption implies a fixed eta>0 with min_{i in I} g_i dot theta <= -eta ||theta|| for every theta: the convex hull contains an eta-ball. The smooth Taylor remainder gives f(theta)<=c-eta||theta||+O(||theta||^2). Hence theta_sigma=O(sigma^2).

### Local uniform Gaussian union expansion

At theta=sigma^2 z for z in a fixed compact set, each active f_i=c+sigma^2 g_i dot z+O(sigma^4). The standard tail asymptotic, uniform on that compact set, yields the i-th failure probability divided by a_sigma=(sigma/sqrt(2 pi c))exp(-c/(2 sigma^2)) tending to exp(-g_i dot z/2). Inactive tests have a strict squared-margin gap and are exponentially negligible.

Distinct active tests also have exponentially negligible pair intersections. Positive proportional active u_i,u_j would have the same variance at Sigma_* only if they were identical, already deduplicated. Negative proportional normals cannot fail together. Otherwise their normalized Gaussian correlation is strictly below 1 since Sigma_* is positive definite, and bounded above by some rho<1 uniformly near it. For the two standardized Gaussian coordinates Y_i,Y_j, simultaneous failure implies Y_i+Y_j >= 2 sqrt(min(f_i,f_j))/sigma, while the variance of the sum is at most 2(1+rho). Its Gaussian tail is at most exp(-min(f_i,f_j)/(sigma^2(1+rho))), which is exponentially smaller than a_sigma. This argument uses only finitely many pairs and remains uniform over compact z sets. Bonferroni and the ordinary union bound consequently yield E_sigma(sigma^2 z)/a_sigma -> F(z) locally uniformly.

The Hessian of F is positive definite everywhere because the g_i span R^p; coercivity follows since some -g_i dot z >= eta||z||. Thus F has a unique minimizer z_*. The localized sequence theta_sigma/sigma^2 is bounded; compare its limit points to each fixed candidate sigma^2 z. The uniform expansion implies every such limit minimizes F, proving convergence and both failure asymptotics. Finally F(0)=|I| and gradient F(0)=-(1/2)sum g_i; strict convexity proves the stated strictness criterion.

## 2. Entropic interpretation, including a sharp bound

For a probability vector p on I with sum p_i g_i=0, define entropy H(p)=-sum p_i log p_i with 0 log 0=0. At z_*, let
                p_i^*=exp(-g_i dot z_*/2)/F(z_*).
The first-order condition gives its zero moment. Direct substitution gives H(p^*)=log F(z_*). For any other zero-moment p, nonnegativity of the relative entropy D(p||p^*)=log F(z_*)-H(p) proves
             log F(z_*) = max {H(p): p in simplex, sum p_i g_i=0}.      (2)
The maximizer is unique and strictly positive. This is a maximum-entropy equilibrium of the actual squared-margin slopes, not an arbitrary averaging of covariance matrices.

For all finite sigma, even without uniqueness or nondegeneracy, the original two union bounds show E_sigma(Sigma_*)/min_Sigma E_sigma(Sigma)<=m: at optimal robust radius sqrt(c) every Gaussian has some failure halfspace of probability at least Phi_bar(sqrt(c)/sigma). Under the hypotheses above, the small-noise ratio is at most |I|, and for |I|>=2 strictly below |I| on each fixed stock because F(z_*)>1. These constants are **sharp as suprema** even for actual two-dimensional library-query comparisons on the fixed spectrum (4,1). Section 4 supplies the sharp family and quantifier order. This sharpness concerns multiplicative failure probabilities, not an exponent or a worst-case change of the squared robustness radius.

## 3. Full-dimensional genuine example in every dimension d>=2

Choose distinct eigenvalues lambda_1>...>lambda_d>0, and Sigma_*=diag(lambda). For every i<j introduce two normalized normals with only these coordinates:
 u_+ = (3/(5 sqrt(lambda_i)), 4/(5 sqrt(lambda_j))),
 u_- = (-5/(13 sqrt(lambda_i)), 12/(13 sqrt(lambda_j))).
Their variances at Sigma_* are exactly one. Normals are distinct and no two are proportional. For rotation theta_ij oriented from coordinate axis i toward j, the derivative of variance is 2(lambda_i-lambda_j)u_i u_j, so the two squared-margin slope vectors are
 g_+=-A_ij e_ij,  g_-=B_ij e_ij,
 A_ij=2(lambda_i-lambda_j)(12/25)/sqrt(lambda_i lambda_j),
 B_ij=2(lambda_i-lambda_j)(60/169)/sqrt(lambda_i lambda_j).
Each normal's other first derivatives vanish. These slopes have zero strictly interior to their convex hull in the full p=d(d-1)/2 tangent dimensions.

A global, not just local, robustness certificate is available. Give each pair equal total weight 1/p and within a pair use plus/minus relative weights B/(A+B)=125/294 and A/(A+B)=169/294. The resulting average M=sum weights u u^T is diagonal: offdiagonal terms cancel, and an i,j pair contributes diagonal entries 5/(21 lambda_i) and 16/(21 lambda_j) before the common 1/p. Thus
 M_ii=(5(d-i)+16(i-1))/(21 p lambda_i),
where i starts at 1. These diagonal entries are strictly increasing. Consequently trace(M Sigma)>=trace(M Sigma_*)=1 for every covariance in the orbit, with equality only at Sigma_*.

For completeness, write trace(M O Lambda O^T) as a weighted sum with doubly stochastic coefficients O_ij^2. The strict rearrangement inequality gives its unique minimizing permutation (largest lambda with smallest M); by the Birkhoff-von Neumann decomposition equality requires the identity coefficient array. Hence O is diagonal up to signs, producing Sigma_*. Every other Sigma therefore has some comparison variance >1, proving the unique global maximin c=1.

The potential (1) separates over all p coordinates and has explicit nonzero shift
             z_{*,ij} = (2/(A_ij+B_ij)) log(B_ij/A_ij).
All coordinates are negative. The entropy formula gives F(z_*)/(2p)=exp(H(125/294,169/294))/2<1. This verifies nonzero behavior on the full covariance orbit, not a restricted one-angle family inside a larger unknown optimum. Arbitrary positive real distinct spectra work; perfect-square rational spectra give exact physical instances.

## 4. Sharpness for any number of active tests, already in dimension two

Fix m>=2 and Lambda=(4,1). For m-1 distinct rational parameters t_h in (1/10,3/20), take
 a_h=2t_h/(1+t_h^2), b_h=(1-t_h^2)/(1+t_h^2),
 u_h=(a_h/2,b_h).
Take one additional normal u_- given by the same parametrization with t=-1/D for increasing D. All have variance one at diag(4,1). Their actual angular variance derivatives are A_h=6 u_{h,1}u_{h,2}>0 and -B=6 u_{-,1}u_{-,2}<0. The A_h have a positive lower bound independent of D, whereas B->0. For sufficiently large D all u_1^2<u_2^2 (coordinate squares). The squared-margin slopes are -A_h and +B, spanning both signs.

A strictly positive balancing distribution can be made by giving all positive-derivative normals equal shares with total mass B/(mean(A_h)+B) and the negative normal the remaining mass. Its covariance of normals M is diagonal (zero derivative means offdiagonal cancellation) with M_11<M_22. Again the strict rearrangement argument proves that diag(4,1) is the unique global maximin. Every such normal set has genuine distinct comparisons and strict correlations below one.

For any zero-moment probability distribution of slopes, the total p_+ on those m-1 positive variance derivative normals satisfies
       p_+ min_h A_h <= (1-p_+) B,
hence p_+ <= delta=B/(min A_h+B)->0. Its entropy is at most h(p_+)+p_+ log(m-1) by the chain rule, with h the binary entropy. Uniformly over feasible probabilities this tends to zero. Equation (2) thus gives F(z_*)->1. For each fixed D first take sigma->0; then let D->infinity. The ratio E_sigma(Sigma_*)/min E_sigma approaches m. There is no uniform-in-D small-noise assertion; this ordered limit proves that no smaller universal constant than m works over finite stocks and sigma>0. The m=1 bound is exactly one.

## 5. Real strict query transcript behind the normals

All these stocks are real nearest-distance comparison stocks. For any finite distinct nonzero vector list u, take incumbent station w=0 and a sufficiently small off-library query q0. Put t=(2+2 q0 dot u)/||u||^2 and actual station p=t u. Then t>0, ||p-q0||^2-||q0||^2=2t, and the normalized comparison normal is 2p/(2t)=u. Distinct normals yield distinct stations (on a fixed ray the station magnitude is monotone in 1/||u||). Make q0 sufficiently small to be distinct from each station as well. Start the fixed greedy policy at w, with outgoing neighbors all these stations, comparing each against the incumbent in fixed order. On the stated transcript every neighbor loses, so w remains and the policy stops. Its exact correct-transcript set is precisely the prescribed intersection of m inequalities (up to zero-probability ties); there is no extra source comparison and m is the actual number of tests. This is the same true normalization as the earlier A1 spectral-tail package, not an abstract quadratic-form example only.

## 6. Independent exact controls and scope

The companion A1-covariance-entropy-balance-sharp-failure-premium-replay.js is a self-contained BigInt rational checker. It builds the complete pair construction for d=2,...,8 with spectra given by descending squares, computes the exact positive weights and diagonal reverse-alignment certificate, verifies all exact first derivatives via a symmetric rational Givens rotation identity, and checks nontrivial rotations lose the true robust optimum. It additionally checks the m=2,3,5,10,20,40 sharp families at three inverse-small parameters. All 408 actual query comparisons are constructed and normalized exactly, 6,195 Gaussian correlations strictly below one are certified, 504 exact rational Givens derivative identities, 203 matrix entries, 252 nontrivial rotation controls and 120 entropy balance/bound controls pass. These are independent algebraic controls for the hypothesis and examples, not numerical approximations of the Gaussian integral or its limiting asymptotic.

The analytical result concerns nondegenerate conical maximin optima on the covariance orbit. If the active gradient hull has empty interior, the O(sigma^2) localization and unique entropy shift may fail; a different scale or flat-family minimization is then needed. Repeated covariance eigenvalues are allowed in the theorem through a smooth chart on the actual covariance orbit, but the explicit full-dimensional example uses distinct eigenvalues. Positive definiteness is essential for the stated correlation proof. No claim is made about optimizing final retrieval probability of multiple transcript cells, or about a universal finite-sigma exact optimizer formula.
