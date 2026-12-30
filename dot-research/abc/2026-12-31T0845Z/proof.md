# A1: all-dimensional optimized deterministic quantization via finitely many resonance subspaces and bounded skew drift

## 1. Scope and statement

The previous general planar result reduced the leading global free-phase/free-rotation deterministic physical-query loss to finitely many low-denominator rational grid frames, one bounded scaled angular drift, and a dither fallback. In d≥3 a single rational normal no longer specifies finitely many frames: rotating the rest of the grid around it leaves a continuous family, and distinct normals can lose their lattice resonance at different rotation scales. This note gives the corresponding all-dimensional structural reduction. In particular it identifies precisely why partial resonance subspaces, rather than independent per-facet angles, are needed.

Fix d≥2, a finite affine comparison arrangement in R^d and a deterministic physical-query feature constant in every open chamber and every relatively open face. A positive-definite Gaussian density f gives query X. A grid of spacing σ, orientation R∈SO(d) and phase τ∈T^d rounds its coordinates as usual. Let L(σ,R,τ) be actual equality-feature disagreement probability. Square/cubic symmetries with phase relabeling let us restrict to orientation-preserving frames. Write
 K_σ = inf_{R,τ} L(σ,R,τ)/σ.
Only active codimension-one open facets F with distinct open-side labels are used below; write N for their number, n_F for its chosen oriented physical unit normal, b_F for its physical supporting offset, S_F=∫_F f dS, S=∑ S_F. If N=0 the leading loss is zero by the free-phase tie lemma and the statements are trivial. Arbitrarily anomalous deterministic tie labels are allowed, because the prior free-phase tie theorem changes the phase infimum by only O(σ²), uniformly over frame, in every fixed dimension. In the proof we can therefore replace them by an ordinary completion without changing the limit inequalities.

Let U be uniform on the d-cube [-1/2,1/2]^d, D(R)=∑ S_F E|Rᵀn_F·U|, and D_min=min_R D(R). For chosen M≥1, G>0 we give a finite list of **resonance families**: each comprises a compact rotation coset and a bounded common skew drift parameter. For a suitable constant C depending only on dimension, arrangement and Gaussian, their candidate minimization B_{σ,M,G}, made explicit in §4, satisfies

 limsup_{σ↓0} (K_σ−B_{σ,M,G}) ≤ 0,
 liminf_{σ↓0} (K_σ−B_{σ,M,G})
      ≥ −√d S/(3M²) − C/G.                                         (1)

The retained domains can themselves be sampled to arbitrarily small *additive* error by compact nets with explicit Lipschitz bounds. No finite-σ convergence speed or general bit-complexity for arbitrary real geometry is claimed. The planar all-frame reduction can retain its sharper constants. The result here is a finite family of compact domains (not a finite list of isolated rotations). The right-triangle global drift counterexample shows that even in the plane the common drift parameter cannot be omitted.

## 2. A ripple bound independent of direction denominator in every dimension

For primitive integer vector m, n=m/||m||, the ordinary rational coefficient is
 A_m(ρ)=||m||^{-1}∑_{j∈Z} v_m(j−ρ),    v_m(t)=Pr[m·U>|t|].
Let a=max_i |m_i|≥1. Set Y=m·U; its density h is the convolution of centered uniform interval densities for the nonzero primitive components. This h is even, unimodal (nonincreasing on positive arguments), and has h(0)≤1/a. To see the unimodality directly, convolution of an even decreasing-on-positive integrable function with a centered interval preserves that property: on the positive half-line the derivative of its moving interval average is proportional to h(x+q)−h(x−q)≤0 almost everywhere, since |x+q|≥|x−q|. Start with the uniform interval and induct. The sup-norm bound follows by choosing the longest interval component first (density ≤1/a) and convolving probability densities. This includes vectors with only one nonzero component.

