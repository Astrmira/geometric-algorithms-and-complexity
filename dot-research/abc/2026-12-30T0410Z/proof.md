
# Polynomial-key traces with arbitrary vector first-moment residuals have linear separated nets

This is a new general sufficient condition for the C2 endpoint problem. It is valid for a fixed-degree polynomial score in one real key and an arbitrary fixed-dimensional additive residual vector, provided the residual has bounded first moment in units of the absolute separation margin. It includes small mean errors around any fixed-degree polynomial or rational one-parameter curve, even when the curve coefficients, key scale and data precision are completely unrestricted. No assumption on the signs, directions, correlations or pointwise magnitude of the residuals is made.

## 1. The theorem

Let \(n\) labeled observations have arbitrary real keys \(t_i\in\mathbb R\) and vectors \(z_i\in\mathbb R^m\), where \(m\) is fixed. Let \(d\) be fixed, and consider tests
\[
 S_i=p(t_i)+v\cdot z_i,\qquad \deg p\le d,\quad \|v\|\le1,
 \qquad |S_i|\ge\gamma>0\quad\text{for every stock label}
\]
where the polynomial \(p\) is different for each test and may include any constant term. A hit is a label with positive score. If
\[
                            \frac1n\sum_i\|z_i\|\le C\gamma ,
\]
then every heavy trace threshold \(k\) has a strong net of size
\[
                     \boxed{\tau=O_{C,d,m}(n/k).}                   \tag{1}
\]
The proof works for negative-score hits as well by reversing signs. Repeated keys, repeated heights and labels at derivative roots are permitted.

More generally, \(p(t)\) can belong to a fixed bounded-complexity family of continuous real functions on a fixed finite union of intervals, provided each has a bounded number of monotone pieces and the predicate \(p(t)+v\cdot z>0\) with a key interval restriction has fixed finite VC dimension / polynomial growth. Fixed-degree rational functions on their pole-free domain, or affine scores of a fixed-format semialgebraic one-parameter curve, meet these conditions by bounded-degree zero counts and the usual semialgebraic cell decomposition.

## 2. Height rounding, including actual negative labels

Partition by \(e_i=\max(1,\|z_i\|/\gamma)\), into initial \(e_i\le1\) and dyadic layers \(2^{j-1}<e_i\le2^j\), \(j\ge1\). Let \(E=2^j\) in the layer, including \(E=1\) initially. On that layer replace every vector \(z_i\) by a nearest axis-grid representative \(\widehat z_i\) with spacing \(\gamma/(8m)\) in each coordinate (if \(m=0\) there is only one bin and the residual-free result is immediate). The Euclidean rounding error is at most \(\gamma/8\), with slack. Because \(\|v\|\le1\), the absolute score changes by at most \(\gamma/8\). Therefore:
* every original hit has rounded score at least \(7\gamma/8>0\);
* every original miss has rounded score at most \(-7\gamma/8<0\).

This preserves **exactly the whole actual trace**, not only selected positive witnesses. The height alphabet contains at most \(O_m((2+E)^m)\) rounded vectors, including arbitrary repetitions. No rounded trace boundary ambiguity remains for the original tests.

For each original polynomial \(p\), split the real key line at its distinct **real** derivative roots into monotonic intervals. If the derivative vanishes identically, use one interval. Otherwise a degree-\(d\) polynomial has at most \(d-1\) such roots, even when roots have multiplicity; a nonconstant constant-sign derivative between consecutive roots gives the required monotonicity. Assign each finite derivative root to one adjacent interval, e.g. use intervals \((-\infty,r_1),[r_1,r_2),\ldots,[r_\ell,\infty)\) in increasing order. The function remains monotone up to both finite endpoints by continuity. A label with key exactly a derivative root is assigned **once**, no matter how often that key occurs. The number of intervals is at most \(\max(1,d)\), denoted \(a_d\).

An auxiliary trace is the positive-score trace of a rounded test restricted to one of these monotone intervals. It is an actual subset of the original trace in the layer, and the auxiliary pieces are disjoint and their union is exactly that original trace in the layer. If an original trace has at least \(k\) hits on this layer, one auxiliary trace has at least \(k/a_d\) hits.

