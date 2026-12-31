# C1: Nonanalytic channel surface area laws inherit sublogarithmic ball strong nets

This extends packet 113's generic ridge-free smooth theorem into the complementary **locally identically Dupin** principal-direction case. At the same time it includes genuine canal/channel surfaces of arbitrary smooth parameter dependence; no analytic coordinates, o-minimal definability, or numerical circle approximations are used. The new exact fact is that the homogeneous curvature-sphere parameters force each such principal leaf to be a circle/line even through zero principal curvature, and this yields finite clipping switches plus a disconjugate two-dimensional valley ODE.

## 1. Statement

Let X:D→R³ be a fixed regular injective C³ curvature-line chart on a neighborhood of a compact nondegenerate parameter rectangle, with distinct principal curvatures K_x,K_y everywhere. For each of the two directions i independently assume either
\[
 \partial_i K_i\equiv0\quad\text{on the neighborhood (a channel direction),}
 \qquad\text{or}\qquad
 \inf_D |\partial_i K_i|>0. \tag{1}
\]
For any fixed probability μ=X_*(f dx dy) absolutely continuous in the chart, with arbitrary integrable density, the leading logarithmic strong-net coefficients of actual unrestricted open/closed Euclidean 3D balls both vanish, in the deterministic measure and iid all-prefix/all-threshold senses of packet 113 equation (1). The quantitative O_{ε,κ}(R[1+ln ln(4+R)])+CεRln(2+R)+o(R) bounds there also carry over, with their original threshold conditions (R=N/k, k≥κ ln N for iid).

The same holds for arbitrary area-density laws on a countable union of these charts, by the mass truncation/mixture argument in 113. E.g. a C⁵ nonumbilic smooth channel surface (one self-principal derivative identically zero) with other principal derivative nonzero almost everywhere relative to the law, or also locally identically zero on an open region, satisfies this result. The chart formulation is primary; regularity of principal coordinates is as in 113. A positive area set of ridge zeros that is not in any such local identity region is **not** handled by this theorem.

Use the normalized true ball power F, its exact mixed identity F_xy=Γ_x F_x+Γ_y F_y, the negative-curvature grid anchor and near-stationary macro localization from 113. We only need to extend its positive-transverse geometric proxy. If the remaining horizontal direction is ridge-free, all that proof already applies. It therefore suffices to handle a macro with F_yy≥λ>0 and the horizontal channel identity ∂_x K_x=0. Interchange coordinates for the other case.

## 2. Homogeneous curvature-sphere pencil gives exact circles or lines

Write K=K_x, L=K_y, n the chosen unit normal. Since K_x derivative in x is identically zero, K depends only on y throughout the rectangular chart. The Weingarten identity n_x=−K X_x implies
\[
 U(y)=KX+n,\qquad V(y)=K|X|^2+2n\cdot X \tag{2}
\]
are independent of x. Indeed both x derivatives cancel exactly. These coefficients, defined by any fixed x section of the chart, are continuously differentiable in y. For every x on the corresponding principal leaf,
\[
 S_y(X):=K|X|^2-2U\cdot X+V=0.
\]
Here the subscript y denotes the sphere's pencil index. Differentiate the identity in the chart's y coordinate; its gradient in X is −2n, so the contribution from X_y vanishes. Thus the same leaf also satisfies
\[
 T_y(X):=K'|X|^2-2U'\cdot X+V'=0. \tag{3}
\]
At any point of the leaf, U'=K'X+(K−L)X_y by n_y=−L X_y. Consequently
\[
 \nabla_X S_y=-2n,
 \qquad \nabla_X T_y=2(L-K)X_y. \tag{4}
\]
These are linearly independent and nonzero because the surface is nonumbilic and regular. Any two such equations (each coefficient of the squared Euclidean norm a scalar) intersect where their gradients independent along a circle or straight line. To see this explicitly, if both quadratic coefficients are zero, (4) gives two nonparallel planes. Otherwise eliminate the quadratic term by a nontrivial linear combination; its plane is nontrivial since independent gradients rule out cancellation of the whole equation. Intersect that plane with the remaining genuine sphere, whose equation can have a positive circle radius because the intersection has a regular point with independent normals. This includes the case K=0,K'≠0 and the case K=K'=0 without singular normalization. Thus a whole fixed-y connected regular leaf in the chart is a parametrized arc of a genuine circle/line in physical 3D, not merely a second-order approximation.

Let s be arclength along x increasing, E=X_x/|X_x|, H=X_y/|X_y|. With the chosen n the curvature-line Darboux equations are
\[
 E_s=k_g H+K n,\qquad H_s=-k_g E,\qquad n_s=-K E, \tag{5}
\]
where k_g is signed geodesic curvature in this frame (orientation choices are included in its sign). The total curvature of a regular circular arc or straight segment is constant along the leaf. Since K is constant there, k_g² is constant, and by continuity k_g itself is constant (including zero). Both K,k_g are uniformly bounded on our compact regular chart from its derivatives. These quantities can vary arbitrarily smoothly across y; no uniform bound on the complexity of that variation is needed.

