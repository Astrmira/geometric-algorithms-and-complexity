# Actual rank-four parity-grid native compiler: NAND and complement gates, neutral occurrence padding, blind raw semantic compression and all-word gap accounting

2026-12-27. C4. This is a REDUCTION / EXPRESSION BOUNDARY, not a solver. The actual 3-by-3 odd-grid parity compression can express arbitrary bounded-occurrence Boolean computation: its exact shifted determinant relation ab+cd=1 implements NAND, complement, force and neutral occurrence absorbers. A fixed bounded-degree local circuit for a proper bounded-occurrence gap-OR3 source uses only O(m) actual grids. Pad every semantic wire to exactly three free-cell occurrences using a two-grid neutral gadget, triple the circuit and close every cell's degree by shared private filler pairs. This produces a proper connected cubic native inventory with true exact YES equivalence and an explicit ALL-BOOLEAN integer-defect lower bound on source gap NO by actual physical-row-to-source-clause charging. Generic previously independently audited iid gap lift + rank-light repair then gives true loggirth native promise transfer. At the BASE, a modified actual blind twin/grid/copy parser recovers the compressed quadratic circuit representation; after highgirth lifts a true repeated signed-normal branch can be recovered, but full bare grid-parser recovery may fail through aliased derived normals, so no blind general compressed-source solver claim. This proves nonlinear rank-four parity compression is expressive enough to encode hardness, not that it automatically simplifies all native instances or gives NP containment.

## 1. Actual grid gadget: exact shifted determinant, not a proxy relation

A physical 3-by-3 grid has nine distinct material cell labels, with six actual row/column triples. Every cell occurs twice within this partial grid. On the true odd affine chart of these six triples, the top-left four bits u,v,w,z determine the other five uniquely:

  u  v  1+u+v
  w  z  1+w+z
  1+u+w  1+v+z  1+u+v+w+z,

all GF2. The true local INTEGER exactness of ALL six rows/columns is equivalent to one binary quadratic equation

1+u+v+w+z+uz+wv=0.

This is the earlier genuine parity-safe compression: any two fully selected grid rows imply every column count three by oddness, so either zero, one or three defective rows, and the number of defective rows equals number of defective columns. The XOR of the three row-defect products hence exactly detects nonzero defect. Substituting the actual free readout forms gives the displayed polynomial. Conversely whenever the displayed equation vanishes, every one of the six actual integer grid counts is one. No omission of a physical row.

Assign four SEMANTIC Boolean port bits a,b,c,d by shifted cell choices

u=1+a,   z=1+b,   w=1+c,   v=1+d.

Then the exact relation is

a b + c d = 1    over F2.                                  (1)

This is genuinely rank-four polar when all four semantic bits independent, but repeated port identities can yield lower rank. Every satisfying four-port tuple has a unique odd full grid, which is then integer exact. Every genuine exact grid gives a satisfying tuple of (1). Repeating a semantic wire variable in several port positions does NOT identify the physical material labels; they remain distinct actual cells, later tied by true equality rows. Thus repeated semantic variables never make a physical grid row improper.

In particular (1) can express the following exact Boolean gadgets, using only actual grid constraints and shared semantic wire equality.

* NAND(a,b) output y: put both second-product ports c,d equal to y. Since binary y^2=y, the true relation a b+y=1 gives y=not(a AND b). The input bits each consumed once and output uses TWO free-cell slots. A true NAND assignment extends to one exact grid, and every exact grid with that equality satisfies the NAND relation.
* NOT(b) output c: use the two products h b+h c=1, where h is a fresh private semantic bit in two port slots. It forces h=1 and b+c=1; both possible input bits have their unique correct complementary output. Input/output each uses one slot, anchor h uses two. No external constant source needed.
* COPY(b) output c: two successive NOT grids with different fresh anchors and one intervening wire; output equals input. Input/output each uses one slot, intermediate wire two.
* FORCE(h=1): same relation h b+h c=1, with b,c fresh private wires. It forces h=1 and b,c complementary, each force condition has a genuine extension. It consumes two occurrences of h. This makes an output-true constraint without external pinned constants.

