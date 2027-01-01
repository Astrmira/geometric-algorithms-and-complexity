# Real h=K four-wrap positive copoint cycle

## Scope
This exact negative packet disproves feasibility of the natural strict CCW-forward representative-offset system for ALL copoint entities even when the actual hull size h equals K, the maximum convexly independent set size. It also disproves the tempting extension of the one-wrap cycle length theorem to t≤wK for arbitrary winding w. It does NOT prove that the underlying graph fails proper h-colorability without forward constraints, and does not disprove Erdős–Szekeres.

## 1. Physical stock
Use the existing main's `experiments/erdos_szekeres_20261231/brush.py`, specifically its audit parameters (k=10,r=3,M=11,b=4,p=1), and `corona_points.py` rational ray and axes formulas. The original paper-internal stock uses 65 spiral positions, three small points per position, 16 outer hull vertices and three optional central points. Our stock is a subset: keep the first point of each of the 65 ordered position groups and all 16 outer hull vertices, discard the other small points and the central points. The standalone checker reconstructs those exact integer coordinates from the main formulas (using exact fractions, powers and truncation), independently of any runtime version of the original code.
It sorts the 81 distinct sites by actual horizontal coordinate, checks every one of the 85,320 triple determinants nonzero, reconstructs the actual convex hull and independently computes largest convex subset K by exact sorted-slope dynamic longest cup/cap paths with common endpoints. Both the actual hull vertex count h and K equal 16. All 65 path positions are interior.

## 2. Actual copoint cycle
At each successive position x_i of the specified spiral order i=0,...,64, choose the actual maximal copoint whose membership bitmask is listed in check.js (bit indices are the checker's sorted coordinate labels). The fixed masks were found by finite cyclic dynamic programming on all maximal copoints containing both predecessor and successor. The delivered checker does NOT need that search: it independently reconstructs all maximal copoints from original geometry, verifies that the specified masks are present, and confirms the required cycle conditions directly.

For every pair i→i+1 modulo 65:
- both copoints contain the other's attached point, so they are adjacent in the actual copoint graph;
- their excluded actual hull intervals intersect;
- every shared excluded hull vertex lies strictly to the right of the directed segment x_i x_(i+1), so the edge is precisely forward in the circular CCW overlap orientation of the earlier arbitrary-layer theorem.

The actual excluded hull arcs have well-defined cyclic start labels and lengths, computed independently from the geometry. If Δ_i denotes the nonnegative CCW displacement of consecutive starts on the 16-vertex actual hull, the exact values in control.json sum to 64. Hence the real cycle start winding is w=64/16=4. The earlier geometric normal-winding theorem applies, so it also has four actual normal turns. Its 65 ground labels are distinct.

## 3. Obstruction
The naive global forward representative selection would require q_(i+1)≥q_i+1−Δ_i for every directed edge, with one offset per copoint entity. Summing these 65 inequalities around the closed cycle yields
  0 ≥ 65 − Σ Δ_i = 65−64 = 1,
impossible. This holds even before imposing allowed offset intervals, so no strict CCW-forward selection exists on these arcs. Since t=65 and wK=4·16=64, the genuine multiwrap cycle also refutes the general average-turn conjecture t≤wK; the separately proved exactly-one-wrap theorem remains correct.

This is explicitly a **copoint overlap-graph** obstruction, not just the original brush's periodic cup/cap chain walk: the complete 65 actual copoints, overlap memberships, geometric orientations and start displacements have all been verified. The construction retains a known main geometric stock; the verified new statement is its realization of a positive copoint cycle.

## 4. Replay
Run `node check.js > run.json`. There is no numerical tolerance or stochastic search. It reproduces the original rational direction formulas, integer stock, maximum convex K, all maximal copoints, fixed 65-mask witness, cycle orientation and wrap displacement exactly. Compare with control.json.
