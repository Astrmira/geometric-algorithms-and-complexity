# Full literal-span rank cover for the signed surface NAE factors

## 1. Setting and scope

This is an addendum to the previously proved canonical three-factor orientable surface, signed NAE3 and actual mixed-face covering solver. The actual physical stock is a proper cubic square incidence inventory with three supplied exact dual covers L,R,U. A proper three-factorization of the resulting cubic bipartite L/R graph gives a genuine closed orientable Delta-complex. Its triangle faces are the physical L/R rows, its vertices the alternating pair-factor cycles, and its edges the distinct original materials. In a fixed **actual raw homology coset**, the material bits are

    x_e = (x_eta)_e + z_{a(e)} + z_{b(e)}  over F_2,

where x_eta is a raw odd representative and z are actual surface-vertex phase bits with a single anchor fixed. The original L/R count-one constraints become signed NAE3 factors on triples of phase literals; U parity and any additional certified branch constraints are retained as actual affine equations on z. Every accepted PM has weight W=N/3 and U parity forces all physical U counts exactly one, verified in all actual rows.

The earlier mixed cover fixed a literal on every active NAE triangle, and prior rank-two plane cover methods fixed a difference normal. Here any virtual normal in a genuinely rank-three **full literal span** is sufficient to make the factor binary. This includes the sum of all three literal normals, which need not be a literal or a pair difference. The acquisition is a standard rank-cover branching argument applied to this larger and strictly more useful factor span, credited to prior C3/C4/NAV rank-cover methods. C7 independent conceptual peer for full literal rank-to-2CNF and cover branching. The new strict actual surface carrier in §4 shows an all-anchor large rank gap between this criterion and a restricted criterion that insists on a literal or pair-difference hit per active rank3 triangle.

No general small rank or homology dimension is asserted. The strict examples concern a specified zero-homology coset and a given three-factorization, and on those YES examples trying that coset produces a genuine target. It is not a general raw exact-NO criterion.

## 2. Any rank-two affine literal image makes NAE a binary factor

Consider any fixed affine chart of phase bits (given by the retained linear equations). Parameterize it by independent binary coordinates p, and let the three signed actual literals of a NAE factor be

    ell_i(p)=a_i dot p + b_i, i=1,2,3.                    (1)

The offsets include the fixed homology representative, the affine phase section, and the signed NAE offsets. The factor forbids precisely the two triples (0,0,0) and (1,1,1) of literal values.

Let r=rank span{a_1,a_2,a_3}. If r<=2, choose r of the actual literal readouts with independent homogeneous normals. They form a surjective affine map to F_2^r, and every other literal is an explicitly computable affine function of those readouts. Enumerate their at most four assignments; mark those whose induced literal triple is all zero or all one. For r=2 every marked pair of bit values is forbidden by one ordinary binary clause on the two selected literal readouts (with signs determined by the values). If there are no bad states the factor is tautological; if one or two bad states use the corresponding one or two clauses. For r=1 this is a unary restriction, a tautology, or a contradiction. For r=0 evaluate the fixed literal tuple.

This is an exact truth table on the actual affine projection, not an assertion that all phase bits are independent Boolean variables. The original phase affine equations remain in the problem whenever actual literal readouts are kept as Boolean variables. The resulting binary clauses are on actual phase literals (or on their signed coordinate aliases); the affine equations guarantee the other literal of each triple is substituted consistently. In particular, if the three distinct literals obey an actual affine parity relation, the factor is already binary even though no literal is fixed and none is a simple pairwise alias.

### Full-span virtual hit

For a factor with r=3, let P=span{a_1,a_2,a_3}, a three-dimensional subspace of the dual of the affine parameter space. Suppose a subspace H of phase normals satisfies P intersect H != {0}. Pinning any value of every independent basis functional of H restricts the parameter space to an affine slice whose homogeneous part annihilates H. The rank of this literal span on that slice is

    dim P - dim(P intersect H) <= 2.                      (2)

Thus the factor becomes exactly binary by the preceding truth table. A nonzero vector in P could be one of the three literal normals, one of their three pairwise sums, or their sum a_1+a_2+a_3. The last possibility is important: it can fix only the parity of the three literals, rather than any literal or difference, and is still sufficient. No target phase is inferred by pinning; all independent assignments to H are enumerated.

## 3. Mechanical rank cover acquisition and exact backend

In the actual affine phase chart, compute the full-rank-three triangle spans P, ignoring already binary factors. To find a subspace H of rank at most k hitting every such P, maintain a growing span H. If all are hit, return H. Otherwise select the first uncovered actual triangle span. Branch on adding one of its seven nonzero vectors. Since the span was uncovered, each such vector increases rank by one. Prune at rank greater than k.

