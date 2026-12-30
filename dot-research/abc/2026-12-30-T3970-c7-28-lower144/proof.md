# 144 literal cubic runs on 28 labels; exact insertion inventory from the new 27-label extremizer

The rational bank in data.json gives a true length-144 strict whole-axis
upper-envelope word on 28 labels (negate the scores for the lower-envelope
convention). Coefficient rows are ascending and score numerators and time
numerators share D=10^15. All long integers are stored as strings.
Its new label "[" has three occurrences, at the recorded slots; deleting
that label, suppressing adjacent duplicate labels and canonically
renaming yields precisely the newly verified 27-label, length-139 word.

This improves the prior literal geometric lower bound 143 in
`dot-research/abc/2026-12-29T1825Z/`. Its previously established abstract
upper is 145. Thus the current bounds are

    144 <= M_cubic(28) <= lambda_3(28) <= 145.

Neither the geometric nor the abstract 145 possibility is eliminated
globally in this packet.

## Exact literal verification

All 3888 strict rational sample comparisons have positive integer
numerator, minimum 15988117319140648170073619704027926467482400000 over
D^4. There are 954 individually simple, pairwise separated real roots of
the pair differences, isolated in rational intervals of width <=10^-32.
At an exact rational point in each of the 955 full-axis cells including
the unbounded tails, compare every polynomial exactly. The compressed
cell winner sequence equals the displayed 144-letter word, with exactly
143 actual switches; every switch occurs at the single corresponding
isolated pair root. Pair projection run histogram is 90 pairs with two
runs, 25 with three, 263 with four. This is literal, not just sampled.
Independent JS BigInt sign comparisons agree.

## Complete single-new-label insertion control

Fix the specific 139-letter parent in data.json. We enumerate every
adjacent-distinct DS3 word that reduces to it on deleting one new label,
compressing and canonically renaming. Each old occurrence can be left
as is or split exactly once into old,new,old; two splits within one
merged old occurrence would force the forbidden alternating five-run
pair. Each gap between old occurrences, including the two ends, may
contain the new label once or not. Thus scanning old positions and
branching on a gap insertion and/or a split is complete and has no
missing insertion form. The length gain is one per new label occurrence
plus one per split.

The enumerator maintains for every old label the run count and last
symbol of its two-label projection with the new label. Appending an
old symbol increments that projection iff its previous projected
symbol is different or absent. Appending the new label increments
each projection iff it was empty or ended at its old symbol.
Reject any fifth run immediately; projections of two old labels remain
unchanged by the insertion. Suffix pruning is exact: if after the
new label a projection already has four runs and its old label still
appears in the remaining old suffix, there will inevitably be a fifth
run. Once the length gain is reached, an insertion-free suffix is valid
iff no four-run projection ending in the new label has its old label in
that suffix. The implementation uses four bit masks for the cumulative
run thresholds and one mask for the last-old symbols.

The net-gain-six search has 572467 recursive calls and zero descendants.
The net-gain-five search has 556333 recursive calls and exactly 462
distinct canonical descendants; all have three new-label occurrences
and two split old occurrences. Every candidate is independently checked
for the new/old two-label run counts. The stored geometric word is one
of these 462. Run `node check-insert.js` for the complete enumerator and
candidate membership test.

This also provides a small contribution toward the remaining abstract
145 question. The prior nearmax exclusion in `2026-12-29T1825Z` proved
that a 145-run word must admit a loss-six deletion to some 139-run
27-label extremal word. The particular just realized parent has no
gain-six descendant. A global upper of 144 would require excluding
other 139-run parents that admit gain-six descendants; their complete
classification is not proved here.

The 144-run bank was located by fitting an additional cubic in the
fixed parent run windows and then rounding the candidate to rational
coordinates. The proof is the exact fixed bank and root replay,
independent of that numerical search. The parent deletion relation is
checked; no unnecessary claim is made that rational rounding kept
every old coefficient literally identical.

Run `python check.py` with SymPy for the exact literal verification, or
`node check-int.js` for the independent integer sample check.
