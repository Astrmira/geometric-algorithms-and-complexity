# Matching exponent upper for sparse circle/disk contamination

**Theorem (corrected phase law).** Let a stock \(P_n\) comprise iid uniform unit-circle arclength observations with probability \(1-n^{-\gamma}\) and iid uniform solid-unit-disk observations with probability \(n^{-\gamma}\), for fixed \(0<\gamma<1\). Let \(E(P_n)\) be the minimum number of actual SPD ellipse shapes for strictly selecting every unordered pair, as in earlier C4 results. Put
\[
 a_*=\max\left\{\frac65,\frac{4-\gamma}{3}\right\}.
\]
Then for every \(\epsilon>0\),
\[
 \Pr\{n^{a_*-\epsilon}\le E(P_n)\le n^{a_*+\epsilon}\}\to1,
 \qquad \mathbb E E(P_n)=n^{a_*+o(1)}.
\]
This is a matching **exponent** law; no sharp logarithmic correction or fixed-constant high-probability upper is claimed here. The lower follows from the earlier pure-boundary \(6/5\) theorem and the separate hybrid-guard counterexample packet c4_sparse_contamination_counterexample_final/proof.md proving \((4-\gamma)/3\). The new result here is the upper, settling the original conjecture's revised exponent threshold \(2/5\) instead of \(1/5\). In particular the original C4 conjecture as written was false. This proof uses two genuine physical sufficient mechanisms on the same fixed-spectrum direction grid and controls their different residual events.

## 1. Conditional stock model and notation

With probability \(1-\exp(-\Omega(n^{1-\gamma}))\) up to harmless constants, the number \(n_I\) of disk observations is within fixed factors of \(n^{1-\gamma}\), and \(n_B=n-n_I=\Theta(n)\) boundary observations. Conditional on component labels, boundary locations and disk locations are independent iid samples on their respective supports. Work with these deterministic sizes, uniformly over that range. The exceptional event contributes \(o(1)\) to the expectation upper because almost surely there are no collinear triples and thus one needle-like SPD shape per pair gives a trivial \(O(n^2)\) bound. Arbitrary selected pairs are always individually feasible by taking the major axis along their chord and minor radius sufficiently small.

In any chord coordinates write endpoints \(p=(0,0),q=(L,0)\), and let \(w_+,w_-\) be least positive normal distances of outsiders from the infinite line on the specified sides (default \(D\) exceeding the support diameter if a side empty). Take \(h=n^{-a_*}\), \(s=K h^2\) with sufficiently large fixed K. Use a regular angular grid modulo \(\pi\) of spacing \(c_0 h\) for a sufficiently small fixed \(c_0>0\), each shape with eigenvalue ratio \(h^{-2}\). The grid size is \(O(h^{-1})\).

The previously proved deterministic product-clearance lemma (c4_planar_area_palette_final/sharp-proof.md section 1) applies to any bounded noncollinear stock: every pair with \(w_+w_-\ge s\) can be strictly selected by a grid shape with its major axis close to the chord. Briefly, normalize the nearby grid quadratic in chord coordinates to
\(Q=\left(\begin{smallmatrix}a&u\\u&1\end{smallmatrix}\right)\), where \(a=O(h^2),u=O(h)\). If wider normal clearance is \(H=\max(w_+,w_-)\) on the positive side and narrower is \(\delta\), the conic
\(a X(X-L)+(2uX-H/2)Y+Y^2\)
has zero endpoint values and positive values at all outsiders: the last two terms dominate \(H^2/4\) or \(H\delta/4\) on the respective outside regions, while its possible negative tangential term is \(O(h^2)\). Enlarge radius slightly for strict selection. The same grid will serve the additional mechanism below.

## 2. Boundary-clearance mechanism using one broad endpoint

For a boundary-stock point p define \(G_B(p)\) as its larger immediate cyclic arclength gap, measured only in the circle component. Consider a boundary pair \(p,q\) with \(L\ge h\) and at least one endpoint, say p, satisfying \(G_B(p)\ge h\). Suppose every disk outsider has absolute normal distance \(|Y|\ge C_1 h\) from the chord, for a sufficiently large fixed \(C_1\). We prove that this pair is also selectable with a grid shape.

