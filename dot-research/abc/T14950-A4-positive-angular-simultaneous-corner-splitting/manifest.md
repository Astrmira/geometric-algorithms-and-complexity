# Frozen A4 positive corner-splitting theorem

- proof.md: complete arbitrary-subset strict first-order angular split closure, finite representative retention, cap count.
- verify.py: standalone Python 3 exact Fraction replay, no external inputs/dependencies.
- replay.json: expected native output (JSON object equality; formatting may differ). 161 banks, 444 new points, 4,948 direct cap checks, 194,820 physical triangle memberships, 17,160 old sign retention comparisons, 3,724 nonadjacent endpoint switches, 460 adjacent-cap tests, 14,832 strict convex triples; iterative stocks up to 27 vertices; maximum dyadic exponent 88.

Run `python3 verify.py`. The native replay completed successfully. No general A4 arbitrary-stock solution is claimed. Parent sole repo writer.
