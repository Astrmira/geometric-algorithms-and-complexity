# A1: mixed linear/quadratic Gaussian covariance rotation, entropy criterion and a true simultaneous sigma²/sigma stock

## Scope and new theorem

Consider a fixed true strict distance-comparison transcript in dimension d with correct perturbation region D={x:u_i·x<1}, where nonzero normalized comparison vectors u_i are fixed and exact duplicates are removed. Fix a positive covariance spectrum and rotate it over its compact orthogonal orbit. For Gaussian perturbation N(0,σ²Σ), put
    f_i(Σ)=1/(u_i^T Σu_i),   f=min_i f_i,   c=max over the orbit of f.
Let E_σ be the actual probability of failure (at least one comparison fails). The earlier A1 covariance first-order entropy-balance and quadratic-isolation packets treated first-order isolated maximizers and those with all active derivatives zero. Here we give a genuinely mixed version and a sharp directional criterion.

Assume c is attained by a unique covariance Σ*, use smooth local orbit coordinates (y,z) at it, and let I be the active row indices f_i(Σ*)=c. Split the local coordinates so y is in the span of the active first derivatives and z lies in their common null-space, for fixed Euclidean coordinates. Suppose
    f_i(y,z)=c+ℓ_i(y)+Q_i(z)+O(||y||²+||y||||z||+||z||³),
where ℓ_i are linear and Q_i homogeneous quadratic, and assume mixed isolation:
    min_{i∈I}(ℓ_i(y)+Q_i(z)) ≤ −η(||y||+||z||²)           (MI)
for some η>0 in all coordinates. Then:

1. Every actual global minimizer has y=O(σ²) and z=O(σ). All cluster points of (y/σ²,z/σ) minimize the coercive potential
       F(a,b)=∑_{i∈I} exp[−(ℓ_i(a)+Q_i(b))/2].
   In particular
       min E_σ ~ [σ/√(2πc)] exp(−c/(2σ²)) min F.
2. Eliminate the normal first-order coordinates exactly:
       log min_a F(a,b)
       = max over balanced p { H(p) − (1/2)∑ p_i Q_i(b) },
   where H(p)=−∑ p_i log p_i, p is a probability vector, and ∑ p_i ℓ_i=0. Let p* be the unique maximum-entropy balanced probability vector. Then b=0 is the unique minimizer of the reduced tangential potential iff the averaged quadratic form Q_*(b)=∑p_i* Q_i(b) is negative semidefinite. If it has a positive direction, b=0 is strictly suboptimal, so the true optimum has a nonzero sigma-scale tangential component. The zero eigenvalue case is included under MI, not left to a generic assumption. This assertion concerns the leading tangential scale, not finer corrections when b=0.

3. There is a five-comparison true three-dimensional stock and a fixed covariance spectrum for which both scales are simultaneously necessary, with the first-order component converging to a nonzero coefficient and the tangential component to nonzero magnitude. The spectrum is (4,2,1); u vectors are
       +e2/√2, −e2/√2, e3, u_+=(1/6,2/3,0), u_−=(−7/18,4/9,0).
   In local rotation coordinates K12=y, K13=x, K23=z, every actual global minimizer satisfies
       y/σ² → a*∈(−0.9349,−0.9347),
       x/σ →0,
       |z|/σ → sqrt(Y*) with 0.7212<Y*<0.7213.
   Thus the same physical optimum genuinely takes a nonzero sigma² rotation and a nonzero sigma rotation in different coordinate directions. Actual choices of sign of z may depend on lower-order terms; we do not assert both signs are exact finite-noise global optimizers.

The proof is local in the fixed spectrum and stock but controls all actual global minimizers. No statement about arbitrary covariance spectra that change with σ, all transcript unions, or higher-order degeneracy without (MI) is made.

## 1. Mixed small-noise localization

Let Φbar denote the upper standard normal tail. The i-th marginal failure probability is Φbar(√f_i/σ). Since the orbit compactly bounds positive f_i away from zero and infinity, elementary Mills inequalities give uniform constants C1,C2>0 such that
    C1 σ exp(−f/(2σ²)) ≤ E_σ ≤ C2 σ exp(−f/(2σ²))
