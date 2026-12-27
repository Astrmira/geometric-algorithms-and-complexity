# Actual external cut-label menu coupling and physical error charges on fixed N40320

This is a finite actual raw-layout diagnostic building on the previously verified 48 paired-twin response menus. It provides necessary and sufficient *parity* projection on a selected external row subfamily, and quantified parity-defect lower bounds for certain menu choices. It is not an integer feasibility certificate for all external rows, nor a nonzero global fixed-gap lower bound.

## 1. Actual physical subfamily and graph

Use only raw inventory SHA256 245b0039dbb8920035325a2b6df1301152bd3a9b4e2c93c485093847a29d8b4e, its actual right GF(2) alias dictionary and the exact region response masks previously independently verified. Call the 3456 boundary labels z (zero homogeneous readout, offset one). Each is incident to two local twin rows and one external isolated pair row with distinct ordinary endpoints b,b'. The 6912 such endpoints are all distinct. Each occurs in exactly two additional external rows, each of which contains just one such endpoint and two other ordinary materials. There are 13824 of these rows. The remaining 16128 purely ordinary ternary rows are not used in this projection.

View each of the 13824 endpoint-labeled rows (u,v,b) as a graph edge uv labeled b. This graph H has 12672 actual ordinary material vertices, 10368 of degree two and 2304 of degree three. It has 491 connected components, all bipartite, including 48 cubic connected 48-vertex components and the remaining even cycles. Every b labels two distinct edges in distinct components. These are mechanically checked from actual physical rows, with no source map.

Let the local exact twin-region menu specify activation bits a_z=1-z. The 132 actual masks across 48 menus have affine hull containing zero. Its direct-product linear dimension is 65, with region dimension histogram 1:36, 2:8, 3:3, 4:1. Choose independent actual mask vectors as basis per menu and represent all actual menu masks by their exact binary coordinates t. Thus each a_z is a known homogeneous readout AZ_z(t). The linear hull is a relaxation, but the later tuple DP retains exact finite menus.

## 2. External parity projection (including actual error labels)

Let e_r=1+sum physical selected bits modulo two on each actual external row. For a z-plus-pair row, z+b+b'=1+e_r and z=1+a_z, hence b+b'=a_z+e_r. For each z choose one of its pair endpoint b as a free binary variable k_z; the other readout is k_z+a_z+e_r.

Take a verified bipartition of H. Subtract the bipartition bit from each ordinary H vertex bit (equivalently XOR it), giving a phase p_v. A physical H row (u,v,b) then satisfies p_u+p_v=b+e_r. Along an actual spanning tree express all p_v relative to one component root, substituting the b-pair readouts. Every non-tree edge supplies a fundamental cycle equation in k, menu coordinates t and the actual physical external parity error bits. Conversely these cycle equations are sufficient for existence of the phases p and b labels for the selected external parity subfamily; integer exact counts and remaining pure rows are not represented by this statement.

There are 1643 fundamental cycle equations. Gaussian eliminate the 3456 k coordinates first, carrying actual physical row-XOR provenance masks exactly. The rank in the k coordinates is 1493. The remaining equations have 8 independent nonzero menu coefficient rows and 142 independent pure-error consistency rows (the latter independence follows also from the final full physical signature rank 150). Thus parity-exact menu choices are constrained by eight binary equations, leaving affine hull dimension 57; this is not a small enough full menu rank to solve arbitrarily.

Every one of the 150 resulting physical row proof identities is independently verified from original row supports: ordinary material coefficients cancel, residual z coefficients give the stated menu normal or zero, and the constant parity agrees after replacing z by 1+a_z. This accounts for every actual used physical row error with no hidden row. The eight nonzero menu witnesses each use 72 physical rows and their supports are pairwise disjoint (union 576 rows).

