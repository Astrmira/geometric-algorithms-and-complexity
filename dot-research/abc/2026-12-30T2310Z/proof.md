# A4 — Exact finite-size K=2 integrality gap on a single sphere, already attained by rational unit points in three dimensions

**Theorem.** In shared-site strict Euclidean single-source unit-cost navigation with all non-source sites at the same radius, assume \(N\ge2\) distinct sites and integer optimum \(K=2\). Put \(m=\lfloor N/2\rfloor\). In every dimension,
\[
 W\ge\frac{2m}{2m-1},\qquad \frac{K}{W}\le 2-\frac1m. \tag{1}
\]
For every \(N\ge2\), equality is attained by rational **unit** vectors in \(\mathbb R^3\), with no equality comparisons and \(O(\log N)\) bits per coordinate. The same holds by embedding in every higher dimension. Therefore, on a literal single sphere already in \(\mathbb R^3\), the supremum of the \(K=2\) ratio is \(2\), not attained at any finite size. This is a sharp finite-size profile for the fixed-\(K=2\) class, not an upper bound for the general \(K\ge3\) sphere or unrestricted radial problem.

On \(S^1\) the main note 07 gives \(K=2\implies W=2\), ratio one; the exact \(K=2\) dimension transition from one to two is thus immediate at ambient dimension three. Earlier hemisphere/annulus constructions in main notes 07 and 08 are distinct settings. Here no radial freedom at all is used.

## 1. Pure symmetric-incidence lower bound, with odd sizes included

For a unit point \(p\), strict navigation coverage from \(u\) is \(2u\cdot p>1\). Thus coverage is reflexive and symmetric, distinct from the general varying-radius directed case. The following argument actually applies to any reflexive symmetric finite incidence matrix.

Let \(H\) be the simple graph on \(N\) labels whose edges denote failure of coverage between distinct sites. Since \(K=2\) (in fact \(K>1\) suffices), no point covers everyone, so \(H\) has no isolates. Take an inclusion-minimal spanning edge subgraph \(H'\subseteq H\) which still has no isolates, by deleting edges while preserving that property. Every edge of \(H'\) has at least one endpoint of degree one, since otherwise that edge could be deleted. Therefore each component is a star, including the two-vertex star; if a component has a vertex of degree at least two, all its neighbors are degree-one leaves and no other vertices can occur in the connected component. Write \(t\) for the star count. Every star has at least two vertices, so \(t\le m\).

