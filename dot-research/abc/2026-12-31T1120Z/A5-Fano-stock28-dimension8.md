# A5: exact eight-dimensional Fano 28-site Euclidean optimum

This further improves the explicit dimension upper bound for the literal Fano flag incidence previously realized in d13 and d10. The full 28-site unit-radius stock with K=3 and W=14/11, ratio33/14, is now certified in **R⁸**. All sites are actual shared candidate/target labels, distinct, and every pair comparison is strict. This places the minimum realization dimension of this specified incidence in [4,8], with the lower 4 from the preceding seven-small-label two-trace obstruction. No claim is made that the minimum is eight. The three-dimensional fixed-K3 problem remains separate and open.

## 1. Literal coordinates and exact comparison rule

Use the seven Fano lines 013,025,046,126,145,234,356 as before. Labels 0,...,6 are small points, labels 7,...,27 their flags (ordered first by this line list, then by the removed point c in increasing order). All coordinates below are integer vectors in eight dimensions; divide each by its own Euclidean norm to obtain the actual unit site, source at the origin.

0. (445728, 676316, 395846, 68546, -358998, -119060, 47338, 192963)
1. (221168, 764796, 554154, 148648, 1166, -84312, 12902, 172373)
2. (381652, 269101, 218383, -66833, 197452, -787354, -20857, 265369)
3. (502360, 612349, 107124, 115051, 484146, -220086, -223126, -123815)
4. (249009, 269304, 592960, -2190, 318622, -633340, 70098, 79437)
5. (580563, 578708, 254199, 140227, 467762, -6149, -143433, -65961)
6. (802674, 143069, 457616, -92374, 265910, -45621, -160380, -137073)
7. (867295, 169681, 205005, 40485, -251601, -313878, 111844, -31773)
8. (399321, 69389, 535232, -259733, 285949, -446817, -172337, 413136)
9. (303097, 303307, 273615, 213248, -71596, -515589, -635365, -145432)
10. (365011, 134345, 442962, 351762, -107897, -303276, -650145, 49593)
11. (341456, 123326, 592344, -148829, 239425, -618538, 45883, 230559)
12. (809336, 342562, 185597, -61464, 364432, -18360, -177401, -157427)
13. (364834, 716756, 262965, -199619, -102964, -82750, -248036, 406432)
14. (355485, 529786, 23098, 168685, 278059, -681717, -105249, -104098)
15. (471703, 70012, 391093, 486031, 22337, -210652, -509677, 280662)
16. (310851, 720175, 462033, 247074, -66087, -30918, -62075, 317840)
17. (322551, 452087, 66378, -29980, -102139, -562972, -596661, -53850)
18. (887126, 206555, 323399, -79744, -44488, -111653, -18080, -211247)
19. (619248, 282842, 356649, -90304, -358074, -330652, -248950, -318834)
20. (438368, 201380, 362689, -421841, 162250, -389234, -282152, 447603)
21. (555137, 142691, 173140, 529382, -33768, -346562, -332926, 359380)
22. (688119, 222580, 102248, 397891, -177646, -279404, -39863, 443808)
23. (619512, 482798, 285147, -150119, 360851, 101821, -336581, 159371)
24. (522941, 240559, 608037, 6717, -303233, -291682, -197528, -287861)
25. (671279, 235699, 54319, 322739, -119147, -502163, 137090, 318689)
26. (167536, 578925, 728444, 131127, -164732, -230334, -9763, 93097)
27. (405212, 378803, 170520, -416087, -83735, -360460, -442488, 396696)

The bank was discovered by exploratory continuous rank reduction/optimization starting from the prior d10 realization. Its rounded integers and the exact sign certificate here, not that optimization, establish the result.

For two row vectors v_i,v_j with positive dot s=v_i·v_j, normalize them. The strict coverage condition is
        (v_i·v_j)/sqrt(||v_i||²||v_j||²)>1/2
iff
        4 (v_i·v_j)² > ||v_i||² ||v_j||².
Every dot in this bank is positive. The standalone replay uses pure BigInt to compare those integer products on all 378 distinct pairs. There are no equalities. Indeed the minimum across the bank of the normalized squared threshold margin
        |4(v_i·v_j)²−||v_i||²||v_j||²|/(||v_i||²||v_j||²)
equals the positive rational
        16806434339874064532466/999999689113019368711810.
All distinct normalized dot products are strictly less than one (checked by the exact Cauchy product inequality), so the sites remain distinct. The coordinate matrix has full rank eight, certified by a nonzero minor through elimination modulo 1,000,000,007. Only an upper bound d≤8 is inferred from this coordinate rank, not a universal lower bound.

## 2. Literal incidence and objective certificate

The replay independently generates the Fano miss rule: small-small always cover; small point and flag miss iff the point lies in the represented pair L\{c}; two distinct large flags miss iff they share line L or removed point c. It checks every actual integer threshold comparison equals that rule. As proved in the analytical d13 note, every missed-set degree is six, every two distinct candidates have a common missed target, and three distinct small labels cover all. The exact replay itself checks all 378 actual failed pairs and covering triple labels 0,1,2, as well as all row/column degrees and self-coverage.

Thus integer K=3 and uniform primal/dual weights 1/22 give exact W=28/22=14/11. This is the same cardinality-sharp geometric incidence as in d13 and d10, now in eight dimensions. It attains the previously proved abstract N≥28 stock-size lower threshold in d8. It is not an R³ example and does not affect the geometric uniform-N28 exclusion there.

Files A5-Fano-stock28-dimension8-replay.js and -data.json reproduce the exact normalized-integer bank; no floating-point arithmetic is required for any coverage or rank decision.
