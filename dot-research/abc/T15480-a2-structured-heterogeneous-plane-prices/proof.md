# A2: exact nonuniform structured additive edge prices on the original planar template, simultaneously for plane integer and geometric fractional constraints

## Statement and scope

Use the same original unextended tied Euclidean lattice template P for an admissible drawing of simple connected planar cubic G=(V,E), with the unweighted mandatory set, four core types and odd wires from Chapter 19 and the newly verified no-cross core lists from the preceding A2 theorem. All the navigation constraints are unchanged. Here we change additive **edge prices**, in the following explicit structured family, not Euclidean edge length or squared length and not arbitrary unrelated per-edge prices.

Assign arbitrary nonnegative weights v_v to each vertex core v and w_e to each complete wire e. An ordinary live singleton part or intermediate core on wire e has part weight w_e. A vertex core has part weight v_v. Thus within each wire every ordinary/intermediate part has the same weight, but different wires and vertices may differ arbitrarily. Prices:
  - Each original mandatory edge has any specified nonnegative price, fixed in every feasible solution. Let their total price be M_price.
  - Every distinguished consecutive or port edge belonging to wire e has price exactly w_e, even the ports adjacent to a vertex part of different weight.
  - A nondistinguished nonmandatory edge with all its live endpoints in exactly one part X (one live endpoint or both live endpoints in X) has price exactly weight(X).
  - A nondistinguished nonmandatory edge with live endpoints in two different parts X,Y has price at least (weight(X)+weight(Y))/2.
  - Edges with no live endpoints and neither mandatory nor distinguished may have any nonnegative price.

In particular the edge family is well-defined geometrically relative to the existing template decomposition. These conditions allow arbitrary nonuniform vertex/wire budgets and arbitrary sufficiently large cross-part charges, but deliberately retain the internal list price structure.

Put
           B_price=M_price+Σ_{v∈V}23 v_v+Σ_{e∈E}(k_e+1)w_e,
where original formal wire e has odd number 2k_e+1 of positions. Then the exact weighted minimum among unrestricted navigating binary graphs and among plane navigating binary graphs is simultaneously
 B_price − max_{U⊂V} [Σ_{v∈U}v_v − Σ_{uv∈E(G[U])} w_{uv}].               (I)
The exact weighted minimum among unrestricted row-fractional edge vectors and among those additionally in PLAN=conv(all geometrically plane edge subsets) is simultaneously
 B_price − max_{z∈[0,1]^V}[Σ_v v_v z_v − Σ_{uv∈E} w_{uv}(z_u+z_v−1)_+].    (F)
Consequently every weaker constraint family between the original row LP and its intersection with PLAN (e.g. all pairwise crossing-edge inequalities) has the same weighted fractional value. The geometric fractional restriction refers to convex combinations of plane edge subsets, NOT convex combinations of already navigating plane subsets.

If w_uv≥min(v_u,v_v) for every edge, (I) simplifies to B_price minus the maximum weighted independent-set value of G, and (F) to B_price minus its ordinary fractional edge-inequality independent-set LP (0≤z≤1, z_u+z_v≤1). Even without this relative-price assumption, the maximization in (F) has a half-integral optimum z∈{0,1/2,1}^V and there is a half-integral physical optimal fractional witness in PLAN. This is an exact formula for a nonunit geometric price family; it does not claim an arbitrary edge-cost theorem, Euclidean length-price equality or a weighted lower-price transfer to the specific same-point generic perturbation P'. The latter requires its separate local perturbation charges to be established with these weights; the unit-price lower bound alone cannot give that. Here all mandatory/retained rows of the original P are used as originally proved.

## 1. Scaled half-charge lower

Fix all original mandatory variables at one. Their cost contribution is M_price with no effect on the original retained residual rows; arbitrary nonnegative prices elsewhere cannot allow omitting a forced edge. Exclude all distinguished variables from the remaining charge accounting (they are paid on their corresponding wire). For each nondistinguished nonmandatory edge, when one part X contains all its live endpoints assign weight(X) times the edge variable to that part. When live endpoints in distinct X,Y, assign weight(X)/2 times variable to X and weight(Y)/2 times variable to Y. If there is no live endpoint ignore it. By the specified physical prices, the sum of all assigned charges is no greater than the actual total cost of these edges; nonnegative ignored extra prices cannot invalidate a lower bound.

