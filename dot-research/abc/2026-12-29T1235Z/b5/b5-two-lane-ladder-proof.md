# A dense two-lane pure-poset ladder: 5N−1 feasible sign states but no large physical clique

## Setting and result

This is a natural candidate for exceeding the 2t clique conjecture, and an exact geometric rejection of that candidate, not a general theorem for all pure posets.

Use t=2N paid pairs (N>=2), named x1,...,xN and y1,...,yN. Normalize bit 1 to make the + pole positive and bit 0 to make the − pole positive. The hidden sign bank W is the exact filter bank of the following two-lane poset: comparisons

    x_i <= y_{i+1}, x_i <= y_{i+2},
    y_i <= x_{i+1}, y_i <= x_{i+2}

whenever the indices exist. They are the cover relations; no other constraints restrict W beyond their consequences. Assume the old clique includes **all** 2(N−1) degree-two descent words

    x_i=1, x_{i+1}=0;
    y_i=1, y_{i+1}=0,

for i=1,...,N−1, using exactly their two original physical pole contacts. Other old words and redundant hidden comparison wires are arbitrary, subject to the precise sign bank W and actual plane geometry, and no direct old-old wires.

There are 5N−1 feasible sign states, of which these 2N−2 descent words each consume exactly one distinct state. The remaining sign states are 3N+1 monotone two-lane cuts with offsets at most one. Merely partitioning the sign bank would therefore suggest room for a clique approaching 5N−1 = (5/2)t−1. Nevertheless in **every actual plane realization** of this ladder containing the descent old words, for N>=4,

    n <= floor((7N+5)/2) <= 4N = 2t.

For N=2,3 the existing exact c(4)=8 and c(6)=12 give the 2t bound; the estimate in this note is for larger N. In particular this candidate cannot give K17 at t=8. The obstruction is not infeasibility of the hidden comparison graph—it has explicit planar physical embeddings at every length—but the restriction on where additional old traces can be placed.

## 1. The exact order and feasible sign bank

Every directed comparison increases the index and changes lanes. Cross-lane precedence holds precisely from a smaller index to a larger index: distances one and two are direct, and larger distances can be obtained using two-step same-lane relations then one extra cross-lane step. Within one lane the precise strict precedence is from index i to index j>=i+2. The distance two and three cases use two cross-lane steps of lengths 1+1 or 1+2, and adding distance two gives every larger distance. No same-lane relation of distance one can exist, since every strict step changes lanes and increases index, so returning to the original lane needs at least two steps. The cross-lane distance-one or distance-two comparisons are covers: any alternate directed path between opposite lanes would require an odd number of steps, and if it has at least three steps its index increase is at least three. All other strict relations just described follow by transitivity.

In any feasible hidden word containing x_i=1,x_{i+1}=0, every earlier x_j for j<=i−1 is zero (since x_j<=x_{i+1}), and every later x_j for j>=i+2 is one (since x_i<=x_j). All y_j for j<=i are zero (since y_j<=x_{i+1}); all y_j for j>=i+1 are one (since x_i<=y_j). This gives one sign state,

    x = 0...(to i−1) 1 0 1...(after i+1),
    y = 0...(to i) 1...(after i).

It satisfies every cover comparison. Swapping lanes gives the unique state for every y descent as well. These 2(N−1) states are all distinct and have exactly one descent. Every other feasible word is nondecreasing in each lane, of the form

    x = 0^k 1^(N−k), y = 0^l 1^(N−l),

where k,l in {0,...,N}. The distance-one cross comparisons are equivalent on such cuts to |k−l|<=1, and all further comparisons are then automatically satisfied. There are (N+1)+2N=3N+1 such cuts. Thus W has exactly 5N−1 states as claimed; the prescribed descent old traces are feasible and pairwise disjoint, each being a singleton.

All covers are mandatory actual comparison wires in any hidden realization of this bank. In normalized pure implication language every comparison is a monotone implication in W (the two extreme assignments make every sign individually feasible). Any strict cover relation x_i<=y_{i+d} with d=1 or 2 cannot be achieved by transitive implications through another coordinate, because it is a cover in the exact semantic order and there are no equivalent distinct coordinates. The direct comparator wire joining x_i^+ to y_{i+d}^− must occur. The same reasoning applies to reversed lanes. This is also the SCC-cover criterion of the earlier implication-normal-form theorem. Redundant extra comparison wires can be discarded without changing W.

## 2. The mandatory physical support graph H_N is planar and its long faces are fixed

Keep all matching edges and the mandatory cover comparison wires, and suppress each specified descent old vertex into an S edge, following its two physical contact arcs. Denote the result by H_N. It has V=4N actual pole vertices. There are 2N matching edges M, 2N−2 descent S edges joining x_i^−--x_{i+1}^+ (and analogously on y), and 4N−6 cover wires H, so E=8N−8 total. H_N is bipartite by actual plus/minus types.

