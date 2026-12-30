# Quasiuniform parameter samples on arbitrary bounded-format curves have a sublogarithmic common-stock net upper bound

The main sharp support theorem treats parallel lines and coaxial circles, and our concurrent-line theorem treats arbitrary directions sharing one point. The ordinary net problem on arbitrary nonparallel, nonconcurrent carriers cannot use a universal linear shallow-trace count (two skew lines have all cross-pairs). Here is a different upper bound, based on sampling interval grids on carriers at several thresholds. It applies even to arbitrary orientations, arbitrary positions, and arbitrary bounded-format semialgebraic parameter curves, without any coordinate bit condition or common spacing magnitude across lines.

## 1. The theorem

Let \(P=P_1\sqcup\cdots\sqcup P_g\) be an assigned partition of N distinct sites. Each part has an injective continuous bounded-format semialgebraic parametrization \(\gamma_i:I_i\to\R^3\), where \(I_i\) is an interval, and its distinct site parameters are ordered increasingly. The format of these parametrizations is uniformly fixed and admits a uniform constant D≥1 for the number of connected intervals/points in the preimage of any actual open ball on \(I_i\). Such a D follows from fixed-format semialgebraicity; in particular for bounded-degree polynomial or rational parametrizations it is a constant depending only on the degree. We do not require equal curve lengths or that carriers are disjoint geometrically.

Assume that on each assigned carrier the positive consecutive parameter gaps lie in \([a_i,b_i]\), with \(a_i>0,\ b_i/a_i\le A\) for a common A≥1. The absolute gap magnitudes \(a_i,b_i\) may differ arbitrarily between carriers and may depend on N. Empty and singleton assigned parts cause no problem. Put \(R=N/r\). For every integer threshold
\[
                              r\ge16ADg,\qquad r\le N ,
\]
there is a strong net for all actual balls of size
\[
                             \boxed{\quad
                              O\!\left(AD\,R\,\ln^2(2+g)\right)
                              \quad}
\tag{1}
\]
where the implied constant depends only on the uniform parametrization format. No line/circle position, angle, center/radius bound, or precision hypothesis appears in (1). Use the minimum with the ordinary \(O(R\ln(2+R))\) ball VC net and the trivial full stock if those are smaller.

Moreover one can choose compatible **nested** nets over the entire above-threshold range, with the same order of cost (up to an absolute constant): take a doubling sequence of thresholds, construct each net independently, and accumulate the higher-threshold nets into each lower-threshold one.

For C1, if along a polynomial window \([N^a,N^b]\), \(0<a<b<1\), the support parameters satisfy \(ADg=o(N^a)\) and \(AD\ln^2(2+g)=o(\ln N)\), then the ordinary (freshly rechoosable) ball strong-net sizes on that same stock are \(o(R\ln R)\) throughout the whole window. In particular for g polylogarithmic and bounded parameter gap ratio A and bounded format, this carrier mechanism cannot achieve C1's full logarithm. This is not a resolution on arbitrary free-3D stocks or arbitrarily nonuniform parameter sequences.

The theorem covers:
- any arbitrary straight-line carriers with per-line quasiuniform scalar spacings (no common spacing scale or direction constraint);
- arbitrary circles and circular arcs with quasiuniform angular spacings, after splitting into a constant number of rational parameter charts of bounded distortion of the angular coordinate;
- arbitrary fixed-degree injective polynomial or rational arcs with quasiuniform parameter spacings and bounded-format domain descriptions, with a constant D depending on their degree.

The spacing condition is in the chosen parameter, not necessarily physical arc-length. No upper/lower derivative bound of the carrier curve is needed.

## 2. A physical parameter interval guarantees a hit of a periodic label grid

Write n_i for the number of assigned labels on carrier i. Consider the finite interval from its first to its last site parameter; if n_i≤1, its length is zero (the singleton case cannot qualify for any of the positive-length tests below). An interval contained in this parameter span of length L contains at least \(L/b_i-1\) assigned labels, since every consecutive gap is at most b_i, including the two possibly truncated outer gaps. Conversely any contiguous block of k' assigned labels has parameter span at least \((k'-1)a_i\).

For a dyadic integer threshold k to be specified, define the carrier predicate
\[
   H_k(B)=\{i:\ \text{there exists a closed parameter interval of length }
                  \ge k a_i/(2D)
                  \text{ within the stock span of carrier i, wholly hit by } B\}.
\tag{2}
\]
Here B denotes an actual open ball in R³. A closed interval is allowed inside its open preimage if every point of that interval is strict hit. This condition is semialgebraic in the four real query parameters (three center coordinates and positive squared radius), with format bounded uniformly over carrier i and k: existentially choose the two endpoints of the interval, quantify that all intervening parameter values map inside the ball, and apply fixed-dimension quantifier elimination to the uniformly bounded graph format of \(\gamma_i\). Equivalently short polynomial/rational parameter curves permit a direct univariate sign-component test. Carrier coefficients, threshold lengths and stock span endpoints are merely fixed real constants in each predicate.

For \(k\ge4AD\), if i belongs to (2), that interval contains at least
\[
                \frac{k}{2DA}-1\ \ge\ \frac{k}{4DA}
\]
assigned labels. Choose the deterministic periodic subset of the labels on this carrier consisting of those with indices divisible by
\[
                          L_k=\left\lfloor\frac{k}{4AD}\right\rfloor
                                      \ge1.
\tag{3}
\]
Every contiguous block of at least \(L_k\) assigned labels contains such a selected label. Thus if i∈H_k(B), the periodic subset (3) hits B. Its size is at most \(n_i/L_k=O(AD n_i/k)\). It may be empty if n_i<L_k, but then the predicate cannot hold.

