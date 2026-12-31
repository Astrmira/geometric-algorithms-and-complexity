# Actual full proper HJ(4,3) tetrahedron embedding in R³ (61 of 61)

## Exact theorem

There exist 64 distinct rational points labeled by the words in {0,1,2,3}³ such that all 61 named Hales–Jewett lines are the vertices of nondegenerate tetrahedra, and any two different named tetrahedra intersect exactly in their common labeled vertex, if any, otherwise are disjoint. This establishes the finite n=3 case of the actual proper tetrahedron HJ embedding question (Dobbins–Lee, arXiv:2603.16298v1, Question 1.8 in its general all-n form). It is not a proof for n≥4 or for all n, and no assertion about inscribed facets or spherical realizations follows.

The explicit point stock in bank.json has rational homogeneous coordinates with every positive denominator dividing 10^14. The checker independently enumerates the combinatorial lines: for every nonempty mask S⊂{1,2,3} and every fixed context on complementary coordinates, replace all variable coordinates by digit t=0,1,2,3. There are 3·4²+3·4+1=61. Every pair shares zero or one vertex (verified separately). All 64 label positions are distinct and all 61 tetra determinants nonzero. There are 1,830 unordered tetrahedron pairs, of which 1,458 are disjoint-label and 372 one-shared-label; **all 1,830 have explicit exact integer strictly separating normals**. No residual conflicts.

## Exact certificate proof

Represent actual rational point P by homogeneous integer coordinates (x,y,z,w), w>0. The signed primitive direction from A to B is B_xyz A_w−A_xyz B_w reduced by its positive gcd. This is a positive multiple of the actual directed difference B−A. A tetrahedron is nondegenerate iff the determinant of its three primitive edge directions from any one vertex is nonzero. All recorded determinants are exact integers.

For tetrahedra with no common label, their certificate normal n has strictly positive dot product with every primitive difference from a vertex of the second tetrahedron to a vertex of the first. Thus all four vertices of the first lie strictly above all four vertices of the second in the linear functional n·x; their convex hulls are strictly separated. For tetrahedra sharing label p, the normal has strictly positive dot product with each primitive direction p→other vertex of the first and each primitive direction other vertex of the second→p. Thus the separating plane through p separates the two convex hulls strictly except at p. Hence the actual intersection is exactly {p}. Every supplied normal has all these exact strict inequalities positive and a recorded minimum integer margin. These simple finite certificates are sufficient without any floating-point tolerance or completeness assumption about the search algorithm.

The independent checker regenerates the 61 line labels, proves distinctness, recomputes all determinants, verifies every supplied pair normal and its minimum exact margin, and reconstructs the same normals by enumerating feasible oriented cross-product rays of the dual direction cone and summing them. Every reconstructed record matches. Total 25,560 directed strict dot comparisons, 38,561 exact assertions, zero failures.

## Discovery provenance (not needed to trust the theorem)

This construction follows a sequence of exact partial stocks, not a theoretical assertion from weak/projected shapes:

1. Previous exact proper59 stock advanced to exact proper60 via a global height linear program on one fixed projection, preserving all 1,828 preceding positive pairs and repairing (4,32).
2. Simultaneous coordinate and separator-normal sequential linear optimization greatly increased the old positive-pair margin, producing a genuinely robust rational 60 stock on the 10^-4 coordinate grid (separate exact certificate with relative angular reserve >0.00197).
3. With adaptive trust regions and a positive-old-margin floor, numerical multivertex SLP reduced the last conflict (9,25; shared label 41) to a very small negative target separation margin about −4.94·10^-9, preserving all other positive pairs in numerical testing. Rational rounding at 10^-12 gave an EXACT near60 bank with all other 1,829 pairs certified, not yet a proper61 bank.
4. Starting from that exact near bank, the complete exact one-label replacement arrangement solver found a new rational location for the shared label 41 after two cumulative active-region additions:

   (-242307192161823, 16627606018837, -196178619669170) / 100000000000000.

   Replacing that point and no other, the exact full 3D audit found all 61 volumes nonzero and all 1,830 pair separation certificates strictly positive. A final independent re-rounding/replay on the common 10^-14 grid retains all 1,830 positives. Coarser grid controls 10^-10,10^-11,10^-12,10^-13 can fail one or two pairs, so the final exact coordinates matter.

Only the final integer certificates establish the full61 result. The numerical SLP signs and intermediate near bank are not presented as proofs.

## Files and replay

- bank.json: all 64 rational homogeneous coordinates, all 61 named line facets, exact volume determinants, certificate file manifest.
- cert-00.json through cert-12.json: all 1,830 explicit exact separating normals, shared labels, integer margins and dual-ray replay counts.
- check.js: standalone native Node exact replay; run node check.js [directory containing bank and certificates].
- control.json: expected exact full61 replay summary.
- provenance.json: complete exact preceding near bank, exact p41 replacement, final pre-rounding stock and rounding-control history.
- repair.js: exact last single-label arrangement search from that near bank, prints the deterministic positive witness. This is discovery provenance; full61 proof does not rely on its completeness.

All code and data are self-contained in this packet with the stated finite theorem scope.
