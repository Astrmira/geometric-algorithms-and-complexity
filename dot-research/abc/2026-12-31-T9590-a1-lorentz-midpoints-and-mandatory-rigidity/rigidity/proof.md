# High-dimensional shape rigidity of near-maximal individually mandatory witness count

## Theorem
Fix dimension d≥3 and let λ_n↓1; put δ_n=1−λ_n⁻² and α_n=acos((1+λ_n⁻¹)/2). For arbitrary finite inverted stocks W_n with at least one nonzero site, let M_n be the actual individually mandatory count and K_n=conv({0}∪W_n), normalized by its maximum radial norm to have max norm 1. If
    M_n / Pack_{S^{d−1}}(α_n) → 1,
then K_n converges in Hausdorff distance to the centered closed unit ball in R^d. The theorem is uniform over changing stocks, radial scales, nonsmooth hulls, and possible degeneracies; the proof does not assume a positive limiting inradius. It concerns the *individually mandatory* count, not the larger collective minimum. In d=2 the earlier independent greedy-budget theorem already gave rigidity even for the collective optimum.

## 1. A stronger local midpoint inequality with transverse slack
Use the notation of the exact all-dimension mandatory midpoint theorem: r_i unit radial, u_i unit private query, θ_i=½acos(r_i·u_i), Z_i=cosθ_i,H_i=sinθ_i, and midpoint m_i with radial tangent a_i, r_i=Z_i m_i+H_i a_i, u_i=Z_i m_i−H_i a_i. For a pair with midpoint angle β∈(0,π/2), write C=cosβ,S=sinβ, A=Z_i Z_j,B=H_i H_j,P=H_i Z_j,Q=Z_i H_j. Let e_i,e_j be consistently oriented midpoint-geodesic tangents in their common plane, x=a_i·e_i, y=a_j·e_j, L=1−x², M=1−y². Cross projections p=u_i·r_j, q=u_j·r_i satisfy the stronger bound
    pq ≥ cos²(θ_i+θ_j)−sin²β + 2AB(1−C)(2+C)√(LM).
Proof: recall D=D₀−BJ, D₀=(A−B)C and J=a_i·a_j−C. If J≤0, D²≥D₀² and the tangent-square difference is ≥4AB S²√(LM), which dominates the stated slack. If J>0, the exact decomposition in the original midpoint proof gives J≤(1−C)√(LM) and (P+Q)²−(Px+Qy)²≥4AB√(LM). Discard B²J² and use D₀≤AC:
    extra ≥ AB√(LM)[4(1−C²)−2C(1−C)]
          = 2AB(1−C)(2+C)√(LM).
These arguments include all transverse components and do not assume the four directions coplanar.

For mandatory pairs, the private inequalities imply pq<ρ_iρ_j c_i c_j when p,q>0, with c_i=u_i·r_i. To apply this inequality locally, choose a patch of normals with limiting θ_i bounded away from zero but also <π/4, and m_i,m_j sufficiently close, so both p,q are uniformly positive by continuity from their diagonal values c_i>0. (This local positivity does not rely on midpoint distance ≤α.) The exact original margin inequality is c_i c_j(1−ρ_iρ_j)≥sin²α_n and cos²(θ_i+θ_j)≥c_i c_j. Consequently
    sin²β > sin²α_n + 2AB(1−C)(2+C)√(LM).
If both θ_i,θ_j≥θ₀>0 then AB≥(sin²θ₀)/2; 1−cosβ≥2β²/π² and 2+C≥2. Since sin²β≤β² we obtain
    sin²α_n < β² [1−γ√(LM)],    γ=4 sin²θ₀/π²>0.
This is stronger than ordinary α-separation where the geodesic pair direction has a substantial component perpendicular to the radial-normal tangent offset.

## 2. Every non-ball Hausdorff limit has a nontrivial Lorentz patch
All normalized K_n are nonempty compact convex subsets of the unit ball containing 0. Any sequence has a Hausdorff-convergent subsequence K by compactness of nonempty compact subsets of a compact metric space (convexity and inclusion of 0 closed under such limits). The maximum radius is preserved by Hausdorff convergence, so K≠{0}, max radius 1. The limit may have empty interior or 0 on the boundary.

