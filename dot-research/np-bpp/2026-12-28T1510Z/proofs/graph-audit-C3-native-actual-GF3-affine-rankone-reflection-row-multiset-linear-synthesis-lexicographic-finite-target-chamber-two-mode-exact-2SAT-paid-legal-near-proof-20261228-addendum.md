# Actual GF3 affine reflections and a lexicographic finite-target chamber

Scope: existence-preserving symmetry restriction on the verified actual GF3 affine chart of a proper cubic positive exact-one inventory. It combines exact affine rank-one involution acquisition with a lexicographic argument on finite Boolean targets (rather than the prior real homogeneous objective). It mechanically removes one local row role for every acquired reflection-moved actual row. Conditional exact 2SAT/paid near consequence, no generic reflection coverage or NP containment. Independent C3 and B4 conceptual FULL PASS. No raw data accessed.

## 1. Actual affine chart and reflection candidates

Let y=a+K phi be an independently verified GF3 affine chart satisfying Ay=1, with independent parameter columns, containing every true exact binary target in the declared scope. On binary material words the GF3 row equation is equivalent to ordinary exact-one. The actual affine readout y_i(phi)=a_i+n_i phi has homogeneous linear normal n_i; these normals span the dual phase space since K has independent columns.

For a nonconstant affine functional f(phi)=c_0+l phi over GF3 and a phase vector v with l(v)=1, define the affine rank-one map

    R(phi)=phi−2 v f(phi).

Then f(R(phi))=−f(phi), and R²=identity by direct substitution. Each actual readout transforms as

    y_i(R(phi))=y_i(phi)−2 n_i(v) f(phi).                    (1)

Require every actual row's multiset of three affine readout functions to be permuted by (1), as formal affine functions, not merely at tested phase points. Such an R maps the entire true exact target set in this chart to itself: applying the affine map stays in the chart, each row's three values are merely reordered, hence remain binary onehot. Every material belongs to rows, so every readout remains binary. If extra target scope restrictions not implied by the verified chart are imposed, require that this permutation also preserves the relevant target scope; we use the full target set of this chart here.

Any such reflection moves some actual readout, since l(v)=1 implies v!=0, and material normals span the phase dual. In that readout's row a distinct affine readout is its image; their difference is a nonzero scalar multiple of f by (1). Thus it suffices to enumerate the affine directions of all NONCONSTANT pair differences between actual material slots of actual rows, up to nonzero scalar. Rescaling f and inversely rescaling v leaves R unchanged. There are at most 3N such direction candidates before deduplication.

## 2. Exact linear synthesis for each direction, characteristic-three cosets

Fix one candidate f with nonzero linear part l. Partition the three readout functions of each actual row into equivalence classes by equality modulo the one-dimensional linear subspace span(f) of the full affine-function vector space over GF3. Formula (1) preserves each such class.

A class containing all three row slots is impossible on this verified chart. Indeed then y_i=g+alpha_i f for a common affine g and alpha_i in F3. The row sum equals 3g+(sum alpha_i) f=(sum alpha_i) f, which cannot be the nonzero constant 1 since f is nonconstant. This argument addresses all multiplicities, including three distinct residue coefficients. We rely on the actual affine row equation, not a real-field average.

Hence each class is a singleton or contains two slots.

* A singleton actual function must be fixed, giving linear equation n_i(v)=0.
* A pair of identical affine readouts must likewise be fixed (identical transformations), giving n_i(v)=n_j(v)=0.
* A pair of distinct affine readouts has y_i−y_j=c f with c!=0. It cannot be fixed in both slots: their homogeneous difference evaluates to c l(v)=c!=0. The only possible multiset permutation is a swap. Equation (1) is exactly the linear condition n_i(v)=c/2 and n_j(v)=−c/2, because requiring y_i−2 n_i(v)f=y_j is equivalent to c−2 n_i(v)=0. All singletons elsewhere are already fixed.

