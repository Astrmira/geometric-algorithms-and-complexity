# C⁴ conic-atom dichotomy for the full physical random pair palette

## Main result

Let Γ be a fixed C⁴ strictly positive-curvature planar oval, and μ a fixed probability law with density bounded above and below by positive constants relative to its arclength. For actual iid n-point samples P_n on Γ, E(P_n) is the minimum number of unrestricted SPD shapes so that every unordered pair has a translate and radius of an ellipse of one chosen shape containing exactly that pair strictly and excluding every other sampled point strictly.

For each nondegenerate real plane conic C (ellipse, parabola or hyperbola), write m_C=μ(Γ∩C). The family with m_C>0 is at most countable. Then:

* If at least one m_C>0, for all fixed u>0, E(P_n)≥c n^(6/5) with probability tending to one and E[E(P_n)^u]=Θ(n^(6u/5)).
* If every m_C=0, then E(P_n)/n^(6/5)→0 in probability, and E[E(P_n)^u]=o(n^(6u/5)) for every fixed u>0.

Thus the leading-order dichotomy depends on the **atomic part of the conic support**, not on whether the whole curve is an ellipse or whether the positive-arclength conic subset contains any open interval. In particular a fat nowhere-dense subset of a common conic suffices for the first branch, and parabola/hyperbola subsets contribute just as ellipses do at this order. The nonconic branch still has the earlier high-probability lower n^(6/5) log log n/log n and thus power exponent 6/5; this is not an identification of its sharp logarithmic factor or either branch's leading constant.

A geometric identity behind the dichotomy is stronger. With D(p,q)=det(L,L_p,L_q) the first chord-rank determinant of the previous base theorem, exclude the measure-zero diagonal. Then exactly

    (μ×μ){(p,q): D(p,q)=0} = Σ_(conics C with m_C>0) m_C².   (1)

The identity identifies the rank-defective locus up to product-measure zero as pairs having the same canonical osculating conic. We prove it without analyticity, using only C⁴ and affine arclength. We then prove the physical random lower for ANY positive-measure conic subset, by a common four-root obstruction to sharing shapes. The no-atom upper follows from c4_global_analytic_little_o_final/proof.md, which in fact requires only first-rank nondegeneracy almost everywhere, not analyticity.

## 1. Affine arclength, canonical conic, and exact chord degeneracy

Orient Γ counterclockwise. Write s for affine arclength, defined from Euclidean arclength u by ds=κ(u)^(1/3)du, κ>0 the Euclidean curvature. The C⁴ regular curve has C² κ, hence affine arclength and its inverse are C³, with derivative bounded above/below on the compact curve. The affine parametrization x(s) is C³; write U=x'(s), A=x''(s), so U is C² and A C¹. The usual determinant is det(U,A)=1, directly from U=T/κ^(1/3) for Euclidean unit tangent T, and dT/du=κ J T (J the +90° rotation). Differentiating det(U,A)=1 gives det(U,A')=0, so

    A' = −K(s) U

for a continuous real K(s), the affine curvature. No derivative of K is needed.

Define the canonical osculating conic polynomial P_s in fixed ambient coordinates by

    z−x(s)=a U+b A,      P_s(z)=a²+K(s)b²−2b.

Its homogeneous 3×3 symmetric matrix in (a,b,1) has determinant −1, and the affine frame transform to ambient coordinates has determinant 1 (extended homogeneous 3×3 determinant 1). Thus the ambient homogeneous determinant of P_s is always −1. In particular P_s is a genuine nondegenerate conic polynomial with a regular real point at x(s). It depends continuously on s. For K>0 it is an ellipse, K=0 parabola, K<0 hyperbola (complete the square for K≠0). This determinant fixes the polynomial scaling uniquely among real nonzero scalar multiples.

For distinct p=x(s), q=x(t), put c=q−p, U=x'(s), W=x'(t). The previous chord-rank lemma uses chord orientation θ and height y along its normal n, with the two transverse boundary branches X_−(y),X_+(y) in the chord direction. L in the moving chord frame equals [[S,1],[1,0]], S=X_−'(y)+X_+'(y); its three directions L,L_S,L_θ are independent. The change between noncoincident endpoint arclengths and (θ,y) is locally invertible, by transversality of both intersections with a nontangent secant. Hence

    D=0  iff  ∂S/∂y=0.

For either branch, using Euclidean tangent T and unit chord frame (e,n=Je),

    dX/dy = (T·e)/(T·n),
    d²X/dy² = −κ/(T·n)^3,

