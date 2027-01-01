# Quantile convexity and the complete three-axis derivative optimizer

## Scope

Recall the iid scalar moderate-pressure derivative
  D_d = inf_{ν on [0,1]} E max(Σ_(i=1)^d Z_i, 1−max_i Z_i).
It is now the actual first-order derivative of the *physical moderate-spread* singleton iid capacity, since the separate tuple-reserved arithmetic theorem closed that capacity M_d(C) exactly in every fixed arity. The unrestricted capacity in d≥3 remains distinct; arity two has separately been fully closed.

This note proves D_3=3/4, classifies every optimizer, and finds the exact second-order near-saturation expansion of M_3. It also gives a general convex quantile formulation with rigorous finite LP approximation, and its extension to the Poisson derivative for any fixed total rate. The exact all-C value of M_3 is not claimed.

## 1. Hidden convexity of the iid sum/max pressure

Represent any ν on [0,1] by its nondecreasing quantile q:(0,1)→[0,1] (values at discontinuities do not matter). For independent uniform samples U_1,...,U_d, let U_(1)≤...≤U_(d) denote their order statistics. Because q is nondecreasing,
  E f_d = E max(Σ_i q(U_i),1−q(U_(d))).
For each fixed sample of distinct uniform coordinates, these are two affine functions of the whole quantile q. Their maximum is convex. The set of nondecreasing bounded quantiles is convex under pointwise averaging, and expectation preserves convexity. Therefore D_d is a **convex optimization on the monotone quantile cone**, even though it may be nonconvex if parameterized by probabilities at fixed mark values. This distinction explains why nonlinear probability-weight optimization can miss global solutions.

In particular every choice of measurable λ(U_1,...,U_d)∈[0,1] gives the affine supporting lower bound
  f_d ≥ λ Σ_i q(U_i)+(1−λ)(1−q(U_(d))).            (1)
If its averaged linear coefficients in q vanish, it is a universal constant lower bound on D_d. We exploit an exact such certificate for d=3.

## 2. Exact three-axis dual certificate

For three independent uniforms, define
  λ=1_{U_(1)+U_(2)≥1}.
Equivalently all three pairwise sums U_i+U_j are ≥1. It is a symmetric measurable function of just the independent ranks. We claim that for every u∈(0,1) away from irrelevant endpoints,
  E[λ | U_1=u] + E[(λ−1)1_{U_1=max_i U_i} | U_1=u]=0.        (2)
Because the variables are continuous, ties occur with probability zero.

For u<1/2, the event λ=1 requires both other uniforms V,W≥1−u; they then automatically have sum≥1. Its probability is u². The event U_1=max requires V,W≤u, also of probability u², but there λ=0. This gives (2).

For u≥1/2, λ=1 requires V,W≥1−u and V+W≥1. The square [1−u,1]^2 has area u²; the excluded lower triangle has side 2u−1 and area (2u−1)²/2, so
  E[λ|u]=u²−(2u−1)²/2.
The intersection λ=1 and U_1=max restricts V,W∈[1−u,u] and V+W≥1, the upper triangle of that square, of exactly the same area (2u−1)²/2. Since Pr(U_1=max|u)=u², (2) follows.

Rewrite the averaging of (1) as
  E f_3 ≥ E(1−λ)+
    Σ_(i=1)^3 E[q(U_i)(λ+(λ−1)1_{U_i=max})].
By symmetry and (2), every linear term is zero for every bounded measurable q, not only monotone ones. Integrating (2) itself over u∈[0,1] gives
  E λ + (1/3)E(λ−1)=0,
so E λ=1/4 precisely. Hence
  D_3≥3/4.
The constant mark law Z=1/4 makes S=3/4 and 1−M=3/4, proving equality.

This is an exact continuum dual certificate; no discretization or numerical optimization is needed. It differs from d≥4 where the one-mark homogeneous ansatz fails already at first order.

## 3. Complete optimizer classification: a continuum of equal-mass two-point laws

We now prove that all laws attaining D_3=3/4 are exactly
  ν= (1/2)δ_a + (1/2)δ_b,
  a=1−3b, 1/4≤b≤1/3.                              (3)
Coincident endpoints a=b=1/4 represent the homogeneous point mass.

Let a general nondecreasing quantile q attain equality. Since (1) is a nonnegative pointwise slack and the total slack is zero, equality holds for almost every ordered uniform triple u<v<w. With
  W=q(u)+q(v)+2 q(w),
