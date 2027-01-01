# Braid-local path transfer, middle-point insertion, and an extreme-braid counterexample

Ordinary Erdős–Szekeres path dual, both physical GP slope orders and allowable reversal diagrams as defined in the preceding exact census packet. The general full-cover and increment questions remain open. This packet proves a local invariance lemma, exhibits its sharp failure for an extreme new point on an actual 9-point stock, and distinguishes a fixed optimal cover from existence of some optimal cover.

## 1. One-point witness insertion (including allowable diagrams)

Use endpoint chain lengths U_ij,C_ij, global ranks u_i,v_i, H_ij=U_ij+C_ij and L(J) as in the earlier packets. In an allowable diagram, for each triple i<j<k, the pair event ik is strictly between ij,jk, which are ordered ascending (cup) or descending (cap). Thus every chain with consecutive events increasing has every triple ascending: by induction a chord event of a subchain lies between first and last events of that subchain (split the chord at its penultimate vertex), and for any triple of chain vertices the left-subchain chord event precedes the right-subchain chord. The analogous fact holds for caps.

A cap chain in an allowable diagram forms the upper envelope of its own wires. Indeed at the crossing event of consecutive cap vertices x<y, every earlier cap label p<x is still below x,y (its pair events with them follow xy by the cap triple order), and every later cap label p>y has already moved below both (its pair events precede xy). Thus they are uppermost within this subset at the crossing. If b lies internally on a cup from a to d, then a<b<d is a cup triple. In the restricted three-wire order of {a,b,d}, wire b is never above both a,d (check the three ascending swaps). Therefore b is always below the upper envelope of any cap spanning a,d. In particular when two consecutive vertices x<y of such a cap straddle b, the triple x,b,y is cup, because b is below them at xy event. Thus event xb precedes xy, and xy precedes by. Appending b to the prefix of the cap ending at x and prepending b to its suffix beginning at y preserves decreasing event order. The total length of the two resulting cap chains is one more than the original. Splitting the original cup at b preserves its total length. Hence whenever b is on a maximizing cup for H_ad,

    H_ab+H_bd >= H_ad+1.

Interchanging up and down gives the same inequality if b is on a maximizing cap. Therefore if b is not selected in J but belongs to one of its chosen maximizing connector witnesses, inserting b as a selected vertex does not lower L. If b appears in the incoming cup witness for the first selected j, splitting that cup gives u_b+U_bj≥u_j and C_bj≥1, so prepending b does not lower score; similarly for the terminal cap. The witness may start or end at b in these one-sided cases. A physical stock follows immediately by viewing its slope order as allowable; alternatively these are the familiar convex chord and split-chain inequalities.

It follows that any optional path collection whose unused vertex b belongs to a maximizing witness of one path can add b to that path without decreasing total score, preserving disjoint selected indices. This fact is not the unrestricted full-cover theorem because an omitted vertex may be absent from all maximizing witnesses.

## 2. Exact local braid score transfer

Let a<b<c be labels where a local braid changes event order ab,ac,bc to bc,ac,ab while all other triple signs stay fixed and both resulting tables are allowable. We may assume the three events are consecutive in the total order: remove the two directed constraints of the altered triple in the common partial order. The three event vertices are incomparable in this remaining poset, since a directed path between any two would contradict one of the two permissible reversed orders. The union of their strict predecessor sets is a downset disjoint from them. Take a linear extension of this downset, then the three events consecutively in either required order, then the remaining events in a common topological order. All required constraints hold. Each rank is invariant within a commutation class, proved in the previous packet.

For increasing-event cup paths, transfer through that consecutive block differs only in the route a→c: it can use a→b→c (two steps) in the ascending order and must use the direct transfer (one step) in the descending order. Every other possible increasing-index transfer within the block is unchanged. Thus changing ascending to descending can lower any U_ij by at most one, and only if i≤a<c≤j. This follows exactly by replacing the affected two-step transfer with the direct pair at the same block; no other path event lies within the consecutive block. A decreasing-event cap has the reversed relation: it may gain one, only for endpoints spanning a,c. For a gain, a maximizing path must use the extra two-step transfer via b, otherwise the same score would have existed before. The corresponding statements for u_j and v_i follow by maximizing over starting/ending labels.

Consequently:
* L(J) is unchanged whenever J selects at least one index strictly between a and c. No consecutive connector, incoming cup or outgoing cap can then span the entire altered block in label order.
* For every other J, its score changes by at most one. If J spans the triple, both possible rank changes are in the single connector spanning a,c, one nonpositive and one nonnegative; if J is wholly to one side only one one-sided rank can change. Empty J stays zero.
* If L(J) increases by one, then a maximizing witness in the increased-score arrangement uses b. Selecting b preserves the increased score by Section 1, and the augmented J is unchanged by the braid since it contains b.

These transfer statements also hold in the reverse direction of the braid and apply to arbitrary allowable diagrams (not just straight-line images).

## 3. One-point extension invariance for a middle-point braid

