# A1: exact fixed-dimensional Gaussian rank-one covariance rotation for first divergence, and a real finite-noise separation

## 1. The fixed-search model and result

Fix a directed Euclidean station graph, a start station, and the exact best-neighbor strict greedy policy (at each station compare all outgoing helpers and the station itself; stop if the station wins). Fix an actual baseline query q0 whose visited-step and final-stop comparisons are all strict. The first-divergence event asks whether the perturbed query follows a different successor/stop at some point of that baseline transcript. It does not ask about eventual approximate recall, subsequent reunion, a beam policy, or full path distributions.

Suppose q=q0+σ Z, where Z is centered nondegenerate Gaussian with covariance of prescribed rank-one anisotropic spectrum
    Σ(e)=λ_perp I+Δ e e^T,      λ_perp>0, Δ>0, ||e||=1.
Thus one high-variance axis e may rotate arbitrarily; all other eigenvalues are λ_perp. The exact best orientation for the SMALL-NOISE exponential decay rate of first-divergence probability can be computed in polynomial bit time for fixed ambient dimension d, given rational sites, baseline query and positive rational eigenvalues. It reduces to a finite active-basis algebraic computation on symmetric convex slab polytopes. In the special equal-geometric-comparison-margin case it is precisely the centered inradius problem for the convex hull of signed comparison normals. This is not an optimizer for the exact divergence probability at a fixed finite σ; §5 proves that they can differ on a genuine two-neighbor Euclidean stock.

## 2. Why first divergence is exactly a union of true comparison halfspaces

At a baseline step, if a is the chosen helper (or the current station for the final stop), and b is any other allowed comparison label, put
    m_i = ||q0−b||²−||q0−a||²>0,
    a_i = 2(b−a)/m_i.
For the perturbed query q0+x, this comparison strictly reverses exactly when a_i·x>1, by expanding the actual squared distances. Collect these normalized vectors over all baseline steps, including the stop comparisons; omit impossible self-duplicates. They are nonzero if their labels are distinct.

Off the comparison tie hyperplanes, the first divergence occurs if and only if at least ONE of these baseline comparisons reverses. Indeed, if none reverses each baseline choice stays winning, inductively giving the same full transcript. If one reverses, then either divergence occurred earlier or the baseline state of its comparison is reached and its original winner cannot still be the minimum. Conversely a first different choice at a baseline state necessarily reverses the corresponding true winner comparison. Ties have measure zero under the positive definite Gaussian covariance. Thus the actual event is a finite union of linear halfspaces in query error:
    E = ⋃_i {x:a_i·x>1}.
There is no approximation by a Cartesian product of independent scores here, and correlations between different comparisons remain allowed.

For each i, a_i·Z is a real Gaussian of variance a_i^TΣ a_i. The ordinary one-dimensional tail asymptotic yields
    lim_{σ↓0} σ² log Pr(a_i·σ Z>1) = −1/(2 a_i^TΣ a_i).
(The exponent follows also by bounding the Gaussian tail integral above and below on a fixed small interval at its lower limit.) The union probability lies between its largest term and their sum, so its exact exponential rate is
    −lim_{σ↓0} σ² log Pr(E)
       = 1/[2 F(e)],
    F(e)=max_i [λ_perp ||a_i||² + Δ(a_i·e)²].           (1)
Hence maximizing the rare-event exponential rate means minimizing F(e) over the unit sphere. Fixed nonzero Gaussian eigenvalues are essential; this is not a no-noise path identity or a statement about equality of the sharp probability prefactors.

## 3. Exact orientation computation in every fixed dimension

Put T0=max_i λ_perp||a_i||². If the span of the a_i is smaller than d, choose e orthogonal to their span, giving the exact optimum T*=T0 (the objective always≥T0). If there are no comparisons, the divergence event is empty and every orientation is equivalent.

For full span, for T≥T0 define the actual symmetric slab polytope
    P(T)={x∈R^d: |a_i·x|≤b_i(T) for all i},
    b_i(T)=sqrt((T−λ_perp||a_i||²)/Δ).
It is nonempty (contains 0) and compact because the normals span. Then F(e)≤T for some unit e iff P(T) contains such a vector, equivalently max_{x∈P(T)}||x||≥1 by radial scaling toward 0. A convex norm reaches its maximum on at least one vertex of a compact polytope, including lower-dimensional cases. At a vertex the active slab normals span R^d: otherwise a small movement both ways in an orthogonal direction preserves all active equations and inactive inequalities, contradicting extremality. This handles zero-width slabs at T0 and arbitrary degeneracy.

So enumerate each independent d-row matrix A_J with rows from the a_i, and diagonal sign choices S with entries ±1. The associated algebraic vertex candidate is
    x_J,S(T)=A_J^{-1} S b_J(T).
It is a vertex if it satisfies every slab (even if further inequalities also active); the enumeration includes every actual vertex. At T=T0 test all of these against all slabs and ||x||≥1. If any succeeds, recover a unit direction by positive radial scaling, and T0 is exact optimum.

