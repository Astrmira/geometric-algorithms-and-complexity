# An exact inner-only multi-winding obstruction inside a real six-outer-point 3+3 gate stock

## 1. Coordinates and result

Use the following six hull vertices in counterclockwise order:

    (100000000,0),
    (50000000,86602540),
    (-50000000,86602540),
    (-100000000,0),
    (-50000000,-86602540),
    (50000000,-86602540).

The initial ten inner points Q, numbered 0 through 9 here, are

    (-8273,3156), (-742,-1104), (-6800,7695), (3630,5468),
    (-3033,2772), (-8982,1191), (-918,-6586), (-3730,3238),
    (4486,-4282), (-4080,-3478).

The extended stock Q' has the same ten points and additional inner point q_10=(5000,17321).

Both H∪Q (16 points) and H∪Q' (17 points) are in general position, their actual outer hull is exactly H, and their maximum convex-subset size is exactly six. Every complete line through two inner points strictly separates the opposite hull vertices v_0,v_3. Thus both are genuine instances of the six-outer-vertex p=q=3,D=3 gate condition of main experiments/erdos_szekeres_20261231/gates.md.

For the initial stock Q alone the ordinary period-six difference-constraint system is feasible, but H∪Q has a genuine thirteen-edge directed closed walk with winding two, requiring average 13/2>6. For the strengthened stock Q', **all of the same thirteen traversals can be made among inner points alone**, with the same winding two. Thus even the restricted all-inner period-six system is infeasible, without involving any outer vertex in the walk. This excludes any direct universal trimming that would preserve all of the actual inner-edge propagation events in a single-period-six monotone lattice encoding. It does not exclude weaker Hall or slack encodings allowed to discard or redistribute some events, and it is not a counterexample to the original ES conjecture (only 17 total points, well below the target 32).

## 2. Two explicit directed walks

For H∪Q use full-stock indices 0..5 for H and 6..15 for Q. The closed walk's vertex list, implicitly returning to its first index, is

    6,15,12,7,10,13,6,11,15,7,9,1,8.

It is allowed to revisit point labels and to cross its own edges; it is not asserted to be a convex polygon. It has 13 nontrivial traversals.

For Q' alone, using the original inner indices 0..9 and new index 10, the analogous walk is

    0,9,6,1,4,7,0,5,9,1,3,10,2.

This replaces the former outer-point occurrence by the actual newly inserted inner point. It is a genuine closed walk wholly in Q'. Its 13 edges are actual stock line segments.

In both cases compute the true directed edge-vector polar order exactly: the positive-horizontal-rooted half-circle indicator is h(x,y)=1 if y<0 or if y=0,x<0, otherwise 0. Within a half-circle compare two vectors by the sign of their determinant. The winding of minimally increasing directions is the number of decreases of adjacent angular times in the cyclic edge list. Every consecutive directed turn here is strictly nonzero, as independently checked; the winding count is exactly two for each walk.

As proved in the repository spiral.md and README, and extended to all separating sweeps in separating_sweep_winding_final, any feasible period h fractional/integer potentials bound the number of directed traversals along any such walk by h times its winding. Consequently period six fails for H∪Q and for inner Q', because 13>12. This is an angular geometric certificate, not an estimated floating slope comparison.

## 3. Independent finite geometry checks

check.py checks general position for all triples of H∪Q', verifies the hull indices are precisely the six H vertices via exact integer convex hull, and checks every unordered inner pair x,y with the strict product

    area(x,y,v_0) area(x,y,v_3)<0.

It exhaustively enumerates every seven-element subset of each full stock, constructs its exact hull, and verifies none consists of seven extreme points. This is sufficient because convex position is hereditary, so any larger convex subset would contain a seven-point one. H itself gives χ≥6. Thus χ=6 is certified without relying on the chain rank propagation used to discover the stock.

The two actual closed walks and their exact winding counts are checked directly. In addition the code recomputes longest cups and caps using exact rational slope sorting after an injective orientation-preserving shear, verifies K=6 via the fixed-end chain formula, and applies the integer longest-potential difference-constraint iteration independently to Q, H∪Q, Q', H∪Q'. For Q alone it returns an explicit feasible period-six pair of potentials, checked against every endpoint inequality. For both strengthened inner and full stocks it returns infeasible; the concrete walk is the separate certificate explaining at least one positive cycle. For the original full stock the walk includes one hull vertex and hence is not used to assert inner infeasibility.

Native controls are mathematical finite proofs, not experimental estimates. This packet makes no assertion about arbitrary gate stocks' full-period behavior beyond the falsified universal shortcut, nor about the exact maximum λ of either example.
