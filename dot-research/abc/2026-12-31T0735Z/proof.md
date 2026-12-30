# C1/C2: the sharp concurrent-line ball-net bound and radial sparse-incidence controls

The v5 C2 question includes the possibility of logarithmically sized genuine ball traces with bounded pair codegree and polynomial average degree, without a bit restriction. The following natural geometric candidate class cannot exhibit this: points on a small number of concurrent straight fibres with controlled consecutive spacings. Unlike the known parallel-line projection-order argument, the directions here can be arbitrary and all query centers and radii are free. The proof uses the true common Euclidean radius to force absolute radial magnitudes into one shared short interval.


## 0. Stronger main result: arbitrary-spacing concurrent lines have the same sharp ball-net order as parallel lines

The quasiuniform-bin conclusion in Sections 1–5 can be sharpened in a different way that removes **all spacing restrictions, all interior-hit requirements, and the pair-codegree assumption**. The actual common quadratic constant in (4) makes a single radial reference point available on every hit ray, even when its scalar sites have extreme nonuniform precision.

**Theorem.** For any stock of N distinct sites on at most g concurrent straight lines in R³, \(R=N/r\), the worst strong transversal numbers for unrestricted balls obey
\[
       H^{\rm concurrent}_g(N,r)
          =\Theta\!\left(R\min\{r,\ln(2+R),\ln(2+g)\}\right).
\tag{A}
\]
The lower bound can already be achieved by unit balls; the upper permits free radii. Constants are absolute. The upper follows from the stronger, hereditary shallow trace count: on any m-site subset of the stock, for every positive integer j,
\[
 \#\{\text{distinct actual ball traces of size between 1 and j}\}
                          \le C\,m(g+1)^4(j+1)^4.
\tag{B}
\]
No spacing ratio, coordinate precision, codegree restriction, or endpoint exclusion occurs in (B).

### A.1 A single radial reference on all hit rays

Translate the common point to the origin and assign the origin label, if present, to one fibre only. Split each of the g lines into its two open rays, and order the nonzero sites of a ray by increasing radial magnitude x>0. For center c and radius R_b, set \(D=\|c\|^2-R_b^2\). On a ray with unit direction u the exact ball power is
\[
                            x^2-2(c\cdot u)x+D .
\tag{C}
\]
If \(D>0\) and the ray has a hit at some x>0, then \(c\cdot u>\sqrt D\): the hit inequality gives \(2(c\cdot u)x>x^2+D\ge2x\sqrt D\). In particular evaluating (C) at the genuine common radius \(\rho=\sqrt D>0\) gives
\[
                         2D-2(c\cdot u)\sqrt D<0.
\]
Every hit ray therefore contains the actual point at radius rho in its open intersection with the ball. The interval may extend far above or below this reference; no site at that exact radius is required.

Suppose the total trace size is ≤j. On a hit ray, the interval of scalar magnitudes contains rho and at most j assigned labels. Accordingly every hit label on that ray belongs to the j closest preceding labels below rho or the j closest succeeding labels above rho, and possibly the one label exactly at rho. To verify this, a farther label on either side would force all the intervening closer-in-order labels on that side to be hit as well, contradicting the count. Thus ≤\(2j+1\) candidates per ray suffice for every such trace, regardless of spacings or the presence of endpoints.

As rho crosses the distinct positive absolute scalar magnitudes of the m-site subset aggregated over its rays, there are at most \(2m+1\) regimes (open gaps and equality values, including extremes). On each such regime the above candidate list is fixed; its size is at most \(2g(2j+1)\). Which rays actually hit is still arbitrary and need not be predicted by the regime. It is enough that every shallow trace with D>0 lies wholly in one such fixed candidate bank. The apex is a strict miss when D>0.

If \(D<0\), the common origin lies in the ball, and on every ray (C) is negative at zero; every hit ray's positive part is therefore an initial interval. If \(D=0\), any hit ray has \(c\cdot u>0\) and its positive intersection is \((0,2c\cdot u)\). Thus for the entire class \(D\le0\), all shallow hits on a ray are among its first j nonzero labels. Add the origin label once if present. This gives just one extra bank of size \(O(g(j+1))\).

