# GF2 affine row-multiset transvections: exact linear bank and complete echelon lexicographic pins

Scope: existence-preserving symmetry closure on the actual GF2 odd affine chart of a proper cubic exact-one physical inventory, complementary to real and GF3 rank-one reflections. Characteristic two gives a simultaneous transvection parameter subspace and a rank guarantee from its echelon pivots, not the odd-field all-moved-row sign chamber. Independent C3 and B4 conceptual FULL PASS. No generic symmetry/dimension guarantee, NP containment, or raw data access.

## 1. Affine transvections and complete direction candidates

Let x=a+K phi over GF2 be a verified affine chart (independent K columns) containing all exact binary physical targets in the declared scope, with odd row equations Ax=1 mod2. A true exact target additionally has ordinary row count1, not count3. Write x_i(phi)=a_i+n_i phi, affine bit functions; the homogeneous normals span the phase dual. True target set means exactly-one actual rows within this chart.

For ANY nonzero affine function f(phi)=c_0+l phi (including constant f=1), and v in ker l, define

    R_v(phi)=phi+v f(phi).

Since l(v)=0, f(R_v phi)=f(phi), and R_v²=identity. It acts on each actual readout as

    x_i(R_v phi)=x_i(phi)+n_i(v) f(phi).                     (1)

Require each actual row's multiset of its three affine readout functions to be permuted exactly by (1). This makes R_v a symmetry of every true exact target in the chart: the transformed phase stays in the chart, and each actual row's values are a permutation of its old onehot values. This also preserves any explicit branch-specific restrictions encoded in that affine chart. Additional scope restrictions outside it would need separate symmetry verification.

For v!=0, some actual normal evaluates one since the readouts span the dual. Its transformed function differs by f and must equal a different readout in its actual owner row. Therefore every useful direction f is one of the nonzero affine differences x_i+x_j of two actual row slots. Enumerate these complete candidates, including nonzero constant differences, at most 3N before deduplication.

## 2. Linear bank of all rank-one affine involutions with a given f

For fixed nonzero f, partition each row's list of three affine readout functions into classes modulo span(f) in the full affine-function vector space. A coset has at most TWO distinct functions: g and g+f. Formula (1) preserves each coset. For any two readouts in the same coset their homogeneous normals differ by either zero or l, so on v with l(v)=0 their normal evaluations are equal. Thus within each coset either all functions stay fixed or every occurrence switches between the two distinct function types.

A nontrivial switch preserves a coset submultiset exactly when the two distinct types have the SAME multiplicity. In a row of length three this occurs only for a class of two distinct slots, one of each type. Every other class (singleton, identical duplicate, or a three-slot class of types with unequal multiplicities, including all identical) must be fixed. For those require n_i(v)=0 for every actual slot in the class. For a two-distinct-slot class there is no additional constraint: both stay fixed or swap automatically because their evaluations agree. This yields one explicit homogeneous linear subspace

    L_f = {v: l(v)=0 and n_i(v)=0 for every required fixed slot}.

Compute its basis by exact GF2 elimination. It is exactly the set of parameters giving rowwise permutation, including zero identity. No enumeration of v in L_f is needed. Nonzero vectors are genuine rank-one affine involutions and their movement can differ within the same f family. This is the key characteristic-two difference from GF3, where fixed f prescribes each pair exchange uniquely. Verify selected transformations by literal row multiset substitution if desired.

## 3. All-reflection lexicographic pins, echelon rank and completeness

Choose a fixed ordering of actual material IDs. If the true target set in the chart is nonempty, let x^* be its lexicographic maximum. For any useful R_v (v!=0), let i be the earliest actual material with n_i(v)=1. Its row must contain a distinct swap partner j with affine readout x_j=x_i+f; such a partner exists in every owner row containing i, and is unique as a readout function (different actual material IDs may be aliases).

If f(phi^*)=1, every moved material value flips. Earlier actual IDs fixed and symmetry preserves target set, so lex maximality forces x_i^*=1 and its reflected value zero. Then partner x_j^*=x_i^*+f=0. If f(phi^*)=0, the two swapped readouts are equal on the target phase. Their common bit must be zero, since both are distinct material slots in an actual exactly-one row. Thus in BOTH cases

    x_j=0                                                        (2)

holds at the same unknown lex-max target. This is a safe existence-preserving affine actual bit pin for every useful transvection. It is NOT asserted to hold at all true targets, and unlike the GF3 sign argument it does not pin a deleted role in every moved row; we use only the earliest moved ID and its partner.

Acquire all these pins for fixed f without exponential v enumeration. Embed L_f injectively into the actual evaluation vector space via v↦(n_i(v)) in the chosen ID order. Injectivity follows from the actual normals spanning the phase dual. Compute a row-echelon basis of its image, carrying basis vectors v_j. The first nonzero positions i_j are distinct pivot coordinates. Every nonzero vector in the image has first nonzero position exactly one of these pivots: take the earliest pivot among basis rows used in its unique combination; later basis rows are zero there. Conversely each pivot is realized by its basis row. Thus all possible earliest moved IDs over L_f are exactly these pivots.

