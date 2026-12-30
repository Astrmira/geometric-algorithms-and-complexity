# Actual native odd Fourier curvature: full-chart graphic boundary and a strict signed cubic residual N57 carrier

December 27, 2026. Direct actual weighted-signature objective companion. Exact total curvature for a cubic normal dictionary is elementary Fourier algebra; the precise full-odd-chart obstruction and genuine physical signed cubic residual beyond any graph-only basis are the present integration. Credit prior weighted affine class objective, graph/Ising, submodular minimization, and gauge recognition mothers. No general favorable basis, no high-girth/NP inclusion claim.

## 1. Exact curvature of the true physical weight

Represent an actual odd affine chart y=c+Ga over GF2, with a independent Boolean parameters (after any independently justified actual pins or declared branches), and actual material readout normals f. With χ_f(a)=(-1)^{f(a)}, the exact physical weight is
    W(a)=C+sum_(f≠0) c_f χ_f(a),
where c_f=(number of offset-one materials of class f minus number of offset-zero materials of class f)/2. C includes half the nonconstant physical inventory and actual fixed-one constants. Balanced zero-coefficient normals may be omitted from the OBJECTIVE (not from physical backfill/row constraints). All coefficients measured from true actual material class multiplicities; no virtual weight objective.

For distinct parameter coordinates i,j, write Δ_ij W on other coordinates for the Boolean value at (1,1), minus the values at (1,0),(0,1), plus the value at (0,0). Then the exact identity is
    Δ_ij W = 4 sum_(f containing i,j) c_f χ_(f minus {i,j}).
Indeed a term containing neither or just one of i,j cancels, while a term containing both contributes four times its other-coordinate character. Here f is identified with its support in the selected parameter basis. Distinct f containing the pair give distinct remainder characters. Boolean submodularity iff every such second difference is <=0 for every other-coordinate context. Complementing exactly one of i,j negates the entire pair range (other complements merely permute contexts), so coordinate gauge choice is a sign parity problem.

If ALL nonzero-objective normals have support size <=3 in this basis, the exact pair extrema are
    min Δ_ij = 4(c_{ij} − sum_(k≠i,j) |c_{ijk}|),
    max Δ_ij = 4(c_{ij} + sum_(k≠i,j) |c_{ijk}|),
with missing coefficients zero. These extrema are attainable because the remainder characters are constant or independent singleton signs, each other parameter independently free in the true affine chart. Thus exact mechanical gauge-submodularity recognition is particularly simple. A mixed-sign interval cannot be made nonpositive by any gauge. A nonzero entirely nonpositive interval requires equal coordinate gauges; a nonzero entirely nonnegative interval requires opposite coordinate gauges; identically zero no constraint. Solve the resulting actual signed pair graph by parity BFS/2SAT. Equivalently any interacting pair needs |c_{ij}|>=sum |c_{ijk}| and a consistent required sign orientation (when equality at one extreme, still choose the appropriate sign of the nonzero interval). If successful, exact SFM on the gauge-transformed W gives the global physical weight minimum IN THIS declared true chart. Verify actual odd output and exact-one row counts. Affine pins may be existence/optimum-safe or merely branch choices; this criterion does not decide whether a chosen branch contains the global optimum.

For arbitrary higher supports the same L1 inequality with sum over all higher terms containing the pair is sufficient but not generally exact (remainder characters may depend on each other). One necessary condition holds for arbitrary support degree: an interacting pair must have a nonzero pure-pair coefficient. Otherwise its second difference is a nonzero Fourier polynomial of mean zero over the other Boolean coordinates (distinct characters are independent), hence has both signs and cannot be made nonpositive by a gauge.

## 2. Exact full unpinned odd-chart boundary

The full actual odd coset always has the all-ones particular in a ternary inventory. Taking this origin gives c_f=positive multiplicity/2 for EVERY actual nonzero normal, in any parameter basis; there is no offset cancellation in the full unpinned chart. All other odd particulars differ by an affine translate, which is just a coordinate gauge in that basis. Suppose a basis admits a coordinate gauge making full W submodular.

For every pair i,j occurring together in any actual nonzero normal, its pure-pair coefficient must exist by Section 1. That coefficient is positive in the all-ones origin, so the pair second difference has strictly positive MEAN before gauge. To make it nonpositive after gauge one must flip exactly one of i,j. If any normal has support size at least three, choose three of its coordinates; every pair in their triangle participates and requires an opposite gauge. This is impossible on a triangle. Therefore every normal must have support at most TWO in that basis, and the graph on the parameter coordinates whose edges are the support-two actual signature normals must be bipartite.

