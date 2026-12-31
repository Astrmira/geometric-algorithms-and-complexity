# Classification of locally bi-Lipschitz stable limits of exact finite axis-ellipse lifts to ordinary three-dimensional balls

This is a new geometric classification, not a general finite-stock obstruction. The result needs exact representation of the entire local ellipse family on each finite stock and a locally bi-Lipschitz limiting chart. Neither the arbitrary unstable lift problem nor the vanishing-fraction approximation problem is covered.

## 1. The result

Let \(U\subset\mathbb R^2\) be a connected nonempty open set. Let finite parameter stocks \(P_n\subset U\) become locally dense, and let \(X_n:P_n\to\mathbb R^3\) be injective actual physical maps. Assume every genuine positive-definite axis-parallel ellipse with compact closure in U has its exact finite trace realized on P_n by an actual ordinary 3D Euclidean ball, for all n. Use consistent open or closed conventions. Suppose the maps converge locally uniformly on their labels to a continuous, locally bi-Lipschitz mapping \(X:U\to\mathbb R^3\), in the sense of (2) in 139; assume X is globally injective as in that result.

Then \(X(U)\) lies in a single plane. In rigid orthonormal coordinates Y on that plane, X has the following form:
\[
                  Y(x,y)=\mathcal M(\sqrt{\lambda}\,x,\sqrt{\mu}\,y),
                   \qquad \lambda,\mu>0,                           \tag{1}
\]
with a single planar similarity or a single similarity after planar inversion about a pole outside the axis-scaled domain. Similarities may include reflection. Equivalently \(\mathcal M\) is a planar Möbius or anti-Möbius transformation of the extended plane with no pole on that domain. In particular Y is locally smooth regardless of the initially only bi-Lipschitz hypothesis. The constants are not uniquely normalized: simultaneous scaling of λ,μ can be absorbed in the Möbius transformation.

Conversely every chart of form (1) into a fixed physical plane can occur as the local uniform limit of exact actual finite ball-trace realizations on any sequence of finite stocks, including arbitrary locally dense ones. No uniform bound on the radii of the approximating balls is promised; indeed 140 requires radius escape on some open ellipse subfamily.

Thus within this metric-stable exact setting the planar limit need not be affine, but it cannot be an arbitrary planar homeomorphism or elastic distortion. Axis anisotropy followed by conformal/anticonformal fractional geometry completely describes the limiting shape.

## 2. Initial reductions and residual normalization

For the necessity direction we may replace P_n by generic locally dense substocks as in the addendum to 140. These have no five dependent source feature rows \((1,x,y,y^2,x^2)\), inherit exact entire finite trace correspondence and all local convergence and limit regularity. This avoids any genericity hypothesis on the original stocks. In the proof below P_n denotes the generic subsequence of substocks.

By 139, every nonempty open subset of U contains an open patch on a sphere or a plane. By the locally bi-Lipschitz rank-two differentiability and aspect-orientation argument of 140, the spherical case is impossible. Hence the union of planar patches is dense open. We first classify the coordinate map on any such planar patch, and only then prove that all patches share a common plane.

Choose a closed source disk K with positive radius and closure in a planar patch V⊂U. Use fixed physical rigid coordinates so that on K the limit is \(X(p)=(Y(p),0)\) with \(Y:K\to\mathbb R^2\) a continuous locally bi-Lipschitz planar chart. Write the actual maps \(X_n(p)=(Y_n(p),z_n(p))\), and define actual four-row vectors
\[
             L_n(p)=(1,Y_{n,1}(p),Y_{n,2}(p), |X_n(p)|^2),\qquad
             L(p)=(1,Y_1(p),Y_2(p), |Y(p)|^2).
\]
Here the square in the fourth coordinate of L_n includes the actual normal height z_n. These vectors converge uniformly on P_n∩K to L. Since Y is an injective continuous planar map on the open V, invariance of domain gives that L spans R⁴ on every nonempty open subset of V.