Collect these linear equations for every actual row, along with l(v)=1, and solve by exact Gaussian elimination. If inconsistent no reflection with this f exists satisfying the row multiset condition. If consistent take any solution and independently verify the transformed affine multiset on each actual row. This is polynomial work and a complete direction acquisition. For a fixed f, which rows are swapped is intrinsic to the row coset test (distinct pair or none); choosing one solution per f does not sacrifice moved-row coverage available to that direction. In fact constraints prescribe n_i(v) for every material occurrence, so if consistent v is unique given the independent phase chart; uniqueness is not needed.

This proof differs from the earlier real homogeneous reflection synthesis in the role of the affine constant row sum and characteristic three. No general orthogonal group or Euclidean norm preservation is presumed.

## 3. One lexicographic chamber preserves existence simultaneously

Suppose the exact target set in the chart is nonempty (an unknown YES). Give the actual material IDs a fixed total order. Let x^* be a lexicographically maximal true binary target word in that order. This is used only as an existence argument; the algorithm need not know it.

For every acquired R, the set of actually MOVED material readouts is precisely those i with n_i(v)!=0, independent of phi as a set of formal nonfixed functions. Let i_R be the earliest such actual ID. If f(phi^*)=0 then R fixes this phase, and imposes no chamber sign. If f(phi^*)!=0, formula (1) changes the value of EVERY moved actual material, since the field coefficient is nonzero. Both the original and reflected target values are binary, so each such changed bit is flipped. All earlier nonmoved actual IDs have exactly equal bits. Lex maximality against the reflected target (which is also an actual true target) therefore requires

    y_(i_R)(phi^*)=1,    y_(i_R)(R(phi^*))=0.

Subtracting in (1) gives

    f(phi^*) = (2 n_(i_R)(v))^(-1) in F3.

Consequently the chamber constraints

    f(phi) in {0, (2 n_(i_R)(v))^(-1)}                      (2)

for ALL acquired reflections simultaneously retain at least one actual true target whenever one exists. No commutation, independent symmetry choices, group enumeration, or single shared orbit assumption is necessary. This is a common lexicographic maximality argument, not a claim that every target survives. The chart need not have any symmetry beyond the independently verified individual reflections.

In a row with a swapped distinct pair y_i−y_j=c f, a true local selected-role mode gives their difference +1 if i selected, −1 if j selected, and 0 if the third selected (both bits zero). Condition (2) therefore forbids exactly one of the two opposite selected-role orientations. The allowed set has at most two of the original three local onehot modes. Combining restrictions from different reflections on the same row is simply mode intersection; if an actual row loses all modes this proves no exact target in the chart/global scope. Actual duplicate readouts can also safely forbid selecting either duplicated slot (would pick both). No unknown target needed to compute these row menus: use the acquired coefficients, earliest actual moved label, and fixed ordering.

Every original YES is guaranteed a target represented by the resulting reduced menus. The nonlinear chamber constraints are used here only to obtain these necessary local mode restrictions for one representative; there is no claim that every reduced-menu physical word lies in the chart or satisfies every chamber inequality not explicitly checked. This causes no false physical YES, because reconstruction below verifies all original rows and actual binary word.

## 4. Exact two-mode CSP and physical paid near result

For each actual row let its allowed local states be the retained selected material roles. Between rows sharing an actual material require agreement of its local selected bit (use all pairs or any connected equality star among the three owners). These are explicit binary pair constraints on row states. Any mode assignment satisfying them defines a single actual binary material word and picks exactly one in every original row, hence is a true exact physical word. Conversely the lex-max existence proof supplies one such assignment if the verified target-containing chart had one. If original task is exact existence on all physical words and chart adds necessary constraints, this is an exact reduction: any physical exact result necessarily obeys those constraints, independently verified if needed. On a restricted branch, also check branch constraints if branch membership is itself required.

