# A Catalan state space for order-three words; exact cubic maxima through eleven labels

**C7.** Baseline main 5b37c1bab08764f318f8a4bb2395873afb7415732291c39c70527eaa25adbb15,
research 470b81755a3d00c4adba1d659734e32604bf268b9185c77cbfa06f1e2bda2e13.
For order three, a word has no equal neighbors and no alternating
subsequence of length five. An actual upper envelope of distinct
whole-axis cubics always has those properties. Our
[explicit cubic fan](../cubic-fan-small-extrema/README.md) attains
\(5n-8\) runs for any \(n\ge3\); its previously certified abstract
maxima were through seven labels.

**Results.** Compress the order-three word-prefix extension problem
to a 312-avoiding permutation and the count of unseen labels. The
reachable state count is exactly
\[
                       1+\sum_{r=1}^n (n-r+1)C_r,\qquad
 C_r=\frac1{r+1}\binom{2r}r.
\]
For example, eight labels requires only 2,975 states, instead of
enumerating over a billion individual prefixes. This recovers the
known abstract maximum-length values independently, determines
counts of canonically named maximizers, and proves that the **actual
whole-axis cubic** maximum is exactly \(5n-8\) for **\(4\le n\le11\)**:
in particular 32, 37, 42 and 47 for \(n=8,9,10,11\).
For \(n=12\) the abstract maximum is 53 and is attained by a single
canonical word; the cubic maximum remains either **52 or 53**.
We do not claim a 53-run cubic realization or a proof of
nonrealizability.

