# Head-defect graph structure and ordered interval tag certificates

Companion to es-two-head-defect-bipartite-certificate. The same original geometry and suffix/head deletion apply. This note describes the exact reason the two-head graph is simpler than an arbitrary graph, and gives a more flexible finite certificate using spare budgets and ordered M intervals. It does not claim universal existence of those intervals.

## 1. The head-defect graph is an (h+1)-colorable graph

Use the graph D consisting of pairs i<j with no directed suffix conflict and both b_i^h=a_j^h=1. Let h be the height of the actual middle poset M (maximum number of vertices in a chain; h=1 if no M pair).

Assign a *base color* c_i^0 as follows. If b_i^h=1 and its unique V-head lies in phase p=1 or 2, put c_i^0=p−1. If a_i^h=1 and its unique H-head lies in phase q, put c_i^0=2−q. These agree for a mixed label with one head of each type (the phases differ). Labels with no singleton count have no incident D-edges: any relevant count is zero (not a head-defect pair) or two (not a constrained edge). Give them arbitrary colors.

Every compatible edge of D crosses base colors. Indeed the missing suffix conflict implies an original V_i/H_j head conflict in the same phase p (all non-head conflicts survive common deletion). Since both relevant head counts are one, c_i^0=p−1 and c_j^0=2−p. They are opposite.

Every actual M edge of D has **both** endpoints base color zero. Its source has mandatory first phase-1 V, its sink first phase-2 H, and the corresponding counts are one. Therefore no D-edge joins base-color-one labels, and every within-base-zero edge is a true M comparison.

Color base-zero labels by their original M longest-chain incoming rank (values 1..h); a strict M edge increases this rank, so they differ. All base-one labels receive a single extra color. This proves
   chi(D) <= h+1.
For h=2 the bound three is attained by the exact odd triangle examples in the previous packet, including a legal all-tight G2 equality stock. Thus bipartiteness cannot be substituted, but arbitrary large defect chromaticity cannot arise at fixed M height.

## 2. A difference-constraint certificate with explicit reserved cross tags

Let E be the full set of ordered head-defect pairs i<j, i.e. B_i^s intersect A_j^s empty, even if a relevant deleted head count is two. Define the actual suffix cardinalities a_i^s=|A_i^s|, b_i^s=|B_i^s| and arbitrary available budgets A_i>=alpha_i, B_i>=beta_i. The following more general certificate starts from any chosen partition of E into "cross" and "internal" edges satisfying:
* the labels are partitioned into two classes P,Q;
* every edge across classes is designated cross;
* every edge within Q already has a suffix conflict or is separately covered by tag choices; for the basic form require none (Q is independent in the **full** defect graph);
* within P, all remaining defect edges are internal, oriented in original x order.
A canonical valid partition is Q = the base-color-one labels that have at most one head of each type, and P = every other label (including all two-V and two-H labels). Then any full defect edge within Q would necessarily have singleton relevant counts and hence be an edge of D within base one, impossible by section 1. Internal edges in P are permitted to include the formerly omitted automatic compatible defects involving a two-head label; the interval difference test applies to them as well.

Reserve two new symbols z0,z1. For every cross edge i in P to j in Q, put z0 in B_i and A_j. For every cross edge i in Q to j in P, put z1 in B_i and A_j. Each label's A/B cross symbols are different because it belongs to one fixed class. For each label let u_i be the indicator it needs its cross A symbol, and v_i whether it needs its cross B symbol, counted only once regardless number of edges.

The remaining capacities are
   a'_i=A_i−a_i^s−u_i, b'_i=B_i−b_i^s−v_i.
They must be nonnegative. For every internal defect edge i<j in P, require b'_i>=1 and a'_j>=1. If there are integer potentials R_i on P such that
   1 <= R_j−R_i <= a'_j+b'_i−1                    (2)
on all internal edges, construct additional private-coordinate tag sets
   internal A_i = {R_i−a'_i,...,R_i−1},
   internal B_i = {R_i,...,R_i+b'_i−1},
over a common integer alphabet disjoint from suffix positions and cross tags. For i<j satisfying (2) these intervals intersect in the required B_i/A_j direction: R_i<=R_j−1 and R_j−a'_j<=R_i+b'_i−1. Each label's two intervals are disjoint internally; labels outside P need not use them. All original pairs are now covered either by a retained suffix conflict, a reserved cross symbol, or an internal interval. Therefore the skew exterior theorem and heterogeneous private padding yield the full exact composition profile, and a literal prefix code.

Feasibility of (2) is an integer difference-constraints problem. Write R_j−R_i<=upper and R_i−R_j<=−1; the usual shortest-path feasibility criterion is no negative directed cycle. Integral weights give integral potentials by shortest paths from an artificial zero source. Thus this certificate is polynomial for a chosen partition; no numeric geometric approximation is used.

This formulation is deliberately sufficient rather than necessary. It reveals a possible route to larger M height through longest-path internal coordinates and true geometric inequalities on the residual budgets, but no assertion that the needed bounds always hold. In particular a tight odd triangle may show that naive reserves cannot fit even when an abstract prefix code exists.

## Native exact replay
`python3 verify.py` exited 0: 1,138 actual H_ab<=4 GP stocks through middle height five, 2,408 edges checked under the explicit (h+1)-coloring, and 3,414 feasible A/B potential tables. Of these, 627 failed the residual capacity test and 70 the interval difference-constraints test; 2,717 passed, including 615 tables on nonbipartite two-head defect graphs. On those passing certificates, 15,318 internal defect edges, 22,910 directed set intersections, and 90,950 exact composition inequalities were checked. Negative certificates are only failures of this restricted interval representation, not failures of the target bound. Results.json contains the exact counts.
