# All-subset jointly shrunk Hamming condition still fails: actual five-direction same-side rank-two counterexample

**Theorem.** For every integer m>=2 there is an explicit true planar general-position stock P_m, whose maximum convex-subset cardinality is K=m+5, with n=2m+8 points. It has a rank-two north observation and four strictly rightward observations, all in one open angular semicircle. The four right ranks are all four, every anchor/right common rank is one, and every right/right common rank is three. There are compatible binary centers of the respective radii in dimension N=K-1=m+4 whose intersection has exactly m+11 words. Moreover **for every nonempty subset of the five observations**, if each included radius is shrunk by its actual simultaneous common chain rank, those shrunk balls have nonempty intersection. Nevertheless n>m+11 for m>=4, with unbounded excess m-3.

This disproves the arbitrary-many local cube upper even after the hypothesized all-subset common-inner-ball strengthening, not just its pairwise distance formulation. It is an all-same-side example; it does **not** contradict the newly proved mixed-side corrected theorem (`es-mixed-rank-two-joint-corrected`, whose premise includes active directions on both angular sides), the actual three-direction low-rank theorem, the known two-ball result, or the full Erdős–Szekeres conjecture. No global cluster packing is claimed. It also shows that only reducing a direction set by containment or replacing by a few extreme directions is inadequate (all four external balls have their own uniquely omitted singleton).

## 1. Fixed actual source and exact blow-up

In increasing x order, use ten base points p_i (indices 0..9):
    i   x      y
    0  -1082  -9326
    1   2122   2549
    2   2369   8062
    3   4661    555
    4   4967  11596
    5   5319  13289
    6   6790  -8583
    7   7903   9172
    8   8848   4561
    9   9506   5071

Let s=-23343/1471. This is strictly below every base secant slope: the minimum is -21872/1471 (p5→p6), so s is exactly one less. Set epsilon=10^-12. Replace each of p6 and p8 by the m-point strict cap
    p_i + epsilon * (j/m, s*j/m - (j/m)^2),   j=0,...,m-1.
Leave all other eight base points intact. The j=0 member is exactly the original vertex. All these coordinates are exact rationals and multiplication by D=10^12*1471*m² gives explicit integers; for clone index j the extra integer offset is
    (1471*m*j, -23343*m*j-1471*j²).
There are 2m+8 points, all x coordinates distinct, clone indices contiguous in the old order. Within each stack the secant slope from j to k is s-(j+k)/m, strictly below s, in (s-2,s) for distinct j<k, and strictly descending on consecutive intervals.

We justify every strict property for the whole infinite family, not only finitely many m. Every coordinate perturbation from its parent is of absolute magnitude <17 epsilon (|s|+1<17). All original parent edge coordinate magnitudes are below 30000. Thus for any triple with three distinct parents its determinant changes in magnitude by at most 4*30000*34 epsilon +2*(34 epsilon)^2<1. Every nonzero original determinant is a nonzero integer, and all original determinants indeed nonzero (finite exact base verification below). Hence every such triple sign is preserved. Likewise each original edge undergoes coordinate change less than 34 epsilon from its parent difference. Every direction vector used below has coordinate magnitude <10^8, so edge/direction cross products change by at most 2*34 epsilon*10^8<1 and all nonzero parent crosses with those rays preserve sign. The same argument for comparison to rational s (direction vector (1471,-23343)) preserves the strict fact that every edge between distinct parents has slope >s. All within-stack slopes are below s. Therefore mixed triples with two stack members and one different parent are strictly oriented: two members of the earlier stack followed by another parent are a cup, and one earlier parent followed by two members of the later stack is a cap. Three stack members are always strict caps. These observations prove GP for all m and exactly determine every mixed sign and visibility.

## 2. Exact finite base certificate

All the following tables are for the ten integer points in Section 1. They can be reproduced by sorting the 45 ordinary secants using exact cross multiplication. For each start i and index j initialize longest-path edge count U_ii=C_ii=0, other entries minus infinity. Scan forward ordered edges by increasing slope for U (ordinary cups), and by decreasing slope for C (ordinary caps); upon edge p→q update each start i with U_iq=max(U_iq,U_ip+1), or analogously for C. Equal slope distinct edges cannot be consecutive in a true GP path. This is the exact all-endpoint dynamic recurrence. The ten-point base has no degenerate determinant among its 120 triples.

For clarity, the upper triangular rows of the base U+C table (columns after the row index) are:
    0: 2 3 3 4 4 4 5 6 6
    1: 2 3 4 4 4 5 6 6
    2: 2 3 3 3 4 5 5
    3: 2 3 4 5 6 6
    4: 2 3 4 5 5
    5: 2 3 4 4
    6: 2 3 3
    7: 2 3
    8: 2
