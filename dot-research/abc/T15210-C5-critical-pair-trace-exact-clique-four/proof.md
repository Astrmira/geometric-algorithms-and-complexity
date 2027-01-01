# The exact clique number of critical-radius pair traces on a smooth spatial curve is four

## Theorem
Let X⊂R³ be any single connected compact C² embedded closed curve of finite positive reach τ. For any finite set P⊂X of distinct sampled labels, define G(P) to have edge pq if a closed ordinary Euclidean ball of radius ≤τ has exact trace {p,q} on P. Then
    ω(G(P))≤4.
This is sharp for C∞ curves of reach exactly τ, by scale of the independently constructed real K4-packed curves in T15190. That construction even has 4M labels forming M disjoint K4 components for all positive odd M. The clique bound concerns arbitrary stocks (including nonseparated and degenerate point sets), not only packing stocks. It does not by itself imply 4-colorability or independence ≥|P|/4. Those global conclusions remain open, and no result about unrestricted H(16,3) follows.

## Proof

Scale τ to one. A subset of a finite stock inherits all edges of its induced subgraph, since a ball containing exactly the two endpoints on the full stock also does so on the subset. It suffices to rule out a five-clique. Suppose its five labels p_0,...,p_4 are in the cyclic orientation of X, with indices mod 5. All pairwise spatial distances are at most two, because a radius≤1 ball contains each pair.

We use the exact critical ball connectivity classification already proved in T15080. For subreach radii, a nonempty ball intersection with X is a singleton or short connected arc; at closed critical radius one, the only disconnected case is exactly two isolated antipodal contacts at distance two, both normal to X from their common midpoint, and each connected proper arc has length <L/2 where L is the total intrinsic length of X. This classification uses the standard reach metric distortion theorem of Boissonnat–Lieutier–Wintraecken, Theorem 1, DOI https://doi.org/10.1007/s41468-019-00029-8: if ||p−q||<2, their intrinsic shortest distance is at most 2 arcsin(||p−q||/2). The same reach theory gives curvature norm≤1 and the tangent-normal guard |n_p·(q−p)|≤||q−p||²/2 for every unit normal n_p.

Call a chord *normal critical at p* if ||q−p||=2 and q−p is perpendicular to the tangent line of X at p. Call labels consecutive when their indices differ by one mod 5. An exact pair witness for two NONconsecutive labels cannot have connected intersection with X: any connected subset of the topological circle containing the two labels includes one of the two curve arcs joining them, and each such arc contains another of the five labels. Thus every nonconsecutive pair is a disconnected critical contact pair, of length two and normal critical at both endpoints. In particular, the two labels p_{i−2},p_{i+2} are normal critical neighbors of every p_i.

### 1. A third normal critical neighbor at any label is impossible
Suppose p_i has at least three normal critical neighbors among the five labels. They lie on a common circle of radius two centered at p_i in its two-dimensional normal plane in R³. Any two of the neighbors have distance at most two by the clique assumption, so their smaller angular separation about p_i is at most π/3. All three therefore lie on a SINGLE arc of angular length ≤π/3: fix one with angle zero, put the two others in [−π/3,π/3], and their extreme angular difference (at most 2π/3<π) must be ≤π/3 by the same pairwise distance bound.

Among any three of the five cyclic labels there is a nonconsecutive pair, since a five-cycle has no triangle. Such a pair of these three normal critical neighbors has distance exactly two by the previous observation. Its angular separation about p_i is π/3 and therefore this pair is precisely the two extremes of the single arc. The third distinct neighbor lies strictly in the interior of that arc. But the unique closed ball of radius at most one containing the two extreme neighbors is their midpoint unit ball; it strictly contains the interior of their intervening circular arc. In coordinates with p_i=0, their circle in a two-plane of radius two and extreme angles ±π/6, their midpoint is (√3,0), and the squared distance from (2cosθ,2sinθ) to the midpoint equals
    7−4√3 cosθ <1  for |θ|<π/6.
This would include the third label, contradicting exactness of the pair trace. Therefore p_i has exactly its two prescribed nonconsecutive normal critical neighbors and no other normal critical neighbor.

In particular, for each consecutive neighbor q=p_{i−1} or p_{i+1}, the tangent projection of q−p_i is nonzero. If it were zero, q−p_i would be normal, and the reach normal guard applied to its unit direction would give ||q−p_i||≤||q−p_i||²/2. So ||q−p_i||≥2; by the clique it equals two, and this would be the forbidden third normal critical neighbor. Notice that this argument allows consecutive chords of length exactly two without incorrectly assuming every length-two edge is necessarily a disconnected contact.

