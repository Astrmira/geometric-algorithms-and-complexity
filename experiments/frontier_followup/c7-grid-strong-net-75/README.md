# A 75-point strong-net lower bound on the existing 135-site grid

The earlier [signed 32-bit sample](../c7-int32-621/README.md) realizes
621 prescribed triples; that prescribed family has transversal
number 61. Considering arbitrary bounded open balls on the **same
sample**, every subset hitting all balls with at least three sites
must have size **at least 75**. This is a lower bound, not evidence
that 75 suffices, and not an improvement of the asymptotic C2 gap.

The certificate uses 1,644 exact three-point traces, not an
enumeration of all balls. The first three entries of a TSV row are
the zero-based target sites. The center is the next three entries
divided by the seventh, and the last two are the numerator and
denominator of the squared radius. All 221,940 membership
comparisons are strict and are verified using integers.

Partition the same sites into the five listed groups of size 27.
For the 1,625 within-group traces, the maximal sizes of complements
of hitting sets are 13, 12, 12, 14 and 12, respectively. The exact
DFS includes or excludes a remaining vertex; including it forbids
every possible third vertex completing a trace with some other
already included vertex. Uniqueness of this branch split
enumerates, without duplication, the 4, 324, 222, 50 and 6
maximizers. In any set avoiding all 19 additional cross-group
traces, no three groups can simultaneously attain their respective
maxima. Indeed every pair except groups 2 and 3 (zero-based) has
a cross trace in every union of two local maximizers. Thus at
least three groups lose at least one each, giving complement
size at most (13+12+12+14+12)−3=60, or hitting size at least 75.

Run `python3 -B verify.py | diff - CHECK.txt`. The certificate
does not depend on how the centers were found.
