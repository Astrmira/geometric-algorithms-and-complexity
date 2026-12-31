# Ambient-dimension phase transition for iid ellipsoid pair palettes

**Theorem.** Fix \(d\ge3\). Let \(P_n\subset\mathbb R^d\) be iid from a bounded density of bounded support that is bounded below by a positive constant on a nonempty open ball. Let \(E_d(P_n)\) be the minimum number of real SPD ellipsoid shapes up to positive scalar, each freely translated and scaled per request, that strictly select every unordered pair of the sample. There exist positive constants such that
\[
 \Pr\left[
 c\,\frac{n}{(\log n)^d}\le E_d(P_n)
 \le C\, n(\log n)^5\right]\to1.
\]
The same bounds hold for the expectation. Hence \(E_d(P_n)=n^{1+o(1)}\) in probability for every fixed \(d\ge3\). The lower bound permits arbitrary shape choice, spectral aspect and dependence on the realized sample, not solely slabs or needles.

Contrast with the proved two-dimensional density law
\(E_2(P_n)=\Theta(n^{4/3}(\log n)^{1/3})\) with high probability and in expectation (c4_planar_area_palette_final/sharp-proof.md). Thus there is a genuine discontinuous change in ambient-dimension exponent from 2 to 3. The precise logarithmic exponents for \(d\ge3\) are open. This is a pair palette, not all ellipsoid traces, and concerns iid full-dimensional area/volume densities.

## 1. Higher-dimensional upper: a few actual planar grids suffice

Scale into a fixed bounded ball. For a pair \(p,q\), let \(L_{pq}\) be its infinite chord line and \(\rho_z=\operatorname{dist}(z,L_{pq})\) for outsider \(z\). The intersection of a radius-\(t\) tube about any line with the fixed bounded support has volume \(O_d(t^{d-1})\). By the density bound, uniformly conditional on the endpoints,
\[
 \Pr(\rho_z<t)\le C t^{d-1},\qquad
 \mathbb E(1/\rho_z)\le C .
\]
The latter follows by transverse polar integration on a bounded line cylinder; the radial integrand is \(\rho^{d-3}\), integrable when \(d\ge3\). There are almost surely no collinear triples, so all \(\rho_z>0\) for an actual finite stock.

Put \(t=1/(n(\log n)^2)\) and \(h=1/(n(\log n)^4)\). Call a pair near-guarded if some outsider has \(\rho_z<t\); let \(N_{\rm near}\) be their number. A triple union bound gives
\[
 \mathbb E N_{\rm near}\le C n^3 t^{d-1}
 =O(n^{4-d}(\log n)^{-2(d-1)})=o(n).
 \tag{1}
\]
In particular \(N_{\rm near}\le n\) with high probability.

Sample a random two-dimensional linear subspace \(V\subset\mathbb R^d\) (Haar distribution). For fixed pair let \(v=q-p\). Almost surely its projection to \(V\) is nonzero; the projected chord normal is the projective direction of the one-dimensional subspace \(V\cap v^\perp\). Rotational invariance under the subgroup fixing \(v\) makes this normal \(N\) uniform up to sign on the unit sphere in \(v^\perp\). The projected normal distance of outsider \(z\) from the chord is exactly \(|N\cdot(z-p)|\), since \(N\in V\). For a given transverse vector of length \(\rho_z\), the elementary band measure on that sphere gives
\[
 \Pr_V\{|N\cdot(z-p)|\le A_0h\}
 \le C_d \min(1,A_0h/\rho_z),                 \tag{2}
\]
for any fixed \(A_0>0\). The coordinate distribution is bounded near zero on spheres of dimension at least one (for the circle, the density is proportional to \(1/\sqrt{1-u^2}\), bounded on \([-1/2,1/2]\)); elsewhere enlarge the constant. This is precisely where \(d=2\), having a zero-dimensional normal-direction sphere, fails.

Choose \(A_0\) large enough for the two-dimensional product-clearance lemma cited below. Let \(K\) be a fixed upper-bound constant absorbing (2), and conditional on a pair define independent truncated variables
\[
 X_z=K h/\max(\rho_z,t).
\]
They have total mean \(\mu\le Cnh=O((\log n)^{-4})\) and each is at most \(b=Kh/t=K(\log n)^{-2}\). For \(0\le X\le b\), convexity gives \(\mathbb E e^{X/b}\le1+(e-1)\mathbb EX/b\). The exponential Markov estimate yields
\[
 \Pr\left(\sum_{z\ne p,q}X_z>1/2\mid p,q\right)
 \le \exp\{-1/(2b)+(e-1)\mu/b\}
 \le e^{-c(\log n)^2}
\]
for all large \(n\), uniformly in endpoints. Union over all pairs establishes with superpolynomially high probability that every pair has truncated sum at most \(1/2\). On this event, a pair that is not near-guarded has sum of guard bad-normal probabilities from (2) at most \(1/2\). Thus at least half of random planes give projected normal distance exceeding \(A_0h\) for every outsider at once.

