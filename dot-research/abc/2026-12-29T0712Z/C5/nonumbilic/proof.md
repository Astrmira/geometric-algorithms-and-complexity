# C5: the ten-site local test characterizes totally umbilic surfaces

Scope: a local differential-geometric extension of the finite ball-trace question. This does not close unrestricted H(16,3). The finite certificate is a lower witness only; no exact value of \(\tau_3\) on a general surface is claimed beyond \(\tau_3\ge6\).

**Theorem 1.** Let \(M\) be a \(C^2\) embedded surface in Euclidean three-space, and let \(p\) be an interior nonumbilic point (its two principal curvatures differ). Every relative neighborhood of \(p\) contains ten distinct sites with no safe five-element subset for threshold-three ball traces. In particular their \(\tau_3\) is at least six.

**Corollary 2.** A connected \(C^3\) embedded regular surface without boundary has the property that every ten-site sample admits five safe omissions if and only if it is contained in a sphere or a plane. The sufficiency direction uses the repository's v5 ten-site local theorem; necessity is the new argument below.

## Integer planar parameter stock and exact score certificate

Use the same ten planar parameters in every local chart:
\[
P=((-2639,-3316),(-4364,-2519),(-4684,2239),(-6755,-11565),
(-3427,-2323),(1240,-857),(-174,-2),(6108,3460),(-8358,5056),
(-4388,-479)).
\]
For integers \(A,B\), use a score
\[
G(x,y)=A x^2+B y^2+(l_x x+l_y y+l_0)/d,\quad d>0 .
\]
The certificate gives strict exact three-site positive masks for two families:
- Same-sign or one-zero curvature branch: profiles \((A,B)\) in \(\{(0,-1),(1,-1),(1,-10)\}\). There are 43 distinct certified triples in their union.
- Opposite-sign curvature branch: profiles \((A,B)\) in \(\{(-1,0),(0,-1),(-10,-1)\}\). There are 42 distinct certified triples in their union.

Every one of the \(\binom{10}{5}=252\) five-sets contains a certified triple in *each* branch. These are strict witness scores checked on the entire planar parameter stock with integer arithmetic. A finite witness per triple suffices; there is no assumption that all possible parabolic scores have been enumerated.

## Transfer to every nonumbilic point

Translate the point \(p\) to the origin and choose orthonormal axes along its principal directions, with the third axis the local unit normal. Locally \(M\) is a graph \(z=f(x,y)\), with \(f(0)=0\), \(Df(0)=0\), and Taylor expansion
\[
 f(x,y)=\tfrac12(k_1 x^2+k_2 y^2)+o(x^2+y^2).
\]
Reversing the local normal and/or ordering the principal axes if needed, any nonumbilic pair falls into \(k_1>k_2\ge0\) or \(k_1>0>k_2\). The first includes the case of one zero curvature. These signs are local and do not require a globally chosen orientation.

For a profile in the appropriate certificate branch put
\[
 \gamma=\frac{k_1-k_2}{A k_2-B k_1},\qquad
 C=\frac{1+\gamma A}{k_1}.
\]
The denominator is positive: in the first branch \(A\ge0,B<0,k_1>k_2\ge0\); in the second branch \(A\le0,B\le0\), not both zero, with \(k_1>0>k_2\). Hence \(\gamma>0\) in all cases. Direct substitution yields
\[
 Ck_1-1=\gamma A,\qquad Ck_2-1=\gamma B.
\]

