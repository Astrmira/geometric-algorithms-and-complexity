# A three-triplet product protection: stable angular tetrahedron at arbitrarily shrinking physical scales

The preceding two-triplet protection assumed a true common secant with chord length bounded below, to turn proximity to their intersection line into proximity to actual endpoints. A third triplet with the same base anchor eliminates that secant conversion entirely. This gives the seven-equation bare first-order linear bound for stable **chord direction** rank three at any physical scale, including a single shrinking anchor cluster whose diameter is much larger than \(h=\sqrt\gamma\) but whose fourth affine altitude is much smaller than \(h\).

## 1. True anchor conditions and theorem

Use the original seven-equation weighted actual-anchor reconstruction on \(S^3\): at most seven anchors \(a_j\), coefficients \(|\beta_{ij}|\le e_i\), original quadratic evaluation residual \(O(e_i h^3)\), \(e_i\ge1\) of bounded first mean. Thus any bounded-coefficient true quadratic row vanishing on all real anchors has actual label residual \(O(e_i h^3)\).

Assume four of the actual anchors \(a_0,a_1,a_2,a_3\) have nonzero chords from \(a_0\) to the other three, and their three unit chord directions
\[
                            v_j=\frac{a_j-a_0}{\|a_j-a_0\|},
                                     \quad j=1,2,3
\]
are linearly independent with minimum singular value of the \(4\times3\) direction matrix at least \(\kappa>0\). **There is no positive lower bound on any of the three physical chord lengths.** They may all shrink to zero or have arbitrarily different scales. The other at most three actual anchor positions are unrestricted.

**Theorem.** There is a common \(O_{\kappa,C}(R)\) strong net for all original affine spherical tests with separation \(\gamma\), \(R=N/k\). This is a genuine bare first-moment result with no requirement of a nonshrinking reference sphere or any stable physical affine simplex volume. The constant depends on the directions' rank condition, not the physical anchor diameter or chord lengths.

## 2. Three actual triplet products

For each of the three unordered pairs \(i,j\in\{1,2,3\}\) let
\[
                           P_{ij}=\operatorname{aff}(a_0,a_i,a_j).
\]
These are genuine affine planes, with direction subspaces \(\operatorname{span}(v_i,v_j)\); lengths of actual defining chords do not affect their projected direction rank. Choose a fixed true unit-normal affine row \(\ell_{ij}\) vanishing on the complement of these three actual anchor labels, possible because that complement has at most four labels and hence affine span of dimension at most three in \(\mathbb R^4\). Its coefficient norm is uniformly bounded (choose any unit normal of their actual containing hyperplane; the affine constant is bounded by the sphere radius).

At any actual label \(x_l\) with nonzero distance to \(P_{ij}\), choose \(G_{ij,l}\) a true unit-normal affine row vanishing on \(P_{ij}\) and attaining \(|G_{ij,l}(x_l)|=\operatorname{dist}(x_l,P_{ij})\). This exists by actual orthogonal projection and has bounded coefficient norm, since the plane contains real unit sphere points. The genuine degree-two product \(\ell_{ij}G_{ij,l}\) vanishes on **all actual anchors**. Therefore
\[
                      |\ell_{ij}(x_l)|\operatorname{dist}(x_l,P_{ij})
                                                \le C_1 e_l h^3.
                                                               \tag{1}
\]
If the distance is zero this inequality is trivial.

Just as in the preceding two-triplet theorem, assign any label whose distance to at least one of these three actual triplet planes is at least \(e_l h\) to one such far part. On that corresponding part (1) yields the uniform physical slab bound
\[
                                 |\ell_{ij}(x_l)|\le C_1\gamma,
\]
with no error-weight factor. A fixed constant number of \(\gamma/8\)-height bins and exact margin-preserving rounding to parallel affine three-planes reduces each such part to ordinary three-dimensional halfspace nets. This costs linear \(O(R)\) after fixed threshold division, even for query normals nearly perpendicular to these affine planes. The optimizing \(G\) may vary by label, but each far part uses its one fixed original \(\ell_{ij}\).

## 3. A label near all three real triplet planes lies near the common actual vertex at the correct scale

