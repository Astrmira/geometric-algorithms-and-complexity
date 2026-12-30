# Bounded-genus reserve acquisition without frustration bound, under measured multiplicative margin

This is a promise/margin refinement of the signed-cut reserve LP acquisition. It does not assert a general exact signed-cut optimizer for arbitrary binary rational weights on surfaces. Its classical algorithm input is Galluccio–Loebl–Vondrák bounded-genus cut generating functions for polynomially bounded integer weights. A primary detailed implementation article, *Optimization via Enumeration: A New Algorithm for the Max Cut Problem*, is available at https://kam.mff.cuni.cz/kamserie/clanky/1999/s443.pdf (abstract, §§4–5 explicitly bound integer weights and polynomial degrees). We use this known bounded-weight theorem only; all rational margin arguments below are separate.

## 1. Two reserve sets and bounded scale

Use the actual normalized core+exception union incidence graph, with a verified orientable cellular embedding of fixed genus g. Exception demand weights are all one (zero-demand edges may be deleted). Core real count variables q* obey the actual original equation and their actual intervals. Reserve variables s_e are nonnegative and at most both available symmetric slacks of each core variable. Let d(X)=number of exception edges crossing actual cut X. The baseline whole-cube reserve condition is

    s(δ_core(X)) ≥ d(X) for every X.

For a known rational ε>0 define the stronger margin polytope by replacing the right-hand side by (1+ε)d(X), leaving all other constraints exact. We seek a genuine baseline reserve, whenever this stronger polytope is nonempty. If the stronger polytope is empty, no baseline impossibility is asserted.

Each reserve may be clipped at U=(1+ε)m_dem, m_dem the number of demand edges. This preserves every margin cut condition: if any clipped edge crosses X, that one clipped contribution U already covers the entire right-hand side; otherwise all contributions unchanged. It preserves the symmetric slack inequalities because only reserves decrease. For no demand edges the reserve condition is vacuous; handle directly. We may thus impose s_e≤U from the start, independent of the potentially enormous original integer capacities. Assume ε≤1, as any larger promised margin implies the ε=1 condition.

Choose an integer grid denominator M>m_core/ε, e.g. floor(m_core/ε)+1. For rational candidate s satisfying all explicit bounds and exact equations, round reserves down separately to s^-_e=floor(M s_e)/M. Then for every cut

    0≤s(X)−s^-(X)< m_core/M < ε

if it crosses any core edges, and zero otherwise. Use scaled integer signed weights M s^-_e on core edges and −M on exception edges. They have magnitude at most M U=O(m_core m_dem/ε), polynomial in graph size and inverse ε. Opposite parallel edges may be combined by summing signed weights, preserving every cut and a subgraph embedding if a simple graph is required by the optimizer; this increases magnitudes by at most the actual edge count. Loops never cross and can be removed.

## 2. Exact bounded-weight oracle and actual cut witness

For the rounded graph the known bounded-genus integer-weight cut polynomial algorithm returns the exact minimum signed cut value (negate weights to use maximum cut). Its polynomial complexity for fixed genus depends on the numerical integer weight bound, which here is polynomial when ε^{-1} is polynomial. Negative weights cause no problem for the bounded polynomial-degree algorithm (shift the polynomial exponent globally). Use exact coefficient arithmetic, e.g. enough modular primes to exceed twice the absolute coefficient bound, to avoid mistaking modular zero for actual zero. The primary result is bounded-weight, not arbitrary binary-rational weighted LP separation.

If only the value is supplied, one can extract an actual optimal cut using a polynomial number of value calls on the same graph. Let W be the sum of absolute original scaled integer edge weights; take hard penalty H>2W. Choose spanning trees in all components. Successively specify whether each tree edge crosses the cut. To prefer equality add +H to its signed weight (min-cut objective); to prefer inequality add −H and add the known constant H to the objective so that matching the requested relation has zero penalty and violating costs H. Maintain the original optimum value as target with all accumulated penalties. Every tested tree-edge relation pattern is consistent on the tree and extends to some vertex partition. Any violating cut has original weight at least −W plus H, whereas every relation-respecting cut has original weight at most W; hence global minimizers of the penalized problem satisfy every tested relation. Query one branch of each new edge, retain it if its adjusted optimum equals the original optimum, otherwise choose the other (one branch retains an original optimum by induction). At most one penalty per actual spanning-tree edge is needed; their weight magnitudes remain polynomial. The graph and embedding do not change. After all tree edges specified, one BFS assigns vertex bits up to a component complement and gives an actual optimum cut, which is directly checked. Thus the oracle can always return a real violated cut rather than just its numeric value.

## 3. Margin-or-accept exact acquisition

For any candidate satisfying explicit constraints:

- If the rounded minimum cut weight is nonnegative, then every cut obeys s^-(X)≥d(X), hence also s(X)≥d(X). Accept this candidate as a genuinely verified baseline reserve. This is an exact certificate, not an approximation.
- If some actual rounded cut X is negative, then s^-(X)<d(X). Necessarily d(X)≥1, because rounded core weights are nonnegative. Consequently

      s(X)<d(X)+ε≤(1+ε)d(X).

  Thus the actual candidate strictly violates the margin polytope's genuine rational inequality for this X. Return that cut inequality as an exact separator of the margin polytope.

Run the standard rational bounded-polyhedron feasibility algorithm on the margin polytope with this oracle, stopping immediately on a certified baseline acceptance. Until such a stop, every negative answer is a valid actual separator of the margin polytope; explicit constraint failures are handled exactly. If the margin polytope nonempty, the feasibility algorithm with its ordinary strong separation oracle would have to find an accepted point, and every point in the margin polytope indeed passes rounded cut tests by the strict rounding bound. More formally this modified process agrees with a valid margin separation oracle at all nonaccepting calls; even if it accepts a point outside the stronger set, the separate desired baseline certificate has already been proved. If the algorithm terminates with stronger-polytope infeasibility and no acceptance, report only that this margin acquisition did not succeed. Standard exact rational LP bit bounds apply because the actual margin cut rows have polynomial coefficient descriptions and the explicit count box is bounded in binary.

For fixed genus and inverse ε polynomial, all separator calls have polynomial-sized bounded integer weights and run in polynomial time, even if the negative dual odd set t is large. The algorithm requires no bound on the numerical original count capacities (only their ordinary binary encoding), because reserves were capped by total demand before rounding. The graph is not changed by reserve rounding or witness penalties. A verified embedding is still required.

## 4. Result and scope

A certified baseline reserve can be used exactly as before: acquire one actual allowed residue tuple, round exception counts inside its progressions, adaptively route that actual correction within core symmetric reserves, then solve the verified integral period incidence box and reconstruct old complete-coin evaluations. The new result is acquisition under a sufficient multiplicative reserve margin without a small frustration set or a bounded motif bank, not a generic exact query or a generic signed-cut separator. If margin acquisition fails the original query may still have solutions, even with a tight exact reserve. No arbitrary binary-rational signed graph optimizer, physical source embedding guarantee, universal NP inclusion or fixed-gap claim follows.
