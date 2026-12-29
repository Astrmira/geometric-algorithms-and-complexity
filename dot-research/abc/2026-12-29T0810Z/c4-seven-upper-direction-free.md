# The source upper degeneration is locally optimal even without prescribed splitting directions

**Direction-free ordinary neighborhood theorem.** In normalized labeled point/metric coordinates, there is a neighborhood of the published five-location double-collision upper configuration (at its minimizing pair of metrics) in which every actual seven-distinct-site full-pair realization has relative ratio strictly larger than the limiting value g_circle ≈ 2.36550083843851. The neighborhood does not require the first or second splitting directions, any coloring/order type, a prescribed displacement side, or relative shrinking rates. Swapping labels inside either coincident pair is harmless. This strengthens the local direction-resolved proof `c4-seven-upper-full-chart.md`, using a separate exact limiting-direction obstruction to show that all nearby valid configurations must approach those same split directions. It is **not** a global optimality theorem; other limiting locations or metric values and distant configurations remain possible. The global lower bound remains 2.14.

## 1. Reduction to a limiting direction argument

Assume for contradiction there is a sequence of distinct-site full-pair configurations with ratio g≤g_circle converging to the specified normalized labeled locations and endpoint metrics. Normalize the first metric to I and the second to Q with horizontal coefficient one, translate site 6 to the origin, rotate site 1 onto the negative x axis, and uniformly scale the first site's x coordinate to −1. These changes can be made continuously near the limiting configuration.

The two ordered unit splitting vectors have convergent subsequences on the compact unit circle. The limiting five distinct locations are r=(-1,0), p=(p_star,0) with p_star<-1, X=P2, Z=P4=P5, and O=P3=P6=0. The interval data are those proved in `c4-seven-upper-local-slack.md`. We will show that, after swapping labels if needed within each coincident pair, the first splitting vector points along negative horizontal and the second is proportional to (1,d_star) with d_star≈2.6631839457. The sequence then lies in the already excluded local direction-resolved neighborhood. This compactness proof establishes the ordinary point/metric neighborhood result without a quantitative radius.

## 2. The first split must be horizontal

Write the first actual small displacement as a times a unit vector D3, a>0. Site 0 has ordinate e. If e<0 the crossing 02/16 is proper, but its limiting determinant in both metrics is the same strict positive interval near 38.05248439. Thus the two crossing edges cannot exchange owners. If e=0 there is a collinear triple 016. Full-pair coverage therefore forces e>0 for nearby configurations, independently of D3 or D5.

Suppose the limiting D3 has positive vertical component v. Triples 036 and 136 then have negative orientation (their areas divided by a have limits −v and p_star v), while 016 has positive orientation. The actual sign of 013 cannot be zero (a collinear triple obstructs exact outer pairs). If it is negative, q0123 has the proper crossing 02/13 and its limiting two-metric determinants are again the same strict sign, by substituting the origin for site 3. If it is positive, q0136 has crossing 13/06. Dividing the determinant by a after subtracting the row of site 6 from the row of 3, both metric limits equal p_star(p_star+1)v>0 since all other sites involved lie on the x axis and the metric horizontal coefficient equals one. This again forbids exchanging owners. A limiting negative vertical component is excluded by swapping labels 3 and 6, and renormalizing; their common limiting position and the limiting normalized metric are unchanged, while the direction reverses. Thus every admissible limiting D3 is horizontal. Swap 3 and 6 if needed to choose the negative horizontal direction.

With that choice, the four near-collinear triple signs are also forced independently of D5. The following incorrect signs create the listed proper crossing with identical strict limiting divided determinants in both metrics:

| Forbidden triangle sign | Proper crossing | Common determinant interval about |
|---|---|---:|
| 016 negative | 02/16 | 38.05248439 |
| 013 negative | 02/13 | 38.05248439 |
| 036 positive | 06/23 | 1.23652912 |
| 136 positive | 16/23 | 45.55807470 |

