# Exact classification of all distance-29 abstract old-seven-hole covering minimizers

## Complete classification theorem, not just examples
Fix the original main7 pole-free physical rank-five sign bank and the necessary uniform abstract sign relaxation (three-term GP signs, convex six-circuit extreme condition, strict generalized triple defined by absence of conformal six-circuit). A desired final sign vector covers the seven *original* safe-five labels precisely when each original five contains at least one such generalized true triple. The earlier K28 proof excluded all such vectors within 28 flips and demonstrated an abstract upper witness at29. The stronger K29 global no-safe-five proof tree gives the following extra exact classification:

**There are exactly four distinct final difference sets of cardinality≤29 satisfying this old-hole-only relaxation (all use exactly29).** A common reversal of determinant orientations is immaterial; the statement uses the same fixed representative difference-set convention as the previous proof.

Reason: for any final vector satisfying the old-hole-only constraints and necessary sign conditions, choose at each initial uncovered old five one of its true contained triples. The initial disjoint guard packs can never exclude that chosen target path. In the dynamic tree, follow its difference set D at each residual support branch; every necessary Q-conformal, GP, convex-extreme, disjoint pack and tight-union condition must be respected. Hence every dynamic leaf which is not a global new-safe prune is impossible for such a vector. The independently verified K29 proof has ZERO explicit new-safe branch nodes and exactly FOUR global new-safe prune leaves, each with forced set size29 and remaining budget zero. An old-cover endpoint which reaches one must have difference set identical to that leaf's D. All four D sets are distinct. The independent K29 separate new-prunes audit verifies all 400,400 GP equations, 8,008 convex circuit partitions, and all six selected Q triples at each of these four states, and verifies their Q really covers every OLD five. Thus each listed D is a valid old-cover abstract endpoint and they are the only ones. This exact finite classification follows from the exhaustive proof, not from assuming discovery found all witnesses by chance.

A separate full independent generalized-cap catalogue reconstruction gives:

| Dynamic node ID | D size | True triples | gains | losses | newly safe fives |
|---:|---:|---:|---:|---:|---:|
|14945|29|202|9|15|43|
|15305|29|202|9|15|39|
|41216|29|202|9|15|29|
|41639|29|202|9|15|39|

All four lose every old safe-five label and all their current safe fives are NEW. In particular at the exact optimal old-only distance, the minimum achievable total remaining generalized safe-five count is 29, not zero. Full gain/loss masks, D IDs and complete new-safe masks in catalog.json. Raw 2249 bytes SHA256 56eddb6e8a6ba69b5c022e63e57ad99e2c35442c230f2b7ccedb7b720f5398a5. Reconstruct using `python -B verify-catalog.py PATH_TO_POLAR_PACKET K29_PACKET/new-prunes.json`. This uses the original physical exact cofactor circuits, no actual coordinate realization asserted.

## Exact local physical-certificate reuse across target sign vectors
The prior movement-distance packet proves the node14945 target requires at least six moved coordinate labels relative to the exact original main7 stock. A local certificate in that proof uses one or two required moved label(s) A, certain fixed labels B (the old points supporting its individual fixed-four sphere constraints and for pair cones its fixed three), and a finite set S of original five-basis signs whose required signs occur in its constraints/target. It remains a literal contradiction for any moved-label set M with A⊆M and B∩M empty, and any new target D' whose sign flip bits agree on all of S: (D△D')∩S=∅. This is exact because the polynomial coefficients of those fixed sphere powers, the joint determinant with its fixed rows, and every required sign in the certificate remain *identical*. It is not a numerical similarity assertion. Hence previously checked geometry certificates can robustly be reused between different target tables and different moved-label sets without recomputation.

Enumerate all movement sets of size≤6 hitting the appropriate changed bases. For each target D, use exactly the geometry certificates whose literal used signs agree, deduplicating their required/forbidden label masks and removing dominated patterns (a pattern with subset of required labels and subset of forbidden labels covers every moved set another pattern covers). The prior node14945 certificates alone cover all candidate size≤4 movement sets of the node15305 and node41639 targets, all but six size4 movement sets of node41216, and all smaller movement sets of that target. The last six are exactly
{0,4,5,9}, {0,4,9,14}, {0,4,9,15}, {2,4,9,14}, {4,5,9,12}, {4,5,9,14}.
For them add 14 exact affine-lift strict Farkas certificates, covering six groups and using 70 required fixed-sphere signs. Every certificate's combination has zero normal and strictly negative constant. Independent checker uses sphere cofactor construction and exact rational weights to verify these new certificates. Reusing them as well, final counts of hitting sets of size3/4/5 excluded or unresolved are:

| Node | three labels (total/excluded) | four labels (total/excluded) | five labels (total/excluded) | proven moved-label lower bound |
|---:|---:|---:|---:|---:|
|14945|0/0|54/54|594/594|6|
|15305|0/0|54/54|596/498|5|
|41216|1/1|59/59|602/345|5|
|41639|4/4|79/79|642/408|5|

No candidate ≤2 exists for any target. Thus any actual realization from the unchanged original coordinates of **any** of the four distance-optimal old-cover abstract sign targets must replace at least five labeled coordinates. The first target needs at least six. This does not assert any of the four is actually realizable, nor exclude more labels moving. The checked reuse summary also gives honest size6 residual counts: it is not a complete higher-distance geometric exclusion.

Replay depends on the independently validated previous K29 new-prunes.json and movement-distance raw files k4.json,k5.json,qbelow.json,above.json,joint.json. Unpack the new extra Farkas block using `python -B unpack.py > extra.json` (raw 29,450 bytes SHA256 ca0a756983cfc9dc75d05ecc7f2ec94c6f015329a09762c28d6020fb4d221644). Then `python -B verify-reuse.py PATH_TO_POLAR_PACKET K29_PACKET/new-prunes.json k4.json k5.json qbelow.json above.json joint.json extra.json`. It checks pinned raw hashes, exact sign reuse and label locality, six residual group coverage, all 14 extra explicit exact Farkas weights, and complete movement subset enumeration. replay-reuse.json 1073B SHA256 7df2ca98a7815f37b81313c8c3e078689b218ca3967818bfd74ed7ed3e0e9d26.
