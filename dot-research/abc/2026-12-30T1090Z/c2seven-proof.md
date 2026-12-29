# Seven moving equations: weighted actual anchors, maximum-volume simplex altitude, and approximate affine-rank protections

This gives direct all-direction linear strong-net regimes for the **genuine seven-equation bare first-order endpoint** with residual scale \(\gamma^{3/2}=h^3\). Unlike the corrected-cubic improvements, it does not require the original stock to belong to one prescribed terminal tube or variable-jet piece. It uses up to seven actual weighted anchors of the full quadratic evaluation space. Its protected cases achieve \(O(R)\), stronger than the seven-equation main pointwise \(O(R[1+\alpha(R)])\) order, but the remaining intermediate affine shape is not settled.

## 1. Fixed weighted actual anchors for seven equations

Let \(V(x)\in\mathbb R^{14}\) be the evaluation vector of the degree-two restrictions on \(S^3\) in a fixed orthonormal coefficient basis (modulo the sphere relation). Consider seven moving orthonormal restrictions \(F_j\), with point residual \(\delta_i=\max_j|F_j(x_i)|\), and assume
\[
                   \frac1N\sum_i\delta_i\le C h^3,\qquad
                           h=\sqrt\gamma,\qquad
                           e_i=1+\delta_i/h^3 .
\]
Thus \(e_i\ge1\) have bounded first moment. We may take \(0<h\le1\); the larger-margin case is trivial. In fact every \(e_i\le1+C_0h^{-3}\), since the evaluation norm is uniformly bounded on the compact unit sphere in this fixed dimension. The proofs below often do not need this maximum.

Let \(W\) be the orthogonal complement of the seven moving rows, of dimension seven. Write \(w_i=P_WV(x_i)\); then \(\|V(x_i)-w_i\|\le\sqrt7\,e_i h^3\). Choose at most seven actual stock labels forming a maximum-volume basis of the span of the weighted projected vectors \(w_i/e_i\). As in the earlier ten-equation weighted-anchor theorem, Cramer's rule gives coefficients of magnitude at most one in that weighted basis. With \(r\le7\) actual anchors \(a_j\), the unweighted reconstruction satisfies
\[
         V(x_i)=\sum_{j=1}^r \beta_{ij} V(a_j)+E_i,\qquad
              |\beta_{ij}|\le e_i,\quad
              \|E_i\|\le C_1 e_i h^3 .                              \tag{1}
\]
This follows by cancellation of the projected part and bounding each anchor residual by its own weight times \(h^3\). Consequently **every** quadratic restriction \(Q\) vanishing on these actual anchors, even if the restriction is chosen depending on the target, satisfies
\[
                         |Q(x_i)|\le C_1 \|Q\| e_i h^3.             \tag{2}
\]
Every coefficient norm here is fixed-dimensional, independent of the anchor positions, margin, or numerical precision. The basis is chosen once using all weighted stock labels, not separately per residual layer. If all projected weighted vectors vanish (rank zero), (1) implies \(1\le C_2 e_i h^3\) by the constant restriction; then all data have uniformly bounded physical radius in units of \(e_i h\), and the diameter argument below (or the multiple-flat argument) gives linear cost.

## 2. First sufficient case: small weighted anchor diameter

