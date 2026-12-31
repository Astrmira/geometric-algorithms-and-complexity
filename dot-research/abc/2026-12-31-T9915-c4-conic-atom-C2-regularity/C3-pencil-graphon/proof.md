# C³ conic-atom identity by osculating pencils and 4-cycle incidence

## Result and scope

The conic-atom dichotomy of c4_conic_atom_dichotomy_final/proof.md actually holds at the original **C³** positively curved oval regularity (no additional affine curvature derivative). In particular for every such fixed Γ and comparable arclength iid law μ,

    (μ×μ){(p,q):p≠q, det(L,L_p,L_q)=0}
        = Σ_C μ(Γ∩C)^2,                                    (1)

where the sum runs over the nondegenerate real conics having positive μ mass. The two sides depend on the actual curve, not on an approximate conic model.

Consequently the full physical random free-SPD pair palette satisfies E[E(P_n)^u]=Θ(n^(6u/5)) for every fixed u>0 if any conic has positive arclength mass (and an Ω(n^(6/5)) high-probability lower); otherwise E[E(P_n)^u]=o(n^(6u/5)) for every fixed u>0 and E(P_n)/n^(6/5)→0 in probability. The upper and lower palette implications use the previously proved exact physical arguments; the new theorem is the C³ identity (1). There is no claim for C², zero curvature, sharp log factors, or atom-branch constants.

The key new bridge is from affine differential geometry to incidence-cycle rigidity and a graphon Cauchy–Schwarz lemma. Instead of assigning one osculating conic using affine curvature at each point, assign the entire *one-parameter pencil*, which only needs affine second jets. Any four distinct pencils have linearly independent coefficient-space directions. Four-cycle incidence therefore forces a common conic, and positive-measure defective edges almost all participate in positive-measure four-cycle families. This removes the entire second-affine-derivative requirement of the C⁴ proof.

## 1. Affine second jets and osculating conic pencils

Orient Γ counterclockwise, use Euclidean arclength u, unit tangent T, positive curvature κ. Put k=κ^(1/3)>0 and affine arclength s with ds=k du. For C³ Γ, κ is C¹, hence s and its local inverse are C². The affine parametrization x(s) is C²; write U=x'(s), A=x''(s). Both are continuous and U is C¹, with det(U,A)=1 (direct from T'=κ JT and U=T/k). There need not be a third affine derivative, and we never use one.

For each s define the two affine linear coordinate functionals a_s(z),b_s(z) by

    z−x(s)=a_s(z) U+b_s(z) A.

In particular b_s(z)=det(U,z−x(s)), so b_s=0 is the actual support tangent line at x(s). Define the affine LINE of degree≤2 real polynomial coefficient vectors

    ℓ_s = { P_(s,K)(z) = a_s(z)^2+K b_s(z)^2−2 b_s(z) : K∈R }.

Each polynomial has homogeneous 3×3 symmetric determinant −1 in ambient homogeneous coordinates (its matrix in the area-one affine frame (a,b,1) has rows (1,0,0),(0,K,−1),(0,−1,0)). It is a nondegenerate conic, contains x(s), and has tangent and second-contact jets there. Its shape type depends on K, but no K(s) is chosen.

The direction of this affine line in the six-dimensional polynomial-coefficient space is the nonzero quadratic polynomial b_s². For different x(s) the tangent lines are distinct by strict convexity, so any two direction polynomials b_s² are not proportional. In particular two distinct pencils can meet in at most one polynomial.

## 2. Incidence is the first-rank defect, almost everywhere

As established by the chord branch calculation in c4_conic_atom_dichotomy_final/proof.md §1, the first rank defect at distinct points, in affine arclength, is exactly

    H(s,t)=det(c,U+W)=0,  c=q−p, p=x(s), q=x(t),
    U=x'(s), W=x'(t).

