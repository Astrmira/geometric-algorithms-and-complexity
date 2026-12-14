# Four complete modular midpoint matchings at p=7

Use all seven labels at x=0,2 and labels 2,3,4,5 at x=1. **Every**
affine query y=c+jx over F₇, including all slopes, is realized exactly
on these 18 sites by a strict 3D ball: 28 triples and 21 endpoint pairs.
Unlike the large-prime signed-scale example this has no missing query
or missing edge within the four prescribed matchings. Unlike the p=5
full-column result it is not a complete three-column realization.
There is no all-prime claim.

The additive rigidity computation for the hypothetical full Klein case
suggests a search in the following much smaller parameter space, even
though that theorem does not require the same coordinates on a partial
menu. Put the endpoint A_0 on the Z axis; in A_i for i=1,2,3 choose
positive X and alternating signs (−,+,−) for both Y and Z. Generate
A_{−i} by the Z half-turn, and the x=2 column by the X half-turn.
Place the four middle markers on the X axis in increasing order of
absolute label at positive X for 2,3, and reflect for the others.
Only 12 real site parameters remain. The search adjusted these parameters
using feasibility of the three-variable linear center inequalities
for each query, then rounded and regenerated centers separately.

The first 18 rows in four.txt are x y X Y Z. The rest are c j Cx Cy Cz R².
Run python3 check.py. The 882 exact signed squared-distance margins are
all ≥6875, and both half-turn identities are checked on all sites.
