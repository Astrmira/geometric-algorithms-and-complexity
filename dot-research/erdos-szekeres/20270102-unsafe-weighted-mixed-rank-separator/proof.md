# Unsafe endpoint cap budget and an unsafe-compatible mixed rank separator

This is an all-size structural extension of the protected angular stretch and weighted two-sided rank interval theorems. It provides a coherent side choice for the d=2 boundary based on actual maximal cups. The remaining exterior capacity coupling is NOT claimed solved. Part I works for any d>=2; the one-cut coherent labels of Part II use d=2.

Use the same L/M/H slope sectors and ordinary anchor cup bound A. As before L-only and H-only cups have at most one edge and M-only caps have at most d edges. Let alpha,beta be the actual M/L cap ending and H/M cap starting lengths. Let U be the points admitting an A-edge cup starting there with first edge M/H (not L-insertible), and V the points admitting an A-edge cup ending there with last edge L/M (not H-insertible). Cap augmentation gives U subset alpha<d and V subset beta<d. Note all ranks, cups and caps here are actual physical chains.

## I. Endpoint penalties on all middle caps, and the exact residual-order bound

For any nonempty M-only cap from p to q of length m, we have
  m+1[p in V]+1[q in U] <= d.
Indeed if p in V, choose the final edge of a full anchor cup into p, whose type is L/M. If its slope were smaller than the first M edge of the cap, appending this M edge to the full cup would exceed A. Thus it is strictly steeper and must itself be M, so it prepends to the cap. If q in U, use the first edge of a full anchor cup out of q, of type M/H. A greater slope than the cap's last edge would prepend that last M edge to the full cup, impossible. Thus the outgoing edge is strictly flatter and is M; append it. The two extensions do not repeat vertices by x order. This proves the claimed length budget, including when the original cap is a single edge.

As a special case every pair in U intersect V is M (if p<q, a L prepend at q or H append at p would exceed A) and all caps in that intersection have length at most d-2. The ordinary cup bound A therefore yields
 |U intersect V|<=binom(A+d-2,d-2).
This is exactly the base term B2 of the canonical common-(1,1,d) count, for any d>=2, though the count of other safe points is still unresolved.

There is an additional valid corner estimate: every U point has no incoming L (prepend that L edge to its full M/H-starting cup). Thus all U pairs are M/H. For any cap within U ending at a U vertex, its actual final M/H edge must be steeper than that vertex's full cup first edge, or could prepend it to the full cup. The latter edge is M/H and extends the original cap by one. Therefore in U intersect {beta<d}, all caps have length at most d-2, using the actual beta at the starting point. Its size is at most B2 by cup-cap. The reflected V intersect {alpha<d} has the same bound. These are SEPARATE bounds, not a bound B2 on their union.

The weighted endpoint rank interval theorem applies to the first displayed inequality with vertex weight one, endpoint lower ell_cap(p)=1[p in V], and upper up_cap(q)=d-1[q in U]. Consequently a simultaneously feasible pair r^-,r^+ exists for M edges, with
  1+1[p in V] <= r^-_{pq} <= r^+_{pq} <= d-1[q in U].
Every actual M cap strictly increases in either assignment, and both assignments have the same companion exterior ranks. In particular a V point cannot precede a U point in x when d=2: the edge cannot be L/H by the full cups, and the M bound would force 2<=1. This gives the earlier unsafe endpoint cut; for d=3 a V-before-U M edge necessarily has both ranks exactly 2.

## II. The d=2 mixed rank separator with actual unsafe cut

Now set d=2. Since no V vertex precedes a U vertex, take a cut of the actual x order with all U on the left, all V on the right, except their at most one common point p0, which is placed between the sides and treated separately. Thus every ordinary left-side point is H-insertible, every ordinary right-side point L-insertible. If no common point, choose any cut between the last U and first V (empty sets allowed). This cut is by actual point order, not an arbitrary permutation.

### II.1 A mixed middle layer choice and exterior special edges

For each M edge pq use rank r^-_{pq} if its target q is an ordinary left point, and r^+_{pq} otherwise (right or p0). Any M cap triple still has strictly increasing layers: within either choice this is proved already; across the cut the change can only be from min to max, so r^-_pq<r^-_qr<=r^+_qr. The two ranks lie in {1,2}; we do not claim their point-dependent mixture produces a single global middle permutation, only this true cap ordering.

If an ordinary left target q has alpha(q)<=1, every incoming M edge has mixed layer 1. In fact the forward rank r^- witness stays to the left of q, where no V point exists; all endpoint lower charges there vanish, and the final M-cap witness obtained by shortening a high threshold path to a cup has number of edges at most alpha(q). Thus r^-<=1 (and >=1).
Dually any outgoing M edge from an ordinary right source p with beta(p)<=1 has mixed layer 2. In the reflected forward witness all original vertices are to the right of p, hence no U point exists there. All mirror initial charges are -3 (since original u_cap=2 and original vertex weight one), and the last M witness length is at most beta(p). Thus the reflected rank is <=-3+beta(p), so r^+>=3-beta(p)>=2; equality follows the upper bound. All its targets are also right. At the optional common p0, incoming M edges have layer at most 1 since p0 in U, outgoing M edges at least 2 since p0 in V.

Make High graph of layer-2 M edges and the special H edges whose source is ordinary right with beta<=1. Such H edges have target beta=0 by strict decrement. Make Low graph of layer-1 M edges and special L edges whose target is ordinary left with alpha<=1. Such L edges have source alpha=0 by the strict increment. All edges are in actual increasing x order.

