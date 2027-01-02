# All 26 exact two-new points after one interior deletion certificates

The `original` directory retains the original formula compiler, integer point stock, per-case full-CNF and full original proof metadata, and geometry and abstract controls. The older 31.6 MB full proof streams are not required for the compact proof and are not included; the compact selected-original-row refutations are independent certificates. The original manifest remains unchanged to bind the provenance of the exact compact formula. The `compact` directory contains the compressed selected-original-index bitset and deletion-free RUP proof for every case. No SAT solver is required for independent verification.

Replay from this directory:

    python compact/check_compact.py original
    g++ -O3 -std=c++17 rank_rup_monotone_fast.cpp -o rank_rup_monotone_fast
    python original/independent-compact-replay.py compact "$PWD/rank_rup_monotone_fast"

The root independent native checker establishes contradiction within 122,157 additions across all 26 cases, stopping once a contradiction is derived in each case. The full compact worker checker validates every one of 123,271 additions across all 26. Both reconstruct and hash the original full formula and selected original rows. No deletion or RAT rule is needed.

Scope: the specified actual integer full-prime 32 stock has a fixed old order type; deleting any one of its 26 interior labels and adding two new inner labels while retaining the prescribed hull and gate constraints cannot result in a 33-point no-seven extension. The abstract necessary system is UNSAT, including arbitrary real re-realizations of those retained old labels. Not a proof of unrestricted ES(7).
