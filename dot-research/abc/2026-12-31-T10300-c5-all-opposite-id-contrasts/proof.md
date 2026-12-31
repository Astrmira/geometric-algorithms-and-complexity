# Every opposite-indefinite pair with positive-sum compatibility admits a ten-point obstruction

**Theorem.** For any a,b>0 with b/a>1, the two fixed diagonal indefinite planar forms Q_A=(-a,1), Q_B=(b,-1), with arbitrary affine parts, admit a ten-point stock in which every five-subset contains a triple strictly cut by one of the forms. The inequality b/a>1 is exactly the positive-sum compatibility: a positive combination Q_A+t0 Q_B is PD iff a/b<t0<1. This proves the whole physically relevant opposite-indefinite contrast interval, not just its near-opposite and large-r ends.

**Physical theorem.** At every C² surface point with normalized principal curvatures α1=R k1>1 and α2=R k2<−1, for any fixed R>0 and any neighborhood, a ten-point stock with no safe five using only strict ordinary balls of exactly radius R exists. This covers the entire opposite-sign doubly supercritical saddle regime. Both branch forms are actual from the same local surface; no all-stock universal obstruction or free global H(16,3) closure claimed.

## 1. Two independent end intervals

The prior packet T10280 (near-opposite interval) provides a rational polynomial null-line family with 30 explicit strict affine witnesses and verifies via 1254 positive exact Bernstein coefficients of 330 signed polynomials that it works for every contrast 1<r≤21/20. It also independently checks a true physical R=1 rational stock.

The prior T10250 (large-contrast tail) verifies four overlapping exact ratio links reaching infinity for r≥4 (in fact beginning slightly below 4). We bridge the finite middle, including both endpoints, by 12 exact intervals from seven rational planar stocks.

## 2. Determinant intervals and convex interpolation through intermediate degeneracy

For each stock P (explicit rational coordinates in stocks.json), compute D_x(J)=det[1,x,y,x²], D_y(J) analogously for all210 4-sets. All both nonzero and all210 roots -D_y/D_x distinct. Each planar triple determinant nonzero. Order roots decreasing, signed chambers k=0,..,210, with extreme endpoints ±infinity. For orientation0 use q_z=z x²+y², and for orientation1 use q_z=−z x²−y². Both relevant forms in this theorem have z<0, so their positive magnitude parameters are a=−z,b=−z. Within an open chamber the 330 augmented four-minor signs of ten rows (1,x,y,q_z) and e=(0,0,0,1) remain nonzero and constant.

For a desired triple T, sign rows negative on T and positive outside, including e. For each 3-row subset J take cofactor vector v_J with kth component (-1)^k times the minor deleting its kth column (zero-based k). Its dot product on any other row i is minus the determinant of rows (J,i) in that order; this sign is computed exactly by parity from the stored sorted four-minor. Thus a chosen oriented vector ±v_J is admissible if it has all nonnegative signed dot products, and its positive support is exact throughout the chamber. A sum of admissible vectors whose positive supports cover all11 rows gives a strict witness, with positive quadratic normalization by e. verify.py independently regenerates these signs with integer Bareiss determinants and exact rational representative coefficients; no reliance on numerical witness discovery.

We need larger coefficient intervals than individual minor chambers. For a fixed desired triple, feasibility of strict affine separation is **convex in scalar z**: if z0,z1 admit strict affine polynomials q_(z0)+l0 and q_(z1)+l1, their convex combination is exactly q_((1−theta)z0+theta z1)+((1−theta)l0+theta l1) and all ten signs stay strict. It follows that a triple feasible throughout the two extreme open chambers of a contiguous merged parameter interval is feasible at every point of that larger open interval, including all minor-root degeneracies inside. Given any interior point, choose two bracketing parameter values from those extreme chambers, or use the appropriate endpoint chamber directly. This is crucial: mere identical sign patterns at generic parameters cannot cover a root, but strict affine interpolation proves the root case.

