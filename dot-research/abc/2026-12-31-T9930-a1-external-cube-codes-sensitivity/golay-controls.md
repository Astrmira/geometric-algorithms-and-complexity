# Exact binary Golay and local Steiner controls

Run node golay-verify.mjs > golay-replay-new.json; diff golay-replay.json golay-replay-new.json. Polynomial arithmetic is exact binary bit operations. Weighted sums and syndrome-DP distances use integer arithmetic entirely below 2^53 (thus exact); all threshold and radial comparisons are rational BigInt.

Construct the actual polynomial code of 4096 distinct words via g(x)=1+x+x^5+x^6+x^7+x^9+x^11. Its minimum nonzero weight is 7; exact weight distribution is in replay. All 2048 radius-three error masks exhaust disjoint syndrome classes. For **every** one of the 2047 nonzero cosets, explicitly examine all 4096 codewords, verify the distance constraint outside its leader, collect actual Steiner blocks (15939), verify all 123970 block sub-incidences are unique and complete, and 41239 regular coordinate repetitions. The coset design counts are 77, 21, and 5 blocks for leader weights 1, 2 and 3 respectively.

For 40 signed-direction weight banks, compute minimum weighted difference by independent syndrome DP for every coset (81880 rows); check the actual cost against the general leader/design averaging bound and exact threshold. Also compare 850 minima against brute force over all actual codewords. 27 balanced group rows prove finite equality of cost bounds; 2090 exact independent quadratic comparisons including both sides of candidate critical δ; 2 exact k=3 threshold equality controls, safe at equality and fail below.

**8806634 assertions matched.** This is a complete finite certificate of the explicit code's perfectness and all its local design cosets, and independent weighting controls. The analytical structural lemma covers every perfect binary code, not merely the explicit linear one tested.
