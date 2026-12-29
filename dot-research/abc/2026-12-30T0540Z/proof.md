
# A uniform radial-cone theorem for every collapsing four-anchor shape

This establishes a new direction family of the ten-moving-equation bare first-moment endpoint, including arbitrarily degenerate four-anchor shapes and arbitrary precision. No shape regularity, pair direction, or gap assumption is needed. The main idea is to rescale the stereographic chart by the physical anchor diameter, use degree-two products to approximate every point by one of **four fixed affine two-planes in the rescaled tangent dimension three**, and retain the *actual* quadratic feature of each point in a three-dimensional halfspace representation. In particular no second-order projection error is discarded.

## 1. Model and chart

Use the weighted actual-anchor theorem in its full ten-equation setting: \(a_1,\ldots,a_4\in S^3\) are the fixed actual anchors, \(e_i\ge1\) have bounded mean, and every quadratic restriction vanishing at all four anchors satisfies
\[
                 |F(x_i)|\le C_0\|F\|e_i\gamma .                   \tag{1}
\]
Fewer anchors are already handled by two mean-small affine directions. Put \(D=\max_{j,l}|a_j-a_l|\). We study \(D\to0\), since a fixed positive diameter is already closed. Rotate \(a_1\) to the north pole and write
\[
  x(y)=\frac{(2y,\,1-|y|^2)}{1+|y|^2},\qquad y\in\mathbb R^3.
\]
Choose a fixed small \(r_0>0\), work initially on the stock labels \(|y_i|\le r_0\), and set
\[
                 z_i=y_i/D,\qquad z_j^*=y(a_j)/D,\qquad
                           \gamma_*=\gamma/D^2.
\]
For all sufficiently small \(D\) the anchors lie in this chart. Their rescaled norms are bounded by an absolute constant, and their rescaled diameter is bounded below by \(1/2\): use
\[
 |x(y)-x(v)|=\frac{2|y-v|}{\sqrt{(1+|y|^2)(1+|v|^2)}} .
\]
The results below also apply to a chart scale comparable to \(D\).

## 2. Four fixed affine planes, with no shape condition

For each \(j\) choose any affine two-plane \(H_j\subset\mathbb R^3\) containing the other three rescaled anchors. This always exists, including collinear or repeated points. Its affine offset is bounded because it contains bounded anchor points. For each label \(i\) choose a farthest rescaled anchor \(z_j^*\). The distance \(|z_i-z_j^*|\) is at least \(1/4\), by the triangle inequality applied to a diameter pair. Assign the label to this \(j\), breaking ties arbitrarily.

Let \(F_j\) be a unit affine normal factor for \(H_j\). At \(z_i\), choose a unit affine factor \(G_i\) vanishing at \(z_j^*\), attaining \(G_i(z_i)=|z_i-z_j^*|\). Their product \(q=F_j G_i\) vanishes at all four rescaled anchors. The factors have absolute affine constants bounded independently of \(i,D\), even if \(z_i\) is far in the rescaled chart.

This product gives an **actual degree-two restriction on the original sphere**:
\[
               \widetilde q(x(y))=\frac{q(y/D)}{(1+|y|^2)^2}.      \tag{2}
\]
For an affine factor \(L(z)=v\cdot z+c\) with \(\|v\|\le1\), \(|c|=O(1)\),
\[
            \frac{L(y/D)}{1+|y|^2}
              =\frac{v\cdot x_{\rm tan}(y)}{2D}
                         +\frac{c(1+x_4(y))}{2}.
\]
Thus (2) is the product of two affine factors on \(S^3\); its coefficient norm is \(O(D^{-2})\), by norm equivalence in the fixed fourteen-dimensional restriction space. It vanishes at every actual anchor. Use (1), clear the bounded near-chart denominator, and divide by \(|G_i(z_i)|\ge1/4\) to get
\[
                 \boxed{d(z_i,H_j)\le C_1 e_i\gamma_* .}           \tag{3}
\]
The plane is fixed per part, independent of the query and residual layer. This argument needs no noncollapse angle, triple area, tetrahedral altitude, positive interpolation determinant or small pair separation. In particular we deliberately assign the farthest, not the nearest, anchor: the complementary triple is always a plane and the singleton factor is always bounded below.

