# Extension: all smooth Riemannian manifolds, not just the three standard spaces

The companion phase theorem supplies arbitrary small spherical radius and strict neighborliness for ANY compact smooth Riemannian manifold admitting a finite-dimensional isometric Euclidean embedding q. Hence by Nash's smooth isometric embedding theorem it applies to every compact smooth Riemannian manifold, with target dimension at most 2r(rD+1)+2D for any available Nash dimension D. No constant-norm assumption on q is needed in the compact phase construction.

For arbitrary smooth noncompact manifolds there is also an all-radius constant-norm result, using two Nash embeddings as follows. (Allow manifolds without boundary in the standard second-countable finite-dimensional smooth category.) First take a smooth isometric embedding q_0:(M,g)→R^{D₀}. Compose with the inverse stereographic map
   p(x)=(2q_0(x)/(1+||q_0(x)||²), (||q_0(x)||²−1)/(1+||q_0(x)||²))
into the unit S^{D₀}. This is a smooth topological embedding of constant norm one, because stereographic inversion is a diffeomorphism onto the punctured sphere. Its pullback metric is
   g_p=4/(1+||q_0||²)² · g ≤ 4g.
Choose a constant β>0 so small that 4β²<1 and β²<ε²/2. The residual metric g₁=g−β²g_p is smooth positive definite. Take a second Nash isometric embedding q₁:(M,g₁)→R^{D₁}. Use the phase construction on q₁ with β=0; the formulas do not require compactness for isometric immersion, global injection, strict supporting forms and constant spherical norm. Only topological inverse continuity might fail on a noncompact manifold, which is fixed by the p block.

Let Φ_L be this Fourier/correction feature map. Then
   F(x)=(β p(x), Φ_L(q₁(x))).
Its induced metric is β²g_p+g₁=g, and it is a smooth embedding because p is a topological embedding. Its squared norm is constant β²+C/L², where C depends only on the phase construction choices and r,D₁, so it is <ε² for L sufficiently large. Strict supporting forms use only the phase block, and the exact fixed-radius ordinary ball conclusion follows by choosing ε<R and applying the actual cap-to-sphere identity of the companion proof. The target dimension D₀+1+2r(rD₁+1)+2D₁ is independent of ε since the available Nash ambient dimension bounds depend only on intrinsic dimension.

The standard existence input is John Nash, The Imbedding Problem for Riemannian Manifolds, Annals of Mathematics 63 (1956), 20–63, DOI 10.2307/1969989, https://sites.math.rutgers.edu/~feehan/teaching/math866/nash.pdf. See the article introduction regarding the compact and noncompact smooth dimensions and Theorems 2–3; the theorem is invoked only for finite-dimensional smooth isometric embeddings of the two metrics. This is a stronger general-manifold extension of the standard-space KW Problem 4, not a separate claim that Nash embeddings themselves are neighborly. The explicit three-space phase theorem does not rely on Nash.

No compact-source assumption is needed for this extension, but its bounded image cannot be a proper embedding of a noncompact manifold into Euclidean space. No minimal dimension or priority claim is made.
