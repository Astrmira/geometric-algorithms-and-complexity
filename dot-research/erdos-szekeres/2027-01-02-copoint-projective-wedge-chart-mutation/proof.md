# Projective edge-wedge representation and exact chart-crossing mutation of all copoint grades

**Status: proved exact structural identities; not a proof of the general phase-majority Hall conjecture.** The conversion of primal convex vertices to dual chamber sides is classical projective polarity. The explicit edge-wedge formula below and its two-edge grade recurrence are self-contained. This packet also tests exact Hall for all affine charts of 199 actual integer configurations; finite success is not a universal theorem.

## 1. The exact dual problem

Represent a planar general-position stock of N≥4 labeled points by homogeneous nonzero vectors V_i in R^3, no three linearly dependent. In the dual real projective plane let L_i be the line of covectors vanishing on V_i. This is a simple arrangement. A projective chamber C (open two-dimensional cell) represents all admissible affine charts t with no t(V_i)=0, where the real primal sites are V_i/t(V_i) in the affine plane t=1. Changing t within C preserves the oriented affine order type up to common reversal, since signs t(V_i) remain fixed up to common reversal. All statements below are independent of representative and orientation.

Normalize the primal sites at any t∈C. The chamber itself is the projectivization of the open cone of covectors positive on all normalized primal sites. In an affine dual slice given by evaluation at a strict convex combination of all normalized primal points equal to one, its closure is the polar of the translated full-dimensional convex hull. This is an ordinary bounded polygon containing the covector t, because that strict combination lies in the relative interior of the primal hull. A dual inequality is an actual side iff its corresponding primal site is extreme (GP ensures distinct vertices/inequalities). Thus h(C), the number of primal hull labels, is exactly the number of sides of the dual chamber. For any subset of at least three labels, delete the other dual lines, and use the chamber containing C; the same duality applies. Consequently K(C), the largest number of convex-position points in this affine chart, is the maximum number of sides of any such containing chamber obtained by line deletions. In particular h(C)=K(C) iff C is side-maximal under arbitrary line deletions. Subsets of ≤2 do not affect this equality for N≥4.

This is an exact reformulation, not a solution: our phase-majority Hall conjecture seeks an injection of redundant lines of a deletion-side-maximal chamber into permitted odd subsets of its boundary line labels.

## 2. Copoints are exactly endpoint wedges of elementary dual edges

Fix root x. Each of the N−1 other dual lines intersects L_x at one distinct projective point. Their elementary open intervals partition L_x into N−1 projective edges e. Let e have endpoint intersection labels i,j. The complement of L_i∪L_j in the projective plane has exactly two connected components, distinguished by sign of a(V_i)a(V_j) for any representative a. Write W_e for the component containing the relative interior of e. This definition depends only on the actual arrangement, not on chart C.

Lift L_x to its oriented circle of covector rays through zero; each projective edge has two opposite oriented lifts. An open halfplane trace at primal x has membership sign a(V_y)/t(V_y)>0 as a traverses this circle. Every trace away from events is constant on one oriented edge. A trace maximal among all traces avoiding x is exactly a copoint: any subset whose convex hull avoids x is strictly separable from x and extends to a halfplane through x with no other sites on its boundary.

An oriented edge is such a maximal trace iff both endpoint labels i,j are members of its trace. If either is absent, crossing that endpoint adds it and loses no other label, so maximality fails. Conversely suppose both are present. Their two positive open normal semicircles have a single connected intersection of length strictly less than π (distinct boundary rays by GP). The two endpoints of that intersection are exactly the two endpoints of the oriented edge, because the corresponding signs switch there and both are positive inside. Therefore every trace containing both lies in this same edge, on which all membership signs agree. A strict superset does not exist. This also establishes the usual rotating-line local maximum criterion without presuming any global inclusion relation.

Of the two lifts of a projective edge, at most one has both endpoint signs positive. Exactly one does iff their signs agree on a lift, i.e.
 sign(t(V_i)t(V_j)) = sign(a(V_i)a(V_j))
for interior a of e. This is precisely C⊂W_e. Hence the exact projective identity
    m_x(C) = Σ_(e edge of L_x) 1[C⊂W_e].
It applies to every root and every chart, including hull roots (m=1). It does not require h=K.

## 3. Exact count of visibility across all affine charts

For an elementary edge e with endpoint labels i,j, let v_e count all arrangement vertices L_a∩L_b strictly in W_e with a,b outside {i,j}. Then
    # projective chambers C contained in W_e = N−1+v_e.
Indeed choose the chart i(V)=1 on the dual, so L_i is its line at infinity and the selected W_e becomes an open halfplane bounded by the affine L_j. All N−2 other lines cross its boundary (the original arrangement is simple, so no two among these lines and L_j meet at infinity), each contributes a connected open ray. Adding these rays one by one increases the region count by one plus the number of earlier interior intersections on the ray. Distinct interior crossings follow from simplicity. This gives 1+(N−2)+v_e, and each chamber in W_e is a full arrangement chamber because L_i,L_j are themselves arrangement lines. A vertex on L_x other than the two endpoints of e is not in W_e, since W_e∩L_x is exactly e. Thus v_e could equivalently omit pairs containing x.

Summing the exact indicators over all chart chambers gives the finite identity
    Σ_C m_x(C) = (N−1)^2 + Σ_(e edge of L_x) v_e.
