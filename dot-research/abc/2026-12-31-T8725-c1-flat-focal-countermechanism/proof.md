# C1: A smooth nonumbilic fat-Cantor cylinder with positive infinite-flat focal mass and infinitely oscillatory true ball traces

This is a concrete countermechanism to several overstrong interpretations of the smooth focal mass inverse. It is **not** a counterexample to the general fixed-law rectifiability conjecture or a proof of a free-ball full-log lower bound. The law has all its mass on genuine infinitely flat focal contacts, is not a countably analytic rectifiable area law, and typical actual focal balls have infinitely many separated positive-mass components. Yet the entire family of its finite-radius focal witnesses is an ordinary planar-halfplane range family after a fixed lift and has linear strong nets. Thus even infinite focal flatness, actual oscillation and positive irregular area mass are not alone sufficient measures of strong-net complexity.

## 1. A positive-length binary dust with a flat, nonanalytic, injective oscillatory function

Build a symmetric fat Cantor set \(A\subset[0,1]\) by removing in each surviving interval at level \(j\ge1\) its open middle subinterval of length
\[
 g_j=2^{-3j}.
\]
The remaining intervals have equal length at each level:
\[
 \ell_j=2^{-j}\left(1-\sum_{h=1}^j2^{h-1}g_h\right)
          \in [\tfrac56 2^{-j},2^{-j}],
 \qquad |A|=5/6.
\]
The formula follows from \(\ell_j=(\ell_{j-1}-g_j)/2\) and \(\sum_{j\ge1}2^{j-1}g_j=1/6\). Distinct level intervals are separated by positive gaps. Every \(u\in A\) has a unique infinite left/right address \((u_j)_{j\ge1}\), including interval endpoints, because the two closed children are disjoint. Two points whose first difference is at index \(j\) are at distance at least \(g_j\). By symmetry, normalized Lebesgue measure on \(A\) gives every depth-\(j\) address cylinder the mass \(2^{-j}\). Hence the address digits are iid fair bits for this measure.

