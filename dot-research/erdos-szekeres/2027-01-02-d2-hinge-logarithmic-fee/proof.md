# Logarithmic actual fee cap for every equality hinge graph

This upgrades the previous physical all-BPG realization, whose primitive Ferrers-run proof used cup/cap combs. Every nonempty bipartite permutation graph G with no isolated vertices and n old vertices has an actual rational GP two-zero-anchor D=2 equality realization with maximum old fee at most

    4+ceil(log2 n).

In fact the construction gives explicit run capacities and a sharper instance-specific bound. Relative to the exact abstract dyadic rounded-star optimum T*=1+ceil(log2 C(G)) from d2-hinge-dyadic-star-fee, the actual attained cap is at most T*+4. For an arbitrary disjoint union of stars, the abstract optimum itself is physically attained. All statements are in the anchored sign/minimum-fee equality architecture, not about arbitrary legal D2 tables.

## 1. Primitive balanced color code

Given any finite strictly increasing real height list, construct points of increasing x with these exact heights by recursively splitting the list into two contiguous, nearly equal halves and translating the right child horizontally very far right: every cross slope is then strictly smaller than every internal positive slope of both children. Child geometries are unchanged. For a singleton, positive incoming-cup and outgoing-cap ranks are zero. In a low-positive join, every right incoming-cup rank increases exactly one, every left outgoing-cap rank increases exactly one, and the other two classes are unchanged. Indeed an increasing positive cup crossing the join cannot contain a prior internal positive edge (the cross is smaller); any longest local right cup can be preceded by one left point. The cap argument is symmetric. Thus the positive rank sum of a leaf is its depth in the chosen binary recursion tree, and Kraft mass is one. A balanced split has depth at most ceil(log2 size). The construction works for an arbitrary contiguous full binary split tree.

For two substocks each containing both colors with equal full-positive and own-color ranks, the same low-positive join works even with arbitrary prescribed negative cross edges, provided same-color cross slopes are positive. Every rank increases as above, realized by a same-color extension. This is precisely the prior all-BPG low-positive join, and uses no claim about negative edges.

## 2. Improved primitive Ferrers natural run

Take the same strong order, interval neighborhoods [L_i,R_i], and two merges O,O' as d2-hinge-all-equality-graphs. Preserve any prescribed increasing heights in O'. Natural runs are indexed by consecutive distinct starts c_r of L_i: first all A with L=c_r, then B indices from c_r through c_{r+1}−1. Both colors occur. Every A is negatively adjacent to the first B, and the last A is negatively adjacent to all B (old proof by monotone R and no isolated B). Within the run all positive cross edges go from an unsafe A to an unsafe B, where unsafe means not negatively adjacent to every opposite color in this run. Unsafe A form a prefix of size a_u, unsafe B a suffix of size b_u; if the run is noncomplete both are nonempty, with a_u<a, b_u<b. In a complete run both are empty.

For a complete run construct arbitrary balanced color codes separately and translate B right; there are no positive cross edges to modify ranks. Local max positive rank sum ≤log2 W for W=p_2(max(a,b)), where p_2(k)=2^ceil(log2 k).

For a noncomplete run, choose an A-root split after k_A=max(floor(a/2),a_u) labels; its right subtree is entirely safe. Use the balanced color construction inside each child and the low-positive join at root. Every longest A-cap starting on the left crosses the root (because otherwise at most the old local rank, while global rank is one larger), and terminates in the right: a smaller cross slope cannot be followed by an internal slope larger than it in a decreasing cap. Every A-cap starting on the right is wholly safe anyway. Thus every longest cap starting at any A vertex ends in the safe suffix. Similarly choose B-root split after k_B=min(floor(b/2),b−b_u) labels; its left subtree is entirely safe, and low-positive root join ensures every longest B-cup ending anywhere begins in the safe prefix. These split positions are valid integers strictly between zero and the respective size.

Now translate B far right so every positive A→B cross slope is smaller than every internal same-color positive slope. Any positive cap crossing A→B uses the cross as its last edge and had an A-cap ending at an unsafe A. That old cap is at least one shorter than its maximum; hence adding the cross cannot increase its original start's rank. Any positive cup crossing A→B uses the cross as its first edge and begins its B-tail at an unsafe B. That tail is at least one shorter than its B endpoint's maximum; again no increase. Other ranks cannot involve a cross. Therefore the full-positive ranks are exactly the own-color ranks, both complete Kraft codes. No equal-slope assumption is needed; all comparisons in these joins are strict.

The two A-child sizes have maximum max(ceil(a/2),a_u), the B-child sizes have maximum max(ceil(b/2),b_u). Consequently the local positive rank sum is at most log2 W for

    W=2 p_2(max(ceil(a/2),ceil(b/2),a_u,b_u)).

Each W is a positive power of two, and in all cases W<4(a+b). These improved local constructions keep the exact old y prescribed arbitrarily, unlike many potential synchronized embeddings.

