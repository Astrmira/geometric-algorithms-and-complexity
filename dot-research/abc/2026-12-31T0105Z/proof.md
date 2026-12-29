# C7: intermediate-threshold donor-pair obstruction and generalized cubic grid

This extends monograph follow-ups c7-four-label-pair-root and c7-two-threshold-grid. It is a strictly stronger necessary condition on actual forward-overlap marks, independent of equal-width arithmetic. It does not by itself prove a linear bound on equal-width marks: arbitrary right overlaps without width equality can already be superlinear, and satisfy the same constraints.

## 1. The new intermediate level

Order labels by strictly decreasing offsets d_0>d_1>... . At any actual marked owner i, let H be a new left tying neighbor and R an old right tying neighbor (including the possible inserted weak symbols of the standard weak-tie word). If its old and new runs are (a,b),(c,d), a<c<b<d, then the old owner is strict at c, the new owner strict at b. Thus d_H>d_i>d_R, i.e. H<i<R in this indexing.

For q=p_R−p_H, the new left equality at c gives p_i(c)+d_i=p_H(c)+d_H, and old strictness p_i(c)>p_R(c). Therefore q(c)<d_H−d_i. At b the old right equality p_R(b)=p_i(b) and new strictness p_i(b)+d_i>p_H(b)+d_H give q(b)>d_H−d_i. In summary:
\[
 \boxed{\,q(c)<d_H-d_i<q(b)\,}, \qquad 0<d_H-d_i<d_H-d_R.
\]
This is a genuine third threshold in the comparison of the two nonowner donors. Earlier two-threshold cubic automata only used 0 and d_H−d_R. The new comparisons are strict even if the unmarked endpoint comparator is only a weak maximum at its tie.

For a fixed ordered donor pair H,R, its marked owners give chronological intervals (c,b) crossing their intermediate offset levels strictly upwards. These intervals are disjoint. A cubic has at most two maximal increasing branches, so the chronological owner-rank sequence for this pair can be divided into at most two consecutive strictly increasing portions: for each crossing choose a time where q executes an upward crossing on an increasing branch (a stationary triple root belongs to the same monotone branch). Distinct disjoint time intervals meeting the same increasing branch cross strictly increasing levels. If q has negative leading cubic coefficient there is at most one increasing branch. This is an optional direct prefilter; the complete automaton below keeps richer event info.

## 2. All-grid intermediate comparisons

There is also a new constraint at arbitrary old/new grid states, not only the marked events. For i<k<j and q=p_j−p_i:
* If k is an old weak winner and i a new weak winner, p_j≤p_k≤p_i+d_i−d_k, so q≤d_i−d_k.
* If j is an old weak winner and k a new weak winner, p_j≥p_k≥p_i+d_i−d_k, so q≥d_i−d_k.

Either corresponding comparison being strict makes this new inequality strict; in particular if either listed winner is globally strict on the relevant list, it is strict. This applies to every combination of simultaneously weak winners at a grid transition. Only the relative ordering of the thresholds is used; their actual numerical values are not needed. The threshold sequence for a fixed pair i<j consists of d_i−d_k for k=i,...,j, monotonically increasing from 0 to d_i−d_j.

## 3. Finite automaton with any number of thresholds

For any fixed pair, keep whichever intermediate thresholds are desired (either the ones used by its donor marks, or every k between endpoints). If there are r distinct thresholds including 0 and d_i−d_j, use 2r+1 ordered categories: the open intervals below/between/above them, and each threshold as a singleton equality category. Along a nondecreasing list of actual samples the successive nonzero changes of category reverse direction at most twice. The mean value proof is independent of the number of thresholds: each strictly increasing/decreasing category change gives actual pair values increasing/decreasing on disjoint time intervals; opposite signs force a distinct root of the quadratic derivative between ordered derivative witnesses. Constant differences cannot change category. Coincident samples cannot have different actual categories, so allowing the automaton extra nondeterministic changes at coincident samples is only a relaxation, safe for a necessary test.

