# Conjecture: Euclidean depth and the zero-gap set

**Status: a new, intentionally bold conjecture. Not a theorem.** It supersedes neither the archived arithmetic-defect strictness conjecture (now conclusively false), nor any exact variational theorem. It is an arithmetic classification of the true unrestricted geometric leading invariant, not merely a request to improve another constant.

For q≥1 and 0<a<1, let D(q+a) denote the exact unrestricted dominated-fair invariant giving normalized geometric leading value (q+a)/D(q+a), and E(q+a) the uniform Euclidean transport energy. Use canonical finite continued fractions, with last partial quotient at least 2. Define the inverse depth of a=[0;n1,n2,...] as its number of positive partial quotients; infinity for irrational a.

**Conjecture (depth-two spectral arithmetic phase law):**

    D(q+a)=E(q+a) iff a is rational and has continued-fraction depth at most 2.

Include integral μ separately as equality. Equivalently, the entire zero-gap set of fractional parts is

    {0} ∪ {1/n : n≥2}
       ∪ {m/(n m+1) : n≥1, m≥2}.

This zero set is conjectured independent of the integer translation q. Every other rational or irrational fractional part exhibits a strict genuine nonuniform improvement D>E. The claim concerns a fixed finite positive arithmetic ratio and the true unrestricted covariance-constrained invariant, not purity of optimizing tables or a finite-grid algorithm.

## Why this is a natural deep tension

The Euclidean transport primal recursively transposes/scales its residual after stripping maximal integer repetitions. At depth one there is no fragmentation defect; at depth two the residual has exactly two degrees of freedom: n full pieces, one small residual per row and m small pieces per split column. The limiting covariance is then a scalar conditional variance obstruction because the deviation label carried by one split column is exactly the negative sum of its contributing row deviations. The proved local spectral rigidity coefficient is strictly negative for every n,m. This reduction is unusually independent of number of types and row correlations.

At depth three, a row's small residual no longer terminates in a single split-column group: a further nontrivial Euclidean exchange turns the transport incidence into nested correlated conditions. The natural conjectural mechanism is that this creates extra variance channels orthogonal to the rank-one per-level conditional constraint, making possible a strictly beneficial symmetry break without violating the weighted covariance cap. This suggests an arithmetical transition in the genuine geometric optimization, not simply a statement about scalar fragment energy.

The predicted zero set is closed and sparse. It has accumulations at reciprocal fractions and at zero, but no interior. A proof would link an arithmetic recursive depth precisely to the possibility of nonuniform spectral mass, in a problem originally phrased in high-dimensional multipartite distance geometry. It would also separate the geometry from the fair-only relaxation, whose equality set is already strictly smaller owing to the inverse-phase examples.

## Established strands motivating, not proving the law

- Depth one is exact from the single-column cap.
- Every depth-two ratio with first quotient n1=1 is now exact UNRESTRICTED by the full fragment-price theorem (all m≥2). These are true D=E cases with E strictly below the individual column cap. They refute the historical conjecture that equality occurred only at integer/reciprocal-column-saturation cases.
- At all depth-two ratios a=m/(nm+1) with n,m≥2, the explicit n-unsplit/m-split architecture has local spectral rigidity for arbitrary fixed finite labels and arbitrary x-dependent pattern mixtures. This is an architecture theorem, not unrestricted optimality.
- In contrast, every a=2/(2n+1), n≥4, admits strictly higher actual fair-only energy inside the very same architecture, but violates the dominated covariance. Therefore a fair-only dual cannot prove the depth-two law in full.
- Genuine strict dominated-fair improvements already established at a=3/5,4/7,5/8 have depth at least 3. All proven integer translations of those examples are consistent with the conjecture. These are isolated successes, not evidence covering generic depth≥3.

## Meaningful falsification

A true dominated-fair realizing pattern with a fixed depth-two ratio and strictly higher energy is a decisive counterexample. A rigorous unrestricted D=E at any depth≥3 rational or irrational ratio is another. Neither a fair-only competitor nor a finite-grid near miss suffices. A generic later-stage uniform construction with no competitor found is not evidence of equality.

The hardest part may be the converse all depth≥3 and all q. Even if one found a global PSD argument proving depth-two equality, the rational/irrational complement could contain hidden higher-depth stable phases. No transfer lemma currently propagates a known strict improvement through arbitrary continued-fraction prefixes. A genuine such lemma would have to preserve actual row-one feasibility, fixed type-margin fairness and Loewner domination simultaneously; merely transposing a nonuniform residual table breaks some of these constraints. That unresolved conceptual issue is part of what makes the proposed arithmetic classification substantive.