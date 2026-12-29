# C2: common mean-residual anchors, two line tubes, and a sharp line-only control

This note gives a direct algebraic-to-geometric consequence of low evaluation rank with **nonuniform first-moment errors**. The anchors, their affine hull, and their line pairs are common across all residual magnitudes. We then verify why even the resulting line-distance moment alone cannot close the ten-equation first-moment endpoint. No bare-first-moment endpoint is claimed solved here.

## Mean-residual max-volume basis

Let \(V_i=V(x_i)\) be vectors in a fixed finite-dimensional Euclidean coefficient/evaluation space, and let \(U\) be a subspace whose projected columns span dimension \(r\). Write \(p_i=\Pi_U V_i\), and let \(\sigma_i\ge\|V_i-p_i\|\) be any pointwise error bounds. For positive sample probabilities \(w_i\) summing to one put \(M=\sum_iw_i\sigma_i\). Suppose \(M>0\); the zero case follows by an ordinary exact basis. Define normalized projected columns
\[
                        y_i=\frac{p_i}{1+\sigma_i/M}.
\]
In coordinates on their \(r\)-dimensional span choose \(r\) of these columns maximizing the absolute basis determinant. Denote their indices by \(a_1,\dots,a_r\). This determinant is positive in absolute value since the columns span. Every normalized column has unique expansion \(y_i=\sum_j\lambda_{ij}y_{a_j}\), and Cramer's rule gives \(|\lambda_{ij}|\le1\): otherwise substituting that column for the corresponding basis column would increase the absolute determinant. Undoing the normalizations gives
\[
   p_i=\sum_jc_{ij}p_{a_j},\qquad
   c_{ij}=\lambda_{ij}\frac{1+\sigma_i/M}{1+\sigma_{a_j}/M},\qquad
   |c_{ij}|\sigma_{a_j}\le M+\sigma_i.
\]
Hence, simultaneously for every point,
\[
 \boxed{\quad
       \left\|V_i-\sum_j c_{ij}V_{a_j}\right\|
             \le rM+(r+1)\sigma_i=:E_i .
              \quad}
\]
In particular \(\sum_iw_i E_i=(2r+1)M\). This argument also works when the residual norms and the triangle inequality are in a different norm from the inner product used to define the projection, provided \(\sigma_i\) actually bounds that residual and forms are paired using the corresponding dual norm. There is no condition-number assumption on the chosen basis. A large-residual anchor is automatically multiplied by a smaller coefficient, which is the point of the weighted normalization.

For \(M=0\), positivity of the weights forces all residuals to vanish, and any basis of the projected columns gives an exact combination. If the original subspace has larger dimension than the actual projected span, use the latter dimension.

## A common spherical scaffold of lines and an affine flat

Apply this to quadratic evaluation on \(S^3\), in the given fixed coefficient inner product on the 14-dimensional quadratic restriction space. For affine forms with unit spatial normal and constant of absolute value at most one let \(B_1\) bound their coefficient norm; let \(B\) bound the norm of the product of any two such factors. Such constants depend only on the fixed coefficient inner product. In particular if \(m=10\) orthonormal moving equations have residual \(\delta_i=\max_j|F_j(x_i)|\), take \(U\) their orthogonal complement (dimension four), and \(\sigma_i=\sqrt{10}\delta_i\). Thus a first moment \(M_1\) for \(\delta_i\) furnishes \(M=\sqrt{10}M_1\).

Take the four anchors as above when the projected rank is four. If the rank is smaller and the sample has at least four distinct positions, pad by arbitrary extra distinct sites; the linear approximation still uses only the original basis anchors, so every form vanishing on the enlarged four-anchor set still has the same error bound. Samples of fewer than four distinct positions are trivial for hitting.

Let \(H\) be the affine hull of the four anchors. At \(x_i\), choose a unit normal residual direction to \(H\) and an affine factor vanishing on it, whose absolute evaluation at the site is its distance to \(H\). All anchors are on the unit sphere, so the constant is of absolute value at most one. Pairing with the approximation gives
\[
                           d(x_i,H)\le B_1E_i .
\]
For any partition of the four anchors into two pairs, use an affine factor on each pair's line whose absolute evaluation at \(x_i\) is its Euclidean distance to that line. Their product vanishes at every anchor, so
\[
          d(x_i,\ell_{12})d(x_i,\ell_{34})\le B E_i .
\]
This holds for **all three pairings on the same anchor set**. In particular choose any pairing and assign each label to its nearer line. The mean squared distance to these **same two lines** is at most \(B(2r+1)M\), while the mean absolute distance to their common affine hull (dimension at most three) is at most \(B_1(2r+1)M\). This is a common, adaptive, coupled geometric scaffold controlled by the actual mean residual, rather than unrelated tube choices on each residual layer. The pointwise variant (bounded \(\sigma_i\)) in particular gives two line tubes with radius a constant times the square root of that bound, using this max-volume argument in place of a four-line-tube cover. We assert this simplification for rank four, not a new optimal tube-count theorem in every lower rank.

There is also a quartic anchor chord bound. A triangle with three distinct sites on the unit sphere has circumradius at most one; its circumcircle is the circle cut out by its affine plane. Hence
\[
             d(x,ab)\ge \frac{\|x-a\|\,\|x-b\|}{2}.
\]
Combining two such inequalities for either pairing yields
\[
                  \prod_{j=1}^4\|x_i-a_j\|\le4B E_i .
\]
When a site coincides with an anchor the product vanishes and this remains true. This is another common-anchor constraint, with a potentially helpful change of behavior when the anchors themselves cluster or are well separated.

