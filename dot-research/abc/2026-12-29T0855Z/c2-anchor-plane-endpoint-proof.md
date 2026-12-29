# C2: ten-equation bare-first-moment linearity under a common-anchor spread condition

The previous max-volume anchor scaffold gives one fixed set of at most four basis sites together with pointwise errors \(E_i=rM+(r+1)\sigma_i\), where \(r\le4\), \(\sigma_i\) bounds the low-rank evaluation residual, and \(M\) is its first moment. We now extract a stronger **mean distance to fixed affine two-planes** consequence and an independent mean-radius bound. For the ten-equation bare first-moment endpoint these imply two rigorously sufficient scale regimes and restrict the possible geometry of any full-logarithm failure. They do not close the remaining intermediate regime.

Use the standard separated affine tests on \(S^3\) with margin \(\gamma\) and inverse depth \(R=N/k\). Take the given fixed coefficient inner product and suppose the ten orthonormal equation residuals have mean \(M_1=N^{-1}\sum\delta_i\). As before take \(\sigma_i=\sqrt{10}\delta_i\), so \(M=\sqrt{10}M_1\), and choose the common anchor set from the residual-normalized projected max-volume basis. If needed, pad it by arbitrary distinct sites to have four anchors; the linear coefficients of padded sites are zero. If fewer than four distinct sites exist, the hitting problem is trivial. Write \(D\) for the chord diameter of these four anchor sites.

## Plane-product inequality and mean distance

For each anchor \(a_j\), let \(H_j\) be the affine two-plane of the other three anchors. Three distinct sphere sites are necessarily noncollinear, so this two-plane is well defined. For a point \(x_i\), take an affine form vanishing on \(H_j\) whose absolute value at this point is its distance to the plane, and an affine form vanishing at \(a_j\) whose absolute value is the chord length from that point to \(a_j\). Choose spatial unit normals; the constants have absolute value at most one. Their product vanishes on all four anchors. As in the common anchor theorem, its coefficient norm is bounded by a fixed constant \(B\), so the approximation of \(V(x_i)\) gives
\[
                    d(x_i,H_j)\,\|x_i-a_j\|\le B E_i
                    \qquad\text{for every }j .
\]
For every site, some anchor is at distance at least \(D/2\) (consider the two diameter endpoints and the triangle inequality). Thus
\[
                    \min_j d(x_i,H_j)\le\frac{2B E_i}{D}.
\]
The mean distance to the nearest of these four **fixed** affine two-planes is at most \(2B(2r+1)M/D\). This improves the earlier mean squared distance to lines in the regime where the anchors do not form a very small cluster: the two-plane distance is first power in the evaluation residual, divided by the common anchor scale.

If labels have mean distance \(A\) to a fixed constant number of affine two-planes, the existing paired-projection estimate yields
\[
                         \tau\lesssim R\ln(2+A/\gamma).
\]
To check this with only a first moment, assign each label to its nearest plane. Split sites into layers with distance bounded by successive \(\lambda_j=2^j\max(A,\gamma)\), first layer \(j=0\). On each layer split its assigned depth equally over the constant number of plane groups and apply the paired-projection pointwise plane bound to each. The global layer depth shares can be taken proportional to \(2^{-j/2}\). Since layer population fractions for \(j\ge1\) are at most \(2^{-(j-1)}\), the costs sum to the stated bound by a geometric series times the logarithmic factor. This is the existing averaging mechanism, now on the newly produced actual plane distances, not on the rank-defect powers.

We conclude
\[
                         \tau\lesssim R\ln(2+M/(D\gamma)).
                         \tag{1}
\]
In particular the bare first-moment hypothesis \(M_1\le K\gamma\) gives linear nets whenever \(D\) is bounded below by a positive constant. No fixed positive margin is assumed in this conclusion.

## Sharper mean radius from affine coordinates

A complementary bound follows by applying the actual anchor-evaluation approximation to the constant affine row and the four coordinate rows. With coefficient bounds depending only on the fixed inner product,
\[
 \left|1-\sum_j c_{ij}\right|\le C E_i,\qquad
          \left\|x_i-\sum_j c_{ij}a_j\right\|\le C E_i.
\]
Subtract \(a_1\) and write the right-hand differences as \(\sum_j c_{ij}(a_j-a_1)\). Since the normalized max-volume coefficients satisfy
\[
                       |c_{ij}|\le1+\sigma_i/M
\]
for each basis coefficient (and zero for padded anchors), their mean absolute sum is at most \(2r\). Thus the **mean chord distance to one anchor** obeys
\[
                         A_{\rm rad}=\frac1N\sum_i\|x_i-a_1\|
                                              \le C(D+M).
\]
This is stronger than applying the quartic chord-product estimate and taking a fourth root. It uses the same anchor basis, not a separate mean geometry.

