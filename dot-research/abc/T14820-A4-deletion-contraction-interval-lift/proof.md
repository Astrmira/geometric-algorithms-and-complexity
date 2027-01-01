# Exact deletion contraction, new-root kernel, and a fractional interval-lifting criterion

## Scope

The original line-null A4 nonnegative carving problem is still unresolved globally. This packet gives an exact inductive structural reduction for arbitrary vertex insertion/deletion in the dual odd-star representation. It identifies one natural sufficient induction procedure (lifting an older carving plus one unit in a specified edge chamber), but does not prove that procedure always succeeds. In fact an actual 7-gon gives a simple counterexample to the stronger claim that **every** older carving can be lifted. Another older carving on that same stock does lift exactly.

Use a strictly convex m-gon P with m≥6, any chord concurrence. Delete a vertex v to obtain an (m−1)-gon P' (strictly convex). Let a,b be the incident original hull-edge labels immediately before and after v, and form the new hull edge f in P' by replacing a,b. The prior exact dual-star theorem is assumed: each line-null physical chamber is given a cyclic odd edge support S, star Z_S=Σ [s_i,s_{i+d}], d=(|S|−1)/2. Root fan loads are recovered by discrete integration of oriented star edge coefficients. A4 target Z^(2)=Σ [i,i+2] and required full fan loads (central labels 1, ear-near labels 0) are known from that theorem.

## 1. A natural contraction functor on integer cycle chains

Contract the two adjacent auxiliary dual labels a,b to the single new label f, preserving the original cyclic order of every other label. On oriented edge chains let π([a,b])=0 and generally π([u,w])=[π(u),π(w)] if the endpoint images differ. This maps every cycle to a cycle.

For every point p of P off all old/full original chord lines, there are two cases:

* If p is outside the deleted polygon P', it lies in the open deleted singleton ear. Then its support consists of a,b and one other edge c (near-vertex peripheral fact), so its triangle star maps to zero (two edges between f and c cancel).
* If p∈P', its full original star projects to the actual star of the chamber containing p in P'.

The second assertion can be proved directly from fan labels, without assuming any geometric closeness of the deletion. For any retained root u, all unchanged base edge triangles are identical in the two stocks. The two full root triangles with bases a,b (when defined) partition the convex quadrilateral with the deleted vertex and its two neighbors plus u; its intersection with P' is precisely the reduced root triangle of base f, since the other piece is the deleted ear. If u is one of the incident neighbors, the extra full candidate triangle is just the deleted ear, hence cannot contain retained p. Thus the retained root's old fan target is exactly the projection of its full target (merge a,b to f).

Equivalently use the exact interval derivative definition of star coefficients. For every unmerged target j, deleting the original boundary step between labels a,b corresponds to removing the root v's boundary edge from its fan interval chain and coalescing the two neighboring derivative locations into f. This gives precisely the contracted outgoing coefficients at j. For target f, add the two old target interval indicators a,b on all retained boundary steps; the two steps incident to the new f correspond to retained neighboring roots and have zero combined target indicator (their only other full candidate a or b would lie in the discarded ear). The step a→b itself is deleted. Hence all retained root coverage is exactly the compressed derivative integration, and the compressed chain is the actual reduced star. This argument uses only linear first differences and physical fan labels, so applies with any chord concurrence. Another explicit view is the edge-support deletion rule: if both adjacent support labels a,b are present for a retained p, the opposite edge c for root v is the additional label disappearing on deletion, and replaced set has size 2(d−1)+1. In the contracted full odd star the two edges f→c and c→f cancel and the remaining step order is exactly d−1, as the derivative argument already establishes.

Consequently projection of any full physical point-count measure equals the compressed star chain of its restriction to P', with points in the deleted ear contributing zero. For full A4, all positive points are outside the deleted ear, so no total mass disappears.

## 2. Target contraction and exact kernel coordinates