That calculation needs only κ and U, not affine curvature: D=0 iff the sum of chord branch second derivatives vanishes; each branch has x''(y)=−κ/(T·n)^3, so D=0 iff the normal components of U,W add to zero. Here H is C¹. Its first derivatives vanish at almost every point of its zero set (C¹ nonzero-gradient zero set has measure zero by implicit function theorem). Discard the μ×μ-null pair set of parallel tangents (for fixed p there is at most one other q of parallel tangent).

At a remaining rank-defective pair with H_s=H_t=0, put A=x''(s), B=x''(t), Δ=det(U,W)≠0. H=0 gives c=λ(U+W) for λ≠0. Its first derivatives are exactly

    H_s=−Δ+det(c,A),   H_t=−Δ+det(c,B).

Their vanishing yields

    det(W,A)=det(U,B)=Δ/λ−1 =: a₀.

Since det(c,A−B)=0, A−B is proportional to c. Taking determinant with U, use det(U,A)=1 and det(U,c)=λΔ to obtain the pair-dependent scalar

    K=(2−Δ/λ)/(λΔ),    A−B=K c.                           (2)

Notice that (2) follows solely from first derivatives of H, with no notion of a pointwise affine curvature. We now verify ℓ_s∩ℓ_t≠∅ by comparing P_(s,K) and P_(t,K) at THIS common scalar K.

If K≠0, let Q be the symmetric form with Q(U,U)=1,Q(U,A)=0,Q(A,A)=K. Then P_(s,K)(z)=Q(z−O,z−O)−1/K with O=p+A/K=q+B/K by (2). The decomposition W=a₀ U+Δ A gives, writing ζ=Δ/λ, KΔ²=ζ(2−ζ),

    Q(W,W)=(ζ−1)²+ζ(2−ζ)=1,
    Q(W,B)=Q(W,A−Kλ(U+W))=KΔ−Kλ(a₀+1)=0.

Since det(W,B)=1 and det Q=K in an area-one frame, Q(B,B)=K. This proves the quadratic form and center are precisely those of P_(t,K); hence the polynomials are identical.

If K=0, (2) and the preceding determinant formulas give Δ/λ=2, W=U+ΔA, B=A, q−p=ΔU+(Δ²/2)A. In the affine frames the coordinate change is a=Δ+a', b=Δ²/2+Δa'+b'. Thus a²−2b=a'²−2b' and P_(s,0)=P_(t,0).

Conversely suppose ℓ_s and ℓ_t meet in a polynomial P. Their scalar parameters coincide, since the determinant of its homogeneous quadratic (2×2) part is K in either area-one frame. For K≠0 use its common Q and center O to write A=K(O−p), B=K(O−q). The tangent-frame identity Q A=K J U (as covectors, both vanish on U and take value K on A) gives U=J Q(p−O), W=J Q(q−O). Therefore

    H=det(c,U+W)=c·Q(p+q−2O)
       =Q(q−O,q−O)−Q(p−O,p−O)=0.

For K=0 put p=(0,0), U=(1,0), A=(0,1) in its affine coordinates, P=a²−2b. Now q=(r,r²/2). In the t frame Q(B,B)=0 forces the first coordinate of B to be zero; the directional derivative of P along B at q is −2 by its canonical form in that frame, giving B=(0,1). Tangency and det(W,B)=1 then give W=(1,r). Hence H=det((r,r²/2),(2,r))=0. This is exact without any generic-position assumption.

It follows that the distinct-pair incidence relation E={(s,t): ℓ_s∩ℓ_t≠∅} is equal to H=0 up to μ×μ-null sets. It is measurable: off the diagonal the two continuous nonproportional direction vectors define a two-dimensional span, and the affine line origins' difference lies in that span iff they intersect, a continuous zero-residual condition on the pair domain. All arclength measures used here are equivalent with bounded positive densities, so the same null-set statements hold for μ.

## 3. Four tangents give independent squared-covector directions

