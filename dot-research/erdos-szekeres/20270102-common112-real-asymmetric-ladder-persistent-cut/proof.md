# A genuine persistent asymmetric H ladder: sharp gain one, internal cut three, width-two active prefixes

## 1. Scope and construction

The previous symmetric two-lane long-prefix obstruction used arbitrarily specified pairs (not the true angular maximum rewards). The present non-conic integer construction realizes the asymmetric lag-1/lag-2 ladder AND makes all four endpoint polygon pairs genuinely maximum in the original common-(1,1,2) geometry, for every m>=3. It proves that merely improving the approximate source-potential candidate to an exact restriction on its two selected levels cannot in general recover the active H-width. In this family the active internal width is two, every interior offset candidate layer has three mandatory points, and the unrestricted internal prefix price is exactly three. The unrestricted-all-active price is two. This is not a counterexample to the desired universal six-point cut.

Fix integers B=8, D=10^8, L=4m+18, T=B^L. Use h=0 and l=-D B^(L+20). For i=0,...,m define the two lanes

    A_i=(D B^(4i), -D T B^(-4i-2)),
    B_i=(D B^(4i+6), -D T B^(-4i)).

(The negative exponents only indicate quotients of powers; all coordinates are integers.) Add four auxiliary points

    B0c=(D B^6+1000, -DT+T)
    p=(D B^6+10000, -3DT)
    E2=(D B^(4m+8), -2DT)
    E1=(D B^(8m+10), -DT/2).

Sort by x. All comparisons not H are M: the absolute slope is at most 3DT because x differences are positive integers, much smaller than |l|. Thus L is empty. Source A0/B0 are H-incomparable, as are terminal Am/Bm.

## 2. Exact H order, non-H structure, GP and angular caps

Within each lane H-comparisons are exactly increasing index. Across them,

    A_i <_H B_j iff j>=i+1;
    B_i <_H A_j iff j>=i+2.

This follows by comparing the two integer power exponents for x and the strictly increasing (less negative) y coordinates. The base forward non-H edges are exactly A_i->B_j for j=i or j=i-1 (valid indices). B0c is immediately after B0 in x, just slightly higher in y, with no H predecessor except B0; its H successor base comparisons are the same as B0's. The point p is below every other point, and occurs next after B0c; its H descendants are the later base vertices (A_i with i>=2 and B_j with j>=1), E2 and E1. E2 is after all base vertices with H predecessor only p, and E2->E1 is H. The H predecessors of E1 are exactly B0,B0c,p,E2; E1 has no successor. These statements enumerate all added-point comparisons.

Consequently a forward M-only chain has at most two edges: a base A-start can go to a B vertex or B0c and then only to p, E2 or E1 by M; those three terminal auxiliary vertices have no M-successor. A B-start or B0c can take at most one M edge. A direct edge to one of those three auxiliary vertices also cannot continue in M. This is an order statement, not just a cap bound.

For H-only base chains, as in the earlier symmetric ladder, both the positive x ratio and the negative-y-magnitude ratio for an H-comparison differ by at least B^2. The H slope from base p0 to q0 lies between (1-B^-2)|y_p0|/x_q0 and (1-B^-2)^-1 |y_p0|/x_q0. For consecutive H edges on three base points, first/second slope ratio >=(1-B^-2)^2 B^4>1. Thus every two-edge H chain on base points decreases slope.

Check all auxiliary possibilities. The slope B0->B0c is T/1000; any H successor q of B0c is either a base point at x>=D B^8 or E1, so the next slope is less than DT/[D(B^8-B^6)-1000]<T/1000. For a chain B0c->q->r with q,r base, the first slope is at least 0.9 DT/x_q since |y_q|<=DT/B^4 and |y_B0c|=(D-1)T. For p->q->r with later base q,r the first slope is at least 2DT/x_q since |y_p|=3DT. The second slope in either case is at most (1-B^-2)^-1 |y_q|/x_r, hence strictly smaller. No later base point has H comparison to E1 or E2, so there are no other base/marker mixed H continuations. The only H chain through E2 is p->E2->E1: its first slope is DT/[x_E2-x_p]>T/B^(4m+8), and the second is (3/2)T/[B^(8m+10)-B^(4m+8)]<2T/B^(8m+10), strictly smaller. The other H paths ending at E1 from B0/B0c are already covered or single edges. Therefore every two-edge H chain is strictly descending; the H-only cup rank is one.

