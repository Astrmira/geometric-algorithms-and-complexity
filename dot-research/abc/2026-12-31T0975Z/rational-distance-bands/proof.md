# Bounded-degree rational maps of bounded-height stocks have only constantly many effective distance bands

An arbitrary real projective map may make individual image denominators or distances extremely small or large. The previous carrier-feature grouping proof handles this using rational endpoint parametrizations and near-pole deletions. The following more general observation treats **all pairwise image distances at once**, without any source support assumption and without deleting near-pole points. It applies to every fixed-degree rational map, not just projective maps. Consequently all the three-dimensional line-scale and circle-pencil sparse-incidence obstructions remain valid after such rational re-encodings of a bounded-height source, even if the image coordinates have arbitrary or infinite arithmetic precision.

## 1. General distance-band lemma

Fix a source dimension d, target dimension D and degree bound k. Let \(P\subset\R^d\) be an arbitrary set of N distinct rational labels whose coordinate numerators and denominators have bit length at most L≥1. Let
\[
                       f(x)=\frac{(F_1(x),\ldots,F_D(x))}{F_0(x)}
\tag{1}
\]
where every F_j is a real polynomial of degree at most k, with completely arbitrary real coefficients. Assume \(F_0(x)\ne0\) at every stock label and f is injective on these labels. A representation with different denominators per coordinate may be reduced to (1), with a larger but fixed degree bound when D is fixed.

Then the entire collection of positive Euclidean pairwise distances
\[
                             \{\|f(x)-f(y)\|: x,y\in P,\ x\ne y\}
\]
is contained in the union of at most \(s_{d,k}=O_{d,k}(1)\) positive multiplicative bands, each of the form \([A,B]\), \(0<A\le B\), with
\[
                                B/A\le 2^{O_{d,k}(L)} .
\tag{2}
\]
The different bands may be arbitrarily separated from one another. Their endpoints may depend on the real coefficients and the stock, and can themselves be arbitrarily large or small. **Only their number and their individual ratio are controlled.** The bounds are independent of every coefficient of (1), including arbitrarily close nonzero denominators or badly conditioned maps. Target norm dimension D does not enter the grouping proof except through the codomain; the representation degree would enter if denominators were combined.

### 1.1 Fixed-dimensional rational features have constantly many norm-ratio groups

We recall and prove briefly the key rational-feature grouping observation from the previous projective-invariant packet. Let rational vectors z in a fixed dimension M have coordinate numerator/denominator bit length \(O(L)\). For any real linear map T into any normed space, on vectors with Tz≠0 sort the image norms increasingly. Greedily take a vector into a basis whenever it is independent of the preceding basis, and start one group per such rank increase; every later dependent vector belongs to the current group until the next rank increase. There are at most M groups. Within one group, a dependent vector is a linear combination of the current at-most-M rational basis vectors with coefficients \(2^{O_M(L)}\) in magnitude, by Cramer's rule on a nonsingular coordinate minor. This uses that a nonzero determinant has denominator bounded by the product of its rational entry denominators and numerator at least one in absolute value. All basis image norms are at most the newest (largest) basis image norm; sorting gives the opposite lower bound for the remaining group items. The norm triangle inequality therefore bounds the largest-to-smallest image norm ratio in the group by \(2^{O_M(L)}\). This argument works regardless of how many input vectors there are, and makes no assumption about T.

### 1.2 Separate denominator and antisymmetric numerator factors

Write \(m(x)\) for the vector of all coordinate monomials of degrees 0 through k, including the constant one. Its dimension \(M=\binom{d+k}{k}\) is fixed; every monomial at the rational source stock has bit length \(O_{d,k}(L)\). Each F_j is simply a real linear functional of m(x). Apply the preceding grouping observation to the scalar absolute norms \(|F_0(x)|\). This partitions the labels into at most M classes in each of which the denominator absolute values have ratio \(2^{O_{d,k}(L)}\), despite all real coefficients being arbitrary.

For any ordered pair x≠y (take either orientation once), let
\[
         U(x,y)=(F_1(x),\ldots,F_D(x))F_0(y)-
                            (F_1(y),\ldots,F_D(y))F_0(x).
\]
This is a single real linear transformation of the antisymmetric rational feature
\[
                              m(x)\wedge m(y)\in\R^{\binom M2}.
\]
Indeed each coordinate is an antisymmetric bilinear combination of the two monomial feature vectors. Its feature coordinates are products and differences of bounded-degree rational monomials of bit length \(O_{d,k}(L)\). Injectivity and nonzero denominators give \(U(x,y)\ne0\). Apply the same observation to the norms \(\|U(x,y)\|\) of all distinct pairs. There are at most \(\binom M2\) numerator groups, each of norm spread \(2^{O_{d,k}(L)}\), even though there may be \(\binom N2\) features.

The exact physical distance is
\[
                          \|f(x)-f(y)\|
                         =\frac{\|U(x,y)\|}{|F_0(x)F_0(y)|}.
\tag{3}
\]
Combine the numerator-group index for a pair and the denominator-group indices of its two endpoints. This gives at most
\[
                                 s_{d,k}=M^2\binom M2
\]
nonempty combined classes (one can sharpen the constant by symmetry, not needed). Within each the numerator ratio and each denominator ratio are bounded by \(2^{O_{d,k}(L)}\). Equation (3) gives (2). This proof makes no exceptional-point deletion, no lower bound on any denominator, no constraint on source support, and no use of the dimension of the target beyond its norm. When k=0 and N>1 no injective map exists; otherwise the stated construction applies.

