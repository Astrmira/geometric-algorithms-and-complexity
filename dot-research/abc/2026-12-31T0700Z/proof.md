# C6: inscribed four-polytopes with vanishing independence fraction and arbitrarily slowly growing complement maximum degree

## Statement

Let \(g(n)\) be any real-valued function tending to infinity. For all sufficiently large \(n\), there exists a rational inscribed simplicial four-polytope \(Q_n\) with exactly \(n\) vertices, with coordinate bit lengths \(O(\log n)\), such that
\[
 \alpha(Q_n)/n\longrightarrow0,\qquad
 \Delta(\overline{G(Q_n)})\le g(n).
\]
Here \(G(Q_n)\) is the actual vertex-edge graph, not the designated-facet graph, and the constant in the bit bound can be taken absolute. Thus the graph may lack only an arbitrarily slowly diverging number of neighbors per vertex while the weak chromatic number still tends to infinity. This is not a claim of unbounded weak chromatic number for exactly neighborly four-polytopes.

More quantitatively, use the original paired-leaf block of \(\mathcal{T}\) with
\[
 m=k^2\lceil\ln(2k)\rceil,\quad H=\binom{k}{2},\quad N_k=k m^H,\quad
 M=k+m .
\]
For every \(n\ge N_k\) (with \(k\) sufficiently large), there is such an inscribed simplicial four-polytope with
\[
   \Delta(\overline G)\le N_k-1,\qquad
   \alpha(Q_n)\le
      \lceil n/N_k\rceil N_k\left(\frac1k+\frac{k-1}{2m}\right).
\]
In particular when \(g(n)=n^\epsilon\) for fixed \(0<\epsilon<1\), choose the largest \(k\) with \(N_k\le n^\epsilon\). The independence fraction is at most
\[
 (1+o(1))\sqrt{\frac{\ln\ln n}{2\epsilon\ln n}}.
\]
When \(g(n)=n/(\log n)^A\) for fixed \(A>0\) we retain the original sharp stated upper-rate coefficient \((1+o(1))\sqrt{\ln\ln n/(2\ln n)}\). In the arbitrary \(g\to\infty\) assertion simply take the largest \(k\) with \(N_k\le\min(g(n),\sqrt n)\). No smoothness or monotonicity of \(g\) is needed.

The original construction already has a high transversal but does not give this near-complete actual graph. The new ingredient is a positive cross-block all-pairs edge lift, without asking all cross-block four-tuples to be facets.

## 1. The macro tree with a dummy root