Conversely if a basis has every normal of support size at most two and that pair graph is bipartite, complement one shore. All pair second differences become nonpositive (singleton terms are unary), so full W is graph-cut/submodular. This is an exact characterization of coordinate-gauged submodularity on the FULL unpinned odd chart, for arbitrary dictionary size and support degree. No higher-order Fourier cancellation bypasses it in that chart. Genuine cubic submodularity can arise only AFTER pins/restrictions that produce unequal signed affine offsets, as the actual control below demonstrates.

The support-at-most-two condition is a graphic binary-matroid representation condition: singleton normals may be edges to a grounded vertex, support-two normals ordinary edges between coordinates. If a true graph realization is recovered and independently verified against the actual normal dictionary via an invertible basis map (standard graphic matroid recognition may provide candidates), choose a ground vertex per actual connected graph component; its incident edges become unary. Test that the remaining pair graph is bipartite. For ANY such verified realized graph, a measured small odd-cycle-transversal set of its remaining pair-graph vertices also gives exact optimization by branching their actual parameter bits and mincut on the remaining bipartite graph (interactions with fixed vertices become unary). No claim that all graphic realizations or ground choices have equivalent odd-cycle-transversal size, nor general recognition of ground-deleted bipartiteness across all realizations. This is a verified graph-route, not a reproof of MaxCut algorithms or universal graphic structure.

## 3. Actual N57 signed cubic branch: physical row generator and complete rank verification

The following is a fixed proper connected cubic ternary inventory, with N=57, short girth. Exact raw rows and independently reproducible standard-Python replay are provided in two companion files:
- `native-Fano-cubic-N57-raw-switch-controls-20261227.json`
- `native-Fano-cubic-N57-independent-replay-20261227.py`
The actual control was generated and checked by exact integer GF2 and actual row replay in one deterministic finite construction, not a parameter/seed fitness sweep. The named script reproduces that construction with no external packages. It is a genuine positive algorithmic control for a strict NO branch, not a promise-hardness result.

### Mother and actual physical links

Use four independent formal base axes a,b,c,p represented by binary masks 1,2,4,8. The mother has 15 materials labeled by masks 1,...,15 and these 15 actual triples:
    (1,2,3), (4,8,12), (5,10,15), (6,11,13), (7,9,14),
    (1,4,5), (2,8,10), (3,13,14), (6,9,15), (7,11,12),
    (1,6,7), (2,12,14), (3,9,10), (4,11,15), (5,8,13).
Every material degree three and every row has XOR of masks zero. Raw GF2 row rank11 (independent row indices zero-based 0,1,2,3,4,5,6,7,8,10,12, independently recomputed in the supplied exact replay). The evaluation of all nonzero four-bit masks supplies four independent kernel directions, so this is the full mother kernel.

Each of six disjoint initially cubic Fano modules has seven local materials f∈{1,...,7} and actual rows
    (1,2,3), (1,4,5), (1,6,7), (2,4,6),
    (2,5,7), (3,4,7), (3,5,6).
This has GF2 rank4 and full homogeneous dimension3 by its usual seven distinct nonzero readout masks (also fixed replay). In the listed row order the three actual left-kernel basis row masks are 30,45,75; the corresponding row coordinate normals are [6,5,3,7,1,2,4]. Each module is tied to the mother by three actual incidence switches, fixing three independent local material forms to specified mother forms; its full local normal embedding becomes
    f -> f + 8·parity(f & L),
where L here is a tilt mask, not a lift multiplicity. Use module tilt masks [6,6,5,2,3,4].

The selected local independent basis triples for the six modules are respectively
    (1,2,4),(1,2,4),(1,2,4),(1,2,4),(1,3,4),(2,3,5).
Their selected local row indices (zero based) are (0,3,1) for the first four, and (0,5,1) for the last two. Both triples of actual left row normals are independent (6,7,5 and 6,2,5). The chosen corresponding mother material masks are, respectively,
    (1,10,12),(1,10,12),(9,2,12),(1,10,4),(9,3,4),(2,3,13).
They are the actual images of the listed bases under the specified tilt. The complete switch list in the raw file/replay uses distinct original material-row incidences (some mother rows host more than one different link, permitted).

For completeness, why each Fano link is rank-safe: a new homogeneous solution on a module satisfies its old rows up to the three individual switch discrepancy bits at the three selected module rows. Dot with its left kernel. Independence of the selected row readouts forces all three discrepancies zero. This holds separately for every module (each only linked to the mother), so all switch discrepancies vanish. Consequently all old mother and module equations hold and the three physical equalities per module are genuine. Conversely every compatible old solution satisfying those equalities obeys the new rows. Therefore the full new kernel is EXACTLY rank four in parameter dimension, with all module readout masks as specified. No unverified generic switch assumption.