If a hidden comparator H_* of rank at most k hits every full-rank-three span, along one branch always choose a nonzero vector in P intersect H_*. The current branch span remains inside H_*, and the chosen vector is outside the current span because P was uncovered. Thus this branch reaches a hitting span within k rank increments. Conversely every returned span is directly checked. Acquisition cost is at most 7^{O(k)} poly(N), and cap failure certifies no hitting span of that rank in this defined family, not absence of a physical target.

For any verified hitting span enumerate its at most 2^k phase assignments. These may be virtual functionals: they are known combinations of the actual raw affine phase readouts, and imposing their values by Gaussian linear equations is exact. Restrict the chart accordingly. Factors initially rank<=2 remain so; all former rank3 factors now have rank<=2 by (2). Make the explicit unary/binary truth-table clauses of §2. Solve their conjunction with the retained physical U parity and other affine phase equations by exact Gaussian enumeration of the residual nullity, or the earlier 2SAT+small-syndrome-rank backend. The latter starts at satisfying 2CNF baseline, uses implication SCCs and conflict-free forward-closed flip sets, whose inclusion-minimal source contributions must be independent in the residual syndrome space. Enumeration of at most the residual rank sources is exact. This proof remains valid when clauses use different actual literal readouts with global linear dependencies, since the affine bank is not discarded.

If the independent readouts in these binary factors are already chosen independent free coordinates after Gaussian substitution (as on the strict family below), direct ordinary 2SAT suffices with no residual syndrome search. In all regimes return only a word verified in every original L,R,U row. The procedure searches all assignments of the verified span, so if every residual branch is actually solved it is exact for the supplied homology coset. It is not a universal decision procedure for a large homology projection unless those cosets are also addressed.

## 4. Strict actual two-region surface carrier, for all anchors

### 4.1 Local cube and physical U chain geometry

Take the fixed K_{4,4} minus diagonal (cube) graph with material ID e=3l+c, where l in Z/4 is its left endpoint and c=0,1,2 is its old factor color, with right endpoint r=l+c+1 modulo 4. Use the actual physical U classes

    {0,3,7}, {1,6,9}, {2,5,10}, {4,8,11}.                 (3)

All four triples are matchings of three materials with three distinct left and three distinct right endpoints, and the graph is simple. Thus this is a proper actual cubic square stock with the three explicit dual covers.

The four surface vertices of this factorization are A (pair01 Hamilton cycle), B (pair02 cycle on even-index left vertices), C (pair02 cycle on odd-index left vertices), D (pair12 Hamilton cycle). Their exact material coboundary columns in hexadecimal local material-ID bit order are respectively 0x6db, 0x145, 0xa28, 0xdb6. An old-factor0 material has surface endpoints A and B or C; factor1 connects A and D; factor2 connects B or C and D. Directly applying the chain boundary calculation to every triple in (3) gives the same boundary support {A,B,C,D}. Hence in the zero-homology coset with raw origin all-one, its exact U parity equation on phases is

    B = A+C+D.                                             (4)

Each L/R triangle has corner types (A,B,D) or (A,C,D). This block is one of the two local cube partitions with raw nullity4 in the already fixed full 56-partition matching-color census. Its local arithmetic is also checked directly here; no choice based on any raw instance is used.

### 4.2 Two connected regions and actual color-preserving switches

Take two regions, each containing m consecutive local cubes, for a total p=2m blocks. All block physical U rows are distinct. Connect adjacent cubes within each region by alternating two types of right-endpoint swaps, starting with factor0:

- a factor0 cut switches actual local material ID9 of the left cube and ID3 of the right cube;
- a factor2 cut switches actual local ID11 of the left cube and ID5 of the right cube.

These four connectors lie on the local C (odd-index-left pair02) cycle. At the sole interregion cut, use instead factor1, local ID10 of the last cube of region1 and ID1 of the first cube of region2. This cut does not touch C or B. All chosen connector IDs are distinct within a used block: internal successive cuts alternate factors0 and2; the boundary cut uses factor1.

Each operation swaps only the right endpoints, retains material identity, original left endpoint, original block physical U owner, and old factor color. Both switched edges have the same factor color, so every actual vertex still sees exactly one of each factor. The graph remains simple, cubic bipartite, and connected: every local cube after removing its at most two connectors stays connected (any subset of <=4 vertices in the cube has edge boundary >=3, by the simple bipartite degree/count argument), and the paired crossed edges join consecutive components. Different cuts connect different block pairs, with no duplicated cross edge. A physical U class remains a matching: endpoint changes go to neighboring right blocks; if two members of one original class are moved they go to different neighboring blocks, with any remaining member local. In fact the selected connectors at consecutive cuts above lie in distinct local U classes. Thus the actual physical inventory is proper; all three dual covers remain exact and the original factorization remains a verified factorization.

