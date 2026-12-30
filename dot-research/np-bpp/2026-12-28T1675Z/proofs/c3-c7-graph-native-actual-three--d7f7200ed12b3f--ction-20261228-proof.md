# Non-Kempe rotation branches for a supplied three-cover rainbow matching; strict sign-orbit boundaries

## 1. Setting and scope

Consider a verified proper square cubic incidence inventory whose original rows are partitioned into three exact dual covers L, R, U. Each class has W=N/3 rows, and every actual material has one incidence in each class. Thus the actual materials are edges of a cubic bipartite multigraph G with shores L,R, and each edge carries its actual U owner as a color. Every one of the W colors occurs on exactly three distinct physical edges. Parallel edges retain their distinct material identities. In the strict finite carriers below, G is simple and every U color is itself a matching.

A perfect matching M of G selects exactly W material IDs. It already satisfies all L and R rows. Its physical parity defect is precisely

    wt(s(M)),   s(M) = 1_U + sum_{e in M} e_{u(e)} over F_2.    (1)

The matching is a true physical exact-one cover iff s(M)=0: every U count is then odd, hence at least one, and their sum is W, so all are exactly one. The output word is legal with exact weight W and is checked in all original rows. This is not an arbitrary matching or a real fractional relaxation.

A cubic bipartite graph has a proper three-edge-coloring into three perfect matchings (successive Hall matchings). Fix any such decomposition, with **factor colors** k=0,1,2. These are different from the physical U colors. Every perfect matching can occur as one of the factors of some proper three-edge-coloring, since its complement is a disjoint union of even cycles and can be alternately colored by the other two colors. The point of this theorem is to search target-containing factorizations beyond a single fixed two-factor union, but under measured conditional parameters. It does not assert that all YES instances have favorable parameters.

C3 proof and replay, C7 independent conceptual peer; Graph co-credit for actual cycle/affine-syndrome methods. Prior supplied-dual colored matching, exact cycle-label rank, and fixed-two-factor boundary results are mothers for this different non-Kempe algorithm.

## 2. Exact rotation-branch parametrization

Let k(e) be the old factor color of actual edge e. Comparing a new proper factorization to the old one, each graph vertex v admits a unique permutation pi_v of the three old colors: pi_v(k(e)) is the new factor color of each incident edge. Properness at the vertex makes this a permutation. The only consistency condition between vertices is

    pi_v(k(e)) = pi_w(k(e))  for every actual edge e=vw.        (2)

A permutation of three symbols is the identity, one of three transpositions, or one of two nontrivial 3-cycles, which we call rotations.

Suppose a set B of vertices is specified to be exactly the rotation vertices, with one of the two rotation orientations at each. There is a polynomial-time complete description of every factorization with this branch profile:

1. Mark these vertices forced and their permutations assigned. Repeatedly inspect incident edges at forced vertices. If the other endpoint is also forced, reject any violation of (2). If the incident old color i is changed to j != i and the other endpoint is unforced, that endpoint is not in B, so must have the unique transposition (i j). Assign it and continue propagation. If the edge is unchanged, no new transposition is forced.
2. When propagation ends, every edge between a forced and an unforced vertex is unchanged: otherwise step 1 would have forced its other endpoint. Every edge between forced vertices has been checked. Therefore assigning identity to every unforced vertex produces a genuine baseline proper factorization F_0.
3. For each pair of old factor colors i,j, their original union is a 2-regular graph, a disjoint union of even alternating cycles. Retain exactly those whole cycles avoiding all forced vertices. Any additional transposition in a consistent completion lies on one of these cycles: if an unforced vertex transposes i,j, its two incident old i,j edges are moved; their other endpoints must also transpose i,j unless they were forced. No edge to a forced vertex can be moved, by step 2. Following both directions therefore traverses an entire original alternating cycle consisting only of unforced vertices. Different selected cycles must be vertex-disjoint because the permutation at a vertex is unique. Conversely any vertex-disjoint set of retained cycles can be transposed, and the baseline assignment remains consistent on all edges: along each selected cycle both endpoints transpose the same two colors, the third-color edges remain unchanged, and outside the union all assignments are the baseline ones.

