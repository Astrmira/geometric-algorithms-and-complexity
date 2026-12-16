# C7: exact cubic maxima at 16 and 17 labels; the complete 16-label catalog

**Result.** Sixteen distinct whole-axis polynomials of degree at most three
can have exactly **75 strict upper-envelope runs**, not more. Moreover,
**every one of the 29 canonical abstract order-three words of length 75**
is realized by actual cubics. At each checked geometric realization the
switch-equation rank is 59, attaining the exact parameter ceiling. Yet
**no equally spaced switch schedule works for any of the 29 words**, even
if extra isolated maximum ties are allowed.

**Seventeen labels:** the upper bound from 245,716,095 exact Catalan
states is **81 runs**. The certificate of 81 strict winners has 1,296
integer comparisons and switch rank 63. This gives the exact geometric
maximum as well. We only need and certify one maximizer for this size.

Scope: order labels by first appearance; omit isolated ties and compress
adjacent repetitions. This extends the [12–15 label result](../cubic-exact-twelve-to-fifteen/)
from the same research line, starting at `a7b622aac15294c05f20f8811168e91972f289a5918c5cc137e069de4e7a0d11`.
Abstract λ₃(16)=75 is independently replayed, not a new literature claim;
see the classical convention comparison in the [prior Catalan note](../cubic-catalan-extrema/).
These are exact finite conclusions, not a statement about all alphabet sizes.

## Upper bound and exact list

For a prefix of a DS3 word, discard every label that would create a
five-term alternation if appended: it can never become valid again.
Store the live labels in increasing last-occurrence order, replacing
names by their relative first-occurrence ranks, and store the number
of unused labels. The two-live-label run count is 2 or 3 according as
its two ranks form a noninversion or inversion. Thus repeating a live
label deletes exactly the smaller ranks to its right, and moves that
label to the end; a first occurrence appends the new largest rank. The
current last label cannot be repeated. Moves strictly decrease the
lexicographic triple (unused count, live count, minus inversions).

The live permutation avoids 312, since in a 312 pattern the two smaller
labels already form four runs, so the earlier of those two would instead
be dead. Conversely all such permutations can be built with the
minimum-root decomposition from the Catalan note. A permutation of
length $r$ has a unique split $L\,1\,R$ with $|L|=l$ and $|R|=r-1-l$;
all the elements of $L$ precede all the elements of $R$ in value. If
$r_L,r_R$ are their ranks after normalization and $C_i$ are Catalan
numbers, its rank is
$$
 \sum_{j<l}C_jC_{r-1-j}+r_LC_{r-1-l}+r_R.
$$
This gives a dense collision-free byte array for every (live count,
unused count), unlike a hash table of padded permutation keys.

`dense.cpp` maximizes the extension length by exact dynamic programming.
It counts optimal canonical extensions only after computing lengths, so
ties do not cost an extra counter on all states. Distinct possible next
labels are counted separately even when their standardized successors
coincide. Traversing only optimum edges emits the complete lexicographic
word list: `ABSTRACT16.txt` records the 75 maximum, the 67,310,939
reachable states, and all 29 words. Each successor path is checked
against the original pairwise alternating-subsequence condition.

Any actual cubic envelope gives a DS3 word since a length-five two-label
alternation would force four roots of a nonzero cubic difference.
Thus 75 is also an upper bound on real cubic envelopes.

## Actual cubic realizations

`WITNESSES.json` contains integer coefficient tuples, rational strictly
ordered time probes and their strict winner for all 29 words. To check a
probe $x=q/T$ for a polynomial $(Ax^3+Bx^2+Cx+D)/S$, compare the integer
$((Aq+BT)q+CT^2)q+DT^3$. The 16-label catalog requires **32,625** strict comparisons. These and the extra 17-label comparisons are
checked without floating-point operations. Exact discriminants and
rational polynomial gcds ensure simple pair intersections and no triple
contacts, and checking the extreme leading coefficients gives strict tails.
The DS bound rules out extra runs between or beyond the witnesses.
A common cubic can be added to make every polynomial cubic of exact degree
three.

To discover the certificates, optimize probe gaps and, at each trial,
use a linear program for common winner margin with root-box constraints.
For any four-run pair the three roots of the difference must lie in the
three disjoint inter-run gaps. Vieta inequalities for the elementary
symmetric functions of their gap endpoints are linear in the coefficients
at fixed probes. Rounding candidate witnesses and running the exact checker
is the only acceptance criterion. Reflection $x\mapsto1-x$ plus
canonical renaming gives additional realizations, likewise rechecked.

## Timing: exact local dimension and uniform-schedule exclusion

Write the switch rows as equalities between the two successive winning
polynomials evaluated at the actual switch. After subtracting a common
polynomial and fixing the highest tail leading coefficient difference to
one, the coefficient space has $4(16-1)-1=59$ free parameters. Stabilized
strict witnesses and transverse crossings make the switches analytic
functions locally. The switch Jacobian differs from the evaluated
coefficient matrix by invertible row scalings (one nonzero derivative at
each switch). At every witness, `schedule.py` certifies one invertible
59-by-59 minor. It brackets the switches by exact bisection on a rational
grid, proposes a rounded inverse $B$, and verifies the integer form of
$$
 \|B\widehat A-I\|_\infty+\|B\|_\infty\|A-\widehat A\|_\infty<10^{-7}<1.
$$
For the final term, with the centered time coordinate in $[-1,1]$, the
rowwise derivative bound is $2(3+2+1)=12$. This checks the true matrix,
not just the rational proxy. Thus the 74 actual switches locally form a
59-dimensional analytic surface, and the coefficient tuple is uniquely
determined modulo common polynomials and positive scaling by each
witness's full schedule.

In contrast, set proposed switches to $1,\ldots,74$ and remove only the
first polynomial's four columns, leaving all 60 relative coefficients.
For **every** optimum word these integer equalities have full column
rank modulo the prime 1,000,003, hence over the reals as well. The only
solution assigns identical polynomials, which cannot give strict winners.
An increasing affine change covers all equally spaced schedules. Since
the ranks persist locally and the optimum list is finite, an open
neighborhood of the unit-spaced list is excluded for all 29 words at once.

## Reproduce

```sh
c++ -O3 -std=c++17 dense.cpp -o /tmp/c7-dense
/tmp/c7-dense 16 0 | diff - ABSTRACT16.txt
/tmp/c7-dense 17 | sed -E 's/ canonical_maximizers=[0-9]+//' | diff - ABSTRACT17.txt
python3 -B check.py | diff - CHECK.txt
python3 -B schedule.py | diff - SCHEDULE.txt
python3 -B uniform.py | diff - UNIFORM.txt
sha256sum -c SHA256SUMS
```

The DP needs roughly 65 MiB / 235 MiB for the 16 / 17-label byte arrays, plus small
allocation overhead. The witness/timing checks use standard-library Python.