by differentiating the ratio in Euclidean arclength then dividing by dy/du=T·n, which is nonzero. If a different branch parameter orientation is used the ratio and second derivative are unchanged; here both tangents have the common counterclockwise orientation. Thus the sum of second derivatives vanishes iff

    κ(p)/(T_p·n)^3 + κ(q)/(T_q·n)^3 =0
      iff  (T_p·n)/κ(p)^(1/3) + (T_q·n)/κ(q)^(1/3)=0.

The last equivalence uses real cube roots and the nonzero denominators. In affine arclength this is exactly

    H(s,t) := det(c,U+W)=0.                               (2)

This rederives the rank defect in an intrinsic form. H is C² on separated pairs. Reparametrizing endpoints by affine arclength does not change determinant-zero conditions, because the two derivative columns are rescaled by nonzero scalars.

## 2. At almost every defective pair the two osculating conics coincide

We use an elementary density-point fact: if a C¹ scalar function vanishes on a measurable set, its derivative vanishes at almost every point of that set. Indeed the set of its zeros with nonzero gradient is locally a hypersurface by the implicit function theorem and has Lebesgue measure zero, with countable neighborhood cover. Iterating this observation on the full-measure subset of zeros where the first derivatives vanish proves that a C² function has all first and second derivatives zero almost everywhere on its zero set. The result also holds for one-dimensional zero sets, and can alternatively be phrased by Lebesgue density points.

Apply this to H. We may discard the parallel-tangent pairs det(U,W)=0: for any p there is at most one distinct q with a parallel tangent (strict convexity and strictly increasing tangent angle), hence this pair set has product measure zero by Fubini. At a remaining defective pair we may assume H,H_s,H_t,H_ss,H_tt all vanish. Write B=x''(t), Δ=det(U,W)≠0, K_s=K(s), K_t=K(t).

By H=0, c=λ(U+W) for a nonzero real λ (U,W independent and c≠0). Exact differentiation gives

    H_s=−Δ+det(c,A),
    H_t=−Δ+det(c,B).

Since det(U,A)=det(W,B)=1, vanishing of these derivatives gives

    det(W,A)=det(U,B)=Δ/λ−1 =: a₀.                       (3)

The pure second derivatives are

    H_ss=det(W,A)−1+K_s λ Δ,
    H_tt=−det(U,B)+1−K_t λ Δ.

To check signs, differentiate H_s vertically in s using U'=A,A'=−K_s U and c_s=−U; differentiate H_t in t using W'=B,B'=−K_t W and c_t=W. Thus

    K_s=K_t=(2−Δ/λ)/(λ Δ) =: K.                          (4)

Also det(c,A−B)=0 by H_s=H_t, so A−B is parallel to c. Taking its determinant with U gives 1−a₀=2−Δ/λ=KλΔ by (3)–(4); since det(U,c)=λΔ, this proves

    A−B=K c.                                             (5)

We now check the equality of the actual polynomials P_s and P_t, not just their pointwise zeros.

If K≠0, let Q be the symmetric form with Q(U,U)=1,Q(U,A)=0,Q(A,A)=K. Then the conic polynomial P_s(z)=Q(z−O,z−O)−1/K, with center O=p+A/K. Equation (5) gives the same center q+B/K. From (3) and det(U,W)=Δ, the frame decomposition is W=a₀ U+Δ A. Put ζ=Δ/λ so a₀=ζ−1; (4) gives KΔ²=ζ(2−ζ). Therefore

    Q(W,W)=(ζ−1)²+ζ(2−ζ)=1,
    Q(W,B)=Q(W,A−Kλ(U+W))
           =KΔ−Kλ(a₀+1)=0.

The determinant of Q in either oriented area-one frame (U,A) or (W,B) is K. Since det(W,B)=1, the last two identities force Q(B,B)=K. Consequently this very Q is also the homogeneous quadratic part of P_t, and its center is the same O, so P_s=P_t identically.

If K=0, (4) gives Δ/λ=2, a₀=1 and (5) gives B=A. The exact frame relations are

    W=U+Δ A,    q−p=Δ U+(Δ²/2)A.

In the (U,A) coordinates a,b at p the parabola is b=a²/2. Changing coordinates to the frame (W,B) at q writes a=Δ+a', b=Δ²/2+Δ a'+b', so a²−2b=a'²−2b'. Again P_s=P_t as polynomials. Hence for almost every defective pair of (2), the canonical osculating conics coincide.

## 3. Conversely common canonical conic implies the rank defect

