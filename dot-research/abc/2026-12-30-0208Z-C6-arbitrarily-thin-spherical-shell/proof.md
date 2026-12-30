# C6: high transversal and near-neighborliness on an arbitrarily thin physical unit shell via spherical regular lifting

## Theorem and comparison

The paired-leaf construction of main, chapter 13, already proves the existence of rational inscribed 4-polytopes with vanishing independence fraction. The earlier near-neighborly extension added many cross-root actual edges with an arbitrarily slowly growing complement maximum degree. Here these properties can be realized **simultaneously on a stock of spherical directions with arbitrary-small radial perturbations of one common unit sphere**. In particular they are properties of ordinary lower regular tetrahedralizations of direction sites that themselves lie on \(S^2\), not just of arbitrary 3D point sets with widely varying radial scales.

More precisely, for every function \(g(N)\to\infty\) and every prescribed \(0<\rho<1\) (even depending on \(N\)), for all sufficiently large \(N\) there is an inscribed simplicial four-polytope \(Q_N\) with exactly \(N\) vertices, obtained from \(N-1\) actual 3D physical sites
\[
   P_i=(1+\epsilon h_i)u_i,\qquad u_i\in S^2,\quad 0\le h_i\le1,\quad
   0<\epsilon\le\rho,
\]
and the stereographic pole. It satisfies
\[
 \frac{\alpha(Q_N)}N\longrightarrow0,\qquad
 \Delta(\overline{G(Q_N)})\le g(N).
\]
The pole is adjacent to **every** physical vertex. The point coordinates can be chosen rational with bit lengths \(O(\log N+\log(1/\rho))\). The independence convergence is uniform over the specified shell width, since the required facet inventory is unaffected by a further decrease in the radial perturbation. The direction sites can furthermore be made arbitrarily close to one fixed great circle, but not co-circular, with the additional corresponding precision. The original \(\sqrt{\ln\ln N/\ln N}\)-type rate and the near-neighborly block tradeoff are preserved; there is no new polynomial upper bound for independence.

This is not the trivial act of translating arbitrary physical sites far from an origin to make their radii comparable, which would not give a fixed underlying direction stock and a true regular tetrahedralization at vanishing radial spread. Here the direction stock is fixed first, all its projected sites are actual points of one sphere, and the entire prescribed lower regular face inventory remains true for arbitrarily small positive radial perturbations with the same direction and height stocks. Unlike the prior extreme positive regular-height random-order model, these weights are not required to be extreme and can support large transversal ratios.

The new ingredient is that the old paired-leaf empty-sphere residual needs only one of its two tiny transverse squared terms; dropping the other term yields the exact ordinary regular lifting on a spherical direction stock. Its coefficient of the free regular height has the correct strict lower sign simultaneously for all required tetrahedra and cross-root edges.

## 1. Use the established paired-leaf macro and micro data

We use the original construction of main, `paper/geometric-transversals/chapters/13-facets.tex`, and the dummy-root extension in the prior near-neighborly proof. Here the following data and strict facts are used from those proved constructions.

Fix \(k\) sufficiently large, \(m=k^2\lceil\ln(2k)\rceil\), \(H=\binom{k}{2}\), \(N_k=km^H\), \(M=k+m\). Each root child contains \(m^H\) macro leaves with \(k\) micro labels \(b=1,\ldots,k\). The genuine levels are the pairs \((a,h)\) in decreasing \(h\), then increasing \(h-a\). They have
\[
 Q_b=M^{12(k-b)},\quad B_b=(16k^2/Q_b,1/Q_b^2),
 \qquad T_{a,h}=Q_h(h-a)^2/(16k^2).
\]
At macro scale use the established increasing abscissas \(x_i\), transverse \(Y_i\in\mathbb R^2\) and tangents \(V_i\in\mathbb R^2\), from the hierarchical recurrence with \(F_T(u)=(2u^3/(3T),u^4/(6T^2))\). With dummy root parameter \(T_0=(16k^2)^{-1}M^{-20}\) and the sufficiently separated subtree scales of the prior near-neighborly proof, there are arbitrary \(B\) root children. We distinguish \(B\), the number of root children, from the vector \(B_b\). For each distinct pair of macros \(i,j\) there is a unique macro quadratic support
\[
 R^0(x,Y)=x^2-pY_1+qY_2-\ell x-c
\]
with zero value and zero tangent derivative at both \(i,j\), positive value at every other macro, and \(p/T,q/T^2=1+O(M^{-10})\), where \(T\) is their first divergent level parameter (possibly \(T_0\)). In particular **\(q>0\)** consistently for every pair. Its value-and-tangent four-equation linear system is invertible by the curvature-row determinant proof, independently of the later micro scale.

