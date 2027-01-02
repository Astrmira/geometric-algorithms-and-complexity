# Exact finite middle-layer reduction for long common-(1,1,2) offset obstructions

## Scope and precise theorem

Let the actual general-position common-(1,1,2) stock have third angular-direction rank maximum b (measured in edges), H height at most b, convex maximum b+2, and the six directional bounds of the preceding minimal-cycle theorem. In the affine coordinates (x,t=y-hx), H is strict coordinatewise dominance and every H chain is an ordinary cap. Put H(u,u)=0, and H(u,w)=-infinity when w is distinct and is not H-comparable after u. For the full family of genuine rank/polygon critical pairs, the original approximate common-source potential has the integer simple-cycle obstruction from the preceding theorem.

Assume its constraints fail, and b>=686. Then there is a minimum-size bad cycle k=3,...,6 of genuine original pairs (u_i,w_i), cyclically reassigned u_i to w_(i+1). There exists ONE actual internal H-rank layer containing at most six vertices, and at most 7k additional physical vertices carrying actual short reward witnesses, with a finite array of integer labels in {0,...,19}. These labels exactly determine the original and reassigned H deficits, and all source-terminal deficits up to 18, independent of b. The finite necessary model includes the actual directed H/order and triple-orientation data on at most 48 distinct vertices, the actual short rank/polygon witnesses, and two arrays P,S in {0,...,19}. It necessarily has a bad reassignment witness and satisfies the monotonicity, disjoint-lane, and short-reward inequalities below.

This is a bounded-parameter **necessary** reduction, not a proven equivalence with geometric realizability. Excluding every such finite necessary model would exclude all original approximate-offset obstructions for b>=686. An abstract satisfying model would not by itself establish a real obstruction. Nor would the result establish the original six-deletion conjecture, even if all bad cycles were excluded.

## 1. Choosing a single common layer

The already proved minimum-bad-cycle theorem gives k<=6 for b>=23, excludes k=2 by the independent one-unit two-pair theorem, and establishes that all longest reassigned paths are physically disjoint. For each original critical pair the deficit

    delta_i = b-H(u_i,w_i)

is an integer in [0,4]: for a rank pair it is c_i+m_i<=3, and for a polygon pair it is Q_i-2<=4. Every reassigned path has length at most b, so its deficit is nonnegative. The gain of the bad cycle is at least k, hence

    sum_i (b-H(u_i,w_(i+1))) <= sum_i delta_i - k <= 3k <=18.

In particular every reassigned comparison is a positive H path of deficit at most 18, as are all original pairs.

Set C=18 and T=C+1=19. Of the at most k^2<=36 distinct source-terminal occurrence pairs, consider precisely those with weak H reach and deficit at most C. Choose one actual longest H path for each such pair; duplicate occurrence pairs can use the same path. Include the desired disjoint reassigned longest H paths among these choices. For a path with h edges its Hin labels are strictly increasing integers in [0,b], so it visits h+1 distinct integer levels and misses exactly b-h levels. Thus each selected path misses at most C levels. The union of their missed-level sets has size at most k^2 C<=648.

The number of integers r in [C+1,b-C-1]=[19,b-19] is b-37. If b>=686 this is at least 649, strictly more than the maximum 648 omissions. Consequently choose r in this interval visited by ALL selected longest H paths. At such a visit the vertex is internal: the source of every selected path has Hin<=C (prepend its longest incoming H chain to the path), and the target has Hin>=b-C (it already ends a path of length at least b-C). Hence neither can itself have the chosen rank r. These statements also cover equality comparisons: if u=w then H=0 and deficit b>C, so it is not selected.

Let V_r be the set of all stock vertices with Hin=r and positive Hout. They have both H predecessor and successor, and form an H-antichain. Its true six-width bound from the preceding theorem proves 1<=ell=|V_r|<=6. Write v_1,...,v_ell in increasing x order, necessarily strictly decreasing t order. Every selected path has exactly one vertex in V_r. There is no presumption of stationary middle rows, fixed spacing, or simultaneous normalization of the original paths.

## 2. Truncated exact min-plus representation

For any stock vertex a, independently define

    P(a,j)=min(T,r-H(a,v_j)),
    S(j,a)=min(T,b-r-H(v_j,a)),

with the value T for an unreachable comparison. These are integers from 0 to T. The P expression is nonnegative because H(a,v_j)<=Hin(v_j)=r. The S expression is nonnegative because concatenating a longest incoming H chain to v_j and any outgoing H chain ending at a gives at most b edges. Strict dominance makes the concatenation simple; equality is a legitimate zero-edge endpoint. If P(a,j)<T, the comparison is actually reachable and H(a,v_j)=r-P(a,j)>=r-C>=1. If S(j,a)<T, then H(v_j,a)=b-r-S(j,a)>=b-r-C>=1. Thus finite entries below the sentinel T never encode equality or a fictitious short strict path.

