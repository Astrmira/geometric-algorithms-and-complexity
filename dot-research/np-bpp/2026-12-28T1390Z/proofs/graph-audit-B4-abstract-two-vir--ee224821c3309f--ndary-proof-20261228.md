# Signed-state circulation for two-virtual-character positive cancellation cones

2026-12-28. Graph/B4. Exact pure finite-dimensional special case of B4's general virtual-coefficient cancellation cone and pricing. It gives a graph-theoretic primal witness as well as the previous signed interval dual extension. No new actual stock or arbitrary high-rank guarantee.

## 1. Measured coefficient premise and signed-state graph

Consider a finite explicit indicator bank with existing-coordinate coefficient columns A_j and new virtual-coordinate columns V_j. Given a fixed rational existing moment vector y, define cost a_j=y^T A_j. We seek extension z satisfying a_j+V_j^T z>=0 for all j; equivalently by exact Farkas, no nonnegative cancellation lambda with V lambda=0 and sum a_j lambda_j<0. This is the general prior theorem.

Assume EVERY nonzero V_j has at most TWO nonzero coordinates, and if two, their absolute magnitudes agree. Write c_j>0 for that magnitude and rescale t_j=c_j lambda_j, a'_j=a_j/c_j. Its one or two incidences now have signs +/-1. Zero-virtual-support atoms can be tested directly: a_j<0 is already a violated existing-coordinate inequality with no virtual variables; otherwise ignore those atoms for extension feasibility.

Make a directed graph with two distinct states (u,+),(u,-) per new virtual coordinate u, plus one ground node G. Every original atom index is retained as an arc ownership ID, even if arcs are parallel. For an atom j with signs sigma at u and tau at v (u and v distinct), add the two arcs

    (u,-sigma) -> (v,tau),
    (v,-tau) -> (u,sigma),

both of rational cost a'_j. For unary support sign sigma at u, the two arcs are

    G -> (u,sigma),
    (u,-sigma) -> G,

again both cost a'_j. Ground is a single node, with no required original virtual coefficient. This handles arbitrary mixed signs and unary columns exactly.

The following circulation correspondence is exact:
* Project a nonnegative directed circulation by setting t_j to the sum of the two arc flows owned by j. At virtual u, total signed incident t equals (incoming flow at (u,+) - outgoing flow at (u,+)) plus (outgoing flow at (u,-) - incoming flow at (u,-)), hence zero. This identity follows directly because sign + incidences enter state + or leave state -, while sign - incidences enter state - or leave state +. Thus lambda_j=t_j/c_j cancels every virtual coefficient.
* Conversely take any balanced nonnegative t. Put t_j/2 on BOTH arcs of each j. At state (u,+), incoming flow is half the total positive incidences, outgoing half the negative incidences, equal by balance; reversed for state (u,-). At ground each unary atom contributes equal entering/leaving half-flow. So this is a circulation. The objective sum_j a'_j t_j equals total arc cost under both maps.

Therefore a strictly negative positive virtual cancellation exists iff a negative-cost directed cycle exists (a nonnegative circulation is a sum of directed cycle flows, obtained by repeatedly following positive arcs until a cycle and subtracting its minimum positive flow). Use ordinary exact rational Bellman-Ford negative-cycle detection, with a zero-edge supersource for all vertices. A negative simple cycle gives an explicit nonnegative original multiplier vector lambda_j=count_j/c_j, where count_j is number of its arcs owned by j; directly verify virtual cancellation and strictly negative existing expectation. No LP needed for pricing this measured special case, no claim about how many cuts are needed or about alternate feasible existing duals.

If no negative cycles exist, rational shortest-path potentials d satisfy d(dest)-d(src)<=a'_j on every arc. Average the two arc inequalities of a two-support atom. With

    z_u = -(d(u,+)-d(u,-))/2,

their average is -sigma z_u-tau z_v<=a'_j, precisely the required original inequality after multiplying by c_j. For a unary atom the two ground inequalities average to -sigma z_u<=a'_j (ground potential cancels). Thus the potentials construct an exact rational extension, not just a yes/no test. All arithmetic has polynomial bit length because shortest simple paths have polynomial edge count and the rational cost encoding is explicit. Verify all original coefficient inequalities after reconstruction.

