# C2: the bare first height moment on parallel parabolic fibers

This note proves a restricted but exact first-moment endpoint for the height-only anisotropic retained-feature model. It also records a general weighted sampling principle that does not require selecting one layer with a constant fraction of the original depth. The restriction is a common transverse slope in the retained base; the general ten-equation first-order endpoint, and the seven-equation inverse-Ackermann endpoint, remain open.

## 1. Statement

Let \(N\) labels have retained features \((T,T^2,Y)\) and scalar offset \(W\), with arbitrary real coordinates. The range family consists of strictly separated affine scores
\[
                         a+bT+cT^2+dY+eW,\qquad |e|\le1,
                                                        \tag{1}
\]
where hits have score at most \(-\gamma\) and all misses at least \(+\gamma\), for \(\gamma>0\). The parameter coefficients \(a,b,c,d\) need not be bounded. Assume the genuine first-moment budget
\[
                   \frac1N\sum_i |W_i|\le C\gamma .
                                                        \tag{2}
\]
In contrast to a general parabolic base, suppose the retained transverse coordinate lies on at most \(g\) **parallel fibers of one common slope**:
\[
                           Y_i=mT_i+\beta_j ,
                   \qquad j\in\{1,\ldots,g\},             \tag{3}
\]
where \(m,\beta_j\) are arbitrary reals. Repeated keys and repeated labels are allowed.

Then, writing \(R=N/r\),
\[
             \boxed{\displaystyle
                        \tau_r \le O_C(R[1+\ln(2+g)]).}  \tag{4}
\]
In particular for fixed \(g\) this is \(O(R)\) at the bare first height moment, with constants independent of numerical coordinate spread, the margin, and the actual height outliers. The proof does not infer a global linear packing bound for arbitrary mixed-height parabolic bases.

Use the common slope in (3), rather than assuming arbitrary different slopes between fibers. With different slopes the base linear coefficient on \(T\) below is different for different fibers, so the common ordered-key comparison need not exist.

## 2. Hereditary shallow pair count for one height scale

Partition the height magnitudes dyadically: layer \(j=0\) has \(|W|\le\gamma\), and \(j\ge1\) has \(2^{j-1}\gamma<|W|\le2^j\gamma\). Write \(E_j=2^j\). Within a layer (or within any restriction of a layer to \(n\) labels), further group by the fiber in (3) and the actual height bin
\[
                       W\in[k\gamma/2,(k+1)\gamma/2).
\]
There are \(O(g E_j)\) nonempty such classes. We prove uniformly, for every fixed integer shallow cutoff \(L_0\ge2\), that the graph joining any two labels co-occurring in some actual trace of size at most \(L_0\) on this restriction has at most
\[
                                 O_{L_0}(n g E_j)        \tag{5}
\]
edges. This is a packing-relevant bound, stronger than just a union of small nets over the disjoint height bins.

In a given class \((\beta_j,k)\), the common base expression of (1) reduces, apart from a constant \(a+d\beta_j\), to
\[
                           \phi(T)=cT^2+(b+dm)T .
                                                        \tag{6}
\]
The key is that (6) is the **same across all classes**, including classes on different parallel fibers and different height bins. Within a class the height term changes by less than \(\gamma/2\). If \(i\) is a hit and \(l\) is a miss in that class of an actual separated test, their scores differ by at least \(2\gamma\), so
\[
                             \phi(T_l)>\phi(T_i).
\]
In any trace of size at most \(L_0\) on the restriction, every hit in a class thus occurs among its first \(L_0\) labels in order of increasing (6). Ties may be broken by a common fixed identifier order: equality of base scores cannot split a hit and a miss in the same class, by the strict margin and height-bin width.

