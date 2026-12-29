# Local negative implications in the S graph and a direct C7 Jordan proof

## Result

In the normalized actual B5 signed old clique, for any two distinct actual S vertices p,q at S-graph distance two or three, the negative requirement of p cannot imply q-negative. The same holds at distance one if p has at least two S neighbors (in particular for every vertex on an S cycle). This general signed statement does not assume a face or a pure poset bank.

Consequently any S cycle of length at most seven whose full consecutive-cycle distance is at most three has every forced distance-two conflict route wholly on one side of its Jordan cycle and those routes alternate sides cyclically. In particular a simple S seven-cycle is impossible by a direct proof, without the independently established finite two-disk side-relation certificate. Together with the earlier C5/C6 analysis this also explains why a C6 realization must have alternating mate sides.

## Proof of the negative-implication distance restriction

For S distance one, let p,q be an S edge. If p has another S neighbor r, then p-negative implying q-negative would make its S(p,r) word overlap S(p,q), impossible. Likewise if q has another S neighbor we obtain the analogous restriction for q implying p by reversing direction. An arbitrary degree-one S endpoint may imply its unique neighbor's negative requirement; this is why the directed distance-one restriction has the stated degree qualification. The distance-two and distance-three restrictions below require no further degree hypothesis.

For distance two, along a path p--r--q the two S words (p,r) and (r,q) are disjoint. Their shared requirement is r-negative and both other requirements are compatible with it. By pair consistency, p-negative and q-negative are incompatible. Since each negative requirement is individually feasible, there is no implication p-negative implies q-negative.

For distance three, along a shortest S path p--r--s--q, the pair r,q has distance two and hence its two negative requirements are incompatible. The feasible S word (p,r) supplies a state with p,r negative. If p-negative implied q-negative it would satisfy the incompatible pair r,q, contradiction.

Thus on an S cycle (where every vertex has degree at least two), any directed negative-to-negative implication between distinct poles must join vertices whose **full graph distance** is at least four. In particular for a seven-cycle every two distinct boundary poles are at distance at most three, so no such implication is possible.

## Direct Jordan proof for a seven-cycle

Suppose p_0,...,p_6 form a simple physical S seven-cycle. By the safely normalized short-distance theorem (b5-support-forbidden-bundles), their paid coordinates are all distinct. The S edges are actual subdivided old-contact edges, giving a simple Jordan curve. For each i the consecutive S words (p_i,p_{i+1}) and (p_{i+1},p_{i+2}) force p_i-negative and p_{i+2}-negative incompatible; choose a genuine hidden-only conflict route P_i between them.

If P_i visits any other boundary coordinate p_j, then its two endpoint negative requirements force opposite signs of that visited coordinate, from its signed implication path in the two reverse-complement directions. One of those two endpoints therefore implies p_j-negative. But they are distinct boundary poles at S distance at most three, impossible by the above implication restriction. Hence P_i avoids every other cycle coordinate. It cannot cross physical S paths or visit old vertices. It lies entirely on one of the two Jordan sides except its endpoints, and its two terminal matching darts lie on this same side.

The adjacent routes P_i and P_{i+1} are coordinate-disjoint: any common-coordinate signed intersection would imply one of the crossed pair incompatibilities joining adjacent feasible boundary negatives of the four-vertex S path p_i,p_{i+1},p_{i+2},p_{i+3}, impossible. Their endpoints alternate on the Jordan boundary. Therefore these two routes must occupy opposite disk sides. This forces the route sides to alternate around all seven positions, contradiction. No finite enumeration is needed for this conclusion.

Any six-cycle satisfies the same distance property and can only have alternating route sides (hence alternating physical matching-dart sides), consistent with the explicit even-cycle physical constructions. The proof does not claim a prohibition of all longer odd cycles: at cyclic distance at least four the negative implication obstruction no longer follows from these three local witnesses.