Any High-then-Low path is a real cup: within M portions an actual cap needs increasing layer and the path has nonincreasing layers. Special L can only occur first, since its source alpha=0 has no incoming L/M; the sole other possible preceding edge could be special H, which starts on the right, while the special L ends on the left. This is impossible in x order. Conversely special H can only occur last, since target beta=0 has no outgoing H/M and a special L afterwards would cross the cut backwards. The possible first L and last H fit increasing sector order.

### II.2 Simultaneous endpoint indicators and front/back labels

Define the augmented cup endpoint indicators
 ell_cup(p)=1[alpha(p)>=2 OR p is ordinary right],
 tau_cup(p)=1[beta(p)>=2 OR p is ordinary left].
On the common point p0 the side clauses do not apply, and physical ranks are <=1, so both indicators are zero.

For any High-then-Low path from s to t, its length plus these two indicators is at most A. A physical-alpha indicator means a real prepending step is available: take the final M/L edge of a longest alpha witness. If the path starts M then a decreasing M-M join would extend the two-edge M witness (when its last edge is M) to three. If the path starts H the join is automatically increasing. A first special L starts at alpha=0 on the left, with no start indicator. The physical-beta dual holds at the end. A pure safety start indicator on the right means the path begins M/H (not special L), and an A-edge cup starting thus is prohibited by L-insertibility. A pure safety end indicator on the left means it ends L/M, and an A-edge cup ending thus is prohibited by H-insertibility. If both indicators are used and neither is physical, the path would start right and end left, impossible. If one is physical and the other pure safety, apply the actual witness augmentation at the physical side first; the opposite endpoint and relevant first/last sector stay unchanged, so its safety imposes length<=A-1 even after that step. When both indicators physical, augment both, as in the earlier proof. If the path is a singleton the inequality is immediate since A>=3. This covers all cases without assuming that two individually safe endpoint extensions can both be performed.

For t=2 and t=1, let F_t(p) be the maximum ell_cup(start)+length of a High-then-Low path to p using only levels>=t (High level2, Low level1). For G_t(p), use minimum A-tau_cup(end)-length along a High-then-Low path starting p using only levels<=t. Zero-edge paths are included. Then
  0<=F_2<=F_1<=A, 0<=G_2<=G_1<=A,
  F_t<=G_t for t=1,2
by concatenating the respective prefix/suffix at p, which is a High-then-Low path. A level t edge strictly increases F_t (append) and G_t (prepend the corresponding suffix).
Assign the mixed labels:
* ordinary left: (i,j)=(F_2,F_1);
* ordinary right: (i,j)=(G_2,G_1);
* common p0: (i,j)=(0,A).

The last pair is in the componentwise interval [F,G]: F_2(p0)=0 because no incoming High edge and no start marker (U), G_1(p0)=A because no outgoing Low edge and no end marker (V). Across any edge the chosen label in its layer strictly increases: on the same side use the corresponding F or G property, and across the cut use F_t(p)<F_t(q)<=G_t(q); for edges meeting p0 use F_t(p0)<=its chosen coordinate<=G_t(p0). Therefore all M edges distinguish labels (and special exterior edges in their layers do as well). Every point has 0<=i<=j<=A.

The resulting classification is exact:
* An ordinary left point has j<=A-1. It has i=0 if and only if alpha<=1, because in that case there is no incoming High edge and ell_cup=0; if alpha>=2 the physical start indicator forces i>=1. Thus all ordinary left low-alpha points lie on the i=0 side; all ordinary left high-alpha points enter the interior triangular labels.
* An ordinary right point has i>=1. It has j=A if and only if beta<=1, because in that case there is no outgoing Low edge and tau_cup=0; if beta>=2 the physical end indicator forces j<=A-1. Thus ordinary right low-beta points lie on j=A; all ordinary right high-beta points enter the interior.
* The optional common point is the only vertex permitted in the (0,A) corner by this type classification, and has been retained, not deleted.

In particular all left low-alpha vertices with equal j have only H edges between them: M edges into low-alpha left have rank1 and increase j, L edges with low-alpha left target are special Low and increase j, so only H remains. Dually all right low-beta vertices of fixed i have only L edges. All both-high vertices continue to use interior triangular labels as in the previous rank separator.

## III. Exact scope of progress

This global label construction absorbs every actual low-low corner vertex onto the side indicated by the unsafe cut (or the unique common slot) rather than first deleting the rank-zero corner. Nevertheless some ordinary left high-alpha but low-beta points, and ordinary right high-beta but low-alpha points, are assigned interior triangular labels via purely safe markers. Their ORIGINAL missing composite rank is still small. It remains to prove that these virtual marker gains can be absorbed into the exterior side capacities without overcounting the triangular exception slots. Thus the construction is a structural coupling, not a proof of the canonical bound. The counterexamples to naive side compensation are unaffected.

The native exact-integer controls construct real canonical word stocks, recompute actual full cup unsafe endpoints and their cut, use the weighted interval closure, check strict cap-layer ordering across the mixture, both extrema path recurrences and all rank-label inequalities. Random stock controls include actual common U/V points, so the special retained p0 case is tested rather than only the strict split. Both ranks and cup path lengths are computed on actual coordinates; no abstract color model is assumed in place of original geometry. Dependencies: previous weighted endpoint angular rank interval theorem and protected stretch / unsafe-order proof, which are general all-size statements. The finite controls are independent reproduction checks only.
