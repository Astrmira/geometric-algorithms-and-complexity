# C7: exact cubic envelope maxima at 18–21 labels

**Result.** The exact maximum number of strict whole-axis cubic
upper-envelope runs on 18, 19, 20 and 21 labels is **86, 92, 98, 104**,
respectively. At 22 labels, we certify an actual **109**-run envelope and
a universal upper bound **110**; the last run is unresolved. In addition, there are exactly **two** canonical 81-run
words on 17 labels; both are realized, by reflection of the preceding
[17-label certificate](../cubic-extrema-sixteen-seventeen/). The geometric
lower bounds here use integer cubics and rational probe coordinates.

Baseline research `dfe627b43ab169051c17353ab0980ae7ef06c0801f7b1f504622cb0c49810c6c`.
Active winner words are compressed across isolated contacts. These are
finite results, not a resolution of the [general weak polynomial realization
question](https://doi.org/10.1007/s00454-001-0069-0).

## Upper bounds

A cubic envelope has no five-term two-symbol alternation, since four
crossings of a nonzero cubic difference are impossible. An abstract upper
bound therefore transfers directly. [Stanton–Dirksen (1976), §4, p. 47](https://oeis.org/A002004/a002004_1.pdf?b%27%27=#page=7)
record Mills's exact abstract values of 86, 92 and 98 at 18–20; their
notation $N(4,n)$ is modern $\lambda_3(n)$. This does not by itself give
whole-axis cubic witnesses.

Here is also an elementary derivation of the upper bounds at 21 and 22
from the 20-label value. Let $W$ be a DS3 word on $n\ge2$ labels of
length $L$. Deleting a letter $a$ and suppressing equal neighbors
loses exactly $k_a+e_a$ positions, where $k_a$ is its multiplicity and
$e_a$ counts occurrences with equal immediate neighbors. Only its
first and last occurrence can have equal neighbors: for a middle
occurrence, the two neighbors and an earlier and later $a$ make an
$a\,b\,a\,b\,a$ subsequence. Two deletion merges cannot share an
occurrence of their common neighboring letter, since that would give
$b\,a\,b\,a\,b$. The initial and final occurrences of the entire
word cannot be flanked, so the total is at most $2n-2$.
Summing $L-\lambda_3(n-1)\le k_a+e_a$ over all $n$ letters gives
$$
  \lambda_3(n)\le
  \left\lfloor\frac{n\lambda_3(n-1)+2n-2}{n-1}\right\rfloor.
$$
This is also the order-three specialization of the Rennie–Dobson
recurrence recorded in [Stanton–Dirksen, §7](https://oeis.org/A002004/a002004_1.pdf?b%27%27=#page=9).
Plugging in $\lambda_3(20)=98$ gives at most 104 at 21, and plugging in
104 gives at most 110 at 22.

## Discovery and exact verification

If a new letter appears $k$ times, let the $k-1$ internal gaps and the
two exterior pieces be the stretches of old labels around it. For each
old label $a$, the two-label projection has exactly
$1+2g_a+\ell_a+r_a$ runs, where $g_a$ counts internal gaps containing $a$
and $\ell_a,r_a$ record its presence in the exterior pieces. Thus the
allowed insertions are exactly those with pairwise disjoint internal
alphabets and none of their letters present in both exteriors. Old
letters' mutual alternations do not change. A split of an old run
can occur only at the first or last insertion, for an inside split
would put its old label in two internal alphabets. This gives short
positive searches: add one letter to the preceding 17-label extremizers
with three occurrences and two splits (gain five), then add letters
with four occurrences and two splits (gain six), taking several distinct
candidates each time. No completeness at 18–21 is inferred from this
construction.

The selected words then get actual cubics by optimizing ordered probe
gaps and a signed-margin linear program with the saturated-pair Vieta
boxes described [previously](../cubic-exact-twelve-to-fifteen/). Their
locations and coefficients are rounded, and `check.py` verifies strict
winner, discriminants, absence of triple intersections and the tail
ordering by exact arithmetic. `sweep.py` independently isolates every
pairwise real root by exact Sturm variation counts and checks the winning
cubic between successive disjoint root intervals, including both tails.
`schedule.py` certifies full timing rank at the witnessed schedules.

The 17-label catalog, `ABSTRACT17.txt`, is the full optimal enumeration
from the [prior dense program](../cubic-extrema-sixteen-seventeen/dense.cpp).
Reverse either word and rename letters in order of first appearance to
obtain the other. The transformation $x\mapsto 1-x$ on its already
verified geometric witness realizes the reverse order, then renaming
keeps the labels canonical.

## Replay

```sh
python3 -B check.py | diff - CHECK.txt
python3 -B sweep.py | diff - SWEEP.txt
python3 -B schedule.py | diff - SCHEDULE.txt
python3 -B replay.py
sha256sum -c SHA256SUMS
```

To regenerate the 17-label abstract catalog, compile the prior `dense.cpp`
and run it with arguments `17 0`; this is an exact replay of 245,716,095
Catalan states. The geometric checks use standard-library Python.
