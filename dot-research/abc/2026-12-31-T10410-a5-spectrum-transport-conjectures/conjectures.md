# Bold conjectures: a two-scale spectral-transport law for A5 proportional savings

These are deliberately ambitious conjectures, separate from the proved finite lower, uniform transport majorization, grouped proportional constants, unrestricted arithmetic obstruction and finite-cluster spectral localization. They are not inferred from their current evidence and are not restatements of those lower bounds. In particular we make no claim of having proved the unrestricted proportional optimal constant.

## 1. The candidate universal arithmetic curve

In the actual sharp unit-sphere multipartite model with fixed h≥1, one smaller part K, r saved free dimensions, put

    β = lim r/K ∈ (0,1),
    μ=1/β,
    normalized optimal cost C_min(K,h,r)=c_min h²/(4Kr).

Define a real collision-density function e(μ) for μ≥1 as the continuous extension of the EXACT uniform transport maximum E(M,T)/T³ at rational μ=M/T, from uniform-transport-majorization.md. For rational μ=q+ρ, its Euclidean recurrence is

    e(μ)=q+g(ρ),   q=floor μ,  0≤ρ<1,
    g(0)=0, g(1)=1,
    g(ρ)=ρ³ [floor(1/ρ)+g(frac(1/ρ))]   (0<ρ<1).

This is a well-defined continuous real function (not a conjecture): write the usual decreasing Euclidean remainders starting at 1,ρ and sum quotient times cube of the smaller remainder. Every two steps a remainder decreases at least by half. The residual squared-sum tail is bounded by the preceding remainder times square of the smaller one, since total transport mass times max entry is such an upper; hence the series tails vanish uniformly. At irrational inputs every finite nonterminal Euclidean digit is locally stable. At a rational termination, a nearby last quotient either stays the same and the remainder tends to zero, or drops by one and the next remainder tends to the current smaller value; one more Euclidean step contributes exactly the missing cube in the limit. The uniformly vanishing tail then gives continuity across the rational joins, including integer μ (g(ρ)→1 as ρ↑1). On rational inputs monotonicity follows by scaling both uniform margins to a common denominator T and appending extra all-ones rows when M increases, hence extends monotonically to real μ. Also e(μ)≤floor μ+frac(μ)^2≤μ and equality with μ occurs only at integer μ.

**Conjecture A (unrestricted thermodynamic arithmetic law).**

    lim_{K→∞, r/K→β} C_min(K,h,r) = μ/e(μ)

for every fixed h≥1 and every 0<β<1, independent of h and of the integer sequence r/K (not merely divisible or finite-field arithmetic subsequences).

This is much stronger than the established nonreciprocal obstruction: it asserts the entire continuous continued-fraction-sensitive cost profile, replaces the unrestricted rank-constrained geometric problem by a uniform transportation spectral density, and predicts universality under the original fixed height gap h. It agrees with some exact GROUPED constructions but is a bold assertion that no ungrouped free-rank organization or nonuniform height design beats this curve. It has a clear falsifier: a true unrestricted physical sequence for one β with normalized cost below μ/e(μ) by a fixed positive amount. It could also fail by having no sequence-independent limit or by being larger than the formula due to microscopic global constraints.

There are good reasons NOT to treat the formula as established. The proved general lower only gives >1 for nonreciprocal μ; the grouped general-height cap gives μ/[floor μ+frac μ²], while the equal-height centroid-balanced construction gives μ/e(μ) on certain arithmetic subsequences. At μ=5/3, for example, these latter constants are 15/13 and 45/37 respectively, a meaningful gap. Many potential ungrouped score/free mechanisms remain unmodeled by the uniform transport coupling.

## 2. A structural conjecture independent of whether the candidate value is correct

The proved spectral localization theorem states that any bounded-cost proportional sequence has a local weak negative-graph limit whose zero spectral mass density comes entirely from finite singular components. It does NOT establish microscopic free-mode control of those components on the 1/sqrt K scale, nor that an optimal physical representation can be assembled from them.

**Conjecture B (two-scale finite-cluster transport completeness).** For every fixed h, β and desired additive normalized-cost accuracy η>0, there is a finite block-size cap m=m(h,β,η) and a finite weak-scale bound L=L(h,β,η) with the following property. Along every K→∞, r/K→β, whenever the unrestricted normalized optimal costs remain bounded, there exist actual physical representations costing at most the respective unrestricted optimum plus η, whose free Gram admits

    Z = B + H + R,

where B,H,R are PSD, the following conditions hold after excluding at most ηK exceptional labels (their effect on the whole actual geometry and rank budget must still be counted):

- B is block diagonal on blocks of at most m labels, each block either a zero singleton or a symmetric PSD Z-matrix with connected strict-negative graph and a one-dimensional positive kernel;
- H lies in the kernel subspace of B (so B H=0 on the retained ordinary block coordinates), and all between-distinct-block H entries have magnitude ≤L/K. Its diagonal may stay order one on background labels whose weak component uses free rank, but on any fixed-size block that accounts for an actual unused kernel direction its scaled center is of the weak O(1/sqrt K) physical size;
- R has effective free rank and normalized trace at most ηK (it is a genuine residual PSD component, not an uncounted approximation of coordinates);
- all original unit norms, full across/within inequalities, and free dimension ≤K−1−r remain exact; no relaxed or almost-navigating realization is substituted.

This is an existence/reduction conjecture about near-optimal states, not a claim that every low-cost sequence has uniform microscopic blocks. It proposes that one can approximate the unrestricted optimum by bounded strong spectral atoms, with the genuine global geometry retained at the weak block-barycenter scale and only a small residual rank. It is falsifiable by separating the unrestricted optimal cost from this explicit finite-block ansatz by a fixed positive normalized gap. It could be true even if Conjecture A's value formula is false, in which case a finite-block transport variational optimization rather than singleton uniform coupling would be the correct principle.

