# C2: sharp parameter-dimension versus multiplicity tradeoff for moving algebraic contact curves in one polynomial linear system

This generalizes the straight-line double-contact dimension lemma 214 to arbitrary real algebraic curves and higher contact multiplicities. The product-space step uses only Taylor valuations of analytic functions on a regular curve arc. It gives a sharp structural restriction on all double-contact irreducible curves that can occur in a five-dimensional polynomial power system, regardless of polynomial degree: their coefficient-parameter space has dimension at most one. This is a conceptual inverse statement toward the low-dimensional obstruction, not a theorem that all ordinary 3D ball strong nets are linear.

## 1. Statement

Let V be a real vector subspace of \(\mathbb R[x,y]\) of finite dimension r (so all its polynomials have a common finite degree bound). For integers d≥1 and h≥1 let \(\mathcal G_{d,h}(V)\) be the parameter set of projective real polynomials g of exact degree d such that:
- g is irreducible over \(\mathbb R\);
- its real zero set has at least one regular real point (g=0, gradient nonzero);
- some nonzero polynomial \(f∈V\) is divisible by \(g^h\).

Coefficient vectors are considered up to nonzero real scalar, using the usual finite affine charts of projective polynomial coefficient space. This is a semialgebraic set. If it has a nonempty stratum of dimension p≥1, then
\[
           \boxed{\quad r\ \ge\ \sum_{j=0}^{h}\bigl(1+j(p-1)\bigr)
                   =(h+1)\left(1+\frac{h(p-1)}2\right).\quad}    \tag{1}
\]
This bound is sharp for every pair of positive integers p,h, by explicit polynomial examples with regular graph curves (Section 5). It is not asserted for arbitrary p=0 by the displayed sum formula; a single factor is compatible with r=1 in any multiplicity.

In particular when r≤5, for every multiplicity h≥2 the dimension of the set of such possible irreducible moving contact curves is at most one. Across the finitely many possible degrees and projective charts the union of all such double-factor curve parameters likewise has dimension ≤1. A positive-dimensional family with multiplicity h can only occur if h≤4. The earlier dimension-six lower for all straight double lines is the case h=2,p=2. More generally, for a p-parameter analytic family of local curve equations whose normal velocities restrict to p linearly independent analytic functions on a regular contact arc, the same proof gives (1) without requiring algebraicity of the parameterization itself. The polynomial formulation below makes the normal-velocity independence automatic from an immersed projective coefficient family.

## 2. Analytic parameter chart and exact factor multiplicity

The parameter set \(\mathcal G_{d,h}(V)\) is semialgebraic: reducibility can be tested by quantified coefficients of factors of smaller positive degree, existence of a regular real zero is a quantified polynomial condition, and divisibility by g^h of a nonzero member of V is a quantified coefficient identity with a quotient of bounded degree. The projective chart normalizes one allowed nonzero coefficient of g to one. Restrict to a chart containing a p-dimensional stratum. By the usual real semialgebraic analytic stratification (equivalently Nash manifold stratification in coefficient space), a semialgebraic set of dimension p contains a p-dimensional embedded real-analytic manifold locally. Fix a nonempty open analytic coordinate patch
\[
                         \theta=(\theta_1,\ldots,\theta_p)
                                 \longmapsto g_\theta
\]
whose projective coefficient map is immersive, with degree d and one fixed coefficient equal to one throughout. All g in the patch have the stated irreducibility and regular real zero property. If merely a p-dimensional submanifold of a larger parameter set is desired, take a small p-dimensional analytic coordinate slice. The proof only uses such a local patch.

We justify an analytic f choice. Fix a basis of V and a degree bound D for its polynomials. The identities \(f_\theta=g_\theta^h R_\theta\) form a consistent homogeneous linear system in the coefficients of f in V and the quotient polynomial R of degree ≤D−dh. By the definition of the parameter set it has a solution with f nonzero at every θ. On a nonempty open patch of maximal matrix rank, take a fixed nonsingular maximal minor and hold the complementary free coefficients at their values in a base-point solution with f nonzero. Solving the independent equations gives jointly analytic coefficients for f and the quotient; all other equations are satisfied by the constant rank. Shrink the patch so f remains nonzero, which is possible since some coefficient was initially nonzero. This does not assume the originally supplied f choices depended smoothly on g.

For these analytic f choices let H(θ) be the exact largest power of \(g_\theta\) dividing \(f_\theta\), at least h and bounded by the fixed degree D. Let H≥h be its least attained value on the patch, and choose a base θ₀ attaining that minimum. Every \(f_\theta\) in the patch is divisible by \(g_\theta^H\). Its unique quotient \(Q_\theta\) has analytic coefficients on a smaller neighborhood of θ₀: multiplication by \(g_\theta^H\) is an injective linear map from the finite-dimensional quotient coefficient space, with analytic entries and constant full column rank. Take a fixed full-column-rank minor at θ₀ and solve for quotient coefficients, using the known exact divisibility. Thus
\[
                               f_\theta=g_\theta^H Q_\theta
\]
is a genuine analytic polynomial family and \(g=g_{\theta_0}\) does not divide \(Q=Q_{\theta_0}\). This choice of a constant common lower multiplicity H avoids differentiating a merely pointwise multiplicity identity.

