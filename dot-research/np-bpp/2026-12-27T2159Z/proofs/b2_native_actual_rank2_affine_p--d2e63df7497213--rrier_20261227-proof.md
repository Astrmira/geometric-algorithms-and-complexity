# Actual rank-two affine normal charts: productive pair-difference quotient acquisition, weighted paid basis, and strict non-observed pin carrier

## 1. Setup and distinction

A verified actual affine binary chart is parameterized by linear functionals on a finite GF(2) normal space V, plus fixed actual offsets. Every relevant physical row r has known truth function of its actual Boolean readouts, with homogeneous normal span W_r of rank at most2. Include rank0/1 cases. Rows already guaranteed true can be omitted from any structural objective. Let w_r≥0 be actual physical owner weights (unit for counts). A coordinate basis is a basis of the normal space such that a retained W_r is spanned by a subset of this basis; rank≤2 then permits exact truth table/2CNF. A normal pin is fixing a linear functional value on a direction z; fixing a subspace H of dimension h means enumerating its 2^h restrictions. The homogeneous quotient is V/H; affine offsets in this quotient are computed from the actual sign restriction and an actual linear section, never ignored.

The problem here is mechanically acquiring a useful *normal pin subspace* even when neither that subspace nor its coordinate basis is supplied. Earlier weighted rank-two normal incidence basis and coordinate obstruction theorems treat a fixed quotient; earlier coordinate-support multicover uses fixed basis coordinates. A genuine normal pin may be an unobserved line and improve the revealed coordinate geometry. The theorem below concerns only structural coordinate/paid row feasibility, not arbitrary prescribed values or true SAT complexity.

Define the finite actual ground
G={0} ∪ union_r (W_r\{0}).
Since dim W_r≤2, |G|≤1+3·#rows. The pair-difference set is
Z={a+b : a,b∈G, a≠b} ⊂V\{0}.
This is calculated directly by Gaussian coordinates, not hidden source identities.

## 2. Productive subspace reduction

For ANY subspace H⊂V define
H0=span(H∩Z).
Then H0⊂H, dim H0≤dim H, and H0 has a basis of at most dim H actual pair differences in Z.

For any a,b∈G, their images in V/H agree iff a+b∈H. If they agree and a≠b, their pair difference belongs to H∩Z⊂H0, so they also agree in V/H0. The converse holds by containment; the case a=b is automatic. In particular each observed normal is zero in one quotient iff zero in the other (0 included in G). Hence the complete zero/equality partition of actual ground is identical. For each row W_r, ALL its elements are in G, so the image sizes of W_r in the two quotients are identical, and rank(W_r mod H0)=rank(W_r mod H).

Now take any coordinate basis B for V/H (or an arbitrary basis for the incidence surrogate). Each basis vector b in the image of at least one actual W_r is itself the image of an element a_b of G. Choose one original representative a_b. The lifted images a_b+H0 are linearly independent in V/H0: any linear dependence would descend to one among distinct b∈B in V/H. Complete them to a full basis B0 of V/H0. For every row r, each original b∈B∩(W_r+H)/H has some representative a∈W_r⊂G. Its image agrees with that of a_b modulo H, hence also modulo H0. Thus the corresponding lifted B0 axis lies in (W_r+H0)/H0. Every captured basis axis is preserved, and actual ranks are equal. Consequently:

1. Every row coordinate under B after H is coordinate under B0 after H0. Any retained coordinate-compatible subset lifts simultaneously.
2. With weighted rank-two incidence deficit
C_H(B)=sum_r w_r (dim(W_r mod H)−|B∩(W_r mod H)|),
one has C_H0(B0)≤C_H(B).
3. With weighted physical structural paid count
R_H(B)=sum_{r not coordinate after H and B}w_r,
one has R_H0(B0)≤R_H(B).

This is an existence and acquisition equivalence for optimal structural rank-budget tradeoffs: whenever any H of rank≤k and basis meets a bound on R or C, some span of at most k actual pair differences meets that bound. Conversely every such span is a valid rank≤k normal pin. Importantly, the larger quotient V/H0 need not preserve every linear dependence of V/H outside actual zero/equality classes; this is why we lift independent captured axes via the surjection instead of claiming entire matroids isomorphic. New affine offsets are not claimed equal; only actual truth tables after their own pin restriction matter.

