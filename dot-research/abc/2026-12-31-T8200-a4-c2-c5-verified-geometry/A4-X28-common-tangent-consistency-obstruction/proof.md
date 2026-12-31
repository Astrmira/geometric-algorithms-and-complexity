# A4: exact common-tangent consistency obstruction in the physical X28 replication template

## Result and scope

This tests an important potential improvement of the earlier A4 three-dimensional 33/14 construction, using the actual 28 planar EGSW sites preserved in the project. It distinguishes a tempting independent-pair optimization from one physically coherent family of short collinear clusters.

Use the same replication template as the earlier proof: each old site i is replaced by a very short straight cluster, with one fixed line direction (equivalently one common normal) per cluster. A pair is handled either by an ordinary strict disk containing both base sites (all contained clusters then contribute their whole masses), or by a disk tangent at one chosen base cluster, including the other base site strictly. The tangent disk can be translated to include one chosen small-cluster point while all other clusters are wholly included or excluded. Consider the limiting cost with positive cluster masses w_i summing to one, counting the whole clusters and treating the one selected tangent point's mass as asymptotically zero. All other simultaneous partial-cluster mechanisms are **not in this template**.

We establish two independent exact facts:

1. **Local weight resistance of the known fixed normals.** For the original 28 integer points and its saved fixed NORMAL directions, permit *all* ordinary pair-circle traces and either endpoint's permitted tangent disk, not just the published chosen witnesses. For any positive w with sum one and ||w−(1/28,...,1/28)||_∞≤1/364, the maximum pair cost in this template is at least 6/28=3/14. The original uniform weights achieve this value. Thus small redistributions of cluster mass with the original normals cannot improve the 33/14 limit, even after optimizing the disk choices independently.
2. **Strong gap from ignoring common normals.** For the exact positive weights

    (64,1,142,1,40,40,40,171,1,41,88,1,55,61,40,1,1,31,60,60,60,34,31,31,31,34,34,34)/1228,

the relaxed model allowing a different tangent direction for each pair has exact max-pair cost 247/1228≈0.20114. However the minimum over *all possible common normal choices independently per old cluster* in the physical single-tangent template is exactly 357/1228≈0.29072. The lower certificate at 356/1228 requires only four forced domain restrictions and one local contradiction. A rational assignment of normals attaining 357/1228 is supplied explicitly, and same-cluster pairs have whole-cluster disks of mass at most 171/1228.

These are genuine geometric **template** results, not lower bounds on the unrestricted A4 depth quantity and not new larger LP gap constructions. In particular arbitrary multi-partial-cluster disks, noncollinear cluster patterns, changes to the 28 base geometry, or other 3D supports are not eliminated. The 247/1228 apparent improvement is not an actual common-tangent construction. The existing 3/14 construction remains the best proven here.

## 1. Exact ordinary disk traces from the real point stock

The verifier embeds the exact 28 planar integer sites stored in the repository's EGSW experiment, along with its original rational NORMAL directions and tangent-pair HEADS / integer dual B coefficients (used only for fact 1).

For a pair i,j write d=p_j−p_i, v=(-d_y,d_x). A circle through both points has center (p_i+p_j)/2 +t v. For any k≠i,j, membership changes at the rational equation

    B_k−t S_k=0,
    B_k=(p_k−p_i)·(p_k−p_j), S_k=2(p_k−p_i)·v.

Scan every interval between the exact sorted rational events; strict interior signs are constant on that interval, so the mask including i,j is known. Boundary events add the zero labels and cannot have smaller nonnegative mass than a nearby interval mask (all strictly inside labels persist locally). The resulting finite list includes every potentially minimal ordinary disk trace. Indeed any disk containing i,j contains a smaller-or-equal disk through both: shrink concentrically until one of them touches the boundary, then shrink homothetically about that boundary point until the other also touches. Each shrinking gives a nested disk, so nonnegative included mass cannot increase. A circle-through-pair from an open event interval can be enlarged infinitesimally to include both whole very short clusters with the same mask.

The exact scan has 10,206 intervals over the 378 pairs. Superset masks can always be discarded for nonnegative cluster masses.

## 2. One tangent mask and independent-normal relaxation

For a fixed normal line direction v at tail i, a tangent disk has center p_i+t v and radius |t v|. To strictly include head j requires the sign of t to match v·(p_j−p_i), and |t| to be just beyond

    t_j=||p_j−p_i||²/[2 v·(p_j−p_i)],

provided the denominator is nonzero. Along that ray the disks are nested (homothetic about p_i). Thus their cheapest mask of whole other clusters is attained immediately beyond t_j. Compute each other base incidence exactly: write d_k=p_k−p_i; at t_j test ||d_k||²−2 t_j v·d_k. If zero, include k when the same ray nudge makes it negative, exactly as in the physical tangent disk. Exclude tail i itself from the whole-cluster mass; include j.

If normal v may be chosen independently for each pair, every ordinary open-interval circle through i,j can supply a tangent-at-i option of its mask minus i (take v along its center minus p_i, nudge beyond j), or analogously delete j. Conversely every finite tangent disk's cheapest mask arises at its j-entry event, and a nearby open pair-circle interval mask minus the tail is contained in it: all labels tied at that event on the same ray are included after the head enters. Hence the independent-normal relaxation is exactly the finite min over ordinary masks and their single-endpoint deletions.

With the specified positive integer weights the verifier computes the max of the pairwise minimum whole-mass counts over this list, exactly 247. All same-cluster points can be handled via a listed disk containing their cluster fully with mass ≤171. This is a relaxed numerical optimum for this fixed weight/geometry, not a global minimization over all weights.