for all sufficiently small σ. The lower bound uses the largest marginal and the upper bound the finite union bound. Comparing any minimizer with Σ* implies c−f(Σ_σ)=O(σ²). Uniqueness of the maximin covariance and compactness imply Σ_σ→Σ*. For the local Taylor formula, its remainder is o(||y||+||z||²) uniformly near zero: bound its three summands by a constant times (||y||+||z||)(||y||+||z||²). Since f is no larger than the minimum of its active terms, (MI) implies
    c−f ≥ (η/2)(||y||+||z||²)
locally. Therefore y=O(σ²), z=O(σ).

On compact sets of rescaled coordinates y=σ²a, z=σb, the active margin has expansion c+σ²(ℓ_i(a)+Q_i(b))+O(σ³) uniformly. Dividing its marginal tail by A_σ=(σ/√(2πc)) exp(−c/(2σ²)) yields the corresponding exponential term of F locally uniformly. Inactive rows are exponentially negligible.

Intersections of two distinct active rows are also exponentially negligible at this scale. If one vector is a negative multiple of the other, their two positive-threshold events cannot occur together. If two active vectors are positive multiples of one another, they have the same f at Σ* only when the multiple is one; duplicates were removed. Otherwise the standardized pair correlation stays uniformly below some ρ<1 near Σ*. If both events occur, the sum of their standardized normal variables exceeds (√f_i+√f_j)/σ; the sum has variance at most 2(1+ρ), yielding a tail exponent approaching c/(1+ρ)>c/2. Finite inclusion-exclusion bounds by pair intersections therefore give E_σ(σ²a,σb)/A_σ→F(a,b) locally uniformly.

The potential obeys F(a,b)≥exp[(η/2)(||a||+||b||²)] by (MI), so it is coercive, and the rescaled actual global minimizers remain bounded by the localization. Every convergent subsequence has a limit minimizing F, by comparison against each fixed rescaled coordinate and locally uniform convergence. The minimum probability asymptotic follows. This also proves uniqueness of each scale coefficient whenever the corresponding projection of the F-minimizer set is a singleton.

## 2. Entropy criterion after optimizing the linear directions

For each b, F(a,b) tends to infinity as ||a||→∞, and it is positive and smooth. The active ℓ_i span the y-coordinate dual by the hypothesis defining the coordinate split; (MI) at z=0 in particular says their convex hull contains zero in its relative interior. The Hessian of log F in a is a positive definite weighted covariance (on this span), because no nonzero direction has all ℓ_i equal: such equal value must be zero by the balanced representation, then span gives that the direction is zero. Thus the minimizing a(b) is uniquely defined (a zero-dimensional y-space is trivial).

For any a,b and p on the probability simplex, the elementary Gibbs variational identity gives
    log F(a,b) ≥ H(p)−(1/2)∑ p_i[ℓ_i(a)+Q_i(b)],
with equality for the normalized exponent weights. This follows directly by nonnegativity of the relative entropy to those weights. For balanced p the ℓ term cancels. At a(b) the first-order derivative of log F vanishes, so its own normalized exponent weights are balanced. Hence equality is attained for this p and establishes the stated exact dual formula for log min_a F. The balanced maximum-entropy optimizer p* at b=0 is strict positive (it is the Gibbs weights at finite a(0)) and unique by strict concavity of entropy.

If Q_*(b)≤0 for every b, the term p* in the dual formula proves log min_a F(a,b)≥H(p*)=log min_a F(a,0). It remains important to examine a zero direction. If equality held at b≠0, then Q_*(b)=0 and p* would also maximize H(p)−∑p_i Q_i(b)/2. Since every p_i*>0, all local variations in the linear subspace ∑p_i=0,∑p_iℓ_i=0 are admissible. Subtracting the first-order conditions for the two entropy maximizations shows that the vector (Q_i(b)) lies in the span of the all-one vector and the coordinate vectors of ℓ. Its all-one component must vanish: dotting with p* gives Q_*=0 and kills the ℓ component. Thus there is an a_0 with Q_i(b)=ℓ_i(a_0) for all i. Taking a=−a_0 in (MI) would give all ℓ_i(a)+Q_i(b)=0, a contradiction when b≠0. This proves the unique tangential minimizer even when Q_* is merely semidefinite.

