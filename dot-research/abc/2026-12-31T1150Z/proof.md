# Fixed-radius ball pair covers on arbitrary two lines, and why unequal gap scales remain necessary

For free radii, two skew lines admit every cross-line singleton pair, even with comparable spacings. Three same-scale line labels were needed for the uniform pair-cover obstruction. Fixing the radius allows a stronger uniform pair cover already on **two** carriers. This packet establishes it for ordinary narrow ball intersections, not just exact tangent spheres. It also gives a sharp warning: with very unequal spacings, even unit balls on just two skew lines can still realize a quadratic two-point trace inventory with logarithmic rational precision.

## 1. Uniform two-line same-scale pair-cover lemma for a prescribed radius

Fix any positive radius b. Consider two assigned line parts in R³, with designated interior labels whose two full-stock adjacent gaps are each at most s. Assume each part's designated number of labels in any scalar interval of length d is at most \(\nu(1+d/a)\), for \(0<a\le s,\ \nu\ge1\). Write A=s/a and m for the total designated population. Then all actual radius-b ball traces that hit exactly one such interior label on each of the two carriers are covered by
\[
                                     O(m\nu^2(A+1)^2)
\tag{1}
\]
selected cross-carrier pairs, with an absolute implied constant independent of b, the carrier directions/offsets, or stock spans.

If the carriers are coplanar or coincide, a trace with one hit per carrier is an exact two-point disk trace on the union of their assigned labels. Its lifted hull-edge count is O(m), as in the companion pair-cover theorem. We may therefore assume two genuinely skew lines, so their directions are nonparallel.

Let their direction plane be V and let n be a unit normal to V. Write the center in these physical coordinates as c=(C,Z), with C∈V. The lines are at heights z_i. In V let u_i be their horizontal directions and v_i their perpendicular horizontal unit normals, and write their projected line offsets as \(v_i\cdot C=\phi_i\). Thus with
\[
                 H_i=v_i\cdot C-\phi_i,\quad
                 t_i=u_i\cdot C,\quad
                 d_i(c)^2=H_i^2+(Z-z_i)^2,
\]
the exact scalar midpoint of the ball intersection on the line is t_i (using the orthogonal foot convention for its scalar origin). Since the ball has interior singleton hit on each line, its half intersection widths w_i and actual selected scalar labels \(\xi_i\) satisfy
\[
                  0<w_i\le s,\quad |\xi_i-t_i|<s,\quad
                                   d_i(c)^2=b^2-w_i^2 .
\tag{2}
\]
As before these inequalities follow from the two adjacent misses in the full assigned stock.

Put \(\delta=\|u_1\times u_2\|>0\). Choose the perpendicular sign orientations so \(u_2=\cos\theta\,u_1+\delta v_1\). If \(|H_1|\le s/\delta\), we obtain the scalar affine relation
\[
                t_2=\cos\theta\,t_1+\delta (H_1+\phi_1).
\]
Hence, including the selected-label errors in (2),
\[
                  |\xi_2-\cos\theta\,\xi_1-\delta\phi_1|
                                  \le 3s .
\tag{3}
\]
For every possible designated \(\xi_1\), there are only \(O(\nu(A+1))\) second-carrier labels in the indicated interval of length 6s. Keep all those pairs. The symmetric case \(|H_2|\le s/\delta\) is identical, using the relationship between t_1 and (t_2,H_2). These branches pay only \(O(m\nu(A+1))\) pairs, even for arbitrarily small nonzero angle δ.

Now both \(|H_i|>s/\delta\). Keep the center's normal coordinate Z fixed and replace each signed horizontal distance by
\[
                   H_i^*=\operatorname{sgn}(H_i)
                                      \sqrt{b^2-(Z-z_i)^2}.
\]
The square roots are real by (2), and the same signs have been retained. The exact displacement obeys
\[
                       |H_i^*-H_i|
                 =\frac{w_i^2}{|H_i^*|+|H_i|}
                               < s\delta .
\tag{4}
\]
Solve the two linear equations \(v_i\cdot(C'-C)=H_i^*-H_i\) in V. Their normal matrix has smaller singular value \(\sqrt{1-|\cos\theta|}=\delta/\sqrt{1+|\cos\theta|}\ge\delta/\sqrt2\). Equation (4) therefore gives \(\|C'-C\|<2s\). The center \(c'=(C',Z)\) is exactly at distance b from both carriers; its radius-b sphere is genuinely tangent to both. Its projection scalar t'_i differs from t_i by at most 2s, so both original selected labels lie within scalar distance 3s of t'_i.

