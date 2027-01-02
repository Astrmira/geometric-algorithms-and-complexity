
# Full beta rows: two orders, finite local signs, interval H-transfer

This packet concerns the necessary six-chain structure of an original common-(1,1,2) stock, A=a=3, K=b+2. It provides actual row geometry and a finite alphabet for later transfer arguments. It does not establish the general target W=6b-5. It uses the original two-sided inversion rank separator and weighted frame packet, with their original live labels (i,j), alpha, beta, not ranks recomputed in a deleted substock.

## 1. Exactly two possible x-orders of a full row

For 2<=beta<=b-1, a full nonexceptional row consists of all six types T0,T1,T2,I11,I12,I22. T_j means alpha<=1 and fixed j; I_rs means alpha=2 with exact labels r,s. There is one of each since each whole type is an H chain and H strictly decreases beta.

No H comparison is possible between two points of the same beta. Every live comparison from an earlier point to a low-alpha target is therefore L or M, and must strictly increase j (special L or maximal-low M). Consequently T0, with j=0, comes first. An alpha-zero target admits no incoming LM, so neither T1 nor T2 has alpha=0; both are alpha=1. Their comparison must be M (equal alpha excludes L), and the low-alpha target property forces T1 before T2. All three I points have equal alpha and their comparisons are M. Their distinct label pairs are totally ordered componentwise, so a reverse comparison would increase neither i nor j. Therefore I11<I12<I22. Finally an I point preceding T_j is impossible if the I point's second label is >=j, since the target is low alpha and no H comparison is possible. In particular T1 precedes I11, and T2 precedes I12 and I22. The only undecided pair after transitive closure is T2 versus I11. Thus the full x-order is exactly one of:
- order 0: T0,T1,T2,I11,I12,I22;
- order 1: T0,T1,I11,T2,I12,I22.

This argument allows T0 alpha0 or alpha1. It is valid even when the original removed hinge exists. It never assumes T0's alpha uniformly zero.

## 2. A finite necessary local sign palette

The parameters of a row are its order, i(T1) in {0,1}, i(T2) in {0,1,2}, and alpha(T0) in {0,1}. (i(T0)=j(T0)=0.) These give 24 parameter tuples before sign tests. For each of its 15 ordered pairs p<q, possible sectors are:
- L requires alpha(p)<alpha(q), and if alpha(q)<=1 also j(p)<j(q);
- M requires alpha(q)>0 and either i(p)<i(q) or j(p)<j(q); if alpha(q)<=1, it additionally requires j(p)<j(q).
These are necessary, rather than promised geometric sufficient, predicates. All row beta values exceed one, so the low-beta special comparison rule does not apply. L and M are independently transitive under x-order because a long secant slope is a positive weighted average of the two adjacent slopes in either fixed sector.

For each ordered triple, specify its strict turn (cup 1, cap 0). Different sectors fix the turn by slope thresholds; two L edges must turn cap because the exterior cup bound is one. A cap ending at alpha<=1 cannot have two edges. In a two-edge M cap, the first edge is maximal-low and the second maximal-high by the old forced-inversion lemma, giving j(first)<j(middle) and i(middle)<i(last). There is **no** extra prohibition when alpha(middle)<=1: the first edge is Low and can enter that vertex. This last correction is already incorporated in the present palette.

For any x-ordered four points, the four triple turns in lexicographic sequence 012,013,023,123 have at most one sign change. Here is an elementary verification for this setting. The consecutive x secant slopes are u,v,w, and the other relevant slopes lie strictly between the adjacent slopes being averaged unless equal. If turns 012 and 123 coincide then u<v<w or u>v>w, so all four signs coincide. If the signs differ, more than one sign change would mean they alternate three times. For example u<v, v>w with turn 013 a cap and 023 a cup require u>average(v,w)>=w and average(u,v)<w, a contradiction. Reverse inequalities for the other alternating pattern. Equality of a relevant triple turn is excluded by GP.

No three-edge row cap is possible because all alpha<=2. If beta>2, no three-edge row cup is possible either. Indeed its terminal point has an original outgoing HM-decreasing path of length >=3; an M-only cap has length at most d=2, so this path begins with H. Append that H edge to the row LM cup, obtaining an ordinary four-edge cup, forbidden by A=3. For beta=2 this final additional condition is not assumed.