For arbitrary such K define F_K(m) as in the Lorentz midpoint theorem, extending the future Lorentz norm by zero outside its cone. This is globally continuous in m. The open domain Ω={m:F_K(m)>0} is nonempty (choose m along any nonzero K point). On Ω the maximizing p(m) is unique and strictly future, by the same reverse-Cauchy concavity proof as for interior bodies. Its normal u(m)=2(m·r)m−r supports K by the local-segment derivative argument; even if K is degenerate there is no difficulty. Conversely any support pair with u·r>0 gives exactly this positive unique optimum at its midpoint. The continuity and envelope differentiability arguments from the Lorentz theorem hold locally on Ω, so ℓ=log F_K is C¹ there with gradient tan(2θ)e, where θ is the radial-normal half angle and e its unit tangent offset.

If θ vanished throughout Ω, ℓ would be constant on every connected component of Ω. Each component is open (sphere locally path-connected) and relatively closed in Ω. A boundary point of a proper nonempty component in the sphere would have F_K=0, contradicting its positive constant and global continuity. Therefore that component must be all of the connected sphere. Then F_K≡R>0 and its radial maximizers are p(m)=Rm for all m. Convexity gives RB⊂K, and no point of norm >R can lie in K because along its own direction its Lorentz value equals its norm. Thus K is a centered ball (R=1). Contrapositively, whenever K is not that ball there exists m₀∈Ω with θ(m₀)>0.

Choose a fixed sufficiently small coordinate patch around such m₀, compactly contained in Ω, where θ is uniformly bounded below and c=cos2θ uniformly above zero, and the tangent e is close (in ambient Euclidean coordinates) to e₀=e(m₀). On this patch the same is true uniformly for K_n for all large n: maximizing p_n(m) converges uniformly to p(m). Indeed if uniform convergence failed, take m_n→m in the compact patch and p_n(m_n)→p*∈K; compact Hausdorff convergence and joint continuity of the extended F show p* attains the positive maximum in K at m, so uniqueness forces p*=p(m). This proves uniform convergence. Since p(m) is uniformly nonzero on the patch, radial and reflected normal directions, θ, and e all converge uniformly. An actual mandatory witness at m in this patch is exactly the corresponding p_n(m), by the converse Lorentz-support theorem. Thus the above local angle/offset and cross-dot positivity assumptions hold uniformly for every pair of mandatory midpoints in a sufficiently small patch.

## 3. Local anisotropic separation and strict density deficit
Put j=d−1≥2. In an ordinary smooth near-isometric coordinate chart Φ around m₀ with Φ(0)=m₀ and derivative at 0 an isometry, take the first coordinate along e₀. On a sufficiently small fixed Jordan cube A of chart coordinates, let Δ=b−a, v=Δ/||Δ|| for coordinate pairs a,b. Their spherical distance β obeys β²≤(1+ε)||Δ||² for arbitrarily small prescribed ε by choosing the chart cube small. The midpoint-plane tangent directions at both ends, oriented from a to b, are uniformly within O(diameter) of DΦ(0)v in the ambient coordinates: the chord difference is DΦ(0)Δ+o(1)||Δ|| by the uniform derivative, and removing its radial component costs O(β²)=O(diameter)||Δ||. Normalizing chord/tangent then gives the claimed uniform direction closeness, including pairs of arbitrarily small β.
Combine this with the uniform closeness of actual tangent offsets to e₀. For any prescribed small ε>0, after shrinking the fixed patch and taking n large enough,
    √(LM) ≥ 1−(v·e₀)²−ε.
Indeed both L=1−x² and M=1−y² are nonnegative and within ε of the common value 1−(v·e₀)²; their geometric mean is at least the nonnegative lower bound (and the inequality is trivial when that lower bound is negative). Here e₀ is represented as the first chart unit vector.

The strict local separation of section 1 therefore gives
    sin²α_n < β²[1−γ√(LM)]
             ≤ (1+τ) Δ₁²+(1−γ+τ)||Δ_perp||² ,
