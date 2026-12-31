# Independent-cut positroids glue through the actual boundary matching family; exact nonbipartite obstructions to least gluing

**General theorem.** Ordinary circular B5 with true physical matching pairs, no self reach and no old transit. Let F be any witness of an unrestricted demand H. Let Delta(F) be its even boundary matching family: S belongs iff the graph induced on all hidden physical poles together with just the specified old labels S has a perfect matching. For each independent old label set A in H, not necessarily a full color class, let B=O minus A and H_A be the bipartite cut graph consisting of exactly the H edges across A,B. There is an actual bipartite physical subnetwork of F, using at most its paid pairs, whose path positroid P_A has reference base A and fundamental graph H_A. For every balanced old subset S with |S intersect A|=|S intersect B|,
  S in Delta(F) iff A symmetric-difference S in P_A.
Thus the canonical least completion L(H_A) supplies forced actual boundary matching sets for all original F. Positroid completions for different independent cuts must agree on every S balanced in both cuts.

**Negative results.** We give an actual nonbipartite n=6 witness for H where the canonical least completions of two incomparable independent cuts disagree on a balanced S, and an actual nonbipartite n=8 H where even propagating all independent-cut forced supports by cyclic-rank hull is insufficient to give a positroid on every cut. On the latter H the resulting finite partial signature has at least two incompatible minimal repairs within the class of all-independent-cut-positroid-compatible signatures. These repairs are not claimed to be actual matching signatures, nor is the existence of a globally least physically realizable full matching family disproved. This provides genuine boundaries of the independent-cut gluing route.

## 1. Independent-cut reconstruction and exact common matching interpretation

For any used hidden literal state p in a productive path from an old A source to a B sink, its opposite state cannot also be reachable from an old A source. Otherwise concatenate a prefix reaching p with the complement-reversal of a prefix from a'∈A to the opposite state, producing forbidden aa' (including self if equal). This uses the exact physical mate reversal of comparisons; never treat the physical matching edge alone or an old endpoint as transit.

Retain precisely all comparison edges on some productive A-to-B literal walk (or its reverse-mate copy), and their hidden matching pairs. Because each retained physical pair can appear in only one forward state when reached from A, color that pole as output and its mate input. Every retained comparison runs from an output (or an old A source) to an input (or old B sink). Thus, as in the earlier canonical least dimension-paid theorem, the retained physical system is a genuinely bipartite directed network. Its paths from A to B are exactly those originally available from A to B. In particular it preserves the complete existence relation for disjoint families of such paths, since every path in any such original family was included. No originally present A–A or B–B reach can be added; the latter become impossible in this restricted geometry. Isolated old labels correspond to loops/coloops in its positroid and may be dealt with by boundary leaves.