this means
  W≤1 if u+v<1, and W≥1 if u+v>1,                 (4)
apart from a null set. Indeed λ chooses the 1−M branch in the first region and S branch in the second. The boundary u+v=1 has measure zero and needs no prescription.

Let b=ess sup q=lim_(w↑1) q(w). By Fubini, for almost every ordered pair u<v with u+v<1, the first inequality holds for almost every w∈(v,1). Taking w→1 through this full-measure set, monotonicity gives
  q(u)+q(v)+2b≤1.                                 (5)
For almost every u<v with u+v>1, the second inequality holds for almost every w>v; taking w↓v at continuity points of q gives
  q(u)+3q(v)≥1.                                  (6)
A nondecreasing real function has at most countably many discontinuities. For every u in a full-measure subset of (0,1/2), both u and v_0=1−u are continuity points of q and (5),(6) hold for almost every allowed v on the two sides (use Fubini). Approach v_0 from below and above along those full-measure v sets, keeping u<v. By continuity at v_0 we obtain
  q(u)+q(v_0)+2b ≤1≤ q(u)+3q(v_0).
Subtracting yields b≤q(v_0). As q≤b, necessarily q(v_0)=b, and the two inequalities then force q(u)=1−3b. Therefore for almost every v_0>1/2 the quantile is b, and for almost every u<1/2 it is the constant a=1−3b. Boundedness and monotonicity yield 0≤a≤b, equivalently 1/4≤b≤1/3. This proves necessity, including possible arbitrary atom/continuity structures before the conclusion.

Conversely take any law (3). Its quantile is a on the lower half and b on the upper half. For ordered triples with at least two lower-half entries, u+v<1 and W≤1: for three a marks W=4a≤1, for two a and one b W=2a+2b=2−4b≤1. For three upper-half entries λ=1 and W=4b≥1. For one a and two b, W=a+3b=1 so either branch is equal, regardless of λ. Thus equality holds in the exact supporting affine bound, giving D_3=3/4 for every law in the family. This completes the classification.

## 4. Exact second-order near-saturation asymptotics of M₃

Let e↓0 and C=C_*(1−e)=(1−e)/4. The previous reduction established
  M_3(C) = 2^-3[1−e min_ν E f_e],
where z=(1−2q_density)/e, and without loss z∈[0,1] by its exact truncation lemma. In this section q denotes the nondecreasing quantile of this derivative variable z, not the original density. The two branches of f_e for d=3 are exactly
  A_e = S−e P_2+e² P_3,
  B_e = 1−M+e M,
where P_2=Z_1Z_2+Z_1Z_3+Z_2Z_3 and P_3=Z_1Z_2Z_3. There is no omitted higher Taylor term in the product polynomial. The gap between f_e and the limit f_0 is uniformly O(e) on [0,1]^3.

Use the same rank certificate λ of §2:
  E f_e ≥ E[λ A_e+(1−λ)B_e]
         = 3/4 + e H(ν)+e² E[λ P_3],
  H(ν)= E[(1−λ)M−λ P_2].                          (7)
The last second-order product term is nonnegative. Here the expectation is over a joint uniform quantile realization of ν and the fixed λ function of ranks. H is continuous under weak convergence of probability laws on [0,1]: the quantiles converge pointwise almost everywhere along weak convergence (at continuity points of the limiting quantile), and all integrands are bounded polynomials in a finite set of iid quantile evaluations times the bounded fixed λ. Dominated convergence applies, ignoring the null coordinate equalities.

Take any sequence of optimizers ν_e for f_e (exist by compactness and continuity). Uniform convergence of f_e to f_0 ensures every subsequential weak limit of such ν_e is an optimizer of f_0 and hence has form (3). For a law (3), let J count high-half ranks (>1/2), each Bernoulli(1/2), so J~Bin(3,1/2). The conditional λ probabilities are exactly:
  J=0 or 1: λ=0,
  J=3: λ=1,
  J=2: E λ|J=2=1/3.
For J=2, writing the lower rank u in (0,1/2), λ=1 when both other ranks ≥1−u, with conditional probability (2u)^2; the mean is 1/3. This checks the constant 1/8 total λ mass on J2, in addition to 1/8 on J3.

Thus if the high-half mark is b and low-half mark a=1−3b,
  E[(1−λ)M]=a/8+5b/8,
  E[λ P_2]=(3b²)/8+(b²+2ab)/8=b²/2+ab/4.
Consequently
  H(ν)=1/8+b²/4 ≥9/64,                             (8)
