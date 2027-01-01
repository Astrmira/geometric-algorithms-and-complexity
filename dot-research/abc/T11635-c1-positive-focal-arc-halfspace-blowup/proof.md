# C1: focal-fiber null-span obstruction, balanced angular blow-up halfspace normal form, and a great-circle necessity conjecture

This explores the geometric mechanism behind the full-log positive focal tube (185) and osculating focal circle (187), while the finite-fiber conjecture remains open. It gives two rigorous obstructions to carrying those constructions into a positive **non-great-circle** focal curve, and an explicit analytic small-circle focal example outside the current upper/lower theorems. It then states a boldly stronger, independently falsifiable conjecture. No claim that the conjecture itself is proved.

## 1. Local positive rank-one focal arc setup

Scale radius to one and move a fixed genuinely focal data point to the origin. Let a regular analytic embedded center surface contain a regular analytic arc Γ(t) with actual inward normal \(n(\Gamma(t))=-\Gamma(t)\), \(|\Gamma(t)|=1\); this is an arc in the actual focal fiber \(c+n(c)=0\). Suppose its shape operator there has eigenvalue 1 along the fiber's tangent (as follows by differentiating the focal equation) and its other eigenvalue is strictly less than 1 at the anchor. Thus at the anchor the tangent sphere-power Hessian is PSD-singular of rank one. We work in a local C² (analytic available here) surface chart C(s,t) with \(C(0,t)=\Gamma(t)\), t arclength near 0 and the transverse derivative \(C_s(0,0)=e_s\) the unit tangent perpendicular to \(e_t=\Gamma'(0)\). Put \(e_n=\Gamma(0)\). The orthonormal frame (e_s,e_t,e_n) need not have prescribed orientation. Shrink the chart so the positive transverse coefficient is bounded away from zero near anchor.

Because the entire focal arc is genuine first-order sphere contact,
\[
 |C(0,t)|^2=1,\qquad
 \partial_s(|C(s,t)|^2-1)_{s=0}=2\Gamma(t)\cdot C_s(0,t)=0.
\]
Consequently \( |C(s,t)|^2-1=g(t)s²+o(s²)\) uniformly for t in a sufficiently small compact arc, where g(t) is continuous and \(g(0)=1-\kappa_s>0\). At the anchor s-derivative equals the unit transverse principal direction, so the latter identity follows directly from the tangent power Hessian \(2(I-S)\). No assumption that the surface is a tube is made.

The additional hypothesis in the following normal form is that Γ is not a great-circle arc. Then the scalar analytic function \(\Gamma(t)\cdot e_s\) is not identically zero near t=0, and its first nonzero Taylor jet has some finite order d≥2:
\[
                            \Gamma(t)\cdot e_s
                                       = a t^d+O(t^{d+1}),\qquad a\ne0.
                                                                    \tag{2}
\]
Indeed Γ(0) and Γ'(0) dot e_s are zero. If \(\Gamma\cdot e_s\) vanished identically, Γ would lie in the plane through origin orthogonal to e_s, hence in a great circle. Conversely any plane through origin containing the arc must be that plane, since it contains independent Γ(0) and Γ'(0). The analytic identity theorem implies that a non-great-circle analytic arc has linear span three even on every smaller nonempty open subarc. In (2) the usual nonzero geodesic curvature case is d=2 with \(a=\kappa_g/2\) (signed toward e_s).

## 2. Fixed angular interval: actual null-span obstruction at second order

Consider any finite bank of allowed centers \(C(qS,t)\) with q→0, and actual data \(p_q=qv+q²\omega+o(q²)\), with v,ω depending on the data label but not the query. This includes the leading displacement form of the positive tube lower 185. Here \(|C|²-1=O(q²)\), so exactly
\[
   |C(qS,t)-p_q|²-1
                       =-2q\,v\cdot\Gamma(t)+O(q²).
\]
Thus if the normalized power divided by q² is to have finite values across the whole specified angular bank for that label, it is necessary that v be orthogonal to every Γ(t) in that bank. In a genuine non-great-circle analytic focal arc one can pick three angular positions in any open subarc spanning R³; then this orthogonality forces v=0. In particular the direct second-order tube model with a nonzero varying first-order horizontal data displacement cannot be transferred to such an angular interval with the same normalization. A genuine great circle has the common null direction e_s, which is exactly the feature used in 185.

This is an obstruction to the specified limiting bank with finite normalized powers, not a theorem excluding banks where some comparisons deliberately diverge or where data use unrelated scales.

## 3. All balanced shrinking angular power scales give a three-feature halfspace limit

Now allow the angular chart coordinate to shrink with the horizontal scale. Fix a real exponent 0<α≤1 and use query centers
\[
                  C_q(S,T)=C(qS,q^\alpha T).
\]
For data label parameters (X,Y,Z) use actual site
\[
 p_q(X,Y,Z)=q^\beta X e_s+q^\gamma Y e_t+q² Z e_n,\quad
       \beta=\max\{1,2-d\alpha\},\quad\gamma=2-\alpha.               \tag{3}
\]
These exponents include the natural balance α=1/d, where both the nonplanar angular deviation of order d and the transverse center displacement affect the leading X score. They also include smaller angles (α>1/d) and larger angles (α<1/d, requiring smaller transverse data displacement to keep its angular term at finite scale). In every case β,γ≥1, β+dα≥2, γ+α=2, β+1≥2. All tested radii are exactly one.

