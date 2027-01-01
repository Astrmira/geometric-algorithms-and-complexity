# Frozen packet 2027-01-01
- proof.md: new MST-subtracted whole-plane length theorem, exact per-block budget, sharper common-base cluster diameter, lower baseline.
- check.js: Node exact rational adaptation of T11180-a3-cycle-tax-constant64/check.js with attribution.
- control.json: full native replay.
- lower.py: independent exact T11730 MST baseline control.
- lower.json: full native replay.
Run node check.js, python lower.py; compare JSON semantically.
502 actual navigating graphs (11 tied nearest), 647 bridge-MST cuts, 2,846 actual internal MST alternative cut witnesses, 4,740 tail checks and global strict Delaunay decisions, 840 original nonD edges, 1,680 directed guide wedges, 8,305 inherited rows, 994 internal MST-excess base hits, 734 cluster diameter sum checks, 144 refined group pair +27 added length checks, 9 actual crossing groups repaired (+3 standard synthetic groups), 30,264 actual final rows in repair banks, 14,417 bridge-cut checks, 1,065 new length caps, 287 flips, 600 tiny exhaustive controls. All pass.
Seven lower banks m1..32, 1,666 actual cross-pair ranks and 13,008 actual candidate rows (MST baseline independently exact); archived T11730 proof establishes unique optimum/limiting comparison. Analytic theorem uses actual nonrounded lengths. Scope no-three-collinear, ties allowed, actual Euclidean total-length plane optimum.
Final rerun also checks an actual local strict diametral witness for every one of the 840 global non-Delaunay original edges, including cases where outside sites can be projected to bridge gateways. All pass; other counts unchanged.