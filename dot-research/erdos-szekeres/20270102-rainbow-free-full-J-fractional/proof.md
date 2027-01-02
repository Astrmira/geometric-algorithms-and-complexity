# Two-color common-interval inflation, weighted overlap superadditivity, and full rainbow-free J count

## 1. Precise new results

Work with an actual stage-injective zero-sum score stock. Write K for the number of genuine critical arc triples satisfying the three scalar overlap inequalities lower≤upper, without the coordinate-sum or actual-witness requirements. For one fixed missing role r with nonnegative weights w, define K_r(P,w) by replacing the missing-role longest-chain length with its maximum weight in each overlap-compatible opposite-pair rectangle; the opposite banks remain the true unweighted banks. In role-0 coordinates (a,c,d), with g=(C,D),h=(E,A), the pair is compatible iff D≤E, and the missing-role overlap rectangle is a≥A,c≤C. Thus

    K_0(P,w)=Σ_{g,h:D≤E} H_w^P(A,C),

where H_w is the weighted longest ordinary-0 chain in the indicated rectangle. This does not require a physical plane cut for an individual pair lattice corner.

**Two-color common-interval join theorem.** Partition P into nonempty blocks B_1,…,B_m whose scalar coordinate ranges are disjoint across blocks in all three coordinates. Suppose no cross-block pair is ordinary in role r, and that the blocks are ordered in the corresponding uniform F_r direction. Equivalently, after rotating r=0, every a in an earlier block is smaller than every a in a later block, and every c in an earlier block is larger than every c in a later block; the d ranges are also disjoint but their block order may be any permutation. Then for every nonnegative real weight vector on the **single missing role r**

    K_r(P,w) ≥ Σ_i K_r(B_i,w|B_i).                        (1)

The internal blocks are arbitrary. Cross-block ordinary colors can vary between the two supplying roles according to their d-order. We do not assume their individual supplies are disjoint block banks. If P is rainbow-free, the earlier overlap theorem implies K_r=J_r=V_r even with these weights (see §5 below), so (1) becomes true J/V superadditivity in the missing cross-color role. In an arbitrary stock with internal rainbow triangles we assert (1) for K, not its extension to J or V.

**Rainbow-free closure.** Every actual rainbow-free stock satisfies the genuine physical V and double-witness J unit inequalities, V=J≥|P|. It also has a fractional ordinary-chain cover in the actual J pair buckets for every chosen missing role (hence also V), and all the corresponding one-role weighted inequalities. This uses the proved two-color and monochromatic join theorems and the precise known type-A inversion-set decomposition result in §6. An integer J cover for unrestricted rainbow-free stocks is not proved here. General stocks with rainbow triangles remain open.

## 2. Two-bank ordinal tile injection with local full or truncated populations

Fix the block layout above in rotated coordinates r=0. In each block j choose arbitrary populations U_j,W_j (possibly empty) to supply role 1=(c,d) and role 2=(d,a), respectively; they need not coincide. Let G_j,H_j be their genuine critical banks, m_j=|G_j| and n_j=|H_j|, their corresponding ordinary maximum chain lengths. Let G,H be the genuine banks on the unions of the U_j and of the W_j respectively. Write T_j for the number of compatible local pairs (g,h)∈G_j×H_j with D_g≤E_h, regardless of whether a missing-role local rectangle is empty.

Between distinct blocks the same ordinary supplying-role relation holds for all cross roots, regardless of chosen populations. It defines the two macro posets on block indices; each is transitive by the uniform ordering of both of its coordinates. Every two distinct blocks are comparable in precisely one of these two ordinary relations, since they are F_0-comparable and have disjoint d ranges.

For each block j let p_j be the maximum weight of a macro role-1 chain ending at j, with block weights m_i, and let q_j be the maximum weight of a macro role-2 chain starting at j, with weights n_i. Empty or weight-zero blocks cause no difficulty; choose maximizers, omitting zero-weight blocks if constructing actual chains. For a block with m_j n_j>0 define two integer ordinal intervals

    I_j=[p_j−m_j+1,p_j],  H_j^ord=[q_j−n_j+1,q_j].

