# Random planar interior ellipse-palette law: the sharp logarithmic factor

**Theorem.** Suppose \(P_n\) consists of iid points of a bounded planar density of bounded support, with the density bounded below by a positive constant on some nonempty open disk. Let \(E(P_n)\) be the minimum number of real SPD ellipse shapes (positive scalar multiples identified) required to strictly select every unordered pair, allowing arbitrary and independent ellipse positions and scales. For positive constants depending only on the distribution,
\[
 \Pr\left[c n^{4/3}(\log n)^{1/3}
       \le E(P_n)\le C n^{4/3}(\log n)^{1/3}\right]\to1,
 \qquad
 \mathbb E E(P_n)=\Theta(n^{4/3}(\log n)^{1/3}).
\]
In particular this holds for iid uniform sampling of the solid unit disk. All SPD shapes and their aspect ratios may be chosen adaptively after seeing the full stock; no finite spectral cap, fixed palette or approximation to physical ellipses is assumed. The earlier polynomial \(4/3\) lower bound (proof.md in this directory) is superseded by this sharp statement. This proves and strengthens the previous superlinear interior-area conjecture. It is different from the \(6/5\) pair exponent for one-dimensional smooth strictly convex boundaries; it concerns pair selection only, not the palette for every trace.

Scale and translate into a bounded disk. All constants may absorb diameter, density bound, and the radius/density lower bound of an interior disk. Write \(D\) for a fixed positive bound larger than the support diameter, and set \(\log n\) for large \(n\).

## 1. Two geometric lemmas

Take two distinct selected points \(p,q\), chord coordinates \(p=(0,0),q=(L,0)\), \(L=|q-p|\). If an actual ellipse strictly selects them, there is a nested subellipse of the same shape putting both on its boundary: after the shape-square-root change to disks, shrink radius to the farther point, then take nested internal homothetic disks about that boundary point until the nearer point meets the boundary as well. The disks are nested by the triangle inequality; the nearer point is initially inside (unless both already lie on the boundary) and eventually outside, so continuity supplies the transition. Undo the change. All outsiders remain strictly outside.

The equation of that ellipse is
\[
 F(X,Y)=aX(X-L)+(B_0+2uX)Y+dY^2,\quad
 Q=\left(\begin{smallmatrix}a&u\\u&d\end{smallmatrix}\right)\succ0.
 \tag{1}
\]

**Two asymmetric mid-chord guards force orientation.** Assume \(L\) is between fixed positive constants, and there are two outsiders \(r,s\) with
\[
 X_r,X_s\in[L/3,2L/3],\quad
 \tfrac12 x\le Y_r\le x,\quad -y\le Y_s\le-\tfrac12 y
\]
for positive \(x,y\). The strict inequalities \(F(r),F(s)>0\), after dividing by the opposite-sign \(Y\) coordinates and subtracting, give
\[
 2|u|\,|X_r-X_s|
 \ >\ c_0 a(1/x+1/y)-d(x+y).
\]
Thus \(a\le C |u|xy/(x+y)+C dxy\). Positive definiteness gives \(|u|\le\sqrt{ad}\); since \(xy/(x+y)\le\sqrt{xy}/2\), solving the resulting quadratic in \(\sqrt{a/d}\) yields
\[
 a/d\le C_1 xy.                               \tag{2}
\]
The smaller-eigenvalue (ellipse major) axis angle \(\beta\) relative to the chord modulo \(\pi\) has \(\sin^2\beta\le a/d\), by the Rayleigh quotient formula \(a=\lambda_{\min}\cos^2\beta+\lambda_{\max}\sin^2\beta\), \(d\le\lambda_{\max}\). Consequently if \(xy=h^2\), every possible physical selecting shape has its major axis within \(C_2 h\) of the chord for small \(h\), even with completely free center, size, or aspect. This is an exact real inequality, not a strip approximation.

**Product-clearance sufficiency.** For a finite stock without three collinear points, define \(w_+\) and \(w_-\) as the minimum positive normal distance of an outsider from the infinite chord line on the respective sides. Use default \(D\) if a side is empty. There is a fixed \(A>0\) such that every pair with
\[
 w_+w_-\ge A h^2                               \tag{3}
\]
can be selected via a single common fixed spectral shape ratio \(h^{-2}\) (geometric aspect \(h^{-1}\)), using only the major-axis orientation nearest the chord among a grid of \(O(1/h)\) directions.

