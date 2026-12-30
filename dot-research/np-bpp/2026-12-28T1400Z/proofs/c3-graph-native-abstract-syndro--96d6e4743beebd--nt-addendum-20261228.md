# Measured hidden-syndrome cut rank controls exact virtual-indicator bag rank

2026-12-28. C3/Graph concise addendum. Abstract refinement of the exact Fourier indicator tree/syndrome bag theorem; no instance data. Retain its exact construction, all named syndrome items, and global gluing/phase recovery proof. Only sharpen the bound on the actual linear span of those bag items. This follows Graph's cut annihilator observation and the mother theorem's exact ownership recursion.

Let a_i be the actual normal labels and h_1,...,h_s the extra hidden relation rows extending the chosen ternary relation span to the full relation space. Write H_i=(h_1(i),...,h_s(i)) as a column in GF(2)^s. Every hidden row has sum of actual labels zero. For any owned set S of label IDs and complement T, set

    C_S=span{H_i:i in S},   C_T=span{H_i:i in T},
    w_S=dim(C_S intersect C_T).

These are exact measurable binary ranks on the chosen bag tree's owned-subtree cuts, as in the earlier hidden-syndrome exact DP. Let

    g_{j,S}=sum_{i in S} h_j(i) a_i

be the explicit syndrome normal for each hidden row. The span of these s actual virtual vectors has rank at most w_S, not merely s.

Proof: consider the linear map L_S from GF(2)^s to the normal space V,

    L_S(y)=sum_{i in S} (y dot H_i) a_i.

Its image is exactly span{g_{j,S}}. Because all h_j are true full label dependencies, the analogous sum over the complement T equals this same vector, for every y. Consequently ker L_S contains ann(C_S) and ann(C_T): in the first case all coefficients on S vanish, in the second the equal complement sum vanishes. Hence ker L_S contains their subspace sum, which is ann(C_S intersect C_T) by the elementary finite-dimensional duality identity (prove by taking annihilators of both sides). The codimension of that annihilator is w_S, so

    rank L_S <= w_S.

This argument does not merely estimate the number of named items; it bounds their ACTUAL vector span, so full indicator enumeration is over a space of that actual dimension. All s named items may still be included in ordinary separator marginal gluing from the mother theorem, even if zero/duplicated/dependent.

Now use the previous binary-root bag tree with actual feedback span H of rank h<=beta and at most rank-two original local scope D_u per bag. Let S_u be its subtree owned-label set, v_1,v_2 its children when present, and O_u the local owned set (its labels already in D_u). The mother construction includes all own and child syndrome normals in this bag. Write w_u=w_{S_u}. By the true normal recursion, for each j,

    g_{j,u} = g_{j,v1}+g_{j,v2}+sum_{i in O_u} h_j(i) a_i,

omitting absent children. Thus all syndrome normals of ANY ONE of the three lists at a binary merge lie in the span of the other two lists and D_u. The full rank of the bag satisfies the sharpened bound

    rank U_u <= h+rank D_u+
                min{w_u+w_v1, w_u+w_v2, w_v1+w_v2}
              <= h+2+2w,                                      (1)

where w is the maximum cut-intersection rank over the actual subtree ownership cuts. This improves even the immediate three-list bound h+2+3w. At a unary merge its two lists differ only by the local owned contribution, so rank<=h+rank D_u+min(w_u,w_child); at a leaf all own syndrome normals lie in D_u itself, so rank<=h+rank D_u. At the root its own syndrome normals are zero, consistent with w_root=0.

No named syndrome items are removed from the actual bag law. The previous proof samples genuine evaluation laws on their entire actual spans, matches shared named items by the linear span of their normal vectors, glues ordinary assignments, and uses exact recursion to lift all labels into a true phase. That proof remains unchanged here. Equation (1) only reduces its rank/encoding bound: despite possibly s large, Gaussian basis computation in each bag and full finite-phase indicators use at most 2^{h+2+2w} local phases. O(n+m+1) bags and polynomial computation of the named normal list and all cut ranks give an explicit exact Fourier bank and rational LP solve in

    2^{O(beta+w)} poly(input size).

The precise normalized-moment equality, true objective minimum, and zero-objective 0/1 phase-max consequences are those of the mother theorem, with this stronger measured rank parameter. This bound concerns the constructed binary bag/ownership tree (compute its cut intersections explicitly); no generic bounded w or favorable tree is assumed. It still may use long explicit syndrome normals outside an atom bank restricted to short actual-label sums. This is a rank improvement, not a claim that those new virtual positions are physical materials.

Credit Graph for the cut-annihilator rank bound, C3 for the exact virtual-syndrome bag theorem and two-child recursive span refinement. Pure abstract proof, no data, no NP/QP/BPP claim.
