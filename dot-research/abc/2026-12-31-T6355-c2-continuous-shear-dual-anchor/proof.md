# C2: continuous shear and arbitrary width grouping by fixed per-label dual line anchors

## 1. Statement and scope

Fix a point-pair codegree cap λ, a target exponent ε>0, and a compatibility constant C≥1. Use one fixed affine frame (or a fixed finite palette, treating each coordinate system separately). There exist constants \(\xi,\zeta,\delta>0\) and m₀ such that the following arbitrary-real-stock ball bank has at most
\[
                                  C_{\lambda,\varepsilon,C}N^{1+\varepsilon} \tag{1}
\]
rows. Each row \(B_i\) is an actual ball trace on N distinct labelled points; every distinct pair of stock labels is contained in at most λ rows. It admits:

1. An arbitrary axis-parallel box \(Q_i\), whose x-interval begins at \(a_i\) and has positive length \(L_i\). An arbitrary real strip \(|y-m_i x-b_i|\le w_i\), with \(w_i>0\). There is no prescribed set or resolution of the slopes \(m_i\), intercepts \(b_i\), widths \(w_i\), or \(L_i\).
2. A marked subset \(S_i\subseteq B_i\cap Q_i\) of at least m₀ distinct real labels in this strip. The row-specific normalized planar coordinates
\[
       U_i(p)=\left((x(p)-a_i)/L_i,\ (y(p)-m_i x(p)-b_i)/w_i\right)
\]
have at most \(\xi |S_i|\) marked points in the closed δ-neighborhood of any real line. Moreover \(|S_i\cap B_j|\le\zeta |S_i|\) for every distinct row j, using actual hit membership.
3. At every marked label p∈S_i, all row slopes \(m_j\) for which p∈S_j (within its coordinate system) have diameter at most
\[
                                  C w_i/L_i .                    \tag{2}
\]

The same conclusion holds for pairwise affine-exclusive separable row families with polynomial trace count. The notable fact is (1) includes **continuously varying shear directions and wholly arbitrary width/longitudinal/absolute position scales**, and there is no grouping by absolute dyadic width, slope resolution, coordinate bits, or radii. The only slope requirement is (2), a local incidence compatibility of all marked slopes at p relative to row i's aspect. Slopes are not required to be near a global fixed direction.

The first type of thin-band grouping in main 103 uses a related inequality \(L_p\le F^{20}w_i\) on selected marks in a normalized common spatial/carvature/width group, where \(L_p\) measures the slope span over that candidate bank. The theorem here removes width, slope and spatial scale codes **for a bank satisfying (2) across all its candidates**. It does not prove that (2) remains true after merging all of 103's original groups, and in particular it does not close the large-slope-span second branch \(L_p\gg w_i\), its arbitrary near-collinear geometries, or the initial existence of a dispersed marked patch for every spatial comb. Those are genuine remaining tasks.

## 2. First canonical grouping: common longitudinal coordinate, absolute positions removed

Use the high-arity physical rank-box canonical library from the earlier packet, with exponent θ>0 (to be chosen). A box splits into at most \(D_\theta=O_\theta(1)\) disjoint stocks; each label belongs to at most \(C_\theta N^\theta\) stocks. For each row select a stock \(T\subseteq P\cap Q_i\) containing at least \(|S_i|/D_\theta\) marks, and keep all those. A coordinate frame in a finite palette is part of T's identity.

The actual x-span \(L_T\) of T is at most \(L_i\), and is positive for every chosen T if \(\xi D_\theta<1\): otherwise all its retained marks lie on the same vertical line of \(U_i\). (In fact a width ≤2δL_i would already contradict dispersion.) Normalize x within T by
\[
                    x'=(x-\min_T x)/L_T\in[0,1],
\]
leaving y,z in the common fixed coordinate system. This is an invertible affine change for the group. Row i's strip is now \(|y-m'_i x'-b'_i|\le w_i\), with \(m'_i=L_T m_i\) and \(b'_i=b_i+m_i\min_T x\). The original slope compatibility (2) implies, for any retained p, that the span of the slopes of **all rows assigned to this T and retaining p** is at most
\[
                             C (L_T/L_i)w_i\le Cw_i.              \tag{3}
\]
Restricting candidate rows or their marks only decreases slope span. This is why no common metric x-scale is needed beforehand.

## 3. A fixed dual anchor embedding of the marked stock of each T

