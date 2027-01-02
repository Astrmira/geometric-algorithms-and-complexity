# Complete actual plane-macro packing theorem through four centers, arbitrary compact downsets

## Scope and operator

Let M be any actual strict additive macro stock of at most four centers, with stage scores a,c,d summing to zero at each center. Assign to each center an arbitrary compact coordinatewise downset K_v in R^3_+ (allowing zeros). For each compatible macro triple of nonempty selected role chains, define its actual lower/upper cut sums L,U from its endpoints. If L<=0<=U, admit the pattern and take the Minkowski sum over visited centers of the projection of K_v onto exactly the roles used there (embedded with zero in omitted coordinates). The **plane macro operator** F_plane(M,K) is the union of all these sets, including the own child bodies. The **full macro operator** admits all compatible patterns, without the plane sum test.

**Theorem.** For every such macro of at most four centers, for ALL actual metric realizations of its strict ranks (including zero motif medians), and arbitrary compact child downsets,

   Vol F_plane(M,K) >= sum_v Vol K_v.

This is a purely abstract body-packing theorem at actual macro centers. Under the previously proved generic strict-margin plane composition (in particular no zero proper mixed endpoint sums, or motif-free macro), it gives the exact plane-volume lower bound for sufficiently small actual child clusters with those plane bodies. Arbitrary thickening at a nongeneric zero motif sum is not automatically claimed, because local endpoint perturbations may change sign.

## 1. Full prior theorem for motif-free macros

When no positive cyclic motif is present, every compatible macro pattern is plane-admitted by the previously proved endpoint theorem. Thus the plane macro operator equals the full macro operator.

For this case use the previously established complete four-root ACTUAL arbitrary-downset count/volume theorem:
https://github.com/Astrmira/geometric-algorithms-and-complexity/blob/dot/dot-research/erdos-szekeres/2027-01-02-copoint-all-four-macro-count-volume-closure/proof.md

Its full face-union operator is exactly the compatible three-role pattern operator, by the earlier actual role-copy adjacency/threshold-chain equivalence:
https://github.com/Astrmira/geometric-algorithms-and-complexity/blob/dot/dot-research/erdos-szekeres/2027-01-02-copoint-arbitrary-tropical-threshold-three-chain/proof.md

Under the score convention in the cited papers, use the current three stages (a,b-a,-b); the within-role monotonic chains agree (role1/2 may be traversed in reversed parameterization, but the selected root sets and cross-role compatibility are identical). Cross-role thresholds are precisely a,c,d comparison intervals. Thus the cited full-face theorem applies to the exact same degree-box union, not a relaxation. It includes arbitrary compact downsets, two-color classes, two-way contraction classes, and all five genuinely irreducible four-root class types. Therefore no motif-free prime is left out here.

For 3-center macros the only additional case is the positive cyclic motif, whose arbitrary-downset plane slab compensation for both signs was proved separately. At zero median sum either strict-sign pattern subfamily is contained in the actual inclusive operator. Two-center and one-center macros are motif-free.

## 2. Plane module associativity when crossing motif signs agree

A **rank-block module** R is a nonempty proper subset of centers forming a consecutive interval in every stage order. Every outside center then has the same directed pair relation in each role with every center in R, and the block can be contracted to any representative without changing the exterior class relations. This is stronger than arbitrary one-way homogeneity. The actual quotient order is the substock of the chosen representative plus outside centers.

A proper positive motif crossing R cannot involve two centers of R and one outsider: the outsider's two incident pair comparisons with R have the same unique role color, while a positive motif has all three different role colors. Thus a crossing motif has exactly one center in R and two outside. Replacing its R center by another member preserves its positive motif order.