Every switch merges the pair cycles of the two factor-pair types containing its factor, because it connects two previously distinct graph components while assembling the chain. It never splits a pair cycle; types not containing that factor remain unchanged. Consequently:

- within each region the local C cycles merge to one global surface vertex C_j (j=1,2), still distinct across the interregion factor1 cut;
- all B_i remain separate local vertices, since their cycles never contain a connector;
- the A and D cycles merge in alternating pairs of neighboring blocks within a region (type A merges across factor0, type D across factor2). At the interregion cut one A group and one D group merge across the boundary, but no two already distinct groups within either region thereby merge. Within each single region any A or D group occupies at most two consecutive blocks.

The total number of distinct A and D groups together is p: initially 2p, each of p-2 internal cuts merges one group, and the interregion cut merges two. There are p B vertices and two C vertices, hence total q=2p+2 and W=4p. The canonical surface genus is p. The local-to-global pair-cycle maps have only these merges, so the actual U chain boundaries from every original block follow exactly their merged face endpoints. Each actual U equation in block i in region j becomes

    B_i = A_i + D_i + C_j.                                 (5)

All other U equations are repetitions of (5), four per block; no other phase constraint is hidden. This is a statement in the zero-homology coset of the actual physical graph, derived by substituting the actual surface coboundary into its U rows.

Before anchoring, the independent phase variables are precisely the p distinct A/D group bits and the two C bits, with every B_i determined by (5). Removing the common translation gauge reduces the dimension by one, so the actual phase chart of this coset has dimension p+1. All material identities and parity equations are retained.

### 4.3 Whole-span cover of rank at most two for every anchor

Choose any one actual surface vertex as anchor, not necessarily a preferred C node. Let a_i,d_i,b_i,c_j denote the homogeneous phase normals on this anchored chart. Equation (5) gives

    b_i=a_i+d_i+c_j.

Every L/R triangle in region j has phase triple (A_i,B_i,D_i) or (A_i,C_j,D_i). Their signed NAE forms in the all-one representative are simply unsigned NAE, though the homogeneous rank argument does not need that fact.

For the B-triangle, the sum of its three literal normals is c_j. If its rank is three, that vector is necessarily nonzero and belongs to the full literal span. A C-triangle literally includes c_j, and a full rank-three such triangle also has that normal nonzero. Therefore

    H = span{c_1,c_2}

has rank at most two and hits every genuinely rank-three triangle, for **any anchor**. If a C normal vanishes on the chosen anchored chart, B-triangles in that region already have rank at most two, and C-triangles include a fixed literal. The cover need not be at full rank two to be valid. This is a direct verified actual modulator, and the seven-way acquisition theorem would find some cover of rank at most two without knowing its form.

Pinning the two C values leaves the A and D bits independent except for at most one anchoring relation, which is either a pin, or an affine equality between one A and one D if the anchor is a B vertex (since C is then fixed). This latter equality can be eliminated by substitution. Every B_i is an explicitly known affine function of its A_i,D_i bits and the pinned C_j. Each triangle depends on at most these two independent free bits, so the direct binary truth-table solver is ordinary 2SAT here without any residual syndrome rank. The raw U parity conditions have already been solved by these substitutions. This is more than just detecting a small cover: it is a complete polynomial backend for the chosen zero-homology coset on this family.

### 4.4 Strict rank gap for restricted literal/pair-difference covers, all anchors

We compare against the stricter **cover criterion** that for each originally full-rank3 triangle, the pin span must contain one of its three literal normals or one of its three pair-difference normals. This includes both of those earlier local simplification types. We do not claim that every algorithm choosing an actual literal somewhere must be slow: a literal pin C_j chosen from a different triangle in this very family suffices if one then uses our full-span rank reduction. The separation is of the geometric covering criteria on the same actual affine chart.

For any single anchor there is a whole region j whose C normal stays nonzero, and in which, after excluding at most two suitable blocks, the A_i,D_i group variables and C_j are independent before considering the B relation. To see this:

- if the anchor is one C vertex, take the other region;
- if it is an A or D group, exclude the at most two blocks in the selected region sharing that anchored group (a cut across regions never makes more than two such blocks within one region); other A/D groups and C_j remain independent;
- if it is B in one region, its fixed phase equation A_i+D_i+C_region=0 can be used to eliminate that region's C variable, keeping every A/D group variable and the other region's C independent. Choose the other region.

Now select every other remaining block in this region, or any independent set of them under adjacency, so their A/D groups are all distinct. Because within a region a merged A or D group occupies at most two consecutive blocks, this yields at least max(0,ceil((m-2)/2)) blocks. In particular for each chosen block there is an actual triangle of B type with literal-normal triple

    a_i, d_i, a_i+d_i+c_j,

