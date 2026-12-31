# C6: actual global HJ(4,3) bank with all 61 tetrahedra full, only 23 shared-pair conflicts

This is a fixed rational partial realization, not a proof of the original all-61 proper tetrahedron problem.

We start from the earlier proper nonprojective straight stock and the successful 13-body/double-star physical seed. An alternating search between actual shared-line pair separating normals and common vertex displacements, keeping a positive fraction of fixed proper base segment gaps for all nearby disjoint-label pairs, found a substantially improved global candidate. Only the fixed integer/rational replay is used as mathematical evidence.

Input is the original exact rational proper straight stock P0 with body r=(0,299314,866675,1000000), K=[[96,26,-5],[83,95,-17],[6,-9,48],[8,-1,56]]. At each of the 64 labels add the explicitly frozen integer displacement vector in the checker divided by 1,000,000 (physical coordinates). Every label has a single actual position shared by all its incident tetrahedra.

## Exact global validity audit

All **61** four-sets have nonzero exact determinant. Of the 1830 unordered pairs:
- all 1458 disjoint-label pairs have exact strict separating planes;
- 349 of 372 shared-label pairs have exact strict separating planes through their common label, so their full convex hull intersection is precisely that label;
- 23 shared-label pairs fail the strict-separator criterion, and because both tets are full, their intersection is not just their shared vertex. These are genuine conflicts, not merely numerically unresolved.
Thus 1807/1830 pair conditions are satisfied, with zero degenerate tetrahedra.

The exact complete list of conflicting pairs (line indices and common word index) is:
  (4,24; p=36)
  (5,21; p=21)
  (6,22; p=22)
  (7,23; p=23)
  (9,33; p=41)
  (9,42; p=25)
  (10,46; p=42)
  (10,60; p=42)
  (20,41; p=20)
  (21,42; p=25)
  (21,54; p=25)
  (22,41; p=22)
  (22,42; p=26)
  (27,35; p=43)
  (30,59; p=58)
  (33,57; p=21)
  (33,60; p=21)
  (43,55; p=29)
  (46,58; p=42)
  (47,55; p=46)
  (53,60; p=21)
  (54,58; p=42)
  (57,60; p=21)
The index convention is the consistent increasing wildcard bitmask then increasing fixed word listing in all previous packets.

The exact checker uses homogeneous integer point coordinates with positive denominators. Tetrahedral determinants use three homogeneous difference numerators with positive scaling. For disjoint-label pairs, the G set has 16 first-vertex minus second-vertex differences. For shared-label pairs, G has the three first exclusive displacements from common p and the three negatives of the second. A normal strictly positive on all G certifies strict convex hull gap (disjoint) or a strict plane through p (shared). The exact separator search enumerates both orientations of all cross-product rays of pairs of G vectors, keeps the rays nonnegative on all G, sums them, and verifies strict positivity. For full tets G spans 3D, so when a strict separator exists its closed feasible cone is full-dimensional pointed and all extreme rays arise among these crosses; every inequality is strict on at least one ray, and their sum is strict on all. Conversely a nonzero intersection beyond shared p implies a common nonzero tangent-cone vector, forbidding strict positivity, and disjoint compact tets have strict separators. Therefore the 23 failed exact separator searches are actual pair conflicts. All 1807 positive normals and margins are recorded in the full output; the exact checker reproduces them independently of numerical optimization.

## Simultaneous 47-tetrahedron proper subfamily including the body

Selecting an independent set from this fixed stock's exact conflict graph yields the following 47 line indices, **including body line 60**:
0, 1, 2, 3, 4, 5, 7, 8, 9, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 22, 25, 26, 27, 28, 29, 30, 31, 32, 34, 36, 37, 38, 39, 40, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 54, 56, 60.
A separate exact check of all 1081 pair conditions among these 47 finds no failures and every volume nonzero. All 1081 strict normal records are literally the corresponding filtered subsequence of the full global audit; this equality is checked when freezing the packet. This is an actual partial embedding with body, not a global extremum or a claim of closeness in number of missing tetrahedra. The previous 60-without-body construction, and the preceding 13-double-star/body construction, remain separate and stronger on their respective restricted subsystems. This newest global stock does not preserve all 13 of the preceding double-star constraints; its residual 23 conflicts include internal center pairs. It does improve by simultaneously making every four-set full and satisfying every disjoint-label pair.

## Files and exact replay

- check-all.mjs reproduces the complete all-61 output of 1807 successful pairs, 23 conflicting pairs, all 61 exact volumes, and all point coordinates; all-summary.json is the same output with the cert array replaced by certCount.
- all-cert-00.json through all-cert-09.json are consecutive slices of the complete 1807 positive certificate array, 185 entries per slice except last (142). Concatenate in order as results[0].cert, remove certCount, to reproduce complete stdout.
- check-47.mjs reproduces the 47 selected bank, selected47-summary.json omits its cert array (1081 entries), which exactly equals the subsequence of the all-cert records whose two line indices lie in the stated selected set. Both source replays can independently recompute all records.
- manifest.json gives counts and slice bounds. No optimizer or numerical threshold is involved in the exact replays.

Remaining objective: all 61 full and each of the 372 shared-label pairs strict, while retaining all 1458 disjoint label gaps. The present 23 strict conflicts are real and must be repaired, not treated as approximated positives or rounded-away tolerances.
