# Complete four-letter cubic envelopes and a five-letter timing obstruction

**C7.** Based on main 5b37c1bab08764f318f8a4bb2395873afb7415732291c39c70527eaa25adbb15 and research 85942ce6ff9c7957a6d8cd46384a2594e124de44aa2267acde6d925d0cf591eb as read at the start of this pass. This extends the [three-letter theorem](../cubic-switch-matroid/README.md).
A word records the strict winners on the whole real axis of an envelope
of pairwise distinct polynomials of degree at most 3, suppressing
neighbor duplicates and ignoring isolated ties.

**Theorem.** On at most four active labels, a word with no adjacent
repeats is a cubic envelope word iff:
1. no two symbols alternate in a subsequence of length 5; and
2. if the two tail symbols are equal, no two symbols alternate in
   a subsequence of length 4.

In addition, *equally spaced* times always suffice under these
conditions. For four distinct active labels with different tails,
there are precisely **491** words up to renaming; every one has a
stable integer witness with switch coordinates \(2i-m\)
(\(i=1,\ldots,m-1\), where \(m\) is the word length), no additional
maximum ties, and strict cubic leading-coefficient dominance on
both tails. The given times lie in an open set of realizable
schedules of each of these words.

**Timing cannot be dropped in five labels.** The 13-run word
\[
  W=A\,B\,A\,C\,D\,A\,D\,B\,E\,B\,C\,E\,D
\]
has a stable whole-axis cubic realization at the switches
\[
     (0,1,2,3,4,5,6,7,8,25,26,27)
\]
but not at **any equally spaced** switches, even allowing extra
isolated ties. Both outcomes hold on nonempty open sets of time
schedules. Thus an actual realizable word with only 12 switches
can fail to be time-universal, well below the 15-switch general
dimension ceiling for five cubic labels. We do not assert a
time-universality classification for four labels or a free-time
classification for five and more.

## 1. Necessity and the common-tail case

Five alternating winners would require at least four distinct
crossings of one polynomial difference, impossible at degree 3.
If the same label wins the two tails, no other polynomial can have a
different cubic coefficient (otherwise their difference has opposite
signs on the two tails); subtract the common cubic term. The
difference degree is then at most 2, which precludes four alternating
winners. These arguments also allow isolated maximum contacts.

For sufficiency in the common-tail case, the intervals from first
to last appearance of each label, including their entire runs, are
laminar. Crossing intervals would make an \(ABAB\) subsequence.
Nor can an ancestor appear inside the interval of any proper
descendant: its exterior appearance together with an interior
one alternating with the descendant's two endpoints would give
four alternating symbols. Thus the deepest interval at a non-switch
point is its intended label. The tail label is the root and gets
polynomial zero. If label \(b\) has support interval \((l_b,r_b)\)
under parent \(a\), take
\[
                  p_b=p_a+(x-l_b)(r_b-x).
\]
At each point all ancestors of the intended label are lower
(all path increments positive), while an off-path label first
departs into a disjoint closed support (outside the current
switch boundaries), with all further increments also negative.
Hence the intended label is strict on every open run. This
argument works for arbitrary prescribed times, and any number of
labels in the common-tail case. Up to three labels with distinct
tails the [existing theorem](../cubic-switch-matroid/README.md)
also handles arbitrary times.

## 2. An independently checkable finite proof for four distinct labels

Canonicalize by naming symbols in order of first appearance.
Enumerate from `A` by appending any nonneighbor symbol among the
already named ones and the first unused symbol, rejecting any prefix
with five alternating appearances of two symbols. The search terminates:
between adjacent occurrences of one fixed symbol, any other symbol
can occur in at most one of its internal gaps, else there is an
alternation of length 5. On \(n\) labels this bounds every label's
multiplicity by \(n\). Retain all complete four-label words with
distinct tails. The counts by length 4 through 12 are
\[
    1,\ 5,\ 20,\ 59,\ 117,\ 145,\ 103,\ 36,\ 5.
\]

The file `cert.tsv` gives three integer cubics per word (\(p_A=0\)).
One can verify the entire table with integer arithmetic in
`check.py`, without the optimizer that found the integers.
In each run, subtract every other polynomial from the winner's.
For a bounded run \((l,r)\), the four cubic Bernstein coordinates
of a difference \(q\) after rescaling to \([0,1]\), here multiplied
by 3, are
\[
  3q(l),\quad 3q(l)+(r-l)q'(l),\quad
  3q(r)-(r-l)q'(r),\quad 3q(r).
\]
The middle two are positive. The endpoints are positive except
for an adjacent winner to which the given endpoint is a switch,
where they vanish. On a tail the four ordinary coefficients of
\(q(v\mathbin{\pm}s)\) (\(s\ge0\)) are positive except for the
constant at the intended switch tie, where it vanishes. These
signs prove all open-run comparisons, strict dominance at
infinity, and simple active crossings. No subdivision or
implicit comparison between sample points is needed. The checker
verifies that the table exactly equals the exhaustive word set.