Conversely if an actual ball hits at least k≥4AD labels on carrier i, since its preimage is a union of at most D connected intervals/points, some component contains at least k/D assigned labels. They span a closed parameter interval in that actual hit component of length at least \((k/D-1)a_i\ge k a_i/(2D)\), so i∈H_k(B). Any ties at ball boundaries are genuine misses (open ball) and do not reduce this implication: the first and last strict-hit label parameters are themselves included and the component between them is included.

## 3. Every heavy ball has large dyadic weighted support count

Let \(\mathcal K\) consist of all powers of two between \(r/(4g)\) and r, inclusive. Its size L is at most \(O(\ln(2+g))\). Every such k satisfies k≥4AD under the theorem's threshold condition.

Given an arbitrary actual ball B with at least r assigned hits in total, set \(h_i=\min\{r,|P_i\cap B|\}\). Then \(\sum_i h_i\ge r\). Ignore the h_i strictly below r/(2g); their total is smaller than r/2. For every other carrier choose the largest power of two \(k_i\le h_i\). Then \(k_i\ge h_i/2\ge r/(4g)\), so \(k_i\in\mathcal K\), and by Section 2 this i belongs to \(H_{k_i}(B)\). Therefore
\[
                          \sum_{k\in\mathcal K} k|H_k(B)|
                                      \ge r/4 .
\tag{4}
\]
The sum may count a carrier at multiple scales. Keeping this sum, rather than pigeonholing an individual scale, saves a full logarithmic factor in the final net size.

## 4. Random carrier/scale choices and a union bound depending on g rather than N

Independently for each pair \((i,k)\), \(1\le i\le g,\ k\in\mathcal K\), choose the entire periodic label subset (3) on carrier i with probability
\[
                            p_k=\min\{1,\Lambda k/r\},
                   \qquad \Lambda=c_0\ln(2+g),
\tag{5}
\]
where c_0 is a sufficiently large constant depending only on the fixed format. The random net is the union of all chosen subsets, so its expected size is at most
\[
 \sum_{i,k}p_k\, O(ADn_i/k)
       \le O(AD N\Lambda L/r)
       = O(AD R\ln^2(2+g)).
\tag{6}
\]
If a heavy ball has any qualifying (i,k) pair of selection probability one, it is hit deterministically by Section 2. Otherwise the probability it misses *all* its qualifying pairs is
\[
        \prod_{k\in\mathcal K}(1-p_k)^{|H_k(B)|}
                         \le \exp\!\left(-\frac{\Lambda}{r}
                                          \sum_k k|H_k(B)|\right)
                         \le e^{-\Lambda/4},
\tag{7}
\]
using (4). Choosing a qualifying pair is sufficient to hit B; the random net may of course hit B in other ways as well.

Crucially, whether a chosen set of pairs is qualifying depends only on the complete tuple \((H_k(B))_{k\in\mathcal K}\), not the detailed N-label trace. All O(gL) predicates (2), after fixed-format quantifier elimination, are Boolean combinations of O(gL) real polynomials of uniformly bounded degree in the same four query variables. The elementary Milnor–Thom/Warren sign-pattern bound (counting equality patterns too) bounds their number of different simultaneous truth vectors by \(O((gL+1)^{C_0})\), for a format-dependent absolute exponent C_0. In particular the number of tuples realized by any heavy ball has this bound. Each such tuple satisfies (4). Choosing c_0 large enough in (5) makes the union bound
\[
                      O((gL+1)^{C_0})\,e^{-\Lambda/4}<1/4,
\]
for all g≥1, because \(L=O(\ln(2+g))\). Thus with probability at least 3/4 every heavy ball is hit by at least one qualifying selected periodic subset. This handles uncountably many centers/radii without an N-dependent union bound.

By Markov's inequality, with probability at least 3/4 the union size is at most four times (6). These events intersect with positive probability, proving the existence of (1). It is a strong net: every selected label belongs to the original stock.

## 5. Compatible thresholds and limitations

Let \(r_0=\lceil16ADg\rceil\) and take the integer doubling thresholds \(r_0,2r_0,4r_0,\ldots\) up to N. At each threshold construct an independent net of the asserted size. At a lower threshold retain also every label from each higher-threshold net. The resulting total size at a threshold r_j is at most a geometric sum bounded by twice \(O(AD N\ln^2(2+g)/r_j)\). As r decreases these nets are nested. For a nonlisted integer r≥r_0 use the largest listed threshold ≤r, which is within a factor of two of r. This yields compatible simultaneous strong nets, not just one separate existence theorem. It does not assert optimal nesting or solve the free-stock C1/C3 questions.

The proof specifically needs a bounded parameter gap ratio per carrier. Removing that assumption would invalidate the step from physical parameter interval length to a count of assigned labels. The scale-diversity pair-cover results for arbitrary straight lines give a different sparse-incidence consequence without this assumption, but they do not by themselves prove an ordinary size upper bound like (1). We also do not claim (1) is sharp in g: for parallel, concurrent, or coaxial supports the known sharp bounds are \(O(R\ln(2+g))\), one logarithm better. The purpose here is a robust subfull-logarithm restriction on arbitrary one-dimensional geometric carriers, including curved ones.