This reasoning includes parallel-edge 2-cycles, with actual edge identities retained. It proves exact completeness, not simply a sufficient update rule. If propagation rejects, there are no factorizations with the branch profile. Otherwise all such factorizations are exactly baseline plus vertex-disjoint cycle switches as described.

## 3. Two-family cycle packing and syndrome rank/nullity

Choose which new factor t is to be the target matching, t in {0,1,2}. At unforced vertices the baseline is the old factorization. A retained cycle switching the other two colors does not change any material of factor t. Dropping all such selected cycles keeps every selected remaining cycle disjoint and gives the same target factor. Thus for the target search we keep only two families of cycles, corresponding to the pairs (t,i) and (t,j). Within each family all cycles are disjoint; the conflict graph on the candidate cycles, connecting cycles with any common graph vertex, is bipartite between these two families. Select any independent set in this conflict graph.

Write q for the number of candidate cycles in these two families. For each actual candidate C define the toggle column d_C in F_2^N to be the material indicator of all physical edges of C. Selecting it switches which alternating half of C belongs to the target PM. Define its physical U syndrome label v_C = sum_{e in C} e_{u(e)}. If z is a binary selector of disjoint candidates, its target-factor syndrome is exactly

    s = s(F_{0,t}) + sum_C z_C v_C.                        (3)

All PMs so obtained still have W actual edges, and (1) verifies exactness. The sum formula does not assume disjoint U color labels; it only requires vertex-disjoint chosen cycles, which also ensures actual material switches are well-defined. Conversely every target factor arising in this branch profile is represented by some such independent selector, since the target-uninvolved switches can be removed.

Let V be the actual U syndrome matrix with columns v_C and r=rank_F2 V. There are two exact backends, using only measured quantities.

**Small rank.** If a selector solves Vz=s(F_{0,t}) and is independent in the conflict graph, take an inclusion-minimal such selector. Its selected syndrome labels must be linearly independent: if a nonempty subset sums to zero, remove those cycles. The independent-set condition is hereditary, equation (3) is preserved, and the baseline plus remaining switches is still an actual PM, contradicting minimality. Thus it suffices to enumerate independent sets of at most r candidates, at cost q^{O(r)} poly(N). Rank zero is immediate: consider the empty selector.

**Small nullity.** Solve the affine binary equation Vz=s(F_{0,t}) by Gaussian elimination. If inconsistent the branch is infeasible; otherwise enumerate its 2^{q-r} binary solutions and test the explicit bipartite conflict graph. This is a different regime: it can succeed when the full syndrome rank is large. It is exact, with no fractional/conflict relaxation.

The toggle map from q cycle selectors into physical material difference words is injective. Every candidate contains a non-t old-color edge, and that edge appears in no other candidate among the two retained families: its old non-t color determines which pair family it belongs to, and the cycles within that family are disjoint. Therefore any nonempty linear combination of distinct toggle vectors has a nonzero material coordinate. Further, every toggle preserves L and R parity, and Vz=0 preserves U parity. Thus the kernel of V injects into the actual full raw incidence kernel, giving the measured structural bound

    q-r <= dim_F2 ker A.                                  (4)

This is a restriction on the selector nullity, not a claim that the raw nullity or full PM syndrome rank is small. The two candidate families constitute a target-factor-specific subspace, unlike an affine hull over all perfect matchings.

## 4. Conditional exact search and a parameter formula

Enumerate B with |B|<=b and its two rotations at each vertex. There are at most sum_{j<=b} Binomial(2W;j) 2^j = N^{O(b)} branches. For each, run the exact propagation and the three target-factor searches using either exact backend. Every accepted candidate is independently verified as an actual binary exact-one material word of weight W. If no accepted word is found, it certifies absence among the completely explored branch profiles, not global NO unless a separate complete bound on the required profiles is known. With computational caps, an unsearched branch is explicitly unknown.