**Every four-cycle in H_N contains a matching edge.** A plus pole in lane z at index i has minus-neighbors in its own lane at indices i (M) and i−1 (S, if existent), and in the opposite lane at i+1,i+2 (H, if existent). A four-cycle corresponds to two plus poles sharing two minus-neighbors. For two plus poles in the same lane they must be consecutive indices i and i+1, with common neighbors the same-lane minus at i (one M and one S) and opposite-lane minus at i+2 (two H). For two plus poles in different lanes at indices i,j, a common minus-neighbor on both possible lanes would require both i>=j+1 and j>=i+1, impossible. Two common minus-neighbors in the same lane occur exactly when the sets {i−1,i} and {j+1,j+2} coincide, i=j+2 (or the lane-swapped form). Again one M, one S, two H occur. These are all four-cycles.

**An explicit sphere embedding.** Write z for either lane, bar(z) the other. For i=1,...,N−2 take the oriented quadrangles

    (z_i^+, bar(z)_{i+2}^−, z_{i+1}^+, z_i^−),
    (z_{i+2}^+, z_{i+2}^−, bar(z)_i^+, z_{i+1}^−).

Take the two additional oriented octagons

    (x1^+,x1^−,x2^+,x2^−,y1^+,y1^−,y2^+,y2^−),
    (x_{N−1}^−,x_{N−1}^+,y_N^−,y_N^+,y_{N−1}^−,y_{N−1}^+,x_N^−,x_N^+).

These face lists give a sphere (for N>=4; the replay also verifies N=2,3). One can check oriented darts directly from the local transitions: at an interior plus or minus pole the incoming-neighbor to outgoing-neighbor transitions are the cycle M→H2→H1→S→M, where Hk means its gap-k comparator edge and S its adjacent descent edge. At plus index 1 the S edge is absent and the first octagon supplies H1→M; at plus index 2 the first octagon supplies S→M; at index N−1 the H2 edge is absent and the last octagon supplies M→H1; at index N the H edges are absent and it supplies M→S. For minus poles, index 1 has just M,S and the first octagon supplies M→S; index 2 lacks H2 and the first octagon supplies M→H1; index N−1 uses the final octagon for S→M; index N lacks S and the final octagon supplies H1→M. All other transitions are exactly as listed in the quadrangles. Each vertex therefore has a single cyclic link using every incident dart once, consecutively oriented faces fit, and Euler characteristic

    4N−(8N−8)+(4(N−2)+2)=2

gives the sphere. Thus there are 4(N−2) quadrangles and exactly two octagons in this embedding. Each octagon involves only the first two or last two levels of both lanes, respectively.

**Uniqueness for N>=4.** Suppress the four physical graph degree-two end poles x1^−,y1^−,x_N^+,y_N^+ in H_N, not the paid pairs as variables (this is only a graph embedding argument). All other poles have degree at least three. The resulting graph K_N is simple: the four new shortcut edges connect same-type pole pairs within a lane at its end, so none duplicates an original edge or another shortcut. We prove K_N is 3-connected.

Consider first the subgraph with just the gap-one comparators, M edges and S edges, keeping the four suppressed-end shortcuts. For each consecutive pair of levels j,j+1 these edges include the ring

    x_j^+,x_j^−,x_{j+1}^+,x_{j+1}^−,
    y_j^+,y_j^−,y_{j+1}^+,y_{j+1}^−,x_j^+.

The first and last rings become six-cycles after the specified endpoint suppressions; all middle rings are eight-cycles. Neighboring rings overlap in the four full internal-level poles. Between any two full levels there are exactly four gap-one/S interlevel edges, a matching between those levels: at each plus pole on the earlier level its H1 edge leads to the opposite-lane minus on the next, and its minus counterpart has an S edge leading to the same-lane plus on the next.

Delete any two vertices of K_N. If their levels are separated by at least two, every ring loses at most one vertex, remains connected, and consecutive rings have surviving shared poles, so their union stays connected. If the deleted vertices lie in adjacent full levels j,j+1, the rings left of the affected ring form a connected block containing all surviving poles of level j and all earlier poles, and the rings right of it form another connected block containing all surviving poles of level j+1 and all later poles. At least two of the four interlevel edges between j and j+1 survive, so these two blocks connect. If the adjacent deleted levels include an end layer, its one surviving end pole has two neighbors at the next full level via the gap-one rings after suppression; at most one was deleted, so it connects to the remaining connected block. The analogous statement holds at the other end.

If both deletions lie in the same full interior level j with 3<=j<=N−2, the unaffected rings on both sides are connected, and each of the two surviving level-j poles has a gap-one/S edge to each adjacent level. Thus they connect the two blocks. If j=2, the right block of rings starting at level 3 is present for N>=4 and each surviving level-2 pole connects to it. An end pole at level 1 whose two gap-one/S neighbors have been deleted still has its actual gap-two comparator edge to level 3, which is wholly unaffected. Thus both end poles also connect to the right block. The j=N−1 case is symmetric. If both deletions occur in the same end level, the entire remaining graph is connected by the intact rings starting at the next full level. These exhaust all possible pairs of deleted vertices. Thus K_N stays connected after removing any two vertices and is a simple 3-connected planar graph.