All other triples used here have stable nonzero limiting signs (where appropriate divide the area by the first split length). The checker certifies these signs and crossing circuits. Hence (013,016,036,136) have signs (+,+,−,−).

## 3. The second split must be the published tangent

Swap labels 4 and 5 if necessary to take a limiting second direction D5 with nonnegative x component. First suppose the x component is positive, and rescale it to direction (1,d). Every limiting divided triangle containing the pair 4,5 has a signed area which is an affine linear function of d. All other triangle signs are stable or fixed by section 2. The threshold slopes of these linear functions, in increasing order, are:

| Threshold | Triples | Rational interval for root |
|---|---|---|
| t0 | 045 | [−9.77539670,−9.77539669] |
| t2 | 245 | [−2.68457818,−2.68457817] |
| tO | 345,456 | [−0.49687385,−0.49687384] |
| t1 | 145 | [0.10435546,0.10435547] |

The 345 and 456 threshold roots coincide exactly because site 3 and site 6 have the same origin limit and the divided area row is merely cyclically permuted. These strict intervals establish the complete slope partition.

Each proper crossing must have opposite winners in the two metrics. In particular if its limiting divided determinants have the same strict sign, that sector is impossible. Each crossing graph is also bipartite, because a chord involved in a crossing has an exclusive winning endpoint. The exact interval checker proves the following classification of all five open sectors:

* d<t0: crossing of quad 0345; both limiting divided determinants are strictly positive (negative slopes in d and positive values at t0).
* t0<d<t2: proper crossing graph contains the odd cycle 14–02–15–04–25–14.
* t2<d<tO: proper crossing graph contains the odd cycle 25–34–56–23–46–25.
* tO<d<t1: crossing of quad 0145; both limiting divided determinants are strictly positive throughout this linear interval (positive at both endpoints).
* d>t1: both quads 0345 and 3456 are proper crossings. The I determinant of 3456 has positive slope in d and positive value at t1; its Q determinant has negative slope and vanishes precisely at d_star. Hence all t1<d<d_star are excluded by a common strictly positive sign. The I determinant of 0345 has negative slope and vanishes precisely at d_star, while its Q determinant has negative slope and strict negative value there. Hence all d>d_star are also excluded by a same-sign crossing.

The two exact zero identities at d_star are part of the source family and were independently verified symbolically in `c4-seven-upper-local-identities.py`. The limiting determinant and signed-area forms are affine in the split direction, so proving signs at interval endpoints suffices for each half-line or segment, without numerical sampling.

At each of the four thresholds, the checker permits **all** sign resolutions of the vanishing limiting divided triangle forms in actual nearby sites: ten choices total, including four independent possibilities at tO. Each is excluded by one of the same-sign crossings or odd cycles. The oriented vertical direction D5=(0,1) is also excluded: its area signs match the rightmost open sector and its two divided determinants for q0345 are both strictly negative (the corresponding slopes in d). If the other vertical orientation is approached, swap the two sites. Thus the only surviving limiting unoriented second split is the line of slope d_star, which can be oriented as (1,d_star) by swapping 4 and 5.

## 4. Conclusion by the earlier direction-resolved theorem

Every putative sequence approaching the published locations and metrics, after subsequences and harmless pair exchanges, has precisely the two oriented split limits needed for `c4-seven-upper-full-chart.md`. That theorem, based on exact stable crossing checks and nine strictly positive local objective derivatives, proves that sufficiently close distinct-site realizations have F>F_circle, i.e. g>g_circle. Contradiction. Therefore the asserted ordinary neighborhood exists and is excluded even without prescribing the split directions.

Replay `python3 c4-seven-upper-direction-free-replay.py`. The standard-library Fraction interval checker independently certifies all sign obstructions, threshold intervals, five open-sector crossing classifications, ten possible boundary sign resolutions and vertical exclusion. The standalone output records the threshold ranges, source slope range, four first-direction obstructions and both odd cycles. The conclusion then uses the independently replayed exact full-chart proof and the source-family equality identities. This certifies a specific boundary configuration, not the uniform separation of all other configurations from a smaller ratio.
