# C² conic-atom rank identity by graphon-induced relative affine regularity

## Result and careful scope

Let Γ be a fixed C² strictly positive-curvature planar oval, and μ any fixed probability law comparable to its arclength. The chord coefficient L is C¹ on separated distinct arclength pairs, so the first rank D=det(L,L_p,L_q) is defined and continuous there. Then the full rank-defect identity holds already at C²:

    (μ×μ){(p,q): p≠q, D(p,q)=0}
       = Σ_C μ(Γ∩C)^2,                                    (1)

over the at most countably many nondegenerate conic subsets of positive μ mass. In particular the complete actual random free-SPD pair palette has the same leading-order dichotomy at C²: positive conic mass implies Θ(n^(6/5)) in the expected cost, corresponding Θ(n^(6u/5)) for every fixed u>0 and Ω(n^(6/5)) with high probability; no conic mass implies o(n^(6/5)) in expected cost, o(n^(6u/5)) for all fixed positive moments, and probability little-o.

**No n^(6/5−o(1)) lower in the C² atomless branch is established here.** The previously proved nonellipse log-factor lower uses second derivatives of the chord coefficient and was stated at C³. This extension concerns precisely the conic-atomic rank identity and leading little-o/Theta distinction, not the entire prior nonellipse lower at weaker regularity.

The new geometric mechanism is that positive-degree vertices of any rank-defect relation lie in countably many common-neighbor classes with two fixed anchor endpoints. The relation on each class solves its affine tangent field as a smooth rational function of position, giving a relative C¹ extension even when the original affine tangent is merely continuous. Its relative derivative supplies area-one affine second jets at density points of these classes. The previous pencil/C4 incidence proof then operates on those recovered jets. No global affine second derivative or affine curvature of a C² curve is asserted.

## 1. C² chord defect and the continuous affine tangent

Use Euclidean arclength u oriented counterclockwise and write T(u),N(u)=J T(u), κ(u)>0. Here T is C¹, κ continuous, and k=κ^(1/3) continuous positive. Affine arclength s(u)=∫ k du is C¹ with C¹ inverse, so x(s) is C¹ and

    U(s)=x'(s)=T(u(s))/k(u(s))

is continuous. It need not be differentiable.

For distinct points p=x(s),q=x(t), the first-rank calculation uses only C²: in transverse chord-branch coordinates the derivative with respect to chord height of the sum of branch slopes is the sum of branch second derivatives −κ/(T·n)^3; the three directions of coefficient L with respect to chord angle and slope sum are linearly independent, and the pair-coordinate change is locally invertible. Thus, as in the previous proof,

    D=0 iff H(s,t)=det(q−p,U(s)+U(t))=0.                  (2)

H is continuous. Put f(s,t)=1 for distinct rank-defective pairs of (2), zero on the diagonal. This is a symmetric measurable graphon over atomless μ. Reparametrization between Euclidean/affine arclength and μ preserves null sets, since k has positive upper and lower bounds and μ has comparable density.

## 2. Countably many two-anchor classes cover almost all positive-degree vertices

For each s let d(s)=∫ f(s,t)dμ(t). Vertices with d(s)=0 meet a total set of edges of μ×μ measure zero. Select a countably infinite iid μ sequence (q_i) as *auxiliary deterministic anchors*, which are pairwise distinct almost surely since μ is atomless. For any fixed positive-degree s, with probability one there are infinitely many anchor neighbors of s (independent draws each hit with probability d(s)>0, or just the binomial zero/one probability tending to zero). Fubini in s and the auxiliary sample shows that some one countable distinct anchor sequence has the property that almost every positive-degree s has at least two of these anchor neighbors. Fix such a sequence once and for all; this is an existence proof for measurable covering, not a new random ingredient of the palette algorithm.

For each distinct i,j define the class S_ij of parameters whose point p is distinct from both anchors and satisfies H(p,q_i)=H(p,q_j)=0. These are measurable. They cover almost all positive-degree vertices. By strict convexity no three distinct points of Γ are collinear, so at any p in S_ij the two chord vectors q_i−p, q_j−p are linearly independent.

