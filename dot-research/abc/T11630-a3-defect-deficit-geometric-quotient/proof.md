# A3 general defect deficit: geometric patches of controlled total diameter and smaller cycle-rank quotient

This is the general nonsaturated extension of the preceding saturated merge basis. It does not assert a length tax on the quotient (it is not a navigation quotient). It gives a concrete topological/metric separation of the remaining difficulty.

## Statement

Let G be an ordinary strict navigating Euclidean station graph and let C be one nontrivial bridge-free block. All vertices/edges below are inside C. Its internal graph strictly navigates toward its own stations. Let beta=|E(C)|-|C|+1, Q its open-lune RNG-defective edges, q=|Q|, and Delta=2 beta-q>=0 (defect deficit). Delete Q, obtaining H with c connected components and beta_H=|E(H)|-|C|+c. The greedy closest-component merge algorithm gives

m=c-1=beta-Delta+beta_H,    0<=2 beta_H<=Delta,
number of Q edges not assigned to a greedy merge pair = q-2m=Delta-2 beta_H.

The m actual paired merge cycles form an independent family in the original cycle space with total diameter <(3/2) sum(lengths of assigned paired Q), with the convention that an empty family has total diameter0. They are laminar by greedy merge vertex clusters. For each remaining unassigned Q edge we can add one actual short witness cycle of diameter<3 times that edge length. Let R be the union of all these cycles, and partition C into its connected R support components (isolated vertices as singleton patches). Then:

1. Every original Q edge is wholly inside a patch and appears in R.
2. Sum of patch diameters is bounded by (3/2) W(Q_paired)+3 W(Q_unassigned) (strict if q>0).
3. Contract every connected patch to an abstract vertex, dropping all edges internal to each patch, retaining each original cross-patch edge as a multigraph edge. The quotient is connected and bridgeless, has no original defective edges among its surviving edges, and its cycle rank beta' is at most beta-m=Delta-beta_H<=Delta.
4. In particular if Delta=1 then beta_H=0 and the quotient is either a singleton or a connected bridgeless rank-one multigraph, i.e. a cycle (including a parallel pair of edges for two quotient vertices). If Delta=0 this recovers the preceding saturated full diameter budget because the quotient collapses to a point. Conversely if the constructed quotient collapses to a point in some nonsaturated block, that block also has the explicit whole diameter budget of statement2.

All statements are exact structural facts, including ties. We do not treat a contracted patch as one physical Euclidean station, assert the quotient itself navigates, assert quotient plane, or derive a better length bound for the remaining quotient. In particular the case Delta1 quotient a nontrivial cycle is left possible by the proof.

## 1. Count and independent paired cycles

The rank identity is beta=beta_H+q-c+1. The exact prior merger argument pairs two NEW Q edges at each of the c-1 merges, so q>=2(c-1). Substitute q=2beta-Delta to obtain the displayed identities and inequalities.

At each merge, for closest cross pair x in A,y in B at length K, actual strict navigation yields cross edges xu and yv, u in B, v in A, with |uy|,|vx|<K. These are distinct newly assigned Q edges. As above a cross pair of length exactly K cannot itself have an open-lune witness, so each paired Q edge has length strictly between K and2K.

Choose original strict decreasing paths from v to x and from u to y. Each stays inside the corresponding child cluster and the radius-K ball about its target, since any other cluster point has target-distance >=K, whereas the path starts strictly below K. Together with the two cross edges they form a simple cycle of diameter <3K. This is the same construction as the saturated basis, but no assumption that every INTERNAL Q edge has already been assigned is needed here. In particular a still-unused Q edge may occur inside such a path. However no Q edge paired at a FUTURE merge can occur inside this earlier cycle: its endpoints would still be in different clusters before its future merge, whereas every path lies within one current child cluster and the only edges leaving these children in this cycle are the two currently assigned pair. Thus every cycle contributes a new paired coordinate absent from all earlier cycles. Inductively they give m independent cycle vectors, even without full saturation. Their diameters sum <3 Sum K <(3/2) W(Q_paired), unless none.

## 2. Add short witness cycles for unassigned defects

For any unassigned defect e=su length L, choose its true witness w with |ws|,|wu|<L. This witness can be chosen inside the actual block: if exterior, follow strict paths to both endpoints through the common inward gate as in the previous exact witness transfer. For each of targets s,u choose a true strictly decreasing path from w toward that target restricted to the block (internal navigation holds). The path to s remains in open ball radius L about s; in particular never contains u, so cannot use e. Likewise the path to u never contains s. Their union connects s,u via w, without using e. Extract any simple s-u path in the union and add e, giving actual simple cycle containing e, all its vertices in the union of the two open radius-L balls centered s,u. Since centers separation L, diameter<3L.

