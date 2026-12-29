# C2: anchor-simplex thickness further restricts the ten-equation first-moment gap

We refine the common-anchor-scale bounds for the ten-equation bare first-moment endpoint. A second geometric scale, the smallest altitude of the four anchor sites, gives two additional linear regimes. In particular a hypothetical full-logarithm first-moment obstruction must have a polynomially flattened anchor tetrahedron as well as a collapsing overall anchor diameter. These are necessary conditions, not an unconditional endpoint theorem.

Use the common residual-normalized max-volume anchor theorem with projected evaluation rank \(r\le4\), residual bounds \(\sigma_i\), first moment \(M\), and approximation errors \(E_i=rM+(r+1)\sigma_i\). In the ten-equation setting \(M=\sqrt{10}M_1\). Pad the anchors to four distinct sites with coefficient zero if necessary. Let \(A=\{a_1,\ldots,a_4\}\), let \(D\) be their chord diameter, and write \(H=\operatorname{aff}(A)\). Define the four complementary two-planes and minimum altitude
\[
 H_j=\operatorname{aff}(A\setminus\{a_j\}),\qquad
 h_j=d(a_j,H_j),\qquad h=\min_j h_j.
\]
The sphere contains no three distinct collinear sites, so each complementary two-plane is well-defined. If the four anchors are coplanar then \(h=0\). If there are fewer than four distinct sites in all, the hitting problem is trivial.

## A thin anchor simplex gives a fixed mean-distance plane

Choose an index \(j\) attaining the minimum altitude. An affine unit-normal factor \(L\) vanishing on \(H_j\), with absolute evaluation equal to the plane distance at a given point, has evaluations zero at the other three anchors and absolute value at most \(h\) at \(a_j\). Its coefficient norm is bounded by the fixed affine norm constant \(B_1\). Pairing with the evaluation approximation gives
\[
                     d(x_i,H_j)\le |c_{ij}|h+B_1E_i.
\]
The situation \(h=0\) is included. From the max-volume coefficient bound \(|c_{ij}|\le1+\sigma_i/M\), its average cost is at most 2. Consequently the empirical mean distance to this **single fixed plane** is at most \(2h+C M\). The first-moment layer transfer for paired projection, proved in the common anchor scale result, gives
\[
                         \tau\lesssim R\ln(2+(h+M)/\gamma).
                         \tag{1}
\]
In particular \(M_1=O(\gamma)\), \(h=O(\gamma)\) suffices for linearity. No stability of the anchor affine-volume determinant is required. Coplanar anchors always satisfy this condition.

## A thick anchor simplex gives four common small-radius groups

Suppose \(h>0\), so the four anchors are affinely independent in their affine three-flat \(H\). Let \(\lambda_j(x)\) be their affine barycentric coordinates on the orthogonal projection of \(x\) onto \(H\), extended as affine functions on \(\mathbb R^4\). They satisfy \(\sum_j\lambda_j(x)=1\) identically and \(\lambda_j(a_i)=1_{i=j}\). The affine factor \(h_j\lambda_j\) has unit spatial normal and absolute constant at most one, because it is essentially the signed distance within \(H\) to \(H_j\) and vanishes at another unit sphere anchor. For distinct indices \(j,l\), the product \(h_jh_l\lambda_j\lambda_l\) vanishes at all four anchors, so
\[
                        h_jh_l|\lambda_j(x_i)\lambda_l(x_i)|
                                          \le B E_i
]
by the same bounded coefficient norm and evaluation approximation. Every site has an index \(j\) with \(|\lambda_j|\ge1/4\), because they sum to one. Every other coordinate has magnitude at most \(4B E_i/h^2\). The projected point differs from \(a_j\) by \(\sum_{l\ne j}\lambda_l(a_l-a_j)\), so its chord distance to that anchor is at most \(12BD E_i/h^2\). The normal distance to \(H\) is at most \(B_1 E_i\) by the common scaffold theorem. Consequently
\[
                \min_j\|x_i-a_j\|\le C E_i(1+D/h^2).
\]
The mean distance to the nearest of the four fixed anchors is bounded by \(C M(1+D/h^2)\). Assign labels to the nearer anchor and take distance layers. Within each layer, each of the at most four pieces has diameter at most twice its radius cutoff. Paired diameter projection and the same first-moment geometric depth shares then give
\[
              \tau\lesssim R\ln(2+ M^2(1+D/h^2)^2/\gamma).
              \tag{2}
\]
In particular, if \(M_1=O(\gamma)\) and \(h^2\gtrsim D\sqrt\gamma\), the average radius bound is \(O(\sqrt\gamma)\), and the endpoint is linear. The estimates require no assumption on the sign of the affine barycentric coordinates, which can be negative.

