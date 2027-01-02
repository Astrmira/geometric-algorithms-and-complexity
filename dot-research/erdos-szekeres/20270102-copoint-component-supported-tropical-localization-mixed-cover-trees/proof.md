# Simultaneous tropical F-component support localization and arbitrarily mixed actual cover trees

## 1. Main statements

Use a strict-stage actual finite stock, arbitrary nonnegative role weights, its positive critical arcs and compatible triples as before. In role r, F_r is the opposite order (input increasing, output decreasing); its undirected comparability graph is the inversion graph of the two stage orders.

For a compatible triple t, let R_(t,r) be its canonical role-r root rectangle (computed from the other two arcs). Let C_(t,r) be the connected component of the induced F_r comparability graph on R_(t,r) that contains the actual endpoint(s) of e_r. We prove both endpoints belong to one component.

For every actual substock X,

    Σ_(t : C_(t,r)∩X≠∅ for all r) mass(t) >= Vol D_Π(X).

In fact a stronger bound uses only those triples t for which there exists ONE actual cut z inside B_t such that, in all three roles, the endpoint component of e_r in the actual z-eligible root rectangle meets X. No common root is asserted, and no simultaneous maximal-chain coupling is asserted.

As a consequence, in a hypothetical smallest unit counterexample with n roots and n−1 slots, for ANY independent assignment of a role c(t) to each slot t, one can choose a genuine GLOBAL F_(c(t)) cover edge within C_(t,c(t)) for each slot so that the selected n−1 physical cover edges form a spanning tree. This strengthens the preceding six fixed-role/endpoint trees and the arbitrary-role trees with unrestricted pairs.

## 2. Inversion components are ordinary-chain consecutive blocks

For any actual root rectangle A in one role, consider the graph with edges between pairwise F-comparable distinct roots of A. Because stages are strict, every distinct pair is either F-comparable or ordinarily comparable in the increasing chain order, exclusively. Thus roots in different connected components are ordinarily comparable.

Each F-component is a consecutive block in the input order of A. To see this, suppose an outside root lies between the input ranks of two roots in that component. A connected path in the component between its first and last input roots contains an F-edge whose input interval straddles the outside root (the union of the edge intervals of a connected graph covers the full range). The two endpoints of that F-edge have reversed output order. The outside root is ordinarily comparable to BOTH endpoints, hence its intermediate input rank would force an increasing intermediate output rank, contradicting their reversed output order. The same argument interchanging the stages shows contiguity also in the output order. The relative order of the components in both stages agrees, since every cross-component pair is ordinarily comparable.

Consequently every chain maximum at a further rectangular cut inside A equals the sum of its chain maxima restricted to these original components. Upper bound by restriction; lower by concatenating the component chains in their common order, since all cross pairs are comparable in that order. This holds with arbitrary nonnegative weights and even when the further cut breaks a component into smaller ones.

The restricted-stock critical matrix on A is exactly the original positive arcs active at A's cut, by the earlier mixed-difference restriction identity: for s,t the restricted L(s,t) equals full L(max(s,input cutoff),min(t,output cutoff)), and the four one-sided differences at active endpoint scores coincide. Both endpoints of an active arc are in A by actual arc endpoint dominance. Now no positive restricted critical entry can have endpoint labels in different F-components: L on further cuts is a sum of component-specific chain tables as just shown, and each summand has zero mixed difference at an input/output endpoint pair if either endpoint does not belong to that component. Thus the active original arcs are partitioned by the component containing both their endpoints. Their total mass within each component is exactly that component's unrestricted maximum chain weight, by telescoping its own restricted critical table.

## 3. Component-supported active arc events are finite unions of tropical wedges

Fix any actual subset X (using the same weights on its retained roots). At cut z, let A_r(z) be the actual eligible role-r rectangle. For each original positive critical arc e_r define the Boolean event G_(r,e)^X(z):

- e is active at that cut (both endpoint roots eligible);
- its unique F_r component in A_r(z) contains at least one actual root of X.

The equivalence of active arc and both endpoints eligible follows from its in-root being the smaller input endpoint and its out-root the larger output endpoint, as proved in the earlier endpoint dominance result. The component existence event is equivalent to some finite simple F_r-comparison path, entirely in the eligible rectangle, from one endpoint to a root of X, also requiring the other endpoint to be eligible. A path of length zero is allowed. There are finitely many such paths. Eligibility of every vertex of any fixed path and both endpoints is just the pair of inequalities z_r<=minimum input of those vertices and z_(r+1)>=maximum output. In tropical projective coordinates these are a CLOSED wedge with center coordinate r+1, exactly as in the threshold convexity theorem. Thus the event set is a finite union of such closed wedges of the same coordinate center.

Define a supported capacity

    Ltilde_r^X(z) = Σ_(original positive e in role r) M_r(e) * 1[G_(r,e)^X(z)].

Every original active arc in a component with any root of X contributes; other components contribute zero. By Section 2 its sum on a hit component equals that entire component's chain maximum, which is at least the role chain maximum of the roots of X in that component. The original components concatenate, so the maxima on the retained X also add over the components. Hence pointwise

    L_r^X(z) <= Ltilde_r^X(z) <= L_r^S(z)

for every actual cut and role.

