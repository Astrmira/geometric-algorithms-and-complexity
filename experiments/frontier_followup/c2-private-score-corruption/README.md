# C2: a dense set of accurate score entries forces angular collapse

The [exact-score obstruction](../c2-private-projective/README.md) required the entire matrix of trimmed scores. Here neither rank equality nor even **one fully calibrated row or column** is assumed. We prove a lower bound on how much distortion a putative diffuse private-apex realization would need. It applies to actual 3D balls, as well as 4D affine tests.

## Statement

Use all qualified grid addresses and all labels from the [private comb](../c2-private-comb/README.md). Column multiplicities are by original grid address, not distinct trace. Put D=8^d. For level i, H=8^i, A=W(u)−H/8, L=H⁴/D², V=W(w), the target score on a qualified address (X',Y') is
```
 S = H²/4 − (X'−A)² − L(Y'−V)² − 64^j'/8,
```
where W reads binary in base eight, X'=W(x'), Y'=W(y'), and j' is the lowest of the k=⌊(d+3)/4⌋+1 retained hit levels. Positive means hit. The absolute margin is at least H²/32: an untrimmed hit has slack between (1/4−(1/7+1/8)²−1/49)H² and H²/4; if trimmed, the subtracted term is at least 8H². An address mismatch already has a normalized difference ≥6/7−1/8 in one coordinate.

Suppose these signs are realized on distinct sites by either 3D balls with squared slack or affine tests on 4D sites. Allow arbitrary **positive** row and column scaling of the physical scores, obtaining scores R. Neither bit lengths nor scaling condition numbers are bounded. For every fixed 0<α<1 there are constants η∈(0,1/32), γ>0 and β>0 with the following property.

Call a row calibrated if |R−S|≤ηH² on **at least an α fraction of all qualified addresses**. The good addresses can differ completely from row to row. On any subfamily having a fixed positive linear hitting number use the exponential overlap law μ of [112 §1](../../../notes/112_overlap_entropy.md) on its traces. Then outside μ-mass ≤n^(−γ), on **every trace with at least αk calibrated hit rows**, around **every apex** a single cone of half-angle n^(−γ) contains at least βk hits. Include a zero displacement in every cone. Here n=2^d(d+3)/4 is the full label count. All assertions are for sufficiently large d, with fixed tail constants.

Consequently if every trace has a private apex with o(k) hits in each polynomially narrow cone (as in the 5D example), the subfamily having αk calibrated hits has hitting number o(n). More directly, on the original dual law almost every such diffuse trace has fewer than αk calibrated hits, so ≥(1−α) of its hit rows each incur error >ηH² on ≥(1−α) of addresses. This includes the original address multiplicities. **This does not exclude signs alone.** The error threshold is a fixed fraction of the *local* level margin, not of far-away scores. It can depend on α. No general 4D ball result follows, since their homogeneous lift has six coordinates.

## Vertical gaps are small on nearly every active level

Fix a small constant δ>0 to be set below and m=⌈δd⌉. At any hit of a given address X,Y the vertical suffix S_i=Y−V satisfies 0≤S_i<D/(7H). Say a level is regular if
```
 i≥2m   and   g_i=H S_i/D ≥8^(−m).
```
For a hit at i with i+m≤d, failure of the second inequality means the m digits immediately following the vertical prefix of length i are all zero. If a later retained hit exists at level l≥i+m, its label contains that zero word in those prescribed positions. For fixed i and l there are at most 2^(d−m) such labels even before restricting the two block indices to be even. Each carries μ-mass ≤polylog(n)/n: fix one trace using it and use the t=1 tail. Taking a union bound over d² choices, outside mass ≤poly(d) 2^(−m), **no** witnessing address for the sampled trace has such a pair. The failures without such a later hit occupy at most m levels near its largest retained index. Excluding the first 2m levels as well loses at most 3m hits.

## Five common columns despite arbitrarily patterned missing scores