All local grids and truth/backfills are actual: if one of these six-row count-one conditions fails in a candidate word, we will charge a failed physical row in the soundness proof rather than pretending the compressed polynomial is still a true gate for nonodd words.

## 2. Bounded-occurrence proper source and explicit bounded-use circuit construction

Input a proper OR3 formula with m>=1 source clauses, n source variables all used (drop unused variables), each source variable appears in at most D source literals for fixed D>=1 and n<=3m. We make a polynomial semantic grid circuit such that its genuine exact port assignments exist iff the source is satisfiable. Further, every semantic variable will have at most three free-cell occurrences initially. All wire usages below count PORT POSITIONS, not merely gates. Different physical cell positions remain distinct.

### 2.1 Source-variable distribution and bounded fanout

For each source variable v create a root bit, and first make one COPY from this root to a distribution-root wire. This initial copy consumes one port position of the source root and one of the distribution-root wire. If v appears d_v times (1<=d_v<=D), distribute this wire to d_v leaves along a full rooted binary tree: for each tree edge use one COPY gadget. A tree with d_v leaves has 2d_v-2 edges (zero for d_v=1). Each COPY costs two NOT grids. Each internal distribution wire is produced in one output port of a COPY and consumed at most twice (inputs to child COPYs), at most three positions. Each leaf produced once and consumed once by its clause-literal processing, at most two. COPY intermediate wires consumed one plus produced one, two positions. Each private NOT anchor occurs twice and has no other initial use. The source root has so far one use, leaving two for spectator connections described later.

Thus the designated input bit of every clause literal can have its genuine source-variable value with the correct bounded item count. If a literal is negative, invert its leaf using one NOT grid in that clause gadget; a positive literal can use its leaf directly.

The variable distribution subcircuit uses at most 2+2(2d_v-2)=4d_v-2 <=4d_v grids. Summing d_v=3m gives at most 12m grids for all source-variable distribution.

### 2.2 Actual clause gadget

For each clause after handling its three literal signs (at most three NOT grids), compute OR of its first two literal values using NOT on each and NAND of their complements, three grids. Its output is an ordinary wire produced by the NAND with exactly two output occurrences. To OR that result with the third literal use one NOT on that prior result, one NOT on the third literal, and NAND of their complements, another three grids. The prior NAND output has two occurrences in its own grid and exactly one consumption by this NOT, total three. The final OR NAND output similarly uses two slots; make one COPY to a fresh output wire (consumes its third position), and FORCE that fresh output true (two occurrences of it in force grid plus its one copy production). That adds three grids.

Thus source clause correctness uses at most 3+3+3+3=12 actual grids, and all wire occurrences <=3 by construction. Each NOT output uses one production port and at most one subsequent consumption except distribution leaves as already counted. All private anchors and force auxiliaries have the stated one or two positions. When all these semantic grid gates are exact with equal actual wire readouts, the output of OR3 is true precisely when the actual source clause is true. Conversely any source assignment satisfying the clause gives actual gate values and auxiliary anchors extending to exact grids. No source truth assignment supplied.

### 2.3 Neutral graph connectivity

If source components disconnected, ensure the semantic variable/gadget incidence is connected without constraining the source assignments. For a fixed ordering of the n source root variables, on every consecutive pair use one NAND grid with these two roots as inputs and a fresh unused output bit. For any two inputs this grid has its true NAND output, so imposes no additional restriction on them. Each root has at most two such spectator uses and one original distribution COPY use, total <=3. Spectator output occupies two positions and participates in no clause; other local variables connected to their own grids. This costs n-1<=3m grids. Every variable-distribution tree and clause attaches to its actual root/literal wires; the source-root chain connects all of them. Every semantic gate/variable belongs to this connected incidence.