Let \(D\) be the actual anchor diameter, where the rank-one case has \(D=0\). Pair (1) with the degree-two restriction \(\|x-a_1\|^2\), whose coefficient norm is uniformly bounded. It gives
\[
                           \|x_i-a_1\|^2\le C e_i(D^2+h^3).        \tag{3}
\]
If \(D=O(h)\), then \(D^2+h^3=O(h^2)\). In the original dyadic error layer \(e_i\le E\), actual diameter is \(O(\sqrt E h)\), so main chapter 11's paired-projection separated-test diameter theorem costs \(O((n/k')[1+\ln E])\) at assigned threshold \(k'\). Allocate global threshold \(k=N/R\) by \(\sqrt{p_j(1+j)}\) over the error layers \(E_j=2^j\), where \(p_j=n_j/N\). As \(\sum p_j E_j=O(1)\), weighted Cauchy--Schwarz bounds the square of their total allocation weight; summing gives \(O(R)\) for all original query directions. No mean squared physical error stronger than (3) is assumed.

## 3. A near-global-three-flat quantitative protection

Suppose all actual anchors lie within signed distance magnitude \(\sigma\) of one fixed affine three-plane \(H\). Here \(\sigma\le1\) is enough; the interesting regime is \(\sigma\to0\). Its normalized affine residual \(L\) has bounded coefficient norm since the plane is within bounded distance of an actual unit anchor. Pair (1) with \(L\):
\[
                       |L(x_i)|\le C e_i(\sigma+h^3).
\]
Let
\[
        A=(\sigma+h^3)/\gamma=(\sigma+h^3)/h^2,\qquad
        B=1+\ln(2+\ln(2+1/\gamma)).
\]
Changing absolute multiplicative constants in \(A,B\) does not affect the statements below. We prove
\[
 \boxed{\displaystyle
                 \tau\le O_C\!\bigl(R[1+A(1+\ln(2+B))]\bigr).}      \tag{4}
\]
In particular \(A=h\) when the actual anchor affine span has dimension at most three, and the bound is linear. It is also linear whenever
\[
                   \sigma\le C_3\,\gamma/
                                     [1+\ln(2+B)]                  \tag{5}
\]
for fixed \(C_3\), since \(h[1+\ln(2+B)]\) is uniformly bounded for \(0<h\le1\). The extra denominator in (5) has only triple-logarithmic growth in the numerical margin's reciprocal, not a full logarithm. This handles seven actual anchors of affine rank four that lie extremely close to a fixed three-plane, without needing them to be exactly coplanar.

### 3.1 Two independently valid per-layer costs

Choose orthonormal coordinates \((y_i,z_i)\in\mathbb R^3\times\mathbb R\) with \(z_i=L(x_i)\). For the error layer \(e_i\le E\), its physical height width is \(O(E A\gamma)\).

A first bound comes from binning those heights with mesh spacing \(\gamma/8\). There are \(O(1+E A)\) occupied bins. All unit-normal affine tests become ordinary three-dimensional halfspace tests within each bin after replacing the height by its fixed representative; every score changes by at most \(\gamma/8\), so **the whole original trace, including negatives**, is preserved on the bin. The standard linear strong net for halfspaces in three dimensions and a threshold divided equally among the bins give layer cost \(O((n/k')(1+E A))\).

For a second bound, use the earlier finite joint three-dimensional shear-configuration lemma. Normalize any mixed affine test to spatial norm one (its margin only increases), with coefficient \(u=(u_y,u_z)\). The tangential projected stock has diameter at most two. If \(\|u_y\|\le\gamma/8\), replacing all projected \(y_i\)'s by any single stock projection changes the score by at most \(\gamma/4\); the exact trace is a one-dimensional residual threshold and two extreme labels cover all its nonempty traces. Otherwise a largest tangential component has magnitude at least \(\gamma/(8\sqrt3)\), so the shear ratio \(u_z/u_\ell\) lies in a range with at most \(O(1+\ln(2+1/\gamma))\) dyadic magnitude bands, including the interval of ratios of magnitude at most one. In each such signed band, a relative grid of \(O(1+E A)\) ratios makes the score changes at most \(\gamma/4\) on the entire pointwise layer. Indeed \(|u_\ell(u_z/u_\ell)|\le1\) and the relative grid step is \(O(1/(1+EA))\); for magnitude at most one use an absolute grid with the same count. Applying the joint-net theorem to all \(O((1+E A)(1+\ln(2+1/\gamma)))\) actual three-dimensional shear configurations gives layer cost
\[
                       O((n/k')[B+\ln(2+E A)]) .
\]
Both methods are valid for any layer restriction and all original separated queries. We can choose the cheaper one separately in each fixed error layer.

### 3.2 First moment summation of the minimum

For \(E_j=2^j\), define
\[
                 f_j=\min\{1+A E_j,\ B+\ln(2+A E_j)\}.
\]
Let \(p_j\) be the layer mass fractions. Allocate \(k_j=k\sqrt{p_j f_j}/\sum_\ell\sqrt{p_\ell f_\ell}\) (omitting empty layers). Since \(\sum p_j E_j=O(1)\), Cauchy--Schwarz gives
\[
                \left(\sum_j\sqrt{p_j f_j}\right)^2
                            \le O_C(1)\sum_{j\ge0} f_j/E_j .
\]
Split the last sum into \(A E_j\le1\), \(1<A E_j\le B\), and \(A E_j>B\). In the first part its terms are \(O(1/E_j)\), summing to \(O(1)\). In the middle part they are \(O(A)\) and there are at most \(O(1+\ln B)\) dyadic layers. In the last part write \(E_j=E_0 2^d\), where \(E_0\) is its smallest dyadic endpoint. If \(A\le B\), then \(E_0\asymp B/A\), and
\[
  \sum_{d\ge0}\frac{B+\ln(2+A E_0 2^d)}{E_0 2^d}
                   = O((B+\ln(2+B))/E_0)=O(A).
\]
If \(A>B\), the tail starts at \(E_0=1\); its sum is \(O(B+\ln(2+A))=O(A)\). This also handles the case \(A\ge1\) when one of the first two groups is empty. Thus
\[
                             \sum_{j\ge0}f_j/E_j
                          =O(1+A[1+\ln(2+B)]),
\]
proving (4). Empty layers and thresholds outside their population range have the usual trivial choices. The argument does not require an upper cutoff on the original point errors.

A simpler version is worth noting as a check: using only the first layer cost and the physical bound \(e_i=O(h^{-3})\) gives \(O(R[1+A\ln(2+1/h)])\). For \(A=h\) it already proves the exact coplanar-anchor linear result. The second independent layer method yields the substantially weaker near-coplanar hypothesis (5).

## 4. Second sufficient case: one well-conditioned five-anchor simplex

Suppose \(r\ge5\) and five actual anchors form an affine four-dimensional simplex with all simplex altitudes at least \(\kappa h\), fixed \(\kappa>0\). Select any such five actual anchors as \(a_1,\ldots,a_5\), and regard the others as the at most two extra anchors. Let \(\lambda_j(x)\) be the exact affine barycentric coordinates in this five-anchor simplex, defined on all of \(\mathbb R^4\); their sum is one. Let \(d_j\) be the corresponding altitude. The affine function
\[
                            L_j(x)=d_j\lambda_j(x)
\]
has unit spatial normal, vanishes on the other four simplex anchors, and has bounded affine constant because that hyperplane contains unit sphere points.

Assign every label to a \(j\) of maximum absolute barycentric coordinate, ties fixed. Then \(|\lambda_j(x_i)|\ge1/5\) and \(|L_j(x_i)|\ge\kappa h/5\). In this part let \(P_j\) be the affine span of the chosen simplex anchor \(a_j\) together with **all extra anchors**. Since there are at most two extras, this fixed local flat has dimension at most two, including vertex and collinear degeneracies. For every unit affine normal \(M_j\) vanishing on \(P_j\), the actual degree-two product \(L_jM_j\) vanishes at all \(r\le7\) real anchors. Its coefficient norm is uniformly bounded. Hence by (2) and the actual lower bound on \(L_j\)
\[
                   |M_j(x_i)|\le C_\kappa e_i h^2
                                          =C_\kappa e_i\gamma .    \tag{6}
\]
In particular two orthogonal fixed local affine normals exist in each part and have mean residual \(O(\gamma)\) times its weighted local mean \(e_i\). There is no lower bound on the complement flat's own condition number or internal anchor distances.

The previous two-orthogonal-mean-slab theorem (from the joint three-dimensional halfspace result) applies to **all** original query directions on such a part: every unit coefficient has tangential norm at least \(1/\sqrt2\) relative to at least one of the two orthogonal normal lines. Its net size is \(O((1+\bar e_j)n_j/k_j)\). Allocate \(k_j\) by square-root masses times \(1+\bar e_j\); there are at most five parts and \(\sum_jp_j\bar e_j=O(1)\). Their union therefore costs \(O_{C,\kappa}(R)\). The threshold sum is \(k\), so any heavy original query is hit.

This is stronger than the uniform seven-equation pointwise endpoint on the described shape class: it is a bare first-moment \(O(R)\) net with no inverse Ackermann or logarithm-of-logarithm loss.

## 5. One intrinsic remaining affine-shape interval

Suppose the weighted actual anchor affine span has dimension four. Choose, from these \(r\le7\) actual anchors, a five-anchor affine simplex of maximum nonzero four-volume. In this simplex every barycentric coordinate of every anchor (including extras) has magnitude at most one, by replacing the corresponding vertex and comparing four-volumes. Let \(s_*\) be the smallest altitude of this maximum-volume simplex.

For the face opposite the smallest-altitude vertex, the normalized affine residual \(L=s_*\lambda_j\) is zero at its four simplex anchors and magnitude at most \(s_*\) at every actual anchor. Thus the approximate-global-three-flat protection of §3 applies with \(\sigma=s_*\). The other extreme \(s_*\ge\kappa h\) is covered by §4. The small-diameter case also remains closed by §2.

Consequently the genuinely unresolved seven-equation affine-anchor shape can be focused on rank \(r\in\{5,6,7\}\) with full affine span, diameter \(D/h\to\infty\), and
\[
                h^2/[1+\ln(2+B)]\ll s_*\ll h                       \tag{7}
\]
along a possible counterexample subsequence that escapes the fixed constants in both protections. The notation in (7) states the failure of both fixed-constant sufficient regimes, not a claim that such shapes necessarily cause superlinear nets. Further structure in the moving equations, local complement flats, or weighted evaluation reconstructions is required in this remaining interval.

For example, taking rank \(r\le4\) automatically gives affine span at most three, hence §3 closes the first moment. If fewer than seven anchors are needed but five can be chosen with sufficiently large simplex altitude, §4 works with a complement of at most two points as well. No part of the argument assumes the original seven-equation valutation compactness cover consists entirely of the corrected-cubic models or only generic slabs. It is an independent weighted algebraic-geometric sufficient criterion for the genuine original seven-equation endpoint.

## 6. Independent exact seven-anchor controls

The standalone rational replay uses four actual \(S^3\) banks, each with nine physical sites. They exercise exact affine three-plane seven-anchor span; nearly coplanar but full-affine-rank anchors with \(\sigma/\gamma=1/240\); a collapsing five-anchor simplex with minimum altitude squared comparable to \(\gamma\), plus two extra anchors; and a small-radius bank with \(D=O(h)\). The actual seven-dimensional quadratic-evaluation projections and weighted maximum-volume bases are computed from all nine distinct actual labels. All four selected anchor sets are the intended seven original real labels, with actual mean weights below 1.073. There are 144 exact weighted basis volume tests, 252 Cramer coefficient bounds, and 36 actual full weighted reconstructions.

The replay independently enumerates all five-anchor simplex volumes among the seven real anchors (84 tests), and when a full-dimensional simplex exists checks all original anchor barycentric coordinate bounds on the selected maximum-volume simplex (105 tests). In the near-flat bank it verifies that this simplex's minimum altitude is bounded by a constant times the explicit tiny slab width. Exact flat and near-flat banks supply 18 actual signed affine residual checks and 486 actual sign-preserving slab-height rounding comparisons. In the collapsing-simplex bank the five actual altitude squares are verified above \(\gamma/100\) (the smallest ratio to \(\gamma\) is about 1.78), and nine literal largest-barycentric-coordinate checks, complement-affine-flat product checks, and physical complement-distance inequalities all pass. The radius bank supplies nine actual weighted physical radius bounds. Across all banks there are 104 literal separated affine tests at exact midpoint offsets and 936 true physical margin checks.

The separate layer-allocation control uses \(h=2^{-10},2^{-100},2^{-1000}\). It chooses an exact rational \(A\) comparable to the reciprocal of \(1+\log_2(2+B_0)\) for integer \(B_0=1+\lceil\log_2(2+2H)\rceil\), \(h=2^{-H}\), and sums the cheaper exact rational layer upper surrogate \( \min(1+A 2^j,\,B_0+\lceil\log_2(2+A2^j)\rceil)/2^j \) through the physical-size maximum layer index \(3H+8\). The sums are all below 3.844, in exact BigInt arithmetic, including 3,009 possible layers in the last control. The analytic infinite-tail estimate in §3 is the theorem; these finite controls independently check the middle-band and geometric-sum allocation behavior.
