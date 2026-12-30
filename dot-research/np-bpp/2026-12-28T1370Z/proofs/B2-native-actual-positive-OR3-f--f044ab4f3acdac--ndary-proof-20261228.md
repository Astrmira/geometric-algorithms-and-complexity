# Standard OR3 selector-slack phase chart: full target affine hull and linear rank-contraction barrier

2026-12-28 C7. Explicit connected easy-YES positive 3SAT-5 family, with a standard positive exact-one selector/slack encoding and actual proper cubic occurrence-cloud compiler. This is a method barrier for necessary affine pins and low-rank full-normal contraction, not a solver lower bound, fixed-gap NO, or a statement about the earlier Dec26 Petrank/B3 randomized reduction. Its precise gadgets are not being identified with that inaccessible reduction. No new raw stock/run. Co-credit earlier actual source selector templates, occurrence clouds, and ternary-normal contraction theorem.

## 1. Fixed logical source and exact positive selector encoding

For integer t>=5, put index i in Z/tZ. Root variables A_i,B_i,C_i are all distinct (3t labels). Logical OR clauses are

    (A_i OR B_(i+j) OR C_(i+2j)),     i in Z/tZ, j=0,1,2,3,4.

All literals positive; each clause has three distinct roots of different types. Each root appears exactly five times: for each j the index shift is a bijection, even if t is even. Clauses distinct because fixed A_i fixes i and B_(i+j) distinguishes the five j. The j=0 clauses give t disjoint root triples. Incidence connected: j=0 links each A_i,B_i,C_i; j=1 links A_i to B_(i+1) and thereby adjacent triples cyclically. Easy YES, all roots1.

Compile to proper positive exact-one rows (three distinct material names per row, exact sum1 required). Use distinct shared fresh F,G,H,P and rows

    (F,G,P), (F,H,P), (G,H,P).

Exact binary solutions force F=G=H=0,P=1: subtract pair equations to obtain F=G=H, then 2F+P=1. For each root X, fresh complement Xbar and row (X,Xbar,F), so Xbar=1-X. For each OR clause c on roots X_1,X_2,X_3, introduce disjoint private selectors h_1,h_2,h_3 and slacks s_1,s_2,s_3 (each tied to c). Add rows

    (h_1,h_2,h_3),   (h_j,Xbar_j,s_j)  for j=1,2,3.

Exactly, h is onehot; h_j+s_j=X_j. Thus allowed h selects exactly one true root, and s_j=X_j-h_j is uniquely binary. Every nonzero root triple extends, allzero does not, independently per OR clause. No target selected by compiler.

All positive exact-one rows are proper distinct: private labels distinguish the selector/slack rows, complement labels distinguish complement rows, and the three force rows distinct. Every label used, and connected via F/complements and actual clause rows. Logical row count

    M=3+3t+4*(5t)=23t+3.

Root count3t, complements3t, force4, selectors/slacks30t, total36t+4 logical labels (nonuniform logical degrees allowed).

## 2. Exact odd chart and full target affine hull

Already impose the necessary exact force pins F=G=H=0,P=1 to eliminate their extraneous odd phase. Over GF2, each logical row sum is1. The remaining full odd chart is freely parameterized by

    root bits X (3t independent),
    h_1(c),h_2(c) (2 per clause, 10t independent).

All other bits are uniquely determined:

    Xbar=1+X;   h_3=1+h_1+h_2;   s_j=X_j+h_j.

Hence chart dimension d=13t. These identities hold on ALL odd assignments after force pins; conversely every parameter vector satisfies every actual logical odd row. In particular the complete target-covering chart is obtained mechanically from the explicit row equations with just those necessary force pins.

**Full target affine hull.** Consider exact targets with all roots1. Each clause selector is an arbitrary onehot triple, chosen independently. In its two independent coordinates (h_1,h_2), three possibilities (1,0),(0,1),(0,0) have full affine span GF2^2. Changing just one clause's selector between its states realizes two independent private differences with all roots and other selector coordinates fixed. Therefore the difference span of exact targets contains all 10t private selector coordinate directions.

For each root X, with all roots1 choose selectors of every clause containing X at a DIFFERENT root (possible since three roots distinct), all other clauses arbitrary. This is exact. Flip X to0, keeping every selector fixed. All selected roots remain1, so set slacks by the same exact formula; the resulting state is still exact. In the chart coordinates the difference is exactly the unit direction of X. Thus all 3t root coordinate directions are also in the difference span.

Therefore the affine hull over GF2 of ALL exact targets equals the ENTIRE d=13t chart. Every target-necessary affine equation is already an identity here; there is no further necessary phase rank-reducing pin, even if one can inspect the whole exact target set. This is after necessary force saturation. It does not exclude nonlinear necessary constraints, target-preserving existential canonicalization that discards some targets, choice of actual branches, or an easy direct solution.

**No affine selector section preserving every SAT root state.** For one clause fix all roots outside its triple to1. Every nonzero local triple extends a SAT root assignment: at most two root variables are0 globally, and every clause has three distinct roots. Suppose an affine GF2 map from all root coordinates to selector h always chose one true literal on every SAT root assignment. Restrict to this local triple L. It gives h(L)=T L+a; at singleton L=e_i the only allowed h=e_i, hence column T_i=e_i+a. At doubleton L=e_i+e_j it gives h=e_i+e_j+a; to be one of e_i,e_j requires a in {e_i,e_j}. Intersect the three such two-element sets: empty. Contradiction. Thus no single affine section of the selector function covers ALL SAT root states. In particular a witness elimination preserving all possible root states is intrinsically nonlinear here. This is not a statement that no affine subchart containing at least one exact target exists (there is an explicit solution).

## 3. Full-normal quotient rank obstruction

