# Closed form for the final (no unused label) layer of the DS3 survivor DP

In the survivor-state recurrence of monograph chapter 04-counts and
the existing `cubic-extrema-sixteen-seventeen/dense.cpp` replay,
let p be the permutation of r live labels ordered by last occurrence,
with entries their relative first-appearance ranks. With no unused
labels (u=0), an allowable transition repeats a nonfinal entry x,
deletes all entries smaller than x strictly to its right, moves x to
the final position, and standardizes the surviving values.

**Theorem.** For any nonempty permutation p, even without the usual
312-avoidance constraint, the maximum number of transitions in this
abstract recurrence with no further fresh entries equals

    f(p,0) = 2r - 1 - k(p),

where k(p) is the number of right-to-left maxima of p (entries larger
than all entries to their right). For the empty state f=0 by convention.

## Proof

Take a transition at a nonfinal entry x and let d be the number of
deleted entries. Standardization preserves relative comparisons.

If d=0, every entry to the right of x is larger than x. Moving x
to the end creates one new right-to-left maximum and destroys none
of the old ones: previous right maxima before x exceed x, and
previous right maxima to its right also exceed x. Thus k'=k+1.

If d>=1, every old right-to-left maximum that survives remains a
right-to-left maximum after the transition. One before x exceeds x;
one after x that survives also exceeds x, because otherwise it would
be deleted; all other original comparisons are preserved and x itself
ends at the last position if it was a right maximum. Hence k'>=k-d.

Let F=2r-1-k. After the transition the new live count is r-d. If
d=0, F decreases by exactly one. If d>=1, the decrease is
2d+k'-k >= d >= 1. Thus no continuation lasts more than F moves,
which is a nonnegative integer vanishing at r=1.

Conversely, whenever r>1, choose a nonfinal right-to-left minimum
if one exists. It deletes no entries and decreases F by exactly one.
If no such minimum exists, the final entry must be the global
minimum (the global minimum is always a right-to-left minimum).
Choose the penultimate entry, which deletes exactly that final
entry. Before the move both of the last two entries are right-to-left
maxima, and the removed minimum is the only lost right maximum; all
earlier entries preserve their status. Consequently k'=k-1,
and F again decreases by exactly one. Repeat until r=1. This gives
exactly F transitions and proves equality.

## Consequence for the computational recurrence

There is no need to allocate, rank, or recursively expand any
u=0 Catalan state when computing the dynamic-programming extension
lengths. The answer is read by a single backwards scan of the
permutation. In enumeration/counting one must still traverse the
eligible transitions of these states as required; the closed form
provides their exact continuation-length pruning.

The published 17-label dense DP reports a conceptual total of
245716095 states. The u=0 layer alone contains sum_{r=1}^{17} C_r
states; the other layers can retain exactly the previous recurrence.
Thus the formula is an exact shortcut, not a heuristic change to
word legality or the enumeration of near-maximal paths. If a
diagnostic counts actual expanded states, it must adjust the expected
state count to exclude the shortcut layer.

## Independent finite control

The supplied checker computes the old recurrence recursively, without
the formula in its transitions. It compares the closed form on all
23713 312-avoiding permutations of sizes 1 through 10 and, additionally,
all 46233 ordinary permutations of sizes 1 through 8. All comparisons
agree. The unrestricted-permutation control is about the abstract
transition rule; only the 312-avoiding survivor subset arises in the
original DS3 word recurrence.

Run `node check.js`. This analytic formula is separate from any
incomplete enumeration of 139- or 145-letter extremizers.
