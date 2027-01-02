# Genuine five-interior stretchability obstruction despite every proper restriction being real

**Theorem (strict local-to-global gap).** There exists an acyclic uniform rank-three abstract order type on eleven labels with an exact six-vertex convex hull, five interior labels, one forward order separated by opposite hull vertices H0,H3, and no abstract convex seven, such that it is nonrealizable over the real plane but every PROPER restriction is realizable. In particular testing every physical quartet restriction of the five interior labels, even with the same labeled six-point hull in each combinatorial restriction, cannot guarantee a common physical realization. The realizing coordinates of the different restrictions need not use the same actual hull coordinates. The theorem uses explicit finite signs, strict integer determinant-product contradiction, and eleven explicit integer-coordinate deletion realizations; no assumption concerning the completeness of a pre-existing order-type classification or a numerical solver is needed.

A second example has the same six-hull gate and no-seven properties and a simpler entirely unit-multiplicity 30-row nonstretchability certificate, and all FIVE interior single deletions are physically realized. For that second example we assert only proper restrictions missing an interior label, not every outer deletion. The remaining ten exact obstructed signatures in the packet are included as certified discovery data and also evade all 192 quartet guards. We do not assert all of their proper restrictions are explicitly realized.

This demonstrates a limitation of the physical-quartet SAT compiler, not a 33-point counterexample or a resolution of ES(7). It is also not a claim about the least possible number of labels for nonrealizable order types generally: nine-label examples are well known.

## 1. Fully specified abstract configurations

found.json contains twelve sign tables and certificates. Labels 0,...,5 are the six outer hull vertices in counterclockwise order; 6,...,10 are the increasing interior labels. The signs list is the lexicographic list of all C(11,3)=165 sorted triples, each +1 or −1. Extend by alternation to every ordered triple. The fully minor-minimal example in the theorem is zero-based entry 9. The simpler gate-preserving minor example is entry 6. All calculations can directly use the sign table, independent of the original discovery solver.