Their Cartesian tiles I_j×H_j^ord are pairwise disjoint. Indeed if j precedes k in macro ordinary 1, any maximal-weight chain ending at j can append k, so p_k≥p_j+m_k; the two I intervals are disjoint. If the macro comparison is in ordinary 2, say j precedes k, any maximal-weight chain starting at k can prepend j, so q_j≥q_k+n_j; the two H^ord intervals are disjoint. The reverse orientation cases simply interchange j,k. Every pair of blocks falls into one such case. Blocks of zero m or n have an empty compatible pair family and require no tile.

Sort G by its output D (=d) in increasing order, and H by its input E (=d) in decreasing order; do the same for G_j,H_j locally. These are unique orders because critical banks are partial matchings and all real coordinates injective. The intervals are within global arc-bank sizes: concatenate local maximum chains along their macro comparison chain, giving a global ordinary chain of length p_j or q_j, respectively. More explicitly, consider the k-th smallest output D of G_j. The local role-1 rectangular rank with all inputs and output threshold D is exactly k, by the unit critical table. Choose its maximum chain. A maximal-weight macro chain ending at j supplies a concatenation of ordinary-1 chains of total length p_j−m_j in predecessor blocks, all of whose d-values lie strictly below every d in block j. Concatenating that prefix with the chosen local chain gives a global ordinary-1 chain with every output d≤D, of length p_j−m_j+k. Consequently the global output with that ordinal satisfies

    D_global[p_j−m_j+k] ≤ D_local[k].                    (2)

This is a weak coordinate inequality, valid even when the ordinal is reached at the same endpoint; ordinal disjointness itself is strict. Similarly let E be the l-th largest input of H_j. The local role-2 rank with input threshold E and all outputs is l. Concatenate that local chain with ordinary-2 maximum chains in the macro successor blocks from a maximizing q_j chain, having all d-values strictly larger than block j. Total length q_j−n_j+l has every input d≥E, whence

    E_global[q_j−n_j+l] ≥ E_local[l].                    (3)

It follows that a compatible local pair with ordinal indices k,l (D_local[k]≤E_local[l]) maps to a compatible global pair at the two corresponding tile ordinals: by (2),(3) its D_global≤D_local≤E_local≤E_global. The map is injective within one tile, and all tiles are disjoint. Thus

    # global compatible pairs between G,H ≥ Σ_j T_j.    (4)

This argument allows different local populations for the two supplies, never identifies their individuals, and uses only genuine unweighted bank ordinal thresholds. It does not assert that the mapped pair's geometric rectangle dominates every local root; only its scalar compatibility is needed.

## 3. Fixed missing-role arc in a block: true bank truncation and exact local list bound

Now use the actual full opposite banks G,H of P. A fixed role-0 arc f=(u,v) with both endpoint coordinates in block i is compatible in the overlap-only sense with precisely those pairs satisfying

    C_g≥v, A_h≤u, D_g≤E_h.                               (5)

The subset of G satisfying the input bound C_g≥v is exactly the true G bank on the substock with c≥v. Indeed this restriction keeps the prefix of role-1 input rows; every rectangular rank on that prefix is unchanged by restricting stock to those input points. Its mixed differences remain exactly the kept rows of the full genuine bank, and omitted endpoint-output coordinates have zero retained variation. Alternatively, an arc with its source input in this prefix can have output endpoint only in this retained set because its endpoints are forward-comparable in role 1. The same argument with the prefix of role-2 output columns a≤u proves the exact H filtering. Thus we use genuine banks of these two substocks, not synthetic guessed pairings.

