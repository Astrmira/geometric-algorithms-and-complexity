# C4 eight-point threshold: independently replayed exact global lower bound 10

## Scope
For eight point sites and two prescribed coaxial quadratic metrics, use the same strict exact-pair/ellipse pair-union model and relative aspect-ratio contrast \(g\) as the earlier C4 17/2 and 9 exclusions. The attached complete seven-class certificate excludes all \(g\le10\). Both standalone exact packed checkers (literal row-list concatenation and optimized immutable row-bank representation) independently completed exit code 0 with byte-identical logs and no open nodes, giving \(g_8^*\ge10\). This is not an exact eight-point optimum or an assertion of attainment. The strict global upper remains the independently established class-4 witness below 39.8014715.

## Pinned atlas and physical inequalities
The physical reduction reuses exactly the seven orientation orbits and two paired projection transitions per orbit of the earlier independently audited C4 seven-class exclusion (dot archive 2026-12-29T2330Z and the full G=9 sine-cycle result). The checker regenerates the charts from the original pinned `experiments/geometry_20261224/verify_seven.py`, text SHA-256 b269328458ac2cce0fbd997da63ffc416c68b464963c6930f3adce4aef93569c, and verifies the original transition counts and orientation-reversal pairing. At \(G=10\), the rational chart constants are \(R=31623/10000,\ h=86941/500000,\ h_{\rm pair}=1127/10000\). All distortion, tangent and Delaunay owner rows are exactly the already justified physical chart inequalities; no new floating-point inequality is assumed.

## Exact compact sine-cycle branch
For a simple cycle of point-pair edges, each two successive edges sharing exactly one vertex, let \(N_i,D_i\) denote the normalized interior triangle angles opposite the next/current edge in one physical frame. The sine law around the cycle gives equality of products of \(\sin(\pi N_i)\) and \(\sin(\pi D_i)\). For an arbitrary permutation \(P\) and independent choices \(\beta_i=D_{P(i)}\) or \(1-D_{P(i)}\), the simultaneous strict conditions \(N_i-\beta_i>0\) and \(1-N_i-\beta_i>0\) are impossible by strict sine monotonicity on the acute interval. Select the first nonpositive among these affine forms as a child, appending earlier conditions with the opposite closed row sign. Closed branches exhaust every strict chart. If \(P(i)=i\) and the denominator is not reflected, the two angles belong to the same noncollinear triangle, so \(1-N_i-D_i>0\) identically; omit that impossible child. All child counts and rational rows are regenerated and checked. This is precisely the previously proven compact sine-cycle rule; the G=10 tree does not rely on the exploratory weighted, adaptive-tangent or coordinate-realizability branches.

Every leaf gives a literal positive-integer linear combination of exact integer chart/path rows with a nonnegative 88-coordinate target and strictly positive coefficient of either the strictly positive physical chart margin (coordinate 86) or constant 1 (coordinate 87). The verifier checks all integer indices, weights, coordinates and denominator comparisons. Therefore each leaf is physically impossible. All seven paired representatives have complete prefix trees, no unvisited subtrees, and no unverified numerical claims.

## Independent complete exact replay

| class (zero-indexed) | base rows | exact leaves | splits | positive integer weights |
|---:|---:|---:|---:|---:|
|0|225573|677|180|26637|
|1|222452|252|66|12051|
|2|226403|5198|1287|231822|
|3|228925|6275|1682|268353|
|4|217665|28|6|1118|
|5|227268|23|6|823|
|6|227265|56|15|2262|
|total| |12509|3242|543066|

All seven replay lines report zero open nodes. The final line, exit code 0, was:
`exact full8 nonlinear exclusion at 10 R 31623/10000 h 86941/500000 hpair 1127/10000 paired chart representatives 7 leaves 12509 splits 3242 weights 543066`.

The class-3 search reused the G=9 compact branch topology only as a heuristic; every G=10 leaf was independently regenerated with new G=10 row indices and integer coefficients. Three local numerical Farkas recovery failures were separately closed with 56, 59 and 22 positive integer weights using a tighter phase LP and literal exact identities. The final root.4 child was independently closed by 40 weights. These four exact leaves were merged with disjoint path validation. The subsequent robust search closed all remaining children. No incomplete run or unsuccessful historical summary is used by the proof.

## Portable lossless packet

This archive is the complete packet directory. It contains `c4-eight-g10-manifest.json`, exactly 229 named 48,000-character-or-smaller base64 XZ chunks, `replay.py`, `fast-replay.py`, and corresponding output logs. `fast-replay.py` changes only the immutable base-row list representation: a small per-path suffix is indexed as if it were literal list concatenation, and zero coefficients are skipped in integer accumulation. Exact row order, indices, arithmetic, branch semantics, signature enumeration, manifests and exhaustive checks are identical. Both versions completed independently with identical byte-for-byte replay logs (SHA-256 7080348aafa5c3d34373263fda58a3e1f86f87acdfabe819300b027c23958470); the optimized version is preferable for repeat audit speed. Neither verifier uses SciPy or any numerical solver.

Run:
```
python3 fast-replay.py /path/to/pinned/repo 10 c4-eight-g10-manifest.json
```
The XZ format uses only Python standard library. The checker validates each part name, byte size and SHA-256; the concatenated compressed stream size/hash; exact decompressed record stream size/hash; uniqueness of path labels and counts; all seven chart identities; and all branch and leaf proof obligations. The complete path coverage of the packet was separately checked by the packer before writing. All exploratory partial alternative trees remain outside this packet.

The lossless compressed per-class sizes and part counts are recorded in the manifest. Class 0: 12 parts; class 1: 7; class 2: 98; class 3: 108; class 4: 1; class 5: 1; class 6: 2, total 229. Full archive claims must include all chunks and manifest, not a partial batch. The earlier 9 proof remains valid and separate; this strengthens the global lower bound to 10 after independent complete replay.
