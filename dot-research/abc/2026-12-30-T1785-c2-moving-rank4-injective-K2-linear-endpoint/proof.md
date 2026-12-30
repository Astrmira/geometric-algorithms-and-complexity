# A uniform moving ten-equation endpoint at a two-dimensional tangent kernel with injective compressed quadratic jet

This is a local **uniform moving-system** theorem. It extends the fixed-system quadratic-distance result and the moving simple-jet results. In particular, a cubic root may arise in a second-stage rescaling, and does not cost a logarithm. It does not claim that the full ten-equation limit problem is closed.

## 1. Statement and notation

Use the rank-one sphere evaluation \(V(x)=(1,x)(1,x)^{\mathsf T}\) on \(S^3\), in the fourteen-dimensional symmetric sphere-restriction hyperplane. The ten normalized orthogonal equations are represented by their four-dimensional orthogonal complement \(W\) in that hyperplane. The residual is \(\delta_W(x)=\operatorname{dist}(V(x),W)\), equivalent to the normalized vector of original equation values.

Fix a limiting \(W_0\) and exact zero \(x_0\). Write \(X_0=(1,x_0)\), \(P\) for projection onto \(X_0^\perp\), and identify tangent vectors with their homogeneous lifts \(\tilde v=(0,v)\). Suppose its exact tangent kernel
\[
K=\{v\in T_{x_0} S^3: D V_{x_0}(v)\in W_0\}
\]
has dimension two. Let \(\mathcal M=\{PMP:M\in W_0\}\). This is a line: the compression kernel in the sphere-restriction hyperplane is the full first jet, and the actual tangent kernel is exactly two-dimensional. Assume
\[
\mathcal M\cap \operatorname{Sym}^2(\tilde K)=\{0\}.
\tag{1}
\]
Then there are a neighborhood \(U\) of \(x_0\) and a Grassmannian neighborhood \(\mathcal W\) of \(W_0\) such that the following holds uniformly. Any finite labeled stock of sphere sites in \(U\), any \(W\in \mathcal W\), and any \(\gamma>0\) with \(\mathbb E\delta_W\le C_0\gamma\) have a strong net of size \(O_{W_0,x_0,C_0}(R)\) for **all** actual affine scores with spatial coefficient norm at most one and absolute separation margin \(\gamma\), at absolute threshold \(r\) with \(R=N/r\). There is no angular restriction on scores. The analogous statement for a moving family whose other limiting zeros likewise admit uniform local linear estimates follows by finite-cluster accounting.

The proof uses two main chapter estimates: (a) a substock with mean squared chord distance \(D_2^2\) from one reference has cost \(O((m/k)\ln(2+D_2^2/\gamma))\); (b) a substock \(x_i=L(t_i,q_i)+e_i\), with one affine map of two arbitrary keys and actual vector error, has cost \(O((m/k)\ln(2+\mathbb E\|e_i\|/\gamma))\). Estimate (b) is the two-base vector-noise mean lemma: on each error-radius layer of radius \(\rho\), discretize only the error coefficient direction to accuracy \(c\min(1,\gamma/\rho)\), giving polynomially many three-dimensional halfspace projections, apply the hereditary shallow-pair bound, then use the main first-moment layer allocation. Magnitudes of the two base coefficients and of the affine map are immaterial. These are physical score estimates, not algebraic trace surrogates.

## 2. Uniform graph and genuinely injective second jet

Use fixed orthonormal tangent coordinates \((y,z)\) at \(x_0\), with \(y\in K\cong\mathbb R^2\) and \(z\) in its missing normal direction. The sphere chart is \(x=\sqrt{1-\|y\|^2-z^2}\,x_0+y_1v+y_2w+zn\). At the zero, the projected derivative has rank one. Choose one normalized linear functional on the equation space which has nonzero derivative in \(z\), and continuously project it to the moving equation space. For all \(W\) sufficiently near \(W_0\), the parametric implicit function theorem solves this scalar equation by a graph \(z=g_W(y)\) on a fixed disk. The graph and the physical feature map \(\phi_W(y)=x(y,g_W(y))\) have uniformly bounded derivatives of any fixed order on a smaller disk. Every sufficiently nearby actual site at residual \(\delta=\delta_W(x)\) moves by at most \(C\delta\) to this graph at its **unchanged** actual coordinates \(y\).