Dirksen's [1976 paper](https://oeis.org/A002004/a002004_1.pdf) and
the [classical table A002004](https://oeis.org/A002004) call
this *degree four*, excluding a subsequence with four switches
(five occurrences); we use the modern *order three* convention.
The length agreement is a consistency check, not a claim that the
abstract lengths are new. [Gardy–Gouyou-Beauchamps](https://www.numdam.org/item/ITA_1992__26_5_387_0/)
also study Catalan structures in enumeration of DS words, with
different enumeration questions. No literature-priority claim is made
for our state recurrence.

## 1. Remove dead labels; update a recency permutation

In a prefix, a seen label \(x\) is **dead** exactly when some
two-label projection of four runs ends in the other label \(y\).
Appending \(x\) would then produce five runs; any valid extension
still cannot use \(x\), so it may be permanently removed from
further consideration. The remaining seen labels are **live**.
A dead/live pair can never impose any new restriction on the live
label as we continue, since the dead label cannot reappear. Unseen
labels never face this restriction.

Order the live labels from oldest to newest *last occurrence*,
and replace each by its rank among the live labels in *first
occurrence* order. This gives the permutation \(\pi\); let \(u\)
be the number of unseen labels. For a pair of live labels, its
projected run count is 2 or 3: both have been seen, and a count of
4 would have killed the earlier-last label. A count of 3 has the
same first and last label in this projection, and a count of 2 has
different first and last labels. Consequently the pair has three
runs exactly when it is an inversion in \(\pi\).

Appending the next unused label appends the new largest rank to
\(\pi\) and decreases \(u\). Appending a live label of rank \(x\)
other than the last symbol (the rightmost entry) sends it to the
rightmost position. Exactly the entries \(y<x\) on its right die:
those pairs were inversions and reach their fourth run ending in
\(x\). All other entries survive; relabel the surviving first
ranks in order. This proves that the transitions depend only on
\((\pi,u)\), not on the deleted labels, and that all transitions
correspond to legal moves. Appending a live non-last label never
has more pair runs before the move than the rule assumes.
One may stop at every state.

## 2. Exactly the Catalan family of states

No live permutation can contain a 312 pattern. If \(a<b<c\) in
first-occurrence rank have last occurrences in order \(c,a,b\),
the first \(a,b\) and the last \(a,b\) together give \(a\,b\,a\,b\)
in the pair projection, since the last \(a\) follows the first \(c\).
Its projection has exactly four runs ending in \(b\), so \(a\)
would be dead.

Conversely let \(\pi\) be any 312-avoiding permutation of \(r\)
entries, written \(L\,1\,R\). Every entry in \(L\) is less than
every entry in \(R\): otherwise the larger entry of \(L\), the
minimum, and a smaller entry of \(R\) form 312. Introduce label 1
first. Inductively realize \(L\) on the next \(|L|\) labels
while 1 remains at the far left in the recency list. Its moves
never affect the already-seen older label 1. If \(L\) is
nonempty, append 1 to put it after \(L\), killing no label because
1 is least in first rank. Then inductively realize \(R\) on the
remaining labels. They all arrive after \(L,1\), and moves within
\(R\) do not affect the earlier recency group. This constructs
the desired state without a death, starting either empty or with
just its first label already introduced.

For exactly \(n-r-u\) dead labels before constructing the state
with \(r\ge1\), first introduce them using the prefix
\(1,2,1,2,3,2,3,4,3,4,\ldots\), stopping after each completed
four-run pair as needed; at that point only the newest label
remains live. Start the previous construction with that label.
Hence every permutation just characterized and every
\(0\le u\le n-r\) really occurs. No nonempty word has zero live
labels because the current winner is last for all its pair
projections. The split \(L\,1\,R\) gives the usual Catalan
recurrence, proving the exact state count stated above.

## 3. Exact recurrence, counts, and geometric consequence

For each state compute the longest extension length, taking the
maximum of 0 and one plus the value of every legal successor.
Count ties by summing the numbers of longest extensions of the
maximizing successors. The graph is acyclic: a move either
decreases \(u\), decreases the number of live labels, or, when
neither changes, increases the number of inversions (at least
one entry is to the right of the moved label, all those entries
are larger if there is no death, and only those inversions
change). Lexicographically order \(u\), live-label count, and
the negative inversion count. Every move decreases this
potential. To count up to canonical naming, only one new-label
choice is allowed. Two different live-label choices are genuinely
different extensions even if their next compressed states happen
to coincide. For each original prefix, relative names of live
symbols recover the available actual labels.

The implementation uses \(O(n^2)\) work per state and a packed
permutation key. The run-length and count outputs are:

| \(n\) | abstract maximum | canonical maximizers | memo states |
|---:|---:|---:|---:|
| 5 | 17 | 1 | 99 |
| 6 | 22 | 1 | 295 |
| 7 | 27 | 1 | 920 |
| 8 | 32 | 1 | 2,975 |
| 9 | 37 | 1 | 9,892 |
| 10 | 42 | 2 | 33,605 |
| 11 | 47 | 60 | 116,104 |
| 12 | 53 | 1 | 406,615 |
| 13 | 58 | 107 | 1,440,026 |
| 14 | 64 | 2 | 5,147,877 |
| 15 | 69 | 436 | 18,550,573 |

Comparing with the analytic fan gives sharp whole-axis cubic
maxima through 11; at 10 and 11 no claim is made that all the
abstract maximizers admit cubic realizations. At 12 the only
candidate for going beyond 52 is the canonical word
**ABACADAEAFAFEDCBGBHBHGCICIGDJDJGEKEKGKJIHFLFLHLILJLKL**.
A strict rational sample-winner realization of this word
would suffice: its 53 different successive sampled winners
already match the abstract upper bound, hence no hidden
additional runs could remain anywhere on the axis. A finite
numerical search without such a certificate cannot decide the
remaining unit gap.

**Reproduction.** Compile **enumerate.cpp** with
**c++ -O3 -std=c++17** and run separately with arguments
1 through 15; compare with **CHECK.txt**. The program checks
the reconstructed word by the literal pair rule, verifies the
Catalan state counts, and guards against intermediate counter
overflow. The prior fan pack contains exact rational
whole-axis witnesses; no floating-point value is used for the
abstract upper bounds or the geometric exactness conclusions.