with equality only b=1/4. By (7), along any sequence e↓0 of optimizers, compactness and continuity give
  liminf_(e↓0) [min E f_e−3/4]/e ≥9/64.
For the other inequality choose the homogeneous mark z_e=1/4+7e/64. Substituting into the two explicit branches gives
  A_e=3/4+9e/64+O(e²),
  B_e=3/4+9e/64+O(e²).
They have the same first correction, so its maximum gives the matching upper. We conclude
  min E f_e = 3/4+(9/64)e+o(e),
  M_3((1−e)/4)= (1/8)[1−(3/4)e−(9/64)e²+o(e²)]. (9)
Moreover any limiting law of the rescaled derivative variable along true M3 optimizers as e↓0 must be the homogeneous point mass 1/4: a limit with b>1/4 would by (7)–(8) force a strictly larger coefficient than the achievable 9/64. Thus although the limiting first-order problem has a continuum of optimizers, the second-order selection is uniquely homogeneous.

This matches the homogeneous density root curve x³=C(1−x) through second order. Indeed write x=(1−e z)/2 and its equation gives 3z=1−z at first order and z=1/4+7e/64+O(e²) by direct expansion or the implicit function theorem. It does **not** establish exact M3 at every positive C, or exclude a possible advantage at still higher order.

## 5. Certified finite linear programming approximation in any arity

The quantile convexity has a direct algorithmic consequence for the pure derivative variational problem. For any N≥1 approximate a nondecreasing quantile by a step function taking nondecreasing values z_j∈[0,1] on the N equal-width cells j=1,...,N. Its objective is
  (1/N^d) Σ_(i_1,...,i_d∈{1,...,N})
                  max(Σ_l z_(i_l),1−z_(max i_l)).
This can be minimized exactly as a finite linear program: introduce one nonnegative epigraph variable y for each unordered index multiset (with its multinomial multiplicity), and impose y≥sum and y≥1−z_max plus monotonicity and range constraints on z. All coefficients are rational. Therefore its optimal value D_(d,N) is rational and provides an actual finite-law upper on D_d.

Conversely for any monotone q, choose e.g. its essential infimum on each cell as the step value. Its L1 distance from q is at most 1/N: on a cell the pointwise difference is bounded by the cell's oscillation, and the sum of all these oscillations is bounded by the total monotone variation ≤1 (with one-sided endpoints, jumps between cells need not be counted twice). The difference in f_d evaluated on the same uniform sample is bounded by Σ_i |q(U_i)−q_N(U_i)|, because sum and maximum each change by at most that amount and the maximum-of-two operation is 1-Lipschitz in the sup of those two changes. Hence
  0≤D_(d,N)−D_d≤d/N.                              (10)
The LP thus gives globally certified approximation without optimizing over probability masses in a nonconvex fashion. Its feasible quantile averaging is the natural convex structure, and its exact rational dual provides uniform certificates for arbitrary laws upon passing the explicit error. This does not automatically compute a closed algebraic expression, nor is N-growth claimed practical for large d.

The same argument gives a convex quantile optimization for the Poisson pressure at **fixed total rate λ**, independently of the preceding theorem that the minimizing rate is finite. Conditional on J=n~Poisson(λ), all n marks are iid from the normalized intensity law; for a fixed uniform sample their sum/max loss is a convex functional of the mark quantile, as above, and the n=0 loss is constant. Averaging over n preserves convexity. Quantile step approximation now has error ≤λ/N by averaging the bound n/N, uniformly for fixed finite λ. One can truncate the Poisson count at n≤K with tail error at most E[(1+J)1_{J>K}], since marks lie in [0,1] and loss≤1+J. The resulting finite LP has the same affine epigraph constraints with positive Poisson weights (which can themselves be enclosed by rational Taylor bounds). These yield a certified convex optimization scheme for each fixed λ. The total-rate optimization remains a separate scalar infimum; no joint convexity in λ or uniqueness of its minimizer is asserted.

This quantile formulation is independent of the earlier support structure of Poisson optima. One may use it to study the actual full-interval intensity and its endpoint via global variational analysis rather than finite-dimensional nonconvex rate fitting.

## 6. Exact control

The accompanying standard-library native checker verifies the rank-conditional area identities by exact rational elementary formulas, the full two-point optimizer family on rational b, the second-order H coefficient and homogeneous balancing correction, and the finite step quantile objective/convexity and error bound on representative rational laws. The proofs above are analytic continuum statements; these controls merely reproduce their algebra and finite expectations.