On each fixed bank of M labels, the true ball powers in the four affine query parameters \((c,d_0)\), \(d_0=\|c\|^2-R_b^2\), form an arrangement of M affine hyperplanes, with at most \(\sum_{\ell=0}^4\binom M\ell=O((M+1)^4)\) strict sign patterns. This counts arbitrary ball representatives on the candidate bank, while every original trace under consideration has no hits outside that bank. An actual finite nonempty open-ball trace can be represented strictly by a sufficiently small shrink of its radius, with no change of trace; the resulting D and regime may change, but the trace then belongs to one of the same bank enumeration. Alternatively the number of all arrangement faces with sign zeros has the same polynomial degree, so no strictness issue affects the count. Sum the strict counts over the \(O(m+1)\) banks. For m≥1 this proves (B) directly on every subsample, since deleting sites does not change the concurrence geometry and does not create any spacing assumption.

Use the established ball shallow-cell net bound stated in the monograph proof of "Which side of the incidence table lies in the planes?", 02-flats.tex (citing Mustafa 2022, Theorem 6.2): a hereditary shallow trace count \(m(j+1)^{O(1)}\Phi(m)\) gives a net of size \(O(R(1+\ln(2+\Phi(\lceil64R\rceil))))\). Apply (B) with \(\Phi(m)=C(g+1)^4\). This gives \(O(R(1+\ln(2+g)))\). The general VC net and choosing all sites independently give respectively \(O(R(1+\ln R))\) and \(rR\). Taking the minimum proves the upper half of (A) (for bounded R or g the plus-one logarithms differ only by absolute factors).

### A.2 Transfer the sharp parallel-line lower table, including fixed unit radius

The matching parallel-line lower bound is already established in 02-flats.tex for unit balls with g parallel lines. Its finite sign tests can be assumed strict. In fact for any finite set of prescribed unit-ball traces, choose a witness unit center for each. Dilate all points and all centers by one common rational factor \(1+\epsilon>1\) while keeping every radius one. The formerly outside distances ≥1 are then strictly >1, and for sufficiently small epsilon all formerly inside distances remain strictly <1 (finitely many positive inside slacks). This preserves every trace with fixed radius one. It also preserves parallel-line support.

Choose coordinates so the parallel lines have unit direction e, and write a point there as \(p_i+z e\), where its transverse offset \(p_i\perp e\) is fixed on its line i. For \(T>2\max|z|\), perform the point-dependent but geometrically explicit perturbation
\[
                   p_i+ze\longmapsto (1+z/T)p_i+ze .
\tag{D}
\]
All images of line i now lie on the line through the same apex \(-Te\) and \(p_i\), since the image plus Te is \((1+z/T)(p_i+Te)\). Distinct transverse offsets give distinct concurrent lines, and all finite image labels remain distinct: two different axial coordinates cannot coincide, and at common z their transverse offsets are multiplied by the same nonzero factor. For every original labelled point the perturbation tends to zero as \(T\to\infty\). The finite strict unit-ball witness signs are therefore all preserved with their original (possibly dilated) centers and with radius exactly one for sufficiently large finite T. Thus the concurrent-line stock has at least the same designated trace hypergraph and same lower transversal cost. Uncontrolled additional ball traces can only increase the cost. This transfers the full parallel-line lower order and proves (A). No claim of a Möbius or global radius-preserving transformation is needed; it is a finite strict-sign perturbation of the sites. This argument can also preserve rationality by using coordinates with rational axis, rational initial perturbations and a sufficiently large rational T; no quantitative bit bound is asserted here.

The same upper applies to stocks supported on at most g pairwise intersecting distinct lines: either all are coplanar (planar disks give linear nets) or they all share a common point. Indeed two intersecting lines span a plane. Any third intersecting them at different points lies in that plane; any nonplanar line meeting both must meet both at their common point, and then any coplanar line meeting the nonplanar line must also pass through that point. So the noncoplanar case is concurrent.

### A.3 Consequences for sparse low-codegree incidence and the earlier narrower controls