For bounded (S,T,X,Y,Z) let \({\bf1}_{E}\) denote the indicator of an exponent equality E. Then the physical normalized power has the limit
\[
 \begin{aligned}
 q^{-2}(|C_q-p_q|²-1)
    \longrightarrow {}&
  g(0) S²
    -2X\big[{\bf1}_{\beta=1}S+a{\bf1}_{\beta+d\alpha=2}T^d\big]
    -2YT  \\
   &+{\bf1}_{\beta=1}X²+{\bf1}_{\gamma=1}Y²-2Z .                \tag{4}
 \end{aligned}
\]
Convergence is uniform on each fixed parameter compact. Here no extra query-dependent shift of p_q or radius is used.

Proof: the anchor identities in §1 give \(q^{-2}(|C_q|²-1)\to g(0)S²\) uniformly on bounded S,T. Taylor in s and equation (2) yield
\[
 \begin{aligned}
 e_s\cdot C(qS,q^\alpha T)
    &= a q^{d\alpha} T^d+O(q^{(d+1)\alpha})+q S(1+o(1)),\\
 e_t\cdot C(qS,q^\alpha T)
    &=q^\alpha T+O(q^{2\alpha})+q S\,o(1),\\
 e_n\cdot C(qS,q^\alpha T)&\to1.
 \end{aligned}
\]
For the second expression, the s term is qS o(1) because \(e_t\cdot C_s(0,0)=0\); even a bounded term would vanish after normalization if α<1, but the vanishing anchor coefficient matters at α=1. Uniformity follows from continuous chart derivatives on a compact neighborhood and bounded parameter sets. Multiply by their corresponding powers in (3) and divide by q²; the exponent equalities above give precisely the included terms in (4), with all others vanishing. The norm-squared term of p_q is diagonal in the orthonormal frame and contributes \(X²{\bf1}_{2\beta=2}+Y²{\bf1}_{2\gamma=2}\), the Z term vanishing. This proves (4).

The crucial geometric observation is that **every** limiting trace model in (4) is a halfspace system on actual data-label features in R³:
\[
          \Phi(X,Y,Z)=(X,Y,{\bf1}_{\beta=1}X²+
                               {\bf1}_{\gamma=1}Y²-2Z).
\]
The query cut is affine in Φ with coefficients
\[
        \left(-2[{\bf1}_{\beta=1}S+
                     a{\bf1}_{\beta+d\alpha=2}T^d],\ -2T,\ 1\right)
\]
and additive constant g(0)S². Thus the classical linear strong-net theorem for halfspaces in R³ applies to any finite stock of feature labels; the theorem needs no bound on their shapes or query coefficient magnitudes. Reference Har-Peled, Kaplan, Sharir, Smorodinsky, "Epsilon-nets for halfspaces revisited" (2009), also used in 177/178 for true center-sphere related halfspace reductions. Feature ties can be handled as repeated labels by perturbing finite strict trace representatives; alternatively use a weighted halfspace net theorem. In fact Φ is injective in the parameter triple because the third coordinate determines Z given X,Y.

Consequences:
- For any finite strict parameter incidence bank in this limiting model, choosing q sufficiently small preserves all actual power signs. Its minimum strong hitting size for those prescribed physical query balls is O(N/k), since the feature halfspace net transfers as original labels.
- More uniformly, fix bounded parameter sets for queries and labels and a positive normalized margin η. For sufficiently small q depending on their compact bounds and η but not on the number of labels, the same O(N/k) conclusion holds for actual query balls whose normalized **limiting robust interior** contains at least k labels with limiting power less than −η. Take a linear halfspace net for cuts with right-hand side shifted by −η; its selected label has actual power <0 by uniform convergence. This hits every such physical query center. The guarantee is not for arbitrary queries whose heavy depth may arise exclusively from an uncontrolled near-zero residual.
- The limiting model at α=1/d has \(gS²-2X(S+aT^d)-2YT+X²-2Z\). Compare to a planar true focal tube, where finite angular position can coexist with a nonzero null first-order v and an independent *two-dimensional* second-order normal vector, yielding four relevant label features (X,X²,ω₁,ω₂), allowing the full-log reduction. Here the balanced nonplanarity shrinks the normal displacement into one compensating scalar and the remaining three-feature system has a genuinely different linear bound.

These are strict-bank and fixed-positive-normalized-margin theorems in specified true physical rescalings. They do not exclude arbitrary multiscale stocks exploiting many successive vanishing leading coefficients, other data scalings, or query parameters escaping compact normalized scales. They are evidence for, not a proof of, the conjecture in §5.

## 4. Explicit compact real-analytic positive small-circle focal fiber, exact curvature and bank control

