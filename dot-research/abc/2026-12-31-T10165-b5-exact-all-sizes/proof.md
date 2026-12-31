# B5 sharp global Delaunay edge count for every m

**Status:** exact completion of the sharp 14/5 global density theorem in ordinary fixed-circular-order B5 signed plane geometry. In its notation, for every integer m>=3 the maximum number of distinct exact-two neighborhood trace pairs on m arbitrary old ground labels, over actual no-self witnesses and arbitrary selected old center families, is

  F(m) = min{ binom(m,2), floor((14m-20)/5) }.

For m>=5 it is precisely floor((14m-20)/5). Both open and closed conventions attain the same bound using disjoint selected external centers. This is an exact extremal pair COUNT, not a claim about minimum paid pairs for the general fully specified B5 graph.

The preceding sharp density packet proves the general upper including the corrected saturated-triangle transfer in Section 3b. We use its local rank-two physical construction and its disk gluing at two old endpoints. The present addendum proves attainment in all five residue classes, not merely infinitely many multiples of five.

## 1. Variable-length hub

Let L>=2, with ordered ground labels 0,...,L-1, true ground demand graph the path. Put z=floor((L-2)/2). Desired exact D includes all short path-square pairs and the z long intervals [0,3],[2,5],... that are contained in the path. The total is 2L-3+z. We arrange empty ground gaps for later physical petal attachments as follows.

If L=2k+2, leave every even consecutive gap (0,1),(2,3),...,(2k,2k+1) EMPTY, a total r=k+1. Place their side-pair external witnesses, and the k long-interval witnesses, in the final missing-side gap. Within that gap order intervals by decreasing start, longer first for a common start. Any later root index is <= any earlier root index plus one: successive start cohorts differ by at least two, and their maximal interval length is three; within a common cohort the long precedes the side. All odd internal gaps carry, in left-central-right order, the two neighboring distance-two patterns and the actual side pattern (omitting nonexistent endpoint patterns). This is exactly the earlier sharp hub.

If L=2k+3, keep the same k long intervals and leave the k+1 even side gaps empty AS WELL AS the final odd side gap (2k+1,2k+2), so r=k+2. Move the last side pair [2k+1,2k+2] and last distance-two pair [2k,2k+2] into the final missing gap too. In the same decreasing-start order the last-side witness comes first, then the distance-two pair and side pair of start 2k; next come the usual cohorts. For the first comparison the later largest root 2k+2 equals the earlier minimum plus one, and for the second the shorter side's maximum equals its common start plus one. The later cohort starting at 2k-2 has maximal root 2k+1, again permissible, and the unchanged remaining cohorts satisfy the rule already proved. Thus the reverse-one-step port rule continues to hold for ALL such pairs. Every other odd gap places its neighboring short patterns as above. No pair is missing or duplicated: the only distance-two pair whose two consecutive gaps are both made empty is the last pair [2k,2k+2], explicitly relocated.

In either parity, all relocated witnesses lie in the complement of the single path block; all crossing main spokes have adjacent roots by the reverse-one-step rule, and main spokes cross no demanded side. The generalized left-central-right placement and its complete crossing proof were given in Section 5 of the preceding density packet. They apply here identically, since the only used short sectors are present odd gaps with each witness placed once. Hence the same exact rank-two side-ground theorem gives an actual no-self physical disk realization for every L>=5. All chosen seam gaps are genuinely empty of old labels. Distinct center-center demands are free.

For L=2,3,4 the finite hubs are also actually realizable. L=2 uses just the triangle relation on two ground vertices and one center, with its three private matched relays; the ground 0-to-1 side gap is empty. L=3 has ground path and external pairs 01,02,12 in the final gap in order 12,02,01, with both present gaps empty. L=4 has path, all five short pairs and long 03, with 01 and 23 gaps empty. These last two are explicit finite actual comparison/matching networks in the native file under "small", including every terminal and hidden pole, comparison, matching edge, rotation and exact learned relation. Their no-self own-ground restriction is independently replayed. The L=3 network has 6 old labels and 6 paid pairs; L=4 has 10 old and 21 paid pairs. No extrapolation of the m>=5 constructive theorem to small m is needed. L=2 has 3 old and 3 paid. These finite physical bases suffice to extend all residue formulas to their smallest cases.

## 2. Two types of pentagonal petals

A normal petal across empty hub side uv has ground cyclic order v,u,a,b,c, true ground C5. Its selected external-center traces include all ten possible root pairs except uv, for nine. Place short witnesses canonically in the four available gaps, leaving the gap (v,u) empty for the seam. Each distance-two pair has two consecutive gap choices and at most one unavailable. Use left-central-right order as above. The local rank-two theorem proves physical realization and the earlier disk gluing applies.