## 2. Consequence for image line support: a rational-encoding-invariant sparse-incidence obstruction

Suppose the image of (1) in R³ is assigned to at most g straight lines, in arbitrary geometry and parameter spacings. We do not require that the source labels lie on any lines or that f preserve line carriers. Let \(\mathcal E\) be a distinct r-uniform family of actual open-ball traces on the image stock, of pair codegree at most C.

Use the uniform R³ scale pair cover from the earlier packet. Every interior label's local maximum adjacent scalar gap is the distance between that label and one of its adjacent assigned labels, so it belongs to one of the constant number \(s_{d,k}\) distance bands of Section 1. Each band has ratio at most \(W=2^{K_{d,k}L}\) for a constant K. For any base B≥2, a positive distance band of ratio≤W intersects at most \(\lfloor\log_BW\rfloor+2\) half-open local-gap classes. Thus the total number of occupied local-gap classes among all image line labels is at most
\[
                             s_{d,k}(\log_BW+2),
\tag{4}
\]
even though the geometric distance between the different bands can be unboundedly larger than W.

For \(r>8s_{d,k}\) choose \(B=\max\{2,W^{4s_{d,k}/r}\}\). Then (4) is less than r/2. Every r-trace, after the endpoint/multiple-hit/coplanar-pair charges from the scale theorem, has an interior singleton triple in one class. Its uniform pair covers therefore charge all traces of \(\mathcal E\), yielding
\[
                 \frac{r|\mathcal E|}{N}
                      =O_{d,k}\!\bigl(Cr(g+1)^2 2^{O_{d,k}(L/r)}\bigr).
\tag{5}
\]
If L=O(log N), \(r\asymp\ln N\), and \(g,C=N^{o(1)}\), this average degree is subpolynomial regardless of the real coefficients' precision. If instead the average degree is \(N^\delta\) for some δ>0 with these r,g,C conditions, the source bit length must satisfy \(L=\Omega_{d,k,\delta}((\ln N)^2)\).

For a real projective map of a fixed-dimensional log-bit source **line** stock, the target image remains line-supported (injectivity on labels prevents a carrier containing two labels from collapsing to one point). Thus (5) subsumes the preceding projective-invariant theorem and its traceless-lift R⁴ compression corollary. This argument does not need the original line endpoints, pole-label deletions or carrier-wise effective gap scales. Coincident image carriers can be merged outright: every resulting scalar gap is still a pairwise image distance with (2), and the uniform angle-free scale cover uses the merged assigned order.

For arbitrary higher-degree maps, (5) is conditional on the target's few-line support; it does **not** assert that rationally curved image carriers satisfy the line cover.

## 3. Circle pencils, including extreme inversion poles

Let the target R³ stock be assigned to g straight-line/circular carriers in s one-point-pencil groups as in the earlier circle-pencils sparse-incidence packet. Treat each straight-line-only group without inversion. In every circle-pencil group choose the common point o. If it is a stock label there, delete that one label and charge all its original r-edges at most \(C(N-1)/(r-1)\). All other labels in that group invert to arbitrary straight lines. Importantly, the composition of their map (1) with inversion at o is again a rational map of fixed degree at most 2k:
\[
         I_o(f(x))
          =\frac{F_0(x)\bigl(F(x)-oF_0(x)\bigr)}
                         {\|F(x)-oF_0(x)\|^2},
         \qquad F=(F_1,F_2,F_3).
\tag{6}
\]
Its denominator is nonzero for the nonpole labels, and it is injective there. The real coefficients o can have arbitrary magnitude/precision. Apply the distance-band lemma directly to (6) on that group's source labels, so its transformed pairwise distances lie in at most \(s_{d,2k}\) bands of spread \(W=2^{O_{d,k}(L)}\). No need to discard the nearest *nonpole* label after this source-height argument.

Every original true ball on a group maps either to an inner ball, an exterior ball, or a halfspace under inversion. Any nonempty outer ball or halfspace trace on a carrier contains a scalar endpoint and is charged as in the previous circle-pencils packet; ordinary inner-ball multi-hits also receive the usual consecutive-pair charge. For the remaining interior singleton hits, apply the uniform line-scale pair cover separately in each group. The total possible (group, local-gap-class) combinations are at most \(s\,s_{d,2k}(\log_BW+2)\). If \(r>8s\,s_{d,2k}\), choose \(B=\max\{2,W^{4s\,s_{d,2k}/r}\}\), making that total less than r/2. This forces a covered same-group same-class triple in each residual r-edge. The same bounded-codegree charge gives
\[
                   \frac{r|\mathcal E|}{N}
                      =O_{d,k}\!\bigl(Cr(g+1)^2 2^{O_{d,k}(s L/r)}\bigr).
\tag{7}
\]
For log-bit source height, \(r\asymp\ln N\), \(g,C=N^{o(1)}\), and \(s=o(r)\), this remains subpolynomial, even if the common inversion points and all encoding coefficients have arbitrary real precision. As before one can attach additional assigned planar/spherical support parts by their hereditary shallow-pair charge, losing only the guaranteed number of line/pencil hits; we do not repeat that elementary corollary here.

The result is a precision-invariant obstruction on specific **target support classes** under bounded-degree rational encodings. It does not forbid arbitrary nonlinear maps, maps of unbounded algebraic degree, or target point sets in unrestricted free 3D. It also does not turn the sparse-incidence pair cover into an ordinary strong-net size bound. The general distance-band lemma itself has no geometric support hypothesis and may be useful in other bounded-format transfer questions.
