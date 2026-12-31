# A3: two parallel lines at the strict-separation equality boundary — exact endpoint eligibility, matching, and noncrossing

## Generalization of the prior far-lines theorem

Let nonempty A={(0,a_1),...,(0,a_m)} and B={(D,b_1),...,(D,b_n)} be stations on two parallel lines, distinct heights on each line in increasing order, D>0. Now allow the exact boundary

       D ≥ max(span(A),span(B)).

Heights of the two lines may have arbitrary relative offset. We retain strict progress; this includes new exact distance ties when D equals an individual vertical span.

Use the same active sets: a height a_i is active if it is among the closest A heights to at least one B height; similarly for B. A site's active opposite targets are the opposite heights for which it is a closest own-line height. For active a_i, call opposite endpoint b_l eligible if the cross edge (a_i,b_l) strictly improves every one of these active opposite targets.

The exact rule is particularly simple:
- Every cross neighbor is eligible for an active source, except possibly one forbidden opposite endpoint.
- A forbidden incidence at a_i occurs precisely when span(B)=D, a_i equals one endpoint height of B, and b_l is the opposite endpoint height of B. Then the target at height a_i on B is active and this edge ties rather than improves that target. Symmetric rule at B. Thus at most four forbidden directed endpoint incidences in the whole two-line stock.

The exact navigation problem for count and total Euclidean length reduces to the within-line adjacent chains plus a cross cover of all active vertices by **eligible incidences**. An undirected cross edge may cover both endpoint demands, one, or neither; it covers an endpoint exactly when that endpoint is active and this incidence is eligible. A vertex is covered iff it has at least one selected eligible incidence. In particular the strict-separation result (all incidences eligible) is included.

Let ᵉ be the set of active vertices and let J be the bipartite graph of mutually eligible cross edges of active endpoints. Then

       OPT_unit = m+n−2+|ᵉ|−ν(J),

where ν is maximum matching size. For Euclidean length, put d_v equal to the length of a cheapest eligible incident cross edge for active v, and give each mutual edge uv weight d_u+d_v−||u−v||. Let W be maximum weight of a matching in J (negative edges may be ignored). Then

       OPT_len = span(A)+span(B)+sum_{v active} d_v− W.

Both values have **noncrossing** optimal realizations, despite the equality-boundary forbidden incidences. This follows by a new shortcut uncrossing when ordinary Monge exchange would use a forbidden incidence.

All formulas are exact for arbitrary real heights with stated separation; rational input permits polynomial algorithms for the unit case and rational-weight matching subproblem. Exact comparison of Euclidean square-root sums is not assumed polynomial bit time. Rational upper approximations to all cross lengths suffice to compute a deterministic multiplicative approximation in polynomial time; a separate monotone-chain DP with endpoint satisfaction flags gives a direct planar optimization if desired (see Section 5).

## 1. Strict equality geometry and forbidden incidence rule

A cross edge cannot improve a same-line target even at equality: an original same-line distance is ≤span(line)≤D, whereas a move to the other line has distance≥D. Thus every feasible undirected graph must induce connected graphs separately on A and B (as strict paths to same-line goals cannot cross). The within-line edge lower m+n−2 and length lower span(A)+span(B) are attained by the consecutive chains, which provide all possible same-line strict progress.

For opposite-line target t on B, any same-line strict improvement at source a_i is captured by the adjacent chain, as proved in the earlier strictly separated packet. The remaining targets are exactly those for which a_i is a closest A height, with ties included in active conditions.

From a_i via a cross neighbor b_l toward an active B target b_j, the new distance is |b_l−b_j|≤span(B)≤D, while the original distance is sqrt(D²+(a_i−b_j)²)≥D. Strictness fails iff all inequalities are equalities. This is exactly

       span(B)=D, a_i=b_j, and b_j,b_l are opposite B endpoints.

If these conditions hold, the target at b_j is necessarily active for a_i (zero vertical height distance, and A heights distinct). If no such coincidence holds, every opposite neighbor improves every active target. If such coincidence holds, the single forbidden opposite endpoint fails at exactly that target. Any other opposite neighbor strictly improves it and all other active targets. Thus a single eligible cross edge is both necessary and sufficient for the remaining demands of an active source: a forbidden incidence cannot be rescued without some eligible incidence, and an eligible incidence alone suffices. If a line has span zero it never produces this forbidden condition since D>0. There always exists at least one eligible opposite neighbor for any active source (if forbidden, the same-height endpoint itself is eligible).

The chains continue to provide all nonactive cross-target progress local to each line. Consequently endpoint-cover reduction is exact even though not every cross edge covers both endpoint demands at equality. The condition depends only on each line's own span, not global vertical offsets.