If \(c>0\), complete the square in (6). The common order across all classes is nearest-key order to the same real center \(\theta=-(b+dm)/(2c)\). For a fixed class and label, the set of \(\theta\)'s where this label is among its \(L_0\) nearest (with fixed ties) is an interval, allowing open or closed endpoints, empty sets and repeated keys. For \(\theta\) below its key, the rank can only improve as \(\theta\) increases toward the key; for \(\theta\) above it, the rank can only worsen. Equal-key ties have their constant chosen order. At a particular \(\theta\), at most \(L_0\) of these intervals in any class contain it.

For two classes \(A,B\) with respective populations \(n_A,n_B\), any actual shallow hit pair across them must have intersecting eligibility intervals. There are \(O_{L_0}(n_A+n_B)\) such intersecting pairs. Indeed charge each overlap to its later interval start; at that endpoint or an infinitesimal move into the new interval, at most \(L_0\) earlier intervals of the other class are active. Endpoint-only overlaps are handled by the actual inclusion flags, and unbounded starts are handled at one initial location where at most \(L_0\) intervals per class are active. This also gives \(O_{L_0}(n_A)\) possible pairs within a single class. These bounds depend on the interval overlap count, not on the numeric key values.

If \(c<0\), the order is farthest-key order to a common center. Only the first \(L_0\) key ranks or first \(L_0\) reverse-key ranks of each class can ever be selected (use the same fixed identifier tie order in both rankings). A label with at least \(L_0\) competitors on either side, with the appropriate ties, cannot be among the farthest \(L_0\): when the center is on one side of it, points farther away on the other side beat it. The \(c=0\) nonconstant case gives a monotone key order and the same extreme-rank bound; if (6) is constant, a class is either wholly hit or wholly missed, and a shallow hit class has at most \(L_0\) labels. Hence in all these cases a class has \(O(L_0)\) possible extreme labels, giving \(O_{L_0}(q n)\) possible pair edges for \(q\) nonempty classes (\(q\le n\)). Summing the nearest-interval overlap estimate across the \(q\) classes similarly gives \(O_{L_0}(q n)\). Since \(q=O(g E_j)\), this proves (5).

The estimate is **hereditary**: on any restriction we take its own surviving labels and exact median/nearest intervals; true separated witnesses remain separated upon deletion. It is not an assumption that the whole range family consists of unions of arbitrary independent intervals. The common normal parameters in (6), the actual strict physical score condition, and per-class first-\(L_0\) necessary condition are what control all shallow pairs jointly.

By the grouped packing consequence in main `11-paired.tex` (counting pairs), for the layer \(j\) on \(n_j\) labels, every dyadic absolute-depth band \([k,2k)\) has a maximal representative list with pairwise intersections below \(k/4\) of cardinality
\[
                        O\big((n_j/k)(g E_j)^a\big)
                                                        \tag{7}
\]
for a fixed exponent \(a\) (depending on the chosen fixed shallow cutoff and fixed VC dimension only, not on \(j\), \(g\), \(N\), or key precision). To recall its logic: (5) on every restriction gives a smallest-degree ordering with \(O_{L_0}((gE_j)^c)\) later neighbors per label in the shallow pair graph. Each shallow trace is a clique, so trace counting at its earliest label gives a polynomial-in-\(gE_j\) times linear shallow trace count, and main's shallow packing proof yields (7). The class (1) is a restriction of fixed-dimensional affine halfspace traces, so the fixed VC condition used there holds.

## 3. Weighted sampling closes the bare first moment without selecting one heavy layer fraction

This argument can be used separately whenever a height-type layered geometric model satisfies a polynomial-parameter packing bound like (7). It is deliberately a **global** weighted draw and repair method, not a sum of separately paid layer nets with equal absolute thresholds.

Give every label in layer \(j\) weight \(E_j=2^j\). Then the total weight \(S_E\) is at most \(N+2\sum_i|W_i|/\gamma=O_C(N)\), by (2). All labels in one layer have exactly equal weight. Let \(c_*>0\) be a small fixed constant so \(c_*\sum_{j\ge0}2^{-j/2}<1/2\). For any original query of depth at least \(r\), some layer has at least
\[
                       u_j=c_* r E_j^{-1/2}             \tag{8}
\]
of its true hits; otherwise the total hits would be less than \(r/2\). Round \(u_j\) up to one or to its integer ceiling as needed. This is not a fixed-fraction single-layer assertion; the share may be very small in a high layer.

