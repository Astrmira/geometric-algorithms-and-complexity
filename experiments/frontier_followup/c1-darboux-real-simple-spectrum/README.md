# C1: the real simple-spectrum Darboux chambers

Let b=(1,p₁,p₂,p₃,||p||²) and let L be the symmetric matrix of the relation ||b_spatial||²−b₀b₄. Suppose N rational Cartesian sites of bit budget ≤N^C satisfy bᵀA b=0 for some real symmetric A for which L⁻¹A has **five distinct real eigenvalues**. Then for all balls

    Σ_{k=1}^N τ_k = O_C(N H²/J^(1/64)),    H=ceil(log₂(2N)), J=log₂(2H).

Here τ_k is minimum strong-net size on the labels at threshold k. The constant is uniform as any eigenvalue gaps collapse and eigenframes diverge. This covers smooth equations outside the [common inversion reduction](../c1-darboux-rank-obstructions/README.md), including its example. This theorem does **not** assume all Lorentz pencils have real spectrum. A conjugate pair is a separate problem.

## 1. The chambers and the scalar function space

The distinct real eigenvectors are mutually L-orthogonal, hence none is null by nondegeneracy of L. In a normalized eigenbasis write the coordinates as ξ_i, ordered by λ₁<⋯<λ₅, and let σ_i=1 except σ_k=−1 on the unique timelike index k. Then

    Σ σ_i ξ_i² = Σ σ_i λ_i ξ_i² = 0.

In particular k is interior by the weighted mean identity. The homogeneous data are used only up to a positive scaling. Every lifted linear test becomes a linear test in ξ. For all sites one may choose a common real change of coordinates and ordered eigenvalues of bounded algebraic degree and polynomial bit height: require the change invertible and carrying L to the displayed form, and impose the two equalities on each label with that same change. Apply [rational §4](../c1-uniform-rational-meridians/README.md); it need not give the originally supplied equation. All subsequent algebraic sample coordinates and dyadic scalings have the same height control. No height assumption is used on query coefficients.

Let R(z)=Σ_i σ_i ξ_i² Π_{j≠i}(z−λ_j). The two equalities give degree at most two. Its quadratic coefficient is Σ_i σ_i ξ_i²(λ_i−λ_k)²>0. For all nonzero components the signs at the five nodes are +,−,+,−,+ with the k-th sign flipped. Thus for k=2 the roots lie in [λ₃,λ₄], [λ₄,λ₅]; for k=3 they lie in [λ₁,λ₂], [λ₄,λ₅]; reversing and negating eigenvalues handles k=4. The endpoints are included by continuity: after normalization ξ_k²=1, the weights of the other four coordinates form a convex slice of the simplex of mean λ_k with a strictly positive point. Mix toward it and take square roots. The leading coefficient remains positive, including at zero components.

Write the roots u,v. Choose j=1 for k=2, j=3 for k=3. Neither root can equal λ_j, so ξ_j≠0. Divide the test by |ξ_j| and assign signs per orthant. Under the projective change z↦−1/(z−λ_j), one coordinate becomes constant and each of the other four is a fixed multiple of the square root of the absolute product of its new node's distances to the two transformed roots. Indeed evaluating R at λ_i gives the product times a fixed factor, and

    |λ_i−u| / |λ_j−u| = |λ_i−λ_j| · |−1/(λ_i−λ_j)+1/(u−λ_j)|.

This change of spectral parameter is not a point-dependent change of the tests.

Write φ_h=√((1+h x)(1−h y)). The following are the resulting two normal forms.

* **Adjacent (k=2).** The four finite nodes are l<a<b<c, the roots in [a,b],[b,c]. Let B=b−a, A=c−b. Take the nonnegative root distances from b and divide by min(A,B); call the distance on the shorter interval x, the other y. Thus 0≤x≤1, 0≤y≤1/p, p=min(A,B)/max(A,B). The span is

      1, √(xy), φ_{−1}, φ_p, φ_g,
      g=−h if B≤A, or g=h p if B>A, where h=B/(b−l)∈(0,1).

* **Disjoint (k=3).** The four finite nodes are l<a<b<c, roots in [l,a],[b,c]. Reflect the line if necessary so c−b≤a−l. Use x=(right root−a)/(c−a), y=(a−left root)/(c−a). Put B=(b−a)/(c−a), D=(a−l)/(c−a)≥1−B. Thus B≤x≤1, 0≤y≤D. The span is

      1, √(xy), √((x−B)(y+B)), φ_{−1}, φ_{1/D}.

Every basis satisfies F_xy=(F_x+F_y)/(2(x+y)) on the interior. We use three mechanisms already proved: the compact analytic box and angular dominance rules of [triaxial §2](../c1-uniform-triaxial-ellipsoids/README.md), and the reciprocal pole-choice lemma of [two-sheet §2](../c1-uniform-two-sheet-hyperboloids/README.md). In all compact chart statements below, independent x=x(s), y=y(t) give coefficients y'/(2(x+y)), x'/(2(x+y)). When Y=1/√y and G=YF, the mixed equation is

    G_xY = (xY G_x + (Y²/2) G_Y − (Y/2) G)/(1+xY²).

