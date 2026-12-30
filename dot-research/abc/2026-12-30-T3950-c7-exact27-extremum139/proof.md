# A rational literal cubic word of length 139 on 27 labels

**Geometric witness at the abstract order-three extremum.**
The exact bank in data.json realizes the whole-real-axis strict
upper-envelope sequence of target 4, the length-139, 27-label abstract
word in `dot-research/abc/2026-12-29T1705Z/c7-abstract-exact-26-27/words.json`.
Negating every score gives the lower-envelope convention. All coefficient
rows are ascending, and the time and score numerators share the positive
integer denominator D recorded in data.json. Long integer entries are
decimal strings, so no JSON precision loss occurs.

The previously established abstract λ3(27)=139 bounds any strict winner
word from above: five alternating wins of two different labels would
force four distinct real comparison roots, impossible for a nonzero
cubic. Combining the prior abstract upper with this geometric witness
closes the literal geometric extremum at 139; this packet supplies the
geometric witness and independently executed full literal root/cell
audit, not a new abstract upper-bound enumeration.

## Triple-contact construction

Deleting E, compressing consecutive duplicates, and canonically renaming
gives the just verified length-133, 26-label word in the preceding
`c7-extremal-26-exact-133-literal-slp` packet. Directly fitting the new
label E to that actual bank gives a difficult local pattern E U E U.
A naive numerical fit can bring two of the comparison roots close to
the desired local interval while leaving the first root far away;
tiny residuals alone are not evidence of a true four-run pattern.

Instead construct a collapsed bank in which the four consecutive
E U E U samples are replaced by a single sample x with E and U tied
strictly above all other scores, and impose the cubic identity

    p_U(t)-p_E(t)=a(t-x)^3,   a>0.

In the nonlinear search this identity is built into the parametrization:
the E polynomial is computed from U, a and the shared time x, rather
than allowing a numerical optimizer to fake a triple contact. For all
remaining strict comparisons, joint trust-region sequential linear
programming linearizes the score gaps in the coefficients, sample times,
and scalar a, with strict time order. A seed from a fixed-old-label
cubic fit to the actual 26-label bank is supplied in seed.json. The
search procedure is in search.py. It proposes a rational collapsed
bank, after which the triple difference is imposed exactly.

The explicit rational contact x is -1126573343/10000000000. The collapsed
bank has 136 sample times and precisely 3535 strict outsider/ordinary
comparisons. Its exact minimum positive gap is

    7102208147117004760324986691599 /
    625000000000000000000000000000000000000.

Use the positive radius e=762085253/10240000000000 and replace the
difference by a[(t-x)^3-e^2(t-x)], with roots x-e,x,x+e. The four
sample times x-2e, x-e/2, x+e/2, x+2e have exactly the desired signs
E,U,E,U, and rational arithmetic verifies every other comparison is
preserved. The collapsed source bank is reconstructed exactly from
the final coefficients by reversing this factor replacement; both
versions are checked. See the previous 23-label triple-contact packet
for the general continuity lemma. The present finite construction
needs no appeal to floating-point convergence.

## Full exact verification

All 3614 required strict sample inequalities of the final bank hold
by integer numerator over D^4. The exact minimum numerator is stored
as a decimal string in data.json and reproduced in results.jsonl.
All 139 time numerators are strictly increasing. The final word is
literally identical to abstract target 4.

The independent checker uses exact rational root isolation for every
pair difference, with intervals of width <=10^-32. There are 897
individually simple real roots, with every pair of isolating intervals
disjoint. The 898 real-axis cells, including both unbounded tails, are
evaluated at exact rational points against all 27 scores. The compressed
winner sequence is exactly the displayed 139-letter word, with 138
actual winner switches. Every switch is at the unique isolated root
of precisely the two switching labels. Thus no hidden extra run
or unverified tie is being asserted from a numerical plot. The pair
projection histogram is 78 two-run pairs, 25 three-run pairs, and
248 four-run pairs.

Run `python check.py` (Python 3 and SymPy) to independently reconstruct
and verify the collapsed source, all sample signs, root inventory and
literal cell winners. Run `node check-int.js` for a second independent
integer-only verification of all final sample inequalities. No numerical
optimization is needed for either proof replay.