It reduces a full copoint grade sum over every possible affine realization chart to arrangement vertex–edge wedge incidence, with no maximization over subsets.

The familiar projective simple arrangement counts are also immediate: N(N−1)/2+1 chambers and N(N−1) edges. Every edge bounds two chambers, and every chamber side corresponds to hull label. Thus
    Σ_C h(C) = 2N(N−1).
The chart average hull size approaches four; this is distinct from largest convex subset K(C). The sum identity above tracks higher copoint grades, not only sides.

## 4. Exact two-edge mutation and grade polynomial recurrence

Let C,D be adjacent projective chambers across the relative interior of an elementary edge of L_y. Their normalized sign patterns differ only at label y, up to common reversal. Remove label y to obtain Q. C,D belong to the same chamber of the reduced arrangement; the affine order type on Q is therefore identical in both charts. In particular root grades m_x(Q), x≠y, are unambiguous.

For x≠y, exactly two elementary edges of L_x have the intersection with L_y as endpoint. Name them e_−,e_+, with other endpoints i,j. The three labels i,j,y are distinct (N≥4). Deleting L_y joins these edges into one edge e′ of the reduced arrangement. All other edges of L_x are unchanged. Put a=1[C⊂W_(e−)], b=1[C⊂W_(e+)]. On oriented lifts consecutive through the removed crossing, let I,J be the normalized signs of the other endpoint labels on the two intervals, and Y the sign of y in the first interval. The sign of y in the second is −Y. Thus a=[I=Y], b=[−Y=J], while the merged interval visibility is [I=J]=a XOR b. This calculation works across the project's arbitrary cyclic cut by using continuous oriented lifts through the crossing. Since only label y reorients from C to D, the two indicators become 1−a,1−b and the merged one is unchanged. Therefore
    m_x(C)=m_x(Q)+2ab,
    m_x(D)=m_x(Q)+2(1−a)(1−b).
No other edge contributes a difference. When a=b=1 exactly C incurs a new copoint pair; when a=b=0 exactly D incurs a new pair; if a≠b neither changes. In particular neighboring affine chart grades differ by at most two and deletion of the crossing label decreases by exactly zero or two. Label y itself is a hull vertex on both sides by chamber polarity.

For the exact copoint-grade generating polynomial
    F_C(z)=Σ_x z^((m_x(C)−1)/2),
write F_Q for the analogous polynomial on the reduced stock. Then the identity
    F_C(z)+F_D(z)
      = 2F_Q(z)+2+(z−1) Σ_(x≠y : a_x=b_x) z^((m_x(Q)−1)/2)
holds as a polynomial over the integers. It is not an asymptotic estimate. It identifies precisely which grades can rise through an infinity mutation. The primal hull-set identity H_Q=(H_C∪H_D) minus {y} also follows by deletion chamber geometry: any face of the enlarged chamber Q is a side of at least one of C,D, and removal of y cannot destroy any open other-side segment present before. These identities do not assert that h=K is preserved by changing charts, nor that Hall witnesses transfer.

## 5. Independent real chart census and exact phase-Hall controls

Run node check.js. It generates 199 integer GP stocks: the classical XES banks K=3..6, independent uniform random banks with sizes 6..15, and perturbed/sheared XES K=4..5. Every projective chart chamber is represented exactly by rational perturbations of every dual arrangement vertex into its four adjacent sectors, deduplicating opposite homogeneous signs. Completeness follows because every chamber closure contains an arrangement vertex; in the simple projective arrangement each vertex has four incident chambers. In code the perturbation vectors are integer cross products and the large integer coefficient preserves every nonvanishing old sign. The total chart count is independently checked against the arrangement formula. Chart coordinates normalize the denominator positive and remain exact homogeneous integers; no floating point is used to compute hulls, K, angular order, copoints or matching.

For every chart, the checker separately computes its primal hull, K (longest cup/cap paths with common endpoints), actual copoint counts by angular event sweeps, elementary edge-wedge counts from original projective geometry, and all wedge vertex-region incidences. Every tope adjacency by a one-sign change is audited, including the two-edge grade mutation with the label removed. The complete square count of regions/edges/hull incidences is checked separately. In each h=K chart it computes the actual phase-majority allowed odd code sets and an exact full matching. These Hall checks are supporting examples, not proof of the conjecture.

Observed:
- 12,125 affine charts; 535 h=K charts across 157 stocks; 1,797 inner labels and 19,754 candidate Hall edges in eligible charts, all matched.
- 162,492 root-chart comparisons of wedge formula with actual angular copoint number; 2,292,724 wedge–chart indicators and 1,699,116 wedge–vertex tests.
- 23,852 chart adjacencies; 296,804 exact one-label grade mutations (60,197 +2, 65,347 −2, 171,260 unchanged in the deterministic orientation); 47,704 total hull incidences.
- In particular untransformed XES K=5,6 stocks each have only one h=K chart in the full census, while XES K=4 has an alternate chart where all eight labels are extreme. This shows why an affine-chart theorem cannot simply treat K as projectively invariant.

All details are in control.json. Independent reflection/coordinate changes of a chart preserve the grade and Hall data; actual chart sign flips need not. An interesting next question is whether deletion-side-maximal chambers have a canonical global odd facet code assignment that can be found by tracking these exact local mutations. The present theorem supplies the structural dual law but does not prove that global statement.
