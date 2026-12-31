# C7 — Seven letters separate arbitrarily lacunary geometric clocks from universal sample clocks

## Two distinct exact capacities

At the consecutive sample times \(1,R,\ldots,R^{L-1}\), let \(L_7(R)\) be the largest number of strict, pairwise-adjacent-distinct winner observations attainable by seven real degree-at-most-three polynomials. Intermediate unobserved winners are unrestricted. Let \(U_7\) instead be the largest \(L\) for which **one fixed word** on seven labels is realizable at **every** increasing \(L\)-tuple of real sample times (with its polynomial bank allowed to depend on the times).

**Theorem.**
1. \(U_7=24\).
2. \(L_7(R)=25\) for **every real \(R\ge3\)**. In fact the same 25-word \(0102324205052543161636465\) is realizable at **every \(R\ge3/2\)**.
3. \(L_7(R)=26\) for \(2\le R\le 2001/1000\), and \(L_7(R)=27\) for \(1<R\le26/25\). The latter uses an explicit projectively transported integer cubic bank.

Thus for seven letters even arbitrarily large geometric spacings do not in general impose the cubic envelope's \(4n-4=24\) arbitrary-clock bound. In particular, testing a common progression at increasingly large ratios is not a substitute for arbitrary timing. The 25-word can be attained for *all* very large ratios and yet fails at a concrete irregular integer clock. Here 24 is the fixed-universal-word capacity: we do **not** claim one single schedule simultaneously defeats all 25-words. The geometric-ratio phase diagram between the stated intervals remains open.

## Exhaustive finite word stock

Four strictly alternating changes in the order of a pair require four different real roots of its score difference, impossible for distinct cubic scores. Canonically name labels in order of first appearance. The sampled words are DS3 (no alternating two-letter subsequence of length five).

Two independent complete inventories agree:
- a DFS updates unordered pair-projection run counts by undoable steps;
- a counted breadth-first automaton tracks, for every **ordered** pair, the already matched prefix of its alternating forbidden sequence. It packs the automaton stages into bit-parallel lanes and computes multiplicities without retaining prior words.

There are **58,628,671** canonical DS3 words using exactly seven labels. Exactly 3,752 have length 25, 134 length 26, and one length 27; none are longer. The independent DP processed 992,303 states. At most six labels cannot give length 25 (the independent six-letter inventory has maximum 22). Finite counts here narrow the theorem to actual certified realizations or exclusions, not a declaration that every abstract word is realizable.

## Upper bound and exact sharpness for arbitrary clocks

Gauge the first score to zero. A comparison row \(a\) at time \(t\) is the appropriate signed difference of two coefficient blocks \((1,t,t^2,t^3)\). A strictly positive dependence on selected rows certifies that those comparisons cannot all hold. The checker validates each dependence exactly: take modular pivot columns, invert the square submatrix of all but one row by fraction-free integer operations, get the remaining cofactor weights, verify positivity and annihilation of **all 24 columns**. Modular pivots never substitute for an exact sign or rank conclusion.

A witness on a sparse set of observation times also forbids another word if a subsequence of the latter has the same equality pattern of **winners at those active times**, up to injective renaming. Map the source comparison labels via an injection extending the rename of the winners; the target's strict-win conditions compare each winner to every other label and hence include all mapped rivals. Assign the selected target indices exactly the source witness times, and place all other indices arbitrarily in the gaps or tails. Reversal is valid by the affine substitution \(t\mapsto-t\). This is an obstruction to universality of the target word, not an exclusion on the original target geometric grid.

Only **ten** actual positive Farkas templates suffice for all 3,887 candidates. Nine are drawn from geometric ratio-8 clocks. The 13-observation equality pattern 0120302414234 of one 17-row circuit alone embeds into 3,688 of the 3,887 candidates; the verifier nevertheless checks all 3,887 words individually. Their partial winner patterns and their reversals already cover all but the two words
\[
0102324205052543161636465,\qquad 0121314143205060652535646,
\]
which are reversals up to canonical relabeling. The tenth is an actual 25-row obstruction on the first of this pair. Set \(t_0=0\) and take the **successive gaps** \(t_{i+1}-t_i=4^{a_i}\) in the order
\[
(a_i)=(2,4,9,19,18,22,1,12,0,14,10,7,11,21,5,16,15,13,6,20,23,17,8,3).
\]
The 25 positive comparison weights annihilate the 24 independent score coordinates on this explicit integer input. Reflecting the order excludes the partner. The executable checks reachability of every candidate from the ten partial patterns and verifies the claimed two-word residual without the irregular template. Nine geometric *source* certificates transferred to an arbitrary *target* schedule do not assert that the target's own geometric schedule is impossible.

The matching lower bound \(U_7\ge24\) is the previously proved actual arbitrary-switch construction `c7-sharp-arbitrary-clock-cubic-capacity`: for \(n=7\) it realizes a fixed 24-run word at any 23 prescribed switches. Place one switch in each adjacent sample gap. The construction has two cubic anchors (one identically zero) and five independent cubic challengers with disjoint early and late pulses. Unlike the upper bound, this single lower word works for all increasing schedules.

## All real \(R\ge3\): upper 25 using 35 transportable symbolic circuits