For any two source-terminal occurrences define

    D(i,q)=min(T,b-H(u_i,w_q))
    D_frame(i,q)=min(T,min_j(P(u_i,j)+S(j,w_q))),

again assigning T to unreachable H. Then D_frame(i,q)=D(i,q) for EVERY i,q, including the far/absent comparisons. Proof: if a term P+S<T, both labels are non-sentinel, and joining their actual longest strict paths yields an H path of length

    (r-P)+(b-r-S)=b-P-S.

Therefore D<=D_frame, including D_frame=T trivially. Conversely if D<T, this pair was selected in Section 1, so its chosen longest path passes through a v_j. Each of its pieces is a longest actual path between its own endpoints, else a strictly longer full path would result. Hence its two untruncated nonnegative deficits sum exactly to D<=C; neither individual deficit exceeds C and both survive clipping. Thus D_frame<=D. If D=T, the first inequality already forces D_frame=T.

It follows that all diagonal and reassigned pairs retain their exact integer deficits, and the finite array satisfies the actual inequality

    sum_i D_frame(i,i) >= k + sum_i D_frame(i,i+1).

Choose j_i to be the physical middle vertex of the chosen longest reassigned path. The j_i are distinct, because all reassigned longest paths are physically disjoint. They attain the corresponding minima. No arbitrary crossing or matching of several entries in the array has been asserted to be simultaneously realizable.

## 3. True geometric constraints on this finite representation

The actual coordinate data need retain only x order, t order (which determines H), and the actual orientations of triples of the retained vertices. Each sign records legitimate geometry, and any relaxation may drop constraints if it is clearly necessary-only. The P,S arrays satisfy the following necessary inequalities, without knowing r or b.

