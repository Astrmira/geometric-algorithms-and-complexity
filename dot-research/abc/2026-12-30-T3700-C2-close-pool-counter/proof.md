# A genuine near-cubic close-pool obstruction to radial affine projection (moving ten equations)

## Scope
The curvature-dominant rank-two full-first-jet argument used a common affine approximation of the physical radial height on each union of two small boxes in the three actual tangent keys. The later cubic localization gives candidate pools at the larger normalized width \(\epsilon^{1/3}\), and nonlinear graph-adapted boxes are tempting. This note shows a *real* obstruction to that paired projection, even after removal of the maximum-key tail: an actual five-point sphere stock with moving ten normalized equations, bounded pointwise residual at a fixed ratio to the original margin, and both genuine two-label cap traces in the remaining close pool. The two pairs fit two boxes of arbitrarily fine fixed graph-adapted sizes. No affine halfspace on the three literal tangent keys can preserve either trace on their union. This does not establish a superlinear strong-net lower bound or rule out a more sophisticated shallow-pair proof.

## 1. True moving quartic restriction space

Use the Frobenius model of the fourteen-dimensional symmetric sphere-restriction space \(\mathcal V=\{M\in\mathrm{Sym}_5:-M_{00}+\sum_{i=1}^4M_{ii}=0\}\). For \(x\in S^3\) write \(X=(1,x)\), \(V=XX^\top\). Let \(X_0=e_0+e_4\), \(V_0=X_0X_0^\top\), \(D(u)=X_0u^\top+uX_0^\top\), \(D_i=D(e_i),i=1,2,3\). Let \(W_0=\mathrm{span}(V_0,D_1,D_2,D_3)\) and
\[
Q(z)=\pi_{W_0^\perp}\left(zz^\top-\tfrac12\|z\|^2D(e_4)\right),\quad z\in\mathrm{span}(e_1,e_2,e_3).
\]
Define \(J_1=Q(e_1)\), \(J_{12}=e_1e_2^\top+e_2e_1^\top\), and for \(s>0\)
\[
W_s=\mathrm{span}(V_0,D_1,D_2+sJ_1,D_3+sJ_{12}).
\]
This rank-four space is in \(\mathcal V\), tends to the complete first jet, and makes ten actual orthonormal quadratic restriction equations, taking any orthonormal basis of \(W_s^\perp\cap\mathcal V\). Their Hilbert residual is exactly \(\delta_s(x)=\mathrm{dist}(V(x),W_s)\). The maximum of individual absolute restrictions is between \(\delta_s/\sqrt{10}\) and \(\delta_s\).

Write \(x_s(z)=(shz,2h-1)\) where \(h=(1+s^2\|z\|^2/4)^{-1}\); this is a genuine rational sphere for rational \(s,z\). The rescaled normal residual after subtracting a suitable vector of \(W_s\) is bounded by
\[
\delta_s(x_s(z))\le C\left[s^2\|Q(z)-z_2J_1-z_3J_{12}\|+s^3\|z\|^3\right]
\tag{1}
\]
for small bounded \(z\), with an absolute \(C\). More precisely the leading difference has coefficient \(h^2s^2\), and the remaining term has norm \(O(s^3\|z\|^3)\). Indeed \(X=h[X_0+sz+(s^2\|z\|^2/4)(e_0-e_4)]\); expand its outer product. Its quadratic coefficient differs from the unprojected expression defining \(Q(z)\) only by a multiple of \(V_0\). Projection onto \(W_0\) of that expression is also solely a multiple of \(V_0\). Subtract \(h^2\sum s z_i(D_i+sL_i)\), with \(L=(0,J_1,J_{12})\), and the appropriate multiple of \(V_0\) to obtain (1). In particular the limit compressed tangent equation is \(zz^\top-z_2 e_1e_1^\top-z_3(e_1e_2^\top+e_2e_1^\top)\); it has rank-two derivative at 0 and graph \(z_2=t^2,z_3=t^3\), with first unresolved term order four. This is the genuine quartic secondary type, not an abstract graph simulation.

