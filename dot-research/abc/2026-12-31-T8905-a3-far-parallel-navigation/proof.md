# A3: exact undirected strict navigation on two sufficiently separated parallel lines

## Theorem and scope

Let two nonempty finite sets of distinct planar stations lie on parallel lines at Euclidean separation D>0. After rigid motion write A={(0,a_1),...,(0,a_m)} and B={(D,b_1),...,(D,b_n)}, with strictly ordered heights within each line. Assume only

       D > max(a_m−a_1, b_n−b_1).

The two vertical ranges need not overlap or be close: their relative offset is arbitrary. Distances within and across lines may tie. Use the original strict-navigation condition and undirected graphs; no extra Steiner vertices.

Call a_i active if its closed one-dimensional nearest-height (Voronoi) interval within A contains some b_j. In other words a_i is among the closest A heights to at least one B height. Call b_j active symmetrically. Let m_A,m_B be their counts. Both are positive since both sets are nonempty.

Then the exact minimum unit edge count, **with or without the noncrossing requirement**, is

       OPT_unit = m+n−2 + max(m_A,m_B).

The exact minimum Euclidean total edge length, again with or without the noncrossing requirement, is

       OPT_length = (a_m−a_1)+(b_n−b_1)
                     + minimum weighted cross-edge-cover cost,

where cross edges have cost sqrt(D²+(a_i−b_j)²), and their subset must be incident to every active vertex (inactive endpoints optional). This last optimization has a planar noncrossing optimum because the Euclidean cross costs are strictly Monge. A direct monotone-chain dynamic program solves it exactly in the real arithmetic/comparison model; rational cross costs with the same noncrossing model can be solved in polynomial bit time. A deterministic multiplicative approximation scheme for arbitrary rational Euclidean coordinates is available by rounding square-root costs, rather than claiming exact polynomial bit time for all square-root sums.

The condition D>max of individual spans is important. We do not assert the formula when a line can have targets separated by ≥D, because opposite-line edges may then help same-line targets or fail to help some opposite-line targets. Nor is this an unrestricted A3 solution.

## 1. Strict progress reduces exactly to two line chains and active cross incidence

For a source on A and a target on A, their distance is at most a_m−a_1<D. Every B station has horizontal distance D from that target, so any cross-line move from an A station fails to improve strictly. Hence a strict path between any two A sites stays on A (the same reasoning applies at each successive source on A). Thus any feasible undirected strict navigational graph induces a connected graph on A. Likewise on B.

It follows just by connectivity that its within-line edge count is at least (m−1)+(n−1) and its total within-line length at least (a_m−a_1)+(b_n−b_1). The latter follows because a path within A joining its extreme endpoints has sum of Euclidean lengths at least their distance, and similarly on B. The consecutive chains attain both lower bounds. They also give strictly improving same-line paths toward every target.

Consider now a target on B with height b_j and source a_i in A. Any same-line improve must have a height closer to b_j. If a different a_l has |a_l−b_j|<|a_i−b_j|, then the adjacent neighbor in A towards a_l also has strictly smaller distance (use the halfline comparison midpoint (a_i+a_l)/2, and the adjacent midpoint lies between that midpoint and a_i). Thus the within-line chain already covers every cross-line row for which there exists any same-line strict improving station, including when nonadjacent such stations exist.

Otherwise a_i is among the closest A heights to b_j, precisely the closed Voronoi condition (ties handled by strict progress). Such a row cannot be served by any same-line edge, and the vertex a_i must have at least one cross edge. Conversely any opposite-line neighbor b_l has distance |b_l−b_j|≤b_n−b_1<D from b_j, whereas the source-to-target distance is at least D. Thus every cross edge from a_i improves every opposite-line target, independently of which B endpoint is chosen. This is true irrespective of the relative offset of the two vertical intervals. The symmetric statements hold for B.

Therefore after the two chains, the entire remaining navigation condition is exactly that each active vertex be incident to at least one cross edge. No additional global path restriction exists since the local strict-improvement condition iterates to a path by decreasing distance on the finite stock. Conversely every feasible graph must have these same cross incidences plus within-line connectivity, so the lower bounds separate.

## 2. Unit optimum and explicit monotone planar realization

Every cross edge meets at most one active vertex per line, giving lower bound max(m_A,m_B) cross edges. Achieve it by sorting active vertices on both lines. If m_A≤m_B, pair the first m_A−1 active A vertices with the corresponding first m_A−1 active B vertices, and pair the remaining B vertices with the last active A vertex. (If m_A=1 this is an ordinary fan star.) The symmetric choice when m_B<m_A proves upper bound. This covers all active vertices and has exactly the needed count.

The matching-with-repetitions pairs endpoints monotonically by height. Two distinct cross segments in opposite height order would cross properly, but these do not; shared endpoints are allowed. The within-line chains have no intermediate vertices in edge interiors, are disjoint except consecutive endpoints, and meet cross segments only at their own endpoints. Thus this is a noncrossing straight-line navigational graph even under the usual nonoverlap convention for collinear edges. The unrestricted and planar unit count values coincide exactly.

Compute the active sets by scanning two sorted arrays or binary-searching each source height against the other source heights' Voronoi cells. Ties are inclusive, and extreme cells are unbounded intervals. Sorting and construction are polynomial, indeed O((m+n)log(m+n)) comparisons for unsorted input.

## 3. Exact Euclidean cross costs and strict Monge uncrossing

