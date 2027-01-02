
# True eight-point polygon-only H-source-offset counterexample

This is a counterexample to the conjectural single scalar source-offset method for **all polygon-critical H prefixes**, without any rank-critical pair mixed into the system. It is a true planar general-position stock satisfying the original common-(1,1,2) sector bounds. It does not contradict the separately proved conic-separated short-full-credit antichain cut.

Use zero-based increasing-x order, with the actual integer points
  0=(12,1721), 1=(112,1278), 2=(216,4217), 3=(315,-4500),
  4=(415,2903), 5=(519,3425), 6=(603,2371), 7=(706,3571).
Take l=-100,h=3. Every comparison is strictly between sectors or strictly above the upper cutoff (L is empty), and every triple determinant is nonzero. The actual six directional edge maxima are (3,3,3,0,1,2), so b=3 and all the original common-(1,1,2) upper bounds hold. The largest true convex subset has K=5=b+2. For independent exact finite calculation, sorting the integer comparison slopes by cross products and updating ordinary strictly increasing/decreasing chain lengths at each event gives these maxima, and the maximum over all endpoint pairs of cup length plus cap length gives 5. The replay also verifies the reconstructed polygons by an independent strict convex hull count.

Take source labels u0=0,u1=1 and terminal labels w0=2,w1=5. Both endpoint sets are H-antichains, with strictly increasing x and strictly decreasing y-3x. The exact longest H-prefix and complementary actual scores are
  H = [[1,1],[1,2]],     Q = [[4,4],[4,3]],
where Q(u,w)=max_z(U(u,z)+LM(w,z)); U is the ordinary cup edge maximum with the prescribed common endpoints and LM is the descending LM-only cap edge maximum with its prescribed endpoints. Here z ranges over actual vertices with both paths available. Exact attaining upper and lower chains for every cell are as follows:

| u,w | H prefix | descending LM tail | lower cup | common right endpoint |
|---|---|---|---|---|
| 0,2 | 0,2 | 2,5,6 | 0,1,6 | 6 |
| 0,5 | 0,5 | 5,7 | 0,1,6,7 | 7 |
| 1,2 | 1,2 | 2,5,6 | 1,3,6 | 6 |
| 1,5 | 1,4,5 | 5,6 | 1,3,6 | 6 |

The actual full upper caps are respectively (0,2,5,6), (0,5,7), (1,2,5,6), (1,4,5,6). In each lower row the consecutive actual slopes increase strictly; in each upper row they decrease strictly. Both paths meet at exactly their common extreme endpoints. Every row is therefore an actual strictly convex five-point subset, not merely a complementary score record. For example the two crossed witnesses are lower (0,1,6,7), upper (0,5,7) and lower (1,3,6), upper (1,2,5,6). The direct replay checks every actual slope comparison and full strict hull count.

Suppose a common source potential F(v)=max_i(s_i+H(u_i,v)) were tight along all polygon-critical H prefixes, as required by the fixed source-offset proof strategy. For the crossed polygon pair (0,5) the source offset must satisfy s0+1>=s1+2, i.e. s0-s1>=1. For the other crossed polygon pair (1,2), it must satisfy s1+1>=s0+1, i.e. s1>=s0. Contradiction. Equivalently the original crossed H sum is 2, whereas the swapped H sum is 3. This obstruction uses two **actual maximum convex polygons only**; no rank pair, defective rank credit, or abstract nongeometric state appears. H itself still has its true maximization-oriented Monge inequality. Its complementary Q alone here has the opposite strict sign, which breaks the proposed geometric source-offset extension.

Neither of the crossed polygon pairs even has a conic-separated short witness by itself. Exhaust all attaining lower cups and LM caps for the cell (0,5): the only complementary choice is lower 0,1,6,7 and tail 5,7. The source-tail vertices before the final H comparison are 0,1,6, whereas the terminal-tail vertices include 5. Source-tail point 6 lies later in x than 5, so these cannot occupy respectively R,T with every R->T comparison H. For cell (1,2), the only choice is lower 1,3,6 and tail 2,5,6; source-tail point 3 is later in x than terminal root 2. The replay enumerates these actual attaining complementary paths. Thus the earlier sufficient conic assumptions fail even for the individual two selected polygons. The previous valid cone score decomposition and short-full-credit theorem are unaffected.

A related interpretation supplies a precise negative rotation-transfer example. Traverse the lower cup forward, then the upper cap backward. The directed edge angle advances through one full slope rotation. Keep each original complementary path (lower cup followed by reversed LM terminal tail), but replace its reversed H block by the other source's actual longest H block to the same terminal. This produces the actual open one-wrap walks
  0,1,6,7,5,4,1  (six edges from source 0 to source 1),
  1,3,6,5,2,0    (five edges from source 1 to source 0).
Within the forward half of each wrap all slopes strictly increase; within the reverse half the original unoriented slopes strictly increase in that traversal order as well. These are legal complete angular-scan paths; concatenating the two wraps closes the walk, with average 11/2 edges per wrap >5. The global rotating max-plus transfer's maximum cycle mean therefore need not equal the largest true one-wrap diagonal convex polygon length. This is another refuted proof mechanism, not a larger convex polygon or an ES counterexample.

Discovery used a fixed-seed test of up to 100,000 small actual planar stocks, checking exact integer determinants, ordinary cups <=3, all strict cut tables, true rank b=K-2 and actual Q matrices. Before the first counterexample it reached 86,493 GP stocks, 38,493 with ordinary cup<=3, and 448,803 valid direction tables. This is only discovery provenance, not an exhaustive impossibility claim for smaller n. The self-contained output of "node replay.js base" verifies the explicit counterexample directly, including complete actual witnesses, exact H and Q values, strict cap/cup/hull checks and the two-wrap directed paths. No randomized search is required to reproduce the result.
