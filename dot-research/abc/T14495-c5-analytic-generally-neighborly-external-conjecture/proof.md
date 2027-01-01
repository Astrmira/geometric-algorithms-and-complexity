# General affine r-neighborliness and tangent-span growth in the connected real-analytic category

## Theorem
Fix positive integers k,r and P. Let M^k⊂R^P be a connected embedded real-analytic submanifold with full affine span. If every r-tuple of homogeneous cone tangent spaces A_p⊂R^{P+1} has proper sum, then
   P ≥ k+2r−1.        (1)
In particular this applies if either
  * some arbitrary ambient finite stock sequence with area-AC weak limiting probability concentrated on M has positive macroscopic density of strict affine halfspace r-sets (a chosen subset of r labels lies strictly on one side, all others strictly on the other), or
  * M is a generally r-neighborly manifold in the sense that for each stock size, an open dense set of configurations on M has every selected r-subset on an exposed face of its convex hull.

Both statements have matching analytic examples when P=k+2r−1. Thus this proves the real-analytic version of the ambient-dimension problem for generally r-neighborly embeddings, and also the corresponding weaker positive-density halfspace r-set bound. It does NOT prove the conjecture for arbitrary topological embeddings.

## 1. Primary external problem and exact terminology
Brett Leroux and Luis Rademacher, Algebraic k-Sets and Generally Neighborly Embeddings, Discrete Comput. Geom. (2021), DOI https://doi.org/10.1007/s00454-021-00340-1, primary PDF https://www.math.ucdavis.edu/~lrademac/algebraicksets.pdf, §4.1, Definition 4.2, Problem 4.3, Theorem 4.4 and Conjecture 4.5, PDF page 13 (one-indexed): they ask the minimum ambient dimension p_g(k,d) of a generally k-neighborly embedding of R^d and conjecture p_g(k,d)=2k+d−1. Their Definition 4.1 allows arbitrary embeddings that are homeomorphisms onto their image. They already construct the matching monomial embedding in Theorem 4.4, and establish the full lower bound for algebraic varieties in Theorem 4.15, §4.3.2 (PDF page 16). Problem 4.7 / Proposition 4.8 state the equivalent manifold formulation.

In our notation r is their selected neighborliness order k; k is their intrinsic dimension d; P is their ambient p. We prove p_g^{analytic}(r,k)=2r+k−1 when restricting to connected real-analytic embedded manifolds/real-analytic embeddings, including a weaker positive-density affine halfspace variant. Their topological conjecture remains beyond this proof, which fundamentally uses analytic continuation. Their algebraic theorem and their monomial construction are acknowledged prior results. No claim of full external conjecture closure or exhaustive literature novelty is made.

## 2. Span-increment lemma
Write Φ(q)=(1,q) and A_q=span_R{Φ(q),DΦ_q(T_qM)}. Each A_q has dimension k+1. Let L be any proper real linear subspace of R^{P+1} with codimension at least two. Then there exists q for which
   dim(L+A_q)−dim L ≥ 2.          (2)
Suppose not. In the quotient V=R^{P+1}/L, the projected lift ψ(q) and all its differential columns would jointly span at most one dimension for every q. Some point has ψ≠0 by full affine span of M. On a small connected analytic coordinate neighborhood where ψ≠0, every derivative of ψ lies in span(ψ); equivalently all derivatives of the projective coordinate [ψ] vanish (choose one nonzero component and differentiate ratios). Thus [ψ] is locally constant, so the projected lifts of this entire neighborhood lie in a fixed line ℓ⊂V. Its inverse image L+ℓ is a proper linear subspace of R^{P+1}, by codimension≥2. Pick a nonzero homogeneous linear form vanishing on it. It vanishes on Φ(M) on a nonempty open patch; real-analytic continuation on connected M makes it vanish everywhere. That contradicts full affine span. This proves (2).

If L has codimension one, full affine span likewise guarantees some q with A_q not contained in L, so the gap can be filled by adding one dimension. These increments can always be obtained from a new point if L was already a sum of cone tangents: all previously chosen points have zero increment. By opening up neighborhoods, generic distinct choices can also realize the stated maximal increments if needed.

Start from A_p of dimension k+1, with ambient gap P−k. If P−k≤2(r−1), at most r−1 further tangent spaces fill the whole ambient: while the gap is at least two use (2), and when it is one use the final one-dimensional increment. If the ambient is filled before r points, add more arbitrary distinct points (the manifold is positive-dimensional). This contradicts the r-tuple-deficiency hypothesis. Thus P−k≥2r−1, proving (1).

