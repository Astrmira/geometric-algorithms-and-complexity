# Frozen interval frontier supplement

Files: proof.md, verify.py, replay.json. Run `python -B verify.py` (standard library only). Depends on the exact weighted candidate formula proved separately.

7,772,124 exact assertions. 300 interval banks (up to n=128), 134,688 persistent rank-sum tree nodes, 39,025 simultaneous frontier columns, 179,383 monotone divide-and-conquer evaluations versus 837,149 separate exhaustive matrix evaluations, 24,024 full submodularity corner checks. Exact positive-coverage nonconvex example included. Earlier core verifier independently checked exhaustive weighted label sets and all adjacent Monge inequalities. No production ANN measurement.

Date 2027-01-01 UTC.