Fix a trace outside that exception and a witnessing address X,Y. For query address X',Y' put x=(X'−X)/D, y=(Y'−Y)/D and use the column
```
 N = (−x²−64^j'/(8D²), −2x, −1, −2y, −y²).
```
There is a constant C=C(α) such that for five iid uniform qualified addresses, the 5×5 matrix of these columns is invertible with all inverse entries bounded by C except with probability ≤α⁵/2, uniformly over the original trace and address.

Indeed a uniform grid address is qualified with probability bounded below by a positive absolute constant for large d. Its middle hit count is binomial (d−1,1/4) using disjoint pairs of fair bits, with both endpoint contributions bounded by two; the central limit theorem applies. Thus the joint law of five qualified samples has bounded density relative to five unrestricted samples. The trim perturbation on qualified addresses is uniformly ≤64^(1−k); define it to be zero elsewhere. On unrestricted samples normalized coordinates converge to two independent non-atomic base-eight Cantor variables. Along any sequence pass to convergent shifts X/D,Y/D. The limiting evaluation matrix is nonsingular almost surely: every nonzero linear combination of the five features is a nonzero polynomial in two variables, vanishing with probability zero by conditioning and non-atomicity. Induct on the columns. This rules out by compactness any sequence with a fixed positive probability of unbounded inverse norms, proving the uniform claim.

At least αk−3m regular calibrated hits are available. Each is accurate on all five sampled addresses with probability ≥α⁵, hence accurate **and** the matrix is well conditioned with probability ≥α⁵/2. By averaging select a single well-conditioned matrix capturing at least α⁶k/4 regular accurate hits, provided 3m≤αk/2.

## Local coordinates recover rank and force one dominant axis

At each captured hit set f=(X−A)/H and b=−1/4+f²+g_i². Here 1/8≤f≤1/8+1/7 and 1/8≤|b|≤1/4. By direct expansion, its five target scores equal the row
```
 Z_i = (D², DH f, H² b, H³ g_i, H⁴)
```
times the selected matrix N. In particular the fourth entry is D L S_i. Let Z'_i be the row of actual scaled scores R on those same five addresses multiplied by N⁻¹. Then each entry differs by ≤5Cη H². Choose η small enough that 5Cη≤1/32. Since H≤D and H g_i≥8^m, the magnitudes of the five Z'_i entries are bounded above by twice their nominal scales
```
 B_p H^p,   p=0,1,2,3,4;     (B_p)=(D²,D,1,1,1),
```
and below by 8^(−m−2) times those scales.

For the physical realization each Z'_i is the image of its scaled homogeneous site row under a common 5×5 linear map. Use (1,p) for 4D affine tests, (1,p,‖p‖²) for 3D balls. **The map is invertible** without a global rank assumption. Among the captured levels choose five in increasing order with successive gaps ≥20(m+1). This is possible for δ sufficiently small since the captured count is ≥α⁶k/4. In their determinant the ordered pairing of powers with levels has nominal product larger than any other pairing by a factor ≥8^(20(m+1)), by swapping inversions. Even after losing 8^(5m+10) in the lower bound and allowing 119 other terms each with factor 2⁵, it dominates. Thus the actual five rows are independent.

For any physical apex, the scaled displacements therefore have the form Σ_p Z'_{ip} U_p with five fixed vectors. Ignore zero vectors. For each pair, nominal magnitudes B_p H^p ‖U_p‖ have log-base-eight difference with nonzero integer slope in i, so at most 8m+12 levels have absolute difference ≤4m+5. After at most 10(8m+12) further losses, a single term dominates the sum at each surviving level within angle 8^(−m), by the entry bounds. At most ten oriented axes suffice. Taking e.g. δ=α⁶/100000 makes all losses fit for sufficiently large d, leaving ≥α⁶k/8 hits. One cone captures βk with β=α⁶/80. Taking γ=δ/4 absorbs both the exceptional mass and the cone aperture. The proof uses no data-dependent choice of the dual law after calibration.

**Replay.** `python3 -B check.py | diff - CHECK.txt` tests the rescaled identities, signed sparse distortions of five-column measurements, dominance with widely separated hit levels, and the vertical zero-run witness. These exact controls are not estimates of the asymptotic constants.
