# Exact Golay code / Steiner system plateau for the external λ-sink cube

The preceding perfect Hamming code proof used the fact that every non-code direction gives a pivot and a perfect pairing of its other coordinates. The same mechanism has a nontrivial higher-order form for arbitrary perfect binary error-correcting codes: the geometric worst direction is controlled by a local Steiner design. In the length-23 perfect binary Golay code it gives an exact new finite plateau.

## Theorem

Take source 0 and the full unit-radius corner stock Y={−1,+1}^{23}/√23. In the Hamming-radius-three regime

23/11 ≤ λ < 23/7

(the corner-direction condition has floor[23(1−λ^{-1})/4]=3), the exact minimum external λ-sink degree equals 4096 **if and only if**

**λ ≥ sqrt(437/53) ≈ 2.87138.**

In the regime below that threshold but above the radius-three onset, degree 4096 is impossible, even though ordinary radius-three Hamming coverage alone attains this cardinality. The higher-degree optimum there is not claimed. Any perfect binary radius-three code is admissible at or above the threshold; outside the radius-three regime it remains a valid selection but may not be minimum. Equality at the threshold is allowed because the original bad-radius condition is strict/open.

## Perfect code necessity and explicit existence

Each selected codeword can cover at most V(23,3)=1+23+C(23,2)+C(23,3)=2048 corner directions. As 2^23/2048=4096, this is a necessary degree lower in the radius-three interval. Any S attaining it has disjoint closed radius-three Hamming balls covering the entire binary cube. Such a code is perfect and has minimum distance at least seven: if two codewords had distance ≤6 their balls would intersect at a midpoint word in the differing coordinates. No linearity is assumed for necessity.

For existence use the classical binary Golay code of parameters (23,12,7), introduced by Marcel Golay in *Notes on Digital Coding*, Proc. IRE 37(6), p.657 (1949). One explicit binary polynomial generator is g(x)=1+x+x^5+x^6+x^7+x^9+x^11; see e.g. the algebraic generator formula in the primary decoding paper *On the decoding of the (24,12,8) Golay code*, Information Sciences (2011), https://www.sciencedirect.com/science/article/abs/pii/S0020025510003889. We also give a finite exact independent certificate using this degree-11 polynomial: enumerate all 4096 ordinary GF(2) products g(x)m(x) with deg m≤11 (degrees≤22), check distinctness and minimum nonzero polynomial bit weight seven. Equivalently compute the polynomial remainders of all 2048 error masks of weight≤3; they are distinct and exhaust the 2^11 length-11 remainders, certifying unique radius-three coverage by the polynomial multiples. These are finite algebraic checks in the replay, so the actual necessary existence parameters do not rely on a numerical coding library or an unverified code name.

## General local Steiner-system lemma for a perfect t-code

Let a binary code be perfect of radius t in length d. Fix a non-code sign s with its unique leader c, differing in a coordinate subset I of size k, 1≤k≤t. The mask I is one selected minimum-Hamming-distance codeword difference. Define

ℓ=t−k+1,     L=2t−k+1.

For each ℓ-subset V of the outside coordinates [d]∖I, the sign s△V is at distance k+ℓ=t+1 from leader c, hence is uniquely covered within radius t by another codeword y. Write F=s△y. Suppose F intersects I in j coordinates and has u outside coordinates. Since the selected codewords c,y differ in at least 2t+1 bits, u+k−j≥2t+1, so |F|=u+j≥2t+1−k+2j=L+2j. But |F△V|≤t implies |F|≤t+ℓ=L, with equality only if V⊂F. Therefore j=0, |F|=L and V⊂F. Conversely any such selected L-mask outside I contains ℓ-subsets V, and covers the corresponding s△V at exact distance t. By uniqueness each ℓ-subset occurs in exactly one selected L-block. Thus the outside masks of size L form a Steiner system S(ℓ,L,d−k).