Union these witness cycles with the already chosen paired merge cycles. This covers all Q edges by construction. It may produce extra independent cycles or not; no rank independence is asserted for the unassigned witnesses. This is why the residual cycle rank estimate uses only the already proven independent merge family.

## 3. Patch support and quotient rank

Each connected component R_i of the cycle-edge union (plus isolated vertices as needed) has diameter at most the sum of diameters of the non-singleton cycles contained in it. Indeed the cycle vertex-intersection graph of its support is connected by the definition of cycle-edge union, and a chain of shared vertices gives triangle inequality. Sum this over components, giving the announced total diameter budget.

Contract each such vertex set R_i, i=1,...,k, retaining all original cross-component edges and discarding all original edges with both endpoints in one component (not just the chosen cycle edges). Each original induced G[R_i] is connected because its R support is connected. Let beta_i be its cycle rank. The elementary graph count gives beta' = beta - Sum_i beta_i. Every one of the m linearly independent merge cycles is supported inside a patch, so Sum_i beta_i>=m, and beta'<=beta-m=Delta-beta_H.

The quotient is connected inherited from G[C]. It is bridgeless: if a cross-component edge were a bridge in the quotient, its two sides would give a cut in original G[C] across which it is the sole original edge (there is no partial patch across the partition), so it would be an original bridge, contradiction. Since all original Q edges belong to R, they have been dropped; the surviving original cross edges are all RNG-good. These are plane geometric edges BEFORE contraction, not a proof of planarity of the abstract quotient. The paths in R might cross within or even between its patches' convex hulls, and metric navigation cannot be directly transferred to the contracted vertices. 

If beta'=0 in a nontrivial bridgeless quotient, it must be a singleton, since any connected loopless graph of rank0 on >1 vertices has a bridge. If beta'=1, every quotient degree >=2 and sum(deg-2)=0, so all degree2 and it is exactly a (possibly parallel-pair) cycle. This proves the Delta1 classification. For Delta0, rank bound forces singleton, and all Q were paired; recover the previous sharp 1.5 W(Q) diameter budget. More generally an actual singleton quotient certifies the whole block diameter bound even with nonzero deficit.

## 4. Independent native exact controls

check.js extends the earlier saturated merge replay to ALL actual nontrivial blocks of 6012 sampled navigation graphs and explicit saturated high-rank stocks. It checks defect deficit identities, exact independent paired cycles, constructs every additional witness cycle via two strict directed paths avoiding its own edge, verifies every Q covered by R, forms support components, checks quotient rank and original good-edge status, and checks actual total patch diameter bound by exact integer square-root length intervals. In Delta1 cases it independently checks quotient degrees if there is a nontrivial rank-one quotient, rather than assuming a singleton.

Observed5695 nontrivial blocks,3999 independent merge cycles/7998 paired Q,12868 unused defects plus their true witness cycles,33734 directed real paths and90692 path vertices,368889 exact cycle-diameter comparisons,20866 covered defects,9635 support patches,5621 surviving quotient edges, maximum quotient rank3, aggregate quotient rank1681 across all blocks,613 rank-bound equalities. All5695 quota/rank/diameter budgets pass. Among1132 actual Delta1 blocks all quotients happened to collapse to a singleton; this is a striking **finite observation only**, no theorem beyond the stated either-singleton-or-cycle classification. The code deliberately retains the latter test so a future nontrivial quotient is not treated as failure. A real Delta1 block with nontrivial residual quotient cycle would be meaningful evidence against a possible stronger collapse conjecture.

## 5. Research significance (not a cost theorem)

Defect count saturation previously controlled the entire geometry. The new rank/diameter decomposition isolates a controlled geometric patch family for arbitrary deficit, and a smaller residual cycle-rank good-edge skeleton. Its residual rank <=Delta locates one source of difficulty not captured by raw beta. It may support a future hybrid length estimate, but no direct quotient-navigation or quotient-plane transfer has been proved. In particular a corrective patch can cross an original long compulsory edge of the skeleton; ties could still generate arbitrarily costly repairs in nonsaturated blocks. The exact saturated tie-safe coefficient12 beta and general unique-nearest coefficient64 beta remain as previously proved; no stronger all-Delta cost result is inferred here.