This gives actual chi=6. The maximum U is exactly 2 (no4cup). The complete list of ordinary cup triples is encoded by their first two indices followed by all possible third indices:
    (0,1): 2
    (0,3): 4,5,7
    (0,4): 5
    (0,6): 7,8,9
    (1,3): 4,5,7,8,9
    (1,4): 5
    (1,6): 7,8,9
    (1,8): 9
    (2,3): 4,5,7,8,9
    (2,4): 5
    (2,6): 7,8,9
    (2,8): 9
    (3,6): 7,8,9
    (4,6): 7,8,9
    (4,8): 9
    (5,6): 7,8,9
    (5,8): 9
    (7,8): 9
Forty triples total. No pair of consecutive listed cup triples forms a four-point cup; neither index6 nor8 starts a cup triple. The smallest second-edge slope among listed cup triples is 510/658 (p8→p9). These exact finite checks and tables are included so that the geometric proof does not depend on a guessed order type or a floating point sample.

## 3. Exact anchor rank and actual chi after blow-up

An ordinary cup that uses no repeat parent projects to a cup of the base. If it repeats a clone parent, the repetition must start the cup: one preceding outside vertex and two in a later clone would be a cap. It uses at most two points of that clone (a strict cap contains no three-point cup). After those two it may have one later vertex, but not two, since a projected cup triple starting at parent6 or8 would be required and none exists in Section 2. Thus maximum cup rank remains two, realized by an old base cup.

For every ordered endpoint pair, a cap and cup with the same endpoints bound the convex hull size by their sum of edge counts; in actual GP their interiors lie on opposite sides of the endpoint chord. A cap with two members of one clone cannot later leave that clone: its last internal slope is below every cross-parent slope, which would form a cup. Hence every cap projects to an old cap, with any repeated parent *only the terminal clone* and at most m-1 additional edges. Every cup projects to an old cup, with at most one additional edge only if its initial parent is one of the clones, by the preceding paragraph.

We now bound every new endpoint pair:
* If distinct parents and the terminal parent is not a clone, its cap adds zero and its cup at most one edge to the corresponding base pair. By the base H table their sum <=6+1=7<=m+5.
* If its terminal parent is a clone and the initial parent is not a clone, cap adds at most m-1, cup zero. Sum <=6+m-1=m+5.
* If the initial parent is 6 and terminal 8, base H(6,8)=3. At most m-1 extra cap and one extra cup edge give <=m+3. (This is the only distinct pair with both ends in clone groups.)
* Within one cloned parent, a cap length at most m-1 and cup length one give sum<=m.
Thus chi(P_m)<=m+5.

Equality is explicit. In the base, take endpoint pair p1,p8 with upper cap through indices (1,2,4,7,8), lower cup (1,3,8). Their slope inequalities are strict, and neither uses clone6. In the expanded stock use the *last* clone member of p8 as common endpoint; the cap ending at it can include all m of that stack in cap order after p7 (cross slope > all internal slopes), while the cup from p1,p3 to the final stack member retains its signs. The cap gains m-1 edges and the cup none; hence their sum is 6+m-1=m+5. Exact K=m+5 as asserted.

## 4. Four rightward ranks, all ordinary and simultaneous common ranks

The five observation vectors in angular order from north clockwise are
    u0=(0,1)
    u1=(9717344,5425316)
    u2=(26653008,-30159936)
    u3=(32946744,-80027132)
    u4=(4023810,-18452229).
Their slopes t1>t2>t3>t4 are strictly decreasing; all u_i for i>=1 have positive x component, and the full direction set lies in an open semicircle. The directions are generic on base edges by exact cross tests, and the perturbation estimates preserve this in the family. All within-stack slopes are below all four thresholds (indeed below every base secant). The rank for any rightward threshold t can be computed as a reversed ordinary cap of original slopes>t from p, followed by an original forward cup of slopes<t from p: these are the two successive slope-order branches in the view chart. In our case this forward portion has length at most one, because every base cup has second slope at least 510/658>t1, and every new cup using a clone repeat has second slope the cross edge from that clone's parent to a later parent. The minimum of those from p6 or p8 is again p8→p9 slope 510/658>t1, preserved as an actual strict threshold comparison. Thus all anchor/right common ranks are at most one, and stack internal edges give one (nonempty) for each.

For each right threshold, let h_i(p) be the longest H_i-only cap starting at p, where H_i means original slope>t_i, and m_i(p) indicate an outgoing forward edge below t_i. The following exact base data are obtained by scanning original edges in *increasing* slope order, updating h_i(x)=max(h_i(x),h_i(y)+1) on H_i edges x→y (suffix cap already processed), and setting marker on the remaining edges. They are also in native base.json controls. In vertex order 0..9:
    h_1 = (3,2,1,2,1,0,2,0,1,0), markers {0,1,2,3,4,5,7}
    h_2 = (3,3,2,2,1,0,2,0,1,0), markers {1,2,3,4,5,7}
    h_3 = (3,3,2,3,2,1,2,0,1,0), markers {2,3,4,5,7}
    h_4 = (4,4,3,4,3,2,2,1,1,0), markers {4,5,7}
