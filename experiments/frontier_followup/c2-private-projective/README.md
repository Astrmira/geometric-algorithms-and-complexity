# C2: every minimal affine score realization loses private angular diffusion

The [private comb](../c2-private-comb/README.md) realizes the hard table with short unit balls in 5D. Its angular coordinate is invisible to the underlying address comparisons. Is it necessary, or could a different factorization of the same comparisons keep the diffuse private apex in 4D? The following obstruction allows **every projective change**, arbitrary condition number, and an arbitrary apex chosen separately for each trace.

**Result.** Use the exact trimmed affine scores **before** conversion to unit balls, with the original unshifted vertical digits. For any 4D affine realization of those scores up to arbitrary positive row and column scaling, for every fixed 0<δ<1 and sufficiently large d, about **every** apex and on **every** witness, at most 12 cones of half-angle 8^(−δd) cover all but O(√δ · d) hits, with absolute constant. The same holds after any linear map of homogeneous address rows followed by perspective division, even into another dimension. In particular, the diffuse-private-apex property (each fixed polynomial aperture sees only O(d^(1/3)) hits) is impossible. Take δ sufficiently small since k≥d/4. No bit bound is needed.

This includes exact ball-score realizations whose **homogeneous lifted sites** have rank ≤5: project those lifted sites down to physical space. It does not exclude full-rank 6 lifted sites for 4D balls, sign-only realizations, or re-factorizations of the slightly changed unit slacks after rounding. Separately we give a direct obstruction to metric projection of those actual 5D unit balls.

## Why all minimal re-factorizations are covered

Follow the notation of the private comb. For binary words read in base eight by W, X=W(x), Y=W(y), A=W(u)−8^i/8, V=W(w), where (u,w) is the aligned block origin at level i. Put H=8^i, L=H⁴/64^d and T=A²+LV²−H²/4. The score is the dot product
```
 P=(1,A,L,LV,T),       N=(−X²−64^j/8,2X,−Y²,2Y,−1).
```
Here j is the smallest of the k retained hit levels, k=⌊(d+3)/4⌋+1. The score matrix has rank five for d≥8. At level zero V=0; varying the horizontal even block over ≥3 choices kills coefficients of A and T in any relation on P. Level one with V=0 then distinguishes L from 1; level two has nonzero V. For the columns use (x,y)=(0,0),(1,0),(2,0),(0,2^k),(0,2^(k+1)). Their k largest levels all hit since x has zeros at bit positions ≥d−k+1 and y has zeros at positions 0,…,k−1. Thus j=d−k+1 is common. The two independent quadratics in X,Y give rank five.

Consequently, in any affine 4D realization the matrix of homogeneous site rows (1,p) has exactly the column space of the row-scaled P matrix. Undoing row scaling amounts to perspective division. More generally if lifted site rows have rank ≤5 and their product with a test matrix realizes this scaled score, the same column-space argument applies. Directions from any apex are therefore given by a **linear vector-valued map on P** up to scalar factors: subtract the apex times the denominator in the numerator. Include both orientations of each axis; zero displacements may be included in all cones.

## Four scales plus a vertical suffix

Fix the address X,Y of the witness. At each hit define f=(X−A)/H∈[1/8,1/8+1/7], S=Y−V and b=−1/4+f²+L S²/H². The omitted vertical suffix has 0≤S<8^(d−i)/7; hence 1/8≤|b|≤1/4. Since
```
 A=X−Hf,        LV=LY−LS,
 T=X²−2XHf + H² b + LY²−2LYS,
```
every linear image of P has the form
```
 U₀ + H f U₁ + H² b U₂ + H⁴ (U₄ + S D)
```
with fixed vectors depending on the witness and map, not the level. Scalars 64^(−d) have been absorbed. All estimates below on levels can use the full integer interval 0,…,d, with S_i the suffix of Y of length d−i even at nonhits.

Write m=⌈δd⌉ and M=⌈√δ · d⌉. A comparison of two positive geometric magnitudes C·8^(u i), D'·8^(v i) with distinct integer slopes is ambiguous (base-eight log difference ≤4m+5) on at most 8m+12 levels. Absent terms are simply ignored.

First compare ‖U₄‖ to S_i‖D‖. On levels where both are positive and ambiguous, the nonzero suffix has largest occupied base-eight position a in a fixed interval of length ≤8m+12, since 8^a≤S_i≤(8/7)8^a. The run for that suffix ends at level d−1−a, inclusive. Hence all such runs except **the first in increasing level order** together have length O(m): their end levels are in an interval of that length. Discard those later ambiguous runs. On the first use the single fixed vector U₄+S_i D exactly, even if zero. The four terms then have slopes 0,1,2,4 and after O(m) ambiguous comparisons one dominates, allowing either orientation of this extra vector or one of the first three. Elsewhere use the five individual vectors, since the two terms at slope 4 are already separated (or one vanishes).

It remains to compare H⁴ S_i‖D‖ to H^p‖U_p‖ for p=0,1,2. On nonzero suffix levels put g_i=d−i−a≥1. When g_i≤M the log-ratio is
```
 constant + (3−p)i − g_i + θ_i,          0≤θ_i≤1.
```
Thus all ambiguous levels of this kind together number O(M+m). Where g_i>M, the suffix run has length >M, since g_i is its remaining length. At most (d+1)/M such runs exist and on each S_i is constant; each loses O(m) levels by distinct slopes. This is O(√δ · d) in total for fixed δ and large d. Comparisons between remaining pure powers lose only O(m).

Outside discarded levels the largest nominal magnitude exceeds each other by at least 8^(4m+5); multiplying by f or b loses at most a factor eight. The sum is therefore within angle 8^(−m) of the dominant oriented axis by the triangle inequality. There are at most six axes (the five vectors and the one saved combination), proving the claimed twelve cones. This argument handles arbitrarily long zero runs, where simply treating S_i as uniformly comparable with 8^(d−i) would be invalid.

## Projecting the physical unit balls literally

For the unmodified rational unit realization in the private comb, orthogonally project the sites and centers along any nonzero direction v onto a four-flat. Even choosing a separate new radius per test cannot preserve **exact squared slacks**: it would require (v·p−v·center)² constant across p, so the sites would project onto at most two scalar values along v. But for the displayed unscaled sites, any linear functional has the form
```
 aA + b' H(1+i/d) + c'T + d'L + e'LV.
```
At level 0 this is a quadratic on ≥5 different A, forcing a=c'=0 if there are only two outputs. At level 3 varying the even vertical index through ≥3 values forces e'=0. The remaining expression is a linear combination of H(1+i/d) and H⁴ (up to a constant multiplier). Its consecutive differences are 8^i times a linear function of i plus a constant multiple of 8^(4i). More directly, for continuous i the ratio of the derivatives of H⁴ and H(1+i/d) is strictly increasing for d≥8, by differentiation. Thus any nonzero combination has at most one stationary point, taking each fixed value at most twice, impossible on d+1 levels. This projection statement concerns exact slacks, not preservation of signs.

**Replay.** `python3 -B check.py | diff - CHECK.txt` verifies exact ranks, common trim, the displacement identity, and vertical run accounting. The proof, not the finite checks, handles arbitrary maps.
