# A real width-two H ladder: long-prefix specification prices three versus four, but actual rewards price one

## 1. Scope and construction

This is a counterexample to attempting a width-only theorem for an ARBITRARILY SPECIFIED set of long critical-prefix endpoint pairs, even in an H-poset physically realized by integer planar general-position points with the common-(1,1,2) directional bounds. It is NOT a counterexample to the geometric problem's true critical predicates or its desired six-point deletion. In fact, the exact real predicates on these same stocks give a single endpoint pair and true price one. Their difference isolates the role of the real geometric reward terms.

For every integer m>=4 take base B=8, offset 6, L=4m+18, slope threshold h=0, and low threshold l=-B^(L+10). Place

    A_i=(B^(4i), -B^(L-4i-6)),
    B_i=(B^(4i+6), -B^(L-4i)),  i=0,...,m.

The letters B_i name the second lane, not the scalar base. Both coordinates' orderings are strict (the A/B exponent classes are different modulo 4). In (x,y), H is strict two-coordinate dominance. Within each named lane all comparisons are H in increasing index order. Between the two lanes, an H comparison is from index i to index j iff j>=i+2. Indeed the two exponent coordinates require simultaneously 4i <4j+6 and 4i+6<4j for A_i->B_j, or the analogous swapped inequalities, giving exactly j>=i+2. All non-H forward comparisons go from A_i to B_j with |i-j|<=1. The very negative threshold l lies strictly below every slope: the coordinate differences have absolute ratio less than B^L (the positive integer denominator is at least one). Thus all non-H comparisons are M and there are no L edges.

To check general position and angular order analytically, note that the x exponents of comparable points differ by at least two, and their negative y magnitudes also have exponent gap at least two. A positive H-edge slope p->q lies between

    (1-B^-2)|y_p|/x_q
    and (1-B^-2)^-1 |y_p|/x_q.

For two sequential H edges p->q->r, the ratio of first slope to second is at least (1-B^-2)^2 (|y_p|/|y_q|)(x_r/x_q)>1. Thus every H-only chain is a strictly decreasing-slope cap. A pair of sequential M edges is impossible, since their first endpoints must be A and their second endpoints B. A triple with one H and one M edge has slopes of opposite sign. Every x-ordered triple falls into these cases, proving no three points collinear. No segment hits either threshold.

## 2. H-poset distances and arbitrary specified endpoint demands

Every cross-lane step increases the index by at least two, a same-lane step by at least one. A path from A_i to A_j (or B_i to B_j) of maximum length is the consecutive vertices in its own lane, and has j-i edges. Switching away and back would use at least two cross-lane steps, each losing at least one edge relative to that length. A cross-lane path from index i to j exists iff j>=i+2; its maximum length is j-i-1, achieved by exactly one cross-lane lag-two step with all other steps the consecutive same-lane edges. In any maximum such path there must be exactly one cross step (an odd number is required, every cross costs at least one); all steps therefore have the specified minimum lag. The H-height is m edges and its width is exactly two, because the two lanes cover everything and A_i,B_i are incomparable.

Artificially declare as critical ALL endpoint pairs of H distance at least m-1. They are exactly the following eight pairs:

* in each lane the full range 0..m and the two ranges 0..m-1, 1..m (six pairs total);
* A0 to Bm, and B0 to Am (two pairs).

Each of the six same-lane pairs has only its own consecutive path. Each cross pair has exactly m-1 maximum paths, one for each switch index k=0,...,m-2 (depart lane at k, enter other lane at k+2). These are genuine physical H caps of lengths m or m-1, but the declared test collection is not the true rank/polygon maximum collection.

For any set C meeting these specified paths write I and J for its selected index sets in lanes A and B. Each must be nonempty. If either has only one selected point, it must lie in [1,m-1] because it must hit both near-full intervals of that lane.

An A0-to-Bm maximum path avoids C precisely when its unique switch k satisfies

          k < min(I),   k+2 > max(J),   0 <= k <= m-2.

The analogous condition applies exchanging I,J for B0-to-Am. In particular, with one selected interior vertex i of A and one j of B, an avoider exists in the first direction iff j<=i, and in the second direction iff i<=j. One of the two always avoids. Therefore any vertex separator of the specified paths costs at least three, even without H-order convexity.

Three suffice without order convexity: take A_1,A_3,B_2. Every same-lane interval is hit. In the first cross direction max(J)=2>min(I)=1; in the other max(I)=3>min(J)=2, so no switch can avoid the set. These indices are valid for all m>=4. The set is not order convex because A_2 is between A_1,A_3.

An order-convex three-point separator would have two chosen points in one lane and one interior point in the other. The two points of that first lane must have consecutive indices; otherwise an unchosen intermediate same-lane vertex violates order convexity. More explicitly, if I has two elements i,i+1 and J={j} with 1<=j<=m-1, the first cross direction avoids iff j<=i, whereas the reverse cross direction avoids iff i+1<=j. These two alternatives cover every integer j. This remains true for i=0 or i=m-1 under the inclusive k bounds above. The symmetric two-in-B case also fails. Hence order-convex cost is at least four.

