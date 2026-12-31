# C6: protected global bank — all body pairs and both full internal stars, 20 other shared conflicts

This is a separate, structurally important global physical stock, not the earlier minimum-13-conflict aggregate bank. The search starts with an exact small-amplitude positive 13-star seed preserving every disjoint-label pair, keeps the two-star 48 shared pair separating normals with hard positive margins, and keeps disjoint-label baseline gaps; the numerical alternating search merely locates a fixed candidate. The actual result is certified by integer/rational replay independently of the solver.

Input is the old proper nonprojective straight stock P0, with one fixed integer displacement per label, divided by 1,000,000 in physical coordinates, included in both checker sources.

## Exact global result and protected subsystems

- All 61 four-sets are full tetrahedra (nonzero exact determinant).
- All 1458 disjoint-label pairs are strictly separated.
- Of 372 shared-label pairs, 352 are strictly correct and 20 genuinely conflict. Total 1810/1830 exact pair successes.
- **Body line 60 is correctly separated from each of the other 60 tetrahedra**, including all shared-label cases: no body conflict. These include both endpoints and internal centers.
- All 13 tetrahedra incident to the two internal words (the full 111 and 222 stars, body counted once) are jointly proper in this same global stock, all 78 correct pairs:
5, 10, 21, 26, 33, 34, 41, 46, 53, 54, 57, 58, 60.
This preserves the preceding exact local-body solution inside a larger physical candidate. In the earlier 13-conflict aggregate bank many residuals were concentrated on the body; here none involves it. The residual 20 conflicts are entirely among non-body tetrahedra and all shared-label.

Exact conflict list:
  (4,20; p=20)
  (4,32; p=20)
  (6,41; p=22)
  (6,49; p=54)
  (8,24; p=40)
  (9,21; p=25)
  (9,25; p=41)
  (9,33; p=41)
  (9,42; p=25)
  (13,47; p=45)
  (20,32; p=20)
  (22,34; p=22)
  (25,45; p=37)
  (25,46; p=41)
  (25,58; p=37)
  (26,45; p=38)
  (32,41; p=20)
  (42,57; p=26)
  (45,58; p=37)
  (47,55; p=46)

Thus the body compatibility with every line individually, and simultaneous compatibility of its full two internal stars, are both physically resolved within one common stock. The remaining global task is eliminating these 20 pair conflicts without disrupting the body, the star subsystem, the disjoint gaps, or any full volume. This is not a full 61-line embedding or overall original C6 closure.

## Simultaneous 51-tetrahedron subfamily preserving both stars and body

In the same bank, the selected 51 line indices are
0, 1, 2, 3, 4, 5, 7, 8, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 21, 23, 26, 27, 28, 29, 30, 31, 33, 34, 35, 36, 37, 38, 39, 40, 41, 43, 44, 46, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60.
These contain all 13 star lines and body 60. A separate exact replay verifies all 1275 unordered pairs strictly correct and all 51 full. Their positive normal records exactly match the filtered subsequence of the full global certificate array. This is a constructive selected family, not a general maximality theorem. The prior 52-with-body bank has one more line but does not retain both complete stars; here the protected geometry is stronger in a different sense.

## Exact certificate and replay files

All comparisons use the same complete full-dimensional strict separator oracle from the preceding global packets (all generator spans are R³ because every tetrahedron full). For shared-label pairs a strict normal on all six signed exclusive differences certifies intersection exactly the common point, and absence of a strict normal implies an actual conflict; for disjoint pairs the 16 differences certify a strict convex-hull gap. Nonzero exact determinants validate all 61. No numerical tolerance or optimizer enters the replay.

- check-all.mjs produces the entire global certificate including coordinates, volumes, 20 conflicts and 1810 strict normals; all-summary.json omits the cert array, retaining certCount.
- all-cert-00.json through all-cert-09.json are consecutive slices of the 1810-record exact cert array, 185 per slice except last (145). Concatenate in order to reconstruct results[0].cert and delete certCount.
- body60-cert.json lists the body line's 60 successful pair records, star13-cert.json lists the 78 complete double-star records, each copied exactly from the full audit (keyed by actual line indices).
- check-51.mjs independently verifies the 51 selected bank, selected51-summary.json omits its 1275-entry cert array, exactly filtered from full audit.
- manifest.json gives all bounds and selected indices.

Further search must maintain the protected body and full 13-star geometry rather than minimizing only total conflict count. This record is a fixed exact bank; no full HJ(4,3), general HJ(4,n), Delaunay or inscribed-polytope result is claimed.
