# Refutation of linear-projection saturation rigidity in the central d=1 sector

The previously proposed rigidity conjecture stated that a genuine planar stock satisfying the two-direction restrictions a=b=3, d≤1 and convex size χ≤6, with n=binom(6,3)=20, must admit a strict ordinary linear projection with both cup and cap edge lengths at most three. The conjecture is **false**. The 20 integer points in input.json provide a robust actual counterexample.

This is **not a counterexample to the Erdős–Szekeres conjecture**, nor to the central sector size upper bound T(6;3,3,1)≤20. It has the conjectured extremal size exactly 20, not 21. The failed statement is the stronger proposed geometric characterization of equality.

## Exact direct certificate

Use the standard x and y coordinate axes on the supplied integer stock. All x coordinates differ, all y coordinates differ, and all binom(20,3)=1140 orientation determinants are nonzero. Sort by x. The ordinary cup endpoint dynamic program gives maximal cup length three edges; a witness is the label sequence (19,17,15,18). Swap x,y and repeat (orientation signs reverse); maximal cup length three again with witness (9,8,7,6). For every strictly x-increasing, y-decreasing triple, its orientation is negative, i.e. it is a cap. There are exactly 310 such triples. Consequently a cup cannot contain two consecutive negative slopes and the common negative-slope cup length d is exactly one (negative edges exist).

For the convex-size condition, enumerate all 77520 seven-label sets. The exact strict-orientation monotone chain hull of every such set has fewer than seven vertices. The six-label set (0,1,2,10,11,13) is in strictly convex position. Every subset of a convex-position set is itself in convex position, so χ=6 exactly. These are independent direct checks and require no assumption about the discovery method. Label IDs here are zero-based input order.

To rule out every ordinary linear projection, use all pair-chord perpendicular directed normals. There are exactly 380 distinct directed rays: no two different undirected chords are parallel. A projection with distinct values on every pair necessarily lies strictly in one of the 380 angular sectors between consecutive rays. In each sector, all pairwise projection comparisons, hence the complete projected order, are constant. An exact representative is the sum of primitive integer adjacent ray vectors (each gap is strictly smaller than π). For each such order compute maximum cup and cap edge lengths by dynamic programming, using the orientation of the actual triples. The recurrence for a final directed edge (i,j) takes 1 if no earlier predecessor extends the chain, and otherwise the maximum previous length plus 1 over endpoints h<i with the required orientation sign at (h,i,j). This recurrence is exact because strict successive slope monotonicity is equivalent to consecutive triple orientation signs. Projection coordinates can be completed using an oriented perpendicular coordinate, so orientation is preserved; allowing a negative determinant merely exchanges cup and cap. Opposite rays reverse both the point order and the orientation signs and therefore exchange counts.

The complete ordered ray/sector profile in profile.json includes both exact primitive directed boundary normals, both maximum chain lengths, and witnesses for each. Independent Python integer replay returns:

| cup, cap edge lengths | Number of directed sectors |
|---|---:|
| 3,4 | 53 |
| 3,5 | 60 |
| 4,3 | 53 |
| 4,4 | 104 |
| 4,5 | 25 |
| 5,3 | 60 |
| 5,4 | 25 |

Every strict projection has max(cup,cap)≥4. Thus there is no complementary ordinary 3/3 projection. Exact critical rays have projection ties, excluded by the strict projection convention. We make no alternative weak-tie claim.

All orientation signs, coordinate order signs, and circular ordering of distinct directed chord normals above are strict and finite in number. They persist on a sufficiently small open neighborhood of the 20 labeled positions. The counterexample is robust, not a parallel-chord or collinear degeneracy.

## Discovery boundary

The example was discovered by changing the projective line at infinity of an already verified true nonlayered 20-point stock, then choosing two new linear axes and rounding at scale 10^13. A projective change with all homogeneous denominators positive preserves every point-triple orientation, but can alter the angular ordering of parallel projections. It is important not to confuse this with a general affine change: existence of a strict ordinary projection with both length bounds is invariant under invertible affine transformations. The new realization refutes linear-projection rigidity, not a possible stronger or weaker conjecture allowing arbitrary projective transformations.

The discovery search and all its intermediate arrangement classifications are unnecessary for validating this counterexample. The authoritative direct certificate consists solely of the actual integer coordinates, independent Python verifier, and exact full sector profile.
