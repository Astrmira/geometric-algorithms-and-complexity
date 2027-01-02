# Mixed true critical reassignments: twelve-point short-boundary reduction, and a Monge sorting consequence

## 1. Scope and definitions

Use the genuine common-(1,1,2) physical stock and its H order. Rank maximum b, convex maximum b+2, pure H and L cup length <=1, M cap <=2, ordinary cup <=3 and LM cap <=3. Write c_s for the L-cup-out credit, m_t for M-cap-out, Q(s,t) for the common-endpoint ordinary lower cup plus LM upper tail credit. Every H-comparable pair has rank and polygon scores H(s,t)+c_s+m_t<=b and H(s,t)+Q(s,t)<=b+2. It is respectively rank-critical or polygon-critical on equality.

The previous fourteen-vertex finite reduction concerns two original crossed polygon-critical pairs u->z and v->w, with x-order u<v<w<z, the source pair and terminal pair H-antichains, and the four source-target comparisons H. Here the hypothesis is that exactly one original assigned pair is designated rank-critical, the other polygon-critical (it is harmless if an assigned pair is actually both kinds). We test the same strict H reassignment gain at least two. No boundary cone separation is assumed. A pair of original rank-critical assignments cannot have any strictly positive H gain: the swapped rank endpoint-credit sum remains the same and both swapped rank scores are at most b.

## 2. The real mixed short-boundary reduction

For an original rank-critical pair s->t let delta=b-H_P(s,t)=c_P(s)+m_P(t) in {0,1,2,3}. Retain an actual attaining L-cup-out from s (zero or one edge) and M descending cap out of t (zero, one or two edges). These two short chains are disjoint. If the optional L marker r of s appeared on the H-prefix or M-tail from s, the strict slope of s->r would be a positive-length weighted average of upper path edge slopes, all above l (H and M); it could not be L. If the L credit is zero, its short chain is just s, strictly before t. Thus the retained rank witness has exactly c+m+2=delta+2 vertices. In the induced boundary the two rank credit values of this pair remain equal to the original ones, by restriction and these attaining chains.

For the original polygon pair retain its attaining ordinary lower cup plus LM tail to their common endpoint, as in the previous reduction. With deficiency delta'=Q_P-2, their union has exactly Q_P+1=delta'+3 vertices; both credit values Q agree on restriction. Let B be the union of these four short chains (the two rank witnesses and two polygon witnesses). Its cardinality satisfies

    |B| <= delta+delta'+5 <= 12.

All four endpoints belong to B and are genuine inherited GP points. Their H distances need not equal the original H distances.

For every comparable long edge s,t write delta(s,t)=b-H_P(s,t) >=0. Define E0_B(s,t) as the maximum over retained r<=_H s,t<=_H q of zero and

    [r!=s]+[q!=t]+c_B(r)+m_B(q);
    [r!=s]+[q!=t]+Q_B(r,q)-2.

This uses at most one actual H edge on either side of the original long H prefix. The exact concatenation proof from the fourteen-point reduction shows delta(s,t)>=E0_B(s,t): concatenate these actual H extensions with a longest original H chain; attach a true retained source/target rank witness or a retained lower-cup/common-endpoint polygon witness. Their x intervals and slope orders ensure real paths/polygons, not abstract sums. For an original rank-critical pair the choice r=s,q=t gives equality from the retained rank credits. For an original polygon-critical pair it gives equality from retained Q. Thus the strict two-unit reassignment condition necessarily has

    E0_B(u,z)+E0_B(v,w) >= E0_B(u,w)+E0_B(v,z)+2,

with equality of original E0 to c+m or Q-2 as appropriate. This is an all-b necessary condition on a genuine boundary of at most twelve vertices. Again an abstract satisfying boundary is not a demonstrated physical counterexample; exhaustive impossibility over a valid abstract superset suffices.

## 3. Mixed Boolean role system

Use the same necessary GP triple/sector rules and the same Good(s,t,d) Boolean constraints implementing E0_B(s,t)<=d as in the polygon-only direct model. Four one-hot ordered selectors A,B,W,Z describe the sources and terminals. In orientation 0 the rank pair is A->Z and polygon pair B->W; in orientation 1 the rank pair is B->W and polygon pair A->Z. The first role set is fixed according to orientation, not an assumption that both orientations are identical.

