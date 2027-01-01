# Arbitrary weighted two-color macro substitutions preserve full capacity packing

**Status: proved.** This is a closure theorem for arbitrary-arity genuine tropical macro permutations with no pair omitting one fixed role, with arbitrary actual child stocks. It proves a stronger capacity-region volume inequality even for children not already known to admit a packing. In particular when each child does admit the full packing, their actual substitution does too. This extends the proved binary/ternary two-way hierarchy and the one-way chain extension, but not arbitrary three-color macro templates.

## 1. Setup and full capacity region

For any nonempty pair-generic tropical stock X, use inflated capacities G_X(E) for forbidden role set E, g_X=G_X(∅), and pure-role widths w_r(X)=G_X({0,1,2} minus {r}). Its positive integer capacity region is the true order ideal
    F_X={p∈Z_{≥1}³:
         p_r≤w_r(X), p_s+p_t≤G_X({r}) for each role r,
         p_0+p_1+p_2≤g_X }.
A full capacity packing means a downset of |X| points inside F_X. Equivalently |X|≤|F_X|: a finite downset has an order ideal of every cardinality between zero and its own (take an initial segment of any linear extension). This only concerns cardinality, not a pointwise mapping reflecting all original class comparisons. All actual GP stocks with true triangular hull and exactly three copoints at each interior root admit the normalized tropical representation; every finite pair-generic tropical stock also has an actual exact-class rational GP realization.

Fix role i. Let the macro tropical stock consist of any number of roots, with the property that no macro pair has omitted role i, i.e. one direction of every pair has class i. By strict transitivity the class-i direction is then a total order. In the normalized chart with i=0, this says both a and c=a−b strictly increase along this macro order; the b sequence can be arbitrary, with no requirement of separability, hierarchy, or small number of roots. Other choices of i are obtained by permuting coordinates.

Substitute an arbitrary nonempty actual tropical child X_v for every macro root v: make all children sufficiently small relative to strict macro-coordinate comparisons, equivalently scale macro vectors and add normalized local vectors. All pair classes between distinct children are exactly the two directed classes of the corresponding macro pair, while classes within children are preserved. This is a true pair-generic tropical realization and hence physically realizable. Let P be the resulting stock.

**Theorem:**
    |F_P| ≥ Σ_v |F_(X_v)|.
Consequently if every child admits a full capacity packing, so does P, and in particular |P|≤binom(g_P,3).

## 2. Exact two-role surrogate for every slice of a child capacity region

Use i as the slice coordinate and j,k for the other roles. Fix integer x≥1. The x slice of F_X has the form
    T={ (p_j,p_k)∈Z_{≥1}²:
          p_j≤u, p_k≤v, p_j+p_k≤m },
where
    u=min(w_j(X), G_X({k})−x),
    v=min(w_k(X), G_X({j})−x),
    m=min(G_X({i}), g_X−x).
If x>w_i(X), or u<1, v<1 or m<2, the slice is empty. Otherwise normalize the redundant bounds by replacing u with min(u,m−1), v with min(v,m−1), and then m with min(m,u+v). This preserves the exact region and yields positive integers
    max(u,v)+1≤m≤u+v.
Indeed after clipping, m≥u+1,v+1 and u+v≥u+1,v+1, so the last clipping preserves both lower inequalities.

For every such triple u,v,m, there exists a genuine total class-i chain whose pure role-j width is u, role-k width v, two-role capacity G({i}) is m, and size exactly |T|. For clarity relabel i=0,j=1,k=2. Take u blocks ordered in increasing b. Block h=1,...,u has size
    L_h=min(v,m−u+h−1).
Inside a block a decreases as b increases; across blocks both a and c increase, ensured by sufficiently large a gaps. Thus a and c both increase in increasing-a order of the stock, so it is a total class0 chain (no omitted0 pairs). Within each block role2 is the omitted role; between blocks role1 is the omitted role. Lengths L_h are positive and nondecreasing, the first is m−u≤v, and the last is v. Hence pure role1 width is u, pure role2 width v. At any separating b threshold for roles2≤B≤role1 in block h, the role2 prefix chain has at most L_h elements, the role1 suffix chain at most u−h+1, so joint capacity≤m. A threshold between blocks gives an even smaller or equal bound. At the last-in-b root of the first block one may take its full decreasing chain for role2 and the shared last root plus one root of every later block for role1, obtaining L_1+u=m. The size is Σ_h min(v,m−u+h−1)=Σ_(p_j=1..u)min(v,m−p_j)=|T|. This proves the surrogate existence exactly, including all boundary parameter triples and u=v=1.

