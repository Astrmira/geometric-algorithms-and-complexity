# C1/C3: a constant-number-of-good-scales theorem for weighted common-order capacity menus

This is a weighted extension of the length-product model in `12-common-order.tex`, with a new conclusion about full-price central scales even when weights vary without restriction. The geometry to which it applies must **actually** admit the common-order representation. This is not a limitation on arbitrary distinct three-dimensional ball sets.

Let \(n\ge2\) ordered coarse labels have positive integer weights with total \(W\ge n\). A single menu has \(D\) layers. In layer \(j\), partition the common order into consecutive blocks of cardinality at most \(m_j\ge2\), and assume
\[
                            \prod_{j=1}^D m_j\le n^C
\]
for a fixed \(C>0\). Each query takes a union of, in every layer, at most one contiguous interval within one block and at most one extra singleton. All choices are allowed; consequently the bounds also apply to any subfamily of these rows, whether a digital table or actual physical ball traces. In the weighted cost \(u_r\), depth means total weight at least \(r\), and each chosen coarse label costs one mark.

## One arbitrary-weight upper construction

Take any integer cutoff \(K\ge2\) and let \(h=\#\{j:m_j\ge K\}\). The capacity budget implies
\[
          D\le C\log_2 n,\qquad h\le C\ln n/\ln K.
\]
First mark all labels of weight at least \(t=r/[4D(K+1)]\) (if there are no layers, the family is empty and we are done); write their number \(H_r\).

If \(h>0\), also choose a weighted interval net on the **single common order** at threshold \(s=r/(2h)\). Such a net has at most \(W/s=2hW/r\) marks: scan the order, and whenever the unmarked weight since the previous mark plus the current site's weight reaches \(s\), mark the current site and reset the running total. Each block so charged has weight at least \(s\), the blocks are disjoint, and every gap of unmarked labels has weight strictly less than \(s\). The construction is independent of the layer partitions.

A query missing all chosen marks obtains less than \(D(K+1)t=r/4\) weight from all small-layer intervals plus all extra singletons, because their cardinality sum is at most \(D(K+1)\) and each unmarked weight is strictly below \(t\). Its remaining at most \(h\) intervals belong to the large layers but still use that same order; every such interval avoiding the interval net has weight less than \(s\), hence the total large-layer contribution is less than \(r/2\). Overlaps only reduce the true union weight. Thus no heavy query misses, giving the pointwise estimate
\[
                        u_r\le H_r+2hW/r. \tag{1}
\]
For \(h=0\) use just the heavy-label marks.

The heavy-label term meets the dyadic cross-scale budget
\[
             \sum_{r\in\mathcal D}\frac rW H_r
          \le\frac1W\sum_x\sum_{r\le4D(K+1)w_x}r
          \le 8D(K+1). \tag{2}
\]
This is valid over any dyadic threshold set and all weights. It is sharp in its dependence on the cutoff factor at singleton scale, unlike a bound in terms of a fixed minimum point weight.

Two distinct conclusions follow from choosing the **same cutoff for all thresholds** in different ways.

**Integrated profile.** Sum (1) over positive integer dyadic thresholds up to \(W\) with unit \(r/W\). Taking \(K\asymp\ln W/\ln\ln W\) for large \(W\) gives
\[
 \sum_{r\in2^{\mathbb Z}\cap[1,W]}\frac rW u_r
                  =O_C\left(\frac{\ln n\,\ln W}{\ln\ln W}\right).
\]
This is a uniform bound on all costs, not just on full-price scales.

**Stronger fixed-price counting bound.** Fix \(c>0\) and call a central weighted dyadic threshold \(r\in[W^{1/3},W^{2/3}]\) full-price when \(u_r\ge c (W/r)\ln(W/r)\). Instead take a sufficiently large **constant** cutoff \(K\ge\exp(24C/c)\), depending on \(c,C\) but not on \(n,W\). Then \(2h\le(c/12)\ln W\), whereas a full-price normalized cost is at least \((c/3)\ln W\). By (1) it must contribute at least \((c/4)\ln W\) from the normalized heavy-label term. By (2) its number of such dyadic scales is at most
\[
                     \frac{32D(K+1)}{c\ln W}
                      \le \frac{32C(K+1)}{c\ln 2}
                      =O_{c,C}(1).
\]
The price coefficient is fixed, so the huge constant in this cutoff is legitimate. This is stronger than simply dividing the integrated profile by \(\ln W\). It precludes a single weighted menu achieving full logarithmic cost across a growing central window, despite arbitrary nonuniform weights.

## Transfer to actual free 3D microclouds and sample count

Suppose now that the coarse labels are a genuine affine/lifted GP three-dimensional stock and **every actual coarse ball trace** is represented by the above common-order menu. Use the proved weighted bridge to create distinct actual free 3D microsegments of total size \(W\). Its full physical family (not just replicated query subfamily) satisfies
\[
                           \tau_r(P')\le u_{\lceil r/2\rceil}+8W/r .
\]
If this actual expanded sample has a central dyadic threshold of cost at least \(cR\ln R\), with \(R=W/r\), then for large \(W\), at \(q=r/2\) and \(R'=W/q=2R\) we have \(u_q\ge(c/4)R'\ln R\ge(c/12)R'\ln W\). Choose the constant cutoff \(K\ge\exp(96C/c)\). Now the normalized interval cost \(2h\le(c/48)\ln W\) in (1), hence this scale must contribute at least \((c/16)\ln W\) from the heavy-label term. By (2), the number of actual expanded full-price central dyadic scales is at most \(128C(K+1)/(c\ln2)\), independent of size. There are \(\Theta(\ln W)\) dyadic thresholds in the central polynomial window. Any menu of such weighted/common-order realizations serving them all at a fixed positive fraction of the free pointwise optimum therefore needs \(\Omega_{c,C}(\ln W)\) different stocks, if all have the stated common-order property. This is a restricted C3 lower bound, not a general bound for arbitrary 3D balls.

If only the prescribed test subfamily admits the menu representation, the conclusion is for that subfamily alone. Extra physical ball traces may invalidate the full-family post-expansion upper bound; they cannot be silently omitted. Distinct layer orders also matter: the proof's single interval net must work on a common order simultaneously, and separate unrelated orders do not get this estimate for free. We make no claim of tightness for the general weighted physical subclass or that every individual full-price scale can be realized in it.

## Exact actual-geometry controls, including the whole menu overapproximation

The dependency-free replay uses two actual distinct 12-site stocks in ordinary three-space, consisting of four separate rational line segments with integer sites. Their group cardinalities are respectively \((3,3,3,3)\) and \((2,3,4,3)\), with products 81 and 72 bounded by \(12^2\). Every ball trace on each line is an interval, so all actual sphere traces on the entire stock are represented by a common-order menu: concatenate the four line orders, and in layer \(j\) use its own line as one of the common-order blocks (subdivide all other positions arbitrarily into blocks of the permitted size). The actual ball family fits even without the extra singleton permission. These stocks are distinct, not fully affine GP, and the test considers the whole actual physical trace family.

For the physical trace enumeration, skip coplanar four-site sets. The remaining nondegenerate supporting quadruples have no fifth boundary site (checked exactly), so every vertex's four signs vary independently. Since the site normals span four-space, each arrangement chamber closure is pointed and has a vertex. Hence every actual trace appears in the resulting complete bank despite the coplanar supports. The two stocks have respectively 754 and 737 distinct traces. For each actual trace the replay checks explicitly that its intersection with each line is a contiguous interval. Separately enumerate all combinations of the common-order abstract menu, including optional singletons; in these small controls the overapproximation indeed includes all 4,096 label masks, and every enumerated physical trace is among them.

For four weight profiles per stock (unit, cyclic, exponentially increasing, and large harmonic-like integer weights), compute exact weighted minima on every dyadic threshold, both for the real ball family and the whole abstract menu. The ordinary exact physical minima are independently tested against 18,420 candidate mark sets of the next smaller size. For six cutoffs \(K=2,3,4,5,8,16\), construct the actual heavy-mark set and common-order weighted greedy interval net directly and test their union against **every true weighted-heavy physical trace and every abstract weighted-heavy menu trace**. Check the pointwise bound and the total heavy and combined integrated budgets. There are 540 cutoff/threshold/profile cases. The output reports all profiles, geometry counts and actual chosen mark costs. It proves a rigorous structural limitation for this weighted common-order mechanism; the general C1 all-scales problem remains unresolved.