## 3. Finite boundary clipping switches from constant leaf dynamics

Fix the normalized actual power F=a|X|²−2b·X+d and a horizontal leaf y=y_b. Introduce scalar components
\[
 u=(aX-b)\cdot E,\quad v=(aX-b)\cdot H,\quad w=(aX-b)\cdot n .
\]
In arclength, (5) gives the exact equations
\[
 u_s=a+k_g v+K w,\quad v_s=-k_g u,\quad w_s=-K u,
 \qquad u_{ss}=-(k_g^2+K^2) u. \tag{6}
\]
The horizontal/vertical power derivatives have signs of u,v respectively (positive coordinate lengths multiply them). On a sufficiently short macro width in the x coordinate, its arclength length is uniformly short since the chart coordinate speed is bounded above. If u is not identically zero, (6) implies at most one zero along a leaf for such intervals: for frequency nonzero, zeros of a nontrivial sinusoid are separated by π/sqrt(k_g²+K²), uniformly bounded below; at frequency zero u is linear. If u≡0, v is constant. If k_g=0, v is also constant. Otherwise v_s=−k_g u and the preceding zero bound shows v is strictly monotone on at most two intervals, so at most two zeros unless identically zero. In particular on any arbitrarily further clipped horizontal interval, the sign distribution of F_y(x,y_b) has a uniformly bounded count of intervals and isolated zero rows; it may instead be identically zero on that entire interval. This remains true simultaneously for both vertical boundary values y_b of any clipping rectangle, as all constants are uniform over leaves.

Now F_yy≥λ on a macro I×J. The clipped minimizer m(x) is interior precisely when F_y(x,y_−)<0<F_y(x,y_+); otherwise it is the corresponding endpoint as determined by monotonicity in y, with equality assigned to that endpoint. Split x into the bounded number of intervals where both boundary derivative signs/identities are fixed, plus finitely many zero rows. Thus the clipping mode has a uniformly finite count on channel macros. This argument uses actual derivative signs, so no analyticity or assumption on a parameter-selected clipping curve is involved.

On a boundary-minimizer interval the envelope g(x)=F(x,y_b) is an actual restricted power on this leaf. It is monotone on a uniformly bounded number of pieces, since its arclength derivative equals 2u. It may be identically constant. Also its relative Markov bound
\[
 \sup_I |g_x|\le C\|g\|_{\infty,I}/|I| \tag{7}
\]
holds uniformly on all intervals, including arbitrarily short clipping intervals. In arclength (6) gives g_{sss}=−(k_g²+K²)g_s with bounded coefficient. For completeness, rescale an arclength interval of length ℓ to [0,1] and divide g by |g_0|+ℓ|g'_0|+ℓ²|g''_0|, with derivatives in s. The scaled jet vector of order two obeys a linear homogeneous system with bounded coefficients and initial jet norm normalized to one. Gronwall bounds the vector and equicontinuity (the third derivative controlled by scaled first derivative). If the scaled function sup norm could tend to zero, subsequential limiting first and second derivatives would then vanish by integration, contradicting its normalized initial jet. This proves the relative derivative bound; if the jet denominator is zero, g is identically zero and the bound is trivial. Transfer back to x using both positive uniform lower and upper coordinate speed bounds. Thus (7) needs no finite-order expansion of the y dependence of this leaf family.

## 4. Interior minimum: two-state valley disconjugacy and relative Markov

On an interval where m(x) is interior, write g(x)=F(x,m(x)), Y=g'=F_x, and
\[
 t(x)=(b-aX(x,m(x)))\cdot n(x,m(x)),\quad
 Z(x)=a-t(x)K(x,m(x)).
\]
As in 113, m'=-Γ_x Y/F_yy and the tangential decomposition of F_xx gives F_xx=2G_x Z+A F_x+B F_y for fixed bounded chart coefficients A,B. Here F_y=0, so
\[
 Y'=2G_x Z+C(x)Y, \qquad
 C=A-\frac{\Gamma_x^2}{F_{yy}}Y. \tag{8}
\]
For fixed coordinates t_x=K F_x/2 and t_y=L F_y/2. Along the interior branch, total dt/dx=K Y/2. Also total dK/dx=K_y^{\rm der} m', since ∂_xK=0 (K_y^{der} denotes the y derivative of this same curvature, not the other principal curvature L). Therefore
\[
 Z'=D(x)Y,\qquad
 D=-K^2/2+t(\partial_y K)\frac{\Gamma_x}{F_{yy}}. \tag{9}
\]
All coefficients are uniformly bounded, and G_x has a positive uniform lower bound. This is a homogeneous linear system for (Y,Z) with coefficients fixed along the selected actual solution. No bound on derivatives of C,D is needed.

Choose the macro width sufficiently short, uniformly. If Y has a zero x_0 on that interval, either Z(x_0)=0, in which case uniqueness for this bounded-coefficient homogeneous system forces both identically zero, or Z(x_0)≠0. In the latter case the vector starts at (0,Z(x_0)). Gronwall in either direction bounds its deviation from that vector over length δ by (exp(C_1δ)−1)|Z(x_0)| after a harmless norm constant. For sufficiently small δ, Z keeps its strictly nonzero sign throughout the branch interval. The positive integrating factor for (8) then makes the weighted Y derivative have that sign, so Y has no second zero. Thus an interior envelope g is constant or has at most two monotonic pieces on such a branch interval. If constant, m'=0, and in particular any identically zero minimum for a closed ball lies on a fixed horizontal level rather than an arbitrary curved null graph.

