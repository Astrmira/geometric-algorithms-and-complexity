# Anisotropic pair-line isolation: a full ten-equation regime with arbitrary transverse collapse

This gives a new all-test-direction linear first-moment regime for the genuine ten moving-equation common-collapse problem. The earlier pair-line shape condition required nondegenerate physical triangles after an isotropic normalization by the anchor diameter. Here all physical anchor lines may become nearly parallel: only a suitable **two-coordinate anisotropic projection** must have nondegenerate normalized triangles. Two complementary actual line-product arguments handle the low and high point-error cases. Unlike a radial-reflection recovery, the resulting near references are always the original four actual anchors, and no lower bound on the radius or orientation of their global affine slab is needed.

## 1. The anisotropic shape hypothesis

Keep the fixed weighted actual-anchor theorem for ten moving orthonormal quadratic restrictions on \(S^3\) at mean residual \(O(\gamma)\). Put \(h=\sqrt\gamma\). In the rank-four common-collapse case there are four actual anchors \(a_j\) of diameter \(D\), and point weights \(e_i\ge1\) of bounded first moment. Every original degree-two restriction vanishing at all four anchors satisfies the uniform pointwise bound \(C e_i\gamma\) times its coefficient norm. The already closed \(D\le h\) and small affine-rank cases can be treated separately; assume \(D\ge h\). We use no nondegeneracy assumption on their physical affine span beyond what is needed to choose four real anchors.

Choose any two orthonormal directions \(v_1,v_2\) in the original ambient space. For each label write its actual affine projected coordinates
\[
                  t_i=v_1\cdot(x_i-a_1),\qquad
                  y_i=v_2\cdot(x_i-a_1)
\]
and for anchor \(a_j\) write \(t_j^*,y_j^*\). Put \(U=\max_j|y_j^*|\). Then \(U\le D\), and the anchor coordinates \(t_j^*,y_j^*\) lie in fixed intervals of width at most \(2D,2U\). We assume for a fixed \(\kappa>0\):

* \(0<U\le D\) and \(U^2\ge \kappa D h\).
* The four **normalized two-dimensional actual projections**
\[
                            b_j^*=(t_j^*/D,y_j^*/U)
\]
have all four triangle areas bounded below by \(\kappa\). Their diameter is bounded above by an absolute constant; the area condition gives fixed positive lower bounds on their diameter and every pair separation.

There is no hypothesis on \(v_1,v_2\) relative to the common affine plane, nor on the radius of that plane's intersection with the sphere. In particular the result applies to the two natural tangent axes when the physical anchor shape collapses onto a line, but they are not the only permitted axes.

**Theorem.** Under these hypotheses, all original separated affine spherical tests have a common strong hitting set of size \(O_{C,\kappa}(R)\).

## 2. The normalized and original paired-line estimates are actual quadratic constraints

