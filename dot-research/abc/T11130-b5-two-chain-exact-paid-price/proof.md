# Exact minimum paid price for the two nested interval-chain family of universal-center B5

**Status: theorem.** For every integer m >= 2, the explicitly specified circular ground graph below, with d=5m ground roots and one universal old center x, has minimum paid-pair price
$$
t_{\min}=(5m^2+m+2)/2=d^2/10+d/10+1.
$$
There is a physical realization attaining that value. This is an exact family theorem, not a sharp worst-case coefficient or unrestricted B5 result. It strengthens the previous forced-intersection lower-bound packet by three banks, and replaces its relatively large feasibility witness by an optimal compressed grid. All comparisons in the realizing network have at least one hidden endpoint. The ground boundary order is fixed; no reordering or extra old terminals are introduced.

## 1. Model and exact family

An old root has source literal a+ and terminal literal a−, with no transit through old roots. A paid physical pair is two matched hidden poles, each other's opposite literals. A comparison between physical literals p,q induces directed arcs p→q* and q→p*. Thus every path has a reversed contrapositive path. Work in a disk with all old roots on its boundary in the stated order, the physical comparison and matching edges embedded without crossings. A requested old pair a,b means a+→b−, equivalently b+→a−. No old self a+→a− is allowed. No direct old-old comparison is allowed.

Set s=2m, d=5m. The ground order, using positions 1,...,d, is
$$
L_1,\ldots,L_s,M_1,\ldots,M_m,R_1,\ldots,R_s
$$
and x lies in the return gap between R_s and L_1. The ground graph G is exactly the union of the following 2s rectangles on adjacent intervals:
- for each L_i at position i, demand the edges from L_i to every root in B_i=[i+1,2s-i+1];
- for each R_j at position s+m+j, demand the edges from it to every root in A_j=[s+m-j+1,s+m+j-1].

All ground labels are neighbors of x. There are no other demands. Left roots form a clique, right roots form a clique, middle roots are independent. For a cross pair L_i,R_j the exact condition is
$$
i+j\le s-m+1 \quad\text{or}\quad i+j\ge s+m+1.
$$
For middle roots the left prefix and right suffix rules above are the only ground demands. This definition is all that is needed; the earlier R4 compatibility theorem is not needed for the new construction.

## 2. Intrinsic positive labels and adjacent hinge endpoints

In any exact realization of this family let P be the literal reachability set from x+. It contains at most one literal of any hidden pair: if both h and h* were reached, the contrapositive of x+→h gives h*→x−, a forbidden x self. It is forward-closed. Write P* for its mates, a backward-closed set disjoint from P. Every old ground terminal is in P and every ground source is in P*. For v in P define D(v)={ground positions a : v→a−}. Any productive D(v) (nonempty) is a contiguous interval. To see this, take two directed branches from v to the extreme old roots a,b. Choosing a directed predecessor tree makes their common-prefix deletion a simple physical arc from a to b; projection after contracting physical mating edges is injective on P. For any old root c strictly between a,b, a directed x→c path must meet this arc since the endpoints x,c alternate with a,b. At that meeting the positive literals are identical, so v reaches the suffix to c. Shared physical edges yield the same conclusion at an endpoint. Old terminals cannot be transited. Thus every middle root c is in D(v).

For an arbitrary actual demanded edge a,b, take a simple directed literal path from a+ to b−. Its prefix in P* ends at u*, and suffix in P begins at v. All intermediate literals are outside P union P*, which we call neutral. Its endpoints yield a productive hinge between D(u) and D(v): for any p in D(u), q in D(v), concatenate p+→u* (contrapositive), the neutral middle path and v→q−. So every such cross pair is demanded. The two D intervals are disjoint, else an old self is obtained. Moreover they are adjacent. If there were an intervening old ground root c between the two intervals, choose the last root of the left interval and the first root of the right interval. The corresponding path through the hinge, taking the contrapositive direction if needed, physically separates x from c. This is a simple physical arc: any directed path between old roots that visits a literal and its mate forces old self by contraposition of its initial prefix, and repeated identical literal states can be erased. In fact on the three P*, neutral, P segments one can separately erase repetitions; distinct segments use disjoint states and cannot use both mate states as just noted. A positive x→c path must meet this arc. It cannot meet a neutral physical pair (such a pair then would have a mate in P). On the P suffix the meeting is reachable from the right endpoint bank, so D(v) would include c. On the P* prefix, the corresponding positive state is reachable from the left endpoint bank by reversing that prefix, so D(u) would include c. Both contradict the gap. Hence a productive hinge induces precisely a rectangle on two nonempty adjacent D intervals, with the chosen old a,b lying on opposite sides. It may have hidden or old endpoint states; when both endpoints are old, a hinge must contain at least one hidden neutral pair, because a direct old-old comparison is forbidden.