Delete one point i, obtaining fixed stock Q (or fixed allowable order after restricting its events). Fix any collection J_1,...,J_q of nonempty disjoint paths on Q, with base score A=sum L_Q(J_h). They need not be optimal or cover all Q for the following lemma. On the larger stock P, use the same selected indices, with additional possible witness points. Consequently each unaugmented score has a nonnegative bonus B_h=L_P(J_h)-L_Q(J_h). Say this collection *extends directly* if selecting i in one of its q paths (without moving any other selected vertex) gives total score at least A.

If any B_h>0, some maximizing witness for J_h uses i (otherwise its score was already available in Q), so by Section 1 selecting i in that path retains its larger score. Hence direct extension is possible. If all bonuses are zero, direct extension is equivalent to at least one of the inequalities

    L_P(J_h ∪ {i}) >= L_Q(J_h),

where order is increasing.

Now perform a braid involving the inserted point as its middle label i=b. Deleting i leaves Q unchanged. Every augmented score L_P(J_h∪{i}) is identical in the two diagrams by Section 2. If either diagram has a positive bonus, the corresponding witness yields an augmented score ≥L_Q(J_h), and this persists in the other diagram. If bonuses in the other diagram are all zero, this suffices; if any is positive, it independently allows extension. If neither diagram has a positive bonus, all augmented-score inequalities are unchanged. Thus direct extensibility of the **fixed** collection at base score A is invariant under every middle-point braid.

This is a transfer lemma, not a general insertion argument. To connect arbitrary placements of a new point, braids where i is an extreme label also occur, and the next section proves they need not preserve direct extensibility even for a globally optimal original cover.

## 4. An actual isolated extreme braid defeats fixed optimal direct insertion

Take nine points with x=0,...,8 and y values

    [911706,834104,812285,957965,472491,
     812475,363300,234590,152133].

Call this P. Let P' move only y_4 to 481962. All 84 triple determinants in each stock are nonzero. Exactly triple (4,7,8) reverses sign, from determinant −9470 to +1; all other triple orientations agree. Thus this is an isolated actual extreme-point braid, with i=4 the smallest label of its triple.

Delete point i to obtain the exactly same eight-point Q in both cases. For q=2, consider original-label paths

    J_1=[1,2,3,8],   J_2=[0,5,6,7].

They partition Q. Their scores are seven each in Q, P and P'. The full-cover optimum of Q for two paths is 14, directly verified by **exhausting all 127 unordered two-nonempty-path partitions** (each possible nonempty proper subset not containing the final Q index serves as the first path, its complement the second). Exactly 36 partitions attain 14.

For the specified globally optimal cover, the individual path scores after inserting i are:

| Stock | L(J_1∪i) | L(J_2∪i) | best total after direct insertion |
|---|---:|---:|---:|
| P (original) |6|6|13|
| P' (modified) |7|6|14|

Thus P' is directly extensible at the base optimum, while P is not for this fixed globally optimal Q cover. It is false that every optimal original cover always admits direct insertion into one unchanged path, or that direct extensibility of a fixed optimal cover is preserved by extreme-point braids.

However this is **not** failure for all optimal Q covers. Among the 36 original-optimal partitions, their best direct-insertion totals in P are distributed as follows: 13 occurs once (the specified partition), 14 occurs five times, 15 fourteen times, and 16 sixteen times. A single reassignment of one old selected vertex can already repair this example: move old index 1 from J_1 to J_2 yields Q score 14 and direct-insertion total 14; moving index 2 instead yields Q score14 and total15 (not needed for the counterexample). More generally all full-cover and optional-flow optima on P and P' agree, with common objective vector

    q=1,...,9: [8,16,21,26,28,30,31,32,33].

This example establishes why an approach preserving only a fixed optimal partition is too strong. It leaves entirely open the general F=C equality and whether some optimal original cover always admits direct insertion.

## 5. Exact replay and limited allowable-sequence insertion census

The replay independently verifies all physical triple signs with BigInt determinants, computes both ranks from exact slope order, exhausts the 127 partitions of Q, reproduces the injection scores and histogram, and checks full-cover and optional-flow values for both P,P'. It also rediscovers every allowable commutation class through n=7 using the proven complete enumeration of the preceding packet. For each class and every omitted label, it exhausts every set partition of the remaining n−1 old labels, identifies exactly all full-cover optimal partitions for their q path count by exact matching, and checks whether they directly extend (score measured in the n-label diagram with the omitted point inserted into one path). Exact counts:

| wires | classes | old partitions checked across all deletions | optimal partition insertions |
|---:|---:|---:|---:|
|3|2|12|12|
|4|8|160|128|
|5|62|4650|2482|
|6|908|283296|81900|
|7|24698|35095858|5045242|

No failure occurs through n=7 for this stronger fixed-optimum property; the actual n9 example shows that property must not be extrapolated. These finite counts and exact negative control are separate from the proved braid transfer and middle-braid invariance lemmas.

The target remains unrestricted geometric path-dual; no closure of the general weighted or coefficientwise Erdős–Szekeres conjecture is claimed.
