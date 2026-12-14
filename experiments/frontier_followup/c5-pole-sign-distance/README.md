# Independent obstructions in the pole and ordinary sign sectors

Consider the **particular** labelled sign table of note 62. Even if every
five-site bracket not containing the pole is left unspecified, its spatial
orientation signs alone cannot be realized. More precisely, among the
1,820 pole signs at least **three** must change. Independently at least
**five** among the 4,368 ordinary signs must change. A change includes
setting a sign to zero. This remains true if the whole table is negated.
These are lower bounds on Hamming distance to representability, not a
claim that a matching repair exists. Other sign tables producing the same
candidate triples, or realizing the same covering property, are not ruled out.

In the spherical representation of note 62, a bracket with column 16
equals a spatial homogeneous four-point determinant times positive
column factors and a fixed overall factor: subtract the pole column
from the other four and expand. Thus the pole-only statement obstructs
already the underlying three-dimensional order type, without fixing
any in-sphere signs. Equivalently apply the same argument to an arbitrary
rank-four real matrix and adjoin an independent pole as fifth coordinate.
The first pole certificate even uses only ten spatial sites:
0, 1, 2, 3, 5, 7, 8, 10, 11, 12. In contrast note 62's own proof
does not use a single pole sign.

## Replay and soundness

Place under experiments/frontier_followup/ and run
`python3 -B check.py` with assertions enabled. Only the standard library
and the existing experiments/three_point_balls/sign_obstruction.py and its
local dependency lower.py are needed. No LP or numerical tolerance is
part of verification.

Each row is a positive integer w and four sorted hexadecimal words
A B C D. In part*.cert append pole 16 to each word; in np*.cert use the
word directly. It means the absolute bracket product |A||B| strictly
exceeds |C||D|. The checker reconstructs the three-term Plücker identity
for the common three labels and four remaining labels and verifies
that AB has the unique sign among its three signed terms. Hence that
product equals the sum of two strictly positive magnitudes, proving
the strict inequality. Raise every row to its w-th power and multiply:
the checker verifies exact cancellation of every exponent. This gives
a strict inequality of a positive number against itself.

Crucially, each contradiction records all **six** sign positions of every
relation, including the ignored third product. The checker includes the
old ten-row contradiction too and asserts that these full supports are
pairwise disjoint. At least one sign must therefore change per support.
The supports need not be disjoint in vertex labels.

For discovery we fixed one label, examined cyclic orders in two-dimensional
quotients after fixing another two labels, and generated comparisons
of crossing versus uncrossed pairs. A nonnegative linear dependence of
log-magnitude exponent differences was sought by LP, forbidding signs
used earlier. The selected rows were then solved over rationals and
cleared to integers. Completeness of this search is unnecessary.