A signed radical is taken as its nonnegative local parameter, extending analytically through zero in that parameter. A recurring rule is the following: a term C(w)√(z²+u²) for small u≥0 can be used when all other terms in z are regular and |C(w)| is comparable to a test-dependent constant over the transverse interval. For z≤u rescale z=uξ; for z≥u use √(z²+u²)=z+u²/(√(z²+u²)+z) and the pole-choice lemma. We refer to this as the paired-root rule. If u=0 the formula is just z. If u is bounded away from zero after normalization the term is ordinary analytic. When two axes need this rule, the required uniformity is one axis at a time with the other fixed.

## 2. Adjacent chamber

**Corner.** For W=x+y small and Δ=x−y, expand

    φ_h = 1+hΔ/2 − h²W²/8 + h³Δ W²/16 + O(W⁴).

Use successive divided differences of orders 0,1,2,3 on the nodes 0,−1,p,g, and the separate √(xy). The coefficients of the resulting basis are unrestricted. Divided differences of order j kill lower powers and send h^j to 1. Errors remain uniform even for coalescing nodes: for orders ≤3 differentiate the analytic remainder in h up to three times and use the divided-difference mean value formula. This holds for one angular derivative as well. Hence for x=r² cos²θ, y=r² sin²θ the orders 0,2,4,6 have exactly the templates of triaxial §3, with a constant, frequency-two sinusoid, constant and cosine, respectively, up to O(r²) in C¹ after normalization. Apply its angular rule and its scaled boxes x=ρ²s²,y=ρ²t² away from s=t=0 on the exceptional annuli. All h lie in [−1,1]; these boxes need no gap restriction.

**Bounded remainder.** For x+y bounded below and y bounded above use s=√x or √(1−x) on the two half intervals. Use t=√y when py≤1/2 and t=√(1−py) otherwise (then p bounded below). The only new possible issue is φ_g. For g=−h near h=1 and x near 1 its x factor is √h √(s²+(1−h)/h), with transverse factor √(1+hy) bounded above and below. For g=hp near h=1 and py near 1 the y factor is √h √(t²+(1−h)/h), with transverse factor √(1+hpx). Apply the paired-root rule. The mixed coefficients stay regular across these substitutions.

**Long region.** Fix a sufficiently small absolute dyadic η and take √p≤Y=1/√y≤η. Use G=YF with basis

    Y, √x, √(1−x)√(1+Y²), Ψ_p, Ψ_g,       Ψ_j=√(1+jx)√(Y²−j).

Set m=max(p,|g|)>0. On Y≥K√m for a sufficiently large fixed K, take divided differences at 0,p,g of Ψ_j (Ψ₀=Y). In the variable z=j/Y² write Ψ_j=Y√((1+zxY²)(1−z)). The order-one difference times −2 and order-two difference times −8 have the form

    Y^(−1)(1−xY²+O(K^(−2))),    Y^(−3)((1+xY²)²+O(K^(−2))).

Indeed the linear and quadratic Taylor coefficients in z are −(1−xY²)/2 and −(1+xY²)²/8, and first and second divided differences of the remaining terms cost O(K^(−2)). The same bounds hold for one derivative at x=sin²θ in θ. Thus we have exactly the long-region dominance rule of triaxial §4 with exponents 1,−1,−3,0 and the two angular terms at order zero. On its boundedly many exceptional annuli Y=ρt, 1/2≤t≤1, all |j|/ρ²≤1/K². After rescaling Ψ_j=ρ√(1+jx)√(t²−j/ρ²), so all terms are compact analytic in the half-interval x charts and in t. The displayed G equation has bounded coefficients after scaling (the coefficient of G_x and the zero-order coefficient acquire factors ρ).

It remains to handle Y≤K√m **without charging every dyadic annulus**.

* If g=hp, then m=p. Use t=√(Y²/p−1)≤K. Thus Ψ_p=√p √(1+px)t, Ψ_g=√p √(1+hpx)√(t²+1−h), and Y=√p √(1+t²). Apply the paired-root rule to Ψ_g with its uniformly comparable x multiplier. The change Y(t) has bounded first derivative.
* If g=−h, use t=√((Y²−p)/m)≤K, a=p/m and b=h/m, max(a,b)=1. The basis becomes

      √m √(t²+a),   √x,   √(1−x)√(1+p+mt²),
      √m √(1+px)t,   √m √(1−hx)√(t²+a+b).

  Here a+b≥1. Only √(t²+a) may need the t paired-root rule, with a constant coefficient. In x the sole extra problem is √(1−hx) near h=x=1, again treated by that rule since √(t²+a+b) is uniformly comparable to one. For the mixed equation after substitution the relevant quantities are Y²=p+mt² and Y Y'=mt. In particular the coefficients of G_x,G_t,G become xmt, (p+mt²)/2, −mt/2 divided by 1+x(p+mt²). This avoids differentiating the moving branch at a shrinking scale.

Both cases use constantly many chart groups and the two-axis version of the pole lemma when necessary.

## 3. Disjoint chamber

