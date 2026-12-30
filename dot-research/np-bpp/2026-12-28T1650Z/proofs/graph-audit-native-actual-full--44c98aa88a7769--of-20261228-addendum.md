# Full raw isotropic displacement classes and their exact quotient

Graph, 2026-12-28. Parent-approved structural theorem. C3 independent conceptual FULL PASS, including the full raw class-vector requirement; credit C3's earlier rank-one private linear consistency elimination for the elementary guarded-equation elimination step. The new feature is mechanically acquired maximal raw common isotropic class directions, their disjoint physical high-girth support structure, exact count/weight quotient and the limitation on multidirection mode transformations. No raw access or generic small quotient guarantee.

## 1. Actual restriction classes and a Moore bound

Consider a proper physical 3-uniform 3-regular square incidence with N rows and N material IDs. Use a verified odd affine GF2 chart C=a+V embedded injectively in the actual material bit cube. Oddness means each row's three affine bits sum to one over GF2, so their homogeneous normals n_{r,1}+n_{r,2}+n_{r,3}=0. Denote the direct row failure tester q_r=x_{r,1}x_{r,2}; the three pair-product choices agree on the chart. Its polar is B_r=n_{r,1}∧n_{r,2}. Include the polar of EVERY original row, including those with zero polar or affine/constant tester. No actual row deletion is permitted in the graph argument below.