The proof is not asserted for nonanalytic immersed or merely topologically embedded manifolds: a local linear relation need not continue globally there.

## 3. Positive density of affine halfspace r-sets forces the tangent hypothesis
This is the affine specialization/generalization of the normalized ordinary-ball witness argument, and it allows a much weaker finite property than every r-subset being a face.

Let distinct ambient stocks of cardinality n_j→∞ have empirical probabilities ν_j converging weakly to ν, concentrated on M and AC relative to its k-area. Associate to each ordered distinct exact strictly separated r-set its tuple weight n_j^{-r}. The resulting subprobabilities μ_j are dominated by ν_j^⊗r and are tight. Choose one affine separating function f_j per tuple, orientation selected negative, outsiders positive, and normalize its full affine coefficient vector to norm one, a compact sphere. Along any positive-density subsequence pass to a joint weak limit of tuple and coefficients. Its marginal μ has positive mass and is dominated by ν^⊗r.

At a supported limiting tuple and coefficient witness f, f≥0 on K=supp ν: if it were strictly negative at x∈K, a bounded neighborhood would be strictly negative for all sufficiently close coefficients, and weak empirical mass there ensures more than r labels, impossible. Limiting tuple points lie in K, and their f values ≤0 from the original selected labels, hence all vanish. The coefficient stays nonzero; a nonzero constant cannot vanish at these points. This argument can be made using shrinking open neighborhoods of a joint support point to select actual sequence representatives.

At ν-a.e. point of K∩M, the point is an area-density point in M. A differentiable nonnegative-on-K function f vanishing there has zero tangent derivative: any nonzero derivative produces a fixed positive-area-fraction negative cone in local tangent coordinates, violating density one. Thus at μ-a.e. tuple f annihilates all r homogeneous cone tangents. The locus of deficient joint span has positive product area. As a rank condition on connected M^r, its maximal minors are analytic (use the coordinate lift and analytic tangent orthogonal projectors). A nonzero analytic function has an area-null zero set; hence all these minors vanish identically. The rank deficiency holds for every tuple. Apply §2 to prove the claimed sharp ambient lower bound even for positive halfspace r-set density, without initial algebraicity.

## 4. Generally r-neighborly embeddings
For the stronger generally r-neighborly finite-face condition, one can more directly use the weak support compactness mechanism established in Leroux–Rademacher §4.3.3, Lemma 4.21 and Proposition 4.22. Here is the short argument sufficient for our setting: fix distinct p_1,...,p_r on M and any additional finite set. Approximate that configuration by r-neighborly configurations using density; each has a supporting affine hyperplane exposing the chosen r labels. Normalize its affine coefficient vector to norm one and take a convergent subsequence. The limiting affine function is nonnegative on that finite set and zero on the fixed selected points. The set of such normalized coefficients is compact. Over all finite extra sets the closed feasible coefficient sets have the finite intersection property, yielding one nonzero affine covector nonnegative on the entire M and vanishing on the selected points. It cannot be a nonzero constant. Differentiating at each analytic (indeed smooth) support point gives tangent annihilation. Thus every r-tuple satisfies §2.

If a generally r-neighborly embedding is affinely degenerate, restrict to its actual affine span before applying the theorem; restriction of a hyperplane exposing a proper subset remains a genuine separating hyperplane, so the property persists. Hence the same lower bound applies to its original ambient dimension.

## 5. Sharpness
Use the known Leroux–Rademacher Theorem 4.4 polynomial embedding
   (t,z∈R^{k−1}) ↦ (t,t²,...,t^{2r},z) ∈R^{2r+k−1}.
It is an analytic embedded full-affine-span manifold. For a generic finite stock with distinct t parameters, given r selected t_i the polynomial
   p(t)=prod_{i=1}^r (t−t_i)²
is affine linear in the physical image coordinates, zero precisely on the selected labels and positive on all outsiders. Thus it exposes their face; subtract an arbitrarily small positive threshold below the outsider minimum to make a strict halfspace r-set. Genericity is the open dense distinct-t condition. Rational meshes with small rational t-perturbations approximate any positive continuous chart distribution on a compact parameter box, giving AC weak limiting measures and density exactly one of strict r-set traces.

This matches (1), proving both the real-analytic generally-neighborly subproblem and the stated positive-density analytic affine r-set law. The sphere/ordinary-ball analog uses additional Lorentz geometry and is treated separately.