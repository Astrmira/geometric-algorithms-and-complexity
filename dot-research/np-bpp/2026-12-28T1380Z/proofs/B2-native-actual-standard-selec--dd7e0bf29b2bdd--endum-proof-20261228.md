# Joint affine contraction and weighted rank-two paid barrier on the actual standard five-occurrence selector stock

2026-12-28 C7. Strict additive method limitation joining two prior frozen results: standard connected positive OR3-5 selector/slack source with full canonical exact target GF2 affine hull, and optimal weighted rank-two normal component paid solver with short-sum affine contraction acquisition. Even arbitrary rank-k phase contraction with coefficient cancellation and arbitrary paid label deletion cannot make the measured paid cap small on this explicit easy-YES family when k logarithmic. NOT a statement about the Dec26 specific Petrank/B3 randomized reduction, generic high-girth instances, or solver hardness. No new raw.

## 1. Verify precise source chart, physical normal weights and disjoint blocks

Use the exact prior source: root labels A_i,B_i,C_i for i mod t, t>=5; positive OR3 clauses (A_i,B_(i+j),C_(i+2j)) for j=0,...,4. Every root appears in exactly five clauses, clauses proper distinct, connected. j=0 gives t disjoint triples. Force fresh F,G,H=0,P=1 by positive rows (F,G,P),(F,H,P),(G,H,P). Each root X has complement Xbar in row (X,Xbar,F). For each clause c=(X_1,X_2,X_3), private selectors h_1,h_2,h_3, slacks s_1,s_2,s_3, and rows (h_1,h_2,h_3), (h_j,Xbar_j,s_j) j=1,2,3. Exact h onehot chosen true literal and s_j=X_j−h_j, easy YES all roots1. After necessary force pins, the full logical odd affine chart with independent root and two selector coordinates per clause is

    Xbar=1+X,
    h_3=1+h_1+h_2,
    s_j=X_j+h_j    over GF2.

Logical phase dimension d=13t, source M=23t+3 actual logical owner rows. Prior proof verifies all exact targets affine-span this entire chart (all roots1 gives independent selector differences, then flip each root with selectors avoiding it). No further universally target-necessary phase-rank pin in it.

Physical 21x canonical split occurrence-cloud compiler as in that proof: actual proper distinct square cubic, connected; N=21M=483t+63. Canonical cloud private pair (1−X,0) per group (for any logical label X), all actual clones equal their phase, every exact target descends to logical exact; every logical exact has canonical physical exact completion. This chart is an existence-safe physical affine restriction, not assertion about full private split modes. Its physical selected weight is

    W=6M+sum_logical labels X d_X X,

where d_X original logical owner incidence degree, all occurrences counted. Thus actual signed net normal coefficients (w_l=2|c_l| in W=C+sum c_l chi_l) are obtained by grouping affine logical readouts with weights d_X, already accounting all physical clone/private cancellation. Nonzero normals here are exactly and distinctly:
* for each root/complement pair, e_X (one coordinate unit); root degree1, complement degree6 (complement row plus all five clause slack rows), opposite offset. Exact net weight |6−1|=5;
* per clause c private selector normals p_c,q_c,p_c+q_c, each selector degree2 (one onehot, one slack row), each exact net weight2;
* per clause c slack normals p_c+e_X1,q_c+e_X2,p_c+q_c+e_X3, each degree1, exact net weight1.

All listed normals distinct except deliberate root/complement alias already grouped: independent selector coordinates private per clause, distinct three root coordinates within clause, no root-only label equals selector-bearing label. Force labels and constant canonical private sides contribute only constants. Every listed normal is actual present via physical clones; no fictitious normal, auxiliary omitted objective label or guessed multiplicity. Total nonzero net mass 3t*5+5t*(3*2+3*1)=60t.

Partition independent coordinates into disjoint blocks:
* B_i, i in Z/tZ: three j=0 root coordinates A_i,B_i,C_i AND the two private selector coordinates of the j=0 clause on these roots. Dimension5.
* E_c for each clause with j>0: its two private selector coordinates, dimension2.

Every label of a j=0 clause and its three roots is supported wholly in B_i. Every other label either pure E_c (its selector) or external slack with support in E_c and one of its root blocks B_i. Root-only normal always pure B_i. No label touches two distinct E blocks, or two different B blocks. For each E_c let J(c) be the set of j=0 root module IDs of its three roots, at most three. Every B_i root appears in one j=0 clause and four other clauses, so at most12 distinct external clause blocks incident to B_i; this degree bound is conservative and not needed for the sharper count below.

## 2. Short contraction directions have small marked module support even if K is arbitrary

Let K be ANY linear normal contraction subspace of dimension k, with ANY fixed affine evaluation on K (possibly target-incompatible). Quotient pi maps labels to the current normal space /K; labels mapping zero become constants and equal quotient labels get actual signed coefficient aggregation with their phase-dependent +/- signs.

Define K_short as span of all nonzero elements of K that are sums of at most THREE distinct original nonzero labels. This is a subspace of K; choose a basis from its generating set, at most k such short generators. For each generator choose one actual representation by at most3 labels, and let T be union of coordinate blocks on which these basis GENERATOR VECTORS have nonzero coordinate projection. Every vector of K_short is supported only on blocks in T. Cancellations within a generator can only reduce this support.

Mark j=0 module B_i if either its coordinate block is in T or any E_c in T has i in J(c). Thus unmarked i has B_i outside T and no E_c in T that is incident to it. The following sharp counting uses the explicit source:
* a pure B_i label in any chosen short-generator representation can contribute at most the single mark i;
* a label pure E_c contributes at most the three marks J(c);
* a label supported on E_c and B_i is an external slack on an actual clause root with i in J(c); the combined possible marks are still J(c), at most3.