This applies, for example, to the prior selected five-of-seven rank-three panels when the new virtual coordinates are their two missing labels, including subspace indicators; each phase indicator has equal-magnitude character coefficients and at most two new labels. It remains true with repeated missing-label ownership, and prior virtual labels counted as existing coordinates as appropriate. It does NOT automatically apply to four-of-seven panels introducing three new labels, or higher-rank atoms with more missing labels.

## 2. Exact primitive-ray structure

Remove the zero-support columns for the following statement (each by itself is a trivial isolated positive ray). Consider support-minimal nonzero t>=0 in the signed cancellation system. Its restricted signed kernel is one-dimensional by the earlier positive-kernel extreme-ray theorem. Lift t into the circulation above, decompose into simple directed cycles, and choose any positive-weight cycle of that decomposition. Its projected count vector is nonzero and supported inside supp(t). By support-minimality it has exactly that support and is proportional to t. Each original atom owns only two distinct arcs, so a simple cycle's projected integer counts are in {0,1,2}. Dividing by their gcd shows every support-minimal scaled ray admits primitive positive coordinates in {1,2}. This argument also holds with the ground vertex and parallel arc IDs. Exact original lambda_j is t_j/c_j, so the claim is about the rescaled signed incidence coefficients, not arbitrary original rational magnitudes.

The value two is genuinely needed. Take four independent virtual labels A,B,C,D and five signed columns

    (+A,+B), (+A,-B), (-A,+D), (-D,+C), (-D,-C).

Balance at B and C equates the respective paired column coefficients, balance at A and D equates the bridge coefficient to twice each pair coefficient. The unique positive primitive ray is (1,1,2,1,1). Realize each column as the corresponding phase indicator on its independent rank-two pair of virtual labels, with the pair-sum label in the existing dictionary. All such atom coefficients have common magnitude 1/4; the independent pair evaluations choose the desired signs. An extra existing triple-sum label may be included if an ambient spanning existing dictionary is desired. This is an abstract character bank, not a native physical inventory.

## 3. Sharp obstruction at three virtual coefficients

For n>=4 variables t_1,...,t_n, form the n-1 integer signed balance equations

    t_1-t_2=0,
    t_(i+2)-t_(i+1)-t_i=0, i=1,...,n-2.

Each column has at most three nonzero signs +/-1 (boundary columns may have fewer), and the unique nonnegative nonzero direction is the Fibonacci sequence starting (1,1). Indeed recurrence plus one initial equality fixes all coordinates from t_1, so the rational kernel has dimension one. Its primitive positive ray has exponentially growing coordinates, since every two recurrence steps at least double the earlier positive value. Hence the {1,2} bound and any uniform constant bound fail already for three equal-magnitude virtual incidences per atom.

This obstruction is literally realizable in a pure finite indicator bank. Take one independent virtual normal e_r for each recurrence row. For column j let S_j be its nonzero row support, and choose a full phase indicator on U_j=span{e_r:r in S_j}, with the evaluation on each independent basis vector chosen to match the recurrence sign. Declare all sums of at least two basis vectors within any U_j as existing coordinates, together with constant zero label. None equals a virtual singleton, since these e_r are independent. Thus the only new virtual positions of this chosen atom are exactly its independent singleton labels, with coefficient signs from the recurrence and common magnitude c_j=2^(-|S_j|). Scaling t_j=c_j lambda_j gives exactly the signed recurrence matrix. Full phase partitions may also be present; the selected support still has no smaller nonnegative nonzero cancellation subset, so its extreme-ray property is unaffected by the presence of outside columns. The existing-coordinate vectors may span the whole virtual ambient space, but no additional physical interpretation is needed.

This is an ansatz boundary for the signed-state graph and primitive-ray result, not a lower bound on general rational LP or any algorithm. General support-three cancellation is still covered by the prior exact Farkas/LP theorem. No assertion of an actual physical chart with this recurrence is made.

Credit: B4 prior positive virtual cancellation cone, general exact rational pricing and shared-label octagonal feasibility; Graph signed-state circulation/interpolation, primitive-ray classification and explicit sharp abstract controls. Parent confirmed the two-support theorem and support-three boundary as distinct.