If every row has at most two states (including fixed/empty cases), ordinary 2SAT encodes each binary relation by excluding forbidden pairs, plus unary domain conditions. Solve deterministically and reconstruct the actual physical word. If b rows still have three modes, direct branching on their choices gives 3^b times polynomial work, measured polynomial for b=O(log N), QP for b=O(log²N). No generic small b or reflection coverage.

Alternatively pay all remaining uncovered three-mode row owners, P actual physical rows (not a collapsed role count). Keep the reduced menus and shared-bit constraints only on retained rows, solve 2SAT. A true target has a consistent retained mode assignment, so infeasibility is a valid exact-NO consequence. If feasible, fill material bits not touched by retained rows arbitrarily, retaining selected bits for every other material. Every retained original row is exact-one, hence at most P rows fail. For degree-three square inventory and N divisible by three, if a_j counts rows with selected count j then Qbad=a0+a2+a3<=P; initial parity defect D0=a0+a2, overweight 3(W−N/3)=a2+2a3−a0. Delete excess selected materials if needed (each changes at most three actual row parities), obtaining legal weight and

    D <= a0+a2+max(0,a2+2a3−a0) <=2Qbad <=2P.

The final physical word and all original rows and legal weight are verified. Thus measured P with 2P below the NO gap threshold gives a deterministic polynomial near separator on this structure. Failure of a large-payment near threshold is not a generic NO. This paid scope is original actual owner union, not virtual symmetry count.

## 5. Exact finite controls and strict scalable low-girth example

Use pure fixed abstract proper cubic controls, exact GF3 row elimination, all actual nonconstant pair directions, linear reflection synthesis and exact multiset verification. Independently enumerate every phase in these tiny verified charts, all target words, and check the lex-max representative satisfies every acquired chamber.

* Latin9: row/column/slope-one triples on the 3×3 grid, N=9, GF3 phase dimension3, nine candidate directions, ZERO acquired reflections, three true targets, no covered rows. This is an honest negative of the GF3 acquisition even though the earlier real reflection control succeeded on its different chart; do not transfer symmetry between fields without verification.
* Connected 3-regular bipartite K4,4 minus a perfect matching, N=12 actual rows (a_i,u_j,v_j) for every graph edge i!=j, N=12 materials. GF3 phase dimension5, twelve candidate directions, four acquired reflections (private pair swaps), seventeen exact targets, two chamber targets, all twelve rows covered. Exact lex-max checks pass.
* N6 cyclic proper triples {i,i+1,i+3} mod6: GF3 phase dimension1, no nonconstant candidate difference, no reflection, no binary exact word. No assertion that reflection rejection alone certifies this NO.

The bipartite example scales: for any connected 3-regular bipartite graph with m vertices on each shore, actual materials a_i on one shore and pairs u_j,v_j on the other, one actual row (a_i,u_j,v_j) per edge. Then N=3m, proper distinct rows and degree3 on every material, graph connected. The affine equations force all a_i equal a by connectedness, and each private pair sum equals 1−a, leaving m+1 independent GF3 phases. True exact targets consist of either a=1 and all private pairs zero, or a=0 and each private pair selects one of its two members independently. These 1+2^m target points affinely span the full GF3 chart (baseline, individual private flips, and alternate a choice), so ordinary all-target-safe affine closure cannot shrink it. The m affine reflections swapping individual private pairs permute every actual row multiset; they are rank-one involutions on the full chart. The chamber chooses one orientation per private pair, leaving two targets and every row two-mode, hence exact polynomial recognition despite unbounded phase dimension. This is an analytic easy YES shortgirth family (rows sharing a private pair have Berge2); no highgirth transfer or general structural guarantee.

Independent B4/C3 conceptual FULL PASS of affine coset synthesis characteristic-three argument, complete pair candidates, lex-max all-reflection preservation, local selected-role deletion and paid original-row backfill. Parent approved freeze. No raw data accessed.