For each layer, cover the relevant restricted trace depths by bands \([k,2k)\), with \(k\) multiplying by two starting from the rounded \(u_j\). In each band choose a maximal representative list (7). Every such query is either a representative or intersects one of its same-band representatives in at least \(k/4\) labels. These are intersections of actual trace restrictions, not artificial marked sets.

Draw \(C'R A_g\) independent labels according to weights \(E_j/S_E\), where \(A_g=1+\ln(2+g)\) and \(C'\) is a sufficiently large constant depending on the first-moment budget and fixed VC dimension. For a representative in layer \(j\), band \(k\), its expected number of sampled labels is at least
\[
                             c_C A_g E_j k/r.
\]
Conditional on the draw count in that representative, its sampled labels are uniform independent draws from that representative's entire label list, because all its labels have the same layer weight. If the number is sufficiently large, the usual random fixed-relative-threshold VC-net bound gives exponentially small failure probability for being a \(1/8\)-net there; incorporating the binomial tail gives failure probability at most
\[
                             C_1 \exp(-c_1 A_g E_j k/r).
                                                        \tag{9}
\]
The constants can be chosen uniform for the bounded VC dimension. This is a local \(1/8\)-net **within a representative**, so if it succeeds it hits every query intersecting that representative in at least \(k/4\) labels, since the representative has fewer than \(2k\) labels. A failed representative may be repaired with a constant-size \(1/8\)-net on its own labels; this constant does not depend on \(j,r,N\) or the geometric scales.

Use (7), (9) and the dyadic band sum to bound the expected total repairs. From (8) every such \(k\) satisfies \(E_j k/r\ge c_*\sqrt{E_j}\), even when \(u_j<1\). Also \(\sum_k 1/k\le O(1/u_j)\). Thus the total is at most
\[
 \begin{aligned}
       C_2\sum_j\sum_{k\ge\lceil u_j\rceil\ {\rm dyadic}}
          (n_j/k)(gE_j)^a
                      \exp(-c_1 A_g E_j k/r)
       &\le
       C_3 R\sum_j\frac{n_j}{N}\,
               E_j^{a+1/2}g^a
                  \exp(-c_3 A_g\sqrt{E_j})\\
       &=O(R).
 \end{aligned}                                             \tag{10}
\]
For the last line choose the constant in \(A_g\) or the original sample size large enough relative to \(a,c_3\), so the \(\ln(2+g)\) part of the exponential suppresses \(g^a\) uniformly for \(E_j\ge1\); the remaining exponential suppresses the fixed polynomial in \(E_j\). Then use \(\sum_j n_j=N\). The same bound holds for an arbitrarily large but finite number of height layers, with empty layers ignored. If the weighted sample size exceeds \(N\), the whole-stock cap satisfies (4) instead.

A realization of the sample and its repairs therefore hits every original query at total cost \(O(R A_g)\): every original query has a qualifying restricted layer by (8), whose representative or neighbor is covered by construction. Duplicated labels in the sample can be removed. This proves (4).

This weighted argument shows exactly what would suffice to remove the general height-only first-order log-log loss: a hereditary shallow packing count polynomial in the height scale on every layer, not merely an upper bound on the size of a net there. Under (7), the potentially very small layer-depth share is compensated by the expected number of weighted draws, which grows like \(\sqrt{E_j}\), and the exponential repair bound (10) avoids any loss in the number of layers. The parallel-fiber geometry is a concrete setting where that packing condition really holds.

## 4. Physical spherical corollary, with its explicit scope