## 3. Deterministic conditional exact/paid algorithms

Enumerate all subsets of ≤k vectors in Z (or independent subsets only), work with their spans H. Deduplicate if desired. There are at most (1+|Z|)^k=N^{O(k)} for polynomial-size actual chart. For each quotient, choose a maximum weight basis with weight of each nonzero quotient ground line l equal to sum of w_r over actual row spaces whose image contains l. Complete by zero-weight directions if necessary. This standard greedy linear matroid basis maximizes captured incidence and exactly minimizes C_H. The earlier rank-two incidence bound follows per row: for rank1 or2, a noncoordinate row contributes between1 and2 to the rank-minus-captured deficit; coordinate contributes0. Thus R_H≤C_H≤2R_H.

Suppose there exists some rank≤k pin subspace H* and basis with actual weighted paid count ≤B*. Productive reduction gives an enumerated H0 with a coordinate basis paying ≤B*. Greedy incidence optimization on this H0 yields R≤C≤2B*. In particular B*=0 means genuine exact full coordinate recognition in at least one tested quotient. This does not require an exact minimum coordinate basis algorithm (minimum surrogate only); exact structural optimum for nonzero B* is not claimed. The candidate subspace theorem itself preserves exact structural optima, independent of how they are solved.

For any quotient chosen by this entirely structural rule, enumerate the 2^h actual pin signs (h≤k). For each retained physical row express its actual affine readouts in the ≤2 local axes; evaluate each local Boolean state and block every false state by its true complementary clause; solve exact 2SAT, verify all actual rows and reconstruct a word. If the original verified chart contains an exact target, one sign of EVERY quotient contains that target, hence its retained 2SAT is satisfiable. No assumption that all signs are feasible or pin offset values are structural. If no exact target in the chart, structural compatibility alone is not evidence of satisfiability. One may retain best actually verified result of all enumerated feasible branches; no sign failure proves original physical NO outside the exhaustive chart scope.

Runtime N^{O(k)}2^k·poly(N), deterministic (given actual input chart and ordinary Gaussian/linear-basis/2SAT algorithms). For k=O(log N) this is quasipolynomial; k constant polynomial. Conditional near dependence upon existence of a comparator subspace with small residual physical paid weight, not a generic such subspace theorem. For native odd ordinary cubic charts with unit physical weights and N divisible by3, an actually returned retained-row word is odd, with q3≤R≤2B*. The sharp legal removal theorem gives D≤4q3/3≤8B*/3 at legal W=N/3; count-one Q verified separately. Thus a useful conditional fixed-gap distinguisher follows if the YES chart acquisition and hidden comparator B* below the required gap are proven, and NO accepts no legal near word. Neither is assumed generically.

## 4. Explicit actual obstruction localization without 2^span branching

Take any verified actual row subset C whose local normal spaces cannot be simultaneous coordinate in V. Let G_C be its union of local spans plus0, Z_C=G_C+G_C\{0}. If a quotient H satisfies H∩Z_C=∅, then all local ground elements of C project collision-free and nonzero remain nonzero. Apply the lifting proof of §2 on THIS subset with H0=0: if quotient C were simultaneously coordinate it would be coordinate originally, contradiction. Hence every pin subspace that resolves this obstruction intersects the actual pair differences of the obstruction nontrivially. No need to branch over all 2^{dim(span C)} nonzero directions.

