# Exact discrete recombination inventory of four pairs of true physical 16-stocks

The new actual 211-strict-triple/seven-safe-five integer stock (the preceding joint-path packet) is different from the existing actual 208-triple/seven-safe-five main stock. All source coordinates are literal integers in input.json. This packet investigates an additional, mathematically precise mixed-choice region of actual Euclidean stocks around them: for each label i independently choose its point from either one of two fixed stocks with a specified fixed label matching. There are 2^16 binary label assignments per pair, and we exhaust four different endpoint pairs. This is not an arbitrary continuous box or a multi-point relocation exclusion. Distinct assignments across the four pairs can also have identical endpoint stocks.

Endpoint stocks are main7, new7, mainwalk7 (another true main-start line-sweep endpoint 209/7), and the earlier true alternative13 stock with a fixed geometric label alignment. No optimization of the alignment is assumed in the claim. The exact conclusion is that every one of the 262,144 specified physical coordinate assignments has at least seven safe fives. The minimum is seven for each pair individually. In particular only the two original endpoints achieve seven in the main7/new7 and new7/mainwalk7 binary assignments; this adds a genuinely different discrete exclusion alongside the straight-line interpolation result; neither covers arbitrary continuous directions. No new stock below seven was found.

## Exact finite reduction

Check first that all cross choices of distinct labels give distinct coordinates. For every four-label support precompute the 16 literal integer affine determinant signs at all local binary choices; for every five-label support precompute the 32 literal integer lifted determinant signs at all local choices. All are nonzero on these actual coordinates, proving every stock in the entire binary inventory affine and full paraboloid GP, without testing them individually.

For a sorted five-label support J and a particular local binary choice, its unique affine circuit's coefficient signs are (-1)^i times the affine determinant omitting row i. The sign of the squared-height sum for these coefficients is the sign of the literal lifted determinant (1,x,y,z,||p||²). Multiply each coefficient sign by that height sign to get its high-side partition A; the complement of A in J is its low side B. The previously proved exact physical affine Radon criterion states that a triple T is absent in the chosen entire stock iff it contains A and avoids B for at least one such directed circuit. No synthetic signs or independent choices are introduced here. The actual local high-side table has 4,368 supports with 32 possible high-side masks; supports are explicitly ordered by increasing support bitmask (not combination lexicographic order).

If |A|=2, every triple comprising A plus a label outside J is forbidden; if |A|=3, its own triple is forbidden; a four-label A contributes no forbidden triple. Sum the number of these independent geometric obstruction certificates for every triple (560). A triple is true exactly when its count is zero. For each five-label set keep the number of its ten true triple subsets; it is safe exactly when that number is zero. Enumerate every global choice in reflected binary Gray order. Consecutive choices change just one label i, hence only those five-support table entries containing i need update. Remove the previous local forbidden triple contributions, add the new ones, and update five-set coverage counts precisely when a triple's obstruction count crosses zero. This is deterministically equivalent to computing the full catalogue from scratch for the new coordinate stock. There is no floating point arithmetic, no probability of a missed physical score sign, and no oracle other than actual integer determinants.

For independent arithmetic controls, reconstruct the entire direct high-side table evaluation from scratch at every 64th Gray step and every encountered current minimum. Recompute all 560 obstruction counts and 4,368 five-set counts by literal mask lookup, compare every entry with the live incremental state. This gives 5,086 independent fresh complete state checks across the four inventories. In addition choose 26 literal actual physical stocks among the explicit optimum masks, endpoints and deterministic other masks. Independently enumerate all true ordinary score masks by the raw weak paraboloid-score-ray catalogue and another direct physical affine determinant/circuit construction. The two independent methods agree on 1,703,936 all-cardinality target comparisons, based on 1,051,960 actual score comparisons and 113,568 independent affine circuit checks. Their actual triple subcatalogues agree with the exact binary table and its geometric optimum flag. In particular the endpoint and new stock ordinary three-trace counts are not inferred merely from the numerical discovery.

## Exact results

Pairs in listed order, min/max safe-five count, maximum true triple count among the minimizing assignments, number of minimizing assignments and number of distinct minimizing safe-five banks:
- main7 / new7: 7 / 101, 211, 2, 2.
- new7 / mainwalk7: 7 / 112, 211, 2, 2.
- main7 / mainwalk7: 7 / 41, 209, 992, 1.
- new7 / alternative13_aligned: 7 / 306, 211, 1, 1.

The full histogram and all minimizing assignment masks are recorded in replay.txt. All 262,144 assignments are genuinely ordinary Euclidean coordinate stocks. The 4 * (29,120 physical determinants + 139,776 lifted determinants) = 675,584 exact local determinant tests were nonzero, with independent score checks on the actual sample stocks.

Run:
1. python generate.py (Python standard library; generates four exact little-endian uint16 high-side tables and table SHA ledger).
2. g++ -std=c++17 -O3 -o replay replay.cpp (portable C++ standard-library implementation; GCC is just the recorded compiler) and ./replay.
3. python audit.py (Python standard library; independent physical trace and affine circuit controls).

All generated files are hash-pinned in manifest.json. This is a substantial new exact physical search/inventory, not a proof about all possible joint moves, all possible mixed-coordinate choices from other stocks, or the unrestricted H(16,3) value.
