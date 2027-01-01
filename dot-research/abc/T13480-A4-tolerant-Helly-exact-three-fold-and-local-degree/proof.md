# Tolerant Helly transfer: exact minimal triple cover size and sharp deepest F4 valency

## Established prior theorem and consequence

Jobson, Kézdy and Lehel, "Eckhoff's Problem on Convex Sets in the Plane", Electronic Journal of Combinatorics 28(3) (2021), P3.43, https://doi.org/10.37236/9978 (full paper https://www.combinatorics.org/ojs/index.php/eljc/article/download/v28i3p43/pdf/), Corollary 7, m=3 gives the following tolerance-two Helly statement for planar convex sets: if every ten-member subfamily has a point common to at least eight members, the whole family has a point common to all but at most two members. The paper proves this from the critical 3-uniform transversal number theorem. Its §5.2 and §5.3 also identify the optimal analogous number for m=4 as fourteen (tolerance three), improving the earlier 15 in the general combinatorial bound.

Apply the contrapositive to complements of a finite k-fold halfplane cover. If the cover has no point contained in fewer than k=3 members, its complement family has no point belonging to all but two members. Some ten complements already have this deficiency; the corresponding ten halfplanes are themselves a 3-fold cover. Thus every inclusion-minimal 3-fold cover of the plane by open halfplanes has at most ten members. This argument also works for closed halfplanes, as the complements are open convex sets and the cited theorem allows arbitrary convex sets. Repeated labels may be treated as repeated members; alternatively use the indexed intersection hypergraph version in the same paper.

The preceding actual 10-halfplane 3-cover lower construction therefore achieves exactly

    N(3,2)=10.

This is a closure by transfer plus explicit lower construction; the abstract convex-set tolerance bound itself is prior, not ours. Together with the preceding Fourier perturbation for even k=4 and the cited tolerance-three bound we also obtain

    13 ≤ N(4,2) ≤ 14.

No exact value is asserted for N(4,2), nor a general linear upper. The asymptotic four conjecture remains open.

## Sharp A4 deepest-site degree for F4

Let P be any finite unweighted labeled spatial stock, including geometric degeneracies. Let p be a distinguished label whose minimum downward singleton cap cardinality equals four (counting p). Then at most ten other labels q can be contained jointly with p in a downward cap of cardinality at most four. This is sharp by the actual 11-point construction in the preceding minimal-cover packet.

Proof: for each q≠p define a **closed** halfplane in slope parameters s,

    H_q = {s : z_q−s·p_q ≤ z_p−s·p_p},

where p_q denotes horizontal coordinate of label q. The plane of slope s through the lifted p contains exactly p and the labels H_q containing s. Any downward cap containing p can be lowered to its plane through p without increasing cardinality. Therefore the singleton hypothesis implies these H_q cover every slope at least three times. The closed convention is important: it counts ties and handles all degeneracy. If a projected coordinate coincides with p_p, H_q may be all or none of the plane; its complement remains a convex set, so the tolerant Helly argument still applies.

If q is a partner in a cap containing p,q of cardinality at most four, that cap must have cardinality exactly four. Lowering the boundary to pass through p cannot decrease the cardinality (the singleton depth is four), so it preserves all four labels. Consequently q belongs to a slope of depth exactly three in the closed-halfplane cover. Every 3-fold subcover must include H_q, or its coverage at that slope would be at most two. The tolerant Helly transfer produces a 3-fold subcover with at most ten members. Hence there can be at most ten such partners.

The explicit generic p=0 construction with ten halfplanes in the preceding packet retains all ten essential partners and singleton depth four, attaining equality. In particular if a stock on n>11 labels has complete F4 (every pair admits some downward cap of at most four labels), then every singleton has depth at most three. (Singleton depths are at most four from the pair property; depth four would entail n−1>10 partners.)

More generally, for a distinguished singleton of minimum cardinality k+1, every F_{k+1} partner is an essential member of its closed k-fold slope cover. Thus any upper tolerant Helly bound at tolerance k−1 is an upper local degree bound. This is different from a global F_{k+1} pair-count bound, which remains open for k≥3 here.