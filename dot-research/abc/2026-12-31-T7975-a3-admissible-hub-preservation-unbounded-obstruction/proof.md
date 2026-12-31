# A3: insisting on keeping even one admissible hub can cost an unbounded factor

This is a genuine all-ordered-demand, strictly convex physical obstruction to a natural separator exchange strategy. The hub is an admissible chord, **not** a forced edge. Its crossing residual set is a star. A cheap unrestricted solution exists, yet any plane solution preserving that hub must buy arbitrarily many long handles. The preceding positive one-hub theorem explains how deleting / repairing the hub instead avoids the loss.

## Full family

For every integer m≥3, let ε_i=i/m³, i=1,…,m. First define a weakly convex boundary tuple in coordinates

    c=(0,0),  d=(1,0),
    s_i=(ε_i,ε_i),       u_i=(ε_i,−2ε_i),
    q_i=(3+2ε_i,−3).

The cyclic counterclockwise order is

    c,u₁,…,u_m,q₁,…,q_m,d,s_m,…,s₁.

The six corners c,u_m,q₁,q_m,d,s_m are a strictly convex hexagon; the intermediate s/u/q points lie along its three indicated sides. Perturb each of these three side chains outward by an arbitrarily small convex parabolic arc, fixing the six corners. For a side A→B use A+t(B−A)+η t(1−t)J_right(B−A). This arc has strict cyclic orientation for ordered t. All strict triple orientations spanning the other sides persist, since there are finitely many. There are no other collinear triples of boundary points except triples on those same supporting sides. Therefore this makes the entire stock strictly convex. All strict comparisons used below persist simultaneously, as do the proper hub crossings and the noncrossing relations between leaves. One may do it with rational η and clear denominators. For a fully explicit perturbation, work in integer scale m³, take η=1/(10⁶m¹²) and clear t-denominators by the common factor m²(m−1)²; the verifier does this. All base strict squared-distance and orientation gaps are positive integers in that base scale, while the coordinate displacement is <2mη and all coordinates are O(m³), so the resulting changes are <1/2. The three parabolic arcs provide the initially zero orientations.

Let f=cd, and define a feasible original graph by taking all complete forced nearest edges F, every boundary side, the hub f, and the m leaves s_i u_i. The leaves properly cross f, have disjoint interiors (at base they are vertical with distinct x), and no residual crossing other than leaf–hub is created. The hub is not forced. Thus the chosen nonforced residual set is a one-hub star plus boundary edges.

## All ordered rows are genuinely covered

We give a direct proof at the base tuple, with strict comparisons that persist after perturbation.

For s_i, its chain neighbors handle other upper labels and c. The successor along the upper chain toward d handles d since (1−ε)²+ε² decreases for these ε. The predecessor toward c handles every u_j since their squared distances 2ε_i²+2ε_iε_j+5ε_j² increase with ε_i. Its leaf u_i handles every q_j: x-coordinate is unchanged and (3−2ε_i)²<(3+ε_i)² in the vertical part.

For u_i, the predecessor toward c handles every s_j since 5ε_i²+2ε_iε_j+2ε_j² increases with ε_i. Its chain neighbors handle the other lower leaves. The successor handles d if i<m, since (1−ε)²+4ε² decreases for ε≤1/9; when i=m the leaf s_m handles d instead. For q_j, the successor toward q₁ strictly improves for i<m because (3+2ε_j−ε_i)²+(3−2ε_i)² decreases in ε_i; at i=m the boundary neighbor q₁ handles the whole far chain.

The q_i are on a horizontal line with increasing x, all outside labels having x≤1. Thus their predecessor q_{i−1} improves every outside target for i>1; q₁ uses its boundary neighbor u_m, which is much closer to all such targets. Their chain neighbors handle other q's. The two corners c,d use their rim neighbors for their respective near chains, the hub for one another, and respectively the hub/last far-chain neighbor for the q labels. In particular s_m is closer than d to every s_i or u_i (all those labels lie within the m^-2 near corner cluster). This covers every ordered pair.

The unrestricted residual cost is at most the sum of the perimeter, the hub length 1 and the m leaf lengths. The perturbed convex hull lies in a rectangle of width+height <7, so its perimeter is <14, and its leaves have lengths <4ε_i, summing to 2(m+1)/m²<1. Thus

    U−W₀ < 16

uniformly in m (we may overcount forced edges).

## The hub is admissible, yet preserving it is catastrophic

For every crossing row of f=cd the two endpoints are in opposite open arcs: upper s_i versus lower u_j or q_j. For s_i,u_j, their base relative dot about c is −ε_iε_j<0, so c is strictly closer to either target than the opposite source is. For a lower target q_j, d is closer than every upper s_i, since q_j−s_j is perpendicular to the ray of upper sources and d improves even s_j's distance. Conversely c is trivially closer to an upper target s_i than any far q_j is. All these comparisons are strict. Thus f is admissible under the original stock's full ordered-target test, not only a partial marker test, after perturbation too.

For the matched target q_i, the old upper source s_i is uniquely closest among all s_j and c to q_i at the base:

    q_i−s_i=(3+ε_i,−3−ε_i),
    |q_i−s_j|²=2(3+ε_i)²+2(ε_i−ε_j)².

Every upper competitor other than s_i and c is strictly farther; d, however, is strictly closer. These comparisons persist. If a plane graph contains f, no s_i can connect to a lower vertex in the opposite open arc, since that chord would properly cross f. Thus the **only possible improving neighbor** for s_i→q_i in a plane graph containing f is d. Every such plane solution must buy every s_i d. Their lengths are each >.8 after the tiny perturbation.

For i<m, neither endpoint chooses the other as a nearest neighbor: s_i has a very close upper chain neighbor, and d's unique nearest vertex is s_m (monotonic distance along that chain and strictly farther lower/far labels). Exactly s_m d of these handles is forced. These facts persist under the perturbation. Hence

    any plane solution containing f has residual cost > .8(m−1),
    ratio to the unrestricted residual optimum > .8(m−1)/16 →∞.

The one-hub coefficient-3 theorem previously established a plane repair with uniform cost <48 for the same family. So it is not hard to obtain a plane solution per se; it is hard to insist on keeping this particular admissible side. This refutes any scheme that freezes all admissible residual separator chords indiscriminately and charges only their original total length plus incoming source marks. The unbounded lower bound specifically concerns preserving f; it is not a lower bound on the true unconstrained plane optimum. Cross-component separation and exact local certificate optimization are not refuted.

## Exact controls

The verifier constructs the outward parabolic chains in explicit integer coordinates for m=3,4,7,10,20,40,100, rather than leaving the tuples collinear. Exact hull construction retains every one of 566 vertices strictly, checks 111,236 actual ordered rows, 48,696 two-sided admissibility comparisons, 5,995 disjoint leaf pairs, 11,990 unique-upper nearest comparisons, and 177 required expensive nonforced handles. The full unbounded family follows from the analytic comparisons and the uniform perturbation bound; these banks independently test physical realization.