The unit circle in physical chord coordinates has equation
\[
 R(X,Y)=X(X-L)+Y^2+cY=0;
\]
indeed the circle center's chord coordinate is \(X=L/2\), and expanding its unit radius cancels the constant because p is a circle point. In the disk, \(-1\le R\le0\). Use again a grid quadratic with \(d=Q_{YY}=1\), \(a=O(h^2)\), \(u=O(h)\), and \(\lambda=1-a\ge1/2\). Choose its major axis in a one-sided very short interval from the chord, of length \(c_2 h\) for small fixed \(c_2>0\), choosing the sign so that the perturbation below is adverse near p only on the boundary component containing the larger immediate gap there. Since the off-diagonal entry \(u\) has opposite sign to that small orientation angle and magnitude at most a constant times the angle, the grid spacing constant \(c_0\) can be taken small enough to supply both the chosen sign and arbitrarily small fixed ratio \(|u|/h\).

Use the actual selecting polynomial
\[
 F(X,Y)=aR(X,Y)+\lambda Y^2+2u(X-L)Y.          \tag{1}
\]
It has this prescribed quadratic matrix \(Q\); its unconstrained linear term is permitted, and it vanishes at p and q. For another boundary point \(z\), \(R=0\), and the exact circular circumradius formula gives
\[
 |Y|=|z-p||z-q|/2 .
\]
If the perturbation \(2u(X-L)Y\) is negative and \(X\ge L\), then \(|z-p|\ge L\ge h\). Otherwise \(X<L\); the sign choice locates z on the boundary component containing p's larger immediate cyclic gap. Its route from p on that arc has length \(\ge G_B(p)\ge h\), and the other cyclic route goes through q and has length \(\ge L\ge h\). Circle chord/arclength comparability gives \(|z-p|\ge c_3 h\). Since \(|X-L|\le|z-q|\), the adverse term has magnitude at most \(4|u|Y^2/|z-p|\le C |u|Y^2/h\). Choose \(c_2\) sufficiently small so this is strictly less than \(\lambda Y^2\). Hence \(F(z)>0\) for every boundary outsider. All other cases have nonnegative perturbation.

For a disk outsider with \(|Y|\ge C_1 h\), we have \(aR\ge-C_4 h^2\), \(\lambda Y^2\ge Y^2/2\), and \(2u(X-L)Y\ge-C_5 h|Y|\) since all coordinates are bounded. Choose \(C_1\) large enough for strict positivity. Therefore every outsider has \(F>0\). The quadratic is SPD, and p and q have F zero; subtract a small positive level to strictly select the pair. Equivalently its sublevel is a true nonempty ellipse (after the subtraction p is inside). This proves the mechanism with the **same single spectrum and direction grid**, without assuming minimum chord length apart from \(L\ge h\).

## 3. Circle/disk strip probabilities

For any line cutting the unit circle, write \(\tau\in(0,1]\) for half the chord length; the offset magnitude from the center is \(\sqrt{1-\tau^2}\). For absolute normal distance thresholds \(x,y\) in a fixed bounded range, write \(B(\tau,x)\) for the boundary-law strip probability and \(I(\tau,y)\) for the disk-law strip probability. We have
\[
 B(\tau,x)\le C\min(\sqrt x,x/\tau),\qquad
 I(\tau,y)\le C y(\tau+\sqrt y).                \tag{2}
\]
For the boundary estimate, rotate the line to an offset cosine level. Inverse cosine is uniformly one-half-Hölder on \([-1,1]\), giving \(O(\sqrt x)\) angular length for a width-x band. If \(x\le c\tau^2\), the cosine derivative magnitude throughout the band is bounded below by a constant times \(\tau\), giving \(O(x/\tau)\); if \(x>c\tau^2\), the square-root bound also implies \(O(x/\tau)\). For disk strip area, integrate cross-section length over offsets within y of the original offset. Length there is at most \(C\sqrt{\tau^2+y}\le C(\tau+\sqrt y)\), giving the second estimate. Uniform \(O(y)\) disk probability follows also.

For independent uniform boundary endpoints, their shorter angular distance is uniform up to normalization on \((0,\pi)\), and \(\tau\) has density proportional to \((1-\tau^2)^{-1/2}\). It is bounded for \(\tau\le1/2\), with an integrable singularity near 1. In particular averaging (2),
\[
 \mathbb E_{\rm BB} B(\tau,x)\le C x(1+|\log x|)       \tag{3}
\]
for small x, by splitting the \(\tau\le1/2\) integral at \(\sqrt x\) and handling \(\tau>1/2\) using \(O(x)\).

