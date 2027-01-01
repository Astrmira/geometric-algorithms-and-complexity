# Full Hessian rank and an exact tangency-discriminant suspension

## Results for the selected Clifford incidence family

The stress scalar Hessian restricted to the physical residual derivative kernel has **exact** rank 106, signature (53,53), and nullity 107. Its entire second-order form factors through the 106 signed line-offset derivatives at the triangular intersections of the supporting planes. There is an analytic coordinate description of the selected incidence realization germ as
  { (z,ξ)∈R^107×R^106 : h(z)+Σ_U ξ_T²−Σ_D ξ_T²=0 },
up to analytic local change of variables and interchange of the positive/negative signs, where h is a real-analytic scalar germ with h(0)=0, Dh(0)=0, D²h(0)=0. We do not assert h=0 or a Morse–Bott critical-manifold theorem. Higher-order center-plane tangency obstructions remain genuine open targets. This is a refinement of the already proved local openness of the exact site residual map; no full Delaunay universality claim.

## 1. Center plane parameters and exact line discriminants

For each selected sphere choose its plane coefficients (n_i,d_i) near (c_i,ρ²) on the fixed stock sphere S³_ρ in R⁴, normalized c_i·n_i=1 (four real parameters per plane). Call the 212-dimensional parameter M. For a face T with three ordered center labels, N_T is the 3×4 matrix with their row normals and d_T their plane constants. The center normals are independent at the base and stay so. Put
  G_T=N_T N_Tᵀ, β_T=G_T^{-1}d_T,
  q_T=N_Tᵀβ_T, D_T=||q_T||²−ρ².
The affine intersection of the three moved planes is the line q_T+R w_T, where q_T is its unique closest point to 0, w_T a locally analytic unit vector spanning ker N_T. At the base q_T=p_T, β_T=α (the same three ordered barycentric coefficients), and D_T=0.

For an actual site path p_T(t) on S³_ρ, use the planes fitted to its respective four anchor labels as in the previous nonlinear proof. Its full vector of three incidence residuals r_T=N_T p_T−d_T (including zeros at anchors) yields the exact decomposition
  p_T=q_T+N_TᵀG_T^{-1}r_T+ξ_T w_T,
  D_T+2β_Tᵀr_T+r_Tᵀ G_T^{-1}r_T+ξ_T²=0