Otherwise the minimum T*>T0 exists by compactness of the unit sphere and continuity of F. All b_i(T*) are strictly positive. If P(T*) had a vector of norm>1, scaling it to unit makes EVERY slab inequality strict, giving F(e)<T* (there are finitely many), contradiction. It follows that some vertex x_J,S at the optimum has ||x_J,S(T*)||²=1.

For each independent J the equation
    ||A_J^{-1} S b_J(T)||²−1=0                         (2)
has only algebraically finitely many roots, a constant number at fixed d. To obtain a common univariate polynomial for all sign choices, form the product of the left sides in (2) over every independent sign choice S. As a formal polynomial in the d radical variables b_j it is invariant under every sign change, so polynomial in b_j²; replace these by their rational affine functions of T. Its univariate degree is at most 2^d. It is NOT identically zero: for T→+∞ every sign branch has squared norm asymptotic to (T/Δ)||A_J^{-1} s||² with s a nonzero sign vector, so its leading behavior is a strictly positive multiple of T. Thus the product grows as a strictly positive multiple of T^(2^d), also if several radicals share the same affine function.

Enumerate all its real algebraic roots T≥T0, for each signed candidate independently verify all exact slab conditions and norm≥1, and choose the smallest feasible T. The preceding argument guarantees the optimal value is in this list (or T0). Checking a root uses positive square roots of the nonnegative b_j² and exact real algebraic comparisons; there is no rounding of the true optimum. Because d is fixed, the number of basis matrices is O(n^d), each sign set and polynomial degree are O_d(1), coefficient bit lengths are polynomial in the rational inputs, and real-root isolation and real algebraic arithmetic of constant degree have polynomial bit complexity. Each candidate needs at most n slab tests. Thus the described method gives a fixed-dimension polynomial-bit-time algorithm for rational input, with O_d(n^{d+1}) algebraic sign/feasibility tests up to polynomial bit factors. We do not claim this enumeration is the fastest possible practical rotation algorithm or that it solves arbitrary multiple unequal high-eigenvalue spectra.

**Equal geometric margin case.** If ||a_i|| are all equal, the λ_perp term is constant, and the objective depends on min_{||e||=1} max_i |a_i·e|. Let C=conv{±a_i}. Its Euclidean support in direction e is exactly max |a_i·e|. Its centered inradius is min of this support over the unit sphere (a centered ball lies in C iff its support does not exceed that of C in all directions). Thus in full span the best high-variance axis is a normal to a nearest supporting facet of this symmetric hull; in deficient rank the inradius is zero and the orthogonal solution applies. This is an exact geometric reduction, not a replacement of the actual comparison margins by equal ones in the general theorem.

## 4. Exact axis-aligned control case

When all comparison normals are positive multiples of the coordinate axes, a_i=k_i e_i with nonzero rational k_i, the slabs are a rectangular box. Its maximum squared norm is exactly Σ_i (T/k_i²−λ_perp)/Δ for T≥T0. As a check on the general vertex computation,
    T* = max{T0, (d λ_perp+Δ)/(Σ_i 1/k_i²)}.          (3)
Here the second expression arises by setting the sum to one, while T0 is necessary for nonnegative slab widths. Formula (3) includes cases where optimal high-axis rotation places zero component on the tightest baseline coordinate. These normals arise from genuine source-zero nearest-neighbor decisions: given any rational nonzero a_i, use actual neighbor p_i=2a_i/||a_i||² and baseline query zero. The source is the strict stopping minimum, and its normalized comparison vector with p_i is exactly a_i. The same physical construction realizes arbitrary rational comparison-normal stocks for the general exact solver checks as well.

## 5. A real finite-noise optimum differs from the exponential-rate optimum

Take the source (0,0), actual outgoing neighbors (3,0) and (0,2), and baseline query (0,0); it stops strictly. The genuine first-divergence event is
    {q_x>3/2} ∪ {q_y>1}.
Prescribe covariance eigenvalues 4,1 before the σ² scale. Write high-variance axis e=(cos θ,sin θ). For θ∈[0,π/2], the marginal variances are
    v1=1+3cos² θ, v2=1+3sin² θ, v1+v2=5,
and covariance c=3cos θ sin θ≥0. From (1) or (3), the exponential-rate optimum balances v1/(9/4)=v2; it lies strictly inside this quadrant:
    v1=45/13, v2=20/13,
    cos² θ*=32/39, sin² θ*=7/39,
    ρ²=c²/(v1 v2)=56/225, ρ>0.
Other exponent-optimal axes have the same marginal variances and opposite covariance sign, up to the irrelevant global sign of e.

For a fixed finite σ>0 put z1=(3/2)/(σ√v1), z2=1/(σ√v2), ρ=c/√(v1v2). The ACTUAL union probability is
    P(θ)=1−Φ_2(z1,z2;ρ),
