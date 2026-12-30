# Blind actual N40320 equitable quotient and complete rational/real kernel

**Exact finite result.** No source labels, compiler maps, or known target words are read. The raw ordinary inventory is the fixed NO stock SHA256 245b0039dbb8920035325a2b6df1301152bd3a9b4e2c93c485093847a29d8b4e. Recover an actual 1680-by-1680 quotient with every material and row fiber of size 24, and prove the entire real kernel of the raw physical matrix is precisely the repeated quotient rational kernel of dimension 448. This is a rank and exact-chart result, not a robust positive-gap result by itself.

## 1. Mechanical actual cover acquisition

Start with exact raw right/null-space GF(2) material signatures and exact left/null-space GF(2) row signatures, including offsets from an odd affine origin. Each dictionary spans dimension 448, and every actual original row or transposed row equation is independently verified. The color labels in this procedure are derived from these actual dictionary IDs and offsets, not from source labels. Their numbering need not be canonical across separate Gaussian bases: the support partition and refinement can differ if dictionaries are changed, and the final cover verification is the authority.

Run bilateral color refinement: replace each row color by its old color together with the sorted multiset of its incident material colors; replace each material color by its old color and the sorted multiset of the resulting incident row colors. Assign IDs deterministically by sorted signatures. Repeat until class counts stabilize; refinement never merges old classes. On the fixed input, after the first round there are 1584 material classes (1488 of size 24 and 96 of size 48), and 1680 row classes of size 24. The second round is stable.

For each actual size-48 material class independently inspect all its incident physical rows. Each contains exactly two members of that class. Make a graph on the 48 actual materials with one edge for each such row joining those two members. Every one of the 96 graphs is cubic, connected and bipartite, with exactly 24 vertices on each shore. This is verified directly from the actual adjacency lists, not asserted from a source twin gadget. Split each class by its actual bipartition, starting a deterministic coloring from the minimum material ID. Retain the 1488 already size-24 classes unchanged.

There are now 1680 material classes and 1680 row classes, each of size 24. Check the cover property bidirectionally on all 40320 original physical rows and material adjacency lists:
- each row class has one identical sorted triple of *distinct* material classes;
- each material class has one identical sorted triple of *distinct* incident row classes;
- these 1680 distinct row-class triples are proper and distinct.

Thus the quotient B is an actual proper square cubic 0/1 incidence matrix, and the raw matrix A is a 24-cover of it in the explicit edge-matching sense. Each base incidence has exactly one raw incidence per member on each side, giving a perfect matching of its two size-24 fibers. No arbitrary semantic quotient assumption occurs.

This is a general conditional acquisition pattern: even if the refinement and twin splits fail on another input, any proposed partition may be used only after the actual cover checks. No general bound on class count, twin structure, or base rank is inferred. The present result is for one finite fixed stock, not a general high-girth cover recognition theorem.

## 2. Exact rational completeness of the full real chart

For every y in ker_Q B, its repeated physical vector Ly (same value on all members of each material fiber) lies in ker_Q A, by the actual cover. This map is injective. The actual quotient rank is computed by exact fraction Gaussian elimination on all 1680 quotient rows: rank 1232, free coordinates 448. The final portable replay constructs all rational homogeneous coordinates simultaneously from the echelon pivots and the 448 free unit coordinates, and checks every quotient row identity exactly. Thus it verifies 448 independent rational null vectors, whose repetition gives 448 independent raw null vectors. Pivot fraction bit size is at most three in the final deterministic ordering.

Independently recompute raw GF(2) rank directly on all 40320 physical rows using integer-bit Gaussian elimination, obtaining 39872. A nonzero rank minor modulo two has a nonzero integer determinant, so rank_R A>=39872. The 448 independent repeated rational vectors give rank_R A<=40320-448=39872. Equality follows. The full real kernel equals the span of the repeated quotient kernel; no extra raw real direction is omitted. The same rank conclusion and inclusion imply the complete raw homogeneous GF(2) quotient as well. This argument avoids treating the narrower prior integer saturation/necessary target chart as the real linear kernel.

The uniform vector (1/3,...,1/3) is an affine real solution of both matrices because every row has degree three. Hence *all* real solutions of Ax=1 are repetitions of solutions of By=1, and conversely. In particular any exact raw Boolean onehot word would be constant on the acquired actual material fibers, with a true Boolean quotient word. Conversely any quotient onehot word repeats to a raw onehot word. Exact quotient legality is preserved (all fibers have the same physical size). The separately independently verified raw exact NO certificate thus also rules out an exact quotient word. None of this alone implies a fixed positive physical parity gap for arbitrary legal near words, which need not lie in the real chart.

A useful structural consequence of the actual cover is the orthogonal decomposition into fiber-uniform vectors and the within-fiber zero-mean subspace on both material and row sides. The adjacency maps these subspaces respectively to their counterparts. The restricted map on the within-fiber zero-mean material subspace is injective by exact real-kernel completeness. This supplies a positive finite minimum singular value but no uniform quantitative lower: a robust near-word theorem requires an independently verified spectral or count-expansion bound.

## 3. Exact portable replay and certificate artifacts

Replay `graph_nav40320_blind_rational_quotient.py` (5692 bytes, SHA256 07ad54d123fd22f485cd7b1fd39578365ecfa8e1cf6dc3b504bbf44cd4ee1255). Inputs: raw JSON, exact right alias JSON/dictionary binary, exact left alias JSON/dictionary binary. The right dictionary is the already archived NAV raw-derived artifact; the independently checked left dictionary is packaged with NAV's separate parity witness diagnostic. The flags --rank and --map FILE were used in this final recorded replay, so raw binary rank was recomputed rather than imported. The output includes complete actual cover, twin graph, rational basis and raw rank checks.

Result `graph_nav40320_blind_rational_quotient_result.json` (1355 bytes, SHA256 ce8f6acc3acada4258a457470bc28b65fd83ccaed35c686db3ef4c1f096ba0bf).

The final actual map, quotient rows and all 96 true physical twin bipartitions are saved in `graph_nav40320_final_quotient_map_manifest.json` and its eight checksummed named base64/zlib chunks. The decoded JSON contains material_types (40320), row_types (40320), quotient_rows (1680) and twin_partitions (96). Decoded 402605 bytes, SHA256 da2e73b6d0d2591578cbd62283eb611966e863031c0038b0c07a14766508beb7. Material-map hash 3bdef2eafedc66d682cd7bb58aeae2fd1b135a14725fd2d7c101aaa2bf1a2fa6; row-map hash 09ec8cf1ac14132e2f899bca0e324a2d628cf0af87801b637037429b9d02de54; quotient-row hash edc22bd63b0ad4edd1f4a6e0ca1ead522792e38c6726008462b42bd89d5f5ca8; twin partition hash 6182b4f9647c705b9f55cd018187a7bcda0ac8caa592ede351c907ab1671dfec. These are actual physically verified maps, not semantic labels or hidden source metadata.

All results pertain to the finite actual raw stock. No arbitrary solver lower, generic rank-safe random lift, or universal NP inclusion is asserted.