Whitney's uniqueness theorem for a simple 3-connected planar graph gives its sphere rotation embedding uniquely up to reflection. Reinserting the four degree-two subdivisions accordingly also recovers the physical embedding of H_N uniquely. Hence in *every* physical plane embedding of H_N, its only long faces are the two eight-faces above, with precisely their first-two-level and last-two-level boundary poles.

## 3. Physical singleton sharp restriction

Every additional old word must have positive trace disjoint from the prescribed 2N−2 singleton descent words. Therefore its nonempty trace consists exclusively of the 3N+1 monotone cut states. If one additional old trace has exactly one cut state, it is also a singleton of the full W.

In a poset sign bank, specifying a singleton full state requires direct contact constraints at every minimal 1 and every maximal 0 coordinate (with contact to the opposite physical pole from the desired positive sign). Necessity: flipping an individual minimal 1 to 0, or maximal 0 to 1, still gives a valid filter assignment, so the word cannot distinguish these states unless it fixes that coordinate. Sufficiency: any other 1 is above a minimal 1 and any other 0 below a maximal 0; their signs follow by implication. In our poset this gives explicit necessary contact sets for every cut.

* Equal interior cut k=l with 1<=k<=N−1: maximal zeros x_k,y_k, minimal ones x_{k+1},y_{k+1}, total four contacts.
* Unequal interior cut l=k+1, 1<=k<=N−2: minimal ones x_{k+1},x_{k+2}; maximal zeros y_k,y_{k+1}; all four are necessary. The lane-swapped case is symmetric. For example y_{k+2} is not minimal because x_{k+1} precedes it, whereas the adjacent x_{k+1},x_{k+2} are incomparable. The zero argument is dual.
* The two full extremes have two necessary contacts each. The four offset cuts immediately next to the extremes (k,l)=(0,1),(1,0),(N−1,N),(N,N−1) have three necessary contacts each.

Every additional actual old site lies in a face of the kept physical graph H_N and all its contacted poles lie on that face boundary. This follows by deletion of any other old vertices and redundant comparison wires: original plane wires cannot cross the kept edges, including the arcs representing the suppressed descent words. Every four-face of H_N contains a matching edge by Section 2. Consequently a feasible old terminal cannot contact four distinct physical poles on such a face, because it would require both opposite poles of that matched pair negative. It follows that any interior singleton cut must be realized in one of the two octagonal faces.

The equal interior cuts have requisite contacts at levels k,k+1, so only k=1 or k=N−1 fit the first-two-layer or last-two-layer octagons. Each unequal interior cut uses the three distinct levels k,k+1,k+2 among its necessary contacts, so none can fit either octagon. Thus at most two interior singleton cut labels are possible. Allowing all six boundary cuts as singleton labels gives a total of at most eight singleton additional old words. This conclusion uses actual mandatory physical faces, not a generic unsigned contact graph, and is insensitive to any redundant comparator wires that the original realization added.

All other additional old traces consume at least two cut states. Since they are pairwise disjoint subsets of the 3N+1 states, their total r is bounded by

    2r−8 <= 3N+1,
    r <= floor((3N+9)/2).

Adding the 2N−2 specified descent olds proves n<=floor((7N+5)/2). For every N>=4 this is at most 4N=2t.

## 4. Independent exact replay and limitations

Standalone JavaScript verifies the explicit sphere faces for N=2,...,32: 31 banks, 7,936 darts, 2,108 cyclic vertex links, 1,860 quadrangles, 62 octagons. It independently checks all 34,006 two-vertex deletions of the suppressed core for N=4,...,24, and all 1,860 four-cycle candidates through N=32 contain a matching edge. For N=2,...,8, it enumerates the full sign cube and obtains exactly 168 feasible states across seven banks, including 56 individual descent states and 112 cut states; it verifies every minimal-1/maximal-0 singleton word by exact sign comparisons. There are exactly eight monotone singleton contact sets cofacial with the explicit physical embedding for N>=3 (seven for N=2), consistent with the universal argument for N>=4. The bound arithmetic is checked up to N=32 and the graph proofs are independent of these finite lengths.

This is a meaningful falsification of a potential superlinear-capacity design: its pure sign bank and all scarce descent states really exist, and its obligate physical comparison/suppression graph is planar. The failure of the larger clique is specifically the physical embedding's placement of future old words, even though the majority-closed sign bank has 5N−1 states. We do not claim this family exhausts the general pure-poset problem, nor exact optimality of the obtained upper line for every N. It only excludes a concrete unbounded and structurally natural candidate for surpassing 2t.