When forming a tropical max combination of cuts with arbitrary scalar shifts, whichever cut wins the center coordinate preserves EVERY role-r eligible vertex from that cut, since both other coordinates can only increase relative to that center. Therefore it preserves every active original arc and every supporting F-path from that cut. The corresponding supported capacity cannot decrease from that winner's value. Thus every positive degree-threshold locus for the three Ltilde capacities is max-plus tropically convex, by the same center-winner argument as for the original capacities. It is a finite polyhedral set (finite path unions, finite arc masses). Its positivity implies positivity of all original capacities, hence it is stage-bounded and closed, thus compact. If nonempty it is contractible by the explicit tropical max contraction homotopy.

The same argument applies to the intersection of any three specified event sets G_(r,e)^X, one per role: it is max-plus tropically convex, lies inside the original compatible cut box, and is compact finite polyhedral. If nonempty its Euler characteristic is one.

## 4. Exact supported Euler count and canonical component lower bound

Compute the Euler integral of the product of the three Ltilde capacities over the cut plane. By threshold layer cake and the compact tropically convex threshold loci just proved, it equals the ordinary volume of their positive degree body. For real nonnegative weights all possible capacities are finitely many sums, so the threshold decomposition is a finite sum of interval volumes with Euler characteristic one or zero. By the pointwise inequality in Section 3, this supported degree body contains the actual substock degree body D_Π(X) and its ordinary volume is therefore at least Vol D_Π(X).

Expanding instead the product of the arc-event sums, each triple of event sets contributes its arc mass product exactly when their intersection is nonempty. These are exactly the original triples for which there exists a SINGLE shared cut z where all three respective original active-arc endpoint components in A_r(z) meet X. The compact tropical convexity of each such intersection established in Section 3 makes its Euler characteristic exactly one; empty intersections contribute zero. This proves the stronger simultaneous supported localization.

For any such shared cut, A_r(z) lies in the canonical rectangle R_(t,r), because that rectangle dominates all cuts compatible with the two other arcs. Both actual endpoints of e_r lie in the canonical rectangle and in one F-component there by Section 2. Every F-path inside A_r(z) is also present inside R_(t,r). Thus if the local component hits X, the canonical component C_(t,r) also hits X. Consequently the weighted number of original triples whose THREE canonical components each hit X is at least the simultaneous supported volume and hence at least Vol D_Π(X).

The component conjunction is not claimed equivalent to simultaneous cut feasibility; it is a necessary relaxation that already gives the desired lower estimate. The components may hit different roots of X.

## 5. The GLOBAL F-cover graph on a canonical component is connected

The canonical rectangle is an upset in F_r: increasing actual input and decreasing actual output preserves both inequalities. For any comparable roots x≤_(F_r)y in the canonical rectangle, every intermediate root in the full-stock partial order also lies in that rectangle, by upward closure. If x and y are in a given induced comparability-graph component, every such intermediate root is F-comparable to x and so lies in the SAME component. Thus every F-comparison edge of that component can be replaced by a saturated chain of global F-cover edges entirely within the component. Since the comparability graph is connected by the definition of component, the graph of all global F-cover edges with both endpoints in this component is also connected.

In particular the edges used below are actual empty stage-coordinate parallelogram diagonals in the FULL stock, not only covers after deleting outside labels.

## 6. Arbitrary mixing of roles in a smallest unit-counterexample tree

Suppose now a smallest unit counterexample has n roots and V=n−1 genuine compatible slots. Then for every proper root subset X, Vol D_Π(X)>=|X|.

Write

    f_C(X)=#{t : for all r, C_(t,r)∩X≠∅},
    g_C(Z)=#{t : some r has C_(t,r) ⊆ Z}.

All canonical components are nonempty. By Section 4 and the complement identity,

    g_C(Z)=V−f_C(S\Z)<=|Z|−1

for every nonempty proper Z, with equality at Z=S. Fix ANY list of role choices c(t), independently for each slot. For any nonempty slot subfamily J, the union U=∪_(t∈J)C_(t,c(t)) contains one full component of every included slot, so |J|<=g_C(U)<=|U|−1. This is the strong hyperforest condition.

Take for each slot the connected graph of actual global F_(c(t))-covers within its selected component (Section 5). The graphic-rank/contraction argument of the preceding representative-tree theorem gives one edge per slot forming a spanning tree of all n roots. This is an arbitrary mixed-role assignment, not merely six uniform-role trees. The selected edges in different roles may coincide as potential candidates but the one representative tree is acyclic and thus uses distinct physical edges.

The partition consequence strengthens likewise: for any partition into k>=2 nonempty root parts, at least k−1 slots have ALL THREE canonical components crossing at least two parts, by summing g_C(part)<=|part|−1. No assumption is made that each component contains a common root, or that arbitrary chosen role trees can be synchronized.

This necessary structure is not yet a contradiction; the original global root-count inequality remains open.

## 7. Exact controls

One checker directly enumerates all nonempty root subsets in 1,500 actual unit stocks, 14,219 original compatible boxes, and 110,004 subsets, verifying canonical component conjunction count against independently recomputed substock plane volume and checking both endpoints in one component.

A separate checker exhaustively enumerates the actual relative-open arrangement cells for 300 stocks (150 unit, 150 positive integer-weighted), 1,306 roots, 27,460 positive arrangement cells. It independently computes restricted component chain maxima, verifies full active-arc mass by component in 100,776 checks, and computes both the simultaneous event-triple set and every positive supported degree threshold's Euler characteristic. It finds 11,684 nonempty substock subsets, 477,275 supported threshold Euler calculations (all one), 123,424 simultaneous event-triple labels, 208,419 canonical component tests, summed actual substock volume 274,751. For every subset the exact weighted simultaneous triple count equals the supported degree-body volume, dominates actual substock volume, and is no larger than canonical component conjunction count. All exact assertions pass.
