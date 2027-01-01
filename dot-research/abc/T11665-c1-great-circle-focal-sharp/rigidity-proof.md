# C1: intrinsic reciprocal-curvature signature for a great-circle positive focal fiber, and exact scalar-model rigidity

A complementary positive result to 197's non-great-circle halfspace blow-up obstruction. It identifies the scalar curvature invariant used by the old positive tube lower (185) and makes the second-order osculating-tube condition (187) intrinsic on a great-circle focal arc. It then proves a precise obstruction to exact conversion into the tube model by natural longitudinal and label coordinate changes. This last statement is about the specified transformation class, not about arbitrary sign-bank embeddings or the global focal conjecture.

## 1. Intrinsic great-circle fiber and scalar second-order power model

Scale to radius one and move the focal point to 0. Suppose a local regular C² center surface contains an arc of a great circle of its actual radius-one focal fiber. Choose ambient coordinates so that this arc is (0,V(φ)) where V(φ)=(cosφ,sinφ); its inward normal is n=(0,−V). Since tangent plane is spanned by the two unit directions e_x and (0,V′), use actual ambient x coordinate and angular parameter φ in the yz-plane projections as regular surface chart coordinates. Their derivatives on the tangent plane are independent, so the inverse function theorem gives the chart
\[
                         C(x,\phi)=(x,R(x,\phi)V(\phi)).
\]
At x=0 one has R=1 and R_x=0, since e_x is a genuine tangent direction. Also R_φ(0,φ)=0, so the fiber tangent Hessian of the power vanishes in the angular direction. Differentiating R_x(0,φ)=0 gives R_{xφ}(0,φ)=0. With signed inward normal as above, the principal curvatures at the fiber are exactly
\[
                  \kappa_\phi=1,\qquad \kappa_x=-R_{xx}(0,\phi).
\]
Indeed the two tangent coordinate vectors there are orthonormal, and the second form for S=−dn is \(n\cdot C_{ij}\): the offdiagonal is zero by R_x=R_{xφ}=0, and the remaining second derivatives give the displayed values. Define the positive transverse coefficient
\[
                        g(\phi)=1+R_{xx}(0,\phi)=1-\kappa_x(\phi)>0
\]
on the chosen arc. This is precisely the rank-one PSD tangent power case. The exact expanded center norm obeys \(|C(x,\phi)|²-1=g(\phi)x²+o(x²)\) locally uniformly on compact angular subarcs.

Now choose actual physical centers \(C(qS,\phi)\), q→0, and actual sites \(p_q=(qX,q²\omega)\) with \(\omega\in\mathbb R²\) in the normal-circle plane. The same actual radius-one power calculation gives the finite-bank limit
\[
         q^{-2}(|C(qS,\phi)-p_q|²-1)
               \longrightarrow
      P(S,\phi;X,\omega)=g(\phi)S²-2XS+X²-2\omega\cdot V(\phi).
                                                                    \tag{1}
\]
Uniform convergence holds on compact normalized parameter sets by C² Taylor with the zero R_x derivative. It is a four-feature label model (X,X²,ω₁,ω₂), not automatically equivalent to the true tube model when g is arbitrary.

## 2. Scalar sufficient criterion and exact osculating-tube provenance

Suppose on this positive focal arc the reciprocal coefficient has first-harmonic form
\[
                        h(\phi)=1/g(\phi)=1-\kappa\cdot V(\phi)>0
                                                                    \tag{2}
\]
for a fixed vector κ in the normal-circle plane. This is a condition on actual transverse principal curvature, namely \(1/(1-\kappa_x(\phi))=1-\kappa\cdot V(\phi)\) after radius normalization and the chosen inward normal. It allows transverse curvature varying along the arc. Choose actual query-center coordinate \(x=q h(\phi)S\), and for the sites use
\[
                  p_q=\left(qX,\ \frac{q²}{2}
                                    [X²\kappa+\theta²(W-\kappa)]\right),
\]
where W is a unit normal-plane direction and θ>0 any label parameter. Substituting into (1) gives exactly
\[
      h(\phi)S²-2h(\phi)XS+X²
                   - X²\kappa\cdot V(\phi)
                   - \theta²(W-\kappa)\cdot V(\phi)
         =h(\phi)(S-X)^2-\theta²(W-\kappa)\cdot V(\phi).
\]
This is the genuine positive tube limit (185 §2–3), with h>0. For every finite dual dyadic rectangle bank from main note49 and the strict parameter implementation of 185, choose q small enough to preserve *all* its finite limit signs. The physical centers in this argument are on the given surface, not on a substituted ideal tube. Every data site tends to the true focal point and the centers can remain near any selected point of the great-circle arc. Consequently condition (2) suffices for full logarithmic **order** \(\Theta(\min\{N,R(1+\ln R)\})\) at one fixed radius. Source combinatorics and the positive tube transfer are existing; no new sharp b1 coefficient or free all-k common-stock theorem is claimed.

We can identify precisely the relation to 187: condition (2) is the scalar form of agreeing to second order with a real radius-one tube in the **ambient longitudinal/angular chart**. Choose any smooth unit-speed spine γ with γ(0)=0, γ'(0)=e_x and curvature vector γ''(0)=κ. Its true radius-one tube near the corresponding normal-circle patch has longitudinal derivative h(φ)e_x at s=0 in a rotation-minimizing normal frame, where h=1−κ·V. Thus the same ambient x,φ coordinates are regular on the positive tube patch. The tube's transverse principal curvature at the focal fiber obeys \(1-\kappa_x^{tube}=1/h\) (191), hence its radial graph has \(R^{tube}=1\), \(R^{tube}_x=0\), and \(1+R^{tube}_{xx}=1/h\) there. Equality with the given surface's radial graph through second x-order is therefore equivalent to (2). Its chart second-order vector agreement in those x,φ coordinates follows immediately, since the only variable normal-plane radial factor is R. Conversely equality of these two radial jets forces (2). This identifies the exact intrinsic curvature signature sufficient via 187; the direct power substitution above proves the same lower without first constructing such a spine or tube chart. It should not be counted as a new independent hard lower beyond that mechanism.