For each of 35 template words the certificate records \(s\le25\) actual winner-minus-rival rows evaluated at \(R^i\). Take the \(s-1\) independent columns identified by modular elimination on an integer clock (independently checked at \(R=3\)) and their signed maximal minors \(y_j\). Verify **as polynomial identities** that they annihilate every column. Each minor or bordered test is a signed monomial determinant of order at most 25, so evaluating at \(2^{92}>2\cdot25!\) and reconstructing balanced integer digits has no coefficient aliasing. Orient all \(y_j\) by one common sign, strip powers of \(R,R-1\) (positive here), and shift \(R=3+u\). Every remaining coefficient is nonnegative and each constant positive. These are normalized exact dual witnesses on the entire unbounded interval, not tests at its endpoint.

The active partial pattern transfers on the **same** geometric grid when the active indices agree up to a common integer offset, or up to reversal followed by such a translation, and participating labels are renamed injectively. A shift rescales the time variable by a positive constant. For reversal, \(f(t)\mapsto t^3 f(R^b/t)\) is still a degree-at-most-three polynomial for integer \(b\) and preserves winners at every positive sample after reversing indices around \(b\). The executable explicitly checks one of these embeddings for every one of the 135 words of length 26 or 27. This stronger transport, unlike arbitrary subword transfer, **does** prove their exclusion on the original consecutive grids. The replay checks 109,501 nonnegative shifted coefficients, with raw cofactor degree up to 544.

## A single 25-word really persists at all \(R\ge3/2\)

For \(W=0102324205052543161636465\) take the listed 24 comparison rows of its **full six-block score matrix** \(M\). In each column \(j\) place the determinant obtained by replacing that column of \(M\) by ones; choose the common sign at \(R=8\). The resulting vector \(x(R)\) gives actual cubic coefficients for all seven simultaneous scores (the first is zero). No division by the basis determinant is needed. Test all 150 strict margins \(a_i(R)x(R)\). Each is a signed bordered determinant of order at most 25, so balanced evaluation at \(2^{92}>2\cdot25!\) reconstructs its coefficients exactly. Strip positive \(R\) and \(R-1\) powers and substitute \(R=(3+u)/2\), clearing denominators. Every margin has nonnegative coefficients and positive constant, proving the **same word** realizable for every real \(R\ge3/2\). This, with the 35 upper templates, gives the exact high-ratio maximum 25. It is precisely this wall-resistant geometric word that the irregular gap clock excludes.

## The middle value 26 is attained at a dyadic clock

At \(\,2\le R\le2001/1000\,\) the actual 26-word \(01020303214151525436364656\) is realized by a second 24-column Cramer vector, oriented at \(R=2\). For each of its 156 comparisons the checker strips powers of \(R,R-1\) and certifies the remaining margin by the nonnegative coefficients of \((1000(1+u))^k p((2000+2001u)/(1000(1+u)))\), with positive constant and leading coefficient; this proves both endpoints as well. The unique 27-word is independently excluded for every \(R\ge2\) by an actual positive cofactor circuit and the shift \(R=2+u\). This separate finite interval is a certified middle regime, not the asserted full extent of the 26-phase.

## The sharp 27-run small-ratio region: a projective clock transfer

At arithmetic points \(i=0,\ldots,26\) an explicit integer six-block score vector realizes the unique 27-word \(010203040505432161626364656\); coefficients are in the replay. For \(1<R\le26/25\), use the positive-denominator homography
\[
 H_R(t)=\frac{26R^{13}(t-1)}{(R^{13}-1)(t+R^{13})}.
\]
It sends \(1,R^{13},R^{26}\) exactly to \(0,13,26\). If \(F_j\) is the arithmetic integer cubic, multiplying \(F_j(H_R(t))\) by the cube of the denominator gives an actual degree-at-most-three polynomial bank in \(t\), with all sampled order comparisons preserved.

Writing \(x=(\log R)/2\) gives \(H_R(R^i)=13+13\tanh((i-13)x)/\tanh(13x)\). This tends to \(i\) as \(R\downarrow1\); for \(0<k<13\), \(\tanh(kx)/\tanh(13x)\) strictly increases with \(x>0\), since \(z/\sinh z\) strictly decreases. Hence every sample index's normalized coordinate lies in the **rational interval** bounded by \(i\) and \(H_{26/25}((26/25)^i)\), order of endpoints immaterial. All 162 arithmetic cubic differences with the prescribed winner have four strictly positive Bernstein coefficients on their respective intervals. The 648 integer tests establish strict positivity throughout. Together with the abstract count this proves the small-ratio maximum 27, without relying on floating extrapolation towards the singular ratio \(R=1\).

## Reproducibility and limitations

Run `node check.mjs` (Node 18+, no dependencies). The checker independently enumerates two complete inventories, verifies ten arbitrary-time dual obstructions, replays 35 symbolic clock-grid upper templates and the independent longest-word obstruction, and checks three positive joint banks. All row IDs are zero based, rivals are in increasing label order, and the finite manifest is embedded. Enumeration and full symbolic replay can take a few minutes. Output is `results.jsonl`. No conclusion is made about \(n\ge8\), exact cutoffs in the unclassified intervals, or the unrestricted general C7 problem.