A generator's nonzero block support lies in union supports of its <=3 constituent labels. Consequently marks due to all its support blocks belong to union of those <=3 label mark-sets, <=9 module IDs. Union across <=k basis generators yields

    at most 9k j=0 modules marked.                              (1)

This bound is about actual possible SHORT relations in arbitrary K. No assumption that K itself spanned by sparse directions, nor that every direction in K has small support. Indeed dense K directions are allowed; they cannot cause the zero/collision events considered below unless they lie in K_short. For comparison the crude generic support count is <=6k blocks (each label touches <=2), maximum block interaction degree12, so at most78k blocks in the closed neighborhood. We use exact bipartite source count (1).

## 3. Every untouched module's nine actual labels survive with unchanged signed absolute weight

Fix an unmarked B_i and let l be any of its NINE local normal labels: three root normals, three selectors, three slacks. This is a nonzero pure B_i label.

First pi(l) cannot be zero. Otherwise l is a nonzero one-label sum in K and hence K_short, supported in T, whereas its B_i not in T.

Second pi(l) cannot equal pi(l') for any distinct original label l'. Otherwise h=l+l' is a nonzero two-label sum in K, hence supported in T. Projecting to blocks outside T forces l' to have identical nonzero component to l on B_i and zero on every other outside-T block. Explicit label support classification from §1 gives just two possibilities:
* l' pure B_i. Then h supported wholly on B_i outside T, impossible since nonzero.
* l' external slack supported on B_i and E_c, with i in J(c). Then its necessarily nonzero E_c component must lie in T (otherwise h supported outside T), but this marks i, contradiction.

No other actual label has nonzero component on B_i except the classified pure label or external slack. Thus l is unique in its quotient coset among ALL distinct actual original labels. Its quotient remains a nonzero label with exact coefficient differing only by its actual phase sign, so |c| and net weight w unchanged under ANY affine evaluation of K. In particular no outside coefficient cancellation, same-sign aggregation or disappearance can reduce its net weight. Different untouched modules' labels remain distinct in quotient; nothing double counted. This is stronger than simply injectivity on one local span.

## 4. Each untouched module forces at least three units of paid mass

Within B_i write the selector normals alpha=p, beta=q, gamma=p+q, three distinct root normals e_alpha,e_beta,e_gamma, and slack l_alpha=alpha+e_alpha, l_beta=beta+e_beta, l_gamma=gamma+e_gamma. The nine quotient labels remain distinct nonzero with weights: root5 each, selector2 each, slack1 each by §3.

Suppose a retained quotient bank's induced full binary matroid components all have rank<=2, and paid mass lost from this module is <3. With integer weights this is <=2, so all roots retained, and exactly the following possibilities:
1. All selectors retained, and at most two slacks omitted. Some slack l_sigma retained. The selector triangle {alpha,beta,gamma} remains a genuine rank2 circuit under quotient (three distinct nonzero, zero sum), and {sigma,e_sigma,l_sigma} remains another genuine triangle. They share sigma and have different other labels, hence connected union of five distinct nonzero labels of rank>=3. This violates rank2 component cap. (Equivalently their two plane spans cannot equal because a GF2 rank2 span has only three nonzero vectors.)
2. Exactly one selector omitted (cost2), no slack omitted. Let omitted be sigma and the other selectors tau,upsilon. Since sigma=tau+upsilon, the retained four labels
       {tau,upsilon,e_sigma,l_sigma}
   have zero sum. Under quotient all four distinct nonzero. Their relation is a genuine 4-circuit: no singleton/pair dependent by distinct nonzero, and if any proper triple summed zero then complementary singleton would be zero by full four-sum zero. Thus rank3 connected circuit persists regardless of other potentially dense quotient relations, again violates cap.

Both cases impossible. Therefore every untouched module loses at least3 units of exact net weight. This is tight as a purely local deletion: retain roots and selector triangle, drop all three slacks, then these local labels split as roots singletons plus selector rank2 triangle. We do not claim this local deletion simultaneously suffices for global chart.

Since distinct untouched modules' quotient labels cannot coincide with ANY original label, their paid losses disjoint. Together with (1), for any fixed phase of ANY dim-k contraction K, and any further objective-only deletion retaining rank<=2 induced components, the actual net paid mass satisfies

    p >= 3 max(0,t−9k).                                          (2)

Zero k yields p>=3t on the original canonical chart. The previous full-bank rank-only proof dim K>=t for exact retention remains a separate stronger zero-whole-bank obstruction in its narrower no-deletion formulation. Here arbitrary signed aggregation and deletion allowed; the derivation of (2) directly protects actual weights, not just normal rank.

## 5. Scope for the measured solver class

On this growing easy-YES source N=483t+63. Even k=O(log N) implies p/N>=3/483−o(1), despite arbitrary affine contraction acquisition (including the new O(N^{O(k)}) short-sum search) and exact weighted matroid parity optimization at each branch. Hence its sufficient small-paid condition p<delta N/3 cannot hold on these canonical phase charts for fixed delta<9/483 and large t. This is a lower on that particular omitted signed absolute-mass CERTIFICATE, not on actual output defect D; the underlying positive OR family has obvious exact root state. Optimized actual local minima, lower/upper menu bounds, alternative nonlinear witness elimination, other safe chart choices, or completely different algorithms may solve it. No general low-pay claim or universal lower.

All proof hypotheses are the explicit standard source and canonical actual compiler from §1. Does not identify the source with earlier Dec26 randomized fixed-gap reduction outputs. No accepted high-girth lift statement, no actual raw replay, and no claim about full noncanonical split chart or about NP hardness/QP generally.