The original finite core row certificate D_i sums 2c_X row occurrences, every internal/nonexternal useful column counted at most twice, every external nonport at most once, port i at most twice, all other ports zero. Multiplying the original 1/2 row sum by weight(X) gives precisely
       charge_X ≥ weight(X)(c_X−d_i) for every port i.    (1)
This uses the actual weighted within-part and cross-part assignment above, not assuming that external edges are absent. At an ordinary live singleton, average its two consecutive-target rows with the same part weight; as in the original proof, another live neighbor is counted at most once and a nonlive neighbor may be counted twice but is charged in full. The result is
       charge_X ≥ weight(X)(1−a−b).                      (2)
Thus every original half-charge inequality survives a uniform scaling on its own part. The original mandatory handling and actual targets remain unchanged.

Since every ordinary/intermediate part of wire e has weight w_e and every distinguished edge on it (including both ports) has price w_e, multiply both original alternating-marking lower bounds for that wire by w_e. Exactly the same cancellation, with no mismatch at an internal interface, gives wire cost at least
                     w_e[k_e+1+(a+b−1)_+].              (3)
The endpoint vertex core inequalities are (1) with c_H=23 and weight v_v. The port discrepancy between v_v and w_e is intentional: vertex charge excludes all ports, and port prices are paid only on the wire; the vertex inequality subtracts a multiple of its port variable but does not add its physical wire price. Summing across disjoint wire parts and vertex core parts is therefore legitimate even when their weights differ.

For any row-fractionally feasible x, let z_v be the minimum of its three vertex ports, so vertex charge ≥v_v(23−z_v). For edge uv, both actual wire end variables are at least their respective z values, so by (3) its penalty at least w_uv(z_u+z_v−1)_+. Add all mandatory, core, and wire charges:
 cost(x)≥B_price−Σ_v v_v z_v+Σ_uv w_uv(z_u+z_v−1)_+.
This proves the lower bound (F) for every row-feasible vector, plane restriction irrelevant. For a binary graph z is binary, and penalty equals w_uv on precisely the induced edges of U={v:z_v=1}; this is (I)'s lower. Nonnegative weights and extra cross prices are essential for the inequality direction. Zero weights are allowed throughout.

## 2. Exact plane integral upper for every U, arbitrary penalties

For each chosen U⊂V, set all three vertex ports to one iff the vertex is in U. Use the new physical plane vertex lists P1/P0 with costs v_v(22 or23) respectively, because every list edge is nonmandatory, nondistinguished and has all live endpoints in that vertex part. For each complete wire use the original exact odd-path cover realizing its prescribed endpoint bits (all four combinations allowed, including both one). Use the new physical plane P0/P1 intermediate core lists in the formal block replacements; their edge costs are w_e per edge, as are all its ordinary distinguished and port prices. It uses no nondistinguished cross-part edge, so the lower bound (3) is met exactly at the original binary number of positions times w_e (old unit count construction already proves equality; multiplying the local uniform edge prices preserves it).

All retained and full navigation rows are covered exactly as in the preceding A2 template proof. Plane compatibility holds for this entire graph: every original mandatory edge, all candidate ports/ordinary distinguished segments, and independently one admissible list at each core are geometrically compatible, as verified and proved in that preceding theorem. Thus this actual plane navigating graph costs exactly B_price−Σ_{v∈U}v_v+Σ_{uv∈E[U]}w_uv. Choosing a maximizing U proves both unrestricted and plane optima (I). This is an existence/price identity for the fixed template; no complexity claim.

## 3. Exact fractional upper for arbitrary real vertex marginals and PLAN

Fix arbitrary z∈[0,1]^V. At each vertex v conceptual local mixture chooses all ports one and P1 with probability z_v, otherwise no ports and P0. The expected internal cost is v_v(23−z_v). For a wire with endpoint marginals a=z_u,b=z_v choose the four exact physical binary realizations with the following probabilities:
    π11=(a+b−1)_+,   π10=a−π11,
    π01=b−π11,       π00=1−a−b+π11.
All nonnegative, sum one, endpoint marginals a,b, and π11 minimal possible under these marginals (Fréchet lower coupling). The actual expected wire cost by (3) attained in every binary state is w_e(k_e+1+π11). Its internal intermediate lists and chosen zigzag/ports use uniform wire price w_e; no cross extras.

The vertex and wire assignments have equal shared port marginals. Therefore assembling their consistent edge marginals (each port variable counted on the wire only) yields a vector x satisfying every original navigation row by linearity of the valid local assignments. Nonlive residuals remain covered by the mandatory set. Cost equals
             B_price−Σ_v v_v z_v+Σ_uv w_uv(z_u+z_v−1)_+.
