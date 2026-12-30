# C7: projective weak-cubic gluing through one common boundary label

## Theorem

Let \(W_L,W_R\) be two strictly sampled rational cubic lower-envelope words, having exactly one common label \(X\). Suppose \(W_L\) ends with \(X\) and \(W_R\) starts with \(X\). Then the concatenation with only one copy of the shared boundary occurrence of \(X\) is also strictly sampled by a rational cubic bank. Both sample clouds lie in \((-1,1)\), with \(X\)'s common sample at zero, the other left samples negative and the other right samples positive.

In particular disjoint-alphabet realizable words can be concatenated, and DS3 words with a one-label separator can be processed recursively if their two boundary-augmented sides have weak realizations. This gluing uses arbitrary weak words, not necessarily DS2 or partial-permutation blocks. No bit bound for iterated transformations, and no literal-word assertion for nonmaximal words, is made.

## 1. Rational Möbius transformation

Let the strict sample positions of the left bank be \(\ell_1<\cdots<\ell_m=s\), with \(X\) winning strictly at \(s\). Subtract the left polynomial of \(X\) from every left polynomial, so the common label is identically zero. Choose a sufficiently small rational \(\epsilon>0\) so every other left polynomial is strictly positive throughout \([s,s+\epsilon]\). This is possible by strictness and continuity; a finite explicit choice follows by bounding the derivatives on \([s-1,s+1]\) by \(M\ge1\), taking the minimum positive gap \(g\le1\) at \(s\), and using \(\epsilon=\min(1,g/(2M))\).

Define
\[
 u_L(t)=s+\frac{\epsilon t}{1+t},\qquad -1<t<1.
\]
For \(-1<t<0\), this is strictly increasing, with image \((-\infty,s)\). For \(0\le t<1\), its image is contained in \([s,s+\epsilon]\). For each left label \(i\), define the actual new polynomial
\[
 P_i(t)=(1+t)^3\big(p_i(u_L(t))-p_X(u_L(t))\big).
\]
It is a rational polynomial of degree at most three: homogenize each degree-at-most-three monomial by the corresponding denominator power, explicitly replacing \(u_L\) by \([s+(s+\epsilon)t]/(1+t)\). The multiplier \((1+t)^3\) is strictly positive throughout the global sample range \((-1,1)\); hence it preserves every original comparison whenever the transformed original sample is used. The left sample positions are taken to
\[
 t_i=\frac{\ell_i-s}{\epsilon-(\ell_i-s)}\in(-1,0]\quad(i\le m).
\]
Every other left curve is strictly above zero for all right-time values in \([0,1)\).

For the right bank, let its first strict sample of \(X\) be \(r\), with all subsequent sample positions larger than \(r\). Subtract its own \(X\) polynomial; choose rational \(\eta>0\) so other right curves are positive throughout \([r-\eta,r]\). Set
\[
 u_R(t)=r+\frac{\eta t}{1-t},\qquad
 Q_i(t)=(1-t)^3\big(q_i(u_R(t))-q_X(u_R(t))\big).
\]
Again these are rational cubics. The strictly increasing map on \((0,1)\) sends it onto \((r,\infty)\); right samples \(v>r\) have inverse \(t=(v-r)/(\eta+v-r)\). For \(-1<t\le0\), \(u_R(t)\in[r-\eta,r]\), so every other right curve stays strictly above zero.

Combine the two banks, identifying both zero polynomials for \(X\). At any left non-\(X\) sample, its intended left curve is strictly below zero (because \(X\) is an old competitor) and all right-only curves are strictly above zero. At a left \(X\) sample all other left and right curves are strictly above zero. The same reasoning applies to right samples. At zero both banks have \(X\) as strict winner. Thus every retained sample is a strict winner of the single actual cubic bank. This is exact rational projective gluing, exploiting the third power of a positive linear denominator; no new degree appears.

## 2. Disjoint and separator variants

For disjoint alphabet banks, insert a new temporary label \(X\) with one new strict sample after all the left samples, and likewise before all the right samples. This can always be done by a suitable affine line independently for each bank. For example choose \(T\) strictly after the last left sample and a new sample after \(T\). The line \(K(T-t)\) is positive and tends to \(+\infty\) at every old sample as \(K\to+\infty\), while it tends to \(-\infty\) at the new sample. A single sufficiently large positive rational \(K\) makes the line lose at every old sample and win at the added one. Reverse the time order for the right-side insertion. Then glue along \(X\) and remove the artificial zero polynomial and its sample. All desired strict victories remain.

If a DS(3) word has a cut with exactly one label \(X\) appearing on both sides, one may insert a copy of \(X\) at the cut without destroying DS(3). For any other label on the left, the new \(X\) is adjacent in its two-label projection to the already-existing later \(X\) (no right occurrence of that left-only label). For any right-only label it is adjacent in the projection to the already-existing earlier \(X\). Old-old projections not involving \(X\) are unchanged. Thus the two sides with their augmented boundary occurrences are both DS(3), and if both augmented words admit weak cubic realizations, the gluing lemma produces one for the full word (omit the extra boundary sample as needed). This is a safe proof-based recursive decomposition, not an assertion that every DS(3) word has a one-label separator or that every augmented side must already be weakly realizable.

## 3. Interaction with earlier structural theorems

The lemma can be combined with the previously proved weak realizability of any two DS2 blocks and any four partial-permutation blocks, and with the physical local clone substitutions into two DS2 sample occurrences or four partial-permutation sample occurrences. It gives a natural recursive sufficient grammar for broader DS3 weak realizability:

* leaves are words satisfying either of the two direct criteria;
* a cut with disjoint alphabets permits gluing;
* a cut with exactly one common label permits gluing if the two boundary-augmented subwords are already certified by the grammar;
* one can replace a label in a certified word by new-label blocks in at most four occurrences (four partial permutations) or at most two occurrences (two DS2 blocks) satisfying their respective DS3 hypothesis, or at one occurrence by any weakly certified subword. All fresh labels are disjoint from the remaining alphabet. For a one-occurrence replacement simply rescale the weak subword affinely to samples within the original \(X\) strict-winning neighborhood and use the common-parent \(p_X+\epsilon P_i\) argument.

This grammar is a **sufficient** mechanism, not necessary. Failing its recognition does not disprove weak realizability; in particular the entirety of the six-letter DS3 language was already independently proved weakly realizable. The coverage controls (if supplied) only quantify this particular recursive mechanism.

## 4. Actual rational controls

check.py independently constructs random cubic banks with integer original coefficients and strict rational sample winners, subtracts the boundary \(X\) polynomial, computes the rational projective coefficient substitution by explicit finite polynomial multiplication, and verifies all combined samples as homogeneous integer cubic powers with a common positive denominator. A separate control glues chains of two-label alternating words \(ABAB\) and \(BCBC\), etc., along their common boundary labels, using a balanced recursive tree. Their final lengths are \(3n-2\) on \(n\) labels. The outputs after projective gluing are actual cubic banks with exact strict samples, not just simulated winner codes. Iterated projective denominators can grow very large, so no assertion of polynomial bit complexity is made for this general recursive operation.

For comparison, simple alternating-neighbor chains also have shorter direct constructions by summing consecutive pair-difference cubics with three simple roots in disjoint transition windows, but that narrower method does not prove the general gluing lemma where the input words may have complicated overlapping spans and arbitrary strict sample banks.