## What mean distance to a line can, and cannot, prove

Here is an exact comparison that prevents misusing the necessary scaffold consequence. Let a finite spherical sample have residual distances \(d_i\) to one fixed affine line in \(\mathbb R^4\), or to the nearer of a fixed constant number of such lines. For fixed \(q>0\), put \(A_q=(N^{-1}\sum d_i^q)^{1/q}\). The paired-projection bound of \(11\text{-paired}\) gives
\[
                       \tau\lesssim_q R\ln(2+A_q/\gamma)
\]
in the separated affine test model, with the implicit constant additionally depending on the fixed number of lines. Indeed assign sites to the nearest line and extend each line to one affine two-plane. On the residual sublevel \(d_i\le\lambda\), the plane bound is \(O(R\ln(2+\lambda/\gamma))\) on each assigned piece; split the threshold into a constant number of shares within the layer. Now take layers at \(2^j\max(\gamma,A_q)\) and assign depth shares geometrically as \((1-2^{-q/2})2^{-qj/2}\). The layer fractions are at most \(2^{-q(j-1)}\) for \(j\ge1\) by Markov. Summing the resulting geometric series against its logarithmic factor proves the estimate, exactly as the general averaging argument in that chapter. No relation between the affine span of these fixed lines and the query parameters is assumed. Thus for squared line distance, a mean of order \(\gamma^2\) suffices for linear cost.

In contrast, **mean squared distance to even one fixed line of order \(\gamma^p\) for any \(p<2\) cannot uniformly ensure linear cost.** To see this use the existing full-logarithm true ellipse table and its \(S^3\) lift in \(11\text{-witnesses}\). For any required large inverse density \(R\), there is a finite strict table on coordinates \((x_0,h)\) with scores \(a+b x_0+c x_0^2+d h+f h^2\), \(c>0\), whose relevant heavy traces need \(\Omega(R\ln R)\) marks. Set \(t=\rho x_0,\ y=\rho^2 h,\ z=\rho^2 h^2\), and stereographically map \((t,y,z)\) to
\[
       x=(2t,2y,2z,1-L)/(1+L),\qquad L=t^2+y^2+z^2.
\]
The spherical score
\[
               (\rho^2 a+\rho bt+cL+dy+fz)/(1+L)
\]
is affine on the sphere, and after division by \(\rho^2\) tends to its given strict ellipse score. Its linear coefficient norm is bounded by a fixed constant of the finite table for \(0<\rho\le1\). Normalize these finitely many scores by a fixed sufficiently large factor. Their signs then persist and their separated margin is at least \(c_{\rm table}\rho^2>0\) for small enough \(\rho\). At the omitted south pole their unnormalized score is \(c>0\), so their negative sides give bounded physical open balls.

All lifted sites have distance \(O_{\rm table}(\rho^2)\) to the tangent line through the north pole along the first coordinate, because their second and third coordinates and fourth-coordinate displacement from 1 are of this order. Thus their mean squared distance is \(O_{\rm table}(\rho^4)\), and taking \(\gamma=c_{\rm table}\rho^2\) gives mean squared distance divided by \(\gamma^p\) tending to zero for any \(p<2\). This scaling can be performed after choosing each arbitrarily large finite full-log table and hence defeats any uniform linear bound based solely on such a line-distance moment. Together with the sufficient line-average bound just proved, the exponent 2 for mean squared line distance is sharp in this unrestricted separated-test sense.

In particular the rank-four anchor theorem with a first moment \(M_1=O(\gamma)\) provides mean squared nearest-line distance \(O(\gamma)\), not \(O(\gamma^2)\). The line-distance consequence alone cannot finish the ten-equation bare endpoint. The additional *joint* scaffold conditions, especially the common affine hull's mean absolute displacement and all pairings of the same anchors, still need to be exploited geometrically. The near-line hard tables above do not automatically have ten orthonormal equations with residual first moment at the required margin scale.

## Independent exact controls

The replay uses rational stereographic samples with 12 sites, three distinct support patterns (genuine 3D cloud on the sphere, small great-circle arc, structured transverse perturbations), and two positive weighting profiles each. In the homogeneous monomial evaluation coordinates it constructs a rational four-dimensional span, exactly projects using rational Gram inversion, and uses the rational L1 residual as a valid upper norm. For every profile it searches all 495 possible four-anchor bases and then checks exact Cramer coefficients, the rescaled residual products, and the total evaluation approximation. It computes affine-hull distance squared and all three paired line-distance products in rational arithmetic (using safe uniform coefficient norm bounds \(B_1=2,B=4\) for this monomial convention), and checks the quartic product of anchor chord distances. Across six controls the 2,970 candidate determinants, 288 normalized coefficients, 216 paired-line distance products, and every mean bound are exact.

A separate eight-site rational ellipse bank is scaled physically through the above stereographic map at factors \(\rho=2^{-4},2^{-8},2^{-12},2^{-16}\). All 237 strict query scores (48 distinct traces) at each scale retain every original incidence, have linear norm at most one after normalization, and omit the south pole. Across 7,584 exact rational site-sign checks the bank is unchanged. The ratio of mean squared tangent-line distance to the guaranteed separated margin falls from approximately 92.10 to 0.14095, 0.0005493 and 0.000002146. These finite scale checks illustrate the geometric mechanism; the general negative assertion uses the already established full-logarithm hard ellipse tables, not a claim that this eight-site bank witnesses an asymptotic logarithm.

The common anchor theorem is valid at the stated first-moment error without an approximation to the norm or conditioning assumption. The unresolved bare mean-residual endpoint is still a joint-geometry problem.
