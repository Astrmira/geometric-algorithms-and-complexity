# C7: the whole-axis cubic maxima at 12–15 labels

**Result.** The maximum number of strict upper-envelope runs
of $n$ whole-axis cubic polynomials is exactly **53, 58, 64,
and 69** for $n=12,13,14,15$, respectively. In particular the
unique canonical 53-run abstract word at $n=12$ is actually
realized by genuine cubics on the whole real axis. This
closes the previously recorded 52-versus-53 gap.

Baseline main `5b37c1bab08764f318f8a4bb2395873afb7415732291c39c70527eaa25adbb15`
and research
`95a224beeb027a4cb7ac652e1fd66f455b326d08caaa63682c1cbe008b5db5aa`.
This uses the earlier
[Catalan upper-bound recurrence](../cubic-catalan-extrema/)
and improves its finite *geometric* conclusions, not the
known abstract Davenport–Schinzel lengths. For $n=13,14,15$
we realize one abstract maximizer apiece, not all possible
maximizing words. Together with the
[small-alphabet constructions](../cubic-fan-small-extrema/)
and the previous comparison, this gives exact geometric run
maxima through 15. No linear or asymptotic improvement, or
maximizer classification beyond this scope, is asserted.

| labels | exact cubic runs | exact finite strict comparisons | integer coefficient scale |
|---:|---:|---:|---:|
| 12 | 53 | 583 | $2^{18}$ |
| 13 | 58 | 696 | $2^{19}$ |
| 14 | 64 | 832 | $2^{19}$ |
| 15 | 69 | 966 | $2^{21}$ |

The minimum normalized winner margins are in `CHECK.txt`.
In every certificate all pair differences have simple
roots, no three polynomials share a real or complex
intersection coordinate, and the two tail polynomials
have the unique smallest and largest leading coefficients.

## Exact lower and upper bounds

The entire geometric lower bound is the small
`WITNESSES.json` file. For each row the probe coordinates
are $x=q/T$, where the $q$'s are strictly increasing
integers and $T=1000$, and the polynomials are
$(A x^3+B x^2+C x+D)/S$ with integer tuples $(A,B,C,D)$.
For every probe, `check.py` computes
$$
       ((Aq+BT)q+CT^2)q+DT^3
$$
for all labels and checks that the nominated winner
exceeds every other label. Because $S T^3>0$, these are
literal integer certificates, not rounded switch times
or floating decisions. The distinct adjacent probe
winners force that many whole-axis runs.

Conversely, any such envelope yields an abstract order-three
word: no adjacent repeats and no two-label alternation of
length five, since that would force four roots of one
nonzero cubic difference. That abstract recurrence's maxima
at the four sizes are 53, 58, 64, 69. Its code at the
fixed baseline is `abstract.cpp` in this package for
convenient full reproduction. Its exact output records
the numbers of canonical abstract maximizers
$1,107,2,436$ and the full Catalan state counts.
Thus none of the exhibited envelopes can have hidden
extra runs anywhere, even in between probes or off
the sampled interval. There is no need to infer the
upper bound from numerical root finding.

For additional stability checks the verifier computes
each integer cubic discriminant and each pairwise
difference gcd for triples over rational coefficients.
These ensure all actual switches are transverse and
involve exactly two maximizers; the finite strict
probe comparisons themselves already persist in an
open coefficient neighborhood.

## How the realizations were found

The numerical discovery was only used to choose
candidate integers. It exploited pairwise root
information not present in the previous initial fixed-grid
or arbitrary-timing searches. If a two-label projection
has four alternating runs, the positive-leading
difference $p_j-p_i$ for first-appearing $i$, later $j$,
must have one real simple root in each gap between
the last probe of a run and the first probe of the
next. All three roots are so accounted for.

An increasing affine change sets the first and last
probes to 0 and 1. Subtract $p_A$ and positively scale
so the last label's leading coefficient is 1;
this is possible for a maximal-run realization
because the first and last winners must be the
two tails and some differences have three roots.
Write $a_i,b_i,c_i,d_i$ for cubic through constant
coefficients. For a saturated pair put
$\Delta a=a_j-a_i>0$. The vector
$$
    (-\Delta b,\ \Delta c,\ -\Delta d)
    =\Delta a\,(e_1(r),e_2(r),e_3(r))
$$
has lower and upper bounds given by the elementary
symmetric functions of the three lower and upper
gap endpoints, respectively. The roots lie in $[0,1]$.
For the four chosen words every letter is reached from
$A$ by saturated directed pairs. These paths permit
the bounds $a_i\in[0,1], b_i\in[-3,0], c_i\in[0,3]$,
$d_i\in[-1,0]$, by telescoping
the pair bounds. At fixed probes these are linear
constraints on coefficients. A shared signed margin
permits finding a direction even when the strict
system is infeasible at the initial probe list.
Optimizing ordered probe positions outside this LP
found the four positive candidates; they were then
rounded and rechecked by integers. None of the LP,
progress trail, or numerical tolerances is part of the
theorem certificate.

This distinguishes the problem from the classic
[Wiernik–Sharir segment realizations](https://doi.org/10.1007/BF02187894)
or a claim that an extremal word works on any
prescribed schedule.

## Reproduction

```sh
python3 -B check.py | diff - CHECK.txt
c++ -O3 -std=c++17 abstract.cpp -o /tmp/c7-catalan-check
for n in 12 13 14 15; do /tmp/c7-catalan-check "$n" || exit 1; done | diff - ABSTRACT.txt
sha256sum -c SHA256SUMS
```

The $n=15$ Catalan replay visits 18,550,573 states
and is the expensive check. The complete geometric
comparison of all four witnesses is standard-library
Python and much smaller.
