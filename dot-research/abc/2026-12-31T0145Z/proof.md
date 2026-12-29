# A4 — All fixed even K≤12 on S² have gap lower 2; a necessary hemisphere structure for 2-clubs and a false planar-lens transfer

This package has three separate results about the still-open equal-radius \(K\ge4\) directions in three-dimensional navigation. It establishes an exact spherical lower family for every even optimum from two to twelve. It also narrows the geometry of the \(W<2\) case to hemispheres and exhibits a strict physical counterexample to an important planar-unit-disc lens lemma, so the published planar 2-clique three-domination proof cannot simply be transplanted. It does not claim the spherical 2-club is or is not three-dominated, and does not establish a global upper 2.

## 1. Exact unit-sphere lower bound for every even optimum

For any \(1\le k\le6\), integer \(m\ge1\), there is a genuine shared-site rational unit-sphere stock with
\[
 N=2km,\qquad K=2k,\qquad W=\frac{2km}{2m-1},\qquad
 \frac{K}{W}=2-\frac1m.
\]
In particular fixed \(K=4,6,8,10,12\) each has supremum at least 2 already at exactly equal radii. Cases \(k=1\) agree with the earlier fixed-\(K=2\) theorem. Only lower bounds for the larger even optima are asserted here.

Choose a rational latitude using the previous exact construction, but with tighter directional spread:
\[
 L=10^8m^2,\quad v=(2L-\lfloor\sqrt3L\rfloor)/L,\quad
 \alpha=2v/(1+v^2),\quad \beta=(1-v^2)/(1+v^2),\quad
 q=\beta/\alpha,\quad g=3-q^2 .
\]
The same one-variable rational bound as in the earlier K2 proof gives
\[
 0<g<36/L<1/(10^6m^2),\quad \tfrac12<\alpha<.51,\quad 0<\beta<.87,\quad \alpha^2+\beta^2=1.
\]
For the lower bound on \(\alpha\), \(q^2<3\) implies \(\alpha^2=1/(1+q^2)>1/4\); the upper bound follows from \(v<.27\) and \(2v/(1+v^2)\) increasing locally. Put \(t_i=i/(1000m)\) and \(r(t)=((1-t^2)/(1+t^2),2t/(1+t^2))\).

Use up to six blocks centered at the six cardinal sphere directions \(c=\pm e_x,\pm e_y,\pm e_z\). For axis \(e_a\), let \(e_b\) be the next axis in the cyclic order \(x\to y\to z\to x\) and \(e_d\) the remaining axis. Use the same tangent axes for both signs of \(e_a\). In the block at \(c\) put
\[
 p_{c,i}^{\pm}=\beta c\ \pm\alpha\big(r_1(t_i)e_b+r_2(t_i)e_d\big),\qquad i=1,\ldots,m.
\]
Each is a genuine rational unit vector. Within each block, as in the earlier K2 proof, the only failed coverage relations are the \(m\) matched opposing pairs. Indeed cross-cluster coverage is equivalent to \(q^2>1+2r(t_i)\cdot r(t_j)\), strict failure at \(i=j\). For \(i\ne j\),
\[
 1-r(t_i)\cdot r(t_j)=\frac{2(t_i-t_j)^2}{(1+t_i^2)(1+t_j^2)}>1/(10^6m^2),
\]
larger than \(g/2\). Within a same-sign cluster the dot is strictly greater than \(1/2\).

Between distinct blocks, first ignore \(t_i\), using base points \(\beta c\pm\alpha e_b\). For opposite centers on the same axis, their maximum cross dot is \(-\beta^2+\alpha^2=2\alpha^2-1<-.47\). For centers on different axes, the center-center and tangent-tangent dots are zero, and among the two center-tangent contributions at most one can be nonzero because the axis assignment is a 3-cycle. Thus their cross dot is at most \(\alpha\beta<.45\). The actual point differs from its base by at most \(\alpha\|r(t_i)-(1,0)\|\le2t_i\le.002\), so in either case the dot changes by at most .004, strictly below the threshold \(1/2\). All cross-block pairs mutually miss. They are also distinct, and every within-block or cross-block threshold comparison is strict.

The coverage matrix therefore consists of disconnected exact crown blocks (complete cover graph minus the matched symmetric failures). Every block needs exactly two candidates and has fractional cost \(2m/(2m-1)\), certified by uniform primal and dual weight \(1/(2m-1)\) on that block. The blocks cannot share coverage, so both prices add exactly. This proves the formula at the head of §1, using rational coordinates with \(O(\log(2m))\) bits per entry.

## 2. A global hemisphere necessity when each pair has a common cover

Consider any finite unit stock \(V\subset S^2\) such that every pair of labels has a genuine common covering candidate in \(V\) (a graph of diameter at most two). If \(a,b\) have such a candidate \(y\), then \(a\cdot y,b\cdot y>1/2\). By orthogonal decomposition along \(y\),
\[
 a\cdot b
 \ge (a\cdot y)(b\cdot y)
      -\sqrt{1-(a\cdot y)^2}\sqrt{1-(b\cdot y)^2}
 >-1/2.
\]
**Hemisphere lemma.** In this situation \(V\) lies in a strict open hemisphere. Otherwise \(0\in\operatorname{conv}V\), so there is a positive convex combination of at most four sites summing to zero. There are at least two sites in it. Choose the largest two coefficients, with sum \(s\ge1/2\), and a genuine candidate \(y\) covering their two sites. Then the corresponding two inner products exceed \(1/2\), and every other inner product exceeds \(-1/2\) by the preceding pair lemma, including the possibility \(y\) is one of the sites. The resulting convex combination gives
\[
 0>\tfrac12s-\tfrac12(1-s)=s-1/2\ge0,
\]
a contradiction. The strict separating hemisphere follows since the finite convex hull misses zero.