Consequently each nonempty child slice at x has a surrogate two-role chain Y_v with widths u_v,v_v and pair capacity m_v from its normalized slice parameters. It satisfies all the bounds
    u_v≤w_j(X_v),    u_v+x≤G_(X_v)({k}),
    v_v≤w_k(X_v),    v_v+x≤G_(X_v)({j}),
    m_v≤G_(X_v)({i}), m_v+x≤g_(X_v).
These are capacity inequalities, not promises that the child has any specific prescribed joint count vector. The proof below uses only the maxima, which avoids this potential pitfall.

## 3. Substitute the surrogates and compare their capacity maxima

For this fixed x discard the children with empty slices. Replace every remaining macro root by its genuine total class-i surrogate Y_v, preserving the uniform directed macro pair classes by scaling and translation. Call the actual resulting stock Q_x. It is itself a total class-i chain: that holds within each surrogate, and across distinct macro roots the class-i directed total order remains uniform. Its size is Σ_v |F_(X_v)∩{p_i=x}|.

We compare the two pure widths and pair capacity of Q_x to the effective (possibly redundant) bounds of the x slice of F_P. All lifting below uses actual role-copy cliques and the uniform macro relations.

First any role-j clique in Q_x projects to a set of occupied macro children with every pair omitting j. In the total class-i order, each earlier child sees each later in class i, and each later sees the earlier in class k. Its number of copies from child v is at most u_v. Choosing pure role-j copies in the actual children therefore lifts to a clique in P, proving
    w_j(Q_x)≤w_j(P).
There is the stronger comparison with the external-k capacity. Choose an optimal such pure role-j clique and its last occupied child v in the class-i total order. Replace its at most u_v role-j representatives by an optimal actual clique of X_v with class k excluded. This clique has size G_(X_v)({k})≥u_v+x and uses only roles i,j. All earlier occupied children still use pure role-j cliques. Across children, earlier copies see the last in class i and are role j, so remain allowed; all copies in the last child see earlier children in class k, which is explicitly excluded. In particular we have not assumed it contains exactly x role-i copies, only that its total size is at least the replaced contribution plus x. This gives
    w_j(Q_x)+x ≤ G_P({k}).
If the clique occupies only one child the same inequality is direct, and if Q_x is empty there is no slice contribution to prove. Completely symmetrically
    w_k(Q_x)≤w_k(P),    w_k(Q_x)+x≤G_P({j}),
using the last child in a pure role-k macro chain, whose reciprocal class towards earlier children is j.

Now take any maximal two-role clique of Q_x with role i forbidden. At every child its selected roles form an ordinary clique under the forbidden roles induced by all other occupied macro children. Since the remaining role set is either {j,k}, {j}, {k}, or empty, each child's optimum is controlled exactly by its surrogate pair capacity or pure widths (or zero). All of these capacities are no larger than the corresponding actual child capacities. Independently lift each occupied child's selected contribution within the actual child under these same forbidden roles, with at least the same number of copies. The uniform macro cross classes ensure their union is valid. Thus
    G_(Q_x)({i})≤G_P({i}).

For the stronger total comparison, if this clique occupies only one child v, then g_P≥g_(X_v)≥m_v+x≥its size+x. Otherwise consider its last occupied child v. Every earlier occupied child sees v in class i, and v sees each such earlier child in one of j,k. Since role i is externally forbidden in the surrogate clique and the last child contributes a nonempty role set, those reciprocal classes must all coincide, say at s∈{j,k}; otherwise both available roles would be blocked. The last child therefore contributes only the other role r, with at most its surrogate pure width. In the lift, leave all earlier children under their ordinary two-role restrictions exactly as before, and replace this last child's contribution by an optimal actual clique in X_v under only the excluded role s. Its size is at least that replaced pure width plus x by one of the slice bounds. It uses only roles i,r, so is compatible with every earlier child: v sees all those children in excluded class s, whereas their selected roles j,k avoid class i as viewed towards v. Adding more copies at the same already occupied macro child does not change any earlier child's set of externally forbidden classes. Thus
    G_(Q_x)({i})+x≤g_P.