For each link we specify two extreme chamber indices for the a-range and two for the b-range. The independent verifier takes the **intersection** of strict cap families at the two extremes on each branch, constructs explicit cofactor ray support certificates at both extremes for every kept triple, and tests that their union covers all252 five masks. Thus every kept triple has a strict affine witness for the entire merged coefficient interval. For a∈(A_l,A_h), b∈(B_l,B_h), quotient contrast covers exactly (B_l/A_h,B_h/A_l) by continuity or intersection of a with B/r. Consequently a successful pair of merged intervals supplies this whole open contrast interval.

## 3. Exact 12-link middle interval certificate

The independent verifier uses seven rational stocks and 38 distinct endpoint chamber/orientation pairs. It checks every link's exact rational ratio endpoints and strict overlap with the previous upper endpoint via integer cross multiplication. Start at 21/20. The demonstrative decimal intervals below are not used as proof; exact endpoints and endpoint ray lists are in the four link shard JSON files.

| Stock label | a-chambers, b-chambers | Approx. open contrast interval | Kept strict triples |
|---|---|---|---:|
| null-1/20 | [130,135],[174,176] | (1.049423,1.073952) | 30 |
| null-1/20 | [105,111],[174,176] | (1.068241,1.092738) | 28 |
| 1.05 | [93,104],[167,168] | (1.082444,1.119926) | 28 |
| 1.08 | [105,107],[166,167] | (1.119703,1.134258) | 28 |
| 1.08 | [92,104],[166,167] | (1.134192,1.204972) | 28 |
| 1.18 | [110,112],[163,164] | (1.179937,1.253979) | 28 |
| 1.25 | [112,116],[165,166] | (1.249937,1.357755) | 28 |
| 1.18 | [90,103],[163,164] | (1.316295,1.531028) | 28 |
| 1.25 | [94,105],[165,166] | (1.461597,1.760447) | 28 |
| 1.35 | [96,107],[169,171] | (1.696551,2.058920) | 28 |
| 1.25 | [78,84],[165,166] | (1.949492,2.333083) | 30 |
| 1.12 | [46,53],[163,164] | (2.252076,4.323688) | 29 |

All a endpoints orientation0 and b endpoints orientation1 with negative z. The total 341 kept triple witnesses, each positive at both extreme chambers, cover all252 five masks per link, 3024 total. Strict overlaps ensure every preceding endpoint is covered by the next open interval; the first lower endpoint <21/20, and final upper >4. Together with independent near-opposite and large-tail proofs, this covers every r>1. Discovery stocks were generated by geometric deformation of strict affine witnesses, then rounded to exact rationals; no numerical optimization needed for proof.

## 4. Physical positive-sum transfer

Given prescribed a,b with r=b/a>1, choose a',b' successful with same ratio and scale planar x by sqrt(a'/a) so both prescribed forms have identical strict affine signs after transformation. For normalized curvatures α1>1,α2<−1, the actual two fixed-radius local branch forms are
 Qplus=diag(1−α1,1−α2), Qminus=diag(1+α1,1+α2)
with sum 2I. Their positive magnitude contrast after independent positive normalizations of the y-coordinates is
 r=((α1+1)(1−α2))/((α1−1)(−1−α2))>1.
Choose common tangent scale ratio (s1/s2)^2 = a(1−α2)/(α1−1)>0 so Qplus becomes (-a,1), Qminus becomes (b,-1). This respects the two forms' physical positive sum and matches any successful pair with that ratio.

On any C² graph with these curvatures at a point, strict affine signs of the corresponding planar tangent stock transfer to actual ordinary radius-R ball powers by choosing sufficiently small tangent scale h and signed normal center formula (h a0, sigma[R+h²(gamma-||a0||²)/(2R)]), a0=−ell/2. This is the same direct fixed-physical-radius proof established in previous packets, not a surrogate cap model. The resulting stock lies in arbitrary neighborhood and all covering balls have exactly R. This finishes all opposite-sign doubly supercritical fixed-radius cases.

## Remaining scope

All-PD, all one-ID/one-PD, largest-principal focal line, and now opposite-ID are complete existence regimes. Remaining cases include both principal curvatures supercritical with same sign (PD+ND) and a smaller-principal positive focal curvature with larger curvature supercritical (PD + negative rank-one); these are distinct and not implied by taking a stock-dependent limiting ratio. No free global H16 closure.
