# Second genuine five-root one-way prime: nested base and dominating two-shear map

**Status: proved** for true five-root three-color class 00001001121122012222, one of the three actual five-root types without any nontrivial proper one-way module. For arbitrary finite integer downward children, the tagged positive count sets admit a coordinatewise-dominating injection into the exact parent feasible count set. The continuous version holds by measurable measure-preserving fiber translations; all monotone nonnegative weights are superadditive at this class. Other five-root two-way primes and arbitrary-size macros remain separate.

## 1. Actual class and base map

Label the children U,B,C,E,V in indices 0..4. The exact directed max-difference matrix is
    —  0  0  0  0
    1  —  1  0  1
    1  2  —  0  0
    1  2  2  —  1
    2  2  2  2  — .
The actual integer tropical witness is
  U=(6,6,0), B=(7,0,0), C=(8,3,0), E=(12,4,0), V=(13,7,0).
This is exactly canonical type 00001001121122012222 of the independent real five-root census.

For downward nonnegative count body L write F_{L,r←s}(t) for the maximum coordinate r at fixed coordinate s=t when t is nonnegative and in its s extent, and zero otherwise as a numerical convention. The face witness at attained maximum exists by downward closure; whenever a positive maximum is used its t is in range. Empty bodies can be replaced by the origin without changing positive feasible sets. In the continuous version every relevant compact downward fiber function is measurable and nonincreasing.

We first construct mutually disjoint base images for U,B,C,E without V. Their internal nested modules are true two-way interactions, even though they leave no corresponding nontrivial one-way module in the full five-root macro.

Let G be the exact two-child count region of B,C. B sees C in role1, C sees B in role2. Keep B's positive points fixed. C sees B in role2, so its face contribution has original coordinates0,1; B's face contribution has original C coordinate2=c and its maximum coordinate0 at that c, with coordinate1 zero. This translates C along 0 by F_{B,0←2}(c), or leaves its original point if c is out of B range. The map is injective and dominating, and misses B because its coordinate0 exceeds B's maximum at c, or because c exceeds B's extent.

Let H be the exact count region of B,C,E. Both B,C see E in role0; E sees both in role2. Keep the two existing G image sets unchanged. Map E by increasing coordinate1 by F_{G,1←2}(c), otherwise fixed if c out of range. Its pair/module witness is E with coordinate2 zero and G's face vector with own aggregate coordinate0 zero, coordinate2=c and maximum coordinate1. Any internal G witness for the latter has every coordinate0 zero, so satisfies the additional identical external role restriction from E. The E image misses G because it exceeds G's maximal coordinate1 at c, or c is outside G's extent.

All B,C,E see U in role1; U sees them in role0. Keep the three existing H images unchanged. Map U by increasing coordinate2 by F_{H,2←0}(q_0), where q_0 is its unchanged coordinate0; if out of range leave fixed. Its witness is U with coordinate0 zero and H with coordinate1 zero, coordinate0=q_0 and maximal coordinate2; all internal roles respect this uniform external interaction. It misses the H image region by exceeding its coordinate2 fiber at q_0 (or exceeding its coordinate0 extent).

The base maps are globally disjoint, feasible, and dominating. In particular B is fixed; C preserves coordinates1,2; E preserves 0,2; U preserves 0,1 and changes 2 by exactly F_{H,2←0}(coordinate0). We now exploit these actual map invariants, not a numerical sum of their base volumes.

## 2. Extra V map

V sees all four others in role2. U,C see V in role0, whereas B,E see V in role1. For x=(a,b,c)>0 in D_V put
  u=F_{B,0←2}(c), v=F_{E,0←2}(c), d=max(u,v),
  q_0=a+d, h=F_{H,2←0}(q_0), z=c−h,
  e_C=F_{C,1←2}(c), e_U=F_{U,1←2}(z) if z>0, else 0,
  e=max(e_C,e_U).
Set q=(q_0,b+e,c). This is a coordinatewise increasing map. It is injective because c determines d, q_0 determines a and h, then z,e are known and b=q_1−e. In case of ties d>0 choose B when u≥v, E otherwise; a zero d may be used without choosing a supplier.

We give actual selected-child witnesses for q in every case.

If e=0,d=0, keep V's original point. If e=0,d>0, choose V together with the child B or E attaining d at c, with V=(a,b,0) and supplier=(d,0,c). V sees it in role2, the supplier sees V in role1, and the maximum is in range.