The exact fixed-radius two-line tangent center locus is a bounded-format one-dimensional semialgebraic curve with absolute complexity. This can be seen directly: choose Z in the intersection of the two intervals \([z_i-b,z_i+b]\); for each sign choice of the two square roots above, their values uniquely determine C' by the independent horizontal normals. Thus the locus is a union of at most four fixed-format one-parameter algebraic graphs, including endpoints and zero-root transitions. No conditioning is needed for its combinatorial format. Equivalently use the two-curve fixed-radius envelope theorem in the companion packet.

On this locus keep the labels of each carrier whose scalar parameters are within 3s of its projection scalar t'_i. Each list contains \(O(\nu(A+1))\) labels. Candidate membership changes only at two affine projection threshold tests per label along the bounded-format algebraic curve. There are O(m) candidate two-list banks by the standard bounded-degree one-dimensional sign decomposition, counting ties and identically-zero tests. Keep all cross-list pairs. This costs \(O(m\nu^2(A+1)^2)\) and covers the remaining branch. Combining with (3) proves (1).

This argument used the fixed radius directly in constructing \(H_i^*\). It is not valid for two free-radius carriers, where the exact equidistance center locus is generally two-dimensional.

## 2. Arbitrary scales and the fixed-radius incidence obstruction

Assign N sites to g arbitrary straight lines, and define each interior label's local scale \(\ell(x)\) as the maximum of its two neighboring scalar gaps. For B≥2 partition them by \(B^k\le\ell(x)<B^{k+1}\). On each line a scale class is the union of two \(B^k\)-separated sets (labels whose larger adjacent gap is to the right or to the left), so any interval of length d contains at most \(2(1+d/B^k)\) such class labels. The two neighbors in the full original line order still lie at gaps <\(B^{k+1}\). Thus (1) applies to any two same-scale interior singleton hits, with \(\nu=2,\ a=B^k,\ s=B^{k+1},\ A=B\), not requiring a globally smallest gap within a scale class.

For every class and every pair of assigned carriers, construct the pair cover (1). Each class label appears in at most g−1 pairs of carriers, and every interior label belongs to one class. The aggregate cover has size
\[
                                      O(N(g+1)B^2).
\tag{8}
\]
For a family \(\mathcal E\) of distinct actual radius-b r-uniform traces of pair codegree at most C, charge all endpoint-hit edges using the degree bound \(C(N-1)/(r-1)\), and all multi-hit edges on any carrier by an actual consecutive label pair. The numbers charged are at most \(2gC(N-1)/(r-1)\) and CN respectively. Each remaining edge consists of r interior singletons on distinct carrier lines, and if any two lie in the same scale class then (8) covers that edge. Thus at most
\[
                           O\!\left(CN[1+g/(r-1)+(g+1)B^2]\right)
\tag{9}
\]
edges escape the following structural restriction: their r hits occupy **r distinct local gap classes**. In particular for every other edge
\[
                    \frac{\max_{x\in E}\ell(x)}{\min_{x\in E}\ell(x)}
                                         > B^{r-2}.
\tag{10}
\]
Compare with the free-radius theorem, where only \(\lceil r/2\rceil\) distinct classes were necessary.

If the total positive consecutive-gap ratio is W, take \(B=\max\{2,W^{2/r}\}\) for r>4. Then all assigned interior labels occupy no more than \(\lfloor\log_B W\rfloor+2\le r/2+2<r\) classes, so (10)'s r-class condition is impossible. Consequently
\[
                      \frac{r|\mathcal E|}{N}
                       =O\!\bigl(Cr(g+1)\max\{1,W^{4/r}\}\bigr).
\tag{11}
\]
For a finite spectrum of J prescribed radii, construct the pair covers separately for each radius. The corresponding right sides acquire at most a factor J; endpoint and multi-hit charges may be shared. Thus log-bit line stocks with \(r\asymp\ln N\), \(g,C,J=N^{o(1)}\) have subpolynomial average degree. The semialgebraic source distance-band lemma can replace the single W spread by a fixed number of positive scale bands, with the corresponding constant change of exponent, allowing arbitrary bounded-format encodings into the same straight-line target support. No geometry-condition assumption is needed.

