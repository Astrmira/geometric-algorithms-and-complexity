# Sharp sixteen-point extremum for at most seven parallel lines
## Theorem
Let H_PLg(16,3) denote the maximum threshold-three ordinary-ball strong hitting number over sixteen distinct points on at most g mutually parallel affine lines in R³. Then H_PL7(16,3)=11, sharpening the known eight-line threshold. The at-most-five-line extremum is 10, and H_PL6(16,3) is still only known to lie in {10,11}. No claim is made about unrestricted H(16,3), likewise still {11,12}.

## Proof
The upper bound from the parallel guard theorem applies to every stock with g<=8: sweep the common height cut and take each nonempty line's nearest guard, choosing ties per line, so exactly six sites lie below their guards and at least two above. The lower six-point restriction has a safe triple (H(6,3)=3), and pick any two upper sites. No mixed ball trace avoiding the guards exists, since the same ball center height would have to be strictly below the cut (lower site inside, guard outside) and strictly above it (upper site inside, guard outside). Any pure lower trace contained in the chosen triple would restrict to it; pure upper is impossible because only two sites selected. Thus their union is a safe five.

The following literal integer sites lie on exactly seven distinct vertical lines, one containing four sites and each other line two:
0: (14675, 6728, 15010)
1: (-2508, 514, -20113)
2: (-1733, -11191, -5101)
3: (-130, -2465, 30)
4: (-8730, 2578, 444)
5: (2885, 818, -1427)
6: (-2508, 514, 62)
7: (-12127, 4310, 5243)
8: (14675, 6728, 18141)
9: (-2508, 514, -9517)
10: (-1733, -11191, 13513)
11: (-130, -2465, 14421)
12: (-8730, 2578, 14241)
13: (2885, 818, 14285)
14: (-2508, 514, 15609)
15: (-12127, 4310, 20092)
All distinct, exactly 161 ordinary strict ball triples, 244 safe fives and zero safe sixes. Therefore strong hitting number is exactly 11.
For explicit upper-control stock, cut at z=7589 (driver stores twice cut =15178), lower labels [1,2,3,4,5,9], upper labels [8,14,15], all other labels guards. The restricted six have 18 true triples, e.g. [1,3,4] is safe. Guard union [1,3,4,8,14] is a safe five, confirmed by the complete catalogue.

## Independent exact evidence
Complete support sphere enumeration: 1820 candidate supports, 1720 independent and 100 affine-dependent; 27520 integer power comparisons; at every independent support sphere exactly four sites have zero power. Four affine independent equalities imply openness of every strict sign split of support; all strict traces yield some support vertex in the pointed affine parameter polyhedron in R⁴. Nonempty selected side requires positive squared radius. Hence enumeration yields all 161 actual triples. 
Independent actual positive certificates: for every triple find an oriented support sphere F(x)=d||x||²−B·x−c with integer d>0, interpolate affine L=−1 on selected support points and +1 on other support points, then use K F+L with integer K greater than max_i |L(p_i)|. It is an actual ball power with rational center/positive squared radius. Check all 2576 exact rational squared-distance comparisons directly, storing all witnesses.
For each absent triple independently certify infeasibility of 39 weak finite center comparisons 2c·(q−p)<=||q||²−||p||², selected p and excluded q. Integer nonnegative linear combination with vector sum zero and strict negative norm residual excludes every center. Enumerate positive dependencies of two, three and four comparison vectors by cross products and cofactors, validate every weight and exact residual. All 399 absent triples have stored certificates: 280 use two rows, 119 four rows. Enumeration attempts 179012 two-row, 1087541 three-row, 697377 four-row candidates. Positive 161 and negative 399 classify all 560 triples independent of completeness argument for support spheres, and masks agree exactly. Exhaustively count C(16,5)=4368 fives and C(16,6)=8008 sixes by absence of contained true triples.
The source is a transformed stock derived by merging two eight-pair lines then changing integer base and height coordinates. Only exact final integer data and proofs matter; numerical exploration itself supplies no inference. This does not exclude the possibility that six lines suffice for 11, nor close unrestricted H(16,3).