Indeed choose the nearest grid axis within angle \(h\). In chord coordinates normalize its quadratic matrix to \(Q_{YY}=1\). Its eigenvalue ratio is \(h^{-2}\), whence \(a=Q_{XX}\le C h^2,\ |u|=|Q_{XY}|\le C h,\ d=1\) by direct rotation of \(\operatorname{diag}(h^2,1)\). Orient \(Y\) so the wider clearance is the positive side, write \(H=\max(w_+,w_-),\delta=\min(w_+,w_-)\), and choose \(B_0=-H/2\) in (1). All chord coordinates stay bounded by \(D\); \(aX(X-L)\ge-aL^2/4\ge-C_3h^2\). With \(A\) large, \(H^2\ge H\delta\ge A h^2\) gives \(H\ge C_4h\). For any outsider with \(Y\ge H\), the remaining terms of (1) satisfy
\[
 Y^2+(-H/2+2uX)Y\ge YH/4\ge H^2/4 .
\]
For any outsider with \(Y\le-\delta\), they satisfy
\[
 Y^2+(-H/2+2uX)Y\ge H|Y|/4\ge H\delta/4.
\]
Choose \(A\) large enough to dominate \(C_3\) strictly. Both yield \(F>0\). The endpoints have \(F=0\); the SPD sublevel is nonempty by the negative value at the chord midpoint, and subtracting a small positive level strictly selects the two points. Reflecting \(Y\) or equivalently changing the sign of \(B_0\) covers the other ordering of side clearances; this does not alter the actual major-axis grid. For residual pairs at least one shape always exists: choose an axis exactly along the chord and an ellipse about its midpoint with a sufficiently narrow minor axis and a major radius slightly exceeding \(L/2\), since no outsider is collinear. Thus deterministically
\[
 E(P)\le C h^{-1}+\#\{\text{pairs with }w_+w_-<A h^2\}. \tag{4}
\]

## 2. Elementary bounded-density geometric probabilities

For any fixed disk containing the support with a bounded density, the probability that an additional point lies in a strip of width \(x\) about any line (or on one specified side) is \(O(x)\) for \(x\) in a fixed bounded interval. A fixed endpoint and prescribed angular bin of width \(h\) similarly restrict the other endpoint to area \(O(h)\). Another needed estimate allows arbitrary (possibly close) endpoints: conditional on a guard location \(z\), two independent endpoints \(p,q\) have supporting line within \(x\) of \(z\) with probability \(O(x)\), uniformly in \(z\) in the support. Indeed condition on \(p\) and write \(R=|z-p|\). The possible directions of \(q-p\) have total angle \(O(\min(1,x/R))\), hence its probability is bounded by that multiple. Integrating over \(p\) using the density bound and polar area measure \(R\,dR\,d\theta\) gives \(O(x)\).

If two chords share a single endpoint \(p\) and a single guard \(z\), and their other endpoints are independently sampled, the two line-proximity conditions of widths \(x,x'\) have, conditional on \(z\), combined probability
\[
 O\!\left(xx'(1+\log(D/\min(x,x'))_+)\right).    \tag{5}