A crucial three-guard estimate, when \(xy=\Theta(h^2)\) and widths are bounded above and below by fixed multiples of \(h^2\), is
\[
 \mathbb E_{\rm BB}\big[B(\tau,x)B(\tau,y) I(\tau,C_1h)\big]
 \le C h^3(1+\log(1/h)).                        \tag{4}
\]
Proof: swap x,y to assume \(x\le y\); thus \(y\ge c h\). Write \(f(\tau)=\min(\sqrt x,x/\tau)\min(\sqrt y,y/\tau)\). On the consecutive ranges bounded by \(\sqrt x,\sqrt y\), this is respectively \(\sqrt{xy}, x\sqrt y/\tau, xy/\tau^2\). Integrating \(\tau f(\tau)\) to \(1/2\) gives \(O(xy(1+|\log y|))\): the first truncated regime costs at most \(x\sqrt{xy}/2\le xy/2\), the second at most \(xy\), the third only logarithmic loss. Integrating \(f(\tau)\) alone gives \(O(x\sqrt y(1+|\log(x/y)|))\). Multiplying this by \(\sqrt h\) keeps it \(O(xy(1+\log(1/h)))\) because \(y\ge ch\). These calculations remain valid with empty/truncated regimes when a width is large. The disk factor in (2) is \(O(h(\tau+\sqrt h))\), so combine the two integrals with the bounded \(\tau\)-density for \(\tau\le1/2\). For \(\tau>1/2\) simply use \(B(\tau,x)\le Cx,\ B(\tau,y)\le Cy,\ I\le Ch\), and integrability of the endpoint law. This proves (4) since \(xy=\Theta(h^2)\). A one-extreme-boundary-guard analog is
\[
 \mathbb E_{\rm BB}[B(\tau,C h^2) I(\tau,C_1h)]
 =O(h^3(1+\log(1/h))),                         \tag{5}
\]
by those same integrations with a single boundary factor: \(\int_0^{1/2}\tau\min(\sqrt x,x/\tau)d\tau=O(x)\) and its unweighted integral \(O(x(1+|\log x|))\).

For any pair with at least one disk interior endpoint instead of two boundary endpoints, the following simpler uniform averaged estimate holds:
\[
 \mathbb E_{\rm BI\ or\ II}\tau^{-2}\le C.         \tag{6}
\]
If p lies on the boundary, the direction of uniform independent interior q seen from p has density proportional to the square of the full available inward radial length \(2\tau\), by integrating the polar Jacobian r from 0 to that length. Thus the \(\tau^{-2}\) factor cancels. If both points are interior, conditional on the first point p the direction density of q-p is bounded above uniformly, since available radial length is at most the diameter. For any fixed direction, integrating over p in the disk with perpendicular offset t, cross-section length is \(2\tau=2\sqrt{1-t^2}\); therefore \(\int \tau^{-2}\,dp=2\int_{-1}^1 (1-t^2)^{-1/2}dt<\infty\). Integrate over directions to prove (6). Consequently with such a pair, averaging conditional strip-probability products for two independent guards of any component types gives \(O(xy)\): boundary probability bounds \(Cx/\tau\), while disk probability bounds \(Cx\), so (6) controls up to two inverse factors. A single guard also averages to \(O(x)\). All these estimates are for distinct observation labels, conditional on pair endpoints before averaging; they do not assert independence of all pair events.

## 4. Residual counts for boundary-boundary pairs

Every pair failing both sufficient grid mechanisms of sections 1 and 2 is a residual request requiring at most one separate shape. We upper bound their expected number by a sum of categories.

First count pairs that are short \(L<h\), of expected count \(O(n_B^2h)\) since boundary angular distance has bounded density. Next count pairs where both \(G_B(p),G_B(q)<h\). Let \(W_h\) count individual boundary observations with both immediate cyclic gaps \(<h\). Then \(\mathbb E W_h=O(n_B^3 h^2)\) by the union bound over distinct triple labels with one point in each one-sided arc; replacing one observation changes \(W_h\) by at most a constant (only old/new immediate neighbors and replaced point), so Efron–Stein gives \(\operatorname{Var}W_h=O(n_B)\). Thus the expected number of such pairs is at most \(\mathbb E W_h^2=O(n^6h^4+n)\).

For a residual boundary pair outside these two categories, grid mechanism 2 would succeed unless some **disk** outsider is within \(C_1h\) of the chord. Likewise mechanism 1 would succeed unless \(w_+w_-<s\). Thus there is this close disk guard and a failed clearance product.

Use dyadic decomposition for the two side clearances. If one is \(\le s/D=O(h^2)\), handle it as a single extreme guard. Otherwise both sides have real guards (an empty side defaults to D), and some dyadic widths \(x_j=2^j s/D,\ y_j=2s/x_j\) contain the positive and negative guards respectively, with \(xy=2s=\Theta(h^2)\). There are \(O(\log n)\) levels with both widths bounded above by \(2D\) and below by a fixed multiple of \(h^2\).