We use the paired-leaf construction of main, paper/geometric-transversals/chapters/13-facets.tex, section "A pair at each first divergence". Recall the micro coordinates for labels \(1\le b\le k\),
\[
 Q_b=M^{12(k-b)},\quad B_b=(16k^2/Q_b,1/Q_b^2),\quad
 T_j=Q_{h_j}(h_j-a_j)^2/(16k^2),
\]
where the \(H\) genuine levels \((a_j,h_j)\) are in decreasing \(h_j\) then increasing \(h_j-a_j\). Thus \(T_{\min}=1/(16k^2)\), and distinct parameters obey \(|T-T'|/(T+T')\ge c/k\) for an absolute \(c>0\). The macro recurrence, where \(Y,V\in\mathbb R^2\), is
\[
 F_T(u)= (2u^3/(3T),u^4/(6T^2)),\quad
 (x,Y,V)\mapsto(x+su,Y+su V+s^2 F_T(u),V+s F_T'(u)).
\]
Add one dummy root level, with \(B=\lceil n/N_k\rceil\) children and small parameter \(T_0=T_{\min} M^{-20}\). (If \(B=1\) we may omit this level and use a single original block, since the claimed complement-degree bound is then trivial.) At the dummy root take scale 1, digits \(u=1+d/(B M^{10})\), \(d=0,\ldots,B-1\). Beneath each child place the identical full genuine \(m\)-ary tree, with scale \(s_j=\sigma M^{-200j}\), \(j=0,\ldots,H-1\) and ordinary digits \(1+d/(mM^{10})\), where \(\sigma=(BM)^{-400}\). The dummy parameter is much smaller than all genuine parameters; it is not a designated pair. There are \(B N_k/k\) macro leaves carrying \(B N_k\) sites.

For any distinct macro leaves \(i,j\), define
\[
 C_{ij}=\frac{Y_j-Y_i-(x_j-x_i)V_i}{(x_j-x_i)^2}.
\]
All abscissas are strictly ordered by first different digit. If the first differing level has parameter \(T\) and digits \(u,v\), the monograph's expansion remains valid:
\[
 (TC_{ij,1},T^2 C_{ij,2})=
 (2(2u+v)/3,(3u^2+2uv+v^2)/6)+\varepsilon_{ij}.
\]
For genuine levels \(\varepsilon_{ij}=O(M^{-150})\), exactly as in the original proof: the prefix cancels, the common \(\sigma\) cancels and descendants have the original relative scales. For the dummy root it is \(O(\sigma h_0^{-3})\) where \(h_0=|u-v|\ge1/(B M^{10})\). To verify this directly, in \(T_0,T_0^2\)-scaled transverse coordinates, each later \(F_{T'}\) and \(F'_{T'}\) is uniformly bounded because \(T'\ge T_0\). The total sums of later horizontal, slope and transverse increments are \(O(\sigma)\), by the same recurrence estimate as in the monograph. Hence normalized macro positions and slopes differ from their first-child values by \(O(\sigma)\), and dividing by the horizontal difference squared changes the normalized curvature by \(O(\sigma h_0^{-3})\), since \(\sigma\ll h_0\). All constants here are independent of \(B,k,H\).

Write \([w,Y]=pY_1-qY_2\) for \(w=(p,q)\). Solve
\[
 [w,C_{ij}]=[w,C_{ji}]=1,\quad
 \ell=2x_i-[w,V_i],\quad c=x_i^2-[w,Y_i]-\ell x_i .
\]
The normalized determinant of the two unperturbed curvature rows has magnitude \(|u-v|D/9\), \(D=u^2+4uv+v^2\). The unperturbed solution is \(p/T=3(u+v)/D,\ q/T^2=6/D\). The normalized perturbed solution error is \(O(\sigma h_0^{-4})\) at the dummy root and \(O(M^{-139})\) at genuine levels; this follows by subtracting the equations and using the inverse bound \(O(1/h_0)\). In particular all matrices are invertible and both ratios are \(1+O(M^{-10})\), uniformly even for enormous \(B\).

The macro quadratic support \(x^2-[w,Y]-\ell x-c\) vanishes at exactly \(i,j\) and is positive at every third leaf. Indeed the monograph's proof is unchanged at genuine levels, including comparisons diverging earlier at the new dummy root: for a different level of parameter \(T'\) its normalized factor is
\[
 (1-r)^2+O(M^{-10})(r+r^2),\qquad r=T/T',
\]
positive by the parameter separation (now also true between the dummy and any genuine parameter). For a third child at the same first-divergence level, the unperturbed factor from reference leaf \(i\) is exactly \((z-v)^2/D\). At genuine levels the error is \(O(M^{-130})\); at the dummy level it is \(O(\sigma (B M^{10})^4)\), which is \(o((B M^{10})^{-2})\) with the chosen \(\sigma\), uniformly in \(B\). For a leaf that follows one of \(i,j\) at this level, use that leaf as reference, switching to the different-level estimate. This covers every third leaf. The two reference formulas agree because both have the same \(\ell,c\). No limit as \(B\) increases was used for any single finite configuration.

## 2. Actual prescribed tetrahedra inside each root child

For a sufficiently small \(\lambda>0\) use actual physical sites
\[
 X_{ib}=x_i+\lambda b,\quad Z_{ib}=Y_i+\lambda bV_i+\lambda^2 B_b,\quad
 P_{ib}=(X_{ib},\lambda^2 Z_{ib})\in\mathbb R^3 .
\]
Any two macro leaves first differing at genuine level \((a,h)\) have a strictly empty actual sphere through \(P_{ia},P_{ih},P_{ja},P_{jh}\), by the original four-contact proof (the invertible limiting system above and the original strict pair-support estimate for \(b^2-[w,B_b]\)). Every third leaf stays strictly on the correct side by section 1. Thus within each root child the entire designated original paired-leaf hypergraph is preserved, regardless of the other root children. We did not prescribe any dummy-root four-contact facets.

## 3. New one-contact-per-leaf lift: ALL cross-root pairs are actual edges

Take any two macro leaves \(i,j\) in different dummy-root children. Their common macro support has \(T=T_0\). For every two micro labels \(b,c\) whatsoever (including different labels and nonadjacent indices), we construct a strictly empty sphere having exactly the two contacts \(P_{ib},P_{jc}\).

At the root normal we have \(|p|\le 2T_0,\ |q|\le2T_0^2\) for all sufficiently large \(k\). Since \(B_{r,1}\in[0,16k^2]\) and \(B_{r,2}\in[0,1]\), for every \(r,b\)
\[
 |[w,B_r-B_b]| < 1/4 .
\]
Consequently every label \(b\) is a unique strict minimizer among the local indices of \(r^2-[w,B_r]-2br\): subtracting its value at \(b\) leaves \((r-b)^2-[w,B_r-B_b]>3/4\) for every different integer \(r\).

For the actual \(\lambda\) sites choose the four unknowns \(w_\lambda=(p_\lambda,q_\lambda),\ell_\lambda,c_\lambda\) by four linear equations. Two are the exact contact equations
\[
 R_i(b)=R_j(c)=0,\quad
 R_i(r):=X_{ir}^2+\lambda^4\|Z_{ir}\|^2-[w_\lambda,Z_{ir}]-\ell_\lambda X_{ir}-c_\lambda.
\]
The two additional equations prescribe the two micro linear slopes independently:
\[
     2x_i-[w_\lambda,V_i]-\ell_\lambda=-2\lambda b,\qquad
     2x_j-[w_\lambda,V_j]-\ell_\lambda=-2\lambda c .
\]
At \(\lambda=0\) these four equations are exactly the two macro value and two macro tangent equations. Eliminating \(\ell,c\) gives the invertible \(C_{ij},C_{ji}\) system of section 1. Hence the actual linear system has an invertible matrix for sufficiently small \(\lambda\) and its solution converges to the common macro support. At all third macro leaves the power \(R_l(r)\) tends to a strictly positive macro value. For any other index \(r\neq b\) in the first leaf the exact difference is
\[
 \frac{R_i(r)-R_i(b)}{\lambda^2}
  =(r-b)^2-[w_\lambda,B_r-B_b]
      +\lambda^2(\|Z_{ir}\|^2-\|Z_{ib}\|^2).
\]
It tends to the strictly positive quantity proved above, and the same calculation holds with \(c\) in the other leaf. Thus every other site has strictly positive power. In the physical coordinates \(P=(X,\lambda^2 Z)\), \(R\) is an ordinary Euclidean sphere power. Its center is \((\ell_\lambda/2,\ p_\lambda/(2\lambda^2),\ -q_\lambda/(2\lambda^2))\) and constant is \(-c_\lambda\). Two distinct contacts show that its radius is positive. This proves the actual geometric edge, not merely an asymptotic contact or a pair incidence: inverse stereographic projection of the power gives an affine functional zero exactly on these two sphere points, strictly positive at every other point.

This argument works simultaneously for all cross-root pairs because a finite configuration has finitely many strict tests. Crucially, the micro slopes can be prescribed independently at the two leaves; the local one-point condition is fundamentally weaker than prescribing arbitrary two-point chords.

## 4. Uniform rational precision and simultaneous general position

All macro and micro coefficients have bit lengths \(O(\log n)\) when \(N_k\le n\) and \(B=\lceil n/N_k\rceil\). More precisely they share a common denominator of polynomial size in \(n\): the genuine subtree expression uses the monograph's denominator
\(D_* =6m^4 M^{400H+24k+40}\prod_j(h_j-a_j)^4\), whose log is \(O(\log N_k)\). The additional root digits have denominator \(BM^{10}\), occurring in at most four factors of each recurrence summand. The inverse root parameter \(T_0^{-1}=16k^2 M^{20}\) is integral. The new scale contributes at most \(\sigma^{-2}=(BM)^{800}\); a polynomial extra factor thus clears every additional denominator, including cross terms between root and subtree. The recurrence sums give numerators of polynomial magnitude in \(n\), since the two scaled root functions and slopes have inverse-parameter magnitude polynomial in \(k,M\), and all scales are at most one.

For every designated tetrahedron the original fixed-degree affine/cospherical determinant sign argument applies uniformly, with this enlarged denominator. For the two-contact edge system in section 3, Cramer's rule gives a common determinant denominator, with numerators and denominator polynomials in \(\lambda\) of bounded degree, and rational coefficient common denominators and magnitudes polynomial in \(n\). Substitute into every power test and multiply by the determinant (then record its sign separately); the numerator is again a bounded-degree polynomial of polynomially bounded rational coefficients. Clear these common denominators once per test. All tested polynomials (system determinant and each noncontact power numerator, as well as affine tetrahedron determinants) are nonzero because their signs were just proved for sufficiently small positive \(\lambda\). Removing the lowest zero coefficients exposes a nonzero integer constant. The same dominating-first-coefficient argument as in the monograph allows one \(\lambda=n^{-C}\) for an absolute integer \(C\) sufficiently large, independent of the number of tests, giving every prescribed strict test simultaneously. All physical sites, all sphere parameters, and each strictly nonzero power margin now have rational bit lengths \(O(\log n)\); every nonzero point separation is at least \(n^{-O(1)}\). This also gives the required actual root-child separation scales.

Delete surplus labels to retain exactly \(n\) sites; a deletion does not destroy any strict support whose contacts survive. Make them general position (no four coplanar, no five cospherical) by tiny rational perturbations exactly as in the monograph's grid argument. Strict tetrahedron support persists by fixed-degree determinant margins. For each prescribed edge sphere of center \(z\) and contacts \(a,b\), after perturbation to \(a',b'\) replace its center by
\[
 z'=z+\frac{\|a'\|^2-\|b'\|^2-2z\cdot(a'-b')}{2\|a'-b'\|^2}(a'-b').
\]
The two new contacts are exactly equidistant; choose the new radius as their common distance. This center and every other power comparison vary continuously, with polynomially bounded derivatives on a sufficiently small neighborhood because the original center and coordinates are polynomially bounded and all pair separations are inverse-polynomial. The original noncontact power margins are inverse-polynomial. Thus one inverse-polynomial perturbation bound preserves all edge witnesses at once, as well as the tetrahedra. The monograph's common polynomial-sized rational grid can avoid every forbidden plane/sphere successively, keeping bit lengths \(O(\log n)\). This deals also with accidental exact degeneracies of the unperturbed root-copy sites.

Finally inverse stereographically project the \(n\) distinct points onto the unit \(S^3\). The lift is rational with bit lengths \(O(\log n)\); the strict supports remain strict. The general-position hull is full-dimensional and simplicial, and every point is a true vertex by strict sphere convexity. Every specified cross-root pair is an edge, and every surviving designated original tetrahedron is a facet.

## 5. Independence and missing-degree estimates

There are at most \(N_k\) sites in any root child, hence each vertex has at most \(N_k-1\) nonneighbors, since section 3 proves all cross-root pairs. The largest facet-independent subset restricts, in each root child, to an independent subset of the original full designated block: it cannot contain a designated four-contact set even if other labels of its block have been deleted. The monograph's exact block bound is \(N_k(1/k+(k-1)/(2m))\). Summing over the \(B\) children gives the stated estimate. Since \(\ln N_k\sim k^2\ln k\), maximizing \(k\) subject to \(N_k\le n^\epsilon\), or \(N_k\le n/(\log n)^A\), gives the displayed rates; the ratio of consecutive logarithms tends to 1. For arbitrary \(g\to\infty\) use \(N_k\le\min(g,\sqrt n)\), which forces \(k\to\infty\) and \(BN_k/n\to1\).

The construction proves simultaneously vanishing independent fraction and near-neighborliness to arbitrary slowly divergent absolute deficit. It does not improve the unrestricted independence-rate bound of the monograph, assert small independence for an exactly complete graph, or claim that all root-crossing tetrahedra exist. In fact the known designated pair mechanism can suppress nonadjacent micro vertices at genuine levels, which is why the dummy root uses one contact per leaf instead.

## 6. Literal independent controls

`replay.py` uses deliberately reduced positive hierarchy scales for two finite rational banks: 20 sites (five 4-site root children, k=2) and 48 sites (two 24-site root children, k=3). It independently solves every macro tangency system, verifies 2,370 macro support values and 464 local unique-label micro comparisons, then solves the actual four-equation sphere system and verifies all 736 cross-root pair witnesses and all 61 designated internal tetrahedra before and after a deterministic minute rational coordinate perturbation. It reconstructs each perturbed pair center by the displayed equal-distance correction and recomputes every tetrahedron sphere through its four actual perturbed contacts. There are 33,636 exact physical power signs and 33,636 actual inverse-stereographic affine support signs before perturbation, and exactly the same counts afterward. The 20-site bank has exhaustive 4,845 affine and 15,504 cospherical nonzero minors certified modulo the prime 2^61−1; the 48-site bank uses 10,000 deterministic random samples of each kind (not an exhaustive general-position certificate for that bank). All 68 lifted points have exact unit squared norm. Independent combinatorial leaf-mask search certifies exact designated-block independence numbers 3 and 16, visiting 8 and 93,142 states. Its bound is 3 and 20, respectively. Native Fraction/integer-sign replay exited zero; literal stdout summary in `results.json`. No floating approximation or convex hull package is needed. The larger finite bank does not claim full general position, but every displayed support is still literal, with exactly its two or four contacts. The general construction has a separate proof of uniform generic perturbability.
