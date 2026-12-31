# C7 — Genuine non-ladder-reducible shortest minimal bad word on eight letters

## Conjecture falsified

The proposed **single-ladder finite-core grammar conjecture** claimed that any inclusion-minimal physically bad DS3 word on at least eight labels has an adjacent inner double-visit ladder contraction yielding another minimal bad word. In that contraction, two labels occur exactly twice and their pair projection is A B A B, with its middle B,A observations literally adjacent in the full word. Delete the middle B,A, identify the last B with the first A, and compress. The previous positive ladder transfer and infinite antichain had made this a natural possibility. It is false, already on a word of the sharp possible minimal bad length.

Consider the compressed eight-label word
\[
                    W=012345351607027465.
\]
Its first label 0 and last label 5 occur three times, the other six labels twice, so its length is 18=2·8+2. It is DS3 (every two-label projection has at most four runs). It has no such adjacent inner ladder **at all**, but is a genuine physically bad word, and every proper compressed subsequence is physically repeat-universal.

Thus it is not enough to take the previously known ≤7-label primitive cores and the single adjacent ladder-subdivision operation, however often it is reapplied. The failure is structural, not caused by a missing clock-search seed. It does not disprove the different and more general possibility of finite primitive cores at a larger alphabet bound or a finite grammar using additional nonlocal operations.

## Explicit actual full-rank bad-clock comparison dependence

Use the following 18 strictly increasing actual integer observation times:
\[
 [0,2125764,2128680,2129652,2155896,2156220,2392416,8769708,8769712,9478300,9487048,9487156,9487168,9487204,9565936,14348905,19131874,28697812]
\]
with the winners of W in their listed order. Gauge f_0 to zero. Each observation supplies seven strict comparison rows to the other labels in increasing numerical order (zero-based row indices globally), and there are 28 real unknown cubic coefficients. Use the 29 comparison rows
\[
 [124,117,85,60,125,90,77,63,24,15,97,100,14,89,46,32,59,76,54,52,64,0,2,110,38,8,21,116,104].
\]
The independent exact certificate constructs their 29×28 integer moment-curve comparison matrix. Its signed 28×28 maximal minors, after one global sign choice, are all strictly positive, with largest bit length 865. It verifies all 28 comparison-coefficient annihilation identities and the entire column rank 28. A purported strict actual bank would make the positive weighted sum of these rows positive, even though the sum is identically zero. Hence this is a real bad clock, not a formal order pattern or a numerical LP tolerance.

## Minimality from the full arbitrary-alphabet length-sixteen theorem

The eight full-label deletions, canonically renamed and compressed, are
\[
\begin{array}{ll}
 012342405616354,&0123424506016354,\\
 0123424150606354,&012341506026354,\\
 0123434150602654,&012343150602645,\\
 0123453510602645,&012345351602465.
\end{array}
\]
They all have length at most sixteen, and each exact string avoids every one of the 12 minimal motifs of the proven global ≤16 physical-observation classification (including reflections). The checker independently tests each such deletion word and every known motif occurrence under injective relabeling. That theorem therefore proves all eight full-label deletions physically repeat-universal (arbitrary real observation clocks and arbitrary within-run repeats).

Deleting one appearance of a double label leaves it a singleton. Deleting any noninitial appearance of 0 or nonfinal appearance of 5 leaves its label a double occurring at an endpoint. In each situation this low-frequency label isolates by a binary membership cut of at most three switches, and the complement is the already positive full-label deletion word. If instead deleting the first 0 leaves a new initial 1 (double), isolate that 1; the rest is a subword of its already positive full-label deletion. If deleting the final 5 leaves 6 at the endpoint, it also occurs twice and isolates, leaving a subword of its positive full deletion. Hence every single-observation deletion, and by hereditary positivity every proper compressed subsequence, is repeat-universal. This proves genuine minimality at arbitrary observation clocks.

## No adjacent inner ladder contraction is possible

For this word, the double labels are 1,2,3,4,6,7. Every pair of double labels that alternates in four compressed runs is listed below by its four zero-based observation indices, together with the difference between the middle indices:
\[
\begin{array}{c|c|c}
 (1,2)&(1,2,8,13)&6\\
 (1,4)&(1,4,8,15)&4\\
 (2,4)&(2,4,13,15)&9\\
 (2,6)&(2,9,13,16)&4\\
 (2,7)&(2,11,13,14)&2\\
 (3,4)&(3,4,6,15)&2\\
 (4,6)&(4,9,15,16)&6
\end{array}
\]
All inner distances are strictly greater than one. Every double pair not listed fails the four-run alternating condition. This is invariant under injective renaming and time reflection, so there is no hidden eligible ladder under either operation. The counterexample thus rejects the grammar's required first contraction without needing to classify a possible merged word.

The word was suggested by splitting a double label of the already certified seven-letter minimal motif 0123453514060265, but placing the two inserted visits **after** its second old visit, separated from that visit by several other labels rather than in the adjacent inner slot of a ladder. This resembles a delayed crossing surgery, not the established consecutive-ladder move. The negative proof here is the exact circuit above; we do not assume this new surgery generally preserves badness or minimality. Any revised finite grammar conjecture must explicitly accommodate a new type of operation, or admit a larger irreducible core, rather than calling this an adjacent ladder.

## Replay and scope

Run `node check.mjs` (Node 18+, no dependencies). It checks DS3 and the endpoint multiplicity shape, every one-label projection and its absence of the complete 12-motif list through length sixteen, every alternating double pair and its inner gap, and the independent fraction-free BigInt 29-row positive cofactor circuit at the actual 18 times. No numerical solver is involved in certifying negativity. All comparisons are among a single potential family of actual cubics.

The refuted claim concerns **physically repeat-universal observation language**, not the different question of realizing a chosen whole-axis envelope word at some free switch clock. Nor is the complete length-eighteen language claimed here. Only one explicitly certified shortest minimal eight-label obstruction is needed to falsify the proposed single adjacent ladder grammar.