For a family of distinct r-uniform actual traces on g concurrent lines, (B) directly gives \(O(N(g+1)^4(r+1)^4)\) distinct edges, hence average incidence degree \(O((g+1)^4(r+1)^5)\), without **any pair-codegree assumption**. When g and r are polylogarithmic in N this rules out polynomial average degree even at unbounded spacing ratios and arbitrary precision. It is a genuine partial answer to C2's sparse-incidence question in a natural support class. The separate estimates (1)–(3) below can still be sharper in the number of real radius bins for quasiuniform interior fibres, and quantify some stability to near-concurrence, but are no longer necessary for this qualitative radial obstruction. They do not extend (A) without exact concurrence.

As an immediate C1 restriction, if a sequence of candidate samples has \(g=N^{o(1)}\) concurrent-line carriers, the ball-net bound \(O(R\ln(2+g))\) is \(o(R\ln N)\) throughout any fixed polynomial threshold window. In particular this carrier scheme cannot yield the required free-3D all-window full logarithm with a subpolynomial number of radial lines. If g is polynomial it leaves open the simultaneous profile, exactly as in the parallel support question.

## Statement

Let \(L_1,\ldots,L_g\subset\mathbb R^3\) be lines having a common point o, with arbitrary unit directions \(u_i\). Assign every label to exactly one line containing its point, and write its scalar position on that line as x, so the point is \(o+x u_i\). The assigned list on line i is finite, distinct and sorted. Assume consecutive scalar gaps on every list are in \([a,Aa]\) for some \(a>0\), \(A\ge1\); singleton lists are allowed.

A hit interval on a fibre is called **interior** if both its immediate predecessor and successor in that assigned list exist and are not hit. Consider distinct nonempty open-ball traces.

1. The number of all ball traces of size at least \(r\ge1\) that hit at most b labels on each fibre, and whose every nonempty fibre hit interval is interior, is
\[
                  O\!\left(\frac Nr\,((b+1)Ag+1)^4\right).
\tag{1}
\]
The constant is absolute, independent of spatial scale, direction bank, coordinates and radii.
2. If a query must hit exactly one interior point on **each** of all g fibres, the sharper count
\[
                            O(N A^3g^2)
\tag{2}
\]
holds up to an absolute constant. There is no general-position assumption on line directions.
3. Let \(\mathcal F\) be any family of distinct r-uniform ball traces, r≥2, where any unordered pair of labels is contained in at most C traces. Then
\[
 |\mathcal F|\le C N+\frac{2g C(N-1)}{r-1}
                        +O\!\left(\frac Nr(Ag+1)^4\right).
\tag{3}
\]
Consequently its average degree \(r|\mathcal F|/N\) is \(O(C(r+g)+(Ag+1)^4)\). In particular if \(g,A,r\) are polylogarithmic in N and C is bounded (or polylogarithmic), polynomial average degree is impossible on this concurrent quasiuniform-fibre class. Degree here is incidence degree of the distinct trace family, not the existence of many different query parameters yielding the same trace.

These conclusions apply to all actual Euclidean balls and use no rational bit bound. They do not apply as stated to nonconcurrent fibres, arbitrarily large spacing ratios, or free 3D stocks. The low-codegree hypothesis is only used for the exceptional endpoint or multihit traces in (3), not for (1) or (2).

## 1. Actual radius forces a short common absolute-coordinate band

Fix a ball B with center \(c\) and radius R. Put
\[
          t_i=\langle c-o,u_i\rangle,\qquad
          D=\|c-o\|^2-R^2 .
\]
On line i the actual squared distance decomposes orthogonally:
\[
        \|o+xu_i-c\|^2-R^2=(x-t_i)^2+D-t_i^2 .
\tag{4}
\]
Thus if the line is hit its intersection is a nonempty open interval
\((t_i-w_i,t_i+w_i)\), where \(w_i^2=t_i^2-D>0\). This is a real identity; the dependence on the common center and a single actual R has not been replaced by independent cylinder intervals.