For arbitrary precision suppose \(r\asymp\ln N\), \(g,C=N^{o(1)}\), and a single-radius average degree is \(N^\eta\) or greater for fixed η>0. Taking \(B=N^{\eta/4}\) in (9) charges only \(N^{1+\eta/2+o(1)}=o(|\mathcal E|)\) edges. All other edges must have local gap spread \(\exp(\Omega_\eta((\ln N)^2))\) by (10), giving the same quadratic-logarithmic precision requirement as the free-radius theorem with a stronger per-edge number of distinct scales.

## 3. Counter-control: fixed unit radius still permits a complete two-line pair table across very different scales

The comparable-gap requirement of the two-line lemma cannot be omitted to assert a universal linear pair count. Even for logarithmic-bit rational sites and **rational centers of genuine unit balls**, two skew carrier lines with very different parameter scales can realize every cross-pair of chosen labels.

For q≥2 use the lines
\[
                   L_f=\{(x,0,0)\},\qquad
                   L_c=\{(0,y,1)\}.
\]
Define \(s=1/(16q^2)\) and \(a=s^2/(16q)\). On \(L_c\) put scalar labels \(y_j=j s\) for \(j=0,\ldots,q+1\). On \(L_f\) put labels
\[
                       x_i=1-\left(\frac1{16}+\frac{i}{16q}\right)s^2,
                         \qquad i=0,\ldots,q+1 .
\]
The chosen labels i,j=1,…,q are all interior labels with padding neighbors. Each carrier is individually exactly uniform, but their gap ratio \(s/a=256q^3\) is polynomially large.

For every chosen (i,j), first define \(z=\sqrt{1-y_j^2-\epsilon}\), with \(\epsilon=a^2/64>0\). The physical unit sphere center is \(c=(x_i,y_j,z)\). On \(L_f\) its exact halfwidth squared is \(\epsilon\), so it includes precisely the chosen x_i: the width is a/8 and neighboring labels have gap a. On \(L_c\) its exact halfwidth squared is
\[
                              1-x_i^2-(1-z)^2 .
\]
Because \(1-x_i\in(s^2/16,s^2/8]\), \(0<1-x_i^2<s^2/4\) and it is at least \(s^2/8-s^4/64\). Also \(y_j\le qs=1/(16q)\), so \(y_j^4\le s^2/256\). Since \(1-z=(y_j^2+\epsilon)/(1+z)\le y_j^2+\epsilon\), we have \((1-z)^2\le2y_j^4+2\epsilon^2\le s^2/128+2\epsilon^2\). The resulting coarse halfwidth squared is strictly between \(s^2/16\) and \(s^2/4\) (indeed the lower bound has slack). Thus precisely the chosen y_j is hit too, and all coarse neighbors are strictly excluded.

To give rational centers, replace z by a dyadic approximation \(\hat z\) with \(|\hat z-z|\le\epsilon/100\) and \(0<\hat z<1\). Such an approximation has O(log q) bit length, by bisection of the rational square-root equation on a dyadic grid. Each of the two squared widths changes by at most \(2\epsilon/100+(\epsilon/100)^2<\epsilon/20\) (a deliberately loose bound), as both z and z−1 are bounded in magnitude by one. The fine width stays positive and less than \(a^2\), and the coarse width stays positive and less than \(s^2\), by the strict margins just proved. Thus the rational center \((x_i,y_j,\hat z)\) with radius exactly one realizes the same strict two-label trace. All stock label coordinates are rational with O(log q) bits as well.

There are q² distinct such true ball pairs on \(N=2(q+2)\) labels, with all padding misses verified. This is a quadratic actual two-point trace inventory despite the prescribed unit radius. Every chosen pair straddles two very different local-gap classes if B is bounded or polylogarithmic. It does not produce logarithmic-size high-degree traces and it does not violate (11), whose threshold r>4 reflects the necessary gap-scale pigeonhole.

The construction has a simple curvature explanation. The exact unit two-line tangent locus near \(x=1,y=0,z=1\) has quartic degeneracy in the coarse projection y: the correction \((1-\sqrt{1-y^2})^2\) is of order \(y^4\). A coarse window of width \(\sqrt s\) can thus coexist with a fine width of order \(s^2\), while preserving a coarse scalar gap s. This is a physical reason to retain the scale-diversity obstruction rather than claim a universal fixed-radius linear shallow-pair count on arbitrary spacings.
