# Symplectic-orthogonality graphon atomicity and the affine quadric-mass theorem in every dimension

## Results and scope

**Abstract incidence theorem.** Let (Ω,μ) be a probability space, X,G measurable maps into R^k (k≥2), and assume the law of X gives zero measure to every proper linear hyperplane of R^k. Define the relation

    E(x,y) : G(x)·X(y)=G(y)·X(x).

For a real k×k matrix A let T_A={x:G(x)=A X(x)} and m_A=μ(T_A); let 𝒜={A:m_A>0}. Then 𝒜 is at most countable, its fit classes pairwise essentially disjoint, and up to μ×μ-null sets,

    E = ⋃_(A∈𝒜, Aᵀ∈𝒜) (T_(Aᵀ) × T_A),
    (μ×μ)(E)=Σ_(A∈𝒜) m_A m_(Aᵀ).                   (1)

Put m_B=0 for missing atoms. In symplectic language, (X,G) is a vector in R^(2k), and E is pairwise vanishing of the standard cross pairing (symplectic orthogonality). The positive-measure relation decomposes into completely connected fit classes for symmetric matrices A, and disjoint complete bipartite transpose partners for nonsymmetric A. No smoothness, finite-valued G, or independence of relation edges is required.

**Geometric specialization.** Let Σ be any compact C² boundary of a strictly convex body in R^d, d≥2, with strictly positive principal curvatures, and μ a probability comparable to its surface area. Let n_p be its inward unit normal, K(p)>0 its Gauss–Kronecker curvature (product of positive principal curvatures), and

    N_p = K(p)^(-1/(d+1)) n_p                              (affine conormal).

Then

    (μ×μ){(p,q): (q−p)·(N_p+N_q)=0}
      = Σ_C μ(Σ∩C)^2,                                    (2)

over all nondegenerate real quadrics C with positive μ mass; they are at most countably many, and the pair relation itself equals the union of their contact-set squares up to null sets. Every positive such quadric has signature (d,1) for its properly signed and scaled homogeneous form. In particular there are no conormal transpose-bipartite atoms in this geometry, only genuine common quadrics. This gives the earlier planar rank-defect conic identity by the chord branch equivalence with affine conormal, now through a higher-dimensional finite-rank argument instead of second-jet pencil construction.

The theorem is about a geometric affine conormal rank-defect relation, NOT a higher-dimensional SPD palette rate. The latter remains separate. This proof uses C² positive curvature only; no analytic assumption or affine curvature derivatives. Existing global ellipsoid characterizations via affine normal and conormal image (e.g. “On normal and conormal maps for affine hypersurfaces,” Tohoku Math. J. 44 (1992), https://www.jstage.jst.go.jp/article/tmj1949/44/3/44_3_425/_article/-char/en) concern different image/differential conditions; we make no novelty claim about general ellipsoid rigidity. The present statement is an exact positive-measure pair-relation atomicity identity, proved below from graphon and finite linear algebra.

## 1. Abstract complete-bipartite positivity through almost every edge

Let f=1_E, a measurable symmetric graphon. Fix the integer k above. For an edge (x,y), consider whether it can be extended to a complete bipartite graph with k vertices on x's side and 2 on y's side, with positive measure of choices of the extra k variables. Precisely define

    F(x,y) = ∫ f(x,y') ∏_(i=2)^k [f(x_i,y) f(x_i,y')]
              dμ(y') dμ(x₂)…dμ(x_k).

We claim F(x,y)>0 for almost every edge f(x,y)=1. Suppose instead the bad set B of edges with F=0 has positive mass β and put b=1_B. Its K_(k,2) homomorphism density is

    t_(k,2)(b)
      = ∫_(y,y') [∫_x b(x,y)b(x,y') dμ(x)]^k
      ≥ [∫_(y,y',x) b(x,y)b(x,y')]^k
      = [∫_x (∫_y b(x,y))²]^k
      ≥ β^(2k)>0

by Jensen twice on probability spaces. Yet expressing t_(k,2)(b) by first fixing one edge (x,y) shows it is the integral of b(x,y) times the same extra-variables kernel formed from b, which is ≤F(x,y)=0 there. Contradiction. This precise positivity statement requires no pointwise conditional independence of adjacency edges.

