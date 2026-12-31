# Supplement: internal cube targets need only O(d log d) rank-halving neighbors

Take P={−1,+1}^d, n=2^d, and restrict queries to actual sites of the cube (internal targets). For every d, a common mask library of size O(d log(2+d)) suffices for exact rank halving (θ=1/2) for every internal target and every source, and at least d masks are necessary. The library gives ≤floor(log₂(n−1))+1=O(d) greedy hops. This is a much sharper internal-target upper than the regular external-query polynomial theorem above, and contrasts with the already established arbitrary-real-query lower n^{log₂(5/4)+o(1)}. No matching logarithmic factor lower is claimed.

## Rank on Hamming levels and a simple contraction target

Let the current source differ from the internal target in exactly k≥1 coordinates; call their set M. Its strict rank is R_k=sum_{i=0}^{k−1} C(d,i). The rank of a candidate at Hamming distance ℓ is R_ℓ, with R_0=0. Every candidate with R_ℓ≤floor(R_k/2) is a valid rank-halving neighbor. There are no ambiguity issues from equal Hamming distances: all vertices at a distance level share the same strict rank. A mask of size j whose overlap with M is X moves to distance k+j−2X.

For k≤d/3 (and tiny d handled separately), R_{k−1}≤(k−1)/(d−k+2) R_k<R_k/2, by comparing binomial terms C(d,i) to C(d,i+1). Thus buying all d one-bit masks already suffices in that range.

For k<d/2 put δ=1−2k/d>0. Iterating the same termwise ratio gives

R_{max(0,k−h)}≤[(k−1)/(d−k+2)]^h R_k≤exp(−2δh)R_k

when h<k, and the target rank is zero if h≥k. Hence reducing Hamming distance by at least h=min(k,ceil(ln2/(2δ))) is sufficient for rank halving. For the intermediate regimes below, h≤C/δ.

## Near or above median distance: uniform full masks

Fix a sufficiently large absolute constant K, and suppose k≥d/2−K√d. Then R_k≥c_K 2^d for all sufficiently large d. This follows directly from Stirling: for j in an interval of width Ω(√d) lying just below d/2−(K+1)√d, C(d,j)≥c'_K 2^d/√d. Such j are all<k, and summing gives the lower. To justify the Stirling estimate, j/d differs from 1/2 by O_K(d^{-1/2}), so the binary entropy exponent dH(j/d)=d−O_K(1), and Stirling contributes Θ(1/√d), uniform in that interval.

The full uniform random mask makes its destination a uniformly random cube site regardless of the source. The accepted rank set has at least floor(R_k/2)+1≥R_k/2 sites. Thus one such mask succeeds with probability at least c_K/2, a positive absolute constant once K is chosen.

## Intermediate distance: a geometric ladder of mask sizes

It remains to consider d/3≤k<d/2−K√d. If δ is greater than some sufficiently small fixed δ_0>0, the required h is bounded by an absolute H_0. A uniform h-subset inside M succeeds, with probability at least (k/(2d))^h≥(1/6)^{H_0} for large d. Include the H_0 fixed-cardinality sampling options.

For 0<δ≤δ_0, choose a dyadic mask size j satisfying δ^{-2}≤j<2δ^{-2} (there is one by rounding up to the next power of two). Since δ>2K/√d, j<d/(2K²)≤d/16 by taking K large enough. Choose δ_0 sufficiently small that j≥J_0 for a fixed large J_0 used below. A uniformly random j-subset F has overlap X=|F∩M| with hypergeometric law, mean μ=jk/d. Distance improvement at least h occurs if X≥(j+h)/2. This threshold exceeds μ by

(jδ+h)/2 = O(√j)

uniformly, since j≈δ^{-2} and h≤C/δ. Choose a fixed large constant A such that every integer x in the interval [μ+A√j, μ+(A+1)√j] meets the threshold. For J_0 large, these x lie within [j/4,3j/4] because k/d∈[1/3,1/2], and there are Ω(√j) integers there.

For completeness the required local hypergeometric estimate follows from bounded-away-from-zero Stirling, not a heuristic normal approximation. Write a=k/d, u=x−ja, a_1=x/j=a+u/j and a_2=(k−x)/(d−j)=a−u/(d−j). With the above j,x, both proportions stay in a fixed closed subinterval of (0,1), for example [1/4,3/4] after enlarging J_0. The exact mass

Pr(X=x)=C(j,x) C(d−j,k−x)/C(d,k)

is at least a constant times sqrt[d/(j(d−j))] times 2^{jH(a_1)+(d−j)H(a_2)−dH(a)}. The first-order terms in the entropy Taylor expansion cancel because j a_1+(d−j)a_2=da. Its negative quadratic loss is at most C[u²/j+u²/(d−j)]=O_A(1), since |u|=O_A(√j) and j≤d/16. Consequently Pr(X=x)≥c_A/√j. Summing the displayed entire slab gives a fixed positive hit probability. This is uniform over every M of the considered size, not only a random target M.

## Assemble the single library

There are O(log(2+d)) candidate sampling distributions: all fixed small h≤H_0, all dyadic sizes up to d, and the full uniform random mask. Draw O(d) independent masks from each, with a sufficiently large absolute hidden constant (the hit probabilities in the proof may be quite small but are constants). Every concrete nonempty internal target-difference set M has one distribution with success probability at least a fixed c>0 (or deterministic one-bit coverage). The probability of missing it is at most exp(−c' d). A union bound over the 2^d possible M shows that with positive probability the library hits all targets simultaneously. Include the d one-bit masks, discard zero and duplicates. Since the target relation to every source is represented by its unique mask M, the identical library works at every source. A library can also be verified on all target masks before using it; there is no need to test signed external queries for the stated smaller guarantee.

For the lower, an internal target differing in exactly one coordinate has source rank 1 and a unique rank-zero destination, requiring that very one-bit arc. Hence every source must have all d one-bit neighbors.

This bound should not be extended by treating an arbitrary external query as its nearest site: external distance order depends on the real relative coordinate weights, and the arbitrary-query lower shows that doing so would destroy the very uniform rank-halving property being certified. The result isolates the cost of testing on internal target probes; such probes can be much easier than all external queries even for the exact same stored point set and navigation definition.
