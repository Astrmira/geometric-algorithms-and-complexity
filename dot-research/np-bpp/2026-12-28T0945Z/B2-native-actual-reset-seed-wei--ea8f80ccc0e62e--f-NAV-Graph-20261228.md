# Local effective rank and actual reset-seed propagation: exact row-factor DP and a strict connected carrier

2026-12-28 NAV, Graph exact root-normal rank quotient and NAV effective weighted root net credited. Standard tree-decomposition factor DP is not new. The new ingredients here are independent local spectral nets with a joint certified tail, actual propagated material dependency scopes, and selectable reset seeds with an exact physical influence budget. A fixed analytic connected six-row-module family, also admitting the previously audited exact-rank logarithmic-girth lift, has unbounded global effective rank but mechanically verified small local ranks/row dependency graph. No new raw sampling. The family also has a simpler direct signature solution; no assertion that this DP is necessary or universally applicable.

## 1. Actual reset seeds and influence budget

Start from the prior fully balanced maximum native anchor-pairing forest (synthetic H). Removing H leaves actual rooted anchored material branches and rooted free material trees. Every selected owner r has a distinct actual anchor a_r and one pair edge b_r--c_r. The original row identity for a true target is x_b+x_c=1-x_a. Each root branch size s_r and the original child subtree size t_e of its owned pair edge satisfy t_e<=s_r under full balance; hence sum_edges t_e<=N. Original anchors are always guessed.

Choose any additional actual material IDs as reset seeds, including a free root if desired. Root every original tree; delete the parent edge entering each additional nonroot seed. These are deletions only from the *propagation scheme*, not the physical inventory: all original rows remain in the objective. Each reset tree root is a guessed seed or an unguessed original free root. Denote actual reset region size n_z for each guessed seed z (positive). Keep the original owner anchor bit in every retained selected-edge propagation rule, even if the owner lies outside that reset region. Given guessed bits at all seeds and a phase bit at each unguessed free original root, propagate on retained edges by the exact integer affine expression x_child=1-x_owner-x_parent; clamp final integer material values to {0,1}. Every actual output is one Boolean physical word.

For each guessed seed z set weight

    w_z = n_z + sum_{retained pair edges e with owner anchor z} t'_e,

where t'_e is actual descendant count in its reset tree. Additional seeds which are not original anchors own no pair edge. Distinct original anchors own only one. Because reset regions disjoint, sum n_z<=N; retained t'_e<=original t_e and sum original t_e<=N. Thus sum_z w_z<=2N. All weights computed exactly from physical tree and chosen seeds.

For any true target x*, compare to free phase equal to its true original free-root bit (comparison only). Let guessed seed mismatch I_z=1 if its bit differs from x*_z. Along each retained edge, absolute error increases by at most owner I_z. Sum over actual descendant regions:

    H(clamped propagated word, x*) <= sum_z w_z I_z.

Every material mismatch affects at most its three true physical rows. Let U be number of actual rows whose count is not one; therefore U<=3 sum w_z I_z for this comparison. Actual optimization below minimizes U over its allowed seed states/free phases, hence no worse.

The reset cut may reduce actual dependencies of a material on distant owner roots; it need not do so for a particular graph. All-physical-material seeds is allowed (no propagation, w_z=1). Zero-extra-seed scheme recovers previous anchored geometry with w_a=s_a+t_e. No generic automatic useful seed choice or low-width theorem.

## 2. Joint spectral tail, product nets, actual factor DP

Partition guessed seed IDs into blocks B_j. E is physical coordinate selection, W=diag(w_z). For each block measured rational subspace U_j of the block coordinates, dimension r_j; use weighted orthogonal projection P_j. Let P=direct sum P_j in the actual partition. Verify ONE exact rational PSD condition on actual K=ker_R A:

    sigma^2 P_K - P_K E^T W(I-P) E P_K >= 0.

Here P_K exact rational Euclidean projector, W(I-P) symmetric PSD. This is joint tail certificate ||(I-P) E h||_w<=sigma ||h|| for every h in K. It is not enough to assert sigma tail separately in m blocks without summing; one sufficient construction is choose each block tail sigma/sqrt(m), giving joint bound, but dimensions may then be large. The prior exact inertia/sign-filter rational acquisition can be applied to each actual block with desired local threshold; alternatively supplied rational spaces can be verified directly. No universal small local ranks.

Let M_j=sum_{z in B_j}w_z. For unknown exact target x*, h=x*-1/3 has ||h||²=2N/9 and block target root vector Eh has weighted norm <=(2/3)sqrt(M_j) (actual coordinates lie {-1/3,2/3}). Orthogonal projected vector P_j E h also in that ball. Use previous rational weighted orthogonal lattice grid in U_j: step lengths between eta sqrt(M_j/r_j)/2 and eta sqrt(M_j/r_j), grid radius 2 sqrt(M_j), zero if r_j=0. Exactly same disjoint-box Gaussian-volume argument yields <=(C/eta)^{r_j} grid points, exact rational enumeration. Some grid u_j within eta sqrt(M_j)/2 of P_j E h. For this product combination,

    || E h-u ||_w² <= 2 sigma² N/9 + (eta²/4) sum_j M_j
                    <= (2 sigma²/9+eta²/2) N.