Use \(k=\lceil C_0\log n\rceil\) independent random planes. Conditional on any stock satisfying the preceding truncated-sum event, a union bound over the at most \(n^2\) non-near-guarded pairs gives probability \(<1\) that some has no good projection. Hence there exists a choice of these planes covering all such pairs. Each plane uses a regular angular grid of size \(O(h^{-1})\) with one fixed spectral ratio \(h^{-2}\): the deterministic planar product-clearance lemma in c4_planar_area_palette_final/sharp-proof.md, section 1, states that when each projected side has minimum normal distance \(>A_0h\) (or empty side), their product is large enough and the grid includes a shape strictly selecting the selected pair. That lemma uses only bounded support and noncollinear chosen-pair outsiders; it requires no lower bound on projected chord length. Here strict good clearance ensures precisely these conditions. An empty-side default is a fixed diameter bound, so is greater than \(A_0h\) for small \(h\).

Lift every used projected planar SPD matrix \(Q\) to a genuine \(d\)-dimensional SPD shape \(Q\oplus\eta I_{V^\perp}\), for some \(\eta>0\) sufficiently small. For a strict planar selecting ellipse of center \(c\in V\) and radius \(r\), the lifted inequality is
\[
 (\operatorname{proj}_V x-c)^TQ(\operatorname{proj}_V x-c)+
 \eta|\operatorname{proj}_{V^\perp}x|^2\le r^2.
\]
Finite sample and finitely many requests per chosen matrix give a positive minimum interior margin; choose a common sufficiently small positive \(\eta\) to preserve all of them. Every outsider remains outside because a nonnegative term was added. Thus no singular ellipsoid or projection-only oracle is counted as a shape.

Add one genuine needle-like SPD ellipsoid shape per near-guarded pair, with long axis along its chord and transverse axes narrow enough to preserve strict selection (no collinear outsiders). The resulting count is
\[
 E_d(P_n)\le C k/h+N_{\rm near}\le C n(\log n)^5+N_{\rm near}.
\]
The preceding stock event fails with superpolynomially small probability. On failure the universal trivial count \(\binom n2\) holds almost surely by assigning one needle shape per pair. Equation (1) proves both the high-probability and mean upper bounds.

## 2. An unrestricted shape can select only almost-linearly many central pairs

Let \(B_*\) be a fixed ball on which density is bounded below by a positive constant, radius \(R>0\). Consider the smaller concentric ball \(B_0\) of radius \(R/4\). With probability tending to one it contains \(\Omega(n)\) sample points (binomial concentration), hence \(\Omega(n^2)\) central unordered pairs. We prove that each physical shape, no matter how chosen, selects at most \(C n(\log n)^d\) of these pairs on one common high-probability event.

As in the planar proof, any selecting ellipsoid has a nested subellipsoid of the same shape through both selected points with all others still outside, via shape-square-root Euclidean balls and homothety about the farther selected boundary point. With midpoint as origin, write the pair \(\pm v\) and the subellipsoid equation as
\[
 F(x)=x^TQx+\ell\cdot x-v^TQv\le0,\qquad Q\succ0.
\]
Both endpoints zero implies \(\ell\cdot v=0\). In particular the intersection of the centered metric-diameter ellipsoid \(x^TQx\le v^TQv\) and halfspace \(\ell\cdot x\le0\) is inside the actual ellipsoid.

Use an orthonormal eigenbasis of \(Q\), eigenvalues \(\lambda_i>0\), and set \(\sigma_i=\sqrt{v^TQv/\lambda_i}\). Then \(\sigma_i\ge|v_i|\) coordinatewise. In the eigenbasis take a one-sided axis-parallel box from the midpoint with side lengths
\[
 b_i=\min(\sigma_i,R/2)/(2\sqrt d)
\]
and signs of its coordinate intervals opposite to the signs of the corresponding components of \(\ell\) (arbitrary for zero signs). Every point in this possibly rotated box has \(\ell\cdot x\le0\) and \(x^TQx\le (v^TQv)/4\), hence strictly negative \(F\). Its points stay within Euclidean distance \(R/4\) of the pair midpoint, hence inside \(B_*\) since the midpoint is in \(B_0\). Because \(|v|\le R/4\), each \(b_i\ge |v_i|/(2\sqrt d)\). Therefore a strictly selected central pair implies an actually empty oriented rectangular box inside \(B_*\), with volume at least
\[
 c_d\prod_{i=1}^d |v_i|                         \tag{3}
\]
in the shape's eigenbasis. The chosen pair is on the ellipsoid boundary and is not in the interior box; the box is empty of the entire stock.