## 3. Normal velocities on a regular real arc are independent

First g is **absolutely irreducible** over \(\mathbb C\). A real irreducible polynomial in characteristic zero is squarefree; if its complex irreducible factors are not a single absolutely irreducible factor, complex conjugation permutes the factors transitively (otherwise the product of a proper conjugation orbit, after a scalar normalization, would be a proper real factor). Since conjugation has order two, this would give just two conjugate distinct factors, up to a nonzero scalar. Every real zero would then make both complex factors vanish simultaneously; differentiating their product gives zero gradient there. This contradicts the assumed regular real point. Thus g is absolutely irreducible. In particular its regular real point has a nonconstant real-analytic curve arc by the implicit function theorem.

For any polynomial P vanishing on an open regular real arc of g=0, g divides P: otherwise the two complex algebraic curves have no common component with that irreducible g, and by Bézout's theorem (or the elementary resultant common-component criterion) their intersection has finitely many points. The real arc supplies infinitely many distinct points, a contradiction. If P has real coefficients, the quotient is real by conjugation and cancellation in the polynomial ring. This also shows that Q, not divisible by g, is nonzero on a smaller nonempty open subarc.

Now write \(g_j=\partial_{\theta_j}g_\theta|_{\theta_0}\) for the p parameter-derivative polynomials. Their restrictions to any nonempty regular real subarc are linearly independent analytic functions. Indeed if a constant combination \(\sum_j \lambda_j g_j\) vanishes on the arc, absolute irreducibility and the preceding paragraph give divisibility by g. Its total degree is ≤d since the whole coefficient family has degree d. Thus that combination is a constant multiple μg (or zero). But the fixed normalized coefficient is exactly one for g and zero for every derivative g_j, so μ=0. Immersivity of the coefficient chart forces all λ_j=0. We may restrict to an open subarc on which Q does not vanish without losing this independence.

The same reasoning does not require g_j to be independent in every evaluation point (they may vanish and their ratios may blow up at isolated points); their independence as analytic functions on any open arc is sufficient. It is a geometric version of projective-coefficient immersion inducing independent normal deformations of the real curve.

We need the following elementary product-space lemma. If W is a p-dimensional real vector space of linearly independent analytic functions on a connected real interval, then the span of all j-fold products of members of W (equivalently of a basis) has dimension at least
\[
                              1+j(p-1)\qquad(j≥0).               \tag{2}
\]
For j=0 this means the one constant product. To prove it, at any interior analytic point of the interval take a basis with strictly increasing finite Taylor vanishing orders \(a_1<\cdots<a_p\). This is possible by iteratively taking the least nonzero order in the current subspace and eliminating its leading Taylor coefficient as one linear constraint; a nonzero analytic function cannot vanish to infinite order. Orders of basis products add. For a finite set A of p increasing integers, the j-fold sumset jA has cardinality at least \(1+j(p-1)\): for any two sorted finite integer sets, the sequence \(a_1+b_1,\ldots,a_1+b_q,a_2+b_q,\ldots,a_p+b_q\) already gives p+q−1 distinct sums, and induction applies. For each different attained sum choose one actual j-fold basis product. Their distinct Taylor orders imply linear independence. This proves (2) with no generic-function assumption and allows arbitrary algebraic dependencies among products. Apply it to the analytic restrictions of \(g_j\) on the regular arc, where they are p independent functions.

## 4. Distinct multiplicity layers yield the dimension tradeoff

Every parameter derivative of \(f_\theta\) at θ₀ belongs to the fixed space V, since its V-basis coefficients are analytic functions. For any sequence of j parameter differentiations, \(0≤j≤h≤H\), the leading term in the g-divisibility filtration is
\[
   \partial_{\theta_{i_1}}\cdots\partial_{\theta_{i_j}}f_\theta
       \bigm|_{\theta_0}
     = \frac{H!}{(H-j)!}\, g^{H-j}Q
                            \prod_{l=1}^j g_{i_l}
                           + \text{a multiple of }g^{H-j+1}.    \tag{3}
\]
This follows by the product rule: the only terms reducing the common g power by j choose j distinct factors among the H copies of g and differentiate each once; derivatives falling more than once on the same copy or on the quotient remove fewer g factors. Formula (3) works for repeated parameter indices as well.