For an actual stock label set \(b_i=(t_i/D,y_i/U)\). In the normalized plane let \(L'_{jl}\) be the line through \(b_j^*,b_l^*\). For each of the three perfect matchings choose two unit affine factors in the normalized plane, vanishing on the associated pair-lines and attaining the absolute distances of \(b_i\) to those lines. Their affine constants are bounded since each factor vanishes at a bounded normalized anchor. Pull the factors back by the actual affine projection from the original coordinates \(x\) to \(b\). Their spatial coefficients have norm \(O(1/U)\), since \(U\le D\); their constants are also \(O(1/U)\), since \(a_1\) is a unit sphere point. The product is an original quadratic restriction of coefficient norm \(O(1/U^2)\) vanishing at all four actual anchors. The factors may depend on the target label, as permitted by the weighted scaffold. Hence
\[
 \Psi'(b_i)=\max_{(jl,ks)}
             \operatorname{dist}(b_i,L'_{jl})
             \operatorname{dist}(b_i,L'_{ks})
                            \le C e_i\gamma/U^2 .                  \tag{1}
\]
This holds for arbitrary normalized coordinates, not just a chart-near stock. No approximate spherical projection enters (1).

We also have the direct ambient version with the actual original affine pair-lines \(L_{jl}\) through \(a_j,a_l\):
\[
       \operatorname{dist}(x_i,L_{jl})\operatorname{dist}(x_i,L_{ks})
                            \le C e_i\gamma                        \tag{2}
\]
for each disjoint pairing. Choose original unit affine normal factors attaining those ambient distances; the constants are bounded because the lines contain actual unit sphere points. Their original quadratic product vanishes at all anchors. This is the previously established exact paired-line constraint.

Apply the earlier Euclidean pair-line lemma to the four normalized anchors. Their bounded diameter and lower triangle areas imply
\[
                  \Psi'(b)\ge c_\kappa\min_j\|b-b_j^*\|
                                      \quad(b\in\mathbb R^2).
\]
For clarity, near a normalized anchor select two incident lines with uniformly nonparallel directions; one of them has distance at least a fixed multiple of the distance to the anchor, and its opposing pair-line is uniformly far. Away from anchors on a compact set, a common zero of the three paired products would lie on a line from each matching; those lines form either a star or triangle, and noncollinearity excludes any common point other than their star anchor. For distant points, normalized line distances divided by radial distance converge uniformly to the corresponding directional sines; the same graph argument rules out a common asymptotic parallel direction. Compactness of the normalized tuple family gives a uniform constant. This lemma concerns the anisotropically normalized projections, not the collapsing ambient points.

Choose the closest normalized anchor \(j=j(i)\) with fixed tie-breaking. By (1),
\[
 \begin{split}
        \|b_i-b_j^*\| &\le C_\kappa e_i\gamma/U^2,\\
        |t_i-t_j^*| &\le C_\kappa e_i\gamma D/U^2
                                             \le C_\kappa e_i h . \tag{3}
 \end{split}
\]
Our goal is to bound the **whole ambient distance to an actual anchor**, including the two coordinates omitted by the projection. No radial geometry is needed.

## 3. Two useful consequences of the actual normalized triangle areas

Because the normalized \(y\)-coordinates lie in \([-1,1]\), any triangle with minimum and maximum normalized \(t\)-coordinates \(s_{\min},s_{\max}\) has area at most \(2(s_{\max}-s_{\min})\) by its bounding rectangle (the triangle's true area is no larger than that rectangle). Thus every triple has normalized \(t\) spread at least a fixed \(c_\kappa>0\). In particular the global \(t\) spread is at least \(c_\kappa D\). From any anchor \(a_j\) at least one other anchor \(a_k\) satisfies
\[
                              |t_k^*-t_j^*|\ge c_\kappa D.
\]
The length of their actual ambient chord is at most \(D\), so the unit actual line direction \(d_{jk}\) obeys \(|v_1\cdot d_{jk}|\ge c_\kappa\). Such a line has a **uniformly nonzero slope in the projected \(t\) coordinate**, even if the anchor shape is arbitrarily collapsed in the other physical directions.

Also sort the four anchors by their normalized \(t\)-coordinates, writing the sorted indices as \(j_1,j_2,j_3,j_4\). Both consecutive triples have \(t\)-spread at least \(c_\kappa D\), so the matching
\[
                            (j_1j_3,\ j_2j_4)                     \tag{4}
\]
has a uniformly nonzero \(t\)-slope on both of its actual lines. Ties are harmless: the triple-area bound rules out zero three-point \(t\)-spread, and the sorted matching uses nonzero gaps \(t_{j_3}-t_{j_1}\) and \(t_{j_4}-t_{j_2}\).

For later use, if \(L\) is an actual line through anchor \(a_s\) with \(|v_1\cdot d_L|\ge c_\kappa\), let \(x_L\) be the orthogonal projection of \(x\) onto that line. Then
\[
 \begin{split}
      |x_L-a_s|
           &\le c_\kappa^{-1}|v_1\cdot(x_L-a_s)|\\
           &\le c_\kappa^{-1}(|t(x)-t_s^*|
                                        +\operatorname{dist}(x,L)),\\
      |x-a_s|&\le C_\kappa(|t(x)-t_s^*|+\operatorname{dist}(x,L)).
 \end{split}                                                       \tag{5}
\]
This is an actual ambient line parameter estimate, with no bound needed on coordinates perpendicular to the projected plane.

## 4. Low-error labels: the opposite projected line separates

Let \(E_i=e_i\gamma/U^2\) (this is only an auxiliary local ratio, not the dyadic layer index). Take a small fixed \(c_0>0\), depending on the normalized shape constant and the bound in (3). Consider first \(E_i\le c_0\). Then \(b_i\) is within a sufficiently small fixed normalized distance of \(b_j^*\).

Choose \(k\) with \(|t_k^*-t_j^*|\ge c_\kappa D\) as above. The two remaining anchor indices are \(l,s\). The normalized triangle area of \(b_j^*,b_l^*,b_s^*\), together with the bounded projected side length, gives \(\operatorname{dist}(b_j^*,L'_{ls})\ge c'_\kappa>0\). By (3) and the choice of \(c_0\),
\[
                    \operatorname{dist}(b_i,L'_{ls})\ge c'_\kappa/2 .
\]
The anisotropic projection from ambient space to normalized space has spatial operator norm at most \(1/U\), and maps the actual line \(L_{ls}\) onto \(L'_{ls}\). Taking infima of distances along the original line therefore yields
\[
                    \operatorname{dist}(x_i,L_{ls})\ge c'_\kappa U/2.
\]
Apply the physical paired-line product (2) to obtain
\[
                    \operatorname{dist}(x_i,L_{jk})
                                  \le C_\kappa e_i\gamma/U
                                  \le C_\kappa e_i h,
\]
because \(U^2\ge\kappa D h\) and \(D\ge h\) imply \(U\ge\sqrt\kappa h\). The line \(L_{jk}\) has the uniform \(t\)-slope. Combine (5) with the physical \(t\)-error in (3):
\[
                                |x_i-a_j|\le C_\kappa e_i h.        \tag{6}
\]
This controls all omitted coordinates and uses only actual ambient lines, no radial branch.

## 5. High-error labels: choose a matching with two good physical \(t\)-slopes

For \(E_i>c_0\),
\[
             e_i h=E_i U^2/h > c_0\kappa D,\qquad
                              D\le C_\kappa e_i h.                  \tag{7}
\]
Thus the diameter of the original anchor set itself is cheap in the point's actual residual budget. Use the fixed sorted matching (4). By (2) at least one of its two actual lines, call it \(L\), has \(\operatorname{dist}(x_i,L)\le C\sqrt{e_i}\,h\le C e_i h\). Both lines have uniform \(t\)-slope by §3. Let \(a_s\) be either endpoint of the chosen line. For the normalized closest anchor \(a_j\) from (3),
\[
          |t_i-t_s^*|\le|t_i-t_j^*|+|t_j^*-t_s^*|
                      \le C_\kappa e_i h+D\le C_\kappa e_i h .
\]
Use (5) on the chosen line. Again \(|x_i-a_s|\le C_\kappa e_i h\).

Combining (6) and this high-error case proves the genuinely global all-coordinate near-anchor assignment
\[
                    \boxed{\min_{j\in\{1,2,3,4\}}
                                  |x_i-a_j|\le C_\kappa e_i h .}    \tag{8}
\]
It is valid for every actual label including all far outliers and any possible reflected hemisphere. It neither assumes projected radial normalization nor treats a tiny high-error mass as an ignorable mass.

## 6. Whole-stock first-moment allocation

Assign every actual label to the actual anchor provided by (8), e.g. a closest original anchor with fixed tie-breaking. Split into the original point-error layers \(e_i\le1\) or \(2^{j-1}<e_i\le E_j=2^j\). Each of the at most four anchor-layer parts has true physical chord diameter at most \(2C_\kappa E_j h\). The main monograph's paired-projection spherical diameter theorem therefore gives a strong net on that part's **actual** labels, at any assigned absolute threshold \(k_{fj}\), of size \(O_\kappa((n_{fj}/k_{fj})(1+j))\), including all original separated query directions.

Let \(p_{fj}=n_{fj}/N\), zero parts omitted, and allocate the global threshold \(k=N/R\) proportionally to \(\sqrt{p_{fj}(1+j)}\). The square of the allocation sum is \(O_C(1)\) by Cauchy--Schwarz using \(\sum p_{fj}2^j=O_C(1)\) and the finite number of anchors. Every heavy original query is heavy in some assigned part-layer. Summing the explicit nets gives the claimed \(O_{C,\kappa}(R)\). Only the first moment is used; the pointwise estimate (8) does not need to imply an \(O(\gamma)\) mean squared distance.

## 7. Why this is an additional full shape regime

One natural family has fixed \(H\)-intersection radius \(\rho>0\), longitudinal physical scale \(D\asymp h^{3/4}\), transverse scale \(U\asymp h^{7/8}\), and four anisotropically regular tangential projections, for example normalized keys proportional to \(0,1/3,2/3,1\) with heights proportional to \(0,1,-1,0\). Then \(U^2\asymp D h\), satisfying this theorem. Physical normalized triangle areas shrink like \(U/D\), and all ambient pairs can converge to a common unoriented line direction. The earlier isotropic triangle and nonparallel intersection conditions may fail. In a sphere slab of fixed positive radius the actual anchor curvature altitude can be of order \(D^2/\rho=h^{3/2}\), strictly between \(\gamma=h^2\) and \(h\), so neither previous altitude end regime applies. The cubic interpolation coefficients can grow faster than \(1/D\), making even the matched angular curve interval no larger than the old \(O(D)\) cone. The present theorem still yields a full simultaneous linear net.

The normalized two-coordinate area condition or \(U^2\gtrsim D h\) may fail at yet more degenerate shapes. This is a substantive new full shape protection in the intermediate collapse range, not a resolution of the unrestricted ten-equation endpoint.

## 8. Stronger anisotropic line assignment even when \(U^2<Dh\)

The two-case argument also gives a useful uniform structural statement **without** the scale condition \(U^2\ge\kappa D h\). Retain only \(0<U\le D\) and the anisotropically nondegenerate projected triangles. Equations (1)–(3), (4) and (5) still give the actual assignment to one of finitely many directed anchor-lines with nonzero \(t\)-slope, using the same small threshold \(e_i\gamma/U^2\le c_0\). In the low-error case we have ambient distance to the incident line at most \(C e_i\gamma/U\) and tangential-key error at most \(C e_i\gamma D/U^2\), before applying any comparison with \(e_i h\). In the high-error case \(D\le C e_i\gamma D/U^2\), and the chosen line's distance at most \(C\sqrt{e_i}\,h\) is at most \(C e_i\gamma/U\) because \(e_i\gamma/U^2>c_0\). The same projected \(t\)-error and line-slope argument therefore apply.

Assign each label deterministically to one such actual line \(f\) and its endpoint \(a_f\), of which there are at most twelve possibilities. If \(H\) is the global affine three-plane of the genuine rank-four case, take \(d_f\in H\) its unit direction, and let \(n_H\) be its normal. Write
\[
                   x_i=a_f+s_i d_f+w_i+z_i n_H,\qquad
                                      w_i\perp d_f,n_H .
\]
The pointwise bounds, with no \(U^2\ge Dh\) assumption, are
\[
              \boxed{
        |s_i|\le C_\kappa e_i\gamma D/U^2,\qquad
        \|w_i\|\le C_\kappa e_i\gamma/U,\qquad
        |z_i|\le C e_i\gamma .}                                    \tag{9}
\]
The last is again the actual global affine residual. The assignment is independent of the query. This is sharper than treating the entire stock by one pair-line tube of square-root error.

For \(U\ge h\), (9) improves both angular boundaries of the preceding line-tube directional reduction, also in a regime where the scale requirement for our full result fails:

* **Large axial slope.** For a normalized query with \(\theta=\|u_H\|\), write \(b_f=u_H\cdot d_f\). On a part and pointwise layer \(e_i\le E\), its score \(A+b_f s_i+u_H\cdot w_i+u_nz_i\) differs from its exact line score by at most \(C E\gamma(\theta/U+1)\). If
\[
                             |b_f|\ge\kappa_1 h(\theta/U+1),       \tag{10}
\]
the sign-uncertain key interval has length \(O_{\kappa_1}(Eh)\). Since the true transverse width is at most \(C E\gamma/U\le C E h\), every width-\(O(Eh)\) key tile is a true physical diameter piece of that same size. The fixed stride plus spherical tile nets, followed by first-moment layer allocation, gives a simultaneous linear net for every original query (10) heavy on that part. Its threshold is assigned independently of the query. This is a genuinely weaker axial-slope threshold than a fixed fraction of \(\theta\) when \(U/h\) is large and \(\theta\gg D\).

* **Small axial slope with near-normal query.** For queries with \(|u_n|\ge1/2\), instead suppose
\[
                             |b_f|\le K U^2/D.                     \tag{11}
\]
With orthonormal coordinates for the two components of \(w_i\), retain those two coordinates and the actual global signed height \(z_i\). Drop the fourth (axial) coordinate by a three-dimensional shear \(z_i\mapsto z_i+r_0 s_i\) for a grid value of \(r=b_f/u_n\). Its interval is \([-2K U^2/D,2K U^2/D]\). Grid spacing \(U^2/(8C_\kappa E D)\) requires \(O_{K,\kappa}(E)\) variants and changes every score on the pointwise layer by at most \(\gamma/8\), using the actual first bound in (9). All original signs are preserved. The simultaneous finite-configuration three-dimensional halfspace theorem gives cost \(O((n/k')[1+\ln E])\), and the same first-moment summation gives a linear net for all heavy queries (11) on that part. This small-slope upper boundary is \(U^2/D\), which can exceed the earlier \(\gamma/D\) weak-axial boundary by an arbitrarily large factor \(U^2/\gamma\).

Take the union over the at most twelve fixed directed-line parts, paying each fixed-share net. A heavy query whose relevant parts are each covered by one of (10), (11) is hit; more generally, the union hits any query heavy in its actual hits on parts where at least one of these conditions applies. For the intermediate near-global normal directions \(\theta\gg D\ge U\) this concentrates the remaining axial gap onto
\[
                      K U^2/D < |u_H\cdot d_f|
                                          < C\theta h/U           \tag{12}
\]
on the parts not yet paid by these nets. For an individual query, if all its sufficiently many hits are in parts outside this gap, the union hits it. Both bounds can also be made adaptive in the dyadic error layer, allowing the large-slope condition divided by \(E^a\) and the small-slope condition multiplied by \(E^a\) for any fixed \(a\ge0\); the width of a local tile or the number of finite shear configurations grows polynomially in \(E\), and the true layer net cost remains logarithmic in \(E\), as in the previous adaptive-cone theorem.

This does not close (12) in the entire regime \(U^2<Dh\); the two slope bounds need not overlap there. It gives a quantitative narrower residual direction gap and the uniform geometric decomposition (9) even below the full near-anchor threshold.

## 9. Independent exact physical replay

Three actual rational physical banks are built on \(S^3\) in the intermediate-collapse geometry. The first two have \(h=2^{-40},2^{-80}\), chart longitudinal scale \(h^{3/4}\), transverse scale \(h^{7/8}\), and anisotropically regular normalized anchor triangles. Both satisfy the full new shape condition, have \(D^2/h\ll1\), and have actual minimum simplex altitude squared strictly between \(\gamma^2\) and \(\gamma\). The third bank instead uses a smaller transverse chart scale \(h^{9/10}\), so it violates the full \(U^2\gtrsim Dh\) scale condition in this family; it tests only the stronger anisotropic line assignment (9), not an asserted all-direction result for that bank.

All three use actual original near anchors and six nearby perturbations, plus two genuine far radial-reflected labels each. The far labels have very large actual residual weights; the replay represents the bounded-mean labeled multiset exactly using a symbolic integer multiplicity of each original anchor. Such copies have identical evaluation rows and weight one, so the maximum-volume basis is unchanged by duplicating them. No astronomical stock is materialized. The weighted means are each verified below \(5/4\). The actual max-volume basis is independently selected among all distinct physical positions including the far outliers (1,485 determinant checks); the chosen four are the real original anchors in every bank. The 36 distinct labels have 144 exact Cramer bounds and 36 actual weighted reconstructions.

The replay checks 108 literal normalized paired-line product bounds and 108 additional **actual ambient** paired-line product bounds, all with exact squared distances. For the low-error branch it checks the normalized accurate-projection geometry, the opposite actual line's positive distance bound, and the incident line's residual bound. For the high-error branch it checks the real sorted matching's two key slopes and the actual nearby line. There are 30 low and six high cases. The first two full-shape banks have 24 actual original-anchor-near distance checks; the third bank deliberately does not assert that conclusion. All three check 36 exact affine-line axial-bound and 36 transverse-bound inequalities of the general decomposition (9). This includes the six physical far reflected positions, where the high-error case supplies the original-anchor-near distance when the full shape condition applies. The replay also independently tests the optional radial square identity/reference recovery on these specific banks, but the theorem uses the stronger actual paired-line argument and does not depend on those radial controls.

There are nine nontrivial same-assigned-part/layer diameter comparisons on distinct positions and 828 actual physical margin checks over 69 real separated affine tests. The analytic pair-line and threshold allocation prove the full all-direction result in the first two shape classes; the third's actual decomposition and the analytic shear/stride argument prove the narrower directional controls without claiming the full endpoint there.
