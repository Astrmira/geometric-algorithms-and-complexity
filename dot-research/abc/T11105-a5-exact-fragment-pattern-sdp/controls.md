# Exact fragment-reduction controls

Run `node finite-fragment-sdp-for-dominated-fair-value-verify.mjs`.

{
  "matchingBanks": 36,
  "swaps": 43188,
  "patternEdges": 63860,
  "roundBanks": 140,
  "mixtureBanks": 4,
  "checks": 250607
}

The native verifier has exact BigInt rational arithmetic for the fractional-flow inputs and all margin/energy controls. It constructs:
- 36 genuine finite colored grid pattern banks, replicates their real row and column fragment patterns, matches category slots, then performs 43,188 actual right-slot swaps eliminating duplicates. It verifies every row and column category count, absence of duplicate row-column pairs across all categories, exact column energy, and exact type-row Gram of the matched products.
- 140 true rational row-one tables built by 2×2 fractional swaps of grid tables. Their exact scaled margins are preserved by a directed integer lower-bound flow with row→row-type and row-type→entry arcs. It independently verifies every cell and row-type error≤1/d, every exact margin, and actual squared-energy error.
- 4 true multi-type grid stocks with nonuniform fixed margins, repeated sufficiently that low-energy unit-slot alternatives exist. These alternatives are constructed by the same simple graph matching, with exact row-type masses and column degrees. Rational independent replacement mixture weights make both type energies exactly the common target 11/10, while the aggregate type-row Gram remains unchanged.
- Overall 63,860 constructed physical nonzero matched cells and 250,607 exact assertions.

The theorem's only asymptotic dependence is on the already-proved singleton dominated-fair exact unrestricted value and finite-type rational approximation. The SDP reduction itself uses the explicit constructive colored-slot matching, exact network rounding and conditional type-energy replacement in the proof. The tests are finite controls; they do not prove that a finite type/grid cutoff suffices for the countable supremum.