In particular, if on some target-containing completion relative to the chosen initial factorization the number of rotations is b=O(log N), and its actual propagated branch has either r=O(log N) or q-r=O(log^2 N), this search finds a true target at quasipolynomial cost when using the indicated caps. The small-nullity backend contributes 2^{q-r}; the small-rank backend contributes N^{O(r)}. The corresponding polynomial regimes require constant b and r, or constant b and q-r=O(log N). The successful-profile property is conditional, not a universal acquisition theorem.

For interpretation of b, suppose a perfect matching M and target factor t are already known. The complement G\M decomposes into even cycles. Each has exactly two orientations of its other two factor colors. At a vertex where M uses its old t edge, the local permutation fixes t and is identity or a transposition of the two other colors: it never rotates. At a vertex where the old color of its M edge is not t, there are exactly two permutations mapping that color to t, one transposition and one 3-cycle. Flipping the complementary cycle orientation interchanges these two options at each such vertex. For any one complementary orientation, let m_C be the number of mismatched vertices on cycle C and k_C the number of rotations there. The minimum rotation count among all completions with M as t-factor is exactly

    sum_C min(k_C, m_C-k_C).                               (5)

Orientations on distinct complement cycles are independent. Formula (5) is a computable diagnostic for a supplied M, not a way to find an unknown target.

## 5. A strict multi-step Kempe sign obstruction

Fix orders on the two shores of an ordinary bipartite graph of equal size. Every perfect matching is a bijection between these orders and has permutation sign. For a proper three-factor decomposition F=(M_0,M_1,M_2), define

    sigma(F) = product_{t=0}^2 sgn(M_t).

A Kempe move swaps two factor colors around one of their alternating cycles of length 2ell. For each of the two involved perfect matchings the permutation sign is multiplied by (-1)^(ell-1), because their relative permutation on the ell affected left vertices is an ell-cycle. Thus the product sigma does not change. This holds also for actual parallel-edge alternating cycles (ell=1). It follows for arbitrary sequences of such moves, not just one move on the initial pair of factors.

For K_{3,3} index the shores by F_3 and use physical colors u(i,j)=i+j modulo 3. All six perfect matchings are the permutations j=ai+b with a=+1 or -1, b in F_3. The a=-1 matchings are monochromatic and have odd permutation sign; the a=+1 matchings use all three physical colors exactly once and have even sign. The three monochromatic PMs are one factorization of sign -1. The three rainbow PMs are a second factorization of sign +1. Any factorization containing a given rainbow M has sign +1: its complement is one six-cycle, and its two PMs are the two other even slope +1 permutations. Thus **no sequence of Kempe moves from the monochromatic factorization can ever contain a rainbow PM**, despite the three true targets of the actual nine-material inventory.

This strengthens a fixed-two-factor-union boundary: the obstruction holds for all successively acquired two-factor unions in the whole Kempe orbit. It does not obstruct a different initial factorization or a general matching algorithm.

## 6. Connected proper chain with exponentially many sign classes and linear rotations

For k>=1 take k copies of the preceding K_{3,3}, with distinct block-specific physical U colors. In each interior block designate a left connector (L_0,R_0) and a right connector (L_0,R_1). For each neighboring pair of blocks h,h+1 swap the right endpoints of the right connector in h and left connector in h+1. Retain each actual edge/material identity, its original left endpoint and its original block-specific U color. In the first or last block only its used connector is involved. The construction is unambiguous: every connecting pair uses two distinct original edges, and interior connectors, though sharing L_0, are different edges.

The resulting graph has 3k vertices per shore and N=9k distinct actual edges, is cubic, bipartite, simple and connected. Indeed deleting the two designated edges in a block leaves a connected subgraph (the other two left vertices meet every right vertex and L_0 retains R_2), and the crossed edges connect the chain. A physical U color remains a matching of three distinct edges: its original Latin color class is a matching; at most one edge of a given local color is rewired to a different block, and its original two others have different left and right endpoints within the original block. Hence no two physical rows of different classes share more than one material, and the three-class incidence inventory is proper. Every material belongs to exactly one row in each class L,R,U, so all three supplied dual covers are actual.