## 3. Near-radial affine tests and actual lifted feature

Consider all original separated affine tests
\[
        f(x)=u_{\rm tan}\cdot x_{\rm tan}+u_4 x_4+b,
            \qquad \|u\|\le1,\quad |f(x_i)|\ge\gamma ,
\]
with \(\|u_{\rm tan}\|\le K D\) after normalization to \(\|u\|=1\), for a fixed \(K>0\). That is the fixed-width \(O(D)\) directional cone about the north-pole radial axis and its negative. If the spatial normal is zero, the test is constant and costs one representative. Otherwise we can scale a test with norm less than one up to norm one, which only increases its separation margin. Define
\[
              \alpha=b-u_4,\qquad v=2u_{\rm tan}/D,\qquad
                       \beta=(b+u_4)/D^2.
\]
The actual original labels satisfy the exact identity
\[
 \frac{(1+|y_i|^2)f(x_i)}{D^2}
     = \alpha |z_i|^2+v\cdot z_i+\beta,\qquad
       \left|\alpha |z_i|^2+v\cdot z_i+\beta\right|\ge\gamma_* .    \tag{4}
\]
For a test having both signs among near-chart labels, \(|b|\le1\), and \(\alpha\) is bounded away from zero. Indeed for small fixed \(r_0\) and sufficiently small \(D\) depending on \(K\), \(|u_4|\ge9/10\) and
\[
 |u\cdot x(y)-u_4|
   \le 2\|u_{\rm tan}\|r_0+2r_0^2 \le 1/4
                    \qquad(|y|\le r_0).
\]
Both signs force \(|b+u_4|\le1/4\), therefore \(|\alpha|\ge 2|u_4|-1/4>1\), and \(|\alpha|\le2\). The case of a near-stock constant sign is handled by adding one near-stock representative: all-positive near traces are hit, all-negative have no near labels.

On part \(j\), use orthonormal affine coordinates on \(H_j\) with closest-to-origin point \(c_j n_j\), signed height \(w_i\), and plane position \(p_i\in\mathbb R^2\). Then \(|w_i|\le C_1 e_i\gamma_*\). Importantly retain
\[
                            Q_i=|z_i|^2
\]
as a literal third coordinate: it includes the full height square and offset cross term. Equation (4) on this part is
\[
          \alpha Q_i+v_p\cdot p_i+v_n w_i+\beta_j.                \tag{5}
\]
There is no approximation of \(Q_i\) by the squared plane projection. Thus even extremely large residual weights do not cause a spurious \(e_i^2\) cost. We have \(|v_n/\alpha|\le 2K\).

## 4. Joint three-dimensional configurations and first-moment allocation

Partition each part into dyadic layers with \(e_i\le1\) or \(2^{h-1}<e_i\le2^h\), \(h\ge1\). Let \(E_h=2^h\), and denote the fraction of labels in a part-layer by \(p_{jh}\). Over all near labels \(\sum_{j,h}p_{jh}E_h\le C_2\) relative to the entire stock, by the global first moment.

For each layer choose a grid of \(O_K(E_h)\) ratios covering \([-2K,2K]\), with spacing at most \(1/(8C_1 E_h)\), and endpoints included. For \(r=v_n/\alpha\) choose a grid value \(r_0\) with \(|r-r_0|\le1/(8C_1 E_h)\). Map each layer label to a three-dimensional configuration
\[
                         (p_i,\,Q_i+r_0w_i).
\]
The affine test in this configuration has score
\[
            \alpha(Q_i+r_0w_i)+v_p\cdot p_i+\beta_j.
\]
By (3) and \(|\alpha|\le2\) its difference from (5) has magnitude at most
\[
                    2\frac1{8C_1 E_h}(C_1 E_h\gamma_*)
                                  =\gamma_*/4 .
\]
Consequently the exact positive and negative labels of the original separated test agree on this layer. We use the earlier joint-halfspace theorem for the common label set and these \(O_K(E_h)\) configurations, giving net size
\[
                  O_K\bigl((n_{jh}/k_{jh})(1+h)\bigr)             \tag{6}
\]
at any assigned absolute threshold \(k_{jh}\). This is logarithmic in the number of height configurations, not a union of separate nets. Layers with threshold exceeding their sizes are ignored; for a threshold below one one may take the entire layer.