The function v_m is compactly supported, continuous, and absolutely continuous; its derivative almost everywhere is −sgn(t) h(|t|). This derivative has bounded variation at most 4h(0)≤4/a, including the left and right endpoint jumps in the one-component case. Indeed on the negative half-line it increases from 0 to h(0), at zero jumps from h(0) to −h(0), and on the positive half-line increases back to 0. Twice integrating by parts in the distributional/BV sense, for each nonzero integer ℓ,
 |vhat_m(ℓ)| ≤ TV(v_m')/(2πℓ)² ≤ 1/(π² a ℓ²).
The Fourier coefficients of the continuous periodization A_m are these values divided by ||m|| (with harmless sign convention). They are absolutely summable; the Fourier series represents the function uniformly, and its zero mode is E|n·U| by ordinary tail integration. Therefore

 |A_m(ρ)−E|n·U|| ≤ 1/(3a||m||) ≤ √d/(3||m||²)                   (2)

uniformly over all phases, using ∑_{ℓ≠0}ℓ⁻²=π²/3 and a≥||m||/√d. The final inverse-square denominator bound is what permits discarding all large-denominator resonances with uniformly small total leading error. It applies without a planar explicit Bernoulli formula.

A useful additional bound: v_m is 1/a-Lipschitz and supported on [−W/2,W/2], W=∑|m_i|. At any phase at most W+2 summands contribute to its local a.e. derivative. Hence the periodic A_m has a global Lipschitz constant L_m with
             L_m ||m|| ≤ (W+2)/a ≤ d+2.                           (3)
Periodization is locally a finite continuous sum of absolutely continuous functions, justifying the derivative bound even at breakpoints.

## 3. Large individual scaled drifts uniformly self-average

We use the earlier all-dimensional moving-normal crossover theorem: if a facet's normal n_σ→n₀=m/||m|| and (n_σ−n₀)/σ→v, v tangent, its leading ordinary coefficient along convergent phase data is
       ∫_{F₀} f₀(p) A_m(ρ−||m|| v·p) dS(p).
If the scaled normal displacement diverges in norm, it is instead the dither value at the limiting normal; an irrational limiting normal always dithers. In the finite-drift expression, uniform large-|v| bounds also follow directly as follows.

Choose C₀,c₀>0 so that the physical Gaussian obeys f(x)≤C₀ exp(−c₀||x||²), hence the same in every rotated frame. Define
 H₀=C₀ ∫_{R^{d−2}} exp(−c₀||y||²) dy
(the integral is one for d=2). When v≠0, parametrize the facet plane p=b n₀+t e+y, where e=v/||v|| and y perpendicular to n₀,e. For a fixed y the facet intersects its t line in an interval or the empty set: a relative open arrangement facet is convex. The density g_y(t)=f₀(p) 1[p∈F₀] is unimodal along this interval, and its BV norm on the real line is ≤2 C₀ exp(−c₀||y||²), including finite-endpoint jumps. The centered periodic phase function A_m−E|n₀·U| has a periodic antiderivative with sup norm at most 1/(3a||m||), by (2), integrating over one period. Integration by parts in t, with scalar phase frequency ||m|| ||v||, then gives

 |∫_{F₀} f₀ A_m(ρ−||m||v·p) − S_F E|n₀·U||
     ≤ 2 H₀/(3 a ||m||² ||v||) ≤ 2 H₀/(3||v||).                (4)

The integrals over t have no residual boundary term at infinity by Gaussian tails; finite endpoints are accounted by dg_y. Fubini over y proves the bound uniformly across all normal directions, frames, phases and nonzero v. Thus any rational low-denominator facet whose scaled displacement exceeds G can be approximated by its dither term to error 2H₀/(3G). This is distinct from washing out very large denominators by (2).

## 4. Finitely many subspace families and their candidate objective

Select any nonempty linearly independent subset I of the physical active facet normals (at most d elements). Write r=|I|, W_I=span{n_i:i∈I} in physical coordinates. Assign each selected n_i a primitive m_i∈Z^d with ||m_i||≤M, and define u_i=m_i/||m_i||. Retain the family if some R∈SO(d) satisfies Rᵀ n_i=u_i for all i∈I. Equivalently the required map on the span must be an isometry and extend to an orientation-preserving orthogonal map; defining the family as the actual nonempty coset avoids any degeneracy in checking the extension. Its domain
            C(I,m)={ R∈SO(d): Rᵀ n_i=u_i for all i }
is compact. It is a coset of the subgroup fixing the selected image span pointwise, isomorphic to SO(d−r), with the obvious trivial cases when r=d−1 or d. There are finitely many such families, O(∑_{r≤d} binom(N,r) O(M^d)^r) for fixed d. This count may include different subsets of normals of parallel facets, but independence rules out choosing two parallel vectors in the same basis.

The **preserved physical subspace** W is W_I if r≤d−2; if r=d−1 or d set W=R^d. In the former case Rᵀ n is constant on the whole coset for every n∈W_I, because the values on the independent basis determine it. In the latter case the coset is a single frame: prescribing an isometry on a codimension-one subspace plus determinant +1 fixes the last normal as well.

For each family include the parameters:
 - R∈C(I,m),
 - τ∈T^d,
 - A a real skew-symmetric d×d matrix of operator norm ≤K_* G.
Here K_* depends only on the fixed physical independent normal sets, and can be chosen as
 K_*=max{1, 2 max_{I independent} √|I| ||N_I^+||},
where N_I has the physical n_i as columns and N_I^+ is its inverse on the column span expressed in coefficient coordinates (Moore–Penrose pseudoinverse). The finite maximum is independent of M,G and the chosen image integer vectors.

Within this family call a facet preserved rational if n_F∈W and n'_F=Rᵀn_F is rational, n'_F=m_F/||m_F|| primitive. Its m_F is fixed throughout the coset and need not have norm≤M; including all such rational normals costs only finitely many additional terms. All remaining facets deliberately receive their dither coefficient. Put p'=Rᵀp and c_F=||m_F|| b_F for each preserved rational facet. For s>0 define the candidate

 C_{I,m;R,s}(τ,A)
   = ∑_{preserved rational F} ∫_F f(p)
       A_{m_F}(m_F·τ+c_F s−||m_F|| (A n'_F)·Rᵀp) dS(p)
     + ∑_{remaining F} S_F E|Rᵀn_F·U|.                          (5)

The common skew A, not independent per-facet v, enters each preserved phase drift. The deliberate dither terms outside the preserved span will be realized by a faster rotation fixing that span.

Define
 B_{σ,M,G} = min{ D_min, min_{all retained families I,m, R,τ,A} C_{I,m;R,1/σ}(τ,A) }.
Each candidate objective is continuous on its compact parameter domain: preserved m_F and phases c_F s are fixed across a coset, and continuity of the integral follows by dominated convergence in physical coordinates. Other terms are continuous dither moments. Thus these inner minima exist. The dither branch covers the regime in which no low-denominator normal is kept at bounded scaled drift.

## 5. Orthogonal linear algebra across the two angular scales

Two elementary facts give both necessity and sufficiency of the subspace description.

**Extension of first-order motion.** Suppose T_j∈SO(d), T_j→I, σ_j↓0, and for r independent unit vectors u_i the quotients (T_j u_i−u_i)/σ_j converge to v_i of norm≤G. Define a linear map L from their span V into R^d by L u_i=v_i. It has ||L||≤√r ||U_I^+|| G: write x=U_I λ and use ||λ||_1≤√r ||U_I^+|| ||x||. As the image basis is an isometric copy of the physical basis, ||U_I^+||=||N_I^+||. Orthogonality of T_j gives
 <Lx,y>+<x,Ly>=0 for x,y∈V
by expanding the constant pairwise inner products of the u_i and dividing by σ_j; linearity extends the relations. In the orthogonal decomposition V⊕V⊥, write L=(P,Q) in blocks (P:V→V skew, Q:V→V⊥). Then
                  A = [ P  −Qᵀ ; Q  0 ]
is a skew-symmetric extension and ||A||≤||P||+||Q||≤2||L||≤K_*G. For every vector in V its first-order motion under T_j is thus exactly A on this vector.

If r=d−1, tangent information already controls the full rotation at scale σ. For an orthonormal complement vector w, each <T_j w,e> for e in an orthonormal basis of V is O(σ_j), since T_j w is orthogonal to T_j e=e+O(σ_j). Its remaining component has the positive sign for large j (T_j→I), and norm one implies it differs from 1 by O(σ_j²). Thus T_j w−w=O(σ_j); all vectors' quotients bounded. Every subsequential derivative is a skew map extending the already fixed L; since the skew block on a one-dimensional complement is necessarily zero, the extension above is unique and is the common derivative on all R^d. For r=d this is immediate. This is why the preserved span is enlarged to the whole space in those cases.

**Selective fast washing of normals outside a span.** For V of codimension at least two and any finite set of vectors z not in V, there exists a real skew-symmetric B that vanishes on V and has Bz≠0 for every such z. On an even-dimensional complement choose an invertible skew block. On an odd-dimensional complement (dimension at least three), choose the kernel line not parallel to any of the finitely many nonzero projected z, and an invertible skew block on its orthogonal complement. Extend by zero on V. The selection is possible since a finite set of lines cannot exhaust that complement's unit sphere.

Given A and a fixed coset frame R, take
              T_σ=exp(σ A) exp(√σ B),    R_σ=R T_σᵀ.
For every preserved vector n'∈V, exp(√σ B)n'=n', so (T_σ n'−n')/σ→A n'. For every other finite normal n' outside V,
 (T_σ n'−n')/√σ→B n'≠0,
so its normal displacement divided by σ diverges. The order of these two factors is important: the fast map fixes V exactly *before* the small map is applied. When the family preserves the entire space use B=0. This realizes simultaneously the coherent drifts and deliberately self-averaged normals in (5), without any infeasible independent per-normal rotation assumptions.

## 6. Proof of the global approximation (1)

By the prior tie lemma reduce to an ordinary completion first. Write actual normals in frame R_j as R_jᵀ n_F, and invoke the all-dimensional moving-normal crossover law from the predecessor proof.

**Upper inequality.** Any candidate with fixed R,A,τ and preserved span is asymptotically realized by the explicit two-scale rotation above: normals within the preserved span have the chosen finite skew derivative, rational others diverge and dither, and irrational limiting normals dither automatically. Intercept phases c_F/σ vary with spacing, but the crossover limit applies along every convergent subsequence of the finitely many relevant torus phases.

To justify using candidate parameters that vary with σ, take any sequence on which a violation of the desired upper inequality could occur. If the dither branch is smaller on a subsequence, choose one fixed frame arbitrarily near a minimizing D frame with all normals irrational. These frames are dense in SO(d) for d≥2: each constraint of aligning one fixed physical normal with one integer direction is a closed empty-interior subset, and the countable union of these has dense complement (or use the zero-measure property of each constraint). The fixed-frame phase law gives D_min up to arbitrarily small excess. If instead a retained family is the minimizing branch, pass to a subsequence on one fixed finite family and compact limiting R₀,A₀,τ₀, and convergent rational intercept phases. Its candidate integral converges to the corresponding expression with these limiting parameters. All preserved m_F are constant along the coset, including its fixed c_F, so this remains true for the varying s_j=1/σ_j. Realize the limit using the **fixed** frame R₀ and its chosen B from §5 along the same spacings, with A₀ and τ₀; the actual crossover coefficient equals this limit. Fixing R₀ rather than blindly moving the fast rotation on top of the variable candidate R_j avoids possible cancellation of the intended fast motion outside its span. In either case the actual infimum cannot exceed the candidate branch by a positive limiting amount. This gives the limsup statement.

**Lower inequality.** Take actual near-optimal frames/phases along a sequence σ_j→0 (within o(1) after division by σ), and pass to convergent R₀,τ₀. For each limiting rational normal, pass to further subsequences so its divided displacement vector converges finitely or diverges in norm, and all associated intercept phases converge. Put T_j=R_jᵀ R₀. Let J_small be the set of physical normals n_F such that n'_F=R₀ᵀn_F=m_F/||m_F|| has primitive norm≤M and (T_j n'_F−n'_F)/σ_j tends to a vector of norm≤G. There are finitely many such normals. If this set is nonempty choose a maximal independent subset I; its span equals their span, and its actual integer assignments put R₀ in a retained coset. The extension of §5 gives a common bounded skew A matching the first-order motion of every normal in that span; if the span has codimension at most one it matches all normals as shown. Take the corresponding candidate (5). Preserved rational terms have exactly the actual limiting crossover values, and preserved irrational terms equal dither. On outside normals:
 - if irrational, they already equal dither;
 - if rational primitive norm>M, their actual finite-drift coefficient differs from dither by at most S_F√d/(3M²) using (2), and infinite drift differs by zero;
 - if rational primitive norm≤M, they were not in J_small (otherwise outside the span is impossible), so the divided displacement either diverges or has finite limit of norm>G. In the latter case use (4), difference at most 2H₀/(3G); in the former case zero.
Thus actual limiting loss is bounded below by the limiting retained candidate minus √d S/(3M²) − 2N H₀/(3G), which is at least the same lower bound relative to limsup of B_{σ_j,M,G}. If J_small is empty, use the dither branch (the same three discarded cases exhaust all facets). If its dimension≥d−1, all normals preserved and no discarded error needed (although the displayed bound remains valid).

This subsequence reasoning rules out every violating sequence of actual near-minimizers, proving the liminf and (1) with C=2N H₀/3. Restoring arbitrary anomalous tie features changes K_σ by O(σ), so the same inequalities hold for actual features with arbitrary deterministic tie resolution.

## 7. Compact net approximation inside each retained family

Even though rotation cosets have positive dimension for small r, the remaining finite-parameter optimization is quantitatively controllable at the level of leading coefficients. Let T=∑_F ∫_F ||p|| f(p)dS finite. By (3), within a fixed family for the same intercept phases s,
 |C(R,τ,A)−C(R',τ',A')|
 ≤ (d+2) S dist_Torus(τ,τ')
   +(d+2) T ||A−A'||
   +[(d+2)T K_* G + S E||U||] ||R−R'||.                       (6)
Indeed for a preserved rational facet its transformed n and primitive m are fixed along the coset, m·τ is Lipschitz after choosing nearest phase lifts, and its drift argument changes by at most ||m|| (||A−A'||+K_*G||R−R'||)||p||. Multiply by L_m from (3) and integrate. Nonpreserved dither integrals change by at most S E||U|| times orientation distance. All norms used here for skew/rotation are operator norms. D(R) is also Lipschitz with its latter constant.

Thus, after choosing M,G to meet the desired error from (1), finite nets of the compact rotation cosets, the bounded skew balls and phase tori yield arbitrary additive objective accuracy with explicit mesh bounds. Evaluation of preserved integrals can use Gaussian tail truncation and the piecewise-polynomial scalar phase functions (CDF of a weighted box projection), or ordinary numerical interval integration under controlled arithmetic. No assertion is made that deciding rationality of arbitrary real supplied coordinates is computable; on algebraic data the preserved rational-direction checks are ordinary finite algebraic checks. This theorem is a structural and additive asymptotic reduction rather than a complexity assertion about arbitrary real inputs.

## 8. Independent exact controls

The standalone rational replay independently constructs weighted-uniform CDFs by truncated powers in dimensions 2 through 6, computes the exact dither mean by piecewise integration, and tests the unnormalized ripple bound 1/(3 max |m_i|) for 110 primitive-direction banks, 2,750 phase values and 60,750 individual layer kernels. It also checks 2,640 adjacent-phase Lipschitz bounds; maximum observed ripple/bound ratio 3/4. These finite banks control the Fourier/BV result but are not its proof.

For the two-scale geometry, independently use exact rational Cayley rotations (rather than matrix exponentials; the same first-order jets hold) in dimensions 3 through 7, with nonorthonormal independent preserved bases of dimensions 1 through d−1 and rational skew blocks. Twenty span banks, sixty exact orthogonality identities, 195 skew-compatibility bilinear checks, 165 bounded-divided-drift controls on preserved basis vectors and 225 fast-wash controls on outside normals verify the predicted two scales with t=1/10,1/100,1/1000 and σ=t². The code verifies every outside vector's B-action is nonzero when the complement permits it; at t=1/1000 its divided by t displacement remains nonzero bounded away from zero. The codimension-one families have no faster complement rotation. These are exact finite matrix controls, not a substitute for the all-dimensional crossover proof.

Dependencies: A1-undithered-grid-phase-law.md, A1-undithered-near-rational-rotation-crossover.md (all-dimensional phase/coherent/dither laws), A1-undithered-free-phase-tie-independence.md (all-dimensional O(σ²) tie-opt perturbation), and the planar optimizations A1-undithered-general-drift-finite-reduction.md, A1-undithered-global-drift-right-triangle.md. Files A1-undithered-high-dimensional-resonance-subspaces-replay.js and -data.json.
