# Bounded-format semialgebraic finite-fiber values have a constant-band precision bound

This strengthens the preceding bounded-degree rational-map distance-band result to **arbitrary bounded-format semialgebraic maps**, including algebraic branches, square roots, piecewise-defined maps and discontinuities. It gives a general precision-invariant statement not restricted to distances or even geometric maps.

## 1. General finite-fiber value-band theorem

Fix a real semialgebraic relation \(\mathcal R\subset\R^d\times (0,\infty)\) of bounded format. The defining polynomials may have arbitrary real coefficients, changing with the input size; only the number and degrees of polynomials, the number of variables/quantifiers in a bounded-format definition, and d are fixed. On a finite rational input stock \(X\subset\R^d\), suppose the positive fiber \(\mathcal R_x=\{y>0:(x,y)\in\mathcal R\}\) is finite for every x∈X (it may be empty). Every numerator/denominator of every input coordinate has bit length at most L≥1. Then
\[
                           \bigcup_{x\in X}\mathcal R_x
\]
is contained in the union of only \(s_{\mathcal F}=O_{\mathcal F}(1)\) positive multiplicative bands \([A_j,B_j]\), with
\[
                               0<A_j\le B_j,\qquad
                    B_j/A_j\le 2^{O_{\mathcal F}(L)}.
\tag{1}
\]
Here \(\mathcal F\) denotes the fixed format. There is no restriction on the number of source labels, coefficients, numerical condition, locations of the separate bands, or the distances between bands. In particular the theorem applies to all values of any single-valued positive semialgebraic function of bounded format on that finite source.

### 1.1 Rational-feature norm grouping, recalled

For rational feature vectors of fixed dimension M and numerator/denominator height \(2^{O(L)}\), the nonzero norms of an arbitrary real linear image can be partitioned into at most M groups, each of spread \(2^{O_M(L)}\). Sort their image norms and begin a new group whenever the associated original feature is independent of the preceding greedily chosen basis. Any intervening dependent feature is a combination of those basis features with coefficients \(2^{O_M(L)}\) by Cramer's rule on a nonsingular rational minor. Its image norm is at least that of the latest basis vector by sorting, and at most a constant times that basis norm times the coefficient bound by the triangle inequality. This works for scalar absolute values in particular, ignores zero image values, and is independent of all real linear-map coefficients and the number of features.

### 1.2 A finite-fiber value must be a root of some nonzero specialized polynomial

By semialgebraic quantifier elimination at fixed format we may write membership in \(\mathcal R\) as a Boolean combination of sign tests of a fixed bounded number of real polynomials
\[
                            P_\ell(x,y),\qquad \deg P_\ell\le D,
\]
with D bounded solely by the format. Include the positivity restriction y>0. There are no restrictions on the resulting real coefficients. Fix x∈X and \(y_0\in\mathcal R_x\). If every polynomial that is not identically zero as a polynomial in y after specializing x were nonzero at y_0, all their signs would be unchanged throughout some small interval about \(y_0>0\); the identically vanishing specialized polynomials would remain zero on that interval. Hence the defining Boolean combination would hold throughout the interval, contradicting the finite fiber. Therefore for every such y_0 there exists a specialized polynomial \(P_\ell(x,\cdot)\) that is not identically zero and vanishes at y_0.

This argument also handles pieces of the graph defined by different polynomial equations, discontinuities, implicit algebraic branches, and nontrivial vanishing of leading coefficients on particular inputs. A polynomial that vanishes identically provides no root information and is explicitly excluded.

### 1.3 A positive polynomial root has its magnitude controlled by two coefficient scales

Consider a nonzero univariate real polynomial \(\sum_{j=0}^D a_j y^j\) with a root y>0. There must be at least two nonzero coefficients. Select an index i maximizing \(|a_i|y^i\). Since the signed terms sum to zero, there exists \(j\ne i\) for which
\[
                     \frac{|a_i|y^i}{D}\le |a_j|y^j
                                               \le |a_i|y^i .
\]
Thus \(y^{i-j}\) lies between \(|a_j/a_i|\) and \(D|a_j/a_i|\), and hence y differs from \((|a_j/a_i|)^{1/(i-j)}\) by at most a multiplicative factor \(\max(1,D)\). The same statement holds when \(i-j<0\), in which case interval endpoints reverse. This elementary two-term estimate is all the root control needed; no root separation, coefficient lower bound or algebraic-number height bound is required.

Write
\[
                              P_\ell(x,y)=\sum_j A_{\ell,j}(x)y^j .
\]
Every coefficient \(A_{\ell,j}\) is a fixed-degree polynomial in the rational input coordinates x. Evaluate the vector of all monomials of that degree; its dimension and each coordinate bit length are bounded by \(O_\mathcal F(1)\) and \(O_\mathcal F(L)\) respectively. Each evaluated coefficient is a real linear functional of that feature vector. For every \((\ell,j)\) separately, Section 1.1 partitions its nonzero absolute coefficient values on X into at most \(O_\mathcal F(1)\) magnitude bands, each of ratio \(2^{O_\mathcal F(L)}\).

For any fixed choices \((\ell,i,j)\) with \(i\ne j\) and a nonzero coefficient band for each of \(A_{\ell,i}\) and \(A_{\ell,j}\), the ratios \(|a_j/a_i|\) belong to one positive band with spread \(2^{O_\mathcal F(L)}\). Taking the \(1/(i-j)\)-th power (and reversing endpoints if needed) and adding the constant factor D preserves this order of spread. There are only \(O_\mathcal F(1)\) choices of polynomial, two term indices and two coefficient bands. Every y_0 of every finite fiber belongs to one of the corresponding root bands by Sections 1.2–1.3. This proves (1).

