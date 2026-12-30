# Full odd owner-cycle chart: eliminate all hole phases, minimize projected owner charge, and halve actual legal defect on a certified class

2026-12-27, C4. This is a direct actual native primal construction. New relative to the previous owner-syndrome character/CE theorem: ALL original holes' parity equations are imposed before rounding; eliminate their component phases by exact linear algebra, and optimize the projected syndrome. Thus no enumeration of their 3^D0 exact-one profiles is necessary for this near backend. Because every physical row is odd, the physical absolute defect and required legal-weight trim are exactly controlled by the first moment of real selected weight. Conditional algorithm only, not universal NP inclusion.

## 1. Actual full odd chart and elimination

Use the actual conflict-free initial packing R of a proper cubic inventory, N=3m. Its weight is W0, and D0=N−3W0 is the actual number of uncovered rows (all other rows exactly one). U is the unselected material set. Construct the full actual U pair graph: each covered row has owner a in R and unselected pair b,c, giving one physical b-c edge labeled a. Include isolated U materials and parallel edges. Each owner labels precisely three actual rows.

Let q_a be the new owner retention bit. Exact oddness of every formerly covered row means

    z_b + z_c = 1 + q_a       over GF(2).

By the earlier actual owner cycle theorem, this holds iff Bq=B1 (B is the full fundamental-cycle versus physical owner matrix) and, in each actual connected component C, the U bits are recovered as

    z_v = t_C + ell_v(q),

with free root phase t_C and actual affine tree-path form ell_v. The original owner bits are q_a. All original true exact targets are in this chart, and every chart word has odd formerly covered rows. No assumption that they are all exact-one.

Now impose every ORIGINAL hole's parity (all its vertices are in U). Substituting the actual readouts gives a known binary affine system

    H_t t + H_q q = h.

There are D0 physical equations, with multiplicities handled by addition modulo two; for instance two hole vertices in one component cancel their common phase in that equation. The constants in ell_v are included in h.

Compute a row basis P of the left kernel of H_t by exact elimination. For each q satisfying the old Bq=B1, its phase system has a solution iff

    P H_q q = P h.

Necessity is multiplication by P; sufficiency is the finite-field annihilator characterization of the column image of H_t. Define the actual combined projected owner system

    C q = s,       C = stack(B, P H_q),       s = stack(B1, P h).

Dependent equations can be discarded with exact verification. This projected system is always feasible: the actual all-ones physical word is odd on every ternary row, with q=1 and z=1. It need not be legal, and this does not assert a true exact cover.

Fix pivot coordinates of H_t once. On every feasible q, Gaussian elimination gives a genuine affine phase section

    t = t0 + T q + K w,

where columns of K are a basis of ker H_t, and w is an arbitrary binary coordinate vector. The formula is valid on the projected affine q family (outside it, no guarantee needed). Therefore this parameterization represents EVERY actual fully odd word, not just a necessary outer hull. The phase law w can be chosen uniformly and independently of any genuine law on feasible q. All actual physical material readouts are now explicit affine GF(2) forms in (q,w). Verify all originally covered and hole equations by substitution.

## 2. Physical weight and exact legal trimming

Every physical row of a fully odd word has selected count 1 or 3. Write Q3 for the actual number of count-three rows and W for actual selected material count. Cubic incidence arithmetic gives

    3W = N + 2Q3,    W−m = 2Q3/3 >= 0.

Thus Q3 is an integer multiple of three, and W=m iff all rows are exactly one. The actual parity defect before any trimming is zero, possibly at illegal weight.

Delete exactly W−m selected materials (possible, and integer). Each deletion toggles parity in its three distinct physical rows, so the resulting weight-legal word has

    D_legal <= 3(W−m) = 2Q3.

This uses the B2 legal weight convention, W<=m, and D is the true even-parity row count. No assertion that this trimmed word is a conflict-free packing. All original row counts and final weight are checked.

If an actual packing is desired, instead repeatedly remove a selected material from an overfull row until no row is overfull. Total positive excess sum_r (count_r−1)_+ begins at 2Q3 and falls by at least one per deletion. At most 2Q3 deletions, hence final packing size at least m−4Q3/3 and actual uncovered-row count <=4Q3. This is a different, weaker guarantee; one cannot infer a strict repeated packing improvement from the legal parity-word halving below.

Crucially, on the full odd chart, minimizing the actual legal-trim upper bound 3W−N needs only the FIRST physical weight moment. No second-moment overweight surrogate or cubic absolute-defect character expectation is necessary.

## 3. Mechanical projected-syndrome owner acquisition and exact first-moment CE

