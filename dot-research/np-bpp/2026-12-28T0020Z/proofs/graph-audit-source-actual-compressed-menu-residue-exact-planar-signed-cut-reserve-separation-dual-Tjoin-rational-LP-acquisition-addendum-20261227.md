# Exact planar signed-cut reserve separation and rational LP acquisition

This is a conditional exact acquisition theorem for the earlier adaptive whole-cube graph reserve. The new step is a verified planar actual union graph, enabling exact all-cut separation without a motif bank. The signed cut/T-join algorithm is classical planar zero-field Ising optimization; novelty claimed only in its application to actual residue-period menu query reserve acquisition. No generic nonplanar cut minimizer is implied.

## 1. Reserve LP and exact signed-cut separation

In the previous theorem, after actual complete-coin grouping, core lattice normalization and exception periods, suppose core directions and exception periods are true reduced incidence columns. The actual union multigraph of these core and exception edges is planar, with a verified embedding supplied (or found by an ordinary planarity algorithm). Edges keep their actual identities even if parallel. Loops carry zero divergence and may be ignored in the cut tests. Connected components may be processed separately; exceptions lie in their core image spaces as previously verified.

Take variables q* (original real bounded count vector) and s_e≥0 (core symmetric reserves). Impose the exact original real query Vq*=d and its actual bounds, and s_e≤q*_e, s_e≤S_e−q*_e (translate any signed interval first). Require every actual vertex subset X to satisfy

    Σ_{core e crossing X} s_e − Σ_{exception j crossing X} a_j ≥0,

where a_j=1 for the whole period rounding cube, or other verified rational perturbation bounds. This is a rational LP with exponentially many explicit-structure inequalities, all of polynomial coefficient bit size. It has bounded variables. A feasible solution certifies exact whole-cube robustness and therefore, with a permitted residue tuple and integral enlarged period system, exact old-bank membership by the previous adaptive flow reconstruction.

For a rational candidate reserve s, give each actual core edge weight +s_e and each exception edge weight −a_j. The cut inequalities all hold iff minimum signed cut weight is zero (the empty cut has zero weight). We show exact polynomial separation for the verified planar embedding.

## 2. Dual even subgraphs

For a connected planar graph on the sphere, including parallel edges and bridges, let G* denote its geometric dual with corresponding actual edges (a primal bridge has a dual loop). A primal cut has even degree at every dual vertex, because any primal face boundary walk crosses a cut an even number of times, counting traversals with multiplicity. Conversely the primal cut space over GF2 has dimension |V|−1; the dual cycle space of even-edge sets has dimension |E|−|F|+1 because the dual is connected, which equals |V|−1 by Euler's formula. Thus the inclusion is equality. This dimension proof also handles bridges, since a loop counts twice toward degree. A dual even set reconstructs a primal cut by propagating binary vertex labels along primal edges, requiring label difference1 for an edge in the set and0 otherwise. Equality of spaces guarantees consistency; direct BFS checks it and returns the actual cut.

Hence minimizing signed cut weight is exactly minimizing signed edge weight of an even-degree edge set in the planar dual.

## 3. Signed even-set optimization by nonnegative T-join

Let F be the set of negative-weight dual edges and define T as the set of its odd-degree vertices, loops counted twice. The set T has even cardinality. Any even set Y is uniquely F symmetric-difference J, where J has odd-degree vertex set exactly T. Its signed weight is

    w(Y)=w(F)+Σ_{e∈J}|w_e|.

Thus a minimum signed even set is found by a minimum nonnegative-cost T-join in the actual dual. If T is empty use J=empty. Otherwise compute nonnegative shortest-path distances between T vertices, solve minimum-weight perfect matching on that complete metric graph, and take the symmetric difference of the corresponding shortest paths. This produces a T-join with weight at most the matching cost (cancellation helps). Conversely any T-join decomposes into edge-disjoint paths pairing its odd vertices plus cycles; discarding nonnegative cycles and replacing paths by shortest distances lower-bounds its cost by the metric matching optimum. Thus the construction is exact. Standard shortest paths and weighted perfect matching have polynomial rational bit complexity. Zero-weight edges and loops cause no issue. The result is a true edge set, not a fractional cut.

Reconstruct the actual primal cut by the BFS parity test above. If its weight is negative, return that concrete violated reserve inequality. If it is nonnegative, it equals zero and every cut condition holds. For disconnected union graphs, each connected component minimum can be computed separately; if any gives a negative value it is a valid global separating cut, and if none all global cuts nonnegative.

## 4. Mechanical acquisition and limits

The complete reserve LP is a bounded rational polyhedron with an exact polynomial-bit strong separation oracle: first test the explicit equality/bound constraints, then the planar minimum signed cut. The standard rational separation-to-feasibility method (ellipsoid) returns an exact feasible rational point or proves that the whole-cube reserve LP is infeasible. The inequalities have explicitly polynomial bit bounds, enabling ordinary exact rational reconstruction rather than an approximate unverified LP solution. Check the returned q*,s and the signed cut minimum exactly.

If reserve LP feasible and permitted residues exist, choose one residue tuple, round each exceptional count within its actual allowed progression, solve one real signed core transshipment for the actual perturbation, then solve the fixed-residue integral period flow and backfill original complete-coin groups and old Boolean menu evaluations. All affine-offset and old-menu dependency coordinates must already have been preserved in the actual query; this graph theorem is conditional on their combined normalized column matrix having the stated incidence representation.

If the reserve LP is infeasible, the whole-cube reserve certificate is unavailable, not a proof that the original query is infeasible. In contrast a necessary residue failure or ordinary unreserved LP infeasibility still proves exact query NO.

No universal planarity of actual direction unions is claimed, nor extension to arbitrary signed graphs. The earlier strict odd-spindle union is K5 (six core hub-leaf edges, three leaf triangle edges, one hub-hub demand), nonplanar, so the motif method remains useful outside this exact separator. The planar theorem is exact acquisition for an entire actual perturbation cube and does not require enumerating its corners or all cuts. It is a new composition of known planar signed-cut optimization with finite-order lattice query rounding, not a new matching algorithm or a general NP complexity claim.
