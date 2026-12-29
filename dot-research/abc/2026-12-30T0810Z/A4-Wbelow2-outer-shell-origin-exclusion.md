# A4: origin exclusion for the outer 80.3% of a 3D inverted inventory at fractional cost below two

## Main theorem and exact scope

The manuscript's small-value theorem (Chapter 17, G21) excludes the origin from the convex hull of all inverted sites when \(W<3/2\) in dimension three. Our earlier sharp-obstruction family showed that the all-site threshold is best possible, but did not constrain a large-radius region or all fractional supports.

The following independent strengthening uses the self-induced geometry (candidates and targets are the same actual sites), not arbitrary halfspace hitting:

**Theorem.** Let \(V\subset\mathbb R^3\setminus\{0\}\) be the finite inverted inventory, and let \(x_y\ge0\) be **any** feasible fractional covering weights, not necessarily optimal. Thus
\[
 \sum_{y:\,2y\cdot u>\|u\|^2} x_y\ge1\quad(u\in V),\qquad
 W=\sum_y x_y<2.
\]
Let \(R=\max\{\|y\|:x_y>0\}\). Define \(h_*\in(1/2,1)\) by
\[
 2h_*^3+3h_*^2=2,\qquad \alpha_*=\sqrt{2(1-h_*)}.
\]
Then
\[
 0.8029312563<\alpha_*<0.8029312564,\qquad
 \boxed{\,0\notin\operatorname{conv}\{u\in V:\ \|u\|\ge\alpha_*R\}\,}.
\]
The result holds with any larger choice of \(\alpha\in[\alpha_*,1]\), or a larger bound \(R\) on the norm of every positive-weight candidate. For a nonempty such shell, a common strictly separating open halfspace through the origin follows by finite compact convex separation. In particular, if the entire inventory has equal inverted norms, \(W<2\) excludes the origin; the same follows for the entire **optimal positive-weight support** if its smallest norm is at least \(\alpha_*\) times its largest norm. There may be arbitrarily many smaller-radius target sites. No new bound on the integer optimum \(K\) follows by itself.

This complementary bound is sharp in the budget \(W<2\): at \(W=2\), even four equal-radius sites can have the origin strictly inside their convex hull. The radius constant is not claimed best: explicit strict 7-site examples below show that no universal such theorem can hold for \(\alpha<1/\sqrt3\). The new window for the smallest admissible outer-radius fraction is thus contained in \([1/\sqrt3,\alpha_*]\).

## Proof

Write the physical navigation problem after inversion \(u=p/\|p\|^2\), so a candidate \(y\) covers \(u\) precisely when \(2y\cdot u>\|u\|^2\). Let \(S=\{y:x_y>0\}\). Any two targets \(u,v\in V\) have a common candidate in \(S\), because their sets of covering candidates each have mass at least one and hence their intersection mass is at least \(2-W>0\). This applies to target \(v=y\) even when \(y\in S\) is itself a candidate for other targets. It is where the self-induced inventory is essential.

Assume for contradiction that the origin belongs to the convex hull of outer-shell targets \(u\) of norms at least \(\alpha R\). By Carathéodory, take a minimal barycentric collection of \(m\le4\) such targets \(u_i\). All are nonzero, so \(2\le m\le4\), and their normalized directions \(d_i=u_i/\|u_i\|\) have a strictly positive zero barycenter
\[
 \sum_{i=1}^m\lambda_i d_i=0,\qquad \lambda_i>0,\quad \sum_i\lambda_i=1.
\]
Indeed rescale the positive coefficients of the original barycenter by \(\|u_i\|\) and normalize. Put \(s=\alpha/2\) and \(h=1-2s^2\).

For each pair of distinct shell targets, choose a common covering candidate \(z\in S\). Putting \(Z=z/R\), its two directional dot products are strictly greater than \(s\), since the shell targets have norms at least \(2sR\). Since \(\|Z\|\le1\),
\[
 2s<Z\cdot(d_i+d_j)\le \|d_i+d_j\|,
 \quad d_i\cdot d_j>2s^2-1=-h.
\]
This rules out \(m=2\) because its directions would be antipodal. For each \(i\), dotting the zero barycenter with \(d_i\) gives
\[
 0=\lambda_i+\sum_{j\ne i}\lambda_j\,d_i\cdot d_j
   >\lambda_i-h(1-\lambda_i),
 \quad {\lambda_i\over 1-\lambda_i}<h.
\tag{1}
\]

