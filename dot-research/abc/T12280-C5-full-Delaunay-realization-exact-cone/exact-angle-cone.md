# Exact incidence-stratum quadratic cone via a toroidal angle-defect identity

## Theorem

At the explicitly certified affine-GP three-dimensional 106-site Clifford stock, consider the local set of nearby actual sites preserving exactly the selected 53 six-label empty-ball incidences (all nonincidence strict inequalities are retained in a sufficiently small neighborhood). As a pointed real-analytic germ this selected incidence stratum is isomorphic to
  R^107 × {η∈R^106 : Σ_{T∈U}η_T²−Σ_{T∈D}η_T²=0},
where both U and D have 53 elements. This is a genuine nonmanifold singularity. It is a theorem on the EQUALITY ZERO-LAYER of the selected incidence constraints, not a uniform equivalence of all fibers of the full residual output map. It neither establishes the global topology nor yet asserts that these are all the original Delaunay subdivision's nonsimplicial cells. The separate nonlinear openness and full Hessian theorems remain valid.

The exact mechanism goes beyond the quadratic jet cancellation: a globally exact alternating identity for normalized Lorentz pair angles holds near the actual center-plane data.

## 1. Plane parameters and the exact equivalence of site incidences

Use the 212-dimensional normalized plane parameter M=(n_i,d_i)_{i=0}^{52} for selected cap supporting planes on the fixed ambient sphere S³_ρ, with c_i·n_i=1 and at base n_i=c_i,d_i=ρ². At each ordered face T let N_T be the three-row matrix of its normals, d_T their right sides. The rows remain linearly independent near base. Put
  G_T=N_T N_Tᵀ, q_T=N_TᵀG_T^{-1}d_T,
  D_T=||q_T||²−ρ².
Choose a locally analytic unit direction w_T of ker N_T. The affine triple intersection line is q_T+R w_T. Exactly those points on this line that lie on the fixed stock sphere have signed line-offset ξ_T satisfying
  D_T(M)+ξ_T²=0.
At base q_T=p_T, ξ_T=0. Thus the system of exact selected sphere-plane incidences is the analytic solution set of these 106 scalar equations in (M,ξ). The actual new stock is p_T'=q_T(M)+ξ_T w_T(M). Conversely in a sufficiently small neighborhood every actual stock preserving the selected incidences determines M uniquely from four independent anchors of each sphere, and determines ξ_T by its line coordinate. Both forward and inverse maps are analytic. Original strict outside-plane signs, ordinary bounded-ball stereographic orientation, finite pole chart, affine GP, and distinctness all persist by continuity. This gives a genuine analytic coordinate model of the local selected incidence stratum.

## 2. Three-plane tangency is an exact pair-angle-sum equation

For each pair of centers i,j sharing an edge of the torus triangulation, define the Lorentz Gram entry
  L_ij(M)=n_i·n_j−d_i d_j/ρ².
At base L_ii=R²=1−ρ²>0 and for every edge, the normalized value L_ij/sqrt(L_ii L_jj) lies strictly in (−1,1): in either incident triangle, L_ij=(c_i−p_T)·(c_j−p_T), and the two tangent normal directions at this circumcenter are not collinear. Indeed the triangle is strictly acute and the circumcenter is strictly inside it (all α>0), so none of its three radial vectors from p is parallel or antiparallel to another. Thus
  θ_ij(M)=arccos(L_ij(M)/sqrt(L_ii(M)L_jj(M))) ∈(0,π)
is a well-defined real-analytic function for every edge in one common small neighborhood.

For a triangle T with its three pair angles A,B,C, define
  Φ_T(M)=A+B+C−2π,    s=(A+B+C)/2.
At the base, its three nonzero normal vectors c_i−p_T of equal length R have strictly positive linear dependence Σ α_i(c_i−p_T)=0. They lie in a plane and encircle 0, with every successive angular gap strictly between 0 and π. Their three smaller pair angles are exactly these three circular gaps, so Φ_T=0, s=π, and all s−A,s−B,s−C lie strictly in (0,π).

Let L_T be the 3×3 Lorentz Gram on T, and M_T the normalized correlation matrix (diagonal 1, opposite offdiagonal cos A,cos B,cos C). The elementary determinant identity
  det M_T=1+2 cos A cos B cos C−cos²A−cos²B−cos²C
         =4 sin s sin(s−A) sin(s−B) sin(s−C)
follows by factoring sin²A sin²B−(cos C−cos A cos B)² and using product-to-sum. Its sign near base is precisely minus the sign of Φ_T, since
  det M_T = −2 Φ_T sinc(Φ_T/2) sin(s−A) sin(s−B) sin(s−C)