Any three distinct tangent lines to a strictly convex smooth closed oval are nonconcurrent, even in the real projective plane. At a finite exterior point at most two distinct tangent lines exist: the rays from that point through the convex body form a convex planar cone of angular aperture <π, and a supporting line through that point meeting the body must be one of its two boundary directions. At an interior point none exists; at a boundary point there is only its unique support tangent. At a projective point at infinity, concurrence would mean three parallel tangent lines, but any given direction has exactly two opposite supporting lines of the strictly convex body. Thus for any three distinct s the affine linear covectors b_s, regarded as homogeneous real linear forms in (x,y,1), are linearly independent.

Take four distinct parameters s₁,...,s₄. In the linear form basis b₁,b₂,b₃, write b₄=c₁b₁+c₂b₂+c₃b₃; every c_j≠0 because any three of the four covectors are independent. The first three squares are independent and span no mixed monomials in the polynomial ring on this invertible linear coordinate system. The fourth square contains the nonzero cross coefficients 2c_i c_j. Therefore b₁²,b₂²,b₃²,b₄² are linearly independent as ordinary degree≤2 plane polynomials (equivalently homogeneous quadratics in three coordinates). This is the needed rigidity; no restrictions on the affine offsets of the tangents were discarded.

Now let four distinct parameter pencils form an incidence cycle ℓ₁−ℓ₂−ℓ₃−ℓ₄−ℓ₁. Put P_i=ℓ_i∩ℓ_(i+1) (indices cyclic), well-defined unique polynomials. Consecutive intersection differences P_i−P_(i−1) lie in the one-dimensional direction span of b_i², and telescope to zero. By the independence just proved, every difference is zero. Thus **every genuine four-cycle of distinct pencils is concurrent at one and the same normalized conic polynomial**. This argument also permits repeated intersection points: it then concludes all are equal, rather than implicitly assuming four distinct points of a quadrilateral.

## 4. Measure-theoretic bridge: almost every incident edge is in many 4-cycles

Here μ is an atomless probability on the parameter circle. For a measurable adjacency graphon f=1_E on its square define

    G(s,t) = ∫ f(s,t') f(s',t') f(s',t) dμ(s') dμ(t').

This counts potential other vertices through the indicated edge (not yet multiplying by f(s,t)). The following elementary statement holds for any nonnegative measurable {0,1}-valued graphon, symmetric or not:

    f(s,t)=1 implies G(s,t)>0 for μ×μ-almost every such edge.

Indeed let B be the subset of edges with G=0. If its mass β>0 and b=1_B, its own 4-cycle homomorphism density is

    t₄(b)=∫_(s,s') [∫_t b(s,t)b(s',t)dμ(t)]²
         ≥ [∫_(s,s',t) b(s,t)b(s',t)]²
         = [∫_t (∫_s b(s,t))²]^2
         ≥ β⁴>0

by two Cauchy–Schwarz inequalities on probability spaces. But also t₄(b) is the integral over edges of b(s,t) times the triple-product kernel for b. The latter is bounded by G(s,t) since b≤f, and G=0 on the support of b. Thus t₄(b)=0, contradiction. This is an exact positivity lemma, not an assumed sampling independence of graph edges.

Fix almost any actual incident edge (s,t) with G(s,t)>0. It has unique intersection polynomial P=ℓ_s∩ℓ_t. By atomlessness, almost every participating pair (s',t') in the positive-measure integral has s,t,s',t' all distinct: remove finitely many parameter equalities and the diagonal in (s',t'). Each such pair is a genuine four-cycle s−t−s'−t'−s. By §3, both additional pencils pass through this very P. In particular the measurable parameter set

    T_P={r:P∈ℓ_r}

has positive μ mass: the participating (s',t') form a positive-measure subset of T_P×T_P. (Measurability also follows from continuous line origins/directions and the orthogonal projection residual.) Every r∈T_P has P(x(r))=0 because every pencil polynomial vanishes at its frame point. Thus P defines a nondegenerate conic C with μ(Γ∩C)>0. The original s,t both belong to that actual conic. We have proved that almost every rank-defective pair lies on a common positive-mass conic, with no assumption of an intrinsic pointwise chosen osculating conic, C⁴, or analyticity.