## 3. Forced non-singleton labels

This is the lower mechanism of the preceding general positive-interval meet packet, repeated for completeness.

The edge L_i to b_i=2s-i+1 is demanded. Any actual hinge rectangle containing it must have cut exactly after i: when i<s a later cut would put L_(i+1) on the left and b_i on the right, although they are not adjacent in the ground graph. If b_i is middle, its position exceeds L_(i+1)'s left-prefix end by one. If b_i is right root R_j, the sum (i+1)+j=s-m+2 lies strictly between the permitted corner intervals (because m>=2). For i=s the two roots are consecutive, so the cut is automatically after i. The right interval therefore starts i+1 and reaches b_i. It cannot extend to b_i+1, which misses L_i by the same prefix rule or the same forbidden cross sum. Thus the positive right endpoint state of this actual hinge has exact D=B_i. Reflection gives every exact A_j as left endpoint state of the hinge for the demanded pair a_j=s+m-j+1 to R_j. For completeness the obstruction to an earlier cut there is the missing edge a_j,R_(j−1) for j>1; the obstruction to extending the left interval to a_j−1 is its missing edge to R_j. Each such cross pair has sum s+m, strictly in the forbidden band, or misses by one in the middle suffix rule.

Apart from B_s={M_1} and A_1={M_m}, all these labels contain at least two old roots. They must be hidden positive states and use distinct actual paid pairs. They are all different: B_i and A_j could have equal starts only if i+j=s+m, and equal ends only if i+j=s-m+2, incompatible for m>=2. There are 4m−2 forced non-singleton parents.

If two positive states have crossing intervals [l,b] and [a,r], l<a<b<r, they have a genuine common positive descendant with exact interval [a,b]. Indeed their actual pairs of directed descendant branches form simple alternating-endpoint arcs. They meet at an interior physical pair, carrying the same positive literal in both trees. The meeting cannot lie on the first branch toward l (would give the other state l) or on the second branch toward r (would give the first state r). It therefore lies on both the first branch toward b and second toward a, and its D is exactly [a,b] by contiguity and inclusion in both parents. There is no reliance on crossing a particular straight-line layout. Since the four old endpoints are distinct and no old transit is permitted, the meeting is a hidden paid bank.

For counting use the nested decreasing chain A'_k=A_(s+1−k)=[m+k,5m-k] for k=1,...,s. The strict crossing overlap with B_i occurs exactly when |i-k|<=m−2 and i+k<=3m. In the 2m by 2m index square the band |i-k|<=m−2 contains 4m²−(m+1)(m+2) cells. The remaining excluded upper corner i+k>=3m+1 inside the band has m(m+1)/2−2 cells, by setting u=2m−i,v=2m−k, u+v<=m−1, excluding just (m−1,0) and (0,m−1). Thus the count is
$$
c=(5m^2-7m)/2.
$$
Each intersection label [m+k,4m-i+1] is distinct and is not any parent: equal end with B would force i, and equal start with A' would force k, but the other boundary is strictly clipped. Each contains at least two old roots and consumes its own hidden pair. A physical pair has only one positive state, so counts cannot be shared. Every exact physical realization therefore uses at least c+4m−2 distinct paid pairs for these labels. Let C denote the counted choice of one actual pair per such distinct label. Every counted interval omits both L_1 and R_s; every B_i interval ends at or beyond M_1, and every A'_k ends at or beyond M_m; each counted crossing intersection ends at or beyond M_1.

## 4. Three additional banks are unavoidable

