# A1: complete bounded-drift finite-frame approximation for general truncated planar physical features

## 1. Statement

The preceding full-active-line isotropic Gaussian theorem reduced global leading deterministic quantization optimization to finitely many low-denominator rational orientations and the dither value. The literal three-site half-ray counterexample showed that reduction *without* near-resonance drift is not valid for every truncated physical feature. We now give the structurally correct finite reduction with one additional bounded real drift parameter, valid for any fixed planar finite affine feature arrangement, ordinary (nonanomalous) tie labels, and any positive-definite Gaussian base. In particular it covers literal nearest-terminal, path, or ordinary feature equalities of a fixed strict-decrease navigation graph whenever the tie assumption holds.

Let R denote the square grid orientation in physical coordinates, τ its torus phase, σ its spacing, and L(σ,R,τ) the actual probability that the physical feature differs between X and its deterministic rounded query. Write
 K_σ= inf_{R,τ} L(σ,R,τ)/σ.
Every active open codimension-one facet F is a line fragment (segment, ray, or whole line). Its supporting line is n_phys·x=b, with unit normal and signed offset. Denote by S_F=∫_F f the physical Gaussian surface weight,
 S=∑_F S_F, H=∑_F sup_{p∈F} f(p).
Both finite sums count actual active facets, not inactive supporting lines. If no active facets, the leading coefficient is zero and the statements below are trivial. Let U be uniform on the unit square and define
 D(R)=∑_F S_F E|(Rᵀ n_phys)·U|,   D_min=min_R D(R).

For M≥1 let R_M be the finite set of rotations, modulo square symmetries, for which at least one active facet normal becomes m/||m|| with primitive integer m and ||m||≤M. There are O(number of facets × M²) orientations, because each actual physical direction can align with only O(M²) such lattice directions.

For each R in this list, use the rotated coordinates and suppress its subscript on the facet F_R, Gaussian f_R, and normal n_R. For a rational direction n_R=m_F/||m_F|| put c_F=||m_F|| b, define A_{m_F} as the ordinary periodic phase function from the preceding phase law, and let J denote +90° rotation. For s>0, τ on the torus, and γ real, define the **coherent drifting objective**
 C_{R,s}(τ,γ)
 = ∑_{rational F} ∫_{F_R} f_R(p) A_{m_F}(m_F·τ+c_F s−γ m_F·Jp) dS
   + ∑_{irrational F} S_F E|n_R·U|.                              (1)
All rational directions in that frame are included, not just those with denominator ≤M. The coefficient γ corresponds to actual frame R Rot(γσ). It is common to every facet. A different phase independently for each facet is not allowed.

For G>0 set
 B_{σ,M,G}= min{ D_min,  min_{R∈R_M, τ∈T², |γ|≤G} C_{R,1/σ}(τ,γ) }.
Omit the second branch if its finite list is empty.

**Theorem.**
 limsup_{σ↓0} (K_σ−B_{σ,M,G}) ≤ 0,
 liminf_{σ↓0} (K_σ−B_{σ,M,G})
     ≥ −max{ √2 S/(6 M²), H/(2G) }.                              (2)

Thus, to prescribed additive precision on the normalized leading physical-query disagreement, search only finitely many low-denominator frames, torus phases, and one bounded scaled angular drift parameter (plus continuous dither orientation fallback). This is an asymptotic finite reduction, not a finite-σ cutoff in which the same error necessarily holds before unspecified convergence. The drift parameter is genuinely needed, as the prior three-site counterexample demonstrates for its fixed limiting frame.

## 2. Explicit drift-tail estimate

Take any fixed rational normal m/||m|| in a planar frame. Parametrize its supporting line as p=b n+t Jn, where t ranges over an open interval I (allow any infinite endpoint). Then m·Jp=−||m||t. Write g(t)=f_R(bn+tJn) 1[t∈I]. This extended function is nonnegative, Gaussian times an interval indicator, and unimodal on its support, since the positive-definite Gaussian restricted to a line is a positive multiple of exp(−a(t−d)²) for some a>0. Consequently g has total variation at most 2 sup_I f_R, including possible jumps at both finite endpoints; tails vanish at infinity. In fact equality holds for any nonempty interval, but only the upper bound is needed.