* Reach and sides. P(a,j)<T implies a<_H v_j. S(j,a)<T implies v_j<_H a. No a has a finite P(a,j) and finite S(l,a) simultaneously, since then v_l<_H a<_H v_j would contradict the antichain property, even for j=l. This also covers an auxiliary boundary vertex coinciding with an anchor: all its entries are sentinel T. Repeated physical boundary labels must be identified, not copied as independent x/t points.
* Actual short H paths. Let H_B denote the longest H path restricted to the retained finite vertex set B. If a<_H a' and P(a',j)<T, then P(a,j)<=P(a',j)-H_B(a,a') by actual concatenation. In particular the right side must be nonnegative; the left side is finite. If a<_H a' and S(j,a)<T, then S(j,a')<=S(j,a)-H_B(a,a'). In addition P(a,j)>=Hin_B(a) whenever P(a,j)<T, because an incoming H_B chain to a concatenates to the actual longest path ending at rank r. Similarly S(j,a)>=Hout_B(a) for finite S.
* Monge inequalities for physically antichain rows. Suppose a,a' are H-incomparable and x_a<x_a', and j<j'. If P(a,j') and P(a',j) are both finite, their actual longest incoming H paths have crossed antichain endpoint orders. Their x-monotone physical curves must meet: both x intervals overlap, and at the later source x the first curve lies above the second in t, while at the earlier terminal x it lies below the other. Exchanging tails at a shared vertex, or replacing two edges meeting at a proper interior crossing by opposite endpoint H comparisons, preserves total edges and yields actual uncrossed comparisons. Thus the sum of the untruncated straight-order P deficits is at most the sum of the two crossed deficits. Clipping the left side can only decrease it, giving

      P(a,j)+P(a',j') <= P(a,j')+P(a',j).

  A crossed sentinel entry is not covered by this claim. The exact dual inequality for S is proved by the same swap for crossed paths from anchors to antichain terminals. One has S(j,a)+S(j',a')<=S(j,a')+S(j',a) when the two right entries are finite. This uses true physical H paths; GP ensures non-vertex contacts are proper edge crossings, and no artificial point is inserted.
* Lane order. Among the selected pairwise disjoint reassigned paths, the order of their source endpoints, if those two endpoints are H-incomparable, agrees with the order of j_i by x; otherwise a crossed pair of incoming paths to the anchor antichain would meet by the preceding argument. The analogous statement holds for H-incomparable terminal endpoints and the j_i. More generally, if all chosen paths simultaneously hit any other internal Hin level, their pairwise lane order cannot reverse between the two levels. Comparable endpoints need no such order restriction.

All these tests are finite and remain valid for physical labels that meet an anchor, have no finite matrix entries, or occur in more than one short witness.

## 4. Retaining actual boundary rewards in at most 48 vertices

For every original rank-critical pair retain its source, terminal, and one actual L-cup witness of length c<=1 starting at the source and one actual M-cap witness of length m<=2 starting at the terminal. These need at most c+m+2<=5 distinct vertices. For every original polygon-critical pair retain the shared final vertex e of an actually realizing ordinary lower cup (at most 3 edges, starting at u) and LM upper-tail cap (at most 3 edges, starting at w). The two chains together with their starts require at most 3+3+1=7 distinct vertices. All retained labels are actual stock points; whenever they overlap, they count once. The strict rank/polygon criticality certificates use the original pair and these actual finite chains, not an arbitrarily chosen abstract row.

Adjoin the at most six actual anchors V_r. The total is at most 7k+6<=48 actual points, including all source and terminal labels. It is harmless if a short witness happened to include an anchor physically or if several witnesses shared arbitrary vertices. Their orientation and H/L/M labels must be retained coherently. No step assumes that all short witness vertices lie strictly on one side of the middle layer.

Extend P,S to every retained vertex and write

    D_B(a,z)=min(T,min_j(P(a,j)+S(j,z))).

For an arbitrary such pair (a,z), this might not equal the globally truncated deficit, because we chose the common layer using only the k^2 original source-terminal possibilities. But whenever D_B(a,z)<T it certifies an actual H path of length b-D_B(a,z)>0 by the concatenation argument. Therefore any actual rank-credit or convex-credit inequality available on retained witness data is also a necessary bound on this finite D_B. In particular, compute within B the exact restricted c_a, m_z and Q(a,z) by the original angular path decomposition. Then

    c_a+m_z <= D_B(a,z),    Q(a,z)-2 <= D_B(a,z)

whenever the second expression is a valid H-prefix polygon (as in the existing Q theorem), by the actual b and b+2 bounds. If D_B=T, these inequalities are automatically satisfied because c+m<=3,Q-2<=4. The same argument permits adding the earlier propagated E_0 short-boundary inequality. For any retained r_0 weakly preceding a in H and s_0 weakly following z in H, finite D_B(a,z) gives a true H path extended by the two known short H comparisons/chains. Therefore

    H_B(r_0,a)+H_B(z,s_0)+c_(r_0)+m_(s_0) <= D_B(a,z),

and the analogous polygon Q(r_0,s_0)-2 bound, whenever the relevant reward combination is valid. It suffices to use the one-extra-edge indicators in the earlier certified gain-two necessary model. For sentinel D_B=T one must either omit these longer propagated bounds or clip their left sides consistently; no finite path is asserted at the sentinel.

On the ORIGINAL diagonal all restricted reward maxima retain their chosen witnessing chains, so for rank kind c+m attains D_B(u_i,w_i), and for polygon kind Q-2 attains D_B(u_i,w_i). They cannot exceed the true globally maximal rewards. This equality is independent of decreases in other short ranks under restriction.

These constraints, the actual signed orientation/rank constraints of the boundary, the min-plus equations, and the bad-cycle inequality all use only integers bounded by constants, physical order/label information on <=48 points and at most six anchor columns. They do not require any metric rescaling or guessing the value of b.

## 5. Finite scope; small-height alternative

For b<686 the preceding reduction to k<=6 need not cover every case. However the global H-width bound <=20 (H-antichains have ordinary cup/cap lengths <=3), applied to the b+1 Hin levels, gives at most 20(b+1)<=13720 stock vertices. Thus all such genuine stocks also have a finite order-type/sign model. This is only a finite necessary/search reduction, not an assertion of practical exhaustive completion. The large-b bound 48 is much smaller but only a necessary model: arbitrary allowed order/triple/array choices need not extend to the authentic stock. The remaining task is to exclude finite bad models using true short-reward geometry, or to realize an allowed obstruction physically. Even the absence of all offset obstructions would leave the 12-to-6 deletion-budget improvement open.

## 6. Native controls

The replay uses the previously proved actual asymmetric ladder family at m=5,8,20,100,700,1200, b=m+2. It reconstructs exact integer coordinates and every actual H comparison, independently measures Hin/Hout and all four source-terminal maximum lengths, chooses actual longest paths, and verifies the common-level formula at extremal and middle occupied rows and the first safe row >=19 for b>=686. These are controls of the min-plus construction, not bad-cycle examples: their true H height is m+1, and the anti-family potential remains feasible. The exact deficit matrix is [[2,2],[2,1]], with only three missed-level incidences in the union. B-side pruning, monotonicity, and absence of mixed support are checked where the large-b hypotheses apply. Small controls can have r<19 and do not assert that small finite entries exclude equality.
