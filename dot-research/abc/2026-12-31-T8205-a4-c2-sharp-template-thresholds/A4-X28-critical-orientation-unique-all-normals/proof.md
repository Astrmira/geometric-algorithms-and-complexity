# A4: all 54 critical X28 tangent orientations are forced; local weight barrier for every common normal choice

## Main result and scope

Strengthen the preceding X28 common-tangent template certificate. Use the original 28 actual planar integer sites. Each base site represents a very short linear cluster; every cluster has one common line normal. Each pair is handled either with a strict ordinary disk containing its two base sites (whole clusters counted), or by a disk tangent to one chosen cluster while all other clusters are wholly included or excluded. In the tangent case the selected tail copy's mass is asymptotically negligible. This is exactly the single-tangent replication template, not arbitrary planar cluster geometry or unrestricted three-dimensional downward halfspace depth.

Out of the 378 unordered base pairs, exactly 324 admit an ordinary disk containing at most six base sites and 54 have ordinary minimum cardinality seven. Call the latter the critical pairs. To handle every critical pair with a tangent option involving at most six whole clusters, the common normals must orient **every single one of the 54 pairs in the unique direction given by the original repository HEADS**. The corresponding six-label mask for each critical pair is also unique. This is a theorem about all possible common line normals, not just the saved directions.

Consequently, for any positive cluster weights w_i summing to one whose **seven smallest weights sum to at least 3/14**, the max-pair limiting mass in this template is at least 3/14, regardless of how the common normals are chosen. In particular this holds throughout the closed neighborhood

    ||w−(1/28,...,1/28)||_∞ ≤ 1/196,

since 7(1/28−1/196)=6/28=3/14. The uniform construction attains 3/14. This improves the previous fixed-normal-only radius 1/364, and removes the assumption that the original normal assignment is held fixed. It does not prove global optimality among arbitrary weights outside this region, a general A4 lower bound, nor impossibility of multiple-partial-cluster disks or other base stocks.

## 1. Finite exhaustive normal constraints

As in the preceding template result, the ordinary pair-circle pencil through i,j has exact rational events for the remaining labels:

    B_k=(p_k−p_i)·(p_k−p_j),
    S_k=2 (p_k−p_i)·perp(p_j−p_i),
    event B_k−t S_k=0.

Scan its open rational intervals. Circles exactly on event boundaries cannot improve a nonnegative mass or cardinality bound over a nearby interval. Every arbitrary disk containing i,j contains a disk through both, by the nested shrink argument. The exact 378-pair scan confirms 324 ordinary minimum≤6 and 54 ordinary minimum=7. In particular a critical pair cannot be handled by fewer than six whole clusters even allowing one arbitrary tangent endpoint, since dropping one endpoint from a pair-circle mask removes at most one whole cluster.

For a common chosen normal v at tail i, the cheapest tangent mask strictly including head j is attained just beyond its entry parameter

    t_j=||p_j−p_i||²/[2v·(p_j−p_i)],

where the denominator must be nonzero. Membership of another base label k changes only at equal entry parameters, or when the head entry is infinite. The complete rational projective angular events for vertex i therefore occur when v is perpendicular to d_j=p_j−p_i or to ||d_j||² d_k−||d_k||² d_j. Canonically reduce and angle-sort all such integer direction lines; a sum of the two adjacent representatives (with projective wrap) gives a rational point inside each interval. At a boundary, ties enter together on the head's ray after the required nudge, so moving to a neighboring open cell cannot worsen any already feasible head's whole mask. An unavailable head cannot be needed at that boundary. Hence this open-cell enumeration is exhaustive for the present six-mask feasibility question.

The exact physical stock has 378 cells at each of its 28 vertices, 10,584 in total. For each cell, record the list of critical heads it can handle with a six-mask, and the actual mask for each such head. Merge identical lists only. The domain sizes in original vertex order are

    4,3,8,4,7,7,4,12,4,5,4,7,10,4,8,4,3,12,5,3,4,8,7,6,4,3,5,9.

For every critical unordered edge i,j, exactly two directed alternatives exist before enforcing global consistency (one at each endpoint, each with a uniquely determined six-label mask).

## 2. Exact global uniqueness certificate on the physical normal bank

Choose one domain option at each vertex. For every critical pair {i,j}, demand that i's option covers j or j's option covers i. Propagate forced constraints: if a current domain contains no option covering the other endpoint, the latter's domain must be restricted to options covering the first endpoint. If neither domain covers, contradiction. Otherwise branch on a still-unresolved pair, requiring one endpoint or the other to cover. This finite search is exhaustive, since either covering side is allowed and no mutually exclusive orientation assumption is introduced.

We independently pin every one of the 108 directed six-mask alternatives and test feasibility of *all* critical edge constraints. This is stronger than finding one feasible assignment. The exact replay gives:

- 54 feasible directed pins, all matching the original HEADS, each requiring at most three search nodes;
- 54 infeasible opposite pins, **every one contradicted by propagation at the root**, without branching;
- 186 total search nodes and 4,935 forced domain reductions.

The full direction/mask list of the 54 forced alternatives and compact per-pin contradiction summary are saved. Running the verifier with --full additionally emits every individual before/after domain restriction and final contradictory pair (about 0.8 MB). The proof uses actual normal cells of the given integer geometry, not arbitrary invented angular sets or a sampled numerical optimizer. Since both directions of every critical edge were exhaustively tested, the direction and mask are unique in any global six-mask assignment.

## 3. Consequence for all weights in the seven-smallest-mass region

Suppose the seven lightest cluster masses sum to at least 3/14 and a common-normal template claims strict improvement below 3/14 on every pair. For each of the 54 critical pairs an ordinary disk always costs at least seven whole clusters, hence cannot serve at that threshold. A tangent choice including seven or more whole clusters also cannot serve. As a critical pair needs at least six whole clusters even with its best independent tangent, it must use exactly a six-mask, and the normal assignment must satisfy all critical edge constraints of section 2.

The unique masks M_e thus equal the original tangent construction's six-label masks for the corresponding HEADS arcs. Take the original integer B coefficients (nonnegative, sum84). Exact incidence counting of the newly forced masks gives load18 at every one of the 28 labels. Therefore their weighted-average mass, for **any** w summing to one, equals

    (1/84) sum_e B_e w(M_e) = (18/84) sum_i w_i = 3/14.

So not all these critical masks can have mass strictly below 3/14, contradiction. The stated radius 1/196 is immediate from the seven-smallest criterion. At uniform weights the previously proved physical tangent-cluster construction attains 3/14.

This argument uses the strict threshold to exclude seven-label alternatives even when their mass is exactly 3/14. It proves a resistance region for arbitrary common normals, not a claim that every possible weight or partial-disk geometry has the same optimum. All finite cluster replication errors vanish in the limiting whole-cluster objective as in the preceding certificate.