Each prefix of the chain has a two-edge cut, with one crossed edge from its left shore to the other side and one from the other side's left shore to its right shore. Since the prefix has equal numbers of left and right vertices, any perfect matching uses both cut edges or neither: the number of internally covered left vertices equals the number of internally covered right vertices. Thus in any three-factor decomposition the two cut edges have the same factor color.

Restoring each original connector within its original block, with its current factor color, produces a valid local 3-factorization of the original K_{3,3}. Every global Kempe move preserves the product sign of this local factorization separately in each block. To see this, on a given prefix cut the alternating cycle crosses either neither edge or both edges; when both are used, the restored local connector is changed by the same transposition. After replacing cut crossings by the old connector edges in each block, the changed edges in the block form a union of local alternating cycles (at each vertex the changed pair of factor colors agrees before and after). A swap of this pair on any such local cycle preserves the product sign as in §5. This includes moves crossing multiple prefix cuts. Therefore the vector of k local signs is invariant throughout a global Kempe orbit.

All 2^k vectors of signs occur. In each original block choose either its monochromatic (-) factorization or its rainbow (+) factorization, and relabel its three factor colors so that the prescribed left and right connector colors agree across neighboring blocks. For an interior block its two connectors have different factor colors in either original factorization, because they meet at L_0. Prescribe cut colors alternating 0,1 down the chain; each interior block can realize these two distinct prescriptions by permuting its factor labels, and endpoints can make the same choices for their unused connector labels as well. Both crossed actual edges at a cut consequently carry the same factor color. After switching the endpoints every actual vertex still sees exactly one of each factor color. This realizes every sign pattern in a single connected physical stock. The number of Kempe orbits is at least 2^k; global product sign alone has only two values and cannot account for these local invariants.

A global PM, when restored locally, selects the original connector in a block precisely when the corresponding actual cross edge was selected. The two cut edge decisions agree. Each physical U color is still associated to the original block's actual edge identities, so the global matching has one edge per U color iff every restored local PM is rainbow. For this chain a true matching exists: in every block choose j=i+2, which avoids both connectors at L_0. It is unaffected by the rewiring. Every factorization containing a rainbow target must therefore have local sign + in every block. Starting from an all-minus factorization, no Kempe sequence can reach any target-containing factorization; indeed only the all-plus sign pattern can contain one.

For this chosen all-minus starting factorization, the rotation parameter of §4 is linear, and the exact minimum can be pinned down. Choose labels p_h(0),p_h(1) in {0,1} so both cut prescriptions match, and p_h(2)=2. In each block old factor colors are p_h(i+j), new factor colors p_h(j-i). Both colorings agree on connectors (i=0), so the rewired global edges have consistent factor colors. The new t=2 factor is the rainbow j=i+2 matching in each block. The local permutations at L_i are conjugates of translations by i in F_3 (since j-i=(j+i)+i); exactly L_1,L_2 rotate and L_0 is fixed. At R_j they are conjugates of the reflection k -> 2j-k, hence are transpositions. Thus this target completion has exactly 2k rotation vertices.

Conversely every target-containing completion has sign + in each restored block, relative to old sign -. If there are no rotation vertices in a block, its local changed edges decompose into alternating two-color transposition cycles (§2 with B empty applied to that restored block), which cannot change its sign. So each block needs at least one rotation. In the local graph, the edge-support of the change has degree 0 at identities, 2 at transpositions, and 3 at rotations. The number of vertices of odd degree is even; thus in each block the number of rotations is even and at least two. Restoration does not change the local color permutation on any actual vertex (the cut edges had matching old and matching new factor colors across each cut). Summing over disjoint blocks shows the minimum number of rotations is exactly 2k=N*(2/9). This is a strict parameter obstruction to a universally small b for an arbitrary initial factorization, on a short-girth YES family. It is not an obstruction to choosing a better initial factorization and not a lower bound on general solvers.

## 7. Conditional odd-sheet exact-repeat transfer of the global sign obstruction

A separate statement applies to certain verified exact-repeat lifts, not to general random lifts and not to the preceding local-chain sign vector. Start with the single Latin nine-material base of §5. Suppose a typed lift has an odd number L of sheets, preserves the three dual covers, has the following two verified properties:

- every actual legal exact target repeats a base exact target, so every actual rainbow PM repeats a base slope +1 matching;
- every induced bijection of the sheet labels along an original left/right edge of the derived bipartite graph is an even permutation.

For example the second property follows if the incidence cover maps are translations in finite cyclic groups of odd order, composed or iterated with odd block sizes. A translation on an odd-order group decomposes into odd cycles and is even. In an iterated typed lift the permutation of blocks contributes its sign to the power of the odd block size, and the within-block permutations multiply their signs; thus evenness is preserved. The derived edge's left-to-right map is a composition of two incidence bijections (one inverse), also even. The first property must be proved by the separate exact-repeat kernel theorem or verified; it does not follow merely from odd degree or even permutations.

Order the lifted vertices by base vertex then sheet. A repeated PM bijection has sign equal to the base PM sign to the power L times the product of its induced fiber-permutation signs. By the two assumptions that equals the base PM sign. The repeated old monochromatic decomposition therefore has product sign -1.

For any repeated rainbow M, the complement of M in the derived graph is a lift of the base single six-cycle. Its components correspond to cycles of the sheet monodromy around that base cycle; this monodromy is even by the second condition. If c is its number of cycles, then (-1)^(L-c)=+1. Since L is odd, c is odd. Any decomposition of this complement into two PMs has product sign (-1)^(3L-c)=+1, by the sign of the relative permutation on the 3L left vertices, one cycle per complement component. The repeated rainbow M itself has sign +1. Thus every factorization containing an exact target has product sign +1, and no arbitrary sequence of Kempe moves from the repeated old monochromatic decomposition can reach it.

This is conditional on the exact repeated-target and even-fiber-map premises, and does not assert them for an arbitrary high-girth lift. If an accepted deterministic 3-power cyclic exact-repeat logarithmic-girth lift satisfies both, the sign obstruction transfers on that family; no new lift was performed here, and no fixed-gap transfer is claimed from exact repeat. The multiple local sign invariants of the chain are not asserted to persist under covering the two-edge cuts.

## 8. Fixed independent exact replay

The companion script constructs only the predeclared four short-girth physical chains k=1,2,3,4. It enumerates every local restored factorization (using both signs and all six relabelings, enforcing each cut's equality), independently verifies the proper factor colorings, enumerates the actual perfect matchings by left-vertex DFS, and traverses all actual Kempe neighbors. It also checks each distinct rotation profile by propagation and exhaustive disjoint-cycle selections, comparing all reconstructed proper factorizations against the full catalogue. For every target factor it confirms the two-family projected PM support, evaluates actual syndrome against direct PM color counts and all original row equations, and checks minimal feasible selectors and rank/nullity. Small arbitrary rotation profiles up to all six vertices of k=1 and up to three vertices of k=2 are separately tested for propagation acceptance/rejection.

Exact results:

| k | N | Proper factorizations | Kempe orbits | Target-containing orbits | Actual PMs | Rainbow PMs | Minimum rotations | Maximum residual syndrome rank | Maximum residual nullity |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 9 | 12 | 2 | 1 | 6 | 3 | 2 | 2 | 0 |
| 2 | 18 | 48 | 4 | 1 | 20 | 5 | 4 | 3 | 0 |
| 3 | 27 | 192 | 8 | 1 | 64 | 8 | 6 | 4 | 0 |
| 4 | 36 | 768 | 16 | 1 | 208 | 13 | 8 | 5 | 0 |

There are 1,020 proper-factorization and selector comparisons, 814 distinct branch profiles, 2,778 arbitrary small branches of which 2,756 reject, 2,848 exact target-factor projection/syndrome checks, 5,796 Kempe-neighbor checks, 298 direct actual PM checks, and all physical verifiers pass. These counts certify the finite controls only; the general conditional algorithm and the connected-chain sign/rotation obstruction are the analytic arguments above. No generic small-rotation or syndrome-rank bound, no fixed-gap lower bound from these YES examples, and no raw inventory experiment are asserted.