For each small positive \(\epsilon\) place the ten sites
\(q_i(\epsilon)=(\epsilon x_i,\epsilon y_i,f(\epsilon x_i,\epsilon y_i))\).
Given one of the certified scores \(G\), form the physical score
\[
 F_\epsilon(X,Y,Z)=\epsilon\gamma(l_x X+l_y Y)/d+2CZ
 +\epsilon^2\gamma l_0/d-(X^2+Y^2+Z^2).
\]
By completing the square this is a sphere's signed interior power score, with center \((\epsilon\gamma l_x/(2d),\epsilon\gamma l_y/(2d),C)\) and squared radius equal to its constant term plus the squared norm of this center. At every site,
\[
 \lim_{\epsilon\downarrow0}\epsilon^{-2}F_\epsilon(q_i(\epsilon))
   =\gamma\left[A x_i^2+B y_i^2
       +(l_xx_i+l_yy_i+l_0)/d\right]
   =\gamma G(x_i,y_i).
\]
The Taylor remainder contributes \(o(1)\) after division by \(\epsilon^2\), and \(f(\epsilon x_i,\epsilon y_i)^2/\epsilon^2=O(\epsilon^2)\). The limit is strictly signed at all ten sites and has exactly three positive signs. Thus for all sufficiently small positive \(\epsilon\) the physical score has precisely the same strict triple trace. Its squared radius is positive because some point has strictly positive power score. There are only finitely many certified scores; taking the minimum of their positive validity thresholds gives a single stock for which all witnesses in the relevant branch hold simultaneously. Every five-set then contains a strict ball triple. The distinct projected parameters ensure distinct sites for all \(\epsilon>0\); small \(\epsilon\) places all in any prescribed relative neighborhood. This proves Theorem 1. Neither bounds on the surface beyond its \(C^2\) local Taylor condition nor a uniform choice of \(\epsilon\) are needed.

## From nonumbilic points to a global characterization

If the ten-site omission property holds everywhere on a connected \(C^3\) surface, Theorem 1 shows every point is umbilic. Choose a local regular parametrization \(X(u,v)\) and unit normal \(n\). The shape operator has the form \(\kappa I\), so \(n_u=-\kappa X_u\), \(n_v=-\kappa X_v\). With \(C^3\) regularity the derivatives of \(\kappa\) exist and mixed second derivatives of \(n\) commute. Subtracting the mixed derivatives gives \(\kappa_v X_u=\kappa_u X_v\). Independence of \(X_u,X_v\) forces both derivatives of \(\kappa\) to vanish. On each connected coordinate patch \(\kappa\) is constant. If zero, \(n\) is constant and that patch lies in a plane. Otherwise \(X+n/\kappa\) is constant, so the patch lies in a sphere of radius \(1/|\kappa|\). Overlapping regular patches determine the same plane or sphere (distinct planes or spheres cannot share an open two-dimensional patch). Connectedness propagates the common plane or sphere throughout the surface. This proves necessity. On any subset of a sphere or plane, the v5 sharp ten-site local theorem gives the claimed omission property, completing Corollary 2.

This includes every nonspherical ellipsoid, but is stronger in a different direction from the explicit global ellipsoid result: the new witness can be confined to arbitrarily small neighborhoods of any nonumbilic point. Its numerical lower bound is only \(\tau_3\ge6\); the companion ellipsoid result gives an exact global \(\tau_3=6\) construction for any axis lengths. Nothing is claimed at an isolated umbilic point unless nonumbilic points occur arbitrarily close.

## Exact evidence and replay

Run `node construct.js > regenerated.json` to build strict affine-corrected contact-triple witnesses for the six profiles, and `node audit.js certificate.json` to check their rational signs and complete 252+252 five-set coverage. The independent audit uses the integer scores directly, never requiring completeness of contact enumeration. Its counts are 43+42 distinct targets and 850 strict planar signs. It additionally checks the curvature-profile substitution identity 298 times, and 2980 integer power signs of the actual three-dimensional balls on seven exact quadratic graph controls (positive-positive, positive-zero and opposite-sign curvatures; ratios and curvature differences of order \(10^{-70}\)). The controls use scale \(\epsilon=10^{-200}\). The arbitrary \(C^2\) surface conclusion depends on the Taylor and strict-margin argument, not an extrapolation from those probes.