There are two especially useful *actual* residual linear rows on matrices, annihilating \(W_s\):
\[
L_1(M)=M_{11}-\tfrac{s}{2}(M_{02}+M_{24}),\qquad
L_2(M)=M_{12}-\tfrac{s}{2}(M_{03}+M_{34}).
\]
On the true sphere they are exactly \(s^2h^2(z_1^2-z_2)\) and \(s^2h^2(z_1z_2-z_3)\). In literal normalized tangent keys \((T,Q_1,Q_2)=h(z_1,z_2,z_3)\) these equations are
\[
T^2=hQ_1,\qquad T Q_1=hQ_2,\quad h=(1+\sqrt{1-s^2(T^2+Q_1^2+Q_2^2)})/2.
\tag{2}
\]
Hence their common implicit graph is a fixed uniformly analytic graph \(b_s(T)\) near 0, with \(b_{s,1}\) even, \(b_{s,2}\) odd; \(b_{s,1}(T)=O(T^2),b_{s,2}(T)=O(T^3)\), converging in \(C^k\) to \((T^2,T^3)\). These are admissible independent output rows for the actual rank-two graph reduction (linear combinations of orthonormal restriction equations); the true graph errors are not merely errors relative to a fictitious limit curve.

The natural scale \(s\) is comparable to the joint minimizing scale in the previous fulljet normalization. At the origin residual is zero and derivative \(O(s)\), so that minimum is at most \(Cs\). Quadratic absorption for \(G_s\), already used for (1) of that normalization, gives \(|y|=O(s)\) at any minimizing physical tangent center. Independently the physical tangent derivative of the true row \(L_2(V(x(y)))=y_1y_2-(s/2)(1+x_4)y_3\) with respect to \(y_3\) is \(-s+O(s^3)\) whenever \(|y|=O(s)\). Because this uniformly bounded row annihilates \(W_s\), the residual derivative norm there is at least \(cs\). Thus there is no hidden smaller joint scale. Translating and using a comparable normalization does not change the following local window order or midpoint obstruction.

## 2. Five true sphere points with bounded residual and an arbitrary far maximum

Set \(a=s^2\), \(w=a^{2/3}=s^{4/3}\), \(\rho=8s^2a^2\), \(\gamma=\rho/512=s^2a^2/64\). Take four sites at
\[
z=(t,0,t^3),\qquad t\in\{-a,a,-a/2,a/2\},
\]
and a fifth at \(z=(M w,(M w)^2,(M w)^3)\), for an arbitrary fixed positive \(M\). All statements below hold for sufficiently small \(s\) in terms of \(M\). These are distinct true sites. Their actual residuals all satisfy \(\delta_s\le\rho\). For the four, the leading coefficient from (1) is \(t^2J_1+O(t^3)\), with \(\|J_1\|=\sqrt{3/2}<2\), and the higher-order term is negligible. At the fifth the quartic cancellation gives \(\|Q(z)-z_2J_1-z_3J_{12}\|=O((Mw)^4)\), hence its residual is \(O(s^2(Mw)^4+s^3(Mw)^3)=o(s^2a^2)\). This proves the stated pointwise bound, in particular the genuine mean budget with fixed constant \(512\).

The four small sites have literal normalized keys \((ht,0,ht^3)\). Each of the two symmetric pairs has the *same exact tangent midpoint*, zero, with equal radial height within each pair. Their normalized first-key range \(O(a)=o(w)\). The fifth is the unique maximum of the first key and separated from every small site by \((M-o(1))w\). Since \(\epsilon=\rho/s^2=8a^2\) and \(\epsilon^{1/3}=2w\), any prescribed fixed multiple of the cubic tail width can be cleared by choosing \(M\) large enough.

The exact moving graph (2) gives errors \(E=(Q_1,Q_2)-b_s(T)\). Within each symmetric pair \(E_1\) is literally equal and \(E_2\) differs by at most \(O(a^3)=o(\epsilon)\). Thus the two endpoints of each pair fit a single graph-adapted box with *any* prescribed fixed positive side factors of \(\epsilon^{1/3}\) in \(T\) and \(\epsilon\) in each graph error coordinate. These boxes may be placed around the pair; a suitably shifted grid also works. This does not assert that every possible, adversarially specially split partition must put them together. The same conclusion persists when the positive factors depend on the fixed \(\rho/\gamma=512\). Both boxes fit the same close interval of width \(O(\epsilon^{1/3})\), outside the chosen maximum-key tail.

## 3. Two actual separated pair cap traces in the remaining close pool

