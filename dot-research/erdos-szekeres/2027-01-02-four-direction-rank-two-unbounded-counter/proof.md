# Four angular observations: an unbounded actual counterexample to the local Hamming intersection conjecture, even with anchor rank two

**Theorem.** For every integer m>=2 there is an explicit planar stock P_m in real general position, with four observation directions in an open semicircle, such that
    |P_m|=m+8, chi(P_m)=K=m+7, N=K-1=m+6,
    (r_0,r_L,r_1,r_2)=(2,3,4,6),
and every common anchor rank equals one; the other pair common ranks are d_L1=d_L2=1,d_12=3. There exist binary centers in dimension N obeying every pairwise compatibility requirement
    dist(c_i,c_j)<=min(N,r_i+r_j-2d_ij)
whose four-ball common intersection has exactly **13** words independent of m. Thus the proposed extension of the local two-/three-ball upper to four directions fails on actual GP stocks for m>=6, with unbounded additive gap m-5 and unbounded ratio (m+8)/13. Four is already sufficient, including an observation of rank two. No hypothesis concerns only an abstract point-set relaxation.

**Scope.** This does not contradict the known two-ball result in main `experiments/erdos_szekeres_20261231/cube.md`; it does not contradict our just-proved three-direction local upper at min rank<=2; it does not imply a counterexample to the Erdős–Szekeres assertion itself. It disproves this particular multi-direction extension with arbitrary compatible centers. The four directions can simultaneously emanate toward four other centers on an open angular semicircle, but we do not claim a global five-cluster packing or simultaneous worst-center obstruction.

## 1. Explicit actual stock

Use the following eight fixed points in increasing x order (indices named for the proof):
    O=(0,0),
    B1=(100,990), B2=(101,989), B3=(102,993),
    C1=(110,1003), C2=(111,1003.6), C3=(112,1004),
    Q=(200,100).
The finite decimals are exact rationals.

Insert between C3 and Q the m points A_i, i=0,...,m-1, defined by
    x(A_i)=113 + i/(10m),
    y(A_i)=1004.3 - (3mi+i^2)/(10000m^2).
They lie in x interval [113,113.1), y interval (1004.2996,1004.3]. Their secant slopes are exactly
    slope(A_i,A_j)=-(3m+i+j)/(1000m)  for i<j,
strictly between -0.005 and -0.003, and strictly descending on consecutive intervals. Therefore the A stock is a strict cap, with no collinear triples. Every coordinate becomes an integer after multiplying by M=10000m^2.

The four actual directions are
    u_0=(0,1), u_L=(-100,1), u_1=(1,1), u_2=(1,0).
They are distinct and lie in a common open upper angular semicircle (the two extreme angles differ by strictly less than pi; the small extension below horizontal to enclose u_2 is allowed). Their three nonanchor threshold slopes are -1/100, 1, and 0. They are generic relative to every actual secant below.

## 2. Exact triple structure and maximum convex polygon

Classify old forward edges (in x order) by the four strict slope intervals
    L: slope<-0.01,
    G2: -0.01<slope<0,
    G1: 0<slope<1,
    H: slope>1.
The entire edge class table, valid for every m>=2, is:
* H: O→every B,C,A point; B_i→B_j except B1→B2; every B→C and B→A.
* L: B1→B2 (slope -1); every B,C,A→Q.
* G1: O→Q (slope 1/2); all C internal edges; every C→A.
* G2: all A internal edges.
This lists all edges once. For exact checks of the nontrivial categories, B3→C3=1.1, the smallest B→C slope, while every B→A slope is >1: the minimum possible B3→A is >11.2996/11.1>1, and the B1/B2 numerators are larger with denominators at most 13.1/12.1. They are all <1.3. The C→A slopes are positive: C3→A lies below 0.3, C2→A below 0.35, C1→A below 1.3/3<0.434; all denominators use the stated x interval. All B,C,A→Q slopes are <-8.9 except B1→Q exactly -8.9, still strictly less than -0.01. O→B,C,A slopes >8.8. The remaining B internal slopes are B1→B3=1.5 and B2→B3=4. The exact C internal slopes are C1→C2=0.6, C1→C3=0.5, C2→C3=0.4. (These inequalities can be checked directly with the rational coordinates, not from approximate numerical samples.)