For each pivot i choose its actual swap partner j in a row of the corresponding transvection. Its affine function is x_i+f, independent of any choice of v with the same earliest ID and independent of which owner row is used. All such partner pins are therefore a complete list of lex-derived pins from the entire fixed-f bank, up to actual readout aliases.

These pins have rank at least dim L_f on the current phase space. Indeed the pivot normal n_i restricted to L_f gives the triangular evaluation matrix of the carried echelon basis, nonsingular. The partner normal n_j differs by l, which vanishes on L_f, so the same matrix is obtained with the pin normals. Nonzero L_f therefore yields at least one strict affine dimension drop. If more than one direction f has nonzero bank, collect all its pins: every one retains the SAME lex-max target, so simultaneous imposition is valid. Inconsistency proves that chart contains no true targets.

Recompute the affine chart and reacquire after any strict pinning. Each round preserves existence (not all solutions), and any new nonzero L_f yields a further positive dimension drop. Thus at most initial phase dimension many strict rounds. At stability no such row-permuting rank-one affine involutions remain on this chart. This does not imply exact feasibility or small residual dimension. If the measured final dimension d_res is small, enumerate all 2^d_res phases and verify actual physical rows, giving deterministic P for d_res=O(log N), QP for O(log² N). A complete exact NO requires inconsistency or exhaustive verified backend, not absence of transvections.

## 4. Exact fixed-direction orbit count and cross-field safe iteration

For each fixed f, the allowed transformations form the additive group L_f: f is invariant under every R_v, so composition adds v. On phases with f=0 the action is trivial; on phases with f=1 it is free translation by v, hence every orbit there has 2^{dim L_f} distinct actual words (injective chart). The echelon partner pins all select one unique lex-max representative per orbit. Indeed on f=1 each pin x_j=0 is equivalent to pivot x_i=1; independence of pivot evaluations on L_f gives exactly one translation satisfying all pivots. A translation not satisfying the leading available pivot cannot be lex-max; the chosen translation is the maximum by the earliest-difference property. On f=0 these pins already hold at every exact target by equal selected bits in their row.

Thus one fixed-direction chamber pass can count the prior exact chart targets by enumerating verified retained exact words and weighting each by 1 if f=0, or 2^{dim L_f} if f=1. For iterative exact counting with different symmetry banks, one cannot multiply all such factors naively, because later symmetries might change earlier f values; one can branch on f=0/1 before a chamber and retain the corresponding constant orbit factor if exact counting is intended. The main closure is for existence and can collect all safe pins simultaneously.

Cross-field alternation is safe under a clear shared scope. Maintain explicit shared existence-preserving canonical bit pins C, and verified GF2/GF3 affine charts EACH containing every actual exact physical target satisfying C (other necessary cuts may be derived relative to C). A reflection/transvection preserving actual exact rows within either chart also preserves the explicit pins C, since they are fixed readouts there. The reflected physical target is still in the shared scope, thus belongs to the other necessary chart as well. Lex-max symmetry pins preserve existence jointly. Add the new actual bit pins to both charts, recompute necessary cross-field/Booleanity affine cuts and reacquire. Do not treat arbitrary previously conditioned private phase restrictions as shared scope unless verified and preserved; this argument concerns explicit common pins and target-necessary cuts relative to them. No generic shrinking rate from this alternation is claimed.

## 5. Fixed exact controls and scalable elementary carrier

Pure deterministic abstract controls use exact GF2 affine elimination, all actual row pair differences, L_f linear banks, carried echelon bases, literal transformed row multiset verification and exhaustive tiny-chart target tests. Every acquired pin checked at the lex-max exact target whenever one exists.

* Latin9 row/column/slope-one triple stock: odd-chart phase dimension2, three f candidates, all three nonzero L_f of dimension1, single best fixed-f pin rank1, three targets to two after that pass. The all-directions union can impose further pins; no numerical claim beyond the verified fixed pass counts.
* Connected cubic bipartite K4,4 minus matching row stock (a_i,u_j,v_j), N=12: phase dimension5, nine f candidates, one nonzero L_f of dimension4, echelon pins rank4, exact target count17 to two canonical words. The two canonical fixed-f orbit weights are 1 and 16, recovering 17.
* N6 cyclic stock {i,i+1,i+3} mod6: phase dimension0, no nonzero candidates, no true exact target in the unique phase.

For the scalable connected cubic bipartite carrier with m vertices on each shore, actual rows (a_i,u_j,v_j) on all graph edges, N=3m. Over GF2, all common a_i=a and u_j+v_j=1+a. Phase dimension m+1. The single affine direction f=1+a is shared by every private pair. Taking a fixed, independently changing any u_j and v_j together gives an allowed vector in L_f; the m independent pair-swap directions are present (and exhaustive because a must remain fixed and row equations tie each pair). Echelon pins one member of each pair to zero, rank m. The chart reduces to one scalar a. The exact raw logical words are either a1 and all pairs zero, or a0 and one selected per pair, count 1+2^m. The existence chamber retains two, weighted count exactly. This is an elementary low-girth positive cubic analytic control, no highgirth transfer and no generic physical symmetry assumption.

Independent C3 and B4 conceptual FULL PASS fixed-f bank, multiplicity conditions, lex pins, triangular rank and orbit count. Parent approved. This strengthens cross-field symmetry-based affine reduction without any hidden target data or general guarantee of low residual rank.