Suppose P_s=P_t. Their quadratic-part determinant in the ambient frame is K(s)=K(t), since each affine frame has determinant 1. For K≠0 the common polynomial has homogeneous quadratic form Q and unique center O; A=K(O−p), B=K(O−q). The oriented area-one frame identities give V=−J Q A/K for its tangent V (check in the (V,A) frame and use that determinant-one coordinate transforms preserve the alternating form, or use Q A·V=0 and det(V,A)=1 directly). Hence

    U=J Q(p−O),   W=J Q(q−O),

and det(c,U+W)=c·Q(p+q−2O)=Q(q−O,q−O)−Q(p−O,p−O)=0.

For K=0 take p's area-one frame as coordinates with P_s=a²−2b. Then q=(r,r²/2). The frame (W,B) at q has Q(W,W)=1,Q(B,B)=0 (Q=diag(1,0)), and det(W,B)=1. Since the common polynomial in q's frame is also a'²−2b', its directional derivative along B at q is −2, forcing B=(0,1) (the equality Q(B,B)=0 already makes its first coordinate zero). Tangency and determinant then give W=(1,r). Now c=(r,r²/2), U=(1,0), so det(c,U+W)=r·r−(r²/2)·2=0. This direction works for all common-conic pairs, without any density or independent tangent assumption. Together with §2 it identifies (2) with P_s=P_t up to product-measure zero.

## 4. Conic atoms correspond exactly to positive-measure conic subsets

Push the probability measure μ forward by the continuous finite-dimensional coefficient map s↦P_s. The collision probability of two independent draws is the sum of squared masses of its atoms: integrate ν({y}) against ν(dy), or enumerate its at most countably many positive atoms (those above any fixed mass threshold form a finite set). Each atom polynomial is a nondegenerate conic with determinant −1, and any s in its preimage lies on the conic because P_s(x(s))=0.

We also show each actual nondegenerate conic C's positive intersection mass is exactly the mass of ONE canonical polynomial, including when its intersection with Γ has empty interior. Let g be its homogeneous-matrix-det−1 defining quadratic polynomial in plane coordinates. Such normalization exists uniquely for any given defining polynomial by scalar rescaling with the unique real cube root, and defining polynomials of the same nondegenerate conic are proportional (e.g. affine-canonical parametrization and comparison of the coefficients of the resulting univariate polynomial or Laurent polynomial; this is the elementary irreducible-conic property). Let T_C={s:g(x(s))=0}. At almost every s∈T_C the first three derivatives of g(x(s)) are zero: the function is C³, and iterate the one-dimensional density-point fact above. In the affine frame at s write

    g(p+a U+b A)=c₀+c₁a+c₂b+c₃a²+c₄ab+c₅b².

The value and first two derivatives give c₀=c₁=0 and 2c₃+c₂=0. The third derivative is 3 Hess_g(U,A)+∇g·A'=3c₄−K c₁, so c₄=0. To determine c₅ without assuming a fourth affine derivative, observe that the scalar function s↦Hess_g(U,A) is C¹ (Hessian of a fixed quadratic is constant, U C² and A C¹) and is zero on the full-measure subset of T_C just obtained. Thus its derivative is zero at almost every s of that subset. The derivative equals Hess_g(A,A)+Hess_g(U,A')=2c₅−2K c₃. Therefore c₅=K c₃, and g=c₃ P_s. Nondegeneracy gives c₃≠0; both homogeneous determinants are −1, so c₃³=1, c₃=1. Hence g=P_s at almost every intersection parameter, using no K derivative or claim about an open conic arc.

The affine arclength, Euclidean arclength, and μ are mutually absolutely continuous with bounded positive densities, so all these null-set conclusions hold for μ and μ×μ as well. Consequently the atom associated with g has exactly mass m_C=μ(Γ∩C). This establishes (1), countability, and the geometric characterization of the defective locus. In particular the theorem c4_global_analytic_little_o_final applies whenever no such positive atom exists and proves the asserted global little-o upper in that case.

## 5. Actual four-root obstruction on every conic (one-dimensional common shape index)

For the positive-atom branch, remove every sampled point not on one fixed conic C of positive μ mass. An actual palette for the full stock also serves all pairs in this subset, with the same shapes and their own ellipse parameters, so E(full)≥E(subset). We may further retain two separated small conic parameter intervals with positive masses, chosen on one smooth connected chart and, for a hyperbola, on one branch. Indeed any positive-measure intersection has nonatomic parameter distribution: on compact local windows the conic parameter is a smooth monotone coordinate of the oval around its nonisolated intersection points (their tangents agree by a shared-point secant limit). Choose windows where the derivative is bounded above and away from zero. Cover all but isolated intersection points by countably many such windows; some has positive mass, and the resulting bounded, atomless density on a bounded parameter interval can be split into two disjoint separated smaller intervals of positive mass. These windows can be chosen arbitrarily short by subdividing then splitting a positive-mass piece. After a fixed real invertible affine transformation of the plane, C has one of the standard forms below. SPD shape palettes are preserved by congruence of Q and adjustment of affine terms, in both directions. The pushforward retained law has bounded density in the chosen parameter charts (it need not be bounded below throughout the intervals).