Conversely, if some direction v has Q_*(v)>0, examine the convex function of t≥0
    g(t)=max balanced p [H(p)−t(∑p_iQ_i(v))/2].
Its right derivative at zero is −Q_*(v)/2<0. To see this without any differentiability assumption elsewhere, any maximizer p_t lies in the compact balanced polytope, and as t→0 it converges to the unique entropy maximizer p*; upper and lower comparison with p_t and p* squeeze the right difference quotient. Thus g(t)<g(0) for some sufficiently small t>0, and b=√t v strictly improves the potential. The coercivity of F and the compactness of its minimizer set imply no sequence of true optimal tangential rescalings tends to zero in this case. This is an actual dichotomy at the mixed leading scale, not a claim that the fine optimum is exactly zero when semidefinite.

## 3. A true five-row stock: simultaneous scales

Let the spectrum matrix be D=diag(4,2,1), with the five normalized comparison vectors above. Each has u_i^T D u_i=1. For example 4(1/6)²+2(2/3)²=1 and 4(7/18)²+2(4/9)²=1. In any covariance on the orbit, e3 variance is at least one. If f3≥1, e3 must be an eigenvector of the lowest eigenvalue, one. In the remaining two-plane, e2 variance at least two implies the two e2 rows can both have margin at least one only when e2 is the remaining lower eigenvector; the covariance is then exactly D. Thus the global maximin is uniquely D and c=1, with all five active. This uses the actual spectrum, not a local heuristic.

These u vectors are physically realizable true distances: take the incumbent and reference query at the origin, and use one distinct actual comparison site p_i=2u_i/||u_i||² for each u_i. The squared-distance margin at query x is
    ||p_i−x||²−||x||²=||p_i||²−2p_i·x.
Its positivity is exactly u_i·x<1. At x=0 every margin is strict and positive. The two axis sites are (0,±2√2,0), the e3 site is (0,0,2), and the two mixed sites have explicit rational coordinates by this formula. All sites are distinct. A fixed greedy comparison sequence against the incumbent, whose desired transcript rejects all candidates, realizes this exact event region. No operation on arbitrary abstract halfspaces has replaced the distances.

Write local rotation chart K skew-symmetric with upper entries K12=y, K13=x, K23=z, and covariance Σ=e^K D e^(−K). Equivalently use the Cayley rotation (I+K/2)(I−K/2)^−1, whose Taylor expansion is the same through order two. The derivative is [K,D], and second order coefficient is (1/2)[K,[K,D]]. On the plane12 with t=(x,z), the pure tangential quadratic covariance change has (i,j) entry −((D_i−1)+(D_j−1))t_i t_j/2 (i,j∈{1,2}); its 33 entry is 3x²+z². At the normalized active vectors, inverse variance negates the pure tangential variance term. The only nonzero first gradients are ℓ_+= (4/9)y and ℓ_−=−(56/81)y; in pure tangent directions all gradients vanish. For any mixed u=(u1,u2,0), the tangent quadratic form of f is
    Q_u(x,z)=(u1 x+u2 z)(3u1 x+u2 z).
For the axis2 rows it is z²/2, and for e3 it is −3x²−z².

The mixed isolation condition holds with, for instance, η=1/10. The e3 row upper bounds the minimum by −(x²+z²). The mixed pair upper bounds it by −(4/9)|y|+(3/2)(x²+z²) because both mixed Euclidean squared norms are <1/2. If |y|≥8(x²+z²), use the pair; otherwise use e3. These yield the required bound throughout the two rescaled coordinate spaces. The orbit is smooth near D with the three skew coordinates because all three eigenvalues differ.