\]
Here one may equivalently use a harmless enlarged diameter constant inside the logarithm. To see this, condition on \(p,z\), multiply the two bounds \(\min(1,x/R)\min(1,x'/R)\), and integrate \(p\). Split \(R\) at the smaller and larger widths; the small/medium ranges cost \(O(xx')\) and the remaining range has integrand \(xx'/R\). This also covers widths comparable to diameter by enlarging the constant.

## 3. Low palette is impossible: logarithmically many physical guard scales

Use a fixed open disk where the density is bounded above and below. After scaling its interior to a unit disk, fix small disjoint endpoint rectangles about \((-1/2,0),(1/2,0)\), e.g. horizontal half-width \(1/20\) and vertical half-height \(1/10\), and chord angle interval \((-\theta_0,\theta_0)\) for \(\theta_0=1/40\). This is just a local event within the stock. All chord lengths stay between fixed positive constants, and the middle-third guard regions of sufficiently small transverse widths lie inside the disk.

Use \(4m\) independent observations divided into four labeled groups of size \(m\): left endpoint, right endpoint, positive guard, negative guard. The roles simplify independence; all observations remain in the actual stock. Set
\[
 h=(m^4\log m)^{-1/3},\quad B=\Theta(h^{-1}),\quad
 \varepsilon=1/100,\quad w=h m^\varepsilon .
\]
Use disjoint angular bins of width \(h\) inside the fixed angle interval, discarding a final remainder. For
\[
 j=0,\ldots,\lfloor\varepsilon\log_2 m\rfloor,\qquad
 x_j=h2^j,\qquad y_j=h2^{-j},                  \tag{6}
\]
the product is \(h^2\), both widths are at most \(w\), and there are \(K=\Theta(\log m)\) levels. Use half-open distance bands at the positive guard to ensure no tuple can witness two levels, e.g. \(Y_r\in[x_j/2,x_j)\); the negative band is \(-y_j\le Y_s\le-y_j/2\). All boundary equality events have probability zero for these samples.

A witness in a bin consists of a left rectangle point \(p\), right rectangle point \(q\), angle of \(q-p\) in the bin, and two specified guard points in the middle-third longitude interval and their respective level bands. For each bin and level, a fixed tuple has probability \(\Theta(h x_j y_j)=\Theta(h^3)\), uniformly: with \(p\) in a fixed smaller rectangle the right endpoint's angular constraint has area \(\Theta(h)\) by the slope map, and the two conditional guard regions have area \(\Theta(x_j),\Theta(y_j)\). The bounded positive density applies on these regions. Upper bounds hold for all eligible endpoints. Thus for the total witness count \(Z_I\) in one bin \(I\), summed over all levels,
\[
 \mathbb E Z_I=\Theta(K m^4h^3)=\Theta(1).      \tag{7}
\]

### All same-bin overlaps

For two labeled tuples let \(E=0,1,2\) be their number of common endpoint labels, \(H=0,1,2\) common guard labels. There are at most \(m^{8-E-H}\) ordered pairs of such labels because roles are disjoint. Distinct-level copies of the very same tuple are mutually exclusive, so the identical-tuple contribution to the second moment is exactly \(\mathbb E Z_I\). Fully disjoint tuples, even across levels, are independent and their total contribution is at most \((\mathbb E Z_I)^2\).

For the other overlaps, conditional on all endpoints, each of \(4-H\) independent guard observations must lie in a strip of width at most \(w\), costing \(O(w^{4-H})\). With \(E=2\), the chords coincide so their common angular requirement costs \(O(h)\). With \(E=1\), conditioning on the common endpoint, the two remaining endpoints independently cost \(O(h^2)\) together. With \(E=0,H\ge1\), a common guard must be within \(O(w)\) normal distance (in the bin midpoint coordinate system) of both left endpoints, since the chord angles differ by at most \(h\le w\). Besides the two angular constraints, this forces the second left endpoint, conditional on the first chord, into a strip of width \(O(w)\). Hence the endpoint event costs \(O(h^2 w)\).

The full list of remaining overlap bounds is therefore
\[
\begin{array}{c|c|c}
 E&H&\text{joint probability upper}\\\hline
 0&1,2&O(h^2w^{5-H})\\
 1&0,1,2&O(h^2w^{4-H})\\
 2&0,1&O(hw^{4-H})
\end{array}
\]
Multiplying label counts, bounding \(h\le m^{-4/3}\), and using \(w=h m^\varepsilon\), the respective exponents in \(m\) are
\[
 -4/3+H/3+\varepsilon(5-H),\quad
 -1+H/3+\varepsilon(4-H),\quad
 -2/3+H/3+\varepsilon(4-H).
\]
Every exponent is strictly negative for \(\varepsilon=1/100\) in the listed ranges. Even multiplying by \(K^2=O(\log^2 m)\) for pairs of levels, these overlap contributions are \(o(1)\). Hence \(\mathbb E Z_I^2=O(1)\) uniformly in \(I\), and Cauchy–Schwarz yields \(\Pr(Z_I>0)\ge c_0>0\).

### Occupied bins concentrate despite shared samples

Let \(W\) count the occupied bins, so \(\mathbb E W\ge c_0B\). To control its variance, for a sample observation \(a\) let \(D_a\) count all witnesses involving that observation across all bins and levels. One observation replaced by an independent copy can change \(W\) by at most \(D_a+D_a'\), since only witnesses containing the replaced label can be lost or gained. Efron–Stein and identical distribution of the old and new stocks give
\[
 \operatorname{Var}W\le 2\sum_a\mathbb E D_a^2.
\]
The sum counts ordered pairs of witnesses with at least one common label, weighted by their overlap count at most four. Now ignore angular bin constraints, except for the fixed interval; each possible tuple has at most one angle bin, so summing over bins introduces **no** factor \(B^2\). For \(E\ge1\), conditional on the endpoints the guard cost is \(O(w^{4-H})\). For \(E=0,H\ge1\), condition first on one shared guard; the independent chord endpoint pairs each have their line within \(w\) of that guard with cost \(O(w)\) by section 2. The other \(3-H\) distinct guard observations each cost \(O(w)\). The joint probability is \(O(w^{5-H})\). Thus the total label-weighted sum is bounded by a constant times \(K^2\) times the sum of
\[
 m^{8-E-H}w^{4-H}\quad(E\ge1),\qquad
 m^{8-H}w^{5-H}\quad(E=0,\ H\ge1).
\]
The respective exponents are at most \(8/3-E+H/3+\varepsilon(4-H)<8/3\) and \(4/3+H/3+\varepsilon(5-H)<8/3\) for the permitted ranges. Therefore \(\sum_a\mathbb E D_a^2=o(B^2)\), because \(B=\Theta(m^{4/3}\log^{1/3}m)\). Chebyshev now gives \(W\ge c_0B/2\) with probability tending to one.

Choose one witnessed pair per occupied bin. By (2) and \(x_jy_j=h^2\), one actual physical shape can select demands from at most a fixed number of width-\(h\) angle bins: its axis is within \(C_2h\) of each such pair chord. Thus \(E(P_{4m})\ge W/C_5\), proving the sharp order lower with high probability and in expectation. For arbitrary \(n\) use \(m=\lfloor n/4\rfloor\) and monotonicity upon adding the remaining observations: every ellipse that selects a pair in the larger stock also selects it in the restricted stock.

## 4. Upper bound: guard-product incidence is also concentrated

Set
\[
 h=(n^4\log n)^{-1/3},\qquad s=A h^2,\qquad
 B=\Theta(h^{-1}).
\]
The deterministic grid (4) costs \(O(B)\). It remains to bound the number of residual pairs with clearance product less than \(s\).

First separate pairs with one side clearance at most \(s/D\). They are counted by triples consisting of their two endpoints and one outsider in a strip of width \(s/D\); this includes the case where the opposite side is empty by the default clearance definition. The expected number of such ordered triples is \(O(n^3s)=o(B)\) by section 2. Markov thus bounds this contribution by \(o(B)\) in probability.

All remaining bad pairs have two actual guards on opposite sides. Use dyadic widths
\[
 x_j=2^j s/D,\qquad y_j=2s/x_j
\]
for successive levels covering the positive clearance range \((s/D,D]\); there are \(K'=O(\log n)\) levels and both widths are at most \(2D\). If the positive minimum lies in \((x_j/2,x_j]\) and the clearance product is less than \(s\), the negative minimum is below \(y_j\). Each such residual pair thus contributes at least one ordered quadruple of distinct labels with two endpoints and a positive/negative guard at distances at most \(x_j,y_j\) from the infinite chord line on their specified sides. Guards here are not restricted to middle third. Let \(Z_{\mathrm{all}}\) count these labeled quadruples over levels in the full stock. Conditional on endpoints, each level costs \(O(x_jy_j)=O(s)\). Therefore
\[
 \mathbb E Z_{\mathrm{all}}=O(n^4s K')=O(B).    \tag{8}
\]

For the high-probability bound we need its variance. Assign all observations to four disjoint random role groups of size \(m=\lfloor n/4\rfloor\) (ignore a uniformly random leftover of size at most three), independent of position. Let \(Z_c\) be the count restricted to roles: first endpoint in group 1, second in group 2, positive guard in group 3, negative in group 4. Conditional on the full stock,
\[
 \mathbb E[Z_c\mid P_n]=\pi_n Z_{\mathrm{all}},\qquad
 \pi_n=m^4/(n(n-1)(n-2)(n-3)),
\]
bounded below by a fixed positive constant for large \(n\). Hence \(\operatorname{Var}Z_{\mathrm{all}}\le\pi_n^{-2}\operatorname{Var}Z_c\) by conditional variance. The distribution of \(Z_c\) itself is identical to the count for four fixed independent iid groups. Write \(E,H\) for common endpoint and guard label counts as before. Disjoint tuples have zero covariance, even when levels differ. For overlap pairs use \(m^{8-E-H}\) label counts and multiply the following geometric bounds by \(O((K')^2)\) possible level pairs. Let the two level widths be \(x,y\) and \(x',y'\), where \(xy=x'y'=2s\).

* \(H=0,E\ge1\): condition on endpoints; four distinct guards give probability \(O(s^2)\).
* \(H=1,E=0\): condition on the common guard; the two independent endpoint pairs whose lines pass within \(x,x'\) of it (or \(y,y'\) if negative) cost \(O(xx')\) by section 2. The remaining distinct guards then cost \(O(yy')\). Total \(O(s^2)\).
* \(H=1,E=1\): same conditioning, but a shared endpoint invokes (5), giving \(O(s^2\log(1/s))\). The widths are bounded below by a fixed positive multiple of \(s\).
* \(H=1,E=2\): condition on the identical chord; one common guard costs \(O(\min(x,x'))\) and the two other guards cost \(O(yy')\) (or the reverse). Total \(O(s^2/\max(x,x'))=O(s)\).
* \(H=2,E\ge1\): condition on all endpoints and bound the two common guards by \(O(\min(x,x')\min(y,y'))=O(s)\).
* \(H=2,E=0\): condition first on one common guard; independent endpoint pairs cost \(O(xx')\) and the other guard costs \(O(\min(y,y'))\). In reverse conditioning order the bound is \(O(yy'\min(x,x'))\). The smaller bound is \(O(s\min(x,x',y,y'))=O(s^{3/2})\), since each width product is \(2s\).

All bounds concern distinct independent observation labels; no general-position hypothesis other than the almost-sure absence of collinear triples is needed. The estimates of lines near a fixed guard are uniform even for short chords by section 2. Across all overlap types, multiplying label counts by the probabilities and \(O((K')^2)\) levels gives \(O(n^{7/3}\operatorname{polylog} n)\): indeed \(s=O(n^{-8/3})\); the largest exponent is \(7/3\) in \(H=1,E=2\) or \(H=2,E=1\), whereas \(H=2,E=0\) gives exponent \(2\). Thus \(\operatorname{Var}Z_c=o(B^2)\), and so \(\operatorname{Var} Z_{\mathrm{all}}=o(B^2)\). Equation (8) and Chebyshev imply \(Z_{\mathrm{all}}=O(B)\) with probability tending to one, with fixed constants.

The triple contribution, the quadruple contribution and the deterministic orientation grid (4) now prove the asserted upper in expectation and with high probability. Together with section 3 this gives the full theorem including its logarithmic factor.

## Interpretation

The critical scarcity is the product of the two opposite-side line clearances (asymmetric guard widths), not simply Euclidean separation or minimum single guard distance. A single shape covers a physical angle window of that product's square-root order. In the bulk two-dimensional random stock the one-bin scale balance is \(n^4h^3\log n\asymp1\): two endpoints, two guards, one angle condition and a logarithmic family of asymmetric guard widths. Both the same-bin overlap check and all-bin variance check are needed for the logarithmically sharp typical law. The result is unconditional in SPD shape space and applies to any locally positive bounded area density on a bounded support.