Three extra endpoint selectors RL,RM,PE end the short L cup from the rank source, the short M cap from the rank terminal, and both short polygon paths, respectively. Enforce the rank L chain size 1 or 2, rank M cap size 1 through 3, ordinary lower cup size 2 through 4, and LM tail size 1 through 4. Consecutive triples obey the appropriate turn signs, all rank L/M chain pair comparisons remain in their sectors (the long slope is a positive weighted average of consecutive slopes), and the two rank chains are disjoint by Section 2. The two polygon short chains meet only at PE. Every retained vertex belongs to at least one of the four chains. Four deficiency selectors d1,d2,d3,d4 give lengths of the two original witnesses as c+m or a+d-2, respectively, and obey all four Good constraints and d3+d4<=d1+d2-2. The explicit necessary union-size test is n<=d1+d2+5. Individual original rank and polygon deficiencies are restricted by their chain counts and their available bounds.

Useful redundant constraints are justified directly: earliest retained vertex A is the first source; before B there are only short-chain vertices from A's witness, at most A plus two ordinary lower interior points (for an L rank chain, at most two points total). Before W there are only the two source chains and their relevant interiors, no terminal-tail points. Therefore B index<=3, W index<=6 is always safe. The last point of the entire boundary is one of RL,RM,PE, because every retained vertex is on one of these paths. Any earlier pair of vertices of an ordinary lower cup with at least one later vertex on that cup cannot be H: a positive averaging comparison above h would imply an earlier H-cup edge, followed by another larger H-cup edge, contrary to H-only cup length one. Any LM tail has all its pair comparisons non-H by transitivity of decreasing y-hx. If the LM tail has length three, its endpoint has no H predecessor: an actual H predecessor followed by the reversed complete three-edge LM cap is a forbidden four-edge second-direction path. It cannot repeat a vertex of the LM tail because each comparison from those tail vertices to its endpoint is non-H. Every lower-cup pair then is also non-H, because any H edge of a cup forces its last edge to be H, exhibiting an H predecessor of the endpoint. These additions are necessary, not heuristic.

The finite model has two orientations and sizes 4 through 12, a complete eighteen-case cover. All direct Boolean solver observations are UNSAT. This is a pending finite proof theorem until the separately produced independent deterministic CNF/DRUP certificates have been verified for every case; no timeout or unchecked solver status is accepted as a proof.

## 4. A separate general Monge rectangle lemma

The following is a purely mathematical implication, independent of solving the finite gain models.

Consider source and terminal H-antichains in increasing x order, and an assignment of comparable H pairs (repetitions allowed). On any finite matrix rectangle whose source row interval and terminal column interval are all H-comparable, H distance is Monge:

    H(i,k)+H(j,l) >= H(i,l)+H(j,k)  for i<j,k<l.

Indeed the two crossed longest H chains intersect as x-monotone curves in the dominance plane (the source and terminal antichain orders have opposite t order). Exchange suffixes at a shared vertex, or cross the two incident edges by true dominance comparisons from earlier endpoints to opposite later endpoints at a proper interior crossing. This gives two valid H chains with no loss of total length. Every rectangle of an actual inversion is finite even without an all-cross cone: comparability of u_i->w_l and u_j->w_k automatically implies all rows in between and columns in between comparable by the two coordinates' order. Every nested rectangle within it is finite. The gain of a swap is the sum of the nonnegative adjacent Monge differences in its rectangle; equivalently, gain is nondecreasing under enlargement of a finite inversion rectangle.

Suppose every ORIGINAL inversion rectangle of a multiset of assigned comparable pairs has H gain at most one. Then the total gain of *any* comparable reassignment of this same source/terminal multiset is at most k-1 if there are k pair occurrences.