An extended-arm petal has two empty gaps: (v,u) and (a,b). The sides are nonadjacent along the pentagon, meaning no cyclic distance-two pattern traverses both gaps. Omit both side-pair witnesses uv and ab, but keep all three other side-pair patterns and all five distance-two patterns (eight D edges). Every cyclic distance-two pattern can still be placed in at least one of its two possible consecutive gaps. Use its first gap unless empty, then second gap; order within each nonempty gap left-central-right. Exactly the same spoke/side compatibility proof applies, so this is physically realizable. Its ground graph remains full C5, including both true ground seam sides. The other empty gap (a,b) accepts a second NORMAL pentagonal petal, with its nine new pairs, as a continuation.

Thus relative to one normal petal, the two-petal arm adds three more ground vertices and eight more D pairs (8+9 vs 9). The intermediate seam ab is absent from the selected global D graph; the side is still a true ground demand (duplicated constituent realization is harmless). In the upper theorem this uses one missing D-present chosen diagonal deficit 2/5, explaining why the m congruent 3 extremizer is naturally different.

As in the earlier physical gluing proof, attach all pieces by identifying just the two OLD side endpoints, with separate hidden pairs and distinct external centers. Two neighboring empty hub gaps in the odd L case may share one old terminal. This has no adverse effect: sequentially glue along the remaining exterior arcs of the current disk, with the petal fan inserted adjacent to the shared gap in the cyclic rotation. At the common old endpoint the two petal fans occupy disjoint interior sectors adjacent to their original gaps, and the hub fan remains between them. Every old vertex's positive literal has only outgoing arcs and its negative literal only incoming arcs. Thus no path can transit from one piece's hidden literal set to another's via the shared terminal, even if three pieces touch that terminal. The old terminal is still on the exterior boundary after both gluings. The demand graph of the joined plane witness is precisely the union of the learned constituent relations. Every external selected trace has precisely the originally specified pair and no extra ground labels. Any constituent pair with both roots already present is the normal shared side, omitted from the new petal. In the extended arm both constituents omit the internal seam ab so there is no duplicate nor unintended trace. Rotation/BFS replay verifies all these statements in actual networks.

## 3. Five residue classes

For even L=2k+2 the hub contributes 2k+2 ground labels and 5k+1 D edges, with k+1 empty seams. For odd L=2k+3 it contributes 2k+3 labels and 5k+3 D edges, with k+2 empty seams. Any seam may remain unglued; its D witness is already present in the hub's final missing gap. Every normal petal adds exactly 3 new ground labels and 9 D edges. The extended-arm modification adds another 3 labels and 8 pairs.

| m | hub | attach | D pairs |
|---|---|---|---|
| 5k+5 | even | all k+1 seams, normal | 14k+10 |
| 5k+2 | even | k seams, one remains unglued | 14k+1 |
| 5k+8 | even | all k+1 seams, one extended two-petal arm | 14k+18 |
| 5k+9 | odd | all k+2 seams, normal | 14k+21 |
| 5k+6 | odd | k+1 seams, one remains unglued | 14k+12 |

Here k>=0 except the second row, where k>=1 to ensure m>=5. These cases cover precisely every m>=5, and direct substitution gives floor((14m-20)/5) in each row. In particular m=5,6,7,8,9,10 are handled by the small physical hubs, without assuming a side-incidence sufficiency theorem at these small hub sizes.

For m=3,4 choose any m ground labels of the actual m=5 stock with D=K5, and select only its external pair witnesses whose two labels survive that restriction. This realizes every surviving pair, i.e. K_m. The simple graph bound binom(m,2) is sharp. All of these stocks use only outside selected centers, so their open and closed ground traces coincide.

## 4. Native controls

The attached replay constructs and physically audits all 51 sizes m=5 through 55, preserving the full actual signed comparison/matching rotations, no self, and exact selected trace pairs. Every size reaches the predicted global floor. Its charge controls independently verify the earlier upper theorem; the m congruent 3 stocks have exactly one D-absent chosen shared diagonal, and saturate its stronger inequality. For m=5,...,10 the complete physical witness, actual learned graph and D selection are included, as are the explicit small hub networks L=2,3,4 and the stand-alone extended-arm petal. Synthetic controls retain actual center-center learned relations rather than treating unspecified relations as all absent.

This is an unbounded proof by explicit parameterized physical construction plus the previously proved global upper. The finite replay checks actual rotations, no-self, all exact traces and counts. It does not claim optimized paid costs nor solve general B5 feasibility or pricing.
