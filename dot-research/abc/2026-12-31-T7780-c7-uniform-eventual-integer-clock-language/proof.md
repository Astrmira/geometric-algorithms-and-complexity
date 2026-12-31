# C7 — Eventual geometric-clock language, uniform in length and in all integer skips

Fix \(n\ge2,d\ge1\), let \(D=(d+1)(n-1)\), and put
\[
 K=1+\min\{D!,\lfloor [2(d+1)]^{D/2}\rfloor\}.
\]
Choose any finite increasing integer exponent schedule \(e_0<\cdots<e_{L-1}\). At time \(R^{e_i}\) prescribe any set of strict score comparisons \(f_a>f_b\), where all \(f_a\) must be simultaneous real univariate polynomial scores of degree at most \(d\).

**Uniform high-ratio theorem.** For this schedule and these comparisons either every real \(R\ge K\) admits such a bank, or none does. The cutoff is independent of \(L\), the largest exponent, and all skipped ticks. The same \(K\) works simultaneously for all schedules, but different exponent schedules need not have identical languages. The bound is sufficient, not sharp. In particular a single test at the integer \(K\) determines the entire eventual winner language for that schedule. No assertion is made that this language has a particular extremal length for untested \(n\).

**Exponent-chamber refinement.** For two integer schedules of the same length, if they have the same sign (positive/zero/negative) on each linear form \(b\cdot e\) with integral \(b\), \(\sum b_i=0\), at most \(D\) nonzero entries and \(\|b\|_1\le dD\), their **entire eventual comparison languages agree**. Zero signs matter: ties between monomial weights can cancel the nominal top degree. No genericity is assumed.

## A common finite cutoff without a degree-in-the-input assumption

Translate all exponents by one common integer to make them nonnegative; this scales column \(k\) in each coefficient block by the same positive factor \(R^{k\Delta}\), preserving all comparison systems. Subtract the first score from all scores. A row comparing labels \(a,b\) at \(i\) has the vector \((1,R^{e_i},\ldots,R^{de_i})\) in block \(a\), its negative in block \(b\), omitting the gauge block. Thus there are \(D\) columns.

For every square \(r\)-row minor \(p(R)=\sum c_j R^j\), \(r\le D\), integer coefficients satisfy \(|c_j|\le r!\) by Leibniz. A stronger bound at large ranks uses the **unit circle**, not the huge real sample values. Each row at any complex \(|z|=1\) has Euclidean norm at most \(\sqrt{2(d+1)}\), including after restriction to any columns. Hadamard gives \(|p(z)|\le[2(d+1)]^{r/2}\). Taking the Fourier coefficient of \(p(e^{i\theta})\) on the unit circle bounds each individual \(|c_j|\) by the same number, independently of degree and support gaps. With \(C=K-1\), every coefficient of every minor has absolute value at most \(C\).

If \(m\) is its highest nonzero exponent, \(|c_m|\ge1\), and when \(R\ge C+1\) the sum of the magnitudes of all terms of smaller degree is at most \(C(R^m-1)/(R-1)<R^m\) for \(m>0\). The sign is therefore the leading nonzero coefficient's sign, throughout the entire stated range, including \(R=K\). Constants and identically zero minors cause no exception.

To see that these signs determine actual **joint** feasibility, apply the theorem of alternatives to the homogeneous strict system \(Ax>0\): infeasibility means that a nonzero nonnegative dependence of the comparison rows exists. A support-minimal such dependence has positive entries on its support and rank exactly one less than its support size (otherwise vary the dependence until a coordinate vanishes). Ranks and the signs of the signed maximal cofactors of its restricted matrix determine whether it is a positive dependence. These are precisely minor signs of sizes at most \(D\); full-rank and zero-rank subcases are covered. Thus neither feasibility nor the strict winner language can change beyond the uniform cutoff. This does not merely show pairwise differences have enough roots.

## Why a sparse arrangement controls all eventual clock schedules

Each permutation term of an \(r\)-minor chooses a column degree \(k_h\in[0,d]\) for each selected row \(h\) at observation \(i(h)\); its exponent is \(\sum_h k_h e_{i(h)}\). In one minor, all permutations have the **same total degree sum** \(\sum_h k_h\) of the chosen columns. Differences of two term weights therefore have the form \(b\cdot e\) claimed in the theorem: \(\sum b_i=0\), support at most \(r\), and \(\sum|b_i|\le dr\), including when multiple comparisons use the same sample. On one relative face of the stated arrangement every ordered weight tie class and its ordering are the same. The coefficient for that class is the signed sum of its original terms. It is therefore the same for the two schedules. Search classes in decreasing order until the **first noncancelled** class: every minor's eventual sign agrees, proving the assertion.

For example, a replayed ternary cubic 5-row minor has naive highest matching weight 102, but that entire class cancels; its actual top weight is 99 with coefficient \(-1\). Simply selecting a maximum-weight permutation would be wrong even in this small actual comparison matrix.

For fixed \(n,d\), eventual feasibility can be tested without constructing numbers of size \(K^{\max e_i}\): enumerate row supports of size at most \(D+1\) and the required pivot columns, and enumerate the at most \(D!\) permutation terms of each square minor. Group terms by their integer exponent, computed with additions and comparisons in \(O(\log(2+\max_i |e_i|))\) bits up to fixed factors. Detect rank and positive circuits as above. The elementary resulting bit bound is \(O_{n,d}(M^{D+1}\operatorname{poly}(\log(2+\max_i|e_i|)))\) for \(M\) comparison rows, not a useful variable-\(n\) complexity claim. It works on partial comparisons and on non-consecutive exponent schedules.

## There is no symmetric uniform near-one claim for arbitrary skips

Take the six-letter word \(0102030404321515253545\) from the six-letter geometric-clock package. On consecutive exponents it is feasible for every \(1<R\le11/10\); at ratio at least 3 no six-label word of that length is feasible. For any fixed \(R\) in this interval, integer skips \(e_i=mi\) with \(R^m\ge3\) make the same word impossible. Equivalently, for every proposed universal near-one interval, choose \(m\) large and two ratios in that interval whose \(m\)-th powers lie in the known opposite regimes. Hence there is **no near-one counterpart uniform in the skipped exponents**; the high-ratio theorem is asymmetric in an essential way.

## Replay and scope

Run `node check.mjs`. The 800 actual comparison minors are regenerated from a fixed seed, including singular cases and repeated observation times. An independent determinant permutation sum is compared against fraction-free integer elimination at three large ratios; a separate huge-exponent sparse-face control verifies the lexicographic-leading sums without materializing giant powers. The 2,400 determinant comparisons and 800 face checks supplement the general argument. This is a structural eventual-language result, not a numerical claim that the upper-envelope word capacity is universally \(4n-4\).