Let g_0 be total grid count before occurrence padding. The explicit bound is

g_0 <= 12m + 12m + 3m = 27m.                              (2)

If a trivial empty formula considered, handle it separately by a fixed YES construction; here m>=1.

## 3. Neutral TWO-PORT occurrence absorber and exact padding to three

Every semantic wire/anchor/auxiliary in the above circuit occurs in at least one and at most three free-cell PORT POSITIONS, but the cubic physical completion is cleaner if every such variable occurs exactly three. We give a neutral absorber requiring no new logical condition on its two boundary uses.

For arbitrary existing semantic boundary bits a,b (possibly equal), create two fresh independent internal semantic variables p,q and two determinant grids with relations

p^2+a q=1,
q^2+b p=1.

Thus p=1+a q, q=1+b p. For ALL boundary bits this is feasible:
* if a=0, p=1 and q=1+b;
* if a=1,b=0, q=1,p=0;
* if a=b=1, p+q=1, either complementary pair works.

Each boundary input consumes exactly ONE free-cell slot. Internal p consumes two repeated positions in the first grid and one in the second; q one in the first and two repeated in the second. Thus both new wires have EXACTLY three positions and require no subsequent padding. Both actual grids share the internal bits and connect their boundary wires; each satisfying internal tuple gives true exact grids by Section1. This is an actual neutral two-port completion, not a paid dummy or arbitrary omitted row.

Let g_0 grids have n_s distinct current semantic variables, each occurring from one to three times. Their total number of free positions is 4g_0. Thus the number of unused occurrence slots to reach exactly3 is

F=3n_s-4g_0,    0<=F<=8g_0

because n_s<=4g_0. If F is odd, introduce ONE fresh unrestricted dummy semantic variable with zero past occurrences and reserve its three future slots, making F+3 even. Then pair all unused slots arbitrarily into unordered pairs (slots may belong to same semantic variable), and for each pair use one neutral absorber above. If a dummy was introduced, choose at least one of its slots paired with an original unused slot (exists because original F odd>=1); remaining slots can be paired with any remaining, so dummy connected to original gadget incidence. All internal absorber variables have exactly three positions, all original/dummy variables reach exactly three, and every absorber truth condition extends ANY prior assignment. Thus satisfiability/source semantics unaffected.

Each absorber adds two grids. With possible dummy the total number added is at most 8g_0+3 (two grids per pair = number of reserved slots), so total g<=9g_0+3 (safe use +4). For m>=1 and (2),

g <= 247m.                                               (3)

Every semantic variable now occupies exactly THREE distinct free-cell positions. Because all free positions total 4g, number of semantic variables s0=4g/3 (integer, hence g divisible by3). The complete semantic grid circuit remains connected; every added absorber meets prior boundary variable or the connected dummy chain, and no grid component is detached. This exact padding adds no new clause-failure obligations to the soundness accounting (its rows may be ignored in clause test, but still make the original word exact when desired).

## 4. True proper cubic physical native compiler

Build THREE distinct copies of the entire semantic g-grid circuit; each actual grid has nine fresh physical material labels, no identification of physical cells. Each copy supplies six actual row/column triples per grid. Every physical cell has degree two so far.

For each semantic wire variable in EACH copy, its exactly three FREE port cells become one equality group. This includes repeated semantic positions within a grid, which still have distinct actual material labels; the true equality group ties their values, not their incidence identity. For each semantic grid and each of its other five DERIVED positions, group the corresponding cell across the three copies. Thus every physical cell belongs to precisely one disjoint triple of material labels (free or derived). For each such true group of three add two fresh private filler materials y,z and the three actual rows (cell_i,y,z), i=1,2,3. These are the same verified true private completion groups as prior triple-grid construction.