In particular its blocks have regular coordinate incidence: each outside coordinate belongs to C(d−k−1,ℓ−1)/C(L−1,ℓ−1) blocks by counting ℓ-subsets through that coordinate. The average weight of a block for arbitrary outside weights is therefore L/(d−k) times their total.

This lemma uses only the perfect-code partition and min distance, hence holds for every such code including nonlinear ones. It is a stronger structural implication than the bare coding volume bound.

## Exact weighted external directional maximum for each Golay coset distance

In the cube score model normalize coordinate weights w_i≥0, sum w_i=1. Put x=sum_{i∈I}w_i. Leader I costs x, while the average of the selected outside L-blocks costs L(1−x)/(d−k). Thus the minimum selected mismatch cost z is at most

m(x)=min(x, L(1−x)/(d−k)).

Cauchy-Schwarz separately on leader and outside coordinates gives

h_Y²≤H(x)=k(d−k)/[d(d x²−2kx+k)].

Both bounds are attained simultaneously for weights uniform inside I and uniform outside it. Indeed in that balanced configuration the leader costs x and each design block costs L(1−x)/(d−k); every other codeword difference F has at least L+j outside coordinates if its intersection with I has size j, by the same minimum-distance bound, hence costs at least the outside block cost. This includes zero-weight extremes x=0 or 1. For this entire Golay case (d=23,t=3,k=1,2,3), m(x)≤L/(d−k+L)≤1/4: explicitly the three maxima are 6/28, 5/26 and 4/24. As in proof.md and sensitivity-threshold.md, the exact target-ray sink requirement is δ≥h_Y² g(z), with g(z)=8z(1−2z) up to 1/4 and constant 1 thereafter. Monotonicity and the balanced equality therefore show that the local critical δ at any sign of coset distance k is exactly

max_{0≤x≤1} 8H(x) m(x)[1−2m(x)].

There are true signs at each distance k=1,2,3 from codewords: for example flip any k coordinates of a fixed codeword; that codeword is uniquely within distance three by perfectness. Thus the overall code threshold is the maximum of the three local maxima.

## Exact one-variable optimization

Set x_*=L/(d−k+L). Since L≥k, x_*≥k/d. For x≥x_*, m(x) decreases, H(x) decreases, and m≤1/4, so the first factor product never grows. For x≤x_* use m=x. The derivative of x(1−2x)/(d x²−2kx+k) has sign (4k−d)x²−4kx+k, with positive root

x_0=1/[2+√(d/k)].

The maximum is at min(x_0,x_*). If x_0≤x_*, substitution gives critical δ=4(√(d k)−k)/d. Otherwise evaluate at the balance x_*.

For t=3,d=23 the three cases are:

- k=1: L=6, x_*=3/14, x_0<x_*; δ_1=4(√23−1)/23.
- k=2: L=5, x_*=5/26, x_0<x_*; δ_2=4(√46−2)/23.
- k=3: L=4, x_*=1/6, x_0>x_*; m=1/6, H=(24²)/(23(25+1/3)), giving δ_3=384/437.

The third value is strictly largest: √23<5 so δ_1<16/23, and √46<7 so δ_2<20/23<384/437. The local design descriptions here are S(3,6,22) for k=1 (Witt-design parameters), S(2,5,21) for k=2 (projective-plane parameters), and the partition into five size-four blocks for k=3; no classification or uniqueness theorem for these designs is required by the proof.

Thus every perfect binary radius-three code is admissible exactly when δ=1−λ^{-2}≥384/437, i.e. λ≥sqrt(437/53). The radius-three onset δ=1−(11/23)²=408/529 lies strictly below 384/437, and radius-four onset δ=1−(7/23)²=480/529 strictly above. Within this full nonempty geometric regime all sets reaching the cardinality lower are perfect codes and share this exact threshold, completing the theorem.

This is a higher-order exact plateau for the centered cube's original λ-sink condition, linking external-query support geometry with three classical Steiner designs through perfect coding balls. It neither determines the minimum when a larger non-perfect selection is needed nor settles the general high-dimensional spherical-code extremal degree.