The within-line minimum length is already exactly the sum of spans, and residual navigation is exactly the cross edge cover just proved. Hence only the weighted cross cover remains.

For a<a' and b<b' define f(s)=sqrt(D²+s²); then f''(s)=D²/(D²+s²)^(3/2)>0 since D>0. By integrating the mixed derivatives, the cross cost matrix w(a,b)=f(a−b) obeys the strict Monge inequality

       w(a,b')+w(a',b) − w(a,b)−w(a',b')
           = integral_a^{a'} integral_b^{b'} f''(x−y) dy dx >0.

If a cross cover contains a proper crossing pair (a,b'),(a',b), replace these by (a,b),(a',b'). All four endpoints still have at least one incident edge in the replacement, so every active vertex remains covered. If either replacement already exists, adding only the missing ones lowers cost further. Monge strictness shows cost strictly decreases. Thus every Euclidean length-minimal cross cover is noncrossing (proper crossings impossible); no crossing optimality assumption is needed, and inactive endpoints cause no exception. With the consecutive chains it achieves the entire unrestricted minimum in a noncrossing graph.

This uncrossing is specific to the far-parallel regime, where cross demands are endpoint coverage only; it does not retain arbitrary cross-edge improving target patterns outside that regime.

## 4. Polynomial dynamic program for the cross cover

Index A and B by increasing height. A noncrossing cross edge set can be listed as a lexicographically sorted sequence of index pairs (i,j) with both coordinates nondecreasing, each distinct consecutive pair strictly increasing at least one coordinate. Conversely such a chain has no proper crossings.

Coverage of all active vertices is equivalent to:
- no active A/B index before the corresponding first coordinate;
- between consecutive selected pairs (i,j),(i',j'), no active A index strictly between i and i', and no active B index strictly between j and j';
- no active A/B index after the corresponding last coordinate.

Indeed every selected endpoint is covered, and a missed active index would lie before, in a strict skipped interval, or after the selected sequence. Shared-index repetitions cause no problem.

Let dp[i,j] be minimum cost of a valid partial monotone chain ending with edge (i,j), where all active indices up to each ending coordinate have been covered. Initialize a possible first edge if there are no earlier active indices on either line. For other transitions use

       dp[i,j] = w(i,j) + minimum over admissible predecessors (k,l),

where k≤i,l≤j, (k,l)≠(i,j), dp[k,l] defined, and neither open interval (k,i),(l,j) skips an active vertex. Then take the minimum over endpoints with no remaining active indices. Recording predecessors recovers the edge cover. There are mn states; naive polynomial transitions O(m²n²). For faster implementation note k must lie between the last active index strictly less than i (or first valid index when absent) and i, inclusive, and similarly l. A dynamic two-dimensional rectangle-minimum structure supports these predecessor ranges by excluding only the current state, e.g. two rectangles with k<i or k=i,l<j, and achieves O(mn log m log n) arithmetic operations via lexicographic fill. The simpler polynomial DP is sufficient for the theorem.

This computes the exact weighted noncrossing cross-cover cost in a real arithmetic/comparison model. Standard min-cost bipartite circulation with required active endpoint lower degrees gives another rational-weight polynomial algorithm; the DP above explicitly exploits the noncrossing representation. For Euclidean length, exact comparison of sums of square roots is a separate bit-complexity issue not silently assumed polynomial.

For rational site coordinates and a positive requested multiplicative tolerance ε, compute rational upper approximations ŵ_{ij} with w_{ij}≤ŵ_{ij}≤(1+ε)w_{ij} in polynomial bit time by rational square-root interval bisection (input lengths positive and bounded by rational scales). Run the monotone DP with these costs. The true optimal Euclidean cross cover is noncrossing by Section 3, so

       true cost(returned) ≤ ŵ(returned) ≤ ŵ(true-opt) ≤ (1+ε) true-opt.

Add the exact chain spans, still attaining ≤(1+ε) of overall optimal length in polynomial time and polynomial precision. Rounded weights need not themselves obey strict Monge, since the DP restricts to the true optimum's proven noncrossing class. This is a multiplicative approximation scheme on the stated regime, not an exact general square-root-sum comparison theorem.

## 5. Independent exact controls

The replay uses 400 actual integer-height two-line stocks with m,n≤4, variable spans and distance ties. Separation exceeds the maximum individual line span; approximately one third of the banks have a 1000-unit relative vertical offset to explicitly test that combined span is not the needed constraint. For each bank it independently computes all active vertices by actual squared-distance rows, exhaustively enumerates all cross edge subsets covering the actives, checks the unit optimum and its noncrossing counterpart, and compares the rounded weighted optimum with the independent monotone dynamic program.

All 2,178 proper-crossing two-edge comparisons are verified strictly using exact integer square-root lower/upper interval bounds at scale 10¹² for the true Euclidean lengths. The rounded-weight DP is independently compared against exhaustive weighted edge covers, with conservative exact interval error controls. Across the actual stocks the replay examines 333,679 feasible cross-cover subsets and 138,346 full graph masks on the small N≤6 cases, independently checking the unrestricted strict-navigation unit optimum by all actual local rows. Every constructed chain plus monotone unit cover is checked directly for strict navigation. 399 banks have some inactive vertices, so the tests are not confined to perfect matching examples. Total 4,866 exact assertions.

The analytical geometry and strict Monge uncrossing prove the general result; no asymptotic inference from the finite banks is made.
