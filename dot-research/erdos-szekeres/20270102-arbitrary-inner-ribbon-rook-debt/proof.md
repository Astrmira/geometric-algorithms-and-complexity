# Arbitrary inner interval grouping: combined ribbon removal and rook-support addition debt

This strictly extends the diagonal-erosion ribbon theorem by allowing raised as well as lowered inners. Work in the same actual GP d1 extra-Xcap sector with Xcup≤a, rotated cup≤b, Xcap≤b+1, convex size≤K=a+b. Fix a repeated small ideal D of excess e. Let E be any small inner satisfying er(D)⊆E, equivalently W(E)⊇D, without requiring E⊆D or D⊆E. The chosen outer W(E) must be present. Let H be the missing boundary slots in an upset containing D.

**Theorem.** Form the normalized row-removal and column-removal spines from W(E) to D, dropping identity moves. Consider their consecutive nonempty rank-coordinate intervals in descending row or column order. A cut between two consecutive intervals is usable if the left maximum is at most the right minimum and the corresponding intermediate ideal is occupied. Keep every usable cut and merge the row/column blocks between them. Let L_s,L_t be the resulting numbers of source and sink edges. Then

    e≤a+b−L_s−L_t.                                              (G)

These are the longest row-grouped and column-grouped paths certified by interval comparisons and occupancy alone; actual rank values could permit further turns. More explicitly, the right side equals

    removed rim adjacency count
    + number of rows touched by E minus D
    + number of columns touched by E minus D
    + number of missing normalized slots lying at rank-safe cuts.       (E)

The removed rim adjacency count is |D minus E|−components(D minus E), just as before, even if E adds cells elsewhere. Missing slots at already rank-bad cuts are not double charged.

The minimum of (G) over all admissible present-outer E is again an exact polynomial-size grid/automaton shortest-path computation, described in Section 4. It is strictly stronger than the deletion-only bound.

## 1. Exact interval grouping

On the normalized source spine, each nonempty removal of row r has possible cup-coordinate interval [d_r+1,W(E)_r]. In descending row order both lower and upper endpoints are nondecreasing, because D,W(E) are ideals. Thus a group of consecutive row removals has interval whose minimum is that of the first row and maximum that of the last. The same holds for columns after transposition.

It follows that any cut between consecutive nonempty removals is safe purely by rank intervals if and only if the previous maximum does not exceed the next minimum. If a cut is not safe, merging more rows on either side cannot improve this comparison, because the grouped endpoints at the cut are those same extremal adjacent endpoints. If its intermediate label is absent it cannot serve as a cut either. Therefore keeping every safe present cut gives the maximum number of edges achievable by nested grouped intervals using just these comparisons. Every intermediate chosen shape is valid and contains D; all source nonendpoints are full width, nested B edges, with the last edge into the first D label either B or negative C. This produces a true cap of L_s edges. The transposed sink sequence produces a true cup of L_t edges whenever the last D label has no C outgoing, by the full-height roles. This is the same geometric direction argument as the ribbon theorem, not a claim that arbitrary rank-overlapping cuts are physically impossible.

Append the e negative track edges of equal-type labels to the source cap. If the length exceeds b+1 there is immediate contradiction. If it equals b+1, the last label has no outgoing C, so the sink cup exists and their common-endpoint convex size L_s+e+L_t≤K. If the length is ≤b, this combined bound is already automatic since L_t≤a. Thus (G) holds.

## 2. Exact energy accounting for arbitrary E

The identity source removals are exactly the vertical adjacencies of D minus E, even when E adds cells elsewhere. The proof only needs E≥er(D) and the actual removed suffix in each D row: a vertical overlap exists exactly when d_r>0 and E_(r−1)=d_r−1, equivalent to W(E)_r=d_r. The removed-cell graph is still a forest of rim ribbons. The horizontal bijection is the transpose. This accounts for all identity removals.