Let W⊂V be common totally isotropic for all row polars, i.e. B_r(w,w')=0 for all w,w'∈W and all r. Restriction of the material readout normals to W gives elements λ_v∈W*. For each original row its first two restricted normals are linearly dependent: otherwise their exterior alternating bilinear form on W would be nonzero. This argument holds also for original polar-zero rows (their two full-chart normals may already be dependent). By the odd homogeneous identity, the row has either all three restrictions zero or exactly two equal nonzero λ, third zero. These are statements about the actual physical materials of every row, not merely the active nonconstant tests.

Group actual material IDs with nonzero restrictions by their distinct value λ_t. Let S_t be one such nonempty class. Every row touching S_t has exactly two materials of this class and its third outside all nonzero classes; in particular no physical row touches two distinct nonzero classes. Form the graph on S_t by using each touching original row as an edge between its two class materials. Because each actual material occurs in three original rows, this graph is cubic. It is a multigraph in general; for Berge girth g_B≥3 it has no parallel edges, since two rows sharing both endpoints would be a Berge two-cycle. Properness excludes loops. Every length-l graph cycle gives an actual Berge cycle of length l by following its distinct original material vertices and actual row edges. Thus the class graph girth is at least g_B.

For g_B≥3 define m_g=3·2^floor((g_B−1)/2)−2. A nonbacktracking breadth-first exploration from a vertex in any such cubic class graph has distinct vertices through radius floor((g_B−1)/2) (two different paths colliding would create a shorter cycle than g_B), giving this conservative Moore lower bound. Consequently each nonempty class contains at least m_g original material IDs. The class sets are disjoint; hence their number s≤N/m_g. Since the chart is injective, restrictions of all material normals span W*, and the nonzero restriction classes give a spanning list of s functionals. Thus

 dim W ≤ s ≤ N/m_g.                                                  (1)

This dimension bound holds even in an arbitrary retained injective affine odd chart, including target-safe restrictions, provided the original row polars/readouts and unchanged physical incidence are used. It does not say that independent class flips stay inside such a restricted chart.

## 2. Full RAW odd chart: maximal isotropic directions are exactly physical class indicators

Now require the full odd affine chart C={x∈F2^N:A x=1}, nonempty, with direction V=ker A over GF2. No additional direction-reducing constraints are allowed in this part. For each nonzero restriction class S_t from W, let e_t be its binary material indicator vector. This is an actual parity-kernel direction: each original physical row contains either zero or exactly two class materials, so A e_t=0. Thus e_t∈V in the full raw chart. The e_t are independent because their physical supports are disjoint.

Let E=span{e_t}. It contains the original W, since for any w∈W its literal physical coordinate vector is exactly Σ_t λ_t(w)e_t, with all zero-restriction material coordinates zero. Moreover E is common totally isotropic for every original row polar: every row readout restriction to E is either all zero or two equal coordinate functionals from a SINGLE class. Hence their wedge is zero on E. If W is maximal by inclusion among common isotropic subspaces of V, this proves

 W=E,

and in particular its distinct nonzero restriction functionals λ_t are exactly the dual basis of these independent class indicators. This is stronger than merely finding arbitrary parity kernel directions supported on possibly overlapping graphs. It is false to automatically infer the individual e_t directions belong to a chart that was restricted by arbitrary auxiliary equations; the FULL raw direction space is essential.

A maximal-by-inclusion W is mechanically obtainable in polynomial time. Start W=0. Compute the common orthogonal preimage

 K(W)={v∈V:B_r(w,v)=0 for all original rows r and a basis w of W}

by linear elimination. If it contains v outside W, add v: alternating self-pairing B_r(v,v)=0 gives isotropic enlarged W, and all previous cross terms vanish by the computation. Otherwise K(W)=W and no larger isotropic subspace containing W is possible. There are at most dim V iterations. This chooses a maximal W, NOT necessarily a maximum-dimension W, and makes no guarantee of a useful decomposition or a large/mechanically optimal dimension. Compute its actual restriction labels and physical class indicators afterward. The result W=E verifies an explicit coordinate basis of disjoint switch directions independent of any hidden solution.

## 3. Exact quotient eliminating every class direction

Choose any complement Y of W in the full raw direction V, and write actual physical words in coordinates (y,z), y∈Y, z=(z_t) the coordinates along the class indicators e_t. Include the affine origin a in every readout. For each material in class S_t its bit has the form p_v(y)+z_t, where p_v is its exact affine bit on the chosen z=0 section. Zero-restriction materials depend only on y. These are identities on the whole raw chart because the class indicator basis spans W.

Fix a touching physical row r of class t. Its two class bits are p_r(y)+z_t, q_r(y)+z_t and its third unchanged bit c_r(y). The odd identity p_r+q_r+c_r=1 is independent of z_t. If c_r=0 the pair is complementary, so the row is exact for either z_t. If c_r=1 the pair is equal; exact one now requires BOTH pair bits zero, equivalently z_t=p_r(y). Hence the full local class feasibility at y is exact consistency of the guarded one-bit implications

 c_r(y)=1  ⇒  z_t=p_r(y)    for every touching original row r.

There exists z_t satisfying all its rows iff each pair of active guards prescribes the same bit, i.e. iff

 c_r(y)c_s(y)(p_r(y)+p_s(y))=0    for every pair r,s of class rows.    (2)

These are degree≤3 Boolean quotient constraints, equivalently affine forbidden flats of rank≤3, including degenerate/empty cases. The equations must all be checked or exactly solved as given; no assertion of Gaussian solvability. If feasible, the class has exactly one z_t value if at least one c_r=1, and exactly two if all c_r=0. Backfill the forced value or arbitrary bit for the free case. A row with no class material keeps its original exact row tester on y. Since no physical row mixes two classes, solving all these quotient constraints and untouched rows is exactly equivalent to global raw target existence; product of these class multiplicities counts the original z completions for each quotient phase. Sum over exact quotient solutions to obtain the precise raw target count. Every backfill verified on all original material IDs. This removes the entire chosen maximal isotropic coordinate subspace even when the class members have different full-chart normals/offsets and the unchanged row selectors differ; not an ordinary twin-profile quotient.

The elimination naturally allows arbitrary physical class sizes, not a simplification to degree two. The cubic constraint and exact conditional 1/2 count are standard rank-one guard consistency, here applied to mechanically acquired full raw isotropic class directions. No guarantee that the remaining quotient dimension d−dim W, the cubic constraints, or their width is small. If one works on a restricted chart missing e_t directions, the quotient and backfill must be separately checked (this full raw proof is not target-safe there automatically).

**Independent minimum physical weight objective.** On the full raw odd chart all choices of z over a fixed y are valid odd physical words because W=E consists of parity-kernel directions. Let w_t(y) be the ordinary number of selected physical IDs of S_t at z=0, and w_0(y) the selected count of zero-restriction materials. The literal total weight is

 Wgt(y,z)= w_0(y)+Σ_t [w_t(y) if z_t=0 else |S_t|−w_t(y)].

Thus the exact minimum weight over each quotient fiber is

 w_0(y)+Σ_t min(w_t(y),|S_t|−w_t(y)).

Choose independently the lesser-weight orientation of each disjoint actual class; ties yield both orientations. This is exact optimization over the full odd physical fiber, no affine membership or shared material conflict omitted. On an actual odd word every original row count is 1 or3; if Q_3 is the number of all-three rows, counting total selected incidences gives 3Wgt=N+2Q_3. Therefore minimizing the physical weight exactly minimizes Q_3, and a legal odd word of weight≤N/3 exists precisely at weight N/3 with Q_3=0. This orientation criterion is separate from the pairwise guarded target constraints and is not a generic optimizer of the remaining quotient over y.

Independent abstract finite replay: 256 small fixed banks of affine row-like functions with 1–4 quotient coordinates,1–4 independent class bits,3 rows per class, and varied affine constants/normals. Across1920 quotient profiles verify exact guarded pair consistency and 1/2 class multiplicity against exhaustive all class-bit row-onehot assignments. All counts agree (1294 total target assignments in these controls). This tests the elimination logic, not proper physical cubic or high-girth embedding.

## 4. Maximal raw isotropic fiber translations factor by physical classes

Recall a displacement map along W with F depending only on quotient y: R_F(y,z)=(y,z+F(y)). In the full raw maximal class indicator basis, write F(y)=Σ_t e_t f_t(y). The map is the composition of commuting single-direction maps x→x+e_t f_t(y), since each f_t is invariant under all W additions and hence under each class flip. Every original physical row touches at most one class; untouched rows unchanged, and a touched row is altered only by its own class mode. Thus the full transformed row tester bank remains degree≤2 iff each individual class-mode map preserves degree≤2 on the original row tester bank. There is no cancellation of high-degree terms of a particular physical row between distinct class maps, because only one can affect it. For active rank-two testers the preceding arbitrary invariant single-direction classification applies per class, subject to any inactive affine row conditions retained separately. A desired joint split may still require many commuting class maps, but there is no hidden degree-preserving cancellation advantage among them at a full raw maximal isotropic displacement.

This factorization does NOT automatically apply to arbitrary nonmaximal W: the class indicator enlargement E may strictly contain W, and a mode invariant on W may depend on extra E/W directions, so individual expanded class flips may not preserve its value. Nor does it apply to a restricted chart where relevant class indicators need not lie in the chart. The earlier higher-rank fiber-mode acquisition remains a valid abstract/general conditional method with those distinctions. No generic favorable split or chain is inferred.

## 5. Quantitative physical limitation on a paid rank-cover

This applies more generally to any verified injective odd chart in dimension d (not necessarily full raw). Credit adjacent NAV rank-cover acquisition. Suppose H⊂V* has rank k and meets every active rank-two original row plane in a nonzero line except for a set of P paid original physical rows. Set U=ann H, so dim U=d−k. Each retained rank-two row has restriction to U of rank at most one because H contains one nonzero combination of its two independent normals. Any inactive rank-zero/one row likewise has restricted normal rank at most one. Now further restrict U by annihilating all three homogeneous actual material readouts in each paid row. Each such row contributes at most two independent linear forms because the odd row homogeneous sum is zero. Thus the resulting U_0 has

 dim U_0 ≥ d−k−2P.

Every original row, including paid rows, has restriction rank at most one on U_0, hence U_0 is common totally isotropic for every original row polar. The physical class bound (1), which uses only the unchanged actual incidence and injective chart, gives dim U_0≤N/m_g. Therefore

 k+2P ≥ d−N/m_g.

If the cost system groups duplicated semantic row planes, P here counts the original physical row IDS paid, not the number of groups; the argument is valid without assuming all such labels distinct. In particular exact no-pay hitting rank k≥d−N/m_g. This is a quantitative obstruction on the attainable rank/pay tradeoff for the specific direct row-plane-cover method in high-girth charts with large d. It does not rule out other exact or approximation algorithms, and does not assert the bound yields a universally favorable or unfavorable regime.
