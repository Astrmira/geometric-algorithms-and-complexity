# Saturated boundary cores, strip transfer, and the sharp failure of the full dominance cone

This packet records a higher-rank geometric theorem and a natural stronger conjecture with its actual minimal-size counterexample for p=q=3. The stronger conjecture is false even in the desired no-convex-(p+q) class. The proved strip statements remain valid.

## 1. Complete column core is a saturated ordinary smaller-rank stock

Let P be an ordinary real GP x-ordered stock with exact global maximum cup/cap edge budgets p,q≥2. Assume every full-height-only column type (width<p,bottom row positive) is occupied. Let C be exactly those labels.

Delete the first column of each of their outgoing Ferrers ideals and shift column indices down by one. The resulting diagrams run through EVERY ideal of the (p−2)×q grid, hence |C|=binom(p+q−2,p−2).

For an actual edge i→j within C, both endpoint ideals contain the entire first column. Rank separation therefore gives U(i,j)≥2. Take any local cup in C, in particular one starting with a prescribed edge and of maximum possible local length. Its last edge has global U≥2, so it can be extended by a cup turn to some later point of P. Consequently local first-edge cup rank in C plus one is at most its global rank in P. Also local cap rank is at most global cap rank directly. As each source C label has global width≤p−1, the local maximum cup edge length in C is at most p−2; local cap≤q.

At each C vertex, the local outgoing rank ideal is therefore contained in its assigned shifted original diagram. These local rank ideals are distinct by ordinary rank separation. There are as many vertices as all possible ideals of the smaller rectangle. Hence the local rank map is a bijection of that entire rectangle's ideal inventory. Summing their cardinalities now gives equality in every pointwise containment. In other words, each local rank ideal on the full column core is EXACTLY its original global ideal with full first column deleted and U shifted down by one.

The incoming ideal of each local C vertex is also exactly the rotate-complement of its local outgoing ideal: the paired rank complement containment follows by comparing a consecutive incoming and outgoing edge, and the two local rank inventories are both the complete rectangle, so summing areas forces equality. When p=2 the core has one point and the zero-width rectangle convention applies. The transposed statement gives a full row-only core saturated with budgets (p,q−2).

This is a true smaller-rank saturation theorem, not a claim that adding outside vertices preserves the internal first-edge rank of every individual edge with equality.

## 2. Two separate strip transfer theorems

Use ordinary interior diagrams E,F⊆[p−1]×[q−1], padded by zero last row, and suppose E⊆F. Let W_E=(p,E_1+1,...,E_(q−1)+1).

If F minus E has at most one added cell per ROW (a vertical strip), the canonical column hybrid has p strictly decreasing diagram steps. Indeed in column heights W_E^T has first height q and subsequent heights E^T_(j−1)+1. For j≥2, F^T_j≤E^T_(j−1) because F_i≤E_i+1. Thus every column difference is positive. In decreasing-column order, adjacent C ranges are [F^T_j+1,W_E^T_j] followed by minimum F^T_(j−1)+1≥W_E^T_j. Therefore consecutive C ranks are nondecreasing, giving an actual p-edge cup if all column intermediates are present. In particular complete column occupancy forces a p-cup W_E→F for every such actual pair.

Dually if the added cells occupy at most one per COLUMN (horizontal strip), the canonical row hybrid gives an actual q-edge cap if all row intermediates are present. The intersection is the rook-strip theorem of the accompanying Möbius packet.

Thus with complete column bank, no convex p+q, and actual outer W_E, none of its maximal q-cap endpoints can be an actual inner F in the vertical-strip upper cone of E. The transposed endpoint constraint holds with complete row bank.

## 3. Exact incidence-matrix identity: Pieri horizontal/vertical inverse

On the complete interior ideal lattice define H(E,F)=1 if F/E is a horizontal strip (including the empty strip), zero otherwise. Define V(E,F)=(−1)^|F−E| if F/E is a vertical strip, zero otherwise. Then H V=V H=I. This is the finite rectangle version of the standard complete/elementary symmetric-function Pieri inverse, and does not require any geometric hypotheses.

Here is a direct cancellation proof. For E⊆F, intermediate G contributes to (H V)(E,F) precisely when the row coordinates satisfy e_i≤g_i≤e_(i−1) (horizontal-strip interlacing, with no upper restriction at first row except the rectangle), and g_i∈{f_i,f_i−1} (vertical strip F/G). G must be an ideal. Its sign is (−1)^(Σ_i(f_i−g_i)).

If E=F, G=E is the only term. Otherwise let r be the earliest row where e_r<f_r. All earlier rows have e_i=f_i. Hence both choices g_r=f_r and f_r−1 are admissible at this row with respect to the fixed interlacing interval, since f_r≤f_(r−1)=e_(r−1) when r>1, and e_r≤f_r−1. Toggling between these two choices preserves ideal order. Earlier rows are ≥f_r. If later rows remain on the equal-f_r plateau of F, their preceding e-coordinate is ≤f_r−1 by monotonicity of E, so their interlacing forces g_j≤f_r−1 already. Otherwise their f-values are smaller. Thus toggling is a fixed-point-free sign reversal on all valid G. If there were no valid G the sum is already zero. This proves H V=I; finite square matrices then imply V H=I.