Number free groups across copies is 3s0=4g, derived groups5g, total9g. Grid material count27g, filler count18g, actual material count N0=45g. Actual grid rows18g, filler-equality rows27g, same N0. Every degree exactly three, proper rows of three distinct labels and all physical row triples distinct. Incidence connected: within each copy its grids connected through true shared semantic variable groups because the semantic grid graph was connected (including neutral padding and spectator chain); derived groups connect every corresponding grid across copies. All filler labels attached. Lowgirth base (literal shared filler pairs), not incidence-linear. Bound (3) gives

N0 <= 45*247m = 11115m.                                    (4)

No hidden physical row count or weighted source gadget used.

### 4.1 Exact YES equivalence and raw odd chart

In ANY actual odd word, the three filler-equality rows in each group impose equality of their three cell bits (subtract GF2 equations) and one free filler bit, partner equal to 1+common_cell+first_filler. Thus within each copy the free-cell semantic wire equality is exactly the intended one. Every grid's row/column odd equations impose the genuine four-free-cell chart of Section1. If its integer rows exact, its determinant relation holds on those shifted wire bits. For any true exact full physical word, taking just copy1 yields a semantic gate/wire assignment with every relevant NAND/NOT/COPY/FORCE constraint exact and shared wire values consistent; hence its decoded source assignment satisfies every clause. Conversely a satisfying source word extends to the described actual semantic circuit, spectator outputs, neutral absorbers and all grid values satisfying their determinant relations. Repeat this entire core assignment across three copies, so all derived equality groups are automatically satisfied. In every true equality group choose y=0,z=1+common cell, making all three original equality rows integer exact. This gives a full actual native exact cover. No hidden target needed to construct the reduction; target backfill exists by these true local rules.

Hence source satisfiability iff native exact YES. Copy repetition is existence-safe: ANY original exact word yields a full exact semantic assignment on copy1, whose repeated versions in copies2,3 enforce all groups and true filler backfills. This is a true mapping, not a claim all original exact words repeated.

For completeness its full RAW odd affine dimension is also controlled. Ignoring integer exactness, each copy supplies arbitrary independent s0 semantic wire bits; derived grid cells determined by odd row/column equations. Equality of the five derived cells across copies forces their four free-cell differences all equal for each grid, exactly as in the earlier edge-grid proof. When cells repeat a wire, this simply requires all distinct wires of that grid have the same difference. The actual semantic incidence graph is connected, so differences between each other copy and copy1 are one global bit per copy. Conversely uniformly flipping all its semantic wire bits leaves every derived grid bit unchanged because (1)'s derived-cell formulas involve even numbers of free coordinates. (Here (1) denotes determinant; the explicitly displayed raw odd-cell formulas above it are intended.) Thus the entire actual core odd chart dimension is s0+2, all independent. Add one free filler bit per group: full base nullity d0=s0+2+9g. We do not infer semantic gate exactness from this odd chart alone.

### 4.2 All-word fixed INTEGER row-gap by actual clause-owner charging

Suppose the source is a fixed-gap NO: every binary source assignment leaves at least epsilon*m clauses false, for some fixed epsilon>0. We prove an all-word integer gap for the native base, for EVERY physical Boolean assignment, not merely odd/legal ones.

Given ANY actual binary word on the native inventory, decode one source value per root wire: take one fixed designated actual free-cell occurrence of each root in copy1 (e.g. its first distribution COPY input) and complement it to obtain its semantic source bit. This assignment exists even if every grid row defective and some actual equality groups fail. No odd assumption or arbitrary choice of a satisfying completion.

Define explicit actual physical row dependency set R_C for each source clause C as follows. Include the six actual grid-core rows in copy1 of:
* every grid of that clause's sign/OR/force subcircuit;
* every grid in the distribution subcircuit of each source variable occurring in C (including its initial copy, all distribution tree gates).
For every semantic wire appearing as a free port in one of those subcircuit grids, also include ALL THREE actual filler-equality rows of that wire's free occurrence group in copy1. These enforce true equality of all three actual free-port material bits whenever exact; if some of their positions occur in padding or spectator gadgets, including their equality rows still correctly enforces the wire identity. All relevant groups are actual fixed sets of three physical cells. We do not need include other grid rows (other clauses, spectator circuit, neutral absorber grids) or derived cross-copy equality rows to certify the truth of source clause C.