By the F-order block separation, these two substocks respectively consist of all full earlier blocks B_j (j<i), plus B_i∩{c≥v} for G and B_i∩{a≤u} for H; no later block belongs. Apply the tile injection of §2. For earlier blocks use T_j=number of all compatible pairs of their genuine local banks, irrespective of local missing-role rectangle occupancy. For the current block the same genuine row/column filtering holds inside its local banks, so the compatible-pair count of its two truncated suppliers is precisely its local overlap list N_i(f), the number of local pairs satisfying (5). Denote the full overlap list size by N_P(f). We have proved

    N_P(f) ≥ Σ_(j<i)T_j + N_i(f).                        (6)

This holds at every pair of endpoint thresholds within block i, including thresholds at actual equality, and allows empty truncated local populations. In particular no claim of monotone J-list unions is made. The proof of (6) gives a new injective compatible-pair count for the specified f by independent ordinals, not a fixed mapping that must preserve an entire family's root eligibility.

## 4. Weighted missing-role mass, suffix truncation, and superadditivity

Let h_i be the maximum weighted ordinary-0 chain weight within B_i, and set M_i=max_{j≥i} h_j, M_(m+1)=0. An ordinary-0 chain cannot span two different blocks, because their cross pairs are all F_0 comparisons. For any rectangular threshold pair a≥u,c≤v within block i the earlier blocks are excluded, all later blocks are fully eligible, and the global weighted rank is therefore

    H_w^P(u,v)=max(H_i(u,v),M_(i+1)),                    (7)

where H_i is the weighted local rank. At a boundary previous row/column of the block in the input-decreasing/output-increasing prefix table, the current block is excluded and the rank is M_(i+1), consistent with setting the previous local threshold to its empty row or column. Indeed the next prefix-grid coordinate is the extreme of an adjacent later-in-F block, and all those later blocks are entirely eligible at these boundary thresholds; if none, the rank is zero. This handles mixed differences at the outer block boundaries.

Every weighted rectangular chain height table has nonnegative mixed differences on its threshold grid. To verify this for arbitrary real nonnegative weights, take optimal chains in the two crossed rectangles of one elementary grid cell. The coordinatewise larger rectangle (loose) and their intersection (tight) support two ordinary chains obtained by the NE path tail-uncrossing argument of the earlier integer/fractional J transport theorem, preserving the multiset of root occurrences and hence total weight. It also applies to shared roots, empty chains and equal thresholds. Thus H_loose+H_tight≥H_cross1+H_cross2, the nonnegative mixed difference. Define the weighted critical mass at an input/output coordinate pair to be this mixed difference, so weighted H equals its cumulative prefix mass on all thresholds by telescoping; the unit bank is the familiar 0/1 special case. Positive mass at input coordinate a_p and output coordinate c_q requires both newly entering endpoint roots to belong to the resulting rectangle, since otherwise that row or column makes no rank change. Hence if distinct, a_p<a_q and c_p<c_q: the endpoint arc is ordinary-forward, and otherwise it is a loop. In particular no positive mass between different F-separated blocks is possible.

By (7) the full mass at input/output coordinates within block i is exactly the local mixed difference of

    Htilde_i(u,v)=(H_i(u,v)−M_(i+1))_+.                  (8)

Subtracting or adding a constant at the four grid entries does not affect their mixed difference; the empty local rows/columns in this truncated table have value zero. This truncated table has nonnegative mixed differences because they are the full weighted masses just identified. Its cumulative mixed-difference mass over the entire block equals

    δ_i=(h_i−M_(i+1))_+=M_i−M_(i+1).

Thus the full weighted critical mass is supported in the blocks with these local truncated masses. We do not assume they are a subset of the local untruncated critical bank (they need not be). Denote them by μ_i(f)≥0.

The definition of K_r and telescoping of weighted critical masses give

    K_0(P,w) = Σ_i Σ_{f in block i} μ_i(f) N_P(f).

By (6) and positivity this is at least

    Σ_i δ_i Σ_(j<i) T_j  +  Σ_i Σ_f μ_i(f) N_i(f).      (9)