For each j choose \(1+j(p-1)\) products of the p normal velocities with linearly independent restrictions on the regular real arc, possible by (2). Choose the corresponding actual j-th derivatives of f, and for j=0 include f itself. All these polynomials in V are jointly independent. Suppose a constant relation and choose the largest j occurring with a nonzero coefficient. Every term is divisible by \(g^{H-j}\). Divide the relation by that nonzero polynomial and restrict to the real regular arc. Terms of lower derivative order vanish there because their powers of g are larger. The surviving order-j terms have the common nonzero factor \(H!/(H-j)!\) and Q on our smaller arc, times the chosen independent velocity products. Their coefficients are therefore all zero, contradiction to the chosen largest order. Repeating if needed proves independence.

Counting all j=0,…,h gives (1). If the generic available multiplicity H was strictly larger than the prescribed h, one may count up to H as well, but the stated bound only needs h. The argument is filtration-theoretic, not based on generic evaluation ranks or numerical conditioning. It extends verbatim to a local analytic factor family if the divisibility identities, finite common multiplicity H and independent restricted normal velocities are given directly, using local analytic divisibility in place of polynomial arithmetic.

## 5. Sharp polynomial examples for every p,h

For any p≥1 and h≥1 take the p-parameter family of regular graph polynomials
\[
                         g_\theta(x,y)=y-\sum_{a=0}^{p-1}\theta_a x^a .
\]
It is irreducible (linear monic in y), has real regular zero everywhere along its graph, and is an immersive coefficient family on any open parameter box; for p≥2 choose \(\theta_{p-1}\ne0\) to fix the degree on that box (for p=1 degree one throughout). Its y coefficient is fixed to one.

Let V be the span of their h-th powers. By the binomial expansion this span is contained in the space with monomial basis
\[
                        y^{h-j}x^a,\qquad
                      j=0,\ldots,h,\quad 0≤a≤j(p-1).
\]
These monomials are all in the span: expansion as a polynomial in the independent parameters \(\theta_0,\ldots,\theta_{p-1}\) gives its coefficient functions as nonzero multiples of precisely such monomials, since every integer 0 through j(p−1) is a sum of j integers between 0 and p−1. The coefficient functions of a polynomial parameter family lie in its evaluation span on any parameter open box: if a linear functional annihilates all those evaluations, the corresponding scalar polynomial vanishes on the open box and all its coefficients vanish, so the same functional annihilates every coefficient function. This proves equality of the two spans. Distinct monomials shown above are independent, so
\[
                         \dim V=\sum_{j=0}^h (1+j(p-1)),
\]
exactly (1). Thus the theorem is sharp for every positive p,h, not just the specific line or multiplicity-two case.

For p=1,h=4 the space has dimension five and the moving factor family has multiplicity four, showing that the smaller secondary restriction h≤4 for moving factors in a 5-dimensional space is also sharp as an abstract polynomial-multiplicity statement. These are examples of linear systems, not of logarithmically hard ordinary ball stocks.

## 6. Consequences for actual ball-power systems and limits, with precise caveats

For any fixed rational map from a planar source into R³, the true sphere powers after multiplication by its squared common denominator span at most five polynomials as in 214. Thus its entire set of possible nonconstant irreducible regular real curve factors that can occur squared in a nonzero power (whether or not every member of the linear span is an actual sphere) has coefficient-parameter dimension at most one. This applies also to each limiting five-dimensional polynomial space obtained from arbitrary bounded-degree rational embedding sequences in 214. The actual powers form a subfamily of these spans, so the restriction remains necessary. For the fixed-dimensional analytic moving limits of 215, the local normal-velocity formulation shows that no differentiable two-parameter double-contact curve family with two independent normal deformations can appear.

This statement rules out a genuinely two-dimensional family of moving repeated algebraic contact curves in such a five-function system, rather than just straight lines. It gives a conceptual reason why a natural attempt to replace the hard line family by parabolas, circles or other bounded-degree thin curve strips does not avoid the dimensional problem as long as two independent curve parameters remain and there is a fixed function-dictionary or corresponding limiting double-factor system.

**It does not give a universal strong-net upper bound for all R³ ball ranges**, nor even for all stocks mapped by one fixed rational map. Finite near-double curves can have nonuniform residual thickness, degenerate limit spaces or varying curve components; actual heavy traces may be clipped to partial arcs or use entirely different mechanisms, and a one-dimensional family with multiple extra trace parameters need not obviously yield linear nets. Establishing an inverse from arbitrary large finite strong-net cost to a moving double-factor family remains an open research question. No free C1 all-scales or C2 short-bit statement is claimed.

The native controls verify the sharp monomial span counts and derivative-filtration independence for moving **nonlinear** irreducible regular graph factors, as well as nontrivial real circle-arc velocity products. They serve as exact finite algebra controls; the semialgebraic/analytic selection and Bézout/valuation arguments above establish the general theorem.