Every ordinary cup triple is of type L then H, and conversely every consecutive L-H pair is an ordinary cup. To verify this fully:
1. For two H edges, the first exceeds the second. An H pair with initial vertex O has first slope >8.8 and second <=4. Otherwise the only possible consecutive H pairs entirely among B plus next C/A use B1→B3 or B2→B3 followed by B3→C/A, with first 1.5 or4, second <=1.25. The single potential triple entirely among B is L-H. No H starts at C or A.
2. For two L edges, the only possible intermediate vertex is B2, so the first slope -1 exceeds the second slope to Q (<-8.9). All other L edges end at Q.
3. Consecutive G1 triples consist of C internal cap edges or two C vertices then one A. The C cap is strict; C1→C2=0.6 > C2→A (<0.35), C1→C3=0.5 > C3→A (<0.3), and C2→C3=0.4 > C3→A. O→Q cannot be followed.
4. Consecutive G2 edges are the strict A cap. Descending classes automatically give a cap. The only remaining increasing class transition possible is L-H: L edges end at B2 or Q; B2 outgoing edges are all H or L, Q none. A G2 edge ends in A whose outgoing edges are G2 or L only. A G1 edge ends in C,A,Q, none of which has H outgoing. Thus no other ascending transition exists.

Every true cup triple in fact has the first two points B1,B2, and third B3 or any C/A point. There are m+4 such triples. The forward slopes are unequal for every ordered triple, by the strict checks above; this also proves GP of the whole stock for every m. There is no 4-cup, since two consecutive cup triples would require L-H then L-H and their shared edge cannot be both H and L. There is an actual 3-cup, so anchor rank exactly two.

Removing B2 leaves all other m+7 points a strict cap, so chi(P_m)>=m+7. B2 lies strictly inside the triangle O,B1,B3: its y-coordinate at x=101 is above the chord O-B3 (993*101/102<989) and below B1-B3 (991.5>989). Thus not all m+8 points are in convex position. Since deleting B2 explicitly gives m+7, the maximum is exactly K=m+7.

## 3. All directional ranks and common ranks

For a directed view u, orient each edge so its cross product with u is positive, then a visible chain is increasing in the transformed slope dot(edge,u)/cross(edge,u). The directional rank is the maximum edge count. A common visible chain requires every edge to have the same visible orientation in both views. In the three rotated charts the angular branches below have their stated order by explicit coordinate transform (or by the orientation of the cut line):
* For a rightward view with threshold t, reversed edges of original slopes >t form the initial branch of visible-angle increasing chains, and forward edges with slopes <t form the later branch. Each within-branch order is increasing original slope. The reversed part is an original cap from some point p, read backwards; the forward part is an ordinary old cup starting at p.
* For a leftward threshold t, forward original slopes >t form the initial branch, followed by reversed slopes <t. These parts share the endpoint p, and the reversed part is an original cap ending p, read backwards.
These facts follow from transformed slope -t+(1+t^2)/(t-s) for a rightward observation at t (original slope s), and -t-(1+t^2)/(s-t) for leftward. Branch order and strict in-branch monotonicity are immediate.

All three common ranks with the anchor are one: eligible ordinary forward edges are respectively >-0.01, <1, <0. In each eligible set no cup triple of the L-H form exists; each has at least one edge. In particular in the above branch decompositions the original forward cup portion has length at most one.

**Left rank.** Below -0.01, the entire L edge stock is B1→B2, and B/C/A→Q. A longest L-cap has length two (B1→B2→Q), and Q has the eligible incoming edge O→Q of slope 1/2. By the left-view decomposition all left-visible chains have at most one forward edge plus this longest L-cap length two, and the two can be concatenated at Q in their proper branch order. Hence r_L=3.

**High right rank (threshold one).** A longest H-only forward cap path has length three, e.g. O→B1→B3→C1. No longer H-only path exists: O first, then at most two B vertices (B1→B2 is L), then at most one C/A vertex (H cannot depart from these); Q has no incoming H. These are all H edges, and all H-only paths are caps by Section 2. At O there is the forward below-one marker O→Q (G1). Concatenate its one-edge cup to the reversed three-edge cap at O, attaining r_1=4, and the branch bounds give the matching upper.