For each i exchange the latter pair/f sums: a local compatible opposite pair b=(g,h) counts exactly the mass of f with u_f≥A_h,v_f≤C_g. This is the local truncated rank from (8) evaluated at its overlap rectangle. Denote the local untruncated weighted rank there by L_i(b). The second term of (9) is therefore Σ_i Σ_{b local compatible}(L_i(b)−M_(i+1))_+. For the first term exchange the block sums and telescope δ_i=M_i−M_(i+1), giving Σ_j T_j M_(j+1). Combining yields the explicit lower bound

    K_0(P,w) ≥ Σ_j Σ_{b local compatible} max(M_(j+1),L_j(b))
               ≥ Σ_j Σ_{b local compatible} L_j(b)
                = Σ_j K_0(B_j,w|B_j).                  (10)

The compatible local pairs with empty local rectangle or zero total weight are **included** in T_j and the sums, with L_j(b)=0. Their possible suffix contribution M_(j+1) is legitimate; they have not silently been discarded. All zero block weights, zero truncation masses and ties of heights are covered by this formula. This proves (1) for arbitrary blocks and nonnegative real weights in this fixed missing role.

## 5. Passing from K to actual J and V in rainbow-free stocks

The earlier rainbow-free endpoint theorem applies to any three forward-comparable arcs or loops whose lower corner is coordinatewise below upper. Failure of all target witnesses or all source witnesses would give a rainbow triangle among those three endpoints. Thus in a rainbow-free stock overlap implies actual double witnesses and the coordinate-sum feasibility. This includes each positive weighted missing-role mass arc by the endpoint property in §4. The opposite banks remain genuine unit banks. Expanding the three overlap/witness/physical counts by these masses therefore shows, for every chosen missing role and nonnegative weights,

    K_r(P,w)=J_r(P,w)=V_r(P,w).

The same holds in each actual substock. Consequently (10) proves the asserted weighted J/V join inequality when P is rainbow-free and r is the absent cross ordinary color. It is not extended to J or V on arbitrary blocks with internal rainbow triangles.

## 6. Recursive full rainbow-free closure via known inversion-set structure

In a rainbow-free actual stock the ordinary majority tournament is transitive by the earlier equivalence. Order its n roots by that majority-increasing total order; let α_a,α_c,α_d be their three coordinate-rank permutations in this order. For each index pair i<j exactly one coordinate decreases (the other two increase by majority and zero sum), so the three inversion sets partition all type-A positive roots, namely all index pairs. This is a precise input of the external published inversion-set decomposition theorem, not an analogy.

Reference: Rian Dewji, Ivan Dimitrov, Adam McCabe, Mike Roth, David Wehlau and Jenny Wilson, *Decomposing Inversion Sets of Permutations and Applications to Faces of the Littlewood-Richardson Cone*, Journal of Algebraic Combinatorics 45 (2017), 1173–1216; arXiv:1110.5880, Theorem 1.10, https://arxiv.org/pdf/1110.5880 (PDF pages 4–5 zero-based). We use the theorem's type-A statement as given. Delete identity permutations with empty inversion sets first and restore them afterwards. If just a single nonempty inversion set occurs, it is the complete reverse permutation and all ordinary edges have one role. Otherwise choose a nonempty permutation whose inversion set contains the highest root (1,n). The theorem decomposes all nonempty permutations as simultaneous inflations over a common partition of the index order into intervals: on each quotient block the coordinate value ranges are also disjoint intervals. The reduced quotient is either one reverse permutation and all other identities, or a simple permutation and its complementary reverse-value permutation, with every other quotient identity. The subblocks are again inversion-set partitions on smaller index intervals. (When an input permutation was identity, its restriction and quotient are identities automatically.)

In the first quotient case, all cross-root pairs decrease in the same coordinate and increase in the other two along the majority block order. This is exactly the monochromatic complete ordinary join already proved; its unit J superadditivity applies. In the second quotient case there is a coordinate whose quotient is identity, whereas the other two quotient coordinate ranks are complementary. Each pair of blocks is therefore uniformly ordered in the two coordinates with opposite order and in the third disjoint coordinate range. The ordinary role using the two complementary coordinates is absent on all cross-block pairs; rotate to that missing role and order blocks in its F_r direction. Exactly the two-color common-interval geometry of §1 holds. These are actual subsets of the original score stock with separated coordinate ranges, not newly invented geometric realizations. The unit J inequality (10) applies in that chosen missing role, using rainbow-free equality in §5.