For x in the plane away from the line through q_i,q_j define V_ij(x) to be the unique vector v solving

    det(q_i−x,v) = −det(q_i−x,U(q_i)),
    det(q_j−x,v) = −det(q_j−x,U(q_j)).

This is a nonsingular 2×2 linear system with affine coefficients in x, so V_ij is a smooth rational vector field on that open domain. For every p∈S_ij, the two rank-defect equations tell us exactly

    U(s) = V_ij(x(s)).                                    (3)

Thus U has a C¹ extension from this class, in the affine parameter s: the function V_ij(x(s)) is C¹ on the open set of parameters where x(s) is off the anchor line, which includes the class and a neighborhood of each of its points. We do not conclude differentiability of U outside the class or across the whole curve.

Enumerate the countably many classes and partition their union by taking each class minus all earlier ones. Write E_i for the resulting disjoint measurable classes and V_i for their chosen fields. At each s in E_i define A_i(s)=(V_i∘x)'(s). At almost every s of E_i the density-point property supplies other parameter points of E_i approaching s. Along a sequence of such s+h≠s tending to s, (3) gives

    det(U(s),A_i(s))
       = lim_(h→0, s+h∈E_i) det(U(s),U(s+h))/h
       = lim det(T(u),T(u+δu)) / [k(u) k(u+δu) h]
       = κ(u)/k(u)^3 = 1.

The last equality uses T differentiable with T'=κ N, k continuous, and δu/h→1/k(u) by the C¹ inverse affine-arclength map. This proves area-one recovered second jets at almost every positive-degree vertex. In particular we can assign A(s)=A_i(s) on these full-measure class subsets, and elsewhere use any measurable area-one complementary vector, for example kN. Thus det(U,A)=1 everywhere after the null-set replacement, and A is measurable. Its differentiability is neither needed nor asserted.

## 3. Recover the first H derivatives on almost all actual defective edges

For each of the countably many ordered class pairs E_i×E_j, define near its points the C¹ extension

    H_ij(s,t)=det(x(t)−x(s), V_i(x(s))+V_j(x(t))).

It agrees with H on the class pair by (3). On the measurable subset of its zeros given by actual defective edges of this class pair, both of its first derivatives vanish almost everywhere (nonzero-gradient zero set has area zero). The derivative identities on that class pair are

    (H_ij)_s=−det(U,W)+det(c,A_i),
    (H_ij)_t=−det(U,W)+det(c,A_j),

where U=x'(s),W=x'(t), c=x(t)−x(s). The same formulas as in the previous C³ argument are valid since at these points V_i∘x=U and V_j∘x=W. Remove the null sets of bad derivatives, non-area-one recovered vectors, vertices outside the cover that meet positive-degree edges only in total null mass, and parallel tangents (at most one distinct such q for each p). Taking the countable union of these exceptional pair sets preserves measure zero.

For almost every remaining defective pair, therefore, H=0 and both displayed derivative expressions are zero with det(U,A)=det(W,B)=1, where A=A(s), B=A(t). All hypotheses of the algebraic incidence proof c4_c3_pencil_graphon_conic_identity_final/proof.md §2 now hold, regardless of which classes supplied the derivatives. In particular c=λ(U+W), Δ=det(U,W)≠0, det(W,A)=det(U,B)=Δ/λ−1, and A−B=Kc with K=(2−Δ/λ)/(λΔ). Define our measurable area-one conic pencils

    ℓ_s={ a_s(z)^2+K b_s(z)^2−2b_s(z): K∈R },
    z−x(s)=a_s(z)U(s)+b_s(z)A(s).

The same frame algebra proves the indicated pair has a common normalized conic polynomial in its two pencils. This construction would not follow by arbitrarily choosing a second jet at each point; the relative derivatives of the countably recovered fields supply exactly the missing constraints.

