# Every insertion-maximal DS3 word is endpoint-tight

This is a uniform exact combinatorial strengthening of the endpoint
transition charge, independent of geometry, alphabet size, or any
particular extremal-word enumeration.

## Theorem

Let W be a Davenport–Schinzel word of order three on n active labels:
adjacent labels are different and no two labels alternate five times.
A pair is used when some actual adjacent transition joins its labels.
Let E be the number of used unordered pairs and L the length.

If W is maximal under insertion of a **single existing label** at
any one slot (including the two ends), then

`L = E + 2n - 1.`

More constructively, every used pair that is not tight in the
endpoint charge supplies a specific legal single-label insertion.
Consequently every DS3 word is a subsequence of an endpoint-tight
word on exactly its original alphabet, obtained by finitely many
such insertions. Choosing further legal insertions reaches a
single-insertion-maximal word with the same equality.

The endpoint-tight property alone is not sufficient for maximality.
The word ABACABDBDCD is a tight four-label counterexample, with a
legal insertion.

## 1. Recall the endpoint charge

Project a used pair onto its two labels and compress adjacent equal
labels. Rename them A, B in order of first appearance. Its projection
has the form AB, ABA, or ABAB. Every actual transition on the pair
crosses one of its projected boundaries, at most once per boundary.

There are 2n−2 endpoint events: first-in of every nonglobal-first
label, and last-out of every nonglobal-last label. An actual
transition may occupy two events simultaneously. For each used pair,
the transition count minus one is at most its number of endpoint
events. Equality holds exactly when its projection is ABAB and its
middle boundary B→A is an actual adjacency. Summation gives
L≤E+2n−1, and equality iff every used pair has that property.

The following direct insertions repair every possible defective pair.

## 2. Two projected runs AB

Because the pair is used, the last A is immediately followed by the
first B. Insert A immediately after that B. Against B the pair
projection becomes ABA or ABAB. Against every other label X, no X
lies between the old last A and the newly inserted A, so the
compressed A/X projection is unchanged. The inserted A is not
adjacent to another A, because the old A was its last occurrence.
This is a legal insertion.

## 3. Three projected runs ABA

Suppose first that the last B is immediately followed by an A.
Insert B immediately after the global last A. It has no equal
neighbor, and its A/B pair projection becomes ABAB.

It remains to exclude a forbidden alternation with X≠A,B.
The inserted B is later than every original B, so it can only
increase the compressed B/X length if some X lies between the
old last B and the new B. Considering all possible projections:

* If X first occurs before B first occurs, an X after the old last
  B implies the old pair projection is XBX (it could not already
  be XBXBX). For insertion to give five runs XBXBX, X must also
  occur after the insertion. The initial A immediately following
  the old last B, the X between that position and the global
  last A, that last A, and the X after it, together with the first
  pre-B X, give XAXAX in the original word. Contradiction.
* If X first occurs after B first occurs, a forbidden extension
  requires the original pair projection B X B X, with X in the
  last run before the new B. Then X had an occurrence before the
  old last B, and another after the A just following that B but
  before the global last A. Since A first occurs before B first
  occurs, these occurrences give A X A X A in the original word.
  Contradiction.

Cases with fewer runs, or a last projected B with no intervening X,
cannot make five alternating runs. Therefore the insertion is legal.

If instead the first boundary A→B is actual, reverse the entire
word. Its A/B projection is still ABA and its last B→A is now
actual. The previous argument gives a legal insertion; reversing
back places B immediately before the global first A. This covers
both actual boundaries, including when both occur.

## 4. Four projected runs ABAB, missing the middle adjacency

At least one of the two outer boundaries must be actual, because
the pair is used. Assume first that A→B at the first boundary is
actual. Let i be the last position of B in its first projected run,
and j the first A in its second projected run. The missing middle
adjacency means i+1<j.

Insert A immediately after i. The A/B projection does not change.
This slot is in the A-free gap whose preceding A is immediately
before the first B, and whose following A is j. In particular the
gap starts with the global first B.

For a different label X, an insertion of A between two consecutive
original A occurrences can create a forbidden length-five pair
alternation only if X has an occurrence on each side of the insertion
inside this same A-free gap: otherwise in the A/X projection the
inserted A duplicates one of the two bounding A runs. Suppose such
X occurrences exist. The first B at the beginning of the gap,
the X before i, B at i, the X after i but before j, and a later B
in its final projected run form B X B X B in the original word.
Contradiction. Thus every pair remains DS3. The insertion has no
equal neighbor because the middle B→A was not actual.

If the final outer boundary A→B is actual instead, reverse the
word and exchange A,B. The previous proof gives a legal insertion,
which in the original order is B immediately before j.

## 5. Consequences and limitations

Every used pair violating the sharp endpoint condition thus admits
at least one of these single insertions. A single-insertion-maximal
word cannot contain any defective used pair, proving the theorem.

Repeatedly repairing defective pairs terminates: a DS3 word on a
fixed n-label alphabet has finite maximum length, for example the
elementary endpoint bound with E≤binom(n,2). Until endpoint equality
holds, a legal repair always extends by one position. Continuing to
arbitrary insertion maximality likewise terminates.

In such a maximal word, every used pair has aligned first/last
orders and has exactly one actual middle transition, directed from
the later-first label to the earlier-first label. All remaining
actual transitions are forward and are first-in or last-out, never
both (the AB case is absent). Thus the undirected transition graph
can be read exactly from the backward transitions relative to the
first-appearance order, each edge once.

This is a statement about abstract DS3 words, not physical
realizability of an inserted label by cubics preserving all other
sample times. It does not imply an unrestricted linear geometric
bound. It gives a stronger exact normal form for the combinatorial
objects whose longest whole-axis realizations we study.

## Independent exhaustive replay

Run `node check.js`. It enumerates all canonical DS3 words with each
of n=2,3,4,5 active labels, without length cutoffs, independently
computes exact pair projections and boundary positions, tries every
applicable prescribed insertion (including both outer boundaries
when present), and validates the resulting entire word by direct
pair-run counts. It also directly checks maximality for all tight
words and confirms that the converse fails. There are 17,976 words,
58,850 defective used pairs and 69,069 distinct local repair slots
summed over the words. The maximal counts are 1,3,17,167, all tight.
The proof does not depend on this finite enumeration.