Consider the two demanded adjacent edges e_L=L_s M_1 and e_R=M_m R_1. Their endpoints are four different old roots (m>=2). Every combination required by either cross-switch is forbidden:
- L_s R_1 and M_1 M_m are absent (for the former the sum s+1 is in the missing band);
- L_s M_m and M_1 R_1 are absent because B_s={M_1}, A_1={M_m}.

Consequently any directed carriers for these two demands are disjoint in physical hidden pairs. If carriers visit the same literal h, swapping suffixes gives the first forbidden pair set. If they visit opposite literals h,h*, reversal by contraposition gives the second forbidden pair set. Explicitly with paths a+→h→b− and c+→h*→d−, reverse the latter prefix c+→h* to obtain h→c−, and reverse the former suffix h→b− to obtain b+→h*, followed by h*→d−. These are the forbidden a,c and b,d demands. Neither argument uses old transit.

On the e_L hinge, the two adjacent interval endpoints must have cut exactly at position s. Its left D is some interval contained in [1,s] and contains L_s. Its right D is exactly {M_1}, since L_s misses M_2. None of these possible labels equals a counted label from Section 3. If either endpoint is hidden, choose that pair as an additional paid pair h_L. If neither is hidden, choose a neutral hidden pair on the actual hinge (one must exist). Thus h_L is either neutral, or a positive pair whose D is contained in [1,s] and contains L_s, or a singleton M_1. In all cases h_L lies on the e_L physical carrier and is not in C. Similarly obtain h_R on e_R, neutral or with positive D contained in [s+m+1,d] containing R_1, or singleton M_m. It is not in C either. The two pairs are distinct by the preceding carrier argument.

Suppose for contradiction that only c+4m pairs suffice. Since C has size c+4m−2, the ONLY other paid pairs would be h_L,h_R. Consider the last internal literal on an actual x+→L_1− path. It exists because no direct old-old comparison is allowed; it is a hidden positive state with D containing L_1. None of C has such a label, and h_R does not have one, even if it is neutral. Thus it must be the positive state of h_L. Because h_L then cannot be neutral or singleton M_1, its D contains L_s and lies in [1,s]. By contiguity its D is exactly [1,s]. But the already forced B_1=[2,2s] strictly crosses [1,s]: 1<2<s<2s. Section 3's actual crossing meet theorem forces another hidden positive label [2,s]. This is not C since it ends before M_1; it is not h_L since its start differs; and it is not h_R by the explicit right-label alternatives. Contradiction. This proves the lower bound
$$
t_{\min}\ge c+4m+1.
$$
This final step does not require that an optimal physical network be a grid or have a common positive root bank. It uses only exact reach labels, actual paths and the cross-switch obstruction.

## 5. Compact physical upper construction

### 5.1. Downset of a grid of interval-label intersections

Extend the two chains by B_0=A'_0=[1,d]. For 0<=i,k<=s, put
$$
I_{ik}=B_i\cap A'_k
$$
and create a grid vertex g_(i,k) iff the intersection is nonempty. This is a downset: whenever a vertex exists so do all coordinatewise earlier vertices. Draw the grid at integer coordinates (i,k), positive directed edges from g_(i,k) to g_(i+1,k) and to g_(i,k+1) if the target exists. These edges are the positive bank DAG edges, not yet physical comparisons.

Add the old leaves and special hinge edges as follows (we refer to geometry before contracting equal labels):
- for i=1,...,s place L_i just below the bottom chain edge g_(i−1,0)→g_(i,0), at (i−1/2,−2/5). Add the positive edge g_(i−1,0)→L_i and the special hinge L_i—g_(i,0). This makes an exterior triangle on the chain edge;
- for j=1,...,s set k=s+1−j, put R_j just left of the left chain edge g_(0,k−1)→g_(0,k), at (−2/5,k−1/2). Add g_(0,k−1)→R_j positive and special hinge R_j—g_(0,k);
- for each middle position r=s+1,...,s+m, the maximal cell containing r is (i_r,k_r)=(2s+1−r,r−m), with I exactly {r}. Both successors are absent. Put M_(r−s) at (i_r+3/10,k_r+3/10) and add positive edge from its maximal cell to it;
- place x at (−1/2,−1/2) and add positive x→g_(0,0).

