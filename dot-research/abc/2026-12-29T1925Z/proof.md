# C2 supplement: several mean-bounded physical offsets on parallel parabolic fibers

The preceding parallel-fiber bare first-moment theorem used one bounded-coefficient offset \(W\). The same proof gives a physically stronger conclusion with **several mean-bounded offsets**, without assuming the omitted quadratic terms or transverse deviations are small on every individual site. This is still a restricted geometric endpoint; it does not settle arbitrary moving seven/ten equation pencils.

## 1. Vector-offset extension

Let the retained key be \(T_i\), and assign each label to one of \(g\) fixed fiber types \(\beta_j\). Suppose the exact allowed scores have form
\[
      a+bT_i+cT_i^2+d\beta_{j(i)}
                    +\sum_{\ell=1}^k e_\ell W_{i,\ell},
             \qquad |e_\ell|\le B_0 ,
                                                        \tag{1}
\]
and are separated at margin \(\gamma>0\) on the original labels. Here \(k,B_0\) are fixed constants; the unrestricted coefficients \(a,b,c,d\) need not be bounded. Assume the vector first-order budget
\[
               \frac1N\sum_i\sum_{\ell=1}^k |W_{i,\ell}|
                                             \le C\gamma.    \tag{2}
\]
Then for all thresholds
\[
                        \tau_r=O_{k,B_0,C}(R[1+\ln(2+g)]).  \tag{3}
\]
In particular a fixed number of fiber types gives linear net size with a bare common first moment of the entire offset vector.

To prove it, put \(d_i=\sum_\ell |W_{i,\ell}|\) and split into the same dyadic magnitude layers \(E_j=2^j\) as in the scalar theorem, with \(|W|\) replaced by \(d_i\). The total weight \(\sum_i E_{j(i)}\le O_C(N)\) by (2). Inside layer \(j\), partition into the prescribed fiber type and vector offset bins, each scalar bin of width at most \(\gamma/(4k\max(1,B_0))\). Within one resulting class the full offset score difference has absolute magnitude at most \(\gamma/4\). The fiber constant is also common there, so for every separated shallow trace its selected sites in that class belong to the first fixed \(L_0\) in order of the **same common scalar quadratic** \(bT+cT^2\). This is exactly the nearest-key interval or extreme-key argument of the scalar theorem, now with at most \(O_{k,B_0}(g E_j^k)\) class types. Therefore the hereditary shallow pair count is
\[
                            O_{k,B_0,L_0}(g E_j^k n_j).
\]
By the standard shallow packing consequence used in the scalar proof, representative lists at reduced absolute depth \(u\) on this layer have size \(O((n_j/u)(g E_j)^{a_k})\) for a fixed exponent \(a_k\).

The global weighted sample and repair argument now applies **without any change in the first moment**: use share \(u_j=c_*r E_j^{-1/2}\); conditional sample counts inside a representative grow at least as a constant times \(E_j u_j/r\ge c_*\sqrt{E_j}\). Taking \(O(R[1+\ln(2+g)])\) weighted draws makes the exponential failure factors dominate \((g E_j)^{a_k}\) in the repair sum. As before sum all dyadic depth bands of each layer, use \(n_j/N\) in the expected repair, and \(\sum_j n_j=N\). The weighted mark set may disperse over arbitrarily many scales, and not a single pointwise component bound proportional to \(\gamma\) is assumed. This proves (3) with exactly the first-order budget (2).

## 2. Exact spherical consequences without uniform thinness

Let a finite stock on \(S^3\) be described in a bounded stereographic chart \(p_i=(t_i,y_i,z_i)\), \(\|p_i\|\le1\). For bounded normalized affine spherical tests the true numerator is
\[
                  a+b t_i+c(t_i^2+y_i^2+z_i^2)+d y_i+e z_i .
\]
All these coefficients are bounded by a fixed constant for nontrivial normalized separated tests: spatial normal has a fixed bound and the scalar offset of a nontrivial affine spherical test is bounded by that normal's norm; the chart transform is fixed linear on the coefficients. The denominator \(1+\|p_i\|^2\) is positive and bounded, so a true separated spherical margin \(\gamma\) implies separated numerator scores at margin at least a fixed positive constant times \(\gamma\).

Suppose there are \(g\) parallel lines \(y=m t+\beta_j\), and assign each site to a line (assignment need not be nearest). Let the actual transverse residual be \(u_i=y_i-m t_i-\beta_{j(i)}\). Assume only the true first moment
\[
  \frac1N\sum_i\left(|u_i|+|z_i|+y_i^2+z_i^2\right)
                                     \le C\gamma.         \tag{4}
\]
No uniform smallness assumption \(y_i^2+z_i^2=O(\gamma)\) or \(|u_i|,|z_i|=O(\gamma)\) is made. A small number of sites can have much larger residuals. Keep the numerator exact, rewriting it as
\[
    a+(b+dm)t_i+c t_i^2+d\beta_{j(i)}
                          +d u_i+e z_i+c(y_i^2+z_i^2).
\]
This is (1) with \(k=3\), offset vector \((u_i,z_i,y_i^2+z_i^2)\), and all its offset coefficients bounded. The same common quadratic function of the key \(t\) appears in all fiber and residual-vector bins. Budget (4) is exactly (2), up to a harmless normalization of the margin. Hence every actual spherical separated trace in this subclass satisfies the linear-for-fixed-fiber-count result (3).

In particular the omitted quadratic part in the earlier physical corollary is **not omitted** here; it is paid in the same vector first moment. This proof is independent of uniform local thinness and tolerates high offset and quadratic outliers. It also gives a concrete further sufficient condition for physical ten-equation endpoint analyses: if their sample admits this average parallel-band and transverse-quadratic description, then the bare first moment suffices. It does not prove that general ten-equation data admit such a common description, and no such claim is made.

## 3. Independent literal outlier control

The companion `replay.js` makes a fixed 24-site rational stereographic stock on \(S^3\) with two assigned parallel fibers, small signed transverse residuals and signed \(z\) offsets. A genuine outlier lies on the second fiber with \(y^2/\gamma\) much larger than one. Its total vector first-moment ratio is approximately 5.281 while its maximum quadratic offset ratio is approximately 16.671, so the preceding uniform-thin-chart corollary does not apply. These numbers concern the actual physical chart and the budget (4), not a surrogate flattened table.

The replay evaluates 360 bounded actual coefficient directions, at 7,116 proposed threshold gaps. Among them 5,266 literal affine spherical witnesses satisfy the genuine normalized separated margin; there are 126,384 exact point-sign and margin comparisons and 5,266 actual spatial-normal checks. The outlier is hit by 2,633 of these witnesses and missed by 2,633. All numerator formulas keep \(y^2+z^2\) as the exact third offset. The 728 shallow traces include 1,056 exact within-vector-bin common quadratic-order comparisons, 998 of them between labels with different actual offset components; 942 actual shallow-pair appearances check against the common-key eligibility graph. The 284 distinct actual masks also give 3,408 exact weighted mark-share checks. Arithmetic is integer with a common dyadic coordinate and coefficient denominator. This independently verifies actual robustness in the vector-offset outlier setting, rather than relying on the scalar theorem's uniformly tiny physical control.

This is a genuine restricted first-moment endpoint, not a finite numerical indication that the general seven-/ten-equation question is solved.