For B≥1/2 use x=B+(1−B)sin²θ with the rational half-angle parameter; otherwise use z=√(x−B) at x≤3/4 and z=√(1−x) above 3/4. In the latter regime √x=√(z²+B) on the first chart. Its transverse multiplier will be checked below.

**Corner.** Write δ=√B. The corner R≤η in the positive coordinates U,V of [one-sheet §2](../c1-uniform-one-sheet-hyperboloids/README.md) requires B≤η² and hence D≥1−η². Relative to one-sheet (1) only the linear x−y term is replaced by φ_{1/D}. The exact expression

    T=2D(φ_{1/D}−1) = (x−y) − (x+y)²/[2D(φ_{1/D}+1+(x−y)/(2D))]

therefore replaces that term, while Q from one-sheet §2 must also be replaced to avoid a hidden use of x−y. Use

    Q'=128 [1−T/2−φ_{−1}].

Then Q'=Q + 32(x+y)²/[D(φ_{1/D}+1+(x−y)/(2D))]. In particular Q' differs from Q by a positive multiple of the same leading quartic, with uniformly controlled derivatives. More explicitly Q'/(1+1/D) has leading term (U²+V²)²(1+w)² with relative error O(R²) including both logarithmic derivatives, w=B²/(UV)². Also 4(T−B) equals (U²−V²)(1−w)+O(R⁴), using one-sheet §2, and the error has the same bound after R∂_R,Z∂_Z, where Z=min(U,V). Absorb signs after swapping U,V.

Consequently the proof in one-sheet §§3–4 applies unchanged in its estimates: on ε≤Z/R≤1 the radial orders are 0,2,4 with the same C¹ templates up to errors made arbitrarily small by choosing η small and K large. On Z/R≤ε the five monomials after dividing by R have relative errors and logarithmic derivatives as small as required in one-sheet (4); the additive O(R⁴) in the degree-two block is relative O(R²) here. The split at the two-sided angular minimum and the monotone inverse arms use only those bounds. On the exceptional R-annuli and R≤Kδ use the exact same small boxes of one-sheet §5: the additional φ_{1/D} is analytic there with 1/D bounded and y small. No quotient by a small D occurs on this corner.

**Bounded remainder.** Here y is bounded above, x+y bounded below by a fixed positive constant. For y≤D/2 take t=√y when D≥1/4, otherwise t=√(y/D). For y≥D/2 take t=√(1−y/D) (then D bounded above). In the small-D chart B≥1−D, so √(y+B) and √x are regular; use the separated radical φ_{1/D}=D^(−1/2)√(D+x)√(1−y/D), extracting its scalar factor. In the small-B case near x=0, √x uses the paired-root rule with multiplier √y bounded below. Near y=0 and B small the same holds for √(y+B) in t with multiplier √(x−B). These two issues cannot occur together outside the corner. More precisely one may restrict the latter use to B sufficiently small compared with the fixed bound on x+y; otherwise these radicals are already regular. The independent substitutions and (3) of triaxial §1–2 give uniformly bounded mixed coefficients.

**Long region.** For y≥η^(−2) put Y=1/√y and t=√(Y²−1/D). The basis of G=YF becomes

    √(t²+1/D),   √x,   √(x−B)√(1+B(t²+1/D)),
    √(1−x)√(1+t²+1/D),   √(1+x/D)t.

The first entry permits the t paired-root rule, and √x has constant multiplier on its z chart. The remaining factors are regular after scalar extraction in the x charts. Again the G equation is regular in t by Y Y'=t and Y²=t²+1/D. No division by a shrinking inter-interval gap is needed.

## 4. Assembly

For each ordinary chart compactify the stated parameter ranges, extracting scalar factors into the query coefficients. In particular in a bounded y chart with D large use 1/D, while D small is treated explicitly. After an independent axis substitution in the G equation, say x=x(s),Y=Y(t), the coefficient of G_s is Y' xY/(1+xY²), that of G_t is x'Y²/[2(1+xY²)] and the last is −x'Y Y'/[2(1+xY²)]. The coefficients and required first derivatives are bounded in each indicated chart, including the secondary z=uξ substitutions of the paired-root rule. Use a finite cover by sufficiently small boxes on the regular parameter neighborhoods. The paired singular factors are handled one axis at a time as in two-sheet §2; a transverse coefficient may be arbitrarily large in the ordinary analytic span. Constant scalar factors extracted from radicals need not be bounded below since test coefficients are free.

Use [umbilic §3](../c1-umbilic-and-regular-quadrics/README.md) to pack occupied groups into translated parameter rectangles, with affine normalization of any unbounded reciprocal sample lists and their pieces after clipping to the assigned sampled hull. Algebraic heights in §1 control all required log spreads. Uniform semialgebraic complexity gives bounded crossing counts. The [127](../../../notes/127_axis_ellipse_scales.md)–[128](../../../notes/128_separated_polynomial_scales.md) estimates therefore apply once per fixed coordinate choice. Global angular charges integrate to O(N H J). Per query, only boundedly many exceptional annuli and remaining pieces are needed. Thus constant threshold rescaling and returning the original labels prove the claim.