### 2. Opposite cyclic neighbors are on opposite strict sides of the normal plane
Fix the orientation of X consistent with increasing i, and its oriented unit tangent T_i at p_i. Any exact ball witness for the consecutive pair p_i,p_{i+1} necessarily has connected intersection with X, because if disconnected it would provide another normal critical neighbor, forbidden by §1. Its proper connected intersection includes precisely the forward arc from p_i to p_{i+1} (not the backward one, which contains three other labels). This contained subarc is shorter than L/2 by the connectivity classification, hence is the intrinsic minimizing arc. Its length ℓ is at most π: if the chord is <2, use the reach distortion theorem directly. If the chord equals two, approach p_{i+1} through intermediate points along the contained arc. Every such point is at distance strictly <2 from p_i, because both points are in the same containing ball of radius≤1 and distance exactly two is only possible at its unique sphere antipode of p_i. Apply the distortion theorem to those shorter arc lengths and pass to the limit. Thus 0<ℓ≤π also in the boundary case.

Parametrize this forward arc by unit speed γ(t), t∈[0,ℓ], γ(0)=p_i, γ'(0)=T_i. Since curvature norm≤1, the spherical distance of unit tangent γ'(t) from T_i is at most the length of its tangent path, at most t. As t≤π, this gives
    T_i·γ'(t) ≥ cos t.
Integration yields
    T_i·(p_{i+1}−p_i) ≥ sinℓ ≥0.
It is strictly positive by the prior nonzero tangent projection result, even if ℓ=π. The same argument on the backward connecting arc to p_{i−1}, whose initial tangent is −T_i, shows
    T_i·(p_{i−1}−p_i)<0.
Hence the affine normal plane of X at p_i strictly separates p_{i−1} from p_{i+1}.

This plane contains p_i,p_{i−2},p_{i+2} because the critical chords are normal. These three points are noncollinear: the two chord vectors have the same norm two, are distinct, and cannot be negatives of one another because their endpoints are at distance at most two, not four. Thus the normal plane is exactly their affine span. Each choice of a fourth label from {p_{i−1},p_{i+1}} is affinely independent of the triple, by strict separation. In particular all five possible four-subsets of the five labels are affinely independent (for any omitted index j, choose i=j+1, so the omitted index is i−1 and the remaining four are the specified triple plus i+1).

### 3. Radon sign contradiction
Five affinely spanning points in R³ with all four-subsets affinely independent have, up to a scalar factor, a unique nonzero affine dependence
    Σ_i λ_i p_i=0,  Σ_i λ_i=0,
with all λ_i nonzero. At each index i take the dot product of this affine identity after subtracting p_i with T_i. The terms for i,i−2,i+2 vanish, while the terms for i−1 and i+1 have strictly opposite projection signs by §2. Thus
    λ_{i−1} T_i·(p_{i−1}−p_i)
      +λ_{i+1} T_i·(p_{i+1}−p_i)=0
forces λ_{i−1},λ_{i+1} to have the SAME sign. This holds for every i, and the graph of step-two adjacencies mod 5 is connected. Consequently all five coefficients have the same sign, contradicting their sum being zero.

No five-clique is possible. This completes the upper bound, and the previously frozen real K4 construction gives sharpness.

## Consequences and scope
The proof is a genuine geometric and oriented-matroid obstruction using exact ordinary ball traces, critical-radius topology, unit speed curvature, normal-circle geometry and the sign pattern of affine dependence. It does not rely on a generic-position assumption; affine general position of the five hypothetical labels is derived in §2. In ambient dimension ≥4, the normal plane becomes dimension≥3 and the five-point Radon contradiction need not exist, so no higher-dimensional upper is asserted. The known K4 construction already embeds isometrically in all larger ambient dimensions. In R², one can do better (the normal line gives only the two opposite possible normal critical neighbors); any such stronger bound should be treated separately.

A natural NEW conjecture, not a theorem or inference merely from clique number, is that every such spatial critical pair graph has independence at least |P|/4, with equality asymptotically attained by K4 blocks. Its stronger 4-colorability version also remains open. These conjectures replace the disproved previous equality with planar packing infima; they are clearly distinct from the proved clique theorem.