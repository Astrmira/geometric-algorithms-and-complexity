# Frozen A4 quantitative old-signature mass redistribution

- proof.md: general fixed-slope lower bound on moved old-signature mass and exact short-extremes upper, with equality classification.
- certificate.json: literal 16-bank rational primal and dual vectors, per-bank deterministic strict-cell enumeration, discovered by LP but independently exact verified.
- verify.py: standalone standard-library Fraction proof replay, reads certificate.json adjacent, no numerical LP.
- replay.json: expected native JSON output (formatting irrelevant). 5,296 actual cells, 5,296 dual-cell checks, 385,574 exact strict cell signs, 96,874 direct physical triangle memberships, 414 primal terms, 330 dual terms. Short-extremes exact formula sharp d=1/10 r3..10; d=1/2 r8..10 larger optimum, 15 total pointwise L violations beyond strict regime, actual wider-slope contrast. All relaxed good-excess values exactly0 on sampled stocks.

Run `python3 verify.py`. Two independent native executions reproduced exact results. No unrestricted A4 existence claim. Parent sole repo writer.
