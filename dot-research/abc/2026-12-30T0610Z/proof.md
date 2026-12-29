
# Arbitrary-axis cones and simultaneous finite cone dictionaries

The preceding radial-cone argument can be strengthened in a way important for the true ten-equation endpoint. The center direction of the width-\(O(D)\) cone need **not** be an anchor direction. In particular it can be the normal to the original global affine slab, so extremely near-slab-normal tests are now linear for every collapsing anchor shape. A common net over \(B\) arbitrary predetermined axis cones costs only \(O(R\ln(2+B))\).

## 1. A chart displaced from the anchor

Take a stock with the same weighted actual-anchor representation, physical anchor diameter \(D\), and bounded mean \(e_i\). Fix an arbitrary unit axis \(n_0\) independently of the tests in its cone, orienting it so \(n_0\cdot a_1\ge0\); either direction of that axis will be included. Use this axis as the stereographic north pole. Define the near stock now by the **fixed physical ball** \(|x_i-a_1|\le\varepsilon_0\) with \(0<\varepsilon_0\le1/4\). Every near point then has \(x_4=n_0\cdot x\ge-\varepsilon_0\), and every anchor is near for \(D\) sufficiently small. The chart coordinates \(y=x_{\rm tan}/(1+x_4)\) have norms bounded by a universal constant, since \(|y|^2=(1-x_4)/(1+x_4)\). The rescaled coordinates \(z=y/D\) can be globally displaced by \(O(1/D)\), but the anchors' rescaled diameter is still between two fixed positive constants, using the same stereographic distance identity and the bounded near denominator.

For part \(j\) choose the farthest rescaled anchor, put the other three in a fixed affine two-plane, and take affine factors \(F_j,G_i\) with unit spatial normals as before. Their affine constants may now be \(O(1/D)\), rather than \(O(1)\). This causes **no extra coefficient loss**:
\[
       \frac{v\cdot(y/D)+c}{1+|y|^2}
                  =\frac{v\cdot x_{\rm tan}}{2D}
                                 +\frac{c(1+x_4)}2.
\]
Both coefficients are \(O(1/D)\) even when \(|c|=O(1/D)\). The product again has original quadratic coefficient norm \(O(D^{-2})\), vanishes at all four anchors, and the same argument gives signed plane residual
\[
                            |w_i|\le C e_i\gamma_*,\qquad
                                   \gamma_*=\gamma/D^2.            \tag{1}
\]
The constants are independent of the chosen axis.

For every original normalized test in this axis cone, write \(\|u_{\rm tan}\|\le K D\) in its chart and retain the actual feature \(Q_i=|z_i|^2\). If its near-stock trace is mixed, its offset satisfies \(|b|\le1\) and \(|b-u_4|\) is bounded away from zero. More precisely, for a test with \(u_4>0\), every near label has \(u\cdot x\ge-\varepsilon_0-KD\). Existence of a negative near label then implies \(b\le\varepsilon_0+KD\). Since \(u_4\ge9/10\) for small \(D\) depending on \(K\), we obtain \(b-u_4\le-1/2\). With \(u_4<0\) apply the same argument to \(-f\) to obtain \(b-u_4\ge1/2\). Also \(|b-u_4|\le2\). Consequently the score identity and bounded shear ratio from the preceding proof hold, with the bound on \(|v_n/(b-u_4)|\) increased only by a fixed factor.

A single near-stock representative covers all near-stock all-positive traces; the all-negative ones have no near hits. The complement of the fixed physical near-stock ball again has \(O_C(\gamma)\) mass by the four-anchor product bound, uniformly in \(n_0\). Use the same far-label repair. We have proved the entire original radial-cone theorem for an arbitrary fixed axis, not just the axis through an anchor.

A central application is to choose \(n_0\) to be the normal to the original global affine vanishing restriction, when the four anchors span three affine dimensions. All tests making angular sine \(O(D)\) with this slab normal, including its negative, are now covered by a single linear strong net. No general angular relation between the slab normal and the first anchor is assumed. Tests uniformly transverse to the slab are known to have linear cost from the previous joint configuration theorem. The possible intermediate cone regime with angular size tending to zero but much larger than \(D\) still remains.

## 2. A single shared net for \(B\) prescribed cones