**Low right rank (threshold zero).** All positive-slope edges are H/G1. They form only caps (Section 2). Longest such cap length six, e.g. O→B1→B3→C1→C2→C3→A0. There can be at most two B vertices, three C vertices and one A vertex after O; Q can only be reached positively from O and is terminal, so cannot improve. All original O→p slopes are positive. Any positive cap path starting at p other than O is extendable to left by O (all positive paths are caps), so its length at most five. O itself has no forward negative marker. Combining reverse positive cap and at most one forward negative edge therefore gives rank at most six, attained by the displayed reverse cap alone. Hence r_2=6.

**Left-right common ranks.** Between opposite left/right observations the common visible oriented edges are precisely forward edges whose slopes lie between the two thresholds. For L and high right, these are G1/G2 (nonempty) and no cup triple. For L and low right, they are G2, nonempty because m>=2, and no cup triple. Both common ranks equal one.

**High-low right common rank.** Common visible edges between the two right observations are initial reversed H (>1) and later forward edges below zero, so the chain is a reversed H-cap starting p plus at most one forward negative edge from p. At O no such negative marker exists. At any other H-cap start p, its H-only cap length<=2 (it can be prepended by O through H; Q has no H path). Thus common rank <=3, and the reverse of the displayed three-edge H-cap attains three.

The complete exact data, in order (anchor,left,high right,low right), are
    r = (2,3,4,6),
    common rank matrix =
      2 1 1 1
      1 3 1 1
      1 1 4 3
      1 1 3 6.
All proofs hold for every m>=2, and N=m+6>=8 exceeds all radii.

## 4. Compatible binary centers with exactly thirteen common words

Identify binary words with their supports in coordinates 0,...,N-1. Let core S={0,1,2}. Choose
    c_0 = empty,
    c_L = {3,4,7},
    c_1 = S union {3},
    c_2 = S union {4,5,6}.
Their weights equal the radii 0,3,4,6 (anchor radius itself is 2). Their pair Hamming distances are
      0 3 4 6
      3 0 5 7
      4 5 0 4
      6 7 4 0.
Comparison with the rank/common data verifies all pair distance upper limits exactly (including anchor pair distances), since N>=8. Thus this is a valid placement of all four centers in the prescribed cube.

The radius-two anchor means only weights 0,1,2 can be retained. The zero word is in every ball. For any nonzero external center whose weight equals its radius, a singleton or doubleton lies in its ball exactly when it intersects that center's support: distance is r+|word|-2*(intersection size), so the criterion is intersection size>=1. No singleton is contained in all three external supports (their triple intersection is empty). A doubleton hitting all three either uses one member of S and one member of c_L (3*3=9 options, because S is in each right center and disjoint from left), or contains no S and therefore must use coordinate3 to hit c_1 and one of 4,5,6 to hit c_2 (3 options, all hit left through3). These cases are disjoint and exhaust possibilities. No unused higher coordinate can occur in such a pair. Thus the intersection has precisely 1+9+3=13 words, independently of m or N.

Consequently every m>=6 gives a strict true planar violation of the four-direction local cube upper (m+8>13). At m=6 there are already 14 actual points with chi13 and N12. The deficit grows without bound with m, despite fixed directional radii and all pairwise common ranks. This is not merely a failure of a particular center assignment algorithm: the proposed upper must hold for *any* compatible placement; these are fully compatible placements violating it. In fact the exact minimum capacity is <=13; no claim that thirteen is the global minimum over all placements is needed.

The result also demonstrates that even low-rank anchors cannot justify a blanket arbitrary-many local strengthening inferred from the (proved) two-/three-observation versions. The obstruction is an additional long strict-cap layer whose secants lie in the gap between the two rightward angular constraints while still below the ordinary anchor threshold relative to the left view. Its cost is invisible in all four individual rank bounds and six pair common ranks, whereas the three external cube support overlaps have empty simultaneous core.

## 5. Native integer replay

The source constructs exact integer coordinates by multiplying by M=10000m^2. For each m it checks all triple determinants in the true stock, classifies every edge by exact BigInt threshold comparisons, verifies the L-H-only ordinary cup classification, independently computes directional and common ranks by angular sorting of directed secants, and uses an all-endpoint cap/cup maximum to compute actual chi. It checks all six Hamming distance caps, then enumerates zero, singleton and doubleton words (these are the entire anchor ball) at the specified dimension with exact bit arithmetic. It confirms exactly the twelve listed pairs and zero. Controls cover m=2..12 in small mode and m=2..100 in default mode; there are 95 strict violating stocks in default. These are independent finite replay controls for the above all-m proof, not the proof itself.