## 2. Endpoint covering by singleton choices and mutual matching

The following elementary matching formula works for any nonnegative edge prices when each edge covers at most its two endpoint demands with fixed eligibility.

For each active v, let d_v be its minimum eligible incident edge price (exists by Section 1). For every edge uv eligible at both active endpoints add the matching option with saving s_uv=d_u+d_v−c_uv. Compute maximum total saving W of a matching of these mutual edges, allowing empty matching and ignoring negative savings. Construct a cross cover by taking the matched edges, and for each unmatched active vertex a cheapest eligible incident edge. Duplicates may be removed. This cover costs at most sum d_v−W.

Conversely in any feasible cross cover choose for each active vertex one of its selected eligible edges to which to assign its demand. Each edge is assigned at most two demands. Edges assigned two form a matching of mutual options, because each active demand assigned once. A singleton assigned v edge costs at least d_v; a double assigned uv costs d_u+d_v−s_uv. The cover cost, including any unused selected edges with nonnegative prices, is at least sum d_v minus this matching's saving, hence at least sum d_v−W. Thus the formula is exact and the constructed union attains it. For unit prices d_v=1 all, and mutual edges save one, yielding |active|−ν(J).

Adding the mandatory within-line connectivity lower and feasible chains establishes the global unrestricted formulas. This proof does not demand that active coverage itself use only mutual edges: unilateral eligible incidences are fully accounted by the singleton baseline.

## 3. Noncrossing: strict Monge or strict shortcut

Fix any cross cover with a proper crossing pair (a_i,b_l),(a_k,b_j) where i<k and j<l. The ordinary aligned replacement is (a_i,b_j),(a_k,b_l). Euclidean cross lengths w(a,b)=sqrt(D²+(a−b)²) satisfy the strict Monge inequality

       w(a_i,b_l)+w(a_k,b_j)>w(a_i,b_j)+w(a_k,b_l)

by strict convexity of sqrt(D²+s²), since both height intervals are strictly positive. If neither newly created incidence is forbidden at an active endpoint, ordinary uncrossing retains every originally covered endpoint demand. Even if some replacements already occur elsewhere, removing the crossed pair and adding just the missing aligned edges only reduces cost more.

If a newly created incidence is forbidden, use one of the following four shortcut moves instead. Each retains one original edge, replaces the other by an edge sharing one of its endpoints with the retained edge, and discards an inactive endpoint. A proof of inactivity and strict cost reduction is included in each direction.

1. New edge (a_i,b_j) forbidden **at a_i**. Then a_i=b_largest and b_j=b_smallest (span B=D), so a_k>a_i lies strictly above every B target height. Since a_i is an A site closer in height than a_k to all B targets, a_k is inactive. Keep (a_i,b_l); replace (a_k,b_j) by (a_i,b_j). The vertical difference to b_j strictly decreases because b_j<a_i<a_k.
2. New edge (a_k,b_l) forbidden **at a_k**. Then a_k=b_smallest, b_l=b_largest and a_i<a_k is inactive by the symmetric argument. Keep (a_k,b_j); replace (a_i,b_l) by (a_k,b_l), with strictly decreased vertical gap to b_l.
3. New edge (a_i,b_j) forbidden **at b_j**. Then b_j=a_largest and a_i=a_smallest, so b_l>b_j is inactive. Keep (a_k,b_j); replace (a_i,b_l) by (a_i,b_j), strictly closer to a_i.
4. New edge (a_k,b_l) forbidden **at b_l**. Then b_l=a_smallest, a_k=a_largest and b_j<b_l is inactive. Keep (a_i,b_l); replace (a_k,b_j) by (a_k,b_l), strictly closer to a_k.

In each shortcut the deleted edge's dropped-side endpoint was inactive, so had no cross-cover requirement. Its other endpoint keeps coverage if originally eligible: in a boundary-exceptional source, the only forbidden neighbor is the far endpoint at vertical distance exactly D, and every other opposite height is strictly closer than D (all opposite heights lie in that span). Strictly decreasing vertical distance from any originally eligible neighbor therefore cannot create a forbidden incidence. Nonexceptional sources have all incidences eligible. The endpoint shared by the retained and replacement edges keeps its old eligibility status from the retained edge, hence cannot lose a previously covered demand. Every other endpoint of the pair is unchanged from the retained edge. This reasoning works even if multiple newly aligned incidences would be forbidden; choose any one of the four cases and perform its shortcut rather than ordinary uncrossing.