Write μ_m=E|n·U|, a_m=A_m−μ_m. This continuous periodic function has integral zero per period. The planar exact phase formulas give
 |a_m|≤1/4 for an axis (primitive norm 1),
 |a_m|≤1/(6 max_j|m_j| ||m||)≤1/4 otherwise.
Choose the periodic primitive P_m(x)=∫_0^x a_m(u)du, which has sup norm at most 1/4 by integrating over a unit period. For a nonzero real α, integration by parts for the finite signed Stieltjes derivative dg yields, for all ρ,
 |∫ g(t) a_m(ρ+α t) dt|
 = |−(1/α) ∫ P_m(ρ+α t) dg(t)|
 ≤ TV(g)/(4|α|).
This formula applies equally to bounded intervals, truncated tails, and a whole line; no endpoint term is omitted, as a jump of g at a finite endpoint is included in dg and g vanishes at ±∞. All objects are integrable/bounded as required.

Take α=γ||m|| and use ||m||≥1. Summing over rational active facets, with irrational terms already equal their dither coefficient, proves the uniform estimate
 |C_{R,s}(τ,γ)−D(R)| ≤ H/(2|γ|),    γ≠0.                        (3)
This bound holds for all frames, all intercept phases s, and all coherent torus phases, including anisotropic Gaussian covariance and truncated facets. It is unrelated to the full-line isotropic common-translation argument. In particular every large scaled drift tends uniformly to the dither value.

## 3. Compactness proof of the global reduction

Use the previous moving-frame crossover theorem for ordinary ties. If actual frames tend to R₀ and angle drift divided by σ tends to finite γ, the true normalized loss tends along every convergent intercept/phase subsequence to (1) for R₀ with those limiting phases. If the divided drift tends in absolute value to infinity, all limiting rational terms dither-avg; limiting irrational terms always dither-avg. In the former case the phase formula includes all open intervals and unbounded Gaussian rays, as established there. There is no further independent limiting angle direction in the plane.

**Upper bound.** For any fixed R∈R_M and actual rotation R Rot(γσ), the crossover estimate gives
 L(σ,R Rot(γσ),τ)/σ = C_{R,1/σ}(τ,γ)+o(1)
uniformly over |γ|≤G and τ∈T². To justify uniformity, if it failed choose a contradicting sequence; compactness gives convergent γ,τ and each of the finitely many rational intercept phases. The crossover theorem along that subsequence gives exactly the limit of its coherent drift integral by continuity and dominated convergence, a contradiction. Uniformity over the finite list of R then follows. Thus the actual infimum beats the second branch up to o(1). Also orientations at which all finitely many physical normals are irrational are dense (only countably many forbidden angles). D(R) is continuous. A fixed such frame arbitrarily close to a minimizing D frame has actual leading coefficient arbitrarily close to D_min, by the fixed-frame law. Combining these upper bound branches proves the first inequality in (2), even as the smaller branch changes with σ.

**Lower bound.** For any sequence σ_j↓0 of possible violations, take actual near-infimal R_j,τ_j (within o(1) of the normalized infimum) and pass to a convergent limiting orientation R₀ modulo square symmetry. Choose compatible local angle representatives; pass further so the divided angular drift has finite limit γ or diverges in absolute value, and all torus/intercept phases of limiting rational normals converge. The normalized losses converge to the corresponding stated crossover coefficient.

- If R₀∉R_M, each rational limiting normal has primitive norm >M. Thus both components are nonzero since axes have norm 1. The planar formula gives |A_m(ρ)−μ_m|≤√2/(6||m||²) <√2/(6M²), uniformly in phase. Any integral of this pointwise difference, including every finite drift, contributes at most S_F times that bound; an infinite drift contributes zero difference. Hence limiting objective ≥D(R₀)−√2 S/(6M²)≥D_min−√2 S/(6M²), which is at least limsup of B_{σ_j,M,G} minus that error.
- If R₀∈R_M and |γ|≤G, limiting objective is precisely the limit of the candidates C_{R₀,1/σ_j}(τ,γ) with fixed limiting τ,γ, by dominated convergence on the changing intercept phases. Since these candidates occur in the inner minimization, their limit is at least limsup of B_{σ_j,M,G}.
- If R₀∈R_M and G<|γ|<∞, estimate (3) bounds the limiting objective below by D(R₀)−H/(2G), hence by D_min−H/(2G), which is at least limsup of B_{σ_j,M,G} minus that error.
- If R₀∈R_M and the drift diverges, the normalized limit is D(R₀)≥D_min, no error.

