# C7 — Complete six-letter arbitrary-observation cubic language

## Exact closure and its scope

A compressed word of order three means its two-label subsequences never have five alternating runs. Call it physically repeat-universal if for every strictly increasing real observation sequence (including arbitrary positive numbers of repeated observations in each compressed run), a common family of actual degree-at-most-three real polynomials has the prescribed unique winner at every observation. This is different from requiring the word to be the **whole-axis** strict envelope with exactly prescribed switch times and no intervening winners.

The earlier `c7-six-letter-near-complete-physical-language` packet completely accounted for all 862,663 canonical DS3 words using exactly six letters except two length-19 words
\[
        W=0102030324215153545,\qquad W'=0102030341425254535.
\]
It classified 850,188 physically repeat-universal, 12,473 physically bad at some strict actual observation clock, and left just W,W′ open. All other positive reductions, all negative physical clocks, and the exact six-label length-20 language were independently certified there.

**The two last words are physically repeat-universal.** Consequently the full six-letter inventory consists of 850,190 physical repeat-universal words and 12,473 words with actual bad clocks, with no residual. Together with the preceding up-to-five-letter theorem this gives a complete characterization on at most six labels: a DS3 word is physically repeat-universal if and only if it contains none of the following seven forbidden subsequences under injective relabeling or reflection:
\[
\begin{array}{l}
012313040243,\\
0120302414234,\\
01231304054253,\\
01231342050453,\\
012030241545235,\\
012030414252354,\\
0120302414525435.
\end{array}
\]
These seven were proved physically bad by the predecessor cofactor witnesses. There is no claim here that avoiding these seven motifs is sufficient for seven or more labels, nor that W or W′ is a strict full-axis exact prescribed-switch word at every eighteen-switch clock.

## A simple way to resolve the stubborn two cases: go up one alphabet letter

The obstacle in the previous positive reductions was restricting an ambient exact switch bank to six labels and length at most twenty. We instead use a concrete seven-label exact switch primitive of length twenty-four, and **delete one unused old polynomial** at the observations. This is not an independent-pair construction.

We rely on two already proved geometric/analytic ingredients, not on the finite controls below:

1. The previous six-label exact-switch theorem proves 726 twenty-run words are whole-axis strict winners for **every** list of nineteen increasing switch instants. All switches are simple, only the two neighboring winners tie there, and the leading tail leader gaps are strict. In particular it proves the following two concrete excursion-ear templates, which occur in its independently replayed list:
\[
    U=01020303242415154345,\qquad
    U'=01210303141425254535.
\]
2. The previous exact two-pulse ear theorem: in any such exact-switch word, choose two different winning runs with anchors A,Z, the first before the second. If their restricted old pair projection from the first run through the second contains exactly A Z A Z, replace the occurrences of these runs by A K A and Z K Z with a fresh polynomial K. For every list of target switch instants, retain the old ones between old runs and choose the specified endpoints of the two inserted pulse intervals inside those old anchor runs. On that range the difference f_Z−f_A is a positive-leading cubic with all three simple alternating roots after the first pulse and before the second (use old pair signs at the pulse boundaries and the two intervening pair runs). The secant interpolation construction proves the new polynomial makes just those two strictly winning pulses and leaves the remaining old switches intact. The strict tail gaps and full equation row rank are preserved. This construction also allows an inserted pulse inside an old first or last unbounded run: the desired two finite pulse endpoints lie strictly inside that ray. It was already used on reflection/terminal cases and no new endpoint assumption is needed here.

The promised superwords now follow by ordinary paired pulses, not a new speculative ear. Indices below are zero-based.

