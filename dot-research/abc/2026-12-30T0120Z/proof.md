
# Fixed weighted real anchors and the noncollapsed ten-equation first-moment endpoint

This establishes a uniform structural reduction for moving quadratic equations on \(S^3\). It is formulated with an arbitrary finite labeled stock, allowing extreme residual outliers. Unlike the layerwise four-tubes argument, the anchors are actual stock labels and one anchor set works at **all** residual scales. For ten equations, a fixed positive lower bound on the resulting four-anchor diameter is sufficient for the full mean-\(q=1\) linear upper bound, with all separated test directions. Only the common-collapse case remains untreated.

## 1. Weighted anchored interpolation in the evaluation space

Let \(V(x)\) denote the evaluation vector of quadratic restrictions on \(S^3\) in a fixed orthonormal coefficient basis. Its dimension is fourteen. Let an orthonormal moving system of ten restrictions have residual
\[
                 \delta_i=\max_{j\le10}|F_j(x_i)|,
        \qquad \frac1N\sum_i\delta_i\le C\gamma.
\]
Let \(W\) be the orthogonal complement of these ten rows, of dimension four, and \(w_i=P_W V(x_i)\). We have
\[
             \|V(x_i)-w_i\|\le\sqrt{10}\,\delta_i .
\]
Put \(e_i=1+\delta_i/\gamma\), so the mean of \(e_i\) is at most \(1+C\).

On the span of the weighted projected vectors \(w_i/e_i\), let \(r\le4\) be its rank. Choose \(r\) actual stock labels \(a_1,\ldots,a_r\) whose weighted vectors form a maximum-volume basis of that span, relative to any fixed Euclidean coordinates on the span. Ties are arbitrary. For every \(i\) write
\[
       w_i/e_i=\sum_{j=1}^r \alpha_{ij} w(a_j)/e(a_j).
\]
By Cramer's rule and maximum volume, every \(|\alpha_{ij}|\le1\): replacing basis vector \(j\) by this vector multiplies the determinant by \(\alpha_{ij}\) in absolute value. This holds also for dependent or zero weighted vectors.

Consequently
\[
 \boxed{\quad V(x_i)=\sum_{j=1}^r \beta_{ij}V(a_j)+E_i,\qquad
      \beta_{ij}=\alpha_{ij} e_i/e(a_j),\quad
      \|E_i\|\le 5\sqrt{10}\,e_i\gamma .\quad}                       \tag{1}
\]
Indeed the projected parts agree, and the residual norms contribute at most
\[
 \sqrt{10}\left(\delta_i+
                  \sum_{j=1}^r |\beta_{ij}|\delta(a_j)\right)
        \le \sqrt{10}(1+r)e_i\gamma.
\]
We do not require the anchors themselves to have small unweighted residual, nor their coefficient signs to be positive. Their weight factors are exactly what makes this valid in the first-moment regime.

In particular for every quadratic restriction \(F\) vanishing at all anchors,
\[
                  |F(x_i)|\le 5\sqrt{10}\|F\|\,e_i\gamma.            \tag{2}
\]
The estimate is pointwise in terms of the actual residual and holds simultaneously for all such restrictions, even for a restriction chosen depending on \(x_i\). The anchor set never changes with the residual layer, subsequent query or threshold.

All constants here and below may depend on the fixed coefficient inner product, but not on \(N,\gamma,R\), the moving row space or the data's precision. In this finite-dimensional quadratic space, a product of two affine factors with unit spatial normals and constants of absolute value at most one has a fixed coefficient-norm bound \(B_0\).