Nearest bit rounding of 1/3+u_j produces seed bits. A wrong bit costs squared error >=1/4, hence sum w_z I_z <=4(2 sigma²/9+eta²/2)N. All nets constructed from actual row matrix and measured seed weights, not a hidden target.

For each actual material compute the set of all block IDs of guessed root/owner bits along its retained propagation path (including its reset seed if any), and the free root phase variable if root unguessed. Its clamped integer expression depends only on these actual IDs. For each physical row take union of its three material scopes; form a factor cost 1 if actual clamped row count differs from one, else 0. This is exact even when some guessed combination makes retained row equation fail after clamping. For a fixed list of net states and free phases, these factors sum to true U. Selected rows are not presumed exact. If some physical rows are designated paid, omit only their objective factors and retain actual full verification at end. At most p paid rows add at most p to U.

Use any verified tree decomposition of the resulting primal dependency graph: one vertex per block net-state variable, one per unguessed original free phase, clique on each retained actual row scope. Verify every factor scope in a bag and running-intersection property (ordinary polynomial checks). Root decomposition, assign each retained row to exactly one bag containing its whole scope. Standard exact min-sum DP over bag assignments and shared intersection states, retaining witnesses, optimizes total nonpaid U. Bag state count at most (C/eta)^{sum_{j in bag} r_j} times 2^{number free phases in bag}; exact integer edge costs, actual row factor values computed by their physical expressions. No overcount of actual row owners. With

    b = max_bag (sum_{j in bag} r_j + number of unguessed free phases in bag),

runtime C_eta^b poly(N, decomposition size, input bits) plus local net/space acquisition. One may drop zero-rank net vertices. If supplied decomposition has bounded measured weighted width, large TOTAL rank does not matter. No guarantee that useful seed partition/decomposition exists or that arbitrary heuristic computes one.

Good comparator remains in product net choices, so min nonpaid U<=3 sum w_z I_z; restored actual full U<=this+p. Actual legal trim D<=2U (prior true cubic count argument), full row and W verification:

    D/N <= 24(2 sigma²/9+eta²/2) + 2p/N.

Choose fixed rational sigma,eta small enough and p<N epsilon/4 (or check explicit strict bound) to obtain deterministic exact-YES vs fixedgap-NO promise decision by verified legal candidate threshold. For fixed gap, C_epsilon^b poly, polynomial for b=O(log N), QP for b=O(log²N). For arbitrary exact decision, near candidate not enough; exact D0 always checked. Only measured certificates/width, no generic small b or NP inclusion.

## 3. Fixed analytic connected carrier: large global effective rank, small local rank

Let module j have materials R_i,C_i for i in Z/3; six actual rows

    S_i=(R_i,R_{i+1},C_i),
    U_i=(R_i,C_i,C_{i-1}).

All rows proper distinct and every material degree3 (R_i occurs S_i,S_{i-1},U_i; C_i occurs S_i,U_i,U_{i+1}). Module connected through S rows alone on all materials. Real homogeneous solutions (and GF2 homogeneous solutions with same signed formulas interpreted in field) have

    r_0+r_1+r_2=0,    c_i=r_{i-1}.

Proof: S equations give c_i=-r_i-r_{i+1}. Substitution in U_i yields minus (r_0+r_1+r_2)=0 independently of i. Thus homogeneous dimension two over both fields. Moreover left dependency vectors can prescribe U coefficients u_i arbitrarily with sum u_i=0: subtract S_i and S_{i-1} from U_i, then all three residuals equal minus sum r. Consequently evaluations of a left null vector on U_1,U_2 are arbitrary independent over either field.

Take t>=2 disjoint modules. For each adjacent j,j+1, swap the actual C_1 incidence of U_1 in j with the C_1 incidence of U_2 in j+1. Every internal module uses different socket rows U_1,U_2, distinct incidences even though same C_1 label. The physical cross rows remain proper, distinct (they retain a local R and other local C, and have one foreign material; no other row has same local R and local/foreign pair). Actual degrees preserved, all modules internally connected via unchanged S rows, all U rows retain at least two local materials, path of cross incidences connects all. N_0=6t.

For any homogeneous solution after swaps, original module's residual vector is supported only on its one/two used U sockets; values are signed differences of the interchanged C_1 coordinates. Dot with original left kernel whose values at those sockets independent: all these differences zero. Thus original module equations hold, common c_1=r_0 equal across all modules. Conversely original homogeneous module variables with shared r_0 satisfy swapped rows. Dimension d_R=d_GF2=t+1. The positive exact affine Boolean chart contains all assignment choices common R_0=1, other R_i=0, C_i=R_{i-1}, or common R_0=0 and one of R_1,R_2 selected in each module. Every physical row count one, all swaps preserve since C_1 common. In particular actual YES.