If EVERY physical row in R_C has actual integer count one in the given word, then all those grids genuinely realize their determinant/gate relations by Section1, even though no conditions elsewhere. For every relevant semantic wire, all three of its actual port cells have equal bit: the three exact equality rows with common private pair enforce identical third bits (indeed integer condition separately implies same required third bit; parity subtraction also suffices). Thus copy1 subcircuits are consistent on the same wire values. The root occurrence chosen for decoding is in its initial distribution grid and its group is included. The connected copying tree computes equal actual leaf bits; subsequent sign/OR gadget correctly computes the actual clause truth, and its force grid requires true output. Therefore C IS SATISFIED by the decoded source assignment. This is an exact local fact and does not rely on long uncontrolled propagation through an arbitrary circuit, because R_C includes the ENTIRE bounded-size variable distribution tree for each of its at most three bounded-occurrence variables, and its own constant-size clause gadgets.

Count how many R_C sets can contain any given actual physical row:
* A grid-core row of a variable distribution subcircuit of v is included only for the clauses in which that source variable occurs, at most D. A grid-core row of a clause subcircuit included only for that clause. Spectator or absorber grid-core rows not in those sets (their additional rows enforce further constraints for YES but unnecessary for soundness). Grid rows in other copies not used.
* A free equality group in copy1 belongs to a SINGLE semantic wire of the logical base circuit. If this wire lies in a variable distribution subcircuit (including root, leaf, internal wires, anchors), it can affect only clauses containing that original variable. A leaf wire also consumed by exactly its one designated clause, already one of those clauses. No wire of different source variables identified. A wire solely local to a clause can affect only that clause. A root wire also used by spectator gates still belongs to that same source variable; no extra clause affected through spectator outputs since those outputs are never used in any clause. If a wire has padding occurrences, its extra absorber cells are in the same equality group, but do not involve another variable or clause's wire; only the group's actual three rows are included. A solely padding/spectator output internal wire is not in any clause dependency. Thus each actual free equality row is included at most max(D,1)=D sets. Derived cross-copy equality rows need not be included.
Therefore each ACTUAL failed physical row belongs to at most D clause dependency sets. This bound is independent of circuit size, copy count or root-connection chain length. It is crucial not to use an arbitrary long shared computation whose single gate failure could affect arbitrarily many clauses; here only bounded variable fanout copies and constant clause-local evaluation are used.

Every false decoded source clause must have at least one failed integer row in its R_C, by the previous soundness implication. If Q is the total count of actual failed physical rows in the given arbitrary word, charge each false clause to one of its failed rows. The incidence bound yields

epsilon*m <= #false decoded clauses <= sum_C #failed rows in R_C <= D Q.

Thus Q>=epsilon*m/D. With (4), the actual all-word integer defect of the native base is bounded below by

Q >= beta N0,    beta=epsilon/(11115 D)>0.                 (5)

This is a finite fixed constant for a fixed bounded-occurrence source gap promise. No assumption oddness or legal weight in the word, no hidden local target, no untracked projection/payment. Even if circuit rows in copies2,3 or neutral padding fail, they cannot invalidate the implication from a clean local copy1 test, and those failures only increase Q. Conversely true satisfying source words yield all physical rows exact by Section4.1. This is genuine base gap preservation for the actual native inventory.

For a legal native word W<=N0/3, actual cubic count gives 3W=N0-q0+q2+2q3, hence q2+2q3<=q0; with parity defect D_par=q0+q2, all-word integer Q=q0+q2+q3<=3D_par/2. So legal native gap D_par>=2 beta N0/3. No confusing integer defects with parity.