Mixed consecutive edges H/M have slopes of opposite sign. For the possible two-edge M chains, verify slopes never equal as follows.

A base M edge A_i->B_j, j=i or i-1, has slope magnitude respectively

    T (1-B^-2) / [B^(8i)(B^6-1)],
    T (B^4-B^-2) / [B^(8i)(B^2-1)].

These are between (1/2)T B^-s and 2T B^-s, with s=8i+6 or 8i-2. The tiny change to B0c (x+1000 and y+T relative to D-scaled coordinates) stays in those same strict factor-two bounds for its M incoming A0/A1 edges. Each such exponent s is 2 modulo 4. An M edge from any B vertex/B0c to E2 has slope magnitude between T B^-(4m+8) and 3T B^-(4m+8). Its exponent is 0 modulo 4, differing from s by at least two; B^2=64 makes these intervals disjoint. An M edge from a B vertex to E1 (possible for B_j,j>=1) has magnitude less than T B^-(8m+10), strictly smaller than every possible incoming A_i->B_j magnitude, which is at least (1/2)T B^-(8m+6). Finally the M edges B0 or B0c to p have magnitude at least DT/10000, strictly larger than the incoming A->B magnitude (even the loose upper 2T B^2 is smaller). These are all possible two-edge M chains, as described above. In particular no three x-ordered points are collinear.

These estimates give more than general position: no LM two-edge descending tail from a base A through B to E1 is possible (the second slope is less negative, hence the pair is a cup). An M-only two-chain to p through B0/B0c is descending, never a cup. The M-chain A0->B0->E2 is increasing, because its first magnitude is strictly larger than the second. The M-chain Am->Bm->E2 is decreasing, since the first magnitude of order T B^-(8m+6) is strictly smaller than the second of order T B^-(4m+8), m>=3.

## 3. Exact six ranks and convex maximum

The above H-order distances in the base are: within a lane j-i; A_i to B_j (j>=i+1) length j-i; B_i to A_j (j>=i+2) length j-i-1. Every cross A->B costs zero lost unit relative to index increase; every cross B->A costs one. Adding B0c increases by exactly one every B0-to-later-base distance via it, and leaves other base distances unchanged. In particular Hin(A_i)<=i (equality via A0), Hin(B_i)<=i+1 for i>=1 (equality via B0,B0c), Hin(B0c)=1. A path from p to B_j has length j for j>=1, and from p to A_j length j-1 for j>=2, using the first possible base vertex and the distance formulas. H distance to E1 or E2 is at most two. Thus global H height is m+1, attained B0->Bm.

The six exact angular ranks are

             (3,3,m+2,0,1,2).

Ordinary cups have at most two consecutive M edges then at most one H, hence length<=3. The actual cup A0->B0->E2->E1 attains three (the first two M edges increase slope as established, the last is H). In the second directional window H-forward then M-reverse gives length<=1+2=3. The actual path p->E2 followed by the reversed M cap E2->Bm->Am attains three, since Am->Bm->E2 is strictly descending and entirely M. The third directional path (reverse M/H, L absent) is ordinary cap read in reverse. Its maximum is m+2: an H prefix to A_i has length<=i and M-cap-out<=2; one to B_i has length<=i+1 and M-cap-out<=1; auxiliary points give strictly shorter paths by the explicit H order. Am attains m+2 via H length m and M cap Am->Bm->E2 length two, and Bm also via H length m+1 from B0 and M tail length one. The pure L bound is zero; H cup is one; M cap is two by the exhibited path. Thus true b=m+2.