Take a bounded stereographic chart \(p=(t,y,z)\) of \(S^3\) where \(\|p\|\le1\), and separated affine spherical tests at margin \(\gamma\), with bounded normalized spatial normals. In this chart their affine spherical numerators have the form
\[
    a+b t+c(t^2+y^2+z^2)+d y+e z ,
\]
up to the common positive chart denominator \(1+\|p\|^2\). On nontrivial normalized separated tests the coefficients have a fixed absolute bound (the scalar offset is bounded too, because there is both a hit and a miss on the unit sphere). Assume the actual stock satisfies the parallel-fiber condition \(y=m t+\beta_j\) with \(g\) fibers, the uniform thin-chart condition \(y^2+z^2\le c_0\gamma\) for a sufficiently small fixed \(c_0\), and the first moment \(\mathbb E|z|\le C\gamma\). Omitting \(c(y^2+z^2)\) perturbs scores by at most \(\gamma/2\), so the original actual trace has a separated witness in (1), with \(T=t,Y=y,W=z\) and margin a fixed constant multiple of \(\gamma\), after a fixed coefficient rescaling to \(|e|\le1\). The first-moment ratio remains bounded. Thus (4) applies to all these actual spherical traces, not just a preselected witness list. This includes the particularly thin anisotropic parabolic model with \(t=s^2T,y=s^4Y,z=s^5W\) for \(s\) sufficiently small relative to the finite table and its margin.

We have not proved that every sample satisfying ten moving quadratic equations and the bare first residual moment admits this common parallel-fiber description or the stipulated thin chart. The global ten-equation linear endpoint and seven-equation inverse-Ackermann endpoint therefore remain independent. The present result is an exact restricted positive theorem and a new sufficient packing/weighting mechanism for their future extension.

## 5. Exact finite controls

The dependency-free `replay.js` enumerates literal affine score witnesses on four rational stocks of 13 labels, with one, two or three parallel retained fibers and signed heights at multiple dyadic scales. It also works on 52 original and restricted stocks, including single-fiber restrictions and degenerate projected rank (it selects the actual independent score-column basis rather than assuming full rank). The margin of the integer table is four, with height bins of length two. For a fixed sign of the normalized height coefficient, the active affine inequality polyhedron on the independent score columns is pointed; every feasible mask has an extreme point with the required number of independent active constraints, so the exact vertex enumerator is complete. The cases \(e=0\), or any \(0<|e|<1\), do not produce extra traces beyond \(e=\pm1\): scale coefficients to increase the margin if \(e\ne0\), and scale a strictly base-separated score sufficiently before adding a bounded height term if \(e=0\).

The replay independently sweeps all exact nearest-key breakpoints within each height-bin/fiber class, takes both extreme key orders for the nonconvex/linear cases, and forms the candidate shallow pair graph. For the enumerated actual shallow traces it checks the strict same-bin quadratic order and every actual qualifying pair against this graph. There are 130,208 actual active-score candidate vertices, 492,952 active-constraint checks, 6,602 feasible true score masks, 1,949 shallow masks and 1,100 shallow-pair edges over the restricted stocks. It directly verifies 1,886 same-bin quadratic order comparisons, 3,361 actual-pair eligibility comparisons, and 32,905 exact weighted threshold-share checks for the existence statement (8) across original masks and depths. A larger independent stock of 240 labels in three common-order classes yields a nearest/extreme eligibility graph of 1,965 pairs, illustrating the linear-in-class-count sweep bound.

For 314 representative actual score witnesses the replay also substitutes the anisotropic stereographic coordinates \(t=s^2T,y=s^4Y,z=s^5W\), \(s=2^{-32}\), with the literal sphere coefficient transform. There are 3,060 exact spherical numerator sign and true separated-margin comparisons and 314 bounded-normal checks. It retains the parallel fiber relation under this substitution. This corroborates a genuinely geometric separated subcase; it is not just a finite sign matrix test. The finite tests do not prove or refute the unrestricted ten- or seven-equation endpoint.