This achieves the value for each z.

To show the strong geometric fractional restriction, independently sample each vertex **internal list** using its z_v mixture, and independently sample each wire's complete realization according to π, installing its ports exactly once from the wire; mandatory edges always bought. A sampled vertex's list and sampled adjacent wire bits need not match their conceptual local navigation state. This is harmless: we need each sampled subset to be plane, not navigating. The earlier all-ports compatibility theorem proves that every combined sample is geometrically plane for arbitrary choices of these lists and port/ordinary subsets, with no cross-part interference. The distribution has exactly x as marginals; hence x∈PLAN. The consistent local marginal constraints established before sampling still give x in the actual row LP. Thus x satisfies both restrictions at the claimed objective. Taking an optimizing z proves (F) simultaneously under strongest specified geometric restriction and unrestricted LP. 

## 4. Simplification when each wire penalty pays at least the smaller endpoint weight

Assume w_uv≥min(v_u,v_v). In (I)'s maximization, if U contains an edge uv, delete its endpoint with the smaller vertex weight. Reward loss at most that weight, eliminated penalty at least w_uv and any other induced incident penalties also vanish; nonnegative penalties ensure the objective does not decrease. Removing vertices creates no new induced edges, so repeat to obtain an independent set with value at least the original U. Conversely independent U have no penalties. This proves exact maximum weighted independent-set simplification, including ties and zero weights.

For (F), if a constraint z_u+z_v>1 is violated by δ=z_u+z_v−1>0, choose the endpoint v of smaller v-weight and decrease z_v by δ. It remains in [0,1], because δ≤z_v as z_u≤1. Reward decreases v_v δ, penalty on uv decreases w_uvδ≥v_vδ, and every other incident positive-part penalty can only decrease. Thus objective does not decrease. This repair creates no new edge violations and completely fixes the chosen edge, so at most |E| such steps suffice. Now all z_u+z_v≤1 and no penalties remain. Conversely ordinary feasible fractional independent-set vectors have no penalties. Hence (F)'s maximum is exactly the weighted edge-inequality independent-set LP optimum. This is purely a finite algebraic price identity in the original geometry.

## 5. Half-integral optimum for every penalty pattern

Even without the condition w_uv≥min endpoint weight, the objective in (F)'s max is affine on each polytope formed by splitting [0,1]^V along all hyperplanes z_u+z_v=1. A maximizing point lies in at least one such closed cell (compactness); the affine objective attains its maximum there at a vertex. Every vertex of any cell is half-integral, as follows.

The active-equality system consists only of some z_v=0 or1 and some z_u+z_v=1. The latter form a graph on V. Within each connected component, specifying one value s fixes each other coordinate to s or 1−s, alternating along edges. If the component contains an odd cycle then s=1/2. If it contains a boundary-fixed coordinate then s∈{0,1}. Otherwise a bipartite component with no fixed bound admits a nonzero alternating direction preserving every active equality. Because a finite vertex has all other defining inequalities strict, a sufficiently small perturbation in that direction both signs stays feasible, contradicting extremality. Isolated coordinates are the same bipartite case. Therefore all vertex coordinates in {0,1/2,1}. This is stronger than merely using the ordinary independent-set LP's half-integrality.

For a half-integral z, each Fréchet mixture probability above is 0,1/2, or1 (check directly for a,b∈{0,1/2,1}); same for vertex list probabilities. Their physical edge marginals are correspondingly half-integral, since each nonmandatory edge comes from a single vertex/wire part's realization marginal (ports bought only on their wire), and mandatory edges equal one. Distinct lists do not duplicate an internal nonmandatory edge across different parts by the live-endpoint property. Thus the exact geometric fractional optimum has a half-integral literal edge vector for every nonnegative structured weight/penalty pattern. The plane-subset convex-combination representation still holds.

## 6. Independent exact controls

Native replay verifies the weighted algebra for exact rational price banks on several finite planar cubic drawing graphs, enumerates all binary and half-integral abstract vectors, verifies the independent-set reductions when penalties meet the endpoint condition, exact Fréchet probability/cost identities, and the original odd-path state prices by finite enumeration. Additional small arrangement-vertex enumeration verifies the half-integrality mechanism. Literal plane geometry is inherited from the preceding certified eight physical lists and all-ports compatibility theorem; this is an algebra/price supplement, not a new independent weighted geometry construction or a floating-point optimization certificate.