All these edges embed in the plane without crossings. The rectangles' triangles occupy disjoint open exterior strips of unit extent, and each middle leaf lies in its maximal cell's northeast unit square, containing no other grid edge or leaf. The northeast frontier maximal cells occur in decreasing i and increasing k, because the nonempty grid is a downset. Walking from the bottom chain around the outer frontier to the reverse left chain thus visits the middle leaves in increasing r; the triangular old roots occur in left-increasing and right-increasing order. The southwest x leaf lies in the remaining arc. More formally a small boundary of a regular planar neighborhood of the grid downset traverses its two axis boundaries and then the monotone staircase of its maximal cells; the outside triangles and pendant leaves replace those portions by exterior detours. The old roots have exactly one outer corner each at this stage, so connect consecutive old roots by an exterior decorative subdivided rim in this cyclic order. This rim is for auditing disk geometry only and induces no literal transitions.

### 5.2. Physically contract duplicate labels

If two grid vertices have identical interval label I, their coordinatewise maximum has the same label (its interval is the intersection of both labels). Any monotone path from either to the maximum has that same label by nested inclusion. Thus the induced equal-label grid subgraph is connected. Contract a spanning tree of its genuine grid edges to one plane vertex, for every distinct label. Perform the contractions on the embedded graph with all old leaves/triangles/rim already installed. Plane edge contraction and deletion of resulting loops and redundant parallel edges preserve the plane embedding. All old roots remain distinct; the old rim is untouched. Retain the original bottom and left chain edges if any parallel edges are removed. Each such axis edge joins strictly distinct labels, so it is never contracted. Its exterior triangle has three distinct vertices and survives, with its hinge incident to the bank next to the incoming positive axis edge; this adjacency persists since the interior of that triangle contains no edges being contracted. All surviving positive bank-to-bank edges strictly decrease their interval label. We do not claim that equal-label contraction is valid for arbitrary neutral-port patterns; the exterior triangular placement here is what makes it valid.