* **Extreme disk guard:** count boundary pairs with a disk point within \(O(h^2)\); expected \(O(n_B^2 n_I h^2)\).
* **Extreme boundary guard:** count a boundary point within \(O(h^2)\) together with the required additional close disk guard. Conditional on endpoints they are independent observations of their respective components. By (5), expectation at most \(O(n_B^3 n_I h^3(1+\log n))\).
* **Two opposite guards, at least one disk:** count those witnesses, not requiring the additional close disk guard (this is only an upper bound). Conditional on endpoints, the probability for one boundary and one disk guard with widths x,y is at most \(C y B(\tau,x)\), averaging by (3) to \(O(xy(1+\log n))\). If both disk, probability \(O(xy)\). Accounting for all role choices and dyadic levels gives expected
\[
 O((n_B^3 n_I+n_B^2 n_I^2)h^2(1+\log n)^2).
\]
* **Both opposite guards boundary** at these dyadic widths: there must additionally be the close disk guard because the second mechanism failed. All three are distinct outsider observations (opposite-side guards are distinct, and component types separate the third). Equation (4) gives expected
\[
 O(n_B^4 n_I h^3(1+\log n)^2).
\]

Each bound is a sum over real label witnesses, therefore bounds the number of residual pair requests even if one request has many witnesses. Using \(n_B\le n,\ n_I=O(n^{1-\gamma})\), the total expectation for this boundary-pair residual class is
\[
 O\!\left(
 n^2 h+n^6h^4+n+
 n^{4-\gamma}h^2(1+\log n)^2+
 n^{5-\gamma}h^3(1+\log n)^2\right).           \tag{7}
\]
The third guard is essential for the last estimate; a pure-boundary clearance-product failure alone would overestimate the actual boundary palette.

## 5. Pairs with at least one disk endpoint

For these pairs use only the product-clearance mechanism. There are \(O(n^{2-\gamma})\) endpoint pairs. If clearance product fails with an extreme single guard, the averaged single-strip estimate from (6) bounds its probability per label by \(O(h^2)\). Otherwise an opposite-guard dyadic level as above witnesses the failure, and (6) bounds its averaged probability per two distinct guard labels by \(O(xy)=O(h^2)\), regardless of their component types. Thus residual expected count is
\[
 O(n^{3-\gamma}h^2+n^{4-\gamma}h^2(1+\log n)).
 \tag{8}
\]
This estimates actual pair distribution averaged over endpoints, not by assuming every line through mixed endpoints has bounded projection density. Nearly tangent lines were explicitly integrated in (6).

## 6. Optimize and combine

For \(h=n^{-a_*}\) we have \(a_*\ge6/5>1\), so \(n^2h=O(n^{a_*})\), \(n^6h^4=O(n^{a_*})\). Since \(a_*\ge(4-\gamma)/3\), \(n^{4-\gamma}h^2=O(n^{a_*})\). Also
\[
 (4-\gamma)/3-(5-\gamma)/4=(1-\gamma)/12>0 ,
\]
so \(a_*>(5-\gamma)/4\) and \(n^{5-\gamma}h^3=O(n^{a_*})\). Equations (7),(8), the common \(O(h^{-1})\) grid, and at most one individual shape per residual pair establish
\[
 \mathbb E E(P_n)\le C n^{a_*}(1+\log n)^2.
\]
The original component-count exceptional event is negligible, as observed at the start. Markov gives the upper with arbitrary fixed exponent slack and probability tending to one.

For the lower pure-boundary stock is a uniform iid circle sample of \(\Theta(n)\) points with high probability; its pair palette has proved order \(\Theta(n^{6/5})\). The separate actual hybrid-guard theorem gives \(\Omega(n^{(4-\gamma)/3})\) with high probability in the mixture. Adding points cannot reduce necessary pair-palette cost, because restricting every selecting ellipse to the smaller stock preserves its strict pair signs. Thus the stronger exponent \(a_*\) holds as a high-probability lower (indeed with a fixed constant), yielding the stated mean lower also. This proves the corrected exponent phase law.

## Interpretation

The original heuristic counted only two interior guards (density \(n^{1-\gamma}\) twice) and predicted \((4-2\gamma)/3\). The actual mixed obstruction uses one boundary guard near an endpoint and one interior guard near the middle of the chord, producing \((4-\gamma)/3\). Crucially the matching upper cannot rely only on product clearances of all points: the round-boundary geometry must be used to rescue boundary-only product failures when interior points are far. Very short boundary chords amplify strip masses, but their effect is compensated by the small length of the disk cross-section near a tangent, as quantified by (4)--(6). This demonstrates a genuine sparse-contamination transition missed by the two pure-model exponent interpolation.