## 3. Ordered dyadic run allocation

Write W_1,...,W_s for these capacities in natural-run order. Pack actual integer dyadic intervals sequentially, starting from end_0=0:

    start_r = W_r ceil(end_{r-1}/W_r),
    end_r = start_r+W_r.

Thus each interval is aligned and its padding gap is strictly less than W_r. Put E=end_s, B=p_2(E), so E<2ΣW_r<8n. Take the complete binary interval tree of [0,B). The aligned run intervals are disjoint dyadic nodes. Complete any uncovered space by dyadic dummy leaves, and remove all dummy leaves and contract all unary nodes. Equivalently recursively split only where at least two occupied intervals occur, skip empty halves. This leaves an alphabetic full binary tree with run leaves in original order, and each leaf r has depth at most log2(B/W_r). The aligned packing is explicit (indeed earliest-start alignment is minimal for these exact interval sizes in this order); the dummy contraction can only shorten depths.

Use this binary tree to join consecutive run substocks by the low-positive join from Section 1. The required underlying x order O is preserved, and all prescribed y values in O' remain. All same-color ranks remain equal to full-positive ranks, and their Kraft sums stay exactly one. A point in run r has final positive rank sum ≤log2 W_r + log2(B/W_r)=log2 B.

Add the same two high distant anchors and apply a sufficiently small generic rational x←x+ε y² perturbation as in the previous all-BPG theorem. That proof shows the actual legal D2 table is E_h=0,F_h=2,E_j=2,F_j=0, old E_i=1+u_i^++1_B,F_i=1+v_i^++1_A,t_i=1+u_i^++v_i^+. All strict sign and slope inequalities, all ranks and old y values survive. The true hinge graph is exactly the prescribed G, D_W=2 and total dyadic mass three. The resulting cap obeys

    max t_i ≤ 1+ceil(log2 E) ≤ 4+ceil(log2 n).

The abstract rounded-star lower bound T* is necessary, with C(G)≥n/2, so T*≥ceil(log2 n); our construction is within four bits. This is an additive comparison, not a claim that the abstract optimum is always physically attainable. The aligned packing may be improved by changing the strong order, local geometry, or using nonuniform code constructions.

## 4. Sharp actual cap for disconnected stars

Let G be a disjoint union of stars, each with k_r leaves (both color orientations permitted). Its only spanning star forest has these components (a larger star cannot be split, because its leaves only meet its unique center). Thus C(G)=Σ p_2(k_r). Every component is a complete bipartite run, with W_r=p_2(k_r). Reorder the disjoint components by decreasing W_r (permitted since there are no negative edges between them). The aligned packing then has no gaps: every preceding capacity is a multiple of the current one. Therefore E=C(G), and the actual construction attains the sharp maximum fee 1+ceil(log2 C(G)) by the earlier necessity.

More generally a disjoint union of complete bipartite components K_{a_r,b_r} can use W_r=p_2(max(a_r,b_r)) and the same decreasing order. Since C is additive over components and each component's C_r≥max(a_r,b_r), we have ΣW_r<2 C(G). The actual max fee is at most T*+1. We do not claim equality of these quantities for all complete bipartite unions.

## 5. Why universal ordered star synchronization is nontrivial

The proof does not require embedding an arbitrary optimal abstract star partition as one simultaneous low-slope hierarchy; that stronger assertion is false. For the balanced four-label-per-color BPG with zero-based L=(0,1,1,3), R=(0,1,2,3), diagonal matching gives four ordered singleton-pair groups. A root division after the first two groups would put B_0,B_1 in the earlier child and A_2 in the later. Actual O has B_0<A_2<B_1; B_0→A_2 is positive, A_2→B_1 negative, and B_0→B_1 positive. The last positive slope is a strict weighted average of the first positive and second negative slopes, hence smaller than the first. Thus it cannot be larger than all cross-child positive slopes as demanded by the low-join hypothesis. This is an exact geometric obstruction to that architecture, not a counterexample to actual uniform fee three. In particular our new natural-run construction handles it at a bounded cap, and earlier small randomized geometric search found uniform-fee3 physical samples for many (not a proof for all) balanced4+4 matchable graphs.

Also actual complete uniform one-color forward words need not be alphabetic by x: e.g. integer x=(7,1227,2437,2730,3026,3490,7564,8936), y=(4526,5130,5598,5649,6742,6828,7784,9751), gives all eight length3 words in order 000,001,010,100,011,101,110,111 (0 outgoing cap, 1 incoming cup). This cautions against using alphabeticity as a necessary condition in a future sharp physical cap.

The native verifier uses exact integer construction and slope/endpoint dynamic programs; it checks complete per-color mass, no added positive ranks, true anchored pair legality, exact hinge graph, and the fee bound. It includes densely imbalanced runs up to 102 old vertices, deliberately huge unsafe groups, and disjoint star forests of varying capacities. The proof is universal for the stated architecture; the controls are independent checks, not evidence substituted for the proof.