Suppose for every quotient positive motif involving R, all its actual expansions by members of R have the same strict median sign (or all zero). Assign that common sign to the quotient pattern admission. Then the following plane operator associativity holds: first form K_R' = F_plane(internal R, K_v:v in R), then use it as one child in the quotient plane operator. The result equals the original plane operator. If zero signs occur but not all agree, we may instead choose a uniform strict sign whenever the nonzero signs permit it, using the corresponding stricter subset of original patterns; the equality below holds for that selected operator, which is contained in the actual one.

### Pair projections of the internal plane operator

Every compatible macro pair of selected chains can extend to a plane-admissible third singleton at one of the two endpoint centers, by the already proved **actual plane pair extension lemma**, which uses only the macro scores, not weights or body shapes. Thus the projection of K_R' onto any two role coordinates is precisely the union over compatible internal macro pair patterns of their Minkowski projections of K_v. To prove the nontrivial inclusion, extend the macro pair to that singleton pattern. If the newly used role occurs at a child already used in one or both pair roles, its coordinate can be set to zero within the same child's downset projection: any point in a prescribed pair projection lifts to a child point with those coordinates, and the added coordinate can be decreased to zero. If the new singleton visits another center, choose its zero contribution. Dropping the added role then recovers the original pair point. The converse is immediate by forgetting the unused role from a plane-admitted macro triple. The same argument gives one-role projections.

This does not assume the internal plane count lower bound, and does not assume full triple body equality.

### Exact contraction/expansion

Contract each visit to R in a selected role chain to its representative. Because R is rank contiguous and exterior role relations uniform, each such visit is one block, and compatible chain conditions become exactly the quotient conditions plus internal compatibility. If the quotient mixed pattern used R in all three roles, by shared-cut equalities every macro chain would be the singleton R, so it would not actually mix with outsiders. Hence any proper mixed quotient pattern uses R in only one or two roles, and the preceding projection equivalence supplies exactly all corresponding internal compatible patterns. Choices entirely internal to R are captured by the own K_R' term.

Plane admission of a proper mixed pattern is preserved by contraction and expansion under uniform signs. To see this, inspect its three start centers (upper sum U) and three end centers (lower sum L). A bad or zero proper endpoint can occur only when that triple is a positive motif (by the endpoint theorem; all starts/ends equal would force a nonmixed pattern). If it is wholly external, its sign is unchanged. If it contains two centers from R and one outsider, it cannot be a motif, and the quotient also has a repeated center so cannot be a distinct positive motif. If it contains exactly one center in R, the motif order is unchanged under contraction and the sign is uniform by hypothesis. If all three are in R, the contracted chains would all start/end there and hence be entirely internal, contrary proper mixedness. All nonmotif proper endpoint sums have the requisite strict sign. These cases exhaust the possible changes. Thus the admissible pattern filters agree.

With these projection and admission facts, replacing internal chain contributions by K_R' projections and expanding them again gives both inclusions of the plane union, including zero chosen coordinates by downward closure. This proves exact module associativity (or exact associativity of the chosen strict-sign suboperator if some actual signs are zero). It follows that any known volume packing for the internal macro and quotient combines by induction.

## 3. Complete positive-motif four-root inventory

The independently frozen four-root ray packet enumerates all 151 normalized weak consistent rank orders in 29 cyclic/reflection classes. Exactly six classes contain positive motifs. Three are rank-block prime; the other three have a proper contiguous block. We list the representatives to make coverage explicit, with stage0 order 0123 and stage1/stage2 below:

1. 2310 / 3120: motif (1,2,3), module {1,2,3}. Its positive motif is wholly internal to the module; no crossing motif. Internal positive ternary slab theorem and outer two-center motif-free theorem apply by plane module associativity.

2. 2310 / 3102: motifs (0,2,3),(1,2,3), module {0,1}. This splits A into two centers. If nonzero motif signs agree, plane module associativity reduces to binary internal and positive ternary quotient packing. If one or both sums zero with no oppositely signed pair, choose a common strict sign subset, as discussed. If strict signs straddle, internal edge role1 puts the negative member P before positive Q in its shared d rank, precisely the straddled split-A arbitrary-downset theorem.

