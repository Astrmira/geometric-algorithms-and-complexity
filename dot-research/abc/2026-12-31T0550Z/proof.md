# C1/C3: nested rank-box nets on complete Cartesian products, and a sharp actual-ball box deficit

A complete product of arbitrary nonuniform one-dimensional coordinate sets has a single nested linear-size rank-box net at every threshold. This gives linear all-threshold ball nets when radius-increment counts satisfy a simple geometric doubling condition. But without that condition the naive passage from a heavy ball to a comparable rank box can lose precisely a squared logarithm in dimension three. The latter loss occurs on real rational product sites of logarithmic bit height, not on a purely abstract monotone table.

For this note let the geometric dimension be d, fixed, and let
\(P=A_1\times\cdots\times A_d\subset\mathbb R^d\)
be the complete product of finite distinct sorted coordinate sets, with \(n_i=|A_i|\) and \(N=\prod n_i\). The query family when mentioned is all unrestricted open Euclidean balls. A rank box is the product of contiguous intervals in the sorted coordinate orders.

## 1. An explicit nested rank-box net, all thresholds

There is a sequence of nested subsets \(S_m\subseteq P\), with m increasing as the requested threshold decreases, such that for any \(1\le r\le N\), a member of size \(O_d(N/r)\) hits every rank box containing at least r sites. The construction depends only on the ranks, not their spacings.

Choose a fixed prime base b≥d, and distinct \(a_1,\ldots,a_d\in\mathbb F_b\). Put \(k_i=\lceil\log_b n_i\rceil\) (allow \(k_i=0\) if \(n_i=1\)), and pad each rank axis to \(b^{k_i}\) possible ranks, starting with the true ranks. The padded product has size \(\bar N=b^{\sum_i k_i}\le b^dN\).

For each nonnegative integer m consider all polynomials \(f(T)\in\mathbb F_b[T]\) of degree less than m, including f=0 for m=0. For every axis i expand \(f(T)=\sum_{j\ge0} c_{ij}(T-a_i)^j\) in its Taylor basis over the finite field, with higher missing coefficients zero. Regard the first \(k_i\) coefficients \(c_{ij}\) as the most significant base-b digits of a rank index in \([0,b^{k_i})\). Let \(S_m\) be the corresponding product rank points for every such f, omitting any padded-only coordinates and merging duplicates. Then \(|S_m|\le b^m\) and the sets are nested, because the polynomial classes are nested and the coordinate maps use a fixed Taylor digit rule independent of m.

A b-adic block on an axis fixes the first \(\ell_i\le k_i\) rank digits. To realize any prescribed product of such blocks with \(\sum_i\ell_i\le m\), impose the corresponding congruences \(f\equiv g_i\pmod{(T-a_i)^{\ell_i}}\). The moduli are pairwise coprime; the polynomial Chinese remainder theorem gives a solution of degree below their total degree, hence below m (for total zero use f=0). This product cell therefore contains a generated rank point, and that point is in \(S_m\) whenever the cell lies wholly in the true product. In particular \(S_{\sum k_i}=P\).

Every contiguous rank interval of length L≥1 contains an aligned base-b block of length at least \(L/(2b)\): choose the largest power \(b^s\) with \(2b^s\le L\) if L≥2, otherwise a singleton. Any interval with that length contains a whole such block. Hence a rank box of ≥r points contains a b-adic product cell of at least \(r/(2b)^d\) padded grid points, corresponding to \(\sum\ell_i\le\log_b((2b)^d\bar N/r)\). Set
\[
 m(r)=\min\{\textstyle\sum k_i,\ \lceil\log_b((2b)^d\bar N/r)\rceil\}.
\]
If the cap is active use the whole P; it is active only when r is bounded by a constant depending on b,d, up to the ceiling adjustment, so the size remains \(O_d(N/r)\). Otherwise the preceding CRT guarantee hits the box. Since m(r) is monotone as r decreases, this is one nested family for all thresholds, and enumerating newly included points at each m gives one purchasing order. The proof is valid for unequal axis sizes and arbitrary very large gaps in each axis.

## 2. A geometric sufficient condition for balls