This proves the full set of comparisons without presuming either simultaneous role-count attainment or a specific shape of the selected actual child cliques.

Finally any nonempty child slice has x≤w_i(X_v)≤w_i(P), so the resulting parent slice itself is within the pure width limit.

## 4. Sum the exact slice counts

Apply the exact two-role reverse-end rank injection to the total class-i stock Q_x. Its size is at most the number of positive pairs whose coordinates are bounded by its two pure widths and whose sum is bounded by G_(Q_x)({i}). By §3 those pairs lie in the x slice of F_P: all three width and pair constraints and the full sum constraint hold. Therefore
    Σ_v | F_(X_v)∩{p_i=x} | ≤ |F_P∩{p_i=x}|.
Summing over all positive integer x (only finitely many nonempty slices) proves |F_P|≥Σ_v|F_(X_v)|. If each child has |X_v|≤|F_(X_v)|, then
    |P|=Σ_v|X_v|≤Σ_v|F_(X_v)|≤|F_P|.
Since F_P is a true downset, choose any initial order-ideal segment of its own size |P|, giving the full packing. No assumption about transferring each old child's labeled grid coordinates is necessary. This is a rigorous induction-ready closure operation.

## 5. Strict extension beyond bounded-two-way-arity hierarchies

An arbitrary class-i macro order can be a simple permutation of arbitrary size, not only a binary/ternary common-interval decomposition. Already take i=0, increasing a order, b ranks (2,4,1,3), and a gaps large enough to make c increasing. This permutation has no common proper interval of sizes two or three in a and b order (check the consecutive block position sets). Substitute a nontrivial child into every macro root. Because the projected a- and b-orders of the four children are separated blocks with these orders, a proper two-way module spanning more than one child would project to a common macro interval, hence would have to touch all four. But spanning all four in the a-order includes all points of the two interior children, which are respectively the largest- and smallest-b children. Then the b interval covers every point, contradicting propriety. Here the earlier exact common-interval characterization of true two-way modules is used; equivalently it follows by direct coordinate-order comparison. Thus every proper two-way module is confined to one child and no top-level partition into fewer than four proper two-way modules can cover this stock. The closure theorem handles this macro without replacing it by a binary or ternary decomposition.

For a concrete exact controlled 32-root example, let each of those four macro roots receive a balanced 2×2×2 three-level child with all three omitted types. Each child is already full packed. The parent capacity table is
    [10,8,6,4,6,4,2,0],
the sum of the four capacity-region volumes is 32 and the parent region volume is also exactly 32. Thus the new volume inequality can be tight in a genuine weighted prime-macro family. The theorem also gives the full packing for the prior one-way directed-chain graft when the R module is compressed to one macro root (it is a two-way module because L→R is constant and R is one-way). The remaining macro roots form a total class-i chain of singletons. This strengthens the earlier cardinality-only extension into an induction-ready full packing.

## 6. Independent exact controls

Run node check.js and compare control.json. The checker constructs 441 actual macro substitutions using arbitrary permutations of up to nine macro roots and arbitrary pair-generic integer children up to nine roots, plus the explicit weighted prime example. It compares direct physical threshold capacities with an independent exact occupied-macro-child subset recurrence (3,528 entries), checks the slice normalization and all four parent-effective inequalities for 1,342 nonempty or empty comparison slices (5,368 assertions), and verifies total volume superadditivity on 12,080 real inner roots across these stocks. For 79 slices it additionally builds the true surrogate permutation children and the substituted surrogate physical stock explicitly, replaying the pure-width and pair-capacity comparisons directly. Eight volume inequalities attain equality. The proof gives all-parameter closure, not finite extrapolation.

For arbitrary genuine three-color macro templates no fixed role need be absent; then the active-slice surrogate macro need not itself be a total class-i chain, so this argument cannot be mechanically applied. The unrestricted triangular-hull simplex occupancy conjecture remains open. One possible further direction is to stagger child slices by omitted-i weighted chain offsets so same-level active macros are total-i, but the accumulated offsets must then be paid in both cross-role capacities; the proof above only pays a common local x. No such global staggering theorem is claimed here.