For any spherical sample at mean radius \(A_{\rm rad}\) from a fixed spherical site, the existing paired-projection diameter estimate and the same first-moment layer argument give
\[
                    \tau\lesssim R\ln(2+A_{\rm rad}^2/\gamma).
]
In each layer the diameter is at most twice its radius cutoff, so the logarithm is \(\ln(2+C\lambda_j^2/\gamma)\); geometric depth-share summation still converges. Combining with (1) yields the two-scale estimate
\[
 \boxed{\quad
 \tau\lesssim R\min\left\{
       \ln(2+M/(D\gamma)),\;
       \ln(2+(D+M)^2/\gamma)
                          \right\} .\quad}
\]
Thus when \(M_1=O(\gamma)\), both \(D\gtrsim1\) and \(D\lesssim\sqrt\gamma\) guarantee linear nets. The two bounds involve a mechanically selected common anchor diameter, and explicitly display the remaining intermediate degeneracy.

## Consequences for possible bare-first-moment hard configurations

First, the ten-equation linear endpoint actually holds under a fixed nonconcentration condition in the original spherical frame. If mean pairwise chord length is bounded below by \(\kappa>0\), then by the triangle inequality its value is at most \(2A_{\rm rad}\le C(D+M)\). For small enough \(\gamma\) under \(M_1\le K\gamma\), this forces \(D\) bounded below in terms of \(\kappa\) and leads to linearity by (1). For \(\gamma\) bounded below, the ordinary paired-projection diameter estimate gives a constant logarithm and also linear cost. A lower bound on mean pairwise squared chord length implies one on mean chord length (chords are at most two), so this includes a fixed positive empirical total variance. A single far-away outlier is not enough: the condition is genuinely on spread of a positive fraction of the mass, rather than maximum site diameter.

Second, if a sequence under \(M_1\le K\gamma\) does have full logarithmic cost \(\tau\ge cR\ln R\) with \(R\to\infty\), its selected common anchor diameter obeys, for constants \(\zeta>0,C'>0\),
\[
           D\le C'R^{-\zeta},\qquad
           D+M\ge c'\sqrt\gamma\,R^{\zeta/2}.
\]
These follow by exponentiating the two upper bounds (adjusting constants for the additive 2 in the logarithms). The general trivial bounded-field estimate \(\tau=O(\gamma^{-3})\) on \(S^3\) also forces \(\gamma\) polynomially small in \(R\) for full logarithmic cost: cover the unit sphere by cells of diameter less than \(\gamma\), and select one label per occupied cell; all separated signs are constant on the labels of any such cell. Thus the mean pairwise chord tends to zero at a polynomial rate in \(R\) from \(A_{\rm rad}\le C(D+M)\). A hypothetical full-logarithm counterexample must live in a genuinely collapsing, intermediate anchor-scale regime in the original spherical geometry. This does not itself solve that regime; arbitrary spherical rescaling may worsen the normalized moving-equation residual relative to the transformed margin.

The zero-mean case \(M=0\) is easier: exact rank-four evaluation forces the chord product from the previous anchor theorem to vanish at every site, so every site is one of the four anchors and linear hitting is trivial. The above displayed denominators are only used with a distinct four-anchor diameter and nonzero error, with smaller supports handled directly.

## Independent rational computations

The replay extends the six exact rational rank-four anchor controls from the prior note (three 12-site geometries, each with uniform and unequal label probabilities). In addition to the exact max-volume coefficient and evaluation-residual checks, it computes the distance squared from each site to each of the four complementary-anchor affine two-planes, and the exact far-anchor chord squared. It verifies every plane-distance-times-chord inequality in rational arithmetic, and the squared nearest-plane bound multiplied by the squared anchor diameter. It also checks the common anchor chord relation directly using rational L1 coordinates (equivalent norm constants), the mean absolute coefficient sum \(\le2r\), and the mean chord bound derived from the affine equations. There are 288 new exact plane-times-chord controls on top of the earlier rank checks. The output includes the selected anchor diameter and mean coefficient sums; no numerical square-root comparison is used for a proof inequality.

The first-moment **nonconcentrated** case is now linearly controlled, with explicit anchor-scale diagnostics. No unconditional ten-equation or seven-equation endpoint assertion is made.