Let Z₂ denote step-two cycle on full labels and Z'₂ the analogous target on compressed labels. If u,w are the predecessor and successor labels of f in the reduced cyclic order, then
                      π(Z₂)=Z'₂+∂(u,f,w).                         (1)
This is immediate by comparing all step-two arcs: at the contraction the two arcs that now have length one [u,f],[f,w] replace the reduced step-two arc [u,w]. Their difference is the oriented ear triangle boundary. All other step-two arcs correspond unchanged. The triangle ∂(u,f,w) is the actual star of the reduced edge-near chamber B_f along hull edge f.

The kernel of π on the cycle lattice is freely generated by
                        ∂(a,b,c), c≠a,b                            (2)
or with the cyclic positive triangle orientation (since a,b consecutive, choose that orientation). To check, any kernel cycle has zero coefficients on other-other pairs unchanged by π; for each remaining c its combined outgoing coefficients at a→c and b→c sum to zero. Subtract the unique integer multiple of ∂(a,b,c) eliminating the first of these, simultaneously eliminating the other. A residual cycle supported on the single edge a,b is zero. Independence is clear from the individual a,c coefficients. Thus the kernel is rank m−2 with those explicit integral generators.

The omitted original root v corresponds to dual boundary edge (a,b). For every target c≠a,b define its root fan load as the linear functional of the full cycle chain obtained by the discrete interval integration of target c's outgoing star coefficients. On ∂(a,b,c') its value is 1 if c=c', zero otherwise, since that ordinary dual triangle has apex c' relative to boundary edge a,b. Thus these m−2 root loads are precisely the kernel coordinates. In particular two full signed cycle chains with the same contraction and the same fan loads at v are equal. This is an exact algebraic statement, not requiring either chain feasible.

## 3. Interval transportation lift

Given any reduced physical nonnegative measure ρ' on P' whose chain equals the right side of (1), we can ask whether it lifts to a full A4 carving while keeping every old chamber mass fixed. For each old full chamber C, take its actual intersection with the full K₂ core. Within that intersection let I_C be the set of full root v's central fan labels attained by at least one strict full arrangement point. If the intersection is empty, I_C is empty. Otherwise I_C is a contiguous interval of the central root fan labels: the old cell and full inner core are both open convex intersections of halfplanes (before deleting the new chord lines), and from external vertex v its angular sector is connected. Between two attained sectors, every intermediate strict sector is attained by convex interpolation, and one may avoid finitely many full chord lines inside the open intersection. The labels are in the linear cyclic order of v's fan. Labels outside the central set cannot occur on a full K₂ point since these near-endpoint root fan triangles lie within the zero-mass full ears.

The full root has m−4 central target labels, each demanding one unit. As total ρ'(P')=m−4 by (1) and the root fan representation, a transport from old chamber masses ρ'(C) to their available central labels, with column load exactly one, is equivalent to such a full lift. Necessity: any full lift individually assigns each physical point its old chamber and root v's target; these give the corresponding row/column transport. Sufficiency: for each positive transport entry choose an actual full open-cell representative in the old chamber's intersection with full K₂ and that root fan triangle, giving all specified old masses and new root loads. By Section 1 the contraction equals old chain, by Section 2 matching every new root fan load fixes the kernel, hence the full star chain equals Z₂. The resulting physical measure is exactly full A4. All other root sectors are zero by full-core support. Fractional transport realizations use nonnegative weights, integer ones distinct representatives.

The transportation is a standard finite interval bipartite matching. Provided every positive old row has nonempty I_C, feasibility is equivalent to the Hall conditions
             Σ_{C : I_C⊆J} ρ'(C) ≤ |J|                           (3)
for every consecutive interval J of central target labels. Necessity immediate. For sufficiency, the usual fractional supply/capacity Hall condition for any set of rows R is total supply≤size of union of their accessible columns. That union is a disjoint union of consecutive maximal blocks; every row in R has its full nonempty availability interval contained in one block, so summing (3) for the blocks proves the general Hall condition. Total supply equals total capacity, hence all unit columns can be filled. This gives a polynomial transportation check for a given older distribution.