Conversely any shared polynomial of two such pencils implies H=0 by the algebraic proof in the same dependency (common center and metric for K≠0, direct parabola frame for K=0). This direction only requires area-one frames, which is why our arbitrary fallback on null vertices is harmless.

Thus the measurable pencil-line incidence relation equals the actual rank defect modulo μ×μ-null pairs. Measurability needs no continuity of A: pencil coefficient origins and directions are measurable, and two distinct direction vectors (tangent squares) are independent, so the intersection condition is a measurable squared projection residual onto their two-dimensional span.

## 4. Common positive-mass conic on almost every defective pair

The entire four-cycle argument of c4_c3_pencil_graphon_conic_identity_final/proof.md §§3–4 depends only on the distinct support tangents, pencil direction squares, and measurable relation. All apply unchanged at C²: any three tangent covectors are independent because no three support tangents can concur (finite or projective infinite concurrence), hence any four of their squares are independent. A cycle of four distinct incident pencil lines has all four intersection polynomials equal by telescoping increments along these independent directions. The elementary graphon positivity lemma (two Cauchy–Schwarz on an alleged positive edge set with no C4s) shows almost every edge lies in a positive-measure family of 4-cycles. Atomlessness allows all four parameters distinct. For such edge its unique intersection P is shared by both added vertices for a positive measure of added pairs, so there is positive μ mass of parameters whose pencils contain P. Every such point lies on P=0, a genuine nondegenerate conic (homogeneous matrix det−1). Therefore almost every rank-defective pair of the C² curve has both endpoints on one common positive μ-mass conic.

This proves the difficult inclusion without placing an affine-curvature regularity hypothesis on Γ or even defining affine second derivatives outside the recovered class sets.

## 5. Converse conic intersection at C² via second-contact planes

We cannot use the C³ third Euclidean derivative identity in the previous proof; instead use a slightly larger algebraic contact family at each point. Fix a nondegenerate conic C and its determinant−1 quadratic polynomial g. At μ-almost every Euclidean arclength parameter u where g(x(u))=0, both first and second derivatives vanish (iterate the zero-set derivative lemma for this C² scalar function). In particular

    ∇g·T=0,   Hess_g(T,T)+κ∇g·N=0.

Use the elementary area-one frame (U,A₀) with U=T/k, A₀=kN (not the recovered A(s)). Write g(p+a U+b A₀)=c₀+c₁a+c₂b+c₃a²+c₄ab+c₅b². The value and derivative give c₀=c₁=0, and dividing the second identity by k² gives 2c₃+c₂=0. The determinant of its homogeneous 3×3 matrix is −c₃³ regardless of c₄,c₅, hence c₃=1 by the determinant−1 normalization. In particular the ambient gradient at this point is

    ∇g(p)=−2 J U,

since b(v)=det(U,v) at the linear level, and ∇g vanishes on U and takes value −2 on A₀. The homogeneous quadratic part Q of this fixed g need not be SPD; we use it only for conic incidence. For any two such good points p,q on this same conic, with c=q−p and W the second affine tangent, their gradients give

    2Q c = ∇g(q)−∇g(p) = 2J(U−W).

Also g(q)−g(p)=0 implies Q(c,c)+∇g(p)·c=0, i.e. Q(c,c)=2det(U,c). The gradient difference gives on the other hand Q(c,c)=det(U−W,c). Equate these to get det(U+W,c)=0, thus H=0. This works at any two conic intersection density points having the two Euclidean derivative vanishings, independent of their relative positions and of the recovered second-jet classes.

Therefore almost every pair within each positive-mass conic belongs to the defective relation. The conic-mass family is countable and pairwise intersections are null (distinct nondegenerate conics have finite intersection; μ is atomless), just as in the C³ proof. Combine with §4 to get exact identity (1) at C².

## 6. Why the physical leading-order upper and lower branches extend, but not the old atomless lower