Choose four fixed points in int K whose L-values are independent, and four corresponding actual reference labels approaching them for each large n. For large n their L_n rows are independent. Fit the unique linear functional \(\ell_n\) on R⁴ so that \(\ell_n L_n\) interpolates the actual heights \(z_n\) on those four reference labels. Since the heights tend to zero locally uniformly and the reference matrices converge to an invertible matrix, \(\ell_n\to0\). Put
\[
             t_n=\max_{p\in P_n\cap K}|z_n(p)-\ell_n L_n(p)|,\qquad
             h_n(p)=\big(z_n(p)-\ell_n L_n(p)\big)/t_n .             \tag{2}
\]
Then \(t_n\to0\), and \(t_n>0\) for all sufficiently large n. Indeed take four actual labels approaching four roles of a small genuine axis ellipse strictly inside int K with independent source four-row evaluations, and a fifth actual label in K outside its limiting boundary. Genericity and 137 supply their true reconstructed sphere with all strict off-boundary signs, implying the five augmented actual rows \((1,X_n,|X_n|^2)\) are independent. If \(t_n=0\) then on all P_n∩K the height is a linear functional of L_n, making every such matrix have rank at most four, contradiction.

Thus h_n is well-defined, \(|h_n|\le1\), vanishes at four actual reference labels, and attains absolute value one at an actual label. The five-coordinate vectors \(G'_n=(L_n,h_n)\) are obtained from the original actual lifted vectors \((1,Y_{n,1},Y_{n,2},z_n,|X_n|^2)\) by an invertible real linear coordinate change (swap the last two coordinates, then subtract \(\ell_n L_n\) and divide the last coordinate by positive t_n). Its determinant has sign minus, independent of n. This change need not have bounded condition number.

## 3. Source orientation gives a uniform interpolation inequality

We prove asymptotic equicontinuity of h_n on P_n∩K. This is the key new compactness step, since a priori the relative-height normalization (2) may magnify arbitrarily irregular residuals.

Fix any \(p_0\in K\), including a point on its boundary. Choose a genuine axis ellipse through p_0, compact in U, with an open angular arc in int K. At an interior p_0 take a small circle through p_0 inside K; at a boundary p_0 choose a small circle crossing the disk boundary transversely there (a circle through p_0 with center slightly shifted along a direction neither tangent nor normal as needed has a nonempty inside angular arc). Require its tangent at p_0 not tangent to \(\partial K\) in the boundary case.

Set \(B(p)=(1,x,y,y^2)\). The four B-coordinate functions restricted to any angular open arc of a genuine axis ellipse span R⁴: parametrizing by x=h+a cosθ, y=k+b sinθ, a,b>0 gives independent trigonometric terms \(1,\cos\theta,\sin\theta,\cos(2\theta)\). If a nonzero linear combination vanished on an arc it would be the zero trigonometric polynomial. Consequently one can select three distinct other boundary points on the inside arc so together with p_0 the B-rows are independent (choose each successively outside the previous proper row span). This condition is open in these three points. In tiny disjoint open neighborhoods of the three other boundary points, strictly inside K, choose one source point per neighborhood whose L-values along with \(L(p_0)\) are independent. This is possible by the local full L-span property. The four actual chosen real points, including p_0, still have independent B rows and fit a genuine nearby ellipse \(E_0\), by the normalized source interpolation system. Its tangent at p_0 remains transverse to \(\partial K\) if needed.

We can vary the ellipse through p_0 slightly to rotate its gradient normal at p_0 in either direction. Explicitly normalize its x² coefficient to one, vary the linear coefficients \(D x+E y\), and adjust the constant to preserve the boundary condition at p_0. These are genuine nearby axis ellipses with smooth coefficient-dependent centers and semiaxes. Their gradients at p_0 change by arbitrary small vectors, and positives, nondegeneracy and compact containment persist. Choose two such ellipses \(E^+,E^-\) whose gradients span a narrow positive angular wedge, so for a fixed open cone of vectors \(\mathcal C\) around one of the common approximate tangent directions, the two gradient dot products have strictly opposite signs with a fixed margin in absolute value proportional to the vector length (narrow the cone if necessary). For the boundary case use the approximate tangent direction pointing inward to K; transversality ensures a fixed inward dot product. Follow the three inside anchor points on the respective nearby ellipses continuously using fixed angular parameters. All six selected anchors stay in their three interior role neighborhoods. Make the changes sufficiently small that every role-wise mixture of their nearby three anchor choices and any p in a small neighborhood W of p_0 still fits a genuine compact ellipse. All their source B and planar L determinants stay nonzero with the respective same signs.

For each large n fix actual anchor representatives near these six specified points (they may coincide across the same role, which is harmless). They are in int K. For each actual p∈P_n∩W∩K, fit the exact source ellipses \(E_n^\pm(p)\) through p and the respective three actual anchors. They are genuine, and have no extra actual boundary label because of genericity. Their source B row matrices and the actual L_n row matrices are uniformly invertible with bounded inverse and respectively same determinant signs; this holds uniformly for all such p by choosing W small, using continuity of L and uniform convergence on K. The actual quads for the two ellipses are connected by three single-role changes, all admissible. Thus the orientation sign \(e_n\) from 138 is the same for their two quads (with p fixed). There is no need for e_n to be constant as p or n changes.

Denote by \(f_n^\pm\) the linear functional on L_n uniquely interpolating h_n on the respective four actual labels forming these quads. Because |h_n|≤1 and the L_n matrices have uniformly bounded inverses, the coefficient norms of \(f_n^\pm\) are bounded by one constant. Let q be any other actual label near p in W∩K. Append q to a quad I in its chosen role order. Subtracting the fitted h functional from the last column of the augmented \(G'_n\) determinant gives
\[
       \det[G'_n(I),G'_n(q)]
          =\det[L_n(I)]\big(h_n(q)-f_I(L_n(q))\big).
\]
The analogous source augmented determinant, with last column x², is
\[
       \det[(B,x^2)(I),(B,x^2)(q)]
          =\det[B(I)]\,Q_I(q),
\]
where \(Q_I\) is the normalized fitted source ellipse power, negative inside. The five-row determinant sign ratio for the original physical coordinates is \(e_n(I)\) by 137–138; the sign-change from the invertible \(G'_n\) coordinate transformation is minus. Hence
\[
 \operatorname{sgn}\big(h_n(q)-f_I(L_n(q))\big)
    =-e_n(I)\operatorname{sgn}\big(\det B(I)/\det L_n(I)\big)
                   \operatorname{sgn} Q_I(q).                    \tag{3}
\]
All actual labels in this formula are distinct whenever q≠p and q stays in W disjoint from the other anchor role neighborhoods. In particular (3) is valid for both interpolators. Its multiplier before source sign is the same for the two quads with p fixed, because of their connected orientation component and same B/L determinant signs.

For p,q sufficiently near p_0 with q−p in a smaller closed angular cone inside \(\mathcal C\), and q≠p, the source powers \(Q_{E_n^+(p)}(q)\) and \(Q_{E_n^-(p)}(q)\) have opposite signs. In detail, the normalized fitted coefficients and hence gradients at p converge uniformly near the respective chosen E± gradients at p_0 as W is shrunk and n grows; the angular margin gives opposite linear terms of magnitude at least c|q−p|. Both powers vanish at p, have uniformly bounded Hessians, and their quadratic remainder is ≤C|q−p|². The signs are therefore retained for small W. Equation (3) brackets h_n(q) between \(f_n^+(L_n(q))\) and \(f_n^-(L_n(q))\), possibly with the order reversed. Both interpolators take value h_n(p) at L_n(p), so the uniform norm bounds give
\[
                 |h_n(q)-h_n(p)|
                        \le C_0\,|L_n(q)-L_n(p)|                   \tag{4}
\]
for all such directed pairs in this cone. Equality p=q is trivial. This bound is independent of the magnitude t_n in (2) and uses the full finite ellipse sign correspondence essentially.

## 4. From directed cone bounds to continuous normalized-height limits

Let \(\delta_n=\sup_{p\in K}\min_{q\in P_n\cap K}|p-q|+1/n\); it tends to zero. Indeed approximate all K points by source points in int K (dense in K), then use a finite net of interior points and local density to ensure nearby actual labels inside K. Let \(\omega_L\) be a uniform continuity modulus of L over K, and \(b_n=\sup_{p\in P_n\cap K}|L_n(p)-L(p)|\to0\).

The directed cone bound (4) near p_0 implies a local bound for **every** nearby actual p,q. Pick a fixed unit vector v well inside its smaller cone, chosen inward to K if p_0 is on \(\partial K\). For \(\Delta=|q-p|+\delta_n>0\) take
\(r_0=p+A\Delta v\), where A is a sufficiently large fixed constant. For p,q sufficiently near p_0, and n large, r_0 lies in W∩K. In the interior case this follows by reducing the neighborhood of p_0 and taking n large. In the boundary case, if c_K is the disk center, transversality and inward choice give \((p-c_K)\cdot v\le-\rho<0\) near p_0. Since \(|p-c_K|\) is at most the disk radius, expansion of \(|p-c_K+A\Delta v|^2\) shows r_0∈K whenever AΔ is small. The nearby W containment follows likewise. Choose an actual r∈P_n∩K within δ_n of r_0. Increasing A if necessary, both r−p and r−q lie in the retained angular cone (their differences from AΔv have norm at most 2Δ), and have lengths at most (A+2)Δ. They are nonzero, in W, and sufficiently short to apply (4); δ_n≤Δ and large A give positive lower length too.

Applying (4) to p→r and q→r, using uniform convergence of L_n, gives
\[
        |h_n(q)-h_n(p)|\le
                 2C_0\big(\omega_L((A+2)\Delta)+2b_n\big).        \tag{5}
\]
At each p_0 there is a neighborhood with this bound. A finite cover of compact K by smaller such neighborhoods and a Lebesgue number show that the whole sequence on its moving finite sets is asymptotically equicontinuous: for any ε>0 there are θ>0 and n₀ so every pair of actual labels in P_n∩K of source distance≤θ has height residual difference≤ε for all n≥n₀.

We give the compactness consequence explicitly. Pick a countable dense subset of K, for each point a sequence of actual labels approaching it, and use the bounded height values to take a diagonal subsequence converging at all these selected labels. The asymptotic equicontinuity just established transfers a uniform continuity modulus to these limiting values, giving a unique continuous extension h to K. Using finite dense test point nets at any fixed accuracy, compare every actual label to a representative of a nearby dense point and then to its limiting value. The same equicontinuity and continuity of h show
\[
                     \sup_{p\in P_n\cap K}|h_n(p)-h(p)|\to0         \tag{6}
\]
along the chosen subsequence. In particular no hidden normalization loss occurs even when a maximum lies near the boundary of K: select a further subsequence of actual maximizers with |h_n|=1 converging to some p_*∈K; (6) and continuity give |h(p_*)|=1. The four reference labels converge to their independent L-row positions and h vanishes at each, again by (6). Therefore h cannot be a single linear functional of L on all K. The five-coordinate limit \(G'=(L,h)\) has rank five on K.

## 5. No open patch loses the fifth residual rank

We now prove every nonempty open subpatch of int K has full G'-span R⁵, a stronger property than the global survival just obtained.

Suppose otherwise. Since L has rank four over each open patch, on some nonempty open W⊂int K one has \(h(p)=f(L(p))\) for a fixed linear functional f. Choose a point p_0 in this W at which Y is differentiable of rank two, possible by its locally bi-Lipschitz property and Rademacher. Translate its parameter and physical Y origins to zero for determinant computations (the associated column operations on B and L preserve determinant ratios). Write tangent-coordinate derivative columns \(d_x,d_y\in \mathbb R^2\), independent, and \(g_{xx}=|d_x|^2>0,\ g_{yy}=|d_y|^2>0\).

For four cardinal points \((a\varepsilon,0),(0,b\varepsilon),(-a\varepsilon,0),(0,-b\varepsilon)\), precisely as in 140 the source B determinant is nonzero with absolute value \(4ab^3\varepsilon^4\). In the L determinant, the derivative of Y supplies the leading tangent-coordinate columns and its squared norm supplies the exact second-order column \(|Y(\xi)|^2=|D\xi|^2+o(|\xi|^2)\). Subtracting the constant a²g_xx from the leading scaled last column gives
\[
    \lim_{\varepsilon\downarrow0}
       \frac{\det[L(\text{these points})]}
            {\det[B(\text{these points})]}
       =\det[d_x,d_y]\frac{b^2g_{yy}-a^2g_{xx}}{b^2}.             \tag{7}
\]
Thus with b=1 and 0<a_-<sqrt(g_yy/g_xx)<a_+, the ratios at the two endpoint aspect choices have opposite nonzero signs for one sufficiently small fixed ε>0. Both ellipses and the continuous aspect path between them are wholly inside W. As in 140, approximate endpoint and finitely many intermediate role quads by actual labels and connect the actual endpoints by an admissible single-role swap chain. All their fitted actual-source ellipses lie in U, each endpoint converges in coefficients to its genuine limiting ellipse \(E_-,E_+\), and their e_n factors agree because of the chain. At the endpoints L_n determinants remain nonzero and their B/L determinant ratio signs are opposite by (7) and convergence.

Fit h_n linearly on L_n at each of these two endpoint quads; both interpolator coefficient vectors converge to f, since their four limiting boundary L-rows are independent and h=fL on W. For any \(p\in K\) outside both **closed** limiting ellipses, choose actual labels in P_n∩K approaching p (possible even at the disk boundary). Their source powers for the two fitted ellipses are strictly positive for all sufficiently large n. Equation (3) shows their two residuals relative to the two respective interpolators have opposite signs, because e_n is common and their B/L factors opposite. Their product is ≤0 for every sufficiently large n. But by (6) and L_n convergence both residuals converge to the same \(h(p)-f(L(p))\). Thus its square is ≤0, so it vanishes. For any point of K in or on either of the limiting ellipses the same equality already holds, because their entire compact closures lie in W. Hence h=fL on all K, contradicting the four reference zeros and the nonzero maximum. This proves the claimed full open-patch G'-span.

## 6. Weak incidence gives local projective normal form and identifies the metric chart

For every genuine compactly contained ellipse E in int K, the actual witness ball powers are linear functionals of \((1,X_n,|X_n|^2)\). Rewrite each as a linear functional of the invertibly transformed \(G'_n=(L_n,h_n)\), with no assumption on coefficient signs after transformation. Normalize each coefficient vector to norm one (positive rescaling, so inside≤0 and outside≥0). For each fixed E take a convergent coefficient subsequence. Nonzero limiting coefficient vectors, local uniform convergence (6), and density give weak signs on every inside point and exterior point exactly as in 139. Continuity gives boundary zeros. No restriction of the resulting functional to a nonempty open patch vanishes identically, by §5.

The weak dual synthetic proof of 139 and 135 now applies to the feature chart \(G'\): its needed facts are precisely continuity, full span on every open subpatch, and linear independence of any three distinct G'-vectors. The latter follows from the four-coordinate subvector L and strict convexity of the paraboloid over the injective planar Y: three distinct planar points, if noncollinear, already have independent affine rows; if collinear, their coordinate along the line and its strict quadratic give three independent rows. Thus four independent feature boundary rows give a unique projective dual map, injective by weak signs and local full span. Real ellipse pencils through four common points give line preservation on an open cone; the synthetic planarity and simplex argument of 135 gives a local invertible projective linear correspondence, without differentiability of h. We recall that the proof of 139 section 2 used exactly these facts for weak separators, not the specific Lorentz relation that was used only at its final contradiction.

This argument can be made around every p_0 in int K, not just on an unspecified open subset. Choose a small ellipse through p_0 and three other boundary role neighborhoods in int K, with independent source four-row B-values. Using full G'-span on each neighborhood select three perturbations whose G' rows together with G'(p_0) are independent; their fitted genuine ellipse still has p_0 on its boundary. Around its parameter q_0 the four moving boundary rows give the continuous injective dual map in an affine homogeneous coefficient chart (normalize any coefficient nonzero at q_0). The cone and all-local-line preservation parts of 135 work on a parameter ball about q_0. In its final simplex step choose a source simplex containing q_0 in its interior: first choose vertices with q_0 strictly interior and affinely independent, then perturb the vertices in small disjoint neighborhoods so their images are independent too, possible since the continuous injective dual map has open image by invariance of domain. These perturbations preserve strict source interior. Its projectivity therefore holds on an open parameter neighborhood of q_0. The collar dual incidence argument gives an invertible matrix M with
\[
                       G'(p)\ \sim\ M\phi(p),
                 \qquad \phi=(1,x,y,x^2,y^2),                     \tag{8}
\]
on a source neighborhood of p_0. Indeed at each p near p_0 the ellipses through p in the projective parameter neighborhood contain a nonempty relatively open subset of the four-dimensional homogeneous annihilator \(\phi(p)^\perp\) after affine normalization (adjust constant coefficient to keep p on the boundary). Their homogeneous span is that annihilator. Boundary zeros for the dual map identify the single annihilator of its images as the ray in (8), with the transpose inverse incorporated in the notation M. No global projective hypothesis of the finite lifts is assumed.

Use homogeneous coordinate indices 0,1,2,3,4 on G'=(1,Y_1,Y_2,|Y|²,h). They satisfy the exact quadratic identity \(Q_0(G')=G'_0G'_3-(G'_1)^2-(G'_2)^2=0\). The quadratic Q₀ has rank four and inertia one positive, three negative, one zero. Pull back by M in (8). The only homogeneous quadratic identities on φ over an open source set are, by the independent polynomial monomial calculation of 134,
\[
          Q_0(Mz)=\lambda(z_0z_3-z_1^2)
                    +\mu(z_0z_4-z_2^2).                          \tag{9}
\]
This pencil has an off-diagonal rank-two block of opposite signs and two entries -λ,-μ. Congruence by invertible M preserves Q₀'s rank and inertia; hence both λ,μ must be **strictly positive**. Define the invertible canonical change
\[
        Cz=(z_0,\sqrt\lambda z_1,\sqrt\mu z_2,\lambda z_3+\mu z_4,
                              \mu z_3-\lambda z_4).
\]
Its pullback of Q₀ is exactly the right hand side of (9). Thus \(T=M C^{-1}\) is an invertible linear isometry of the rank-four form Q₀. It preserves the one-dimensional radical spanned by the last coordinate. In block form its first four-coordinate rows have last entry zero, and their four-by-four block A is an isometry of the nonsingular Lorentz form \(Q_4(z)=z_0z_3-z_1^2-z_2^2\).

Put \(u=(\sqrt\lambda x,\sqrt\mu y)\) and \(V(u)=(1,u_1,u_2,|u|^2)\). From (8) the planar coordinate part obeys
\[
                           V(Y(p))\ \sim\ A V(u).                 \tag{10}
\]
Let \(d(u)=a+b\cdot u+c|u|^2\) be the first coordinate of A V(u). It is nonzero on this source neighborhood by (10). Because A preserves the Lorentz form, its first row is a null covector for the dual form, yielding \(4ac=|b|^2\). For clarity the symmetric matrix of Q₄ has entry 1/2 in the 03 and 30 positions and -1 on the two middle diagonal entries; its inverse has 2 in the 03 and 30 positions and -1 on those diagonal entries. A preserving Q₄ preserves the inverse form on its row covectors, proving the displayed relation. If c=0, then b=0, a≠0, so d is constant. If c≠0, then \(d(u)=c|u-u_0|^2\) with \(u_0=-b/(2c)\), a pole outside the neighborhood.

The Lorentz bilinear pairing on homogeneous null vectors satisfies
\(\langle V(u),V(v)\rangle_{Q_4}=|u-v|^2/2\). Dehomogenizing (10) with its actual first coordinate d gives for any two points of the neighborhood
\[
                   |Y(u)-Y(v)|^2
                         =\frac{|u-v|^2}{d(u)d(v)}.               \tag{11}
\]
If d is constant this is simply equality of distances up to a fixed positive factor, giving a Euclidean similarity (possibly reflected). If d=c|u-u_0|², use the exact inversion distance identity
\[
    \left|\frac{u-u_0}{|u-u_0|^2}
             -\frac{v-u_0}{|v-u_0|^2}\right|^2
             =\frac{|u-v|^2}{|u-u_0|^2|v-u_0|^2}.
\]
Then (11) gives a similarity after that inversion. To see the similarity statement without any regularity theorem, choose three noncollinear reference points in the respective open planar source (or inverted source) neighborhood: their distance data give a unique compatible similarity including possible reflection. Every other image is uniquely specified by its distances to the three noncollinear image references, so must be the same similarity. This proves the local form (1) on a neighborhood of every p_0∈int K. As the compact disk K within the planar patch was arbitrary, it holds everywhere on that patch.

## 7. Propagation: global planar carrier and one axis-Möbius formula

On overlapping local planar neighborhoods (1) gives the same ratio λ/μ, because differentiating the explicit local similarity/inversion formulas yields orthogonal source derivative columns of squared norm ratio \(\lambda/\mu\). Indeed inversion's derivative is a scalar times an orthogonal reflection. The actual derivatives of their common map coincide on the overlap; a locally constant ratio is constant on a connected planar patch. After this common axis scaling, each local formula is a planar similarity or inversion-similarity with rational coordinate functions, and two such formulas coinciding on an open set are the same rational map by cross-multiplication and polynomial identity. This propagates one single formula across any connected planar patch. A pole cannot lie in a patch on which the resulting map is continuous, because a nonconstant inversion-similarity diverges as its pole is approached and open source neighborhoods exist there.

We now rule out more than one planar carrier. Fix any p_0∈U and a source ball \(B(p_0,r)\) with \(\overline{B(p_0,4r)}\subset U\). Suppose two open planar patches meeting the smaller ball have different physical planes. Choose one parameter point in each such intersection. If the two patches overlap, the planes already coincide by injectivity, local map openness within either plane, and the fact distinct planes intersect in dimension≤1; so assume the chosen points are distinct. The source circle having their segment as a diameter has center within B(p_0,r), radius≤r and compact closure within the larger source ball. Its boundary passes through the two chosen points in the respective open planar neighborhoods. Make a sufficiently small axis-ellipse coefficient perturbation of this circle so that its boundary still has a nonempty angular open arc in both neighborhoods, stays compactly in U, and its aspect ratio avoids the at most two exceptional ratios making it a circle after the respective local axis scalings from (1). Shrink the chosen neighborhoods if necessary to use just their local formulas. This is possible since the semiaxes and center vary continuously, the two arc-membership conditions are open, and the finite forbidden aspect ratios do not exhaust any interval.

After each local axis scaling, that genuine ellipse arc is not contained in a circle or a straight line: substituting the ellipse's angular parametrization into any circle equation has nonzero cos(2θ) coefficient for unequal semiaxes, and no line equation vanishes on an open angular arc. A planar Möbius/anti-Möbius similarity/inversion maps generalized circles (circles and lines) to generalized circles, with the same property for its inverse, as follows directly by substituting the inversion formula in a circle/line power. Hence neither actual limiting physical arc in its plane is contained in a circle or line. Its four-coordinate planar lifts \(L\) span all R⁴ there: a nonzero linear functional on L would give exactly a circle, a line, or a nonzero constant vanishing on that arc, all impossible. Thus in each plane choose four independent lifted boundary rows.

For that fixed source ellipse take the original actual witness balls on the finite stocks. Their normalized homogeneous coefficients have a nonzero convergent subsequence as in 139; the resulting weak separator of actual limiting X vanishes on **all** source boundary points. In particular it annihilates the four independent boundary rows in each physical plane. On a fixed physical plane, its lifted rows \((1,X,|X|^2)\) span dimension four, and their annihilator consists exactly of multiples of that plane's affine linear equation with zero quadratic coefficient: in rigid plane coordinates this follows since \(1,Y_1,Y_2,|Y|^2\) are independent functions. The two distinct planes thus have disjoint nonzero annihilator rays, impossible for the same nonzero weak separator. This contradiction shows that all open planar patches meeting the smaller source ball share one plane.

By the dense-open planar-patch conclusion of 140 and continuity, the entire smaller ball maps into that common plane. Every source point has such a ball. Overlapping source balls have the same plane by injectivity and open planar mapping. Since U is connected, the entire image is in a single physical plane. The local classification from §6 now holds everywhere on U, and the overlap/connectedness propagation described above yields one global ratio λ/μ and one Möbius/anti-Möbius map (up to the common scalar normalization). If its pole lay in the axis-scaled domain, divergence from nearby points would contradict continuity. This proves necessity.

## 8. Converse: actual thin three-dimensional lifts realize every such limit

Let a target limit have form (1). First apply the positive axis scaling, and, if there is an inversion, translate scaled source coordinates so its pole is the origin. Axis ellipses remain axis ellipses under these changes. In these new parameter coordinates (u,v) choose the actual thin 3D lift
\[
                             Z_t(u,v)=(u,v,t v^2),\qquad t>0.
\]
For each finite label stock P, there are only finitely many traces realized by the allowed compactly contained ellipses. For each trace choose one ellipse representative and strictify its boundary labels, if necessary: in the open convention shrink its semiaxes by a sufficiently small common factor, preserving all finite strict interior hits and making all others strict exterior; in the closed convention enlarge slightly, preserving all finite strict exterior misses while making boundary hits strictly inside. Compact containment and genuineness persist. This includes empty or full stock traces with the same perturbation reasoning. The normalized strict source powers have shape
\[
                          q(u,v)=u^2+C v^2+D u+E v+F,\quad C>0.
\]
There is an **actual normalized sphere power** on R³ of the form
\[
                   P_t(U,V,W)=U^2+V^2+W^2+D U+E V
                                      +(C-1)W/t+F.
\]
Its true radius squared is \((D^2+E^2+(C-1)^2/t^2)/4-F\), positive because the underlying ellipse is genuine:
if C=1 this is the positive circle-radius²; if C≠1 it is positive for sufficiently small t. On the actual lift its values are exactly \(q(u,v)+t^2v^4\). There are finitely many representatives and finitely many label evaluations, with strict margins, so one sufficiently small t>0 keeps all trace signs, with all genuine sphere radii. Along any stock sequence choose such t_n≤1/n. The actual lifted sites remain distinct and converge locally uniformly on labels to the planar coordinates (u,v,0).

If the requested planar limit includes inversion about the translated origin, that point is strictly outside every compactly contained representative ellipse because the pole is outside the parameter domain. Thus \(q(0,0)=F>0\) for each representative. The true sphere power at the 3D inversion origin is exactly F, so the actual ball excludes it strictly. Apply actual 3D inversion \(I(Z)=Z/|Z|^2\) to all finite sites; no site is the origin by the pole assumption. Every such actual ball maps to an actual ball with the same oriented interior/exterior membership. Indeed substituting Z=W/|W|² into \(|Z-c|^2-r^2<0\) and multiplying by \(|W|^2>0\) gives
\[
                1-2c\cdot W+(|c|^2-r^2)|W|^2<0 .
\]
The leading coefficient is strictly positive, and the normalized new radius squared is \(r^2/(|c|^2-r^2)^2>0\). Closed membership is handled by the same substitution. The inverted physical limits are precisely the desired planar inversion, locally uniformly away from the pole on each compact source subset. Finally a rigid embedding of the target plane and the prescribed planar similarity extend to an ordinary 3D similarity, preserving all actual ball traces, and complete the converse.

This sufficiency does not claim globally uniformly bounded metric distortion on an unbounded domain or one approaching the pole. On every compact subset separated from the pole, thin lifts and inversion converge to the locally bi-Lipschitz target with uniform local metric bounds if desired, by the exact inversion distance identity.

## 9. Scope, provenance, and check

The exact finite boundary interpolation and orientation inputs are 137–138, the weak dual and local projective machinery is 135/139, the initial planar/spherical degeneration and spherical exclusion are 139–140, and generic thinning is the addendum to 140. The new steps are the residual normalization compactness derived from finite orientation inequalities (not an assumed smooth height expansion), the aspect argument ruling out local residual rank loss, the Lorentz rank-four classification and the two-patch common-plane propagation. The converse uses the known type of strict thin physical lift and ordinary inversion, not a new existence claim for all finite stocks.

The independent native controls check the exact oriented interpolation residual identities for actual thin physical points and mixed admissible quads, including after positive rescaling and subtracting a fitted height functional; they check true Lorentz/inversion maps and exact physical trace powers before and after 3D inversion. They illustrate key finite algebraic inputs and actual examples of the allowed stable limits. The classification itself is the proof above; no finite replay asserts all possible sequences or eliminates approximation counterexamples.