# Exact three binary row-color capacity certificates

This packet depends on the original compiler directory shipped in the verified packet 20270102-prime32-all26-joint-insertion-compact (unpack its archive and use original/). The immutable original manifest SHA is checked by both replayers.

    python check.py /path/to/unpacked/original
    g++ -O3 -std=c++17 rank_rup_monotone_fast.cpp -o root-rup
    python independent.py /path/to/unpacked/original "$PWD/root-rup"

Root's separate native verifier reaches contradiction within 14,423 additions total; the compact full proof checker verifies 14,648 additions total. No RAT, deletion, or external solver required. Each compact proof is over exact selected original clause indices, not a modified or stronger formula. Restore the deleted actual points for the matching capacity lower bound 2. Scope fixed old30 signs, specified hull and gate constraints.