## 5. Blind BASE semantic grid parser and actual higher-order expression boundary

The full physical base can be compressed to its actual semantic determinant circuit without being told source wire labels. This is a version of the previous scalable twin/copy parser with more general free-support groups.

1. Compute actual material incidence signatures. Exactly the private filler pairs have identical three-row support; grid material labels each uniquely identified by their distinct row/column-core incidences. Strip those verified private equality rows while retaining true equality of their groups and exact physical filler backfill. Remaining connected grid components have row-intersection graph K3,3 and nine cells, as before.
2. Group the actual third-cell equality groups by their unordered set of grid component IDs (which may have size one, two or three because a semantic variable can occupy several free cells within one grid). The DERIVED equality groups of a given semantic grid are exactly five distinct groups whose support set is its three GRID COPIES. A FREE group lies wholly within one actual copy; it cannot share this cross-copy support. Moreover for any size-three support set of grid components within one copy, at most FOUR free groups can have that exact support: each such group uses one of only four unmarked free cells in every one of those components, groups disjoint. Therefore the actual buckets with size-three support and multiplicity FIVE identify precisely the derived cross-copy bundles, even when free variable occurrences repeat within a grid or there are many free groups sharing some support. No reliance on the previous star-graph frequency two. Verify all resulting marked cross patterns and membership.
3. As before the five marked derived cells form a full row and column cross. Their actual shared group IDs across three grid components uniquely align the cell maps (transpose/permutations by arms), with exact check of row/column bijections. Connect grid components using only FREE equality groups (including those of support size1 which add no connection). The semantic circuit incidence inside a copy is connected, and no such group crosses copies, so there are exactly three global copies. Verify each bundle meets each once.
4. Choose one reference whole copy. Check actual aligned port-cell maps to each other copy preserve every free equality group (mapped three labels exactly a target free group). This is true because each copy is the same full semantic circuit with all variable degree slots three. Thus the raw parser verifies the same true whole-copy existence map: any exact code-copy state can be replicated to all other copies preserving every original row after physical filler backfill. No hidden source or copy IDs.
5. For each reference grid, recover its four unmarked free positions, shift their bit values by one, and impose its single parity-compressed determinant relation (1), with ACTUAL semantic wire equality aliases read off from the free groups. If a semantic variable occurs twice in a grid, substitute that actual equality, including Boolean square reduction. This complete compressed formula is exactly the grid NAND/complement/absorber circuit (possibly with different names/permutations of wire/port roles), not a relaxation. All physical original row checks retained. One can use any solver for that actual compressed formula; it may encode the full original bounded-occurrence source difficulty.

The purpose of this base parser is to show verified rank-four grid parity compression can present an arbitrary Boolean computation language after true equality interfaces. Even though each whole grid safe parity compresses and all private/copy structure eliminated, the resulting nonlinear semantic system is NOT guaranteed to have low centroid blocks, low mask restriction rank, a favorable image profile LLL or an easy uniform/nonuniform law. Repeated port identities sometimes lower individual ranks, and genuinely coupled gates can be arbitrary. This is a rigorous EXPRESSIVITY boundary of the compression strategy, not a promised universal solver.

## 6. Genuine loggirth fixed-gap transfer via prior audited GENERIC theorem

The earlier generic actual iid typed cubic integer-defect gap transfer theorem of NAV (independently C4 audited) applies to ANY connected proper square cubic base with fixed all-word integer gap beta, allowing short cycles:
  B2-native-generic-iid-typed-cubic-integer-defect-gap-entropy-transfer-seven-Fano-mode-highgirth-two-sided-raw-root-packing-proof-20261227.md.

