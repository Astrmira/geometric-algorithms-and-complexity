# Strict stretchability hierarchy at six interior labels with every proper restriction realizable

**Theorem.** There exists a rank-three, uniform, acyclic abstract order type on twelve labels, with exactly six extreme vertices and six interior labels, admitting the opposite-gate forward order at H0,H3, and containing no abstract convex seven, which is nonrealizable in the real plane although every proper restriction is physically realizable. In particular all of its eleven-label single-deletion restrictions have explicit integer realizations. Thus even a complete local test of stretchability on at most eleven labels, not merely the earlier tests of four or five interior points with hull retained, cannot guarantee global physical realization in this constrained six-hull gate class.

Earlier five-interior minor-minimal example: manifest 7d03753f762d3cdf568f5e693d4208c37eb02f9cc8a94111fc896513b62a943c. We establish the larger example independently. This theorem is about an abstract configuration; no 33-point real or abstract counterexample, unrestricted ES(7) result, or extrapolation to arbitrarily many inner labels is asserted.

## 1. Explicit abstract signs and geometric restrictions

The one entry of found.json is the complete 220-entry lexicographic sorted-triple sign table on labels 0,...,11. Extend to arbitrary ordered triples by alternation. The checker directly verifies every signed three-term rank-three Grassmann–Plücker row (pivot, four other distinct labels; 12*C(11,4)=3960 rows), and all C(12,4)=495 acyclicity circuit sign rows. Thus this is an actual abstract acyclic uniform oriented matroid, rather than an arbitrary inconsistent Boolean sign table.

The directed extreme hull edges are exactly (0,1),(1,2),(2,3),(3,4),(4,5),(5,0): every other vertex is strictly positive on each such edge, and no other directed edge has that property. For every forward pair 6<=a<b<=11 the signs chi(0,a,b)=+1 and chi(3,a,b)=−1 hold. Every one of the 792 seven-subsets has an inner label contained in an abstract triangle of the remaining selected labels, certified by equality of its three oriented triangle-side signs to the triangle sign. The rank-three circuit/Carathéodory criterion excludes an abstract convex seven.

Supplementary link to the earlier 192-quartet-guard necessary formula: the frozen free6.cnf has 12,355 clauses and 3,610 variables and its entire model is encoded in found.json. The checker verifies every clause on that model, agreement between semantic chord, mask and triple bits and the full abstract sign table, and directly tests all 15 four-interior subsets against all 192 guards (2,880 tests). This confirms the strengthening is still not sufficient. No solver is used by the independent checker or required by the theorem.

## 2. A strict exact product contradiction

For any putative true GP point realization and five distinct labels x,a,b,c,d, the homogeneous determinants satisfy

    [xab][xcd] − [xac][xbd] + [xad][xbc] = 0.

The stored sign table makes exactly one of these three signed terms a minority-sign term. Every absolute determinant is positive. The minority-sign term's absolute product must equal the sum of the two other positive products, hence be strictly larger than either. A certificate row gives a strictly positive integer multiplicity, the five labels and the minority/majority term indexes (0,1,2 in display order). Our checker verifies these signs, the distinct labels, correct indices and positivity. Then it counts sorted triples appearing as determinant factors in the chosen inequalities, with their integer multiplicities, on the left and right. In this example the 128 rows have equal counters, with 20,066 factors on EACH side. Multiplying the strict inequalities gives a positive product strictly greater than itself, contradiction. Consequently the table has no realization, irrespective of the discovery SAT model or numerical optimizer.

This method uses no assumptions about geometric coordinates other than their realizing the exact signs. Numerical LP search merely found a candidate positive relation, then rational recovery and integer verification proved it. All checker properties are exact.

## 3. Every proper restriction is real

For each deletion d=0,...,11, the actual_minors data gives an eleven-point integer stock in the surviving original label order. Each has distinct real points and the exact original restricted signs. The checker evaluates all C(11,3)=165 strictly signed determinants for each of the twelve deletion stocks (1,980 integer tests), with minimum signed determinant per d:

  0:151733; 1:753300; 2:162000; 3:125056; 4:151000; 5:6700;
  6:466768; 7:287514; 8:160000; 9:120000; 10:170550; 11:271707.

All are strictly positive. Thus every single-element deletion is physically realizable. Any proper restriction misses at least one label d, so it is a restriction of this genuine integer deletion stock. This proves actual realizability of every proper restriction, not just passing a necessary Boolean test. Together with §2 this is an inclusion-minimal nonrealizable order type. There is no requirement that different deletion realizations use the same geometric hull coordinates, only the same abstract signs wherever their original labels coincide.

## 4. Reproduction and provenance

Run `python verify6.py` in this directory. Standard-library Python alone checks all abstract sign axioms, hull/gate/no-seven conditions, model and local guards, exact product contradiction, and the twelve true deletion witnesses. It additionally checks three exact five-interior nonrealizable patterns (derived-five.json) discovered as deletion restrictions of other candidate samples during the lazy blocking search: each has 64 GP rows with exact positive integer factor equality and the corresponding six-hull gate/no-seven abstract properties. These auxiliary patterns are not claimed to be minimal.

The biased discovery search began with the earlier 12 five-interior obstructed signatures, doubled one role to neighboring roles and randomly probed semantic literals of the complete quartet-guard SAT relaxation. A global log absolute determinant dual detected candidate obstructions; exact five-interior certificates allowed lazy exclusion of their extensions. After ten distinct tested signatures this produced the frozen larger inclusion-minimal example. This is a targeted search, not a distributional count or estimate of nonrealizable frequency. Numerical coordinate search proposed eleven-point deletion coordinates; the recorded integer stocks alone establish them. The original optional search6.py uses the precursor scratch directories and external SciPy/PySAT; it is included for provenance but not required for proof replay.

The earlier complete physical-quartet certificate and compiler are dependencies only for the claim that our strengthened formula accepts the sign table, not for mathematical nonstretchability or deletion realizability: manifests 129a10255b8280ea5f5221b187c01872af8e3d7c88c2aeb9836137fd32c682e0 and 0761e7ebca17723e8b04863ec976e8c15757df71ae8f16b71ae238f92f86cf62.
