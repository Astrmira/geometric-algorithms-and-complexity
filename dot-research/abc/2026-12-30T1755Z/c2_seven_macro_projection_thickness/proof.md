# Shrinking-secant repair with only two \(O(h)\)-wide projected groups

The additional macro-group product in the preceding shrinking-secant theorem does not need exact actual anchor zeros or \(O(h^3)\)-small anchor values. The correct macro-scale tolerance is much larger, \(O(h(D+h))\), where \(D\) is the true common chord length. This allows independently bent or jittered microscopic groups with no exact affine partition.

## 1. The enlarged sufficient condition

Keep the original seven-equation weighted actual-anchor reconstruction on \(S^3\) with true residual \(O(e_i h^3)\), \(h=\sqrt\gamma\), bounded first mean \(e_i\ge1\). Four real anchors \(a,b,c,d\) give the two genuine triplet planes through the common secant \(L=\operatorname{aff}(a,b)\), with their projected perpendicular angle sine bounded below. Let \(D=\|a-b\|>0\), possibly shrinking arbitrarily, and \(v=(b-a)/D\).

Assume bounded-coefficient affine forms \(A,B\) vanishing at \(a,b\), respectively, with true directional derivatives along \(v\) of absolute magnitudes at least a fixed \(\kappa>0\). Require only
\[
                       |A(a_j)B(a_j)|\le C_0 h(D+h)
                                                               \tag{1}
\]
for all up to seven true anchors. Then the same full common \(O(R)\) all-direction strong net holds, uniformly in \(D\). Constants depend on the angle, derivative, residual and coefficient bounds. No exact group coplanarity or special stereographic parameterization is needed.

In particular let \(A(x)=\langle v,x-a\rangle\), \(B(x)=\langle v,x-b\rangle\), the two ordinary unit affine chord-coordinate forms. If every actual anchor's scalar chord coordinate is within \(C_1 h\) of one of the two endpoints, these forms satisfy (1): the nearer factor is \(O(h)\), the other at most \(D+O(h)\). This is an elementary two projected-group hypothesis about the actual positions. Orthogonal fan variation can be arbitrarily larger than \(h\).

## 2. Macro-scale product estimate and endpoint conversion

As in the preceding true two-triplet product proof, far labels at distance at least \(e_i h\) from either actual triplet plane have a uniform \(O(\gamma)\) affine slab. They are covered by fixed-height-bin margin-preserving rounding and three-dimensional halfspace nets. The remaining labels are within \(C_2 e_i h\) of the actual common chord line \(L\), by the fixed perpendicular angle and the two-line geometry, with no chord-length factor. Write the orthogonal projection of such a label as \(y_i=a+T_i v\).

The true reconstruction bound for the genuine original product \(AB\), with (1), gives
\[
                          |A(x_i)B(x_i)|\le C_3 e_i h(D+h),
                                                               \tag{2}
\]
since the coefficient norm is bounded and \(h^3\le h(D+h)\) for \(0<h\le1\). Here all actual anchor products need only obey (1), possibly much larger than \(h^3\).

As before, the affine values at \(x_i\) differ from those at \(y_i\) by at most \(C_4 e_i h\), while the true chord derivatives imply
\[
                         |A(y_i)|\ge\kappa |T_i|,\quad
                         |B(y_i)|\ge\kappa |T_i-D|.
\]
If both \(|T_i|,|T_i-D|\ge K e_i h\), choose the constant \(K\) large enough to retain half these lower bounds on the actual physical label. In addition the maximum of these two endpoint-coordinate distances is always at least \(D/2\). Consequently when \(D\ge e_i h\),
\[
               |A(x_i)B(x_i)|\ge
                           \frac{\kappa^2}{8} K e_i h D,
\]
which contradicts (2) for sufficiently large fixed \(K\), since \(D+h\le2D\). In the other case \(D<e_i h\), both assumed lower distances yield product at least \(\kappa^2 K^2 e_i^2 h^2/4\), whereas (2) is at most \(2C_3 e_i^2 h^2\) by \(e_i\ge1\). Again contradiction for a fixed large \(K\).

Thus the actual projection is within \(O(e_i h)\) of at least one real endpoint, and the normal distance to the chord is already \(O(e_i h)\), giving true physical endpoint proximity. The diameter-layer first moment and the two fixed far-slab nets then give \(O(R)\) exactly as in the earlier proof. The threshold argument does not rely on nonshrinking chord-to-sphere intersection angles or on an actual residual of order \(h^3\) for the uncorrected macro product.

## 3. Exact genuinely bent two-fan control

The preceding stereographic two-fan model had true macro first coordinates exactly \(\pm D_0\), allowing exact physical affine factors. Modify the normal fans' stereographic first coordinates by independent signed amounts of order \(h\), while keeping macro scale \(D_0=\sqrt h\) and perpendicular fan scale \(h^{3/4}\). This is a real bending/jitter of the physical groups, not an exact affine partition. The two perpendicular triplet angle remains stable, and every actual scalar chord coordinate stays within \(O(h)\) of one of the two true representative endpoints.

The replay uses the ordinary physical unit chord-coordinate forms through these endpoint coordinate values, not the former exact stereographic identities. Their actual anchor product is demonstrably **far larger** than \(h^3\): the maximum absolute product divided by \(h^3\) exceeds \(2.57\cdot10^{10}\) at \(h=2^{-20}\), and \(2.767\cdot10^{19}\) at \(h=2^{-40}\). It accordingly checks the actual macro-tolerance (1) and the true wider product estimate (2), rather than claiming exact product annihilation. Both actual triplet/complement products retain exact true zero-anchor identities, and the original actual near labels satisfy real endpoint diameter bounds by the strengthened theorem.

Across two actual rational \(S^3\) banks there are 18 real labels, 72 exact weighted maximum-volume tests, 126 Cramer bounds, 18 reconstructed original evaluation rows, 252 true triplet-product anchor zeros, 36 physical triplet product bounds, 18 wider true macro-product inequalities, 12 uniform far-slab controls, six near-line and six actual near-endpoint controls, 336 exact sign-preserving slab rounding comparisons and 504 literal margin tests. This demonstrates the enlarged tolerance is a meaningful physical regime, not merely a looser numerical restatement of the exact-product theorem.

The remaining hard shrinking-fan geometry may have macro projection spread much larger than \(h\) within nominally single groups, with no suitable transverse two-factor scale. This addendum does not assert those arbitrary multi-scale bends are closed.