After quotienting, the exact set of positive descendant old roots of each bank is its interval label. To check this directly, for any ground position r consider the maximal inclusion indices i_r=max{i:r∈B_i}, k_r=max{k:r∈A'_k}. Every I_(i,k) containing r has i<=i_r,k<=k_r; a monotone path to that maximal cell stays among nonempty labels (all contain r). For a left root L_i, that maximal cell has label B_(i−1): its indices are i−1 and max(0,i−m), and intersecting these labels leaves B_(i−1) unchanged. Likewise the maximal cell for R_j has label A'_(s−j). Hence the old leaf attached on the corresponding axis predecessor is actually attached to the same quotient label as its maximal cell. Middle roots already attach at their maximal cell. Every bank containing r therefore reaches r by the quotient path. Conversely every positive edge leads to a sublabel, and each old leaf edge is issued from a label containing that leaf, so no other old root can be reached. This also shows every surviving grid bank is reachable from x and leads to an old sink.

For every interior middle root M_a with 1<a<m, its maximal singleton label is not an axis hinge target and has only one outgoing positive edge, to that old root. It has no hinge. Contract that edge to identify the bank with the old root, remove its bank label, and keep the old root as sink. The two extreme middle singleton targets g_(s,0),g_(0,s) remain banks, even if their original maximal cells were at other coordinates. These contractions preserve all descendant root sets of all remaining banks and the actual outer rim, and remove precisely m−2 paid banks.

### 5.3. Split each quotient bank into true matched physical poles

The positive graph after quotienting and singleton absorption is acyclic, with unique source x, each other vertex reachable from x, and every internal vertex reaching an old sink. Ignore decorative rim and special hinge edges for the moment. Attach an auxiliary exterior common sink z with directed incoming edges from the old ground roots; these can be drawn without crossings outside the old cyclic rim, since all those vertices are on the outer face of the positive embedding. This edge set and z are temporary and not physical comparisons. The resulting graph is an embedded DAG with unique source x and sink z.

At any internal vertex incoming positive edges form one contiguous circular block and outgoing positive edges the other (plane bipolar bimodality). A direct proof: if two entering and two leaving edges alternated, choose paths from x along the two entering edges and retain their disjoint final branches from their last common vertex. They form a simple Jordan cycle bounding the two leaving edges on opposite sides. A DAG path from either leaving edge toward z cannot meet that cycle again because a meeting with the entering paths would create a directed cycle. The two paths thus cannot reach the same z. This contradiction gives bimodality. Removing z preserves the block structure.

Each special hinge incidence at a hidden bank belongs to the incoming block: it is placed next to its incoming axis chain edge on the exterior triangle, as proved above. No hinge joins two hidden banks in this construction. Thus putting all incoming and hinge incidences on one negative pole and all outgoing incidences on one positive pole is physically possible without crossing any edges, by splitting the single vertex inside a sufficiently small disk and joining the poles by a matching edge. For a positive graph edge from bank u to bank v, use a comparison from u+ to v−, giving literal arc u+→v+ and its reverse mate arc v−→u−; for old x or an old sink use its actual source/terminal incidence in the same convention. A positive edge ending at ground old a is physically comparison u+—a+, giving u+→a− and a+→u−. A special hinge L_i—g_(i,0) physically compares L_i+ with the bank negative pole; analogously for R_j. All old-old comparison prohibition conditions hold. The auxiliary z and its edges are removed. The decorative rim remains only as an outer embedding certificate.

The only ground-to-ground transitions are reverse positives followed by a single special hinge and positive descendants, or their contrapositives. In fact every special hinge is incident to an old root, so it either leaves the starting old source into the positive region or arrives from the negative region at the ending old terminal; no other old root can transmit. Positive regions have no outgoing arcs into negative ones, and reverse positive regions have no means to switch except a special hinge. The resulting ground demands are precisely L_i × D(B_i) and D(A_j) × R_j. By the exact interval computation these are the declared G, no old self is created, and x reaches all ground old terminals. The contrapositive x relations are automatic. This proves exact physical feasibility.

## 6. Exact bank count

There is one full interval label. The 2s=4m labels B_i and A'_k are all distinct, including the two extreme singleton middle targets. All intersections where one interval contains the other give one of these labels, including endpoint equality. A nonnested intersection cannot have the opposite strict ordering a_A<l_B<=r_A<r_B: the strict endpoint conditions would require both i−k>=m and k−i>=m. Thus a new label must be of the strict ordered form l_B<a_A<=r_B<r_A. Its length at least two case gives exactly the c labels counted earlier. Its singleton case has i+k=3m+1, |i-k|<=m−2, or equivalently u+v=m−1, excluding the two extremes. There are m−2 such singleton labels, each a different interior middle root. These are precisely the singleton banks absorbed into their old sinks in Section 5.2. The total after absorption is then
$$
1+4m+c+(m-2)-(m-2)=c+4m+1.
$$
This equals Section 4's lower bound and proves the claimed price for every integer m>=2.

## 7. Independent native checks

The self-contained `replay.js` uses exact integer-coordinate circular comparisons and constructs the actual grid, all exterior triangles, leaves and rim; performs plane rotation splicing for equal-label contractions (including parallel-edge cleanup), absorbs the interior singleton leaves, checks the exact bank labels by directed positive BFS, checks the two polarity blocks at every hidden pair, and creates actual physical comparison/matching edge lists and rotations. It independently traverses every physical face and checks Euler and the prescribed outer rim, and reconstructs literal arcs from comparisons and mates to check every old pair and every old self. It then separately recovers actual parent-label hinges and every forced strict-overlap common descendant using literal BFS, verifies the two exceptional old carriers have disjoint physical pair sets, and finds the actual full root as the third exceptional bank. Run `node replay.js` to reproduce `native-summary.json`. The m=2 full physical graph/rotation and contracted face walks are included.

|m|d|exact paid|actual strict meet labels|physical darts|
|---:|---:|---:|---:|---:|
|2|10|12|3|146|
|3|15|25|12|260|
|4|20|43|26|404|
|6|30|94|69|782|
|8|40|165|132|1280|
|10|50|256|215|1898|
|16|80|649|584|4472|
|24|120|1453|1356|9584|
|32|160|2577|2448|16616|
|40|200|4021|3860|25568|

The proof covers all m, not just these ten sizes; the native controls are independent physical incidence and literal checks of the construction. The earlier interval meet theorem and R4 general universal-center feasibility remain separate tools; this packet does not establish the precise global worst price constant, nor does it assert the optimal compact bank normal form for arbitrary covers.
