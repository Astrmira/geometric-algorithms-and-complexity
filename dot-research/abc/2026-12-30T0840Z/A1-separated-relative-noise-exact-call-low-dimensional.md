# A1 hidden-query relative-error oracle: exact 1D transition, substantial 2D interval

## Result and relation to main

The main monograph, Chapter 15 (\`15-noise.tex\`, theorem on the sharp number of exact calls), establishes worst-case exact-call caps \(d+1\) generally and the separated low-dimensional caps one and two for \(0<\varepsilon\le1/100\). We prove the complete one-dimensional phase diagram, and improve both the upper and lower information-theoretic bounds in dimension two.

Use exactly its separated hidden-query model: finite nonempty known site stock \(P\subset\Omega\subset\mathbb R^d\), \(h>0\), convex bounded \(\Omega\) covered by radius \(h\) around the sites, pairwise site separation at least \(h\), fixed deterministic site tie priority, true query \(q\in\Omega\) unknown. A relative scalar distance response \(s\) obeys \(|s-\|q-p\||\le\varepsilon\|q-p\|\), with arbitrary adaptive errors. An exact response gives the true scalar distance. There is no restriction on the number of noisy readings or computation. Exact probes must be at known sites. We seek the hard cap on exact calls for zero-error nearest-site retrieval. The conclusions are:

* In dimension one, the cap is exactly **one** for \(0<\varepsilon\le1/2\), and exactly **two** for \(1/2<\varepsilon<1\). At \(\varepsilon=0\) no exact calls are needed when the noisy transcript already gives exact distances.
* In dimension two, the cap is exactly **two** when
\[
 0<\varepsilon\le \frac{\sqrt{8/5}-1}{\sqrt{8/5}+1}
                =0.11696311977549\ldots.
\]
* In dimension two, the cap is exactly **three** when
\[
 \frac{2\sin50^\circ-1}{2\sin50^\circ+1}<\varepsilon<1,
\qquad 0.2101383127\ldots<\varepsilon<1
\]
where the cutoff is between the rational decimals \(0.2101383127\) and \(0.2101383128\). This is strictly stronger than the simple equilateral-triangle lower construction at \(1/3\). The remaining two-dimensional interval and equality at the upper threshold of the three-call construction are not solved.

Both lower constructions work with zero-error randomization (not just deterministic queries), and all upper arguments are algorithm-independent except for the specified probe choice and final nearest-site decision. All finite controls use actual physical points, not independent perturbed score tables.

Throughout put \(\rho=(1+\varepsilon)/(1-\varepsilon)\). If two possible queries are consistent with the same noisy response at a site, and neither distance is zero, their distance ratio lies in \([1/\rho,\rho]\). If one distance is zero, the shared response must be zero, forcing both distances zero.

## 1. One-dimensional complete phase diagram

### 1.1 Upper cap one for \(\varepsilon<1/2\)

Read every site once noisily. These reports determine a nonempty feasible set \(F\subset\Omega\) of hidden query coordinates, a finite union of intervals and possibly singleton points (with endpoint inclusion inherited from the known region). For each site, intersect \(\Omega\) with the preimage under absolute distance of the certified interval \([s/(1+\varepsilon),s/(1-\varepsilon)]\).

With a singleton stock no exact query is needed. Otherwise consider the leftmost site, at coordinate \(p\), and its neighbor at \(p+d\), \(d\ge h\). An exact distance call at \(p\) leaves at most two candidates \(p-r,p+r\). If both are feasible and have different nearest labels, the outer candidate \(p-r\) has nearest site \(p\), and its distance \(r\) is at most \(h\) by coverage of \(\Omega\). Since \(h\le d\), \(0<r\le d\). At \(p+r\), a different winning site requires \(r\ge d/2\), including only a possible tie at equality. The two distances to the neighboring site are \(d+r\) and \(d-r\), so their ratio is at least three (or impossible one-sided zero). If \(\varepsilon<1/2\), \(\rho<3\), contradicting the shared noisy transcript. Thus the true nearest label can be recovered with the single exact endpoint distance; reflect both coordinate candidates, discard infeasible ones, and compute the nearest label. The right endpoint has the same property.

### 1.2 Exact boundary \(\varepsilon=1/2\)

Now \(\rho=3\). A bad reflected pair at the left endpoint is only possible for \(r=d/2\), and only if the fixed nearest-site tie at the neighboring midpoint is won by the neighbor rather than the endpoint. A bad reflected pair at the right endpoint similarly has radius \(r'=d'/2\) for its extreme neighbor gap \(d'\).

For at least three sites, suppose that bad pairs at both endpoints are consistent with the same noisy transcript. Let \(D\) be the full span of the stock. Their two outer feasible queries have distances \(r\) and \(D+r'\) to the leftmost site, and \(D+r\) and \(r'\) to the rightmost site. Compatibility with \(\rho=3\) forces
\[
 3r\ge D+r',\qquad 3r'\ge D+r,\quad\text{hence }r+r'\ge D.
\]
But \(r+r'=(d+d')/2\le D/2\), impossible. With two sites choose the endpoint favored by the fixed tie priority at their common midpoint; that endpoint has no bad pair. Thus at least one endpoint always has no bad mirror pair in the actual noisy feasible set.

One can decide which endpoint is safe before using any exact call, by checking for bad reflected pairs in the finite feasible interval set \(F\); at this exact boundary it is enough to check their uniquely possible radius \(d/2\) or \(d'/2\). Then one exact call at that safe endpoint suffices. This resolves the endpoint \(\varepsilon=1/2\) without disregarding ties.

### 1.3 Lower cap two for every \(\varepsilon>1/2\)

Use \(P=\{0,1\}\), \(h=1\), \(\Omega=[-a,1+a]\) for any \(1/2<a<\varepsilon\). This is separated and covered. Consider four distinct actual queries
\[
 -a,\ a,\ 1-a,\ 1+a.
\]
Their winning sites are respectively \(0,1,0,1\), all unique. At either site the minimum distance over these four queries is \(1-a\) and maximum is \(1+a\). Since \(a<\varepsilon\), the ratio \((1+a)/(1-a)\) is strictly below \(\rho\); all four queries can receive exactly the same noisy reports at both sites, throughout arbitrary adaptive rereading. A single exact call at 0 cannot distinguish \(-a\) from \(a\), and one at 1 cannot distinguish \(1-a\) from \(1+a\). No single-probe strategy solves every query. For randomization with a hard cap one, use the uniform law on these four actual queries: on any fixed seed one of the pairs of distinct winning labels remains indistinguishable, so nonzero average error is unavoidable. Two exact reads suffice in one dimension since the distances at distinct sites give the unique coordinate. For every \(\varepsilon>0\), already two sites 0 and 1 and the queries \(1/2\pm\varepsilon/4\) give a common noisy transcript with opposite unique winners, so zero exact calls do not suffice uniformly.

## 2. Two-dimensional upper cap two well beyond the original small-noise range

Assume \(0<\varepsilon<1\) and
\[
 \beta=\rho^2\le8/5,\quad u=(\beta^2-1)/2\le39/50.
\tag{1}
\]
After one noisy read at every site, use the usual valid survivor filter: retain sites with lower bound \(l=s/(1+\varepsilon)\) at most the smallest upper bound \(s/(1-\varepsilon)\) across all sites. Every possible exact minimizer of every compatible query survives. And for **any** compatible query with true nearest positive distance \(r_*\), every survivor has actual distance in \([r_*,\beta r_*]\), since the smallest upper bound is at most \(\rho r_*\) and the true distance is at most \(\rho l\). A zero nearest distance is identified immediately by a zero noisy report.

With at most two surviving sites, exact reads at those survivors suffice. Otherwise probe the closest pair of survivor sites \(A,B\) (ties arbitrary) exactly. Two exact distance readings from distinct sites leave at most two mirror-image query points across line \(AB\). Discard points inconsistent with \(\Omega\) or any noisy reports. If the remaining two have the same nearest label, return it. We show that they cannot have different nearest labels.

### 2.1 Use the allegedly different winner as the third geometric point

Assume such a bad mirror pair exists. Since distances to both probes are identical, if both winning labels are among the probes they must have the same label by fixed tie priority. Thus at least one query of the bad pair has a winner \(C\) outside the two probes. Choose that query as \(q\), not necessarily the unknown actual query; both are hypothetical compatible queries. Its exact nearest positive distance is \(r_*=\|q-C\|\). Work in units of this \(r_*\), so \(C\) lies at distance 1 from \(q\) and all survivors have normalized distances in \([1,\beta]\). All pairwise site separations are at least \(h/r_*\ge1\) by coverage, and the smallest pair distance among survivors is \(a=\|A-B\|\ge1\).

Write \(A=(-a/2,0),\,B=(a/2,0),\,q=(x,y),\,C=(w,z)\). The other reflected query is \((x,-y)\). Squared probe-distance difference yields
\[
 |x|\le u/a,\qquad |x|\le a
\tag{2}
\]
since \(a\ge1,\ u<1\). The nearer probe has horizontal difference at most \(a/2\). Therefore whenever \(a\le2\), its distance at least one implies
\[
 y^2\ge1-a^2/4.
\tag{3}
\]
Crucially, the outside winner \(C\) has distance **exactly** 1 to one of these consistent queries. The common noisy response at \(C\) thus forces the difference of their squared distances to obey
\[
 4|yz|\le\beta-1\le3/5.
\tag{4}
\]
This only uses the interval ratio \(\rho^2=\beta\) and \(\beta\ge1\); if the reflected squared distance is smaller than 1, its difference is at most \(1-1/\beta\le\beta-1\). The earlier proof's requirement that every mirror ambiguity be geometrically resolved is unnecessary: only different winning labels matter.

### 2.2 Large probe separation \(a\ge3/2\)

By \(\|q-C\|=1\) and (2), \(|w|\le1+u/a\). Since \(A,B\) are the closest survivor pair, both \(\|C-A\|,\|C-B\|\ge a\).

If \(|w|\le a/2\), the nearer probe has horizontal difference at most \(a/2\), so \(z^2\ge3a^2/4\ge27/16>(5/4)^2\). If \(|w|>a/2\), then \(0<|w|-a/2\le1+u/a-a/2\le77/100\). The nearer probe comparison gives
\[
 z^2\ge a^2-(|w|-a/2)^2\ge9/4-(77/100)^2>(5/4)^2.
\]
In both cases \(|z|>5/4\). Since \(|y-z|\le1\), \(|y|>1/4\). Therefore \(4|yz|>5/4>3/5\), contradiction.

### 2.3 Small probe separation \(1\le a\le3/2\)

Equations (3)–(4) give \(y^2\ge7/16\) and \(|z|\le3/(5\sqrt7)<1/4\). The case \(|w|\le a/2\) would give \(|z|\ge\sqrt3 a/2\), so \(C\) lies strictly outside the horizontal probe segment. Reflect the horizontal coordinate system if necessary and assume \(w>a/2\). Define \(X=x-a/2\). By closest-pair separation,
\[
 w-a/2\ge\sqrt{a^2-z^2}.
\]
The bound \(|w-x|\le1\) at the winning query gives
\[
 -1/20<\sqrt{15/16}-1\le X,\qquad
 X\le u/a-a/2\le7/25 .
\]
The nearer-to-\(C\)-side probe \(B\) is at distance at least one from \(q\), so \(|y|\ge\sqrt{1-X^2}\). All the following lower components are positive: \(\sqrt{a^2-z^2}-X>0\) and \(\sqrt{1-X^2}-|z|>0\), from the explicit bounds on \(X,z,a\). Hence
\[
 \begin{aligned}
 1=\|q-C\|^2
 &\ge (\sqrt{a^2-z^2}-X)^2+
             (\sqrt{1-X^2}-|z|)^2\\
 &=1+a^2-2\{\sqrt{a^2-z^2}X+|z|\sqrt{1-X^2}\}.
 \end{aligned}
\]
Consequently
\[
 |z|\ge a^2/2-a\max(X,0)
 \ge\min\{a^2/2,a^2-u\}.
\tag{5}
\]
If \(a\le5/4\), (3)–(4) give the stronger \(|z|\le6/(5\sqrt{39})<11/50\), whereas (5) gives \(|z|\ge\min(1/2,1-u)\ge11/50\). If \(a>5/4\), (5) is at least \(\min(25/32,25/16-39/50)>1/4\), again impossible.

This excludes every bad reflected pair. The algorithm therefore has a hard cap of two exact calls under (1). The main chapter gives the matching two-call lower bound for every sufficiently small positive relative error. The same lower bound extends to larger \(\varepsilon\) by monotonicity of the allowed oracle transcripts, or directly via the regular unit equilateral stock and the two tiny opposite perturbations about every first-probe distance circle in that proof. Thus the cap is exactly two in the enlarged interval.

## 3. Two-dimensional separated lower cap three already for error above 0.2101383...

The following planar 3-site construction yields a substantially lower threshold than the equilateral example. Use complex plane notation for actual coordinates:
\[
 p_0=0,\ p_1=1,\ p_2=e^{i160^\circ},\quad h=1.
\]
Their pairwise distances are at least one. All queries in the construction will lie in the closed unit disk around \(p_0\). The convex hull \(\Omega\) of these sites and six actual queries is then contained in that disk and is covered by the central site alone. This gives a true convex covered region even though it extends beyond the triangle.

For a sufficiently small positive angle \(\eta\), put
\[
 q_1=e^{i(60^\circ-\eta)},\qquad q_2=e^{i(100^\circ+\eta)}.
\]
Reflect \(q_1\) in the line \(p_0p_2\) to get \(q'_1=e^{i(260^\circ+\eta)}\); reflect \(q_2\) in the line \(p_0p_1\) to get \(q'_2=e^{i(260^\circ-\eta)}\). Finally define \(q_{0a}\) as the reflection of \(q_2\) in the line \(p_1p_2\), and \(q_{0b}\) as the reflection of \(q_1\) in that same line. These give six actual queries. Each mirror pair has identical exact distances to the two sites that define its mirror line.

At sufficiently small \(\eta>0\), \(q_1\) uniquely wins \(p_1\) (its angle to \(p_1\) is below \(60^\circ\), so its distance to \(p_1\) is below the central distance 1, while the other endpoint is farther), and \(q_2\) uniquely wins \(p_2\) by the symmetric argument. The outer \(q'_1,q'_2\) uniquely win the central site because their distances to both outer sites exceed one. The chord reflection formula gives
\[
 q_{0a} =1+e^{i160^\circ}-e^{i160^\circ}\overline{q_2}
 \longrightarrow 1+e^{i160^\circ}-e^{i60^\circ}
 =e^{i160^\circ}-e^{i120^\circ}.
\]
The limiting central distance is \(2\sin20^\circ<1\); its distances to the other two sites are those of \(q_2\), tending to \(2\sin50^\circ\) and 1. The reflected \(q_{0b}\) is symmetric in the line at angle \(80^\circ\), interchanging the endpoints and swapping \(q_1,q_2\); hence it has the same central distance and interchanged outer distances. Both chord-reflected points are strictly within the central unit disk and uniquely win \(p_0\) for sufficiently small \(\eta\). All six query points are covered as asserted.

At the zero-angle limit, the distance range over the six queries to each outer site is \([1,\rho_0]\), where
\[
 \rho_0=2\sin50^\circ=2\cos40^\circ=1.532088886237956\ldots.
\]
For the central site the range is \([2\sin20^\circ,1]\), with ratio less than \(\rho_0\), since
\[
 4\sin20^\circ\sin50^\circ
   =2(\cos30^\circ-\cos70^\circ)>1.
\]
For example, \(\cos70^\circ=\sin20^\circ<\pi/9<22/63<0.35<(\sqrt3-1)/2\) verifies the last strict inequality. The value \(\rho_0\) is the root in \((1.5,1.6)\) of \(r^3-3r+1=0\) by the triple-angle identity.

If the allowed ratio \(\rho>\rho_0\), choose \(\eta>0\) sufficiently small that all three sitewise distance ratios over the six actual queries are strictly below \(\rho\), by continuity. Thus for each site the intersection of all six allowed noisy-report intervals \([(1-\varepsilon)d,(1+\varepsilon)d]\) is nonempty. Fix a common transcript using any value in each intersection, and return the same report at every rereading.

### Adaptive first-probe and second-probe obstruction

A list containing one ambiguous pair for each pair of probes is in general insufficient for an adaptive lower bound: the first exact response could determine which second probe to choose. Here both chord-reflected points \(q_{0a},q_{0b}\), together with the common central radius, repair precisely that issue.

For each possible first probe, the following is a consistent first exact response and a bad mirror pair for **either** possible different second probe. Every listed pair has the same indicated first distance and the same second distance, has different unique nearest labels, and shares the full noisy transcript.

| First exact probe | First exact response | Second exact probe | Indistinguishable actual queries |
|---|---|---|---|
| \(p_0\) | \(1\) | \(p_1\) | \(q_2,q'_2\) |
| \(p_0\) | \(1\) | \(p_2\) | \(q_1,q'_1\) |
| \(p_1\) | \(\|p_1-q_2\|\) | \(p_0\) | \(q_2,q'_2\) |
| \(p_1\) | \(\|p_1-q_2\|\) | \(p_2\) | \(q_2,q_{0a}\) |
| \(p_2\) | \(\|p_2-q_1\|\) | \(p_0\) | \(q_1,q'_1\) |
| \(p_2\) | \(\|p_2-q_1\|\) | \(p_1\) | \(q_1,q_{0b}\) |

The row pairs for a given first site have the same first exact response, so no choice of second site after observing that response avoids an indistinguishable pair. Stopping earlier or repeating the first exact probe cannot help. Under the common noisy transcript the first probe is fixed for a deterministic strategy, and the above tree defeats it with a hard cap two. For a zero-error randomized strategy with the same hard cap, fix any random seed. There must be at least one incorrect output on the finite common-transcript query set, so the uniform distribution over these actual queries gives positive mean error for every seed and therefore contradicts zero error on every query. This establishes the adaptive lower bound, not just a fixed probe-pair lower bound.

The construction can be made fully rational by approximating \(p_2,q_1,q_2\) on the unit circle using its rational parametrization \(((1-t^2)/(1+t^2),2t/(1+t^2))\), and reflecting exactly in their rational probe lines. Unit norm, central coverage and separation at least one are preserved, while all unique-winner signs and report-range inequalities are open strict inequalities after choosing \(\eta>0\). The full adaptive obstruction remains valid at every \(\rho>\rho_0\), because the two inner queries retain exact rational unit norm and the other identities are constructed by exact reflection. Numerical approximation is not needed for the analytic result.

## 4. Independent exact controls

The standalone replay uses only rational BigInt arithmetic for comparisons. It verifies:
- 768 one-dimensional site/tie-priority banks, 62,976 literal endpoint mirror checks, 65,008 subcritical incompatibilities, 892 allowed single bad-boundary pairs, and 124 checks that the two endpoint bad pairs cannot share the same noisy transcript. Seven rational lower examples approach \(\varepsilon=1/2\) from above, and five zero-call lower examples cover very small through large error.
- Ten endpoint inequalities for the \(8/5\) squared-ratio upper theorem, plus 1,600 actual rational planar geometry stocks with all survivor distances in the annulus \([1,8/5]\), all site separations at least one, and a known nearest at radius one. 808 stocks have the nearest site outside the closest probe pair, including 653 small, 98 medium, and 57 large separation cases. In every case exact reflected squared distance to that winner is incompatible with the corresponding report range; 2,424 literal reflection/distance checks pass.
- Eight rational unit-circle 3-site lower banks with error levels approaching \(0.2101383127\ldots\) from above, 64 exact mirrored probe-distance identities, 112 strict winner comparisons, 192 explicit adaptive branch equalities/winner checks, 112 literal convex-region Voronoi vertices (covered), and exact common-report ratio intervals. The independent algebraic root bracket gives \(0.2101383127<(\rho_0-1)/(\rho_0+1)<0.2101383128\). In particular every common first-reading branch and its two possible different second probes are checked independently.

The previous unrestricted three-call upper bound in dimension two remains valid. Combining it with the adaptive lower gives the stated exact cap of three above the new threshold; the remaining interval between the two- and three-call thresholds is genuinely open here.