Fix any nonempty ball trace centered at \(c=(c_1,\ldots,c_d)\), squared radius \(R_b^2\). For each axis let
\[
 e_i=\min_{x\in A_i}(x-c_i)^2,\qquad
 u_i(x)=(x-c_i)^2-e_i\ge0,\qquad T=R_b^2-\sum_i e_i>0.
\]
Define the incremental-distance count \(b_i(t)=\#\{x\in A_i:u_i(x)<t\}\) for t>0. These are counts of contiguous rank intervals. The ball's trace is exactly
\[
       \{(x_1,\ldots,x_d):\ \sum_i u_i(x_i)<T\}.
\]
The use of nearest squared-distance offsets handles balls near the boundary of the coordinate sample, where a naive centered inscribed cube could miss some axis entirely.

The trace size is at most \(\prod_i b_i(T)\). The rank box \(\prod_i\{u_i<T/d\}\) is fully inside the ball and has size \(\prod_i b_i(T/d)\). Therefore if this query has controlled incremental count doubling
\[
 b_i(T)\le D_i b_i(T/d)\quad(1\le i\le d),
\]
it contains a rank box of at least its own mass divided by \(D=\prod_iD_i\). Consequently any family of balls having this property with a common D has a single nested strong net of size \(O_d(\min(N,DN/r))\) at every threshold r (use the rank-box net of threshold \(\max(1,\lceil r/D\rceil)\)). In particular for fixed D it is linear simultaneously on the whole polynomial threshold interval. The condition may be checked just on the ball family being studied. No uniform spacing or diameter hypothesis is imposed beyond the stated count ratios.

The same logic gives a linear net whenever every qualifying ball has *some* large contained rank box; the maximum such box can be shifted and need not be the particular centered incremental box constructed above.

## 3. The exact worst possible contained-box deficit for a single ball

For a ball trace B on a complete product let
\[
                 M(B)=\max\{|J|:J\subseteq B,\ J\text{ a rank box}\}.
\]
If B is nonempty, M(B)≥1. Independently of the spacings,
\[
                 |B|\le M(B)(1+\ln M(B))^{d-1}.
\tag{1}
\]
Indeed order each coordinate axis by nondecreasing squared distance to the ball center, breaking ties consistently on one side first. The first k in this order are a contiguous interval of the usual coordinate rank order: each step appends one of the two nearest remaining endpoints of the expanding centered interval. If a hit has distance-rank tuple \((j_1,\ldots,j_d)\), every tuple of coordinate ranks at most these is also a hit because the costs are nondecreasing. This gives a rank box of exactly \(\prod_i j_i\) points contained in the ball. Thus every hit obeys \(\prod_i j_i\le M(B)\). The number of positive integer d-tuples with product at most M is at most \(M(1+\ln M)^{d-1}\): fix the first \(d-1\) entries, bound the last by \(M/\prod j_i\), and extend each first index sum to \([1,M]\), whose harmonic sum is at most \(1+\ln M\). This proves (1). Ties do not change the argument or require any metric margin.

For d=3 the logarithm squared in (1) cannot be replaced by a smaller asymptotic factor, even on a rational complete product of logarithmic coordinate bit height. For an integer M≥2 take
\[
     A_M=\{x_1,\ldots,x_M\},\quad x_i\ge0,\quad
                      |x_i^2-\ln i|<1/(50M).
\]
These can be chosen distinct rational numbers of \(O(\log M)\) numerator and denominator bit height. For example take a common grid denominator of order \(M^2\) and round each positive square root downward, with an absolute constant large enough. The exact spacing between adjacent square roots is
\[
   \sqrt{\ln(i+1)}-\sqrt{\ln i}
   =\frac{\ln(1+1/i)}{\sqrt{\ln(i+1)}+\sqrt{\ln i}}
   \ge \frac{1}{2M\sqrt{\ln M}},
\]
where the lower harmonic logarithm bound follows from \(\ln(1+1/i)\ge1/(i+1)\). The rational grid spacing is much smaller, so rounded coordinates remain strictly distinct; x_1=0 is allowed. The squared errors are bounded by twice the maximal square root times the rounding size. Choose a rational squared radius \(\rho^2\) within \(1/(50M)\) of \(\ln(M+1/2)\), also using \(O(\log M)\) bits.

On the actual product \(P=A_M^3\), the open ball centered at zero of radius \(\rho>0\) has exactly the strict hit set
\[
             B_M=\{(x_i,x_j,x_k):ijk\le M\}.
\tag{2}
\]
Indeed the gaps from \(\ln(M+1/2)\) to \(\ln M\) and \(\ln(M+1)\) are respectively at least \(1/(3M)\) and \(1/(4M)\), using \(\ln(1+x)\ge x/(1+x)\). The four rational approximation errors total below \(4/(50M)\), far smaller. Thus all power signs are strict and eq. (2) is a genuine Euclidean ball trace.

Any rank box inside \(B_M\) has largest coordinate indices (i,j,k) in its corner, whose product is at most M, so its own side-length product is ≤ijk≤M. The rank box of size M along the first axis at the two first other ranks is contained in \(B_M\). Hence \(M(B_M)=M\) exactly. On the other hand the elementary divisor sum satisfies
\[
 |B_M|=\sum_{i\le M}\sum_{j\le M/i}\left\lfloor\frac{M}{ij}\right\rfloor
             =\tfrac12 M(\ln M)^2+O(M\ln M).
\tag{3}
\]
The total floor error is at most \(\sum_{i\le M}\lfloor M/i\rfloor=O(M\ln M)\). Summing the inner harmonic sum \(\ln(M/i)+O(1)\), and comparing the decreasing function \(\ln(M/x)/x\) to its integral, gives (3).

Thus the box deficit is \((1/2+o(1))(\ln M)^2\), and \(|B_M|\) itself lies inside the fixed polynomial threshold window of the N=M³-site stock for large M. In particular a scheme that tries to hit every ball merely by first finding an inscribed rank box containing a constant fraction of its hits cannot work on arbitrary nonuniform Cartesian products, even at logarithmic input precision. The same single-ball divisor construction in dimension d gives the familiar \(\Theta_d((\ln M)^{d-1})\) deficit by the elementary iterated harmonic count.

## Scope

This establishes a **positive** all-threshold linear nested net theorem for complete products with bounded incremental count-doubling and a **sharp obstruction to a box-reduction strategy** for arbitrary nonuniform products. Equation (2) is one genuine ball trace, not a family of independently movable traces with large transversal. It does not prove any superlinear epsilon-net lower bound for the full product \(A_M^3\), and it is not a solution of the free C1 full-window question. It isolates a concrete geometric reason why the largest-box method alone cannot settle that problem, rather than treating an arbitrary monotone ideal as if it were automatically a Euclidean ball.

### A concrete sufficient condition: globally bounded gap ratio

If a nontrivial coordinate list has consecutive gaps between a positive a and \(b\ge a\), its incremental count doubling above is bounded by \(6d\,b/a\) uniformly over all centers, including centers outside its convex hull. This verifies the hypothesis of Section 2 for unequal, nonuniform but quasiuniform Cartesian axes.

Indeed write \(\rho=\sqrt{e_i+T}\), \(\rho'=\sqrt{e_i+T/d}\), \(d_0=\sqrt{e_i}\), \(\Delta=\rho-d_0\), \(\Delta'=\rho'-d_0\). Then
\[
 \Delta'=\frac{T/d}{\rho'+d_0}\ge \Delta/d.
\]
Because there are no coordinate sites with \(|x-c_i|<d_0\), the outer count is at most \(\min(n_i,2+2\Delta/a)\): there are only two strips of length Delta, one on each side, possibly one empty. The inner count is at least \(\min(n_i,\max(1,\Delta'/(2b)))\). If the center lies beyond an endpoint, follow from that nearest endpoint toward the first nonadmitted site if any; its distance increment is at least \(\Delta'\) and is at most the number of admitted-side gaps times b. If the center is inside the coordinate span and a site remains nonadmitted, on that side the first site lies within b of the center (allow the center itself when it is a site). The first nonadmitted site's distance is therefore at most \(b(1+\text{inner count})\) and at least \(d_0+\Delta'\), so inner count ≥\(\Delta'/b-1\); together with the always admitted nearest site this gives the stated bound. If every site is admitted the bound is trivial. For \(\Delta<2bd\), the outer count divided by the inner is at most \(2+4bd/a\le6bd/a\). For \(\Delta\ge2bd\), either the entire axis is inner-admitted or its inner count is at least \(\Delta/(2bd)\) and outer is at most \(3\Delta/a\), giving the same ratio. A singleton axis has ratio one.

The counting is unchanged for strict outer and inner inequalities: first nonadmitted distances may equal the radius, which is the weak inequality used above. Thus Section 2 applies rigorously to this explicit spacing class.

## 4. Fixed compact atomless product laws: nested box nets and the same sharp method obstruction

There are natural probability-measure analogues of both halves of this result. They are relevant to the fixed-law version of C1 but do not decide the ball-net question for every such law.

### 4.1 Nested coordinate-box nets for any compact product of atomless marginals

Let \(\mu=\bigotimes_{i=1}^d\mu_i\), where the \(\mu_i\) are compactly supported atomless one-dimensional probability measures. Use their generalized quantile maps
\[
              G_i(u)=\inf\{x:F_i(x)\ge u\},\qquad 0<u<1.
\]
They take values in the marginal support and push Lebesgue measure to \(\mu_i\). The inverse image of any coordinate interval under a nondecreasing quantile map is an interval, with length equal to the marginal mass (irrespective of which endpoints are open).

Use the same polynomial CRT construction of Section 1, now with **infinitely many Taylor digits** in each axis (zero beyond the polynomial's degree), and add digitwise modulo b a fixed infinite shift having infinitely many nonzero and infinitely many nonmaximal digits, for example a 0,1 alternating tail. This shift is chosen once per axis and independent of m. Prescribing leading digits of a shifted coordinate is equivalent to prescribing the corresponding unshifted Taylor coefficients; the CRT property is unchanged. The resulting real quantile coordinates are in (0,1), never at base-b elementary boundaries, and the polynomial index sets and their images are nested as m increases.

In any ordinary quantile interval of length \(\ell>0\), an aligned b-adic elementary interval of length at least \(\ell/(4b)\) has its elementary interior inside the quantile interval (choose a power at most \(\ell/4\), then align away from both endpoints). Thus any product coordinate box of mass ≥ε contains in its quantile preimage a product b-adic interval of volume ≥\(\epsilon/(4b)^d\); any elementary boundary ambiguity is avoided by the shifted digits. At \(m=\lceil\log_b((4b)^d/\epsilon)\rceil\) a polynomial index realizes a point in it. Mapping coordinatewise by G gives one support point of the original coordinate box. Consequently a single nested sequence of support marks, taking images at successive m and omitting repetitions, hits every coordinate box of mass ≥ε with \(O_d(1/\epsilon)\) marks. No marginal densities or interval support assumptions are required.

For an actual ball, use the squared-distance offsets from the nearest marginal support points exactly as in Section 2. The outer marginal masses and the incremental masses at \(T/d\) give the same product inequalities by independence. If their ratio product is uniformly at most D on a family of balls of positive mass, these balls have a nested support-point net of size \(O_d(D/\epsilon)\) at all mass thresholds. In particular this applies to a fixed product law with uniform incremental radial-mass doubling. It is not a claim of that doubling property for arbitrary irregular marginals.

### 4.2 One atomless product law with box deficit growing as a squared logarithm

The rational examples of Section 3 can be made to occur at infinitely many mass scales of a **single compact atomless product law**. Let \(M_k=2^{2^k}\), \(\omega_k=2^{-k}\), \(k\ge1\). At step k, use the actual finite rational coordinate list \(A_{M_k}\), and its strict hyperbolic-cross ball trace (2). Around each of its \(M_k\) coordinate sites choose a small disjoint closed interval of positive length, replacing it with the normalized uniform nonatomic measure there. Because all finite original ball powers are nonzero, the intervals can be chosen sufficiently short that every product of three such intervals is entirely inside or entirely outside the corresponding open ball according to its original \(ijk\le M_k\) sign. For example take the minimum of all strict power margins and use uniform continuity of the squared norm over the finite bounded stock; positive separation of the coordinates ensures intervals remain disjoint. Rational endpoints can be chosen. This is a statement about the whole subinterval product, not its center only.

Translate and scale this finite decorated marginal stock and its ball together in the three coordinates: put the one-dimensional component inside a tiny cell around \(2^{-k}\), and use the same scale and translation in all axes. Ensure also that each coordinate projection of its entire decorated ball is contained in that same cell. For instance use disjoint cells of radii \(2^{-k-3}\); finite scale reduction always suffices. Distinct steps have disjoint cells. Let \(\mu_1\) be the probability measure obtained by giving step k total mass \(\omega_k\), equally distributed among its \(M_k\) uniform tiny intervals. This is an atomless marginal with compact support (including the possible accumulation at zero, which has zero mass). Put \(\mu=\mu_1^3\).

Let \(B_k\) be the isolated real ball supplied by step k. If any coordinate comes from a different step, it is outside that ball's coordinate projection and therefore misses. Within component k, the triple-interval product signs are exactly those proved in (2). Hence
\[
 \epsilon_k:=\mu(B_k)=
       \omega_k^3\,\frac{D_3(M_k)}{M_k^3},\qquad
 D_3(M)=\sum_{i\le M}\sum_{j\le M/i}\lfloor M/(ij)\rfloor .
\]
The largest measure of a product coordinate box whose support trace is wholly contained in \(B_k\) is exactly \(\omega_k^3/M_k^2\). For the upper bound, a positive-mass such box cannot take positive measure from any other step in any coordinate, since its Cartesian support product would then contain a point missing \(B_k\). In each axis let \(j_i\) be the largest index of a step-k interval contributing positive measure to this coordinate interval. Its marginal mass is at most \(\omega_k j_i/M_k\). The product support intersects the triple of chosen intervals, so its sign must be a hit and \(j_1j_2j_3\le M_k\). Multiply the three caps on marginal mass. For equality take all \(M_k\) step intervals in the first axis and just the first interval in each of the other axes. All their interval products are strict hits, by (2), and no foreign step lies between intervals of this component's disjoint cell.

It follows that the deficit ratio for this ball is
\[
 \frac{\mu(B_k)}{\max\{\mu(J):J\text{ coordinate box},\ J\cap\operatorname{supp}\mu
                         \subseteq B_k\}}
     =D_3(M_k)/M_k\sim\tfrac12(\ln M_k)^2.
\]
Moreover \(\ln(1/\epsilon_k)=2\ln M_k+3\ln(1/\omega_k)-2\ln\ln M_k+O(1)
=(2+o(1))\ln M_k\), so this deficit grows as \((1/8+o(1))\ln^2(1/\epsilon_k)\) along one sequence of mass thresholds on one fixed compact atomless product law.

This is an actual fixed-law geometric obstruction to inscribed-coordinate-box reductions. It still does not construct a fixed law whose ball transversals need even one extra logarithm; a single ball at each threshold can always be hit by one support mark. The product law here is intentionally irregular, unlike the uniformly doubling hypotheses of Section 4.1.

## 5. Independent exact controls

`replay.js` / `results.json` verify the finite product results. On four unequal padded rank grids, 559 CRT prefix-size configurations cover 156,889 literal prefix patterns; 949 nested membership checks, 3,451,080 exact rank-box counts and four complete-grid saturation tests pass. For 2,880 actual Euclidean ball parameters on nonuniform bounded-gap products, 2,391 nonempty traces give 564,408 exact incremental-cost sign classifications, 183,015 contained incremental-box point checks, 2,391 mass inequalities and 7,173 marginal doubling controls (maximum observed count ratio six). A separate rigorous quasiuniform proof above, not these finite values, supplies the general bound.

The rational log/square-root construction uses exact atanh-series logarithm brackets and integer square roots, with 451 accuracy checks, 437 strict neighboring rank-coordinate checks, and 9,474,624 true rational ball-power signs across M=4,8,16,32,64,128,192. The largest actual stock contains 7,077,888 Cartesian sites using at most 30 input/radius bits: its genuine ball has 3,527 hits, largest contained rank box 192, deficit 3527/192. All 6,829 hit rank products and divisor counts are checked exactly.

`law_replay.js` / `law_results.json` independently verify the nonatomic construction on five finite steps (M=4..64) by whole-interval extrema, not merely their centers: 299,584 complete product-interval strict ball signs, 1,257 entirely hit cubes, 119 interval-disjointness checks, 496 entire foreign-component projection exclusions and five exact mass/box-deficit identities. The same code uses the fixed alternating infinite digital shift, verifying 495 prefix-cell configurations / 542,511 actual shifted patterns, 29,523 non-boundary quantile coordinate checks, 3,280 exact nesting identities and 827 arbitrary open quantile-box hits. The infinite fixed-law statement follows from the summable isolated mixture construction, not a finite simulation of an infinite measure. All these controls use exact rational or integer arithmetic with exact divisor assertions.