Now induct on the number of roots, allowing the chosen role to change between recursive splits because the unweighted J is the same critical triple count under any rotation. The singleton or empty substock is immediate. Each nontrivial inflation has at least two blocks, each a smaller actual rainbow-free substock. Monochromatic superadditivity or (10) gives J(P)≥Σ_i J(B_i)≥Σ_i|B_i|=|P|. When the simple quotient has all singleton blocks this is still the same valid join step. Thus genuine J≥n and V=J for every rainbow-free actual stock, without assuming its three inversion graphs admit a monochromatic cut.

To strengthen to fractional cover in any fixed missing role, use the earlier exact one-role weighted-to-unit physical expansion by ordinary microchains. Positive integer weights expand each root into a cluster with all internal ordinary edges in that fixed role and all cross-cluster ordinary colors equal to the original ones (strict score comparisons preserved). Rainbow-free is preserved: a triangle within one cluster is monochromatic; if two vertices lie in one cluster and one elsewhere, the two cross edges have the same original color; three distinct clusters inherit original colors. The expanded actual stock has unit J≥its size by the result just proved. The exact weighted physical expansion theorem gives J_r(P,w)≥Σw_p. Rational homogeneity and continuity give all nonnegative real weights, including zeros. The exact weighted/fractional equivalence (block chain-incidence Minkowski sum separation) then yields an actual fractional J cover in every fixed role. This does not give a full integer chain assignment for all rainbow-free stocks.

A necessary consequence: any counterexample to the universal J or V unit inequality must contain an ordinary rainbow triangle, equivalently a directed majority 3-cycle. A counterexample to fractional J cover also must contain one, though that necessity is not asserted for integer-cover failure.

## 7. Reproducibility and boundaries

Native.js verifies actual two-color common-interval inflations with arbitrary internally generated blocks and nonnegative integer weights (including zeros), all supplying bank truncations, all macro ordinal tile disjointness, explicit injectivity and weak coordinate inequalities for every compatible local pair, every local missing-role suffix-truncation rectangle and mixed mass support, the exact global weighted overlap K formula and inequality (10). It explicitly counts local compatible pairs whose missing-role rank is zero and truncated contributions of zero; these are retained. It also recursively builds arbitrary two-color common-interval rainbow-free inflations (inner nodes rotate the missing color) and verifies actual majority rainbow-freeness, unit K=J=V≥n and all three weighted K=J=V≥Σw. The latter is only an additional finite control of the general closure, not the proof of the external inversion-set decomposition.

The frozen controls have 650 arbitrary actual stocks, 1,933 blocks, 4,808 roots with 807 zero weights, 1,836 weighted mass arcs, 14,380 exact truncation/threshold tile checks, 28,760 genuine filtered bank checks, 63,770 distinct compatible ordinal pairs transported, 265 zero local ranks and 1,937 zero truncated contributions, with every weighted overlap bound correct. In addition 250 rainbow-free recursive trees with 1,538 internal nodes, up to 20 roots, all satisfy unit and 750 weighted role checks. Run 'node native.js'. All integer arithmetic is exactly within safe JS range. This native does not reprove the cited published theorem, and no claim of new inversion-set classification is made.

Dependencies: rainbow_free_overlap_J_V_majority_equivalence_final, monochromatic_ordinary_join_weighted_cover_composition_final, J_rook_dominance_integer_fractional_chain_transport_final (weighted mixed-difference uncrossing), and one_role_weighted_unit_expansion_fractional_equivalence_final. The common-interval two-color gluing and rainbow-free count/fractional closure are new consequences here; general J/V above this class and universal rainbow-free integer cover remain open.
