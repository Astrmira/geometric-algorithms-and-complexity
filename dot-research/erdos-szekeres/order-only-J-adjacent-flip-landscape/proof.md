# Exact finite legal-adjacent-flip landscape of the double-witness J count

## 1. Pure order model and exact count

Fix coordinate0 order as 0,1,...,n−1 by relabeling roots. Represent the two other coordinate rankings by permutations c,d. The pair-consistency condition is that no i<j has both c_i<c_j and d_i<d_j. This holds for actual injective zero-sum scores because both directions cannot increase in all three coordinates. The pure-order class may include additional triples of orders not physically realizable; the finite calculations make no claim that every such state is actual planar geometry.

Each role's exact ordinary critical partial matching is computed from its actual order-based chain rank table (input suffix, output prefix) by unit mixed differences. For a role arc f=(u,v), let U_f be the root mask for its input-coordinate upper threshold (score≤u), L_f the root mask for its output-coordinate lower threshold (score≥v). For a role-specific arc triple, require each of its cyclic coordinate lower bounds v_(r−1)≤u_r. It is double-witness counted iff also the intersection of the three U masks and the intersection of the three L masks are both nonempty (the two witness roots can differ). Denote this order-only count J. For genuine zero-sum data each such triple is an actual feasible box, since the lower witness gives lower sum≤0 and the upper witness gives upper sum≥0. Thus J≤actual co-point volume. No universal J≥n result is proved here.

## 2. Legal adjacent flips and exact minimax criterion

A legal flip swaps two roots consecutive in one coordinate order iff their orders in the other two coordinates are opposite. Their pair relation in both other coordinates is unchanged; after the swap neither direction is unanimous in all three. No other pair's relation changes. If the flipped coordinate is coordinate0, relabel the adjacent roots afterward to restore identity order, swapping their c,d rank entries; otherwise directly swap the c or d consecutive-rank entries. All edges are reversible. The graph on pair-consistent states is connected: by swapping adjacent concordant values in c order, one can bubble c into reverse coordinate0 order. Each such swap is legal because d must be opposite on a coordinate0/c-concordant pair. From there the remaining ascents can be adjusted if necessary; the native also independently finds all enumerated states connected to the target class. Only the latter fact is needed for minimax.

For a target class T define the barrier cost at state S to be the minimum, over legal flip paths from S to T, of the maximum J encountered along the whole path, including endpoints. A multi-source Dijkstra with vertex costs J computes this exactly: initialize each target S at cost J(S), relax each edge with max(old cost,J(new state)), and process integer cost buckets from low to high. The standard minimax path induction (each extension's cost cannot fall below its predecessor cost) proves every settled value minimal. All states and all legal neighbors are explicitly enumerated. A positive barrier means the cost exceeds J(S), so no path that never rises above the starting J can reach the target.

## 3. Genuine four-root obstruction to nonincreasing route to all-loop

Take c ranks [1,3,2,0] and d ranks [3,0,2,1], with coordinate0 order identity. This is an actual physical zero-sum stock, for example

    (0,1,−1), (1,20,−21), (2,2,−4), (10,0,−10).

All coordinates individually distinct. It has J=4, and all three role critical matchings have one nonloop plus one loop. There are exactly six legal adjacent flips, each leads to J=5; one of those neighbors already has an all-loop role. Therefore the exact minimax barrier to a state with any all-loop role is 5−4=1. In particular no universal nonincreasing-flip reduction to the all-loop subclass is possible, even on actual four roots. This is NOT a counterexample to J≥n: it has equality J=n.

## 4. Exhaustive landscape n≤6

The all-loop target class means at least one of the three role critical matchings consists entirely of loops. Over all pair-consistent order triples after fixing coordinate0 identity, the exact results are:

    n   states   min J   all-loop states   barrier states   maximum excess
    2        3       2                 3                0                0
    3       17       3                16                0                0
    4      151       4               137                2                1
    5     1899       5              1629                0                0
    6    31711       6             25399               84                1

For n=6, one barrier fixture is c=[1,0,3,5,4,2], d=[5,4,3,0,2,1], J=6, minimax cost7 (order-only; no physical realization is claimed for that particular fixture).

Expand the target class to “any role all loops OR any role height at most 2.” The same exhaustive n=2,...,6 landscape now has zero positive barriers. In n≤5 every state already belongs to the expanded class. In n=6, 31201 of 31711 states belong, and all 510 remaining states reach it without exceeding starting J. This is finite evidence only for a different possible reduction; not a general flip theorem, and does not by itself prove J≥n on the height-two target.

Native replay node all-loop-control.js or node expanded-control.js; compare their exact JSON. The state graph counts are 6,72,996,17160,365706 directed neighbor relaxations for n=2,...,6 in each exhaustive landscape. No unrestricted J/co-point/ES conclusion is asserted.