There exists a positive-weight candidate \(y\in S\) covering at least \(m-1\) of the shell targets. Otherwise summing their \(m\) demand inequalities gives \(m\le(m-2)W<m\), since \(m=3\) or 4 and \(W<2\). The candidate cannot cover all \(m\), since each covered direction has positive dot product with \(y\) and their positive barycenter is zero. Therefore it covers precisely those \(j\ne i\) for some \(i\). Put \(Y=y/R\). Then
\[
 -\lambda_i Y\cdot d_i
   =\sum_{j\ne i}\lambda_j Y\cdot d_j>s(1-\lambda_i).
\]
Consequently \(\tau=-Y\cdot d_i >s(1-\lambda_i)/\lambda_i>s/h\) by (1). If \(s/h\ge1\) this is already impossible as \(\|Y\|\le1\). Otherwise \(\tau\in(s/h,1]\) and \(\tau>s\).

Now \(y\) is also one of the genuine demand sites. The same common-covering consequence of \(W<2\) provides \(z\in S\) covering both \(u_i\) and \(y\). Again \(Z=z/R\) satisfies \(\|Z\|\le1\) and \(Z\cdot d_i>s\). The assertion that it covers \(y\) is
\[
2Z\cdot Y>\|Y\|^2.
\tag{2}
\]
Decompose \(Y=-\tau d_i+Y_\perp\) with \(B=\|Y_\perp\|\le\sqrt{1-\tau^2}\). Then
\[
2Z\cdot Y-\|Y\|^2
\le-2s\tau-\tau^2+2B\sqrt{1-s^2}-B^2.
\]
The last two terms are increasing in \(B\in[0,\sqrt{1-\tau^2}]\) because \(\tau>s\), so
\[
 2Z\cdot Y-\|Y\|^2
 \le 2\{-s\tau+\sqrt{(1-s^2)(1-\tau^2)}\}-1.
\tag{3}
\]
The right side is strictly decreasing in \(\tau>0\). It is less than or equal to zero whenever its value at \(t=s/h\) is at most zero. Squaring nonnegative sides gives the equivalent inequality
\[
 2(-st+\sqrt{(1-s^2)(1-t^2)})\le 1
 \quad\Longleftrightarrow\quad 4(s^2+t^2+st)\ge3.
\]
Since \(t=s/h\), multiplying by \(h^2\) and substituting \(2s^2=1-h\) reduces this to
\[
 2(1-h)(h^2+h+1)\ge3h^2
 \quad\Longleftrightarrow\quad 2h^3+3h^2\le2.
\]
For \(\alpha\ge\alpha_*\), \(h\le h_*\); the polynomial is strictly increasing on positive \(h\). Thus (3) contradicts (2), including equality at \(\alpha_*\) because all covers are strict. This proves the theorem.

## Sharpness of budget \(2\)

Take four rational unit sites
\[
 v_1=(5,0,12)/13,\quad v_2=(-5,0,12)/13,\quad
 v_3=(0,5,-12)/13,\quad v_4=(0,-5,-12)/13.
\]
The two pairs each mutually cover: their within-pair dot product is \(119/169>1/2\), and all cross-pair dot products are \(-144/169<1/2\). The covering table is exactly two disjoint cliques including self coverage. Two unit candidate weights (one per clique) are feasible, and one target from each clique with dual weight one gives \(W=2\). Their equal barycentric weights \(1/4\) give the origin, and the four sites are affinely independent. Therefore the strict \(W<2\) condition is necessary for every \(\alpha\le1\). Inversion returns these same unit sites.

## Lower obstruction at outer-radius fraction \(1/\sqrt3\)

The explicit all-site origin obstruction at \(W=3/2\) can be optimized geometrically to give a shell whose relative radius approaches \(1/\sqrt3\).