Fix any finite collection of \(B\ge1\) axes before constructing the net. For each axis make its chart, plane partition, and signed residual (1). All of them use the same near stock and the same dyadic \(e_i\) layers, with the uniform constants just proved. Each near trace of a mixed-sign test has at least one of the four chart parts containing at least one quarter of its near hits.

For one \(E=2^h\) layer, one axis, one part and one grid ratio, make the three-dimensional halfspace configuration from the preceding theorem on labels assigned to that part. For every other near layer label put a constant dummy position \((0,0,Q_{\rm dum})\) in that configuration. We include two variants for the sign of \(\alpha=b-u_4\); take \(Q_{\rm dum}\) very negative for \(\alpha>0\), and very positive for \(\alpha<0\). This does not change the original labels: these configurations have a halfspace trace equal to the part restriction of a query, not necessarily equal to its entire range.

The dummy exclusion is uniform. In affine orthonormal plane coordinates the chart has \(|z_i|\le C/D\), plane offsets \(|c_j|\le C/D\), and the score coefficients satisfy \(|v|\le2K\), \(|\beta|=|(b+u_4)/D^2|\le2/D^2\). Hence the adjusted constant \(\beta_j=\beta+v_n c_j\) satisfies \(|\beta_j|\le C_K/D^2\); choose \(|Q_{\rm dum}|\ge 4C_K/D^2+1\). Because \(|\alpha|\ge1/2\), the dummy score is strictly negative. It is unnecessary to compute any actual dummy sign for out-of-cone tests. Degenerate positions in these 3D configurations are permitted by the joint-halfspace theorem, which internally perturbs while retaining original finite traces.

Each layer has only \(O_K(BE)\) total configurations, including the four parts and two signs. Apply the earlier joint 3D halfspace-net theorem to this **same full label set**, at one-quarter of the assigned layer threshold. For any query sufficiently heavy in the layer, at least one mapped part trace contains enough of its actual hits, and the joint net hits that mapped trace. The dummy exclusion ensures the chosen label is a genuine original hit in that part. This pays \(O_K((n_h/k_h)[1+h+\ln(2+B)])\) per layer. Allocate half the absolute threshold across near layers by square-root masses as before; the first-moment geometric sum is \(O_C(\ln(2+B))\). Repair the far stock once, not separately for each chart. With one near representative,
\[
       \boxed{\tau\le O_{C,K}(R\ln(2+B))}
\]
for the union of all \(B\) axis cones of angular radius \(K D\).

Thus a bounded cone cover is sufficient for the full linear conclusion regardless of absolute orientation. This is a shared-net theorem: summing \(B\) separate linear nets would not give the logarithmic dependence. It does not remove increasing angular-cover count, and cannot be cited as a solution of the unrestricted first-moment endpoint.

## 3. Independent exact chart and padding controls

The companion rational replay first chooses a single actual weighted maximum-volume anchor basis on an eight-label physical \(S^3\) stock with chart scale \(D_0=2^{-8}\), margin \(D_0^4\), and a nearly aligned two-pair anchor shape. That basis is held fixed across four coordinate-permutation axis charts, three orthogonal to the original anchor direction and one equal to it. The three displaced chart bases have rescaled coordinate magnitudes at least 256, as opposed to the original chart magnitude near one. The replay checks all actual quotient-product identities in those displaced charts; this is specifically a control for the potential affine-offset coefficient blowup.

It then generates rational unit directions in each of the four axis cones and exact midpoint offsets having the required actual margin at every label. For every test and every layer label it independently verifies the original margin, the real lifted score identity and the mapped 3D sign for its assigned chart part. It additionally maps that same label to the correct signed dummy in each of the other three parts and checks strict negative score. Thus it checks literal label-padding semantics, not an inferred count from the number of parts.

Totals: 70 exact volume comparisons, 32 Cramer bounds, 8 reconstructions before changing charts; 32 exact plane bound/quotient checks, 128 actual anchor vanishing-factor checks across charts; 2,730 separated queries, 21,840 exact margin, score and mapped-sign checks each, and 65,520 strict dummy exclusions. No separate max-volume basis is chosen per axis. These are exact controls of the proof's chart generalization and simultaneous part padding, not numerical evidence for arbitrary angular coverage.