We justify the regularity extension for each ingredient rather than silently substituting C² into all earlier C³ results.

A. The universal physical upper in c4_positive_curvature_oval_power_final/proof.md §§1–4 requires only C² with κ>0. Chord comparability, positive Menger curvature (including the triple collision argument via positive minimum curvature), tangent-normal lower bound and endpoint expansion use continuous κ and an upper bound on the arclength second derivative. The exact quadratic boundary separation is purely finite geometry. The guaranteed rank-one direction interval and common SPD perturbation use those bounds only. The dyadic grid count, Poisson independent local occupancy and all-positive-moment estimate use them and bounded sampling density only. No rank derivatives enter. Thus the O(n^(6u/5)) all-moment upper applies unchanged.

B. The actual interior sufficient SPD strips in c4_physical_interior_strips_and_conic_patch_final/proof.md §1 use only that same endpoint expansion and compact separated chords. For C² Γ the tangent and chord bases (on separated pairs) are C¹, hence the chord form L is C¹ there.

C. The LOCAL *upper* in c4_generic_macro_log_saving_final/proof.md depends only on C¹ L, D≠0 at a separated pair, and the physical sufficient strips. Precisely: choose a compact SPD line segment transverse to shape coordinate u with F_p,F_q nonzero at the anchor via independence of L,L_p,L_q; their continuity provides positive bounds on a rectangle. Implicit root g_Q(p) is C¹ with uniform bounded derivative, and both ∂_t g and the derivative ∂_p A_{e,t}(p) of tr(V_e L(p,g_{e,t}(p)) use only L_p,L_q and first implicit-root derivatives. The nonzero first-rank numerator at the anchor and continuity give the lower bound |A_{e,t}(p)|≥c|p−p_i| and monotone helper root sweep. The bounded graph degrees and through-anchor common-edge estimate need only continuity/first derivative bounds. High factorial moments, exact multinomial correction, weighted fractional cover, and h-net maximum degree argument are combinatorial/probabilistic. Thus the O(M(log log M)^2/log M) local upper holds at this regularity. Its previously stated local lower uses the second-rank determinants and is NOT imported here.

D. The global little-o argument c4_global_analytic_little_o_final/proof.md combines the rank-one interval, the local upper, continuity of D and first-rank-a.e. condition, plus elementary iid six-/seven-witness bounds and finite shifted grids. None requires additional curve derivatives, so it applies at C². By (1) its rank hypothesis holds exactly in the no-conic-atom branch. All positive moments little-o follow via the universal upper and Hölder, as before.

E. The positive conic mass physical lower c4_conic_atom_dichotomy_final/proof.md §§5–6 only uses the actual pair boundary selector criterion, the four-root Vieta constraint on retained points of the conic, bounded parameter density on two small charts, and sum occupancy. A C² regular curve suffices (parameter derivative nonzero near nonisolated conic intersections). Thus Θ(n^(6u/5)) moments and the high-probability Ω(n^(6/5)) lower apply if any m_C>0.

The nonellipse lower of c4_nonellipse_oval_loglog_lower_final/proof.md used rank determinants with L_pp,L_qq and the implicit second-derivative degree-tail. We do NOT claim this part extends to merely C¹ L. Consequently the C² atomless power lower and the sharper universal log factor remain open; our exact leading distinction does not purport to resolve either.

Dependencies: c4_c3_pencil_graphon_conic_identity_final/proof.md (affine-frame algebra, tangent-square cycle rigidity, graphon C4 edge positivity); c4_positive_curvature_oval_power_final/proof.md (chord geometry and universal actual upper); c4_physical_interior_strips_and_conic_patch_final/proof.md (actual interior strips); c4_generic_macro_log_saving_final/proof.md (local upper); c4_global_analytic_little_o_final/proof.md (global upper under rank condition); c4_conic_atom_dichotomy_final/proof.md (actual arbitrary-conic lower). The new relative-regularity recovery and second-contact converse are proved entirely here.
