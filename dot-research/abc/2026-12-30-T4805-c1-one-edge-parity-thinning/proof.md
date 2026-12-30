# Half-label thinning to one legal matching edge does not reduce the signed paired dimension

The paired table can naturally be altered so that each two-by-two group has only **one** genuine nonempty block rather than two. This is a systematic half-label restriction. It preserves the multiscale matching lower mechanism. Nevertheless the sharp five-dimensional ball obstruction still holds, for arbitrary signed pair offsets and arbitrary layerwise parity choices.

## 1. Statement

With k layers, m precision steps, a=k+2m,b=k+m, keep all legal label addresses obeying the missing-bit conventions and

    u_(i+2h) XOR w_(i+h)=beta(i,h), h=0,…,m,

and impose one more constraint in every layer i:

    XOR_(h=0)^m u_(i+2h) = gamma(i).

Both beta and gamma are arbitrary fixed binary functions. Keep exactly the original ordinary suffix/prefix query incidence test. Each layer has 2^(a−1) labels (one extra nonzero parity relation on the original a free bits), total N=k2^(a−1).

**Theorem.** For every k≥28,m≥16 and every beta,gamma, the parity-restricted signed table has sign rank exactly seven and minimum exact Euclidean-ball dimension five. Its designated traces still give the simultaneous matching lower Ω(min{N,kN/r}) at every integer threshold up to k2^m/4, with integer rounding. This is a systematic one-legal-edge-per-group variant of the original mechanism, not arbitrary thinning or another geometric family.

## 2. One legal edge and the preserved combinatorial lower

Fix j and D=2^(a−j). The original matching-path states have D left and D right possibilities at each layer. Their shared bits are horizontal bits strictly after i+2j and vertical bits strictly before i+j. The transition is a two-by-two group over p=s_(i+2j),q=t_(i+j).

Every other paired U bit is already fixed by those shared bits: h<j uses the read W bit XOR beta(i,h), and h>j the read U bit. Their XOR and gamma(i) uniquely determine p; beta(i,j) then uniquely determines q. Thus exactly one of four transitions gives a nonempty genuine block, of size 2^j (the j hidden unpaired horizontal bits remain free). There are D/2 groups per layer, each with one legal block.

For any S of s original labels, mark every legal block that contains one of them. At each unmarked group select the matching containing its legal edge (the other edge is empty). At a marked group select the complementary matching, both edges empty. Every chosen edge avoids S, and these matchings give bijections between consecutive D-state sets. Starting a path from each initial state produces D true queries. The number of marked groups over the whole table is ≤s. At each layer every unmarked group contributes one hit among the paths, and every marked group zero. Therefore at least kD/2−s hit layers occur altogether, and some avoiding path has ≥k/2−s/D hits. For s≤kD/4 this is ≥k/4, so the threshold (k/4)2^j has net lower Ω(kD)=Ω(N/2^j). Choose the first displayed dyadic threshold ≥r, or j=0 for small r, to obtain the simultaneous lower. This concerns genuine surviving query rows and does not require injectivity of nonempty effective addresses (which may fail in this variant).

## 3. Two finite banks and rectangle condition

Use the two full signed-table rank-seven banks reproduced in the replay, previously proved in the finite rectangle packet. B1 has parameters (14,8), B2 (28,16). Both have seven labels on six distinct layers, 64 query masks covering all antipodal classes, and exactly 292 explicit negative read-mismatch coordinates. B1's sole symbolic cycle relation is beta(14,0) XOR beta(13,1) XOR beta(10,2) XOR beta(9,3)=0; B2 has beta(28,0) XOR beta(26,2) XOR beta(20,4) XOR beta(18,6)=0.

In integer pair coordinates (A,B)=(i+2h,i+h), B1 is the rectangle A∈{14,15},B∈{12,14}, B2 the rectangle A∈{28,30},B∈{24,28}. The larger rectangle is the XOR of four B1-sized corner parities. If one small parity is zero, choose its B1 translation with (c,j0) respectively (10,2),(9,3),(14,0),(13,1). Otherwise four ones cancel and the unshifted B2 relation is zero. All five possible windows fit k≥28,m≥16. This selection uses only the actual beta and imposes no condition on gamma.

## 4. Exact finite symbolic proof, 16≤m≤29

For each of those five translated banks and each m in 16,…,29 take the *entire* global stock parameters k=28,m. Build the symbolic bit-variable graph for its seven translated actual layers and queries: every global paired equation, all positive read equalities, and the translated 292 chosen negative mismatches. Give each distinct actual (layer,h) sign an independent GF(2) basis symbol; include an independent constant-one coordinate. The replay checks that every raw cycle syndrome is either zero or the one required shifted rectangle relation, and that this sole nonzero syndrome occurs. Thus for any beta satisfying the chosen rectangle, the pre-parity system is consistent. A weighted parity union-find expresses each bit as a free component-root value plus its known formal path potential.