For sufficiently small \(\lambda>0\), define the literal raw micro data
\[
 X_{ib}=x_i+\lambda b,\qquad
 Z_{ib}=Y_i+\lambda b V_i+\lambda^2 B_b.
\]
The old physical sphere residual used
\[
 R_{\lambda}^{\rm old}(X,Z)
    =X^2+\lambda^4(Z_1^2+Z_2^2)-p_\lambda Z_1+q_\lambda Z_2-\ell_\lambda X-c_\lambda .
\]
For same-root macro pair \(i,j\) diverging at genuine level \((a,h)\), one chooses its coefficients by the four contact values on \((i,a),(i,h),(j,a),(j,h)\). The four equations, keeping one value per macro and dividing each of the difference equations by \(\lambda(h-a)\), tend to the invertible macro system. The coefficients thus tend to \((p,q,\ell,c)\). Every third leaf has strict macro-scale positivity; the other micros in either contacted leaf have strict positive power at order \(\lambda^2\), by the local paired-leaf lower chord estimate for \(b^2-pB_{b,1}+qB_{b,2}\).

For different root children, to expose any pair \((i,b),(j,b')\) choose the two exact contact values and independent micro linear slope constraints \(2x_i-p_\lambda V_{i,1}+q_\lambda V_{i,2}-\ell_\lambda=-2\lambda b\) and the corresponding constraint at \(j,b'\). The limiting matrix is again the invertible macro system. At the root parameter \(T_0\), every single label is uniquely exposed locally: for all \(r\ne b\),
\[
   (r-b)^2-p(B_{r,1}-B_{b,1})+q(B_{r,2}-B_{b,2})>3/4.
\]
This was the direct old near-neighborly proof of every cross-root edge. These macro, chord, and root inequalities are strict and hold for each finite instance simultaneously.

## 2. Drop precisely the one transverse squared term

Instead of the old residual, use
\[
 R_\lambda(X,Z)= H_\lambda(X,Z_1)-p'_\lambda Z_1
                  +q'_\lambda Z_2-\ell'_\lambda X-c'_\lambda,\qquad
 H_\lambda(X,Z_1)=X^2+\lambda^4 Z_1^2.                  \tag{1}
\]
Use exactly the same four equations for each desired same-root tetrahedron or different-root pair. Only the right-hand sides of the contact equations have changed, by deletion of \(\lambda^4Z_2^2\). In the same-root tetrahedron linear system after subtracting and dividing each within-leaf pair equation by \(\lambda(h-a)\), the change in the divided right-hand sides is \(O(\lambda^4)\), because within a leaf \(Z_2=Y_{i,2}+O(\lambda)\) and the difference of its squares is \(O(\lambda(h-a))\). In the cross-root pair equations the contact-value changes are \(O(\lambda^4)\) and the micro-slope equations are unchanged. At each fixed finite stock, both normalized coefficient matrices converge to the same invertible macro matrix. Therefore the changes in all four solved coefficients are only \(O(\lambda^4)\), and in particular \(q'_\lambda\to q>0\).

At every third macro leaf the old limit of the strict power is unchanged. For a micro label in a contacted macro, subtract the equation of one exact contact in that macro. Its \(Z\) and \(X\) differences from that contact are \(O(\lambda)\), so the four-coefficient change contributes only \(O(\lambda^5)\) to this difference (the constant change cancels). The deleted \(\lambda^4 Z_2^2\) likewise contributes only \(O(\lambda^5)\) to the within-macro difference. The strict positive \(\lambda^2\) leading term of every old designated noncontact is therefore unchanged. Every new required residual (1) vanishes exactly on the same two/four designated labels and is positive on every other label.

This step holds at each fixed finite tree even if some matrix inverses or strict leading constants are small. Uniform precision is supplied below by the same bounded-degree polynomial dominance method as in the original construction. We do **not** assume that deleting the transverse term preserves all the undesignated tetrahedra of an old physical Delaunay triangulation. Only the explicitly controlled strict supports, which suffice for the independence and true-edge bound, are asserted.

## 3. Interpret the residual as exact lower regular support on a common sphere

For each raw label define its planar chart point \((X,\lambda^2 Z_1)\), let \(D=1+H_\lambda(X,Z_1)\), and take
\[
 u=\frac{(2X,\,2\lambda^2 Z_1,\,H_\lambda-1)}{D}\in S^2,\qquad
 w=\frac{Z_2}{D}.                                      \tag{2}
\]
These direction vectors have exact unit norm. For a support (1), abbreviate its solved coefficients by \(p',q',\ell',c'\), where \(q'>0\). Set
\[
 \gamma=\left(\frac{\ell'}{2q'},\frac{p'}{2q'\lambda^2},
                              -\frac{1+c'}{2q'}\right),\qquad
 C=\frac{c'-1}{2q'}.
\]
A literal identity, valid at every label, is
\[
 w-\gamma\cdot u-C=\frac{R_\lambda(X,Z)}{q'D}.          \tag{3}
\]
Thus the sign is preserved, and more importantly the coefficient of the regular height \(w\) has positive sign. This is an actual **lower** support of the lifted \((u,w)\in\mathbb R^4\), exposing exactly the specified two/four labels. There is no separate upper-hull-to-lower-hull assumption.

For a designated tetrahedron its projected four direction points are affinely independent already, before generic perturbation. To see this, the four contact equations imply \(H_\lambda=p'Z_1-q'Z_2+\ell'X+c'\) on the four rows. Their raw four-equation matrix (with columns \(Z_1,-Z_2,X,1\)) is invertible for sufficiently small \(\lambda\). The determinant with columns \((X,Z_1,H_\lambda,1)\) thus equals \(-q'\) times the determinant with columns \((X,Z_1,Z_2,1)\), up to a fixed orientation convention, and is nonzero. The spherical direction affine determinant differs by nonzero scaling/elementary column operations from that planar-parabolic determinant, so is nonzero as well. The exposed four lifted labels therefore form a simplex lower facet. For a designated pair, the strict exposed lower face is an edge, and after making the regular bank generic it is contained in at least one lower facet: the normal cone of the edge is generated by the outer normals of the facets containing it, and a strict exposing normal with a negative height component requires at least one such facet normal with negative height component. Thus these are all actual edges of the lower regular tetrahedralization, not just a pairwise trace on a projected bank. We also give direct two-contact actual physical sphere checks in section 6.

## 4. Uniform bit lengths, genericity and arbitrarily thin direction/radial shells

The macro/tree and dummy-root coordinates have polynomial common denominators and magnitudes in the number of physical labels, by the prior paired-leaf and near-neighborly proofs. In particular, their bit lengths are \(O(\log N)\), with absolute constants in the tree-depth estimates. Apply Cramer's rule to the same four-equation systems above, after inserting the tiny-scale polynomials \(X=x_i+\lambda b\), \(Z=Y_i+\lambda bV_i+\lambda^2B_b\) and the modified RHS (1). The determinant, coefficient numerators, and each offsite support numerator are rational polynomials of bounded degree in \(\lambda\), with polynomial-size common denominators and integer coefficient magnitudes \(N^{O(1)}\) after clearing them. They are nonzero with correct leading signs by sections 1–2. Removing any lowest zero powers leaves a nonzero integer constant term. Therefore one common inverse-polynomial \(\lambda=N^{-C_0}\) for a large enough absolute \(C_0\) realizes simultaneously all determinant signs, all \(q'>0\) signs and all strict support signs. This is the same dominating-first-coefficient argument that gives the original logarithmic-bit precision, and it applies to the modified polynomials because their degrees remain bounded. Each rational number in (2) has \(O(\log N)\) bits.

Next perturb the raw triples \((X,Z_1,Z_2)\) rationally in a sufficiently tiny inverse-polynomial box, preserving every designated four-equation invertibility, all solved \(q'>0\) signs and all strict support signs. For cross-root pair support equations one may retain the original macro slope constraints as auxiliary equations; the matrices and solutions depend continuously on the perturbed raw data. At the selected \(\lambda\) all relevant rational determinants and strict power margins are inverse-polynomial apart from common nonzero denominators of polynomial size, and all magnitudes/inverse fixed-size determinants are polynomially bounded. Thus an inverse-polynomial perturbation suffices uniformly. It is enough to avoid finitely many proper bounded-degree algebraic loci. When choosing each new raw triple, earlier projected points in (2) are distinct. Any three earlier sphere directions determine a plane (distinct sphere points are never collinear); its intersection with the sphere projects to a nonzero circle/line equation in the new \((X,\lambda^2Z_1)\). Avoiding these equations ensures no four affine-dependent directions. For each five-row regular determinant containing four earlier labels, their affinely independent directions determine an affine height plane; varying the new \(Z_2\) with its two projected coordinates fixed changes \(w\) with nonzero derivative \(1/D\). Thus that fifth-row forbidden polynomial is also genuinely nonzero. A polynomial-size rational grid in the tiny box avoids the polynomially many forbidden loci, by elementary grid zero counting for bounded-degree nonzero polynomials. This achieves generic direction/regular height stock with \(O(\log N)\) bit lengths and all required lower faces. No precision bound relies on a numerical perturbation choice.

If desired, replace \(\lambda^2 Z_1\) in (2) by \(\delta Z_1\) and \(H_\lambda\) by \(X^2+\delta^2 Z_1^2\) with \(0<\delta\le\lambda^2\) arbitrarily small. For fixed sufficiently small \(\lambda\), the \(\delta=0\) contact-side RHS \(X^2\) has all strict supports and \(q'>0\) by exactly the same small-\(\lambda\) argument (remove both tiny transverse terms). Hence choosing any sufficiently small positive \(\delta\) preserves the sign tests; its lower-plane coefficient is \(\gamma_2=p'/(2q'\delta)\), with the exact identity (3) otherwise unchanged. The direction's second coordinate is \(2\delta Z_1/D\), so every direction can be arbitrarily close to the fixed great circle \(u_2=0\); they still undergo generic rational perturbation in the raw triples as above, not forced co-circularity. An inverse-polynomial bound on \(\delta\), or a smaller prescribed dyadic, gives the corresponding direction-strip precision, with additional \(O(\log(1/\delta))\) bits. For the basic theorem \(\delta=\lambda^2\).

Adding a common affine function to all regular heights or multiplying them by a positive scalar preserves the lower regular face inventory. In particular set \(h_i=(w_i-w_{\min})/(1+w_{\max}-w_{\min})\). Now \(0\le h_i<1\), all still rational with logarithmic bit length, and all the strict lower supports and generic regular signs persist.

Apply the established comparable-sphere transfer theorem to the **fixed** direction stock \(u_i\) and heights \(h_i\). For all sufficiently small \(\epsilon>0\), the physical points \(P_i=(1+\epsilon h_i)u_i\) have exactly the resulting regular tetrahedralization as their true unweighted Delaunay tetrahedralization. Its lower edges are actual Delaunay edges, and adding the pole after stereographic projection turns these faces into true faces of the inscribed four-polytope. Moreover every physical site remains a vertex of the 3D physical convex hull, so every site is joined to the actual added pole. Choose \(\epsilon\) dyadic inverse-polynomial and small enough that \(\epsilon\le \rho\); the comparable-sphere theorem shows that all signs and exposures stabilize at precision \(O(\log N)\) and remain stable for **every** smaller positive value. Thus the radial spread lies in \([1,1+\rho]\) and the final inscribed data have bit lengths \(O(\log N+\log(1/\rho))\), plus any independently requested direction-strip bits.

## 5. Independence and complement graph bound

For target \(N\) inscribed vertices including the added pole, take \(n=N-1\) physical labels, choose the largest genuine block parameter \(k\) for which \(N_k\le\min(g(N),\sqrt n)\), and take \(B=\lceil n/N_k\rceil\) dummy-root child blocks (discard surplus raw labels to retain exactly \(n\)). All strict supports whose contacts survive remain strict upon deleting labels. For large \(N\), \(k\to\infty\) and \(B N_k/n\to1\). The paired-leaf combinatorial estimate in each full block was
\[
 \alpha_{\rm designated}\le N_k\left(\frac1k+\frac{k-1}{2m}\right).
\]
Every surviving designated tetrahedron is now a true inscribed four-facet. Thus any independent set in this new true hull restricts in each block to an independent subset of the old full designated block. The actual pole can contribute at most one extra label, and
\[
 \alpha(Q_N)\le1+B N_k\left(\frac1k+\frac{k-1}{2m}\right)=o(N).
\]
Every pair from different root children remains a true edge by (3) and radial transfer, and the actual pole is universal as argued. Consequently each physical vertex has at most \(N_k-1\le g(N)\) nonneighbors; the pole has none. This proves the claimed near-neighborly result even as the radial spread tends to zero independently of the block size.

As in the original near-neighborly proof, \(\ln N_k\sim k^2\ln k\), so for \(g(N)=N^\eta\) fixed \(0<\eta<1\) one can use \(k\) maximizing \(N_k\le\min(g(N),n)\) (and no \(\sqrt n\) restriction needed when ensuring block overhead separately), obtaining the same earlier leading rate \((1+o(1))\sqrt{\ln\ln N/(2\eta\ln N)}\); \(g(N)=N/(\log N)^A\) likewise retains the same rate as choosing a single full original scale. The shell choice contributes no dependence to this estimate. These are still logarithmic savings, not a polynomial independence construction.

## 6. Literal verification of the modified regular and real near-shell supports

The companion replay uses rational reduced-scale macro trees. For each macro pair it directly recomputes the exact invertible curvature solve and every third-leaf strict macro sign. It solves the modified four-equation system of (1) for all specified same-root tetrahedra and the tested cross-root pairs, verifies \(q'>0\), constructs the unit direction and free regular height from (2), and checks every strict lower affine comparison in both the original and perturbed banks using exact integer homogeneous rows. It then radially lifts the rational perturbed bank to actual physical radii within \(2^{-50}\) of one, with exact norm identities, and checks every vertex-exposure comparison with its own unit direction.

For every designated tetrahedron the actual physical circumsphere power is obtained from the integer cofactor vector of the four exact lifted contact rows. For a cross-root edge the regular support with \((\gamma,C)\) gives a starting physical sphere power
\[
  \|P\|^2-2\epsilon\gamma\cdot P-(1+2\epsilon C)
    =2\epsilon(w-\gamma\cdot u-C)+O(\epsilon^2).
\]
Here the literal control uses raw \(w\) (already small times \(\epsilon\)), not the optional normalized heights of the theorem. Correct the chosen starting power's one axial coefficient and constant by an exact integer 2-by-2 Cramer system to make the two contact powers identically zero; at least one differing coordinate exists since the contacts are distinct. This preserves positive coefficient of the squared-norm term, and the exact offsite positivity checks verify a real empty sphere. A positive squared-norm coefficient and at least two distinct exact contacts ensure its squared radius is positive. Finally transform all those exact powers to stereographic affine supports of the actual \(S^3\) hull. Thus every tested finite designated pair is checked as a true two-vertex exposed face, not inferred from the limiting construction alone.

The three native banks have 12, 24 and 48 physical sites (13, 25 and 49 actual sphere vertices), respectively. The 12-site bank checks every one of its 48 cross-root edges and all three designated tetrahedra. The 24-site bank has one genuine root child and checks all 28 designated tetrahedra. The 48-site bank checks all 56 within-child tetrahedra and one literal micro-label pair for each of its 64 distinct cross-root macro pairs; this last bank is a sampled cross-root micro inventory, not a full finite near-neighborly graph certification. There are 2,234 strict macro support comparisons, 168 exact unit directions (including before/after perturbation), 2,940 strict physical unit-direction exposure comparisons, and **7,044 comparisons each** for unperturbed regular supports, perturbed regular supports, actual physical empty-sphere supports, and actual inverse-stereographic affine supports. The tested actual lower inventory contains 112 cross-root pairs and 87 internal tetrahedra. All these strict supports passed native integer/rational arithmetic.

For the 12- and 24-site banks all affine-four and regular-five plus physical affine-four and cospherical-five nonzero minors are exhaustively verified modulo the prime \(2^{61}-1\) (a nonzero modular determinant is an exact rational nonzero certificate): totals 11,121 four-tuples and 43,296 five-tuples, each checked in both geometries. For 48 sites the replay tests 1,000 deterministic sampled four-tuples and 1,000 sampled five-tuples in both geometries; it does not assert exhaustively certified GP for that larger finite bank. The theorem's general perturbation argument independently ensures full GP for all asymptotic stock sizes, and section 2 mathematically supplies the full cross-root edge inventory at every size. The replay therefore distinguishes complete finite and sampled finite inventories instead of substituting a finite sample for the universal proof.