Choose a fixed \(a_0\in(0,1)\), e.g. 3/5, \(R_0=\sqrt{1-a_0²}\), and small λ>0. On a sufficiently small open interval about x=a₀ take
\[
          R(x)=\sqrt{1-x²}+\lambda(x-a_0)^2,\qquad
                  C(x,\phi)=(x,R(x)\cos\phi,R(x)\sin\phi).
\]
Use any small compact angular and x chart rectangle with analytic extensions. As in 187 the signed inward unit normal is \(n=(R',-\cos\phi,-\sin\phi)/\sqrt{1+R'^2}\), and the orthogonal principal curvatures are
\[
          \kappa_x=-R''/(1+R'^2)^{3/2},\qquad
          \kappa_\phi=1/(R\sqrt{1+R'^2}).
\]
At x=a₀ the value and first derivative of R agree with the sphere, so n=−C and its true radius-one inward focal image equals the origin. The angular curvature is exactly one, while
\(\kappa_x=1-2\lambda R_0^3<1\) and is positive for small λ. Its strict inequality and positivity persist near a₀. Differentiate \(D(x)=R(x)\sqrt{1+R'(x)^2}\): the original sphere term equals 1 identically, and at a₀ the extra second derivative 2λ contributes \(2\lambda R_0² R'(a_0)=-2\lambda a_0 R_0\ne0\), with the extra value and first derivative zero. Thus the angular curvature equals one only at x=a₀ on a suitably small interval. There are no opposite normal focal contacts since both curvatures stay positive. This is a **single positive nonumbilic focal circle** with genuine PSD rank-one tangent power, but the circle is in the plane x=a₀, not through the origin. Its linear span is R³ on any angular interval. No great-circle focal arc is present anywhere on this compact chart.

At \(\phi=0\) its intrinsic fiber arclength t=R₀φ has e_n=(a₀,R₀,0), e_s=(R₀,−a₀,0), e_t=(0,0,1). Direct differentiation gives \(\Gamma''(0)=-e_n+(a_0/R_0)e_s\), hence d=2 and \(a=a_0/(2R_0)>0\) in (2). The positive coefficient g=2λ R₀³. This explicit analytic surface satisfies neither the safe-sign upper of 191 nor the osculating great-circle tube lower of 185/187. In the balanced blowup t∼√q, its actual powers are governed by the three-feature halfspace model just proved.

Native exact rational controls use a rational sphere circle parametrization through (a₀,R₀)=(3/5,4/5), define the added radial term λ(x−a₀)² on those precise rational coordinates, and use rational angular circle parametrization with the appropriate tangent derivative. They test the true radius-one power for actual data and centers for α=1/4,1/2,3/4,1, at two or more scales q which are perfect fourth powers, against the exact halfspace limit. There is no floating point geometry or approximate surface replacement.

## 5. Independent discovery conjecture: null-span geometry of tame focal hardness

**Great-circle focal necessity conjecture.** Let Σ be a fixed compact real-analytic (or, only as a separate generalization, sufficiently regular tame definable) center surface with one fixed actual ball radius r. If its worst-case physical finite-stock strong-net size attains a positive full-log order \(\Omega(R\ln R)\) along thresholds with k large enough that this is nontrivial, then some actual focal point should have a nonumbilic positive PSD-singular focal fiber containing a nontrivial arc of a great circle on its focal sphere of radius r. Equivalently at that fiber there is a nonzero ambient vector annihilating the whole local family c−p of radius directions, while transverse tangent curvature supplies a positive rank-one power contact.

This is substantially stronger than the earlier finite-fiber conjecture. It predicts sublog not only at isolated PSD-singular contacts and positive focal curves with finite fibers, but also for positive-dimensional **non-great-circle** focal fibers such as the genuine analytic small-distance circle in §4. The old regular positive tube and analytic osculating great circle satisfy the necessary geometric pattern, the negative tube is excluded by the transverse sign (191), and a sphere's wholly umbilic focal contact is excluded by the required rank one. The conjecture is necessity only: it leaves open whether any great-circle rank-one fiber suffices, or whether specific transverse second-order osculating-tube structure is also required for full log. Smooth non-tame counterexamples from 187/190 do not satisfy its analytic/tame hypothesis.

Why this could be a structural rather than technical condition: the true radius power contains a first-order data displacement linearly paired with the focal sphere directions. A common ambient null direction is what permits a genuine independent horizontal first-order displacement across an unshrunk angular bank. Without it, the two natural compensating strategies above yield either the null-span obstruction or a three-dimensional halfspace limit, rather than the four-feature ordinary sphere geometry capable of logarithmic nets. This links focal geometry, projective feature rank and multiscale combinatorics. A counterexample on the explicit small-circle surface would be especially revealing, because it would need an additional multiscale mechanism beyond these local strict-sign models. It would refute the proposed necessary null-span structure without simply taking a wild nontame curve or an already known tube.

**No evidence threshold is required for this conjecture.** The proved contents of §2–4 are deliberately scoped local obstructions and a real exact normal form, and §5 is a speculative global structural principle. The unresolved finite-fiber question is not being renamed as a theorem, and the conjecture might well fail through isolated or higher-order residual focal singularities not represented by these blowups.
