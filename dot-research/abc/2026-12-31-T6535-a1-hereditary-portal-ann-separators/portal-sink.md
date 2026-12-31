# A1: shared multiscale portals yield actual-query ANN sinks with constant outdegree

## 1. Result (first independent stage)

For fixed d≥2 and λ>1, every finite distinct Euclidean stock P⊂R^d admits a directed actual-label graph with outdegree O_d((1−λ^{−2})^{−(d−1)}), such that for **every actual real query q**, every strict greedy sink has distance at most λ times its true nearest distance. This degree exponent is deliberately not the sharp T4610 sink-degree exponent: the new construction's value is its shared geometric portal structure, proved in the second independent stage to give hereditary sublinear vertex separators. We do not use an ordinary Euclidean spanner as a substitute for a sink certificate. All parameters here are independent of n and aspect.

Let α=1−λ^{-2}∈(0,1), choose an integer A≥1024/α, and put ε=α/128. Choose a unit-sphere chord ε-net Z of directions, with cardinality O_d(ε^{−(d−1)}) by standard fixed-dimensional sphere packing. Let C_z be the closed cap of unit directions within chord ε of z. The directions are GLOBAL, not independently rotated at each node. Alternatively, after defining the finite portal candidate bands below, take a maximal ε-separated subset of the unit directions of all portal candidates. Its cardinality has the same sphere packing bound and it covers all candidate directions needed in the proof. The exact control uses this latter choice.

## 2. Nested physical nets and portals

For integer scale j, take nested point subsets N_j⊂P, decreasing as j increases, with distinct labels in N_j separated by **strictly more** than 2^j. Start with N_j=P at sufficiently small j (2^j<minimum site separation), then let N_{j+1} be any maximal subset of N_j separated by more than 2^{j+1}. Maximality ensures every point of N_j lies within 2^{j+1} of an N_{j+1} label. Choose a fixed deterministic parent for EACH net label, for each next layer; when the label survives this parent can be the label itself. The ancestor c_j(x) of an original x is the composition of these parent maps from the bottom. Consequently
    ||x−c_j(x)|| < 2^{j+1}.                            (1)
Indeed the displacements telescope and sum a finite geometric series of the covering radii. Continue to a large enough j that N_j is a singleton. For symbolic convenience extend N_j=P below the bottom and the eventual singleton above the top; corresponding ancestor maps are the identity or the existing top map. These extra layers need no portals. All parents are true original labels; the ancestor is a metadata assignment, never a physical greedy move.

For each (c,j) with c∈N_j and global direction z∈Z, among b∈N_j satisfying
    (A−4)2^j ≤ ||b−c|| ≤ (2A+4)2^j,
    (b−c)/||b−c|| ∈ C_z,
choose a closest one to c, breaking ties by a fixed global label order. Denote this actual label by the portal T(c,j,z), absent if the band-cap is empty. Thus each node has at most one portal per global direction. There are no self portals. Only finitely many scales can admit portals because all original pair distances are positive and bounded.

For each original x and each z, examine its ancestor chain in increasing j. If any T(c_j(x),j,z) exists, keep the target y of the **first** such scale, regardless of later options. Add the directed physical edge x→y. Discard duplicates across z, or equivalently keep their metadata for analysis but a single physical arc suffices. The edge witness y lies in N_j and (1) gives
    (A−6)2^j < ||y−x|| < (2A+6)2^j,                    (2)
where weak endpoints would also suffice. Thus no chosen edge returns to x. The outgoing row has at most |Z| labels as claimed. Shared portal choice and earliest-layer selection are essential for the second stage; replacing them by independently chosen source-local direction nets may not give the separator property.

## 3. All-real-query sink certificate

Let q be any Euclidean query and x any bad source, with d_x=||q−x||>λr, r=min_{p∈P}||q−p||. Choose ANY true nearest p. Then p≠x, set u=p−x, L=||u||>0 and G=d_x²−r²>α d_x². Also L≤d_x+r<2d_x. Select the unique integer j satisfying
    A2^j≤L<2A2^j.
The chosen range of net construction can encompass all such pair scales, or use the symbolic extensions above.

Let c=c_j(x), b=c_j(p). From (1),
    ||(b−c)−u||<4·2^j,