from the norm identity, where ξ_T is a smooth signed coordinate. At base r_T=0,ξ_T=0. Along any site velocity U in ker DF, every r'_T=0, hence D'_T=0 and differentiating twice gives
  D_T''+2αᵀr_T''+2(ξ_T')²=0.

## 2. The exact alternating cancellation of the tangency Hessian

For each ordered face define the Lorentz Gram matrix
  L_T=G_T−d_T d_Tᵀ/ρ²,
  B_T=diag(α)L_T diag(α),
with the fixed original role weights α. At the base L_T is the Gram matrix of the three vectors c_i−p_T; B_T is the Gram of f_i=α_i(c_i−p_T). Its rank is two and f₀+f₁+f₂=0. Also |f_i|²=α_i² R², R²=1−ρ². The ordered base Gram B₀ is common to all faces because U/D triangles are congruent with the ordered reflection correspondence. Its nonzero eigenvalues are positive. Let c>0 denote their product divided by 3. The determinant identity
  det B_T = (α₀α₁α₂)² det G_T (1−d_TᵀG_T^{-1}d_T/ρ²)
          = −C_T(M) D_T(M),
where C_T(M)>0 analytic, has a common constant C₀ at base.

For any plane path M(t) with D'_T=0 for all T, det B'_T=0, and the Schur complement across the one-dimensional nullspace span{1} in the rank-two base Gram gives
  1ᵀ B'_T 1=0,
  (det B_T)''=c [1ᵀ B_T''1 − 2 rᵀ B₀^+ r],  r=B'_T 1,
where B₀^+ is the inverse on 1^⊥, and sum r=0. Indeed in the orthogonal basis with final unit vector 1/√3, the base positive 2×2 block P and null final coordinate give determinant=det(P(t)) times its scalar Schur complement. At a path with zero first derivative of that scalar, differentiation leaves exactly the displayed expression.

The alternating sum Σ_T σ_T 1ᵀ B_T''1 vanishes identically for any plane path, because every offdiag entry of L_T is the same global pairwise quantity n_i·n_j−d_i d_j/ρ² and each shared edge occurs in two opposite colors with endpoint roles swapped; its coefficient α_i α_j agrees. Every diagonal quantity occurs at its center in each of the three roles once per color and cancels as well. The same observation gives Σ_T σ_T 1ᵀ B_T'1=0 for arbitrary first variation, hence Σ_T σ D_T'=0.

We now show exactly that the alternating sum of the remaining quadratic correction Q_T=rᵀB₀^+r also vanishes on the complete tangency kernel. Work within one ordered face, roles i,j,k∈{0,1,2}. Write s_i=(B'_T)_{ii}=α_i² (L'_T)_{ii} and e_i=(B'_T)_{jk}=α_j α_k (L'_T)_{jk} for the edge opposite role i. The tangency equation is
  L₀ := Σ_i s_i+2Σ_i e_i=0.
The row sums satisfy
  r_i=(s_i−s_j−s_k)/2−e_i.
Let Δ=|f_j|² |f_k|²−(f_j·f_k)²>0; it is independent of the distinct pair j,k because Σ f_i=0. Set q_i=−(f_j·f_k)/Δ. On the sum-zero plane of r, one has
  rᵀB₀^+r=Σ_i q_i r_i²,
  q_i+q_j=|f_k|²/Δ=α_k² R²/Δ.
For the first identity use r_i=f_i·v for a unique v in span(f₀,f₁,f₂), so the left side equals |v|². Express |v|² via the inverse two-vector Gram, e.g. using r₀,r₁, and r₂=−r₀−r₁; its coefficients are exactly q₀+q₂, q₁+q₂, 2q₂. The second identity follows directly from Σ f=0.

Expand Q_T=Σ_i q_i[(s_i−s_j−s_k)/2−e_i]², and add the identically zero product
  L₀ · (Σ_i q_i s_i/2).
This removes the undesirable opposite-vertex term −q_i e_i s_i. The remaining quadratic is a sum of:
* pure single-vertex terms in s_i²;
* pure vertex-pair terms in s_i s_j;
* edge squares q_i e_i²;
* edge-endpoint terms (q_i+q_j)e_i s_j and (q_i+q_k)e_i s_k, for j,k the endpoints opposite i.
There are no cross terms between distinct e variables and no terms e_i s_i. Every listed term cancels in the alternating sum across ALL faces:
- single vertex terms occur once per role per color at each center;
- vertex-pair coefficient is symmetric in the unordered role pair, and s_i s_j has the same product weight α_i²α_j² when endpoints swap across the edge;
- the edge square has the same opposite role and endpoint product weight on both faces;
- crucially the coefficient at a physical endpoint of the shared edge is unchanged by role swap, because
  (q_i+q_j) α_j² = (q_i+q_k) α_k² = α_j²α_k² R²/Δ,
and e_i carries the same multiplier α_jα_k.
Thus Σ_T σ_T Q_T=0 for every complete tangency variation. We have proved Σ_T σ_T (det B_T)''=0. Because det B_T=−C_T D_T, and at the base D_T=D'_T=0 with common C₀>0, it follows that
  Σ_T σ_T D_T''=0
for every smooth plane path tangent to the complete tangency equations. All of the cancellation is algebraic; no rank upper bound is inferred from finite-field tests.

## 3. Entire physical Hessian and tangent decomposition

Return to any physical site velocity U∈ker DF. Its induced plane path has D'_T=0 as proved in §1. Summing the twice-differentiated exact norm identities with signs σ_T, §2 eliminates all D_T'' terms. The remaining 2 Σ_T σ_T αᵀ r_T'' is exactly twice the Hessian of the stress functional ℓF (anchor residuals identically zero, and D(ℓF)=0). Hence
  H(U,U)=D²(ℓF)[U,U]=−Σ_T σ_T (ξ_T')².
Here ξ_T' is a linear functional of the original physical velocity including the induced plane variation. The map U∈ker DF ↦ (ξ_T')_T∈R^106 is surjective: on the 106 direct one-site line directions with all first plane derivatives zero, it is the independent unit line component at each site. Therefore H has exactly the split signature (53,53) and kernel dimension 213−106=107. This proves the entire Hessian rank, not just its lower bound.

More specifically the nullspace consists of the velocities for which the moving site is first-order the closest point q_T of its three-plane intersection line, with no line-offset derivative. The plane tangency derivative itself has rank 105 and kernel dimension 107. In detail, a velocity of the planes M with D'_T=0 gives tangent site velocities p'_T=q'_T (because |q_T|² derivative is zero). These preserve every plane incidence by differentiation of N_T q_T=d_T. The prescribed normalized plane variation is uniquely recovered from the four anchor sites by invertibility, so this lifts to a physical kernel velocity with ξ'=0. Conversely any physical ker DF motion with ξ'=0 yields exactly this construction. Thus the 107-dimensional tangency kernel of M and the Hessian kernel are naturally isomorphic.

Native exact field controls on both of the previous independent primes reconstruct the actual tangent DF matrix, the fitted-plane derivatives, and the Hessian from its direct second-derivative incidence formula. Both recover rank DF=105, kernel dimension213, full Hessian restricted rank106. These finite-field computations are checks on the explicit analytic upper/lower proof above, not substitutes for it. They also independently verify 11 linearly independent exact family tangent vectors (the 10 Möbius Killing fields plus variation of the Clifford radii a,b keeping stock radius normalized) in both derivative and Hessian nullspaces. No claim these exhaust the 107-dimensional kernel.

## 4. An explicit analytic quadratic suspension of a higher-order germ

Consider the exact incidence solution set in plane-plus-line coordinates:
  D_T(M)+ξ_T²=0   for all 106 faces.
Each such solution near the original data defines actual sites p_T=q_T(M)+ξ_T w_T(M) on S³_ρ satisfying all three incidences. In a sufficiently small neighborhood the four selected anchors for each defining plane remain independent, so the normalized plane data M are uniquely recovered from the physical sites on the corresponding selected incidence stratum. Thus this solution set is analytically isomorphic as a germ to F^{-1}(0) (all chosen cap incidences exactly preserved); strict outside-cap margins, finite pole chart and affine GP are open.

The derivative of D:M∈R^212→R^106 has rank105 with cokernel generated by σ (by §3 and ΣσD'=0). Choose transverse target coordinates in R^105, and split plane variables into 105 complementary directions and the 107 tangency-kernel coordinates z. By the analytic implicit function theorem eliminate the 105 transverse equations of D(M)+η=0 with η_T=ξ_T², solving the complementary plane variables analytically as functions of (z,η). The remaining signed scalar equation is an analytic function G(z,η)=0. At (0,0), differentiation in η gives precisely the row σ (the derivative of the eliminated plane variables pairs to zero under σ D'); its z-linear term vanishes. The z-Hessian of G(z,0) vanishes by §2, because the second-order plane corrections likewise pair to zero. Put h(z)=G(z,0). Thus h has zero jet through order two.

Write
  G(z,η)=h(z)+Σ_T η_T A_T(z,η),
where A_T(z,η)=∫₀¹ ∂_{η_T}G(z,sη) ds is analytic near 0 with A_T(0,0)=σ_T. Substitute η=ξ² and make the local analytic coordinate change
  χ_T=ξ_T sqrt(|A_T(z,ξ²)|).
Its derivative in ξ at zero is identity and all square roots are locally analytic since A_T has specified nonzero sign. This converts the exact scalar equation to
  h(z)+Σ_T σ_T χ_T²=0.
Therefore the entire selected physical incidence solution germ is exactly a split quadratic suspension of a residual real analytic 107-variable scalar germ with no constant/linear/quadratic term. Equivalently this is a precise reduction of the genuinely unknown higher-order constraints to the center-plane tangency problem; no statement h identically zero is made. It supplements the earlier local openness of the full site residual target: the latter holds regardless of the higher-order h.

The higher-order term could be nontrivial, and its singularities may matter for the conjectured elementary empty-sphere universality. Whether h can be classified more sharply, or related to other genuine Delaunay cells outside the chosen family, remains open. This describes the selected incidence stratum, not an unverified claim that these are the complete Delaunay subdivision's only nonsimplicial cells.
