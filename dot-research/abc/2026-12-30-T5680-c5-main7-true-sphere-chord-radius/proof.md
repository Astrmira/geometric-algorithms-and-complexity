# Stronger true-sphere main7 neighborhood via exact chord slabs and weighted cross-pair support

## Statement

Let P be the sixteen integer main7 sites in core.json, the strongest currently known physical stock with seven safe fives and 208 strict ordinary ball triples. In the unit-sphere chart obtained by inverse stereographic projection of P/10^7, with north pole fixed, the particular five labels (6,8,12,13,14) remain safe under **every**, not just generic, independent coordinate perturbation of the sixteen sphere labels of size at most 1/100, provided every perturbed label lies on the same unit sphere (and is distinct from the fixed pole for the physical chart). This strictly improves the earlier ambient fixed-pole certified radius about 0.008865372. In original unscaled three-dimensional physical coordinates, independent coordinate movement at most 25,000 is sufficient. The theorem concerns a specified actual neighborhood, and says nothing about arbitrary H(16,3) outside it. The original main7 remains a 7-safe-five lower-bound stock, not a solved free H16 counterexample. The proof directly checks all ten triples in this five, without relying on the earlier appearance radii to exclude any of them.

## Exact chord-slab relaxation of movements on the sphere

Let δ>0 be a coordinate sup displacement bound, a label x_i on the unit sphere and its moved position y_i=x_i+u_i also on the unit sphere. Put v_i=u_i/δ. Then |v_{ik}|≤1 and the exact unit equations imply

    x_i·v_i = −(δ/2)||v_i||² ∈ [−2δ,0],

since d=4 and ||v_i||²≤4. Define the rational closed polytope K_i=[−1,1]^4 ∩ {v:−2δ≤x_i·v≤0}; every genuine allowed sphere displacement v_i belongs to it. For the fixed north pole take K_p={0}. This is an outer relaxation only; an arbitrary point of K_i need not arise from a true sphere displacement.

If ordinary ball triple T exists on the perturbed spherical stock, a nonzero affine cap normal a has a strict threshold separating all selected labels from all excluded including the fixed pole. Normalize ||a||_1=1. For every selected/excluded cross pair (i,j), strict separation requires

    a·(x_j−x_i) < δ(a·v_i−a·v_j) ≤ δ(h_{K_i}(a)+h_{K_j}(−a)).

Here h_K is the usual support function. In particular replacing every K_i by the full coordinate unit cube yields the necessary ambient constraints

    a·d_{ij}≤δ,
    d_{ij}=(x_j−x_i)/2 for a moving excluded label j,
    d_{ip}=p−x_i for the fixed pole.

We safely use non-strict ambient inequalities as a necessary relaxation. For each coordinate sign choice σ∈{±1}^4 write a=σ⊙z, z≥0, sum z=1. A normal with a zero coordinate may be assigned to either adjacent sign region; all sixteen including boundaries are considered. This defines a compact rational polyhedron of normalized ambient-feasible normals P_σ in the 3-dimensional simplex. We independently exclude most such regions by simple positive dual weights: a convex combination of the ambient rows (σ⊙d_{ij}) whose four coordinates are all strictly larger than δ cannot have dot ≤δ with z≥0, sum z=1. The exact supplied duals have these strictly verified coordinate gaps. No numerical optimizer verdict is used.

## Exact finite verification within any remaining normal polytope

For a fixed nonnegative combination of cross pairs with weights w_{ij}>0, summing their strict necessary conditions would give the strictly negative inequality

    g(a) = Σw_{ij}[a·(x_j−x_i)−δ(h_{K_i}(a)+h_{K_j}(−a))] < 0.

However g is concave as a linear function minus a nonnegative sum of convex support functions. Thus it suffices to prove g>0 at every vertex of the compact convex normal polytope P_σ: every point is a convex combination of its vertices and concavity preserves the positive minimum. This is an exact geometric obstruction using genuine sphere consequences, not an assumed linear interpolation of normal extrema or an unsupported approximation of the sphere.

