# Ten moving equations: angular four-anchor certificate and the actual rank-four great-circle obstruction

We work with the original affine spherical tests separated by margin \(\gamma\), on a finite labeled stock \(X\subset S^3\). Let \(V(x)\) denote the normalized fourteen-dimensional quadratic evaluation vector in the fixed coefficient inner product. Under ten orthonormal moving equations with residual at most \(\delta\), its distance to their four-dimensional orthogonal complement \(W\) is \(O(\delta)\). Products of two unit-spatial-normal affine factors on the unit sphere have coefficient norm bounded by an absolute constant, as in the main four-tube lemma.

The following gives a genuinely local diameter-independent improvement: a fat four-anchor bank can collapse to a single physical point at arbitrary speed and still yields a logarithmic-in-error pointwise net, hence linear cost at the bare first mean. It also identifies the angular degeneration left to analyze. No universal ten-equation first-mean conclusion is claimed.

## 1. Matching products from any bounded actual four-anchor interpolation

Suppose \(a_1,\ldots,a_4\) are actual labels whose projections \(\bar V(a_j)\) form a basis of \(W\), and every projected evaluation has representation
\[
                      \bar V(x)=\sum_{j=1}^4 c_j(x)\bar V(a_j),
                      \qquad \sum_j |c_j(x)|\le C_* .              \tag{1}
\]
For instance choose a maximum-volume independent four-tuple of projected evaluations when their rank is four; Cramer's rule then gives \(|c_j|\le1\).

For any quadratic restriction \(Q\) of bounded coefficient norm vanishing on all four actual anchors,
\[
 \left|Q(x)\right|
  \le \|Q\|\left\|V(x)-\sum_j c_j(x)V(a_j)\right\|
  \le C(1+C_*)\delta .                                             \tag{2}
\]
For a pair of distinct anchors \(a,b\), there is an affine factor with spatial norm one vanishing on their entire affine line and attaining \(d(x,ab)\) in absolute value at the actual target \(x\): choose the unit normal along its orthogonal residual (the zero case is immediate). For any matching of the four anchors, multiply the factors of its two lines and use (2). Thus for every target,
\[
\begin{array}{l}
 d(x,a_1a_2)d(x,a_3a_4)\le C\delta,\\
 d(x,a_1a_3)d(x,a_2a_4)\le C\delta,\\
 d(x,a_1a_4)d(x,a_2a_3)\le C\delta.                                 \tag{3}
\end{array}
\]
These are actual Euclidean point-to-line distances in \(\mathbb R^4\), not distances after dropping a spherical coordinate.

## 2. Angular two-matching certificate

Take any two distinct perfect matchings of the four anchors. Suppose the sine of the unoriented angle between each edge line of the first and each edge line of the second is at least \(\kappa>0\). This includes the natural case in which every anchor triangle has all angle sines at least \(\kappa\); it imposes no lower bound on the anchor-bank physical diameter or chord lengths.

