# Independent exact type-level solve of the certified actual rank296 N40320 YES chart

2026-12-28, C3. Root supplied ONLY its independently certified necessary-pin-reduced actual type/row exports, with no target word or source labels. C3 did not read raw files or run a new stock. This proof accompanies the independent exact forest diagnostic, target phase/type word, and standalone type replay. Parent already independently solved the earlier rank307 chart and physically backfilled both exact YES charts; the C3 result here is an independent type-level proof on the rank296 export, not a claim of a new raw scan.

## 1. Actual verified export arithmetic

Inputs (parent's exact notes, no hidden source fields):
- root-actual-YES-N40320-reduced-rank296-types-20261228.json: 582 triples [hex normal, affine offset, actual material multiplicity], declared rank296 after 153 independently certified necessary pins.
- root-actual-YES-N40320-reduced-rank296-rows-20261228.json: 305 triples of actual type IDs with physical row multiplicities.

Direct independent exact arithmetic confirms:
* Sum actual material multiplicities 40,320; sum actual row multiplicities 40,320.
* For each of all 582 types, weighted number of incidences in the 305 rows equals three times its actual material multiplicity.
* For each of all 305 actual row-type triples, XOR of its three normal labels is zero, and XOR of its three affine offsets is one. Thus every phase in this chart is odd on every actual original row.
* 444 distinct nonzero measured normal labels, with binary normal rank 296. The ambient hex encoding retains original coordinate holes; rank 296 does not mean every encoded vector is confined to bit positions below 296.

All subsequent constraints are computed from these actual measured row types. No planted target bits or prior solution reused.

## 2. Complete normal relation space and exact forest factorization

For an actual odd row with local bits x_i=o_i+ell_i.z (GF2), the only ordinary count-one failure possible is count three. Rows of local normal rank zero are constants and must be affine-exact; the single measured rank-zero row type is indeed always exact. Rank-one row triples give either no forbidden profile or a unary forbidden value of their unique nonzero normal; direct testing on its two evaluations acquires 20 such nontrivial unary exclusions in the measured 156 rank-one row types, with no contradictory unary exclusions. Rank-two rows have three distinct nonzero labels whose sum is zero, hence label evaluations s_i satisfy s_1+s_2+s_3=0. Their count-three exclusion is exactly one forbidden evaluation triple, namely s_i=1+o_i; it belongs to the even parity subspace by the actual offset identity. Grouping by actual normal-label triple gives 148 distinct measured rank-two planes, each with exactly one forbidden even profile (148 actual rank-two row types).

Form the binary relation row vector on the 444 label IDs that has ones at each plane's three actual labels. These 148 independent relation vectors have EXACT binary rank 148 (separate elimination), and every one is a true dependency among the measured normals. The entire normal-coordinate relation space has dimension 444-296=148, since the actual dictionary rank is 296. Thus these relations span the ENTIRE relation space. There is no unrepresented global phase relation. It follows that an arbitrary label-bit assignment satisfying all 148 parity relations is the evaluation vector of a true phase of the actual chart; conversely every phase satisfies those relations. We also check an explicit phase by independent Gaussian elimination at the output.

Build the undirected factor incidence graph with 444 variable-label vertices and 148 plane vertices; each factor is incident to its three distinct actual labels. Unary exclusions stay on their label vertices. Components are computed by actual union of the three labels of every plane. Measured connected component histogram:
- 94 components of one label and no plane;
- 48 components of five labels and two planes;
- 2 components of thirteen labels and six planes;
- 4 components of twenty-one labels and ten planes.

Total components 148. Including each factor node, the graph has 592 vertices and exactly 444 incidence edges. Its cycle rank is 444-592+148=0; therefore it is an ACTUAL FOREST, not a generic treewidth guess. Every logical connected component is an actual independent factor tree (or an isolated label), including its local unary exclusions. Since measured plane relations form the entire normal dependency space this factor independence captures the whole chart.

This is the key independent structural finding after the positive affine pin acquisition: the previous full actual 224-plane rank307 dictionary is reduced to a certified complete 148-plane FOREST, with maximum tree component 21 labels / 10 planes. The conclusion is specific to the measured export. No universal treewidth property of high girth or of the positive LP follows.

## 3. Exact forest decoder and literal output

On a variable-label node with value s in {0,1}, reject if it violates an acquired unary. For each child plane, its other two labels must have bits u,v with v=s+u. Test the two choices of u, discard that plane's actual forbidden even triple and combine feasible child subtrees. Since the incidence graph is a forest, distinct child subtrees share no other label. Store feasibility and one witness per node value (standard tree DP, linear number of such states); the root of a component can choose either feasible bit. Isolated labels obey their unary directly. If any component has neither root value, the entire projected exact target system is inconsistent, with a complete tree proof because all local checks were exhaustive. In this positive case each component has a witness.

The actual independent finite replay below uses deterministic recursive search in this measured forest, trying root value zero first, and candidate child value zero first; it needed only 445 variable calls and 149 plane branch trials for all 148 components. This measured count is not substituted for the general memoized tree-DP complexity proof.

We obtained all 444 label values and separately solved the binary linear system ell_i.z=s_i for them. Rank 296, 316 elimination XOR steps, no inconsistent row. The recovered ambient encoded phase is exactly 1<<432, namely the phase hex in the companion result JSON (111 characters including 0x); all 444 label evaluations match the DP assignment. Other valid chart phases/words are possible. No prior target word consulted.

Reconstruct each of the 582 actual type bits by its affine offset and exact normal parity evaluation. Verify EVERY one of the 305 actual row-type assignments with its physical multiplicity. Weighted histogram of actual physical row selected counts (0,1,2,3) is [0,40320,0,0], so every row type is exact, weighted physical D=0 and ordinary failed count Q=0. Weighted material selection is W=13,440=40,320/3. The exact 582-bit word in the supplied type ordering and ambient phase are preserved in the companion result JSON. Parent can independently project these type bits to individual physical IDs using its exact export map; the C3 proof did not read those raw IDs. This weighted exact-row verification is a literal proof against the full exported row multiset, not inference from rank or from an optimizer's success.

The independent result is on the already-certified target-containing chart. A physical raw solver must separately validate the initial affine chart and all target-safe pins (parent did), and individual raw witness backfill (parent did independently). A hypothetical exact NO conclusion on another stock would not imply the promised fixed-gap NO without a separate all-legal gap certificate.

## 4. Scope

This establishes an independent exact positive solution from the newly pinned actual chart, using only exact type-level measurements. The plane-label forest is a new simpler verified target solver than high-dimensional phase enumeration; it is not a universally acquired structure. No new stock, no raw run, no NP/QP/BPP inclusion claim.