Use the complete bank of distinct nonzero actual readout normals in the above GF2 chart (including zero-weight normals if later minimizing signed objective). Offsets do not affect the bank. Each root/complement has unit normal e_X. Clause c has private independent selector normals p,q, with third p+q; its three slacks have normals p+e_X1,q+e_X2,p+q+e_X3. Shared force labels have zero normal and can be dropped. Thus the bank contains the actual triangle circuit

    {p,q,p+q}

and the three further actual triangle circuits

    {p,e_X1,p+e_X1},
    {q,e_X2,q+e_X2},
    {p+q,e_X3,p+q+e_X3}.

The four triangles are genuine circuits (distinct nonzero vectors with zero sum), and each of the latter three intersects the first. The first plus first extra triangle has rank3; adding the second extra gives rank4; adding third gives rank5. This follows from distinct root coordinate directions independent of private p,q. In each case the union is connected by overlapping circuits, so all its normals belong to one matroid direct-sum component of at least that rank.

Select the t clauses with j=0, whose root triples disjoint. Their private selector coordinates also disjoint globally. For each r in {2,3,4}, form one connected rank(r+1) witness per selected clause by the first triangle and r-1 of the subsequent triangles. Witness spans are in direct sum across the t clauses.

Let K be ANY subspace of phase normals to contract (pin all its evaluations, with arbitrary phase choices). Form the quotient bank in the normal vector space /K, dropping zero labels and deduplicating equal labels. Suppose its full matroid direct-sum components have ranks <=r. Then K must intersect each witness span nontrivially. Indeed if intersection zero, quotient is injective on that span; its actual witness labels remain distinct nonzero, all its triangle circuits remain triangles, and their chain remains connected of rank r+1. Deduplication with outside labels cannot delete a witness normal from the distinct quotient bank. Contradiction.

Select one nonzero vector of K in each disjoint witness span. These t vectors independent. Therefore

    dim K >= t = d/13 = (M-3)/23

for every contraction to component ranks <=2, <=3, OR <=4. This is a representation-specific obstruction to the earlier measured rank-k normal contraction solver. It survives every universally target-necessary affine pin because the target affine hull already equals the full chart. No generic smaller rank guaranteed by bounded root occurrence, connectedness, easy YES, or force pin saturation. It is not an obstruction to arbitrary nonlinear elimination, objective-aware deletion/cancellation, or direct OR3 source solving. In particular the all-positive original root OR family is trivial YES.

For clarity, eliminating selectors pointwise is not global affine contraction: for fixed root bits, choose a onehot selector on a true root if possible, else any onehot. In the odd bank this yields minimum bad selector/slack rows equal to the unsatisfied-OR indicator: if some true root, choose its selector and every row exact; if no true root, odd selector has one or three selected, and each selected selector yields bad count3 in its slack row, so at least one bad; choosing a singleton gives exactly one. The eliminated root-only objective retains clause interaction even though root unit normals are independent. Thus nonlinear witness recourse changes the objective representation and does not contradict the full-bank contraction lower.

## 4. Actual physical proper cubic compiler and precise scope

Use the earlier exact 21x positive occurrence-cloud compiler; recap literally to verify the actual construction. For each logical label X of occurrence degree d_X>=1 index its occurrences i cyclically modulo d_X. Use three distinct clone materials X_(i,j), j=0,1,2, for each occurrence. Create group nodes A_i and B_i, each with its own disjoint two fresh private materials. For each clone X_(i,j), use one internal row consisting of it and the private pair at A_i, and one internal row consisting of it and the private pair at B_(i+j mod d_X). Each group has exactly three distinct clones even if indices collide mod d_X (j identifies them). Three payload copies of each logical row, copy j using its three occurrence clones of index j.

Every actual clone belongs to exactly two internal rows and one payload row, each private split material to exactly three internal rows. All actual rows proper and distinct: different groups have disjoint nonempty pairs, rows within group have distinct clones, payload rows consist only of clones and their actual occurrence-copy IDs differ. Group overlap connected for each X (A_i and B_i connected via j=0, A_i and B_(i+1) via j=1, including d_X=1). Physical incidence connected from connected logical incidence. Total logical occurrences 3M; clones9M, private pairs per occurrence two (4 private materials), thus12M private materials. Internal rows18M, payload3M. Hence actual square proper cubic

    N=21M=483t+63

materials and rows, divisible3. No high-girth assertion (clouds generally have short cycles).

On any physical odd assignment the three clones in each group have equal phase because they share the same private pair parity. Group overlap forces all clones of X share phase, and payload rows force exact logical odd equations. Conversely any logical odd phase admits affine canonical physical completion: private pair (1-X,0) at each group. It satisfies each internal row exactly (odd parity minimum selected count), and payload copies preserve logical row counts. Every physical exact projects to logical exact; every logical exact has canonical exact physical completion. Other split choices exist; we use this canonical target-covering affine chart, not assert full physical affine space equal to it. The canonical chart retains actual readouts for every logical label via clones, so the full-normal witnesses above are physically present. Extra private canonical readouts have zero or the same normal. Thus the linear lower dim K >= t = (N-63)/483 holds on this exact existence-safe canonical physical chart, after necessary force pins, while the affine hull of canonical exact targets is full. There is no raw parser, hidden rank theorem, or positive-gap NO claimed.

The earlier Dec26 specified randomized fixed-gap reduction via Petrank/B3 had different archived construction identifiers. Its exact gadget chart and lifting relation are not analyzed here. No inference that the above linear rank lower applies to those specific reduction outputs, or to arbitrary native high-girth instances. This standard selector encoding only provides a rigorously delimited method boundary, not a hardness reduction or an answer to the general solver problem.