with arbitrarily small fixed τ>0 (choose ε sufficiently small; expand the preceding two estimates). Let T be the positive diagonal transform with first axis multiplier √(1+τ) and all j−1 other axis multipliers √(1−γ+τ). Because j≥2 and γ>0, choose τ so small that det T = sqrt((1+τ)(1−γ+τ)^(j−1))<1. All transformed chart coordinates of the mandatory points in this cube have strict Euclidean separation >sinα_n. Also choose the chart so close to isometry that, writing U=Φ(A),
    det T |A| ≤ (1−σ) area(U)
for some σ>0 (Jacobian uniformly close to 1). Thus one non-ball patch forces a strictly smaller asymptotic packing capacity than the ordinary sphere.

## 4. Packing asymptotics and contradiction
For completeness the standard local packing fact is as follows. Let Δ_j be the sup density of disjoint equal-radius Euclidean ball packings in R^j, and v_j volume of the unit ball. For any bounded Jordan domain A, the maximal number of points of pairwise distance >s is
    (2^j Δ_j/v_j) |A| s^(−j) + o(s^(−j)).
One can establish it directly by first packing in large cubes at fixed radius: any finite packing in a cube can be repeated periodically with a one-diameter gap, bounding its asymptotic density by Δ_j. Conversely packings with density arbitrarily close to Δ_j on arbitrarily large cubes can be so repeated (with arbitrarily small extra dilution to make separations strict), yielding periodic packings of densities approaching Δ_j. Partition any Jordan domain after rescaling into small cubes, use the finite-cube bound independently for an upper estimate, and restrict a near-optimal periodic packing to its interior cubes for a lower estimate. Boundary cube volume tends to zero by Jordan measurability. This yields the claimed limit, with strict versus weak separation making no difference to the leading coefficient. Near-isometric charts with Jordan pieces then transfer this to compact smooth sphere: local upper coefficient is c_j area(U) s^(−j) for each fixed Jordan patch U, and
    Pack_{S^j}(α) ∼ c_j area(S^j) α^(−j),   c_j=2^j Δ_j/v_j.
For clarity the chart argument can take charts of distortion as close to 1 as desired, partition a region into finitely many subpieces, use the Euclidean bound, then send chart distortion to zero. For a lower global bound use separated compact subpieces filling arbitrarily high area fraction and implant near-optimal Euclidean packings inside them; distinct pieces have positive inter-piece distance during the small-s limit. This supplies the standard local density coefficient without assuming or knowing the numerical optimal Δ_j.

Apply the Euclidean upper bound to T A and the separated transformed mandatory points. Since sinα_n∼α_n, they number at most
    c_j(1−σ) area(U) α_n^(−j)+o(α_n^(−j)).
In the complementary Jordan region S^j∖U use the original ordinary strict α_n midpoint separation theorem, giving the usual upper coefficient c_j(area(S^j)−area(U)). Boundary points can be assigned to either region, as the boundary is area-zero. Sum:
    M_n ≤ c_j [area(S^j)−σ area(U)] α_n^(−j)+o(α_n^(−j)).
Dividing by the exact leading spherical packing asymptotic, this gives a fixed gap below 1, contradiction to the hypothesized near-maximal mandatory count. Every subsequential Hausdorff limit is therefore the centered unit ball; compactness then proves convergence of the whole normalized sequence.

## Scope and limitations
This is a global shape rigidity statement for arbitrary changing, possibly initially degenerate stocks and all ambient d≥3, without an extra smoothness/inradius hypothesis. The asymptotic ratio concerns actual individually mandatory neighbors, whose private query yields a canonical exposed normal and allows the exact pair-product inequality. It cannot simply be extended to the collective degree because collective private rows may point to targets different from the chosen sites (the explicit three-cycle family shows that distinction is real). The proof gives qualitative Hausdorff rigidity by compactness and a strictly reduced local packing density for each fixed non-ball limit; it does not claim a uniform quantitative Hausdorff rate. In d=2 the transverse direction vanishes, so the independent stronger cyclic-charge rigidity proof is used instead.
