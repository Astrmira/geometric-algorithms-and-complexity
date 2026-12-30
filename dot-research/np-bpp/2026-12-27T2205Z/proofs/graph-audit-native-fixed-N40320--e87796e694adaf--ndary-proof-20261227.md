# Certified actual Fano minor in the full external pure-error signature matroid

This is a finite structural exclusion of a particular graphic/regular error-space backend, not a fixed-gap or arbitrary solver lower. The input is the actual 1439-dimensional pure-error signature bank of all 33408 external physical rows from the previous full external parity projection (actual twin menus, all physical provenance checked). It has no zero or parallel elements. The selected-word ordinary material columns provide many triangle circuits (three actual external row incidences); this alone does not make the matroid graphic.

## Exact witness acquisition

Take a deterministic independent basis of actual row signature columns in physical row ID order, by exact binary elimination. Express each actual nonzero signature in this basis. Its rank is 1439. Count the support frequency of each basis coordinate among all 33408 actual elements. Predeclare a search of all triples among the 24 largest-support coordinates (ties by coordinate index). For a triple, contract every other basis element and inspect actual survivor signatures projected to the three kept coordinates. If all seven nonzero binary vectors occur, retain one actual row ID per vector and delete every other noncontracted element. This is a mechanically checkable certificate of a Fano restriction of the rank-three contraction; no successful result is assumed for generic data.

On the fixed stock the FIRST tested triple works:
- kept basis coordinates 1079,1371,888;
- corresponding actual kept basis row IDs 1334,1692,1101;
- the seven actual survivor physical row IDs in nonzero binary label order 1 through 7 are 1334,1692,1760,1101,1756,1765,1782.

Contract the other 1436 actual independent basis row elements, whose complete IDs are included in the result. None of the seven survivors is contracted. The seven exact coordinate representations were reconstructed from actual original signatures. In a separate direct Gaussian reduction modulo the actual contracted span, verify its rank is 1436, all seven residues are distinct and nonzero, and every pair satisfies the represented GF(2) label XOR relation. Thus these are precisely the seven points of a rank-three binary projective plane, the Fano matroid F7. This actual minor certificate is independent of any guess that the raw row-incidence graph itself might have a certain topology.

## Why it excludes the proposed graphic/regular backend

Graphic matroids are closed under deletion and contraction (edge deletion/contraction in a graph). A simple graphic matroid of rank three has at most six elements: over connected components the ranks are numbers of vertices minus one; at fixed total rank three, the maximum possible number of nonparallel nonloop edges is attained by a connected four-vertex complete graph, with six edges. F7 is simple of rank three with seven elements, so is not graphic. The exhibited actual pure-error signature matroid cannot be graphic.

For completeness, F7 is not representable over a field of characteristic other than two. A standard direct proof: assume basis points e1,e2,e3. Scale basis and representatives so the points on the 12 and 13 lines are e1+e2 and e1+e3. The point on the 23 line also lies on the line spanned by those two points, forcing representative e2-e3. The seventh point is on each of span(e3,e1+e2), span(e2,e1+e3), span(e1,e2-e3). The first two require all its coordinates equal and nonzero; the third requires the second and third be negatives, impossible in characteristic not two. Representability over any fixed field is minor closed (linear projection for contraction, restriction for deletion). Therefore the exhibited actual binary matroid is not regular, in particular no equivalent TU representation or direct ordinary graphic cycle-space algorithm for its entire error signature matroid can exist. This uses standard elementary minor facts, not an unverified library recognizer.

The conclusion concerns this exact full *pure-error signature* matroid, not every possible representation of the original source, not its smaller minors, and not all possible triangular filling or decomposition algorithms. No high-girth asymptotic claim follows.

## Portable replay

The optional signature-export version `graph_nav40320_full_external_projection_output.py` (6329 bytes, SHA256 cfafd8608c9184ded96ca8b329694b1e431c0faffa30b72078e7e2f45287e3f2) is the earlier exact full external projection verifier with optional --signatures FILE. It performs all actual row-XOR identities before emitting full direct and pure error readouts, in original physical row order. Inputs are the same raw inventory, actual alias JSON, extracted twin-region JSON and completed response-menu sweep text.

`graph_nav40320_pure_signature_F7.py` (2466 bytes, SHA256 7d61145c0f89451e76b898d0ce02fdb9f469b62262100cbf0cafc119ca0e5877) consumes the emitted actual readouts, constructs the deterministic basis, and carries out the predeclared triple test plus independent direct contraction verification.

`graph_nav40320_pure_signature_F7_result.json` (17216 bytes, SHA256 0fdbc9d485dabbce2a7ab2924d27ee982821b9f90ea678cf0411ced2f57ae6a9) contains the full contraction IDs, survivor IDs, projected labels, measured supports and independent validation flag. The test used one triple, no enormous weight-three scan, no source labels or known target. No claim of a positive global physical gap.