For almost every actual edge f=1 choose the resulting k-vertex side including x, with X(x),X(x₂),...,X(x_k) linearly independent and positive-measure common-neighbor set W containing y. To justify this choice: F>0 means a positive measure of tuples (x₂,...,x_k,y') satisfy all the relations. For fixed X(x)≠0, independent draws of the x_i have linearly independent X values almost surely until full dimension: conditional on any previous span of dimension<k, the next X's chance of belonging to it is zero by the hyperplane assumption. Thus restrict to independent tuples without losing positive product measure. By Fubini there is a tuple of k such anchors for which the set of eligible y' has positive measure and for which y is already a common neighbor. It suffices to choose one such tuple for each considered edge, with no measurable global selector of tuples needed.

## 2. Cross equations force a linear-fit atom

For these fixed k anchors x_i (x₁=x), the row vectors X_iᵀ form a basis. There is a unique matrix A satisfying

    X_iᵀ A = G_iᵀ              for i=1,...,k.

For any z in their common neighborhood W, the relation with every anchor gives

    X_iᵀ G(z) = G_iᵀ X(z) = X_iᵀ A X(z).

The X_i form a basis, so G(z)=A X(z). Thus μ(T_A)≥μ(W)>0; in particular A is a genuine positive-mass fit atom. Also Aᵀ X_i=G_i at every anchor, so x∈T_(Aᵀ), and y∈T_A. This proves almost every relation edge lies in one of those ordered class pairs with m_A>0, without asserting m_(Aᵀ)>0 separately at that particular step.

If A≠B then T_A∩T_B lies in the preimage of the proper linear kernel of A−B, of μ-measure zero by the hyperplane assumption (a nonzero row gives one containing hyperplane). Hence countably many positive classes at most: those with mass≥1/j number ≤j by essential disjointness, and their union over integers j includes all. For any A with m_A>0 but m_(Aᵀ)=0 its ordered product T_(Aᵀ)×T_A is null, and there are only countably many such A. Discard these.

Conversely any x∈T_(Aᵀ), y∈T_A satisfy

    G(x)·X(y) = X(x)ᵀ A X(y) = G(y)·X(x),

so the ordered rectangular class pair is wholly contained in E. Their mutually different A's have essentially disjoint right factors, hence product union mass is the sum. This proves (1) and the asserted clique/bipartite decomposition. In particular no additional edge class persists at positive density outside these exact linear-fit atoms.

## 3. Specialize to an affine conormal of a strictly curved hypersurface

For p∈Σ use

    X_p=(p,1) ∈ R^(d+1),
    G_p=(N_p,−p·N_p).

This G is continuous, with G_p·X_p=0. The cross pairing is

    G_p·X_q - G_q·X_p
       = (q−p)·N_p − (p−q)·N_q
       = (q−p)·(N_p+N_q),

exactly the condition in (2). Hyperplane nonconcentration of X holds: a nontrivial linear hyperplane in its homogeneous space restricts on X=(p,1) to an affine hyperplane in physical space (or to an empty condition). A physical hyperplane intersecting Σ either is a support tangent, in which case strict convexity gives exactly one point, or all its intersections are transverse (if any was tangent, the hyperplane would be support and meet no other points). The transverse intersection is locally a C¹ codimension-one submanifold of Σ by implicit function theorem and has surface measure zero; countable chart covering suffices. Thus the lifted X law obeys the abstract hypothesis.

It remains to classify positive-mass fit classes for this G. Let W=T_A have μ(W)>0 for some matrix A, and S=(A+Aᵀ)/2. Then g(p)=X_pᵀ S X_p = X_p·A X_p = X_p·G_p=0 on W. Also S≠0. Indeed take any two distinct p,q of W, possible by atomlessness. The inward supporting conormal gives

    G_p·X_q=(q−p)·N_p>0,   G_q·X_p=(p−q)·N_q>0

by strict convexity (the surface meets its tangent support plane only at its tangent point). Their sum is 2 X_pᵀ S X_q since G=A X on W. This excludes S=0 without any differentiability of the affine conormal.

The nonzero symmetric homogeneous matrix S defines a nonzero quadratic polynomial g in physical affine coordinates. We next show it is nondegenerate and has the correct signature by touching one positive-curvature second jet.

## 4. Positive-measure contact with a C² positively curved surface normalizes the quadric

The following local calculation will be useful twice. Let any fixed nonzero quadratic polynomial g vanish on a positive surface-measure subset W of Σ. If its homogeneous matrix is S, the set X_p∈ker S is μ-null since S≠0 and X is hyperplane-null. Thus at almost every p∈W the gradient of g in physical coordinates is nonzero: otherwise the first d components of S X_p vanish, and g(p)=0 forces its last component to vanish too, contradicting X_p outside kernel.

In a C² surface chart of W, g restricted to the chart is C² and zero on the parameter subset. At almost every point of the subset its first and second derivatives vanish: the zeros where a C¹ function has nonzero gradient have measure zero by the implicit function theorem, and iterate on the full-measure subset where first derivatives vanish. Chart surface measure and Lebesgue measure are mutually absolutely continuous. Choose such a point p with ∇g(p)≠0. Its gradient is normal, so write ∇g(p)=β n_p, β≠0.

Take orthonormal tangent coordinates a∈R^(d−1) at p and inward normal coordinate b, with origin translated to p. The surface has graph b=(1/2) II(a,a)+o(|a|²), where II is the positive definite second fundamental form and det II=K(p). Write Q_T for the tangent block of g's physical quadratic part (Hessian is twice this block). The vanishing second derivatives on the chart give

    2 Q_T+ β II = 0,      Q_T=−(β/2) II.

The homogeneous form in these translated orthonormal coordinates thus has block matrix

    [ Q_T    w     0
      wᵀ     v     β/2
       0     β/2   0 ].

The constant and tangent linear terms are zero by the value/first derivatives. Its determinant (same as ambient determinant since translated orthonormal homogeneous transform has determinant ±1) is

    det S = −(β/2)² det Q_T,                              (3)

which is nonzero. Completing squares in the first block gives one positive and one negative remaining direction (the last 2×2 Schur block has determinant −(β/2)²<0). If Q_T positive, full signature is (d,1); if Q_T negative, (1,d). This proves the contact quadric is genuinely nondegenerate.

Fix the sign of g to obtain signature (d,1), unambiguous since d≥2, and scale positively to get det S=−1; denote this canonical normalized polynomial g₀ with matrix S₀. At almost every point of Σ∩{g=0} the same density-jet identities apply, and Q_T must be positive rather than negative, since its sign would otherwise force signature (1,d) incompatible with this fixed S₀. Hence β<0 for g₀. Equation (3) with Q_T=−(β/2)II becomes

    1 = (−β/2)^(d+1) K(p),
    β = −2 K(p)^(-1/(d+1)).

Thus the exact canonical affine-conormal gradient identity is

    ∇g₀(p)=−2 N_p,
    S₀ X_p=−G_p                                           (4)

at almost every contact point. The second equality follows from the first (first d coordinates of S₀ X_p are half the physical gradient) and X_pᵀ S₀ X_p=0 (last coordinate then determined). This calculation works even on positive-measure sets having empty interior and across different chart pieces. It uses no differentiability of principal-curvature scale beyond continuity.

## 5. Real conormal fit atoms are symmetric and exactly quadric atoms

Apply §4 to g=Xᵀ S X from the positive fit class W=T_A. It gives nondegenerate canonical S₀, a scalar multiple of S, and S₀ X_p=−G_p=−A X_p for almost every p∈W. The X_p span R^(d+1) on any positive-measure subset (otherwise contained in a proper hyperplane, contradiction). Therefore

    S₀ = −A.

In particular A itself is symmetric, and the one normalized quadric C={Xᵀ S₀ X=0} associated with this fit class has positive contact mass. Conversely every positive-mass nondegenerate quadric contact set with Σ obtains its canonical determinant−1 signature-(d,1) form by §4 and obeys (4) at almost every contact p. Thus its entire contact set agrees modulo surface-null sets with T_(-S₀), since every p in T_(-S₀) also lies on the quadric by X·G=0.

Distinct positive-mass geometric quadrics correspond to distinct such matrices. Indeed any two normalized forms with positive-measure common contact would by (4) agree on X_p of a positive-measure spanning set and hence be equal; the determinant/sign normalization also ensures no scalar duplicates. In particular their contact sets are pairwise essentially disjoint, and there are only countably many positive quadric atoms by the abstract result.

All positive-mass A in the conormal setup are now known symmetric. Substitute their contact masses into (1) to obtain exactly (2) and the decomposition into actual quadric contact-set squares. No hidden bipartite transpose partners survive the local curvature normalization.

For d=2 our inward conormal is J U where U=T/κ^(1/3) is affine tangent in counterclockwise orientation. Then (q−p)·(N_p+N_q)=−det(q−p,U_p+U_q), so its zero relation equals the first chord-rank defect from the previous planar proofs. Thus the planar C² conic identity is an immediate instance of this arbitrary-dimensional theorem.

As a global rigidity corollary, if the pair relation has full product measure, then Σ_C m_C²=1 with Σ_C m_C≤1 implies one quadric has mass one. Since μ has full surface support and the quadric equation is continuous, Σ lies on it everywhere. The normalized homogeneous form is nondegenerate, hence regular at every real point on this affine quadric. The embedded hypersurface Σ is locally open in that quadric (same dimension, inclusion local differential isomorphism), and compact, hence equals a compact connected component. The only nondegenerate real affine quadrics having a compact (d−1)-dimensional component are ellipsoids (by diagonalizing the quadratic part and completing squares; indefinite or parabolic types have no compact hypersurface component). So Σ is an ellipsoid. This global corollary is not presented as a novel general ellipsoid characterization; the distributional identity is the stronger point here.

## Boundary and prospective use

Equation (1) is a purely finite-dimensional symplectic graphon identity, with no convexity or curvature assumptions. Equation (2) then identifies the measure atoms of an affine geometric defect in every dimension. This does not alone prove a high-dimensional physical palette analogue: its pair-shape feasibility, spectrum multiplicities, and random guard incidence can differ substantially from the plane. In particular the scalar H relation here is a genuine affine condition, not asserted to be the full rank determinant of an as-yet-undefined higher-dimensional palette shape map.

Dependencies only for comparison: c4_c2_relative_affine_graphon_final/proof.md (earlier plane-specific C² result), c4_c3_pencil_graphon_conic_identity_final/proof.md (earlier plane affine pencils), and c4_positive_curvature_oval_power_final/proof.md (plane chord defect equivalence). The abstract K_(k,2) linear-fit atomicity and high-dimensional conormal contact proof are complete and independent in this packet.