For any exact local menu tuple t and arbitrary ordinary material bits, define its eight-bit projected menu syndrome s. Then s is the XOR of the corresponding eight-bit physical row error signatures on the actual pair/H row errors, and all 142 pure-error checks must equal zero. In particular the disjoint witnesses give the simple robust bound at least |s| such physical parity errors. Even if an original near word first needs local twin repair, the prior legal physical transfer accounts for that cost; neither projection assumes arbitrary original near words already lie in their exact affine chart.

## 3. Exact tuple/count DP and its limitation

Using all actual finite masks, compute each mask's contribution to the eight projected syndrome bits. Convolve their menus over the 256 syndrome states, retaining integer tuple counts. Measured total tuple count 5,350,276,357,316,149,248; number at zero projected syndrome 18,999,560,927,969,280. These are parity-projection menu tuple counts, not counts of global exact physical solutions.

One may also track total active z count A (0..3456). All 1153 multiples of three are reachable across menu tuples. The eight projected actual row error signatures, with pure checks temporarily ignored, are precisely the eight unit vectors. Thus minimum projected defect charge is the syndrome weight. Minimize this weight over tuples for each active count by the same exact DP. Of the 1153 counts, 576 have minimum zero, 576 minimum one and one minimum two. The rule is zero for multiples of six and one for counts equal to three modulo six, except active count 3402 has minimum two instead of zero.

The all-zero active tuple remains feasible in this projection. These facts do not give a positive global G.

## 4. Stronger actual pure-error consistency through weight four

Retain all 142 verified pure-error equations. The full 150-bit physical error signature bank (8 projected menu bits plus 142 pure consistency bits) has rank 150 and 297 distinct nonzero signatures; there are 298 pure-signature groups including the zero type. For a valid restricted external word, its XOR sum of physical error signatures must equal (s,0).

Compute exact reachability of such target syndromes by physical error subsets of size at most four. Distinct nonzero signatures suffice for minimum support (repeating one cancels in GF(2); zero signature cannot help). Every signature originates from an actual row. For size one or two, directly inspect the zero pure group or equal-pure pairs. For size three combine a singleton with a pair of distinct signatures with identical pure XOR. For size four combine two pairs with identical pure XOR. A repeated signature across the two chosen parts merely cancels, giving a shorter support already recorded, so there is no spurious low-weight reachability. Conversely every subset of size at most four is included. This exact meet-in-middle calculation uses a fixed complete finite signature bank, not sampled syndromes.

Results: with at most two rows only zero menu syndrome is reachable subject to all pure checks. With at most four rows, precisely zero and the eight unit menu syndromes are reachable; each unit first occurs at weight three. Therefore for any actual clean menu tuple:

- if its projected syndrome has weight one, at least three actual pair/H parity defects are necessary;
- if weight at least two, at least max(5, |s|) actual pair/H parity defects are necessary;
- if zero, this certificate gives no positive lower.

Combining with activation-count DP, every count equal to three modulo six requires at least three defects; count 3402 requires at least five. No global additive factor three times syndrome weight is asserted: the full error signature matroid has three direct-sum components, not one separate component per menu coordinate, though each unit target lies within some one component.

This is a genuine physical lower for a specified restricted menu activation profile, and a quantified negative scope for arbitrary active choices. It does not provide positive reduced optimum G since s=0 remains allowed, nor a fixed positive promise gap. The remaining ordinary ternary rows do not enter this proof.

## 5. Portable exact replay

`graph_nav40320_external_cycle_projection.py` (8721 bytes, SHA256 38b48b36a0c3d26d2828a36f05d450492db01c3f0fe0f7c27cfd37dbc719f0a2) inputs raw JSON, raw-derived alias JSON, actual extracted twin-region JSON and the completed exact menu sweep text. It reconstructs H, menu coordinates, spanning forest cycles, exact row-XOR provenance, tuple DP and meet-in-middle signature reachability. Result `graph_nav40320_external_cycle_projection_result.json` (1664 bytes, SHA256 dc7c2eafef8b089c55bb2fe26ff59bb61a7a54e6613edf83cff9be1212609717). Every quoted count is from this deterministic actual raw-only replay. No source labels, known target words, or unrelated solver outputs read.
