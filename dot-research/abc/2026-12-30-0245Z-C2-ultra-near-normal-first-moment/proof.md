# Ten moving equations: ultra-near-normal score family at the bare first moment

A second partial endpoint result, complementary to **c2_affine_mean_transverse_caps**. The entire highly near-normal score family can be hit linearly under the naked order-one residual budget, using the common four-tube structure. Intermediate tilts between the two proved direction regimes remain open. The global ten-equation endpoint is not claimed.

## 1. Statement

Use the paper's separated affine tests on $S^3$ with spatial norm at most one and absolute margin $\gamma$. Ten orthonormal moving quadratic restrictions have site residuals $\delta_i=\max_j|F_j(x_i)|$. Choose one affine row in their span, normalized to unit spatial normal $u$, with offset $c_0$. When the mean residual is small, existence and bounded normalization follow from the dimension-five affine/ten-dimensional equation intersection and the argument in the main moving-equation proof. Thus
\[
 |u\cdot x_i-c_0|\le C\delta_i
\]
with an absolute norm-equivalence constant. Large fixed mean residual relative to a fixed $\gamma$ can also be handled by a finite margin mesh; in the mean budget case below we use this affine row whenever $\gamma$ is small enough. Write each affine score's spatial part as $a+b u$, $a\perp u$, and suppose the specified near-normal subfamily obeys
\[
\|a\|\le A,\quad 0\le A\le1.
\]
For a restriction to $n$ sites of residuals at most $\delta$, absolute threshold $k>0$, $R'=n/k$, the strong-net cost of this subfamily satisfies
\[
O\!\left(R'\ln\bigl(2+A\delta^{1/4}/\gamma\bigr)\right). \tag{1}
\]
The implicit constants are uniform in the moving equations and the affine section, including a collapsing section. On a fixed noncollapsed section, i.e. $1-c_0^2$ bounded below by a positive constant, for sufficiently small pointwise residuals the stronger bound is
\[
O_{\rm section}\!\left(R'\ln\bigl(2+A\sqrt{\delta}/\gamma\bigr)\right). \tag{2}
\]
In particular under a bare average residual $M_1=N^{-1}\sum\delta_i=O(\gamma)$, the all-site cost of this subfamily is
\[
O\!\left(R\ln(2+A\gamma^{-3/4})\right), \tag{3}
\]
and if the affine section is noncollapsed uniformly it is
\[
O_{\rm section}\!\left(R\ln(2+A/\sqrt\gamma)\right). \tag{4}
\]
Thus all cap directions with horizontal spatial coefficient $A=O(\gamma^{3/4})$ are uniformly linear at the bare mean; for a noncollapsed section the threshold improves to $A=O(\sqrt\gamma)$. This also holds for any fixed positive $q$-moment budget $M_q=O(\gamma)$ by the same averaging. The other proved result handles directions transversal by a fixed angle. One cannot union the two claims to infer linear cost on all intermediate tilts.

## 2. Two main tools and the four-tube patch size

We use the main hereditary shallow-pair counting lemma (paper/geometric-transversals/chapters/11-paired.tex): if every restriction to $m$ sites has $O_L(mP^c)$ pairs appearing together in some trace of size at most a fixed $L$, for a fixed exponent $c$ and fixed VC dimension, then threshold $k$ strong-net cost is $O((m/k)\ln P)$. Three-dimensional projected halfspace traces have $O_L(m)$ such shallow pairs (including repeated labels, by inseparable-group treatment). Thus a finite menu of $P^{O(1)}$ exact preserving projections into three dimensions suffices for this bound.

The same paper's two-box height estimate also applies to an arbitrary constant multiple of a three-ball: if sites in a three-coordinate base of diameter at most $D$ carry an additional height function with Lipschitz constant at most $L_0$, and the score coefficient on this height has magnitude at most one, then it has cost
\[
 O((m/k)\ln(2+D L_0/\gamma)). \tag{5}
\]
For clarity, subdivide the base into $O((2+DL_0/\gamma)^3)$ cells of diameter at most a fixed small multiple of $\gamma/L_0$. On every pair of cells, interpolate the two representative heights by one affine function whose slope has norm at most $L_0$ (secant along their difference). Every point in the pair of cells loses $O(\gamma)$ height, preserving separated signs; if the representatives coincide their heights coincide. The three-dimensional shallow-pair count on the restricted two-cell population gives linear in that population. Sum over cell pairs to get $m(2+DL_0/\gamma)^{O(1)}$ and apply the preceding counting lemma. The ordinary affine coefficients on the three base coordinates themselves need not be bounded after this local coordinate rescaling. When $L_0=0$, projection is exact.

The full evaluation vectors of a pointwise layer with ten equations lie at distance $O(\delta)$ from a four-dimensional linear coefficient complement. The main Lemma four-tubes (11-uniform.tex) therefore covers these layer sites by at most four Euclidean line tubes of radius $w=O(\sqrt\delta)$. Their directions/feet can be arbitrary. On a unit sphere, each such tube can be split into at most two patches of diameter $O(\sqrt w)=O(\delta^{1/4})$. Indeed write the tube line as $a+t e$, $a\perp e$, $\|e\|=1$. Points in the tube are $x=a+t e+v$ with $v\perp e$, $\|v\|\le w$. If nonempty with $w$ small the foot norm is at most $1+w$ since it is within $w$ of the unit ball. The sphere identity gives
\[
 t^2=1-\|a+v\|^2.
\]
This varies over an interval of length $O(w)$. Separating $t\ge0$ from $t\le0$ makes the possible longitudinal diameter $O(\sqrt w)$, and the transverse diameter is $O(w)$. Hence at most eight patches suffice for this layer, and their total populations do not exceed a fixed constant times the layer size (assign overlaps arbitrarily). For large $\delta$ the crude unit-sphere diameter can be used instead. If $\delta=0$, the four-tubes conclusion with zero radius implies a bounded number of actual distinct sphere-line intersections, so constant cost is sufficient; alternatively pass to arbitrarily small positive $\delta$ for the finite stock. We can subsequently assume $0<\delta\le O(1)$.

## 3. Plane offset and a global easy-drop branch

Reverse $u,c_0$ jointly if necessary to put $c_0\ge0$, and define $\Delta=\max(0,1-c_0)$. For all sites in this pointwise residual layer, their horizontal norm satisfies
\[
\|x_\parallel\|^2=1-(u\cdot x)^2\le C(\Delta+\delta).
\]
If $c_0>1$, use the same inequality with $\Delta=0$, since every unit sphere site's height is still within $C\delta$ of $c_0$. This estimate is valid uniformly. 

For a test with horizontal vector $a$ of norm at most $A$, take a unit direction $e$ in the horizontal three-space perpendicular to $a$ (arbitrary if $a=0$). Drop this horizontal coordinate, keeping the $u$ coordinate exactly. To make a uniform finite family, approximate $e$ on its unit sphere by a net of accuracy
\[
c\min\left(1,\frac{\gamma}{A\sqrt{\Delta+\delta}}\right).
\]
If $A=0$ any single horizontal direction works. The chosen approximate direction $e'$ then has $|a\cdot e'|\le A\|e'-e\|$. Orthogonally projecting along it changes scores by at most $|a\cdot e'|\,|e'\cdot x_\parallel|\le\gamma/4$ for a sufficiently small absolute $c$. All decisions are preserved. The sphere of horizontal directions admits a net of $O((2+A\sqrt{\Delta+\delta}/\gamma)^2)$ choices (a volume or spherical covering argument suffices). The three-dimensional shallow-pair estimate followed by the counting lemma proves the global layer bound
\[
O\left(R'\ln(2+A\sqrt{\Delta+\delta}/\gamma)\right). \tag{6}
\]
In particular when $\Delta\le K\sqrt\delta$ for a fixed large constant $K$, we have $\sqrt{\Delta+\delta}=O_K(\delta^{1/4})$, proving (1) for this case. This branch uses no choice of four-tube patch or sectional curvature and includes near-tangent/empty exact-plane sections that remain compatible with the residual budget.

## 4. Far-from-tangent relative to the layer: preserve height, drop horizontal radial graph

Assume next $\Delta>K\sqrt\delta$ for a sufficiently large absolute $K$. Then $c_0<1$, $\delta\ll\Delta$ and every layer point has horizontal norm comparable to $\sqrt{\Delta}$. Work in one of the fixed number of four-tube patches from §2, diameter $d\le C\delta^{1/4}$. With $K$ sufficiently large we have $d\ll \sqrt\Delta$. Choose an actual representative $x_0$, with $z_0=u\cdot x_0$ and $r_0=\|(x_0)_\parallel\|\asymp\sqrt\Delta$. Let $v=(x_0)_\parallel/r_0$, a unit horizontal radial direction. Keep as base the two coordinates $t$ orthogonal to $v$ in the horizontal space and the rescaled vertical deviation $\zeta=(u\cdot x-z_0)/r_0$. All actual base points lie within $O(d)$ of the origin: the horizontal deviations have magnitude at most the patch diameter, and $|u\cdot x-z_0|\le C\delta$, hence $|\zeta|\le C\delta/r_0\le O(d)$ in this regime, even if the patch bound is chosen to be the fixed multiple $d=C\delta^{1/4}$ rather than its exact diameter.

The omitted horizontal radial coordinate is the positive graph
\[
 f(t,\zeta)=\sqrt{1-\|t\|^2-(z_0+r_0\zeta)^2},
\]
positive because the patch is within $d\ll r_0$ of $x_0$. This graph is defined on a three-ball of radius $C'd$ about the origin containing all these base points; choose the universal $K$ large enough that the radicand throughout that ball stays between fixed positive multiples of $r_0^2$. Indeed its difference from $r_0^2$ is bounded by $C(d^2+r_0d+r_0^2d^2)=o_K(r_0^2)$. 

Subtract the affine tangent function $f(0,0)-z_0\zeta=r_0-z_0\zeta$ and call the residual $g(t,\zeta)$. The Hessian of $f$ throughout this ball has norm $O(1/r_0)$: the $tt$ entries are sums of terms of orders $1/f$ and $d^2/f^3$; mixed terms have order at most $d r_0/f^3$ times bounded $|z_0+r_0\zeta|$; the $\zeta\zeta$ entry is a sum of terms of orders $r_0^2/f$ and $r_0^2(z_0+r_0\zeta)^2/f^3$. Since $f\asymp r_0$ and $d\ll r_0$, all are $O(1/r_0)$. Therefore $g$ is Lipschitz with constant $O(d/r_0)$ on the base ball (its gradient vanishes at the origin). At actual sites an equivalent exact identity is
\[
 g(t,\zeta)=-\frac{\|x-x_0\|^2}{2r_0},
\]
by subtracting the two sphere equations. The coefficient multiplying $g$ in an original score is the horizontal radial coefficient $a\cdot v$ of magnitude at most $A$. Absorb the tangent affine terms into the three base coordinates, without approximating any vertical score. Regard $Ag$ as the extra height (when $A=0$, it is unnecessary), with Lipschitz constant $O(A d/r_0)$ and score coefficient of magnitude at most one. Apply (5) with base diameter $O(d)$. It yields a per-patch cost
\[
O\!\left(R'_{\rm patch}\ln(2+A d^2/(r_0\gamma))\right).
\]
Allocate threshold equally among the bounded number of patches of the layer and sum the actual populations. This gives the improved layer bound
\[
O\!\left(R'\ln(2+A\sqrt\delta/(\sqrt\Delta\,\gamma))\right). \tag{7}
\]
Because $\Delta>K\sqrt\delta$, it is at most the right side of (1). If the section radius is bounded below, $\Delta$ has a fixed positive lower bound after the orientation choice, so (7) proves (2) for all sufficiently small $\delta$. For the remaining larger layers simply use (1), or the global diameter-based logarithmic bound. Note why preserving the $u$ coordinate and rescaling its base coordinate by $1/r_0$ matter: dropping the nearly normal score coefficient itself would not give the small factor $A$; ignoring the Hessian scaling could lose a power of the sectional radius.

## 5. Mean aggregation and actual gap left open

At the all-site mean budget $M_q=O(\gamma)$, let $\lambda_0=\max(M_q,\gamma)$ and $\lambda_j=2^j\lambda_0$. Partition by pointwise residual cutoffs $\delta_i\le\lambda_0$ and $\lambda_{j-1}<\delta_i\le\lambda_j$. Give layers the absolute threshold shares $(1-2^{-q/2})2^{-qj/2}N/R$. As in the transverse theorem, every heavy ball qualifies in some layer, and the relative mass in layer $j\ge1$ is at most $2^{-q(j-1)}$. Using (1), summing the inverse threshold fractions times the logarithmic penalties gives
\[
O_q\left(R\sum_{j\ge0}2^{-qj/2}
 \ln(2+A(2^j\lambda_0)^{1/4}/\gamma)\right)
=O_q\!\left(R\ln(2+A\lambda_0^{1/4}/\gamma)\right).
\]
This proves (3) under the stated budget. On a noncollapsed section use (2) up to its fixed positive residual cutoff. The remaining large-residual layers begin at $j\ge\log_2(c/\gamma)-O(1)$ for a fixed $c>0$. Use (1) (or the bounded-diameter logarithmic estimate) there; the total contribution is at most $O_{q,c}(R\,\gamma^{q/2}\ln(2+1/\gamma))=O_{q,c}(R)$. The small layers sum with the square-root penalty, giving (4).

Thus the transverse theorem and this theorem supply genuine linear-size nets respectively for directions a fixed angle away from the affine normal and for directions extremely close to it in the displayed margin-dependent range. The intermediate horizontal amplitudes, which can lie between $\gamma^{3/4}$ and an arbitrarily small fixed constant (between $\sqrt\gamma$ and a fixed constant on a noncollapsed section), remain unhandled at the bare mean. The main unrestricted $O(R\log\log R)$ remains the valid global bound. This gap cannot be closed merely by uniting the two direction subfamilies.

The exact replay checks the four-tube-to-small-patch sphere geometry, the actual graph radial identity and pairwise secant height preservation in noncollapsed and increasingly small far-tangent sections, and the global horizontal-drop projection on collapsed sections. It uses exact rational spherical sites and checks genuine physical ordinary ball powers where an affine cap represents an inside ball. The proof uses the already established main four-tubes theorem for actual ten-equation layers; the finite controls are geometric projection controls, not a separate proof of the rank lemma.
