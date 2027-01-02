# Exact abstract simultaneous pure/mixed Ferrers saturation criterion and physical obstruction

Use the two separate F-chain rank codes established in the companion packets:
- pure reverse/reverse code (p,q)=(LDS-start,LIS-start) in increasing a-order, whose downclosure D is the actual pair degree body of roles1,2;
- mixed code (p,f)=(LDS-start,LIS-end) in a-order, whose downclosure is the weak-split gap body. Equivalently for fixed p threshold, the mixed frontier is the LIS length of the prefix through the last label with decreasing-start rank at least p, as in the independent gap-tight study. Neither tightness individually implies the other.

The pure code is injective; in a pair-tight realization its image is the full Ferrers D. Let H_p be column height of D, nonincreasing in p, and write

    r(p,q)=H_p-q+1.

We characterize when an arbitrary partially occupied pure rank image can be extended abstractly to this SAME full D preserving each original pure code and its original relative a,d orders, while the resulting permutation is BOTH pure-tight and mixed-tight.

## 1. Why the simultaneous mixed label is forced

In any pure-tight F-chain realizing D, cells in a fixed column p appear in a-order as q=H_p,H_p-1,...,1. Their d's strictly increase (same p and decreasing q in the pure delta order). Consequently their increasing-END ranks f form a strictly increasing sequence of positive integers in that column. If the mixed rank image is also a full Ferrers downset, it has exactly the same number H_p of cells at fixed p (because its p coordinate is the same true LDS-start rank of each root). Those f coordinates must be exactly 1,...,H_p. Thus f=r(p,q) is forced, and the simultaneous mixed shape is also D with q replaced by the reversed within-column label r.

Conversely if the actual f equals r at every cell, both images fill their full downsets of shape D.

## 2. Exact two-order criterion, with no physical implication claimed

The pure grid orders are
    alpha: p decreasing, q decreasing (a-order);
    delta: p increasing, q decreasing (d-order).
The required mixed orders, after replacing f by r, are
    alpha': p decreasing, r increasing;
    delta': p increasing, r increasing.

Because H_p is nonincreasing in p, alpha is a suborder of alpha': if p_x>=p_y and q_x>=q_y, then H_(p_x)<=H_(p_y) and hence r_x<=r_y. Similarly delta' is a suborder of delta: if p_x<=p_y and r_x<=r_y, then H_(p_x)>=H_(p_y) and hence q_x>=q_y.

Thus simultaneous tightness on the full D is equivalent to choosing an a-order extending alpha' (the stronger mixed a-order) and a d-order extending delta (the stronger pure d-order). Indeed the two separate exact rank-realization theorems then apply simultaneously on the full Ferrers shapes. Such two orders always exist on the full D (for example use a-order by decreasing p columns, r increasing within each; and d-order by increasing p columns, q decreasing within each), so every Ferrers shape has some simultaneously tight additive F-chain realization.

For an originally partial pure image I, its d-order already extends delta, and its a-order already extends alpha. Consequently it admits an ABSTRACT simultaneous pure/mixed tight extension to its same D, preserving the old pure codes and relative a/d orders, IFF its original a-order also extends alpha' computed using the FULL D column heights. Necessity follows from the forced mixed labels and orders. For sufficiency extend the two old total sequences separately to linear extensions of alpha' and delta on all of D (adding old sequence constraints cannot create a cycle because they respected the restricted partial order). The resulting abstract full orders give exact pure and mixed ranks by the two established realization theorems.

The criterion is not about preserving old mixed f ranks unless they were already equal to the target r: adding earlier points may increase them. Nor does it permit changing old pure rank codes in the criterion as stated. An arbitrary simultaneous tightness problem allowing different old pure labels would be a different task.

## 3. Four actual roots refute physical simultaneous extension

The following root-provided stock uses exact scores (a,c,d):
    (0,-200,200),
    (201,-201,0),
    (202,-302,100),
    (203,-503,300).
All stages are distinct and this is an F0-chain in the displayed order.

Its old pure codes are
    (2,2),(1,3),(1,2),(1,1).
The full D has column heights H_1=3,H_2=2 and only one missing cell h=(2,1). Since r=H_p-q+1, the old target mixed labels are 1,1,2,3; their a-order extends alpha', so an abstract simultaneous extension is possible by Section 2.

For h the new r=2. In alpha' its predecessor includes the first old cell (p2,r1), and its successor includes the third old cell (p1,r2). Thus its a position must be in one of the two consecutive physical gaps between the FIRST and THIRD old roots. (The second old cell is incomparable with h.) In delta every old cell precedes h (all old p<=2,q>=1), so its new d must be strictly greater than the largest old d=300.

But in the first admissible gap the open (a,c) rectangle has d supremum -a_first-c_second=201, and in the second its d supremum is -a_second-c_third=101. Neither can reach 300. Therefore the simultaneous abstract order extension cannot be realized keeping these old real coordinates and pure rank codes fixed, even though the two separate physical completion theorems hold.

There is also a stronger finite scope check for this particular stock: even if one allows old pure code assignments to change, every possible way of inserting one d value in the preserved physical a-order and keeping the same full pure shape has been enumerated, and none simultaneously achieves pure and mixed tightness. There are only 25 abstract a-gap/d-gap choices. The exact feasible physical d range of an interior a gap is (-a_next-c_prev,-a_prev-c_next), with both endpoints strict; exterior a gaps allow all d. Intersect each with the chosen open old d-rank gap. The two abstract gap choices yielding the old pure shape and both tightness conditions are precisely (1,4) and (2,4) in zero-based gap numbering, both nonphysical as above. All 21 actual physically feasible gaps, counted as gap-index pairs, fail these two tightness tests. This is a finite strengthening of the example, not a general criterion allowing relabeled old pure codes.

## Exact controls

The checker enumerates all permutations through n=6, computes the old pure shape and transformed r labels, and checks equivalence between the abstract alpha' criterion and explicit extension feasibility under both rank order constraints. When feasible, it constructs the two extended label orders and checks actual pure/mixed ranks on the whole Ferrers D. The four-root physical obstruction is reproduced by exhaustive a/d gap intersections and independent rank computations. All coordinate inequalities are exact rational/integer; no assumption is made that two separate coordinate-preserving completion steps commute.