In particular if a fractional cover has \(W<2\), every pair of targets has a common positive-support candidate by the missed-weight union bound \(2(W-1)<W\). Thus the hemisphere lemma applies. There is also an explicit **quantitative cap center**: \(\bar p=(1/W)\sum x_u u\), the ordinary normalized-weight mean. For any target \(v\), weight at least one has \(u\cdot v>1/2\), while all the other dots are greater than \(-1/2\) by pairwise common coverage. Consequently
\[
 \bar p\cdot v> \frac1W-\frac12=\frac{2-W}{2W}>0 .
\]
Since \(\|\bar p\|\le1\), the normalized direction \(\bar p/\|\bar p\|\) places every site in the cap of angular radius strictly less than \(\arccos((2-W)/(2W))\). This is a necessary structural condition only; it does not imply existence of a covering candidate or small integer optimum.

For \(K=4\), any gap \(>2\) would have \(W<2\), so must occur within this actual hemisphere 2-club regime. To close fixed \(K=4\) at 2 it would suffice to prove that a spherical angle-\(60^\circ\) 2-club is three-dominated, or prove the needed weighted version. We do not establish that step.

## 3. A literal spherical 2-club that falsifies a planar 2-clique proof lemma

The 2025 conference and 2026 journal planar paper on three-domination of 2-cliques (Karim Abu-Affash, Paz Carmi, Iliya Lisin, CCCG 2025, https://cccg-wads-2025.eecs.yorku.ca/cccg-papers/6B1.pdf, Lemma 1; subsequent journal result by Abu-Affash and Lisin, DOI 10.1016/j.comgeo.2026.102257) studies unit planar disks. Its auxiliary lens assertion is: if three pairwise-intersecting unit disks \(D_a,D_b,D_c\) have empty triple intersection and \(|ab|\le1\), every two points in the respective lenses for \(a,c\) and \(b,c\) have Euclidean distance strictly below one. That planar assertion does **not** extend to equal angular radius \(60^\circ\) caps on \(S^2\).

Here are five explicit rational unit vectors:
\[
\begin{aligned}
 a&=(225/289,120/289,-8/17),&
 b&=(225/289,-120/289,-8/17),\\
 c&=(0,0,1),&
 u&=(3080/4745,2688/4745,33/65),\\
 &&v&=(3080/4745,-2688/4745,33/65).
\end{aligned}
\]
Direct rational dots give
\[
 a\cdot b>1/2,\quad u\cdot a>1/2,\quad u\cdot c>1/2,\quad
 v\cdot b>1/2,\quad v\cdot c>1/2,\quad
 u\cdot v<1/2.
\]
The caps centered at \(a,b,c\) of angular radius \(60^\circ\) have pairwise intersections (actual witnesses \(a\) for the first pair, \(u\) and \(v\) for the other two), but even their **closed** triple intersection is empty. Any unit \(y\) in the cap at \(c\) satisfies \(y_z\ge1/2\), \(y_x\le\sqrt3/2\). Hence
\[
 y\cdot(a+b)/2
 \le (225/289)\sqrt3/2-4/17 <1/2 .
\]
The strict inequality follows by squaring the positive comparison \((225/289)\sqrt3/2<25/34\). It is thus impossible to cover both \(a,b\) and \(c\). Yet \(u\) and \(v\) are in the respective two lenses and *do not* cover each other, contradicting the claimed spherical extension of the planar lens inequality.

Even the full five-label physical inventory is a 2-club: in addition to direct pairs, \(a,c\) have \(u\), \(b,c\) have \(v\), \(a,v\) have \(b\), \(b,u\) have \(a\), and \(u,v\) have \(c\) as common actual candidates. All ten unordered pairs are checked in the replay. The same bank has a two-candidate cover \(\{a,c\}\) and hence is **not** a counterexample to three-domination itself; it only invalidates this direct intermediate proof transfer. Its points do lie in a strict hemisphere, consistent with §2 (for instance normal \((1,0,1/10)\)).

## 4. Independent exact controls and limitations

Pure rational BigInt replay verifies the five lens unit norms, all named strict dots, the squared triple-cap exclusion inequality, ten actual common-candidate pairs and the explicit two-cover. Separately it checks all 72 banks for \(m=1,\ldots,12\) and \(k=1,\ldots,6\): 3,276 unit site occurrences, 236,600 actual ordered dot comparisons, 182,000 strict cross-block missed comparisons, 3,276 primal and 3,276 dual row/column controls, and 3,276 actual within-block pair coverage tests. The coordinate-level controls use exact integer homogeneous unit points throughout.

The hemisphere lemma and quantitative cap margin are general analytic necessities, not consequences of the finite banks. No global no-margin upper for \(K\ge4\), no spherical 2-club three-domination theorem, and no lower above 2 on a single S² are asserted.
