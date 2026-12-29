# A1 additional exact phase diagram: combined additive and relative noise in one dimension

The previous companion note \`A1-separated-relative-noise-exact-call-low-dimensional.md\` proves the complete one-dimensional exact-call phase diagram for pure relative noise and a substantial interval in dimension two. The main manuscript's hierarchy actually allows combined noise
\[
 |s-r|\le\varepsilon r+\delta,\quad 0\le\varepsilon<1,\quad\delta\ge0.
\]
Here we obtain the complete one-dimensional transition for this stronger adversarial oracle, with no changes to its other assumptions: nonempty finite known \(h\)-separated sites \(P\) covering a convex bounded interval \(\Omega\) to distance \(h>0\), hidden query in \(\Omega\), fixed deterministic site tie priority, noisy and exact scalar distance readings only to sites, and unrestricted noisy readings and computation.

**Theorem.** If \(\varepsilon=\delta=0\), zero exact calls suffice. Otherwise the worst-case zero-error hard cap, including zero-error randomization, is exactly
\[
 \boxed{\begin{cases}
 1,& \varepsilon+\delta/h\le1/2,\\
 2,& \varepsilon+\delta/h>1/2.
 \end{cases}}
\]
The strict boundary is settled with the tie rule, not with a genericity assumption.

## Shared noisy reports

For any finite set of possible distances to a given site, let their minimum and maximum be \(d_{\min},d_{\max}\). There is a common admissible noisy response if and only if
\[
 (1-\varepsilon)d_{\max}-\delta
       \le(1+\varepsilon)d_{\min}+\delta .
\tag{1}
\]
This follows by intersecting the allowed closed intervals; both their lower and upper endpoints are nondecreasing in the true distance. If nonnegative reported distances are required, the intersection still contains a nonnegative value whenever (1) holds, because its upper endpoint is nonnegative. This also covers exact zeros and \(\delta>0\), without the pure relative ratio convention.

## Upper bound

Write \(\sigma=\varepsilon+\delta/h\). After reading all sites noisily once, the feasible query set \(F\subset\Omega\) is a finite union of intervals and possibly singleton points. The distance interval for score \(s\) is the nonnegative part of \([(s-\delta)/(1+\varepsilon),(s+\delta)/(1-\varepsilon)]\). A single-site stock is trivial.

Take the leftmost site \(p\) and its neighboring site \(p+d\), \(d\ge h\). A single exact call at \(p\) leaves at most two coordinates \(p-r,p+r\). If both lie in \(F\) and have different nearest labels, then \(r\le h\) by coverage of the exterior point \(p-r\), and \(r\ge d/2\) because \(p+r\) must prefer some other site, or tie and resolve away from \(p\). Both distances to \(p+d\) are \(d-r\) and \(d+r\), since \(r\le h\le d\). By (1),
\[
 r\le\varepsilon d+\delta
 \quad\Longrightarrow\quad \frac rd\le\varepsilon+\frac\delta d\le\sigma .
\tag{2}
\]
When \(\sigma<1/2\), this contradicts \(r\ge d/2\), so either endpoint probe always suffices.

When \(\sigma=1/2\), only \(r=d/2\) can give a bad mirror pair, and only if the midpoint tie is resolved toward the neighbor; if \(\delta>0\) equality in (2) also forces \(d=h\). The corresponding right endpoint condition has radius \(r'=d'/2\) for its neighboring gap \(d'\).

If there are at least three sites and both endpoints had a bad pair consistent with the same noisy transcript, let \(D\) be the total stock span. The two outer feasible points have distances \(r,D+r'\) at the left endpoint and \(D+r,r'\) at the right. By (1),
\[
 (1-\varepsilon)(D+r')\le(1+\varepsilon)r+2\delta,
 \quad
 (1-\varepsilon)(D+r)\le(1+\varepsilon)r'+2\delta.
\]
Summing yields \((1-\varepsilon)D\le\varepsilon(r+r')+2\delta\). But \(r+r'=(d+d')/2\le D/2\), and \(\sigma=1/2\) gives \(2\delta=(1-2\varepsilon)h\ge0\). Since \(D\ge2h\),
\[
 \varepsilon(r+r')+2\delta
 \le\varepsilon D/2+(1-2\varepsilon)D/2
 =(1-\varepsilon)D/2,
\]
a contradiction. With two sites the common midpoint has a fixed favored site; that endpoint cannot have a bad reflected pair. Thus a safe endpoint always exists at exact equality. The safe endpoint can be identified without exact calls by testing the unique possible bad radius \(d/2\) or \(d'/2\) against the finite feasible set and tie rule.

Probe a safe endpoint once, discard infeasible reflected coordinates, and return the common nearest label. This proves the first cap. Two exact reads at distinct sites recover the unique query coordinate from their squared-distance difference, proving the general second cap.

## Matching lower bounds in the actual geometry

When \(\sigma>1/2\), scale \(h\) to one and take \(P=\{0,1\}\), \(\Omega=[-a,1+a]\) with \(1/2<a<\min(1,\sigma)\). The stock is separated and the whole interval is covered. The four genuine queries
\[
 -a,\ a,\ 1-a,\ 1+a
\]
have respective unique winning sites \(0,1,0,1\). For each site their minimum distance is \(1-a\) and maximum \(1+a\). Condition (1) is equivalent to \(a\le\varepsilon+\delta=\sigma\) at this normalized scale, so all four queries can share an entire noisy transcript. If the algorithm chooses either single exact probe, the corresponding symmetric pair has the same exact reading and opposite winning labels. The first exact choice cannot depend on any earlier exact data; no hard cap one succeeds. The finite uniform distribution over the four queries gives the same impossibility for zero-error randomized strategies, since some actual query must be incorrectly answered on each fixed seed.

For any nonzero \(\varepsilon\) or \(\delta\), use \(P=\{0,1\}\), \(h=1\), \(\Omega=[0,1]\) and queries \(1/2\pm t\) with \(0<t<1/2\) so small that \(2t\le\varepsilon+2\delta\). They have opposite unique nearest labels and a common noisy transcript by (1); zero exact calls fail uniformly. This completes the phase diagram.

## Exact independent replay

The BigInt rational companion replay enumerates 3,520 separated one-dimensional site/tie-priority/error banks, 147,840 literal endpoint mirror checks, 39,380 strict subthreshold incompatibilities, and 2,280 compatible individual boundary bad mirrors. It checks 210 combinations of left and right boundary bad mirrors and excludes every shared transcript. It also constructs 409 actual four-query supercritical examples across rational \((\varepsilon,\delta)\) values, and 474 zero-call lower examples including pure additive, pure relative and mixed cases. All arithmetic and winner comparisons are exact.

The theorem concerns only this fixed model and the exact-call hard cap. It does not establish a multidimensional mixed-noise threshold, a bound on noisy query count, or a particular real-data performance rate.
