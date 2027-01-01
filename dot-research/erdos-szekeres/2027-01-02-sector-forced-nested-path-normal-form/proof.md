# Exact normal form for uniformly forced paths of rank ideals

This is a combinatorial theorem about a **sufficient** actual slope-turn witness. It does not replace the complete joint rank-order constraints of the sector problem. In particular, genuinely forced cap turns may use actual edge ranks rather than just the enclosing rank-coordinate intervals.

Let an ideal in the rectangular product order [a] × [b] be encoded by nonincreasing row widths, with row 1 at the bottom. Write h_i for the initial widths of A and d_i for the final widths of D. For any pair A,B with A\\B nonempty put

    m(A,B) = min{u : (u,c) belongs to A\\B},
    M(A,B) = max{u : (u,c) belongs to A\\B}.

An interval-certified cap path is a sequence A_0,...,A_L with all these differences nonempty and M(A_i,A_(i+1)) ≤ m(A_(i+1),A_(i+2)). In an actual chain of B-edges with these outgoing rank ideal labels, the cup-rank coordinate of each edge lies in its indicated difference; a cup turn would force the preceding rank to exceed the next. Hence this condition proves each interior turn is a cap. This uses the usual outgoing rank-ideal separation and strict no-three-collinear setting. The transposed construction gives interval-certified cups, using the cap coordinate instead. The combinatorial results themselves do not require actual points.

## 1. Exact nested-path normal form

Suppose paths are required to be nested A=A_0 ⊋ A_1 ⊋ ... ⊋ A_L=D and all vertices are in a prescribed occupied type set O containing A,D. Then the maximum possible L has the following exact closed formula.

List the changed rows r in decreasing row index (top to bottom). Starting at A, make its row equal to d_r in that order. Every intermediate state is an ideal (the upper rows have final widths, the lower ones initial widths). Between two consecutive changed rows r>t at this canonical boundary, mark it if the intermediate state is occupied and

    h_r ≤ d_t+1.

The longest interval-certified nested cap path has length 1 plus the number of marked boundaries, if A≠D, and length 0 otherwise. Retaining exactly those boundaries and both endpoints attains the maximum.

**Proof.** In a nested path any row shrinks at most once. Indeed if it shrank in two different steps, the earlier removed cells in the row would have strictly larger column coordinates than the later removed cells, contrary to the interval condition (which orders all removed coordinates at different steps nondecreasingly). Each changed row must therefore shrink all the way to its final width at one step.

Suppose a lower changed row i was shrunk in a step strictly before upper changed row j>i. The interval condition gives h_i≤d_j+1. Downclosure yields h_i≥h_j>d_j and d_i≥d_j, while h_i>d_i. All quantities are integers, so h_i=h_j=d_i+1=d_j+1. But after row i shrinks and before row j shrinks, the lower width d_i is strictly smaller than the upper width h_j. This violates downclosure. Thus distinct row-removal blocks occur in top-to-bottom order. Within any step the changed rows must form a consecutive block of the list (possibly with unchanged rows between).

The only possible intermediate states are the stated canonical states. At a potential boundary between consecutive changed rows r>t the maximum column removed from the preceding block is h_r and the minimum removed from the following block is d_t+1: both h,d are nonincreasing by row index. Thus the boundary is eligible exactly when h_r≤d_t+1 and the intermediate state is occupied. Retaining every eligible boundary is simultaneously valid since these conditions are independent of the extent of adjacent blocks. Conversely no other boundary can occur in any permissible nested path. This proves the formula and attainment, including empty paths.

This yields an O(b)-step exact test for a fixed endpoint pair with constant-time type occupancy queries (cost of constructing/querying a full type representation is additional). The transpose gives the cup statement.

## 2. Full-height interval-certified cap paths, without nesting

Now let A_0,...,A_L be arbitrary ideals in [a] × [b]. At each step arbitrary cells may be gained; only the nonempty removed set and the interval condition are required. Necessarily L≤b. Moreover if L=b, then every step i=0,...,b−1 removes cells in **one row only**, row b−i. Gains outside the removed set are not forbidden.

Choose any removed column u_i at each step i. The interval condition ensures u_i≤u_(i+1). Let height_A(u) denote the column height. Downclosure gives height_A(u_(i+1))≤height_A(u_i). At a removed column the height strictly drops, so

    b ≥ height_(A_0)(u_0) ≥ 1+height_(A_1)(u_0)
      ≥ 1+height_(A_1)(u_1) ≥ ... ≥ L+height_(A_L)(u_(L−1)) ≥ L.