## Intermediate regime: quantitative necessary shape of any full-logarithm failures

Combining (1), (2), and the earlier bounds from the paired far-anchor planes and the mean chord radius gives
\[
\begin{split}
 \tau\lesssim R\min\big\{&
 \ln(2+M/(D\gamma)),\ \ln(2+(D+M)^2/\gamma),\\
 &\ln(2+(h+M)/\gamma),\ \ln(2+M^2(1+D/h^2)^2/\gamma)\big\}.
\end{split}
\]
The expression involving \(1/h\) is omitted if \(h=0\), in which case (1) suffices. If \(M=0\), the earlier exact rank/anchor argument gives at most four distinct positions, also sufficient. The inequalities are all uniform in the sample, threshold and residual magnitude for the fixed coefficient norm.

Suppose now that \(M_1\le K\gamma\) and true separated queries have cost at least \(cR\ln R\) with fixed positive \(c,K\) and \(R\to\infty\). By exponentiating these four bounds, there exists a fixed \(\zeta>0\) and constants depending only on \(c,K\) and the coefficient norm such that for all large \(R\),
\[
\begin{aligned}
 D&\lesssim R^{-\zeta},&
 D&\gtrsim \sqrt\gamma R^{\zeta/2},\\
 h&\gtrsim\gamma R^\zeta,&
 h^2&\lesssim D\sqrt\gamma R^{-\zeta/2}.
\end{aligned}
\]
For the second and third bounds absorb the additive \(M=O(\gamma)\) into the growing lower bounds; for the fourth absorb the constant term in \(1+D/h^2\) into the growing expression after exponentiating (2). In particular
\[
                              h/D\lesssim R^{-\zeta/2}.
\]
A hypothetical full-logarithm obstruction thus requires both a collapsing coarse anchor diameter and a **polynomially flat anchor tetrahedron** in relative units, not simply a sample with a remote outlier. The thickness must lie strictly between the two sufficient regimes of plane proximity and small-radius group proximity. This is a new diagnostic constraint on the actual moving-equation problem.

For intuition only, if one ignores fixed logarithmic constants and writes \(D=\gamma^a,h=\gamma^b\) in the middle regime, the four logarithmic exponents from the estimates behave as \(a,1-2a,1-b,4b-1-2a\) where those terms are positive. Near \(a=1/3\), simultaneously costly terms require roughly \(1/2\le b\le2/3\) to stay at exponent at least \(1/3\). This is consistent with a parabolically flat local geometry. It is not an asymptotic classification, and the rigorous necessary conditions are the previous displayed inequalities in terms of \(R\) and \(\gamma\).

## Exact controls

The revised dependency-free replay retains all six rational mean-anchor controls. It computes each complementary-anchor altitude squared by exact rational projection. For the four full-affine-rank controls (the two weighting choices for each of two spherical stocks), it solves rational barycentric coordinates on the anchor span for every site, and verifies the six scaled pair-product inequalities per site and the nearest-anchor squared-distance bound using a safe rational L1 diameter upper bound: 288 exact barycentric product checks and 48 radius checks. For the other two controls the anchors on a great circle are truly coplanar (altitude squared zero); the plane case is handled instead. Across all six controls, 72 exact plane-distance/altitude inequalities are checked using squared rational expressions (by squaring the cross term after removing the two squared terms only when it is positive). The earlier exact basis, plane/chord and physical lift checks remain in the replay.

The result is an analytic conditional bound and a finite rational verification of its algebraic geometry. It is not a proof of the entire bare-first-moment endpoint, nor does it apply the probabilistic variance estimate to an unsupported rank assumption.