Combining §2 with this identity supplies a concrete algebraic transfer pair underlying the row/column charge problem. It does NOT yet prove the desired rank-one charge per missing boundary, and ordinary matrix multiplication does not by itself turn interleaved cap/cup chains into same-endpoint polygons.

## 4. The stronger natural conjecture and its falsification

A tempting strengthening was to remove the vertical-strip condition:

Full-column dominance cone conjecture (now false): given complete fullheight-only column bank and actual W_E,F with E⊆F in Ferrers dominance, there is a p-edge cup from W_E to F.

Its attraction was that all q-cap endpoints from W_E would have to lie outside the ENTIRE upward ideal cone of E, not merely the vertical-strip cone. The saturated core theorem made this a natural two-external-anchor question. Initial exact evidence was unusually strong: 3,778 physical induced subsets of small separated-slope Pascal banks preserving complete column occupancy, 99,794 eligible outer–inner pairs tested, no failure. We did not treat that evidence as proof.

But this conjecture is false. The following is an actual strict-GP integer stock with x=0,...,8 and y coordinates
(1694, −1318, −8925, 7057, −19584, −46233, −16299, −24067, −41239).
Exact outgoing rank DP gives p=q=3, and the maximal convex polygon has 5 vertices (so the stock satisfies the original no-convex-6 condition). The outgoing row types in x-order are

| x | outgoing ideal rows |
|---|---|
| 0 | (2,2,2) |
| 1 | (3,3,1) |
| 2 | (2,2,1) |
| 3 | (2,2,0) |
| 4 | (2,1,1) |
| 5 | (1,1,1) |
| 6 | (1,1,0) |
| 7 | (1,0,0) |
| 8 | (0,0,0) |

All four full-height-only column types (2,2,2),(2,2,1),(2,1,1),(1,1,1) are present. At x=1 we have W_E=(3,3,1) for E=(2,0,0). At x=3 we have F=(2,2,0), which strictly contains E. There is only one point strictly between their x-coordinates, so no three-edge cup from W_E to F is possible, independent of slopes. The added cells are two in a single row, precisely violating the vertical-strip restriction while still satisfying dominance (indeed also horizontal strip). This is a literal physical failure, not merely an abstract rank inventory.

There is a second physical negative without the convex restriction: x=0,...,8, y=(14774,13349,11915,10448,17660,7543,19082,20029,3201), p=q=3, max convex size 6. Types are (2,2,2),(2,2,1),(3,1,1),(2,1,1),(2,2,0),(1,1,1),(1,1,0),(1,0,0),(0,0,0). Here W_empty is at x=2, F=(2,2,0) at x=4, same two-position gap obstruction. The first negative above is stronger because it stays within the original forbidden-convex class.

## 5. Minimum size of this counterexample at p=q=3

There cannot be such a failure on fewer than six points: the four full-height-only column labels and the distinct outer/inner pair already require six.

An independent exhaustive x-order signotope verifier enumerates all arrays of orientation signs on triples of n=6,7,8 points, each ordered quadruple having at most one change in its lexicographic sequence of four triple signs. This signotope rule is necessary for actual planar x-order: the first and last signs compare adjacent segment slopes s_1,s_2,s_3. If these two comparisons agree, all four signs agree. For s_1<s_2>s_3, the signs begin + and end −; a negative second sign says a weighted average of s_2,s_3 is below s_1, hence s_3<s_1 and the third sign is also negative. The opposite case reflects this argument. Thus at most one sign change always holds., hence the enumeration overapproximates straight-line realizability. Branches whose actual cup or cap ranks exceed 3 are pruned. At each final array exact ranks and cup lengths between fixed endpoints are recomputed. There are 778 such arrays at n=6, 15,904 at n=7, and 469,520 at n=8 under the rank-budget filters. A total of 1,774 complete-column arrays with exact budgets and 713 eligible dominance pairs are checked, none violating the three-cup conjecture. Thus no real counterexample with p=q=3 exists on n≤8, even without the convex restriction.

The actual integer 9-point stock above therefore attains the minimum size of this kind of counterexample, including if one imposes no convex six. The exact signotope census is finite only and is not extrapolated to larger parameters.

This result rules out replacing the proved vertical-strip geometric transfer by unrestricted Ferrers dominance. It does not refute the original ETV bound or per-label raw deletion Hall: both counterexample stocks have far below the conjectured inventory-size limit and target a different geometric implication. Nor does one counterexample prove that every non-vertical strip fails in some realization; it establishes that the unrestricted dominance strengthening and even a two-new-cells-in-one-row extension are not universal.