There is also a uniform relative Markov bound (7) on every subinterval of any such interior branch. Let ℓ be the x-length, x_0 the left endpoint, S=|g(x_0)|+ℓ|Y(x_0)|+ℓ²|Z(x_0)| (use continuous boundary limits if needed). If S=0 the system implies g≡0. Otherwise scale s=(x−x_0)/ℓ and U=g/S,V=ℓY/S,W=ℓ²Z/S. Then
\[
 U'=V,\qquad V'=\ell C V+2G_x W,\qquad W'=\ell^2 D V.
\]
Primes here denote s derivatives. All three are uniformly bounded equi-Lipschitz after Gronwall, initially normalized so |U_0|+|V_0|+|W_0|=1. If U→0 uniformly along a sequence, the bounded equicontinuous V must tend subsequentially to zero (by integrating U'=V). Then W'→0 uniformly almost everywhere by its equation; W tends subsequentially to a constant. Integrate the V equation and use G_x bounded below: a nonzero limiting constant of W would force a nonzero signed integral of 2G_x W on [0,1], impossible since V→0 and the ℓC V term tends to zero. Therefore W→0, contradicting the normalization. So \|U\|_∞ is bounded below by a fixed positive constant, yielding (7). This analysis uses exact normalized spherical dynamics, not a generic finite-dimensional supremum bound for arbitrary smooth functions.

## 5. Physical rectangle proxy and transfer

Combine the finite clipping mode count of section 3, the bounded monotonic decomposition and (7) on boundary/interior modes, and the finite isolated rows. On each mode split into the bounded number of nonzero-depth components where g<0. If a mode's minimum is identically zero, an open ball has no trace there; a closed ball contains only the fixed boundary level or the fixed horizontal interior level from m'=0. This is a single degenerate axis rectangle, handled by the sample transfer. If g is constant negative, the same estimates below apply without any monotonic complexity.

On each positive-depth component K_0 with D_*=max(-g), these bounds give TV(g)≤C D_* and −g≥D_*/2 on a fixed fraction of K_0, exactly the two consequences of 113 sections 3–4. The two-sided comparative width constraints (113 section 5) now apply verbatim, including arbitrary vertical clippings: the exact width is comparable to min(|J|,d/(p+sqrt d)), with p=|F_y at m|. The derivative controls |m'|≤C|g'|, |p'|≤C(|g'|+p) still hold by (2) of 113's mixed identity, so (8)–(10) there yield a relative area fraction c independent of any final rectangular refinement. The vertical mixed identity integration of 113 (11) also applies unchanged, giving |F_x at an actual root|≤C(|g'|+d) and thereby bounded endpoint total variation relative to the vertical span for each fixed final macro. Inner rectangle approximation and finite outer error rectangle cover follow from packet 73 section 2. Every proxy is a subset of an actual trace; all omitted labels (including isolated and degenerate rows) are contained in the stated finite outer cover. Constants for rectangle counts may depend on the final macro size and proxy accuracy, while c is uniform before refinement.

The negative Hessian inward cell and gradient anchors of 113 section 6 do not require any ridge assumption. Any missed good hit has positive nondegenerate transverse Hessian on an adequately small macro by nonumbilicity. Its horizontal direction either obeys the ridge-free condition handled by 113 or the channel identity just handled. The proxy-independent measure/empirical transfer of packet 73 therefore yields the theorem. This includes true query-selected sample traces with arbitrary smooth nonanalytic dependence in the channel family and arbitrary density law. There is no assertion for a pointwise vanishing principal derivative lacking an open identity neighborhood: the exact circle and valley ODE steps require identity ∂_xK≡0 on the relevant chart.

## 6. Independent exact physical controls

The frozen replay uses degree-three rational Taylor jets on ordinary torus channels, genuine off-axis inverted torus channels, and ordinary circular cylinders with line leaves. In eighteen leaf banks with 90 real rational chart locations it verifies the homogeneous curvature-sphere parameters and derivative parameters are constant along each fixed leaf, the two genuine quadratic/linear equations, both independent gradient formulas, and the constant signed geodesic curvature. In particular ten sites have exactly K=0 and K'≠0 on circular leaves (plane intersecting a genuine sphere), while thirty have K=K'=0 on straight leaves (two transverse planes). Thus zero curvature is not approached merely as a limit. Fifty other sites have nonzero curvature. The physical Darboux frame and arclength cubic ODE are checked for 180 actual spherical powers. Another 180 actual ball centers are chosen with F_y=0 and strictly positive F_yy, verifying the exact interior Y',Z' equations at their local stationary branches, with nonzero horizontal derivative. These are independent local arithmetic controls; uniform interval and asymptotic conclusions derive from the proofs above, not from numerical verification.