Use finite state (last category, last nonzero direction, reversals so far), as in the previous two-threshold grid. For each pair of labels keep the set of possible states, updating to every allowed category without exceeding two reversals. For order-threshold indexing k=0,...,r−1, equality at kth threshold is category 2k+1, strictly below is categories ≤2k, strictly above is categories ≥2k+2. At grid events old weak i/j comparisons give ≤0/≥0 in actual value; new weak i/j give ≤Δ/≥Δ, Δ=d_i−d_j. Strict comparisons refine accordingly. The new marked events at entering new run c and departing old run b impose strict inequalities relative to intermediate threshold d_H−d_owner, exactly at those transition events; this is done before imposing the succeeding sample state's constraints. In the full version include section 2 at every event and sample.

The grid continues to enumerate exactly monotone paths through old/new weak-word positions, with marked endpoints strictly ordered a<c<b<d and all endpoints of a mark before the next mark. At every simultaneous event the combinations of all weak maximum symbols of either layer are valid; the earlier c7-two-threshold-grid chronological construction gives a path realizing all sample constraints. Strict sample requirements are only imposed at positions guaranteed strict (actual marked owner; or tail/noncenter position when no original identical-score class is collapsed). In the weaker implementation for words with unused labels, only actual marked owner intervals and the two strict overlap states are used. Thus every actual realization has a surviving path. If every path dies the candidate is excluded; accepted paths are a necessary abstraction only.

The candidate that previously survived relaxed-tail six-label tests has rank-ordered old word 050253545151424341, marks positions 3,5,7,9,11,13,15; new word 050203040101412131, marked positions 3,5,7,9,11,14,16 (zero based). Here the owner4 mark and the following owner1 mark both have H=0,R=5. The old word already has projected 0,5,0,5 on the early prefix (positions 0,1,2,4), and all four indicated samples precede the owner4 overlap. This forces all three roots of q=p_5−p_0 at or before the last of those samples, counted with multiplicity, and positive leading coefficient: use the earlier weak-sign alternation lemma if a sample is an isolated tie. The final 5 at position 4 is a noncenter position (neighbors 2 and 3 differ) in a full six-label word, so its positive sample is genuinely strict; this fixes the leading sign. Hence q is strictly increasing thereafter (derivative of positive leading product of three increasing positive factors). But the owner4 mark crosses level d_0−d_4 upwards before the owner1 mark crosses smaller level d_0−d_1 upwards, impossible. This analytic contradiction explains exactly the missing information in the old two-threshold test. The new marked-threshold automaton rejects this candidate in 20 visited states; the full-grid version in 19. Both accept the monograph's actual rational seven-label seven-pair witness (40 visited states). These controls are independent of the search order.

## 4. Complete six-label coverage reduction

The following coverage reduction justifies eventual exhaustive search of all six-label seven-mark candidates, not merely finite modules with extremal tail offsets.

Group original functions by their vector of nonconstant coefficients. Within each group, in each layer keep the largest constant (old constant and offset-added constant respectively). This gives a well-defined compressed bank with one polynomial per group and one effective constant offset per group. If a group contains a marked original owner, its largest constant is attained uniquely by that same owner in each layer: a tied identical competitor would prohibit any strict run, and a greater constant would dominate it everywhere. Consequently each actual strict marked run remains exactly the same maximal strict run of its effective group. All width equalities and disjoint spans survive. Effective group offsets need not be pairwise distinct, but the N≤5 bounds from the earlier two-word strict-inequality/rank-code obstruction use only existence of a topological total order of the strict inequalities d_H>d_i>d_R (and can break equal-rank ties arbitrarily). Thus the previously established N=5 upper bound five applies equally when effective offsets tie. In particular any purported N=6 seven-mark realization must have six distinct nonconstant coefficient vectors.

It follows that every original pair difference is nonconstant, both tails are strict, and the old and new left tail must be the same label, as must the right tail: eventual signs of nonconstant polynomials are unaffected by constant offsets. If the same label wins both tails, each comparison to it must have even or zero degree (odds have opposite eventual signs), hence every cubic leading coefficient equals its own. Subtract the common cubic term and the problem reduces to degree≤2; the weak-tie word has length≤2N−1 by the DS2 alternation bound, whereas seven nonadjacent internal marks need length≥15. Therefore the two common tails are distinct labels.