These cases exhaust every subsequential potential violation of the lower inequality in (2), establishing it. Reflections need not be added separately because the square grid is invariant under a reflection with corresponding phase representative; modulo square symmetries one can use rotation frames throughout.

## 4. A finite additive sampling rule within the retained parameter domains

This is not only a compactness prescription. For a rational primitive normal m write L_m for the Lipschitz constant of its periodic phase function (one for an axis, 1/(max_j|m_j| ||m||) otherwise, since the periodic Bernoulli quadratic slopes are in [−1,1]). In either case L_m ||m||≤1. It follows for every fixed R,s that
 |C_{R,s}(τ,γ)−C_{R,s}(τ',γ')|
 ≤ S dist_T(τ,τ') + T |γ−γ'|,
 T=∑_F ∫_F ||p|| f(p) dS(p) <∞.                                 (4)
Use a lift of two torus phases realizing their torus distance; integral integer representatives do not change any m·τ mod1. The physical norm ||p||, and therefore T, is rotation-invariant. The inequality follows termwise by Cauchy–Schwarz and |m·Jp|≤||m|| ||p||. It is independent of denominator M and drift cutoff G. Thus uniform torus and drift grids give explicit additive accuracy for the inner minimization; no uncontrolled search over rapid phase oscillations is required.

The dither objective D(R) is Lipschitz in orientation angle with constant ≤S E||U||≤S√2/2, by the triangle inequality and ||Rθᵀ n−Rθ'ᵀn||≤|θ−θ'|. Its continuous minimization can likewise be approximated by an angle grid.

For actual evaluation of (1), truncate tangent positions at |t|≤R_bound using the known Gaussian tails and the uniform bound on A_m (at most 1 suffices from the formulas). On the resulting bounded intervals and finite γ range, the axis/periodic Bernoulli phase argument is affine in t and has finitely many integer/half-integer breakpoints. The integrand is the fixed line-Gaussian density times a piecewise linear or quadratic polynomial; integrate using truncated Gaussian moments, or rigorously approximate by interval quadrature. This gives computable finite additive evaluations when the geometry and Gaussian are supplied in a controlled arithmetic representation. No general bit-cost or rate for convergence of the physical finite-σ optimum is claimed for arbitrary real inputs.

For example, to control the lower asymptotic approximation error by ε>0, take M with √2 S/(6M²)≤ε and G≥H/(2ε), and approximate the retained compact minimization to additional prescribed precision by (4). If some retained rational directions have enormous primitive integers, their phase ripple is less than √2/(6||m||²), so even their exact contribution can optionally be replaced by its dither term with an explicit additive budget; this optional approximation is separate from (2).

## 5. Controls and scope

The new bound is tested independently with exact rational line integration in the unnormalized coordinate Atilde_m=||m||A_m, α=γ||m||. Eight primitive normal banks from axes through high denominators (101,97), eight compact unimodal piecewise-affine densities with finite endpoint jumps and asymmetric truncation, eight positive/negative phase slopes and five phases give 2,560 exact bounded-variation drift controls, each satisfying the corresponding primitive-based bound strictly. Independent perturbed phase-and-drift values yield 2,560 Lipschitz checks. Integration splits at every half-integer phase edge and uses exact Simpson integration on each interval (integrand degree ≤3); total 332,824 exact polynomial intervals. The density variation is computed directly, including endpoint jumps, and equals two times its peak in every bank; max observed ratio error/bound 691/6936. These are independent controls of the phase integration and truncation mechanism, not finite Gaussian lattice simulation. The rigorous link to actual physical feature disagreement is the preceding crossover theorem plus the compactness proof above.

Related notes: A1-undithered-grid-phase-law.md, A1-undithered-grid-diophantine-rate.md, A1-undithered-near-rational-rotation-crossover.md, A1-undithered-full-line-rotation-phase-opt.md (stronger no-drift result in its explicit full-line isotropic scope), A1-undithered-truncated-ray-drift-improvement.md (necessity of additional drift option for a specified limiting frame). The general finite-frame theorem here treats only ordinary tie labels; anomalous exact-center tie spikes cannot be replaced by the continuous phase function and remain outside this result. No claim is made that optimal actual frames or drift phases have a single limit.

Files: A1-undithered-general-drift-finite-reduction-replay.js and -data.json.