Let \(x_i\ge0\) be any feasible LP vector of total weight \(W\). For every target \(u\), the missed weight \(\sum_{v:\,uv\in E(H)}x_v\) is at most \(W-1\). In a star of \(H'\) with center \(c\) and nonempty leaf set \(L\), this gives both
\[
  \sum_{v\in L}x_v\le W-1,\qquad x_c\le W-1,
\]
the first at target \(c\) and the second at any leaf. Extra \(H\)-edges only strengthen these inequalities. Summing over all star components,
\[
 W\le2t(W-1),\qquad W\ge 2t/(2t-1)\ge 2m/(2m-1).
\]
The last step follows by monotonicity in positive integer \(t\); \(K=2\) yields (1).

For equality, it suffices to realize \(H\) itself as a matching of \(m\) edges on \(2m\) labels, or on \(2m+1\) labels a matching with one edge replaced by a three-vertex star. Both have exactly \(m\) star components. We next realize both on a single rational sphere for all \(m\).

## 2. Explicit rational unit construction with strict margins

Fix \(m\ge1\), let \(L=10000m^2\), and put
\[
 v=\frac{2L-\lfloor \sqrt3 L\rfloor}{L},\quad
 \alpha=\frac{2v}{1+v^2},\quad\beta=\frac{1-v^2}{1+v^2},
 \quad q=\frac{\beta}{\alpha},\quad g=3-q^2.
\]
Here \(\lfloor\sqrt3 L\rfloor\) is the integer square root of \(3L^2\), so all quantities are rational. Also \(\alpha^2+\beta^2=1\), \(\alpha,\beta>0\). We will use
\[
 q>1,\quad 0<g<1/(250m^2). \tag{2}
\]
Indeed \(v_0=2-\sqrt3\in(1/4,3/10)\), \(v_0<v<v_0+1/L<3/10\) (irrationality excludes equality). The function \(q(v)=(1-v^2)/(2v)\) equals \(\sqrt3\) at \(v_0\) and strictly decreases; on this interval \(q>1\) and \(|q'|=(1+v^2)/(2v^2)\le17/2<9\). Hence \(0<g<36/L<1/(250m^2)\).

For \(i=1,\ldots,m\), put \(t_i=i/(10m)\) and use the rational planar unit vector
\[
 r(t)=\left(\frac{1-t^2}{1+t^2},\frac{2t}{1+t^2}\right).
\]
Take
\[
 A_i=(\alpha r(t_i),\beta),\qquad B_i=(-\alpha r(t_i),\beta)\quad\in S^2.
\]
For odd \(N=2m+1\), add
\[
 A_*=(\alpha r(t_*),\beta),\qquad t_*=t_1+\frac{g}{100m}.
\]
The extra parameter is strictly different from all \(t_i\), within \(1/(20m)\) of \(t_1\). All parameters are in \((0,11/100)\), and all except the specially paired \(t_*,t_1\) are separated by at least \(1/(20m)\). All unit points are distinct: the parameterization is injective on this interval, the two clusters have opposite signs of their first coordinate, and \(\alpha>0\).

Use the exact identity
\[
 d(t,s):=r(t)\cdot r(s)=1-\frac{2(t-s)^2}{(1+t^2)(1+s^2)}.
\]
Within an \(A\)- or \(B\)-cluster the dot product is \(\alpha^2 d(t,s)+\beta^2\), strictly greater than \(1/2\) since \(d(t,s)>0\) and \(q=\beta/\alpha>1\). This accounts for all within-cluster pairs including self.

For a cross-cluster pair the dot product is \(\beta^2-\alpha^2 d(t,s)\). Strict coverage is therefore equivalent to
\[
 q^2>1+2d(t,s). \tag{3}
\]
At matched \(t=s=t_i\) the right side is 3, while \(q^2<3\). For the odd extra point paired with \(B_1\), the same strict *failure* follows because
\[
 2(1-d(t_*,t_1))\le4(t_*-t_1)^2
 =4g^2/(10000m^2)<g.
\]
For every other cross pair, use the separation \(1/(20m)\) and \((1+t^2)(1+s^2)<6/5\). Then
\[
 1-d(t,s)>\frac1{240m^2},\quad
 1+2d(t,s)<3-\frac1{120m^2}<q^2
\]
by (2). These inequalities give (3) strictly. This checks *every* shared-site comparison; no tie at threshold appears. Thus the noncoverage graph is precisely the claimed matching or matching with its first edge replaced by the star centered at \(B_1\) with leaves \(A_1,A_*\).

Every coordinate is a rational expression of a constant number of integers with polynomial magnitude in \(m\), including the exact integer square root (size \(O(m^2)\)); the extra rational \(g/(100m)\) has polynomial-bit denominator and numerator. It follows directly that each rational coordinate needs \(O(\log(2m))\) bits. We do not assume a common polynomial denominator for the entire stock.

## 3. Exact integer and fractional values

Because every vertex has a noncoverage neighbor, a singleton cannot hit all rows. In the realized graph, taking a center and any of its leaves in one star covers every vertex: the center misses only its own leaves, each leaf misses only that center, and no other missed row remains. Hence \(K=2\).

For an explicit LP certificate write \(\delta=1/(2m-1)\). Put primal weight \(\delta\) on every star center, and distribute weight \(\delta\) among its leaves (equally for the two-leaf star). The total is \(2m\delta\). Every row's missed weight is exactly \(\delta\), so every coverage row is exactly one. For a dual, assign weight \(\delta\) to the center row and one arbitrary leaf row of each star; extra leaf row has zero weight. Every column's missed dual weight is exactly \(\delta\), giving dual column sum \(2m\delta-\delta=1\). The matching primal/dual totals certify \(W=2m/(2m-1)\), equivalently the exact gap \(2-1/m\). These include \(N=2,3\), when the gap is one.

## 4. Independent exact rational replay

The included JavaScript reconstructs the rational unit coordinates from the integer square root, checks unit norm, recomputes every ordered coverage comparison against the exact matching/star table, checks no threshold ties, recomputes all primal/dual row and column sums, excludes every singleton and verifies the actual pair \(A_1,B_1\).

It covers both even and odd size for \(m=1,\ldots,40,64,100,127\): 86 banks, 4,487 unit vectors and exact norm checks, 423,407 ordered geometric comparisons, 4,530 directed failed comparisons, 4,487 primal rows, 4,487 dual columns, 4,487 pair-coverage checks, up to \(N=255\). This finite replay is not needed for the universal quantifier, which follows from §§1–3.

## 5. Boundary of the conclusion

The lower bound in §1 exploits a symmetric noncoverage graph. For varying radii, directed coverage need not be symmetric, so its star argument cannot be applied. Its approximation optimum conclusion is restricted to \(K=2\); for \(K\ge3\), requiring every pair of candidates to fail imposes common-missed-target geometry far beyond having no universal vertex. In particular this result does not establish the unrestricted three-dimensional upper bound 2 or solve the monograph's \(K=3\) or \(K\ge5\) gap questions.