### Uniform empty-box bound

With probability tending to one, no oriented rectangular box entirely inside \(B_*\) and with volume greater than \(C\log n/n\) is empty of the stock. Here is a direct discretization proof to avoid assuming any bound on orientation or eccentricity. All side lengths are at most some fixed \(D\). A box of volume at least \(C\log n/n\) has every side at least \(C\log n/(nD^{d-1})\). Choose meshes of spacing \(\epsilon=n^{-2}\) for the center coordinates and side lengths, and an \(\epsilon\)-net of orthonormal frames in operator norm. Such a net has \(O(\epsilon^{-d^2})\) points by Euclidean covering of the bounded subset \(O(d)\) of matrix space. The total number of candidate boxes on these meshes is polynomial in \(n\). Approximate a box's center and frame, and round its half-side lengths down after subtracting \(C_1\epsilon\). Since each side is much larger than \(\epsilon\), the approximating box has at least half every original side length, for large \(n\); the \(C_1\epsilon\) erosion dominates the coordinate error from center and frame perturbation on a bounded region, so it is contained in the original box. Its volume is at least \(2^{-d}\) of the original. Any such net box enclosed in \(B_*\) has probability mass at least the density lower constant times its volume. The chance it is empty is at most \(e^{-c n\,\operatorname{vol}}\). Union over the fixed polynomial net and choice of sufficiently large \(C\) proves the uniform bound. In particular (3) forces
\[
 \prod_i|v_i|\le C\log n/n                       \tag{4}
\]
for every pair selected by every possible shape on that one event.

### Uniform pair-product degree bound

Use an \(\epsilon=n^{-2}\) net of orthonormal frames as above. The coordinate product \(\prod_i |(O^Tv)_i|\) for bounded \(v\) changes by at most \(C_d\epsilon\) under frame perturbation, by a telescoping product difference. Hence any pair satisfying (4) for any actual frame also satisfies it with a fixed larger constant in its nearest net frame.

For a fixed frame, conditional on any sample endpoint \(p\), the probability that a second independent point \(q\) satisfies this larger product threshold \(u=C\log n/n\) for \(v=(q-p)/2\) is
\[
 O_d(u(1+\log(1/u))^{d-1})=O((\log n)^d/n).
\]
Indeed the difference vector has bounded density (conditional on \(p\)) and bounded coordinate range, and the volume of \(\{x\in[-D,D]^d:\prod_i|x_i|\le u\}\) has exactly this order. For clarity, on its positive orthant scale to \([0,1]^d\), substitute \(x_i=e^{-y_i}\), \(y_i\ge0\), and integrate \(e^{-\sum y_i}\) over \(\sum y_i\ge\log(D^d/u)\). The simplex slice integral gives the exponential tail times the sum of its first \(d-1\) powers divided by factorials; this is the asserted bound. Zero coordinates do not affect this continuous volume.

Thus the degree of any fixed endpoint among such product-threshold pairs is conditionally binomial of mean \(O((\log n)^d)\). By a Chernoff bound it exceeds \(C_2(\log n)^d\) with probability at most \(e^{-c(\log n)^d}\) for a large enough fixed constant. A union over \(n\) endpoints and the polynomial number of net frames costs \(o(1)\) since \(d\ge3\). Consequently for every actual frame there are at most \(C n(\log n)^d\) unordered pairs satisfying (4). This is simultaneously valid for all eigenbases of all possible adapting SPD shapes, including unbounded spectra. Combined with the empty-box argument, each such shape covers no more than this many central requests.

Since there are \(\Omega(n^2)\) central pairs on the same high-probability event, the shape palette must have at least \(c n/(\log n)^d\) members. Its mean is at least that order by nonnegativity. Together with section 1, this establishes the asserted exponent for every fixed dimension \(d\ge3\).

## Interpretation and sharpened open target

The dimension-2 obstruction does not stem solely from the high ambient-dimensional space of SPD matrices. In dimension 2 the perpendicular direction to a chord is isolated; in dimension at least 3 its perpendicular sphere has positive dimension, enabling a small number of planar projections to route around almost every guard. The unrestricted lower uses a different geometric property: any selected central pair produces a genuine empty box with side product controlled by the shape eigenframe. This limits the number of requests a single shape can satisfy without restricting spectra at all. The exponent change is robust across bounded densities with local positivity. Sharpening the polylogarithms to a natural exact law, perhaps \(\Theta(n\log n)\) or \(\Theta(n)\), is a separate open question.