3. 2310 / 1302: single motif (0,2,3), no rank-block module. Reorder A,B,C as that motif and D as fourth. Incidences D->A role1,D->B,C role2. Both signs solved by the four-double-source arbitrary downset compensation theorem, with their respective allocations.

4. 2130 / 3102: single motif (0,2,3), no module. Incidences D->A role1,D->B role2,D->C role0. Its actual T must be positive (strict score comparison with D's zero sum); the shifted-principal-slab plus shape-dependent-prism source theorem proves arbitrary downset packing.

5. 2130 / 3021: motifs (0,1,3),(0,2,3), module {1,2}. Splits B, internal edge role1 goes from B-positive to B-negative when strict signs straddle (because a increases with T, and the role1 edge decreases a). Equal signs or one/both zero handled by uniform-sign associativity and strict subset. Opposite signs are exactly the straddled split-B arbitrary-downset theorem.

6. 3120 / 2301: motif (0,1,2), no module. D->A,B role1,C->D role2. Both signs solved by the four-return-source exact fiber overlap repair theorem.

The cyclic/reflection symmetry operations preserve actual stage plane (they permute and, for reflection, negate the scores), compatible-chain degree boxes and volume. They map motif signs accordingly; all sign cases of each representative have been addressed (type4 negative impossible actual). The three prime classes above have no rank-block module; the other three give precisely the module cases needed. Generic nonvanishing of motif medians is not required because zero signs are covered by allowed strict-pattern subsets in the atomic macro operator.

Together with Section 1 for the other 23 motif-free classes, this exhausts every actual n4 macro. The independent complete census of actual weak rank order feasibility from the earlier full theorem also gives exactly 151 states. Our symmetry grouping agrees on the count 29, but the proof only needs that every actual strict order lies among the enumerated 151, which follows immediately from no all-increasing pair.

## 4. Exact inductive physical consequence and limitations

For a hierarchy of actual sufficiently small clusters at macro centers, assume at every mixed macro node the proper pattern strict-margin condition of the exact plane composition theorem (e.g. all motif medians nonzero, or motif-free) and all intercluster stage orders preserved. Starting from single-root leaves, whose plane body has exact own product volume, every node of arity at most four preserves

  Vol D_plane >= sum over its leaf roots of own product weights

by the theorem above. Larger motif-free total-class/two-color macro nodes may also use the prior full-downset packing theorem, since plane patterns all lift strictly. This is an all-weight hierarchy theorem, not a statement that arbitrary large actual prime stocks decompose into those nodes.

In the unit case it yields n<=|D_plane|<=|D| for these hierarchies, and hence the existing sharp cubic leading bound for triangular-hull all-three-copoint stocks in this class (the earlier compatible-count capacity bound supplies the last binomial step). The unrestricted plane and direct count conjectures remain open.

## 5. Reproduction and dependencies

The supporting proofs are separate immutable packets for:
- positive ternary cyclic arbitrary-downset slab compensation and physical transfer;
- four-double-source both-sign downset packing;
- four-source forced-positive shifted slabs and fiber prisms;
- four-return-source both-sign exact fiber overlap repair;
- two straddled four-module shape allocations;
- actual plane pair projection and exact generic macro composition;
- cyclic-motif endpoint localization;
- full-plane four-root weighted box fan (used for census and sign pattern enumeration, NOT as a substitute for arbitrary downset packing);
- the cited prior complete full-downset four-root theorem (for all motif-free macro classes, and binary contractions).

This packet's additional checker reproduces the 151 normalized orders, 29 canonical classes, six positive-motif representatives/module incidences, all their possible strict sign-pattern masks, and the exact pattern-associativity equality on random finite child downsets whenever the crossing signs are uniform. The straddled allocation controls are in their dedicated proof packets; the complete analytic classification and reductions, not just a finite shape sample, establish the theorem.