The individual right rank is max_p(h_i(p)+m_i(p))=4 in each row. For a pair i<j, common visible edges are reversed original slopes>t_i and original forward slopes<t_j; hence common rank max_p(h_i(p)+m_j(p))=3 for every i<j. These exact formulas include zero-length branch portions.

All these values persist under every clone blow-up. Any H_i cap can use at most one member from each clone, since internal clone edges are all below the thresholds; it therefore projects to an H_i cap and conversely any base H_i cap lifts with any choice of the stack representative. Its height function is precisely unchanged on parents. Low markers are likewise unchanged except for new internal clone markers, but any such source has H_i cap rank 2 (parent6) or 1 (parent8), in every row. Adding a marker at these ranks cannot exceed three, thus cannot raise any old individual rank four or any old common rank three. The base representatives preserve the lower bounds. This proves exact r=(2,4,4,4,4), pair common anchor-right=1 and right-right=3.

For any simultaneous subset of these right directions, the common visible oriented edges and their order equal the intersection for its extreme angular thresholds: initial reversed branch >max threshold, final forward branch <min threshold, as above. This holds for any subset size because all observations lie on this one angular semicircle and each oriented edge is visible on an angular interval. Consequently any subset of at least two right views has joint common rank exactly three. For a subset including anchor and at least one right view, the common oriented edges are forward ones of slopes below the lowest included threshold, hence their rank exactly one by the anchor/right check (nonempty internal clone edges, no low cup triple). Singleton subset joint rank equals its radius. These exhaust all 31 nonempty subsets. This verifies the actual higher-order data analytically, not by assuming arbitrary joint rank equals pairwise rank in a general non-angular model.

## 5. Compatible cube centers: all subset joint conditions and strict failure

Let W={0,1,2,3,4} in the N-dimensional binary cube, N=m+4>=6. Choose anchor center empty with radius2 and for i=1..4 right center c_i=W minus {i} with radius4. All right centers have weight4 and contain coordinate0. Their anchor distances are4, exactly 2+4-2*1, and pair right distances2, exactly 4+4-2*3. Thus every pair compatibility cap holds.

Check explicitly the stronger suggested condition: for every nonempty subset J of observations, shrink each of its radii by the *actual* common chain rank d_J and demand intersection of these shrunk balls.
* J singleton: shrunk radius zero, choose that ball's center.
* J comprises at least two right observations and no anchor: d_J=3, shrunk radii one. The full word W differs from each right center by exactly one coordinate, common shrink witness.
* J includes anchor and at least one right observation: d_J=1. Anchor shrunk radius one and others three; singleton word {0} has distance one to anchor and three to each included right center. It is a common shrink witness.
Therefore all 31 subsets satisfy the strengthened condition. In particular this is not a Bell/Helly failure of the preceding mixed-side repair; it demonstrates that that correction, although sufficient in its proved mixed scope, cannot simply be extended to the all-same-side many-direction setting.

The full five-ball intersection lies in the anchor radius-two ball. Zero is retained by every right ball (their centers have weight equal to radius). A singleton is retained iff it is in every right support, leaving exactly {0}. A two-coordinate word is retained by a right ball iff it hits its support. Hence the valid doubletons are exactly:
* every pair containing 0 (N-1 such pairs);
* every pair of distinct coordinates from {1,2,3,4} (six pairs).
Any pair with neither0 nor two of the latter four fails some right ball. Thus the intersection has size
    1+1+(N-1)+6=N+7=m+11.
As |P_m|=2m+8, violation m-3 is positive for every m>=4 and unbounded. The first example in the family has m=4, n=16, chi9, N8, exact intersection 15, with all subset shrink conditions satisfied. In fact each external center's omitted singleton i is different and is accepted by the other three external balls, so no one of these four can be dropped even if one cares only about their intersection inside the anchor.

## 6. Exact replay and scope

The standalone source computes all parent triples and base rank arrays, constructs exact integer clone families using the above rational scaling, checks GP, computes true chi by all-endpoint slope recurrence, and computes every individual and pair rank by exact visible-angle sorting. It independently computes *every nonempty subset's* common rank by filtering every physical oriented edge through all included direction cross products before sorting; compares against the extreme directions rank and the analytic case formula; then directly tests the claimed joint shrink witness. It enumerates the zero, singleton and doubleton words of the specified N cube and verifies exact intersection size and pair compatibility. Small mode m=2..8, default m=2..60; every one of the 31 conditions is checked per stock. These finite controls are exact and separate from the parametric geometric proof.

The mathematics rules out treating actual common chain ranks, even the complete higher-order subset rank function accompanied by simultaneous inner-ball existence, as sufficient data for a universal arbitrary-placement many-direction local cube upper. It leaves open stronger geometric angle-order data, multiple joint witness structure, or existence of a jointly good global center assignment rather than correctness for every compatible assignment. The four-direction mixed-side obstruction and the positive mixed-side corrected theorem remain intact. No claim about overturning the ordinary Erdős–Szekeres conjecture is made.