Enumerating precisely these pair, transitivity and triple/quadrilateral constraints gives:
- 583 parameter-sector assignments before turns,
- 1608 high-row assignments, of which 270 distinct (order,sector,turn) triples;
- 4370 beta=2 assignments, of which 1117 distinct triples.
The accompanying source independently enumerates the 15 pair bits then the 20 triple bits with deterministic pruning. It validates the actual local palette of 440 complete rows across 40 true integer canonical stocks in default mode. This is an exact finite necessary catalogue; the catalogue may contain nonrealizable order types or labels that have no whole-stock witnesses.

## 3. Full rows have an exact interval H-transfer

Write actual H threshold slope h. Let t(v)=y(v)-h*x(v), using a positive denominator for h. Within a fixed beta row, x strictly increases and t strictly decreases, because no H pair is possible and no slope equals the threshold. Let P be any higher-beta full row and Q any lower-beta full row, not necessarily consecutive. Their x-orders are the ones above. For each P_i the set of H successors in Q is a nonempty interval [l_i,r_i] of Q's x-order. In fact an H successor requires both x(Q_s)>x(P_i) and t(Q_s)>t(P_i). The first requirement is a suffix of Q, the second a prefix. Their intersection is nonempty because the same-type point in Q is on the original H chain and has smaller beta. Thus this intersection's first index l_i is precisely the first Q with x bigger than P_i; its last index r_i is precisely the last Q with t bigger than P_i. As i increases, x(P_i) increases and t(P_i) decreases, so l_i and r_i are both nondecreasing.

Conversely, as a statement about pair orders, these two nondecreasing sequences encode the full x-merge and t-merge: Q_s precedes P_i in x iff s<l_i, and t(Q_s)>t(P_i) iff s<=r_i. They therefore determine all cross H edges and no reverse H is possible. Each interval includes the Q position m(i) of the matching type. Every column occurs because all six types are matched. For fixed row orders there are only two interval-array count possibilities: all m positions align and there are 132 nondecreasing l arrays and 132 r arrays (Catalan number C_6), or the adjacent T2/I11 positions are switched and each count is 107. Thus at most 17,424 or 11,449 candidate H matrices respectively, independently of beta or point count. The counts follow directly from the finite monotone sequence recurrence; these are merely H-transfer candidates, not complete physical row pairs. On a switched pair the two exchanged types necessarily form all four H comparisons P→Q: the monotone interval bounds and both matching edges force the other two.

## 4. Interval composition and long zero-slack paths

For any two such matrices E:P→Q and F:Q→R, a two-step successor set of P_i is the union of the F-row intervals indexed by E-row interval [l_i(E),r_i(E)]. Consecutive F intervals have no uncovered integer gap: otherwise all earlier rows end before a missing column and all later rows start after it, contradicting coverage by the same-type matching. Thus their union is exactly the single interval
[l_F(l_E(i)), r_F(r_E(i))].
Both new endpoint functions remain nondecreasing, and the composition also contains the same-type matching. This is a genuine closed composition structure for interval relations. Along any string of consecutive full beta rows, the relation of paths using one H edge at each row decrement is exactly the iterated interval composition, with no exponential enumeration of paths. Physical H transitivity means this relation is a subset of the direct H comparison from the first to last row; equality is not assumed.

In coordinate type labels rather than local x positions, these relations contain the identity. Consequently for any start set the reachable type set can only grow at each step along a complete slab. For a fixed starting vertex it gains at most five new types. Simultaneously tracking all six initial rows gains at most 30 off-diagonal type flags. This upper bound is independent of slab height. The future min-plus/slack version can retain a small number of additional preceding rows; this packet does not need or claim global geometric realizability of arbitrary row words or an actual small-b reduction by pumping them.

## 5. Exact physical controls

The source constructs actual integer-coordinate canonical stocks by the finite Hamming-word geometry, verifies general position and all six actual directional ranks, computes the old separator labels, and tests every full row and every pair of full rows. It independently recomputes the x/t merge identities from the actual coordinates, and tests interval compositions against both explicit relation composition and direct H comparison. Small mode: 8 stocks, 38 complete rows, 30 adjacent and 122 total full-row pairs, 24 triple compositions. Default: 40 stocks, 440 rows, 400 adjacent and 4105 total pairs, 365 compositions, 22 observed adjacent interval arrays. These are controls for the analytic claims, not evidence of sufficiency of all abstract matrices or a universal finite geometric alphabet.