Choose a minimum cardinality actual q satisfying Cq=s, or minimize any specified nonnegative integer owner weights. Rational weights can be scaled if the integer bit size is controlled. The previous exact owner-syndrome minimum-state and direct-sum methods apply to the NEW combined matrix C, not implicitly to B before holes. In particular, obtain fundamental column-matroid components by any exact independent column basis, decompose the attainable syndrome as its unique component sum, and solve each affine factor independently. No small rank inherited from B is assumed. Adding the actual hole equations may merge many factors and enlarge the measured parameter.

For each actual factor with rank r and nullity d, use exact min-cost syndrome DP in 2^r poly(N) time or enumerate its 2^d affine states, whichever is smaller. Min-cost counting DP (or listing all min states in a small nullity factor) gives the genuine uniform law over all its local minima. For a queried actual character (-1)^{a dot q}, exact signed minimum-state counts are available with one extra parity bit or signed accumulators. Prefix conditioning is exact: a proposed child must have feasible profiles at the original minimum cost. This can be verified by the same local optimizer; count only those attaining the original optimum. Because objective and syndrome factors are direct sums, the full minimum-state law is the product of these actual local laws. Conditional character expectations multiply across factors. Zero columns and constant factors are included, and all counts have O(N) bits (cost arithmetic polynomial in encoded weights).

Hence if b=max over actual components min(rank,nullity), a polynomial number of conditional character queries costs 2^b poly(N,input bit sizes). One may use the global rank or nullity backend instead when more favorable. This is a measured number, not a universal bound.

Independently choose the residual free phase vector w uniformly. For every actual material v, write its true readout as

    y_v = c_v + a_v dot q + d_v dot w       over GF(2).

Its expectation under any actual prefix of q and w follows from its single character: E y_v=(1−E[(-1)^y_v])/2. A nonzero unconditioned w character has expectation zero, and a fixed w character is explicitly evaluated. The q character expectation is precisely from the actual minimum-state law above. Thus E W is computable exactly by a sum of N true material expectations. Sequential conditional expectation fixes feasible q bits (or exact local block states) and then w bits, always taking a child with no larger expected W. Recover every actual physical bit, check all actual odd equations, then trim weight as in §2.

The result satisfies

    D_legal <= 3 E_initial W − N = 2 E_initial Q3,

with the right side exactly measured from the genuine initial law. Always compare the verified result with the old legal packing's D0 and retain the smaller actual defect. If the certified expectation is below the fixed target epsilon N, this gives a genuine near word; otherwise it may stall. It neither promises low rank nor low minimum owner charge, nor an exact NO result from failure to improve.

## 4. Rank-dependent actual row charges and a simple halving condition

For each actual row j (covered or hole), restrict its three physical readouts to the free phase w coordinates after all hole equations, giving a linear map of rank d_j. Because full odd parity holds, the sum of these three linear forms is zero, so d_j is 0, 1 or 2. For fixed feasible q, its three-bit projection under uniform w is uniform on an actual affine coset of size 2^{d_j}, all odd. Therefore the probability of the count-three tuple is exactly either zero (tuple absent) or 2^(−d_j). The phase rank d_j is fixed by the linear chart, independent of q. A formerly covered row with q_owner=0 cannot be count-three at all. For covered rows with q_owner=1 the rank is at most one: the owner is constant conditional on q, and the other two bits have the same phase coefficient.

It follows that the deterministic near bound from §3 is at most

    2 (sum_owners a q_a * sum_{three actual rows owned by a} 2^(−d_j)
       + sum_{actual holes j} 2^(−d_j))

when q has been acquired at these owner weights, or when the weighted sum is interpreted in expectation under the chosen genuine law. The owner weights are rational multiples of one half (scaled integer 3..6), so the same minimum-cost exact DP suffices. Every physical row occurs exactly once in this bound. It is conservative if some count-three tuple is absent; the actual first-moment evaluation can be sharper. In particular for minimum cardinality s_q=|q| and all hole phase ranks equal two, one has

    D_legal <= 6 s_q + D0/2.

If every covered row's phase rank is one, the first term improves to 3 s_q. No universal rank-two holes or small s_q.

There is a simple polynomial conditional halving regime with no large syndrome DP. Test q=0 in the actual projected syndrome (equivalently, both bipartite cut feasibility and hole phase feasibility). If feasible, the pair graph has the all-crossed cut. If every component has equally sized bipartition shores, every solution of the actual hole phase equations has weight

    W = |U|/2 = (N−W0)/2 = m + D0/6.

So direct Gaussian elimination and legal trim give D_legal<=D0/2. Unequal shores need not prevent this: if each component root phase is nonconstant under the residual affine w law, each U readout is uniformly balanced, implying E W=|U|/2; exact first-moment CE suffices. More generally the contribution from fixed phases can be computed explicitly, and free phases are balanced in expectation. For arbitrary q with every U component phase nonconstant, E W=|q|+|U|/2 and D_legal<=3|q|+D0/2. These conditions are checked on the actual chart, not assumed from high girth.

## 5. Strict genuine analytic control, with arbitrary large original hole count