For the convex maximum, first show Q<=4 everywhere. A value five would require an ordinary cup length three and an M cap-tail length two to the same endpoint. The only possible endpoints of a two-edge M cap are p,E2,E1 (because any two-M chain must end at one of these). E1 cannot be the endpoint of a two-edge M cap because the possible incoming base-to-B-to-E1 slopes are increasing, as proved above. No cup length three ends at p, as p has no H predecessor and there is no M chain of length three. At E2 only p is an H predecessor; a cup of length three would need a two-edge M cup ending at p before its final H edge, impossible by the slope comparison for B0/B0c->p above. Thus Q<=4. A polygon whose H-prefix length is at most m-1 consequently has size <=m+3 (already below m+4).

The actual H distances and Q matrix for sources A0,B0 and terminals Am,Bm are

                 H = [[m,m],[m,m+1]], Q = [[4,4],[4,3]].

Indeed A0->Am H length m and B0->Am length m via its clone; A0->Bm length m and B0->Bm length m+1. For Am the M tail Am->Bm->E2 has length two. The lower cups A0->B0->E2 and B0->p->E2 both have length two, so Q=4 on that column. For Bm, use its single M edge to E1. A0->B0->E2->E1 is a three-edge lower cup, giving Q(A0,Bm)=4. The lower cup B0->p->E1 has length two, giving Q(B0,Bm)>=3; its upper bound is three because any ordinary cup from B0 has length<=2 (at most one outgoing M edge before any H sequence, and H cup<=1), and Bm has M-cap-out<=1.

The only H distance m+1 is B0->Bm, so its polygon size is at most (m+1)+3=m+4. Other H lengths m give size<=m+4, and lengths <=m-1 give the strict smaller bound. All four displayed endpoint pairs attain m+4. Thus true maximum K=m+4=b+2. It remains to check the full critical collection: the only additional pairs with H length m are B0c->Bm, p->Bm, and B0->B_(m-1), by the exact base distances. Their targets are B-vertices with M-cap-out<=1, and lower cup lengths from their sources are <=2, <=1, <=2 respectively. Their Q<=3, so they are not polygon-critical. No shorter pair is polygon-critical. For rank-criticality, since L is absent and M-cap-out at most two, only H lengths m,m+1 can attain b. Among those the only targets with cap credit two are Am, and with H length m+1 only B0->Bm exists (cap credit one). Thus the exact true critical pairs are:

    A0->Am : polygon and rank
    A0->Bm : polygon
    B0->Am : polygon and rank
    B0->Bm : polygon and rank.

All four polygon rewards are therefore genuinely maximum. The H-sum gain on exchanging the two original crossed pairs is exactly one; this respects and sharply realizes the certified theorem, not a gain-two counterexample.

## 4. Complete maximum-prefix combinatorics and exact prices

The maximum A0->Am cap is exactly the consecutive A lane; any switch away and back would require a B->A lag-two step and lose an edge. The maximum B0->Bm cap must use B0c and then consecutive B-lane points, for the same reason. The m maximum A0->Bm prefixes make exactly one A_i->B_(i+1) switch, i=0,...,m-1; any additional B->A crossing loses an edge, and lag exceeding one would also lose. The m-1 maximum B0->Am prefixes begin with B0c and make exactly one B_i->A_(i+2) switch, i=0,...,m-2, using B0c instead of B0 for the first possible switch. These path families include all rank as well as polygon prefixes because the rank pairs duplicate three of the polygon pairs. The active stock consists exactly of these two full lanes plus B0c; p,E2,E1 are auxiliary short witnesses and not active prefix points. The active H-width (and its internal width) is two (except trivial smallest degenerate widths, easily verified): the A lane and B lane including B0c partition it into two chains, and appropriate A_i,B_i are incomparable.

