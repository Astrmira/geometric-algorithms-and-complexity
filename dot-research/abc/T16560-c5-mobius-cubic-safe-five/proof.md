# Sixteen polynomial-cubic points admit a safe five-set simultaneously for balls, exteriors and halfspaces

## Theorem

Let P(t) be any Euclidean vector polynomial curve of degree exactly 3, and let 16 distinct parameters give 16 distinct points. There is a five-point subset S containing no exact triple trace of any ordinary ball, any exterior of a sphere (complement-side spherical range), or any affine halfspace. Hence the same safe-five conclusion holds for every image of this stock by an inversion or any finite composition of sphere-preserving Möbius transformations that send all the stock labels to finite distinct points.

This is stronger than the earlier ordinary-ball-only polynomial cubic theorem. It proves H16 upper 11 for all such conformal images of polynomial cubic stocks, not arbitrary R³.

## Proof

The ball power polynomial q(t)=||P(t)−c||²−R² has degree six, positive leading coefficient, and fixed root sum T independent of center/radius if all six roots real. The previous theorem T16540 fixed-root-sum independence shows how to compare upper and lower feasible root sums for isolated selected triples.

Order the 16 parameters t_1<...<t_16. Unlike the earlier ball-only candidates, use interior alternating sets
  L={2,4,6,8,10}, R={7,9,11,13,15}.
Both avoid the two extreme labels 1 and16 and have no consecutive points. For any exact ball triple in L, there must be six distinct real roots, and the upper bound of their sum is strictly
  T < U=t_6+t_7+t_8+t_9+t_10+t_11
(using the largest three chosen indices 6,8,10 and their immediate successors). For any exact ball triple in R, the lower bound is strictly
  T > W=t_6+t_7+t_8+t_9+t_10+t_11
(using the smallest three chosen indices 7,9,11 and their predecessors). Here U=W exactly. Consequently at least one of L,R is independent for all ordinary exact triple balls (choose L if T≥U, otherwise R).

For an exact triple of a sphere exterior contained in either L or R, its three selected labels would have q>0, while all unselected labels have q<0, after strictifying the finite trace. Because no selected label is an extreme parameter and no two selected labels are consecutive, there are negative sample values both before the first and after the last selected, as well as between consecutive selected. Thus there are at least six sign changes between these sample values, and two additional roots outside that range because q tends to +∞ on both tails. This would require at least eight distinct real roots, impossible for degree six. Therefore *both* candidates are already independent for exact triple exterior ranges.

An affine halfspace has sign polynomial of degree at most three on P(t). Three isolated selected labels separated by unselected labels, moreover with unselected outer labels, require at least six sign changes within the stock. This is impossible. A polynomial identically zero cannot realize any proper strict sign trace. Thus both candidates are also independent for exact triple halfspaces.

Strictification of finite exact traces is valid for each type individually: a small shift of radius/threshold makes boundary labels strictly on their currently selected or excluded side while retaining all other signs. No genericity of the point configuration beyond distinct labeled points is required. This proves the simultaneous safe-five result.

A Euclidean inversion with pole off the stock maps any spherical boundary to a spherical boundary or affine hyperplane and sends the selected side to either a ball, a sphere exterior, or a halfspace. More generally the preimage of any ordinary ball under a composition of such inversions, Euclidean similarities, and reflections is one of these three generalized sphere-sides (or trivial empty/full if applicable). This is the standard Möbius invariance of generalized spheres and their two sides; it holds on the one-point compactification, and the assumed finite stock labels avoid preimage poles. The selected-label trace is preserved under the bijection. Therefore the image of the simultaneous safe five-set cannot contain an exact triple trace of any ordinary ball in the transformed stock. This proves the conformal-family extension.

## Scope

This is a real ordinary-ball statement, including the conformally relevant exterior sides, and is independent of any condition-number or curve-metric sign bound. It gives H(16,3)≤11 for every stock obtained from any polynomial cubic curve by these transformations, even though the resulting parameterized curve may no longer be polynomial. The unrestricted 16-point R³ question remains open. No priority claim is made.