Now optimize the rescaled linear coordinate a=y/σ² exactly. Let tangential rescaled variables be (v,w)=(x/σ,z/σ) and write X=v²,Y=w². Put l+=4/9,l−=56/81. Only the two mixed-row terms depend on a:
    exp(−[l+ a+Q_+(v,w)]/2)+exp(−[−l− a+Q_−(v,w)]/2).
Balancing their first derivatives gives the unique minimizing a for each tangent vector:
    a(v,w) = 2/(l++l−) [ log(l+/l−) + (Q_−−Q_+)/2 ].
Their minimized sum is
    C exp(−[A X+B Y]/2),
where the balanced pair probability vector is p+=(14/23), p−=(9/23),
    C=(14/23)^(-14/23)(9/23)^(-9/23),
    A=21/92, B=8/23.
Indeed the weighted cross coefficient vanishes because p+u_{+,1}u_{+,2}+p−u_{−,1}u_{−,2}=0, with the other coefficients given by the weighted squares. This pair balance is exactly the entropy dual in §2. Note 1<C<2.

The reduced tangent potential in nonnegative X,Y is consequently
    P(X,Y)=C exp(−(A X+B Y)/2)+2 exp(−Y/4)+exp((3X+Y)/2).
Its partial derivative in X is strictly positive everywhere: its negative summand has magnitude at most A C/2<A, whereas the positive summand is at least 3/2. Thus X=0 is forced. On X=0 the function is strictly convex in Y≥0, its derivative at Y=0 is −B C/2<0 (the axis2 and e3 first derivatives cancel exactly), and its derivative tends to positive infinity as Y→∞. Therefore it has exactly one interior minimizer Y*>0. This proves the two rescaled tangent minimizers v=0,w=±√Y*. For these:
    Q_−−Q_+=(16/81−4/9)Y*=−20Y*/81,
    a*=(81/46)[log(9/14)−10Y*/81] <0.
The sign is strict and the coefficient is independent of the sign of w. Combining §1 with this unique projection and the two-point tangent minimizer set gives the asserted simultaneous covariance rotation scales; all actual global minimizers must have these scales. The minimum F occurs strictly below C+3, the optimum achievable if the tangent displacement were forced zero. Thus the sigma component has genuine additional benefit over a merely sigma² correction.

## 4. Independent exact controls

Run:
    node A1-covariance-mixed-scale-replay.js

The checker constructs five true physical normalized comparisons, including the two axis2 square-root coefficients by exact algebra. Rational Cayley rotations at 108 scaled coordinate combinations are verified orthogonal exactly, all robust-margin controls and 540 normalized Taylor coefficients are checked against the derived mixed law. The maximum absolute normalized remainder divided by σ on that bank is bounded by the recorded rational 1548009313665280/4509096850046977<1. The pair gradient/entropy balance coefficients and complete quadratic compression are checked exactly, without sampling.

The checker bounds C by raising rational bounds to the 23rd power (exact algebraic identity C^23=23^23/(14^14 9^9)). It then uses rational Taylor remainder bounds for exp and the geometric remainder in the atanh log series. The signs of the derivative at Y=0.7212 and Y=0.7213 are strictly verified, and log(9/14) gives a*∈(−0.9349,−0.9347). An exact upper bound P(0,0.7212)<4.827 and exact lower bound C+3>4.9529 certify a strict additional benefit over the best normal-only displacement. The proof, rather than finite control, establishes the asymptotic rate. The data file contains the exact rational outputs.

Dependencies/novelty: compare previous dot A1-covariance-quadratic-critical (all active first derivatives zero), A1-covariance-entropy-balance-sharp-failure-premium (first-order entropy balance), and main's A1 true-vector covariance-frontier question. This is a mixed rather than either pure case. The entropy curvature criterion treats even the semidefinite null directions under the explicitly required mixed isolation, and the actual 3D stock proves simultaneous distinct rotation scales in one fixed spectrum. No claim of a universal finite-noise optimizer follows.