The most important extra difficulty over the proved local spectral theorem is SCALE: local spectral singularity merely gives eigenvalues tending to zero, not O(1/K) eigenvalues or block barycenters of norm O(1/sqrt K). Weak dense cross terms can in principle organize many block centers collectively. This is exactly the regime a proof must not discard.

## 3. Independent fair-transport conjecture: a concrete falsification priority

A possible way to break the singleton uniform arithmetic curve already exists in a narrower, fully explicit optimization independent of any free-rank theorem. For fixed integers M≥T≥1, choose arbitrary nonnegative column sums m_i with Σ_i m_i=M, and consider actual nonnegative M×T tables U with row sums 1 and these SAME fixed column sums. A mixture over such tables may be used (corresponding to different old parts), but the column sums themselves are fixed throughout, reflecting a common height vector. Define its fair collision energy as

    min_{i=1..T} E [ Σ_{j=1}^M U_{ji}² ].

**Conjecture C (uniform margins maximize fair collision energy).** The supremum over all choices of the fixed column sums and all mixtures of their transportation tables is exactly

    E(M,T)/T³,

where E is the row-T/col-M transport squared maximum from the proved majorization recursion. Indeed the uniform column sums m_i=M/T achieve this average after permuting the columns of the extremal uniform table: scaling its entries by 1/T makes the row sums 1 and total squared energy E(M,T)/T², then averaging equally among T columns gives E/T³. The conjecture is that deliberately unequal heights cannot increase the *minimum* expected column collision energy.

Do not confuse this with maximizing total energy; choosing very unequal column sums often increases total energy while starving some columns. This max-min formulation is the natural fairness constraint because actual unit special norms require every special to get enough old contrast norm. Nor is it the already-proved majorization theorem for FIXED uniform margins. It is an independent optimization over NONuniform fixed margins.

A finite rational counterexample consists of one rational column-sum vector, finitely many rational row-one tables with those margins, and rational mixture weights summing to one, such that every expected column square sum strictly exceeds E(M,T)/T³. It can be checked exactly. For given rational margins, coordinatewise convexity allows restriction to vertices of the transportation polytope for the dominance/min-energy maximization: replace any table by a convex combination of vertices, increasing each column's average squares by Jensen. With integer-scaled rational margins those vertices are integer tables; the resulting fair energy is a finite LP over table collision vectors. This provides a systematic independent falsification program before attempting the far harder geometric conjecture.

A counterexample to C is not automatically a counterexample to A: the exact geometric pair constraints and finite symmetrization must also hold. It would nevertheless identify a principled nonuniform-height competitor.

## 4. Natural countermechanisms and exact geometric validation criterion

Three mechanisms are worth deliberately testing rather than merely verifying the candidate curve.

1. **Nonuniform old-score transport, equal free centroid.** Choose T common-free special labels with fixed heights s_i that are not equal, remainder height zero, and row-balanced shifted actual score tables U_{ℓ} normalized by S=Σs_i. Their column sums are M p_i, p_i=s_i/S, and their row sums 1 if old centroid zero. Let G_{ij} be the average over old parts of (U_ℓ^T U_ℓ)_{ij}. Finite geometric validation in the existing exact model requires a positive common free squared norm Z with
       Z = a−2sqrt b s_i−s_i²−c S²(G_ii−M p_i²)  for every i,
       Z ≤ −δ−sqrt b(s_i+s_j)+(cM−1)s_i s_j−c S² G_ij  for every i≠j,
       Z ≥ (K−T)(δ+sqrt b max_i s_i)²/[(h+T)δ].
   Together with positive remaining simplex radius and actual table realizations in each old part, these conditions give an exact physical competitor, including unit norms. They expose why merely higher average collision power is insufficient: all old diagonal powers, cross overlaps, and the maximum height controlling low neighbors matter. The finite fair-energy conjecture probes the first of these competing requirements without silently assuming the others.

2. **Mixed finite free simplex clusters with shared old scores.** The actual constructions in finite-simplex-cluster-realizations.md give a full family of non-singleton cluster types and exact singular spectral atoms, not artificial negative matrices. Their simple equal-height pure-bin versions cost roughly average cluster size (and are not currently better than the singleton candidate); a more powerful competitor would allocate different column heights and transport powers to different cluster sizes, with different weak block centroids. Such a structure could trade some rank localization into nontrivial free contrast energy and thereby reduce the arithmetic loss in old score transport. Validate via actual unit norms and pair dots of the cluster centroid plus real centered regular-simplex variations, not a sign-only Gram ansatz.

3. **Diffuse microscopic residual rank.** A delocalized weak dense Gram with off-diagonals on scale 1/K and diagonal on a larger vanishing scale K^-1/2 can in principle carry many nearly singular local modes (e.g. a scaled projection with near-Hadamard delocalized eigenvectors). Its limit strong-negative graph sees only isolated zero diagonals, so unscaled spectral localization alone would miss its collective role. Actual A5 pair inequalities and the height budget may make such a construction impossible; one must test them, not assume the linear-algebra matrix alone is physical. If a true optimal sequence requires such diffuse residual rank at positive normalized cost advantage, it is a natural falsifier of the finite-cluster reduction principle B.

These hypotheses express a single prospective two-scale theory: local finite cluster spectra provide the macroscopic rank savings, actual transport row/column concentration sets old-coordinate energy, and weak global barycenter geometry decides whether these pieces combine. The established spectral theorem and arithmetic obstruction already constrain that theory. The conjectured value and the fair-energy/finite-cluster sufficiency mechanisms remain independent unproved statements, with deliberately specified adversarial alternatives.