Define on \(A\)
\[
 H_A(u)=\sum_{j\ge1}(-1)^j e_j u_j,\qquad
 e_j=2^{-j^2-20j}.
\]
The positive magnitudes decrease so rapidly that \(\sum_{k>j}e_k < e_j/4\) for every \(j\) (indeed \(e_{j+1}/e_j=2^{-2j-21}\)). Thus for distinct addresses first differing at \(j\), the sign of \(H_A(u')-H_A(u)\) is the sign of \((-1)^j(u'_j-u_j)\) and its magnitude lies between \(3e_j/4\) and \(5e_j/4\). In particular \(H_A\) is injective on \(A\), continuous, and for every positive integer \(m\)
\[
 |H_A(u)-H_A(u')|\le C_m |u-u'|^m. \tag{1}
\]
Moreover the ratio in (1) tends to zero uniformly as the address-separation scale \(j\to\infty\), since \(e_j/g_j^m\to0\). The coding is intentionally much flatter than every power of the physical gap length.

Extend \(H_A\) to a fixed \(C^\infty\) function \(H\) on an open neighborhood of \([0,1]\) as follows. On any complementary gap \((a,b)\) at depth \(j\), let
\[
 H(t)=H_A(a)+(H_A(b)-H_A(a))\,\Psi((t-a)/(b-a)),
\]
where \(\Psi:[0,1]\to[0,1]\) is a fixed smooth step with \(\Psi(0)=0,\Psi(1)=1\), all strictly positive order derivatives zero at both endpoints. For example integrate and normalize the positive interior bump \(\exp[-1/(s(1-s))]\), extended by zero at the endpoints. Extend \(H\) constantly outside the two outer endpoints 0 and 1. All positive-order derivatives on \(A\), including its endpoints, are **zero**. A direct proof is as follows. On each depth-\(j\) gap, the derivative of order \(m\ge1\) is bounded in sup norm by \(C'_m e_j g_j^{-m}\to0\); it vanishes to every order at the gap endpoints. Define candidate derivatives to be zero on \(A\). For a sequence tending to any point of \(A\), the gap orders tend to infinity except possibly runs within a fixed adjacent gap, where endpoint flatness applies. Thus all positive-order candidate derivatives are continuous there. For differentiability of \(H\) at an \(A\) point \(p\), if the other point is in \(A\) use (1) with \(m=2\). If it lies in a gap, choose the endpoint \(q\) between \(p\) and that point; the difference to \(q\) is bounded by a sup first derivative on the remaining subsegment times its length, and the difference from \(q\) to \(p\) by (1). These give derivative zero by the same gap-order/endpoint argument. Inductively for the higher candidate derivatives, the value on \(A\) is already zero and the difference quotient within a gap is bounded by the sup next derivative between the nearest endpoint and the point, tending to zero. This proves the \(C^\infty\) extension and its flatness without an unproved interpolation assertion.

Although all these derivatives vanish on \(A\), \(H|_A\) is injective. It is not the restriction of an analytic function on any positive-length subset of \(A\). Indeed if a real analytic function coincides with \(H\) on an accumulation subset of \(A\) at a point of \(A\) in its domain, all derivatives of their smooth difference at that accumulation point vanish: otherwise the first nonzero finite derivative by Taylor would make the zero isolated. Since every positive-order derivative of \(H\) there is zero, the analytic function has every positive-order derivative zero, hence is locally constant. Injectivity on \(A\) precludes more than one such equality point in that neighborhood, a contradiction.

## 2. The actual regular nonumbilic surface and a fixed area law

Use a rational-circle angular parameter \(t\in[0,1]\) so \(e(t)=((1-t^2)/(1+t^2),2t/(1+t^2))=(\cos(2\arctan t),\sin(2\arctan t))\). Choose a fixed sufficiently small \(\delta>0\) and set
\[
 \rho(t)=1+\delta H(t),\quad
 \gamma(t)=\rho(t)e(t),\quad
 X(t,v)=(\gamma(t),v),\qquad t\in[0,1],\ v\in[0,1].
\]
This is an actual regular \(C^\infty\) embedded generalized cylinder (the angle is strictly monotone, the radius positive). By taking \(\delta\) small in the fixed \(C^2\) norm, the signed planar curvature of \(\gamma\) stays positive and bounded away from zero on the compact interval: the base circle has positive curvature and the curvature expression \(\det(\gamma',\gamma'')/|\gamma'|^3\) depends continuously on regular first/second derivatives. Therefore the principal curvatures of the extruded surface are the nonzero signed planar curvature and zero along vertical generators. It is **nonumbilic everywhere**. The given \(t,v\) coordinates are curvature-line coordinates, with orthogonal tangent vectors and zero mixed derivative.

Let \(\mu\) be normalized surface area restricted to \(X(A\times[0,1])\). The area Jacobian is \(|\gamma'(t)|\), bounded above and below by positive constants; hence this measure is equivalent on \(A\times[0,1]\) to the product Lebesgue restriction. It is a fixed, genuine area-absolutely-continuous smooth-surface law with positive area, not an atomic or singular-with-respect-to-surface-area hard stock.

For every \(t_0\in A,\ v_0\in[0,1]\), consider the actual sphere of center \(c=(0,0,v_0)\), radius \(r=\rho(t_0)\). Its power on the surface is exactly
\[
 F(t,v)=\rho(t)^2-\rho(t_0)^2+(v-v_0)^2.
\]
At \(X(t_0,v_0)\), \(F=0,\nabla F=0\), transverse \(F_{vv}=2>0\) and \(F_{tt}=0\); its vertical stationary branch is the constant \(v=v_0\), with envelope \(g(t)=\rho(t)^2-\rho(t_0)^2\). Every derivative \(g^{(j)}(t_0)\) for \(j\ge1\) vanishes by the flatness of \(H\). The normalized power just multiplies this by a positive constant. Thus **all \(\mu\)-mass lies on the genuine infinite-order positive-transverse focal locus** from the smooth mass-inverse theorem.

## 3. Infinite true ball components on almost every chosen flat point

For Lebesgue-almost every \(t_0\in A\), its address has infinitely many zeros among both even and odd positions, by the iid fair-bit property. For each such zero at level \(j\), let \(C_j\subset A\) be the opposite sibling cylinder with that bit changed to one and identical previous bits. It lies strictly to the right of \(t_0\), and as \(j\to\infty\) the cylinders approach \(t_0\) in physical parameter distance. Every point in \(C_j\) has
\[
 {\rm sign}[\rho(t)-\rho(t_0)]=(-1)^j,
 \quad |\rho(t)-\rho(t_0)|\ge 3\delta e_j/4.
\]
The cylinder \(C_j\) has positive length \(|A|2^{-j}\). Choose infinitely many increasing indices \(j\) alternately of each parity with the zero-bit property. These sibling sets are successively closer to \(t_0\) from the right: if \(j'>j\), \(C_{j'}\) stays within the same left child as \(t_0\) at depth \(j\), and is to the left of \(C_j\).

For the real sphere of Section 2, if \(j\) is even the **entire** vertical line over any \(t\in C_j\) misses the sphere's ball (strict inequality \(g(t)>0\)). If \(j\) is odd, \(g(t)<0\), and a nonzero-width interval of \(v\) around \(v_0\), intersected with \([0,1]\), lies strictly inside the real ball. Its width is bounded below on the whole sibling set by a positive quantity depending on \(j\), since the depth inequality is strict and uniform there and \(\rho\) is bounded below. These are positive-\(\mu\)-mass sets. Because the smoothstep interpolation in every complementary gap inside an odd sibling level interval stays between its two strictly negative endpoint values relative to (H_A(t_0)), the entire closed level interval has strictly negative power at (v=v_0). The resulting strip is connected and has positive (mu)-mass. Each intervening even sibling cylinder has actual vertical separator lines missing the ball, so no connected parameter-ball-trace component from one such negative sibling can be joined to the next negative sibling across it. The parameter chart is an embedding, so this asserts distinct connected components in the real surface trace. Open/closed balls give identical separation because the inequalities are strict on the chosen sibling cylinders. Thus for \(\mu\)-almost every focal station the **actual ball through it has infinitely many separated positive-mass components accumulating there**. Uniform finite-component assumptions used in the analytic proof genuinely fail on this fixed smooth regular surface and not merely at a null exceptional parameter.

## 4. This positive area law is not countably analytic rectifiable

We prove the stronger statement that its intersection with **any one** embedded analytic two-dimensional surface chart has surface area zero.

At a regular intersection point of two embedded smooth surfaces with different tangent planes, their local intersection is a smooth curve by transversality (the normals are independent). Such intersections have zero two-dimensional area, using a countable local cover. Thus if an analytic chart has positive area intersection with \(X(A\times[0,1])\), the same-tangent part has positive area. At a point of our \(A\times[0,1]\) (ignore outer parameter boundary of zero area), \(\rho'(t)=0\), so its tangent plane is spanned by the azimuth direction and vertical generator, perpendicular to the radial ray. Introduce standard local analytic polar-height coordinates \((t,v,r)\) around the actual point (the curve stays away from the axis, and \(t=\tan(\arg/2)\) is analytic locally). The map forgetting \(r\) has full rank on this tangent plane. Hence for any same-tangent intersection with an analytic surface, that surface locally has an analytic radial graph \(r=R_*(t,v)\) by the analytic inverse function theorem. These local analytic graph neighborhoods give a countable cover of same-tangent intersection points. If the intersection has positive area, one such neighborhood gives a positive planar Lebesgue measure set of parameters with \(t\in A\) and \(R_*(t,v)=\rho(t)\), since our chart is regular with bounded Jacobian. Shrink to a parameter rectangle containing a positive-measure portion (countable exhaustion).

Fubini fixes some \(v\) where this equality set in \(t\) has positive length, hence an accumulation point in \(A\) interior to the analytic parameter domain. The fixed-\(v\) radial graph is real analytic in \(t\); as proved in Section 1, coincidence with the injective flat-on-\(A\) function \(\rho\) on this accumulation subset is impossible. Therefore the positive area intersection assumption was false. Countably many analytic two-dimensional charts still carry zero \(\mu\)-mass. Analytic curves and atoms have zero area; any ambient volume-AC positive component is impossible for a measure carried by a smooth zero-volume surface. Thus there is no countably real-analytic rectifiable mixture decomposition of this probability as in the analytic corollary. This is a genuinely new smooth test regime, rather than an already covered singular density on an analytic surface.

## 5. The actual infinite-flat focal query family is nevertheless linear

All actual axis-centered balls, not merely the above focal ones, have traces on this generalized cylinder given by
\[
 \rho(t)^2+(v-b)^2\le r^2
 \quad\Longleftrightarrow\quad
 \rho(t)^2+v^2-2bv\le r^2-b^2.
\]
Thus the fixed parameter mapping \((t,v)\mapsto(v,\rho(t)^2+v^2)\) converts those real 3D ball traces exactly into planar halfplane traces (strict variants identical). The known linear actual strong-net theorem for halfplanes yields \(O(R)\) at every finite stock/threshold for this family, and the measure version follows by finite VC approximation. Every finite-radius infinite-flat focal sphere at \(A\times[0,1]\) necessarily is one of these axis-centered spheres: at a contact the transverse Hessian must be positive and the other Hessian zero; along the vertical zero-curvature direction the spherical normalized Hessian is \(2a>0\) for any finite center, so the degenerate direction must be the planar curve direction. Its curvature there is the curvature of the actual circle of radius \(\rho(t)\), and the center is therefore its actual osculating-circle center on the axis at the same height, as the exact shape/Hessian identity in the focal filtration proves. The remaining normalized limit halfspace witnesses are a subfamily of true halfspaces, which likewise has linear actual strong nets in 3D. Taking the union of the two linear nets keeps that order.

Consequently even 100% of law mass on genuine infinite-flat focal points, failure of all countably analytic-area descriptions, and infinitely many positive-mass components of the individual actual focal-ball traces do **not** force difficulty for that focal query family. Balls of other centers (in particular near but not exactly at these focal centers) remain free and their full strong-net problem for this smooth law is open. This is why the smooth mass inverse must remain only a necessary condition, not a sufficiency assertion: any full-log mechanism would have to exploit the coupling of many near-focal perturbations, not merely the number or order of exact focal contacts or their component count. The example is also compatible with the user-valued deeper rectifiability conjecture being true.

## Independent finite controls

check.js verifies binary sibling membership/separation in exact rational fat-Cantor prefix coordinates, strict alternating dominant signed digit increments, and the actual true 3D ball power signs at rational-circle points with corresponding finite-address values. Finite-prefix points are endpoints in the actual infinite Cantor set by appending the constant all-zero or all-one tail as specified (all-zero used in the computation), so their \(H_A\) values are the exact infinite sum with tail zero, not arbitrary approximations. The sample contact oscillation a.e. conclusion, smooth extension, analytic exclusion, and halfplane-net proof are mathematical arguments above, not inferred from these finite controls.
