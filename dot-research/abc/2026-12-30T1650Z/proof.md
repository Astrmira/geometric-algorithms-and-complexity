# A two-triplet product protection for seven actual anchors: a stable physical tetrahedron suffices

This supplies a substantially simpler, more general all-direction first-moment endpoint for the genuine seven-equation weighted-anchor problem whenever any four physical anchors have a nondegenerate affine three-dimensional tetrahedron shape. The protection does **not** require any five-anchor affine four-simplex altitude comparable to \(h\), or prescribed reference-plane radii/normal perturbation models. The method is two actual triplet/complement quadratic products plus an error-dependent distance threshold. The key observation is that dividing a true \(e_i h^3\) quadratic error by the distance \(e_i h\) gives a uniform *unweighted* \(O(h^2)\) affine slab, without a residual-layer precision loss.

## 1. Theorem and actual anchor hypothesis

Let \(V(x)\) be the original degree-two evaluation vector on the physical unit sphere \(S^3\). Use the genuine seven-equation weighted actual-anchor reconstruction
\[
        V(x_i)=\sum_{j=1}^r\beta_{ij}V(a_j)+E_i,\quad r\le7,\quad
             |\beta_{ij}|\le e_i,\quad \|E_i\|\le C e_i h^3,
                   \quad h=\sqrt\gamma,\quad e_i\ge1,
                     \quad \sum_i e_i=O(N).
\]
Consequently every bounded-coefficient true quadratic restriction vanishing on all actual anchors has residual \(O(e_i h^3)\), even if its coefficients are selected depending on the particular label. Assume four of the actual anchors, called \(a,b,c,d\), are distinct and have a quantitatively stable tetrahedron shape in the following weak form:
* the common chord length \(\|a-b\|\ge d_0>0\);
* the two affine triplet planes \(P_1=\operatorname{aff}(a,b,c)\), \(P_2=\operatorname{aff}(a,b,d)\) are genuine planes, and their direction lines after orthogonal projection to the perpendicular of the common chord have sine of their angle at least \(s_0>0\).

In particular any fixed positive-volume actual affine tetrahedron limit implies these two conditions after choosing its vertices. The other up to three actual anchors need not have any specified position, collapse scale, reference affine plane, or spherical radius.

**Theorem.** There is an \(O_{C,d_0,s_0}(R)\) common strong net for every original affine query separated by margin \(\gamma\) on the actual physical labels, where \(R=N/k\). In particular this proves the genuine seven-equation bare first-moment linear endpoint on **any** limiting anchor shape whose physical affine rank is at least three. It applies even when the actual anchor affine span is four-dimensional with its smallest fourth altitude much smaller than \(h\).

## 2. Two true products through all actual anchors

Let \(L=\operatorname{aff}(a,b)\). For each \(P_j\) choose any fixed actual unit-normal affine form \(\ell_j\) vanishing on the complement of its three defining actual anchor labels. There are at most \(r-3\le4\) such labels, spanning an affine space of dimension at most three in \(\mathbb R^4\), so such a nonzero unit spatial normal exists even if the complement degenerates. The affine coefficients are bounded uniformly because the hyperplane contains a unit sphere anchor (if complement is empty any fixed bounded affine form suffices; the present four-anchor hypothesis ensures it is nonempty).

At a true label \(x_i\) take an affine form \(G_{j,i}\) of unit spatial normal vanishing on \(P_j\) and with \(|G_{j,i}(x_i)|=\operatorname{dist}(x_i,P_j)\), whenever this distance is nonzero: choose the normalized vector from its orthogonal projection onto \(P_j\). Its affine constant is bounded as the plane contains actual sphere anchors. If the distance is zero, the forthcoming inequality is trivial. The genuine original quadratic product \(\ell_j G_{j,i}\) vanishes at **every actual anchor**, since each anchor is either one of the defining triple of \(P_j\) or in the complement. Its coefficient norm is uniformly bounded independently of the label and the input geometry. The true weighted residual therefore gives
\[
       |\ell_j(x_i)|\,\operatorname{dist}(x_i,P_j)
                                    \le C_1 e_i h^3 .            \tag{1}
\]
This is valid for each individual label; the optimizing \(G_{j,i}\) need not be one fixed form for all labels.