## 5. Positive conic intersections give incidence in these pencils using C³ only

For the converse, let g be the determinant−1 quadratic polynomial representing a nondegenerate conic C, and consider the Euclidean arclength set where g(x(u))=0. At almost every such u, the first three ordinary derivatives of g(x(u)) vanish (x(u) is C³); this follows by iterating the elementary one-dimensional zero-set derivative fact already used. Write G=Hess_g for the constant Hessian and use Euclidean oriented normal N=J T. Then

    T'=κ N,  T''=κ' N−κ² T,
    U=T/k,   A=k N−(k'/k³) T,   k=κ^(1/3).

From the first three derivative vanishings obtain

    ∇g·T=0,
    G(T,T)+κ ∇g·N=0,
    3κ G(T,N)+κ' ∇g·N=0.

The second identity divided by k² and the first yield G(U,U)+∇g·A=0. Furthermore

    G(U,A)=G(T,N)−(k'/k⁴)G(T,T)
          =−(κ'/(3κ))∇g·N+(k'/k)∇g·N=0,

since κ'/3κ=k'/k. This is the key way to retain the third-contact information without requiring a third derivative of the affine-arclength parametrization.

In the area-one affine frame write g(p+aU+bA)=c₀+c₁a+c₂b+c₃a²+c₄ab+c₅b². The value, first derivative, G(U,U)+∇g·A=0, and G(U,A)=0 give

    c₀=c₁=c₄=0,  c₂=−2c₃.

Nondegeneracy forces c₃≠0 (otherwise only a multiple of b² remains). Thus g=c₃(a²+K b²−2b) with K=c₅/c₃. Both normalized homogeneous determinants are −1, so c₃³=1 and c₃=1. Therefore g∈ℓ_s at almost every conic intersection point. For almost every pair of points from that conic, their pencils meet in its common g, hence H=0 by §2.

Any two different nondegenerate conics meet at finitely many points (restrict one quadratic polynomial to an affine canonical parametrization of the other, clear denominators; if identically zero, the polynomials define the same irreducible conic). Their intersections with Γ are therefore pairwise μ-almost disjoint. Only countably many conics can have positive μ mass: for each mass threshold 1/k at most k such essentially disjoint sets exist. The independently normalized defining polynomial is unique by determinant −1 and real scalar rescaling. Combining §§4–5 with countability, the defective pair relation is, modulo μ×μ-null sets, exactly the union of the squares (Γ∩C)×(Γ∩C) for positive-mass conics. Their mutual overlaps are null, proving (1).

## 6. Physical consequence, not only differential geometry

The global little-o theorem c4_global_analytic_little_o_final/proof.md requires precisely that the first-rank defect has two-dimensional arclength-product measure zero. By equivalent sampling density and (1), this holds iff all conic masses vanish. Thus its all-pair, all-moment upper applies for every C³ oval in that atomless branch.

If a conic mass is positive, the four-root physical lower in c4_conic_atom_dichotomy_final/proof.md §§5–6 has no C⁴ requirement: affine-transform and retain the actual conic subset, use the scalar Vieta sum/product/phase invariant of ANY actual SPD selector of guarded pairs, and independent Poisson sum occupancy on positive-mass cells, then stock inclusion transfer. The only geometric property of the original curve for that step is regularity to restrict parameter law plus exact palette inclusion monotonicity. It therefore gives Ω(n^(6/5)) with high probability for C³ too, and the original universal upper gives all moment Θ orders. This proves the stronger regularity classification, with the previous no-atom lower n^(6/5) log log n/log n unchanged.

Dependencies: c4_positive_curvature_oval_power_final/proof.md (chord geometry, physical upper); c4_global_analytic_little_o_final/proof.md (full physical almost-everywhere-rank upper); c4_conic_atom_dichotomy_final/proof.md (actual arbitrary conic subset four-root lower and sum occupancy). The entire pencil incidence and graphon proof is new here; it does not rely on the C⁴ canonical point-conic construction or any derivative of affine curvature.
