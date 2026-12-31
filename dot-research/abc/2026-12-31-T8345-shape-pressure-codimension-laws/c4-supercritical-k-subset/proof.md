# Supercritical ambient dimension for selecting k-point subsets

**Theorem.** Fix integers \(k\ge2,\ d\ge k+1\). Let \(P_n\subset\mathbb R^d\) be iid from a bounded density of bounded support that is bounded below by a positive constant on a nonempty open ball. Let \(E_{d,k}(P_n)\) be the minimum number of real SPD ellipsoid shapes up to positive scalar, each freely translated and scaled per request, that strictly select every unordered \(k\)-element subset. Then with probability tending to one
\[
 c\,\frac{n^{k-1}}{(\log n)^{d(k-1)}}
 \le E_{d,k}(P_n)\le
 C\,n^{k-1}(\log n)^{4(k-1)+1}.
\]
The same bounds hold for expectation. Hence \(E_{d,k}(P_n)=n^{k-1+o(1)}\) in exponent for every fixed \(d\ge k+1\). All SPD shapes are arbitrary and may adapt to the sample; the lower bound is not restricted to flat or needle-like ellipsoids.

This extends the separate k=2 theorem (c4_ambient_dimension_phase_final/proof.md), with a direct fixed-spectrum flat selection construction in each \(k\)-dimensional projection. The critical regime \(d=k\) is deliberately not claimed or used here; its lower argument must handle a different normal codimension. The regime \(k\ge d+1\) is generally impossible under positive local density: one can find \(d+1\) interior points forming a simplex containing a further sample point, and include its vertices plus any additional \(k-d-1\) sample points while excluding the contained one. For fixed \(k\), this impossible demand occurs with probability tending to one by taking positive-volume separated neighborhoods of a fixed simplex and its interior under the local density condition. Our supercritical theorem has no such issue.

## 1. Geometry: a flat ellipsoid selects a separated projected k-set