For any actual target, (3) picks at least one edge line of each matching with distance at most \(w=C'\sqrt\delta\). Edges of distinct perfect matchings of \(K_4\) necessarily share an anchor, say \(a\). The two chosen lines meet there; their angular sine is at least \(\kappa\). If \(r=d(x,a)\), take the orthogonal projection \(y\) of \(x\) on the first line. Then \(d(y,a)\ge r-w\), while \(d(y,\text{second line})\le2w\). Hence
\[
                             r\le w+2w/\kappa .                    \tag{4}
\]
Every original label lies in one of four actual physical balls of radius \(C_\kappa\sqrt\delta\), centered at the anchors.

The main paired-projection diameter estimate (11-paired.tex) applied on these four disjointly assigned pieces yields
\[
                   \tau_k
                    =O_{\kappa,C_*}\bigl((n/k)\ln(2+\delta/\gamma)\bigr).
                                                                    \tag{5}
\]
Give each nonempty piece an absolute threshold proportional to its population; every original heavy trace qualifies in one piece. The factor four is absorbed. In particular at \(\delta\le E\gamma\), \(E\ge1\), the multiplier in (5) is only \(1+\ln E\).

This theorem applies to any bounded interpolation (1), not merely a maximum-volume quadruple. If the same fixed \(\kappa,C_*\) condition is available on each dyadic residual layer of a moving ten-equation stock, then the bare first mean \(N^{-1}\sum\delta_i=O(\gamma)\) gives linear net cost \(O(R)\). Allocate layer thresholds with shares proportional to \(\sqrt{p_j(1+j)}\), where \(p_j\) is the layer mass and \(E_j=2^j\); bounded first mean gives \(\sum p_j 2^j=O(1)\) and
\[
                  \left(\sum_j\sqrt{p_j(1+j)}\right)^2
                       \le \left(\sum_j p_j2^j\right)
                            \left(\sum_j(1+j)2^{-j}\right)=O(1).
\]
Thus the result covers genuinely shrinking well-angled configurations, as distinct from a previously treated fixed positive diameter condition.

## 3. Direct physical fat quadruple criterion: no maximum-volume selection needed

Let \(D\) be the actual physical diameter of the whole pointwise layer. Suppose it contains four anchors such that every triangle among them has every altitude at least \(\kappa D\), for a fixed \(\kappa>0\). If \(D=O_\kappa(\sqrt\delta)\), the entire layer is a single diameter piece and (5) already holds. Otherwise we can ensure \(\delta\le c_\kappa D^2\) for a sufficiently small constant \(c_\kappa>0\).

For each anchor \(a_i\), choose a unit-spatial-normal affine factor vanishing on a line through two other anchors and attaining the distance at \(a_i\), and a second one vanishing at the remaining anchor and attaining its distance at \(a_i\). Their product \(Q_i\) vanishes on the other three anchors, has bounded coefficient norm and, by the altitude and pair distance bounds,
\[
                          |Q_i(a_i)|\ge \kappa^2D^2 .
\]
On the entire stock \(|Q_i(x)|\le D^2\), since each factor vanishes at at least one actual anchor and has unit spatial norm.

The four-by-four matrix of projected evaluations \(\langle Q_i,\bar V(a_j)\rangle\) differs entrywise from the diagonal matrix of actual \(Q_i(a_j)\) by \(O(\delta)\). For \(\delta\le c_\kappa D^2\), it is invertible and its inverse has norm \(O_\kappa(D^{-2})\). In particular the four projected anchor vectors form a basis of \(W\). For every target, \(|\langle Q_i,\bar V(x)\rangle|\le D^2+O(\delta)\); solving this system proves bounded interpolation (1), with a constant depending only on \(\kappa\). Every angle sine of any two lines meeting at an anchor is bounded below by \(\kappa\), since the opposite altitude is at least \(\kappa D\) and the relevant chord length is at most \(D\). Section 2 applies.

This is a direct, scale-uniform **geometric** certificate for ten equations with arbitrary moving coefficients. It does not require the chosen physical quad to be a maximum-volume quad in evaluation space. Its validity is independent of whether \(D\) tends to zero with \(\gamma\), and even of the relative rate of that collapse until the trivial diameter case applies.

## 4. Exact structure of the remaining angular defect

Retain only the bounded interpolation assumption (1), with no angle restriction. Fix any \(T>2\). If an actual target \(x\) has distance greater than \(T w\) to **every** anchor, select one \(w\)-close line from each of the three matchings in (3). For any two chosen lines their common anchor \(a\) obeys the same estimate as (4) with the actual angle sine \(\sigma\), namely \(d(x,a)\le w+2w/\sigma\). Thus
\[
                        \sigma< 2/(T-1)                           \tag{6}
\]
for all three pairwise angular sines (if the lines coincide, the inequality is automatic). The three distinct chosen edges, one from each perfect matching of \(K_4\), meet pairwise in graph endpoints. Any three pairwise incident distinct edges of \(K_4\) either form a star with one common anchor or the three sides of one anchor triangle. There are precisely four choices of either type.

Consequently every actual label outside the four radius-\(Tw\) balls must lie within \(w\) of each line in one of these eight almost-collinear chord bundles. This is a necessary geometric degeneration of any ten-equation pointwise layer not already handled by the four-ball diameter theorem; it allows shrinking chord lengths and variable degeneracy parameters. It does not prove that such almost-collinear bundles have small hitting sets at the bare first mean. In particular one cannot infer a uniform four-ball diameter cover merely from rank four, as the next actual control shows.

## 5. A true rank-four great-circle arc obstructs an unconditional small-diameter cover

Let
\[
                 x(t)=\frac{(2t,0,0,1-t^2)}{1+t^2}\in S^3,
                    \qquad |t|\le 3d,\quad d\downarrow0 .
\]
The four actual anchors have parameters \(-3d,-d,d,3d\). In the monomial evaluation coordinates (one fixed basis of quadratic restrictions), the vector
\[
                           U(t)=(1+t^2)^2V(x(t))
\]
is a vector of polynomials of degree at most four. Four-point Lagrange interpolation in \(t\) therefore gives
\[
 U(t)-\sum_{j=1}^4 \ell_j(t) U(t_j)
                      =u_4\prod_{j=1}^4(t-t_j),
\]
where \(u_4\) is the fixed vector of fourth coefficients, and \(\ell_j\) are the ordinary cubic-cardinal polynomials. On \([-3d,3d]\) the \(\ell_j(t)\) are uniformly bounded after scaling \(t/d\). Dividing by \((1+t^2)^2\) shows the true evaluation vectors lie within \(O(d^4)\) of the four-dimensional span of the anchor evaluations. Those four vectors have rank four for every \(d>0\) small, since the pure restricted quadratics span the full quartic numerator polynomials on the circle and these four parameters are distinct.

Choose the ten orthonormal restrictions spanning the orthogonal complement (or any fixed equivalent coefficient norm for verification). The pointwise residual is \(O(d^4)\). Take \(\delta\asymp d^4\) and the actual midpoint \(x(0)\), whose distance to every anchor is \(\Omega(d)\), not \(O(\sqrt\delta)=O(d^2)\). More strongly, for any proposed bounded number \(B\) of diameter-\(O(\sqrt\delta)\) pieces, take a fixed finite number \(M>B\) of equally spaced keys on the arc. Their minimum chord distance is \(\Omega_M(d)\), while \(\sqrt\delta=O(d^2)\). As \(d\to0\) every such diameter piece contains at most one label, so no universal bounded cover of that diameter is possible for ten equations.

This is a **method obstruction**, not a geometric lower bound on the strong net. Actual affine cap traces on one great circle are circular intervals (or empty/full), and admit the circular stride net of size at most \(\lceil N/k\rceil\). Thus a truly one-dimensional, rank-four, collapsing arc is exactly the sort of exceptional long thin shape that must be handled by its ordered geometry rather than by forcing it into small balls.

## 6. Independent exact physical controls

The replay has three true shrinking square-scaffold banks (\(d=2^{-8},2^{-20},2^{-40}\)), each with 24 actual rational \(S^3\) points. The four square anchors have constant latitude and form a fat physical quadruple. The other points are perturbed at order \(\delta/d\) in stereographic tangent coordinates. Bilinear interpolation on the two physical horizontal coordinates gives an explicit bounded combination of the four actual anchor feature vectors with residual \(O(\delta)\). The control checks all true sphere identities, independent anchor Gram rank4, 36 true altitude checks, 48 diagonal/off-diagonal quadratic isolations, 288 literal bounded interpolation coefficients, 72 rank-four residual bounds, 216 matching products and 72 actual small-ball assignments. The scaffold diameter shrinks freely in these controls.

Three independent great-circle banks at the same \(d\) scales each have 13 actual rational sphere labels over the full arc. Exact cubic Lagrange interpolation checks 39 rank-four residual inequalities and 156 bounded coefficients, with quadruple anchor Gram rank4; 234 actual pair-spacing inequalities verify that the arc is much too long to cover by four \(O(\sqrt\delta)\) balls. Nine non-anchor labels in each bank already lie outside even the radius-\(64\sqrt\delta\) anchor balls. These controls are realizable on the true sphere and explicitly exhibit the remaining aligned-degeneration mechanism rather than arbitrary residual matrices.

Dependencies: main 11-uniform.tex (ten affine restrictions / four tubes), 11-paired.tex (physical diameter estimate), 11-witnesses.tex (true spherical evaluation coordinate basis). This result is separate from the seven-equation virtual-precision closure.
