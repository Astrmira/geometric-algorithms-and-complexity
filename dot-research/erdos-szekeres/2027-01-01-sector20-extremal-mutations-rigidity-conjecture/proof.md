# Actual equality mutation bank and an explicit saturation-rigidity conjecture

All stocks concern central T(6;3,3,1): n=20 actual integer (or globally scaled rational) points, distinct x/y, GP, directional a=b=3, d≤1, χ=6. This is a study of known-size extremizers, not the global upper bound.

## First-generation mutations

Use the fixed20 stock of the complete insertion certificate. Removing any one of its 20 labels, the exact arrangement-cell method can find a strict rational replacement that restores all sector constraints and makes the original relative y permutation NONlayered (contains 132 or 213). All 20 replacements have compact integer representatives: given a replacement (x,y,d), scale every retained original coordinate by d and insert (x,y), then sort x. The independent native checker verifies every resulting stock directly, not relying on search code. These examples include C height2 with an isolated point, height2 without isolated, and height3 without isolated. Hence layered geometry cannot classify the equality stocks in their given observation axes.

## Second-generation mutation census

Starting from two of those first-generation stocks (delete3 and delete17), for every deleted label enumerate every open sign cell of the remaining 19-point arrangement, with the same exact line/vertex/sector method and independently checked region count as the fixed insertion verifier. Test every cell. For each admissible NONlayered sample, find a compact integer representative when possible: along the same local sector direction from the vertex, compute the first positive intersection with any other arrangement line, choose the midpoint of that ray segment (or unit distance if unbounded along the ray), then round to integer and ACCEPT ONLY if all original arrangement line signs are identical. Restrict stored representatives to denominator1 and coordinate absolute values<500000. Keep a deterministic reservoir of at most12 per deletion using a fixed mt19937_64 seed. This is finite discovery, not exhaustive of all equal-stock geometry, and rounding never substitutes for the exact sign check.

40 removal arrangements, 732262 unique open regions, 3793 sector-feasible cells in total, 443 compact nonlayered representatives passing the chosen ray/rounding procedure, retained208 across reservoirs (207 distinct in second generation). Every cell count matches Euler region count. The raw per-deletion counts and retained representatives are in input.json; the standalone corrected comparator C++ search source is supplied. Combining first and second gives 225 unique stocks.

## Ordinary complementary projections: all checked equality stocks admit one

For every retained stock, a real direction ray v was found such that in a single projection perpendicular to v the ordinary two opposite cup/cap bounds are both three. Specifically use
x′=v_y x−v_x y, y′=v_x x+v_y y.
The determinant is v_x²+v_y²>0; orientation preserved. This is exact integer arithmetic. The independent verifier checks projected x distinct, ordinary maximal cup≤3 and cap≤3; since n20=binom(6,3), both are in fact saturated. For each stock a witness integer ray v is recorded. For the second-generation stocks, the full angular-cell enumeration was also performed (critical directions ±pair differences with exact representative ray and original-determinant ranks, as in the affine obstruction packet). There were zero nonreorientable examples in this bank.

For contrast, the earlier actual eleven-point central a=b3,d1 stock cannot be affine reoriented even into layered geometry with the same directional capacities; therefore the property fails below equality and is nontrivial.

## Explicit saturation-rigidity conjecture (unverified)

For all integers a,b≥1, let P be a real GP stock with strict observation axes, d≤1, a,b direction bounds and χ≤a+b. If |P|≥binom(a+b,a), then there exists a single projection in which ordinary cup and cap bounds are respectively a and b (or swapped). In particular ordinary cup-cap theorem would force |P|=binom(a+b,a). Thus this is both a proposed central sector upper and a stronger geometric rigidity statement for all equality configurations; it predicts a common opposing-ray witness even for nonlayered, interleaved configurations.

The 225 distinct actual checked a=b3 equality stocks all admit such a projection. This is only finite evidence, not a proof. It is specifically falsifiable by an actual equality stock whose complete critical ray-cell enumeration has no opposing pair with the required capacities, even if the sector cardinal upper remains true. The search should prioritize such counterexamples and allow genuine geometric mutations (including slope-order walls within a fixed order-type cell) rather than treating current evidence as proof.

## Native verification

Input records original coordinates, first-generation replacements, second-generation replacements based on first delete3/delete17 stocks, and one ordinary complementary ray witness per stock; independent Python verifier reconstructs and checks every stock with exact orientation/chain ranks. Source reservoir.cpp reproduces the second-generation search with corrected strict comparator; each output group records all arrangement cells and counts, plus selected compact representatives. The previously published fixed20 insertion certificate is separate.