If e>0 and e_C≥e_U, then e=e_C>0 is attained in C at coordinate2=c.
- If d=0, choose V,C with V=(a,b,0), C=(0,e,c) (C sees V in role0).
- If d>0 attained by B, choose V,B,C: V=(a,b,0), B=(d,0,c), C=(0,e,0). B sees V,C both in role1; C sees V in role0 and B in role2, leaving pure1.
- If d>0 attained by E, choose V,E,C: V=(a,b,0), E=(d,0,0), C=(0,e,c). E sees C in role2 and V in role1, leaving pure0; C sees both E,V in role0. The pure-axis supplier d is the reduction of its attaining face.
All these cases sum exactly to q.

If e>0 and e_U>e_C, then z=c−h>0 and the U maximum e is attained at z. Choose V=(a,b,0), U=(0,e,z), feasible since U sees all in role0 and V all in role2. It remains to supply (d,0,h) from B,C,E. If d>0, its B/E supplier at coordinate2=c can supply (d,0,h) because h<c, by downward closure. That child observes U,V both in role1, so this is a compatible face vector. If d=0, choose a pure role2 point of magnitude h from any original child B,C,E with sufficient extent. Such a child exists: h is a maximum of H at a coordinate0 slice (or zero), and among B,C,E every unordered pair has an omitted role different from 2. Hence no compatible face sum of selected children can have positive role2 contributions from two different children; at most one child supplies all of h. Consequently h≤ the largest of their original role2 extents. Each B,C,E permits role2 when selected with U,V (B,E forbid only1; C forbids1 and0). This completes the exact witness in the last case.

These branches exhaust every positive maximum, zero shift and tie, without asking an aggregate H witness to survive additional forbidden roles from V.

## 3. Disjointness and continuous transfer

The B and E base images preserve original coordinates0,2. At a collision with either, its original coordinate0 would be at most respectively u or v at c; but q_0=a+d>d. If c is out of its range, no collision can occur in the first place.

The C base image preserves its original1,2, since its only change was the role0 shift. At a collision its coordinate1 is at most e_C, contradicting q_1=b+e>e_C.

The U base image preserves its original0,1 and changes role2 by precisely h=F_{H,2←0}(q_0) at the unchanged coordinate0 (same out-of-range convention). A collision would recover the positive original U coordinate2 z=c−h and require its original coordinate1 at most e_U. But q_1=b+e>e_U. Thus the extra V image misses every base image. Together with the exact base disjointness and actual parent feasibility this establishes the required tagged coordinatewise-dominating injection.

Each base map is a measurable translation of coordinate fibers, with an inverse obtained by subtracting the shift at the unchanged coordinates; the extra map is two such shears, first role0 by d(c), then role1 by e as a function of updated role0 and unchanged role2. For compact anti-blocking convex original bodies the exact G,H face unions remain compact downward (need not be convex), their fiber functions are measurable, and the translations preserve volume by Fubini. The same pointwise disjointness and exact face-sum proofs hold on positive interiors, and null coordinate-plane boundaries do not affect volume. Lower-dimensional or zero-width children cause no exception. The integer count and continuous volume inequalities, and their strengthening to nonnegative coordinatewise monotone weights, follow.

## 4. Independent controls

Run node check.js and compare control.json. It checks the exact actual integer tropical class matrix, independently computes G,H and the full five-child feasible count union, and explicitly evaluates every tagged map output for exact parent membership, domination and injectivity. For every extra point it also verifies the actual selected-child summands, all imposed forbidden coordinates, and their sum. All 4,000 arbitrary integer downset families (1,408 degenerate cases), 2,877,759 tagged points (2,312,547 base, 565,212 extra), and 565,212 extra witness checks pass. These include 65,737 no-e, 395,746 via C, and 103,729 via U branches, with 298,716 B-suppliers, 227,511 E-suppliers, and 14,954 pure-maximum suppliers. The nonseparable monotone weight (sum coordinates cubed) passes for all families. The analytical construction covers every finite or continuous admissible input independently of these finite controls.

This is the second of the three genuine five-root one-way-prime classes to be resolved by nested-base and direct joint shear maps. We have not assumed that all five-root macros decompose into these types, nor that mere one-way modules suffice for exact quotient contraction.