The independent checker confirms for each signature:
* every three-term rank-three chirotope sign packet has both signs (all 2,310 choices of a pivot and four distinct other labels);
* all 330 four-circuit sign rows satisfy acyclicity (both signs). In a uniform rank-three chirotope these three-term sign axioms and oriented circuit signs give a genuine abstract acyclic uniform rank-three order type, not an arbitrary assignment of orientation bits;
* the directed extreme edges are precisely (0,1), (1,2), (2,3), (3,4), (4,5), (5,0);
* every forward pair a<b in 6,...,10 has chi(H0,a,b)=+1 and chi(H3,a,b)=−1;
* for every one of the 330 seven-subsets there is an inner point in an abstract triangle of the others (same sign in the three oriented sides as the triangle's own orientation). The rank-three Carathéodory/circuit criterion therefore excludes convex seven.

Every sign table also has an explicit full SAT model of the exact 192-guard-free-five formula (7,340 clauses, 2,395 variables). Its stored model bitset independently evaluates every clause, defines exactly the sign table, and a separate direct check tests all five quartets against all 192 forbidden motifs. This supplementary control links the new obstruction to the earlier local-quartet physical theorem and its compiler, but is not needed in the proof of the nonrealizability or actual deletion realizability. It shows specifically that the completed quartet-strengthened relaxation STILL accepts all twelve nonrealizable signatures.

## 2. Nonrealizable by strict determinant products

For any putative general-position planar point realization of the signs, let [abc] denote its affine homogeneous determinant. The exact three-term identity at a common pivot x is

  [xab][xcd] − [xac][xbd] + [xad][xbc] = 0.

Because all terms are nonzero and the sign table specifies one term with minority sign, its absolute value is the sum of the other two absolute values. Accordingly the strict inequality |T_big|>|T_small| holds separately for either minority/majority contrast in an allowed row. Each row of GP_certificate is an eight-entry tuple

  (positive integer multiplicity, x,a,b,c,d, big_term_index, small_term_index)

with indices 0,1,2 for the three terms in their displayed order. Each row thus specifies an exact required strict comparison of two positive products. The checker verifies the signs of all three terms using the original sign table, that the indicated big term is uniquely of the minority sign, and every multiplicity is a positive integer. Count, with multiplicity, every determinant appearing in the compared products as its sorted label triple. The two resulting exact counters coincide. Multiplying the strict inequalities therefore gives the same positive product strictly greater than itself. This excludes real realization.

Entry 9 has 39 rows and 122 determinant factors counted on EACH side (with multiplicity); entry 6 has 30 rows, all multiplicities one, and 60 factors each side. The numerical LP is used only to discover a strict positive dependency. The proof checks integers, signs and exact equality; there is no numerical feasibility assumption. All twelve certificate counters are independently checked.

## 3. Complete deletion realizability and minimality

For entry 9, all-minors.json gives an integer planar point set for each of the eleven labels removed. The coordinate list is in the surviving original label order. For each deletion we check that every pair of actual points is distinct and each of the 120 sorted triples has the exact prescribed nonzero determinant sign. These are eleven separate true physical stocks; they realize the same abstract restrictions. The minimum signed actual determinant values by deleted label are

  0: 70028; 1: 56968; 2: 6826; 3: 67339; 4: 35103; 5: 936790;
  6: 91990; 7: 22755; 8: 19118; 9: 102416; 10: 68780.

Thus all eleven one-element-deletion restrictions are physically realizable. Every proper restriction of the original eleven-element set is contained in at least one of these deletion restrictions, and restriction of a true realization is a true realization of its restricted signs. This proves inclusion-minimal nonrealizability with respect to deleting any labels: the whole sign table is nonrealizable by §2, and every proper subset is real. Six-hull+five inner local stretchability is insufficient EVEN if every smaller point restriction, not just every quartet of inner labels with the hull retained, is truly realizable.

For entry 6, minors.json lists the five realizations obtained by removing each inner label, again in surviving-label order. Their integer signed determinant minima for 6,7,8,9,10 are respectively 992272,990455,763633,599777,594000. This gives the shorter 30-row proof of the same strict local-quartet gap independent of the complete minimality property. No inference from an unsuccessful attempt to realize an outer-deletion restriction is made.

## 4. Discovery versus proof

The source discovery sampled the complete quartet-strengthened free-five formula with biased assumptions generated by replacing one inner role in a known four-inner excluded pattern by two neighboring candidate roles, fixing the other three roles' signs. Occasional unconditioned samples and randomized semantic preferences diversify the search. For each newly sampled sign table it searched a nonnegative log-absolute-determinant dependency LP. Rational recovery returned 12 independently certifiable nonrealizable signatures after 299 distinct tested signatures. This is a purposefully biased discovery sample, NOT an estimate of the nonrealizable fraction of the abstract or real order-type class.

The two deletion-realization routines searched explicit coordinates after fixing three affine hull anchors; their nonlinear numerical optimization only proposed candidate coordinates, then rounded to integers and verified strict determinants. The published theorem uses only the frozen integer coordinates. The local-quartet guard theorem (manifest 129a10255b8280ea5f5221b187c01872af8e3d7c88c2aeb9836137fd32c682e0) supplied the candidate search filter, based partly on published Rote census data; none of that external completeness enters §§1–3. The complete sparse compiler (manifest 0761e7ebca17723e8b04863ec976e8c15757df71ae8f16b71ae238f92f86cf62) supplied the deterministic free-five SAT input. This is a direct mathematical obstruction to treating independently realizable local stocks as sufficient global geometry.

Run `python verify_find.py` with standard-library Python. This checks the twelve full Boolean models against the frozen formula and all signs, exact abstract axioms/convexity/gate conditions, all 192 guards on each quartet, the twelve exact strict-product contradictions, and all sixteen real deletion stocks (1,920 exact strictly signed determinants). The optional discovery routines need SAT/SciPy and external precursor inputs; they are retained as original provenance, not required or used by the proof replay. No actual nonrealizable-signature coordinates are claimed, no classification of all five-interior obstructions, and no global free-27 SAT outcome.