Now examine rank-bad cuts between successive nonempty row removals. If there are skipped identity rows between them, then immediately below the earlier removed row r there is an identity row r−1. It gives E_(r−2)=d_(r−1)−1 and consequently E_(r−1)≤d_(r−1)−1≤d_k−1 for the next changed row k<r. The earlier upper endpoint E_(r−1)+1 is then at most d_k, below the next lower endpoint d_k+1. Thus every cut across identity rows is safe. A bad cut must be between adjacent nonempty rows, say r+1 then r, and is precisely E_r+1>d_r+1, i.e. E_r>d_r. Conversely if E_r>d_r, both those row removals are strict (by E's monotonicity; row1 is full outer width), so that bad cut actually occurs. E_b=0 excludes any out-of-range bottom/upper boundary issue.

Hence bad source cuts are in bijection with added rows; bad sink cuts with added columns. After identities are normalized out, the remaining losses consist exactly of bad cuts or absent intermediate labels, counting a bad-and-absent cut only once. This proves (E). In particular if E≥D there are no identity moves, so the purely rank-forced cost of additions is their rook support (number of rows plus columns), not their number of cells. If E≤D there are no bad cuts and we recover the ribbon theorem.

## 3. Strict improvement over deletion-only ribbon debt

Let D be a rectangle of width w and height c≥3, with w<a−1 and c≤b−1. Take any three distinct mandatory source slots with indices in {1,...,c} as the only boundary holes; all outers and all sink slots present. Then the deletion-only ribbon-debt minimum is three: if E≤D first changes row r inside the initial width-w plateau, it must remove at least the column-w cells in rows r,...,c, giving c−r vertical ribbon adjacencies. It can avoid only mandatory source holes with indices greater than r, at most c−r of them. Deletions elsewhere avoid none. Thus the ribbon energy pays at least every avoided unit, and E=D attains three.

Instead raise the bottom width by one, E=(w+1,d_2,...,d_b), a valid small ideal. This single added cell costs exactly one bad source cut and one bad sink cut. Every source hole of index≥2 is avoided because the outer's row2 is w+2 rather than w+1. The possible index1 source slot is already at the bad cut between row2 and row1, so adds no extra cost. Therefore (E) equals two. Any actual multiplicity excess three is impossible, strictly strengthening the deletion-only minimum. This recovers the earlier raised-bottom saturated-width argument inside a unified local energy theorem.

Concrete example: a=3,b=4, D=(1,1,1,0), E=(2,1,1,0), H={(3,1,1,0),(3,2,1,0),(3,2,2,0)}. The two bounds are three and two. These are necessary inequalities for the abstract hole profile, not an assertion of an actual overfull geometry.

## 4. Exact polynomial grid/automaton computation

Use the boundary-word grid path from the earlier ribbon-debt optimization, allowing V row r widths between max(0,d_(r+1)−1) and a−1 (last row zero), rather than at most d_r. Add to its local V-step cost one unit if E_r>d_r (added row). Add to a horizontal H step crossing column u one unit if its current height exceeds the D column-u height (added column). The earlier horizontal/vertical removed-ribbon step costs remain valid, since only removed cells contribute them.

The occurrence event of a source hole M, with last differing row j, still fixes the same prefix E_1,...,E_(j−1) as before. Its cut costs one extra *only if E_j≤d_j*, since otherwise the cut is already rank-bad (Section 2). Thus simply extend its fixed boundary-word prefix through the j-th V for each admissible width e_j≤d_j, at most a choices. The resulting strings for one hole are mutually exclusive. For sink holes extend the fixed reverse prefix through the next H for each admissible column height no larger than D's corresponding height, at most b choices, then reverse to forward suffix strings. Empty original prefixes are treated the same way. Forbidden outer words are unchanged.

A product of the monotone grid, source-prefix trie, and sink-suffix pattern-prefix automaton therefore computes the exact minimum arbitrary-inner grouped debt with all these local costs and pattern weights. The pattern list grows by at most a or b per hole; state counts remain polynomial in rectangle dimensions and hole inventory. The final value ignores infeasible outer starts rather than counting them as paid. This is a local necessary bound for a prescribed ideal census, not an unrestricted ES algorithm.

## 5. Independent exact controls

The first native checker verifies 88,453 arbitrary-inner cases over 25 dimensions, including 36,088 superset cases with exact added-row/column costs. It exhausts all row-grouping subsets on 24,936 selected normalized spines to confirm that retaining all usable cuts is optimal in the stated interval model. It tests 210 strict added-cell strengthening profiles.

The second native checker independently compares the general energy formula to normalized interval grouping, all extended word-prefix/suffix events, and the grid-automaton shortest path against full E enumeration on 1,780 configurations (25 dimensions), with 87,775 actual shape-pattern checks and 35 all-outers-blocked cases. All results are exact integers.