## 3. Far parts have uniform physical slab width \(O(\gamma)\)

Assign a true label to the first far part if \(\operatorname{dist}(x_i,P_1)\ge e_i h\), and otherwise to the second far part if \(\operatorname{dist}(x_i,P_2)\ge e_i h\). On the respective part (1) gives
\[
                             |\ell_j(x_i)|\le C_1 h^2=C_1\gamma. \tag{2}
\]
The width is **uniform over all errors \(e_i\)**, not \(O(e_i\gamma)\); the factor \(e_i\) was deliberately included in the distance cutoff.

A fixed actual affine hyperplane with normal unit coefficient and true slab width \(C_1\gamma\) has a linear separated-halfspace strong net on its actual label part. To see this directly, bin its actual signed heights with fixed mesh \(\gamma/8\). There are \(O(1+C_1)\) occupied bins. Within each bin replace each label's normal coordinate by the exact bin representative, leaving its parallel coordinates unchanged. Every original unit-normal affine score changes by at most \(\gamma/8\), so every original separated trace on that bin, including the negatives, is preserved. The transformed labels lie on a fixed actual affine three-plane with ordinary three-dimensional halfspace tests. The established linear strong epsilon-net theorem for three-dimensional halfspaces applied to these transformed labels and then transported to their actual label identifiers gives \(O(n_j/k')\) for the far part at assigned threshold \(k'\), with a constant for its fixed number of bins (divide the local threshold among the bins). This works for all original query directions, including those almost parallel to the original slab normal. No logarithmic precision or residual summation factor appears in (2).

## 4. Near both triplet planes means a physical diameter part at one of two actual chord endpoints

Every remaining label satisfies
\[
                 \operatorname{dist}(x_i,P_j)<e_i h,\qquad j=1,2.
\]
Orthogonally project \(x_i-a\) to the perpendicular of the common chord direction, obtaining \(v\). Its distance to each of the two projected direction lines is exactly its corresponding distance to \(P_j\). If those lines have sine angle at least \(s_0\), decomposing \(v\) into its projection onto the first line and perpendicular error gives
\[
                     \|v\|\le \operatorname{dist}(v,L_1)
                    +\frac{\operatorname{dist}(v,L_1)+
                                    \operatorname{dist}(v,L_2)}{s_0}.
\]
Indeed the projection onto the first line has distance to the second equal to its length times the sine angle, and that distance is at most the second distance of \(v\) plus the first projection error. Consequently
\[
                         \operatorname{dist}(x_i,L)
                                       \le C_{s_0} e_i h .       \tag{3}
\]

The sphere line \(L\) is a true secant through the two distinct real unit points \(a,b\), with no tangency degeneration because their distance is at least \(d_0\). To quantify the conversion, write \(L=q+\mathbb R v_0\) with \(q\perp v_0\), \(\|v_0\|=1\), closest point \(q\) to the origin. Its two unit sphere intersections are \(q\pm r_0v_0\), with \(r_0=\|a-b\|/2\ge d_0/2\). Let \(x=q+t v_0+w\), \(w\perp v_0\), \(\|w\|=\operatorname{dist}(x,L)\). The exact physical sphere equation gives
\[
             t^2-r_0^2=-2q\cdot w-\|w\|^2,\qquad
                     ||t|-r_0|
                    \le\frac{2\|w\|+\|w\|^2}{r_0+|t|}
                    \le C_{d_0}\|w\|.
\]
Here \(\|w\|\le2\) since \(L\) contains a unit sphere point. Choosing whichever endpoint has the sign of \(t\) yields true physical distance to that endpoint at most \((1+C_{d_0})\operatorname{dist}(x,L)\). By (3) every remaining label is within \(O_{s_0,d_0}(e_i h)\) of either \(a\) or \(b\).

Assign each such label to a nearer endpoint; the two parts have true physical diameter \(O_{s_0,d_0}(E h)\) in every dyadic original error layer \(e_i\le E=2^j\). Their separated-trace diameter theorem gives per-layer cost \(O((n_j/k_j)(1+\ln E))\) (fixed geometry constants absorbed). The established square-root allocation using \(\sum_i e_i=O(N)\) sums these to linear \(O(R)\) for these diameter parts. Divide the total threshold among the two far and two endpoint parts. This proves the theorem for actual labels and every original separated affine direction.

## 5. Consequence for the full limiting-shape reduction

This direct proof makes a substantial simplification of the previously treated fixed-reference/Hermite C2 seven-equation cases. Any actual anchor sequence has subsequential physical anchor limits on the compact sphere. If any four of these limit points are affine independent in dimension three, choose their corresponding real actual labels and the same secant/triplet planes: the actual chord separation and angle conditions persist. No assumption on the rank of the pure projected quadratic matrix or its extra derivative limits is then necessary for the **full** first-order O(R) conclusion. In particular stable configurations with a noncoplanar set of five, six, or seven distinct limiting directions are already covered irrespective of their collapsing extra-anchor arrangements, and previous more specialized Hermite results are additional mechanisms, not needed there.

Thus a difficult bare seven-equation limiting shape may be focused on configurations where all limiting physical anchor points lie in an affine space of dimension at most two, including a proper circle with all limiting points on it, two-point or single-point collapse, or multiple shrinking/degenerating scales within these. The theorem does not resolve those configurations automatically: the triplet intersection angle or secant separation may tend to zero. A quantitative nonuniform version retains geometry losses in the endpoint diameter parts (at most a logarithm of the reciprocal fixed angle/chord margins), but does not assert a uniform extension through collapsing margins.

## 6. Exact genuine near-four-flat failure-of-large-altitude controls

The replay constructs two actual rational \(S^3\) banks at \(h=2^{-20},2^{-40}\), with positive reference-plane radius \(\rho=4/5\), offset \(c=3/5\). Four stable anchors form a true physical tetrahedron whose two triplet projections onto the common chord's perpendicular are orthogonal and whose chord length is \(8/5\). Three further actual anchors have normal displacement scale \(s=h^{3/2}\), between \(h^2\) and \(h\). The actual anchor affine span is four-dimensional, with an explicit four-dimensional simplex determinant asymptotic to \(1.024s\); hence any affine three-plane slab covering all its anchors has width \(\Omega(s)\) by expanding the simplex edge determinant along the slab-normal coordinate (normal edge components at most twice that width, others bounded). The ratios \(s/\gamma\) are 1,024 and 1,048,576, whereas the maximal-volume affine simplex's minimum squared altitude divided by \(\gamma=h^2\) tends to zero. Thus neither the old extremely thin near-global-three-flat hypothesis nor a minimal four-simplex altitude comparable to \(h\) is present.

On these actual banks the complement hyperplanes are selected by exact rational orthogonal projection, with normal norms bounded between \(1/2\) and one. The true target-specific triplet-normal factors give exact product zeros at all seven actual anchors. The physical far/near split puts labels in both distinct far parts and the common-secant near part; far parts obey the literal uniform slab inequality and exact signed-height rounding preserves every tested original positive and negative score. The near common line and actual endpoint distance controls are independently checked.

Across two banks there are 18 true physical labels, 42 affine simplex-volume tests, 72 weighted actual maximum-volume basis tests, 126 exact Cramer bounds, 18 true weighted reconstructions, 252 literal product-anchor zeros, 36 physical product residual-distance inequalities, 12 far slab inequalities, six near-line and six near-endpoint physical inequalities, 300 sign-preserving physical slab-height rounding comparisons, and 450 exact score-margin checks. These physical product and rounding controls exercise the new far/near mechanism directly.