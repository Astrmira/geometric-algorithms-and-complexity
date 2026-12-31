# C6: global HJ(4,3) all 61 full, only 13 shared conflicts; 52 proper tetrahedra including body

Further exact physical progress beyond the previous 23-conflict all-61-full bank. The underlying straight seed is unchanged; the common 64 labeled point displacement bank is new, frozen in each checker as exact integers divided by 1,000,000 (physical coordinates). A more complete numerical alternating normal search (all six axis charts rather than a restricted original cross-normal cap) was used only to find the candidate. All mathematical assertions below follow from exact integer/rational replay.

## Complete physical audit

- all 61 tetrahedra have nonzero determinant;
- all 1458 disjoint-label pairs have exact strict separating gaps;
- 359 of the 372 shared-label pairs have exact strict separating normals through the common vertex;
- precisely 13 shared-label pairs genuinely fail strict separation, therefore intersect beyond their prescribed common vertex (the full-dimensional strict tangent cone separation criterion applies);
- total exact successful pair conditions: 1817 of 1830.

The complete 13 conflict list is
  (5,21; p=21)
  (5,60; p=21)
  (6,22; p=22)
  (10,60; p=42)
  (25,33; p=41)
  (26,58; p=42)
  (26,60; p=42)
  (33,60; p=21)
  (46,58; p=42)
  (47,55; p=46)
  (53,60; p=21)
  (54,58; p=42)
  (54,60; p=42)
with the existing mask/index convention. Namely most conflicts are concentrated in the two internal stars or body and a few mixed labels. This is not an all-61 proper realization; these conflicts must actually be resolved. The older 13-body/full-two-star joint positive subsystem remains an independent bank; this newer global stock fails some of those same shared pairs and does not preserve that subsystem in full.

## Exact selected positive family with body

In the new stock the following 52 tetrahedra simultaneously form a proper subfamily, including body line 60:
0, 1, 2, 3, 4, 6, 7, 8, 9, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 23, 24, 25, 27, 28, 29, 30, 31, 32, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 56, 57, 59, 60.
Every selected tetrahedron has nonzero determinant and every one of their 1326 unordered pairs has a strict separating certificate. The exact checker replays the actual full convex hull test, not only old segment or approximate direction separation. All 1326 positive normal records are exactly the corresponding filtered sequence of the full 1817 records in the global audit.

## Exact certificate method and archive

Both scripts use homogeneous integer differences with positive denominator, nonzero volume determinant, and the complete full-dimensional strict separator oracle enumerating all oriented cross-product extreme rays at two active difference constraints. This is the same proven method as in c6-hj4-cube-global-61-full-23-conflicts. With full tets the difference generator sets span R³, so the separate degenerate-bank rank-aware correction is irrelevant to this audit. A strict normal for 6 exclusive signed differences proves shared-vertex-only intersection; for 16 differences it gives an actual gap of disjoint hulls. Failure of exhaustive normal-ray candidate sum on full tets means real conflict.

- check-all.mjs produces the full output with all coordinates, volumes, failures and 1817 positive certificates. all-summary.json omits the cert array and stores certCount.
- all-cert-00.json through all-cert-09.json are contiguous chunks of that complete cert array, 185 entries each except last (152); concatenating restores full result.
- check-52.mjs independently checks the selected subfamily, selected52-summary.json omits its cert array (1326 records), obtained exactly by filtering all-cert records whose i,j are both selected.
- manifest.json gives chunk bounds and selected indices.

No optimizer is necessary for replay; numerical search scores are not part of the proof. No full HJ(4,3), arbitrary n, Delaunay, or inscribed 4-polytope claim is made. The remaining 13 actual shared conflicts are open.