so b≠c and its length from c lies strictly within the portal band at scale j. Pick any global cap C_z containing this unit direction. Therefore T(c,j,z) exists. The actual earliest portal edge selected at x for z has scale j'≤j; write c'=c_{j'}(x), y=T(c',j',z), w=y−c', v=y−x, l=||v||. It is an actual distinct edge by (2).

**Length control.** If j'=j, closest-portal selection gives ||w||≤||b−c||≤L+4·2^j and l≤||w||+2·2^j≤L+6·2^j≤(1+6/A)L. If j'<j, then
    l≤(2A+6)2^{j'} ≤ (A+3)2^j ≤(1+3/A)L.
So in both cases l≤(1+η)L with η=6/A<α/16. Notice a portal selected arbitrarily from the **same** band rather than closest could give length almost 2L; the closest rule matters.

**Direction control.** The elementary normalization inequality
    ||a/||a|| − b/||b|||| ≤ 2||a−b||/||a||
holds for all nonzero a,b by adding b/||a|| and the reverse triangle inequality. Hence ||uhat−(b−c)hat||≤8/A. Both (b−c)hat and what lie within ε of the same global direction z. Moreover ||vhat−what||≤4/(A−4), since ||c'−x||<2·2^{j'} and ||w||≥(A−4)2^{j'}. In total
    ||vhat−uhat|| ≤8/A+2ε+4/(A−4) < α/16 = δ.
This applies equally to the earliest, possibly much smaller, scale j'. It is crucial that the relative center error was bounded against its own-scale portal length, not against a later larger scale; the lower band endpoint specifically gives that bound.

**Actual strict improvement.** Expanding scores around x,
    G/L=2(q−x)·uhat−L.
The selected portal satisfies
    [||q−x||²−||q−y||²]/l
      =2(q−x)·vhat−l
      ≥G/L−2d_xδ−ηL
      > (α/2−2δ−2η)d_x >0.
We used G>αd_x² and L<2d_x. Our chosen δ,η<α/16 indeed leave positive slack. Thus every bad source has a physical strictly closer neighbor. This proves that all strict sinks are λ-good for EVERY real query, including nearest-label ties, lower-dimensional true stocks, all scale-boundary equalities, and far-away external queries. For q=p an actual site r=0, only p is λ-good; this also implies the underlying undirected graph is connected via finite strict descent.

The proof gives just a strictly improving edge, not a constant fractional improvement of G: an early portal can be arbitrarily smaller than L. Thus we do not infer a hop bound from this first-stage certificate. We may symmetrize the graph without creating a bad sink; the symmetric graph still has O_d,λ(n) total edges, but **not** uniformly bounded undirected degree.

## 4. Independent controls of the first stage

The companion replay uses actual integer stocks in dimensions 2,3,4,5, exponential spread, line/grid degeneracies, near clusters and a targeted multiscale 4D cluster. Nested sets are built by maximal greedy separation, with exact squared rational scale inequalities and actual parent assignments. It tests every pair x,p for the true candidate band, global directional cover, existence of the first portal no later than the chosen pair scale, same-layer closest condition, true length ≤(1+6/A)L, and actual chord error ≤α/16 by exact BigInt squared cross comparisons. This verifies the key geometric transfer assumptions for all original pairs, independent of sample queries.

In four small stocks it **also independently certifies all-real-query sinks** using the Apollonius-ball versus sink-polyhedron criterion, without using the pair-transfer inequalities. Translating a source to 0, every selected outgoing displacement u gives sink halfspace q·u≤||u||²/2. For an original p, forbidden λ-bad queries relative to p form the open ball with center p/α and radius squared (1−α)||p||²/α². The exact nearest point of the closed sink polyhedron to that center is found by enumerating affine-independent active constraint sets of size up to d, projecting onto their affine spans by rational Gram solves, and testing all remaining inequalities. This includes the center, unbounded polyhedra and possible zero active sets. Every such distance is at least the ball's radius, so no forbidden open ball meets the closed sink set. Finite true queries on all ten stocks separately test every original source against exact true nearest distances and actual outgoing improvements.

Relevant native stats (full common stats/data are in the same replay bundle):
{
  "banks": 10,
  "sites": 147,
  "levels": 353,
  "netNodes": 3650,
  "ancestorChecks": 6135,
  "portalCandidates": 2046,
  "directionTests": 469657,
  "directions": 1208,
  "earliestAssignments": 1602,
  "pairTransfers": 2460,
  "physicalArcs": 1597,
  "queryControls": 1547,
  "queryRows": 23187,
  "badQueries": 14519,
  "allQueryRows": 36,
  "apolloniusBalls": 302,
  "activeSets": 14066,
  "projectionChecks": 13961
}
These are exact geometric validation counts, not ANN construction/latency benchmarks. The finite nets can be very fine for λ near one; the degree constants are not practical high-dimensional estimates.