Suppose its hit interval has \(b_i\) assigned points, \(1\le b_i\le b\), and is interior. Its immediate missed predecessor x_- and successor x_+ bracket the entire open hit interval: \(t_i-w_i\ge x_-\), \(t_i+w_i\le x_+\). Therefore
\[
          2w_i\le x_+-x_-\le(b_i+1)Aa\le(b+1)Aa.
\tag{5}
\]
Put \(W=(b+1)Aa\). Then for every hit fibre,
\(t_i^2\in(D,D+W^2/4]\).
If \(D\ge0\) take \(u=\sqrt D\) and use
\(\sqrt{D+W^2/4}-\sqrt D\le W/2\).
If \(D<0\) take u=0, and a hit forces the upper bound nonnegative and \(|t_i|\le W/2\). In either case
\[
                         |t_i|\in[u,u+W/2].
\]
A hit site's axial distance from \(t_i\) is <\(w_i\le W/2\), hence its absolute scalar magnitude is in \([\max(0,u-W/2),u+W]\).

For later uniform accounting use the slightly larger bin convention
\(m=\lfloor u/W\rfloor\), \(m\ge0\). Every hit satisfies
\[
                 \max(0,(m-1)W)\le |x|\le (m+3)W.
\tag{6}
\]
The extra slack simply covers all endpoint and equality choices. Each actual assigned label belongs to the candidate bank \(\mathcal C_m\) of (6) for at most five integer m's, even when some scalar ranges are enormous or leave gaps. On one line this bank consists of at most two signed scalar intervals, each of length at most \(4W\). Minimum consecutive gap a ensures at most \(2(4W/a+1)=O((b+1)A)\) candidates per line. Therefore
\[
   |\mathcal C_m|=O((b+1)Ag),\qquad
                        \sum_m|\mathcal C_m|\le5N.
\tag{7}
\]
A ball of the specified type and size ≥r uses some bin m with \(|\mathcal C_m|\ge r\). There are at most \(5N/r\) such bins. This does not require a bound on the largest bin index or number of empty bins; large coordinate gaps do not enter the count.

## 2. Full ball trace count, and the stronger nearest-site version

For a fixed candidate bank of M labels, actual ball powers on these labels are affine inequalities in the four query parameters \((c,d)\), \(d=\|c\|^2-R^2\), since their expressions are \(\|p\|^2-2c\cdot p+d\). The number of strict sign cells of M affine hyperplanes in \(\mathbb R^4\) is at most \(\sum_{j=0}^4\binom Mj=O((M+1)^4)\); allowing all \((c,d)\) only increases the count. Every finite nonempty open-ball trace has a strict representative by slightly shrinking its radius, as all actual inside gaps are positive. This does not change the trace on the full stock or the center. Thus boundary contacts do not create additional patterns outside this upper bound.

The trace is wholly contained in one of its bins \(\mathcal C_m\), and the sign-pattern count on that bank bounds the number of possible full traces in that bin (there are no hits outside). Combining (7) with the at most \(5N/r\) relevant bins proves (1).

When every fibre must have exactly one interior hit, use \(b=1\), so each bin has at most \(O(A)\) candidates on a given line and at most \(O(Ag)\) candidates in all. The hit on each fibre must be its **unique nearest assigned site to the actual center c**: any closer or equidistant assigned site would also be inside an open ball containing that hit. Hence on each fibre the choice is also the unique nearest within its candidate list. For the sorted candidate sites on a given fibre, the nearest label is determined by which interval between adjacent candidate bisectors contains \(t_i\); the bisectors are affine planes in the three center coordinates. Over all fibres there are only \(O(Ag)\) such planes for this bin. If a center is on a bisector not involving a nearest tie, perturb it infinitesimally preserving all its unique nearest choices; then it lies in a full-dimensional cell of the plane arrangement. There are \(O((Ag+1)^3)\) such cells. The whole trace is determined by these nearest-site choices, since no fibre can be omitted and each contributes exactly one. Radius is not an additional choice for its incidence once this condition is imposed.
Here \(r=g\), so the bin count is \(O(N/g)\) and the full count is \(O(N A^3g^2)\) for \(A,g\ge1\), proving (2).

## 3. Low pair codegree bounds the excluded exceptional traces

Consider the C-bounded-pair-codegree r-uniform family of item 3. If a ball contains at least two assigned sites on any fibre, its interval contains an adjacent assigned pair. There are at most N such pairs in total, and by hypothesis each pair occurs in at most C edges. Assign any one adjacent pair to each such trace; there are at most CN traces of this kind.

