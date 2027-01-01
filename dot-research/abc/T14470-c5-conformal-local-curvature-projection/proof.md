# Local curvature rigidity of real conformal tangent-deficient manifolds

## Theorem
Let Y^k be a connected embedded real-analytic submanifold of the conformal d-sphere, represented as the real Lorentz projective null quadric Q⊂RP^{d+1}, with codimension c=d−k≥1. Assume every pair of homogeneous cone tangent spaces A_p,A_q fails to span R^{d+2}. The earlier ordinary-ball density-to-tangent theorem gives this hypothesis for positive limiting exact pair-trace density on a linearly nondegenerate analytic support and an area-AC weak probability.

Fix any p, use a finite Euclidean chart and a rigid coordinate change making p=0, tangent T=R^k×{0}, local graph (u,f(u)) with f(0)=Df(0)=0 in the normal space R^c. Let B_p=D²f(0), C_p=D³f(0).

1. The projected normal map after inversion at p,
      G(u)=f(u)/(||u||²+||f(u)||²),     u≠0,
   has derivative rank at most c−1 throughout its domain. In angular coordinates u=tθ, θ∈S^{k−1}, it extends analytically to t=0, with
      G(0,θ)=B_p(θ,θ)/2,    ∂_t G(0,θ)=C_p(θ,θ,θ)/6.
   The full extended derivative rank stays at most c−1.
2. For every unit tangent direction θ, there is a nonzero normal vector n for which θ is an eigenvector of the shape operator A_n. More quantitatively, if D_m is the set of (unit normal n, eigenvalue λ) with dim ker(A_n−λ I)=m, there exists an m for which dim D_m≥k−m. In particular some nonzero normal shape operator has eigenvalue multiplicity ≥k−c+1.
3. If the angular curvature indicatrix map θ↦B_p(θ,θ)/2 has rank c−1 at θ_0, its local image is a smooth analytic hypersurface H in the normal space. For all t and θ sufficiently close to (0,θ_0), the inverted normal map lies in that same H. Its unique normal covector annihilates the cubic jet C_p(θ_0,θ_0,θ_0) as well. Thus a maximal-rank curvature indicatrix determines the local projected hypersurface, not just a first-order necessary normal.

These are exact necessary local consequences, not a proof of the general real conformal secant-rigidity conjecture. They yield a separate complete codimension ≤2 classification.

## Proof of the projection identity
Use homogeneous null coordinates w=(w0,w_T,w_N,wlast) with Q(w)=w0 wlast−||w_T||²−||w_N||². For p=0 the cone tangent is spanned by e0 and the middle T directions. Inversion swaps w0,wlast, so p is moved to infinity, and its cone tangent becomes A_∞=span(e_last,T). The quotient by A_∞ is exactly the c+1 real coordinates (w0,w_N). At any other finite point q of the inverted support its cone tangent projects onto the span of (1,n(q)) and vectors (0,dn_q). Its rank is 1+rank dn_q. Failure of the sum A_∞+A_q to span means this rank is <c+1, proving the rank bound.

The ordinary inverted graph is (u,f(u))/(||u||²+||f(u)||²); its normal coordinates are G(u). Substitute u=tθ. Analytic Taylor expansion gives
   f(tθ)=t² b(t,θ), b(0,θ)=B_p(θ,θ)/2, ∂_t b(0,θ)=C_p(θ,θ,θ)/6.
Then G(t,θ)=b(t,θ)/(1+t²||b(t,θ)||²) extends analytically in t and any local angular chart. For t≠0 the polar coordinate map is a local diffeomorphism, so all c×c minors of the derivative vanish. Continuity gives the same bound at t=0. The stated value and t derivative follow directly.

## Proof of the shape condition
The angular derivative at t=0 sends a tangent direction η⊥θ to B_p(θ,η). Its rank is at most c−1, so some nonzero normal n annihilates its image. By definition of A_n, <A_n θ,η>=<n,B_p(θ,η)>=0 for all η⊥θ; symmetry therefore gives A_n θ=λ θ.

Here is the quantitative multiplicity statement. The sets D_m in the theorem are semialgebraic in n,λ by the characteristic rank conditions, and their projection to the unit normal sphere has finite fibers (at most k eigenvalues), hence dim D_m≤c−1. The incidence set adding unit vectors θ in the corresponding eigenspace has fiber dimension m−1. Its union over m projects onto the entire S^{k−1}, by the previous eigenvector conclusion. Semialgebraic dimension of a projection is at most the source dimension, so for some m,
   k−1≤dim D_m + m−1≤ c+m−2.
This proves the statement. If all normal shape eigenvalue multiplicities are ≤floor(k/2), the resulting inequality already gives k≤2c−2, the conjectural general bound. A high-multiplicity or umbilical normal is a genuine remaining issue; no assumption ruling it out is made.

## Proof of the maximal-rank hypersurface assertion
If the angular derivative has rank c−1 at θ_0, one c−1 minor stays nonzero in a neighborhood of (0,θ_0). Combined with the full rank upper bound, G has constant rank exactly c−1 there. The analytic constant rank theorem says its local image lies in an embedded analytic c−1 dimensional submanifold H. On the slice t=0, the angular curvature map has that same rank, so its image contains a relative neighborhood in H. Hence restricting the neighborhood if necessary, the images of G and of the curvature indicatrix agree as local hypersurface germs. The derivative ∂_t G at (0,θ_0) is tangent to H, giving the cubic annihilation statement.

For c=1 the same rank argument means the normal projection after inversion is locally constant, so a linear homogeneous equation vanishes on a nonempty support patch. By connected real-analytic continuation it holds on all Y. Thus a linearly nondegenerate analytic Y cannot satisfy the pair tangent-deficit hypothesis in codimension one.

This proof is elementary real differential/conformal geometry, uses no complex algebraic closure assumption, and distinguishes a genuine necessary shape restriction from the much broader still-unproved arbitrary-codimension conjecture.