## 3. Exact normal-direction cells for coherent physical clusters

We next enumerate every relevant common normal choice at each tail i without numerical angular sampling. On the projective circle of line directions v (sign is immaterial), possible membership changes for any head j occur only at

    v·d_j=0,

or at equal tangent-entry parameters for two distinct heads j,k:

    v·(||d_j||² d_k−||d_k||² d_j)=0.

Each is a rational normal-direction boundary. Form an integer representative of its perpendicular line, reduce by gcd, choose a canonical sign, and sort by determinant on one half-circle. In every open adjacent angular interval the rational vector sum of its boundary directions is a valid internal representative (wrap using the negative first representative). For our actual 28 sites every vertex has 378 distinct event directions and 378 open-cell representatives; all 10,584 produce distinct lists of tangent masks.

A boundary direction cannot improve feasibility versus the adjacent open cells simultaneously for all its already available heads. If v·d_j=0, head j is unavailable. Otherwise the strict sign tests are stable near v except when entry parameters coincide. A tied finite entry event has the same ray sign for the tied labels; the required nudge beyond j includes every tied label. Any sufficiently small generic perturbation can only remove some tied whole labels from that mask, never add a label absent from it. Thus every already affordable head at a boundary remains affordable at either sufficiently close open cell (a previously unavailable head may become available). This justifies the exhaustive open-cell reduction for the common normal problem.

For a proposed integer mass cap H, first discharge all pairs whose ordinary minimum mass ≤H. For every other pair {i,j}, head j must be affordable in i's chosen normal-cell mask list or vice versa. Each vertex's normal cell gives a subset of its remaining required neighbors that it can handle; retain inclusion-maximal such subsets. These domains are finite and exact. A forced propagation rule: if no remaining option at i covers j, every option at j must cover i; if neither can cover, contradiction. With unresolved choices branch on a pair and require one or the other endpoint's coverage (not exclusive). This is a finite exhaustive certificate method for this geometry-specific normal bank, not a complexity claim for general A4.

## 4. Common-normal optimum 357/1228 for the concrete weight vector

At cap H=356 the unresolved distinct-pair demands are exactly

    2-4, 2-7, 2-12, 2-22, 2-23, 2-24,
    4-7, 5-7, 6-7, 7-10, 7-11, 7-12, 7-16, 7-17,
    7-18, 7-19, 7-20, 7-21.

The complete normal domains are emitted in replay as exact bitmasks. Four forced restrictions are enough:

    vertex 2 must cover 22 (other endpoint cannot),
    vertex 7 must cover 5,
    vertex 7 must cover 6,
    vertex 7 must cover 11.

Then pair 7-18 has neither available direction able to handle the other. The verifier gives before/after domain masks for every restriction and the residual contradiction. All masks use original 28 labels; no abstract unrealizable direction is used.

At cap H=357 the exact normal-domain search returns a satisfying assignment in two nodes. It emits the 28 actual integer normal vectors and checks each distinct pair against either an actual ordinary pencil mask or one of its chosen two tangent masks, with maximum exactly 357. It also checks an affordable whole-cluster-containing disk for every same-cluster pair (max of these minimum masses 171). Because all masses are integer multiples of 1/1228, the failure at 356 and success at 357 establish the exact fixed-weight common-normal optimum.

For every finite set of selected ordinary/tangent disks, the usual sufficiently small cluster replication along the perpendiculars of these chosen normals realizes their incidences: strict inequalities to all other base clusters have positive finite slack, and the true tangent tail copies can be individually included by the earlier small parallel translation and sufficiently tiny radius increase. For L copies per cluster, each given mass w_i/L, the additional single tail mass is at most max_i w_i/L and tends to zero. Thus the computed objective indeed controls the limiting whole-cluster model. No claim rules out different physical disks with several partially included clusters, which were explicitly excluded from this exact template problem.

## 5. Local no-improvement certificate with the original fixed NORMAL

Return to the fixed NORMAL direction for each cluster saved in the project. For each pair compute all ordinary masks plus the minimal tangent-at-i and tangent-at-j masks from these directions, then discard inclusion-dominated masks. The exact minimum cardinality histogram is 55 of size 1,73 size 2,66 size 3,62 size 4,56 size 5,66 size 6. For the 41 old HEAD arcs having positive dual coefficient B, each pair has a unique cardinality-six minimal mask M_e; every other inclusion-minimal alternative has strictly larger cardinality. The saved B weights sum84, and the exact weighted incidence load of these M_e is18 on *every* one of the 28 labels. (These loads are independently recomputed from the full optimized trace lists.)

For any larger alternative T, near uniform weights v_i=1/28+ε_i with ||ε||_∞≤r,

    v(T)−v(M_e) ≥ (|T|−6)/28−r |T△M_e|.

The exact 105 relevant alternative-mask comparisons give minimum allowable ratio (|T|−6)/(28|T△M_e|) = 1/364. Thus within that entire closed weight box the chosen six-mask remains cheapest for every positive-dual pair. The maximum pair cost is at least their B-weighted average

    (1/84) sum_e B_e v(M_e)
       = (18/84) sum_i v_i = 3/14.

Uniform weights achieve that cost in the template by the established construction. This is a rigorous local-weight barrier, not a global optimality assertion for fixed normals or arbitrary base geometry.

In particular a numerical optimization over weights alone is not evidence of physical improvement. The common-normal consistency test above is necessary for this template; all 10,584 rational direction cells and exact pair masks make it directly checkable for any proposed positive rational cluster masses.