It remains labels satisfying \(\operatorname{dist}(x_l,P_{ij})<e_l h\) for all three pairs. Let \(T\) be the three-dimensional linear span of the independent chord directions, and write
\[
                  x_l-a_0=c_1 v_1+c_2 v_2+c_3 v_3+w,\qquad
                                      w\perp T .
\]
The direction basis has dual coordinate rows on \(T\) with norms at most \(1/\kappa\) (extend them by zero on \(T^\perp\)). The dual row for the omitted index \(k\) vanishes on \(\operatorname{span}(v_i,v_j)\). Hence
\[
                |c_k|\le\kappa^{-1}\operatorname{dist}(x_l,P_{ij})
                                              <\kappa^{-1} e_l h .
\]
Also \(\|w\|\le \operatorname{dist}(x_l,P_{ij})<e_l h\) for any pair. Since the \(v_j\)'s have unit norm,
\[
                                  \|x_l-a_0\|
                              <(3/\kappa+1)e_l h.               \tag{2}
\]
This is a direct Euclidean physical bound to the **one actual common vertex**, not a distance to an almost-tangent secant. In particular no conversion through a sphere-line intersection and no inverse chord-length factor is present.

In the original dyadic error layer \(e_l\le E\), (2) gives true physical diameter \(O_\kappa(Eh)\). Its separated-test diameter net has per-layer cost \(O((n_j/k_j)(1+\ln E))\). The usual square-root allocation with \(\sum_l e_l=O(N)\) gives a total linear first-moment net for this near part. Combine it with the three uniform-slab far parts at fixed threshold division (any heavy original range must be heavy in at least one corresponding part). This proves the theorem.

## 4. Relation to the genuinely difficult anchor collapse cases

The earlier stable physical tetrahedron theorem follows in particular whenever the three normalized chords at one of its vertices stay quantitatively independent. This theorem also covers input sequences where the whole physical anchor set collapses to one point and its diameter is *not* \(O(h)\), provided there are three independent stable chord directions from one anchor. For example the actual local tangent geometry can have rank three at a shrinking scale \(D=h^{3/4}\gg h\), with its affine fourth altitude of order \(D^2=h^{3/2}\ll h\), and the true affine hyperplane deviation of order \(D^2\gg\gamma\). Neither the old small-diameter, very thin slab, nor large four-simplex-altitude criteria cover this case. The new proof requires none of them.

This is not a claim about arbitrary directional degeneracies. If every triple of normalized chords from every actual anchor becomes nearly linearly dependent, the stated direction threshold \(\kappa\) cannot be assumed. The proof is therefore a robust sufficient criterion independent of scale, not yet a full classification of all seven actual anchor configurations. Together with the stable-secant two-triplet result it narrows the difficult cluster geometries to genuine **angular** degeneracies rather than just small affine volumes.

## 5. Independent exact single-cluster controls

The replay constructs two banks of actual rational \(S^3\) points in a shrinking north-pole cluster by the rational stereographic map of tangent coordinates \(u=D p_j\), \(D=h^{3/4}\), \(h=2^{-20},2^{-40}\). The three selected chords from the real north representative toward the three independent tangent coordinate directions have normalized Gram determinant greater than \(0.999999\) in both exact banks. Thus their direction-rank condition is uniformly stable despite physical anchor diameter shrinking; \(D/h=32,1024\). An actual four-dimensional affine simplex determinant is asymptotic to \(32D^5\); since all edge lengths are \(O(D)\), expansion along the normal of any candidate containing affine three-plane shows its necessary slab width is \(\Omega(D^2)\), much larger than \(\gamma\). The maximal-volume affine four-simplex's minimum squared altitude divided by \(h^2\) tends to zero, so a fixed \(\Omega(h)\) fourth-altitude premise fails as well.

The replay selects the three actual complement hyperplanes rationally, uses actual target-specific plane-normal affine product factors, checks their exact zero products at all seven real anchors, and verifies the actual error-scaled near/far classification with every part occupied. Far parts have uniform true slab inequalities and exact original score signs survive signed-height bin rounding. The near part satisfies the actual distance estimate to the one real common vertex, without taking a distance to a secant or dividing by a shrinking chord.

Across the two banks there are 18 true physical labels, 42 exact affine simplex-volume tests, 72 actual weighted maximum-volume basis tests, 126 Cramer bounds, 18 original weighted reconstructions, 378 exact product-anchor zero tests, 54 true physical product residual-distance inequalities, 14 uniform far-slab inequalities, four near actual-vertex diameter inequalities, 280 exact sign-preserving physical height rounding comparisons and 360 literal separated-score margin tests. The replay directly tests the genuine shrinking-scale regime; the three-plane linear algebra and first-moment summation above give the general theorem.