For every pair having one actual guard strictly before and one strictly after each selected point in its local parameter order, with the two guard intervals disjoint, we derive a one-dimensional necessary shared-shape constraint. By the exact physical equal-boundary lemma of the base theorem, if any strict ellipse selector with SPD Q exists, there is a real quadratic f(z)=zᵀQz+b·z+c with f(p)=f(q)=0 and f(guard)>0 at all four guards (indeed for all outsiders). Restrict f to the parametrized conic, and if necessary multiply by a positive parameter factor. Each guard interval has positive endpoint values and contains a selected zero. If the selected zero has even multiplicity it already accounts for at least two zeros counted with multiplicity; if odd, a sign change and positive signs at both guards force at least one other zero on that interval by the intermediate value theorem. Thus at least two roots counted with multiplicity lie in each guard interval. In the following degree-four expressions these exhaust all four roots; this uses strict outsider inequalities to exclude the zero polynomial. When roots occur with multiplicity, the Vieta formulas remain valid. In particular each pair of roots in a given interval lies within its parameter width of the selected point.

A. **Parabola (t,t²).** The restricted f is a real quartic, leading coefficient Q₂₂>0 and cubic coefficient 2Q₁₂. Its root sum is −2Q₁₂/Q₂₂ regardless of the pair-specific affine terms. If all guard intervals lie within h of their medians in parameter t, it follows that

    |t_p+t_q + Q₁₂/Q₂₂| ≤ C h.                           (6)

(The exact error bound from the two additional roots is ≤h if each guard interval is within h of its median.) This constraint holds uniformly for ALL SPD, even nearly singular.

B. **Hyperbola (t,1/t), t>0 on one branch.** Multiply f by t², strictly positive. The resulting real quartic has leading coefficient Q₁₁>0 and constant Q₂₂>0. The product of its four positive roots is Q₂₂/Q₁₁. Use the parameter u=log t, whose derivative is bounded and nonzero in the chosen compact chart. The same two disjoint guard intervals in u correspond monotonically to t intervals, so the four-root argument still holds. Taking logarithms of Vieta gives

    |u_p+u_q − (1/2)log(Q₂₂/Q₁₁)| ≤ C h.                (7)

Again arbitrary SPD, no degeneracy exception. A negative-t branch can be mapped to the positive branch by a fixed sign reversal affine map.

C. **Circle (cos θ,sin θ) after affine ellipse normalization.** The restriction of f is a real trigonometric polynomial of order at most 2. Put z=e^(iθ). Its highest harmonic coefficient is

    B=(Q₁₁−Q₂₂)/4 − i Q₁₂/2,

and the opposite highest coefficient is conjugate B. Multiply the Laurent polynomial by z²; if B=0 it has at most two nonzero roots counted with multiplicity (degree one trig polynomial), so cannot satisfy the two disjoint guarded intervals (and cannot vanish identically because the guards are strict). Otherwise the resulting degree-four polynomial has leading coefficient B and constant conjugate B; the guarded roots on the unit circle account for exactly degree four. Their product is conjugate B/B. Thus 2(θ_p+θ_q) is within O(h) modulo 2π of arg(conjugate B/B), or

    θ_p+θ_q lies in a window of size C h in R/(πZ)
       fixed by Q.                                      (8)

This directly handles the round case and all SPD eccentricities. Choose the two compact parameter intervals sufficiently short so their unwrapped sum has spread <π/2 (constant margin against distinct sums wrapping onto each other); the projective parameter can then be treated by cyclic separation. No ellipse-center fitting assumption enters (6)–(8).

Thus for every type the actual physical palette has a necessary shared scalar index of the shape, and all guarded pairs with well-separated sums of their two local parameters require distinct shapes. In particular arbitrary free matrix shapes cannot evade the conic obstruction via the other matrix degree of freedom.

## 6. Positive-measure (possibly very irregular) conic support gives Θ(M) distinct guarded sums