Without restrictions, the active prefix cut min is two, attained by {A0,B0}. One cannot hit the two disjoint full same-lane prefixes by only one point. Moreover this cut is an H-antichain. For internal-only deletion (vertices with actual H predecessor and successor), A0,B0,Am,Bm are excluded. Every two-point cut must choose one A_i with 1<=i<=m-1 and one point on the other lane. If the latter point is B0c, switch A0->Bm from A_(i-1) to B_i, which avoids both chosen points. Otherwise it is B_j with 1<=j<=m-1. An A->B maximum prefix can avoid A_i and B_j iff j<=i-1 (switch at k satisfying j<=k<=i-1). A B->A maximum prefix can avoid them iff i<=j (switch at k satisfying i-1<=k<=j-1, departing B0c for k=0). These alternatives cover every integer i,j. Thus no two-point internal prefix cut exists, even unrestricted in order convexity. Three suffice: {A_i,A_(i+1),B_i} with 1<=i<=m-2 hits both full lanes and prevents both switch avoidances. It is order convex because the A pair is a cover and the B point is incomparable to both. This proves internal price exactly THREE for every m>=3. For m>=7 choose i=3, so actual Hin and Hout of all three selected points are >=3 by the same-lane paths; the central restricted price is also exactly three. Real full directional and convex maxima reduce under these actual deletions; the lower price statement concerns prefix deletion, not arbitrary auxiliary-tail deletion.

## 5. Persistent order-convex two-layer refinement obstruction with true rewards

Use common fractional source offsets s_A=0,s_B=-1/2. They give error <=1/2 on every one of the four true polygon pair terminal values from the exact H matrix; their prefixes inherit the same bound by the suffix-splice argument. These are allowed sharp approximate common offsets. Exact offsets are impossible (crossed strict gain one).

At any integer layer k=1,...,m-2, the candidate union prescribed by the preceding approximate-potential theorem (source-specific grade floor(s)+H(source,v)=k on every actual maximum prefix) is precisely

                       C_k={A_k,A_(k+1),B_k}.

Indeed A0 assigns grade i to A_i and B_i; B0 assigns grade i-1 to A_i (i>=2, after its clone and lag-two switch) and grade i to B_i, i>=1. The additional B0c has grade zero and the other markers are inactive. All three candidate points are mandatory in the exact singleton-intersection refinement:

* A0->Bm switching A_k->B_(k+1) has C intersection {A_k}.
* B0->Am switching B_(k-1)->A_(k+1) (depart clone B0c when k=1) has intersection {A_(k+1)}.
* A0->Bm switching A_(k-1)->B_k has intersection {B_k}.

Each displayed path is truly one of the original longest polygon-critical prefixes. Thus the refinement cannot save any point: its exact cost is three in EVERY such interior level, rather than active width two. For arbitrarily large m there are arbitrarily many levels whose entire candidate is deep internal (Hin,Hout>=3); choose 3<=k<=m-4, giving m-6 such levels. This is a genuine nonstationary-boundary realization of the previously abstract asymmetric-ladder obstruction with true rank/polygon endpoint rewards. Unlike the earlier source/terminal clone-only counterexample, the single mandatory collision repeats through an arbitrarily long central region. It still needs only three deletion points and therefore is not a failure of the absolute six target. It shows that a universal proof finishing by one point per active H-chain lane, or by simply making the positive-jump conflicts sparse over a long safe slab, is insufficient under the proven sharp gain-one condition.

## 6. Native replay

The supplied BigInt coordinate replay verifies GP, all full angular ranks and convex maximum, exact true critical pair set, complete longest-prefix enumeration from the actual H distance recurrence, all internal physical subsets of size <=2, and explicit three-point central/physical separators with recomputation of both maxima. It tests every candidate level's singleton mandatory paths, rather than presuming the abstract switch table is realized. Small and default include m up to 40 and all-size proof is entirely separate from this finite evidence.

    node replay.js small
    node replay.js default