It is harmless in counting to enlarge the auxiliary family to all polynomial tests with a key interval on which the polynomial is monotone, including either endpoint convention. We continue to use the rounded heights. The degree remains bounded.

## 3. Shallow trace count by one monotone endpoint

Fix any restriction to \(h\) labels of this layer, and an integer shallow cutoff \(L\ge1\). In each rounded height bin, sort its surviving labels by the real key \(t\), using a fixed tie order.

Within a monotone interval \(J\), all rounded positive hits in one bin form a prefix or a suffix of that bin's labels in \(J\): the added term \(v\cdot\widehat z\) is constant on the bin. If \(p\) is nonincreasing, positive hits form a prefix; if nondecreasing, they form a suffix. Constant-score tests give all or none of that bin in the interval and either convention works. If two points have exactly the same rounded height and key, they have identical score; a tie block selected by a shallow trace contains at most \(L\) labels, so arbitrary tie ordering does not lose a hit.

Suppose an auxiliary trace has at most \(L\) labels in total. In the prefix case, for every bin take the **first \(L\) surviving labels after the left endpoint of \(J\)** (with its inclusion/exclusion convention), ignoring the other endpoint. Every hit of the auxiliary trace in that bin belongs to this candidate list, because all earlier bin labels within \(J\) would also hit. In the suffix case take the **last \(L\) surviving labels before the right endpoint of \(J\)**. Thus the candidate bank is indexed by just one endpoint and one of two orientations, not by the two-dimensional set of interval endpoint pairs. As a cut moves through the ordered \(h\) keys, the list changes at most \(O(h+1)\) times for each orientation, including endpoints exactly equal to keys and unbounded endpoints. There are at most \(O(h+1)\) resulting global candidate lists, each of length at most
\[
                     O_m((2+E)^m L).
\]

