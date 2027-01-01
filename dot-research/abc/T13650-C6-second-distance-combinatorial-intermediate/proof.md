# C6 — every actual second-distance even-neighborly pair has a two-step oriented-matroid intermediate

## 1. Statement and careful distinction

Let two actual GP even neighborly labeled chirotopes of dimension d=2m on N≥d+3 labels have the second possible projective Hamming distance 2ell, ell=N-d-1≥2. By the second-distance theorem their aligned difference is the XOR of two facet stars L_1,L_2 of d-label sets with common d-1-set F. Exactly one of them, say L_1, is an actual facet in the initial stock, and exactly L_2 is one in the final stock. Define an intermediate sign assignment by flipping only the L_1-star in the initial chirotope.

Then the intermediate sign assignment is ALWAYS a valid uniform even-neighborly oriented matroid. It connects the endpoints by two minimum-distance steps in the COMBINATORIAL chirotope graph. For a fixed second-layer star-XOR decomposition this is the unique order of these two flips that can have a neighborly intermediate, since flipping a nonfacet star would fail balance. This is a genuine universal statement about all real second-distance endpoint pairs, not only the earlier constructed triples.

It does NOT say the intermediate oriented matroid is realizable. If the initial actual facet L_1 can be flipped by the strict real one-point LP of the companion packet, then the intermediate is indeed realized and the pair has a real two-step path in the graph of realizable chirotopes. The general realization claim remains separate.

For ell=2 the same exact result holds for either valid square decomposition of the code word; the intermediate for a chosen decomposition is treated separately.

## 2. Gale coordinate setup from endpoint facet exchange

Write L_1=F union {a}, L_2=F union {b}, K=F union {a,b} and W=[N]\K of size ell. In rank-ell Gale coordinates W is an actual basis. Let x be the Gale row at b and y the row at a; thus U_1=L_1-complement=W union {x}, U_2=L_2-complement=W union {y}. Write Z for the remaining d-1 labels in F. Align the two dual chirotope orientations via complementary affine minors, so their differences are exactly the XOR of the U_1 and U_2 simplex-boundary supports. In particular the W determinant is unchanged. Neither an ordering nor sign-normalizing ambiguity changes this conclusion.

In the initial actual Gale basis W, x is a strictly negative linear combination of its rows, and y is a strictly positive combination. Indeed the earlier universal second-layer facet exchange proof yields original affine barycentric signs at a,b relative to K strictly opposite and constant over all outside vertices in W. As L_1 is the initial supporting facet, lambda_b is positive on every outside vertex; lambda_a is negative. By the explicit dual-basis relation g_k·z_i=-lambda_k(p_i), the coordinate signs of x=g_b in the Gale basis W are ALL negative and those of y=g_a are ALL positive. Write

  x=-sum_{w∈W} alpha_w g_w,
  y= sum_{w∈W} gamma_w g_w,

with all alpha_w,gamma_w strictly positive.

The proposed intermediate Gale sign assignment reverses exactly the rank-ell bases inside U_1, while the final assignment reverses those inside U_1 xor U_2. Thus any rank-ell basis containing at least one Z label stays fixed in both; the only change in the final assignment is on the mixed W-minus-one plus x, and W-minus-one plus y bases. The shared basis W itself stays fixed at the final endpoint.

## 3. Rank-two order argument

Use the standard uniform 3-term Grassmann–Plücker axiom (Björner, Las Vergnas, Sturmfels, White, Ziegler, Oriented Matroids, 2nd ed., Theorem 3.6.2). It suffices to check rank-two sign patterns after fixing each independent (ell-2)-set S; in uniform data all such are available.

If S not contained in U_1, the proposed intermediate changes none of its determinants, so its sign pattern is that of the actual initial configuration. If S⊂U_1 and x∈S, no basis containing S can be contained in U_2. Hence its intermediate sign pattern is exactly that of the actual FINAL configuration. Both cases are valid.

It remains S⊂W, with |S|=ell-2. Write W\S={u,v}. In the real initial rank-two quotient by S, u and v are independent rays. The projected x is a strictly negative combination of u,v, and projected y a strictly positive combination, inheriting the two display relations. Projectively, the directions of x and y both lie strictly in the common positive-cone interval between u and v. All four line directions are distinct by original uniformity. The untouched labels Z remain real distinct lines and are nonempty (d≥2).