One natural sufficient induction route is to choose ρ' as any actual A4 carving on P' plus a prescribed unit in B_f (whose triangle star supplies the correction term in (1)). The reduced core is contained in the full core: all unaffected ears are identical, and each enlarged reduced ear at a neighbor of the deleted vertex contains its original full ear's intersection with P'. For the latter elementary fact, the full ear triangle clipped to the reduced side of the deleted-ear chord has its new endpoint on the combined edge f, and lies within the enlarged neighbor ear triangle. Also B_f has a nonempty intersection with the full K₂ near the relative interior of the retained segment of the deleted-ear chord f: the two original adjacent ear chord crossings cut off its endpoints, and their order yields a nonempty middle segment (as in the earlier A4 ear geometry). Small adjustments toward the reduced interior near f stay in the edge-near chamber B_f and outside the full ears. Thus this special choice's rows do have nonempty availability intervals. The substantive issue is the simultaneous Hall conditions (3).

**Scope caution:** equation (1) does not imply that every full feasible measure projects physically to an old A4 carving plus exactly one unit in B_f. The reduced enlarged neighbor ears may instead have some single-ear mass with the same corrected projection target. The exact equivalence above applies to any corrected old chamber distribution; using carving+B_f is a sufficient induction subfamily. We do not assert that this subfamily always contains a liftable old solution.

## 4. Literal counterexample to lifting an arbitrary old carving, with a positive alternative

Consider the actual rational strict convex 7-gon in certificate.json, deleting its zero-based vertex 0. Reconstruct the actual old 6-gon chamber centroid list in the deterministic face walk order of the verifier (unsorted). There are 25 old full cells, 7 old core cells, and the specified old edge-near B_f is cell 6. The exact fiber availability lists, labels in original full vertex indices, are
       old cell 6:  {2,3,4}   (B_f)
       old cell10:  {2,3}
       old cell11:  {2,3}
       old cell15:  {3}
       old cell16:  {3,4}
       old cell17:  {3}
       old cell18:  {3,4}
       old cell19:  {3}.
These are computed by enumerating all 50 actual full open arrangement cells, retaining the full strict core cells and matching their exact old chord signs and new root labels.

The two unit points at old cells 15 and 19 give a genuine integral old 6-gon A4 carving (all old triangle loads checked directly). Adding B_f unit creates corrected target. But both old core points can be lifted only to central new fan label 3, whose demand is exactly one: Hall supply 2 in interval {3} violates (3). Thus this particular older valid carving plus B_f has no fractional or integer lift. This is an exact counterexample to a naive arbitrary-solution extension rule.

An alternative genuine old carving uses unit cells 10 and 18. With B_f unit, assign cells 10→new label2, 18→new label4, B_f→new label3. The verifier finds actual full core cells (deterministic full face order) 20,34,26 for those three assignments. Their three units give an actual full 7-gon A4 carving, checked directly against all original triangle loads. Therefore this failure is about selecting the older feasible measure, not a negative answer to full continuous carving or even nonexistence of any lift in this induction subfamily.

## 5. Native controls

verify.py constructs all actual physical cells for five literal rational stocks sizes 6,7,8,12,13 (including exact multiple diagonal concurrence) and checks for every single-vertex deletion and every original full chamber the exact star contraction identity: retained chamber maps to actual compressed physical support, deleted ear maps to zero. It also verifies the step-two target contraction identity for every deletion. Totals: 17517 retained chamber contractions, 370 deleted-ear zero contractions, 46 exact target contractions (sum over all respective deletions), plus the exact Hall availability, two valid old integer carvings, one rigorous negative fiber witness and one actual positive full carving described above. All arithmetic is exact integer homogeneous determinants and rational centroids. The numerical LP used only to identify the two older distributions is not required for any proof replay.

General liftability for some old carving remains open. This gives a precise transportation/Hall route and shows why an arbitrary previously feasible solution is insufficient.