## 3. Natural exact model transform rigidity

Consider the scalar model P in (1) with arbitrary continuous g>0 on a nonempty angular interval. Ask for an **exact identity of polynomial powers**, not just sign agreement at one finite stock: can it be converted to a separated positive tube form
\[
                   H(\phi)(s-x)^2-2w\cdot V(\phi),\qquad H>0,
                                                                    \tag{3}
\]
by the following natural coordinate changes? Allow an angle-dependent affine longitudinal change \(S=f(\phi)s+b(\phi)\), f nowhere zero; label longitudinal affine change \(X=A x+B\), A nonzero; a label normal-plane shift
\[
                     \omega=Lw+u x²+v x+w_0
\]
with fixed invertible 2×2 matrix L and fixed real vectors u,v,w₀ (independent of the query); and multiplication of power by an arbitrary positive function m(φ). Require (3) for all real s,x,w in an open set, hence as a polynomial identity, at every φ in the arc. The angular coordinate is fixed, although a fixed rigid angular rotation can be absorbed into the normal-plane labels. These transformations include the natural second-order setup of §2 with data normal coefficient adjusted quadratically in X. They do not include general nonlinear site or query maps, arbitrary projective angular changes, or limiting finite trace constructions only preserving signs.

Matching the linear-in-w term gives
\[
                          m(\phi)L^T V(\phi)=V(\phi).
\]
The vectors V sweep a nonempty open angular arc. A nonscalar real 2×2 matrix has at most two eigenvector lines, hence cannot make all those vectors its eigenvectors. Thus L is a nonzero scalar matrix and m is a positive constant (absorbing scalar into w if desired). Independently, matching the coefficients of s² and sx yields
\[
             m g f²=H,\qquad m A f=H,
                    \quad\Longrightarrow\quad f=A/g,\quad
                                     H=m A²/g .
\]
The x² coefficient gives
\[
                m(A²-2u\cdot V)=H=m A²/g
                   \quad\Longrightarrow\quad
                       1/g=1-(2u/A²)\cdot V.                       \tag{4}
\]
Thus the reciprocal first harmonic (2) is **necessary** for such an exact transform, even with arbitrary angular-dependent longitudinal offsets and positive factors. Those offsets and the x-linear/constant normal shifts do not enter the quadratic coefficient comparison. Conversely if (2) holds, take f=h, b=0, A=1,B=0,L=I,u=κ/2,v=w₀=0,m=1; direct substitution gives (3) with H=h. Therefore this exact natural-transform class admits the tube model iff the intrinsic curvature signature (2) holds.

This is a model identity rigidity, not a global impossibility statement for sublog nets. It explains why simply reparameterizing x as some angular function and adjusting the radial data coordinates cannot eliminate arbitrary curvature variation; the horizontal quadratic and cross-term coefficients already force the reciprocal.

## 4. Genuine analytic great-circle focal examples outside the transform class

For an arbitrary positive analytic function g(φ) in a compact local angular interval, take
\[
                 R(x,\phi)=1+\tfrac12(g(\phi)-1)x²,
\]
or include bounded higher-order analytic x terms. On a sufficiently small genuine chart around x=0 it is an embedded analytic graph, allowed radius one, and its focal circle x=0 has e_x transverse curvature \(1-g(\phi)<1\), angular curvature one, and the same genuine positive rank-one focal condition. Thus every positive analytic profile g occurs in this setup; the curvature law (2) is not forced by the existence of a positive great-circle focal fiber.

For example a constant \(g\equiv G>0\) with G≠1 gives a nonzero constant \(1-1/G\) which cannot equal κ·V on an open angular interval (differentiate twice, or use linear independence of 1,cosφ,sinφ). This genuine analytic surface of revolution with a great-circle focal arc is outside the exact transformed-model class and therefore not covered by the simple osculating-tube transfer. No sublog upper or full-log lower for that model is proved here. It is a concrete natural test family for the necessity conjecture.

## 5. Discovery-track stronger conjectural candidate, explicitly unproved

Packet197 proposes that a great-circle positive rank-one focal fiber is necessary for full tame finite-stock fixed-radius logarithmic order. The intrinsic model rigidity now suggests an even stronger candidate: perhaps the actual full-log mechanism requires the surface to have an **osculating tube signature** (2) along such an arc, at least after an appropriate exact local geometric chart. This would make reciprocal first harmonic the distinguishing local law, rather than persistent equality of one principal curvature alone, or even existence of a great-circle focal fiber.

This is a speculative extension, not a consequence of the model identity classification: new multiscale finite strict sign constructions could use arbitrary non-affine g, and a constant G≠1 great-circle focal surface is an especially sharp potential falsifier. A convincing counterexample would reveal a new source of logarithmic geometry beyond the separable tube form. A proof would unify the genuine focal hypersurface curvature, independent horizontal displacement in the null direction, and the known dyadic-table lower. The broader great-circle necessity conjecture could still be true even if this more restrictive candidate fails.

Native controls verify actual rational unit-sphere power substitutions in radial profiles with rational first harmonics (including nonconstant h), the polynomial coefficient identity and exact failure for constant G≠1. The global conjectures remain entirely unproved.