Substitute these expressions into the seven desired full-layer parity equations XOR_{h=0}^m u_(i+2h)=gamma(i), giving linear equations in the component-root bits. Formal symbols for the six actual distinct gamma(i) values are independent of beta. Exact GF(2) elimination verifies in all 70 finite cases:

* the root-coefficient rank is six;
* the only dependency is labels 0 and 1's equation XOR, and its formal right-hand difference is identically zero modulo the relevant rectangle relation. These two labels occupy the same layer, so the gamma symbols cancel as well.

This proves feasibility for every gamma and every beta satisfying that one rectangle, not merely for selected numeric values. For k>28 with these m, pad all extra horizontal coordinates beyond the proven a by common zeros; no additional paired coordinate of a witness layer (all ≤28) uses them. Extra W coordinates are beyond the legal witness ranges and read endpoints, and remain zero. Full-layer parities and all comparison signs are unchanged.

## 5. Arbitrary m≥30 by triangular tail repair

Start with the genuine signed witness supplied by the earlier rectangle theorem with its unobserved-partner padding repairs, ignoring gamma. For the six distinct actual witness layers i let r_i=i+2m be its last paired horizontal coordinate. In the four B1 shifts the largest mapped horizontal index is at most 45; for unshifted B2 it is 60. For m≥30 all these r_i exceed the corresponding mapped maximum (B2's smallest i is 2). They are above all tested horizontal cutoffs and outside every chosen negative mismatch.

At coordinate r_i we can set the same chosen U bit in all seven witness labels and all 64 query strings. All positive comparisons are preserved, as are the chosen negative local mismatch bits. If this U coordinate belongs to a pair of some witness label, repair its W partner for the arbitrary actual beta. Its h is necessarily beyond the local precision window, because r_i is above its whole mapped horizontal range; thus W is above all its tested vertical endpoints. The repair is invisible. Unpaired positions need no repair, and no required missing-bit zero is altered.

The duplicate-layer pair of witness labels has identical full paired U bits. The replay checks the local symbolic fact that their paired U bits, pre-pair W prefix and post-pair U tail agree modulo the rectangle condition (22 positions for B1, 44 for B2). There is a witness query hitting both, so in any full embedding all their read W partners before the local precision window agree, and all their read U partners after the window agree. Their pair signs are the same layer's beta. Hence their full paired parities start equal and remain equal under uniform bit repair, requiring the same gamma.

Process the six distinct true layers in increasing i. If layer i's full parity differs from gamma(i), toggle the common horizontal bit at r_i and repair the appropriate invisible W partners. This toggles exactly one paired coordinate of layer i. It cannot alter any earlier layer's parity, since its paired U indices end strictly below r_i. Later layers may be affected, but will be corrected in their turn. The triangular process enforces all gamma, including the duplicate labels, without changing any literal witness sign. This proves the arbitrary large-m extension, not merely the tested padding sizes.

Combining Sections 3–5, every restricted table under the claimed parameters contains the genuine 64×7 antipodal-class certificate.

## 6. Sharp rank and controls

A real strict score matrix containing every antipodal seven-sign class has rank at least seven: if a nonzero column dependence exists, complete the signs of its nonzero coefficients arbitrarily, and the available corresponding sign row or complement has strictly nonzero scalar product with that dependence. Ball scores in dimension D factor through only D+2 point features. Finite ordinary ball traces can be represented strictly by a small radius adjustment, so D≥5. The explicit five-dimensional independent-address point/ball formula from the preceding signed rectangle theorem does not use the pair constraints at all, and consequently works on this smaller stock. It gives the matching physical upper and sign rank.

The standalone replay repeats the two complete finite banks, the 70 symbolic global k,m,shift root-rank checks and the duplicate-layer bit equality control. In 36 actual arbitrary-signed and arbitrary-gamma banks, including all 16 small-rectangle parity patterns and m=30,31,47,64 larger controls, it solves the whole actual bit system with the parity equations, then verifies 16,128 literal comparison signs, 8,708 genuine pair equations and 252 full per-label parity equations. The numerical solver is independent of the analytic triangular tail repair. Five additional exact small parity stocks enumerate genuine one-edge block keys and sizes (1,072 block tests), compute 480 matching trajectories and 2,144 uniform state checks, and verify their exact shared hit-layer total and disjointness from every literal selected label. These are genuine legal half-size stocks, not the signed full-graph test with a merely informal deletion.