The shortcut replaces a cross edge by a strictly shorter Euclidean cross edge, since horizontal separation fixed and vertical absolute difference strictly decreases. If its replacement already exists, deleting just the old edge lowers cost further. Thus every proper crossing pair permits a strict decrease of total Euclidean length without increasing edge count, preserving all active eligible endpoint coverage. We need not assert that this local move reduces the total number of other crossings; finite feasible edge-subset minimality suffices.

Consequently any minimum-length cross cover contains no proper crossings. For unit optimization choose among minimum-cardinality feasible cross covers one of minimum Euclidean length (finite set). If it had a proper crossing, the preserving shortcut or ordinary exchange would either strictly reduce count (impossible) or maintain count while strictly lowering the tie-breaker length, also impossible. Thus a noncrossing minimum-cardinality cross cover exists. With the consecutive chains, this proves equality of planar and unrestricted optima for both objectives.

## 4. Boundary-exact countercheck on simpler but wrong formulas

At strict separation all incidences eligible, so J is complete between active A and active B and ν(J)=min(m_A,m_B). We recover the previous max(active counts) formula. At equality one must actually consider forbidden incidences, not merely count active vertices, and the weighted singleton minima must be over **eligible** cross neighbors. The theorem above supplies this exact correction. Collinear chains suffice for all other demands and the cross uncrossing does not affect them.

## 5. Polynomial construction and planar length approximation

The unrestricted unit formula can be solved by ordinary bipartite maximum matching on mutual eligible pairs, then unilateral cheapest choices. That construction may cross; repeatedly uncrossing with equal cardinality and strict real length improves a finite tie-break objective but need not be a polynomial-iteration algorithm. To obtain a **direct** planar polynomial algorithm one may use the following monotone-chain dynamic program over all cross pairs.

As in the strictly separated packet, a noncrossing cross edge set is a monotone sequence in the two sorted index coordinates. Now track two bits in each state (i,j): whether current active A_i, current active B_j have already received an eligible incidence in previously selected edges up to and including the current edge. Inactive endpoints are treated as satisfied bits. When transitioning to (i',j'), i'≥i,j'≥j and distinct, require no active skipped indices in the two open intervals. If i'>i, the old A_i bit must be satisfied before departing its row, and the new bit starts with its current edge eligibility; if i'=i, update by OR with this new incidence. Treat B analogously. Initial edges require no earlier active indices; final states require both current bits satisfied and no later active indices. This ensures every covered active row/column actually has an eligible incident edge, not merely an edge.

The number of states is ≤4mn; naive transitions O(m²n²) with precomputed active-gap checks and constant bit updates. Initialize and terminate exactly as above; minimizing unit or given edge prices yields the true noncrossing optimum, which equals unrestricted by Section 3 (for given arbitrary prices the equality is only claimed for unit or Euclidean length; the DP itself optimizes planar for any weights). Recording predecessors recovers the planar cross edges. In the real comparison model Euclidean costs yield exact optimum. For rational coordinates, round each positive length upward multiplicatively within 1+ε by rational square-root interval bisection and run this planar DP; because a true Euclidean optimum is planar, the resulting actual length is ≤(1+ε) optimum. The within-line chain lengths are exact. No polynomial-iteration uncross process or exact polynomial bit comparison of sqrt sums is presumed.

## 6. Independent actual equality-boundary exact controls

The native replay uses 320 actual integer-height stocks at D=max(span A,span B) with deliberately aligned endpoint coincidences, both line roles, and ties. It derives every active source and eligible cross edge directly from actual squared Euclidean target distances, validates the four-forbidden-incidence rule (618 forbidden incidences across 320 banks), and enumerates all eligible cross covers. Both unit and rounded-length optimum values agree with their noncrossing counterparts and independently enumerated mutual-matching savings formulas for every bank.

For every actual crossing pair it executes the stated standard or shortcut exchange, directly verifies that all previously covered eligible endpoint demands remain covered, and checks strict actual Euclidean length decrease by conservative exact integer sqrt interval comparisons. There are 2,816 standard exchanges and 547 shortcut exchanges, with all four cases exercised (74,100,227,146). It also exhaustively checks full geometric strict-navigation graph masks on small stocks independently, including equality rows. Counts: 1,419,318 eligible cross-cover subsets, 3,353 mutual matching subsets, 2,073,787 full graph masks, 9,703 exact assertions. The general bit-state DP follows the analytical monotone-chain state proof; the finite replay's independent optimum check here uses exhaustive cross-cover/matching enumeration instead of implementing that DP.

The finite stocks are actual equality-boundary examples (not ε-perturbed ties), and the analytical rule/shortcut covers arbitrary real coordinates satisfying the stated span condition.