For each positive integer k, start with the connected cubic prism graph consisting of two disjoint cycles of length 6k and a matching of 6k transverse rungs between corresponding cycle vertices. It has 12k vertices (to become physical holes) and 18k edges. The graph minus any one vertex is connected: one intact cycle remains, and each remaining vertex on the broken cycle is joined to its corresponding intact-cycle vertex by its own rung. There are no self-loops or parallel graph edges.

For every graph edge e, make two distinct actual U material labels, one assigned to each of its endpoints. In every graph vertex make one hole row containing the three U endpoint labels of its incident edges. Partition the cycle edges into groups of THREE, and separately the rungs into groups of THREE (4k and 2k groups respectively). For each of the total 6k groups make two distinct owner materials. For each of the group's three edges, add the two good rows consisting of its two U endpoint labels and, respectively, the two group owners.

The actual inventory is proper, row-distinct, and connected. A U label occurs in the two good rows of its own edge and its one actual endpoint hole. Each owner occurs in the three rows of its group. Every row contains three distinct materials, and no two triples coincide (the good rows differ by owner or edge, the hole rows have only U labels and distinct endpoint sets). The incidence graph is connected since each graph edge's endpoint labels are joined by good rows, each graph vertex joins incident endpoint labels, and all owners attach to these. There are 36k U materials and 12k owner materials, hence N=48k, with 36k good rows and 12k hole rows. N/3=16k. This is an ordinary genuine cubic inventory with repeated co-row U pairs; not a linear or high-girth base claim.

Take all owners as R. This is a verified legal packing of size 12k, D0=12k; it is also obtained by natural-ID greedy if owners are ordered first. It is maximal because each other material conflicts with an owner. The U pair graph consists of 18k disjoint two-vertex components, each with two parallel physical good edges. The q=0 chart removes all owners and chooses exactly one U endpoint per graph edge. It is feasible for ALL odd holes: choosing an endpoint on an edge changes the two endpoint hole parity equations, so the phase coefficient matrix is the ordinary vertex-edge graph incidence over GF(2). Its rank is number of vertices minus one by connectedness. Total desired parity is 12k modulo two, total physical endpoint selections 18k modulo two, both zero. The single compatibility condition is sufficient. Gaussian elimination gives a fully odd word.

Moreover each actual hole has phase-projection rank two: any pair of its incident edge coordinates can be toggled by a graph cycle through that pair, since the two other endpoints are joined by a path in the graph with the vertex removed. Such two-edge vectors span the even subspace of its three incident edges. The projection cannot have rank greater than two by its hole parity equation. Thus each of its four odd tuples has equal probability under the uniform affine phase law.

Every q=0 fully odd word actually has W=18k, Q3=3k, giving D_legal<=6k=D0/2 by deletion of exactly 2k selected labels. This is strict improvement in the verified legal parity defect bound for every k and an unbounded number of actual holes, without enumerating their exact-one profiles. This does not guarantee a strict conflict-free packing improvement, and the control does not measure a speed separation.

The same inventory is genuinely YES, not merely odd-feasible: retain the two owners of each rung group (4k owners), and put both endpoint bits of each rung edge zero. On each of the two cycle rings select the U endpoint label on each edge at its clockwise destination, so each actual hole has exactly one selected incoming cycle-edge endpoint. Remove all cycle-group owners. A rung good row has its owner retained and both U labels zero; a cycle good row has owner removed and exactly one U label selected. All actual rows are exactly one, and W=4k+12k=16k. This explicit target is an analytic correctness control, not input to the q=0 algorithm.

A conditional lift observation requires no rank or frequency assumption: in any verified typed finite lift of this base, the lifted owner labels form a genuine packing; each nonowner pair-graph component is a finite cover of a two-edge base cycle, hence an even alternating cycle with equal shores. The q=0 full odd base word and the exact target each repeat to genuine words in the lift. Thus the same polynomial halving test succeeds for the inherited verified packing (or a supplied ordering on which greedy selects those owners), irrespective of the lifted hole projection ranks. Counts scale by lift degree. This is not a claim to find the inherited packing after arbitrary blind relabeling, nor a new high-girth or gap-preserving lift theorem.

## 6. Boundary and provenance

Credit the preceding C4 actual owner-cycle syndrome, fundamental column-matroid direct-sum and character CE theorems. The new step uses exact elimination of ALL original hole phases to project the full odd chart onto owners, makes exact first-moment W sufficient by true cubic incidence arithmetic, and identifies a simple genuine halving class with unbounded physical hole count. It is an alternative to the earlier radius-one phase gauge and 3^D0 exact-one profile enumeration, not a general extension guaranteeing that the merged projected matrix is easy. No new N1836 run or optimization. The analytic prism construction is fixed and exact by inspection, with low girth. No universal exact algorithm, fixed-gap success, or NP containment.