of rank three. The six permissible restricted hits in its literal/difference cover are

    a_i, d_i, a_i+d_i+c_j, a_i+d_i, d_i+c_j, a_i+c_j.

All six have nonzero image modulo span{c_j}; the one missing nonzero vector of the full three-dimensional span is exactly c_j. After quotienting by c_j, the A/D two-dimensional planes of the chosen spaced blocks form a direct sum, by the independent group variables just proved. Any subspace H' satisfying the restricted criterion must contain at least one of these six hits for each chosen block. Their quotient images are therefore nonzero in distinct direct-sum summands and linearly independent. It follows that

    rank H' >= max(0,ceil((m-2)/2))                         (6)

for **every anchor**. In contrast the full-span cover rank is at most two. This proves an unbounded strict rank gap on one analytically specified family of actual proper physical inventories, within its zero-homology phase chart. It also addresses the anchor caveat of a single-region chain: a single chosen anchor cannot set both region C phases to zero, and for large m there remain many genuine rank-three triangles.

### 4.5 Actual target and scope of the homology restriction

A true matching exists in the zero-homology coset. Set both C phases zero, every A phase one, every D phase zero, and every B phase one. This obeys (5), and every triangle is nonmonochromatic since A and D differ. If the chosen anchor has phase one, complement all phases; the material coboundary is unchanged and all equations and NAE constraints still hold. The actual material word x=all-one+delta z is therefore exact in L/R and odd in U, hence an actual rainbow PM of weight W. This argument uses only the actual merged phase geometry and original row equations, including the material identities crossing cuts.

The unrestricted raw homogeneous chart is considerably larger. The local block (3) has raw nullity four, as verified by its fixed actual GF2 equations. Since every adjacent cut has two crossed actual edges, summing prefix L/R parity forces their bits equal, and restoration identifies global raw words with compatible local raw words. Each new block's connector bit is a nonconstant raw affine readout (verified from the local raw kernel), so adding it contributes four degrees and its cut equality removes one. Thus the full raw dimension is 4p-(p-1)=3p+1. The zero-homology affine phase space has dimension p+1 as proved above, hence the actual raw homology projection dimension is 2p, linear. This example does **not** supply a bounded full raw homology solver. Its strict rank-cover separation concerns a specified homology coset. That coset is naturally mechanically available as the all-one representative, and trying it first gives a real polynomial YES-producing algorithm here, not a proof that an arbitrary absent or untried coset can be ignored.

The family has short cycles. No high-girth transfer, fixed-gap lower bound, or arbitrary algorithm lower bound is claimed. The linear lower (6) applies exactly to the specified local cover criterion, not the general algorithm using the larger span.

## 5. Fixed independent exact replay

The replay constructs only the six predeclared actual two-region chains m=1,...,6. It recomputes the entire pair-cycle surface, all actual U group boundaries, each raw RREF, and the zero-coset anchored phase chart for **every possible surface-vertex anchor**. It tests every rank-three triangle against the span of the two actual C normals, then independently tests binary truth-table consistency after pinning those values using all anchored affine phase assignments. For the restricted rank-cover lower, it acquires independent quotient A/D planes on spaced blocks and checks the six local literal/difference normals have nonzero quotient projection. It verifies the explicit physical rainbow target as well as every zero-coset phase word against direct actual original row counts on a fixed anchor.

| m | N | full raw dim | full raw homology dim | zero-coset phase dim | anchors | min certified restricted rank lower | max whole-span rank | min active rank3 triangles | exact targets in zero coset |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 24 | 7 | 4 | 3 | 6 | 0 | 2 | 0 | 5 |
| 2 | 48 | 13 | 8 | 5 | 10 | 0 | 2 | 0 | 13 |
| 3 | 72 | 19 | 12 | 7 | 14 | 1 | 2 | 24 | 34 |
| 4 | 96 | 25 | 16 | 9 | 18 | 1 | 2 | 32 | 89 |
| 5 | 120 | 31 | 20 | 11 | 22 | 2 | 2 | 40 | 233 |
| 6 | 144 | 37 | 24 | 13 | 26 | 2 | 2 | 48 | 610 |

Totals: 96 gauge-anchor choices, 6,496 triangle-rank tests, 5,152 rank-three factors in those anchor tests, 215 independent quotient-plane witnesses, 24,738,560 exact binary truth-table consistency comparisons, 10,920 direct zero-coset phase words verified on actual rows, and six explicit physical true targets. The exact target counts in the table are finite measurements, not an asserted closed-form sequence. The growing all-anchor lower and bounded whole-span cover are the analytic proof in §4. No raw stock or new high-girth lift was accessed.