Define \(G_W(y)=\pi_{W^\perp} V(\phi_W(y))\). We use the fixed ambient matrix norm, so the varying projected vector causes no coordinate issue. These maps converge in any fixed \(C^k\) norm as \(W\to W_0\). Moreover \(G_{W_0}(0)=0\) and \(DG_{W_0}(0)=0\), since the implicit graph has \(g_{W_0}(0)=Dg_{W_0}(0)=0\). Let
\[
Q(y)=\tfrac12 D^2G_{W_0}(0)[y,y]
\]
and use \(Q(u,v)=\tfrac12 D^2G_{W_0}(0)[u,v]\) for its symmetric bilinear polarization. The linear map \(Q:\operatorname{Sym}^2(\mathbb R^2)\to W_0^\perp\) is injective. Indeed the unprojected quadratic jet in direction \(h\) has compression \(\tilde h\tilde h^{\mathsf T}\), because radial and normal accelerations enter only as base cross terms. Therefore any symmetric coefficient combination having zero projected residual would have compression in \(\mathcal M\cap\operatorname{Sym}^2(\tilde K)\), which is zero by (1); its coefficients are uniquely zero. In particular \(\|Q(h)\|\ge c\|h\|^2\). This quadratic-direction lower bound, with perhaps smaller constant, persists for the local second derivatives about any point in a sufficiently small closed disk, uniformly for \(W\) near \(W_0\). In that disk \(G_{W_0}\) has unique zero at the origin by Taylor expansion.

## 3. Scale chosen by a joint value-and-slope minimum

It suffices to prove uniformity along arbitrary \(W_j\to W_0\): failure of the stated uniform neighborhood theorem would give a sequence with optimal net ratio tending to infinity and moving spaces tending to \(W_0\). Work on the common disk from §2 and choose
\[
y_j\in\arg\min_y \max\{\|G_j(y)\|^{1/2},\|DG_j(y)\|_{\mathrm{op}}\},
\qquad
\sigma_j=\max\{\|G_j(y_j)\|^{1/2},\|DG_j(y_j)\|_{\mathrm{op}}\}.
\]
The minimum is over a fixed small closed disk and exists by continuity. At zero this objective tends to zero; hence \(\sigma_j\to0\), and \(y_j\to0\) because of the unique limit zero. Thus the minimizing points are interior for all sufficiently large \(j\).

For a site of residual \(\delta\) with actual \(y\), the graph residual satisfies \(\|G_j(y)\|\le C\delta\). Taylor expansion about \(y_j\), with \(h=y-y_j\), gives
\[
c\|h\|^2\le C\delta+\sigma_j^2+\sigma_j\|h\|+C\|h\|^3.
\]
Choose the original neighborhood small enough to absorb the cubic term, then use Young's inequality on \(\sigma_j\|h\|\). We obtain
\[
\|y-y_j\|^2\le C(\sigma_j^2+\delta).
\tag{2}
\]
The physical squared distance to \(\phi_j(y_j)\) obeys this too, using the \(O(\delta)\) graph correction and bounded site residual. If \(\sigma_j=0\), every site is handled by the mean squared-distance estimate (a).

Pass to a subsequence with \(\sigma_j>0\). Given any fixed \(\eta>0\), the sites with \(\delta\ge\eta\sigma_j^2\) already satisfy squared-distance bound \(O_\eta(\delta)\). The other sites have bounded normalized coordinates \(v=(y-y_j)/\sigma_j\), in a fixed ball by (2). After subsequence extraction on the bounded constant and linear coefficients,
\[
F_j(v)=\sigma_j^{-2}G_j(y_j+\sigma_jv)
\longrightarrow F(v)=A+Bv+Q(v)
\tag{3}
\]
in \(C^k\) on every compact \(v\)-domain, for every fixed \(k\). This follows from the uniform Taylor derivative bounds and \(\sigma_j\to0\). In the low-residual stock, \(\|F_j(v)\|\le C\delta/\sigma_j^2\).

