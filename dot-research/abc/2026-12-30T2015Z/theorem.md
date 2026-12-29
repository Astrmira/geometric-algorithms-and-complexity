# Fixed implicit cubics are analytic in regular graph coordinates; reducible cubics have uniform linear nets

This resolves the quantifier distinction within the original open problem in 05-rates.tex: for any fixed critical-budget C^{1,1} law on a compact interval contained in an implicit polynomial curve of total degree at most three, both strong net costs are linear in R (constants may depend on that one law). Moreover, if the defining polynomial is reducible over R, the linear constant is uniform over all such laws with the fixed slope and curvature budgets. The remaining implicit-cubic uniform classification is wholly about varying irreducible cubics.

We use the source's fixed C^{2,1} critical-budget linear theorem and its uniform implicit-conic theorem. The graph interval is of length at most one, and |g'|≤λ<3, |g''|≤m_λ a.e., as there.

## 1. Local analytic extension on an irreducible cubic

Let F(s,g(s))=0, F a nonzero irreducible real polynomial of degree three (the same argument covers lower degrees), and g∈C^{1,1} on the closed graph interval. At any point, including a one-sided endpoint, if F_y≠0 the analytic implicit function theorem gives a unique local analytic graph.

If F_y=0, the identity differentiated along the graph gives F_x=0 as well, since the slope is finite. Translate the physical point to (0,0) and shear off its tangent, using coordinates (x,y) with local graph y=h(x)=O(x²), by the Lipschitz bound on the first derivative. This invertible affine transformation preserves total degree and irreducibility. The polynomial has no constant or linear term. Writing quadratic and cubic homogeneous terms,
   F(x,y)=A x²+Bxy+C y²+P₃(x,y).
Dividing the graph equation by x² and using h=O(x²), we obtain A=0.

* If B≠0, put y=xz, giving
    F(x,xz)/x² = Bz+Cz²+x P₃(1,z).
  At (x,z)=(0,0) this has derivative B in z, hence defines a unique analytic z(x) through zero. The original h(x)/x tends to zero, so it must be this branch for sufficiently small x on the graph interval. Thus h=x z(x) has an analytic extension across the point, even one-sided.
* If B=0 and C≠0, substitute h=O(x²) and divide the graph equation by x³. The limit forces the coefficient of pure x³ in P₃ to vanish; all other terms have at least one factor y. Consequently the whole polynomial is divisible by y,
    F=y(C y+D x²+E xy+H y²),
  contradicting irreducibility.
* If B=C=0, F is homogeneous cubic, and the same limit forces its pure x³ coefficient to vanish. Again F is divisible by y, contradicting irreducibility.

This proves that EVERY C^{1,1} graph branch of an irreducible implicit cubic with bounded slope has local analytic extension at each point of its compact interval. It also handles singular points of the underlying algebraic curve: the only admissible irreducible singularity has a simple tangent branch in the above chart. A cusp with fractional leading exponent below two cannot satisfy the stated graph regularity.

Cover the compact interval by finitely many such analytic neighborhoods. The analytically extended third derivatives are bounded on a smaller finite cover, and agree on overlapping graph segments by uniqueness. Therefore g'' is Lipschitz on the compact interval. Its a.e. curvature budget becomes pointwise by continuity. Apply the monograph 05-shape-law theorem for one fixed C^{2,1} law: both strong net costs are O_g(R). The constants can blow up with the law; this is not a uniform assertion, consistently with the irreducible pole examples.

## 2. Reducible cubics, including C^{1,1} branch switches

Factor a reducible nonzero total-degree-at-most-three real polynomial into its distinct irreducible factors, ignoring multiplicities. All possible factors are lines and/or a conic. There are at most three factors. Pairwise intersections between distinct factors are finite; for three lines there are at most three points, for a line plus an irreducible conic at most two (substitution into the line, yielding a degree≤2 polynomial not identically zero); repeated factors have been removed. Vertical factors cannot carry a graph over a nontrivial interval.

Cut the graph interval at the finitely many abscissas of factor intersections; there are at most four subintervals. On each open subinterval continuity forces the graph to remain on one factor, since the finitely many closed inverse-image subsets for different factors are disjoint and cover that connected interval. The factor equation still holds at the endpoints by continuity. Every nontrivial such line/conic branch has the finite slope and critical bounds inherited from the original graph. In the irreducible conic case the analytic graph assertion follows from the same local argument (or ordinary conic theory): a singular point compatible with a C^{1,1} graph would force factorization into lines. Thus the a.e. curvature bound holds pointwise on each conic branch after endpoint extension.

The monograph 05-rates.tex uniform implicit-conic theorem applies separately to each of these at most four subintervals, with the same budget-dependent constant. For primal nets, union their strong nets on the same stock, each at threshold 1/R: total O_λ(R). For dual nets, divide the stock of N query labels into disjoint parts by the subintervals (assign endpoints once). Any point of depth at least N/R has depth at least N/(4R) in some part. For its size N_i, the relative reciprocal threshold is 4RN_i/N, with parts too small skipped and harmless rounding to threshold one. Sum the uniform-size nets over the parts to obtain O_λ(R), since ∑N_i=N and there are at most four parts. This gives uniform linearity for every reducible implicit cubic, with no coefficient, bit-size or derivative-Lipschitz restriction beyond the exact original budgets.

If g is additionally C², a switch between distinct factors cannot occur. Distinct lines cannot switch while preserving first derivative. At a common tangent of a line and an irreducible conic, the line has second derivative zero. For a nonvertical analytic conic branch with tangent sheared to y=0, a vanishing second derivative would force its defining quadratic to have no pure x² coefficient, and then it has a factor y (the constant and x-linear terms are also zero). This contradicts irreducibility. Thus C² rules out the only nontrivial tangent switches. In that case the whole graph is analytic on a neighborhood of its compact interval even if the initial defining polynomial was reducible.

## 3. Exact scope

The open uniform problem is not about a single fixed, possibly singular cubic graph: every fixed one is linear by Section 1 (or Section 2). It is also not about reducible cubics with arbitrarily bad coefficient conditioning or C^{1,1} switches. The genuine remaining question concerns a FAMILY of irreducible implicit cubics depending on the instance and whether its linear constants can be made uniform. The earlier explicit irreducible pole family proves the existing secant-balance criterion cannot establish that directly. The hyperbolic coefficient transfer provides a concrete remaining lower direction.

## 4. Exact controls

The companion SymPy replay checks the local division and all coefficients symbolically, an actual irreducible nodal cubic y²=x²+x³ whose bounded-slope branch is analytically continued through its singular node, the excluded irreducible cusp y²=x³, and a genuine C^{1,1} tangent switch on y(y−x²)=0. These controls illustrate each relevant alternative and independently verify the polynomial identities; the proof is the elementary local factor/implicit-function argument above.