Proof. First, exchanging an inversion (positions i<j, assigned columns a>b) makes every inversion afterward either unchanged or enclosed in a previous inversion rectangle. For a new inversion involving position i as earlier endpoint, the earlier column is now b<a; the same old earlier position with a formed an inversion covering its new rectangle. If i is the later endpoint, use the previous inversion between its earlier row and old position j whose column was b. For a new inversion involving j as earlier endpoint, use the old earlier row i with column a. If j is the later endpoint, it formerly carried b<a, covering its new rectangle with the same earlier row. The inversion i,j itself disappears. These cases cover all possible new inversions; unchanged pairs retain their own rectangles. By induction every subsequent inversion rectangle is contained in some ORIGINAL inversion rectangle. Its gain is nonnegative and at most one by the Monge adjacent-cell decomposition.

Now sort the assignment by repeatedly taking the minimum remaining terminal column and swapping it into the first remaining row if necessary (selection sorting). Each executed swap is an inversion and preserves H reachability as just established, fixes at least one row, and contributes gain <=1. At most k-1 swaps occur. Repeated terminal columns may be ordered arbitrarily, and repeated source rows have zero Monge gains in the identical rows. Sorting any other comparable reassignment by inversion swaps also preserves comparability and cannot decrease total H length, by Monge. Both sort to the same multiset pairing value. Therefore the sorted optimum improves the ORIGINAL assignment by at most k-1, and no other comparable reassignment improves by more. No assumption about all possible source-terminal edges outside inversion rectangles is used.

## 5. Conditional source-potential consequence of the one-unit two-swap theorem

Assume the original two-inversion gain bound <=1 is established for every pair of true critical assignments in a chosen family whose sources U and terminals T separately form H-antichains (mixed rank and polygon kinds permitted). This premise will follow from the two certified short-boundary impossibility results plus the elementary rank-rank bound once all their finite proof branches are independently verified. Here treat it as a stated premise.

Let m=|U|>=1. For each true selected pair (u,w), and any v in U with v<_H w (allow equality if the path is a zero-edge pair, if such pairs are in the family), impose

    s_v - s_u <= H(u,w)-H(v,w) + epsilon,
    epsilon=1-1/m.

Assume the relevant pairs have the ordered antichain setup of Section 4 (the nonzero-edge condition is needed if invoking the short-boundary theorem). The directed difference constraints have no negative cycle. A simple cycle of length k<=m corresponds to a cyclic reassignment of its selected terminals to the next source, all comparable because of the constraint edges. Its gain is <=k-1 by Section 4. The sum of its right sides is at least -(k-1)+k(1-1/m)=1-k/m>=0. Every cycle is a sum of simple cycles. Thus real/rational offsets exist by the usual difference-constraint shortest path criterion. If m=1 this gives exact offsets, as expected. Missing H comparisons simply omit the corresponding impossible reassignment constraints; no complete all-cross cone assumption is made.

On any physical vertex r reachable from a chosen source let

    F(r)=max_{u in U, u<=_H r} (s_u+H(u,r)).

For an original selected pair (u,w), the constraint and its own term yield

    s_u+H(u,w) <= F(w) <= s_u+H(u,w)+epsilon.

For every vertex r along ANY of that pair's true longest H prefixes, append its actual remaining H suffix. An improvement F(r) above s_u+H(u,r)+epsilon would then cause the same forbidden improvement at w. Therefore

    0 <= F(r)-s_u-H(u,r) <= epsilon <1.

Along an actual critical edge of that pair, the difference of the error terms is nonnegative (the H comparison gives F(q)>=F(p)+1). The jump in F is between 1 and 1+epsilon<2. Across an entire longest prefix the total jump excess over its number of edges is at most epsilon. Consequently a common integral rounding f(r)=floor(F(r)+constant) gives every true critical edge jump one or two, and along any single original critical H prefix at most one rounded jump-two edge. Both endpoints and all alternative maximum-prefix variants are covered by this statement.

This is a meaningful approximate common source-potential theorem even when an exact common source offset fails. It does NOT by itself imply a universal six-point deletion: distinct variants of a pair can place their single exceptional jump at distinct depths, and the union of all their influential jump-debts may still have substantial mass. It is also restricted to anti-source/anti-terminal families in the gain theorem's scope. Extending to arbitrary endpoint families or combining with auxiliary-marker deletions is a separate task.