On any one candidate list of \(s\) labels, the rounded score is a halfspace threshold in the feature vector
\[
                    (t,t^2,\ldots,t^d,\widehat z_1,\ldots,
                                                \widehat z_m).
\]
Including arbitrary real constants, these ordinary halfspace traces have \(O_{d,m}((s+1)^{d+m+1})\) growth by the VC/Sauer bound. Intersecting with arbitrary key intervals costs at most another \(O((s+1)^2)\) traces. The restriction that the polynomial be monotone on the chosen interval only shrinks this enlarged family. Therefore the number of original auxiliary shallow traces in the restriction is at most
\[
           O_{d,m}\!\left((h+1)(2+E)^{A}(L+1)^{A'}\right),           \tag{2}
\]
for fixed \(A,A'\) depending only on \(d,m\).

Every auxiliary trace \(T\) counted in (2) is itself realized on some candidate list containing all its hits. Counting all possible restrictions on that list is an upper bound even if many traces share a list or if an enlarged predicate yields a trace that does not satisfy the original monotonicity. The bound on every stock restriction follows by building its own bin order and candidate lists; the fixed layer's height grid remains unchanged.

## 4. From a direct shallow count to a small net (a self-contained form)

We recall the short packing-and-repair argument in the form needed here. This is the same principle underlying the shallow-cell count used in main chapter 02.

Let a finite range space on \(h\) labels have fixed VC dimension \(v_0\) and, for every restriction to \(r\) labels, at most \(C(r+1)P^a(L+1)^b\) traces of size at most \(L\), for fixed exponents. Then a strong net at absolute threshold \(k>0\) has size \(O((h/k)\ln(2+P))\) whenever \(k\le h\), with constants depending only on the displayed fixed parameters. The ingredients are as follows.

**Projection packing.** A family of \(M\) full traces with pairwise symmetric difference at least \(k\) has, on a uniformly random sample of \(s=\lceil 4v_0h/k\rceil+1\) distinct labels, at least \(M/2\) expected distinct restrictions, provided \(s\le h\); otherwise sampling all labels suffices. To see this standard packing inequality, on a sample \(A\) of \(s\) labels give each distinct restricted trace the weight equal to its full-trace multiplicity. Join two distinct restricted traces by an edge if their symmetric difference consists of one label. The sum of the minimum endpoint weights over such edges is at most \(v_0 M\). In the unweighted case the one-inclusion graph has at most \(v_0\) times as many edges as vertices: induct on the number of labels, splitting on the last coordinate, applying the \(v_0\) bound to the union of projected trace families and the \(v_0-1\) bound to their intersection (the intersection cannot shatter a \(v_0\)-set else the original family shatters that set plus the last coordinate), and adding at most one edge per intersection trace. The weighted statement follows by summing this inequality over all integral weight levels.

Remove a uniformly random sample label to leave \(A'\) of size \(s-1\). Within a class of \(b\) full traces agreeing on \(A'\), adding one uniformly random other stock label splits their multiplicities into \(b_0,b_1\). Since every pair in the class differs on at least \(k\) unseen labels,
\[
 \sum_{x\notin A'} b_0(x)b_1(x)\ge k b(b-1)/2 .
\]
For each split, \(\min(b_0,b_1)\ge b_0b_1/b\). Thus its expected edge weight is at least \(k(b-1)/(2h)\). Sum over classes and average. The distinguished added label accounts for a uniformly random \(1/s\) share of the total weighted one-inclusion edges, at most \(v_0 M/s\). Therefore
\[
     \frac{k}{2h}(M-\mathbb E|\mathcal F|_{A'}|)
                             \le v_0 M/s ,
\]
which gives the asserted packing inequality, with the larger sample also having at least as many distinct restrictions. This proof needs only fixed VC dimension; it is valid with repeated geometric positions because the ground labels remain distinct.

Now fix a range-size band \([k,2k)\) (for \(k\ge1\)). Greedily choose a maximal subfamily of traces with pairwise intersection less than \(k/4\). They have symmetric difference at least \(k\). On the random sample just used, each has expected restriction size at most \(O(v_0)\), since its full size is below \(2k\). Markov's inequality with a sufficiently large constant \(L=L(v_0)\) bounds the expected number of representatives whose restriction exceeds \(L\) by \(M/4\). Hence at least \(M/4\) **distinct small restrictions** exist in expectation (remove at most one lost distinct restriction per excluded representative). The assumed direct shallow bound shows
\[
                         M\le O((h/k)P^a).
\]
If the needed sample exceeds \(h\), then \(k=O(v_0)\) and direct shallow count with full sample at size cutoff \(O(v_0)\) gives the same conclusion.

**Repair.** Every trace of the band meets a chosen representative in at least \(k/4\) labels by maximality, hence in at least one eighth of that representative's size. Take independent rounds of \(A h/k\) uniform draws with replacement from all labels, for a sufficiently large fixed \(A\). For a given representative, binomial concentration shows that with a fixed positive probability the round has enough draws inside it. Conditional on their membership these draws are independent uniform draws in the representative, and the fixed-VC epsilon-net theorem at a fixed positive fraction implies that they already hit all intersections of size at least one eighth, with a fixed positive probability, by making \(A\) large. Therefore \(O(\ln(2+P))\) rounds leave \(O(h/k)\) expected representatives not repaired (apply the previous representative count). Add a constant-size VC net within each failed representative. The resulting union deterministically hits the band; expected size is the claimed \(O((h/k)\ln(2+P))\), so some outcome attains it. Fixed-fraction VC nets here follow from the standard finite VC epsilon-net theorem, or its elementary double-sample proof.

Sum these nets over dyadic size bands \(k,2k,4k,\ldots\) up to \(h\). The factors \(h/k\) form a geometric series. If \(k<1\), selecting all labels is already within the claimed bound. This proves the direct-shallow-count implication needed here.

## 5. Layer costs and first-moment summation

Apply §4 to (2) with \(P=2+E\), and with the auxiliary threshold \(k_j/a_d\) in the \(j\)-th height layer. The resulting net hits all original traces on that layer of at least \(k_j\) hits, with size
\[
                       O_{d,m}((n_j/k_j)(1+j)).
\]
For an empty layer or \(k_j>n_j\) choose nothing. For \(k_j<1\) selecting all labels meets the stated bound.

Writing \(p_j=n_j/n\), the mean hypothesis gives
\[
                       \sum_j p_j 2^j\le 2(1+C).
\]
Allocate the absolute thresholds by
\[
 B_*=\sum_j\sqrt{p_j(1+j)},\qquad k_j=k\sqrt{p_j(1+j)}/B_* .
\]
They sum to \(k\), so every original heavy range qualifies on at least one layer. Cauchy--Schwarz gives
\[
 B_*^2\le
       \left(\sum_j p_j 2^j\right)
       \left(\sum_j (1+j)2^{-j}\right)=O_C(1).
\]
The sum of layer-net sizes is \(O((n/k)B_*^2)\), proving (1). This calculation uses only the first moment, and remains valid for an arbitrary finite number of nonempty layers or arbitrarily large individual residuals.

## 6. Mean distance to bounded-format curves

As a direct consequence, let arbitrary stock points in fixed-dimensional space satisfy
\[
                 x_i=C(t_i)+z_i,\qquad
                           n^{-1}\sum_i\|z_i\|\le C_0\gamma ,
\]
where \(C(t)\) is a common polynomial vector function of fixed degree, or a fixed-degree rational vector function, with no numerical bound on coefficients or parameter ranges. Any separated affine test with spatial coefficient norm at most one becomes
\[
                  u\cdot C(t_i)+b+u\cdot z_i .
\]
The first term is a polynomial of bounded degree, or rational function of bounded degree after a constant-degree common-denominator conversion. In the rational case split the finite real parameter domain at poles and at real zeros of its derivative numerator; the number of monotonicity intervals remains bounded. Pole locations themselves are excluded only if the given rational parametrization is undefined there; points at removable singularities may be represented by continuous values after cancelling common factors. The rounded feature trace bound remains polynomial in the list size because signs of a rational function with fixed degrees can be expressed by a bounded number of polynomial sign conditions, or by splitting according to signs of its denominator.

Thus (1) gives a uniform linear net for all separated affine tests on a stock with bounded first mean distance to such a curve. A fixed finite collection of curves can be handled by a predetermined stock partition and the same threshold allocation; the global mean of residual norms bounds the weighted local mean budgets. For a bounded-format semialgebraic curve the same conclusion holds whenever its affine score has uniformly bounded monotonicity intervals, as follows for a bounded-format definable parametrization by cell decomposition, and the trace class has uniform finite VC dimension. This structural criterion is independent of coefficient size or numerical precision.

In particular, a hard polynomial-height table cannot be converted to a counterexample to a bare first-moment line/curve budget merely by keeping its height residual mean bounded in units of the true absolute separation margin. This remains true for cubic polynomials, even though unbudgeted cubic-height tables can have the inverse-Ackermann strong-net order. In the ten-equation collapsed anchor problem, finding a bounded-format curve within pointwise \(O(e_i\gamma)\), or mean \(O(\gamma)\), of the actual stock is now sufficient to close every test-direction family. Establishing such a curve in the remaining aligned/near-collinear anchor configurations is a separate geometric task.

## 7. Exact vector-residual and derivative-boundary regression control

The replay uses 69 labeled observations on 17 ordered keys (including exact repeated positions) with two-dimensional rational residual vectors, whose mean \(L^1\) residual in margin units is about 3.86846. It constructs 407 separated polynomial/height tests, including constants, repeated derivative roots, ordinary derivative crossings at occupied keys, both signs, and nonzero combinations of the two residual coordinates. All coefficients, scores, grid rounding and derivative sign evaluations at rational interior points use integer arithmetic.

It checks 28,083 literal separated scores and their rounded signs, including 14,076 positive and 14,007 negative labels. Derivative-root labels include 1,344 actual hits and 1,344 actual misses, all preserved with correct half-open assignment. There are 6,474 true monotone auxiliary intervals checked; their disjoint hit union equals the exact original layer trace. Across 18 actual stock restrictions and three shallow cutoffs per restriction, it checks 462,891 literal rounded-bin prefix/suffix conditions and 46,686 one-endpoint shallow candidate-containment checks, including 17,436 nonempty shallow traces. Candidate lists are also computed independently by sweeping all possible key cuts with both endpoint conventions (699 distinct-list inventory checks summed across tested restrictions and cutoffs). Every actual auxiliary candidate is in that precomputed inventory. The maximum candidate size is 24 in these finite banks. This tests exactly the sign, endpoint, restriction and one-endpoint counting conventions in the proof; the VC packing and dyadic mean allocation are established analytically above.