where sinc(0)=1, all three sine factors and sinc are strictly positive near the base. Multiplying by L_ii L_jj L_kk gives det L_T. On the other hand the rank-one determinant formula gives
  det L_T=det(G_T−d_T d_Tᵀ/ρ²)
         =det G_T (1−d_TᵀG_T^{-1}d_T/ρ²)
         =−det G_T D_T/ρ².
Consequently there is the exact identity
  D_T(M)=κ_T(M) Φ_T(M),
  κ_T=2ρ² (L_ii L_jj L_kk) sinc(Φ_T/2) sin(s−A)sin(s−B)sin(s−C)/det G_T.
Every κ_T is strictly positive and real analytic near base; no approximate sign comparison or branch choice remains. At the base all κ_T share a common positive value by congruence of the ordered center triangles (angles and base Gram identical). The sign convention is important: positive angle excess gives positive squared-distance discriminant D, i.e. no real sphere-line intersection, while a negative angle defect gives two possible displaced sites.

## 3. The exact alternating identity and rank105

The two face color classes U,D of the cyclic construction each have 53 triangles. Every center-edge of type u,v,u−v belongs to exactly one U and one D triangle. Therefore, for all nearby plane data M, not merely on the tangency stratum,
  Σ_{T∈U} Φ_T(M) − Σ_{T∈D} Φ_T(M) ≡ 0.
Each pair angle appears once on each side and the constants −2π occur equally many times. Consequently Φ takes values in the fixed hyperplane
  W={h∈R^106 : Σ_U h_T−Σ_D h_T=0}.

Its derivative onto W is surjective at the original data. Here is the rank argument explicitly. The actual fixed-radius site manifold has dimension318, and the selected anchor-fitted residual derivative DF has established rank105 and kernel dimension213. For any U∈ker DF all incidence derivatives are zero, with a unique induced normalized plane variation M' obtained by differentiating each cell's four-anchor fitting equations (invertible). In the triple line representation, at base ξ=0 every first-order incidence motion decomposes uniquely as
  U_T=q'_T(M')+ξ'_T w_T,
because the derivative of the line's direction is multiplied by base ξ=0. Its tangency to the fixed sphere is exactly D'_T(M')=0, as q_T=p_T and p_T⊥w_T. Conversely any M' satisfying every D'_T=0 and arbitrary 106 line speeds ξ'_T produces tangent site velocities by this formula, preserving all first-order plane incidences; the plane variations are exactly those uniquely recovered from the four independent anchors. This is a linear bijection
  ker DF ≅ ker D' × R^106,
so dim ker D'=213−106=107 and rank D'=212−107=105. Because D_T=κ_T Φ_T with Φ_T=0 at base and all κ_T equal and nonzero there, rank DΦ=rank D'=105. Its exact image is contained in W of that dimension, so DΦ is onto W. The analytic submersion theorem gives local coordinates (z,h)∈R^107×W on the 212-dimensional M-neighborhood with Φ(M)=h. In particular the complete plane triple-tangency locus Φ=0 is already a smooth real-analytic 107-dimensional manifold; all the hypothesized higher-order tangency obstructions cancel identically.

## 4. Exact analytic cone zero-layer, not output-fiber classification

The 106 actual incidence equations are equivalent to
  Φ_T(M)+ξ_T²/κ_T(M)=0.
Make the explicit analytic coordinate change η_T=ξ_T/sqrt(κ_T(M)); it is a local invertible change for all T. In the above plane coordinates the equations become simply
  h_T+η_T²=0, h∈W.
Thus h is uniquely determined by η, and such h belongs to W iff
  Σ_U η_T²−Σ_D η_T²=0.
The freely variable z∈R^107 and the η on this exact quadratic cone give the claimed analytic germ isomorphism. No Taylor truncation, higher-order remainder, or assumption of genericity beyond the certified original stock enters this zero-layer equivalence. In particular the residual h(z) in the previous second-order suspension analysis can be taken identically zero, by this exact coordinate construction. This does not assert a corresponding normal form for the complete residual map off the incidence zero set; those output fibers depend on different specified residuals and were not classified.

The split quadratic cone's link at η=0 is S^52×S^52, up to scale, not a sphere. Its reduced integral homology has rank 2 in degree52 and rank1 in degree104. The local homology at its cone vertex is shifted by one, and taking a product with R^107 shifts by another 107, giving nonzero local homology in degrees160 and212 (with ranks2 and1 respectively). A manifold of dimension212 has nonzero local homology only in degree212 at an interior point (and a manifold-with-boundary point has trivial local homology). Hence the selected incidence stratum is genuinely not a topological manifold at the original stock. The calculation before any Möbius quotient avoids the need to classify a group slice.

This is an actual low-dimensional local realization-space singularity from ordinary empty balls. It is still not the conjectured universality with only five-label elementary cells, and the same stock's exact residual map is locally open as separately proved. An empty-ball deformation problem can thus have a singular incidence zero-layer and nevertheless be locally onto in relative-height target space.
