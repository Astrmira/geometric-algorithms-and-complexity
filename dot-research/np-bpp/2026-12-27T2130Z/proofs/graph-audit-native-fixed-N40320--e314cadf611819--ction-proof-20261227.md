# Actual N40320 paired-twin response menus, complete local sweep and legal repair

## 1. Raw-only physical topology

The fixed raw inventory has SHA256 245b0039dbb8920035325a2b6df1301152bd3a9b4e2c93c485093847a29d8b4e. Use the independently verified raw GF(2) material chart only to acquire classes; no source labels or known target words. The 3456 materials with zero homogeneous readout have odd-chart offset one. Here call these boundary labels z, without assuming the bit z equals one for an arbitrary near word.

Each incident physical row contains exactly one such label and two other materials. Build pair edges on those two materials. The actual pair graph consists of 3456 isolated 2-vertex edges and 96 connected cubic bipartite components on 48 vertices each. Every boundary label z occurs in exactly one isolated pair row and two rows from distinct cubic twin components. The graph between twin component IDs linked by these z labels has exactly 48 disjoint pairs, each with 72 distinct z labels. Thus each paired twin region has 96 private twin materials, 72 boundary labels, and 144 actual twin rows, with each z indexing one edge in each of two connected 48-vertex cubic bipartite graphs. All 48 region material sets and their 144-row owner sets are disjoint. Each z appears in one external isolated pair row; all private twin materials have no external incidences. The remainder has 32256 other materials and 33408 external rows (29952 proper nonzero ternary rows and 3456 z-plus-pair rows). These structures are directly extracted from actual row IDs. The 29952 nonzero rows form one connected residual material-row component, so a small global separator is not asserted.

## 2. Exact boundary response via intersected actual cut spaces

For a paired twin region let y be its private twin bits and a_z=1-z its active boundary bit. The exact physical twin rows require, for each associated edge uv of each graph,

y_u+y_v=a_z

as an integer equation. In particular the edge cut bit y_u XOR y_v equals a_z, so the two graphs must have the same edge-labeled cut vector. Conversely, a shared cut vector gives candidate y labels, uniquely up to flipping all bits of each connected graph. For every inactive edge (a_z=0), both endpoints must be zero. For an anchor-fixed cut labeling, if inactive edges exist with both-zero endpoints and others with both-one endpoints in the same graph, no global orientation works. Otherwise choose the orientation making all inactive edges both zero. Active edges already have different endpoints. This is a necessary and sufficient exact response test, with true witness retrieval. If all 72 edges are active, both bipartition orientations of each graph are allowed, so four private words; all other feasible activation masks have exactly one private orientation for each graph.

Acquire the joint cut space by GF(2) Gaussian elimination on the 96 private material bits, with 72 actual equations equating the XOR of the two labeled edge endpoints, and one anchor bit pinned to zero in each connected graph. The anchored cut labelings inject bijectively to shared cut patterns (connectedness). Every candidate is tested by the exact integer criterion above, not merely by parity.

## 3. Fixed complete 48-region sweep

Before running the full sweep, fix region order by smallest physical z ID, deterministic pivot/free-coordinate order, cap 2^24 anchored patterns per region, and global elapsed cap 180 seconds. The first fixed region (minimum z ID 27) had already been tested once under the same exact criterion: four feasible masks with active counts 0,3,69,72, so uniform forcing was false. The full approved sweep retains all subsequent regions and outcomes unchanged, no seed or cap retuning.

All 48 actual regions have anchored shared-cut dimension exactly 24, and every one completed all 16,777,216 candidates. Total 805,306,368 exact candidate patterns tested. There are 132 distinct feasible activation masks across the 48 region menus, maximum menu size eleven. Thirty-six regions have only the two uniform masks; twelve have mixed exact masks. Global active-count histogram:

0:48, 72:48, 3:10, 69:10, 6:5, 66:4, 9:2, 12:2, 21:1, 27:1, 48:1.

Thus no uniform-only local rule, nor a universal within-three exception rule, is valid even on this finite actual stock. The exact menu is the safe object. All 132 actual private witness words and boundary masks were separately checked against their corresponding 144 actual physical rows: 19,008 integer selected-count checks. All twin owner row sets checked disjoint (6912 rows). The all-active mask permits four private phase words, but a single witness suffices for external response; retained menu masks are exact and exhaustive.

