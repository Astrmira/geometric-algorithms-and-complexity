# Central h3 deficit 6, exactly two outer labels: all 11 representative branches excluded

This is the last seven distinct representative proof bundles, supplementing `2027-01-02-central-h3-deficit6-m2-first-four-bdd` and `2027-01-02-central-h3-deficit6-m2-frontier`. Together all 11 exact compact selected-original-row proofs are preserved. The formula construction and necessary candidate filters are given in the frontier packet: 4,259,520 → 416,726 → 172,125 → 71,111 → 42,948 necessary candidate rows. The exhaustive raw frontier and all issued branch selectors bind to its SHA256 63740dca650a8ac8ec57298dfa9f309e900c580b3ec8a7880d680d44a249127a.

Scope: the original central K=6, a=b=3, h=3, d1 extra-Xcap sector with deficit 6, exactly two occupied outer types and the specified necessary rank and incidence constraints. These exclusions concern the full prescribed central rank-reduced branch. They do not prove unrestricted ES(7) or exclude other sector parameters.

An independent mirror check regenerated all 20 rank downsets and the transposition involution, validated each actual row and its mirror, and verified disjoint exhaustive coverage by 11 representatives of all 15 actual outer masks, 42,948 raw rows. Run:

    python verify-coverage.py 6

The root independently reconstructed every representative formula and original clause index selection and verified RUP on the selected clauses: 273,026 selected original rows and 176,765 valid monotone RUP additions, zero RAT/deletions in the compact certificates. For the seven additional branches here the individual metadata and raw index lists and proof streams bind exact clauses. Reconstruct the common M5 cone base using the predecessor compiler packet (same SHA), placing its CNF at central-h3-middle5-outer2-partial-cones.cnf. Then:

    g++ -O3 -std=c++17 rank_rup_monotone_fast.cpp -o rank_rup_monotone_fast
    python verify-forward-branches.py 266240 294912 36864 786432 540672 528384 557056

The solver import in a construction module requires Python-SAT, but this replay invokes no solver. The first four representative replays are in the dedicated prior archive. The independently verified coverage and all 11 representative metadata summary are in root-final-coverage.json; the worker full-RUP aggregate manifest is included for provenance (the compact proof streams are sufficient).