The real zero set of \(F\) has at most three distinct points. To see this, take a linear left inverse to \(Q\) on symmetric coefficient space. The three quadratic monomials \(v_1^2,v_1v_2,v_2^2\) on its zero set are affine combinations of \(1,v_1,v_2\). Consequently every polynomial restriction to the zero set is in the span of these three functions, by reducing total degree. Any four distinct real points, however, can be isolated by products of affine forms, so their evaluation vector space would have dimension at least four. This proves the finite bound without assumptions on transverse multiplicities.

At **every** zero \(v_a\) of \(F\), \(\|DF(v_a)\|_{\mathrm{op}}\ge1\). Indeed \(y=y_j+\sigma_jv_a\) lies in the minimizing disk eventually, and minimality gives
\[
1\le \max\{\|F_j(v_a)\|^{1/2},\|DF_j(v_a)\|_{\mathrm{op}}\}.
\]
Take the limit. Thus the second-stage derivative has rank two or one, never zero. Restrict to small fixed neighborhoods of the finite zeros meeting the normalized compact domain. On the complement \(\|F(v)\|\) has positive minimum, so by choosing \(\eta\) sufficiently small the low-residual stock is all in those neighborhoods. This choice depends only on the extracted limiting quadratic vector (3), which suffices in the sequence-by-contradiction proof.

## 4. Regular roots and singular roots of order at most three

At a rank-two zero of \(F\), choose two output combinations with independent gradients. The corresponding two rows of \(F_j\) have a nearby common root \(v_{a,j}\) by the parametric IFT on the fixed normalized neighborhood. The other rows need not vanish there. Every low-residual site in this neighborhood satisfies
\[
\|v-v_{a,j}\|\le C\epsilon,\qquad \epsilon=\delta/\sigma_j^2.
\]
Thus squared physical distance to the actual sphere graph anchor \(\phi_j(y_j+\sigma_jv_{a,j})\) is \(O(\sigma_j^2\epsilon^2+\delta^2)=O(\delta)\).