Evidence artifacts (all raw-only reconstruction, no target):
- `graph_nav40320_twin_region_extract.py` (2299 bytes, SHA256 7ca3f00f0de9b711e00c898e24f09d4c209e3946051e272825b33410d2e7be76). Input raw JSON and raw-derived alias JSON; outputs actual region JSON and integer sweep input.
- `graph_nav40320_twin_region_sweep.cpp` (2895 bytes, SHA256 4fd68bccc0cf8e7ee2cbb4bc8b21ae9bc1929a588e872098496aefd4d03cd1d7). Compile C++17 with optimization; input extracted integer region file. Exact 128-bit Gaussian masks, Gray-code enumeration; output all retained masks and private words.
- `graph_nav40320_twin_region_sweep_result.txt` (9219 bytes, SHA256 f9157ce6516b938995aea4d389d9cfe2a9c4e4f6730092d18c5ceaf4c38f2f79).
- `graph_nav40320_twin_region_verify.py` (2305 bytes, SHA256 bad68e61f83783c9219ef303f3198c0e1933c4c23198d43a67081f7afdf777e8), separate actual physical row/witness verifier.
- `graph_nav40320_twin_region_verify_result.json` (7552 bytes, SHA256 a5b080935e1d4a3c4bdefee06787ab09d6fcd28487781140abd027b49c39a691).

## 4. Exact reduced external objective and robust legal physical transfer

For each paired region select one actual feasible activation mask from its exact menu, with a true private witness. If it has active count A, selected private twin vertices number 2A/3, since each selected private twin has three active incident edges across its graph and each active boundary label activates one edge in each graph. Selected z labels number 72-A. Thus total selected physical materials inside that region is exactly

W_R=72-A/3,

independent of private orientation. Every menu mask determines all its external z ports. Optimize the count of non-one external rows over these 48 menu choices and the 32256 other binary material bits, with the true legal weight constraint sum W_R + external selected <=13440. Exact optimum of this reduced objective G is an upper bound on the original legal true-count optimum, because it restricts every twin row to exact one, but every returned reduced solution has an exact physical backfill. It is not assumed the optimum is easy to compute.

The following robust lower-direction transfer holds without assuming an incoming legal near word belongs to any affine chart. Let x be any legal original word, D its parity defect and Q its number of non-one rows. As before n0>=n2+2n3 gives Q<=3D/2. Call a paired region dirty if any of its 144 actual twin rows is non-one, so number k of dirty regions <=Q. Leave every clean region unchanged; its exact boundary belongs to the verified menu. For each dirty region replace by its available all-active menu (all z=0, one shore selected in each twin graph). This chooses exactly 48 physical materials inside that region, and satisfies all twin rows. It can alter only the region's 72 external isolated pair rows; no other external rows touch its private materials.

Legal balance: before such replacement let t be selected private twin labels, z be selected boundary labels, and w=t+z. The total selected-count sum on its 144 twin rows is 3t+2z. If replacement increases weight, then

48-w <= (144-3t-2z)/3 <= n0_R/3,

because the net row-count shortfall is bounded above by the number of missing (count-zero) rows in the region. Consequently total net added weight is at most sum_dirty n0_R/3 <= D/3. If the resulting full word is overweight, remove just enough selected *ordinary external* material bits to restore weight <=13440. There are enough: even if every local region were at its maximum menu weight 72, their total selected mass is at most 48*72=3456, much below 13440. External deletions do not disturb any twin row, and each affects at most three physical external rows. Since the required count is an integer at most D/3, this final trim adds at most D to non-one external row count. No implicit weight preservation assumption is used.

The legal reduced word therefore has external defect at most

Q+72k+D <= (3/2+108+1)D = (221/2)D.

Hence any independently certified lower G on the legal reduced objective yields D >= 2G/221 for every legal original word. The bound is finite and may be weak; no fixed positive G/N is established here. The separate original exact NO proof implies G>=1, which alone is far too weak for a fixed-gap conclusion.

## 5. Exact zero lower obstruction for ordinary local packing/row LP

The usual menu marginal LP with each region simplex, all external material marginals in [0,1], and local row onehot distributions cannot certify positive G. Explicit legal fractional witness: for every region mix all-inactive (A=0, z=1, W_R=72) at probability 1/3 with all-active (A=72, z=0, W_R=48) at 2/3. Every boundary label z then has marginal 1/3, and expected local selected weight is 56. Every one of the 32256 ordinary external labels has marginal 1/3. For each external ternary row, use the local law uniform over the three onehot tuples, consistent with all these unary marginals. Total expected selected weight is

48*56 + 32256/3 = 13440,

exact legal weight, and every row-local defect is zero. Region law is supported on true exact physical menus; there is no invented local state. Thus the nonnegative defect LP optimum is exactly zero. This is a method boundary for this specific local relaxation, not a true word or a general solver lower bound. Stronger globally coupled response constraints or direct physical certificates would be needed for a substantial G.

All results are actual finite raw-stock facts and conditional transfer formulas; no fixed positive promise gap or general NP inclusion follows.