This proof treats the semialgebraic coefficients as completely arbitrary real parameters. In particular it is not an arithmetic height bound for the outputs themselves: their absolute magnitudes and individual denominators, if any, may have arbitrarily many bits. It is only a **constant number of effective magnitude bands** statement on a finite bounded-height source.

## 2. Arbitrary bounded-format semialgebraic encodings: positive pairwise distance bands

Let \(f:\R^d\dashrightarrow\R^D\) be a bounded-format semialgebraic partial map, defined and injective on the rational source stock X. The target positive distance relation is itself bounded-format semialgebraic: for two source inputs x,x', existentially quantify their two graph outputs u,u' and impose \(z>0,\ z^2=\|u-u'\|^2\). For any pair of distinct source labels this relation has a singleton positive fiber, by injectivity and single-valuedness of f. Apply Section 1 to the rational pair inputs \((x,x')\in\R^{2d}\), whose individual coordinate heights are unchanged. It follows that the whole collection of positive target pairwise distances has at most \(s_\mathcal F\) bands, each of spread \(2^{O_\mathcal F(L)}\). No rationality of f, continuity, or coefficient precision is required.

For a target stock assigned to g straight lines in R³, every local maximum neighboring gap of an interior label equals one of these positive pair distances. The uniform line-scale pair-cover theorem of the earlier packet therefore applies with at most \(s_\mathcal F\) distance bands, each of spread \(W=2^{O_\mathcal F(L)}\). For threshold r>8s_\mathcal F choose \(B=\max\{2,W^{4s_\mathcal F/r}\}\); the total number of occupied local gap classes is at most \(s_\mathcal F(\log_B W+2)<r/2\). It follows exactly as in the rational-encoding packet that every distinct r-uniform actual target-ball trace family \(\mathcal E\) of bounded pair codegree C obeys
\[
                 \frac{r|\mathcal E|}{N}
                       =O_\mathcal F\!\bigl(Cr(g+1)^2 2^{O_\mathcal F(L/r)}\bigr).
\tag{6}
\]
Thus with \(r\asymp\ln N\), \(g,C=N^{o(1)}\) and L=O(log N), the average degree in the target remains subpolynomial. If instead the actual degree is \(N^\delta\) for fixed δ>0 under the same r,g,C conditions, the rational source precision must satisfy \(L=\Omega_{\mathcal F,\delta}((\ln N)^2)\), even after any such bounded-format semialgebraic encoding. The source itself need not have any line support.

For a target stock in s circle-pencil/straight-line groups of the earlier inversion sparse-incidence theorem, compose f in each circle-pencil group with the group's inversion about its arbitrary real common point. This composition is a bounded-format semialgebraic map irrespective of the real pole coordinates; discard the possible single label at the pole in each group, and charge its edges as before. Each transformed group has distance bands by Section 1. The original true ball traces transform to inner/outer/plane types; any nonempty outer ball or halfspace trace includes a scalar endpoint on a carrier and can be charged. The within-group scale pair-cover pigeonhole then gives \(O_\mathcal F(Cr(g+1)^2 2^{O_\mathcal F(sL/r)})\) average degree when r exceeds eight times the group-and-band constant. With L=O(log N), \(r\asymp\ln N\), \(s=o(r)\) and \(g,C=N^{o(1)}\), it remains subpolynomial. Additional assigned plane/sphere support parts can be handled by the previous hereditary shallow-pair argument, reducing the number of guaranteed line/pencil hits.

These are target-support-specific conclusions: the same semialgebraic map can instead map the source to a fully free-3D stock or a genuinely curved carrier, and the distance-band lemma alone does not provide the uniform line pair cover for that target.

## 3. Ordinary common-stock net controls under graded-source encodings

The earlier C1 logarithm-squared curve-carrier upper bound assumed bounded-format continuous one-dimensional parameterizations and per-part quasiuniform parameter gaps. Its source-to-target encoding corollary extends from bounded-degree rational maps to arbitrary bounded-format semialgebraic maps: the composition with a bounded-format source parametrization is bounded-format semialgebraic, and along a one-dimensional parameter interval it admits a bounded number of continuous pieces and individual cut points by semialgebraic cell decomposition. Retain the source parameter order in each piece. The proof of the periodic interval-grid net needs injectivity on stock labels only; self-intersections of the continuous curved images elsewhere do not matter. Split at the bounded number of discontinuities/undefined intervals, giving contiguous source sublists, so their internal gap ratios are not worsened.

Consequently a log-bit source stock on polylogarithmically many lines whose consecutive gaps have polylogarithmically many monotone runs per line can be split into polylogarithmically many dyadic-gap-run quasiuniform parameter blocks. Any fixed-format semialgebraic encoding, defined and injective on those labels, maps them to the bounded-format curve situation of the C1 theorem. Its actual destination ball nets still have size \(O(R(\ln\ln N)^2)=o(R\ln N)\) throughout any fixed polynomial threshold window, with nested nets obtainable by accumulating higher-threshold dyadic nets as in that theorem. The image curves and map coefficients can be arbitrary within the fixed format; no image bit precision hypothesis is needed.

This complements (6) rather than replacing its support assumption: it is an ordinary-net restriction for **graded one-dimensional source parameter stocks**, while (6) is a sparse-incidence restriction on few-line/circle-pencil **target supports**. Neither is asserted for arbitrary free-3D common stocks.