Four suffice: take A_1,A_2,B_1,B_2. In either lane the two selected points are consecutive; no selected A/B pair is H-comparable (their index difference is at most one), so the whole set is order convex. Both directional cross avoidance inequalities fail, and it meets every same-lane near-full chain. Thus the arbitrary specified all-long-pairs problem has exact minimum three without convexity and four with order convexity, for every m>=4. Its width is only two, and the specified path lengths are at most ONE less than the H height. Neither large H height nor bounded relative/absolute deficit resolves the width-only obstruction.

## 3. The actual geometric critical rewards on the same stock

The six true angular ranks are precisely

                  (2,2,m+1,0,1,1).

Here ranks count edges in the six original directional windows (ordinary increasing-slope cup, H forward followed by reversed L/M, reversed M/H followed by L, and the three individual directional windows). The proofs are direct from Section 1.

* An ordinary cup can use at most one M edge then one H edge, because two M edges consecutively are impossible and two consecutive H edges decrease slope. A0 -> B0 -> B1 gives length two.
* In the second window an increasing-slope path uses at most one H edge then at most one reversed M edge: the H-only cup and M-only reversed chain lengths are both at most one. B0 -> B1 -> A1 (last edge reversed M) attains two, and no point repeats.
* In the third window, with L absent, reverse traversal gives an ordinary decreasing-slope cap consisting of an H prefix then at most one M edge. Its H prefix has length at most m, and A0 -> A1 -> ... -> Am -> Bm attains m+1 total edges.
* L is absent; the H-only cup and reversed M ranks are exactly one by existence of the corresponding edges.

Thus global b=m+1 in this geometric stock. Any convex polygon is the union of its lower ordinary cup and upper ordinary cap between leftmost and rightmost vertices. Their edge counts sum to its number of vertices. The two ranks give convex cardinality <=2+(m+1)=m+3=b+2. Equality is realized by upper cap A0 -> A1 -> ... -> Am -> Bm and lower cup A0 -> B0 -> Bm. The two strict chains share just endpoints and enclose a true convex polygon.

The rank-critical score of a pair (u,w) is H(u,w)+Lcupout(u)+Mcapout(w). L-cupout is zero, Mcapout is at most one. Attaining b=m+1 therefore forces H(u,w)=m and Mcapout(w)=1. The only pairs attaining H length m are A0->Am and B0->Bm. Am has forward M successors (including Bm), while Bm has none. The unique actual rank-critical pair is A0->Am.

For the actual polygon score H(u,w)+Q(u,w), Q is the best common-endpoint lower cup plus LM descending tail. The ordinary lower cup has length at most two, and the LM tail at most one, hence Q<=3. Attaining K=m+3 similarly forces H length m and Q=3. For B0->Bm that is impossible because Bm has no LM successor, and Q<=2. A0->Am attains it with the actual polygon just constructed (end Bm). This is the unique actual polygon-critical pair. It is the same pair as rank-critical, and its H path is the full A lane. Any one interior A point deletion hits every true maximal H prefix and reduces both actual maxima, so the true critical-prefix cost is exactly ONE; a zero-cost deletion cannot lower the attained maxima.

In particular, the specified cross-pair obstruction is not a true rank/polygon obstruction despite all the H-comparisons and all H chains being physically valid, and despite the six directional common-(1,1,2) bounds being satisfied. The real rewards are precisely what prevent the naive assignment of every near-long H interval as critical. In this particular family the geometric directional bounds are even stronger than the original 3,3,b,1,1,2.

A more general reason to examine is the two-cross reassignment: H(A0,Bm)=H(B0,Am)=m-1, while H(A0,Am)=H(B0,Bm)=m. Simultaneously declaring the two cross pairs tight requires compensating a total strict H reassignment gain of two. The proof here only rules that out on these specific real stocks. Whether all genuine maximal polygon pairs in the full window can exhibit such a gain under arbitrary actual tail rewards remains an independent problem. No general two-pair Monge theorem is asserted from this family.

## 4. Reproducibility

The supplied BigInt script checks the complete physical H distance matrix against the all-m formula, direct exact determinant/general-position and all six directional ranks, the unique true rank and polygon pair, and exact convex cardinality. It independently enumerates the true longest H paths of all eight specified endpoint pairs rather than assuming their switch form. For m<=12 it exhausts every physical subset of size zero through four, counting all path hits and their order-convex subcount. For larger banks it tests the analytic witnesses and exact physical distance/rank identities. The direct deletion of an interior A point is independently checked by recomputing all six ranks and the convex maximum of the depleted actual stock.

    node replay.js small
    node replay.js default

The native controls cover sizes through m=40. The all-m theorem rests on Sections 1–3, not the finite enumeration.