Poissonize the original sampling with mean n/2 and retain only points on the chosen conic in the two parameter intervals. Split each into full common-origin cells of parameter width h=1/M, M=ceil(n^(6/5)); in circle case use fixed unwrapped chart. Each interval has Θ(M) cells, bounded individual μ-cell mass Ch and positive total retained μ mass bounded below by a fixed constant for all large M (at most O(h) mass lost at the endpoints). For each side choose the good cells with μ-cell mass≥c h for a sufficiently small fixed c>0: the other cells have total mass at most c times the bounded interval length, so good-cell total mass≥a fixed positive constant, and each≤Ch, yielding Θ(M) good cells on each side. This does not require any cell to lie entirely in the supporting subset, nor a density lower bound on its subintervals.

Declare a good cell active if it contains at least three retained points. Its independent Poisson activity probability lies between c' M^(-1/2) and C' M^(-1/2), since its mean Θ(nh) tends to zero and the third-count probability is Θ((nh)^3). Retain a middle point of three such points as an actual representative, and the other two as its guards; they lie in the same cell and remain actual outsiders for any cross pair. Additional points do not spoil the necessary four-root constraint. The two sides have disjoint parameter windows.

Let M_s be the number of deterministic representations of integer sum s=i+j by one good cell index from each interval, using unwrapped grid indices. There are O(M) possible sums, M_s≤CM, and Σ_s M_s=Θ(M²). For each fixed s, the cell pairs of its representations are disjoint as sets of endpoint cells on each side, since j=s−i. Thus joint activity events for those pairs are independent. The probability s has an active pair is at least

    1−(1−c'/M)^(M_s) ≥ c'' M_s/M,

using M_s≤CM. Let U count the hit sums. Then E U≥c M.

Concentrate U without assuming different sums independent. Replacing one independent Bernoulli indicator B_i by an independent copy B_i' changes U by at most |B_i−B_i'| times the number K_other of active cells on the opposite side. That count is independent of B_i,B_i' and has E K_other²≤C M, since its O(M) indicators have mean O(M^-1/2). Also E|B_i−B_i'|²≤C M^-1/2; Efron–Stein gives Var(U)≤C M^(3/2) by summing O(M) such cells. Hence U≥c M with probability tending to one.

For each hit sum choose one actual active cross pair. Its two endpoint parameters lie within O(h) of the selected cell-center sum s h plus a fixed offset common to all pairs. By (6),(7),(8) any shared SPD shape has a fixed scalar index and can serve only hit sums within a fixed O(h) window around that index (for circle, modulo π). Greedily thin hit-sum bins to have cyclic or linear distance exceeding a sufficiently large fixed integer; still retain Ω(M) bins since each conflicts with only O(1) others, with the chosen chart's positive wrap margin for circle. No common SPD shape can serve two of their selected actual pairs. This proves E(retained Poisson stock)≥c M with high probability.

Couple to fixed-size n original iid samples using one iid μ sequence and independent Poisson count of mean n/2. With probability tending to one, the count is ≤n. The retained stock is a subset of the first n draws, and physical palette inclusion monotonicity transfers the lower even though the additional points may obstruct some previously possible selectors (they cannot make the minimum smaller on a larger stock). Therefore E(P_n)≥c n^(6/5) with high probability. This implies all fixed positive moment lower bounds; the previous universal upper proves Θ(n^(6u/5)). The proof tests only genuine pairs of the actual retained stock, not a fictitious conforming set or a conic fitted approximately to a general curve.

## Consequences and remaining boundary

Combining §4 and the previous global little-o theorem proves the claimed dichotomy and exact rank-zero mass identity. A real-analytic nonellipse has no conic atom (if it agreed with a conic on positive measure, the defining analytic function on the connected curve would vanish identically; a compact positively curved closed oval cannot be a parabola or hyperbola). The result explains the earlier analytic leading-order phase as a special case of a broader geometric atomicity principle. It also extends the conic-patch obstruction from open elliptic arcs to arbitrary positive arclength subsets of any nondegenerate conic.

The remaining log factor in the no-atom branch is not resolved; neither is a leading coefficient in the atom branch, which may involve simultaneous coverage of several conic atoms by the same shape. C³ curves without the additional affine curvature regularity are not covered by the rank-defect identity; they still satisfy the earlier almost-everywhere-rank sufficient upper. No claim for zero curvature, non-comparable density, or an oval changing with n is made.

Dependencies: c4_positive_curvature_oval_power_final/proof.md (exact physical equal-boundary lemma, chord-rank geometry, universal upper); c4_global_analytic_little_o_final/proof.md (global first-rank-a.e. upper); c4_nonellipse_oval_loglog_lower_final/proof.md (lower power in the other branch).