It suffices to enumerate the 30 ordered distinct tail-rank pairs in the six-label alphabet. A DS3 encoded word has length at most λ_3(6)=22. For each side include canonical words with any effective number of used labels and length≥15, and every increasing seven-subset of internal positions separated by at least one other position. Accumulate directed strict rank inequalities for each mark, reject cyclic masks, enumerate every topological total order of all six labels (including unused), constrained to place the two word tails at the given tail ranks. Group and match by ordered marked-owner rank sequence, and test the necessary earlier direct root order, ordinal grid, and augmented intermediate-level cubic automata. The exact survivor-permutation recurrence from the monograph gives an exact maximum possible remaining length for prefix pruning. Thus no admissible word or relative labeling is omitted.

For computational efficiency partition into both words using all six labels and at least one side using fewer. The full-word runs use the new marked intermediate thresholds plus the earlier full-word strict refinement. The unused-word runs include all old/new records but skip comparisons where both use six (already covered), apply the full-grid intermediate thresholds and only the weaker strict refinement (legitimate even though all six nonconstant profiles distinct would in fact allow more strict samples). All 30 oriented tail pairs must be checked separately before claiming a global N=6 improvement. A positive-tail-drop six-label amplification module is the 15 pairs with left rank smaller than right; that covers the relaxed residue condition of the earlier conditional module lemma, without requiring extreme tail offsets.

## 5. Complete global six-label exclusion

All four independent partition inventories are now complete, and every run exited zero with no accepted candidate:
* positive-tail-drop, both words full: 15/15 rank partitions, 366,866 compatible-ranked record pairs tested, 10,174 marked-threshold cubic-automaton rejections, zero survivors;
* negative-tail-drop, both words full: 15/15, 55,148 tested, 4,490 augmented automaton rejections, zero survivors;
* positive-tail-drop, at least one word uses fewer than six labels: 15/15, 824 tested, 176 full-grid augmented automaton rejections, zero survivors;
* negative-tail-drop, at least one word uses fewer than six: 15/15, 326 tested, 128 full-grid augmented automaton rejections, zero survivors.

Thus across all 60 partitions the search makes 49,800,060 prefix visits, 30,886,950 long-word records, 824,021,128 candidate marking records before rank expansion/deduplication, and 423,164 compatible-ranked record-pair tests, of which 14,968 reach and fail the augmented cubic automata (all the others fail earlier necessary filters). These are aggregate repeated-partition counts, not counts of unique words across partitions.

By the nonconstant-coefficient grouping, common-tail and effective-alphabet reduction of section 4, every actual six-label seven-mark scenario is included in one of these 60 partitions. Therefore the general finite upper is genuinely
\[
                    \boxed{M_{\rm pair}(6)\le6}.
\]
It covers arbitrary real coefficients, arbitrary distinct real offsets, arbitrary positive displacements (not necessarily common, infinitesimal, or regular), weak ties and unused labels, and both signs of the common-tail offset drop. Larger counts are excluded by dropping marks. It is an upper bound only; no six-label six-pair witness is claimed. In particular no six-label/seven-pair positive-drop finite module exists even under the relaxed residue condition, ruling out that proposed route to asymptotic 8/5 amplification. Other larger modules and the unrestricted linear asymptotic conjecture remain open.

Replay files and corresponding literal outputs:
* replay.js / positive-full-results.json;
* replay-negative.js / negativeRows.json;
* replay-unused.js / unusedRows.json;
* replay-unused-negative.js / unusedNegativeRows.json;
* replay-control.js / control-results.json.

The first two use only intermediate thresholds contributed by marked donor pairs, sufficient for full-word scenarios. The latter two use all-grid intermediate levels and weaker strict-symbol assumptions for at-least-one-unused scenarios. Each program enumerates precisely its 15 tail-rank partitions, and all six ranks are considered in its topological ordering even if the word does not use all six labels. The controls include the genuine source N=7 seven-pair words and the former six-label necessary survivor, in both automaton variants.

The necessary-threshold theorem and the direct rejection of the formerly surviving candidate are proved independently of any exhaustive enumeration. This remains a C7 ordinary envelope geometry result: no asymptotic conclusion about arbitrary equal-width marks whose count exceeds N−1 for isolated affine parameters.