In the final rank-two sign data all four pair determinants between the pair {u,v} and the pair {x,y} are reversed; the determinant within either pair is unchanged, and all comparisons involving a label of Z are unchanged. Fix any z_0∈Z as reference. Choose each other ray representative to the same open projective semicircle via its determinant sign relative to z_0. These signs are unchanged at the endpoints; thus pair determinant signs are simply a strict linear order in this chart, up to the same fixed sign factors. To reverse every comparison between two two-element groups while preserving both internal orders, the groups must in the INITIAL strict order be two blocks, not interleaved: if a label of the other group lies between two of a group, reversing its two cross comparisons violates transitivity while that group's order remains. Likewise no other untouched direction can lie strictly between the extreme labels of these two blocks, because it would retain both comparisons to some pair whose order reverses. This follows by taking the first and last labels of the block union (they are in different groups) and applying transitivity. Since the final rank-two orientation is actually real, these order constraints must hold.

Consequently in the initial PROJECTIVE circular order of all remaining directions, the four labels u,v,x,y occur as a consecutive group, with u,v a consecutive pair block and x,y another consecutive pair block; all the Z labels occupy just ONE of the two circular gaps between these pair blocks. Neither the gap inside a pair block nor both between-pair gaps can contain any Z. This follows from the preceding linear order with one Z as the cut, so its only permitted Z positions are before or after the four-label block, which make one gap projectively.

Now apply original EVEN neighborly BALANCE in this rank-two quotient. It has N-(ell-2)=d+3=2m+3 remaining row directions. Every one-row-zero cocircuit has m+1 positives and m+1 negatives, because adjoining S gives ell-1 independent zero rows in the original balanced Gale configuration. Sort the projective directions in any semicircle, representing each line by its vector in that angular interval and record whether its original signed ray equals that representative or its negative. The signs of these original representatives must ALTERNATE along the sorted projective directions. Indeed rotate a generic covector through the corresponding one-at-a-time zero crossings in increasing angular order. At each crossing its count of positive evaluations is m+1 on one side and m+2 on the other. The count decreases for one original representative sign and increases for the other, so these transitions must alternate. This argument works on every angular subinterval of length less than pi and is independent of the initial cut.

Take the positive-oriented angular interval from u to v of length less than pi (orient the rank-two coordinate system so that v follows u on this interval). The actual representative signs there for u,v and y are positive, while x (strict negative combination) has negative sign relative to its projective representative. Thus either the four directions along this interval are ordered

  u, x, y, v with signs +, -, +, +,

or

  u, y, x, v with signs +, +, -, +.

In the first case original alternation forces at least one Z direction between y and v, and since all Z directions must occupy one between-pair gap, ALL of them lie in this gap. Hence the projective triple {u,v,x} is consecutive around the other arc v,u,x, with no untouched labels between. In the second case alternation similarly forces Z between u and y, making {u,v,x} consecutive around arc x,v,u. In BOTH cases the triple to be reversed by the intermediate, namely {u,v,x} (the negative-cone x, NOT the positive-cone y), is a consecutive projective block.

Reversing its three pair determinant signs while keeping all others fixed is therefore a realizable rank-two orientation: choose any untouched reference, and reverse the order of those three directions within their consecutive interval while retaining their individual orientation multipliers. This checks the remaining contraction case.

All uniform three-term sign axioms now hold for the intermediate. A uniform chirotope is determined by these signs and the uniform support, so a valid uniform rank-ell oriented matroid results. The primal dual remains neighborly: the proposed L_1 star reversal changes only two Radon coefficient signs in each support involving L_1 and two outside labels. These two are opposite originally because L_1 is an actual facet and both outside vertices lie on its same side. Reversing both preserves balance. The other circuits are unchanged. The standard oriented-matroid neighborliness criterion (all sign parts have at least m+1 labels; in particular no all-positive circuit and hence acyclic) applies. This proves the universal combinatorial intermediate.

## 4. Controls and realization status

search-check.js uses the actual realizable balanced Gale-sewing family in rank 3,N=8 (from Padrol's classical Theorem 4.2, DOI 10.1007/s00454-013-9544-7), enumerated by its exact signed lexicographic determinant rules; these are sign-only controls of realizable oriented matroids, not stored coordinate realizations for every bank. It samples 20,000 deterministic sequences of two balanced lexicographic pairs, deduplicating global signs to obtain 2,185 distinct labeled realizable neighborly chirotope classes. It enumerates the exact second-layer XOR support candidates of colliding stars and looks up actual endpoints in this bank. For each observed pair, the original positive-circuit facet determines the unique proposed first reversal. It independently checks the complete intermediate three-term sign axioms, not just a few contractions selected by the proof. Every one of 4,972 observed second-distance pairs has a valid intermediate oriented matroid, with 1,223,600 support lookup tests. The proof above, not this finite sample, establishes universal combinatorial validity.

The separate real one-point criterion provides a sufficient constructive realization certificate given any actual initial stock. All tested legal stars from that separate corpus have at least one real one-point path, but at least some individual label choices fail. There is still a strict distinction between the proven oriented-matroid result and unrestricted real realization. No claim of connected components of the REAL chirotope graph is inferred solely from validity of the intermediate.

