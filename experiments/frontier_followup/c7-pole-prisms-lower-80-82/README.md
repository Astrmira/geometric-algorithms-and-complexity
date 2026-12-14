# Robust lower prisms for C7: ≥80, ≥81, and ≥82

Use the same 135-site exact roster and inverse transformation as
[the exact 78 and 79 cubes](../c7-pole-cubes-78-79/README.md). A **strong
net here hits every bounded open ball containing at least three inverted
sites**, not just the original 621 labelled requests. For **every** pole
in each closed prism, the following are rigorous lower bounds:

| x and y absolute bound | z interval (inclusive) | lower bound | common strict size-three traces |
|---:|---|---:|---:|
| 10,000 | [−810,000, −490,000] | 80 | 4,297 |
| 10,000 | [−710,000, −490,000] | 81 | 4,403 |
| 5,000 | [−305,000, −295,000] | 82 | 4,912 |

These are lower bounds only. No matching upper bound or transition
point is certified here; an independent subset of a weaker repertoire
must not be interpreted as a net for every actual ball.

**Exact computation.** Reuse the earlier integer scores
`s||m x−c||²` listed in `verify.py`, including both signs. Check each
triple is strictly below all other sites, then compare its maximum
to the **exact minimum over the full prism**. For positive sign, clamp
each coordinate separately to its scaled interval. For negative sign,
choose the farther endpoint for each coordinate. A surviving strict
score gap yields a genuine bounded ball after inversion: the affine
form on the four-dimensional paraboloid has positive truth set exactly
the triple on the data and is negative at the pole, so its pullback
to the inverted points has negative quadratic coefficient. No pole is
a data site. This holds for each pole independently while the labels
are common to the whole prism. The roster is not required to contain
all realizable triples.

Using five blocks of 27 sites, the checker enumerates all omission
patterns by within-block deficit. It prunes only a deficit pair having
no compatible two-block realization. At each assignment it checks all
triple restrictions whose last block has now been chosen; it retains
no branch ruled out by weaker geometric assumptions. No independent
sets of sizes 56, 55, and 54 (respectively) survive. Any net smaller
than the stated size would omit such an independent set by heredity.
Both the input construction and final replay use exact integer predicates.

Replay: `sh replay.sh | diff - CHECK.txt` (Python 3 and g++ C++17 with
assertions enabled).