Of the remaining traces, every hit fibre contributes one site. A trace containing a first or last assigned site of some fibre contains an endpoint label; there are at most \(2g\) such labels (count a singleton endpoint once if preferred). For any fixed endpoint label p, r-uniformity and pair codegree imply
\[
 (r-1)\deg_{\cal F}(p)
     =\sum_{q\ne p}\operatorname{codeg}_{\cal F}(p,q)
     \le C(N-1).
\]
The traces with any endpoint hit therefore number at most \(2g C(N-1)/(r-1)\), even if they share endpoint labels across fibres.

All remaining traces have only interior singleton hits; every hit interval satisfies the hypotheses of (1) with b=1. Substitute that count and sum the three bounds, giving (3). If desired the first two classes can overlap, which only enlarges this upper bound. Multiplying by r/N proves the average-degree bound.

## 4. Consequences and limitations

The result permits arbitrary huge coordinate scales and center locations, and highly correlated or near-coincident line directions. It also permits different finite axis offsets and arbitrary bounded gap ratios on the lists. The obstruction is the actual concurrent Euclidean distance identity (4), not the common projection order used for parallel lines. A significant number of interior multi-hit labels per fibre is already accounted for by the b-dependent estimate (1); in a bounded-codegree family any such trace is cheap to count by its contained adjacent pair.

For a family of distinct traces with sizes in \([r,2r]\) rather than exactly r, the endpoint count still follows from at least \(r-1\) other hits in every edge containing that endpoint, and the same edge-number bound holds, with average degree at most twice the uniform estimate. If one counts duplicate identical query traces as different edges, for r≥2 their multiplicity is at most C under the same pair-codegree hypothesis; the upper for the distinct singleton patterns may be multiplied by C. The distinct trace formulation is the usual meaningful range-space version.

This rules out a canonical angular-fibre construction with polylogarithmically many concurrent carriers for the desired polynomial incidence degree at logarithmic threshold. It does not settle the v5 sparse ball-incidence question in free three dimensions; genuinely nonconcurrent carrier geometry, a large number of carriers, or extreme per-line gap ratios remain outside the obstruction.

## 5. Quantitative near-concurrence variant

The same band mechanism is not restricted to literally equal line origins if the actual query centers control the perpendicular foot-offset spread. Relative to an origin o write each assigned line as \(o+p_i+\mathbb R u_i\) with \(p_i\perp u_i\), retaining the scalar spacing hypotheses. For a particular query put
\[
         E_i=\|p_i\|^2-2(c-o)\cdot p_i.
\]
In (4) the true constant becomes \(D+E_i-t_i^2\), so the interior width estimate (5) implies \(t_i^2\in(D+E_i,D+E_i+W^2/4]\). If every considered query has \(\max E_i-\min E_i\le H^2\) over its actually hit fibres, where H is a fixed nonnegative absolute allowance, then all their \(t_i^2\) lie in an interval of width \(H^2+W^2/4\). Taking absolute square roots as in Section 1, their magnitudes fit within an interval of length at most \(H+W/2\). Use candidate bins of common width \(W'=W+H\), which also accommodates each hit's actual axial deviation \(<W/2\). The same five-bin charge and arrangement bounds prove (1) with \((b+1)A+H/a\) in place of \((b+1)A\), up to constants, and (2), (3) with \(A+H/a\) in place of A. The nearest-site argument uses \(p_i\perp u_i\), so its bisector planes still have center-projection thresholds \(t_i=\langle c-o,u_i\rangle\). Neither endpoint/multihit pair counting nor the true ball parameter-space dimension changes.

For example, if all perpendicular foot displacements satisfy \(\|p_i\|\le\eta\) and all considered centers satisfy \(\|c-o\|\le M_c\), the spread is at most \(\eta^2+4\eta M_c\). Take \(H=\sqrt{\eta^2+4\eta M_c}\). This yields a controlled near-concurrence version without imposing an artificial common radius on the separate fibres or assuming \(\eta\) by itself is small enough for far-away centers. In particular a tiny perturbation of concurrence remains controlled when \(H/a\) is bounded or polylogarithmic. For arbitrary translated lines with no such foot-offset bound, this argument does not give common radial bins.
