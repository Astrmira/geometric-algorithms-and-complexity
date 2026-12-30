# Exact minimum clique price for arbitrary direct permissions on a fixed circular boundary

Let n distinct old roots be prescribed in a cyclic order on the boundary of a single disk. The exact continuous demand is K_n in the original actual-plane signed polar model, paid pairs inside the disk and arbitrary hidden-hidden comparisons, no old internal transit. Let D be any set of **permitted** new direct old-old comparison edges; a permitted edge need not be selected. Let D_rim be the subset of D joining consecutive old roots in the prescribed cyclic order.

For n>=4 the exact minimum paid-pair price is

                   t_min = n-1-min(2,nu(D_rim)),

where nu denotes ordinary maximum matching size. For n=3, the price is 0 if all three direct edges are allowed, 1 if at least one but not all three is allowed, and 2 if none is allowed. For n=2, price 0 with its direct permission and 1 otherwise; for n<=1, price 0.

This theorem combines the two sharp circular clique theorems with a small construction/obstruction argument. It concerns a set of optional permitted direct wires, not mandatory additional wires, and it retains the simple single-disk and distinct-old model assumptions.

## Lower bound

No actual direct edge can join nonconsecutive old roots, regardless of D: the chord would separate two other old roots on opposite open boundary arcs. Their demanded conflict path (either direct or through hidden matching poles, never an interior old root) must cross the chord or meet one of its old endpoints. Both are impossible. Hence only D_rim matters.

If nu(D_rim)=0 there is no usable direct wire, so the established no-direct circular theorem gives t>=n-1.

If nu(D_rim)=1 then all edges in D_rim share some common old root O. Indeed a subset of a simple cycle on at least four roots contains no triangle; two distinct edges have a common endpoint, and an edge intersecting both must contain that endpoint unless it closes a triangle. Delete O and its incident wires from any putative clique realization. Every hidden conflict path between remaining old roots survives because there is no old internal transit, and none of their pairs has any usable direct wire. The remaining n-1 distinct boundary roots form a no-direct clique on the same paid budget. Its sharp bound gives t>=(n-1)-1=n-2.

If nu(D_rim)>=2, the established unrestricted-direct circular theorem gives n<=t+3, hence t>=n-3. These are exact lower bounds even if D also permits arbitrarily many non-rim edges, which cannot occur in an actual realization.

## Upper and actual boundary construction

For no usable direct edge, use the t=n-1 monotone chain with one old root per switch word. This is the original sharp no-direct circular construction.

With one usable rim edge e, duplicate the left extreme singleton word of a monotone chain of t=n-2 paid pairs. Both duplicates correspond to the endpoints of e, joined by that selected direct comparison. Every other old gets a different switch word. Arrange the chain horizontally inside a rectangle, the duplicated left pair at its top-left and bottom-left boundary corners, the remaining interior switch words as disjoint triangular ears on the upper edge, in the prescribed order after that pair, and the final singleton on the right boundary. The direct edge joins the two left corners along a thin strip inside the boundary. Old labels can be rotated so that e is first, and the whole cyclic order is as prescribed. Distinct hidden-state words give all hidden conflicts; the only overlapping words are the duplicated pair and its direct edge is allowed.

If there are two vertex-disjoint usable rim edges, rotate the old order and denote their disjoint endpoints by A,B and C,D so that the full order is

              A,B,X_1,...,X_k,C,D,Y_1,...,Y_l.

Here k+l=n-4 and either list may be empty. Take a monotone chain with t=n-3 paid pairs, hence t-1=k+l internal switch words and its two extreme singleton words. Duplicate both extreme words, left onto A,B and right onto C,D. Physically place A,B at the bottom-left and top-left boundary corners, C,D at the top-right and bottom-right corners. Use exactly the selected direct ear wires A--B and C--D in thin boundary strips (left and right sides). Put the X sites on the upper boundary from left to right, and Y sites on the lower boundary from right to left. Assign the first k consecutive internal switch words to X in its increasing order and the remaining l switch words to Y in reverse order from left to right. Each internal word attaches to endpoints of a separate actual chain comparator. The upper and lower triangular ears are disjoint within each side and between sides, with disjoint end fans; all actual matching edges and all chain comparators lie on the middle horizontal path. Thus every old terminal lies on one simple rectangle boundary, with the given old order, and no crossing occurs. A disk homeomorphism gives the specified original circular locations. Every pair of different switch words is hidden-incompatible, the two same-word duplicate pairs are covered by their respective selected permitted direct edges. This uses exactly t=n-3 paid pairs, no other direct wires.

At n=3 a zero-paid clique requires all three direct edges. With at least one permitted edge e and at least one direct edge missing, the one-pair fan with its two old roots on one sign (joined by e) and the remaining old on the opposite sign realizes the clique; n=3, t=1. With no edge the no-direct bound is two. The n=2 and n<=1 cases follow immediately.

The construction is explicit in the prescribed order and uses at most two optional direct edges. Checking which case applies needs only find zero, one or two edge-disjoint usable rim permissions; no general optimization/search is required. The native companion replay enumerates every adjacent-permission mask through n=16 and independently verifies the truncated matching classification in all small masks, and actual integer segment/hidden-trace controls for all distinct normalized positions of the chosen pair of permissions. These finite controls are not needed for the analytic result.