* In U use the runs at indices 9 and 19, with anchors 4 and 5. The literal interval of old runs is `42415154345`; its projection to anchors compresses to `4545`. Insert the fresh label 6 to get
\[
       V=010203032464241515434565.
\]
It therefore has actual seven-polynomial whole-axis realization at **every** exact 23-switch clock. Delete label 4 from this word and rename 6 as 4; the compressed deletion is exactly W. The following explicit observation indices of V witness the embedding:
\[
 [0,1,2,3,4,5,6,7,8,10,12,14,15,16,17,19,21,22,23].
\]
The map from W letters (0,1,2,3,4,5) to V labels is (0,1,2,3,6,5).
* In U′ use the runs at indices 0 and 10, anchors 0 and 1. Their interval is `01210303141`, whose projection to those anchors is `0101`. The new exact twenty-four-run word is
\[
       V'=060121030314161425254535.
\]
Delete old label 1 and rename 6 as 1; the compressed deletion is exactly W′. One explicit embedding uses V′ indices
\[
 [0,1,2,4,6,7,8,9,11,13,15,16,17,18,19,20,21,22,23]
\]
and maps W′ labels to (0,6,2,3,4,5). This is a second literal exact construction, independently of the fact that W′ is the canonically renamed time reflection of W.

Both exact superwords have six old labels plus the fresh seventh, so the exact two-pulse theorem applies without any identification of curves or coefficient assumptions. Their length 24 is also consistent with the previously established 4n−4 exact arbitrary-switch capacity for n=7. It does not classify arbitrary seven-letter words.

## Arbitrarily repeated observations survive deletion

Take any strictly increasing real observations assigned to any positive number of consecutive samples of each run of W (or W′). Associate each such run with its strictly increasing run index of V (or V′) in the displayed embedding. Between the final observation of one run and the first observation of the next, there is a nonempty open interval of time. Place all desired superword switch instants separating these two embedded runs inside that open interval, in their required order. There are finitely many; for example equal subdivision suffices. The embeddings use both tails, so all 23 switches have been placed, and every actual observation falls strictly inside its designated superword winning interval. The arbitrary exact superword theorem supplies the common actual seven cubic polynomials. Omit the polynomial with unused label, retain the six named ones, and apply the indicated injective relabeling. Every selected sample is still won strictly by its intended polynomial; deletion cannot destroy its strict margin over any retained rival. No other requirement on switch instants of the residual word was imposed and no claim is made about which remaining curves win in unobserved superword intervals after deletion.

This proves both residuals universally for arbitrary real observation times and arbitrary repeats, closes the finite inventory with 850,190 positive and 12,473 negative, and does not assume the negative classification for larger alphabets. All known bad templates from the earlier six-letter packet remain exactly necessary and sufficient on ≤6 letters. The two residuals' absence of all seven motifs was already explicitly checked in that packet.

## Independent finite exact replay

Run `node check.mjs` (Node 18+, no dependencies). It validates both literal double insertions, the old pair projections, the concrete embeddings and injective maps, exact compressed deletions, and their mutually reflected residual patterns. It independently constructs coefficients as signed maximal minors of each rational switch-equation matrix (fraction-free BigInt Bareiss elimination), verifies nonzero full-row rank and the entire kernel identity, then uses rational Sturm sequences to certify every actual strict winner on every open interval, every simple two-way exact switch and strict leading tail gaps. It does not use the analytic paired-pulse construction in the numerical check; that construction gives the general proof rather than finite samples.

For each of the two bases it checks 12 independent exact old clocks (24 total), 24 different exact superword clocks (48 total), and 28 arbitrary repeated-observation clocks (56 total). The clock families interleave irregular random integer gaps with permuted powers of 2 and 3, and rational denominators. For the repeated checks it independently places a full rational superword switch schedule between actual observation groups, audits the exact superword, omits the unused polynomial, and checks every retained rival. The 3,140 actual observations give 15,700 strict retained-curve comparisons; the total is 34,008 whole-axis Sturm/switch predicates. The arbitrary-clock theorem is the analytic conclusion, not a generalization from these finite controls.

The prior whole six-label inventory enumeration and exact negative witnesses are unchanged dependencies; the standalone code here independently checks only the two new positive certificates and their sample embedding, not a re-enumeration of all earlier cases. The updated counts follow by adding exactly these two previously isolated canonical cases.