Converting the retained split poles into a plabic graph with boundary legs gives a positroid P_A; the perfect orientation source set is A. The usual path characterization (Postnikov, *Total positivity, Grassmannians, and networks*, Proposition 11.7, Lemma 11.10; https://math.mit.edu/~apost/papers/tpgrass.pdf) says A symmetric-difference S is a basis exactly when there is a disjoint directed path family matching S∩A to S∩B. The pair support is exactly H_A.

Now take a perfect matching on the original hidden physical poles plus specified balanced S. Its symmetric difference with the baseline hidden matching decomposes into alternating cycles and paths, each path joining two distinct old vertices of S, with all paths physically vertex-disjoint. Every such path implies an old H edge. Since S has equal numbers from A and B and A is independent, every A endpoint must be paired to B and all B endpoints are used that way. Orient these paths from A into B; they are exactly allowed directed paths in the retained network. Conversely any disjoint directed path family from A into B in that retained network gives the physical alternating paths whose flips match all hidden poles and S in the original graph; all other matching edges remain unchanged. This proves the displayed equivalence, including cyclic SCCs and arbitrary connectedness. The matching interpretation agrees across different cuts since the left side is independent of A.

The earlier least-completion theorem gives L(H_A)⊆P_A. Thus define the universal forced family
  U_0(H) = union over independent A of {balanced S : A symmetric-difference S is a basis of L(H_A)}.
Any true physical Delta(F) contains this family. For bipartite H, taking a full bipartition class A shows this family coincides with the least completion's full old matching family, since it is attained by the previously constructed L(H) witness and no physical matching can match unequal counts across H's full bipartition.

## 2. Actual n=6 incompatible least cuts in nonbipartite H

Use cyclic old labels 0,...,5 and demands
  04,05,12,13,14,15,23,24.
This H contains the triangle 123. An explicit actual physical realization is obtained by placing chord demands
  04,12,13,14,15,24
in that order of strand IDs 0..5. Their crossings are (0,4),(2,5), both with sign choice 0; the sign convention and split-port construction are specified in replay.js using actual literal arcs and actual rotation. Each uncrossed chord receives a hidden pair; each crossing a split-pole matching pair. The actual 4-pair plane witness has exactly the displayed H and no self. The supplied cyclic crossing rotations verify Euler and the literal reach matrix independently; no assumption that a chord crossing itself is simply an implicit old wire.

Take independent A={3,4,5}, C={0,1}, incomparable. Let S={0,1,4,5}. Both cuts balance S. The canonical L(H_A) contains J=A symmetric-difference S={0,1,3}, e.g. its cyclic rank/necklace calculation in replay; rank-3 necklace labels are
  013,123,235,345,145,015.
Therefore S is forced in every original physical witness. But the C-cut H_C has both {4,5} adjacent to both sources 0,1. The contiguous interval {4,5} has canonical least rank one, because the cut rectangle cover is that single complete rectangle. Hence C symmetric-difference S={4,5} is not a basis of L(H_C). Every actual witness must realize a strictly larger C-cut positroid. The two individually valid least completions cannot be simultaneously chosen. This example is analogous to, but distinct from, the earlier n6 failure of elementary minor functoriality: the original H is nonbipartite, and the two independent sets are incomparable.

## 3. Natural closure stronger than union of least cuts

One might hope U_0(V) automatically glues all cut positivities, or that a finite rank-hull closure would do so.

For every independent cut A, combine the forced S balanced in A with L(H_A). Let r^-(J) be the maximum over their corresponding basis labels T of |T∩J|, for each cyclic interval J. These are lower bounds on ranks of P_A, always including all canonical least ranks. Every k-set T satisfying
  |T∩J|≤r^-(J) for all cyclic intervals J
is in every actual P_A by the cyclic Schubert characterization of positroid bases (Postnikov Theorem17.2, and its standard basis/Grassmann necklace consequence). Thus its balanced old set A symmetric-difference T is forced in all physical Delta(F). Add these to the current global family and iterate to a fixed point U_1(H). This propagation is sound even if the partially specified interval table is not itself a matroid: we never assume it is exact. In each cut the resulting restricted family is contained in all valid positroid completions for that cut.

Native exhaustive control on the 55, 553, 7,195 circular local-crossing-positive supports at n=4,5,6 found that U_0 was already closed under this propagation, with no contradiction. That observation does not continue to all true geometries.

## 4. Actual n=8: even cyclic-rank-hull closure fails to be a compatible collection of positroids

The true physical H on old cyclic 0..7 has demands
  01,02,12,16,17,24,26,27,34,36,37,45,46,56,67.
An actual 11-pair realization is provided by signed chord strands
  01,02,12,16,24,27,34,37,45,46,56,67
in that order. Crossing strand ID pairs are (1,3),(3,5),(3,7),(4,7), signs (1,0,0,0). The order of crossings along strand 3 is [0,1,2], along strand 7 [3,2]; the full array is in replay. Verify the actual rotations/physical split matching pairs, Euler, outer cycle and complete old-to-old reach including zero diagonal. Thus this is a feasible geometric stock, not just local closure.

The union U_0 of all canonical least independent-cut signatures is not yet rank-hull closed. Iteration as in Section3 adds exactly two boundary sets:
- S=234567, from independent reference A=235 with candidate basis 467;
- S=012567, from independent reference A=057 with candidate basis 126.
No more changes occur. Both added sets are genuine physical PM sets in the explicit witness, as required.

Now restrict U_1 to the independent cut C={2,3}. Its forced rank-two bases, as integer label masks and in decoded form, are exactly
  9,10,12,17,18,20,24,65,66,68,72,129,130,132,136,144
  = 03,13,23,04,14,24,34,06,16,26,36,07,17,27,37,47.
In particular 47 is present, but 46 and 67 are absent. Each of labels 4,6,7 is a nonloop (each exchanges with some other label), so this is impossible for a rank-two matroid: the two missing pairs would make 4 parallel to 6 and 6 parallel to 7, but 47 is a basis. Equivalently its interval prefix-max ideals give attempted necklace masks
  [9,10,12,24,144,65,65,129],
and the required local successor property fails at starting label 4 (I_4={4,7}, I_5={0,6}, losing 7 as well as 4). The union/rank hull is therefore not itself a positroid on each independent cut, despite being contained in actual valid cuts.

The particular forced basis 47 is traced to independent A={0,4,7}: boundary S=2347 gives basis J={0,2,3} of L(H_A) (necklace masks [7,22,28,25,81,97,193,133]). Every true F must have this original S feasible, so the C-cut failure requires adding at least one of the missing basis choices:
  46 corresponds to S_1=2346;
  67 corresponds to S_2=2367.

### No canonical least repair at the level of cut-positroid compatibility alone

Consider the class of even old-subset families containing U_1, requiring the pair support H, and requiring that for every independent A its balanced restriction, twisted by A, be exactly the bases of an ordinary positroid. We do NOT impose here the matching delta-matroid axiom or full physical realizability. This abstract class is a necessary relaxation; it contains true physical matching families.

Both families U_1 union {2346} and U_1 union {2367} belong to this class. Native replay independently computes all cyclic prefix-rank maxima, greedy bases, the complete Grassmann necklace condition, and all interval-allowed bases for each of the 26 independent cuts. Every check passes for each family. Both additions are in the actual physical witness's matching family. Neither family contains the other's added set.

No least member of this relaxed class can exist: it would have to be contained in their intersection U_1 yet contain U_1; the C-cut rank-two parallel contradiction rules that out. This is a nontrivial obstruction to reducing the general nonbipartite problem to one canonical collection of least positroid cuts, even after sound propagation by cyclic ranks.

Neither repaired partial support is asserted to be a physically realizable full matching family. Indeed as full even-subset lists they both fail the ordinary matching delta-matroid strong symmetric exchange axiom (explicit checks included). Thus the result does not yet rule out a canonical least full physically realizable Delta(F); that stronger question remains open. The tested real witness has both 2346 and 2367, in agreement with all stronger constraints.

## 5. Scope and replay

The exact native replay constructs the two actual physical networks using independent rotation and literal reach checks, enumerates every even subset's integral PM existence on their hidden poles and selected old endpoints, verifies the n6 canonical cut ranks and the n8 forced hull trace, then verifies both all-cut-positroid repairs by exact necklace/interval support. No reliance on a numerical near-zero Pfaffian or abstract planarity claim. Optional small mode repeats the union/rank-hull controls for the 7,803 local-crossing-positive supports at n=4..6. The elementary crossing-support rule is weaker than full physical feasibility in general; those finite controls are not a classification of true H.

This work concerns general nonbipartite B5 and makes a precise distinction among individually canonical least cuts, all-cut consistency, matching delta-matroid consistency and actual no-self physical realization. The last two are necessary extra structure for any legitimate full reconstruction.