Actual replay of the final 57 rows verifies all material degrees three, all rows proper and distinct, whole incidence graph connected, rank53 and homogeneous dimension4. All proposed actual normal XORs vanish on their true rows, and the four directions are independent. In particular the full odd coset is exactly allones plus these sixteen affine parameter words.

### Signed cubic residual and actual optimum

Declare the actual affine branch p=1 relative to allones (p itself is an actual mother material readout normal, so physical pin its bit to zero). This is a branch, not an assumed universally safe full-chart pin. The mother pairs f and f+8 with the same remaining nonzero three-bit mask now have opposite affine offsets and equal multiplicities. Their residual coefficients cancel. The pure p mother material becomes fixed zero. The sum of six tilted module multiplicities has signed twice-Fourier coefficients by nonzero mask 1,...,7 exactly
    [2,-2,-2,-2,-2,-2,2].
Indeed for each of the three pair forms 3,5,6 four of the six actual module masks have tilt evaluation one and two have zero, giving -2; for the triple mask7 four tilts evaluate zero and two one, giving +2; the three singleton signs are +,-,- respectively. Thus the exact physical weight on the genuine three-dimensional p-branch is
    W=28 + χ_a − χ_b − χ_c − χ_(a+b) − χ_(a+c) − χ_(b+c) + χ_(a+b+c).
All seven nonzero rank-three masks have NONZERO objective coefficient. In ANY basis of its rank-three parameter dual, at most 3 singletons + 3 pairs =6 distinct nonzero forms can have support≤2. Therefore this residual cannot be reduced to a graph-only support-at-most-two objective by any linear basis change (independent of chosen gauge). Its cubic term is genuine. Yet its pair curvature is exactly submodular: every pair coefficient is -1, while the sum of absolute cubic coefficients for that pair is one. Every exact Δ interval equals [-8,0]. No extra coordinate complement is needed; exact SFM is a real valid physical optimizer. This is a strict positive residual beyond the full-chart graphic boundary.

All sixteen actual raw odd weights by increasing parameter mask 0,...,15 were exactly checked:
    [57,25,25,25,25,25,25,25,25,29,29,29,29,33,25].
Thus the p=1 submodular branch has true min25, as does the p=0 branch (global min25). The actual native exact-one threshold is N/3=19, so both branches are NO for exact cover. This does not weaken their validity as an exact optimization control; no hardness or fixed-gap transfer inferred. In p=0 all six Fano modules evaluate the same three-bit linear assignment, and mother and modules have unsigned full simplex weight behavior; its min is 7+6·3=25 at any nonzero three-bit parameter. In p=1 a module has weight7 if its local translated three-bit parameter is zero (a,b,c equal that module's tilt mask), otherwise weight3. The mother has weight7; there exist parameters avoiding all listed tilt masks, so same min25. All these values are genuine physical odd weights verified on every original row. The signed class data and replay avoid treating graph-only residual support as an assumed representation.

## 4. Optional growing connected rank carrier from actual exposed ports

The N57 replay additionally checks three actual mother-p material incidences in the final block: zero-based (row1,slot1), (row6,slot1), (row14,slot1). Each of their true left-kernel row readouts is nonzero (in the replay basis respectively 2,12,14). Removing the first TWO listed incidences leaves the block's whole 114-node incidence graph connected (actual BFS in replay).

Take t disjoint copies of this exact block and link them in a chain by exchanging the actual p material at (row6,slot1) of each earlier block with the actual p material at (row1,slot1) of its successor. Distinct incidences used, every material degree preserved. Each changed row keeps two original block material labels, so rows from different blocks cannot collide; each block's changed rows remain distinct and proper. Remaining block incidence components stay connected by the verified port-removal check, and the new cross incidences connect the chain. No claim of high girth.

Reverse induction from the last block on actual left-kernel row equations proves every link discrepancy zero: the last block has only its one incoming switched row with nonzero left-kernel readout; after its discrepancy vanishes, repeat at the previous block with the outgoing discrepancy already zero. Thus the full true kernel is the direct product of those block kernels with all p bits tied. Its dimension is 3t+1. The physical objective is the sum of block objectives with shared p. Branch that single actual p value. On p=1, the t independent strict seven-form cubic residual dictionaries are each submodular as above (and their sum is), with true minimum 25t. On p=0, solve each independent rank-three block separately (or the exact simplex weights), also min25t. The full physical exact threshold is 19t, so true global odd minimum yields NO; this remains an easy family, now with growing full nullity and genuinely cubic per-block residual rather than full-kernel enumeration. This analytic extension uses the fixed verified ports only; no additional finite fixture sweep or general rank-safe growing-lift statement.

The exact full-chart boundary and conditional residual criterion may be applied to other actual pinned native charts, but favorable basis or pins must be mechanically acquired/certified and no universal small parameter is proved. No arbitrary native high-girth solution, NP inclusion, or general SAT hardness claim.