All vectors below are actual inverted sites in three dimensions. Let \(\mathbf1=(1,1,1)\) and \(v_i=3e_i-\mathbf1\), \(i=1,2,3\); hence each \(\|v_i\|^2=6\), distinct dot products are \(-3\), and they lie perpendicular to \(\mathbf1\) with sum zero. For rational \(0<\varepsilon\le1/10\), choose \(z=2+\varepsilon,\ t=1-\varepsilon,\ h=\varepsilon^2/10\). Take three designated shell targets, one southern shell target, and three witnesses:
\[
 u_i=t v_i+h\mathbf1,\quad u_0=-2\mathbf1,\quad
 y_i=-v_i-z\mathbf1.
\]
All sites are distinct and rational, and their squared norms are
\[
 \|u_i\|^2=6t^2+3h^2,\quad \|u_0\|^2=12,\quad
 R^2=\|y_i\|^2=6+3z^2.
\]
Thus \(R\) is the largest radius, and \(\|u_0\|>\|u_i\|\). The origin is strictly interior to the tetrahedron \(u_1,u_2,u_3,u_0\), with coefficients \(2/[3(h+2)]\) on each \(u_i\) and \(h/(h+2)\) on \(u_0\).

The witness \(y_i\) covers both other designated targets, as its margin on \(u_j,\ j\ne i\), is
\[
 (2 y_i\cdot u_j-\|u_j\|^2)/3=2t-2zh-2t^2-h^2>0.
\]
Indeed \(2t(1-t)\ge1.8\varepsilon\) and \(2zh+h^2\le0.42\varepsilon^2+0.01\varepsilon^4<1.8\varepsilon\). It misses \(u_i\) by negative dot product. It covers \(u_0\) since the margin is \(12(z-1)>0\). Distinct witnesses mutually cover since their margin divided by 3 is \(z^2-4>0\); self coverage holds automatically. The remaining nonwitness candidate \(u_i\) covers only its own designated target because its dot with \(u_j,\ j\ne i\), is \(-3t^2+3h^2<0\). The candidate \(u_0\) misses all three designated targets because the dots are negative. Thus weight \(1/2\) on each witness is feasible, and dual weights \(1/2\) on each designated target are feasible; \(W=3/2\) exactly. Two witnesses cover the whole inventory and no singleton can cover all designated targets, so \(K=2\).

All four origin-containing shell sites have radius at least \(\sqrt{6t^2+3h^2}\), and
\[
 \frac{\sqrt{6t^2+3h^2}}{\sqrt{6+3z^2}}\longrightarrow {1\over\sqrt3}
 \quad\text{as }\varepsilon\downarrow0.
\]
Every fixed \(\alpha<1/\sqrt3\) is therefore refuted by this family at \(W=3/2<2\). The finite strict sign table, strict convex interior, and a strict shell radius inequality at such \(\alpha\) persist under sufficiently small generic perturbations of the rational original physical coordinates \(p=u/\|u\|^2\). These may be rationalized and scaled to integers while preserving comparisons; both fractional certificates and the integer optimum then persist. There is no claim that the limiting ratio is achievable with strict inequalities at \(\alpha=1/\sqrt3\), or that either endpoint of the radius-constant window is the exact threshold.

## Exact replay and limitations

The standalone rational replay tests the algebraic polynomial/root and square-root comparison without floating point; it independently constructs and tests all literal comparisons of the seven-site family, verifies the primal and dual certificates and barycentric identity, and checks rational unit-sphere tetrahedra for the exact \(W=2\) boundary. It uses 10 lower-obstruction scales from \(1/10\) down to \(1/10^9\), 125 unit-sphere tetrahedra, 2,490 literal comparison signs, 70 primal and 70 dual constraints, and 198 exact algebraic threshold controls plus the rational threshold bracket.

The use of three dimensions is in the Carathéodory cardinality \(m\le4\) and the fact that \(m/(m-2)\ge2\) there. The theorem is not an all-dimensional bound. It does not say that all positive support is hemispherical for \(W<2\), only the stated outer shell. In particular it does not settle the original general \(K=3\) or \(K=5\) integrality-gap question; it provides a new structural restriction on potential hard instances at low fractional budgets.