In each physical group T, take its retained marked-label union. For every label p in this union, choose deterministically one of the row slopes \(m'_j\) among rows retaining p, e.g. that of the smallest indexed such row; call it \(\mu_p\). Define an **arbitrary but now fixed per-label** anchor point in a separate two-dimensional parameter plane,
\[
                A(p)=(\mu_p,\nu_p),\qquad \nu_p=y(p)-\mu_p x'(p).
\]
It obeys the exact original-coordinate identity
\[
                           y(p)=\mu_p x'(p)+\nu_p .                \tag{4}
\]
No smoothness, polynomial description, injectivity, or low-bit description of this anchor assignment is needed. Anchor points can coincide; retain their distinct labels in rank order.

Every retained mark p of row i has
\[
       |\mu_p-m'_i|\le Cw_i,\qquad
       |\nu_p-b'_i|\le w_i+|\mu_p-m'_i||x'(p)|\le(1+C)w_i.         \tag{5}
\]
Indeed the first is exactly (3), the second uses the strip and (4). Thus all its anchors lie in an axis-parallel dual box centered at \((m'_i,b'_i)\) with independent row-specific width O_C(w_i), regardless of how fine that absolute scale is.

Use the same rank-box construction, now in dimension two on this fixed anchor-label stock, with exponent θ (choose branching \(b=\lceil |T|^{\theta/4}\rceil\), padded as before). Every dual box can be decomposed into at most \(D'_\theta=O_\theta(1)\) disjoint canonical stocks, and each label belongs to at most \(C'_\theta |T|^\theta\) of them. For row i choose one such stock U contained in its anchor box and retaining at least \(1/D'_\theta\) of its already T-retained marks. Group by (T,U), taking U as the actual original stock labels indexed by the chosen canonical dual stock. Thus each row still retains at least \(|S_i|/(D_\theta D'_\theta)\) actual marks. For a fixed physical mark p the pair of group identities (T,U) can take at most \(C_\theta N^{2\theta}\) possibilities (times palette size), regardless of geometry.

## 4. The second grouping produces one common genuine affine projection

