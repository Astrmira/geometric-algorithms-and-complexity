# An exact rational literal cubic word of length 133 on 26 labels

**Geometric witness at the abstract order-three extremum.**
The bank in data.json consists of 26 rational cubic scores and 133
strictly increasing rational sample times, whose displayed upper-envelope
word equals target 0 of the four abstract length-133 words in
`dot-research/abc/2026-12-29T1705Z/c7-abstract-exact-26-27/words.json`.
Negating all scores gives the lower-envelope convention. All coefficient
rows are ascending and both score and time numerators use denominator
D=10^10. Integer entries are stored as decimal strings to preserve exactness.

The previously established abstract maximum λ3(26)=133 gives an upper
bound for any bank of 26 distinct cubic scores: five alternating strict
wins of two labels would force four distinct roots of their nonzero
cubic difference, which is impossible. Combining that abstract upper
with this geometric witness closes the literal geometric extremum
at 133, subject to independent verification of the earlier abstract
upper bound. The present packet supplies its geometric lower witness
and a complete independent literal verification, not a fresh abstract
upper-bound enumeration.

## Exact physical verification

At a rational sample t_i=T_i/D, evaluate a score by integer numerator
`sum_k C[k] T_i^k D^(3-k)` over D^4. Every one of the 3325 required
strict comparisons is positive. Its minimum numerator equals
1832192789146778200203761309241. The times are strictly increasing.

In addition to samples, `check.py` isolates every real root of every
pair difference with rational intervals of width <=10^-32. All 831
pairwise real roots are simple and their intervals pairwise disjoint.
The 832 full-real-axis cells, including both unbounded tails, are
sampled at exact rational points. All 26 polynomial values at every
such point are compared exactly; the compressed cell winner sequence
equals the 133-letter word. There are precisely 132 actual winner
switches, each at its corresponding isolated simple pair root. No
extra run, hidden transition, or ambiguous top tie is being inferred
from a numerical plot. The pairwise projection histogram is 72 pairs
with two runs, 25 with three runs, 228 with four runs.

The same 133-word is a direct abstract deletion descendant of the
length-139, 27-label target 4 by deleting E, compressing, and canonically
renaming. This check is included. It does not yet establish a true
geometric witness for length 139.

## Search method (not needed for proof replay)

The actual initial geometry in seed.json was obtained by a large
common projected word match with the old true 26-label length-132
bank, extending its label correspondence to the unmatched three
labels and aligning 122 shared sample runs. The original coefficients
were normalized and the missing sample locations interpolated.
That numerical seed was grossly infeasible; it is only a proposal.

The trust-region sequential linear program in search.py jointly
linearizes all winner inequalities in Chebyshev coefficient coordinates
and sample-time increments. It enforces time order, scales comparisons
by their local root-distance and leading-coefficient scales, maximizes
the smallest linearized scaled gap, and accepts steps by the actual
nonlinear margin with line search. For this seed the procedure reduced
hundreds of initial violations to zero in roughly 222 iteration indices.
The proposed final point was rounded to the stated rational grid and
checked with exact integer arithmetic. Search reproducibility is useful,
but the mathematical evidence is the independently replayable fixed
rational bank.

Run `python check.py` (Python 3, SymPy) to verify all signs, exact roots,
cell winners and relation to the stored targets. `node check-int.js`
performs a separate exact integer-only strict-sample verification.