Select all S_i owners, anchor R_i, pair R_{i+1}--C_i. Every R_i connected to synthetic H once and has one child C_{i-1}; all selected ordinary edges disjoint. Forest has N_0 edges (2 per selected owner) spanning N_0+1 vertices, therefore maximum cardinality N_0/2. Every anchored branch size2, owned child subtree size1, fully balanced by the prior balancing inequality (also minimal sum of branch sizes squared since all size2 and N_0/2 anchors). No free components. Root space weights s=2. For every actual real homogeneous h, c_i=r_{i-1}; thus weighted root readout norm²=2 sum r_i²=||h||². This isometry means all d=t+1 nonzero singular values exactly1. Global effective spectral rank required by ANY sigma<1 tail certificate is d: rank<d projection has nonzero kernel intersection in d-dimensional root image, retaining its full norm. Not merely a large exact rank with small tail.

On this fixed selected forest, block roots by their actual module. Each block readout rank2; actual propagation paths contained one module; residual U rows involve at most adjacent module blocks because cross incidences only between adjacent modules. Scope graph is path, bag rank<=4. Can DP this labeled decomposition. Below is fully mechanical alternative using actual full normal signatures, independent of supplied module labeling or desired forest.

## 4. Exact-rank typed logarithmic-girth lift and mechanical local signature grouping

Use previously independently audited full-IID typed exact-rank fixedgap/loggirth lift on this connected proper square cubic base (C3 same-pool rank-up compensation theorem, earlier NAV entropy/repair theorem). Only existence of accepted exact GF2 rank lift and preservation of base incidence types used here. No gap transfer needed because base YES; repeated exact words survive all same-type switches. Let sheet count L in its proven polynomial range and N=N_0 L; final girth logarithmic under that theorem. No new lift generated. Since base real and GF2 nullities equal d, repeated real kernel directions give dimension >=d, actual GF2 rank N-d implies rational/real rank >=N-d (odd minor), hence real dimension exactly d and every real direction is repeated.

The actual S-owner selected forest lifts mechanically with stored types: each R copy occurs once as anchor of its base S_i row image and once as pair endpoint of preceding S row image; each C copy once ordinary pair endpoint. Type-preserving switches maintain these incidences. Every branch a root R and one child C, hence maximum and fully balanced as before. On repeated actual real kernel, weighted root map again isometry since total counts L times base. Global effective rank d=t+1 unchanged while N grows polynomially in t (previous sheet theorem). Thus this measured spectral method's global rank need not be polylog even in actual logarithmic-girth YES family.

For blind grouping, compute actual full rational kernel basis and each material's normal readout vector in it. No sheet or type labels required. By exact-rank repeat structure:
- Common normal h_0 of phase r_0 has multiplicity 2tL (R_0 and C_1 in each module).
- Other normals h_{1,j},h_{2,j} have multiplicity 2L each, with h_{1,j}+h_{2,j}+h_0=0. These 2t+1 normal vectors are all distinct and nonzero: in common r_0 and independent r_{1,j} parameters they are h_0, h_{1,j}, -h_0-h_{1,j}. Hence h_0 unique highest multiplicity for t>=2; each other actual normal v has unique mate -h_0-v. Pairing uses exact rational vector equality; no hidden model.

Mechanically verify these normal multiplicities, unique mate pairs and actual row scopes: every actual row contains precisely one h_0 material and two materials in one paired normal group. This follows base S/U phase triples and socket swaps only on common h_0, retained by every type-preserving lift switch. It can also be checked on any passing raw inventory, independently of theorem. Partition actual all-material reset seeds (w_z=1, no forest propagation needed) into one common-normal group and t pair-normal groups. Their full actual coordinate readout subspaces have respectively rank1 and rank2, obtainable by rational elimination, joint projection tail exactly0. Actual factor scopes contain common group and one pair group; star tree decomposition with bags of weighted rank at most3. Thus independent of total d, local spectral product net and true row factor DP are mechanically available. In fact this particular verified signature structure has a simpler exact physical answer: select all common-normal materials, then every row exact and weight N/3. This does not make local effective rank acquisition tautological on general inputs; it demonstrates strict separation of global and local rank methods on actual connected/logarithmic-girth carriers, not superiority to all prior signature algorithms.

If instead keeping the displayed lifted anchor forest and only actual root seeds, classify common roots by h_0 and other roots by normal pairs. Every root belongs exactly one such block, ranks<=1/2. Propagated C value depends on the two roots in its own base module (or common block); U row with cross C_1 may additionally depend on adjacent pair group. Actual dependency bags along module chain with common hub have rank<=5 (common1 + two adjacent local2), obtainable by verifying actual pair-group adjacency path (or treating the supplied verified forest). The all-material reset choice avoids needing that particular forest acquisition. No guarantee maximum parity oracle alone returns the useful displayed forest on arbitrary inputs.

This strict carrier is constructed algebraically, not a new sampled stock; the lift theorem is separately scoped. The generic method remains conditional on verified weighted tail and actual local factor width after chosen resets. No universal fixedgap solver or NP inclusion claimed.