For a nonempty chosen U let \(W\) be the greater of its two anchor coordinate spans, and \((\bar m,\bar b)\) the midpoint of their coordinate bounding box. These are now fixed by the stock group. Equation (5) and U's containment in the row's anchor box yield
\[
    0\le W\le2(1+C)w_i,\quad
    |\bar m-m'_i|\le C w_i,\quad
    |\bar b-b'_i|\le(1+C)w_i                                      \tag{6}
\]
for every row assigned to U. W cannot be zero if \(\xi D_\theta D'_\theta<1\): all anchors in U would coincide, so (4) puts its actual retained marks exactly on one straight line \(y=\bar m x'+\bar b\); their original U_i projections would lie on a line too, contrary to original dispersion. In fact W is bounded below by a constant times w_i if desired: (4) places all U marks within W of the line \(y=\bar m x'+\bar b\), so in the original U_i projection they lie within W/w_i of the corresponding affine graph. If W/w_i≤δ, dispersion gives the same contradiction. The upper bound and positivity of W suffice below.

Define the single common group affine projection in original three-space:
\[
                     X(p)=\left(x'(p),\frac{y(p)-\bar m x'(p)-\bar b}{4W}\right).
\]
This is genuinely affine in the physical coordinates, not the nonlinear/discrete anchor embedding. The latter was used only for stock indexing. By (4), every point p∈U has \(|y-\bar m x'-\bar b|\le W\) since \(x'\in[0,1]\), so \(X\in[0,1]\times[-1/4,1/4]\). The original row's normalized projection equals an invertible affine image of X:
\[
 \begin{split}
    U_{i,x}&=(\min_T x-a_i)/L_i+(L_T/L_i)X_1,\\
    U_{i,y}&=(4W/w_i)X_2+
              ((\bar m-m'_i)/w_i)X_1+(\bar b-b'_i)/w_i .
 \end{split}
\]
The linear operator norm is at most a fixed constant \(C_0(C)\), by (6) and \(L_T/L_i\le1\). Therefore any line's δ/C₀-neighborhood in the common projection maps into some line's δ-neighborhood in the original U_i. The retained mark fraction in the former is at most \(\xi D_\theta D'_\theta\). Actual overlap fraction with any other original ball is at most \(\zeta D_\theta D'_\theta\). This proves both robust-dispersion and overlap transfer with no lost power of N or logarithmic scale factor. Replacing the true affine coordinate frame by (X,z) is invertible, so strict affine separation of actual exclusive ball parts is preserved. We never apply geometric separation after the nonaffine anchor assignment.

## 5. Color coding and precision-free entropy finish

Choose θ,η sufficiently small so \((1+2\theta)/(1-a(\eta))<1+\varepsilon\), where \(a(\eta)\to0\) is the established codegree-height entropy coefficient. Choose \(\xi,\zeta\) so their transferred fractions are ≤η/10, and a sufficiently small fixed δ (e.g. δ<ξ²). Use the same constant-size VC marker sampling with replacement as in the previous anisotropic-group packet: at most ηK colors in any other actual row, or any line strip of width δ/(2C₀), where K is fixed in terms of η. Then round the shared-coordinate color projections to the grid \(F^{-B-2}\) with \(F\) a power of two of order \(\log(2+M)\) sufficiently large and B fixed according to λ,η in the precision-free height theorem. Group additionally by the entire K-color center code; its possibilities per (T,U) number \(F^{O_{\lambda,\eta}(1)}\). Since row traces are distinct by original overlap and actual ball traces have polynomial combinatorial count, this code contributes only \(O_{\lambda,\eta}(\log\log(3+N))\) bits per group. The projected-center dispersion required by the height theorem follows from the narrower \(F^{-12}\) strip and the rounding error, exactly as before.

Apply that theorem with its retained-color sampling independently in every group J, and then sample the row uniformly from all M rows. Each row keeps ≥K/16 colors, so \(H(I\mid G)\ge\log_2 M-4\). Since observing any retained actual mark p allows at most the counted physical/anchor group identities and polylogarithmically many color codes,
\[
 H(J\mid P_{\rm mark})\le2\theta\log_2 N+
                              O_{\lambda,\eta,\theta}(\log\log(3+N)).
\]
The height-entropy bound within groups, actual point label entropy \(\le\log_2 N\), and the chain rule give
\[
    (1-a(\eta))\log_2 M
       \le (1+2\theta)\log_2 N+
                             O_{\lambda,\eta,\theta}(\log\log(3+N)).
\]
Our strict exponent slack proves (1), with finitely many small N absorbed in the constant.

The essential idea is to move **only stock grouping** into a point-indexed dual line representation, where all marks of a continuously rotating strip satisfying (2) lie in a tame axis rectangle of that strip's own width. Equation (4) then recovers a common true affine projection from the canonical group's anchor box. It avoids an arbitrary-orientation range-search decomposition in the physical plane, and it does not assume row slope widths across the stock are comparable. The per-mark slope compatibility and original normalized dispersion are the real necessary hypotheses of this proof, not absolute precision assumptions in disguise.

## 6. Independent physical and grouping control

The replay constructs two separate ordinary real-ball banks, each with four rows and 257 distinct labels. The rows each contain 64 noncentral rational circle-derived marks and one actual common origin. Their planar projected marks lie on continuously sheared and independently squeezed ellipses
\[
  x=x_i+\tfrac1{64}\cos\varphi,\qquad
  y=m_i x+w_i\sin\varphi ,
\]
with rational circle parameters and separated x-bands. The third coordinate is an explicit rational value strictly between the winning and the second-lowest projected quadratic score bounds. The actual rows are ordinary balls with vertical center \(1/(2\lambda_i)\) and radius squared \(1/(4\lambda_i^2)+e_i/\lambda_i\), whose normalized genuine scores are \(z-\lambda_i(\|X\|^2+z^2)+e_i\). All 2,056 actual sphere signs (both banks) are checked by cross-multiplied integer arithmetic, including every cross miss and the common positive origin. Each other label belongs to exactly its one row, hence point-pair codegree one.

In the compatible bank slopes are rational but continuously distinct, separated at scale \(2^{-2048}\); independent widths are \(2^{-2040},2^{-1024},2^{-512},2^{-20}\). It satisfies (2) with C=1 and original longitudinal widths equal to one. An exact rational circle determinant bound proves old normalized line-strip dispersion (at most two noncentral marks in a sufficiently narrow strip, plus possibly the origin). One common physical box contains the entire stock, so this bank uses the physical root as T; the general physical-rank decomposition is tested separately in the earlier packet. In the chosen T, the actual x-span is used to transform all slopes. The replay checks 257 fixed per-label dual anchor identities (including the shared mark), 260 actual row-anchor incidences inside their varying dual boxes, and the literal slope-span condition. Exact canonical rank decompositions of those four anchor queries give 11 pieces in total; chosen stocks retain 192 marks. Every chosen stock's 448 actual common projection bounds and 192 exact affine recoveries into the original row-normalized coordinates pass; all coefficients obey the uniform bounds independent of width. Thus the new interface from point-indexed anchors back to a common **true affine** coordinate system is directly exercised across more than 2,000 bits of width spread.

A separate incompatible bank uses the same actual physical lower-envelope construction but slopes 0, 1/2, −1/2, 1 and very thin independent widths. All marks still have the original normalized strip dispersion and actual codegree one, but all four shared-origin slope compatibility tests fail. This is a genuine physical control for the necessity of the theorem's extra assumption in this method, not an assertion that (1) itself is false without it or that this bank is hard for a general net.

The previous two precision-free grouping and height-entropy replays independently verify the canonical membership and conditional entropy mechanisms used in the proof; the present replay isolates the new continuous-shear interface rather than repeating those mechanisms or treating finite controls as the theorem.