Its actual independent-incidence L-sheet lift type entropy theorem gives pre-repair fixed all-word integer gap eta=(beta/100000)^2 with probability 1-o(1) at polynomial L=N0^C for fixed C>=1 (explicit first moment bound). The separately independently audited generic rank-light/connected logarithmic-girth separated repair theorem applies with fixed sufficiently large C>=64 to the same proper connected cubic base, giving constant accepted probability of measured extra rank <=1, nearhalf per-fiber nonbase modes and actual girth at least 2 floor(log2 N/2000) after o(N) typed switches. Each switch changes only two actual physical rows, so the all-word integer gap persists with reduced constant (eta/2 eventually). Legal parity conversion gives D>=eta*N/3 for all legal words on that NO event. The previous theorem scope and independent audit are imported, not derived anew here.

On source YES, every base exact word repeats to every typed lift and remains exact under same-type switches. On source NO, (5) is a deterministic base all-word gap using actual bounded occurrence accounting; the earlier generic iid entropy theorem yields the fixedgap highgirth NO output with high probability. Rank/girth/nearhalf acceptance can be verified in the typed generator: compute extra rank, and if e=1 test one extra homogeneous word's per-fiber bias, which covers all extra directions by repeated flips. Conditioning on constant-probability acceptance increases iid gap-bad probability only by constant factor. Bounded retries deliver desired measured outputs with high probability; if cap fails report generation failure. Actual NO gap is a rigorously proved high-probability distribution property, not necessarily a deterministic polynomial certificate on every accepted realization. Polynomial output N=N0 L and true connected cubic incidence-girth logarithmic are ensured by the imported construction. No gap claim based merely on exact rank preservation.

Thus, starting from a bounded-occurrence proper gap-OR3 source, this is an alternative polynomial-base / randomized-polynomial-lift reduction to the ordinary exact YES versus fixed-positive-legal-gap native highgirth promise, with explicit true local grid parity semantics. If the source gap problem is NP-hard (as in the previously used bounded-occurrence gap source premise), this supplies another reduction to that native formulation. We do not reprove the source PCP/gap theorem, and no NP upper bound follows. The solver research elsewhere must genuinely solve the compressed semantic circuit or another equivalent actual formulation; this construction alone does not.

After such a rank-light lift, the base normal dictionary has private filler coordinates independent one per equality group. Some distinct free or derived core group normals may coincide or be zero due to repeated wire uses (unlike the earlier simple graph construction). Nevertheless the FULL base dictionary stabilizer is trivial: project to private axes {0} union singleton axes; any stabilizing shift has no private part (at least two groups). Each private axis fiber is {y_g,y_g+f_g}, possibly singleton if f_g=0. A remaining core shift must be zero if any singleton, or belong to {0,f_g} for all groups; independent distinct free semantic wire normals force zero. Thus under measured extra e<=1 and per-fiber nearhalf, the raw full normal dictionary is a union of complete extra-annihilator cosets and recovers that annihilator by actual translation stabilizer, as prior. The wrong direction branch can be rejected by actual physical weight bound>N/3. This identifies the genuine repeated affine chart blind. However NORMAL ALIAS COLLISIONS in this general circuit can merge different derived group labels/row types of the base, so we do NOT assert the literal grid-parser recovery after lifting without additional verified structure. A semantic solver may use the typed construction's actual map if given, or an independently certified raw parser; no claimed blind general compressed-circuit reassembly. The raw BASE parser of Section5 is unaffected because it uses literal incidence before lift.

## 7. Scope and contribution

This alternative reduction demonstrates the exact rank-four parity-safe grid language's Boolean expressive power with proper cubic physical counts, neutral degree padding, true existence-safe repetition, and rigorous bounded-occurrence all-word gap accounting. It uses real row semantics, not arbitrary determinant constraints inserted by fiat into a highgirth inventory. The earlier compression/algebraic methods solve special recovered semantic structures but arbitrary NAND circuitry shows that compression by itself cannot warrant tractability. No universal small mask, centroid, image menu, root bank or low-complexity solution; no NP inclusion proof. All numerical constants explicitly conservative and no new finite source tuning/experiment asserted in this note.