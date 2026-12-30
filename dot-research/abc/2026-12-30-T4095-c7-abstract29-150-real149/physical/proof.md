# Literal 149-run whole-axis envelope of 29 rational cubics

The preceding abstract packet proves λ₃(29)=150. Here an exact
rational cubic bank establishes

```
149 ≤ M(29) ≤ 150.
```

This is a strict literal whole-axis lower witness, not just a sampled
word. The rational coefficients and ordered sample times are
specified as integers divided by the common positive D=10^15
in `data.json`. They certify the maximum envelope (negate every
coefficient for a minimum envelope).

The stock is an extension of the previous exact physical 28/144
bank, retaining every old cubic coefficient exactly. The new
canonical label is ASCII backslash (character code 92).
It occurs at zero-based positions 105,107,147 of the new word.
Removing it, compressing equal successive old labels and recanonicalizing
recovers exactly the previous 144-run word. Under that relabeling
every coefficient of all 28 parent polynomials agrees exactly,
not merely up to rounding.

The exact insertion enumeration yielded 523 distinct possible
gain-five descendants of that parent. A fixed-old numerical linear
fit at candidate index 13 (lexically sorted inventory) supplied the
new cubic; the numerical search is discovery only. It has
three new occurrences and two splits. All integer comparison signs
and all pair-root cells are independently checked afterward.

## Exact verification

For a numerator coefficient vector C and integer sample numerator t,
cross-multiply the evaluation by D^4 and compute

```
Σ_{k=0}^3 C[k] t^k D^(3−k).
```

For the recorded 149 ordered sample points all 149·28=4172
winner-other gaps are strictly positive. The smallest exact
cross-multiplied gap is

```
15988117319140648170073619704027926467482400000
```

The independent Node.js BigInt checker evaluates these directly.
The SymPy rational Sturm isolation checker separately verifies these
gaps, verifies all 406 pair DS3 projections, and isolates all real
zeros of all pair polynomial differences. Every root is simple,
and the 1014 real roots are globally separated by pairwise disjoint
rational isolating intervals. It evaluates a rational point in each
of the 1015 open root cells, including both unbounded cells, and
checks that every cell's winner is unique. Compressing consecutive
equal winners gives exactly the recorded 149-letter word, with
148 switches, each attributable to the pair whose isolated root is
crossed. The pair projection run histogram is 102 pairs of two
runs, 25 of three runs, 279 of four runs.

Run:

```sh
node check-int.js data.json
python check.py
```

The supplied search source is optional discovery evidence; it reads
the prior certified bank and the abstract descendants. The proof
depends only on the explicit rational data and exact verifiers.
This lower does not prove M(29)=149 or M(29)=150.