Further, the linear switch-evaluation matrix has full row rank
at the tabulated schedules. Keep the nonpivot coefficients fixed
and solve the switch equations for the pivot columns in some
neighborhood of each schedule. Their solutions vary continuously
and all nontied Bernstein and tail inequalities remain strict,
giving the open-set claim.

## 3. A five-letter word whose feasibility depends on the times

The same integer signs verify the displayed stretched schedule
of \(W\): see `five-positive.txt`. The coordinates differ
from a translated unit-spaced list only by lengthening the gap
between switches 9 and 10 from 1 to 17. Its equality matrix has
full row rank 12, so its feasibility persists in a neighborhood.

For the negative result, normalize \(p_A=0\), and take switch
coordinates \(1,\ldots,12\); any equally spaced schedule is
affinely equivalent. In order, write \(L_i=p_{W_i}(i)-p_{W_{i+1}}(i)\)
(for labels indexed from 1). Every \(L_i\) is zero. Because the
adjacent winners are maximal at their shared switch by continuity,
these five further gaps are nonnegative:

| Gap | Weight |
|---|---:|
| \(p_B(7)-p_C(7)\) | 210 |
| \(p_B(10)-p_E(10)\) | 648 |
| \(p_C(4)-p_A(4)\) | 950 |
| \(p_C(11)-p_D(11)\) | 174 |
| \(p_D(6)-p_C(6)\) | 287 |

By equating the moments \(1,i,i^2,i^3\) at each label, their
weighted sum is exactly the combination of the \(L_i\) with
weights
\[
  (88,135,-340,300,780,217,-42,-108,-432,445,432,108).
\]
It is zero, so each gap is zero. The 12 switch rows and the
five gap rows together have rank 16 on the 16 nonbaseline
coefficients (switch rows alone have rank 12), also checked
exactly. Thus all five polynomials would be identical.
This contradiction proves impossibility without any assumption
about unrequested isolated ties or simple crossings. The five
projected rows on the four-dimensional equality kernel have
rank four and a strictly positive dependency; both persist for
nearby schedules by continuity of a pivot basis and of its
one-dimensional dependency. All five winner-gap comparisons
continue to be at specified switches; the failure is open.

## 4. Singleton extension and scope

Deleting a label that occurs once and compressing neighboring
duplicates is a useful reduction for *sufficient* realizability.
Suppose the reduced word has a stable whole-axis cubic witness.
If the label was internal and the neighbors were distinct,
choose a small insertion interval \((l,r)\) straddling their
old switch. If they were the same, choose it inside their run.
Take a common polynomial translation so the old envelope \(F\)
is everywhere nonnegative. Draw the affine line \(L\) through
\((l,F(l)),(r,F(r))\), and insert the quadratic
\(L(x)+K(x-l)(r-x)\) for large positive \(K\). On \((l,r)\)
the line plus the bump beats \(F\): the required ratio is
bounded near endpoints by local Lipschitz continuity, and on
the compact interior by continuity. On the exterior the correct
strict opposite comparison follows similarly at the endpoints
and on compacts, and at infinity since \(F\ge0\) while the
quadratic tends to \(-\infty\). Increasing \(K\) gives simple
switches at \(l,r\). If the singleton was on a tail, put the
one new switch \(v\) in the old first or last run and take its
polynomial to be that old tail polynomial plus
\(\mp K(x-v)(1+(x-v)^2)\), with the minus sign on the left.
It beats exactly on the new tail. These constructions also
preserve realizability at prescribed time lists whenever the
reduced word is time-universal (the hidden old switch between
different neighbors is prescribed at any point between \(l,r\)).
Consequently free-time realizability extends to every word that
peels by singleton deletion to the catalog or the common-tail
case; and time-universality to every word that peels to the
previous universal three-letter or the common-tail case.

This proof is for genuine whole-axis polynomials, not just
interpolated winner samples or partially defined line segments
(compare [Wiernik–Sharir](https://doi.org/10.1007/BF02187894)).
The separate maximum length when requiring all schedules is
given by the [odd-degree result](../odd-universal-envelopes/README.md).
No literature priority and no general-purpose algebraic
formalization are claimed. Run `python -B check.py | diff -u CHECK.txt -`
to verify all assertions about the concrete tables and ranks.

