# A4: rank-domain Euler decomposition and sharp-order pair-hole charging

## Scope
A structural topological counting theorem for the original arbitrary-lift downward containing-pair problem. It gives an exact decomposition through the connected components and holes of genuine affine-rank domains, recovering the familiar convex/all-exposed expression as a special case. No global F4 or universal delta_down numerical improvement is asserted: hidden rank domains can have multiple connected components, and these account for a real additional term.

Let P_i=(p_i,z_i) be N spatial labels with p_i∈R², generic: distinct projections, no three projected labels collinear and no four lifted labels coplanar. For gradient g define f_i(g)=z_i−g·p_i. For 2≤k<N let
    D_i^k={g : #{l:f_l(g)≤f_i(g)}≤k}.
These are **open** subsets of the gradient plane: at each point of D_i the scores strictly above f_i have a positive finite separation, so nearby g preserves the inclusion condition. A tie is counted with its full multiplicity, hence a generic g lies in exactly k such regions, and every g in at most k.

Write C_i for the number of connected components and H_i for the number of bounded connected complementary components (holes) of D_i. Define C_ij,H_ij in the same way for D_i∩D_j. Put V_r equal to the number of lifted triples whose unique graph plane has exactly r other labels strictly below. Put U_r equal to the number of signed rays of pair-equality lines with exactly r strictly lower other labels at their infinite end. The central conclusions are
    sum_{i<j} χ(D_i∩D_j)
      =(k−1) sum_i χ(D_i) − binom(k,2)+V_{k−2},          (1)
    sum_i χ(D_i)
      =k+(V_{k−1}−V_{k−2}+U_{k−1})/2,                   (2)
    sum_{i<j} H_ij ≤(k−2) sum_i H_i,                     (3)
and every H_ij=0 for k≤3. Therefore the true shallow-pair count F_k obeys
    F_k ≤(k−1)sum_i C_i − sum_i H_i − binom(k,2)+V_{k−2}. (4)
For k≤3, use the stronger direct bound F_k≤sum_{i<j}χ(D_i∩D_j), and in particular
    F_3≤3+V_2+U_2.
For k=2 the individual pair intersections are convex and hence F_2 is exactly the Euler sum:
    F_2=1+(V_0+V_1+U_1)/2.                              (5)
All statements are about the actual containing-cap inventory, not merely through-pair gradients.

## 1. Why region intersections describe the pair problem
A pair is in a closed downward cap of count ≤k iff D_i^k∩D_j^k is nonempty. Forward: in the witnessing gradient, the higher of the two scores has at most k labels ≤it, since the cap contains the pair; the other also has rank≤k. Conversely a point in both regions gives a cap through the higher score containing both and at most k labels. Any such cap can be strictified by increasing its intercept enough to encompass its boundary labels and not any excluded label. Maximum rank and all reported finite signs are exact.

The sets are finite unions of polyhedral pieces and semialgebraic of finite topological type. For each open planar region, Euler characteristic (equivalently compact-support Euler characteristic for an orientable 2-manifold, by Poincare duality) is C−H. The hole correspondence follows by Alexander duality on the sphere compactification: all unbounded complementary components meet the point at infinity, leaving exactly the bounded complementary components as holes. These arguments include regions with many components or no bounded holes.

## 2. Euler integration on the real order-k power diagram
Partition the gradient plane by the identity of its k lowest scores. Every k-set cell is an open convex polygon, possibly unbounded. Its boundaries have simple triple vertices under the stated genericity. Two neighboring cells differ by exactly one entering/exiting label. Two score equalities relevant to the order-k boundary cannot cross at different score values, because each would require the same rank-k cutoff; at a vertex the three labels tie, with either k−2 or k−1 other labels strictly below. No four lifted coplanar excludes a four-label tie. Disjoint unrelated score ties at other ranks do not change the order-k cell.

There are:
- open 2-cells where the active set {i:g∈D_i} has size k;
- open edges with the k-th and (k+1)-st scores tied, hence k−1 active labels;
- vertices at V_{k−1} with k−1 active labels;
- vertices at V_{k−2} with k−2 active labels.
Closed-boundary rank ties are **not** spuriously counted as both included. This distinction is crucial: using the closures of individual Voronoi regions could otherwise report pairs that require one additional cap label.

Use compact-support Euler integration, i.e. add χ_c=1,-1,1 for each open 2-cell, open edge, vertex respectively. Generic active size m contributes m to sum_iχ_c(D_i) and binom(m,2) to the corresponding pair sum. Write m=k−a with a=0,1,2. The identity
    binom(k−a,2)=binom(k,2)−(k−1)a+binom(a,2)
and χ_c(plane)=1 give (1), since the final term contributes exactly one at each V_{k−2} vertex and zero elsewhere.

If E denotes the number of order-k edges, including unbounded rays and whole lines, then
    2E=3(V_{k−1}+V_{k−2})+U_{k−1}
by counting finite vertices and infinite ends. The infinite-end number is U_{k−1}, because exactly the equality-line intervals with k−1 other strictly lower labels are order-k edges. Euler's formula cells−E+V=1 yields
    sum_iχ(D_i)=k+E−V_{k−1}−2V_{k−2}
and hence (2). Substitution gives the particularly compact identity
    sum_{i<j}χ(D_i∩D_j)
      =binom(k,2)+(k−1)(V_{k−1}+U_{k−1})/2−(k−3)V_{k−2}/2.
No genericity of unrelated comparisons away from actual rank-cutoff ties is needed.

## 3. Hole charging: factor k−2
Choose a common linear direction u generically, avoiding normals to the finitely many arrangement edge directions and directions with coincident support heights at distinct possible finite vertices. For each bounded component H of an individual closed inactive set (D_i)^c, choose its fixed u-maximal point q. Such a bounded component has two-dimensional interior, since at any point counted inactive using tied inequalities there is a neighboring strict sector retaining all those ties on the lower side (at most two ties with i, independent projected differences). The maximal point q is a comparison-line crossing, not a smooth edge interior, by the generic direction.

Any bounded connected component B of (D_i∩D_j)^c=(D_i)^c union (D_j)^c is a finite union of bounded connected components of the two individual complements; any constituent intersecting B is fully within it, since it is connected. Choose a constituent hole H_i or H_j with largest u-maximal coordinate (fix arbitrary tie-breaking once), charging B to that individual hole, say H of i. The fixed point q of H belongs to B. Just beyond q in direction u there is no point of B, by its maximality. Every other connected component of the union complement is closed and disjoint from q; the finitely many such components are all at positive distance from q. Therefore q+epsilon u belongs to D_i∩D_j for all sufficiently small positive epsilon. Taking one epsilon that works for every partner j charged to H is legitimate because there are only finitely many j. For each partner j at most one hole of its pair complement can be charged to H, since H is connected and lies in a unique component of that union.

A refinement yields k−2 rather than k−1 charged partners. At q exactly two other labels a,b tie i, by the generic vertex assumption. All other comparisons have fixed strict signs in a small neighborhood. Let l count those strictly below i. Since q is inactive, l≥k−2; if l≥k then i is inactive throughout a whole neighborhood, contradicting the maximality of q. If l=k−1 then local inactivity includes the union of two comparison halfplanes (either a or b lower-or-equal to i), whose angular extent is >π because their directions are independent. This local set is connected through q and cannot lie in the nonpositive u halfplane, another contradiction. Thus l=k−2, and the local inactive sector of i is exactly the convex cone where i is the highest of the three tying scores.

The three local cones where i,a,b respectively have maximal score form the normal fan of the noncollinear triangle of their gradient vectors: their interiors partition the plane into three cones each having angle strictly less than π. The i cone lies wholly in the nonpositive u halfplane. Neither of the other two cones can also lie wholly there, since the union of any two such cones has angle >π (their complement cone has angle <π). At q a,b are inactive as well, and their highest-score cones are contained locally in their own inactive complements (there are k−2 strict common lower labels). Hence the individual inactive component of a containing q extends into the positive u halfplane beyond q, as does that of b. If the pair-hole partner were either a or b, its touching individual component would lie in B and extend strictly farther in u than q, contradicting how H was charged. Thus neither tied label is a charged partner.

In the small neighborhood the k active labels at generic points consist of the k−2 strictly common lower labels and two of the three tying labels, because every other label is strictly above the triple. At q+epsilon u all charged partners are active together, and none is i,a,b. They must be among those k−2 common lower labels. Consequently each H receives at most k−2 charges, giving (3).

This improves the cruder k−1 charge obtainable by only counting active labels at q+epsilon u. It does not assert the exact optimal finite coefficient; a real family below shows k−3 can occur and thus the dependence on k is asymptotically tight.

## 4. Small-rank pair holes vanish; final inequality
A pair is inactive at g iff the higher of f_i,f_j has at least k−1 other (outside the pair) labels at or below it, counting ties. Therefore its closed complement is a union, over choices of k−1 other labels and choosing for each label either f_i or f_j, of intersections of k−1 closed affine halfplanes. This follows from comparison to max(f_i,f_j), a union of two halfplanes for each outsider, then distributing the finite intersection of unions. For k≤3 every such nonempty intersection of at most two affine halfplanes in the plane is unbounded: its recession cone contains a nonzero vector. Every point of the pair complement belongs to one such unbounded connected convex set, so no bounded connected component exists. When k=2 the active pair intersection itself is convex: every outsider must strictly exceed both endpoints, an intersection of strict affine halfplanes. Thus F2 equals the Euler sum, yielding (5).

In general F_k counts nonempty pair intersections, hence F_k≤sum C_ij=sum χ(D_i∩D_j)+sum H_ij. Substitute (1),(3) and χ_i=C_i−H_i to obtain (4). For k≤3 use zero pair holes directly.

If all individual sites have singleton strict exposing gradients, each D_i is star-shaped toward such a gradient: along the segment from any active g to the exposing gradient, any originally above score stays above by affinity, so the inclusive rank cannot increase. Thus C_i=1,H_i=0, and (4) becomes the familiar order-depth expression (k−1)N−binom(k,2)+V_{k−2}. This special case is consistent with the standard all-exposed through-bound. In general the extra component count cannot be set to N; the exact arbitrary-lift controls include individual component counts up to nine and F_k strictly below the Euler bound. We have not bounded the extra global rank component contribution sharply enough to establish the full general F4 conjecture.

## 5. Exact real controls including actual holes
The native replay forms all k-label cap traces from every three-label plane, its strict lower mask, and arbitrary subsets of its tied labels. Exhaustiveness follows from the pointed parameter-cell closure argument already used in the prior A4 packs. It independently sweeps every real pair tie line with exact rational root ordering for the residual affine comparisons, obtaining the actual open order-k edges as intervals with exactly k−1 strictly lower labels. For each recorded edge of order k its two adjacent k-cells are obtained by adding either tied label to the common lower mask. Each k-cell has a unique convex gradient region, and this pair-line characterization gives all its open edges. Triple events provide all real vertices and their strictly lower masks.

Region component counts are reconstructed independently by the adjacency graph of k-cells containing the requested individual label or pair. Because the region is open, a path can be perturbed to cross cells along open edges, and an allowed vertex attaches to all surrounding cells, so vertex-only connections are not missed. Euler characteristic is independently computed by counting exactly the active cells, edges, vertices of the rank diagram: each edge includes just its common lower mask and each vertex only its lower mask. Hence actual holes are component count minus Euler characteristic, not a numerical heuristic. The replay checks all identities and inequalities, including no pair holes k≤3.

The near-sharp family: three blocker projections at (-1000,-1000),(1000,-1000),(0,1000), heights 0, a fourth label at (0,0) height 1000, and r additional satellites with small projections strictly inside the triangle and strictly negative heights below its graph. Choose generic rational satellites, preserving these open conditions. At k=N−1=r+3, each satellite is never a maximum score (its affine score lies strictly below a convex combination of the three blocker scores), hence D_sat is the entire plane. The high interior label has one bounded maximal-score region, a nondegenerate triangle; its complement inactive component is its unique hole. The three blocker maximal regions are unbounded and touch that triangle along its sides. Thus only this interior label has a hole, and exactly r pair intersections have holes (the pairs of the high label with each satellite). The ratio sum H_ij / sum H_i equals r=k−3. This provides an actual family showing linear growth is needed, within one of the proved upper k−2. No degeneracies are required.

Overall 22 actual geometric banks, 146 distinct fixed-k levels, 89,304 true cap-score signs, 21,264 tie-score coefficients, 72 individual holes, 215 pair holes, 2052 individual components and 12,108 pair components; all topology counts, Euler identities, stronger k−2 charge bound, and k≤3 vanish checks exact. The near-sharp banks have r=1,2,4,8,12, respectively k=4,5,7,11,15; each has one individual and r pair holes. The first two generic banks are the previous real 13/14-site projections and arbitrary lifts, so the topological formulas are tested in the very hidden-site configurations relevant to the original delta_down line. data-1.json stores metadata and generic banks 0..8, data-2.json generic banks 9..16 and near-sharp banks. Concatenate the arrays as appropriate to compare the full replay object.
