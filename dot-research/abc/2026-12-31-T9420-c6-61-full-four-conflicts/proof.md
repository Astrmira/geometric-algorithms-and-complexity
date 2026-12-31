# C6: phase-wise opposite-face repair — 4 actual residual conflicts, 57 proper tetrahedra including body and both internal stars

The complete 61-tetrahedron HJ(4,3) realization is still open, but the exact physical residual conflict set has shrunk further from six to four, without losing any previously correct pair condition.

## Key geometric 6→5→4 repair operation and explicit intermediate

The previous 6-conflict exact bank had three opposite-face intersections: pairs 6/49 at54, 9/42 at25, 42/57 at26, so moving the shared vertex alone could never repair these pairs. Instead of optimizing a six-generator separator through p immediately, first demand separation of the two actual opposite triangles via all nine signed vertex differences, which removes the face-intersection prerequisite while allowing p still outside the valid slab. Preserve all prior positive pair constraints. Once opposite triangles become disjoint, maintain their positive face-separation margin while trying the six-generator common-vertex separator. This stage-wise numerical search is only a discovery technique, not a general termination/feasibility theorem.

At the fixed exact **5-conflict intermediate bank**, 42/57 at26 is fully repaired; the other five conflicts remain (4/20,6/49,8/24,9/42,25/45), but their opposite faces are all now strictly disjoint, with explicit exact normal and positive margin certificates in face5-cert.json. Thus the previously diagnosed intersecting-opposite-face mechanism has been eliminated, even before all six pairs are repaired. The intermediate bank's exact check reproduces all 61 nonzero volumes, every 1458 disjoint-label pair strict, 367 of372 shared pairs strict, no body conflict and no protected-double-star conflict. Its source and compact full audit summary are frozen, including actual rational coordinates.

The next stage selects the common-vertex separator, repairing 6/49 at54 without reverting any earlier successful pair. This yields the following final 4-conflict checkpoint. Both banks use a single rational displacement vector per labeled point relative to the same exact proper straight stock P0, frozen in their respective source as integer numerator divided by 100,000,000 in physical coordinates. The exact evidence does not rely on numerical objective scores. The final four failed pairs also have all their opposite faces strictly disjoint, recorded in face4-cert.json. The residual challenge is therefore the geometry of their shared point relative to two disjoint faces (plus other global incidence constraints), not face-face intersection.

## Full independent exact audit of final bank

- All 61 four-sets full-dimensional, every exact volume determinant nonzero.
- All 1458 disjoint-label pairs strictly separated.
- 368 of 372 shared-label pairs strictly separated through common label; four genuine conflicts remain.
- Total 1826 of1830 exact positive pairs.
- Body line 60 strictly correct against every other 60 tetrahedra.
- Full two-star subsystem of 13 tetrahedra retains all 78 strict correct pairs (same stock).
- The exact 1826 positive pairs include every positive pair of the previous protected20 and six-conflict banks: new failures are subsets of both earlier conflict lists. No regression of protected body/13/disjoint or any previous positive pair.

Final genuine conflicts (line indices; common label):
  (4,20; p=20)
  (8,24; p=40)
  (9,42; p=25)
  (25,45; p=37)
Each has fixed opposite triangles strictly disjoint in this actual bank. The body is absent from all four conflict pairs, as are any two lines both within the protected 13.

## Actual 57-tetrahedron proper embedding preserving complete body and stars

Delete indices {4,8,9,25}; these four lines hit all four listed conflicts, all non-protected. Retain all other 57. This selected subfamily contains both complete 111/222 stars (13) and body60. Independent exact checking of all 1596 pairs finds strict separators, and every one of the 57 volumes is nonzero. The 1596 records are exactly filtered from the global 1826 certificates. The count 57 is a true actual selected embedding with body, not an approximation to 61 or a claim that only a certain number of mutable lines are responsible for every remaining difficulty.

## Replay archive and scope

The exact full-dimensional separator algorithm is the same as proven in the preceding global packets (6 signed differences for shared labels and 16 for disjoint, enumerate extreme-ray cross candidates, exact strict dot tests). All comparisons span R³ because all tetrahedra full. The four residual failures are therefore real unwanted intersections. The extra opposite-triangle normals are independently checked with the rank-aware difference oracle.

- check-all.mjs / all-summary.json: full final bank independent replay and summary (all coordinates, volumes, four conflicts, total cert count 1826).
- all-cert-00…09.json: consecutive raw 1826 strict normal records, 185 records per slice except final161. Concatenate into results[0].cert and remove certCount to reconstruct full stdout JSON.
- body60-cert.json and star13-cert.json: exact filtered protected normals (60 and78).
- check-57.mjs/selected57-summary.json: replay selected 57, full 1596 certificate sequence equals filtered global records.
- check-mid5.mjs/mid5-summary.json: fixed 5-conflict intermediate bank, exact global replay including its 1825 positive normals (the compact summary only omits the certificate vector).
- face5-cert.json and face4-cert.json: exact strict opposite-triangle separation records for every residual at respective step; check-faces.mjs independently recomputes both.
- manifest.json: selected and protected indices, counts and chunk bounds.

No claim of complete all61 or arbitrary HJ(4,n), nor Delaunay/inscribed-polytope consequences, is made. The remaining four conflicts are genuine and still require repair.