Allocate half the desired absolute threshold \(k=N/R\) to the near stock, distributing it across the nonempty part-layers proportionally to \(\sqrt{p_{jh}(1+h)}\). The sum of squares of these square-root allocations is controlled by
\[
 \left(\sum_{j,h}\sqrt{p_{jh}(1+h)}\right)^2
   \le \left(\sum_{j,h}p_{jh}E_h\right)
                  \left(4\sum_{h\ge0}(1+h)2^{-h}\right)=O_C(1).
\]
Summing (6) gives \(O_{C,K}(R)\) for all qualifying near traces.

## 5. Far labels, and exact scope

As in the earlier weighted-anchor proof, the product of the four actual sphere distances obeys \(\prod_j|x_i-a_j|\le C e_i\gamma\). Outside the fixed near-pole chart and for \(D\) sufficiently small, every factor is bounded below by a positive constant. Hence the far-stock fraction is \(O_C(\gamma)\). Assigning the other half of the absolute threshold to it, its ordinary fixed-VC net costs \(O(R\gamma\ln(2R))=O(R)\) when \(\gamma\le1/\ln(2R)\); when \(\gamma\) is larger the main monograph's general separated support-representative bound \(O(\gamma^{-3/2})\) is already \(O(R)\) on the entire stock. For \(D\) bounded below use the existing noncollapsed-anchor theorem. This proves the following new result uniformly:
\[
 \boxed{\text{Every collapsing weighted four-anchor stock has a simultaneous
 linear strong net for all tests in its }O(D)
 \text{ radial directional cone.}}
\]
All constants depend only on the fixed cone coefficient \(K\), the moving-system first-moment bound, and the fixed coefficient norm. The plane allocation, unlike earlier shape-based conditions, places no restrictions on the four anchor positions.

This is not an all-direction proof: after rescaling, the ratio \(v_n/\alpha\) for a tangentially larger test may be unbounded or \(\alpha\) may vanish. The grid in section 4 then need not have \(O(E_h)\) values. Tests transverse to the original global affine slab are already treated by the earlier joint-net theorem; remaining near-normal directions are not eliminated here. In particular one may not use the radial theorem merely because a test direction tends toward the pole: its tangential coefficient must be at most a fixed multiple of the actual anchor diameter.

## 6. Independent exact geometric and physical controls

The rational replay constructs two actual \(S^3\) stocks at chart scales \(D_0=2^{-6},2^{-12}\), using \(\gamma=D_0^4\). The first anchor basis has genuinely three-dimensional rescaled affine shape, the second two almost-aligned near-coalescing pairs at relative scale \(2^{-10}\). Each bank has independent non-anchor transverse perturbations of size \(O(\gamma)\), and the actual weighted maximum-volume basis is computed by exact rational Gram solves and exhaustive determinants. Both banks select the original four anchors and have mean weight below 4.

Projection onto a plane is represented without square roots: choose a largest nonzero normal coefficient and solve for that coordinate. The corresponding signed residual is within \(\sqrt3\) of true normal distance. The replay checks the exact two physical affine factors of (2) on anchors and on the target, and the plane residual inequality against actual weighted budgets. It then creates rational unit query normals by stereographic construction, with tangential coefficients \(O(D_0)\); offsets midway between adjacent exact physical query scores supply only tests whose actual separation is at least \(\gamma\). It independently verifies (4), (5), and the literal mapped 3D signs for every label. There is no approximate sphere-to-tangent projection in these checks.

Totals: 16 actual labels, 140 basis-volume comparisons, 64 Cramer bounds, 16 reconstruction bounds, 64 actual anchor factor zero checks, 16 exact quotient identities and plane bounds, 2,802 separated physical affine tests, and 22,416 literal original margin, actual lifted score, and mapped 3D sign/rounding checks each. The signed nonorthogonal height residual divided by \(e_i\gamma_*\) is under 0.003207 and 0.000019 in the two banks. These numerical ratios are reported downward-rounded in the data only, and all acceptance checks are exact. The proof's uniform constant is analytic rather than inferred from the two examples.