Let \(h_o,h_i\) be the radial chart factors \(h\) at \(t=a,a/2\), and \(H_o=2h_o-1,H_i=2h_i-1\). They satisfy
\[
H_i-H_o=(3/8+o(1))s^2a^2,\qquad H_i>H_o.
\tag{3}
\]
Consider the two normals
\[
n_\pm=(0,-\sqrt{s}/4,1/4,\pm1/2),\qquad k_\pm=(\pm1/2)(H_o+H_i)/2.
\]
Their norms are bounded above by 1 and below by a positive constant; normalization to unit normals only increases the margins asserted here. Use positive score \(n_\pm\cdot x-k_\pm\) for hit. On the four small sites the second tangent coordinate is exactly zero, the third tangent score is \(O(s a^3)=o(s^2a^2)\), and the radial score magnitude is half of \(\tfrac12(H_i-H_o)\). Therefore \(n_+\) hits exactly the inner pair, and \(n_-\) exactly the outer pair among the small sites, with all absolute scores at least \(\gamma\).

On the fifth, put \(u=Mw\). The negative second tangent contribution is \(-(1+o(1))s^{3/2}u^2/4\), whereas the positive third one is \(O(su^3)\), the radial deviation contribution is \(O(s^2u^2)\), and the offset of the small-pair average from 1 is \(O(s^2a^2)\). Each of these three terms is little-o of the negative one, since \(u/\sqrt{s}\to0\), \(\sqrt{s}\to0\), and \(a\ll u\). Thus the fifth misses both queries with margin at least \(\gamma\). The two actual pair traces remain after discarding the maximum-tail window.

These are true intermediate transverse cubic-dominant queries. In physical tangent keys their first curvature ordinate coefficient is \(-s^{3/2}/4\), magnitude divided by \(s^2\) diverges, and its ratio to the second ordinate coefficient \(s/4\) tends to zero. Radial contribution has derivative of order \(s^2\). On the actual graph (2), after divide by \(s\), the scalar score's third derivative converges uniformly on a fixed small interval to \(6/4>0\); its third-order transverse curvature is nonzero. Thus they belong neither to the earlier bounded-first-curvature-derivative subcase nor to fixed dominant second curvature directions.

Both caps are actual bounded Euclidean ball queries in the appropriate stereographic charts (not necessarily one common stereographic pole). For chart orientation \(r=\pm1\), the stereographic base is \(u=x_{1:3}/(1+rx_4)\). The cap numerator equals
\[
2n_{1:3}\cdot u+(r n_4-k)-(r n_4+k)\|u\|^2 .
\]
Choose \(r=\mathrm{sign}(n_4)\); coefficient \(c=rn_4+k>0\) for each query, and the hits prove a positive radius. The rational controls verify the resulting exact ball power identity.

## 4. Why the paired projection fails

On the union of the two graph-adapted pair boxes, any common affine function of the three actual normalized tangent keys has equal midpoint averages on the outer and inner pairs. In contrast the genuine radial height averages differ by (3), more than \(8\gamma\) for small \(s\). Hence no common affine radial replacement approximates the true radial height uniformly within \(\gamma/4\) on this union; even uniform error \(2\gamma\) is impossible.

More strongly, any literal 3D affine score positive on both members of the inner pair has positive value at their shared midpoint, whereas negative on both members of the outer pair forces negative value there. Thus neither pair trace on the four labels is a strict affine-halfspace trace there. This is not just a bad choice of secant fit and does not use an arbitrary artificial score. The argument survives the fifth maximum-key label, tail removal, original margin, true ten moving equations and intermediate cubic direction test. Because the stock has five labels, it says nothing about the asymptotic strong-net cost itself. It blocks a particular unmodified nonlinear-box-to-affine three-key method, not the mathematical endpoint.

## 5. Independent exact replay

Run \(`node replay.js`\). Rational families use \(s=2^{-6L}\), \(a=s^2\), \(w=2^{-8L}\), \(\sqrt{s}=2^{-3L}\), with seven \((L,M)\) banks. Replay reconstructs the real rank-four spaces, evaluates all true sphere points, computes exact Gram residuals via integer Bareiss determinants, verifies true projected-row expressions, both pair traces at the stated margins, exact radial midpoint and gap, far-tail separation, and both explicit old/new chart ball powers. Displayed ratio summaries are truncated decimal approximations; all assertions use exact integer/rational arithmetic. The analytic graph and scale argument above supplies the arbitrary-fixed-\(M\) asymptotic and arbitrary-fixed-fine-box statements. No finite bank is substituted for those proofs.