At a rank-one zero, translate \(v_a\) to zero and choose fixed orthonormal normalized coordinates \((t,q)\) in its one-dimensional kernel \(\ell\) and an orthogonal direction \(n\). Choose one output row with nonzero \(q\) derivative and solve that row of \(F_j\) by a graph \(q=b_j(t)\) on a fixed interval around zero, with \(b_j\to b_0\) in \(C^k\). The graph \(b_0\) has \(b_0(0)=b_0'(0)=0\); the actual \(q\) differs by \(O(\epsilon)\) from \(b_j(t)\). The full vector \(F_j(t,b_j(t))\) has norm \(O(\epsilon)\) on such sites. Expand \(b_0(t)=at^2+bt^3+O(t^4)\) in the limit model. Since \(F\) is exactly quadratic, its second graph coefficient is \(aDF(v_a)n+Q(\ell,\ell)\). If nonzero, it has order two. If zero, \(a\ne0\) because Q is injective, and the nonzero image of \(DF(v_a)\) is the span of \(Q(\ell,\ell)\). The third graph coefficient
\[
bDF(v_a)n+2aQ(\ell,n)
\]
is then nonzero by injectivity on the whole symmetric square. Hence this graph has a full residual of order precisely three in the only remaining case, and \(b_0''(0)=2a\ne0\). On a sufficiently small fixed interval one scalar combination \(f_j(t)\) of the full graph residual has \(|f_j^{(m)}|\ge c>0\) for \(m=2\) or \(3\), respectively. In the cubic case also \(|b_j''|\ge c'>0\) there.

For each such scalar \(f_j\), split the interval at its zeros and the zeros of its first derivative. Rolle bounds their numbers by \(m\) and \(m-1\) since its \(m\)-th derivative never vanishes. Endpoint ties or isolated breakpoints may be assigned to either neighboring piece. On each resulting closed piece \(|f_j|\) is monotone, so choose the endpoint \(t_a\) minimizing \(|f_j|\). For \(t\) in that piece the entire segment between \(t\) and \(t_a\) has \(|f_j|\le |f_j(t)|\). Divide that segment into \(m\) equal subdivisions. Its \(m\)-th finite difference is at least \(c(|t-t_a|/m)^m\) in absolute value, by the integral finite-difference identity and constant derivative sign; it is also at most \(2^m|f_j(t)|\). Therefore
\[
|t-t_a|^m\le C|f_j(t)|\le C\epsilon.
\tag{4}
\]
There are only a bounded number of anchors. For \(m=2\), (4), the uniformly Lipschitz graph \(b_j\), the \(O(\epsilon)\) actual off-graph discrepancy, and the physical map scaling by \(\sigma_j\) again give squared distance \(O(\delta)\) to the physical graph anchor. The cubic case needs a different physical estimate.

## 5. Cubic roots: affine cancellation in both actual tangent keys

Use the original normalized physical feature map
\[
\Psi_j(t,q)=\phi_j(y_j+\sigma_j(v_a+t\ell+qn)),\qquad
\xi_j(t)=\Psi_j(t,b_j(t)).
\]
Choose all local boxes small enough that their graphs and actual off-graph coordinates lie in a common rectangular feature-map domain; this is possible by the preceding IFT. The uniform derivative bounds on \(\phi_j\) imply \(D^i\Psi_j=O(\sigma_j^i)\) for \(1\le i\le 3\). In particular \(\xi_j\) varies on scale \(\sigma_j\), but the error target is \(\delta=\sigma_j^2\epsilon\), smaller than the crude cubic Taylor residue \(O(\sigma_j\epsilon)\).

For each anchor \(t_a\) from §4, define one vector-valued affine map in both actual keys by
\[
L_q=\frac{\xi_j''(t_a)}{b_j''(t_a)},\quad
L_t=\xi_j'(t_a)-L_q b_j'(t_a),\quad
L(t,q)=\xi_j(t_a)+L_t(t-t_a)+L_q(q-b_j(t_a)).
\]
Along the graph this matches value and the first two derivatives at \(t_a\). The chain rule gives
\[
\xi_j''=\Psi_q b_j''+
  \Psi_{tt}+2\Psi_{tq}b_j'+\Psi_{qq}(b_j')^2,
\]
so \(L_q-\Psi_q(t_a,b_j(t_a))=O(\sigma_j^2)\); here the cubic case's uniform lower bound on \(|b_j''|\) is essential. Across the entire fixed bounded local rectangle, \(D\Psi_q=O(\sigma_j^2)\) and hence
\[
L_q-\Psi_q(t,q)=O(\sigma_j^2).
\tag{5}
\]
Likewise the third chain derivative has \(\xi_j'''=\Psi_q b_j'''+O(\sigma_j^2)\), using bounded derivatives of \(b_j\) through order three and \(\Psi_j\) through order three. By (5) and Taylor at the anchor,
\[
\left\|\xi_j(t)-L(t,b_j(t))\right\|
\le C\sigma_j^2 |t-t_a|^3
\le C\sigma_j^2\epsilon=C\delta .
\]
For the actual second key \(q\) retain its value, not the graph approximation. Integrate (5) on the vertical segment from \(b_j(t)\) to \(q\); since \(|q-b_j(t)|\le C\epsilon\),
\[
\left\|\Psi_j(t,q)-L(t,q)\right\|
\le C\delta+C\sigma_j^2\epsilon\le C'\delta.
\]
Finally the primary implicit graph correction from the true sphere site is \(O(\delta)\), again preserving its two actual primary tangent coordinates and therefore its normalized keys \((t,q)\). We have proved the exact-order physical approximation
\[
\boxed{x_i=L(t_i,q_i)+e_i,\quad \|e_i\|\le C\delta_W(x_i)}
\tag{6}
\]
on this anchor cluster. The use of the second actual key here is critical. Replacing it by its graph ordinate before constructing the affine approximation would lose a factor \(1/\sigma_j\).

## 6. Linear net and precise remaining scope

Partition the stock into the large residual cluster from §3, the bounded number of root neighborhoods from §4, then their bounded scalar anchor groups. Each part has either an actual reference with squared chord distance \(O(\delta)\) or a two-key affine approximation (6); both constants are uniform along the extracted subsequence. Use estimates (a) and (b) of §1, allocating equal absolute threshold shares among the bounded number of clusters. For a nonempty group of relative size \(p\), its conditional mean residual is at most \(C_0\gamma/p\); the corresponding cost is \(O(pR\ln(2+C_0/p))\). If a group is smaller than the allocated threshold it can be ignored, and if the threshold is below one use unit threshold (no larger cost than the stated upper bound). The finite sum is \(O(R)\). This contradicts any failure sequence with ratio tending to infinity. It proves the theorem with uniform constants in a neighborhood of the fixed pair \((W_0,x_0)\).

If the full sphere is considered and every exact zero of the limiting \(W_0\) admits a uniform local linear estimate, these neighborhoods cover its at most four exact zeros; the compact complement has residual bounded below uniformly for nearby systems. That remainder of the stock may all be singleton-sampled or ignored, at cost \(O(R)\) by the global mean and a sufficiently small margin, or handled by the fixed-scale mean diameter lemma. Thus the local theorem combines directly with previously proved moving simple-jet regimes.

Condition (1) is strictly stronger than quadratic distance coercivity: if \(\mathcal M\subset\operatorname{Sym}^2(\tilde K)\) is spanned by a rank-two tangent block, no real tangent rank-one lies in it, but the compressed quadratic map is noninjective. The proof above deliberately does not assume this case. In a rescaled rank-one root, cancellation can then potentially survive to fourth order because the \(Q(\ell,\ell)\) and \(Q(\ell,n)\) directions need not remain independent. The genuine rank-one tangent compressed branch, and arbitrary moving full-first-jet limits, also remain outside the theorem. No general ten-equation endpoint, seven-equation consequence, or unrestricted ball-transversal claim follows.

## 7. Exact physical control

The independent replay constructs a genuine moving family near north on \(S^3\) with \(W_0=\langle V_0,DV(e_1),DV(e_2),J_3\rangle\), where \(J_i\) is the orthogonal-to-full-first-jet natural sphere quadratic coefficient of direction \(e_i\). The compression line is \(e_3e_3^{\mathsf T}\), disjoint from the symmetric square of the two tangent directions. The moving family is \(W_\sigma=\langle V_0,DV(e_1),DV(e_2)+\sigma J_1,J_3\rangle\). On the exact sphere chart with stereographic tangent keys \((\sigma t,\sigma q,0)\), the matched compressed evaluation residual contains exactly the normalized tangent block entries \(t^2-q,tq,q^2\), multiplied by the physical scalar \(\sigma^2h^2\), with \(h=(1+\sigma^2(t^2+q^2)/4)^{-1}\). Thus its limit at the primary base is the actual two-key rank-one cubic model: eliminating \(q=t^2\) leaves \(t^3,t^4\). The normalized derivative at that zero is nonzero. The replay uses the original two actual keys, including off-graph perturbations of order \(t^3\), and the explicit affine cancellation \(L(t,q)=(\sigma t,\sigma q,0,1-\sigma^2q/2)\). It verifies exact physical score identities and bounded error relative to the actual residual scale by fraction-free rational arithmetic. This is a control of the real cubic mechanism, not a numerical inference of the theorem or an assertion that this moving sequence's minimizer scale must equal \(\sigma\).