A coordinate recognition algorithm may return the whole set C or a smaller verified obstruction (forced line dependence, Rado demand deficit, etc.). In a structural search, at current quotient enumerate every nonzero pair difference from this actual C and branch by contracting it. For a hidden residual pin subspace H* of rank≤k, if a branch is still obstructed but C becomes coordinate after H*, there exists an enumerated z∈H*. That rank drops by exactly one in the next quotient. Thus depth at most k suffices; width O(|G_C|²), polynomial in actual rows even for high-dimensional obstructions. Actual lift of a quotient pair difference is the difference of original observed representatives, so pins have real readout semantics. Once entire coordinate recognition succeeds, enumerate all true pin signs for exact chart backfill, or keep signs along branches. In a combined exactly paid budget b of physical rows, one may additionally branch deleting one row of C: any feasible comparator either removes some such row or needs a resolving actual pair difference. This gives elementary N^{O(k+b)} conditional structural exact search with actual row budget, not a universal approximation algorithm. Weighted basis enumeration above is better when paid B* is large but k small.

## 5. Strict genuine proper OR3 carrier: unobserved pair-difference pin beats every single observed normal pin

Use path graph on four distinct vertices, edges 12,23,34 (or any connected graph with two vertex-disjoint designated edges). For each vertex i introduce physical source variables a_i^0,a_i^1. For each edge ij introduce c_ij^0,c_ij^1. The genuine proper signed OR3 stock has, for each actual edge ij and each eps,delta∈{0,1}, a four-clause parity quartet on the three DISTINCT variables
(a_i^eps,a_j^delta,c_ij^{eps+delta})
forbidding exactly the four odd parity states. Parity is even in every exact target. Add one further actual OR3 clause forbidding the even local state110 (the clause ¬a_i^eps ∨ ¬a_j^delta ∨ c_ij^{eps+delta}). Every support triple is distinct across choices and edges, all five signed clauses per triple distinct. The stock is connected, 14 actual variables and60 actual proper OR3 clauses. All-zero word is an exact YES. No claim exact5 balance or raw native cubic incidence here; it is an ordinary proper source chart with mechanically verifiable XOR quartets and true row truth.

The parity quartets enforce precisely
a_i^0=e_i,   a_i^1=e_i+h,
c_ij^0=e_i+e_j, c_ij^1=e_i+e_j+h
in the homogeneous normal chart over GF(2), with independent e_1,...,e_4,h. Indeed two equations for c^0 imply a_i^0+a_i^1=a_j^0+a_j^1; connectivity identifies every such difference h. All four equations then consistent and determine c variables; e_i,h free. This is blind recoverable from the actual parity quartets by Gaussian elimination (no physical labels assumed by the algorithm). The extra clause is nontrivial on its parity plane because state110 is reachable. Thus every live row has normal plane
W_ij^{eps,delta}=span(e_i+eps h,e_j+delta h).
Ground includes all nonzero elements of these planes, but not h: each such element has nonzero e support.

Pin h, an actual pair difference a_i^0+a_i^1 not itself an observed ground direction. Then all these planes become coordinate planes span(e_i,e_j). All actual retained predicates exact 2CNF under either pin sign, and the allzero target in sign0 certifies feasible.

In contrast, no single observed nonzero normal z∈G resolves the whole coordinate family. For an edge ij, its four planes force the four lines a_i^0,a_i^1,a_j^0,a_j^1 as pairwise plane intersections (hold one endpoint choice, vary the other). They are four distinct nonzero dependent lines, sum zero, and thus cannot all be basis axes. So this four-plane local family is a genuine structural obstruction. The block spans span(e_1,e_2,h) and span(e_3,e_4,h) for disjoint edges12,34 intersect exactly in span(h). Since z≠h, z lies outside at least one of these spans. Its quotient is injective on that entire block span, preserving all four-plane intersections and the dependent lines; that block remains obstructed. This proves strict advantage of actual pair-difference versus observed-normal-only rank1 structural acquisition. It is an easy actual YES control, not a lower bound on arbitrary SAT solvers, nor a claim the same obstruction persists for all noncoordinate semantic charts.

## 6. Scope

The productive pin theorem combines elementary quotient geometry (Hahn-Banach not needed), actual pair collisions, and linear-matroid basis optimization. It avoids exponential obstruction-span direction search and makes the normal pin rank k an honest mechanical structural parameter measured by a finite polynomial candidate set. It does not prove universal k=O(log N), small paid B*, generic chart acquisition, or NP inclusion. It improves conditional acquisition exactly where the structural comparator exists, including unobserved normal directions.