In \(\mathbb R^k\) take \(k\) affinely independent selected points in a fixed bounded support. They lie in a hyperplane \(H\) of unit normal \(N\). Suppose every outsider has perpendicular distance greater than \(A_0 h\) from \(H\) for sufficiently large fixed \(A_0\). Consider an \(h\)-net of unit normals modulo sign of size \(O_k(h^{-(k-1)})\) on \(S^{k-1}\), and choose one \(N'\) within Euclidean distance \(h\) of \(N\). Use the shape
\[
 Q=h^2 I+(1-h^2)N'(N')^T
\]
with eigenvalue \(1\) on \(N'\) and eigenvalue \(h^2\) on its orthogonal space. Center it at the arithmetic mean \(c\) of the selected points, which belongs to \(H\). For each selected \(p\), \(|N'\cdot(p-c)|\le h|p-c|\), giving \((p-c)^TQ(p-c)\le C_1h^2\) by the bounded support. For outsider \(z\), however, \(|N'\cdot(z-c)|\ge |N\cdot(z-c)|-h|z-c|>(A_0-C_2)h\); hence its quadratic value is at least \((A_0-C_2)^2h^2\). With \(A_0\) large enough, a common radius threshold strictly separates the selected points from every outsider. Thus one fixed flat spectral ratio and a finite normal grid select every hyperplane-clear \(k\)-tuple, irrespective of projected simplex conditioning.

## 2. Random k-dimensional projections cover all but few requests

Almost surely all sample subsets of size at most \(d+1\) are affinely independent, since the distribution has a density. For any selected \(k\)-tuple let \(H\) now denote its affine span in \(\mathbb R^d\), of dimension \(k-1\), and \(\rho_z=\operatorname{dist}(z,H)\) for an outsider. Its perpendicular codimension is \(c_0=d-k+1\ge2\). Conditional on the selected tuple, bounded support/density gives uniform tube probability
\[
 \Pr(\rho_z<t)\le C t^{c_0},\qquad \mathbb E(1/\rho_z)\le C.
\]
The second estimate follows by radial integration in codimension at least two: the transverse integrand near zero is \(\rho^{c_0-2}\), integrable. Let \(t=1/(n(\log n)^2)\), \(h=1/(n(\log n)^4)\), and call a request near-guarded if some outsider has \(\rho_z<t\). The number \(M_{\rm near}\) of those satisfies
\[
 \mathbb E M_{\rm near}\le C n^{k+1}t^{d-k+1}
 =O(n^{2k-d}(\log n)^{-2(d-k+1)})
 =o(n^{k-1}),                                  \tag{1}
\]
the last step using \(d\ge k+1\). Thus \(M_{\rm near}\le n^{k-1}\) with probability tending to one.

Let \(L\) be a Haar random \(k\)-dimensional linear projection subspace. Almost surely the projected \(k\) selected points are affinely independent, since the projection of their \((k-1)\)-dimensional difference span has rank \(k-1\) almost surely. This rank condition is the complement of a proper algebraic null set of frames (there is at least one projection retaining the entire difference span). Their projected hyperplane normal is the projective unit direction spanning \(L\cap H_{\rm lin}^{\perp}\), where \(H_{\rm lin}\) is the difference span. By rotational invariance under the subgroup fixing \(H_{\rm lin}\), this normal \(N\) is uniform modulo sign on the sphere of \(H_{\rm lin}^{\perp}\), of dimension \(c_0-1\ge1\). A guard's projected normal distance to the chosen hyperplane equals \(|N\cdot(z-p_1)|\) for any chosen endpoint \(p_1\). As in the pair proof, the spherical band estimate is
\[
 \Pr_L(|N\cdot(z-p_1)|\le A_0h)\le C\min(1,h/\rho_z),
\]
uniform for fixed \(A_0\). It follows directly from the bounded coordinate density of a uniform sphere point near the equator in dimensions at least one.

Conditional on the selected \(k\)-tuple, for each independent outsider set \(X_z=K h/\max(\rho_z,t)\) with constant absorbing the band estimate. Its bound is \(b=Kh/t=O((\log n)^{-2})\) and sum of expectations \(O(nh)=O((\log n)^{-4})\). By \(\mathbb E e^{X/b}\le1+(e-1)\mathbb EX/b\) for \(0\le X\le b\), exponential Markov bounds the probability their sum exceeds \(1/2\) by \(\exp(-c(\log n)^2)\), uniformly in tuple. Union over at most \(n^k\) requests shows that, except with superpolynomially small probability, all requests have truncated sum at most \(1/2\). Every request not near-guarded then has, by a union bound for its outsider band probabilities, at least half of random projections \(A_0h\)-clear simultaneously.

Conditional on such a realized stock, \(C_0\log n\) independently chosen random \(k\)-planes have positive probability of covering all non-near-guarded requests, by the union bound \(n^k 2^{-C_0\log n}<1\). Thus some choice exists. In each plane use the flat SPD normal grid of section 1, size \(O(h^{-(k-1)})\). Every covered request is physically strictly selected in at least one plane.

Each projected shape can be lifted to genuine SPD in \(\mathbb R^d\): add \(\eta I\) on the orthogonal complement to its quadratic matrix with \(\eta>0\) sufficiently small. For each projected selecting ellipsoid, take its center in that plane; the additional power term is nonnegative. There are finitely many selected-point strict margins for requests assigned to that matrix, so choose a common positive \(\eta\) small enough to preserve all, while outsiders stay outside. One lifted matrix per grid shape suffices. This is not a count of singular slabs.

For each near-guarded tuple use one additional SPD shape if necessary. Such a shape always exists almost surely: the affine span of the selected points contains no outsider, so center at their mean, choose large-enough tangential radii enclosing them strictly, and make all transverse radii sufficiently small to exclude outsiders. This also gives the trivial \(\binom nk\) upper on the exceptional stock event. The constructed count is
\[
 O((\log n)h^{-(k-1)})+M_{\rm near}
 =O(n^{k-1}(\log n)^{4(k-1)+1})+M_{\rm near}.
\]
Together with (1) and the superpolynomial exceptional probability, this yields both the high-probability and mean upper.

## 3. Unrestricted lower via real metric-diameter interior boxes

Take a fixed ball \(B_*\) of radius \(R\) on which density has positive lower bound, and its concentric ball \(B_0\) of radius \(R/4\). The stock has \(\Omega(n)\) points in \(B_0\) with probability tending to one, supplying \(\Omega(n^k)\) central \(k\)-tuple demands.

Suppose one arbitrary SPD shape strictly selects such a tuple, and consider any pair among its selected points. Replace the selecting ellipsoid by a nested subellipsoid of the same shape with those two points both on the boundary (shape-square-root Euclidean ball, shrink to the farther point, take further nested homothetic balls about that point until the nearer meets the boundary). The resulting smaller ellipsoid may lose some other chosen points; it still excludes every original outsider. We do **not** assume that all k points lie on its boundary or remain selected. It has at most k entire-stock observations, which is enough.

Use the pair midpoint as origin and pair endpoints \(\pm v\). The subellipsoid quadratic is \(F(x)=x^TQx+\ell\cdot x-v^TQv\) with \(Q\succ0\) and \(\ell\cdot v=0\). In an orthonormal eigenbasis of \(Q\) construct the one-sided box from the midpoint with side lengths \(|v_i|/(2d)\), directed opposite the respective coordinates of \(\ell\), arbitrary sign for zero. For every point of this box, \(\ell\cdot x\le0\) and
\(x^TQx\le(v^TQv)/(4d^2)<v^TQv\). Thus it lies strictly in the actual nested ellipsoid. Its points are within \(R/4\) of a midpoint in \(B_0\), hence inside \(B_*\). Its volume is \(c_d\prod |v_i|\) (if zero product the following condition is automatic). The box contains at most k stock observations. This works simultaneously for every pair of the selected tuple, in the same original shape eigenbasis.

A uniform low-count-box bound holds with probability tending to one: any oriented rectangular box lying entirely inside \(B_*\) and containing at most k observations has volume at most \(C\log n/n\). For completeness, if its volume is above that threshold and side lengths are bounded by a fixed \(D\), each side exceeds \(C\log n/(nD^{d-1})\). Approximate center, orthonormal frame and half-lengths by meshes of spacing \(\epsilon=n^{-2}\), rounding half-lengths inward after eroding by a sufficiently large \(C_1\epsilon\). The frame net may be taken of size \(O(\epsilon^{-d^2})\) by Euclidean matrix covering; the total number of candidate boxes is polynomial. Coordinate perturbations on a bounded region are \(O(\epsilon)\), so the approximating box is inside the original and retains a fixed volume fraction. Such an inner net box within \(B_*\) has probability mass \(\ge c\,\operatorname{vol}\). Its count is binomial, and the probability of at most k points is bounded by \(C_k n^k e^{-c'n\,\operatorname{vol}}\) for large n (sum the first k binomial terms; fixed offsets in exponents are absorbed). Union over polynomially many net boxes gives the bound for large enough \(C\).

It follows that any pair from a central \(k\)-tuple selected by any shape, in that shape's eigenbasis, has
\[
 \prod_i|v_i|\le C\log n/n.                       \tag{2}
\]
As in the separate pair-dimensional proof, this is a product threshold graph in a common orthonormal basis. Uniformly in a fixed rotation and conditional on one endpoint, the probability an independent point gives product at most \(u=C\log n/n\) for half the difference vector is \(O(u(1+\log(1/u))^{d-1})=O((\log n)^d/n)\). Indeed the vector has bounded density/coordinate range, and the volume of the product sublevel in a fixed bounded box is of that order by the substitution \(|x_i|/D=e^{-y_i}\) and the exponential tail of \(\sum y_i\). Conditional vertex degrees are binomial with mean \(O((\log n)^d)\). Chernoff and union over n endpoints and a polynomial \(\epsilon=n^{-2}\) rotation net give degree bound \(O((\log n)^d)\) simultaneously. The coordinate product changes by \(O(\epsilon)\) under rotation approximation on bounded vectors, so enlarging the product threshold by a fixed factor transfers that bound to all actual frames. This event is independent of shape aspect and adaptive orientation choices.

Every central \(k\)-tuple that a given shape selects is a k-clique in its eigenbasis product graph. A graph on n vertices of maximum degree \(\Delta\) has at most \(n\Delta^{k-1}\) unordered k-cliques (choose one vertex and its \(k-1\) neighbors). Thus one arbitrary shape covers at most \(C n(\log n)^{d(k-1)}\) central requests, while their total is \(\Omega(n^k)\). This yields the stated high-probability lower and hence its expectation lower by nonnegative count.

The theorem follows.