with standard bivariate Gaussian CDF Φ_2. At θ*, z1=z2=z=√(13/20)/σ. The exact derivatives of the bivariate CDF are
    ∂_{z1}Φ_2=φ(z1) Φ((z2−ρ z1)/√(1−ρ²)),
    ∂_{z2}Φ_2=φ(z2) Φ((z1−ρ z2)/√(1−ρ²)),
    ∂_ρ Φ_2=φ_2(z1,z2;ρ).
The first two follow from conditioning the Gaussian integral. The third follows by differentiating the bivariate density and the identity ∂_ρ φ_2=∂²φ_2/(∂z1∂z2), integrating over the rectangle; Gaussian tails justify differentiation and the vanishing boundary terms for |ρ|<1.

At θ* let C=c(1/v2−1/v1)>0. Then v1'=-2c, v2'=2c give z1'+z2'=-z C. By differentiating ρ²=1−4/(v1 v2), we obtain ρ'=(1−ρ²)C/ρ. Therefore
    P'(θ*)= C [z φ(z) Φ(z(1−ρ)/√(1−ρ²))
                         − (1−ρ²) φ_2(z,z;ρ)/ρ].
The CDF argument is positive, so Φ≥1/2. Also direct bivariate density evaluation gives
    φ_2(z,z;ρ)/φ(z)
       = exp[−z²(1−ρ)/(2(1+ρ))]/sqrt(2π(1−ρ²)).
Consequently
    P'(θ*) ≥ C φ(z) [z/2 − √(1−ρ²)/(ρ√(2π))].
At σ=1/5 (indeed any 0<σ≤1/5), z²=65/4>16 or larger, so z/2>2. We have ρ>1/3 from the exact rational square 56/225, and √(2π)>2; hence the second term is strictly below 3/2. The derivative is strictly positive. A small decrease in θ therefore gives strictly SMALLER finite-noise divergence probability than the exponential-rate optimum. The negative-correlation branch of the same exponent optimum is worse still, because ∂_ρ Φ_2>0 for fixed thresholds. Thus NONE of the exponential-rate optimal axes is a finite-noise minimizer on this actual stock at σ=1/5.

The example concerns first divergence of a real strict nearest-neighbor comparison at a genuine external query. No synthetic independently assigned score covariances or approximate numerical CDF comparisons are needed to establish the separation.

## 6. Independent exact controls

The native replay independently checks the true source-zero comparison-normal construction and the exact union-of-actual-comparisons identity on multi-step physical greedy transcripts, excluding comparison ties from the tested perturbed queries. For the orientation optimization, small rational normal stocks are verified by independent exact active slab vertex feasibility: evaluate each radical vertex with rigorous outward rational square-root intervals; certify either a feasible unit-radius witness or that every active basis/sign has an infeasible slab or radius below one. Rational bisection yields certified global optimum enclosures for generic stocks, and axis-aligned branches compare exactly to (3). Degenerate equality cases and deficient span are also exercised separately using exact geometry from the proof. This finite replay certifies intervals for concrete small stocks, not a claimed implementation of the full univariate algebraic root-isolation algorithm above.

The finite-noise counterexample uses exact rational balance, covariance determinant, positive correlation and standardized-threshold square checks. The strict derivative sign follows analytically from the displayed bounds; no float-integrated probability is used as a proof of its sign.


Default native replay: {"asserts":2653913,"normalBanks":24,"axisBanks":12,"rankDeficient":4,"activeBases":204,"slabCalls":676,"verticesChecked":16477,"feasibleCalls":500,"infeasibleCalls":150,"unknownCalls":26,"polynomialBranches":24,"polynomialSignProducts":292,"axisPolynomialRoots":4,"pathBanks":12,"pathQueries":7431,"pathTies":69,"pathDivergences":6708,"finiteNoiseChecks":3}. The 24 full-rank normal stocks (12 axis water-fill, 12 generic) are actual source-zero neighbor stocks, with exact certified global orientation objective brackets; four separate rank-deficient physical normal sets give the exact orthogonal orientation. It enumerates 204 independent bases, 676 rational slab thresholds, 16,477 signed radical candidates with rigorous intervals (26 ambiguous threshold calls resolved by additional bracket tests, never treated as certified). Independent formal sign-product polynomial arithmetic cancels all radical monomials in 24 tested bases and produces the exact constant degree, including four exact axis optimum resultant roots. The 12 multi-step actual graph stocks exercise 7,431 non-tie physical queries (6,708 true first divergences), with 69 baseline-comparison ties deliberately excluded. The rational finite-noise comparison uses the exact same true two-neighbor stock and the exact covariance balance. Data part banks contains normal stocks and their interval/formal-polynomial controls; paths part contains all actual baseline graphs and the counterexample parameters. These finite checks do not replace the general algebraic proof or imply arbitrary covariance spectra are solved.