Thus L≤b. If L=b, every inequality is equality, and the height immediately before step i at its chosen column is b−i, immediately after is b−i−1. The chosen removed columns were arbitrary. Consequently at each removed column exactly the cell in row b−i is removed, proving the assertion. The transpose yields the full-width cup result.

## 3. Applications to the earlier abstract vacancy bank

The separate packet sector-all-interlaced-vacancy-obstruction gives a deliberately abstract occupancy bank with deleted source types (a,d_2,...,d_(b−1)) and deleted sink types (b,e_1+1,...,e_(a−2)+1) in the column-height convention. Here a,b≥2 and D=(d_1,...,d_(b−1)) ranges over all common-small ideals in [a−1] × [b−1], with e its transposed heights. All these deleted types are outside common-small. The outer types are (a,w_1+1,...,w_(b−1)+1). This bank is not asserted physically realizable.

The canonical ladder arguments previously checked only interlaced endpoint pairs. The new exact normal form has the following stronger consequences.

* No interval-certified nested source cap of length b from any outer W to any common-small S_D exists. Such a path must remove each of the b rows separately in top-to-bottom order. Its next-to-last state is (a,d_2,...,d_(b−1),0), which was deleted. More generally the formula gives the exact attainable length for every nested endpoint pair, whether or not the endpoints were originally called interlaced.
* No interval-certified nested sink cup of length a from any outer W to any common-small V_D exists: transposed, its first state after removal of the top column is (b,e_1+1,...,e_(a−2)+1,0), for the inner W heights e. It too was deleted.
* If endpoint D has full small width a−1, no interval-certified nested source cap of length b−1 from any nonouter source type to D exists. It would have to remove every row in the source rectangle separately. Its penultimate type must have bottom width a and all other widths equal D's, which was deleted.
* If endpoint D has full small height b−1, no interval-certified nested sink cup of length a−1 from any nonouter sink type to D exists. Its initial transposed type would have bottom width b and all other entries positive, because every row in the transposed sink rectangle would have to shrink. Such types belong to the deleted sink class.

Thus the boundary-only overage of the previous packet survives even **arbitrary nested** nonouter-start two-track arguments based solely on these coordinate intervals. For boundary D, at least one of the two required full-length smaller-corner tracks fails. This does not rule out mixed outer/nonouter starting routes or genuinely rank-specific turns; indeed the C5 worker's more general coupled starting-type conditions already exclude the original full bank in interior cases.

The nonnested full-height result strengthens the source restriction in one direction. If D has full small width a−1, a length-b interval-certified source cap ending at D, even with arbitrary nonnested transitions and arbitrary occupied starts in the whole source/outer rectangle, would lose cells only in row 1 on its last step. Its penultimate P therefore has P_1=a, P_j≤d_j for j≥2, and P_b=0. It belongs to the deleted source class regardless of gains. Likewise a length-(b−1) interval-certified cap staying in the nonouter source rectangle is impossible for full-width D, even with gains. This uses the height-b−1 version of the same theorem. We do not assert an analogous arbitrary-gain strengthening for the sink cup deletion geometry without a separate proof.

## 4. Scope and replay

The verifier independently compares the exact nested formula against dynamic programming over every nested occupied ideal, for all endpoints in rectangles with a,b≤4 and 3,600 sampled occupied sublattices up to dimensions 5. It directly enumerates all previous-bank source/sink endpoint pairs for a,b=2,...,7 and all above stated nested restrictions. It also enumerates arbitrary nonnested interval-certified paths in rectangles with a,b≤4, checking the full length bound and exact row law, including transitions which gain cells. These are exact integer controls, not geometric experiments. Under the established sector rank-ideal correspondence, the interval criterion certifies actual turns whenever the indicated labels are in actual B order, but does not capture all possible actual slopes.

Attribution: the prior interlaced ladder criterion, skip-vacancy bounds and smaller-corner coupled paths are already in C5's full-rank-boundary-dual, word-vacancy-debt and subsequent arbitrary nested-start F3 packets. The present result is a complete combinatorial classification for arbitrary nested interval-certified paths, and an exact full-length law even without nesting. No priority claim about the earlier special cases is made.