For each remaining region all vertices are enumerated by choosing three potentially tight inequalities among the 42 cross-pair rows plus four nonnegativity rows, and appending sum z=1. A vertex necessarily has four independent active equations including this equality (if not, a nonzero null direction would allow both small moves within all active and inactive constraints), so this captures the entire vertex list even for degeneracy or lower-dimensional regions. Integer-scaled determinants and Cramer's rule determine all 4-dimensional rational solutions. Retain only those satisfying all exact constraints; duplicate supports are allowed and exact point vectors are deduplicated.

Each sphere displacement slab K_i has an independently reconstructed finite vertex list. A vertex is either an original cube vertex lying in the slab, or an intersection of one of the two parallel slab boundary planes with a cube edge. The slab planes are distinct for δ>0, so at most one can be active at a point: a vertex with one active slab boundary needs three independent cube-face constraints, i.e. it lies on a cube edge; if no slab boundary is active it is a cube vertex. Coincident endpoints on a slicing plane are already included as closed cube vertices. Edge intersections with levels −2δ or zero are rational and computed exactly. Therefore evaluating a support function h_{K_i}(a) simply maximizes finite verified rational dot products; no SDP or approximate sphere analysis is trusted. For each remaining polytope we test the supplied nonnegative weighted gap at every distinct exact normal vertex. Every test is strictly positive, contradicting the strict cap necessity. As all P_σ are covered, the proof is global over cap center/normal/threshold choices and over all genuine perturbations in the prescribed closed sphere boxes.

## Exact certificate for the ten missing triples

The input has ten files, one per triple in the fixed five (6,8,12,13,14), and core.json with the original physical points/chart and δ=1/100. For eight triples all sixteen coordinate sign orthants are excluded already by ambient duals. For (6,8,14), only the orthant (-1,+1,+1,+1) survives the ambient screening; for (8,12,13), only (-1,-1,-1,-1). Those two are fully excluded by the weighted exact chord-slab argument. The former has 20 feasible active-row supports giving 8 distinct vertices; the latter 14 supports giving 5 distinct vertices. In both regions four positive cross-pair weights suffice. The exact minimum weighted support gap in the harder of the two is approximately 5.0438·10^-5, strictly positive; the larger-region minimum is approximately 0.003908. All strict signs and rational witnesses, including the very large exact denominators, are literal checked values and not estimated tolerances.

In total the independently reconstructed proof verifies 158 entire-orthant rational dual certificates, 30,360 exact active-row vertex solve attempts, 34 feasible supports representing 13 distinct normal-polytope vertices, 344 exact cube-slab vertices across the sixteen labels, and all thirteen exact strict weighted gap comparisons. The remaining two orthants use these finite exact checks rather than being declared infeasible by a solver. All ten originally missing triples are impossible throughout the specified closed sphere movement region; consequently the five labels remain safe.

Finally in actual unscaled physical coordinates, inverse stereographic projection E of p=P/10^7 satisfies ||E(p)-E(q)||_∞≤||E(p)-E(q)||_2=2||p-q||_2/sqrt((1+||p||²)(1+||q||²))≤2sqrt(3)||p-q||∞<4||p-q||∞. Therefore original coordinate motion at most 25,000, i.e. ≤0.0025 after dividing by 10^7, lies inside the certified unit-sphere coordinate budget. Ordinary ball traces pull back to strict affine caps of that sphere excluding the north pole (finite closed ball traces may first be made strict by a slight radius increase). The geometric conclusion about the true ordinary ball hitting set follows.

Replay `python3 verify.py` uses only exact integer and Fraction arithmetic; two complete invocations agree byte for byte. The recorded ambient appearance radii in core.json are for context only: this checker proves all ten exclusions from the literal physical point rows, orthant duals, exact normal vertices, and full rational displacement slab support data. It does not consume another optimizer or an unverifiable margin. This continuation strengthens the specified main7 local physical exclusion radius, not unrestricted H(16,3).