If \(r=0\), identity (1) simply consists of the error bound; testing it on the constant restriction \(1\) gives \(1\le C_1 e_i\gamma\) for every point. Every unit affine normal residual to any fixed flat through a sphere point is then bounded by \(2\le C_2 e_i\gamma\), so the two-flat argument below covers this case. If \(1\le r\le3\) (or \(r=4\) but the anchors' affine span has dimension at most two), there are two orthogonal unit spatial normals vanishing affinely on all anchors. By (2) their mean residuals are \(O_C(\gamma)\). The two-mean-slab consequence of the joint halfspace theorem therefore already gives the full linear result on such stocks.

## 2. A precise multiplicative distance constraint from four spherical anchors

Suppose now \(r=4\). For any two distinct sphere points \(a,b\) and another sphere point \(x\), their triangle circumcircle has radius at most one, being the intersection of the triangle's plane with the unit sphere. The triangle area identity gives
\[
                     d(x,\operatorname{line}(a,b))
                         \ge \tfrac12 |x-a|\,|x-b| .                \tag{3}
\]
If some of the points coincide the right side is zero and the inequality is trivial; otherwise three distinct points on the sphere cannot be collinear.

At \(x_i\), choose a unit affine factor vanishing on the line through \(a_1,a_2\) and attaining the absolute distance of \(x_i\) to that line. Choose another such factor for \(a_3,a_4\). Each factor's constant has absolute value at most one, since it vanishes at a unit sphere point. Their product is a quadratic vanishing at all anchors. By (2) and (3),
\[
                      \boxed{\prod_{j=1}^4 |x_i-a_j|
                              \le C_3 e_i\gamma.}                  \tag{4}
\]
The same argument with a line factor and a singleton factor gives the corresponding three-distance constraint for three anchors; two singleton factors give the two-distance version. Inequality (4) does not depend on any linear independence, angle, minimum separation or condition number of the actual anchors.

More explicitly, assign any point \(x\) to a nearest anchor \(a\), and put \(d=|x-a|\). For any other anchor \(b\), \(|x-b|\ge d\) and, by the triangle inequality, \(|x-b|\ge |a-b|/2\). Thus (4) implies the useful radial product
\[
                d\prod_{b\ne a}\max\{d,\,|a-b|/2\}
                            \le C_3 e_i\gamma.                      \tag{5}
\]
This is a fixed-scaffold multiscale restriction on the entire mean-residual sample, rather than a family of independent dyadic-layer support covers.

## 3. Noncollapsed four-anchor partition into local affine dimension at most two

Assume the diameter \(D=\max_{j,l}|a_j-a_l|\) of the selected four real anchors satisfies \(D\ge d_0>0\) with \(d_0\) fixed. On the anchors join pairs of distance strictly less than \(D/4\); take the connected components. There cannot be a single component, since any simple path has at most three edges, and then all distances would be less than \(3D/4<D\), a contradiction. Thus there are two to four components, each of size at most three. Anchors in different components are separated by at least \(D/4\).

Assign every stock label to its nearest anchor with fixed tie breaking, and hence to this anchor's component \(A\). Write \(P_A\) for the resulting part, and \(B\) for the other anchors. For every \(x\in P_A\) and every \(b\in B\), nearest-anchor assignment gives
\[
                         |x-b|\ge D/8.                              \tag{6}
\]
We claim each part lies, in the **mean distance sense**, near a fixed affine subspace of dimension at most two, with a uniform point-dependent error \(O_{d_0}(e_i\gamma)\).

### Component \(A\) consisting of a singleton

If \(A=\{a\}\), (4) and (6) directly give
\[
                       |x_i-a|\le C_4 D^{-3} e_i\gamma.
\]
Consequently any two orthogonal unit affine normals vanishing at \(a\) meet the desired pointwise error. The approximating affine subspace is the point \(a\) itself.

### Component \(A\) consisting of two or three anchors

Here \(|B|\) is two or one, respectively. Let \(L\) be any affine factor with unit spatial normal vanishing on \(\operatorname{aff}(A)\). At the target \(x_i\in P_A\) choose a factor \(M\) with unit spatial normal vanishing on \(\operatorname{aff}(B)\) and attaining the absolute distance from \(x_i\) to that affine subspace.

If \(B\) is a singleton, then \(|M(x_i)|=|x_i-b|\ge D/8\). If \(B\) is a pair, (3) and (6) give
\[
                 |M(x_i)|\ge \tfrac12(D/8)^2 .
\]
No high-precision triangulation of \(B\), or positive altitude of the whole anchor tetrahedron, is required. The product \(LM\) vanishes on all four anchors. By (2) and the unit-factor coefficient bound,
\[
                       |L(x_i)|\le C_5(1+D^{-2})e_i\gamma .         \tag{7}
\]
Both factors have bounded affine constants because they vanish at sphere points. This is uniform over every unit normal to \(\operatorname{aff}(A)\); choosing the normal attaining distance gives the actual distance bound as well. Since \(\operatorname{aff}(A)\) has dimension at most \(|A|-1\le2\), it has at least two orthogonal unit spatial normals in \(\mathbb R^4\), independent of the target.

Thus in all components we have a fixed pair of orthogonal affine normals \(L_{A,1},L_{A,2}\), with
\[
               |L_{A,h}(x_i)|\le C_6(1+D^{-3}) e_i\gamma,
               \qquad i\in P_A,\ h=1,2 .                            \tag{8}
\]
This argument is stronger than merely generating a local spherical tangent plane: it covers triple clusters, pairs, and singleton clusters even when their internal points are arbitrarily close. The factor servicing the separated outside anchors is allowed to depend on the target, but the resulting controlled affine normals are fixed throughout each part.

## 4. Full linear strong nets, with explicit mean accounting

Write \(N_A=|P_A|\), \(p_A=N_A/N\), and \(\bar e_A=N_A^{-1}\sum_{i\in P_A}e_i\) for every nonempty part. Then (8) gives two orthogonal local mean-slab residual bounds
\[
       \frac1{N_A}\sum_{i\in P_A}|L_{A,h}(x_i)|
                    \le C_{d_0}\bar e_A\gamma ,
       \qquad \sum_A p_A\bar e_A\le1+C.                              \tag{9}
\]
By the previously proved joint halfspace transverse theorem, two orthogonal mean-small affine normals give a net of size \(O_{d_0}((1+\bar e_A)N_A/k_A)\) for **all** separated affine tests on part \(P_A\), since any unit test normal has tangential component at least \(1/\sqrt2\) relative to one of these normals. There is no restriction on how close the test direction approaches the original global slab normal.

Let \(k=N/R\), put
\[
 B_*=\sum_A\sqrt{p_A(1+\bar e_A)},\qquad
                 k_A=k\sqrt{p_A(1+\bar e_A)}/B_* .
\]
The thresholds sum to \(k\), and at most four parts occur, so
\[
     B_*^2\le4\sum_A p_A(1+\bar e_A)\le4(2+C).
\]
The union of the part nets hits every original heavy test and has size
\[
               \boxed{\tau\le O_{d_0,C}(R).}                         \tag{10}
\]
Parts with \(k_A>N_A\) need no selected points, and thresholds \(k_A<1\) may use the whole part without worsening the bound. This explicitly accounts for high-residual outliers concentrated in a small part; the local mean \(\bar e_A\) need not be uniformly bounded separately.

A useful quantitative refinement follows without first passing to local means. In each part split by original residual layers \(e_i\le1\) or \(2^{j-1}<e_i\le2^j\). By (8), each layer has pointwise distance to either of its orthogonal flats at most \(C_6(1+D^{-3})2^j\gamma\). In transverse direction relative to that flat, the joint shear lemma uses \(O((1+D^{-3})2^j)\) configurations, yielding layer cost
\[
  O\bigl((N_{A,j}/k_{A,j})[1+j+\ln(2+1/D)]\bigr).
\]
Only two choices of the transverse flat are needed. Allocate thresholds proportionally to the square roots of the layer mass times the displayed bracket. Since
\(\sum_{A,j}p_{A,j}2^j\le2(1+C)\) and there are at most four components,
\[
                 \tau\le
             O\bigl((1+C)R[1+\ln(2+1/D)]\bigr).                      \tag{11}
\]
This gives a logarithmic constant dependence on the **actual** nonzero anchor diameter. It is not a uniform linear bound as \(D\to0\), and is not a solution to the arbitrarily shrinking case. Claim (10) is the uniform fixed-\(d_0\) conclusion.

## 5. The exact residual obstruction

For the ten-moving-equation bare first-moment endpoint, every stock can be equipped with the weighted-anchor basis of §1. If fewer than four anchors suffice, or if the actual four-anchor affine span has dimension at most two, the result is already linear by §1. If four anchors are genuinely needed and their diameter is bounded below independently of the margin and sample, (10) gives the full linear conclusion, irrespective of any other degeneracy in their configuration. In particular a triple of nearly coincident anchors plus one separated anchor is fully covered by the component argument, not an excluded intermediate case.

The case left open by this argument is exactly a four-anchor basis with three-dimensional affine span and **all four actual anchor positions approaching one another**. Inequality (4) remains valid in this regime, but the outside-anchor factors used in (7) may vanish at arbitrarily small scale, so their division is no longer uniform. The proof explicitly does not claim that the constant remains bounded in that regime. It supplies a robust fixed-anchor structural reduction from arbitrary moving residual rows to this genuine common-collapse difficulty.

## 6. Exact rational independent controls

Five banks consist of actual distinct rational points on \(S^3\) obtained by exact rational circle rotations. The fourteen-dimensional evaluation basis is explicitly \(1\), the four linear coordinates, three squares and the six cross products (the last square eliminated by the sphere equation). The test subspace \(W\) is the actual span of three or four initial evaluations. The replay computes exact rational Gram projections, defines the weight using the \(L^1\) residual (a valid upper bound on the Euclidean residual), and exhausts all weighted projection bases by their exact determinant volumes. It then reconstructs every evaluation using the selected actual maximum-volume anchors and checks all Cramer coefficients.

The 59 total labels include a four-separated-anchor bank with two genuine outlier labels, a very tight triple plus distant fourth anchor, two tight pairs, a bank whose four-anchor diameter squared is \(549755813888/4722366483007084167169\), and a rank-three bank. It executes 2,570 exact basis-volume comparisons, 227 Cramer-coefficient bounds, 59 full weighted evaluation reconstructions, 327 literal squared sphere chord-line inequalities, 59 multiplicative distance controls, 138 nearest-anchor separated-outside checks and 21 local affine-factor product checks. In the triple-cluster bank the actual selected basis yields a triple component with nine assigned labels and a singleton with three; the two-pair bank yields two six-label parts. The collapsed bank deliberately verifies the fixed-anchor scaffold without treating its tiny diameter as a fixed noncollapse bound. These tests use literal rational affine distance squares, not a surrogate rank count. The mean and threshold allocation are the analytic proof above, not an empirical estimate.
